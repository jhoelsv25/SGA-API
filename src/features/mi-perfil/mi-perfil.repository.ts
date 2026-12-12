import { Inject, Injectable } from "@nestjs/common";
import { and, eq, isNull } from "drizzle-orm";
import { Database, DRIZZLE } from "../../core/database";
import { apoderados, docentes, estudiantes, personas, usuarios } from "../../core/database/schema";
import type { SeccionPerfil } from "./mi-perfil.constants";

type Campos = Record<string, string | null>;

@Injectable()
export class MiPerfilRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async persona(personaId: string) {
    const [fila] = await this.db
      .select({
        id: personas.id,
        tipoDocumento: personas.tipoDocumento,
        numeroDocumento: personas.numeroDocumento,
        nombres: personas.nombres,
        apellidoPaterno: personas.apellidoPaterno,
        apellidoMaterno: personas.apellidoMaterno,
        fechaNacimiento: personas.fechaNacimiento,
        sexo: personas.sexo,
        direccion: personas.direccion,
        distrito: personas.distrito,
        telefono: personas.telefono,
        celular: personas.celular,
        correo: personas.correo,
        codigoBiometrico: personas.codigoBiometrico,
      })
      .from(personas)
      .where(and(eq(personas.id, personaId), isNull(personas.eliminadoEn)))
      .limit(1);
    return fila ?? null;
  }

  async docente(personaId: string) {
    const [fila] = await this.db
      .select({
        codigo: docentes.codigo,
        especialidad: docentes.especialidad,
        tituloProfesional: docentes.tituloProfesional,
        colegiosAnteriores: docentes.colegiosAnteriores,
        tipoContrato: docentes.tipoContrato,
        jornadaHoras: docentes.jornadaHoras,
        fechaIngreso: docentes.fechaIngreso,
      })
      .from(docentes)
      .where(and(eq(docentes.personaId, personaId), isNull(docentes.eliminadoEn)))
      .limit(1);
    return fila ?? null;
  }

  async estudiante(personaId: string) {
    const [fila] = await this.db
      .select({
        codigo: estudiantes.codigo,
        fechaIngreso: estudiantes.fechaIngreso,
        lenguaMaterna: estudiantes.lenguaMaterna,
        religion: estudiantes.religion,
        grupoSanguineo: estudiantes.grupoSanguineo,
        alergias: estudiantes.alergias,
        condicionesMedicas: estudiantes.condicionesMedicas,
        seguroSalud: estudiantes.seguroSalud,
        tieneDiscapacidad: estudiantes.tieneDiscapacidad,
        detalleDiscapacidad: estudiantes.detalleDiscapacidad,
      })
      .from(estudiantes)
      .where(and(eq(estudiantes.personaId, personaId), isNull(estudiantes.eliminadoEn)))
      .limit(1);
    return fila ?? null;
  }

  async apoderado(personaId: string) {
    const [fila] = await this.db
      .select({
        ocupacion: apoderados.ocupacion,
        centroLaboral: apoderados.centroLaboral,
        telefonoLaboral: apoderados.telefonoLaboral,
        gradoInstruccion: apoderados.gradoInstruccion,
      })
      .from(apoderados)
      .where(and(eq(apoderados.personaId, personaId), isNull(apoderados.eliminadoEn)))
      .limit(1);
    return fila ?? null;
  }

  async cuenta(usuarioId: string) {
    const [fila] = await this.db
      .select({
        nombreUsuario: usuarios.nombreUsuario,
        estado: usuarios.estado,
        ultimoAcceso: usuarios.ultimoAcceso,
      })
      .from(usuarios)
      .where(eq(usuarios.id, usuarioId))
      .limit(1);
    return fila ?? null;
  }

  async correoDeOtra(correo: string, personaId: string): Promise<boolean> {
    const filas = await this.db
      .select({ id: personas.id })
      .from(personas)
      .where(and(eq(personas.correo, correo), isNull(personas.eliminadoEn)));
    return filas.some((f) => f.id !== personaId);
  }

  async documentoDeOtra(tipo: string, numero: string, personaId: string): Promise<boolean> {
    const filas = await this.db
      .select({ id: personas.id })
      .from(personas)
      .where(
        and(
          eq(personas.tipoDocumento, tipo),
          eq(personas.numeroDocumento, numero),
          isNull(personas.eliminadoEn),
        ),
      );
    return filas.some((f) => f.id !== personaId);
  }

  async actualizar(seccion: SeccionPerfil, personaId: string, campos: Campos): Promise<void> {
    const ahora = { actualizadoEn: new Date().toISOString().slice(0, 19).replace("T", " ") };
    switch (seccion) {
      case "persona":
        await this.db
          .update(personas)
          .set({ ...campos, ...ahora })
          .where(eq(personas.id, personaId));
        return;
      case "docente":
        await this.db
          .update(docentes)
          .set({ ...campos, ...ahora })
          .where(and(eq(docentes.personaId, personaId), isNull(docentes.eliminadoEn)));
        return;
      case "estudiante":
        await this.db
          .update(estudiantes)
          .set({ ...campos, ...ahora })
          .where(and(eq(estudiantes.personaId, personaId), isNull(estudiantes.eliminadoEn)));
        return;
      case "apoderado":
        await this.db
          .update(apoderados)
          .set({ ...campos, ...ahora })
          .where(and(eq(apoderados.personaId, personaId), isNull(apoderados.eliminadoEn)));
    }
  }
}
