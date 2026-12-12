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
    get BCRYPT_SALT_ROUNDS () {
        return BCRYPT_SALT_ROUNDS;
    },
    get DEFAULT_USER_PAGE_LIMIT () {
        return DEFAULT_USER_PAGE_LIMIT;
    },
    get ROLES_CON_FICHA () {
        return ROLES_CON_FICHA;
    },
    get TEMP_PASSWORD_LENGTH () {
        return TEMP_PASSWORD_LENGTH;
    },
    get USER_ROLE_MESSAGES () {
        return USER_ROLE_MESSAGES;
    },
    get USER_STATUSES () {
        return USER_STATUSES;
    }
});
const USER_STATUSES = [
    "activo",
    "bloqueado",
    "inactivo"
];
const TEMP_PASSWORD_LENGTH = 10;
const BCRYPT_SALT_ROUNDS = 10;
const DEFAULT_USER_PAGE_LIMIT = 10;
const ROLES_CON_FICHA = new Map([
    [
        "Docente",
        {
            tipo: "docente",
            opcion: "Docentes"
        }
    ],
    [
        "Estudiante",
        {
            tipo: "estudiante",
            opcion: "Estudiantes"
        }
    ],
    [
        "Apoderado",
        {
            tipo: "apoderado",
            opcion: "Apoderados"
        }
    ]
]);
const USER_ROLE_MESSAGES = {
    ROLE_NOT_FOUND: "El rol seleccionado no existe o no está activo.",
    ALREADY_ASSIGNED: "La cuenta ya tiene ese rol.",
    NOT_ASSIGNED: "La cuenta no tiene ese rol.",
    LAST_ROLE: "La cuenta debe tener al menos un rol.",
    RETIRE_PRINCIPAL: "No puede retirar el rol principal. Marque otro rol como principal primero.",
    SELF_ADMIN: "No puede retirarse el rol Administrador a sí mismo.",
    CARGO_NOT_FOUND: "El cargo seleccionado no existe o no está vigente.",
    // RF-002 V3: registro único
    PERSONA_REQUIRED: "Seleccione una persona del padrón o registre una nueva.",
    CORREO_REPETIDO: "El correo ya está registrado para otra persona.",
    CARGO_SIN_ROLES: "El cargo no tiene roles sugeridos. Indique al menos un rol.",
    // RF-002 V4: roles que dependen de una ficha
    ROL_REQUIERE_FICHA: (rol, opcion)=>`El rol ${rol} requiere una ficha vigente. Regístrela desde "${opcion}".`,
    RETIRO_CON_FICHA: (rol, opcion)=>`No se puede retirar el rol ${rol} porque la persona tiene una ficha vigente. Primero debe darla de baja desde "${opcion}".`
};

//# sourceMappingURL=users.constants.js.map