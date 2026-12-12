"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./change-user-role.dto"), exports);
_export_star(require("./create-user.dto"), exports);
_export_star(require("./reset-password.dto"), exports);
_export_star(require("./update-username.dto"), exports);
_export_star(require("./user-query.dto"), exports);
_export_star(require("./user-response.dto"), exports);
_export_star(require("./user-role.dto"), exports);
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