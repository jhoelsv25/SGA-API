/**
 * E2E contra la base REAL del `.env` (Supabase de pruebas) de lo pedido el 2026-12-11/12:
 *  - planificar una sesión con solo el tema: queda publicada y cuenta como planificada;
 *  - hilo de comentarios de la planificación entre Dirección y el docente;
 *  - «Mi perfil»: cada uno edita solo lo no crítico de su persona y de su ficha;
 *  - comentar el seguimiento de una sesión lo decide el acceso al menú «Seguimiento de sesiones».
 *
 * Solo con `E2E_BD_REAL=si`. Usa un docente real con horario y un bloque futuro sin planificar (o uno
 * que ya planificó esta misma prueba). La planificación y sus comentarios quedan sembrados como datos de
 * prueba; el dato de «Mi perfil» que cambia se devuelve a su valor original.
 *   E2E_BD_REAL=si npm run test:e2e -- planificacion-perfil-comentarios
 */
import { BadRequestException, ForbiddenException, INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { sql } from "drizzle-orm";
import { App } from "supertest/types";
import { AppModule } from "../src/app.module";
import { Database, DRIZZLE } from "../src/core/database";
import type { AuthenticatedUser } from "../src/features/auth/interfaces/jwt-payload.interface";
import { MiPerfilService } from "../src/features/mi-perfil/mi-perfil.service";
import { PlanificacionSesionesService } from "../src/features/planificacion-sesiones/services/planificacion-sesiones.service";
import { SupervisionPlanificacionService } from "../src/features/planificacion-sesiones/services/supervision-planificacion.service";
import { SesionesComentariosService } from "../src/features/sesiones-clase/services/sesiones-comentarios.service";

const describeSiHabilitado = process.env.E2E_BD_REAL === "si" ? describe : describe.skip;

const PREFIJO = "E2E tema rápido";

interface FilaUsuario extends Record<string, unknown> {
  id: string;
  nombre_usuario: string;
  rol_id: string;
  rol: string;
  persona_id: string;
}

const comoUsuario = (f: FilaUsuario): AuthenticatedUser => ({
  id: f.id,
  username: f.nombre_usuario,
  roleId: f.rol_id,
  role: f.rol,
  personaId: f.persona_id,
});

const hoyLima = (): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima" }).format(new Date());

const sumarDias = (fecha: string, dias: number): string => {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
};

describeSiHabilitado(
  "Planificación por tema, hilo, Mi perfil y comentarios por menú (BD real)",
  () => {
    let app: INestApplication<App>;
    let db: Database;
    let planificacion: PlanificacionSesionesService;
    let supervision: SupervisionPlanificacionService;
    let perfil: MiPerfilService;
    let comentariosSesion: SesionesComentariosService;
    let docente: AuthenticatedUser;
    let director: AuthenticatedUser;
    let sinMenu: AuthenticatedUser;

    const usuarioDe = async (consulta: ReturnType<typeof sql>): Promise<AuthenticatedUser> => {
      const { rows } = await db.execute<FilaUsuario>(consulta);
      if (!rows[0]) throw new Error("No hay en la base el usuario que necesita la prueba.");
      return comoUsuario(rows[0]);
    };

    beforeAll(async () => {
      const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
      app = moduleRef.createNestApplication();
      await app.init();
      db = app.get<Database>(DRIZZLE);
      planificacion = app.get(PlanificacionSesionesService);
      supervision = app.get(SupervisionPlanificacionService);
      perfil = app.get(MiPerfilService);
      comentariosSesion = app.get(SesionesComentariosService);

      docente = await usuarioDe(sql`
      SELECT u.id, u.nombre_usuario, u.rol_id, r.nombre AS rol, u.persona_id
      FROM cursos_seccion cs
      JOIN docentes d ON d.id = cs.docente_id AND d.eliminado_en IS NULL
      JOIN usuarios u ON u.persona_id = d.persona_id AND u.estado = 'activo'
      JOIN roles r ON r.id = u.rol_id AND r.nombre = 'Docente'
      JOIN horarios h ON h.curso_seccion_id = cs.id
      GROUP BY 1, 2, 3, 4, 5 ORDER BY count(h.id) DESC LIMIT 1`);
      director = await usuarioDe(sql`
      SELECT u.id, u.nombre_usuario, u.rol_id, r.nombre AS rol, u.persona_id
      FROM usuarios u JOIN roles r ON r.id = u.rol_id
      WHERE u.estado = 'activo' AND r.nombre IN ('Director', 'Subdirector')
        AND u.persona_id <> ${docente.personaId}
      ORDER BY r.nombre LIMIT 1`);
      sinMenu = await usuarioDe(sql`
      SELECT u.id, u.nombre_usuario, u.rol_id, r.nombre AS rol, u.persona_id
      FROM usuarios u JOIN roles r ON r.id = u.rol_id
      WHERE u.estado = 'activo' AND r.nombre = 'Apoderado'
        AND NOT EXISTS (SELECT 1 FROM rol_menus rm JOIN menus m ON m.id = rm.menu_id
                        WHERE rm.rol_id = r.id AND m.ruta = '/admin/sesiones-hoy')
      LIMIT 1`);
    }, 90_000);

    afterAll(async () => {
      await app?.close();
    });

    describe("planificar con solo el tema", () => {
      let planificacionId: string;

      it("guarda el tema de un bloque futuro y lo publica sin documento completo", async () => {
        const manana = sumarDias(hoyLima(), 1);
        const semanas = await Promise.all([
          planificacion.semana(docente, manana),
          planificacion.semana(docente, sumarDias(manana, 7)),
        ]);
        const bloque = semanas
          .flatMap((s) => s.bloques)
          .find(
            (b) =>
              b.fecha >= manana && (!b.planificacionId || (b.titulo ?? "").startsWith(PREFIJO)),
          );
        if (!bloque)
          throw new Error("El docente no tiene un bloque futuro libre en el bimestre abierto.");

        const titulo = `${PREFIJO} ${Date.now()}`;
        const guardada = await planificacion.guardar(
          { horarioId: bloque.bloque.horarioId, fecha: bloque.fecha, titulo },
          docente,
        );
        planificacionId = guardada.planificacion.id;
        expect(guardada.planificacion.titulo).toBe(titulo);

        const publicada = await planificacion.marcarLista(planificacionId, docente);
        expect(publicada.planificacion.estado).toBe("lista");
        expect(publicada.planificacion.momentos).toHaveLength(0);

        const semana = await planificacion.semana(docente, bloque.fecha);
        const enLaSemana = semana.bloques.find((b) => b.planificacionId === planificacionId);
        expect(enLaSemana).toMatchObject({ estado: "lista", titulo });
      });

      it("cambiar solo el tema de una publicada la mantiene publicada", async () => {
        const actual = await planificacion.obtener(planificacionId, docente);
        const titulo = `${PREFIJO} cambiado ${Date.now()}`;
        const r = await planificacion.guardar(
          { horarioId: actual.horarioId, fecha: actual.fecha, titulo },
          docente,
        );
        expect(r.planificacion).toMatchObject({ titulo, estado: "lista" });
      });

      it("Dirección y el docente comentan en el mismo hilo, en orden", async () => {
        await supervision.comentar(planificacionId, "E2E: agregue fuentes primarias.", director);
        const r = await planificacion.comentar(
          planificacionId,
          "  E2E: de acuerdo, lo incluyo.  ",
          docente,
        );
        const textos = r.comentarios.map((c) => c.texto);
        const iDirector = textos.lastIndexOf("E2E: agregue fuentes primarias.");
        const iDocente = textos.lastIndexOf("E2E: de acuerdo, lo incluyo.");
        expect(iDirector).toBeGreaterThanOrEqual(0);
        expect(iDocente).toBeGreaterThan(iDirector);
      });

      it("otro usuario no comenta como docente en una planificación ajena", async () => {
        await expect(
          planificacion.comentar(planificacionId, "intruso", director),
        ).rejects.toThrow();
      });
    });

    describe("Mi perfil", () => {
      it("el docente ve su ficha de docente y edita lo no crítico", async () => {
        const antes = await perfil.obtener(docente);
        expect(antes.fichas.docente).not.toBeNull();
        expect(antes.editable.docente).toContain("especialidad");
        const original = antes.fichas.docente?.especialidad ?? null;

        const r = await perfil.actualizar(docente, { docente: { especialidad: "E2E Historia" } });
        expect(r.perfil.fichas.docente?.especialidad).toBe("E2E Historia");

        await perfil.actualizar(docente, { docente: { especialidad: original } });
        const despues = await perfil.obtener(docente);
        expect(despues.fichas.docente?.especialidad ?? null).toBe(original);
      });

      it("el docente no corrige sus datos críticos: solo Dirección o el Administrador", async () => {
        const suyo = await perfil.obtener(docente);
        expect(suyo.criticos.editables).toBe(false);
        await expect(
          perfil.actualizar(docente, { persona: { nombres: "X" }, motivo: "Corrección E2E" }),
        ).rejects.toThrow(ForbiddenException);
      });

      it("Dirección corrige su dato crítico con motivo y queda en la bitácora", async () => {
        const antes = await perfil.obtener(director);
        expect(antes.criticos.editables).toBe(director.role === "Director");
        if (director.role !== "Director") return;
        const original = antes.persona.apellidoMaterno ?? null;
        const corregido = `${original ?? ""}E2E`.slice(0, 60);
        await expect(
          perfil.actualizar(director, { persona: { apellidoMaterno: corregido } }),
        ).rejects.toThrow(BadRequestException);
        await perfil.actualizar(director, {
          persona: { apellidoMaterno: corregido },
          motivo: "Corrección E2E del apellido",
        });
        // La bitácora se escribe en una cola: se espera hasta 15 s a que aparezca
        let enBitacora = 0;
        for (let i = 0; i < 30 && enBitacora === 0; i++) {
          const { rows } = await db.execute<{ n: string } & Record<string, unknown>>(sql`
            SELECT count(*) AS n FROM bitacora_auditoria
            WHERE tabla = 'personas' AND registro_id = ${director.personaId}
              AND valor_nuevo->>'origen' = 'mi_perfil_datos_criticos'
              AND valor_nuevo->>'motivo' = 'Corrección E2E del apellido'`);
          enBitacora = Number(rows[0].n);
          if (enBitacora === 0) await new Promise((r) => setTimeout(r, 500));
        }
        expect(enBitacora).toBeGreaterThan(0);
        await perfil.actualizar(director, {
          persona: { apellidoMaterno: original },
          motivo: "Devolver el apellido tras la prueba E2E",
        });
        expect((await perfil.obtener(director)).persona.apellidoMaterno ?? null).toBe(original);
      });

      it("quien no tiene ficha de docente no puede editar campos de docente", async () => {
        const suyo = await perfil.obtener(sinMenu);
        expect(suyo.fichas.docente).toBeNull();
        await expect(
          perfil.actualizar(sinMenu, { docente: { especialidad: "E2E" } }),
        ).rejects.toThrow(BadRequestException);
      });
    });

    describe("comentar el seguimiento de una sesión según el menú", () => {
      let sesionId: string;

      beforeAll(async () => {
        const { rows } = await db.execute<{ id: string } & Record<string, unknown>>(sql`
        SELECT sc.id FROM sesiones_clase sc
        JOIN docentes d ON d.id = sc.docente_id
        WHERE d.persona_id <> ${director.personaId} AND d.persona_id <> ${sinMenu.personaId}
        ORDER BY sc.fecha DESC LIMIT 1`);
        if (!rows[0]) throw new Error("No hay sesiones de clase en la base.");
        sesionId = rows[0].id;
      });

      it("el rol con el menú «Seguimiento de sesiones» puede comentar", async () => {
        expect((await comentariosSesion.listar(sesionId, director)).puedeComentar).toBe(true);
      });

      it("un rol sin ese menú, que no es el docente de la sesión, no puede", async () => {
        expect((await comentariosSesion.listar(sesionId, sinMenu)).puedeComentar).toBe(false);
      });
    });
  },
);
