// E2E en Google Chrome de RF-022 V10 + RF-025 V3. Requiere playwright-core y Chrome instalado.
// Prerrequisitos: API de prueba en :3100 y web en :3101 (NEXT_PUBLIC_API_URL=http://localhost:3100/api), migración 0069 aplicada,
// una importación confirmada de octubre 2026 (Excel del reloj) con los códigos 14 y 52 vinculados. Resultado del 2026-12-11: 17 OK / 0 fallas.
// E2E RF-022 V10 + RF-025 V3 en Google Chrome (API 3100 / web 3101 de prueba).
import { chromium } from "playwright-core";
const WEB = "http://localhost:3101", API = "http://localhost:3100/api";
const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: false, args: ["--window-size=1500,950"] });
const ctx = await browser.newContext({ viewport: { width: 1500, height: 920 } });
const page = await ctx.newPage();
const resultados = [];
const ok = (nombre, cond, detalle = "") => { resultados.push([cond ? "OK " : "FALLA", nombre, detalle]); console.log(cond ? "OK   " : "FALLA", nombre, detalle); };
const quitarAviso = () => page.getByRole("button", { name: "Ahora no" }).click({ timeout: 1500 }).catch(() => {});

// Acceso
await page.goto(`${WEB}/login`); await page.waitForTimeout(3000);
await page.locator("#username").focus(); await page.keyboard.type("admin", { delay: 30 });
await page.locator("#password").focus(); await page.keyboard.type("Admin123*", { delay: 30 });
await page.keyboard.press("Enter");
await page.waitForURL((u) => !u.pathname.startsWith("/login"), { timeout: 30000 }).catch(() => {});
await page.waitForTimeout(2500); await quitarAviso();

// 1. Menú: aparece Importar asistencia; el reloj queda oculto
const menu = (await page.locator("body").innerText()).replace(/\s+/g, " ");
ok("Menú: «Importar asistencia» visible", menu.includes("Importar asistencia"));
for (const oculto of ["Relojes biométricos", "Horas de sincronización", "Última sincronización", "Usuarios del reloj", "Marcas rechazadas", "Marcaciones pendientes"])
  ok(`Menú: «${oculto}» oculto`, !menu.includes(oculto));

// 2. Programa del reloj (.NET) bloqueado aunque lleve clave
const r = await page.request.get(`${API}/biometrico/agente/programacion`, { headers: { "x-biometrico-key": "cualquiera" } });
const cuerpo = await r.text();
ok("Agente .NET bloqueado (401 «deshabilitada»)", r.status() === 401 && cuerpo.includes("deshabilitada"), `${r.status()}`);
const r2 = await page.request.post(`${API}/biometrico/agente/sincronizar`, { headers: { "x-biometrico-key": "cualquiera" }, data: {} });
ok("Agente .NET: sincronizar también bloqueado", r2.status() === 401, `${r2.status()}`);

// 3. Importación vigente de octubre
await page.goto(`${WEB}/admin/importar-asistencia`); await page.waitForTimeout(3500); await quitarAviso();
const boton = page.getByRole("button", { name: /Confirmada/ }).first();
ok("Importar: hay una importación confirmada de octubre", (await boton.count()) > 0);
await boton.click(); await page.waitForSelector("table", { timeout: 60000 }); await page.waitForTimeout(1500);
const resumen = (await page.locator("p.text-muted-foreground").filter({ hasText: "vinculados" }).first().textContent()) ?? "";
ok("Importar: 2 vinculados y 81 ignorados", /2 vinculados/.test(resumen) && /81 ignorados/.test(resumen), resumen.slice(0, 120));
const filaImp = page.locator("tr", { hasText: "Código 52" }).first();
const impTardanzas = Number(await filaImp.locator("td").nth(-3).innerText());
const impDescuento = (await filaImp.locator("td").last().innerText()).trim();
const rojos = await filaImp.locator("td button[class*='red']").count();
const verdes = await page.locator("tr", { hasText: "Código 14" }).first().locator("td button[class*='emerald']").count();
ok("Importar: Sonia con tardanzas en rojo y Viza en verde", rojos > 0 && verdes > 0, `rojos=${rojos} verdes=${verdes}`);
console.log("   Importar → Sonia:", impTardanzas, "tardanzas,", impDescuento);
await page.screenshot({ path: "e2e-1-importar.png" });

// 4. Control diario del 5 de octubre: la marca importada aparece con su tardanza
await page.goto(`${WEB}/admin/marcaciones-hoy`); await page.waitForTimeout(3500); await quitarAviso();
await page.locator('input[type="date"]').first().fill("2026-10-05");
await page.waitForTimeout(6000);
const cuerpo5 = (await page.locator("body").innerText()).replace(/\s+/g, " ");
const bloque = cuerpo5.slice(cuerpo5.indexOf("DE LA CRUZ HUAMANI"), cuerpo5.indexOf("DE LA CRUZ HUAMANI") + 160);
ok("Control diario 05/10: Sonia con la entrada importada 09:44", bloque.includes("09:44"), bloque);
ok("Control diario 05/10: 2 marcaron entrada (Viza y Sonia)", /Marcaron entrada 2/.test(cuerpo5));
await page.screenshot({ path: "e2e-2-control-diario.png" });

// 5. Reporte UGEL de octubre: misma regla de las 3 tardanzas
await page.getByRole("tab", { name: "Reporte UGEL" }).click(); await page.waitForTimeout(1500);
await page.locator("#mes-reporte").fill("2026-10"); await page.waitForTimeout(9000);
const filaUgel = page.locator("tr", { hasText: /DE LA CRUZ HUAMANI/i }).first();
await filaUgel.scrollIntoViewIfNeeded();
const celdas = (await filaUgel.locator("td").allInnerTexts()).map((t) => t.trim());
const codigos = celdas.slice(0, 31);
const tcount = codigos.filter((c) => c === "T").length, t3 = codigos.filter((c) => c === "3T").length;
console.log("   UGEL códigos:", codigos.join(" "));
console.log("   UGEL → Sonia: T =", tcount, "| 3T =", t3, "| totales:", celdas.slice(31).join(" | "));
ok("UGEL: Sonia tiene días 3T (cada 3 tardanzas = 1 día)", t3 >= 1, `3T=${t3} T=${tcount}`);
ok("UGEL: 3T = ⌊tardanzas/3⌋ (regla nueva)", t3 === Math.floor((tcount + t3) / 3), `tardanzas=${tcount + t3}, 3T=${t3}`);
ok("UGEL: Viza (puntual) sin T ni 3T", (await page.locator("tr", { hasText: /VIZA/i }).first().locator("td").allInnerTexts()).slice(0, 31).every((c) => !["T", "3T"].includes(c.trim())));
await page.screenshot({ path: "e2e-3-ugel.png", fullPage: false });

console.log("\nRESUMEN:", resultados.filter((x) => x[0] === "OK ").length, "OK /", resultados.filter((x) => x[0] === "FALLA").length, "FALLAS");
await browser.close();
