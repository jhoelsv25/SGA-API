"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./in-app-notification.strategy"), exports);
_export_star(require("./email-notification.strategy"), exports);
_export_star(require("./push-notification.strategy"), exports);
_export_star(require("./webhook-notification.strategy"), exports);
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