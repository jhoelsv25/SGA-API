"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./dto/create-menu-container.dto"), exports);
_export_star(require("./dto/create-menu-option.dto"), exports);
_export_star(require("./dto/create-module.dto"), exports);
_export_star(require("./dto/menu-response.dto"), exports);
_export_star(require("./dto/update-menu.dto"), exports);
_export_star(require("./dto/update-module.dto"), exports);
_export_star(require("./menus.controller"), exports);
_export_star(require("./menus.module"), exports);
_export_star(require("./menus.service"), exports);
_export_star(require("./repositories/menus.repository"), exports);
function _export_star(from, to) {
    Object.keys(from).forEach(function(k) {
        if (k !== "default" && !Object.prototype.hasOwnProperty.call(to, k)) {
            Object.defineProperty(to, k, {
                enumerable: true,
                get: function() {
                    return from[k];
                }
            });
        }
    });
    return from;
}

//# sourceMappingURL=index.js.map