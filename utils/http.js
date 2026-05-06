Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HTTP = void 0;

var _createClass = function() {
    function r(e, t) {
        for (var n = 0; n < t.length; n++) {
            var r = t[n];
            r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), 
            Object.defineProperty(e, r.key, r);
        }
    }
    return function(e, t, n) {
        return t && r(e.prototype, t), n && r(e, n), e;
    };
}(), _const = require("const.js");

function _classCallCheck(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
}

var app = getApp(), HTTP = function() {
    function e() {
        _classCallCheck(this, e);
    }
    return _createClass(e, [ {
        key: "request",
        value: function(e) {
            var n = this, r = e.url, t = e.data, a = void 0 === t ? {} : t, u = e.method, o = void 0 === u ? "GET" : u;
            return new Promise(function(e, t) {
                n._request(r, e, t, a, o);
            });
        }
    }, {
        key: "_request",
        value: function(e, t, n) {
            var r = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : {}, a = 4 < arguments.length && void 0 !== arguments[4] ? arguments[4] : "GET";
            app.util.request({
                url: _const.urlPrefix + e,
                method: a,
                data: r,
                success: function(e) {
                    t(e.data);
                },
                fail: function(e) {
                    n(e);
                }
            });
        }
    }, {
        key: "getUrlParam",
        value: function(e, t) {
            var n = new RegExp("(^|&)" + t + "=([^&]*)(&|$)"), r = e.split("?")[1].match(n);
            return null != r ? unescape(r[2]) : null;
        }
    } ]), e;
}();

exports.HTTP = HTTP;