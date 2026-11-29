import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import type { NextFunction, Request, Response } from "express";
import { crearMiddlewareUploads } from "../../src/config/uploads-proteccion.config";
import express from "express";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { request, type Server } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";

interface MockRes {
  statusCode: number;
  body: unknown;
  headers: Record<string, string>;
  setHeader: jest.Mock;
  status: jest.Mock;
  json: jest.Mock;
}

describe("crearMiddlewareUploads", () => {
  const secreto = "secreto-de-prueba-para-uploads-123";
  const configService = {
    get: jest.fn((clave: string) => (clave === "JWT_SECRET" ? secreto : undefined)),
  } as unknown as ConfigService;

  const middleware = crearMiddlewareUploads(configService);
  const jwtService = new JwtService({ secret: secreto });

  const crearRes = (): MockRes => {
    const res: MockRes = {
      statusCode: 200,
      body: undefined,
      headers: {},
      setHeader: jest.fn((k: string, v: string) => {
        res.headers[k] = v;
      }),
      status: jest.fn((code: number) => {
        res.statusCode = code;
        return res;
      }),
      json: jest.fn((payload: unknown) => {
        res.body = payload;
        return res;
      }),
    };
    return res;
  };

  it("permite /uploads/logos/ sin autenticación", () => {
    const req = {
      path: "/uploads/logos/colegio.png",
      headers: {},
      cookies: {},
    } as unknown as Request;
    const res = crearRes();
    const next = jest.fn() as NextFunction;

    middleware(req, res as unknown as Response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.headers["X-Content-Type-Options"]).toBe("nosniff");
  });

  it("rechaza con 401 archivos privados sin token", () => {
    const req = {
      path: "/uploads/libretas/boleta.pdf",
      headers: {},
      cookies: {},
    } as unknown as Request;
    const res = crearRes();
    const next = jest.fn() as NextFunction;

    middleware(req, res as unknown as Response, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it("permite archivos privados cuando la cookie access_token es válida", () => {
    const token = jwtService.sign({ sub: "user-1" });
    const req = {
      path: "/uploads/ausencias/evidencia.png",
      headers: {},
      cookies: { access_token: token },
    } as unknown as Request;
    const res = crearRes();
    const next = jest.fn() as NextFunction;

    middleware(req, res as unknown as Response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.headers["X-Content-Type-Options"]).toBe("nosniff");
  });

  it("rechaza con 400 intentos de path traversal", () => {
    const req = {
      path: "/uploads/../.env",
      headers: {},
      cookies: {},
    } as unknown as Request;
    const res = crearRes();
    const next = jest.fn() as NextFunction;

    middleware(req, res as unknown as Response, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
  });
});

describe("crearMiddlewareUploads delante del servidor de archivos", () => {
  const secreto = "secreto-de-prueba-para-uploads-123";
  const configService = {
    get: (clave: string) => (clave === "JWT_SECRET" ? secreto : undefined),
  } as unknown as ConfigService;
  const token = new JwtService({ secret: secreto }).sign({ sub: "user-1" });
  let carpeta: string;
  let servidor: Server;
  let puerto: number;

  beforeAll((listo) => {
    carpeta = mkdtempSync(join(tmpdir(), "uploads-"));
    mkdirSync(join(carpeta, "logos"));
    mkdirSync(join(carpeta, "justificaciones"));
    writeFileSync(join(carpeta, "logos", "colegio.txt"), "logo");
    writeFileSync(join(carpeta, "justificaciones", "privado.txt"), "privado");
    const app = express();
    app.use(crearMiddlewareUploads(configService));
    app.use("/uploads/", express.static(carpeta));
    servidor = app.listen(0, () => {
      puerto = (servidor.address() as { port: number }).port;
      listo();
    });
  });

  afterAll((listo) => {
    rmSync(carpeta, { recursive: true, force: true });
    servidor.close(() => {
      listo();
    });
  });

  /** `http.request` envía la ruta tal cual, sin normalizar los saltos de carpeta. */
  const pedir = (path: string, cabeceras: Record<string, string> = {}) =>
    new Promise<{ estado: number; cuerpo: string }>((ok, mal) => {
      request({ host: "127.0.0.1", port: puerto, path, headers: cabeceras }, (res) => {
        let cuerpo = "";
        res.on("data", (parte: Buffer) => (cuerpo += parte.toString()));
        res.on("end", () => ok({ estado: res.statusCode ?? 0, cuerpo }));
      })
        .on("error", mal)
        .end();
    });

  it.each([
    "/uploads/justificaciones/privado.txt",
    "/Uploads/justificaciones/privado.txt",
    "/UPLOADS/justificaciones/privado.txt",
    "/uploads/logos/../justificaciones/privado.txt",
    "/uploads/logos/%2e%2e/justificaciones/privado.txt",
    "/uploads/logos/%2E%2E%2Fjustificaciones/privado.txt",
    "/uploads/logos/..%2fjustificaciones/privado.txt",
    "/uploads/logos/%5c..%5cjustificaciones/privado.txt",
    "/uploads/Logos/../justificaciones/privado.txt",
  ])("sin sesión no entrega el archivo privado: %s", async (ruta) => {
    const r = await pedir(ruta);
    expect([400, 401, 404]).toContain(r.estado);
    expect(r.cuerpo).not.toBe("privado");
  });

  it("mantiene el logo público y entrega lo privado con sesión", async () => {
    expect(await pedir("/uploads/logos/colegio.txt")).toEqual({ estado: 200, cuerpo: "logo" });
    const conSesion = await pedir("/uploads/justificaciones/privado.txt", {
      authorization: `Bearer ${token}`,
    });
    expect(conSesion).toEqual({ estado: 200, cuerpo: "privado" });
  });
});
