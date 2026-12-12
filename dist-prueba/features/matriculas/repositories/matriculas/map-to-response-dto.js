"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "mapToResponseDto", {
    enumerable: true,
    get: function() {
        return mapToResponseDto;
    }
});
function mapToResponseDto(r) {
    return {
        id: r.id,
        codigo: r.codigo,
        fechaMatricula: r.fechaMatricula,
        tipo: r.tipo,
        estado: r.estado,
        esRepitente: r.esRepitente,
        colegioProcedencia: r.colegioProcedencia ?? null,
        fechaRetiro: r.fechaRetiro ?? null,
        motivoRetiro: r.motivoRetiro ?? null,
        observaciones: r.observaciones ?? null,
        anioAcademicoId: r.anioAcademicoId,
        anioNumero: r.anioNumero,
        gradoId: r.gradoId,
        gradoNumero: r.gradoNumero,
        gradoNombre: r.gradoNombre,
        seccionId: r.seccionId,
        seccionNombre: r.seccionNombre,
        estudiante: {
            id: r.estudianteId,
            codigo: r.codigoEstudiante,
            nombres: r.personaNombres,
            apellidos: `${r.personaApellidoPaterno} ${r.personaApellidoMaterno ?? ""}`.trim(),
            tipoDocumento: r.personaTipoDocumento,
            numeroDocumento: r.personaNumeroDocumento,
            estado: r.estudianteEstado
        },
        creadoEn: r.creadoEn
    };
}

//# sourceMappingURL=map-to-response-dto.js.map