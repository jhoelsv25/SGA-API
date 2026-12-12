"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get generarHorarioPdfBuffer () {
        return generarHorarioPdfBuffer;
    },
    get generarHorariosPdfBuffer () {
        return generarHorariosPdfBuffer;
    }
});
const _pdfkit = /*#__PURE__*/ _interop_require_default(require("pdfkit"));
const _horariopdfdraw = require("./horario-pdf.draw");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
async function generarHorariosPdfBuffer(listaDatos) {
    const logoPath = (0, _horariopdfdraw.resolverLogoPath)();
    return new Promise((resolve, reject)=>{
        const doc = new _pdfkit.default({
            size: "A4",
            layout: "landscape",
            margin: 28
        });
        const chunks = [];
        doc.on("data", (chunk)=>chunks.push(chunk));
        doc.on("end", ()=>resolve(Buffer.concat(chunks)));
        doc.on("error", reject);
        if (listaDatos.length === 0) {
            doc.fillColor(_horariopdfdraw.COLOR_MUTED).font("Helvetica").fontSize(12).text("No hay horarios registrados para los filtros seleccionados.", 28, 120, {
                width: doc.page.width - 56,
                align: "center"
            });
            doc.end();
            return;
        }
        listaDatos.forEach((datos, idx)=>{
            if (idx > 0) {
                doc.addPage({
                    size: "A4",
                    layout: "landscape",
                    margin: 28
                });
            }
            (0, _horariopdfdraw.dibujarPaginaHorario)(doc, datos, logoPath);
        });
        doc.end();
    });
}
async function generarHorarioPdfBuffer(datos) {
    return generarHorariosPdfBuffer([
        datos
    ]);
}

//# sourceMappingURL=horario-pdf.util.js.map