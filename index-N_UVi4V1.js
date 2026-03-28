(function () {
  const Y = document.createElement("link").relList;
  if (Y && Y.supports && Y.supports("modulepreload")) return;
  for (const H of document.querySelectorAll('link[rel="modulepreload"]')) v(H);
  new MutationObserver((H) => {
    for (const L of H)
      if (L.type === "childList")
        for (const J of L.addedNodes)
          J.tagName === "LINK" && J.rel === "modulepreload" && v(J);
  }).observe(document, { childList: !0, subtree: !0 });
  function U(H) {
    const L = {};
    return (
      H.integrity && (L.integrity = H.integrity),
      H.referrerPolicy && (L.referrerPolicy = H.referrerPolicy),
      H.crossOrigin === "use-credentials"
        ? (L.credentials = "include")
        : H.crossOrigin === "anonymous"
          ? (L.credentials = "omit")
          : (L.credentials = "same-origin"),
      L
    );
  }
  function v(H) {
    if (H.ep) return;
    H.ep = !0;
    const L = U(H);
    fetch(H.href, L);
  }
})();
var xc = { exports: {} },
  Zu = {};
var M3;
function P6() {
  if (M3) return Zu;
  M3 = 1;
  var m = Symbol.for("react.transitional.element"),
    Y = Symbol.for("react.fragment");
  function U(v, H, L) {
    var J = null;
    if (
      (L !== void 0 && (J = "" + L),
      H.key !== void 0 && (J = "" + H.key),
      "key" in H)
    ) {
      L = {};
      for (var ml in H) ml !== "key" && (L[ml] = H[ml]);
    } else L = H;
    return (
      (H = L.ref),
      { $$typeof: m, type: v, key: J, ref: H !== void 0 ? H : null, props: L }
    );
  }
  return ((Zu.Fragment = Y), (Zu.jsx = U), (Zu.jsxs = U), Zu);
}
var j3;
function l4() {
  return (j3 || ((j3 = 1), (xc.exports = P6())), xc.exports);
}
var o = l4(),
  Ec = { exports: {} },
  X = {};
var _3;
function t4() {
  if (_3) return X;
  _3 = 1;
  var m = Symbol.for("react.transitional.element"),
    Y = Symbol.for("react.portal"),
    U = Symbol.for("react.fragment"),
    v = Symbol.for("react.strict_mode"),
    H = Symbol.for("react.profiler"),
    L = Symbol.for("react.consumer"),
    J = Symbol.for("react.context"),
    ml = Symbol.for("react.forward_ref"),
    N = Symbol.for("react.suspense"),
    T = Symbol.for("react.memo"),
    I = Symbol.for("react.lazy"),
    B = Symbol.for("react.activity"),
    tl = Symbol.iterator;
  function wl(d) {
    return d === null || typeof d != "object"
      ? null
      : ((d = (tl && d[tl]) || d["@@iterator"]),
        typeof d == "function" ? d : null);
  }
  var Kl = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Nl = Object.assign,
    Wl = {};
  function pl(d, z, A) {
    ((this.props = d),
      (this.context = z),
      (this.refs = Wl),
      (this.updater = A || Kl));
  }
  ((pl.prototype.isReactComponent = {}),
    (pl.prototype.setState = function (d, z) {
      if (typeof d != "object" && typeof d != "function" && d != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, d, z, "setState");
    }),
    (pl.prototype.forceUpdate = function (d) {
      this.updater.enqueueForceUpdate(this, d, "forceUpdate");
    }));
  function St() {}
  St.prototype = pl.prototype;
  function Ol(d, z, A) {
    ((this.props = d),
      (this.context = z),
      (this.refs = Wl),
      (this.updater = A || Kl));
  }
  var gl = (Ol.prototype = new St());
  ((gl.constructor = Ol), Nl(gl, pl.prototype), (gl.isPureReactComponent = !0));
  var et = Array.isArray;
  function Hl() {}
  var K = { H: null, A: null, T: null, S: null },
    Yl = Object.prototype.hasOwnProperty;
  function at(d, z, A) {
    var _ = A.ref;
    return {
      $$typeof: m,
      type: d,
      key: z,
      ref: _ !== void 0 ? _ : null,
      props: A,
    };
  }
  function kl(d, z) {
    return at(d.type, z, d.props);
  }
  function Fl(d) {
    return typeof d == "object" && d !== null && d.$$typeof === m;
  }
  function Tl(d) {
    var z = { "=": "=0", ":": "=2" };
    return (
      "$" +
      d.replace(/[=:]/g, function (A) {
        return z[A];
      })
    );
  }
  var Dt = /\/+/g;
  function Jl(d, z) {
    return typeof d == "object" && d !== null && d.key != null
      ? Tl("" + d.key)
      : z.toString(36);
  }
  function rt(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (
          (typeof d.status == "string"
            ? d.then(Hl, Hl)
            : ((d.status = "pending"),
              d.then(
                function (z) {
                  d.status === "pending" &&
                    ((d.status = "fulfilled"), (d.value = z));
                },
                function (z) {
                  d.status === "pending" &&
                    ((d.status = "rejected"), (d.reason = z));
                },
              )),
          d.status)
        ) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function b(d, z, A, _, G) {
    var w = typeof d;
    (w === "undefined" || w === "boolean") && (d = null);
    var ll = !1;
    if (d === null) ll = !0;
    else
      switch (w) {
        case "bigint":
        case "string":
        case "number":
          ll = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case m:
            case Y:
              ll = !0;
              break;
            case I:
              return ((ll = d._init), b(ll(d._payload), z, A, _, G));
          }
      }
    if (ll)
      return (
        (G = G(d)),
        (ll = _ === "" ? "." + Jl(d, 0) : _),
        et(G)
          ? ((A = ""),
            ll != null && (A = ll.replace(Dt, "$&/") + "/"),
            b(G, z, A, "", function (fe) {
              return fe;
            }))
          : G != null &&
            (Fl(G) &&
              (G = kl(
                G,
                A +
                  (G.key == null || (d && d.key === G.key)
                    ? ""
                    : ("" + G.key).replace(Dt, "$&/") + "/") +
                  ll,
              )),
            z.push(G)),
        1
      );
    ll = 0;
    var Rl = _ === "" ? "." : _ + ":";
    if (et(d))
      for (var Cl = 0; Cl < d.length; Cl++)
        ((_ = d[Cl]), (w = Rl + Jl(_, Cl)), (ll += b(_, z, A, w, G)));
    else if (((Cl = wl(d)), typeof Cl == "function"))
      for (d = Cl.call(d), Cl = 0; !(_ = d.next()).done; )
        ((_ = _.value), (w = Rl + Jl(_, Cl++)), (ll += b(_, z, A, w, G)));
    else if (w === "object") {
      if (typeof d.then == "function") return b(rt(d), z, A, _, G);
      throw (
        (z = String(d)),
        Error(
          "Objects are not valid as a React child (found: " +
            (z === "[object Object]"
              ? "object with keys {" + Object.keys(d).join(", ") + "}"
              : z) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return ll;
  }
  function M(d, z, A) {
    if (d == null) return d;
    var _ = [],
      G = 0;
    return (
      b(d, _, "", "", function (w) {
        return z.call(A, w, G++);
      }),
      _
    );
  }
  function p(d) {
    if (d._status === -1) {
      var z = d._result;
      ((z = z()),
        z.then(
          function (A) {
            (d._status === 0 || d._status === -1) &&
              ((d._status = 1), (d._result = A));
          },
          function (A) {
            (d._status === 0 || d._status === -1) &&
              ((d._status = 2), (d._result = A));
          },
        ),
        d._status === -1 && ((d._status = 0), (d._result = z)));
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var el =
      typeof reportError == "function"
        ? reportError
        : function (d) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var z = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof d == "object" &&
                  d !== null &&
                  typeof d.message == "string"
                    ? String(d.message)
                    : String(d),
                error: d,
              });
              if (!window.dispatchEvent(z)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", d);
              return;
            }
            console.error(d);
          },
    cl = {
      map: M,
      forEach: function (d, z, A) {
        M(
          d,
          function () {
            z.apply(this, arguments);
          },
          A,
        );
      },
      count: function (d) {
        var z = 0;
        return (
          M(d, function () {
            z++;
          }),
          z
        );
      },
      toArray: function (d) {
        return (
          M(d, function (z) {
            return z;
          }) || []
        );
      },
      only: function (d) {
        if (!Fl(d))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return d;
      },
    };
  return (
    (X.Activity = B),
    (X.Children = cl),
    (X.Component = pl),
    (X.Fragment = U),
    (X.Profiler = H),
    (X.PureComponent = Ol),
    (X.StrictMode = v),
    (X.Suspense = N),
    (X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = K),
    (X.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (d) {
        return K.H.useMemoCache(d);
      },
    }),
    (X.cache = function (d) {
      return function () {
        return d.apply(null, arguments);
      };
    }),
    (X.cacheSignal = function () {
      return null;
    }),
    (X.cloneElement = function (d, z, A) {
      if (d == null)
        throw Error(
          "The argument must be a React element, but you passed " + d + ".",
        );
      var _ = Nl({}, d.props),
        G = d.key;
      if (z != null)
        for (w in (z.key !== void 0 && (G = "" + z.key), z))
          !Yl.call(z, w) ||
            w === "key" ||
            w === "__self" ||
            w === "__source" ||
            (w === "ref" && z.ref === void 0) ||
            (_[w] = z[w]);
      var w = arguments.length - 2;
      if (w === 1) _.children = A;
      else if (1 < w) {
        for (var ll = Array(w), Rl = 0; Rl < w; Rl++)
          ll[Rl] = arguments[Rl + 2];
        _.children = ll;
      }
      return at(d.type, G, _);
    }),
    (X.createContext = function (d) {
      return (
        (d = {
          $$typeof: J,
          _currentValue: d,
          _currentValue2: d,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (d.Provider = d),
        (d.Consumer = { $$typeof: L, _context: d }),
        d
      );
    }),
    (X.createElement = function (d, z, A) {
      var _,
        G = {},
        w = null;
      if (z != null)
        for (_ in (z.key !== void 0 && (w = "" + z.key), z))
          Yl.call(z, _) &&
            _ !== "key" &&
            _ !== "__self" &&
            _ !== "__source" &&
            (G[_] = z[_]);
      var ll = arguments.length - 2;
      if (ll === 1) G.children = A;
      else if (1 < ll) {
        for (var Rl = Array(ll), Cl = 0; Cl < ll; Cl++)
          Rl[Cl] = arguments[Cl + 2];
        G.children = Rl;
      }
      if (d && d.defaultProps)
        for (_ in ((ll = d.defaultProps), ll))
          G[_] === void 0 && (G[_] = ll[_]);
      return at(d, w, G);
    }),
    (X.createRef = function () {
      return { current: null };
    }),
    (X.forwardRef = function (d) {
      return { $$typeof: ml, render: d };
    }),
    (X.isValidElement = Fl),
    (X.lazy = function (d) {
      return { $$typeof: I, _payload: { _status: -1, _result: d }, _init: p };
    }),
    (X.memo = function (d, z) {
      return { $$typeof: T, type: d, compare: z === void 0 ? null : z };
    }),
    (X.startTransition = function (d) {
      var z = K.T,
        A = {};
      K.T = A;
      try {
        var _ = d(),
          G = K.S;
        (G !== null && G(A, _),
          typeof _ == "object" &&
            _ !== null &&
            typeof _.then == "function" &&
            _.then(Hl, el));
      } catch (w) {
        el(w);
      } finally {
        (z !== null && A.types !== null && (z.types = A.types), (K.T = z));
      }
    }),
    (X.unstable_useCacheRefresh = function () {
      return K.H.useCacheRefresh();
    }),
    (X.use = function (d) {
      return K.H.use(d);
    }),
    (X.useActionState = function (d, z, A) {
      return K.H.useActionState(d, z, A);
    }),
    (X.useCallback = function (d, z) {
      return K.H.useCallback(d, z);
    }),
    (X.useContext = function (d) {
      return K.H.useContext(d);
    }),
    (X.useDebugValue = function () {}),
    (X.useDeferredValue = function (d, z) {
      return K.H.useDeferredValue(d, z);
    }),
    (X.useEffect = function (d, z) {
      return K.H.useEffect(d, z);
    }),
    (X.useEffectEvent = function (d) {
      return K.H.useEffectEvent(d);
    }),
    (X.useId = function () {
      return K.H.useId();
    }),
    (X.useImperativeHandle = function (d, z, A) {
      return K.H.useImperativeHandle(d, z, A);
    }),
    (X.useInsertionEffect = function (d, z) {
      return K.H.useInsertionEffect(d, z);
    }),
    (X.useLayoutEffect = function (d, z) {
      return K.H.useLayoutEffect(d, z);
    }),
    (X.useMemo = function (d, z) {
      return K.H.useMemo(d, z);
    }),
    (X.useOptimistic = function (d, z) {
      return K.H.useOptimistic(d, z);
    }),
    (X.useReducer = function (d, z, A) {
      return K.H.useReducer(d, z, A);
    }),
    (X.useRef = function (d) {
      return K.H.useRef(d);
    }),
    (X.useState = function (d) {
      return K.H.useState(d);
    }),
    (X.useSyncExternalStore = function (d, z, A) {
      return K.H.useSyncExternalStore(d, z, A);
    }),
    (X.useTransition = function () {
      return K.H.useTransition();
    }),
    (X.version = "19.2.4"),
    X
  );
}
var N3;
function _c() {
  return (N3 || ((N3 = 1), (Ec.exports = t4())), Ec.exports);
}
var il = _c(),
  zc = { exports: {} },
  Yu = {},
  Tc = { exports: {} },
  Ac = {};
var O3;
function e4() {
  return (
    O3 ||
      ((O3 = 1),
      (function (m) {
        function Y(b, M) {
          var p = b.length;
          b.push(M);
          l: for (; 0 < p; ) {
            var el = (p - 1) >>> 1,
              cl = b[el];
            if (0 < H(cl, M)) ((b[el] = M), (b[p] = cl), (p = el));
            else break l;
          }
        }
        function U(b) {
          return b.length === 0 ? null : b[0];
        }
        function v(b) {
          if (b.length === 0) return null;
          var M = b[0],
            p = b.pop();
          if (p !== M) {
            b[0] = p;
            l: for (var el = 0, cl = b.length, d = cl >>> 1; el < d; ) {
              var z = 2 * (el + 1) - 1,
                A = b[z],
                _ = z + 1,
                G = b[_];
              if (0 > H(A, p))
                _ < cl && 0 > H(G, A)
                  ? ((b[el] = G), (b[_] = p), (el = _))
                  : ((b[el] = A), (b[z] = p), (el = z));
              else if (_ < cl && 0 > H(G, p))
                ((b[el] = G), (b[_] = p), (el = _));
              else break l;
            }
          }
          return M;
        }
        function H(b, M) {
          var p = b.sortIndex - M.sortIndex;
          return p !== 0 ? p : b.id - M.id;
        }
        if (
          ((m.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var L = performance;
          m.unstable_now = function () {
            return L.now();
          };
        } else {
          var J = Date,
            ml = J.now();
          m.unstable_now = function () {
            return J.now() - ml;
          };
        }
        var N = [],
          T = [],
          I = 1,
          B = null,
          tl = 3,
          wl = !1,
          Kl = !1,
          Nl = !1,
          Wl = !1,
          pl = typeof setTimeout == "function" ? setTimeout : null,
          St = typeof clearTimeout == "function" ? clearTimeout : null,
          Ol = typeof setImmediate < "u" ? setImmediate : null;
        function gl(b) {
          for (var M = U(T); M !== null; ) {
            if (M.callback === null) v(T);
            else if (M.startTime <= b)
              (v(T), (M.sortIndex = M.expirationTime), Y(N, M));
            else break;
            M = U(T);
          }
        }
        function et(b) {
          if (((Nl = !1), gl(b), !Kl))
            if (U(N) !== null) ((Kl = !0), Hl || ((Hl = !0), Tl()));
            else {
              var M = U(T);
              M !== null && rt(et, M.startTime - b);
            }
        }
        var Hl = !1,
          K = -1,
          Yl = 5,
          at = -1;
        function kl() {
          return Wl ? !0 : !(m.unstable_now() - at < Yl);
        }
        function Fl() {
          if (((Wl = !1), Hl)) {
            var b = m.unstable_now();
            at = b;
            var M = !0;
            try {
              l: {
                ((Kl = !1), Nl && ((Nl = !1), St(K), (K = -1)), (wl = !0));
                var p = tl;
                try {
                  t: {
                    for (
                      gl(b), B = U(N);
                      B !== null && !(B.expirationTime > b && kl());
                    ) {
                      var el = B.callback;
                      if (typeof el == "function") {
                        ((B.callback = null), (tl = B.priorityLevel));
                        var cl = el(B.expirationTime <= b);
                        if (((b = m.unstable_now()), typeof cl == "function")) {
                          ((B.callback = cl), gl(b), (M = !0));
                          break t;
                        }
                        (B === U(N) && v(N), gl(b));
                      } else v(N);
                      B = U(N);
                    }
                    if (B !== null) M = !0;
                    else {
                      var d = U(T);
                      (d !== null && rt(et, d.startTime - b), (M = !1));
                    }
                  }
                  break l;
                } finally {
                  ((B = null), (tl = p), (wl = !1));
                }
                M = void 0;
              }
            } finally {
              M ? Tl() : (Hl = !1);
            }
          }
        }
        var Tl;
        if (typeof Ol == "function")
          Tl = function () {
            Ol(Fl);
          };
        else if (typeof MessageChannel < "u") {
          var Dt = new MessageChannel(),
            Jl = Dt.port2;
          ((Dt.port1.onmessage = Fl),
            (Tl = function () {
              Jl.postMessage(null);
            }));
        } else
          Tl = function () {
            pl(Fl, 0);
          };
        function rt(b, M) {
          K = pl(function () {
            b(m.unstable_now());
          }, M);
        }
        ((m.unstable_IdlePriority = 5),
          (m.unstable_ImmediatePriority = 1),
          (m.unstable_LowPriority = 4),
          (m.unstable_NormalPriority = 3),
          (m.unstable_Profiling = null),
          (m.unstable_UserBlockingPriority = 2),
          (m.unstable_cancelCallback = function (b) {
            b.callback = null;
          }),
          (m.unstable_forceFrameRate = function (b) {
            0 > b || 125 < b
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Yl = 0 < b ? Math.floor(1e3 / b) : 5);
          }),
          (m.unstable_getCurrentPriorityLevel = function () {
            return tl;
          }),
          (m.unstable_next = function (b) {
            switch (tl) {
              case 1:
              case 2:
              case 3:
                var M = 3;
                break;
              default:
                M = tl;
            }
            var p = tl;
            tl = M;
            try {
              return b();
            } finally {
              tl = p;
            }
          }),
          (m.unstable_requestPaint = function () {
            Wl = !0;
          }),
          (m.unstable_runWithPriority = function (b, M) {
            switch (b) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                b = 3;
            }
            var p = tl;
            tl = b;
            try {
              return M();
            } finally {
              tl = p;
            }
          }),
          (m.unstable_scheduleCallback = function (b, M, p) {
            var el = m.unstable_now();
            switch (
              (typeof p == "object" && p !== null
                ? ((p = p.delay),
                  (p = typeof p == "number" && 0 < p ? el + p : el))
                : (p = el),
              b)
            ) {
              case 1:
                var cl = -1;
                break;
              case 2:
                cl = 250;
                break;
              case 5:
                cl = 1073741823;
                break;
              case 4:
                cl = 1e4;
                break;
              default:
                cl = 5e3;
            }
            return (
              (cl = p + cl),
              (b = {
                id: I++,
                callback: M,
                priorityLevel: b,
                startTime: p,
                expirationTime: cl,
                sortIndex: -1,
              }),
              p > el
                ? ((b.sortIndex = p),
                  Y(T, b),
                  U(N) === null &&
                    b === U(T) &&
                    (Nl ? (St(K), (K = -1)) : (Nl = !0), rt(et, p - el)))
                : ((b.sortIndex = cl),
                  Y(N, b),
                  Kl || wl || ((Kl = !0), Hl || ((Hl = !0), Tl()))),
              b
            );
          }),
          (m.unstable_shouldYield = kl),
          (m.unstable_wrapCallback = function (b) {
            var M = tl;
            return function () {
              var p = tl;
              tl = M;
              try {
                return b.apply(this, arguments);
              } finally {
                tl = p;
              }
            };
          }));
      })(Ac)),
    Ac
  );
}
var D3;
function a4() {
  return (D3 || ((D3 = 1), (Tc.exports = e4())), Tc.exports);
}
var Mc = { exports: {} },
  $l = {};
var U3;
function u4() {
  if (U3) return $l;
  U3 = 1;
  var m = _c();
  function Y(N) {
    var T = "https://react.dev/errors/" + N;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var I = 2; I < arguments.length; I++)
        T += "&args[]=" + encodeURIComponent(arguments[I]);
    }
    return (
      "Minified React error #" +
      N +
      "; visit " +
      T +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function U() {}
  var v = {
      d: {
        f: U,
        r: function () {
          throw Error(Y(522));
        },
        D: U,
        C: U,
        L: U,
        m: U,
        X: U,
        S: U,
        M: U,
      },
      p: 0,
      findDOMNode: null,
    },
    H = Symbol.for("react.portal");
  function L(N, T, I) {
    var B =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: H,
      key: B == null ? null : "" + B,
      children: N,
      containerInfo: T,
      implementation: I,
    };
  }
  var J = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function ml(N, T) {
    if (N === "font") return "";
    if (typeof T == "string") return T === "use-credentials" ? T : "";
  }
  return (
    ($l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = v),
    ($l.createPortal = function (N, T) {
      var I =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!T || (T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11))
        throw Error(Y(299));
      return L(N, T, null, I);
    }),
    ($l.flushSync = function (N) {
      var T = J.T,
        I = v.p;
      try {
        if (((J.T = null), (v.p = 2), N)) return N();
      } finally {
        ((J.T = T), (v.p = I), v.d.f());
      }
    }),
    ($l.preconnect = function (N, T) {
      typeof N == "string" &&
        (T
          ? ((T = T.crossOrigin),
            (T =
              typeof T == "string"
                ? T === "use-credentials"
                  ? T
                  : ""
                : void 0))
          : (T = null),
        v.d.C(N, T));
    }),
    ($l.prefetchDNS = function (N) {
      typeof N == "string" && v.d.D(N);
    }),
    ($l.preinit = function (N, T) {
      if (typeof N == "string" && T && typeof T.as == "string") {
        var I = T.as,
          B = ml(I, T.crossOrigin),
          tl = typeof T.integrity == "string" ? T.integrity : void 0,
          wl = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
        I === "style"
          ? v.d.S(N, typeof T.precedence == "string" ? T.precedence : void 0, {
              crossOrigin: B,
              integrity: tl,
              fetchPriority: wl,
            })
          : I === "script" &&
            v.d.X(N, {
              crossOrigin: B,
              integrity: tl,
              fetchPriority: wl,
              nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            });
      }
    }),
    ($l.preinitModule = function (N, T) {
      if (typeof N == "string")
        if (typeof T == "object" && T !== null) {
          if (T.as == null || T.as === "script") {
            var I = ml(T.as, T.crossOrigin);
            v.d.M(N, {
              crossOrigin: I,
              integrity: typeof T.integrity == "string" ? T.integrity : void 0,
              nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            });
          }
        } else T == null && v.d.M(N);
    }),
    ($l.preload = function (N, T) {
      if (
        typeof N == "string" &&
        typeof T == "object" &&
        T !== null &&
        typeof T.as == "string"
      ) {
        var I = T.as,
          B = ml(I, T.crossOrigin);
        v.d.L(N, I, {
          crossOrigin: B,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          type: typeof T.type == "string" ? T.type : void 0,
          fetchPriority:
            typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
          referrerPolicy:
            typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
          imageSrcSet:
            typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
          imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
          media: typeof T.media == "string" ? T.media : void 0,
        });
      }
    }),
    ($l.preloadModule = function (N, T) {
      if (typeof N == "string")
        if (T) {
          var I = ml(T.as, T.crossOrigin);
          v.d.m(N, {
            as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
            crossOrigin: I,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          });
        } else v.d.m(N);
    }),
    ($l.requestFormReset = function (N) {
      v.d.r(N);
    }),
    ($l.unstable_batchedUpdates = function (N, T) {
      return N(T);
    }),
    ($l.useFormState = function (N, T, I) {
      return J.H.useFormState(N, T, I);
    }),
    ($l.useFormStatus = function () {
      return J.H.useHostTransitionStatus();
    }),
    ($l.version = "19.2.4"),
    $l
  );
}
var H3;
function L3() {
  if (H3) return Mc.exports;
  H3 = 1;
  function m() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (Y) {
        console.error(Y);
      }
  }
  return (m(), (Mc.exports = u4()), Mc.exports);
}
var R3;
function n4() {
  if (R3) return Yu;
  R3 = 1;
  var m = a4(),
    Y = _c(),
    U = L3();
  function v(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return (
      "Minified React error #" +
      l +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function H(l) {
    return !(!l || (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11));
  }
  function L(l) {
    var t = l,
      e = l;
    if (l.alternate) for (; t.return; ) t = t.return;
    else {
      l = t;
      do ((t = l), (t.flags & 4098) !== 0 && (e = t.return), (l = t.return));
      while (l);
    }
    return t.tag === 3 ? e : null;
  }
  function J(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (
        (t === null && ((l = l.alternate), l !== null && (t = l.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function ml(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (
        (t === null && ((l = l.alternate), l !== null && (t = l.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function N(l) {
    if (L(l) !== l) throw Error(v(188));
  }
  function T(l) {
    var t = l.alternate;
    if (!t) {
      if (((t = L(l)), t === null)) throw Error(v(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (((a = u.return), a !== null)) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return (N(u), l);
          if (n === a) return (N(u), t);
          n = n.sibling;
        }
        throw Error(v(188));
      }
      if (e.return !== a.return) ((e = u), (a = n));
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            ((i = !0), (e = u), (a = n));
            break;
          }
          if (c === a) {
            ((i = !0), (a = u), (e = n));
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              ((i = !0), (e = n), (a = u));
              break;
            }
            if (c === a) {
              ((i = !0), (a = n), (e = u));
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(v(189));
        }
      }
      if (e.alternate !== a) throw Error(v(190));
    }
    if (e.tag !== 3) throw Error(v(188));
    return e.stateNode.current === e ? l : t;
  }
  function I(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (((t = I(l)), t !== null)) return t;
      l = l.sibling;
    }
    return null;
  }
  var B = Object.assign,
    tl = Symbol.for("react.element"),
    wl = Symbol.for("react.transitional.element"),
    Kl = Symbol.for("react.portal"),
    Nl = Symbol.for("react.fragment"),
    Wl = Symbol.for("react.strict_mode"),
    pl = Symbol.for("react.profiler"),
    St = Symbol.for("react.consumer"),
    Ol = Symbol.for("react.context"),
    gl = Symbol.for("react.forward_ref"),
    et = Symbol.for("react.suspense"),
    Hl = Symbol.for("react.suspense_list"),
    K = Symbol.for("react.memo"),
    Yl = Symbol.for("react.lazy"),
    at = Symbol.for("react.activity"),
    kl = Symbol.for("react.memo_cache_sentinel"),
    Fl = Symbol.iterator;
  function Tl(l) {
    return l === null || typeof l != "object"
      ? null
      : ((l = (Fl && l[Fl]) || l["@@iterator"]),
        typeof l == "function" ? l : null);
  }
  var Dt = Symbol.for("react.client.reference");
  function Jl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === Dt ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Nl:
        return "Fragment";
      case pl:
        return "Profiler";
      case Wl:
        return "StrictMode";
      case et:
        return "Suspense";
      case Hl:
        return "SuspenseList";
      case at:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Kl:
          return "Portal";
        case Ol:
          return l.displayName || "Context";
        case St:
          return (l._context.displayName || "Context") + ".Consumer";
        case gl:
          var t = l.render;
          return (
            (l = l.displayName),
            l ||
              ((l = t.displayName || t.name || ""),
              (l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef")),
            l
          );
        case K:
          return (
            (t = l.displayName || null),
            t !== null ? t : Jl(l.type) || "Memo"
          );
        case Yl:
          ((t = l._payload), (l = l._init));
          try {
            return Jl(l(t));
          } catch {}
      }
    return null;
  }
  var rt = Array.isArray,
    b = Y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    M = U.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    p = { pending: !1, data: null, method: null, action: null },
    el = [],
    cl = -1;
  function d(l) {
    return { current: l };
  }
  function z(l) {
    0 > cl || ((l.current = el[cl]), (el[cl] = null), cl--);
  }
  function A(l, t) {
    (cl++, (el[cl] = l.current), (l.current = t));
  }
  var _ = d(null),
    G = d(null),
    w = d(null),
    ll = d(null);
  function Rl(l, t) {
    switch ((A(w, t), A(G, l), A(_, null), t.nodeType)) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? k5(l) : 0;
        break;
      default:
        if (((l = t.tagName), (t = t.namespaceURI)))
          ((t = k5(t)), (l = F5(t, l)));
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    (z(_), A(_, l));
  }
  function Cl() {
    (z(_), z(G), z(w));
  }
  function fe(l) {
    l.memoizedState !== null && A(ll, l);
    var t = _.current,
      e = F5(t, l.type);
    t !== e && (A(G, l), A(_, e));
  }
  function He(l) {
    (G.current === l && (z(_), z(G)),
      ll.current === l && (z(ll), (Hu._currentValue = p)));
  }
  var Re, Lu;
  function Qt(l) {
    if (Re === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        ((Re = (t && t[1]) || ""),
          (Lu =
            -1 <
            e.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < e.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Re +
      l +
      Lu
    );
  }
  var Xa = !1;
  function Be(l, t) {
    if (!l || Xa) return "";
    Xa = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var E = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(E.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(E, []);
                } catch (C) {
                  var g = C;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (C) {
                  g = C;
                }
                l.call(E.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (C) {
                g = C;
              }
              (E = l()) &&
                typeof E.catch == "function" &&
                E.catch(function () {});
            }
          } catch (C) {
            if (C && g && typeof C.stack == "string") return [C.stack, g.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      u &&
        u.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var n = a.DetermineComponentFrameRoot(),
        i = n[0],
        c = n[1];
      if (i && c) {
        var f = i.split(`
`),
          y = c.split(`
`);
        for (
          u = a = 0;
          a < f.length && !f[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; u < y.length && !y[u].includes("DetermineComponentFrameRoot"); )
          u++;
        if (a === f.length || u === y.length)
          for (
            a = f.length - 1, u = y.length - 1;
            1 <= a && 0 <= u && f[a] !== y[u];
          )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (f[a] !== y[u]) {
            if (a !== 1 || u !== 1)
              do
                if ((a--, u--, 0 > u || f[a] !== y[u])) {
                  var S =
                    `
` + f[a].replace(" at new ", " at ");
                  return (
                    l.displayName &&
                      S.includes("<anonymous>") &&
                      (S = S.replace("<anonymous>", l.displayName)),
                    S
                  );
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      ((Xa = !1), (Error.prepareStackTrace = e));
    }
    return (e = l ? l.displayName || l.name : "") ? Qt(e) : "";
  }
  function i1(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Qt(l.type);
      case 16:
        return Qt("Lazy");
      case 13:
        return l.child !== t && t !== null
          ? Qt("Suspense Fallback")
          : Qt("Suspense");
      case 19:
        return Qt("SuspenseList");
      case 0:
      case 15:
        return Be(l.type, !1);
      case 11:
        return Be(l.type.render, !1);
      case 1:
        return Be(l.type, !0);
      case 31:
        return Qt("Activity");
      default:
        return "";
    }
  }
  function Gu(l) {
    try {
      var t = "",
        e = null;
      do ((t += i1(l, e)), (e = l), (l = l.return));
      while (l);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Qa = Object.prototype.hasOwnProperty,
    Va = m.unstable_scheduleCallback,
    wa = m.unstable_cancelCallback,
    c1 = m.unstable_shouldYield,
    f1 = m.unstable_requestPaint,
    Il = m.unstable_now,
    Xu = m.unstable_getCurrentPriorityLevel,
    Qu = m.unstable_ImmediatePriority,
    aa = m.unstable_UserBlockingPriority,
    qe = m.unstable_NormalPriority,
    Ze = m.unstable_LowPriority,
    Vu = m.unstable_IdlePriority,
    s1 = m.log,
    o1 = m.unstable_setDisableYieldValue,
    Ye = null,
    Pl = null;
  function Ut(l) {
    if (
      (typeof s1 == "function" && o1(l),
      Pl && typeof Pl.setStrictMode == "function")
    )
      try {
        Pl.setStrictMode(Ye, l);
      } catch {}
  }
  var lt = Math.clz32 ? Math.clz32 : Bl,
    j = Math.log,
    Z = Math.LN2;
  function Bl(l) {
    return ((l >>>= 0), l === 0 ? 32 : (31 - ((j(l) / Z) | 0)) | 0);
  }
  var Dl = 256,
    ut = 262144,
    mt = 4194304;
  function qt(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function Zt(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0,
      n = l.suspendedLanes,
      i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return (
      c !== 0
        ? ((a = c & ~n),
          a !== 0
            ? (u = qt(a))
            : ((i &= c),
              i !== 0
                ? (u = qt(i))
                : e || ((e = c & ~l), e !== 0 && (u = qt(e)))))
        : ((c = a & ~n),
          c !== 0
            ? (u = qt(c))
            : i !== 0
              ? (u = qt(i))
              : e || ((e = a & ~l), e !== 0 && (u = qt(e)))),
      u === 0
        ? 0
        : t !== 0 &&
            t !== u &&
            (t & n) === 0 &&
            ((n = u & -u),
            (e = t & -t),
            n >= e || (n === 32 && (e & 4194048) !== 0))
          ? t
          : u
    );
  }
  function se(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function wu(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ka() {
    var l = mt;
    return ((mt <<= 1), (mt & 62914560) === 0 && (mt = 4194304), l);
  }
  function Ja(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function $a(l, t) {
    ((l.pendingLanes |= t),
      t !== 268435456 &&
        ((l.suspendedLanes = 0), (l.pingedLanes = 0), (l.warmLanes = 0)));
  }
  function G3(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    ((l.pendingLanes = e),
      (l.suspendedLanes = 0),
      (l.pingedLanes = 0),
      (l.warmLanes = 0),
      (l.expiredLanes &= e),
      (l.entangledLanes &= e),
      (l.errorRecoveryDisabledLanes &= e),
      (l.shellSuspendCounter = 0));
    var c = l.entanglements,
      f = l.expirationTimes,
      y = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var S = 31 - lt(e),
        E = 1 << S;
      ((c[S] = 0), (f[S] = -1));
      var g = y[S];
      if (g !== null)
        for (y[S] = null, S = 0; S < g.length; S++) {
          var C = g[S];
          C !== null && (C.lane &= -536870913);
        }
      e &= ~E;
    }
    (a !== 0 && Oc(l, a, 0),
      n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t)));
  }
  function Oc(l, t, e) {
    ((l.pendingLanes |= t), (l.suspendedLanes &= ~t));
    var a = 31 - lt(t);
    ((l.entangledLanes |= t),
      (l.entanglements[a] = l.entanglements[a] | 1073741824 | (e & 261930)));
  }
  function Dc(l, t) {
    var e = (l.entangledLanes |= t);
    for (l = l.entanglements; e; ) {
      var a = 31 - lt(e),
        u = 1 << a;
      ((u & t) | (l[a] & t) && (l[a] |= t), (e &= ~u));
    }
  }
  function Uc(l, t) {
    var e = t & -t;
    return (
      (e = (e & 42) !== 0 ? 1 : d1(e)),
      (e & (l.suspendedLanes | t)) !== 0 ? 0 : e
    );
  }
  function d1(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function r1(l) {
    return (
      (l &= -l),
      2 < l ? (8 < l ? ((l & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Hc() {
    var l = M.p;
    return l !== 0 ? l : ((l = window.event), l === void 0 ? 32 : p3(l.type));
  }
  function Rc(l, t) {
    var e = M.p;
    try {
      return ((M.p = l), t());
    } finally {
      M.p = e;
    }
  }
  var oe = Math.random().toString(36).slice(2),
    Ll = "__reactFiber$" + oe,
    nt = "__reactProps$" + oe,
    ua = "__reactContainer$" + oe,
    m1 = "__reactEvents$" + oe,
    X3 = "__reactListeners$" + oe,
    Q3 = "__reactHandles$" + oe,
    Bc = "__reactResources$" + oe,
    Wa = "__reactMarker$" + oe;
  function v1(l) {
    (delete l[Ll], delete l[nt], delete l[m1], delete l[X3], delete l[Q3]);
  }
  function na(l) {
    var t = l[Ll];
    if (t) return t;
    for (var e = l.parentNode; e; ) {
      if ((t = e[ua] || e[Ll])) {
        if (
          ((e = t.alternate),
          t.child !== null || (e !== null && e.child !== null))
        )
          for (l = u3(l); l !== null; ) {
            if ((e = l[Ll])) return e;
            l = u3(l);
          }
        return t;
      }
      ((l = e), (e = l.parentNode));
    }
    return null;
  }
  function ia(l) {
    if ((l = l[Ll] || l[ua])) {
      var t = l.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return l;
    }
    return null;
  }
  function ka(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(v(33));
  }
  function ca(l) {
    var t = l[Bc];
    return (
      t ||
        (t = l[Bc] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function ql(l) {
    l[Wa] = !0;
  }
  var qc = new Set(),
    Zc = {};
  function Le(l, t) {
    (fa(l, t), fa(l + "Capture", t));
  }
  function fa(l, t) {
    for (Zc[l] = t, l = 0; l < t.length; l++) qc.add(t[l]);
  }
  var V3 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Yc = {},
    Lc = {};
  function w3(l) {
    return Qa.call(Lc, l)
      ? !0
      : Qa.call(Yc, l)
        ? !1
        : V3.test(l)
          ? (Lc[l] = !0)
          : ((Yc[l] = !0), !1);
  }
  function Ku(l, t, e) {
    if (w3(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, "" + e);
      }
  }
  function Ju(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, "" + e);
    }
  }
  function Vt(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, "" + a);
    }
  }
  function xt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Gc(l) {
    var t = l.type;
    return (
      (l = l.nodeName) &&
      l.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function K3(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
    if (
      !l.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var u = a.get,
        n = a.set;
      return (
        Object.defineProperty(l, t, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (i) {
            ((e = "" + i), n.call(this, i));
          },
        }),
        Object.defineProperty(l, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return e;
          },
          setValue: function (i) {
            e = "" + i;
          },
          stopTracking: function () {
            ((l._valueTracker = null), delete l[t]);
          },
        }
      );
    }
  }
  function h1(l) {
    if (!l._valueTracker) {
      var t = Gc(l) ? "checked" : "value";
      l._valueTracker = K3(l, t, "" + l[t]);
    }
  }
  function Xc(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(),
      a = "";
    return (
      l && (a = Gc(l) ? (l.checked ? "true" : "false") : l.value),
      (l = a),
      l !== e ? (t.setValue(l), !0) : !1
    );
  }
  function $u(l) {
    if (
      ((l = l || (typeof document < "u" ? document : void 0)), typeof l > "u")
    )
      return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var J3 = /[\n"\\]/g;
  function Et(l) {
    return l.replace(J3, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function y1(l, t, e, a, u, n, i, c) {
    ((l.name = ""),
      i != null &&
      typeof i != "function" &&
      typeof i != "symbol" &&
      typeof i != "boolean"
        ? (l.type = i)
        : l.removeAttribute("type"),
      t != null
        ? i === "number"
          ? ((t === 0 && l.value === "") || l.value != t) &&
            (l.value = "" + xt(t))
          : l.value !== "" + xt(t) && (l.value = "" + xt(t))
        : (i !== "submit" && i !== "reset") || l.removeAttribute("value"),
      t != null
        ? g1(l, i, xt(t))
        : e != null
          ? g1(l, i, xt(e))
          : a != null && l.removeAttribute("value"),
      u == null && n != null && (l.defaultChecked = !!n),
      u != null &&
        (l.checked = u && typeof u != "function" && typeof u != "symbol"),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (l.name = "" + xt(c))
        : l.removeAttribute("name"));
  }
  function Qc(l, t, e, a, u, n, i, c) {
    if (
      (n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        typeof n != "boolean" &&
        (l.type = n),
      t != null || e != null)
    ) {
      if (!((n !== "submit" && n !== "reset") || t != null)) {
        h1(l);
        return;
      }
      ((e = e != null ? "" + xt(e) : ""),
        (t = t != null ? "" + xt(t) : e),
        c || t === l.value || (l.value = t),
        (l.defaultValue = t));
    }
    ((a = a ?? u),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (l.checked = c ? l.checked : !!a),
      (l.defaultChecked = !!a),
      i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (l.name = i),
      h1(l));
  }
  function g1(l, t, e) {
    (t === "number" && $u(l.ownerDocument) === l) ||
      l.defaultValue === "" + e ||
      (l.defaultValue = "" + e);
  }
  function sa(l, t, e, a) {
    if (((l = l.options), t)) {
      t = {};
      for (var u = 0; u < e.length; u++) t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        ((u = t.hasOwnProperty("$" + l[e].value)),
          l[e].selected !== u && (l[e].selected = u),
          u && a && (l[e].defaultSelected = !0));
    } else {
      for (e = "" + xt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          ((l[u].selected = !0), a && (l[u].defaultSelected = !0));
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Vc(l, t, e) {
    if (
      t != null &&
      ((t = "" + xt(t)), t !== l.value && (l.value = t), e == null)
    ) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + xt(e) : "";
  }
  function wc(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(v(92));
        if (rt(a)) {
          if (1 < a.length) throw Error(v(93));
          a = a[0];
        }
        e = a;
      }
      (e == null && (e = ""), (t = e));
    }
    ((e = xt(t)),
      (l.defaultValue = e),
      (a = l.textContent),
      a === e && a !== "" && a !== null && (l.value = a),
      h1(l));
  }
  function oa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var $3 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Kc(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === ""
      ? a
        ? l.setProperty(t, "")
        : t === "float"
          ? (l.cssFloat = "")
          : (l[t] = "")
      : a
        ? l.setProperty(t, e)
        : typeof e != "number" || e === 0 || $3.has(t)
          ? t === "float"
            ? (l.cssFloat = e)
            : (l[t] = ("" + e).trim())
          : (l[t] = e + "px");
  }
  function Jc(l, t, e) {
    if (t != null && typeof t != "object") throw Error(v(62));
    if (((l = l.style), e != null)) {
      for (var a in e)
        !e.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? l.setProperty(a, "")
            : a === "float"
              ? (l.cssFloat = "")
              : (l[a] = ""));
      for (var u in t)
        ((a = t[u]), t.hasOwnProperty(u) && e[u] !== a && Kc(l, u, a));
    } else for (var n in t) t.hasOwnProperty(n) && Kc(l, n, t[n]);
  }
  function C1(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var W3 = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    k3 =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Wu(l) {
    return k3.test("" + l)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : l;
  }
  function wt() {}
  var b1 = null;
  function p1(l) {
    return (
      (l = l.target || l.srcElement || window),
      l.correspondingUseElement && (l = l.correspondingUseElement),
      l.nodeType === 3 ? l.parentNode : l
    );
  }
  var da = null,
    ra = null;
  function $c(l) {
    var t = ia(l);
    if (t && (l = t.stateNode)) {
      var e = l[nt] || null;
      l: switch (((l = t.stateNode), t.type)) {
        case "input":
          if (
            (y1(
              l,
              e.value,
              e.defaultValue,
              e.defaultValue,
              e.checked,
              e.defaultChecked,
              e.type,
              e.name,
            ),
            (t = e.name),
            e.type === "radio" && t != null)
          ) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (
              e = e.querySelectorAll(
                'input[name="' + Et("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < e.length;
              t++
            ) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[nt] || null;
                if (!u) throw Error(v(90));
                y1(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name,
                );
              }
            }
            for (t = 0; t < e.length; t++)
              ((a = e[t]), a.form === l.form && Xc(a));
          }
          break l;
        case "textarea":
          Vc(l, e.value, e.defaultValue);
          break l;
        case "select":
          ((t = e.value), t != null && sa(l, !!e.multiple, t, !1));
      }
    }
  }
  var S1 = !1;
  function Wc(l, t, e) {
    if (S1) return l(t, e);
    S1 = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (
        ((S1 = !1),
        (da !== null || ra !== null) &&
          (qn(), da && ((t = da), (l = ra), (ra = da = null), $c(t), l)))
      )
        for (t = 0; t < l.length; t++) $c(l[t]);
    }
  }
  function Fa(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[nt] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((a = !a.disabled) ||
          ((l = l.type),
          (a = !(
            l === "button" ||
            l === "input" ||
            l === "select" ||
            l === "textarea"
          ))),
          (l = !a));
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function") throw Error(v(231, t, typeof e));
    return e;
  }
  var Kt = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    x1 = !1;
  if (Kt)
    try {
      var Ia = {};
      (Object.defineProperty(Ia, "passive", {
        get: function () {
          x1 = !0;
        },
      }),
        window.addEventListener("test", Ia, Ia),
        window.removeEventListener("test", Ia, Ia));
    } catch {
      x1 = !1;
    }
  var de = null,
    E1 = null,
    ku = null;
  function kc() {
    if (ku) return ku;
    var l,
      t = E1,
      e = t.length,
      a,
      u = "value" in de ? de.value : de.textContent,
      n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++);
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++);
    return (ku = u.slice(l, 1 < a ? 1 - a : void 0));
  }
  function Fu(l) {
    var t = l.keyCode;
    return (
      "charCode" in l
        ? ((l = l.charCode), l === 0 && t === 13 && (l = 13))
        : (l = t),
      l === 10 && (l = 13),
      32 <= l || l === 13 ? l : 0
    );
  }
  function Iu() {
    return !0;
  }
  function Fc() {
    return !1;
  }
  function it(l) {
    function t(e, a, u, n, i) {
      ((this._reactName = e),
        (this._targetInst = u),
        (this.type = a),
        (this.nativeEvent = n),
        (this.target = i),
        (this.currentTarget = null));
      for (var c in l)
        l.hasOwnProperty(c) && ((e = l[c]), (this[c] = e ? e(n) : n[c]));
      return (
        (this.isDefaultPrevented = (
          n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1
        )
          ? Iu
          : Fc),
        (this.isPropagationStopped = Fc),
        this
      );
    }
    return (
      B(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var e = this.nativeEvent;
          e &&
            (e.preventDefault
              ? e.preventDefault()
              : typeof e.returnValue != "unknown" && (e.returnValue = !1),
            (this.isDefaultPrevented = Iu));
        },
        stopPropagation: function () {
          var e = this.nativeEvent;
          e &&
            (e.stopPropagation
              ? e.stopPropagation()
              : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
            (this.isPropagationStopped = Iu));
        },
        persist: function () {},
        isPersistent: Iu,
      }),
      t
    );
  }
  var Ge = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (l) {
        return l.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Pu = it(Ge),
    Pa = B({}, Ge, { view: 0, detail: 0 }),
    F3 = it(Pa),
    z1,
    T1,
    lu,
    ln = B({}, Pa, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: M1,
      button: 0,
      buttons: 0,
      relatedTarget: function (l) {
        return l.relatedTarget === void 0
          ? l.fromElement === l.srcElement
            ? l.toElement
            : l.fromElement
          : l.relatedTarget;
      },
      movementX: function (l) {
        return "movementX" in l
          ? l.movementX
          : (l !== lu &&
              (lu && l.type === "mousemove"
                ? ((z1 = l.screenX - lu.screenX), (T1 = l.screenY - lu.screenY))
                : (T1 = z1 = 0),
              (lu = l)),
            z1);
      },
      movementY: function (l) {
        return "movementY" in l ? l.movementY : T1;
      },
    }),
    Ic = it(ln),
    I3 = B({}, ln, { dataTransfer: 0 }),
    P3 = it(I3),
    l2 = B({}, Pa, { relatedTarget: 0 }),
    A1 = it(l2),
    t2 = B({}, Ge, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    e2 = it(t2),
    a2 = B({}, Ge, {
      clipboardData: function (l) {
        return "clipboardData" in l ? l.clipboardData : window.clipboardData;
      },
    }),
    u2 = it(a2),
    n2 = B({}, Ge, { data: 0 }),
    Pc = it(n2),
    i2 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    c2 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    f2 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function s2(l) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(l)
      : (l = f2[l])
        ? !!t[l]
        : !1;
  }
  function M1() {
    return s2;
  }
  var o2 = B({}, Pa, {
      key: function (l) {
        if (l.key) {
          var t = i2[l.key] || l.key;
          if (t !== "Unidentified") return t;
        }
        return l.type === "keypress"
          ? ((l = Fu(l)), l === 13 ? "Enter" : String.fromCharCode(l))
          : l.type === "keydown" || l.type === "keyup"
            ? c2[l.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: M1,
      charCode: function (l) {
        return l.type === "keypress" ? Fu(l) : 0;
      },
      keyCode: function (l) {
        return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
      },
      which: function (l) {
        return l.type === "keypress"
          ? Fu(l)
          : l.type === "keydown" || l.type === "keyup"
            ? l.keyCode
            : 0;
      },
    }),
    d2 = it(o2),
    r2 = B({}, ln, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    lf = it(r2),
    m2 = B({}, Pa, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: M1,
    }),
    v2 = it(m2),
    h2 = B({}, Ge, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    y2 = it(h2),
    g2 = B({}, ln, {
      deltaX: function (l) {
        return "deltaX" in l
          ? l.deltaX
          : "wheelDeltaX" in l
            ? -l.wheelDeltaX
            : 0;
      },
      deltaY: function (l) {
        return "deltaY" in l
          ? l.deltaY
          : "wheelDeltaY" in l
            ? -l.wheelDeltaY
            : "wheelDelta" in l
              ? -l.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    C2 = it(g2),
    b2 = B({}, Ge, { newState: 0, oldState: 0 }),
    p2 = it(b2),
    S2 = [9, 13, 27, 32],
    j1 = Kt && "CompositionEvent" in window,
    tu = null;
  Kt && "documentMode" in document && (tu = document.documentMode);
  var x2 = Kt && "TextEvent" in window && !tu,
    tf = Kt && (!j1 || (tu && 8 < tu && 11 >= tu)),
    ef = " ",
    af = !1;
  function uf(l, t) {
    switch (l) {
      case "keyup":
        return S2.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function nf(l) {
    return (
      (l = l.detail),
      typeof l == "object" && "data" in l ? l.data : null
    );
  }
  var ma = !1;
  function E2(l, t) {
    switch (l) {
      case "compositionend":
        return nf(t);
      case "keypress":
        return t.which !== 32 ? null : ((af = !0), ef);
      case "textInput":
        return ((l = t.data), l === ef && af ? null : l);
      default:
        return null;
    }
  }
  function z2(l, t) {
    if (ma)
      return l === "compositionend" || (!j1 && uf(l, t))
        ? ((l = kc()), (ku = E1 = de = null), (ma = !1), l)
        : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return tf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var T2 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function cf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!T2[l.type] : t === "textarea";
  }
  function ff(l, t, e, a) {
    (da ? (ra ? ra.push(a) : (ra = [a])) : (da = a),
      (t = Vn(t, "onChange")),
      0 < t.length &&
        ((e = new Pu("onChange", "change", null, e, a)),
        l.push({ event: e, listeners: t })));
  }
  var eu = null,
    au = null;
  function A2(l) {
    V5(l, 0);
  }
  function tn(l) {
    var t = ka(l);
    if (Xc(t)) return l;
  }
  function sf(l, t) {
    if (l === "change") return t;
  }
  var of = !1;
  if (Kt) {
    var _1;
    if (Kt) {
      var N1 = "oninput" in document;
      if (!N1) {
        var df = document.createElement("div");
        (df.setAttribute("oninput", "return;"),
          (N1 = typeof df.oninput == "function"));
      }
      _1 = N1;
    } else _1 = !1;
    of = _1 && (!document.documentMode || 9 < document.documentMode);
  }
  function rf() {
    eu && (eu.detachEvent("onpropertychange", mf), (au = eu = null));
  }
  function mf(l) {
    if (l.propertyName === "value" && tn(au)) {
      var t = [];
      (ff(t, au, l, p1(l)), Wc(A2, t));
    }
  }
  function M2(l, t, e) {
    l === "focusin"
      ? (rf(), (eu = t), (au = e), eu.attachEvent("onpropertychange", mf))
      : l === "focusout" && rf();
  }
  function j2(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return tn(au);
  }
  function _2(l, t) {
    if (l === "click") return tn(t);
  }
  function N2(l, t) {
    if (l === "input" || l === "change") return tn(t);
  }
  function O2(l, t) {
    return (l === t && (l !== 0 || 1 / l === 1 / t)) || (l !== l && t !== t);
  }
  var vt = typeof Object.is == "function" ? Object.is : O2;
  function uu(l, t) {
    if (vt(l, t)) return !0;
    if (
      typeof l != "object" ||
      l === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var e = Object.keys(l),
      a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Qa.call(t, u) || !vt(l[u], t[u])) return !1;
    }
    return !0;
  }
  function vf(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function hf(l, t) {
    var e = vf(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (((a = l + e.textContent.length), l <= t && a >= t))
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = vf(e);
    }
  }
  function yf(l, t) {
    return l && t
      ? l === t
        ? !0
        : l && l.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? yf(l, t.parentNode)
            : "contains" in l
              ? l.contains(t)
              : l.compareDocumentPosition
                ? !!(l.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function gf(l) {
    l =
      l != null &&
      l.ownerDocument != null &&
      l.ownerDocument.defaultView != null
        ? l.ownerDocument.defaultView
        : window;
    for (var t = $u(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = $u(l.document);
    }
    return t;
  }
  function O1(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (l.type === "text" ||
          l.type === "search" ||
          l.type === "tel" ||
          l.type === "url" ||
          l.type === "password")) ||
        t === "textarea" ||
        l.contentEditable === "true")
    );
  }
  var D2 = Kt && "documentMode" in document && 11 >= document.documentMode,
    va = null,
    D1 = null,
    nu = null,
    U1 = !1;
  function Cf(l, t, e) {
    var a =
      e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    U1 ||
      va == null ||
      va !== $u(a) ||
      ((a = va),
      "selectionStart" in a && O1(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (nu && uu(nu, a)) ||
        ((nu = a),
        (a = Vn(D1, "onSelect")),
        0 < a.length &&
          ((t = new Pu("onSelect", "select", null, t, e)),
          l.push({ event: t, listeners: a }),
          (t.target = va))));
  }
  function Xe(l, t) {
    var e = {};
    return (
      (e[l.toLowerCase()] = t.toLowerCase()),
      (e["Webkit" + l] = "webkit" + t),
      (e["Moz" + l] = "moz" + t),
      e
    );
  }
  var ha = {
      animationend: Xe("Animation", "AnimationEnd"),
      animationiteration: Xe("Animation", "AnimationIteration"),
      animationstart: Xe("Animation", "AnimationStart"),
      transitionrun: Xe("Transition", "TransitionRun"),
      transitionstart: Xe("Transition", "TransitionStart"),
      transitioncancel: Xe("Transition", "TransitionCancel"),
      transitionend: Xe("Transition", "TransitionEnd"),
    },
    H1 = {},
    bf = {};
  Kt &&
    ((bf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete ha.animationend.animation,
      delete ha.animationiteration.animation,
      delete ha.animationstart.animation),
    "TransitionEvent" in window || delete ha.transitionend.transition);
  function Qe(l) {
    if (H1[l]) return H1[l];
    if (!ha[l]) return l;
    var t = ha[l],
      e;
    for (e in t) if (t.hasOwnProperty(e) && e in bf) return (H1[l] = t[e]);
    return l;
  }
  var pf = Qe("animationend"),
    Sf = Qe("animationiteration"),
    xf = Qe("animationstart"),
    U2 = Qe("transitionrun"),
    H2 = Qe("transitionstart"),
    R2 = Qe("transitioncancel"),
    Ef = Qe("transitionend"),
    zf = new Map(),
    R1 =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  R1.push("scrollEnd");
  function Ht(l, t) {
    (zf.set(l, t), Le(t, [l]));
  }
  var en =
      typeof reportError == "function"
        ? reportError
        : function (l) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof l == "object" &&
                  l !== null &&
                  typeof l.message == "string"
                    ? String(l.message)
                    : String(l),
                error: l,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", l);
              return;
            }
            console.error(l);
          },
    zt = [],
    ya = 0,
    B1 = 0;
  function an() {
    for (var l = ya, t = (B1 = ya = 0); t < l; ) {
      var e = zt[t];
      zt[t++] = null;
      var a = zt[t];
      zt[t++] = null;
      var u = zt[t];
      zt[t++] = null;
      var n = zt[t];
      if (((zt[t++] = null), a !== null && u !== null)) {
        var i = a.pending;
        (i === null ? (u.next = u) : ((u.next = i.next), (i.next = u)),
          (a.pending = u));
      }
      n !== 0 && Tf(e, u, n);
    }
  }
  function un(l, t, e, a) {
    ((zt[ya++] = l),
      (zt[ya++] = t),
      (zt[ya++] = e),
      (zt[ya++] = a),
      (B1 |= a),
      (l.lanes |= a),
      (l = l.alternate),
      l !== null && (l.lanes |= a));
  }
  function q1(l, t, e, a) {
    return (un(l, t, e, a), nn(l));
  }
  function Ve(l, t) {
    return (un(l, null, null, t), nn(l));
  }
  function Tf(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      ((n.childLanes |= e),
        (a = n.alternate),
        a !== null && (a.childLanes |= e),
        n.tag === 22 &&
          ((l = n.stateNode), l === null || l._visibility & 1 || (u = !0)),
        (l = n),
        (n = n.return));
    return l.tag === 3
      ? ((n = l.stateNode),
        u &&
          t !== null &&
          ((u = 31 - lt(e)),
          (l = n.hiddenUpdates),
          (a = l[u]),
          a === null ? (l[u] = [t]) : a.push(t),
          (t.lane = e | 536870912)),
        n)
      : null;
  }
  function nn(l) {
    if (50 < Mu) throw ((Mu = 0), (Ki = null), Error(v(185)));
    for (var t = l.return; t !== null; ) ((l = t), (t = l.return));
    return l.tag === 3 ? l.stateNode : null;
  }
  var ga = {};
  function B2(l, t, e, a) {
    ((this.tag = l),
      (this.key = e),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ht(l, t, e, a) {
    return new B2(l, t, e, a);
  }
  function Z1(l) {
    return ((l = l.prototype), !(!l || !l.isReactComponent));
  }
  function Jt(l, t) {
    var e = l.alternate;
    return (
      e === null
        ? ((e = ht(l.tag, t, l.key, l.mode)),
          (e.elementType = l.elementType),
          (e.type = l.type),
          (e.stateNode = l.stateNode),
          (e.alternate = l),
          (l.alternate = e))
        : ((e.pendingProps = t),
          (e.type = l.type),
          (e.flags = 0),
          (e.subtreeFlags = 0),
          (e.deletions = null)),
      (e.flags = l.flags & 65011712),
      (e.childLanes = l.childLanes),
      (e.lanes = l.lanes),
      (e.child = l.child),
      (e.memoizedProps = l.memoizedProps),
      (e.memoizedState = l.memoizedState),
      (e.updateQueue = l.updateQueue),
      (t = l.dependencies),
      (e.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (e.sibling = l.sibling),
      (e.index = l.index),
      (e.ref = l.ref),
      (e.refCleanup = l.refCleanup),
      e
    );
  }
  function Af(l, t) {
    l.flags &= 65011714;
    var e = l.alternate;
    return (
      e === null
        ? ((l.childLanes = 0),
          (l.lanes = t),
          (l.child = null),
          (l.subtreeFlags = 0),
          (l.memoizedProps = null),
          (l.memoizedState = null),
          (l.updateQueue = null),
          (l.dependencies = null),
          (l.stateNode = null))
        : ((l.childLanes = e.childLanes),
          (l.lanes = e.lanes),
          (l.child = e.child),
          (l.subtreeFlags = 0),
          (l.deletions = null),
          (l.memoizedProps = e.memoizedProps),
          (l.memoizedState = e.memoizedState),
          (l.updateQueue = e.updateQueue),
          (l.type = e.type),
          (t = e.dependencies),
          (l.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      l
    );
  }
  function cn(l, t, e, a, u, n) {
    var i = 0;
    if (((a = l), typeof l == "function")) Z1(l) && (i = 1);
    else if (typeof l == "string")
      i = G6(l, e, _.current)
        ? 26
        : l === "html" || l === "head" || l === "body"
          ? 27
          : 5;
    else
      l: switch (l) {
        case at:
          return (
            (l = ht(31, e, t, u)),
            (l.elementType = at),
            (l.lanes = n),
            l
          );
        case Nl:
          return we(e.children, u, n, t);
        case Wl:
          ((i = 8), (u |= 24));
          break;
        case pl:
          return (
            (l = ht(12, e, t, u | 2)),
            (l.elementType = pl),
            (l.lanes = n),
            l
          );
        case et:
          return (
            (l = ht(13, e, t, u)),
            (l.elementType = et),
            (l.lanes = n),
            l
          );
        case Hl:
          return (
            (l = ht(19, e, t, u)),
            (l.elementType = Hl),
            (l.lanes = n),
            l
          );
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case Ol:
                i = 10;
                break l;
              case St:
                i = 9;
                break l;
              case gl:
                i = 11;
                break l;
              case K:
                i = 14;
                break l;
              case Yl:
                ((i = 16), (a = null));
                break l;
            }
          ((i = 29),
            (e = Error(v(130, l === null ? "null" : typeof l, ""))),
            (a = null));
      }
    return (
      (t = ht(i, e, t, u)),
      (t.elementType = l),
      (t.type = a),
      (t.lanes = n),
      t
    );
  }
  function we(l, t, e, a) {
    return ((l = ht(7, l, a, t)), (l.lanes = e), l);
  }
  function Y1(l, t, e) {
    return ((l = ht(6, l, null, t)), (l.lanes = e), l);
  }
  function Mf(l) {
    var t = ht(18, null, null, 0);
    return ((t.stateNode = l), t);
  }
  function L1(l, t, e) {
    return (
      (t = ht(4, l.children !== null ? l.children : [], l.key, t)),
      (t.lanes = e),
      (t.stateNode = {
        containerInfo: l.containerInfo,
        pendingChildren: null,
        implementation: l.implementation,
      }),
      t
    );
  }
  var jf = new WeakMap();
  function Tt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = jf.get(l);
      return e !== void 0
        ? e
        : ((t = { value: l, source: t, stack: Gu(t) }), jf.set(l, t), t);
    }
    return { value: l, source: t, stack: Gu(t) };
  }
  var Ca = [],
    ba = 0,
    fn = null,
    iu = 0,
    At = [],
    Mt = 0,
    re = null,
    Yt = 1,
    Lt = "";
  function $t(l, t) {
    ((Ca[ba++] = iu), (Ca[ba++] = fn), (fn = l), (iu = t));
  }
  function _f(l, t, e) {
    ((At[Mt++] = Yt), (At[Mt++] = Lt), (At[Mt++] = re), (re = l));
    var a = Yt;
    l = Lt;
    var u = 32 - lt(a) - 1;
    ((a &= ~(1 << u)), (e += 1));
    var n = 32 - lt(t) + u;
    if (30 < n) {
      var i = u - (u % 5);
      ((n = (a & ((1 << i) - 1)).toString(32)),
        (a >>= i),
        (u -= i),
        (Yt = (1 << (32 - lt(t) + u)) | (e << u) | a),
        (Lt = n + l));
    } else ((Yt = (1 << n) | (e << u) | a), (Lt = l));
  }
  function G1(l) {
    l.return !== null && ($t(l, 1), _f(l, 1, 0));
  }
  function X1(l) {
    for (; l === fn; )
      ((fn = Ca[--ba]), (Ca[ba] = null), (iu = Ca[--ba]), (Ca[ba] = null));
    for (; l === re; )
      ((re = At[--Mt]),
        (At[Mt] = null),
        (Lt = At[--Mt]),
        (At[Mt] = null),
        (Yt = At[--Mt]),
        (At[Mt] = null));
  }
  function Nf(l, t) {
    ((At[Mt++] = Yt),
      (At[Mt++] = Lt),
      (At[Mt++] = re),
      (Yt = t.id),
      (Lt = t.overflow),
      (re = l));
  }
  var Gl = null,
    hl = null,
    P = !1,
    me = null,
    jt = !1,
    Q1 = Error(v(519));
  function ve(l) {
    var t = Error(
      v(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (cu(Tt(t, l)), Q1);
  }
  function Of(l) {
    var t = l.stateNode,
      e = l.type,
      a = l.memoizedProps;
    switch (((t[Ll] = l), (t[nt] = a), e)) {
      case "dialog":
        (W("cancel", t), W("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        W("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < _u.length; e++) W(_u[e], t);
        break;
      case "source":
        W("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (W("error", t), W("load", t));
        break;
      case "details":
        W("toggle", t);
        break;
      case "input":
        (W("invalid", t),
          Qc(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        W("invalid", t);
        break;
      case "textarea":
        (W("invalid", t), wc(t, a.value, a.defaultValue, a.children));
    }
    ((e = a.children),
      (typeof e != "string" && typeof e != "number" && typeof e != "bigint") ||
      t.textContent === "" + e ||
      a.suppressHydrationWarning === !0 ||
      $5(t.textContent, e)
        ? (a.popover != null && (W("beforetoggle", t), W("toggle", t)),
          a.onScroll != null && W("scroll", t),
          a.onScrollEnd != null && W("scrollend", t),
          a.onClick != null && (t.onclick = wt),
          (t = !0))
        : (t = !1),
      t || ve(l, !0));
  }
  function Df(l) {
    for (Gl = l.return; Gl; )
      switch (Gl.tag) {
        case 5:
        case 31:
        case 13:
          jt = !1;
          return;
        case 27:
        case 3:
          jt = !0;
          return;
        default:
          Gl = Gl.return;
      }
  }
  function pa(l) {
    if (l !== Gl) return !1;
    if (!P) return (Df(l), (P = !0), !1);
    var t = l.tag,
      e;
    if (
      ((e = t !== 3 && t !== 27) &&
        ((e = t === 5) &&
          ((e = l.type),
          (e =
            !(e !== "form" && e !== "button") || cc(l.type, l.memoizedProps))),
        (e = !e)),
      e && hl && ve(l),
      Df(l),
      t === 13)
    ) {
      if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
        throw Error(v(317));
      hl = a3(l);
    } else if (t === 31) {
      if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
        throw Error(v(317));
      hl = a3(l);
    } else
      t === 27
        ? ((t = hl), je(l.type) ? ((l = rc), (rc = null), (hl = l)) : (hl = t))
        : (hl = Gl ? Nt(l.stateNode.nextSibling) : null);
    return !0;
  }
  function Ke() {
    ((hl = Gl = null), (P = !1));
  }
  function V1() {
    var l = me;
    return (
      l !== null &&
        (ot === null ? (ot = l) : ot.push.apply(ot, l), (me = null)),
      l
    );
  }
  function cu(l) {
    me === null ? (me = [l]) : me.push(l);
  }
  var w1 = d(null),
    Je = null,
    Wt = null;
  function he(l, t, e) {
    (A(w1, t._currentValue), (t._currentValue = e));
  }
  function kt(l) {
    ((l._currentValue = w1.current), z(w1));
  }
  function K1(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if (
        ((l.childLanes & t) !== t
          ? ((l.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        l === e)
      )
        break;
      l = l.return;
    }
  }
  function J1(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var f = 0; f < t.length; f++)
            if (c.context === t[f]) {
              ((n.lanes |= e),
                (c = n.alternate),
                c !== null && (c.lanes |= e),
                K1(n.return, e, l),
                a || (i = null));
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (((i = u.return), i === null)) throw Error(v(341));
        ((i.lanes |= e),
          (n = i.alternate),
          n !== null && (n.lanes |= e),
          K1(i, e, l),
          (i = null));
      } else i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (((u = i.sibling), u !== null)) {
            ((u.return = i.return), (i = u));
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function Sa(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(v(387));
        if (((i = i.memoizedProps), i !== null)) {
          var c = u.type;
          vt(u.pendingProps.value, i.value) ||
            (l !== null ? l.push(c) : (l = [c]));
        }
      } else if (u === ll.current) {
        if (((i = u.alternate), i === null)) throw Error(v(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState &&
          (l !== null ? l.push(Hu) : (l = [Hu]));
      }
      u = u.return;
    }
    (l !== null && J1(t, l, e, a), (t.flags |= 262144));
  }
  function sn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!vt(l.context._currentValue, l.memoizedValue)) return !0;
      l = l.next;
    }
    return !1;
  }
  function $e(l) {
    ((Je = l),
      (Wt = null),
      (l = l.dependencies),
      l !== null && (l.firstContext = null));
  }
  function Xl(l) {
    return Uf(Je, l);
  }
  function on(l, t) {
    return (Je === null && $e(l), Uf(l, t));
  }
  function Uf(l, t) {
    var e = t._currentValue;
    if (((t = { context: t, memoizedValue: e, next: null }), Wt === null)) {
      if (l === null) throw Error(v(308));
      ((Wt = t),
        (l.dependencies = { lanes: 0, firstContext: t }),
        (l.flags |= 524288));
    } else Wt = Wt.next = t;
    return e;
  }
  var q2 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var l = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (e, a) {
                  l.push(a);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                l.forEach(function (e) {
                  return e();
                }));
            };
          },
    Z2 = m.unstable_scheduleCallback,
    Y2 = m.unstable_NormalPriority,
    Al = {
      $$typeof: Ol,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function $1() {
    return { controller: new q2(), data: new Map(), refCount: 0 };
  }
  function fu(l) {
    (l.refCount--,
      l.refCount === 0 &&
        Z2(Y2, function () {
          l.controller.abort();
        }));
  }
  var su = null,
    W1 = 0,
    xa = 0,
    Ea = null;
  function L2(l, t) {
    if (su === null) {
      var e = (su = []);
      ((W1 = 0),
        (xa = Ii()),
        (Ea = {
          status: "pending",
          value: void 0,
          then: function (a) {
            e.push(a);
          },
        }));
    }
    return (W1++, t.then(Hf, Hf), t);
  }
  function Hf() {
    if (--W1 === 0 && su !== null) {
      Ea !== null && (Ea.status = "fulfilled");
      var l = su;
      ((su = null), (xa = 0), (Ea = null));
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function G2(l, t) {
    var e = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (u) {
          e.push(u);
        },
      };
    return (
      l.then(
        function () {
          ((a.status = "fulfilled"), (a.value = t));
          for (var u = 0; u < e.length; u++) (0, e[u])(t);
        },
        function (u) {
          for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
            (0, e[u])(void 0);
        },
      ),
      a
    );
  }
  var Rf = b.S;
  b.S = function (l, t) {
    ((C5 = Il()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        L2(l, t),
      Rf !== null && Rf(l, t));
  };
  var We = d(null);
  function k1() {
    var l = We.current;
    return l !== null ? l : vl.pooledCache;
  }
  function dn(l, t) {
    t === null ? A(We, We.current) : A(We, t.pool);
  }
  function Bf() {
    var l = k1();
    return l === null ? null : { parent: Al._currentValue, pool: l };
  }
  var za = Error(v(460)),
    F1 = Error(v(474)),
    rn = Error(v(542)),
    mn = { then: function () {} };
  function qf(l) {
    return ((l = l.status), l === "fulfilled" || l === "rejected");
  }
  function Zf(l, t, e) {
    switch (
      ((e = l[e]),
      e === void 0 ? l.push(t) : e !== t && (t.then(wt, wt), (t = e)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((l = t.reason), Lf(l), l);
      default:
        if (typeof t.status == "string") t.then(wt, wt);
        else {
          if (((l = vl), l !== null && 100 < l.shellSuspendCounter))
            throw Error(v(482));
          ((l = t),
            (l.status = "pending"),
            l.then(
              function (a) {
                if (t.status === "pending") {
                  var u = t;
                  ((u.status = "fulfilled"), (u.value = a));
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var u = t;
                  ((u.status = "rejected"), (u.reason = a));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((l = t.reason), Lf(l), l);
        }
        throw ((Fe = t), za);
    }
  }
  function ke(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function"
        ? ((Fe = e), za)
        : e;
    }
  }
  var Fe = null;
  function Yf() {
    if (Fe === null) throw Error(v(459));
    var l = Fe;
    return ((Fe = null), l);
  }
  function Lf(l) {
    if (l === za || l === rn) throw Error(v(483));
  }
  var Ta = null,
    ou = 0;
  function vn(l) {
    var t = ou;
    return ((ou += 1), Ta === null && (Ta = []), Zf(Ta, l, t));
  }
  function du(l, t) {
    ((t = t.props.ref), (l.ref = t !== void 0 ? t : null));
  }
  function hn(l, t) {
    throw t.$$typeof === tl
      ? Error(v(525))
      : ((l = Object.prototype.toString.call(t)),
        Error(
          v(
            31,
            l === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : l,
          ),
        ));
  }
  function Gf(l) {
    function t(r, s) {
      if (l) {
        var h = r.deletions;
        h === null ? ((r.deletions = [s]), (r.flags |= 16)) : h.push(s);
      }
    }
    function e(r, s) {
      if (!l) return null;
      for (; s !== null; ) (t(r, s), (s = s.sibling));
      return null;
    }
    function a(r) {
      for (var s = new Map(); r !== null; )
        (r.key !== null ? s.set(r.key, r) : s.set(r.index, r), (r = r.sibling));
      return s;
    }
    function u(r, s) {
      return ((r = Jt(r, s)), (r.index = 0), (r.sibling = null), r);
    }
    function n(r, s, h) {
      return (
        (r.index = h),
        l
          ? ((h = r.alternate),
            h !== null
              ? ((h = h.index), h < s ? ((r.flags |= 67108866), s) : h)
              : ((r.flags |= 67108866), s))
          : ((r.flags |= 1048576), s)
      );
    }
    function i(r) {
      return (l && r.alternate === null && (r.flags |= 67108866), r);
    }
    function c(r, s, h, x) {
      return s === null || s.tag !== 6
        ? ((s = Y1(h, r.mode, x)), (s.return = r), s)
        : ((s = u(s, h)), (s.return = r), s);
    }
    function f(r, s, h, x) {
      var R = h.type;
      return R === Nl
        ? S(r, s, h.props.children, x, h.key)
        : s !== null &&
            (s.elementType === R ||
              (typeof R == "object" &&
                R !== null &&
                R.$$typeof === Yl &&
                ke(R) === s.type))
          ? ((s = u(s, h.props)), du(s, h), (s.return = r), s)
          : ((s = cn(h.type, h.key, h.props, null, r.mode, x)),
            du(s, h),
            (s.return = r),
            s);
    }
    function y(r, s, h, x) {
      return s === null ||
        s.tag !== 4 ||
        s.stateNode.containerInfo !== h.containerInfo ||
        s.stateNode.implementation !== h.implementation
        ? ((s = L1(h, r.mode, x)), (s.return = r), s)
        : ((s = u(s, h.children || [])), (s.return = r), s);
    }
    function S(r, s, h, x, R) {
      return s === null || s.tag !== 7
        ? ((s = we(h, r.mode, x, R)), (s.return = r), s)
        : ((s = u(s, h)), (s.return = r), s);
    }
    function E(r, s, h) {
      if (
        (typeof s == "string" && s !== "") ||
        typeof s == "number" ||
        typeof s == "bigint"
      )
        return ((s = Y1("" + s, r.mode, h)), (s.return = r), s);
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case wl:
            return (
              (h = cn(s.type, s.key, s.props, null, r.mode, h)),
              du(h, s),
              (h.return = r),
              h
            );
          case Kl:
            return ((s = L1(s, r.mode, h)), (s.return = r), s);
          case Yl:
            return ((s = ke(s)), E(r, s, h));
        }
        if (rt(s) || Tl(s))
          return ((s = we(s, r.mode, h, null)), (s.return = r), s);
        if (typeof s.then == "function") return E(r, vn(s), h);
        if (s.$$typeof === Ol) return E(r, on(r, s), h);
        hn(r, s);
      }
      return null;
    }
    function g(r, s, h, x) {
      var R = s !== null ? s.key : null;
      if (
        (typeof h == "string" && h !== "") ||
        typeof h == "number" ||
        typeof h == "bigint"
      )
        return R !== null ? null : c(r, s, "" + h, x);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case wl:
            return h.key === R ? f(r, s, h, x) : null;
          case Kl:
            return h.key === R ? y(r, s, h, x) : null;
          case Yl:
            return ((h = ke(h)), g(r, s, h, x));
        }
        if (rt(h) || Tl(h)) return R !== null ? null : S(r, s, h, x, null);
        if (typeof h.then == "function") return g(r, s, vn(h), x);
        if (h.$$typeof === Ol) return g(r, s, on(r, h), x);
        hn(r, h);
      }
      return null;
    }
    function C(r, s, h, x, R) {
      if (
        (typeof x == "string" && x !== "") ||
        typeof x == "number" ||
        typeof x == "bigint"
      )
        return ((r = r.get(h) || null), c(s, r, "" + x, R));
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case wl:
            return (
              (r = r.get(x.key === null ? h : x.key) || null),
              f(s, r, x, R)
            );
          case Kl:
            return (
              (r = r.get(x.key === null ? h : x.key) || null),
              y(s, r, x, R)
            );
          case Yl:
            return ((x = ke(x)), C(r, s, h, x, R));
        }
        if (rt(x) || Tl(x))
          return ((r = r.get(h) || null), S(s, r, x, R, null));
        if (typeof x.then == "function") return C(r, s, h, vn(x), R);
        if (x.$$typeof === Ol) return C(r, s, h, on(s, x), R);
        hn(s, x);
      }
      return null;
    }
    function O(r, s, h, x) {
      for (
        var R = null, al = null, D = s, V = (s = 0), F = null;
        D !== null && V < h.length;
        V++
      ) {
        D.index > V ? ((F = D), (D = null)) : (F = D.sibling);
        var ul = g(r, D, h[V], x);
        if (ul === null) {
          D === null && (D = F);
          break;
        }
        (l && D && ul.alternate === null && t(r, D),
          (s = n(ul, s, V)),
          al === null ? (R = ul) : (al.sibling = ul),
          (al = ul),
          (D = F));
      }
      if (V === h.length) return (e(r, D), P && $t(r, V), R);
      if (D === null) {
        for (; V < h.length; V++)
          ((D = E(r, h[V], x)),
            D !== null &&
              ((s = n(D, s, V)),
              al === null ? (R = D) : (al.sibling = D),
              (al = D)));
        return (P && $t(r, V), R);
      }
      for (D = a(D); V < h.length; V++)
        ((F = C(D, r, V, h[V], x)),
          F !== null &&
            (l && F.alternate !== null && D.delete(F.key === null ? V : F.key),
            (s = n(F, s, V)),
            al === null ? (R = F) : (al.sibling = F),
            (al = F)));
      return (
        l &&
          D.forEach(function (Ue) {
            return t(r, Ue);
          }),
        P && $t(r, V),
        R
      );
    }
    function q(r, s, h, x) {
      if (h == null) throw Error(v(151));
      for (
        var R = null, al = null, D = s, V = (s = 0), F = null, ul = h.next();
        D !== null && !ul.done;
        V++, ul = h.next()
      ) {
        D.index > V ? ((F = D), (D = null)) : (F = D.sibling);
        var Ue = g(r, D, ul.value, x);
        if (Ue === null) {
          D === null && (D = F);
          break;
        }
        (l && D && Ue.alternate === null && t(r, D),
          (s = n(Ue, s, V)),
          al === null ? (R = Ue) : (al.sibling = Ue),
          (al = Ue),
          (D = F));
      }
      if (ul.done) return (e(r, D), P && $t(r, V), R);
      if (D === null) {
        for (; !ul.done; V++, ul = h.next())
          ((ul = E(r, ul.value, x)),
            ul !== null &&
              ((s = n(ul, s, V)),
              al === null ? (R = ul) : (al.sibling = ul),
              (al = ul)));
        return (P && $t(r, V), R);
      }
      for (D = a(D); !ul.done; V++, ul = h.next())
        ((ul = C(D, r, V, ul.value, x)),
          ul !== null &&
            (l &&
              ul.alternate !== null &&
              D.delete(ul.key === null ? V : ul.key),
            (s = n(ul, s, V)),
            al === null ? (R = ul) : (al.sibling = ul),
            (al = ul)));
      return (
        l &&
          D.forEach(function (I6) {
            return t(r, I6);
          }),
        P && $t(r, V),
        R
      );
    }
    function rl(r, s, h, x) {
      if (
        (typeof h == "object" &&
          h !== null &&
          h.type === Nl &&
          h.key === null &&
          (h = h.props.children),
        typeof h == "object" && h !== null)
      ) {
        switch (h.$$typeof) {
          case wl:
            l: {
              for (var R = h.key; s !== null; ) {
                if (s.key === R) {
                  if (((R = h.type), R === Nl)) {
                    if (s.tag === 7) {
                      (e(r, s.sibling),
                        (x = u(s, h.props.children)),
                        (x.return = r),
                        (r = x));
                      break l;
                    }
                  } else if (
                    s.elementType === R ||
                    (typeof R == "object" &&
                      R !== null &&
                      R.$$typeof === Yl &&
                      ke(R) === s.type)
                  ) {
                    (e(r, s.sibling),
                      (x = u(s, h.props)),
                      du(x, h),
                      (x.return = r),
                      (r = x));
                    break l;
                  }
                  e(r, s);
                  break;
                } else t(r, s);
                s = s.sibling;
              }
              h.type === Nl
                ? ((x = we(h.props.children, r.mode, x, h.key)),
                  (x.return = r),
                  (r = x))
                : ((x = cn(h.type, h.key, h.props, null, r.mode, x)),
                  du(x, h),
                  (x.return = r),
                  (r = x));
            }
            return i(r);
          case Kl:
            l: {
              for (R = h.key; s !== null; ) {
                if (s.key === R)
                  if (
                    s.tag === 4 &&
                    s.stateNode.containerInfo === h.containerInfo &&
                    s.stateNode.implementation === h.implementation
                  ) {
                    (e(r, s.sibling),
                      (x = u(s, h.children || [])),
                      (x.return = r),
                      (r = x));
                    break l;
                  } else {
                    e(r, s);
                    break;
                  }
                else t(r, s);
                s = s.sibling;
              }
              ((x = L1(h, r.mode, x)), (x.return = r), (r = x));
            }
            return i(r);
          case Yl:
            return ((h = ke(h)), rl(r, s, h, x));
        }
        if (rt(h)) return O(r, s, h, x);
        if (Tl(h)) {
          if (((R = Tl(h)), typeof R != "function")) throw Error(v(150));
          return ((h = R.call(h)), q(r, s, h, x));
        }
        if (typeof h.then == "function") return rl(r, s, vn(h), x);
        if (h.$$typeof === Ol) return rl(r, s, on(r, h), x);
        hn(r, h);
      }
      return (typeof h == "string" && h !== "") ||
        typeof h == "number" ||
        typeof h == "bigint"
        ? ((h = "" + h),
          s !== null && s.tag === 6
            ? (e(r, s.sibling), (x = u(s, h)), (x.return = r), (r = x))
            : (e(r, s), (x = Y1(h, r.mode, x)), (x.return = r), (r = x)),
          i(r))
        : e(r, s);
    }
    return function (r, s, h, x) {
      try {
        ou = 0;
        var R = rl(r, s, h, x);
        return ((Ta = null), R);
      } catch (D) {
        if (D === za || D === rn) throw D;
        var al = ht(29, D, null, r.mode);
        return ((al.lanes = x), (al.return = r), al);
      }
    };
  }
  var Ie = Gf(!0),
    Xf = Gf(!1),
    ye = !1;
  function I1(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function P1(l, t) {
    ((l = l.updateQueue),
      t.updateQueue === l &&
        (t.updateQueue = {
          baseState: l.baseState,
          firstBaseUpdate: l.firstBaseUpdate,
          lastBaseUpdate: l.lastBaseUpdate,
          shared: l.shared,
          callbacks: null,
        }));
  }
  function ge(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Ce(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (nl & 2) !== 0)) {
      var u = a.pending;
      return (
        u === null ? (t.next = t) : ((t.next = u.next), (u.next = t)),
        (a.pending = t),
        (t = nn(l)),
        Tf(l, null, e),
        t
      );
    }
    return (un(l, a, t, e), nn(l));
  }
  function ru(l, t, e) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (e & 4194048) !== 0))
    ) {
      var a = t.lanes;
      ((a &= l.pendingLanes), (e |= a), (t.lanes = e), Dc(l, e));
    }
  }
  function li(l, t) {
    var e = l.updateQueue,
      a = l.alternate;
    if (a !== null && ((a = a.updateQueue), e === a)) {
      var u = null,
        n = null;
      if (((e = e.firstBaseUpdate), e !== null)) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null,
          };
          (n === null ? (u = n = i) : (n = n.next = i), (e = e.next));
        } while (e !== null);
        n === null ? (u = n = t) : (n = n.next = t);
      } else u = n = t;
      ((e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (l.updateQueue = e));
      return;
    }
    ((l = e.lastBaseUpdate),
      l === null ? (e.firstBaseUpdate = t) : (l.next = t),
      (e.lastBaseUpdate = t));
  }
  var ti = !1;
  function mu() {
    if (ti) {
      var l = Ea;
      if (l !== null) throw l;
    }
  }
  function vu(l, t, e, a) {
    ti = !1;
    var u = l.updateQueue;
    ye = !1;
    var n = u.firstBaseUpdate,
      i = u.lastBaseUpdate,
      c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c,
        y = f.next;
      ((f.next = null), i === null ? (n = y) : (i.next = y), (i = f));
      var S = l.alternate;
      S !== null &&
        ((S = S.updateQueue),
        (c = S.lastBaseUpdate),
        c !== i &&
          (c === null ? (S.firstBaseUpdate = y) : (c.next = y),
          (S.lastBaseUpdate = f)));
    }
    if (n !== null) {
      var E = u.baseState;
      ((i = 0), (S = y = f = null), (c = n));
      do {
        var g = c.lane & -536870913,
          C = g !== c.lane;
        if (C ? (k & g) === g : (a & g) === g) {
          (g !== 0 && g === xa && (ti = !0),
            S !== null &&
              (S = S.next =
                {
                  lane: 0,
                  tag: c.tag,
                  payload: c.payload,
                  callback: null,
                  next: null,
                }));
          l: {
            var O = l,
              q = c;
            g = t;
            var rl = e;
            switch (q.tag) {
              case 1:
                if (((O = q.payload), typeof O == "function")) {
                  E = O.call(rl, E, g);
                  break l;
                }
                E = O;
                break l;
              case 3:
                O.flags = (O.flags & -65537) | 128;
              case 0:
                if (
                  ((O = q.payload),
                  (g = typeof O == "function" ? O.call(rl, E, g) : O),
                  g == null)
                )
                  break l;
                E = B({}, E, g);
                break l;
              case 2:
                ye = !0;
            }
          }
          ((g = c.callback),
            g !== null &&
              ((l.flags |= 64),
              C && (l.flags |= 8192),
              (C = u.callbacks),
              C === null ? (u.callbacks = [g]) : C.push(g)));
        } else
          ((C = {
            lane: g,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null,
          }),
            S === null ? ((y = S = C), (f = E)) : (S = S.next = C),
            (i |= g));
        if (((c = c.next), c === null)) {
          if (((c = u.shared.pending), c === null)) break;
          ((C = c),
            (c = C.next),
            (C.next = null),
            (u.lastBaseUpdate = C),
            (u.shared.pending = null));
        }
      } while (!0);
      (S === null && (f = E),
        (u.baseState = f),
        (u.firstBaseUpdate = y),
        (u.lastBaseUpdate = S),
        n === null && (u.shared.lanes = 0),
        (Ee |= i),
        (l.lanes = i),
        (l.memoizedState = E));
    }
  }
  function Qf(l, t) {
    if (typeof l != "function") throw Error(v(191, l));
    l.call(t);
  }
  function Vf(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++) Qf(e[l], t);
  }
  var Aa = d(null),
    yn = d(0);
  function wf(l, t) {
    ((l = ne), A(yn, l), A(Aa, t), (ne = l | t.baseLanes));
  }
  function ei() {
    (A(yn, ne), A(Aa, Aa.current));
  }
  function ai() {
    ((ne = yn.current), z(Aa), z(yn));
  }
  var yt = d(null),
    _t = null;
  function be(l) {
    var t = l.alternate;
    (A(El, El.current & 1),
      A(yt, l),
      _t === null &&
        (t === null || Aa.current !== null || t.memoizedState !== null) &&
        (_t = l));
  }
  function ui(l) {
    (A(El, El.current), A(yt, l), _t === null && (_t = l));
  }
  function Kf(l) {
    l.tag === 22
      ? (A(El, El.current), A(yt, l), _t === null && (_t = l))
      : pe();
  }
  function pe() {
    (A(El, El.current), A(yt, yt.current));
  }
  function gt(l) {
    (z(yt), _t === l && (_t = null), z(El));
  }
  var El = d(0);
  function gn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && ((e = e.dehydrated), e === null || oc(e) || dc(e)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Ft = 0,
    Q = null,
    ol = null,
    Ml = null,
    Cn = !1,
    Ma = !1,
    Pe = !1,
    bn = 0,
    hu = 0,
    ja = null,
    X2 = 0;
  function Sl() {
    throw Error(v(321));
  }
  function ni(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!vt(l[e], t[e])) return !1;
    return !0;
  }
  function ii(l, t, e, a, u, n) {
    return (
      (Ft = n),
      (Q = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (b.H = l === null || l.memoizedState === null ? _0 : Si),
      (Pe = !1),
      (n = e(a, u)),
      (Pe = !1),
      Ma && (n = $f(t, e, a, u)),
      Jf(l),
      n
    );
  }
  function Jf(l) {
    b.H = Cu;
    var t = ol !== null && ol.next !== null;
    if (((Ft = 0), (Ml = ol = Q = null), (Cn = !1), (hu = 0), (ja = null), t))
      throw Error(v(300));
    l === null ||
      jl ||
      ((l = l.dependencies), l !== null && sn(l) && (jl = !0));
  }
  function $f(l, t, e, a) {
    Q = l;
    var u = 0;
    do {
      if ((Ma && (ja = null), (hu = 0), (Ma = !1), 25 <= u))
        throw Error(v(301));
      if (((u += 1), (Ml = ol = null), l.updateQueue != null)) {
        var n = l.updateQueue;
        ((n.lastEffect = null),
          (n.events = null),
          (n.stores = null),
          n.memoCache != null && (n.memoCache.index = 0));
      }
      ((b.H = N0), (n = t(e, a)));
    } while (Ma);
    return n;
  }
  function Q2() {
    var l = b.H,
      t = l.useState()[0];
    return (
      (t = typeof t.then == "function" ? yu(t) : t),
      (l = l.useState()[0]),
      (ol !== null ? ol.memoizedState : null) !== l && (Q.flags |= 1024),
      t
    );
  }
  function ci() {
    var l = bn !== 0;
    return ((bn = 0), l);
  }
  function fi(l, t, e) {
    ((t.updateQueue = l.updateQueue), (t.flags &= -2053), (l.lanes &= ~e));
  }
  function si(l) {
    if (Cn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        (t !== null && (t.pending = null), (l = l.next));
      }
      Cn = !1;
    }
    ((Ft = 0), (Ml = ol = Q = null), (Ma = !1), (hu = bn = 0), (ja = null));
  }
  function tt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Ml === null ? (Q.memoizedState = Ml = l) : (Ml = Ml.next = l), Ml);
  }
  function zl() {
    if (ol === null) {
      var l = Q.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = ol.next;
    var t = Ml === null ? Q.memoizedState : Ml.next;
    if (t !== null) ((Ml = t), (ol = l));
    else {
      if (l === null)
        throw Q.alternate === null ? Error(v(467)) : Error(v(310));
      ((ol = l),
        (l = {
          memoizedState: ol.memoizedState,
          baseState: ol.baseState,
          baseQueue: ol.baseQueue,
          queue: ol.queue,
          next: null,
        }),
        Ml === null ? (Q.memoizedState = Ml = l) : (Ml = Ml.next = l));
    }
    return Ml;
  }
  function pn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function yu(l) {
    var t = hu;
    return (
      (hu += 1),
      ja === null && (ja = []),
      (l = Zf(ja, l, t)),
      (t = Q),
      (Ml === null ? t.memoizedState : Ml.next) === null &&
        ((t = t.alternate),
        (b.H = t === null || t.memoizedState === null ? _0 : Si)),
      l
    );
  }
  function Sn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return yu(l);
      if (l.$$typeof === Ol) return Xl(l);
    }
    throw Error(v(438, String(l)));
  }
  function oi(l) {
    var t = null,
      e = Q.updateQueue;
    if ((e !== null && (t = e.memoCache), t == null)) {
      var a = Q.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (t = {
              data: a.data.map(function (u) {
                return u.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      e === null && ((e = pn()), (Q.updateQueue = e)),
      (e.memoCache = t),
      (e = t.data[t.index]),
      e === void 0)
    )
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++) e[a] = kl;
    return (t.index++, e);
  }
  function It(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function xn(l) {
    var t = zl();
    return di(t, ol, l);
  }
  function di(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(v(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue,
      n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        ((u.next = n.next), (n.next = i));
      }
      ((t.baseQueue = u = n), (a.pending = null));
    }
    if (((n = l.baseState), u === null)) l.memoizedState = n;
    else {
      t = u.next;
      var c = (i = null),
        f = null,
        y = t,
        S = !1;
      do {
        var E = y.lane & -536870913;
        if (E !== y.lane ? (k & E) === E : (Ft & E) === E) {
          var g = y.revertLane;
          if (g === 0)
            (f !== null &&
              (f = f.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: y.action,
                  hasEagerState: y.hasEagerState,
                  eagerState: y.eagerState,
                  next: null,
                }),
              E === xa && (S = !0));
          else if ((Ft & g) === g) {
            ((y = y.next), g === xa && (S = !0));
            continue;
          } else
            ((E = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null,
            }),
              f === null ? ((c = f = E), (i = n)) : (f = f.next = E),
              (Q.lanes |= g),
              (Ee |= g));
          ((E = y.action),
            Pe && e(n, E),
            (n = y.hasEagerState ? y.eagerState : e(n, E)));
        } else
          ((g = {
            lane: E,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null,
          }),
            f === null ? ((c = f = g), (i = n)) : (f = f.next = g),
            (Q.lanes |= E),
            (Ee |= E));
        y = y.next;
      } while (y !== null && y !== t);
      if (
        (f === null ? (i = n) : (f.next = c),
        !vt(n, l.memoizedState) && ((jl = !0), S && ((e = Ea), e !== null)))
      )
        throw e;
      ((l.memoizedState = n),
        (l.baseState = i),
        (l.baseQueue = f),
        (a.lastRenderedState = n));
    }
    return (u === null && (a.lanes = 0), [l.memoizedState, a.dispatch]);
  }
  function ri(l) {
    var t = zl(),
      e = t.queue;
    if (e === null) throw Error(v(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch,
      u = e.pending,
      n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = (u = u.next);
      do ((n = l(n, i.action)), (i = i.next));
      while (i !== u);
      (vt(n, t.memoizedState) || (jl = !0),
        (t.memoizedState = n),
        t.baseQueue === null && (t.baseState = n),
        (e.lastRenderedState = n));
    }
    return [n, a];
  }
  function Wf(l, t, e) {
    var a = Q,
      u = zl(),
      n = P;
    if (n) {
      if (e === void 0) throw Error(v(407));
      e = e();
    } else e = t();
    var i = !vt((ol || u).memoizedState, e);
    if (
      (i && ((u.memoizedState = e), (jl = !0)),
      (u = u.queue),
      hi(If.bind(null, a, u, l), [l]),
      u.getSnapshot !== t || i || (Ml !== null && Ml.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        _a(9, { destroy: void 0 }, Ff.bind(null, a, u, e, t), null),
        vl === null)
      )
        throw Error(v(349));
      n || (Ft & 127) !== 0 || kf(a, t, e);
    }
    return e;
  }
  function kf(l, t, e) {
    ((l.flags |= 16384),
      (l = { getSnapshot: t, value: e }),
      (t = Q.updateQueue),
      t === null
        ? ((t = pn()), (Q.updateQueue = t), (t.stores = [l]))
        : ((e = t.stores), e === null ? (t.stores = [l]) : e.push(l)));
  }
  function Ff(l, t, e, a) {
    ((t.value = e), (t.getSnapshot = a), Pf(t) && l0(l));
  }
  function If(l, t, e) {
    return e(function () {
      Pf(t) && l0(l);
    });
  }
  function Pf(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !vt(l, e);
    } catch {
      return !0;
    }
  }
  function l0(l) {
    var t = Ve(l, 2);
    t !== null && dt(t, l, 2);
  }
  function mi(l) {
    var t = tt();
    if (typeof l == "function") {
      var e = l;
      if (((l = e()), Pe)) {
        Ut(!0);
        try {
          e();
        } finally {
          Ut(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = l),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: It,
        lastRenderedState: l,
      }),
      t
    );
  }
  function t0(l, t, e, a) {
    return ((l.baseState = e), di(l, ol, typeof a == "function" ? a : It));
  }
  function V2(l, t, e, a, u) {
    if (Tn(l)) throw Error(v(485));
    if (((l = t.action), l !== null)) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (i) {
          n.listeners.push(i);
        },
      };
      (b.T !== null ? e(!0) : (n.isTransition = !1),
        a(n),
        (e = t.pending),
        e === null
          ? ((n.next = t.pending = n), e0(t, n))
          : ((n.next = e.next), (t.pending = e.next = n)));
    }
  }
  function e0(l, t) {
    var e = t.action,
      a = t.payload,
      u = l.state;
    if (t.isTransition) {
      var n = b.T,
        i = {};
      b.T = i;
      try {
        var c = e(u, a),
          f = b.S;
        (f !== null && f(i, c), a0(l, t, c));
      } catch (y) {
        vi(l, t, y);
      } finally {
        (n !== null && i.types !== null && (n.types = i.types), (b.T = n));
      }
    } else
      try {
        ((n = e(u, a)), a0(l, t, n));
      } catch (y) {
        vi(l, t, y);
      }
  }
  function a0(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function"
      ? e.then(
          function (a) {
            u0(l, t, a);
          },
          function (a) {
            return vi(l, t, a);
          },
        )
      : u0(l, t, e);
  }
  function u0(l, t, e) {
    ((t.status = "fulfilled"),
      (t.value = e),
      n0(t),
      (l.state = e),
      (t = l.pending),
      t !== null &&
        ((e = t.next),
        e === t ? (l.pending = null) : ((e = e.next), (t.next = e), e0(l, e))));
  }
  function vi(l, t, e) {
    var a = l.pending;
    if (((l.pending = null), a !== null)) {
      a = a.next;
      do ((t.status = "rejected"), (t.reason = e), n0(t), (t = t.next));
      while (t !== a);
    }
    l.action = null;
  }
  function n0(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function i0(l, t) {
    return t;
  }
  function c0(l, t) {
    if (P) {
      var e = vl.formState;
      if (e !== null) {
        l: {
          var a = Q;
          if (P) {
            if (hl) {
              t: {
                for (var u = hl, n = jt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (((u = Nt(u.nextSibling)), u === null)) {
                    u = null;
                    break t;
                  }
                }
                ((n = u.data), (u = n === "F!" || n === "F" ? u : null));
              }
              if (u) {
                ((hl = Nt(u.nextSibling)), (a = u.data === "F!"));
                break l;
              }
            }
            ve(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return (
      (e = tt()),
      (e.memoizedState = e.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: i0,
        lastRenderedState: t,
      }),
      (e.queue = a),
      (e = A0.bind(null, Q, a)),
      (a.dispatch = e),
      (a = mi(!1)),
      (n = pi.bind(null, Q, !1, a.queue)),
      (a = tt()),
      (u = { state: t, dispatch: null, action: l, pending: null }),
      (a.queue = u),
      (e = V2.bind(null, Q, u, n, e)),
      (u.dispatch = e),
      (a.memoizedState = l),
      [t, e, !1]
    );
  }
  function f0(l) {
    var t = zl();
    return s0(t, ol, l);
  }
  function s0(l, t, e) {
    if (
      ((t = di(l, t, i0)[0]),
      (l = xn(It)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = yu(t);
      } catch (i) {
        throw i === za ? rn : i;
      }
    else a = t;
    t = zl();
    var u = t.queue,
      n = u.dispatch;
    return (
      e !== t.memoizedState &&
        ((Q.flags |= 2048),
        _a(9, { destroy: void 0 }, w2.bind(null, u, e), null)),
      [a, n, l]
    );
  }
  function w2(l, t) {
    l.action = t;
  }
  function o0(l) {
    var t = zl(),
      e = ol;
    if (e !== null) return s0(t, e, l);
    (zl(), (t = t.memoizedState), (e = zl()));
    var a = e.queue.dispatch;
    return ((e.memoizedState = l), [t, a, !1]);
  }
  function _a(l, t, e, a) {
    return (
      (l = { tag: l, create: e, deps: a, inst: t, next: null }),
      (t = Q.updateQueue),
      t === null && ((t = pn()), (Q.updateQueue = t)),
      (e = t.lastEffect),
      e === null
        ? (t.lastEffect = l.next = l)
        : ((a = e.next), (e.next = l), (l.next = a), (t.lastEffect = l)),
      l
    );
  }
  function d0() {
    return zl().memoizedState;
  }
  function En(l, t, e, a) {
    var u = tt();
    ((Q.flags |= l),
      (u.memoizedState = _a(
        1 | t,
        { destroy: void 0 },
        e,
        a === void 0 ? null : a,
      )));
  }
  function zn(l, t, e, a) {
    var u = zl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    ol !== null && a !== null && ni(a, ol.memoizedState.deps)
      ? (u.memoizedState = _a(t, n, e, a))
      : ((Q.flags |= l), (u.memoizedState = _a(1 | t, n, e, a)));
  }
  function r0(l, t) {
    En(8390656, 8, l, t);
  }
  function hi(l, t) {
    zn(2048, 8, l, t);
  }
  function K2(l) {
    Q.flags |= 4;
    var t = Q.updateQueue;
    if (t === null) ((t = pn()), (Q.updateQueue = t), (t.events = [l]));
    else {
      var e = t.events;
      e === null ? (t.events = [l]) : e.push(l);
    }
  }
  function m0(l) {
    var t = zl().memoizedState;
    return (
      K2({ ref: t, nextImpl: l }),
      function () {
        if ((nl & 2) !== 0) throw Error(v(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function v0(l, t) {
    return zn(4, 2, l, t);
  }
  function h0(l, t) {
    return zn(4, 4, l, t);
  }
  function y0(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function () {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return (
        (l = l()),
        (t.current = l),
        function () {
          t.current = null;
        }
      );
  }
  function g0(l, t, e) {
    ((e = e != null ? e.concat([l]) : null), zn(4, 4, y0.bind(null, t, l), e));
  }
  function yi() {}
  function C0(l, t) {
    var e = zl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && ni(t, a[1]) ? a[0] : ((e.memoizedState = [l, t]), l);
  }
  function b0(l, t) {
    var e = zl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && ni(t, a[1])) return a[0];
    if (((a = l()), Pe)) {
      Ut(!0);
      try {
        l();
      } finally {
        Ut(!1);
      }
    }
    return ((e.memoizedState = [a, t]), a);
  }
  function gi(l, t, e) {
    return e === void 0 || ((Ft & 1073741824) !== 0 && (k & 261930) === 0)
      ? (l.memoizedState = t)
      : ((l.memoizedState = e), (l = p5()), (Q.lanes |= l), (Ee |= l), e);
  }
  function p0(l, t, e, a) {
    return vt(e, t)
      ? e
      : Aa.current !== null
        ? ((l = gi(l, e, a)), vt(l, t) || (jl = !0), l)
        : (Ft & 42) === 0 || ((Ft & 1073741824) !== 0 && (k & 261930) === 0)
          ? ((jl = !0), (l.memoizedState = e))
          : ((l = p5()), (Q.lanes |= l), (Ee |= l), t);
  }
  function S0(l, t, e, a, u) {
    var n = M.p;
    M.p = n !== 0 && 8 > n ? n : 8;
    var i = b.T,
      c = {};
    ((b.T = c), pi(l, !1, t, e));
    try {
      var f = u(),
        y = b.S;
      if (
        (y !== null && y(c, f),
        f !== null && typeof f == "object" && typeof f.then == "function")
      ) {
        var S = G2(f, a);
        gu(l, t, S, pt(l));
      } else gu(l, t, a, pt(l));
    } catch (E) {
      gu(l, t, { then: function () {}, status: "rejected", reason: E }, pt());
    } finally {
      ((M.p = n),
        i !== null && c.types !== null && (i.types = c.types),
        (b.T = i));
    }
  }
  function J2() {}
  function Ci(l, t, e, a) {
    if (l.tag !== 5) throw Error(v(476));
    var u = x0(l).queue;
    S0(
      l,
      u,
      t,
      p,
      e === null
        ? J2
        : function () {
            return (E0(l), e(a));
          },
    );
  }
  function x0(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: p,
      baseState: p,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: It,
        lastRenderedState: p,
      },
      next: null,
    };
    var e = {};
    return (
      (t.next = {
        memoizedState: e,
        baseState: e,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: It,
          lastRenderedState: e,
        },
        next: null,
      }),
      (l.memoizedState = t),
      (l = l.alternate),
      l !== null && (l.memoizedState = t),
      t
    );
  }
  function E0(l) {
    var t = x0(l);
    (t.next === null && (t = l.alternate.memoizedState),
      gu(l, t.next.queue, {}, pt()));
  }
  function bi() {
    return Xl(Hu);
  }
  function z0() {
    return zl().memoizedState;
  }
  function T0() {
    return zl().memoizedState;
  }
  function $2(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = pt();
          l = ge(e);
          var a = Ce(t, l, e);
          (a !== null && (dt(a, t, e), ru(a, t, e)),
            (t = { cache: $1() }),
            (l.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function W2(l, t, e) {
    var a = pt();
    ((e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Tn(l)
        ? M0(t, e)
        : ((e = q1(l, t, e, a)), e !== null && (dt(e, l, a), j0(e, t, a))));
  }
  function A0(l, t, e) {
    var a = pt();
    gu(l, t, e, a);
  }
  function gu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Tn(l)) M0(t, u);
    else {
      var n = l.alternate;
      if (
        l.lanes === 0 &&
        (n === null || n.lanes === 0) &&
        ((n = t.lastRenderedReducer), n !== null)
      )
        try {
          var i = t.lastRenderedState,
            c = n(i, e);
          if (((u.hasEagerState = !0), (u.eagerState = c), vt(c, i)))
            return (un(l, t, u, 0), vl === null && an(), !1);
        } catch {}
      if (((e = q1(l, t, u, a)), e !== null))
        return (dt(e, l, a), j0(e, t, a), !0);
    }
    return !1;
  }
  function pi(l, t, e, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Ii(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Tn(l))
    ) {
      if (t) throw Error(v(479));
    } else ((t = q1(l, e, a, 2)), t !== null && dt(t, l, 2));
  }
  function Tn(l) {
    var t = l.alternate;
    return l === Q || (t !== null && t === Q);
  }
  function M0(l, t) {
    Ma = Cn = !0;
    var e = l.pending;
    (e === null ? (t.next = t) : ((t.next = e.next), (e.next = t)),
      (l.pending = t));
  }
  function j0(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      ((a &= l.pendingLanes), (e |= a), (t.lanes = e), Dc(l, e));
    }
  }
  var Cu = {
    readContext: Xl,
    use: Sn,
    useCallback: Sl,
    useContext: Sl,
    useEffect: Sl,
    useImperativeHandle: Sl,
    useLayoutEffect: Sl,
    useInsertionEffect: Sl,
    useMemo: Sl,
    useReducer: Sl,
    useRef: Sl,
    useState: Sl,
    useDebugValue: Sl,
    useDeferredValue: Sl,
    useTransition: Sl,
    useSyncExternalStore: Sl,
    useId: Sl,
    useHostTransitionStatus: Sl,
    useFormState: Sl,
    useActionState: Sl,
    useOptimistic: Sl,
    useMemoCache: Sl,
    useCacheRefresh: Sl,
  };
  Cu.useEffectEvent = Sl;
  var _0 = {
      readContext: Xl,
      use: Sn,
      useCallback: function (l, t) {
        return ((tt().memoizedState = [l, t === void 0 ? null : t]), l);
      },
      useContext: Xl,
      useEffect: r0,
      useImperativeHandle: function (l, t, e) {
        ((e = e != null ? e.concat([l]) : null),
          En(4194308, 4, y0.bind(null, t, l), e));
      },
      useLayoutEffect: function (l, t) {
        return En(4194308, 4, l, t);
      },
      useInsertionEffect: function (l, t) {
        En(4, 2, l, t);
      },
      useMemo: function (l, t) {
        var e = tt();
        t = t === void 0 ? null : t;
        var a = l();
        if (Pe) {
          Ut(!0);
          try {
            l();
          } finally {
            Ut(!1);
          }
        }
        return ((e.memoizedState = [a, t]), a);
      },
      useReducer: function (l, t, e) {
        var a = tt();
        if (e !== void 0) {
          var u = e(t);
          if (Pe) {
            Ut(!0);
            try {
              e(t);
            } finally {
              Ut(!1);
            }
          }
        } else u = t;
        return (
          (a.memoizedState = a.baseState = u),
          (l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: l,
            lastRenderedState: u,
          }),
          (a.queue = l),
          (l = l.dispatch = W2.bind(null, Q, l)),
          [a.memoizedState, l]
        );
      },
      useRef: function (l) {
        var t = tt();
        return ((l = { current: l }), (t.memoizedState = l));
      },
      useState: function (l) {
        l = mi(l);
        var t = l.queue,
          e = A0.bind(null, Q, t);
        return ((t.dispatch = e), [l.memoizedState, e]);
      },
      useDebugValue: yi,
      useDeferredValue: function (l, t) {
        var e = tt();
        return gi(e, l, t);
      },
      useTransition: function () {
        var l = mi(!1);
        return (
          (l = S0.bind(null, Q, l.queue, !0, !1)),
          (tt().memoizedState = l),
          [!1, l]
        );
      },
      useSyncExternalStore: function (l, t, e) {
        var a = Q,
          u = tt();
        if (P) {
          if (e === void 0) throw Error(v(407));
          e = e();
        } else {
          if (((e = t()), vl === null)) throw Error(v(349));
          (k & 127) !== 0 || kf(a, t, e);
        }
        u.memoizedState = e;
        var n = { value: e, getSnapshot: t };
        return (
          (u.queue = n),
          r0(If.bind(null, a, n, l), [l]),
          (a.flags |= 2048),
          _a(9, { destroy: void 0 }, Ff.bind(null, a, n, e, t), null),
          e
        );
      },
      useId: function () {
        var l = tt(),
          t = vl.identifierPrefix;
        if (P) {
          var e = Lt,
            a = Yt;
          ((e = (a & ~(1 << (32 - lt(a) - 1))).toString(32) + e),
            (t = "_" + t + "R_" + e),
            (e = bn++),
            0 < e && (t += "H" + e.toString(32)),
            (t += "_"));
        } else ((e = X2++), (t = "_" + t + "r_" + e.toString(32) + "_"));
        return (l.memoizedState = t);
      },
      useHostTransitionStatus: bi,
      useFormState: c0,
      useActionState: c0,
      useOptimistic: function (l) {
        var t = tt();
        t.memoizedState = t.baseState = l;
        var e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = e),
          (t = pi.bind(null, Q, !0, e)),
          (e.dispatch = t),
          [l, t]
        );
      },
      useMemoCache: oi,
      useCacheRefresh: function () {
        return (tt().memoizedState = $2.bind(null, Q));
      },
      useEffectEvent: function (l) {
        var t = tt(),
          e = { impl: l };
        return (
          (t.memoizedState = e),
          function () {
            if ((nl & 2) !== 0) throw Error(v(440));
            return e.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Si = {
      readContext: Xl,
      use: Sn,
      useCallback: C0,
      useContext: Xl,
      useEffect: hi,
      useImperativeHandle: g0,
      useInsertionEffect: v0,
      useLayoutEffect: h0,
      useMemo: b0,
      useReducer: xn,
      useRef: d0,
      useState: function () {
        return xn(It);
      },
      useDebugValue: yi,
      useDeferredValue: function (l, t) {
        var e = zl();
        return p0(e, ol.memoizedState, l, t);
      },
      useTransition: function () {
        var l = xn(It)[0],
          t = zl().memoizedState;
        return [typeof l == "boolean" ? l : yu(l), t];
      },
      useSyncExternalStore: Wf,
      useId: z0,
      useHostTransitionStatus: bi,
      useFormState: f0,
      useActionState: f0,
      useOptimistic: function (l, t) {
        var e = zl();
        return t0(e, ol, l, t);
      },
      useMemoCache: oi,
      useCacheRefresh: T0,
    };
  Si.useEffectEvent = m0;
  var N0 = {
    readContext: Xl,
    use: Sn,
    useCallback: C0,
    useContext: Xl,
    useEffect: hi,
    useImperativeHandle: g0,
    useInsertionEffect: v0,
    useLayoutEffect: h0,
    useMemo: b0,
    useReducer: ri,
    useRef: d0,
    useState: function () {
      return ri(It);
    },
    useDebugValue: yi,
    useDeferredValue: function (l, t) {
      var e = zl();
      return ol === null ? gi(e, l, t) : p0(e, ol.memoizedState, l, t);
    },
    useTransition: function () {
      var l = ri(It)[0],
        t = zl().memoizedState;
      return [typeof l == "boolean" ? l : yu(l), t];
    },
    useSyncExternalStore: Wf,
    useId: z0,
    useHostTransitionStatus: bi,
    useFormState: o0,
    useActionState: o0,
    useOptimistic: function (l, t) {
      var e = zl();
      return ol !== null
        ? t0(e, ol, l, t)
        : ((e.baseState = l), [l, e.queue.dispatch]);
    },
    useMemoCache: oi,
    useCacheRefresh: T0,
  };
  N0.useEffectEvent = m0;
  function xi(l, t, e, a) {
    ((t = l.memoizedState),
      (e = e(a, t)),
      (e = e == null ? t : B({}, t, e)),
      (l.memoizedState = e),
      l.lanes === 0 && (l.updateQueue.baseState = e));
  }
  var Ei = {
    enqueueSetState: function (l, t, e) {
      l = l._reactInternals;
      var a = pt(),
        u = ge(a);
      ((u.payload = t),
        e != null && (u.callback = e),
        (t = Ce(l, u, a)),
        t !== null && (dt(t, l, a), ru(t, l, a)));
    },
    enqueueReplaceState: function (l, t, e) {
      l = l._reactInternals;
      var a = pt(),
        u = ge(a);
      ((u.tag = 1),
        (u.payload = t),
        e != null && (u.callback = e),
        (t = Ce(l, u, a)),
        t !== null && (dt(t, l, a), ru(t, l, a)));
    },
    enqueueForceUpdate: function (l, t) {
      l = l._reactInternals;
      var e = pt(),
        a = ge(e);
      ((a.tag = 2),
        t != null && (a.callback = t),
        (t = Ce(l, a, e)),
        t !== null && (dt(t, l, e), ru(t, l, e)));
    },
  };
  function O0(l, t, e, a, u, n, i) {
    return (
      (l = l.stateNode),
      typeof l.shouldComponentUpdate == "function"
        ? l.shouldComponentUpdate(a, n, i)
        : t.prototype && t.prototype.isPureReactComponent
          ? !uu(e, a) || !uu(u, n)
          : !0
    );
  }
  function D0(l, t, e, a) {
    ((l = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(e, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(e, a),
      t.state !== l && Ei.enqueueReplaceState(t, t.state, null));
  }
  function la(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t) a !== "ref" && (e[a] = t[a]);
    }
    if ((l = l.defaultProps)) {
      e === t && (e = B({}, e));
      for (var u in l) e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function U0(l) {
    en(l);
  }
  function H0(l) {
    console.error(l);
  }
  function R0(l) {
    en(l);
  }
  function An(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function B0(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (u) {
      setTimeout(function () {
        throw u;
      });
    }
  }
  function zi(l, t, e) {
    return (
      (e = ge(e)),
      (e.tag = 3),
      (e.payload = { element: null }),
      (e.callback = function () {
        An(l, t);
      }),
      e
    );
  }
  function q0(l) {
    return ((l = ge(l)), (l.tag = 3), l);
  }
  function Z0(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      ((l.payload = function () {
        return u(n);
      }),
        (l.callback = function () {
          B0(t, e, a);
        }));
    }
    var i = e.stateNode;
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (l.callback = function () {
        (B0(t, e, a),
          typeof u != "function" &&
            (ze === null ? (ze = new Set([this])) : ze.add(this)));
        var c = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: c !== null ? c : "",
        });
      });
  }
  function k2(l, t, e, a, u) {
    if (
      ((e.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = e.alternate),
        t !== null && Sa(t, e, u, !0),
        (e = yt.current),
        e !== null)
      ) {
        switch (e.tag) {
          case 31:
          case 13:
            return (
              _t === null ? Zn() : e.alternate === null && xl === 0 && (xl = 3),
              (e.flags &= -257),
              (e.flags |= 65536),
              (e.lanes = u),
              a === mn
                ? (e.flags |= 16384)
                : ((t = e.updateQueue),
                  t === null ? (e.updateQueue = new Set([a])) : t.add(a),
                  Wi(l, a, u)),
              !1
            );
          case 22:
            return (
              (e.flags |= 65536),
              a === mn
                ? (e.flags |= 16384)
                : ((t = e.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (e.updateQueue = t))
                    : ((e = t.retryQueue),
                      e === null ? (t.retryQueue = new Set([a])) : e.add(a)),
                  Wi(l, a, u)),
              !1
            );
        }
        throw Error(v(435, e.tag));
      }
      return (Wi(l, a, u), Zn(), !1);
    }
    if (P)
      return (
        (t = yt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = u),
            a !== Q1 && ((l = Error(v(422), { cause: a })), cu(Tt(l, e))))
          : (a !== Q1 && ((t = Error(v(423), { cause: a })), cu(Tt(t, e))),
            (l = l.current.alternate),
            (l.flags |= 65536),
            (u &= -u),
            (l.lanes |= u),
            (a = Tt(a, e)),
            (u = zi(l.stateNode, a, u)),
            li(l, u),
            xl !== 4 && (xl = 2)),
        !1
      );
    var n = Error(v(520), { cause: a });
    if (
      ((n = Tt(n, e)),
      Au === null ? (Au = [n]) : Au.push(n),
      xl !== 4 && (xl = 2),
      t === null)
    )
      return !0;
    ((a = Tt(a, e)), (e = t));
    do {
      switch (e.tag) {
        case 3:
          return (
            (e.flags |= 65536),
            (l = u & -u),
            (e.lanes |= l),
            (l = zi(e.stateNode, a, l)),
            li(e, l),
            !1
          );
        case 1:
          if (
            ((t = e.type),
            (n = e.stateNode),
            (e.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (n !== null &&
                  typeof n.componentDidCatch == "function" &&
                  (ze === null || !ze.has(n)))))
          )
            return (
              (e.flags |= 65536),
              (u &= -u),
              (e.lanes |= u),
              (u = q0(u)),
              Z0(u, l, e, a),
              li(e, u),
              !1
            );
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var Ti = Error(v(461)),
    jl = !1;
  function Ql(l, t, e, a) {
    t.child = l === null ? Xf(t, null, e, a) : Ie(t, l.child, e, a);
  }
  function Y0(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a) c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return (
      $e(t),
      (a = ii(l, t, e, i, n, u)),
      (c = ci()),
      l !== null && !jl
        ? (fi(l, t, u), Pt(l, t, u))
        : (P && c && G1(t), (t.flags |= 1), Ql(l, t, a, u), t.child)
    );
  }
  function L0(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" &&
        !Z1(n) &&
        n.defaultProps === void 0 &&
        e.compare === null
        ? ((t.tag = 15), (t.type = n), G0(l, t, n, a, u))
        : ((l = cn(e.type, null, a, t, t.mode, u)),
          (l.ref = t.ref),
          (l.return = t),
          (t.child = l));
    }
    if (((n = l.child), !Ui(l, u))) {
      var i = n.memoizedProps;
      if (
        ((e = e.compare), (e = e !== null ? e : uu), e(i, a) && l.ref === t.ref)
      )
        return Pt(l, t, u);
    }
    return (
      (t.flags |= 1),
      (l = Jt(n, a)),
      (l.ref = t.ref),
      (l.return = t),
      (t.child = l)
    );
  }
  function G0(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (uu(n, a) && l.ref === t.ref)
        if (((jl = !1), (t.pendingProps = a = n), Ui(l, u)))
          (l.flags & 131072) !== 0 && (jl = !0);
        else return ((t.lanes = l.lanes), Pt(l, t, u));
    }
    return Ai(l, t, e, a, u);
  }
  function X0(l, t, e, a) {
    var u = a.children,
      n = l !== null ? l.memoizedState : null;
    if (
      (l === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((n = n !== null ? n.baseLanes | e : e), l !== null)) {
          for (a = t.child = l.child, u = 0; a !== null; )
            ((u = u | a.lanes | a.childLanes), (a = a.sibling));
          a = u & ~n;
        } else ((a = 0), (t.child = null));
        return Q0(l, t, n, e, a);
      }
      if ((e & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          l !== null && dn(t, n !== null ? n.cachePool : null),
          n !== null ? wf(t, n) : ei(),
          Kf(t));
      else
        return (
          (a = t.lanes = 536870912),
          Q0(l, t, n !== null ? n.baseLanes | e : e, e, a)
        );
    } else
      n !== null
        ? (dn(t, n.cachePool), wf(t, n), pe(), (t.memoizedState = null))
        : (l !== null && dn(t, null), ei(), pe());
    return (Ql(l, t, u, e), t.child);
  }
  function bu(l, t) {
    return (
      (l !== null && l.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function Q0(l, t, e, a, u) {
    var n = k1();
    return (
      (n = n === null ? null : { parent: Al._currentValue, pool: n }),
      (t.memoizedState = { baseLanes: e, cachePool: n }),
      l !== null && dn(t, null),
      ei(),
      Kf(t),
      l !== null && Sa(l, t, a, !0),
      (t.childLanes = u),
      null
    );
  }
  function Mn(l, t) {
    return (
      (t = _n({ mode: t.mode, children: t.children }, l.mode)),
      (t.ref = l.ref),
      (l.child = t),
      (t.return = l),
      t
    );
  }
  function V0(l, t, e) {
    return (
      Ie(t, l.child, null, e),
      (l = Mn(t, t.pendingProps)),
      (l.flags |= 2),
      gt(t),
      (t.memoizedState = null),
      l
    );
  }
  function F2(l, t, e) {
    var a = t.pendingProps,
      u = (t.flags & 128) !== 0;
    if (((t.flags &= -129), l === null)) {
      if (P) {
        if (a.mode === "hidden")
          return ((l = Mn(t, a)), (t.lanes = 536870912), bu(null, l));
        if (
          (ui(t),
          (l = hl)
            ? ((l = e3(l, jt)),
              (l = l !== null && l.data === "&" ? l : null),
              l !== null &&
                ((t.memoizedState = {
                  dehydrated: l,
                  treeContext: re !== null ? { id: Yt, overflow: Lt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (e = Mf(l)),
                (e.return = t),
                (t.child = e),
                (Gl = t),
                (hl = null)))
            : (l = null),
          l === null)
        )
          throw ve(t);
        return ((t.lanes = 536870912), null);
      }
      return Mn(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if ((ui(t), u))
        if (t.flags & 256) ((t.flags &= -257), (t = V0(l, t, e)));
        else if (t.memoizedState !== null)
          ((t.child = l.child), (t.flags |= 128), (t = null));
        else throw Error(v(558));
      else if (
        (jl || Sa(l, t, e, !1), (u = (e & l.childLanes) !== 0), jl || u)
      ) {
        if (
          ((a = vl),
          a !== null && ((i = Uc(a, e)), i !== 0 && i !== n.retryLane))
        )
          throw ((n.retryLane = i), Ve(l, i), dt(a, l, i), Ti);
        (Zn(), (t = V0(l, t, e)));
      } else
        ((l = n.treeContext),
          (hl = Nt(i.nextSibling)),
          (Gl = t),
          (P = !0),
          (me = null),
          (jt = !1),
          l !== null && Nf(t, l),
          (t = Mn(t, a)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (l = Jt(l.child, { mode: a.mode, children: a.children })),
      (l.ref = t.ref),
      (t.child = l),
      (l.return = t),
      l
    );
  }
  function jn(l, t) {
    var e = t.ref;
    if (e === null) l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object") throw Error(v(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function Ai(l, t, e, a, u) {
    return (
      $e(t),
      (e = ii(l, t, e, a, void 0, u)),
      (a = ci()),
      l !== null && !jl
        ? (fi(l, t, u), Pt(l, t, u))
        : (P && a && G1(t), (t.flags |= 1), Ql(l, t, e, u), t.child)
    );
  }
  function w0(l, t, e, a, u, n) {
    return (
      $e(t),
      (t.updateQueue = null),
      (e = $f(t, a, e, u)),
      Jf(l),
      (a = ci()),
      l !== null && !jl
        ? (fi(l, t, n), Pt(l, t, n))
        : (P && a && G1(t), (t.flags |= 1), Ql(l, t, e, n), t.child)
    );
  }
  function K0(l, t, e, a, u) {
    if (($e(t), t.stateNode === null)) {
      var n = ga,
        i = e.contextType;
      (typeof i == "object" && i !== null && (n = Xl(i)),
        (n = new e(a, n)),
        (t.memoizedState =
          n.state !== null && n.state !== void 0 ? n.state : null),
        (n.updater = Ei),
        (t.stateNode = n),
        (n._reactInternals = t),
        (n = t.stateNode),
        (n.props = a),
        (n.state = t.memoizedState),
        (n.refs = {}),
        I1(t),
        (i = e.contextType),
        (n.context = typeof i == "object" && i !== null ? Xl(i) : ga),
        (n.state = t.memoizedState),
        (i = e.getDerivedStateFromProps),
        typeof i == "function" && (xi(t, e, i, a), (n.state = t.memoizedState)),
        typeof e.getDerivedStateFromProps == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function" ||
          (typeof n.UNSAFE_componentWillMount != "function" &&
            typeof n.componentWillMount != "function") ||
          ((i = n.state),
          typeof n.componentWillMount == "function" && n.componentWillMount(),
          typeof n.UNSAFE_componentWillMount == "function" &&
            n.UNSAFE_componentWillMount(),
          i !== n.state && Ei.enqueueReplaceState(n, n.state, null),
          vu(t, a, n, u),
          mu(),
          (n.state = t.memoizedState)),
        typeof n.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0));
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps,
        f = la(e, c);
      n.props = f;
      var y = n.context,
        S = e.contextType;
      ((i = ga), typeof S == "object" && S !== null && (i = Xl(S)));
      var E = e.getDerivedStateFromProps;
      ((S =
        typeof E == "function" ||
        typeof n.getSnapshotBeforeUpdate == "function"),
        (c = t.pendingProps !== c),
        S ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((c || y !== i) && D0(t, n, a, i)),
        (ye = !1));
      var g = t.memoizedState;
      ((n.state = g),
        vu(t, a, n, u),
        mu(),
        (y = t.memoizedState),
        c || g !== y || ye
          ? (typeof E == "function" && (xi(t, e, E, a), (y = t.memoizedState)),
            (f = ye || O0(t, e, f, a, g, y, i))
              ? (S ||
                  (typeof n.UNSAFE_componentWillMount != "function" &&
                    typeof n.componentWillMount != "function") ||
                  (typeof n.componentWillMount == "function" &&
                    n.componentWillMount(),
                  typeof n.UNSAFE_componentWillMount == "function" &&
                    n.UNSAFE_componentWillMount()),
                typeof n.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof n.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = y)),
            (n.props = a),
            (n.state = y),
            (n.context = i),
            (a = f))
          : (typeof n.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1)));
    } else {
      ((n = t.stateNode),
        P1(l, t),
        (i = t.memoizedProps),
        (S = la(e, i)),
        (n.props = S),
        (E = t.pendingProps),
        (g = n.context),
        (y = e.contextType),
        (f = ga),
        typeof y == "object" && y !== null && (f = Xl(y)),
        (c = e.getDerivedStateFromProps),
        (y =
          typeof c == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function") ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((i !== E || g !== f) && D0(t, n, a, f)),
        (ye = !1),
        (g = t.memoizedState),
        (n.state = g),
        vu(t, a, n, u),
        mu());
      var C = t.memoizedState;
      i !== E ||
      g !== C ||
      ye ||
      (l !== null && l.dependencies !== null && sn(l.dependencies))
        ? (typeof c == "function" && (xi(t, e, c, a), (C = t.memoizedState)),
          (S =
            ye ||
            O0(t, e, S, a, g, C, f) ||
            (l !== null && l.dependencies !== null && sn(l.dependencies)))
            ? (y ||
                (typeof n.UNSAFE_componentWillUpdate != "function" &&
                  typeof n.componentWillUpdate != "function") ||
                (typeof n.componentWillUpdate == "function" &&
                  n.componentWillUpdate(a, C, f),
                typeof n.UNSAFE_componentWillUpdate == "function" &&
                  n.UNSAFE_componentWillUpdate(a, C, f)),
              typeof n.componentDidUpdate == "function" && (t.flags |= 4),
              typeof n.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof n.componentDidUpdate != "function" ||
                (i === l.memoizedProps && g === l.memoizedState) ||
                (t.flags |= 4),
              typeof n.getSnapshotBeforeUpdate != "function" ||
                (i === l.memoizedProps && g === l.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = C)),
          (n.props = a),
          (n.state = C),
          (n.context = f),
          (a = S))
        : (typeof n.componentDidUpdate != "function" ||
            (i === l.memoizedProps && g === l.memoizedState) ||
            (t.flags |= 4),
          typeof n.getSnapshotBeforeUpdate != "function" ||
            (i === l.memoizedProps && g === l.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return (
      (n = a),
      jn(l, t),
      (a = (t.flags & 128) !== 0),
      n || a
        ? ((n = t.stateNode),
          (e =
            a && typeof e.getDerivedStateFromError != "function"
              ? null
              : n.render()),
          (t.flags |= 1),
          l !== null && a
            ? ((t.child = Ie(t, l.child, null, u)),
              (t.child = Ie(t, null, e, u)))
            : Ql(l, t, e, u),
          (t.memoizedState = n.state),
          (l = t.child))
        : (l = Pt(l, t, u)),
      l
    );
  }
  function J0(l, t, e, a) {
    return (Ke(), (t.flags |= 256), Ql(l, t, e, a), t.child);
  }
  var Mi = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function ji(l) {
    return { baseLanes: l, cachePool: Bf() };
  }
  function _i(l, t, e) {
    return ((l = l !== null ? l.childLanes & ~e : 0), t && (l |= bt), l);
  }
  function $0(l, t, e) {
    var a = t.pendingProps,
      u = !1,
      n = (t.flags & 128) !== 0,
      i;
    if (
      ((i = n) ||
        (i =
          l !== null && l.memoizedState === null ? !1 : (El.current & 2) !== 0),
      i && ((u = !0), (t.flags &= -129)),
      (i = (t.flags & 32) !== 0),
      (t.flags &= -33),
      l === null)
    ) {
      if (P) {
        if (
          (u ? be(t) : pe(),
          (l = hl)
            ? ((l = e3(l, jt)),
              (l = l !== null && l.data !== "&" ? l : null),
              l !== null &&
                ((t.memoizedState = {
                  dehydrated: l,
                  treeContext: re !== null ? { id: Yt, overflow: Lt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (e = Mf(l)),
                (e.return = t),
                (t.child = e),
                (Gl = t),
                (hl = null)))
            : (l = null),
          l === null)
        )
          throw ve(t);
        return (dc(l) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var c = a.children;
      return (
        (a = a.fallback),
        u
          ? (pe(),
            (u = t.mode),
            (c = _n({ mode: "hidden", children: c }, u)),
            (a = we(a, u, e, null)),
            (c.return = t),
            (a.return = t),
            (c.sibling = a),
            (t.child = c),
            (a = t.child),
            (a.memoizedState = ji(e)),
            (a.childLanes = _i(l, i, e)),
            (t.memoizedState = Mi),
            bu(null, a))
          : (be(t), Ni(t, c))
      );
    }
    var f = l.memoizedState;
    if (f !== null && ((c = f.dehydrated), c !== null)) {
      if (n)
        t.flags & 256
          ? (be(t), (t.flags &= -257), (t = Oi(l, t, e)))
          : t.memoizedState !== null
            ? (pe(), (t.child = l.child), (t.flags |= 128), (t = null))
            : (pe(),
              (c = a.fallback),
              (u = t.mode),
              (a = _n({ mode: "visible", children: a.children }, u)),
              (c = we(c, u, e, null)),
              (c.flags |= 2),
              (a.return = t),
              (c.return = t),
              (a.sibling = c),
              (t.child = a),
              Ie(t, l.child, null, e),
              (a = t.child),
              (a.memoizedState = ji(e)),
              (a.childLanes = _i(l, i, e)),
              (t.memoizedState = Mi),
              (t = bu(null, a)));
      else if ((be(t), dc(c))) {
        if (((i = c.nextSibling && c.nextSibling.dataset), i)) var y = i.dgst;
        ((i = y),
          (a = Error(v(419))),
          (a.stack = ""),
          (a.digest = i),
          cu({ value: a, source: null, stack: null }),
          (t = Oi(l, t, e)));
      } else if (
        (jl || Sa(l, t, e, !1), (i = (e & l.childLanes) !== 0), jl || i)
      ) {
        if (
          ((i = vl),
          i !== null && ((a = Uc(i, e)), a !== 0 && a !== f.retryLane))
        )
          throw ((f.retryLane = a), Ve(l, a), dt(i, l, a), Ti);
        (oc(c) || Zn(), (t = Oi(l, t, e)));
      } else
        oc(c)
          ? ((t.flags |= 192), (t.child = l.child), (t = null))
          : ((l = f.treeContext),
            (hl = Nt(c.nextSibling)),
            (Gl = t),
            (P = !0),
            (me = null),
            (jt = !1),
            l !== null && Nf(t, l),
            (t = Ni(t, a.children)),
            (t.flags |= 4096));
      return t;
    }
    return u
      ? (pe(),
        (c = a.fallback),
        (u = t.mode),
        (f = l.child),
        (y = f.sibling),
        (a = Jt(f, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = f.subtreeFlags & 65011712),
        y !== null ? (c = Jt(y, c)) : ((c = we(c, u, e, null)), (c.flags |= 2)),
        (c.return = t),
        (a.return = t),
        (a.sibling = c),
        (t.child = a),
        bu(null, a),
        (a = t.child),
        (c = l.child.memoizedState),
        c === null
          ? (c = ji(e))
          : ((u = c.cachePool),
            u !== null
              ? ((f = Al._currentValue),
                (u = u.parent !== f ? { parent: f, pool: f } : u))
              : (u = Bf()),
            (c = { baseLanes: c.baseLanes | e, cachePool: u })),
        (a.memoizedState = c),
        (a.childLanes = _i(l, i, e)),
        (t.memoizedState = Mi),
        bu(l.child, a))
      : (be(t),
        (e = l.child),
        (l = e.sibling),
        (e = Jt(e, { mode: "visible", children: a.children })),
        (e.return = t),
        (e.sibling = null),
        l !== null &&
          ((i = t.deletions),
          i === null ? ((t.deletions = [l]), (t.flags |= 16)) : i.push(l)),
        (t.child = e),
        (t.memoizedState = null),
        e);
  }
  function Ni(l, t) {
    return (
      (t = _n({ mode: "visible", children: t }, l.mode)),
      (t.return = l),
      (l.child = t)
    );
  }
  function _n(l, t) {
    return ((l = ht(22, l, null, t)), (l.lanes = 0), l);
  }
  function Oi(l, t, e) {
    return (
      Ie(t, l.child, null, e),
      (l = Ni(t, t.pendingProps.children)),
      (l.flags |= 2),
      (t.memoizedState = null),
      l
    );
  }
  function W0(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    (a !== null && (a.lanes |= t), K1(l.return, t, e));
  }
  function Di(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null
      ? (l.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: e,
          tailMode: u,
          treeForkCount: n,
        })
      : ((i.isBackwards = t),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = a),
        (i.tail = e),
        (i.tailMode = u),
        (i.treeForkCount = n));
  }
  function k0(l, t, e) {
    var a = t.pendingProps,
      u = a.revealOrder,
      n = a.tail;
    a = a.children;
    var i = El.current,
      c = (i & 2) !== 0;
    if (
      (c ? ((i = (i & 1) | 2), (t.flags |= 128)) : (i &= 1),
      A(El, i),
      Ql(l, t, a, e),
      (a = P ? iu : 0),
      !c && l !== null && (l.flags & 128) !== 0)
    )
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13) l.memoizedState !== null && W0(l, e, t);
        else if (l.tag === 19) W0(l, e, t);
        else if (l.child !== null) {
          ((l.child.return = l), (l = l.child));
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) break l;
          l = l.return;
        }
        ((l.sibling.return = l.return), (l = l.sibling));
      }
    switch (u) {
      case "forwards":
        for (e = t.child, u = null; e !== null; )
          ((l = e.alternate),
            l !== null && gn(l) === null && (u = e),
            (e = e.sibling));
        ((e = u),
          e === null
            ? ((u = t.child), (t.child = null))
            : ((u = e.sibling), (e.sibling = null)),
          Di(t, !1, u, e, n, a));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (((l = u.alternate), l !== null && gn(l) === null)) {
            t.child = u;
            break;
          }
          ((l = u.sibling), (u.sibling = e), (e = u), (u = l));
        }
        Di(t, !0, e, null, n, a);
        break;
      case "together":
        Di(t, !1, null, null, void 0, a);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Pt(l, t, e) {
    if (
      (l !== null && (t.dependencies = l.dependencies),
      (Ee |= t.lanes),
      (e & t.childLanes) === 0)
    )
      if (l !== null) {
        if ((Sa(l, t, e, !1), (e & t.childLanes) === 0)) return null;
      } else return null;
    if (l !== null && t.child !== l.child) throw Error(v(153));
    if (t.child !== null) {
      for (
        l = t.child, e = Jt(l, l.pendingProps), t.child = e, e.return = t;
        l.sibling !== null;
      )
        ((l = l.sibling),
          (e = e.sibling = Jt(l, l.pendingProps)),
          (e.return = t));
      e.sibling = null;
    }
    return t.child;
  }
  function Ui(l, t) {
    return (l.lanes & t) !== 0
      ? !0
      : ((l = l.dependencies), !!(l !== null && sn(l)));
  }
  function I2(l, t, e) {
    switch (t.tag) {
      case 3:
        (Rl(t, t.stateNode.containerInfo),
          he(t, Al, l.memoizedState.cache),
          Ke());
        break;
      case 27:
      case 5:
        fe(t);
        break;
      case 4:
        Rl(t, t.stateNode.containerInfo);
        break;
      case 10:
        he(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), ui(t), null);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (be(t), (t.flags |= 128), null)
            : (e & t.child.childLanes) !== 0
              ? $0(l, t, e)
              : (be(t), (l = Pt(l, t, e)), l !== null ? l.sibling : null);
        be(t);
        break;
      case 19:
        var u = (l.flags & 128) !== 0;
        if (
          ((a = (e & t.childLanes) !== 0),
          a || (Sa(l, t, e, !1), (a = (e & t.childLanes) !== 0)),
          u)
        ) {
          if (a) return k0(l, t, e);
          t.flags |= 128;
        }
        if (
          ((u = t.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          A(El, El.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), X0(l, t, e, t.pendingProps));
      case 24:
        he(t, Al, l.memoizedState.cache);
    }
    return Pt(l, t, e);
  }
  function F0(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps) jl = !0;
      else {
        if (!Ui(l, e) && (t.flags & 128) === 0) return ((jl = !1), I2(l, t, e));
        jl = (l.flags & 131072) !== 0;
      }
    else ((jl = !1), P && (t.flags & 1048576) !== 0 && _f(t, iu, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (((l = ke(t.elementType)), (t.type = l), typeof l == "function"))
            Z1(l)
              ? ((a = la(l, a)), (t.tag = 1), (t = K0(null, t, l, a, e)))
              : ((t.tag = 0), (t = Ai(null, t, l, a, e)));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === gl) {
                ((t.tag = 11), (t = Y0(null, t, l, a, e)));
                break l;
              } else if (u === K) {
                ((t.tag = 14), (t = L0(null, t, l, a, e)));
                break l;
              }
            }
            throw ((t = Jl(l) || l), Error(v(306, t, "")));
          }
        }
        return t;
      case 0:
        return Ai(l, t, t.type, t.pendingProps, e);
      case 1:
        return ((a = t.type), (u = la(a, t.pendingProps)), K0(l, t, a, u, e));
      case 3:
        l: {
          if ((Rl(t, t.stateNode.containerInfo), l === null))
            throw Error(v(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          ((u = n.element), P1(l, t), vu(t, a, null, e));
          var i = t.memoizedState;
          if (
            ((a = i.cache),
            he(t, Al, a),
            a !== n.cache && J1(t, [Al], e, !0),
            mu(),
            (a = i.element),
            n.isDehydrated)
          )
            if (
              ((n = { element: a, isDehydrated: !1, cache: i.cache }),
              (t.updateQueue.baseState = n),
              (t.memoizedState = n),
              t.flags & 256)
            ) {
              t = J0(l, t, a, e);
              break l;
            } else if (a !== u) {
              ((u = Tt(Error(v(424)), t)), cu(u), (t = J0(l, t, a, e)));
              break l;
            } else
              for (
                l = t.stateNode.containerInfo,
                  l.nodeType === 9
                    ? (l = l.body)
                    : (l = l.nodeName === "HTML" ? l.ownerDocument.body : l),
                  hl = Nt(l.firstChild),
                  Gl = t,
                  P = !0,
                  me = null,
                  jt = !0,
                  e = Xf(t, null, a, e),
                  t.child = e;
                e;
              )
                ((e.flags = (e.flags & -3) | 4096), (e = e.sibling));
          else {
            if ((Ke(), a === u)) {
              t = Pt(l, t, e);
              break l;
            }
            Ql(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          jn(l, t),
          l === null
            ? (e = f3(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = e)
              : P ||
                ((e = t.type),
                (l = t.pendingProps),
                (a = wn(w.current).createElement(e)),
                (a[Ll] = t),
                (a[nt] = l),
                Vl(a, e, l),
                ql(a),
                (t.stateNode = a))
            : (t.memoizedState = f3(
                t.type,
                l.memoizedProps,
                t.pendingProps,
                l.memoizedState,
              )),
          null
        );
      case 27:
        return (
          fe(t),
          l === null &&
            P &&
            ((a = t.stateNode = n3(t.type, t.pendingProps, w.current)),
            (Gl = t),
            (jt = !0),
            (u = hl),
            je(t.type) ? ((rc = u), (hl = Nt(a.firstChild))) : (hl = u)),
          Ql(l, t, t.pendingProps.children, e),
          jn(l, t),
          l === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          l === null &&
            P &&
            ((u = a = hl) &&
              ((a = j6(a, t.type, t.pendingProps, jt)),
              a !== null
                ? ((t.stateNode = a),
                  (Gl = t),
                  (hl = Nt(a.firstChild)),
                  (jt = !1),
                  (u = !0))
                : (u = !1)),
            u || ve(t)),
          fe(t),
          (u = t.type),
          (n = t.pendingProps),
          (i = l !== null ? l.memoizedProps : null),
          (a = n.children),
          cc(u, n) ? (a = null) : i !== null && cc(u, i) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((u = ii(l, t, Q2, null, null, e)), (Hu._currentValue = u)),
          jn(l, t),
          Ql(l, t, a, e),
          t.child
        );
      case 6:
        return (
          l === null &&
            P &&
            ((l = e = hl) &&
              ((e = _6(e, t.pendingProps, jt)),
              e !== null
                ? ((t.stateNode = e), (Gl = t), (hl = null), (l = !0))
                : (l = !1)),
            l || ve(t)),
          null
        );
      case 13:
        return $0(l, t, e);
      case 4:
        return (
          Rl(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          l === null ? (t.child = Ie(t, null, a, e)) : Ql(l, t, a, e),
          t.child
        );
      case 11:
        return Y0(l, t, t.type, t.pendingProps, e);
      case 7:
        return (Ql(l, t, t.pendingProps, e), t.child);
      case 8:
        return (Ql(l, t, t.pendingProps.children, e), t.child);
      case 12:
        return (Ql(l, t, t.pendingProps.children, e), t.child);
      case 10:
        return (
          (a = t.pendingProps),
          he(t, t.type, a.value),
          Ql(l, t, a.children, e),
          t.child
        );
      case 9:
        return (
          (u = t.type._context),
          (a = t.pendingProps.children),
          $e(t),
          (u = Xl(u)),
          (a = a(u)),
          (t.flags |= 1),
          Ql(l, t, a, e),
          t.child
        );
      case 14:
        return L0(l, t, t.type, t.pendingProps, e);
      case 15:
        return G0(l, t, t.type, t.pendingProps, e);
      case 19:
        return k0(l, t, e);
      case 31:
        return F2(l, t, e);
      case 22:
        return X0(l, t, e, t.pendingProps);
      case 24:
        return (
          $e(t),
          (a = Xl(Al)),
          l === null
            ? ((u = k1()),
              u === null &&
                ((u = vl),
                (n = $1()),
                (u.pooledCache = n),
                n.refCount++,
                n !== null && (u.pooledCacheLanes |= e),
                (u = n)),
              (t.memoizedState = { parent: a, cache: u }),
              I1(t),
              he(t, Al, u))
            : ((l.lanes & e) !== 0 && (P1(l, t), vu(t, null, null, e), mu()),
              (u = l.memoizedState),
              (n = t.memoizedState),
              u.parent !== a
                ? ((u = { parent: a, cache: a }),
                  (t.memoizedState = u),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = u),
                  he(t, Al, a))
                : ((a = n.cache),
                  he(t, Al, a),
                  a !== u.cache && J1(t, [Al], e, !0))),
          Ql(l, t, t.pendingProps.children, e),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(v(156, t.tag));
  }
  function le(l) {
    l.flags |= 4;
  }
  function Hi(l, t, e, a, u) {
    if (((t = (l.mode & 32) !== 0) && (t = !1), t)) {
      if (((l.flags |= 16777216), (u & 335544128) === u))
        if (l.stateNode.complete) l.flags |= 8192;
        else if (z5()) l.flags |= 8192;
        else throw ((Fe = mn), F1);
    } else l.flags &= -16777217;
  }
  function I0(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (((l.flags |= 16777216), !m3(t)))
      if (z5()) l.flags |= 8192;
      else throw ((Fe = mn), F1);
  }
  function Nn(l, t) {
    (t !== null && (l.flags |= 4),
      l.flags & 16384 &&
        ((t = l.tag !== 22 ? Ka() : 536870912), (l.lanes |= t), (Ua |= t)));
  }
  function pu(l, t) {
    if (!P)
      switch (l.tailMode) {
        case "hidden":
          t = l.tail;
          for (var e = null; t !== null; )
            (t.alternate !== null && (e = t), (t = t.sibling));
          e === null ? (l.tail = null) : (e.sibling = null);
          break;
        case "collapsed":
          e = l.tail;
          for (var a = null; e !== null; )
            (e.alternate !== null && (a = e), (e = e.sibling));
          a === null
            ? t || l.tail === null
              ? (l.tail = null)
              : (l.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function yl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child,
      e = 0,
      a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        ((e |= u.lanes | u.childLanes),
          (a |= u.subtreeFlags & 65011712),
          (a |= u.flags & 65011712),
          (u.return = l),
          (u = u.sibling));
    else
      for (u = l.child; u !== null; )
        ((e |= u.lanes | u.childLanes),
          (a |= u.subtreeFlags),
          (a |= u.flags),
          (u.return = l),
          (u = u.sibling));
    return ((l.subtreeFlags |= a), (l.childLanes = e), t);
  }
  function P2(l, t, e) {
    var a = t.pendingProps;
    switch ((X1(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (yl(t), null);
      case 1:
        return (yl(t), null);
      case 3:
        return (
          (e = t.stateNode),
          (a = null),
          l !== null && (a = l.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          kt(Al),
          Cl(),
          e.pendingContext &&
            ((e.context = e.pendingContext), (e.pendingContext = null)),
          (l === null || l.child === null) &&
            (pa(t)
              ? le(t)
              : l === null ||
                (l.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), V1())),
          yl(t),
          null
        );
      case 26:
        var u = t.type,
          n = t.memoizedState;
        return (
          l === null
            ? (le(t),
              n !== null ? (yl(t), I0(t, n)) : (yl(t), Hi(t, u, null, a, e)))
            : n
              ? n !== l.memoizedState
                ? (le(t), yl(t), I0(t, n))
                : (yl(t), (t.flags &= -16777217))
              : ((l = l.memoizedProps),
                l !== a && le(t),
                yl(t),
                Hi(t, u, l, a, e)),
          null
        );
      case 27:
        if (
          (He(t),
          (e = w.current),
          (u = t.type),
          l !== null && t.stateNode != null)
        )
          l.memoizedProps !== a && le(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(v(166));
            return (yl(t), null);
          }
          ((l = _.current),
            pa(t) ? Of(t) : ((l = n3(u, a, e)), (t.stateNode = l), le(t)));
        }
        return (yl(t), null);
      case 5:
        if ((He(t), (u = t.type), l !== null && t.stateNode != null))
          l.memoizedProps !== a && le(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(v(166));
            return (yl(t), null);
          }
          if (((n = _.current), pa(t))) Of(t);
          else {
            var i = wn(w.current);
            switch (n) {
              case 1:
                n = i.createElementNS("http://www.w3.org/2000/svg", u);
                break;
              case 2:
                n = i.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS("http://www.w3.org/2000/svg", u);
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u,
                    );
                    break;
                  case "script":
                    ((n = i.createElement("div")),
                      (n.innerHTML = "<script><\/script>"),
                      (n = n.removeChild(n.firstChild)));
                    break;
                  case "select":
                    ((n =
                      typeof a.is == "string"
                        ? i.createElement("select", { is: a.is })
                        : i.createElement("select")),
                      a.multiple
                        ? (n.multiple = !0)
                        : a.size && (n.size = a.size));
                    break;
                  default:
                    n =
                      typeof a.is == "string"
                        ? i.createElement(u, { is: a.is })
                        : i.createElement(u);
                }
            }
            ((n[Ll] = t), (n[nt] = a));
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6) n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                ((i.child.return = i), (i = i.child));
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t) break l;
                i = i.return;
              }
              ((i.sibling.return = i.return), (i = i.sibling));
            }
            t.stateNode = n;
            l: switch ((Vl(n, u, a), u)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && le(t);
          }
        }
        return (
          yl(t),
          Hi(t, t.type, l === null ? null : l.memoizedProps, t.pendingProps, e),
          null
        );
      case 6:
        if (l && t.stateNode != null) l.memoizedProps !== a && le(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(v(166));
          if (((l = w.current), pa(t))) {
            if (
              ((l = t.stateNode),
              (e = t.memoizedProps),
              (a = null),
              (u = Gl),
              u !== null)
            )
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            ((l[Ll] = t),
              (l = !!(
                l.nodeValue === e ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                $5(l.nodeValue, e)
              )),
              l || ve(t, !0));
          } else
            ((l = wn(l).createTextNode(a)), (l[Ll] = t), (t.stateNode = l));
        }
        return (yl(t), null);
      case 31:
        if (((e = t.memoizedState), l === null || l.memoizedState !== null)) {
          if (((a = pa(t)), e !== null)) {
            if (l === null) {
              if (!a) throw Error(v(318));
              if (
                ((l = t.memoizedState),
                (l = l !== null ? l.dehydrated : null),
                !l)
              )
                throw Error(v(557));
              l[Ll] = t;
            } else
              (Ke(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (yl(t), (l = !1));
          } else
            ((e = V1()),
              l !== null &&
                l.memoizedState !== null &&
                (l.memoizedState.hydrationErrors = e),
              (l = !0));
          if (!l) return t.flags & 256 ? (gt(t), t) : (gt(t), null);
          if ((t.flags & 128) !== 0) throw Error(v(558));
        }
        return (yl(t), null);
      case 13:
        if (
          ((a = t.memoizedState),
          l === null ||
            (l.memoizedState !== null && l.memoizedState.dehydrated !== null))
        ) {
          if (((u = pa(t)), a !== null && a.dehydrated !== null)) {
            if (l === null) {
              if (!u) throw Error(v(318));
              if (
                ((u = t.memoizedState),
                (u = u !== null ? u.dehydrated : null),
                !u)
              )
                throw Error(v(317));
              u[Ll] = t;
            } else
              (Ke(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (yl(t), (u = !1));
          } else
            ((u = V1()),
              l !== null &&
                l.memoizedState !== null &&
                (l.memoizedState.hydrationErrors = u),
              (u = !0));
          if (!u) return t.flags & 256 ? (gt(t), t) : (gt(t), null);
        }
        return (
          gt(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = e), t)
            : ((e = a !== null),
              (l = l !== null && l.memoizedState !== null),
              e &&
                ((a = t.child),
                (u = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (u = a.alternate.memoizedState.cachePool.pool),
                (n = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (n = a.memoizedState.cachePool.pool),
                n !== u && (a.flags |= 2048)),
              e !== l && e && (t.child.flags |= 8192),
              Nn(t, t.updateQueue),
              yl(t),
              null)
        );
      case 4:
        return (Cl(), l === null && ec(t.stateNode.containerInfo), yl(t), null);
      case 10:
        return (kt(t.type), yl(t), null);
      case 19:
        if ((z(El), (a = t.memoizedState), a === null)) return (yl(t), null);
        if (((u = (t.flags & 128) !== 0), (n = a.rendering), n === null))
          if (u) pu(a, !1);
          else {
            if (xl !== 0 || (l !== null && (l.flags & 128) !== 0))
              for (l = t.child; l !== null; ) {
                if (((n = gn(l)), n !== null)) {
                  for (
                    t.flags |= 128,
                      pu(a, !1),
                      l = n.updateQueue,
                      t.updateQueue = l,
                      Nn(t, l),
                      t.subtreeFlags = 0,
                      l = e,
                      e = t.child;
                    e !== null;
                  )
                    (Af(e, l), (e = e.sibling));
                  return (
                    A(El, (El.current & 1) | 2),
                    P && $t(t, a.treeForkCount),
                    t.child
                  );
                }
                l = l.sibling;
              }
            a.tail !== null &&
              Il() > Rn &&
              ((t.flags |= 128), (u = !0), pu(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!u)
            if (((l = gn(n)), l !== null)) {
              if (
                ((t.flags |= 128),
                (u = !0),
                (l = l.updateQueue),
                (t.updateQueue = l),
                Nn(t, l),
                pu(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !n.alternate &&
                  !P)
              )
                return (yl(t), null);
            } else
              2 * Il() - a.renderingStartTime > Rn &&
                e !== 536870912 &&
                ((t.flags |= 128), (u = !0), pu(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((n.sibling = t.child), (t.child = n))
            : ((l = a.last),
              l !== null ? (l.sibling = n) : (t.child = n),
              (a.last = n));
        }
        return a.tail !== null
          ? ((l = a.tail),
            (a.rendering = l),
            (a.tail = l.sibling),
            (a.renderingStartTime = Il()),
            (l.sibling = null),
            (e = El.current),
            A(El, u ? (e & 1) | 2 : e & 1),
            P && $t(t, a.treeForkCount),
            l)
          : (yl(t), null);
      case 22:
      case 23:
        return (
          gt(t),
          ai(),
          (a = t.memoizedState !== null),
          l !== null
            ? (l.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (e & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (yl(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : yl(t),
          (e = t.updateQueue),
          e !== null && Nn(t, e.retryQueue),
          (e = null),
          l !== null &&
            l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (e = l.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          a !== e && (t.flags |= 2048),
          l !== null && z(We),
          null
        );
      case 24:
        return (
          (e = null),
          l !== null && (e = l.memoizedState.cache),
          t.memoizedState.cache !== e && (t.flags |= 2048),
          kt(Al),
          yl(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(v(156, t.tag));
  }
  function l6(l, t) {
    switch ((X1(t), t.tag)) {
      case 1:
        return (
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 3:
        return (
          kt(Al),
          Cl(),
          (l = t.flags),
          (l & 65536) !== 0 && (l & 128) === 0
            ? ((t.flags = (l & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (He(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((gt(t), t.alternate === null)) throw Error(v(340));
          Ke();
        }
        return (
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 13:
        if (
          (gt(t), (l = t.memoizedState), l !== null && l.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(v(340));
          Ke();
        }
        return (
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 19:
        return (z(El), null);
      case 4:
        return (Cl(), null);
      case 10:
        return (kt(t.type), null);
      case 22:
      case 23:
        return (
          gt(t),
          ai(),
          l !== null && z(We),
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 24:
        return (kt(Al), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function P0(l, t) {
    switch ((X1(t), t.tag)) {
      case 3:
        (kt(Al), Cl());
        break;
      case 26:
      case 27:
      case 5:
        He(t);
        break;
      case 4:
        Cl();
        break;
      case 31:
        t.memoizedState !== null && gt(t);
        break;
      case 13:
        gt(t);
        break;
      case 19:
        z(El);
        break;
      case 10:
        kt(t.type);
        break;
      case 22:
      case 23:
        (gt(t), ai(), l !== null && z(We));
        break;
      case 24:
        kt(Al);
    }
  }
  function Su(l, t) {
    try {
      var e = t.updateQueue,
        a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create,
              i = e.inst;
            ((a = n()), (i.destroy = a));
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      sl(t, t.return, c);
    }
  }
  function Se(l, t, e) {
    try {
      var a = t.updateQueue,
        u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst,
              c = i.destroy;
            if (c !== void 0) {
              ((i.destroy = void 0), (u = t));
              var f = e,
                y = c;
              try {
                y();
              } catch (S) {
                sl(u, f, S);
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (S) {
      sl(t, t.return, S);
    }
  }
  function l5(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        Vf(t, e);
      } catch (a) {
        sl(l, l.return, a);
      }
    }
  }
  function t5(l, t, e) {
    ((e.props = la(l.type, l.memoizedProps)), (e.state = l.memoizedState));
    try {
      e.componentWillUnmount();
    } catch (a) {
      sl(l, t, a);
    }
  }
  function xu(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? (l.refCleanup = e(a)) : (e.current = a);
      }
    } catch (u) {
      sl(l, t, u);
    }
  }
  function Gt(l, t) {
    var e = l.ref,
      a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          sl(l, t, u);
        } finally {
          ((l.refCleanup = null),
            (l = l.alternate),
            l != null && (l.refCleanup = null));
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          sl(l, t, u);
        }
      else e.current = null;
  }
  function e5(l) {
    var t = l.type,
      e = l.memoizedProps,
      a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? (a.src = e.src) : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      sl(l, l.return, u);
    }
  }
  function Ri(l, t, e) {
    try {
      var a = l.stateNode;
      (x6(a, l.type, e, t), (a[nt] = t));
    } catch (u) {
      sl(l, l.return, u);
    }
  }
  function a5(l) {
    return (
      l.tag === 5 ||
      l.tag === 3 ||
      l.tag === 26 ||
      (l.tag === 27 && je(l.type)) ||
      l.tag === 4
    );
  }
  function Bi(l) {
    l: for (;;) {
      for (; l.sibling === null; ) {
        if (l.return === null || a5(l.return)) return null;
        l = l.return;
      }
      for (
        l.sibling.return = l.return, l = l.sibling;
        l.tag !== 5 && l.tag !== 6 && l.tag !== 18;
      ) {
        if (
          (l.tag === 27 && je(l.type)) ||
          l.flags & 2 ||
          l.child === null ||
          l.tag === 4
        )
          continue l;
        ((l.child.return = l), (l = l.child));
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function qi(l, t, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      ((l = l.stateNode),
        t
          ? (e.nodeType === 9
              ? e.body
              : e.nodeName === "HTML"
                ? e.ownerDocument.body
                : e
            ).insertBefore(l, t)
          : ((t =
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
            t.appendChild(l),
            (e = e._reactRootContainer),
            e != null || t.onclick !== null || (t.onclick = wt)));
    else if (
      a !== 4 &&
      (a === 27 && je(l.type) && ((e = l.stateNode), (t = null)),
      (l = l.child),
      l !== null)
    )
      for (qi(l, t, e), l = l.sibling; l !== null; )
        (qi(l, t, e), (l = l.sibling));
  }
  function On(l, t, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      ((l = l.stateNode), t ? e.insertBefore(l, t) : e.appendChild(l));
    else if (
      a !== 4 &&
      (a === 27 && je(l.type) && (e = l.stateNode), (l = l.child), l !== null)
    )
      for (On(l, t, e), l = l.sibling; l !== null; )
        (On(l, t, e), (l = l.sibling));
  }
  function u5(l) {
    var t = l.stateNode,
      e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      (Vl(t, a, e), (t[Ll] = l), (t[nt] = e));
    } catch (n) {
      sl(l, l.return, n);
    }
  }
  var te = !1,
    _l = !1,
    Zi = !1,
    n5 = typeof WeakSet == "function" ? WeakSet : Set,
    Zl = null;
  function t6(l, t) {
    if (((l = l.containerInfo), (nc = In), (l = gf(l)), O1(l))) {
      if ("selectionStart" in l)
        var e = { start: l.selectionStart, end: l.selectionEnd };
      else
        l: {
          e = ((e = l.ownerDocument) && e.defaultView) || window;
          var a = e.getSelection && e.getSelection();
          if (a && a.rangeCount !== 0) {
            e = a.anchorNode;
            var u = a.anchorOffset,
              n = a.focusNode;
            a = a.focusOffset;
            try {
              (e.nodeType, n.nodeType);
            } catch {
              e = null;
              break l;
            }
            var i = 0,
              c = -1,
              f = -1,
              y = 0,
              S = 0,
              E = l,
              g = null;
            t: for (;;) {
              for (
                var C;
                E !== e || (u !== 0 && E.nodeType !== 3) || (c = i + u),
                  E !== n || (a !== 0 && E.nodeType !== 3) || (f = i + a),
                  E.nodeType === 3 && (i += E.nodeValue.length),
                  (C = E.firstChild) !== null;
              )
                ((g = E), (E = C));
              for (;;) {
                if (E === l) break t;
                if (
                  (g === e && ++y === u && (c = i),
                  g === n && ++S === a && (f = i),
                  (C = E.nextSibling) !== null)
                )
                  break;
                ((E = g), (g = E.parentNode));
              }
              E = C;
            }
            e = c === -1 || f === -1 ? null : { start: c, end: f };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (
      ic = { focusedElem: l, selectionRange: e }, In = !1, Zl = t;
      Zl !== null;
    )
      if (
        ((t = Zl), (l = t.child), (t.subtreeFlags & 1028) !== 0 && l !== null)
      )
        ((l.return = t), (Zl = l));
      else
        for (; Zl !== null; ) {
          switch (((t = Zl), (n = t.alternate), (l = t.flags), t.tag)) {
            case 0:
              if (
                (l & 4) !== 0 &&
                ((l = t.updateQueue),
                (l = l !== null ? l.events : null),
                l !== null)
              )
                for (e = 0; e < l.length; e++)
                  ((u = l[e]), (u.ref.impl = u.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && n !== null) {
                ((l = void 0),
                  (e = t),
                  (u = n.memoizedProps),
                  (n = n.memoizedState),
                  (a = e.stateNode));
                try {
                  var O = la(e.type, u);
                  ((l = a.getSnapshotBeforeUpdate(O, n)),
                    (a.__reactInternalSnapshotBeforeUpdate = l));
                } catch (q) {
                  sl(e, e.return, q);
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (
                  ((l = t.stateNode.containerInfo), (e = l.nodeType), e === 9)
                )
                  sc(l);
                else if (e === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      sc(l);
                      break;
                    default:
                      l.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((l & 1024) !== 0) throw Error(v(163));
          }
          if (((l = t.sibling), l !== null)) {
            ((l.return = t.return), (Zl = l));
            break;
          }
          Zl = t.return;
        }
  }
  function i5(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (ae(l, e), a & 4 && Su(5, e));
        break;
      case 1:
        if ((ae(l, e), a & 4))
          if (((l = e.stateNode), t === null))
            try {
              l.componentDidMount();
            } catch (i) {
              sl(e, e.return, i);
            }
          else {
            var u = la(e.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              l.componentDidUpdate(u, t, l.__reactInternalSnapshotBeforeUpdate);
            } catch (i) {
              sl(e, e.return, i);
            }
          }
        (a & 64 && l5(e), a & 512 && xu(e, e.return));
        break;
      case 3:
        if ((ae(l, e), a & 64 && ((l = e.updateQueue), l !== null))) {
          if (((t = null), e.child !== null))
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            Vf(l, t);
          } catch (i) {
            sl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && u5(e);
      case 26:
      case 5:
        (ae(l, e), t === null && a & 4 && e5(e), a & 512 && xu(e, e.return));
        break;
      case 12:
        ae(l, e);
        break;
      case 31:
        (ae(l, e), a & 4 && s5(l, e));
        break;
      case 13:
        (ae(l, e),
          a & 4 && o5(l, e),
          a & 64 &&
            ((l = e.memoizedState),
            l !== null &&
              ((l = l.dehydrated),
              l !== null && ((e = o6.bind(null, e)), N6(l, e)))));
        break;
      case 22:
        if (((a = e.memoizedState !== null || te), !a)) {
          ((t = (t !== null && t.memoizedState !== null) || _l), (u = te));
          var n = _l;
          ((te = a),
            (_l = t) && !n ? ue(l, e, (e.subtreeFlags & 8772) !== 0) : ae(l, e),
            (te = u),
            (_l = n));
        }
        break;
      case 30:
        break;
      default:
        ae(l, e);
    }
  }
  function c5(l) {
    var t = l.alternate;
    (t !== null && ((l.alternate = null), c5(t)),
      (l.child = null),
      (l.deletions = null),
      (l.sibling = null),
      l.tag === 5 && ((t = l.stateNode), t !== null && v1(t)),
      (l.stateNode = null),
      (l.return = null),
      (l.dependencies = null),
      (l.memoizedProps = null),
      (l.memoizedState = null),
      (l.pendingProps = null),
      (l.stateNode = null),
      (l.updateQueue = null));
  }
  var bl = null,
    ct = !1;
  function ee(l, t, e) {
    for (e = e.child; e !== null; ) (f5(l, t, e), (e = e.sibling));
  }
  function f5(l, t, e) {
    if (Pl && typeof Pl.onCommitFiberUnmount == "function")
      try {
        Pl.onCommitFiberUnmount(Ye, e);
      } catch {}
    switch (e.tag) {
      case 26:
        (_l || Gt(e, t),
          ee(l, t, e),
          e.memoizedState
            ? e.memoizedState.count--
            : e.stateNode && ((e = e.stateNode), e.parentNode.removeChild(e)));
        break;
      case 27:
        _l || Gt(e, t);
        var a = bl,
          u = ct;
        (je(e.type) && ((bl = e.stateNode), (ct = !1)),
          ee(l, t, e),
          Ou(e.stateNode),
          (bl = a),
          (ct = u));
        break;
      case 5:
        _l || Gt(e, t);
      case 6:
        if (
          ((a = bl),
          (u = ct),
          (bl = null),
          ee(l, t, e),
          (bl = a),
          (ct = u),
          bl !== null)
        )
          if (ct)
            try {
              (bl.nodeType === 9
                ? bl.body
                : bl.nodeName === "HTML"
                  ? bl.ownerDocument.body
                  : bl
              ).removeChild(e.stateNode);
            } catch (n) {
              sl(e, t, n);
            }
          else
            try {
              bl.removeChild(e.stateNode);
            } catch (n) {
              sl(e, t, n);
            }
        break;
      case 18:
        bl !== null &&
          (ct
            ? ((l = bl),
              l3(
                l.nodeType === 9
                  ? l.body
                  : l.nodeName === "HTML"
                    ? l.ownerDocument.body
                    : l,
                e.stateNode,
              ),
              Ga(l))
            : l3(bl, e.stateNode));
        break;
      case 4:
        ((a = bl),
          (u = ct),
          (bl = e.stateNode.containerInfo),
          (ct = !0),
          ee(l, t, e),
          (bl = a),
          (ct = u));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Se(2, e, t), _l || Se(4, e, t), ee(l, t, e));
        break;
      case 1:
        (_l ||
          (Gt(e, t),
          (a = e.stateNode),
          typeof a.componentWillUnmount == "function" && t5(e, t, a)),
          ee(l, t, e));
        break;
      case 21:
        ee(l, t, e);
        break;
      case 22:
        ((_l = (a = _l) || e.memoizedState !== null), ee(l, t, e), (_l = a));
        break;
      default:
        ee(l, t, e);
    }
  }
  function s5(l, t) {
    if (
      t.memoizedState === null &&
      ((l = t.alternate), l !== null && ((l = l.memoizedState), l !== null))
    ) {
      l = l.dehydrated;
      try {
        Ga(l);
      } catch (e) {
        sl(t, t.return, e);
      }
    }
  }
  function o5(l, t) {
    if (
      t.memoizedState === null &&
      ((l = t.alternate),
      l !== null &&
        ((l = l.memoizedState), l !== null && ((l = l.dehydrated), l !== null)))
    )
      try {
        Ga(l);
      } catch (e) {
        sl(t, t.return, e);
      }
  }
  function e6(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return (t === null && (t = l.stateNode = new n5()), t);
      case 22:
        return (
          (l = l.stateNode),
          (t = l._retryCache),
          t === null && (t = l._retryCache = new n5()),
          t
        );
      default:
        throw Error(v(435, l.tag));
    }
  }
  function Dn(l, t) {
    var e = e6(l);
    t.forEach(function (a) {
      if (!e.has(a)) {
        e.add(a);
        var u = d6.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function ft(l, t) {
    var e = t.deletions;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a],
          n = l,
          i = t,
          c = i;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (je(c.type)) {
                ((bl = c.stateNode), (ct = !1));
                break l;
              }
              break;
            case 5:
              ((bl = c.stateNode), (ct = !1));
              break l;
            case 3:
            case 4:
              ((bl = c.stateNode.containerInfo), (ct = !0));
              break l;
          }
          c = c.return;
        }
        if (bl === null) throw Error(v(160));
        (f5(n, i, u),
          (bl = null),
          (ct = !1),
          (n = u.alternate),
          n !== null && (n.return = null),
          (u.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; ) (d5(t, l), (t = t.sibling));
  }
  var Rt = null;
  function d5(l, t) {
    var e = l.alternate,
      a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (ft(t, l),
          st(l),
          a & 4 && (Se(3, l, l.return), Su(3, l), Se(5, l, l.return)));
        break;
      case 1:
        (ft(t, l),
          st(l),
          a & 512 && (_l || e === null || Gt(e, e.return)),
          a & 64 &&
            te &&
            ((l = l.updateQueue),
            l !== null &&
              ((a = l.callbacks),
              a !== null &&
                ((e = l.shared.hiddenCallbacks),
                (l.shared.hiddenCallbacks = e === null ? a : e.concat(a))))));
        break;
      case 26:
        var u = Rt;
        if (
          (ft(t, l),
          st(l),
          a & 512 && (_l || e === null || Gt(e, e.return)),
          a & 4)
        ) {
          var n = e !== null ? e.memoizedState : null;
          if (((a = l.memoizedState), e === null))
            if (a === null)
              if (l.stateNode === null) {
                l: {
                  ((a = l.type),
                    (e = l.memoizedProps),
                    (u = u.ownerDocument || u));
                  t: switch (a) {
                    case "title":
                      ((n = u.getElementsByTagName("title")[0]),
                        (!n ||
                          n[Wa] ||
                          n[Ll] ||
                          n.namespaceURI === "http://www.w3.org/2000/svg" ||
                          n.hasAttribute("itemprop")) &&
                          ((n = u.createElement(a)),
                          u.head.insertBefore(
                            n,
                            u.querySelector("head > title"),
                          )),
                        Vl(n, a, e),
                        (n[Ll] = l),
                        ql(n),
                        (a = n));
                      break l;
                    case "link":
                      var i = d3("link", "href", u).get(a + (e.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (
                            ((n = i[c]),
                            n.getAttribute("href") ===
                              (e.href == null || e.href === ""
                                ? null
                                : e.href) &&
                              n.getAttribute("rel") ===
                                (e.rel == null ? null : e.rel) &&
                              n.getAttribute("title") ===
                                (e.title == null ? null : e.title) &&
                              n.getAttribute("crossorigin") ===
                                (e.crossOrigin == null ? null : e.crossOrigin))
                          ) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      ((n = u.createElement(a)),
                        Vl(n, a, e),
                        u.head.appendChild(n));
                      break;
                    case "meta":
                      if (
                        (i = d3("meta", "content", u).get(
                          a + (e.content || ""),
                        ))
                      ) {
                        for (c = 0; c < i.length; c++)
                          if (
                            ((n = i[c]),
                            n.getAttribute("content") ===
                              (e.content == null ? null : "" + e.content) &&
                              n.getAttribute("name") ===
                                (e.name == null ? null : e.name) &&
                              n.getAttribute("property") ===
                                (e.property == null ? null : e.property) &&
                              n.getAttribute("http-equiv") ===
                                (e.httpEquiv == null ? null : e.httpEquiv) &&
                              n.getAttribute("charset") ===
                                (e.charSet == null ? null : e.charSet))
                          ) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      ((n = u.createElement(a)),
                        Vl(n, a, e),
                        u.head.appendChild(n));
                      break;
                    default:
                      throw Error(v(468, a));
                  }
                  ((n[Ll] = l), ql(n), (a = n));
                }
                l.stateNode = a;
              } else r3(u, l.type, l.stateNode);
            else l.stateNode = o3(u, a, l.memoizedProps);
          else
            n !== a
              ? (n === null
                  ? e.stateNode !== null &&
                    ((e = e.stateNode), e.parentNode.removeChild(e))
                  : n.count--,
                a === null
                  ? r3(u, l.type, l.stateNode)
                  : o3(u, a, l.memoizedProps))
              : a === null &&
                l.stateNode !== null &&
                Ri(l, l.memoizedProps, e.memoizedProps);
        }
        break;
      case 27:
        (ft(t, l),
          st(l),
          a & 512 && (_l || e === null || Gt(e, e.return)),
          e !== null && a & 4 && Ri(l, l.memoizedProps, e.memoizedProps));
        break;
      case 5:
        if (
          (ft(t, l),
          st(l),
          a & 512 && (_l || e === null || Gt(e, e.return)),
          l.flags & 32)
        ) {
          u = l.stateNode;
          try {
            oa(u, "");
          } catch (O) {
            sl(l, l.return, O);
          }
        }
        (a & 4 &&
          l.stateNode != null &&
          ((u = l.memoizedProps), Ri(l, u, e !== null ? e.memoizedProps : u)),
          a & 1024 && (Zi = !0));
        break;
      case 6:
        if ((ft(t, l), st(l), a & 4)) {
          if (l.stateNode === null) throw Error(v(162));
          ((a = l.memoizedProps), (e = l.stateNode));
          try {
            e.nodeValue = a;
          } catch (O) {
            sl(l, l.return, O);
          }
        }
        break;
      case 3:
        if (
          (($n = null),
          (u = Rt),
          (Rt = Kn(t.containerInfo)),
          ft(t, l),
          (Rt = u),
          st(l),
          a & 4 && e !== null && e.memoizedState.isDehydrated)
        )
          try {
            Ga(t.containerInfo);
          } catch (O) {
            sl(l, l.return, O);
          }
        Zi && ((Zi = !1), r5(l));
        break;
      case 4:
        ((a = Rt),
          (Rt = Kn(l.stateNode.containerInfo)),
          ft(t, l),
          st(l),
          (Rt = a));
        break;
      case 12:
        (ft(t, l), st(l));
        break;
      case 31:
        (ft(t, l),
          st(l),
          a & 4 &&
            ((a = l.updateQueue),
            a !== null && ((l.updateQueue = null), Dn(l, a))));
        break;
      case 13:
        (ft(t, l),
          st(l),
          l.child.flags & 8192 &&
            (l.memoizedState !== null) !=
              (e !== null && e.memoizedState !== null) &&
            (Hn = Il()),
          a & 4 &&
            ((a = l.updateQueue),
            a !== null && ((l.updateQueue = null), Dn(l, a))));
        break;
      case 22:
        u = l.memoizedState !== null;
        var f = e !== null && e.memoizedState !== null,
          y = te,
          S = _l;
        if (
          ((te = y || u),
          (_l = S || f),
          ft(t, l),
          (_l = S),
          (te = y),
          st(l),
          a & 8192)
        )
          l: for (
            t = l.stateNode,
              t._visibility = u ? t._visibility & -2 : t._visibility | 1,
              u && (e === null || f || te || _l || ta(l)),
              e = null,
              t = l;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (e === null) {
                f = e = t;
                try {
                  if (((n = f.stateNode), u))
                    ((i = n.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"));
                  else {
                    c = f.stateNode;
                    var E = f.memoizedProps.style,
                      g =
                        E != null && E.hasOwnProperty("display")
                          ? E.display
                          : null;
                    c.style.display =
                      g == null || typeof g == "boolean" ? "" : ("" + g).trim();
                  }
                } catch (O) {
                  sl(f, f.return, O);
                }
              }
            } else if (t.tag === 6) {
              if (e === null) {
                f = t;
                try {
                  f.stateNode.nodeValue = u ? "" : f.memoizedProps;
                } catch (O) {
                  sl(f, f.return, O);
                }
              }
            } else if (t.tag === 18) {
              if (e === null) {
                f = t;
                try {
                  var C = f.stateNode;
                  u ? t3(C, !0) : t3(f.stateNode, !1);
                } catch (O) {
                  sl(f, f.return, O);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === l) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === l) break l;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === l) break l;
              (e === t && (e = null), (t = t.return));
            }
            (e === t && (e = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        a & 4 &&
          ((a = l.updateQueue),
          a !== null &&
            ((e = a.retryQueue),
            e !== null && ((a.retryQueue = null), Dn(l, e))));
        break;
      case 19:
        (ft(t, l),
          st(l),
          a & 4 &&
            ((a = l.updateQueue),
            a !== null && ((l.updateQueue = null), Dn(l, a))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (ft(t, l), st(l));
    }
  }
  function st(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (a5(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        if (e == null) throw Error(v(160));
        switch (e.tag) {
          case 27:
            var u = e.stateNode,
              n = Bi(l);
            On(l, n, u);
            break;
          case 5:
            var i = e.stateNode;
            e.flags & 32 && (oa(i, ""), (e.flags &= -33));
            var c = Bi(l);
            On(l, c, i);
            break;
          case 3:
          case 4:
            var f = e.stateNode.containerInfo,
              y = Bi(l);
            qi(l, y, f);
            break;
          default:
            throw Error(v(161));
        }
      } catch (S) {
        sl(l, l.return, S);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function r5(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        (r5(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (l = l.sibling));
      }
  }
  function ae(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) (i5(l, t.alternate, t), (t = t.sibling));
  }
  function ta(l) {
    for (l = l.child; l !== null; ) {
      var t = l;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Se(4, t, t.return), ta(t));
          break;
        case 1:
          Gt(t, t.return);
          var e = t.stateNode;
          (typeof e.componentWillUnmount == "function" && t5(t, t.return, e),
            ta(t));
          break;
        case 27:
          Ou(t.stateNode);
        case 26:
        case 5:
          (Gt(t, t.return), ta(t));
          break;
        case 22:
          t.memoizedState === null && ta(t);
          break;
        case 30:
          ta(t);
          break;
        default:
          ta(t);
      }
      l = l.sibling;
    }
  }
  function ue(l, t, e) {
    for (e = e && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate,
        u = l,
        n = t,
        i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (ue(u, n, e), Su(4, n));
          break;
        case 1:
          if (
            (ue(u, n, e),
            (a = n),
            (u = a.stateNode),
            typeof u.componentDidMount == "function")
          )
            try {
              u.componentDidMount();
            } catch (y) {
              sl(a, a.return, y);
            }
          if (((a = n), (u = a.updateQueue), u !== null)) {
            var c = a.stateNode;
            try {
              var f = u.shared.hiddenCallbacks;
              if (f !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < f.length; u++)
                  Qf(f[u], c);
            } catch (y) {
              sl(a, a.return, y);
            }
          }
          (e && i & 64 && l5(n), xu(n, n.return));
          break;
        case 27:
          u5(n);
        case 26:
        case 5:
          (ue(u, n, e), e && a === null && i & 4 && e5(n), xu(n, n.return));
          break;
        case 12:
          ue(u, n, e);
          break;
        case 31:
          (ue(u, n, e), e && i & 4 && s5(u, n));
          break;
        case 13:
          (ue(u, n, e), e && i & 4 && o5(u, n));
          break;
        case 22:
          (n.memoizedState === null && ue(u, n, e), xu(n, n.return));
          break;
        case 30:
          break;
        default:
          ue(u, n, e);
      }
      t = t.sibling;
    }
  }
  function Yi(l, t) {
    var e = null;
    (l !== null &&
      l.memoizedState !== null &&
      l.memoizedState.cachePool !== null &&
      (e = l.memoizedState.cachePool.pool),
      (l = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (l = t.memoizedState.cachePool.pool),
      l !== e && (l != null && l.refCount++, e != null && fu(e)));
  }
  function Li(l, t) {
    ((l = null),
      t.alternate !== null && (l = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== l && (t.refCount++, l != null && fu(l)));
  }
  function Bt(l, t, e, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) (m5(l, t, e, a), (t = t.sibling));
  }
  function m5(l, t, e, a) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Bt(l, t, e, a), u & 2048 && Su(9, t));
        break;
      case 1:
        Bt(l, t, e, a);
        break;
      case 3:
        (Bt(l, t, e, a),
          u & 2048 &&
            ((l = null),
            t.alternate !== null && (l = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== l && (t.refCount++, l != null && fu(l))));
        break;
      case 12:
        if (u & 2048) {
          (Bt(l, t, e, a), (l = t.stateNode));
          try {
            var n = t.memoizedProps,
              i = n.id,
              c = n.onPostCommit;
            typeof c == "function" &&
              c(
                i,
                t.alternate === null ? "mount" : "update",
                l.passiveEffectDuration,
                -0,
              );
          } catch (f) {
            sl(t, t.return, f);
          }
        } else Bt(l, t, e, a);
        break;
      case 31:
        Bt(l, t, e, a);
        break;
      case 13:
        Bt(l, t, e, a);
        break;
      case 23:
        break;
      case 22:
        ((n = t.stateNode),
          (i = t.alternate),
          t.memoizedState !== null
            ? n._visibility & 2
              ? Bt(l, t, e, a)
              : Eu(l, t)
            : n._visibility & 2
              ? Bt(l, t, e, a)
              : ((n._visibility |= 2),
                Na(l, t, e, a, (t.subtreeFlags & 10256) !== 0 || !1)),
          u & 2048 && Yi(i, t));
        break;
      case 24:
        (Bt(l, t, e, a), u & 2048 && Li(t.alternate, t));
        break;
      default:
        Bt(l, t, e, a);
    }
  }
  function Na(l, t, e, a, u) {
    for (
      u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var n = l,
        i = t,
        c = e,
        f = a,
        y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (Na(n, i, c, f, u), Su(8, i));
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          (i.memoizedState !== null
            ? S._visibility & 2
              ? Na(n, i, c, f, u)
              : Eu(n, i)
            : ((S._visibility |= 2), Na(n, i, c, f, u)),
            u && y & 2048 && Yi(i.alternate, i));
          break;
        case 24:
          (Na(n, i, c, f, u), u && y & 2048 && Li(i.alternate, i));
          break;
        default:
          Na(n, i, c, f, u);
      }
      t = t.sibling;
    }
  }
  function Eu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l,
          a = t,
          u = a.flags;
        switch (a.tag) {
          case 22:
            (Eu(e, a), u & 2048 && Yi(a.alternate, a));
            break;
          case 24:
            (Eu(e, a), u & 2048 && Li(a.alternate, a));
            break;
          default:
            Eu(e, a);
        }
        t = t.sibling;
      }
  }
  var zu = 8192;
  function Oa(l, t, e) {
    if (l.subtreeFlags & zu)
      for (l = l.child; l !== null; ) (v5(l, t, e), (l = l.sibling));
  }
  function v5(l, t, e) {
    switch (l.tag) {
      case 26:
        (Oa(l, t, e),
          l.flags & zu &&
            l.memoizedState !== null &&
            X6(e, Rt, l.memoizedState, l.memoizedProps));
        break;
      case 5:
        Oa(l, t, e);
        break;
      case 3:
      case 4:
        var a = Rt;
        ((Rt = Kn(l.stateNode.containerInfo)), Oa(l, t, e), (Rt = a));
        break;
      case 22:
        l.memoizedState === null &&
          ((a = l.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = zu), (zu = 16777216), Oa(l, t, e), (zu = a))
            : Oa(l, t, e));
        break;
      default:
        Oa(l, t, e);
    }
  }
  function h5(l) {
    var t = l.alternate;
    if (t !== null && ((l = t.child), l !== null)) {
      t.child = null;
      do ((t = l.sibling), (l.sibling = null), (l = t));
      while (l !== null);
    }
  }
  function Tu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          ((Zl = a), g5(a, l));
        }
      h5(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) (y5(l), (l = l.sibling));
  }
  function y5(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (Tu(l), l.flags & 2048 && Se(9, l, l.return));
        break;
      case 3:
        Tu(l);
        break;
      case 12:
        Tu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null &&
        t._visibility & 2 &&
        (l.return === null || l.return.tag !== 13)
          ? ((t._visibility &= -3), Un(l))
          : Tu(l);
        break;
      default:
        Tu(l);
    }
  }
  function Un(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          ((Zl = a), g5(a, l));
        }
      h5(l);
    }
    for (l = l.child; l !== null; ) {
      switch (((t = l), t.tag)) {
        case 0:
        case 11:
        case 15:
          (Se(8, t, t.return), Un(t));
          break;
        case 22:
          ((e = t.stateNode),
            e._visibility & 2 && ((e._visibility &= -3), Un(t)));
          break;
        default:
          Un(t);
      }
      l = l.sibling;
    }
  }
  function g5(l, t) {
    for (; Zl !== null; ) {
      var e = Zl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Se(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          fu(e.memoizedState.cache);
      }
      if (((a = e.child), a !== null)) ((a.return = e), (Zl = a));
      else
        l: for (e = l; Zl !== null; ) {
          a = Zl;
          var u = a.sibling,
            n = a.return;
          if ((c5(a), a === e)) {
            Zl = null;
            break l;
          }
          if (u !== null) {
            ((u.return = n), (Zl = u));
            break l;
          }
          Zl = n;
        }
    }
  }
  var a6 = {
      getCacheForType: function (l) {
        var t = Xl(Al),
          e = t.data.get(l);
        return (e === void 0 && ((e = l()), t.data.set(l, e)), e);
      },
      cacheSignal: function () {
        return Xl(Al).controller.signal;
      },
    },
    u6 = typeof WeakMap == "function" ? WeakMap : Map,
    nl = 0,
    vl = null,
    $ = null,
    k = 0,
    fl = 0,
    Ct = null,
    xe = !1,
    Da = !1,
    Gi = !1,
    ne = 0,
    xl = 0,
    Ee = 0,
    ea = 0,
    Xi = 0,
    bt = 0,
    Ua = 0,
    Au = null,
    ot = null,
    Qi = !1,
    Hn = 0,
    C5 = 0,
    Rn = 1 / 0,
    Bn = null,
    ze = null,
    Ul = 0,
    Te = null,
    Ha = null,
    ie = 0,
    Vi = 0,
    wi = null,
    b5 = null,
    Mu = 0,
    Ki = null;
  function pt() {
    return (nl & 2) !== 0 && k !== 0 ? k & -k : b.T !== null ? Ii() : Hc();
  }
  function p5() {
    if (bt === 0)
      if ((k & 536870912) === 0 || P) {
        var l = ut;
        ((ut <<= 1), (ut & 3932160) === 0 && (ut = 262144), (bt = l));
      } else bt = 536870912;
    return ((l = yt.current), l !== null && (l.flags |= 32), bt);
  }
  function dt(l, t, e) {
    (((l === vl && (fl === 2 || fl === 9)) || l.cancelPendingCommit !== null) &&
      (Ra(l, 0), Ae(l, k, bt, !1)),
      $a(l, e),
      ((nl & 2) === 0 || l !== vl) &&
        (l === vl &&
          ((nl & 2) === 0 && (ea |= e), xl === 4 && Ae(l, k, bt, !1)),
        Xt(l)));
  }
  function S5(l, t, e) {
    if ((nl & 6) !== 0) throw Error(v(327));
    var a = (!e && (t & 127) === 0 && (t & l.expiredLanes) === 0) || se(l, t),
      u = a ? c6(l, t) : $i(l, t, !0),
      n = a;
    do {
      if (u === 0) {
        Da && !a && Ae(l, t, 0, !1);
        break;
      } else {
        if (((e = l.current.alternate), n && !n6(e))) {
          ((u = $i(l, t, !1)), (n = !1));
          continue;
        }
        if (u === 2) {
          if (((n = t), l.errorRecoveryDisabledLanes & n)) var i = 0;
          else
            ((i = l.pendingLanes & -536870913),
              (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = Au;
              var f = c.current.memoizedState.isDehydrated;
              if ((f && (Ra(c, i).flags |= 256), (i = $i(c, i, !1)), i !== 2)) {
                if (Gi && !f) {
                  ((c.errorRecoveryDisabledLanes |= n), (ea |= n), (u = 4));
                  break l;
                }
                ((n = ot),
                  (ot = u),
                  n !== null &&
                    (ot === null ? (ot = n) : ot.push.apply(ot, n)));
              }
              u = i;
            }
            if (((n = !1), u !== 2)) continue;
          }
        }
        if (u === 1) {
          (Ra(l, 0), Ae(l, t, 0, !0));
          break;
        }
        l: {
          switch (((a = l), (n = u), n)) {
            case 0:
            case 1:
              throw Error(v(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ae(a, t, bt, !xe);
              break l;
            case 2:
              ot = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(v(329));
          }
          if ((t & 62914560) === t && ((u = Hn + 300 - Il()), 10 < u)) {
            if ((Ae(a, t, bt, !xe), Zt(a, 0, !0) !== 0)) break l;
            ((ie = t),
              (a.timeoutHandle = I5(
                x5.bind(
                  null,
                  a,
                  e,
                  ot,
                  Bn,
                  Qi,
                  t,
                  bt,
                  ea,
                  Ua,
                  xe,
                  n,
                  "Throttled",
                  -0,
                  0,
                ),
                u,
              )));
            break l;
          }
          x5(a, e, ot, Bn, Qi, t, bt, ea, Ua, xe, n, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Xt(l);
  }
  function x5(l, t, e, a, u, n, i, c, f, y, S, E, g, C) {
    if (
      ((l.timeoutHandle = -1),
      (E = t.subtreeFlags),
      E & 8192 || (E & 16785408) === 16785408)
    ) {
      ((E = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: wt,
      }),
        v5(t, n, E));
      var O =
        (n & 62914560) === n ? Hn - Il() : (n & 4194048) === n ? C5 - Il() : 0;
      if (((O = Q6(E, O)), O !== null)) {
        ((ie = n),
          (l.cancelPendingCommit = O(
            N5.bind(null, l, t, n, e, a, u, i, c, f, S, E, null, g, C),
          )),
          Ae(l, n, i, !y));
        return;
      }
    }
    N5(l, t, n, e, a, u, i, c, f);
  }
  function n6(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if (
        (e === 0 || e === 11 || e === 15) &&
        t.flags & 16384 &&
        ((e = t.updateQueue), e !== null && ((e = e.stores), e !== null))
      )
        for (var a = 0; a < e.length; a++) {
          var u = e[a],
            n = u.getSnapshot;
          u = u.value;
          try {
            if (!vt(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (((e = t.child), t.subtreeFlags & 16384 && e !== null))
        ((e.return = t), (t = e));
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Ae(l, t, e, a) {
    ((t &= ~Xi),
      (t &= ~ea),
      (l.suspendedLanes |= t),
      (l.pingedLanes &= ~t),
      a && (l.warmLanes |= t),
      (a = l.expirationTimes));
    for (var u = t; 0 < u; ) {
      var n = 31 - lt(u),
        i = 1 << n;
      ((a[n] = -1), (u &= ~i));
    }
    e !== 0 && Oc(l, e, t);
  }
  function qn() {
    return (nl & 6) === 0 ? (ju(0), !1) : !0;
  }
  function Ji() {
    if ($ !== null) {
      if (fl === 0) var l = $.return;
      else ((l = $), (Wt = Je = null), si(l), (Ta = null), (ou = 0), (l = $));
      for (; l !== null; ) (P0(l.alternate, l), (l = l.return));
      $ = null;
    }
  }
  function Ra(l, t) {
    var e = l.timeoutHandle;
    (e !== -1 && ((l.timeoutHandle = -1), T6(e)),
      (e = l.cancelPendingCommit),
      e !== null && ((l.cancelPendingCommit = null), e()),
      (ie = 0),
      Ji(),
      (vl = l),
      ($ = e = Jt(l.current, null)),
      (k = t),
      (fl = 0),
      (Ct = null),
      (xe = !1),
      (Da = se(l, t)),
      (Gi = !1),
      (Ua = bt = Xi = ea = Ee = xl = 0),
      (ot = Au = null),
      (Qi = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var a = l.entangledLanes;
    if (a !== 0)
      for (l = l.entanglements, a &= t; 0 < a; ) {
        var u = 31 - lt(a),
          n = 1 << u;
        ((t |= l[u]), (a &= ~n));
      }
    return ((ne = t), an(), e);
  }
  function E5(l, t) {
    ((Q = null),
      (b.H = Cu),
      t === za || t === rn
        ? ((t = Yf()), (fl = 3))
        : t === F1
          ? ((t = Yf()), (fl = 4))
          : (fl =
              t === Ti
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (Ct = t),
      $ === null && ((xl = 1), An(l, Tt(t, l.current))));
  }
  function z5() {
    var l = yt.current;
    return l === null
      ? !0
      : (k & 4194048) === k
        ? _t === null
        : (k & 62914560) === k || (k & 536870912) !== 0
          ? l === _t
          : !1;
  }
  function T5() {
    var l = b.H;
    return ((b.H = Cu), l === null ? Cu : l);
  }
  function A5() {
    var l = b.A;
    return ((b.A = a6), l);
  }
  function Zn() {
    ((xl = 4),
      xe || ((k & 4194048) !== k && yt.current !== null) || (Da = !0),
      ((Ee & 134217727) === 0 && (ea & 134217727) === 0) ||
        vl === null ||
        Ae(vl, k, bt, !1));
  }
  function $i(l, t, e) {
    var a = nl;
    nl |= 2;
    var u = T5(),
      n = A5();
    ((vl !== l || k !== t) && ((Bn = null), Ra(l, t)), (t = !1));
    var i = xl;
    l: do
      try {
        if (fl !== 0 && $ !== null) {
          var c = $,
            f = Ct;
          switch (fl) {
            case 8:
              (Ji(), (i = 6));
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var y = fl;
              if (((fl = 0), (Ct = null), Ba(l, c, f, y), e && Da)) {
                i = 0;
                break l;
              }
              break;
            default:
              ((y = fl), (fl = 0), (Ct = null), Ba(l, c, f, y));
          }
        }
        (i6(), (i = xl));
        break;
      } catch (S) {
        E5(l, S);
      }
    while (!0);
    return (
      t && l.shellSuspendCounter++,
      (Wt = Je = null),
      (nl = a),
      (b.H = u),
      (b.A = n),
      $ === null && ((vl = null), (k = 0), an()),
      i
    );
  }
  function i6() {
    for (; $ !== null; ) M5($);
  }
  function c6(l, t) {
    var e = nl;
    nl |= 2;
    var a = T5(),
      u = A5();
    vl !== l || k !== t
      ? ((Bn = null), (Rn = Il() + 500), Ra(l, t))
      : (Da = se(l, t));
    l: do
      try {
        if (fl !== 0 && $ !== null) {
          t = $;
          var n = Ct;
          t: switch (fl) {
            case 1:
              ((fl = 0), (Ct = null), Ba(l, t, n, 1));
              break;
            case 2:
            case 9:
              if (qf(n)) {
                ((fl = 0), (Ct = null), j5(t));
                break;
              }
              ((t = function () {
                ((fl !== 2 && fl !== 9) || vl !== l || (fl = 7), Xt(l));
              }),
                n.then(t, t));
              break l;
            case 3:
              fl = 7;
              break l;
            case 4:
              fl = 5;
              break l;
            case 7:
              qf(n)
                ? ((fl = 0), (Ct = null), j5(t))
                : ((fl = 0), (Ct = null), Ba(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch ($.tag) {
                case 26:
                  i = $.memoizedState;
                case 5:
                case 27:
                  var c = $;
                  if (i ? m3(i) : c.stateNode.complete) {
                    ((fl = 0), (Ct = null));
                    var f = c.sibling;
                    if (f !== null) $ = f;
                    else {
                      var y = c.return;
                      y !== null ? (($ = y), Yn(y)) : ($ = null);
                    }
                    break t;
                  }
              }
              ((fl = 0), (Ct = null), Ba(l, t, n, 5));
              break;
            case 6:
              ((fl = 0), (Ct = null), Ba(l, t, n, 6));
              break;
            case 8:
              (Ji(), (xl = 6));
              break l;
            default:
              throw Error(v(462));
          }
        }
        f6();
        break;
      } catch (S) {
        E5(l, S);
      }
    while (!0);
    return (
      (Wt = Je = null),
      (b.H = a),
      (b.A = u),
      (nl = e),
      $ !== null ? 0 : ((vl = null), (k = 0), an(), xl)
    );
  }
  function f6() {
    for (; $ !== null && !c1(); ) M5($);
  }
  function M5(l) {
    var t = F0(l.alternate, l, ne);
    ((l.memoizedProps = l.pendingProps), t === null ? Yn(l) : ($ = t));
  }
  function j5(l) {
    var t = l,
      e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = w0(e, t, t.pendingProps, t.type, void 0, k);
        break;
      case 11:
        t = w0(e, t, t.pendingProps, t.type.render, t.ref, k);
        break;
      case 5:
        si(t);
      default:
        (P0(e, t), (t = $ = Af(t, ne)), (t = F0(e, t, ne)));
    }
    ((l.memoizedProps = l.pendingProps), t === null ? Yn(l) : ($ = t));
  }
  function Ba(l, t, e, a) {
    ((Wt = Je = null), si(t), (Ta = null), (ou = 0));
    var u = t.return;
    try {
      if (k2(l, u, t, e, k)) {
        ((xl = 1), An(l, Tt(e, l.current)), ($ = null));
        return;
      }
    } catch (n) {
      if (u !== null) throw (($ = u), n);
      ((xl = 1), An(l, Tt(e, l.current)), ($ = null));
      return;
    }
    t.flags & 32768
      ? (P || a === 1
          ? (l = !0)
          : Da || (k & 536870912) !== 0
            ? (l = !1)
            : ((xe = l = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = yt.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        _5(t, l))
      : Yn(t);
  }
  function Yn(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        _5(t, xe);
        return;
      }
      l = t.return;
      var e = P2(t.alternate, t, ne);
      if (e !== null) {
        $ = e;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        $ = t;
        return;
      }
      $ = t = l;
    } while (t !== null);
    xl === 0 && (xl = 5);
  }
  function _5(l, t) {
    do {
      var e = l6(l.alternate, l);
      if (e !== null) {
        ((e.flags &= 32767), ($ = e));
        return;
      }
      if (
        ((e = l.return),
        e !== null &&
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null)),
        !t && ((l = l.sibling), l !== null))
      ) {
        $ = l;
        return;
      }
      $ = l = e;
    } while (l !== null);
    ((xl = 6), ($ = null));
  }
  function N5(l, t, e, a, u, n, i, c, f) {
    l.cancelPendingCommit = null;
    do Ln();
    while (Ul !== 0);
    if ((nl & 6) !== 0) throw Error(v(327));
    if (t !== null) {
      if (t === l.current) throw Error(v(177));
      if (
        ((n = t.lanes | t.childLanes),
        (n |= B1),
        G3(l, e, n, i, c, f),
        l === vl && (($ = vl = null), (k = 0)),
        (Ha = t),
        (Te = l),
        (ie = e),
        (Vi = n),
        (wi = u),
        (b5 = a),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((l.callbackNode = null),
            (l.callbackPriority = 0),
            r6(qe, function () {
              return (R5(), null);
            }))
          : ((l.callbackNode = null), (l.callbackPriority = 0)),
        (a = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = b.T), (b.T = null), (u = M.p), (M.p = 2), (i = nl), (nl |= 4));
        try {
          t6(l, t, e);
        } finally {
          ((nl = i), (M.p = u), (b.T = a));
        }
      }
      ((Ul = 1), O5(), D5(), U5());
    }
  }
  function O5() {
    if (Ul === 1) {
      Ul = 0;
      var l = Te,
        t = Ha,
        e = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || e) {
        ((e = b.T), (b.T = null));
        var a = M.p;
        M.p = 2;
        var u = nl;
        nl |= 4;
        try {
          d5(t, l);
          var n = ic,
            i = gf(l.containerInfo),
            c = n.focusedElem,
            f = n.selectionRange;
          if (
            i !== c &&
            c &&
            c.ownerDocument &&
            yf(c.ownerDocument.documentElement, c)
          ) {
            if (f !== null && O1(c)) {
              var y = f.start,
                S = f.end;
              if ((S === void 0 && (S = y), "selectionStart" in c))
                ((c.selectionStart = y),
                  (c.selectionEnd = Math.min(S, c.value.length)));
              else {
                var E = c.ownerDocument || document,
                  g = (E && E.defaultView) || window;
                if (g.getSelection) {
                  var C = g.getSelection(),
                    O = c.textContent.length,
                    q = Math.min(f.start, O),
                    rl = f.end === void 0 ? q : Math.min(f.end, O);
                  !C.extend && q > rl && ((i = rl), (rl = q), (q = i));
                  var r = hf(c, q),
                    s = hf(c, rl);
                  if (
                    r &&
                    s &&
                    (C.rangeCount !== 1 ||
                      C.anchorNode !== r.node ||
                      C.anchorOffset !== r.offset ||
                      C.focusNode !== s.node ||
                      C.focusOffset !== s.offset)
                  ) {
                    var h = E.createRange();
                    (h.setStart(r.node, r.offset),
                      C.removeAllRanges(),
                      q > rl
                        ? (C.addRange(h), C.extend(s.node, s.offset))
                        : (h.setEnd(s.node, s.offset), C.addRange(h)));
                  }
                }
              }
            }
            for (E = [], C = c; (C = C.parentNode); )
              C.nodeType === 1 &&
                E.push({ element: C, left: C.scrollLeft, top: C.scrollTop });
            for (
              typeof c.focus == "function" && c.focus(), c = 0;
              c < E.length;
              c++
            ) {
              var x = E[c];
              ((x.element.scrollLeft = x.left), (x.element.scrollTop = x.top));
            }
          }
          ((In = !!nc), (ic = nc = null));
        } finally {
          ((nl = u), (M.p = a), (b.T = e));
        }
      }
      ((l.current = t), (Ul = 2));
    }
  }
  function D5() {
    if (Ul === 2) {
      Ul = 0;
      var l = Te,
        t = Ha,
        e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        ((e = b.T), (b.T = null));
        var a = M.p;
        M.p = 2;
        var u = nl;
        nl |= 4;
        try {
          i5(l, t.alternate, t);
        } finally {
          ((nl = u), (M.p = a), (b.T = e));
        }
      }
      Ul = 3;
    }
  }
  function U5() {
    if (Ul === 4 || Ul === 3) {
      ((Ul = 0), f1());
      var l = Te,
        t = Ha,
        e = ie,
        a = b5;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Ul = 5)
        : ((Ul = 0), (Ha = Te = null), H5(l, l.pendingLanes));
      var u = l.pendingLanes;
      if (
        (u === 0 && (ze = null),
        r1(e),
        (t = t.stateNode),
        Pl && typeof Pl.onCommitFiberRoot == "function")
      )
        try {
          Pl.onCommitFiberRoot(Ye, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((t = b.T), (u = M.p), (M.p = 2), (b.T = null));
        try {
          for (var n = l.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            n(c.value, { componentStack: c.stack });
          }
        } finally {
          ((b.T = t), (M.p = u));
        }
      }
      ((ie & 3) !== 0 && Ln(),
        Xt(l),
        (u = l.pendingLanes),
        (e & 261930) !== 0 && (u & 42) !== 0
          ? l === Ki
            ? Mu++
            : ((Mu = 0), (Ki = l))
          : (Mu = 0),
        ju(0));
    }
  }
  function H5(l, t) {
    (l.pooledCacheLanes &= t) === 0 &&
      ((t = l.pooledCache), t != null && ((l.pooledCache = null), fu(t)));
  }
  function Ln() {
    return (O5(), D5(), U5(), R5());
  }
  function R5() {
    if (Ul !== 5) return !1;
    var l = Te,
      t = Vi;
    Vi = 0;
    var e = r1(ie),
      a = b.T,
      u = M.p;
    try {
      ((M.p = 32 > e ? 32 : e), (b.T = null), (e = wi), (wi = null));
      var n = Te,
        i = ie;
      if (((Ul = 0), (Ha = Te = null), (ie = 0), (nl & 6) !== 0))
        throw Error(v(331));
      var c = nl;
      if (
        ((nl |= 4),
        y5(n.current),
        m5(n, n.current, i, e),
        (nl = c),
        ju(0, !1),
        Pl && typeof Pl.onPostCommitFiberRoot == "function")
      )
        try {
          Pl.onPostCommitFiberRoot(Ye, n);
        } catch {}
      return !0;
    } finally {
      ((M.p = u), (b.T = a), H5(l, t));
    }
  }
  function B5(l, t, e) {
    ((t = Tt(e, t)),
      (t = zi(l.stateNode, t, 2)),
      (l = Ce(l, t, 2)),
      l !== null && ($a(l, 2), Xt(l)));
  }
  function sl(l, t, e) {
    if (l.tag === 3) B5(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          B5(t, l, e);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (ze === null || !ze.has(a)))
          ) {
            ((l = Tt(e, l)),
              (e = q0(2)),
              (a = Ce(t, e, 2)),
              a !== null && (Z0(e, a, t, l), $a(a, 2), Xt(a)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Wi(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new u6();
      var u = new Set();
      a.set(t, u);
    } else ((u = a.get(t)), u === void 0 && ((u = new Set()), a.set(t, u)));
    u.has(e) ||
      ((Gi = !0), u.add(e), (l = s6.bind(null, l, t, e)), t.then(l, l));
  }
  function s6(l, t, e) {
    var a = l.pingCache;
    (a !== null && a.delete(t),
      (l.pingedLanes |= l.suspendedLanes & e),
      (l.warmLanes &= ~e),
      vl === l &&
        (k & e) === e &&
        (xl === 4 || (xl === 3 && (k & 62914560) === k && 300 > Il() - Hn)
          ? (nl & 2) === 0 && Ra(l, 0)
          : (Xi |= e),
        Ua === k && (Ua = 0)),
      Xt(l));
  }
  function q5(l, t) {
    (t === 0 && (t = Ka()), (l = Ve(l, t)), l !== null && ($a(l, t), Xt(l)));
  }
  function o6(l) {
    var t = l.memoizedState,
      e = 0;
    (t !== null && (e = t.retryLane), q5(l, e));
  }
  function d6(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode,
          u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(v(314));
    }
    (a !== null && a.delete(t), q5(l, e));
  }
  function r6(l, t) {
    return Va(l, t);
  }
  var Gn = null,
    qa = null,
    ki = !1,
    Xn = !1,
    Fi = !1,
    Me = 0;
  function Xt(l) {
    (l !== qa &&
      l.next === null &&
      (qa === null ? (Gn = qa = l) : (qa = qa.next = l)),
      (Xn = !0),
      ki || ((ki = !0), v6()));
  }
  function ju(l, t) {
    if (!Fi && Xn) {
      Fi = !0;
      do
        for (var e = !1, a = Gn; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes,
                c = a.pingedLanes;
              ((n = (1 << (31 - lt(42 | l) + 1)) - 1),
                (n &= u & ~(i & ~c)),
                (n = n & 201326741 ? (n & 201326741) | 1 : n ? n | 2 : 0));
            }
            n !== 0 && ((e = !0), G5(a, n));
          } else
            ((n = k),
              (n = Zt(
                a,
                a === vl ? n : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (n & 3) === 0 || se(a, n) || ((e = !0), G5(a, n)));
          a = a.next;
        }
      while (e);
      Fi = !1;
    }
  }
  function m6() {
    Z5();
  }
  function Z5() {
    Xn = ki = !1;
    var l = 0;
    Me !== 0 && z6() && (l = Me);
    for (var t = Il(), e = null, a = Gn; a !== null; ) {
      var u = a.next,
        n = Y5(a, t);
      (n === 0
        ? ((a.next = null),
          e === null ? (Gn = u) : (e.next = u),
          u === null && (qa = e))
        : ((e = a), (l !== 0 || (n & 3) !== 0) && (Xn = !0)),
        (a = u));
    }
    ((Ul !== 0 && Ul !== 5) || ju(l), Me !== 0 && (Me = 0));
  }
  function Y5(l, t) {
    for (
      var e = l.suspendedLanes,
        a = l.pingedLanes,
        u = l.expirationTimes,
        n = l.pendingLanes & -62914561;
      0 < n;
    ) {
      var i = 31 - lt(n),
        c = 1 << i,
        f = u[i];
      (f === -1
        ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = wu(c, t))
        : f <= t && (l.expiredLanes |= c),
        (n &= ~c));
    }
    if (
      ((t = vl),
      (e = k),
      (e = Zt(
        l,
        l === t ? e : 0,
        l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
      )),
      (a = l.callbackNode),
      e === 0 ||
        (l === t && (fl === 2 || fl === 9)) ||
        l.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && wa(a),
        (l.callbackNode = null),
        (l.callbackPriority = 0)
      );
    if ((e & 3) === 0 || se(l, e)) {
      if (((t = e & -e), t === l.callbackPriority)) return t;
      switch ((a !== null && wa(a), r1(e))) {
        case 2:
        case 8:
          e = aa;
          break;
        case 32:
          e = qe;
          break;
        case 268435456:
          e = Vu;
          break;
        default:
          e = qe;
      }
      return (
        (a = L5.bind(null, l)),
        (e = Va(e, a)),
        (l.callbackPriority = t),
        (l.callbackNode = e),
        t
      );
    }
    return (
      a !== null && a !== null && wa(a),
      (l.callbackPriority = 2),
      (l.callbackNode = null),
      2
    );
  }
  function L5(l, t) {
    if (Ul !== 0 && Ul !== 5)
      return ((l.callbackNode = null), (l.callbackPriority = 0), null);
    var e = l.callbackNode;
    if (Ln() && l.callbackNode !== e) return null;
    var a = k;
    return (
      (a = Zt(
        l,
        l === vl ? a : 0,
        l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (S5(l, a, t),
          Y5(l, Il()),
          l.callbackNode != null && l.callbackNode === e
            ? L5.bind(null, l)
            : null)
    );
  }
  function G5(l, t) {
    if (Ln()) return null;
    S5(l, t, !0);
  }
  function v6() {
    A6(function () {
      (nl & 6) !== 0 ? Va(Qu, m6) : Z5();
    });
  }
  function Ii() {
    if (Me === 0) {
      var l = xa;
      (l === 0 && ((l = Dl), (Dl <<= 1), (Dl & 261888) === 0 && (Dl = 256)),
        (Me = l));
    }
    return Me;
  }
  function X5(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean"
      ? null
      : typeof l == "function"
        ? l
        : Wu("" + l);
  }
  function Q5(l, t) {
    var e = t.ownerDocument.createElement("input");
    return (
      (e.name = t.name),
      (e.value = t.value),
      l.id && e.setAttribute("form", l.id),
      t.parentNode.insertBefore(e, t),
      (l = new FormData(l)),
      e.parentNode.removeChild(e),
      l
    );
  }
  function h6(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = X5((u[nt] || null).action),
        i = a.submitter;
      i &&
        ((t = (t = i[nt] || null)
          ? X5(t.formAction)
          : i.getAttribute("formAction")),
        t !== null && ((n = t), (i = null)));
      var c = new Pu("action", "action", null, a, u);
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Me !== 0) {
                  var f = i ? Q5(u, i) : new FormData(u);
                  Ci(
                    e,
                    { pending: !0, data: f, method: u.method, action: n },
                    null,
                    f,
                  );
                }
              } else
                typeof n == "function" &&
                  (c.preventDefault(),
                  (f = i ? Q5(u, i) : new FormData(u)),
                  Ci(
                    e,
                    { pending: !0, data: f, method: u.method, action: n },
                    n,
                    f,
                  ));
            },
            currentTarget: u,
          },
        ],
      });
    }
  }
  for (var Pi = 0; Pi < R1.length; Pi++) {
    var lc = R1[Pi],
      y6 = lc.toLowerCase(),
      g6 = lc[0].toUpperCase() + lc.slice(1);
    Ht(y6, "on" + g6);
  }
  (Ht(pf, "onAnimationEnd"),
    Ht(Sf, "onAnimationIteration"),
    Ht(xf, "onAnimationStart"),
    Ht("dblclick", "onDoubleClick"),
    Ht("focusin", "onFocus"),
    Ht("focusout", "onBlur"),
    Ht(U2, "onTransitionRun"),
    Ht(H2, "onTransitionStart"),
    Ht(R2, "onTransitionCancel"),
    Ht(Ef, "onTransitionEnd"),
    fa("onMouseEnter", ["mouseout", "mouseover"]),
    fa("onMouseLeave", ["mouseout", "mouseover"]),
    fa("onPointerEnter", ["pointerout", "pointerover"]),
    fa("onPointerLeave", ["pointerout", "pointerover"]),
    Le(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Le(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Le("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Le(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Le(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Le(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var _u =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    C6 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(_u),
    );
  function V5(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e],
        u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i],
              f = c.instance,
              y = c.currentTarget;
            if (((c = c.listener), f !== n && u.isPropagationStopped()))
              break l;
            ((n = c), (u.currentTarget = y));
            try {
              n(u);
            } catch (S) {
              en(S);
            }
            ((u.currentTarget = null), (n = f));
          }
        else
          for (i = 0; i < a.length; i++) {
            if (
              ((c = a[i]),
              (f = c.instance),
              (y = c.currentTarget),
              (c = c.listener),
              f !== n && u.isPropagationStopped())
            )
              break l;
            ((n = c), (u.currentTarget = y));
            try {
              n(u);
            } catch (S) {
              en(S);
            }
            ((u.currentTarget = null), (n = f));
          }
      }
    }
  }
  function W(l, t) {
    var e = t[m1];
    e === void 0 && (e = t[m1] = new Set());
    var a = l + "__bubble";
    e.has(a) || (w5(t, l, 2, !1), e.add(a));
  }
  function tc(l, t, e) {
    var a = 0;
    (t && (a |= 4), w5(e, l, a, t));
  }
  var Qn = "_reactListening" + Math.random().toString(36).slice(2);
  function ec(l) {
    if (!l[Qn]) {
      ((l[Qn] = !0),
        qc.forEach(function (e) {
          e !== "selectionchange" && (C6.has(e) || tc(e, !1, l), tc(e, !0, l));
        }));
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Qn] || ((t[Qn] = !0), tc("selectionchange", !1, t));
    }
  }
  function w5(l, t, e, a) {
    switch (p3(t)) {
      case 2:
        var u = K6;
        break;
      case 8:
        u = J6;
        break;
      default:
        u = gc;
    }
    ((e = u.bind(null, t, e, l)),
      (u = void 0),
      !x1 ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (u = !0),
      a
        ? u !== void 0
          ? l.addEventListener(t, e, { capture: !0, passive: u })
          : l.addEventListener(t, e, !0)
        : u !== void 0
          ? l.addEventListener(t, e, { passive: u })
          : l.addEventListener(t, e, !1));
  }
  function ac(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (;;) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (((i = na(c)), i === null)) return;
            if (((f = i.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    Wc(function () {
      var y = n,
        S = p1(e),
        E = [];
      l: {
        var g = zf.get(l);
        if (g !== void 0) {
          var C = Pu,
            O = l;
          switch (l) {
            case "keypress":
              if (Fu(e) === 0) break l;
            case "keydown":
            case "keyup":
              C = d2;
              break;
            case "focusin":
              ((O = "focus"), (C = A1));
              break;
            case "focusout":
              ((O = "blur"), (C = A1));
              break;
            case "beforeblur":
            case "afterblur":
              C = A1;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = Ic;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = P3;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = v2;
              break;
            case pf:
            case Sf:
            case xf:
              C = e2;
              break;
            case Ef:
              C = y2;
              break;
            case "scroll":
            case "scrollend":
              C = F3;
              break;
            case "wheel":
              C = C2;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = u2;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = lf;
              break;
            case "toggle":
            case "beforetoggle":
              C = p2;
          }
          var q = (t & 4) !== 0,
            rl = !q && (l === "scroll" || l === "scrollend"),
            r = q ? (g !== null ? g + "Capture" : null) : g;
          q = [];
          for (var s = y, h; s !== null; ) {
            var x = s;
            if (
              ((h = x.stateNode),
              (x = x.tag),
              (x !== 5 && x !== 26 && x !== 27) ||
                h === null ||
                r === null ||
                ((x = Fa(s, r)), x != null && q.push(Nu(s, x, h))),
              rl)
            )
              break;
            s = s.return;
          }
          0 < q.length &&
            ((g = new C(g, O, null, e, S)), E.push({ event: g, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (
            ((g = l === "mouseover" || l === "pointerover"),
            (C = l === "mouseout" || l === "pointerout"),
            g &&
              e !== b1 &&
              (O = e.relatedTarget || e.fromElement) &&
              (na(O) || O[ua]))
          )
            break l;
          if (
            (C || g) &&
            ((g =
              S.window === S
                ? S
                : (g = S.ownerDocument)
                  ? g.defaultView || g.parentWindow
                  : window),
            C
              ? ((O = e.relatedTarget || e.toElement),
                (C = y),
                (O = O ? na(O) : null),
                O !== null &&
                  ((rl = L(O)),
                  (q = O.tag),
                  O !== rl || (q !== 5 && q !== 27 && q !== 6)) &&
                  (O = null))
              : ((C = null), (O = y)),
            C !== O)
          ) {
            if (
              ((q = Ic),
              (x = "onMouseLeave"),
              (r = "onMouseEnter"),
              (s = "mouse"),
              (l === "pointerout" || l === "pointerover") &&
                ((q = lf),
                (x = "onPointerLeave"),
                (r = "onPointerEnter"),
                (s = "pointer")),
              (rl = C == null ? g : ka(C)),
              (h = O == null ? g : ka(O)),
              (g = new q(x, s + "leave", C, e, S)),
              (g.target = rl),
              (g.relatedTarget = h),
              (x = null),
              na(S) === y &&
                ((q = new q(r, s + "enter", O, e, S)),
                (q.target = h),
                (q.relatedTarget = rl),
                (x = q)),
              (rl = x),
              C && O)
            )
              t: {
                for (q = b6, r = C, s = O, h = 0, x = r; x; x = q(x)) h++;
                x = 0;
                for (var R = s; R; R = q(R)) x++;
                for (; 0 < h - x; ) ((r = q(r)), h--);
                for (; 0 < x - h; ) ((s = q(s)), x--);
                for (; h--; ) {
                  if (r === s || (s !== null && r === s.alternate)) {
                    q = r;
                    break t;
                  }
                  ((r = q(r)), (s = q(s)));
                }
                q = null;
              }
            else q = null;
            (C !== null && K5(E, g, C, q, !1),
              O !== null && rl !== null && K5(E, rl, O, q, !0));
          }
        }
        l: {
          if (
            ((g = y ? ka(y) : window),
            (C = g.nodeName && g.nodeName.toLowerCase()),
            C === "select" || (C === "input" && g.type === "file"))
          )
            var al = sf;
          else if (cf(g))
            if (of) al = N2;
            else {
              al = j2;
              var D = M2;
            }
          else
            ((C = g.nodeName),
              !C ||
              C.toLowerCase() !== "input" ||
              (g.type !== "checkbox" && g.type !== "radio")
                ? y && C1(y.elementType) && (al = sf)
                : (al = _2));
          if (al && (al = al(l, y))) {
            ff(E, al, e, S);
            break l;
          }
          (D && D(l, g, y),
            l === "focusout" &&
              y &&
              g.type === "number" &&
              y.memoizedProps.value != null &&
              g1(g, "number", g.value));
        }
        switch (((D = y ? ka(y) : window), l)) {
          case "focusin":
            (cf(D) || D.contentEditable === "true") &&
              ((va = D), (D1 = y), (nu = null));
            break;
          case "focusout":
            nu = D1 = va = null;
            break;
          case "mousedown":
            U1 = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((U1 = !1), Cf(E, e, S));
            break;
          case "selectionchange":
            if (D2) break;
          case "keydown":
          case "keyup":
            Cf(E, e, S);
        }
        var V;
        if (j1)
          l: {
            switch (l) {
              case "compositionstart":
                var F = "onCompositionStart";
                break l;
              case "compositionend":
                F = "onCompositionEnd";
                break l;
              case "compositionupdate":
                F = "onCompositionUpdate";
                break l;
            }
            F = void 0;
          }
        else
          ma
            ? uf(l, e) && (F = "onCompositionEnd")
            : l === "keydown" &&
              e.keyCode === 229 &&
              (F = "onCompositionStart");
        (F &&
          (tf &&
            e.locale !== "ko" &&
            (ma || F !== "onCompositionStart"
              ? F === "onCompositionEnd" && ma && (V = kc())
              : ((de = S),
                (E1 = "value" in de ? de.value : de.textContent),
                (ma = !0))),
          (D = Vn(y, F)),
          0 < D.length &&
            ((F = new Pc(F, l, null, e, S)),
            E.push({ event: F, listeners: D }),
            V ? (F.data = V) : ((V = nf(e)), V !== null && (F.data = V)))),
          (V = x2 ? E2(l, e) : z2(l, e)) &&
            ((F = Vn(y, "onBeforeInput")),
            0 < F.length &&
              ((D = new Pc("onBeforeInput", "beforeinput", null, e, S)),
              E.push({ event: D, listeners: F }),
              (D.data = V))),
          h6(E, l, y, e, S));
      }
      V5(E, t);
    });
  }
  function Nu(l, t, e) {
    return { instance: l, listener: t, currentTarget: e };
  }
  function Vn(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l,
        n = u.stateNode;
      if (
        ((u = u.tag),
        (u !== 5 && u !== 26 && u !== 27) ||
          n === null ||
          ((u = Fa(l, e)),
          u != null && a.unshift(Nu(l, u, n)),
          (u = Fa(l, t)),
          u != null && a.push(Nu(l, u, n))),
        l.tag === 3)
      )
        return a;
      l = l.return;
    }
    return [];
  }
  function b6(l) {
    if (l === null) return null;
    do l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function K5(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e,
        f = c.alternate,
        y = c.stateNode;
      if (((c = c.tag), f !== null && f === a)) break;
      ((c !== 5 && c !== 26 && c !== 27) ||
        y === null ||
        ((f = y),
        u
          ? ((y = Fa(e, n)), y != null && i.unshift(Nu(e, y, f)))
          : u || ((y = Fa(e, n)), y != null && i.push(Nu(e, y, f)))),
        (e = e.return));
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var p6 = /\r\n?/g,
    S6 = /\u0000|\uFFFD/g;
  function J5(l) {
    return (typeof l == "string" ? l : "" + l)
      .replace(
        p6,
        `
`,
      )
      .replace(S6, "");
  }
  function $5(l, t) {
    return ((t = J5(t)), J5(l) === t);
  }
  function dl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        typeof a == "string"
          ? t === "body" || (t === "textarea" && a === "") || oa(l, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            t !== "body" &&
            oa(l, "" + a);
        break;
      case "className":
        Ju(l, "class", a);
        break;
      case "tabIndex":
        Ju(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ju(l, e, a);
        break;
      case "style":
        Jc(l, a, n);
        break;
      case "data":
        if (t !== "object") {
          Ju(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          l.removeAttribute(e);
          break;
        }
        ((a = Wu("" + a)), l.setAttribute(e, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof n == "function" &&
            (e === "formAction"
              ? (t !== "input" && dl(l, t, "name", u.name, u, null),
                dl(l, t, "formEncType", u.formEncType, u, null),
                dl(l, t, "formMethod", u.formMethod, u, null),
                dl(l, t, "formTarget", u.formTarget, u, null))
              : (dl(l, t, "encType", u.encType, u, null),
                dl(l, t, "method", u.method, u, null),
                dl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        ((a = Wu("" + a)), l.setAttribute(e, a));
        break;
      case "onClick":
        a != null && (l.onclick = wt);
        break;
      case "onScroll":
        a != null && W("scroll", l);
        break;
      case "onScrollEnd":
        a != null && W("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(v(61));
          if (((e = a.__html), e != null)) {
            if (u.children != null) throw Error(v(60));
            l.innerHTML = e;
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          l.removeAttribute("xlink:href");
          break;
        }
        ((e = Wu("" + a)),
          l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? l.setAttribute(e, "" + a)
          : l.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? l.setAttribute(e, "")
          : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0
          ? l.setAttribute(e, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? l.setAttribute(e, a)
            : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? l.setAttribute(e, a)
          : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? l.removeAttribute(e)
          : l.setAttribute(e, a);
        break;
      case "popover":
        (W("beforetoggle", l), W("toggle", l), Ku(l, "popover", a));
        break;
      case "xlinkActuate":
        Vt(l, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Vt(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Vt(l, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Vt(l, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Vt(l, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Vt(l, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Vt(l, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Vt(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Vt(l, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Ku(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < e.length) ||
          (e[0] !== "o" && e[0] !== "O") ||
          (e[1] !== "n" && e[1] !== "N")) &&
          ((e = W3.get(e) || e), Ku(l, e, a));
    }
  }
  function uc(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        Jc(l, a, n);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(v(61));
          if (((e = a.__html), e != null)) {
            if (u.children != null) throw Error(v(60));
            l.innerHTML = e;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? oa(l, a)
          : (typeof a == "number" || typeof a == "bigint") && oa(l, "" + a);
        break;
      case "onScroll":
        a != null && W("scroll", l);
        break;
      case "onScrollEnd":
        a != null && W("scrollend", l);
        break;
      case "onClick":
        a != null && (l.onclick = wt);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Zc.hasOwnProperty(e))
          l: {
            if (
              e[0] === "o" &&
              e[1] === "n" &&
              ((u = e.endsWith("Capture")),
              (t = e.slice(2, u ? e.length - 7 : void 0)),
              (n = l[nt] || null),
              (n = n != null ? n[e] : null),
              typeof n == "function" && l.removeEventListener(t, n, u),
              typeof a == "function")
            ) {
              (typeof n != "function" &&
                n !== null &&
                (e in l
                  ? (l[e] = null)
                  : l.hasAttribute(e) && l.removeAttribute(e)),
                l.addEventListener(t, a, u));
              break l;
            }
            e in l
              ? (l[e] = a)
              : a === !0
                ? l.setAttribute(e, "")
                : Ku(l, e, a);
          }
    }
  }
  function Vl(l, t, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (W("error", l), W("load", l));
        var a = !1,
          u = !1,
          n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(v(137, t));
                default:
                  dl(l, t, n, i, e, null);
              }
          }
        (u && dl(l, t, "srcSet", e.srcSet, e, null),
          a && dl(l, t, "src", e.src, e, null));
        return;
      case "input":
        W("invalid", l);
        var c = (n = i = u = null),
          f = null,
          y = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var S = e[a];
            if (S != null)
              switch (a) {
                case "name":
                  u = S;
                  break;
                case "type":
                  i = S;
                  break;
                case "checked":
                  f = S;
                  break;
                case "defaultChecked":
                  y = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  c = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null) throw Error(v(137, t));
                  break;
                default:
                  dl(l, t, a, S, e, null);
              }
          }
        Qc(l, n, c, f, y, i, u, !1);
        return;
      case "select":
        (W("invalid", l), (a = i = n = null));
        for (u in e)
          if (e.hasOwnProperty(u) && ((c = e[u]), c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                dl(l, t, u, c, e, null);
            }
        ((t = n),
          (e = i),
          (l.multiple = !!a),
          t != null ? sa(l, !!a, t, !1) : e != null && sa(l, !!a, e, !0));
        return;
      case "textarea":
        (W("invalid", l), (n = u = a = null));
        for (i in e)
          if (e.hasOwnProperty(i) && ((c = e[i]), c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(v(91));
                break;
              default:
                dl(l, t, i, c, e, null);
            }
        wc(l, a, u, n);
        return;
      case "option":
        for (f in e)
          e.hasOwnProperty(f) &&
            ((a = e[f]), a != null) &&
            (f === "selected"
              ? (l.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : dl(l, t, f, a, e, null));
        return;
      case "dialog":
        (W("beforetoggle", l), W("toggle", l), W("cancel", l), W("close", l));
        break;
      case "iframe":
      case "object":
        W("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < _u.length; a++) W(_u[a], l);
        break;
      case "image":
        (W("error", l), W("load", l));
        break;
      case "details":
        W("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        (W("error", l), W("load", l));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (y in e)
          if (e.hasOwnProperty(y) && ((a = e[y]), a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(v(137, t));
              default:
                dl(l, t, y, a, e, null);
            }
        return;
      default:
        if (C1(t)) {
          for (S in e)
            e.hasOwnProperty(S) &&
              ((a = e[S]), a !== void 0 && uc(l, t, S, a, e, void 0));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && ((a = e[c]), a != null && dl(l, t, c, a, e, null));
  }
  function x6(l, t, e, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null,
          n = null,
          i = null,
          c = null,
          f = null,
          y = null,
          S = null;
        for (C in e) {
          var E = e[C];
          if (e.hasOwnProperty(C) && E != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = E;
              default:
                a.hasOwnProperty(C) || dl(l, t, C, null, a, E);
            }
        }
        for (var g in a) {
          var C = a[g];
          if (((E = e[g]), a.hasOwnProperty(g) && (C != null || E != null)))
            switch (g) {
              case "type":
                n = C;
                break;
              case "name":
                u = C;
                break;
              case "checked":
                y = C;
                break;
              case "defaultChecked":
                S = C;
                break;
              case "value":
                i = C;
                break;
              case "defaultValue":
                c = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(v(137, t));
                break;
              default:
                C !== E && dl(l, t, g, C, a, E);
            }
        }
        y1(l, i, c, f, y, S, n, u);
        return;
      case "select":
        C = i = c = g = null;
        for (n in e)
          if (((f = e[n]), e.hasOwnProperty(n) && f != null))
            switch (n) {
              case "value":
                break;
              case "multiple":
                C = f;
              default:
                a.hasOwnProperty(n) || dl(l, t, n, null, a, f);
            }
        for (u in a)
          if (
            ((n = a[u]),
            (f = e[u]),
            a.hasOwnProperty(u) && (n != null || f != null))
          )
            switch (u) {
              case "value":
                g = n;
                break;
              case "defaultValue":
                c = n;
                break;
              case "multiple":
                i = n;
              default:
                n !== f && dl(l, t, u, n, a, f);
            }
        ((t = c),
          (e = i),
          (a = C),
          g != null
            ? sa(l, !!e, g, !1)
            : !!a != !!e &&
              (t != null ? sa(l, !!e, t, !0) : sa(l, !!e, e ? [] : "", !1)));
        return;
      case "textarea":
        C = g = null;
        for (c in e)
          if (
            ((u = e[c]),
            e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
          )
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                dl(l, t, c, null, a, u);
            }
        for (i in a)
          if (
            ((u = a[i]),
            (n = e[i]),
            a.hasOwnProperty(i) && (u != null || n != null))
          )
            switch (i) {
              case "value":
                g = u;
                break;
              case "defaultValue":
                C = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(v(91));
                break;
              default:
                u !== n && dl(l, t, i, u, a, n);
            }
        Vc(l, g, C);
        return;
      case "option":
        for (var O in e)
          ((g = e[O]),
            e.hasOwnProperty(O) &&
              g != null &&
              !a.hasOwnProperty(O) &&
              (O === "selected" ? (l.selected = !1) : dl(l, t, O, null, a, g)));
        for (f in a)
          ((g = a[f]),
            (C = e[f]),
            a.hasOwnProperty(f) &&
              g !== C &&
              (g != null || C != null) &&
              (f === "selected"
                ? (l.selected =
                    g && typeof g != "function" && typeof g != "symbol")
                : dl(l, t, f, g, a, C)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var q in e)
          ((g = e[q]),
            e.hasOwnProperty(q) &&
              g != null &&
              !a.hasOwnProperty(q) &&
              dl(l, t, q, null, a, g));
        for (y in a)
          if (
            ((g = a[y]),
            (C = e[y]),
            a.hasOwnProperty(y) && g !== C && (g != null || C != null))
          )
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(v(137, t));
                break;
              default:
                dl(l, t, y, g, a, C);
            }
        return;
      default:
        if (C1(t)) {
          for (var rl in e)
            ((g = e[rl]),
              e.hasOwnProperty(rl) &&
                g !== void 0 &&
                !a.hasOwnProperty(rl) &&
                uc(l, t, rl, void 0, a, g));
          for (S in a)
            ((g = a[S]),
              (C = e[S]),
              !a.hasOwnProperty(S) ||
                g === C ||
                (g === void 0 && C === void 0) ||
                uc(l, t, S, g, a, C));
          return;
        }
    }
    for (var r in e)
      ((g = e[r]),
        e.hasOwnProperty(r) &&
          g != null &&
          !a.hasOwnProperty(r) &&
          dl(l, t, r, null, a, g));
    for (E in a)
      ((g = a[E]),
        (C = e[E]),
        !a.hasOwnProperty(E) ||
          g === C ||
          (g == null && C == null) ||
          dl(l, t, E, g, a, C));
  }
  function W5(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function E6() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0;
        a < e.length;
        a++
      ) {
        var u = e[a],
          n = u.transferSize,
          i = u.initiatorType,
          c = u.duration;
        if (n && c && W5(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var f = e[a],
              y = f.startTime;
            if (y > c) break;
            var S = f.transferSize,
              E = f.initiatorType;
            S &&
              W5(E) &&
              ((f = f.responseEnd), (i += S * (f < c ? 1 : (c - y) / (f - y))));
          }
          if ((--a, (t += (8 * (n + i)) / (u.duration / 1e3)), l++, 10 < l))
            break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection &&
      ((l = navigator.connection.downlink), typeof l == "number")
      ? l
      : 5;
  }
  var nc = null,
    ic = null;
  function wn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function k5(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function F5(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function cc(l, t) {
    return (
      l === "textarea" ||
      l === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var fc = null;
  function z6() {
    var l = window.event;
    return l && l.type === "popstate"
      ? l === fc
        ? !1
        : ((fc = l), !0)
      : ((fc = null), !1);
  }
  var I5 = typeof setTimeout == "function" ? setTimeout : void 0,
    T6 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    P5 = typeof Promise == "function" ? Promise : void 0,
    A6 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof P5 < "u"
          ? function (l) {
              return P5.resolve(null).then(l).catch(M6);
            }
          : I5;
  function M6(l) {
    setTimeout(function () {
      throw l;
    });
  }
  function je(l) {
    return l === "head";
  }
  function l3(l, t) {
    var e = t,
      a = 0;
    do {
      var u = e.nextSibling;
      if ((l.removeChild(e), u && u.nodeType === 8))
        if (((e = u.data), e === "/$" || e === "/&")) {
          if (a === 0) {
            (l.removeChild(u), Ga(t));
            return;
          }
          a--;
        } else if (
          e === "$" ||
          e === "$?" ||
          e === "$~" ||
          e === "$!" ||
          e === "&"
        )
          a++;
        else if (e === "html") Ou(l.ownerDocument.documentElement);
        else if (e === "head") {
          ((e = l.ownerDocument.head), Ou(e));
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling,
              c = n.nodeName;
            (n[Wa] ||
              c === "SCRIPT" ||
              c === "STYLE" ||
              (c === "LINK" && n.rel.toLowerCase() === "stylesheet") ||
              e.removeChild(n),
              (n = i));
          }
        } else e === "body" && Ou(l.ownerDocument.body);
      e = u;
    } while (e);
    Ga(t);
  }
  function t3(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (
        (e.nodeType === 1
          ? t
            ? ((e._stashedDisplay = e.style.display),
              (e.style.display = "none"))
            : ((e.style.display = e._stashedDisplay || ""),
              e.getAttribute("style") === "" && e.removeAttribute("style"))
          : e.nodeType === 3 &&
            (t
              ? ((e._stashedText = e.nodeValue), (e.nodeValue = ""))
              : (e.nodeValue = e._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((e = a.data), e === "/$")) {
          if (l === 0) break;
          l--;
        } else (e !== "$" && e !== "$?" && e !== "$~" && e !== "$!") || l++;
      e = a;
    } while (e);
  }
  function sc(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (((t = t.nextSibling), e.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (sc(e), v1(e));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function j6(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden")) break;
      } else if (a) {
        if (!l[Wa])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (
                ((n = l.getAttribute("rel")),
                n === "stylesheet" && l.hasAttribute("data-precedence"))
              )
                break;
              if (
                n !== u.rel ||
                l.getAttribute("href") !==
                  (u.href == null || u.href === "" ? null : u.href) ||
                l.getAttribute("crossorigin") !==
                  (u.crossOrigin == null ? null : u.crossOrigin) ||
                l.getAttribute("title") !== (u.title == null ? null : u.title)
              )
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (
                ((n = l.getAttribute("src")),
                (n !== (u.src == null ? null : u.src) ||
                  l.getAttribute("type") !== (u.type == null ? null : u.type) ||
                  l.getAttribute("crossorigin") !==
                    (u.crossOrigin == null ? null : u.crossOrigin)) &&
                  n &&
                  l.hasAttribute("async") &&
                  !l.hasAttribute("itemprop"))
              )
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n) return l;
      } else return l;
      if (((l = Nt(l.nextSibling)), l === null)) break;
    }
    return null;
  }
  function _6(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if (
        ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") &&
          !e) ||
        ((l = Nt(l.nextSibling)), l === null)
      )
        return null;
    return l;
  }
  function e3(l, t) {
    for (; l.nodeType !== 8; )
      if (
        ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") &&
          !t) ||
        ((l = Nt(l.nextSibling)), l === null)
      )
        return null;
    return l;
  }
  function oc(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function dc(l) {
    return (
      l.data === "$!" ||
      (l.data === "$?" && l.ownerDocument.readyState !== "loading")
    );
  }
  function N6(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading") t();
    else {
      var a = function () {
        (t(), e.removeEventListener("DOMContentLoaded", a));
      };
      (e.addEventListener("DOMContentLoaded", a), (l._reactRetry = a));
    }
  }
  function Nt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = l.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var rc = null;
  function a3(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0) return Nt(l.nextSibling);
          t--;
        } else
          (e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&") ||
            t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function u3(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else (e !== "/$" && e !== "/&") || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function n3(l, t, e) {
    switch (((t = wn(e)), l)) {
      case "html":
        if (((l = t.documentElement), !l)) throw Error(v(452));
        return l;
      case "head":
        if (((l = t.head), !l)) throw Error(v(453));
        return l;
      case "body":
        if (((l = t.body), !l)) throw Error(v(454));
        return l;
      default:
        throw Error(v(451));
    }
  }
  function Ou(l) {
    for (var t = l.attributes; t.length; ) l.removeAttributeNode(t[0]);
    v1(l);
  }
  var Ot = new Map(),
    i3 = new Set();
  function Kn(l) {
    return typeof l.getRootNode == "function"
      ? l.getRootNode()
      : l.nodeType === 9
        ? l
        : l.ownerDocument;
  }
  var ce = M.d;
  M.d = { f: O6, r: D6, D: U6, C: H6, L: R6, m: B6, X: Z6, S: q6, M: Y6 };
  function O6() {
    var l = ce.f(),
      t = qn();
    return l || t;
  }
  function D6(l) {
    var t = ia(l);
    t !== null && t.tag === 5 && t.type === "form" ? E0(t) : ce.r(l);
  }
  var Za = typeof document > "u" ? null : document;
  function c3(l, t, e) {
    var a = Za;
    if (a && typeof t == "string" && t) {
      var u = Et(t);
      ((u = 'link[rel="' + l + '"][href="' + u + '"]'),
        typeof e == "string" && (u += '[crossorigin="' + e + '"]'),
        i3.has(u) ||
          (i3.add(u),
          (l = { rel: l, crossOrigin: e, href: t }),
          a.querySelector(u) === null &&
            ((t = a.createElement("link")),
            Vl(t, "link", l),
            ql(t),
            a.head.appendChild(t))));
    }
  }
  function U6(l) {
    (ce.D(l), c3("dns-prefetch", l, null));
  }
  function H6(l, t) {
    (ce.C(l, t), c3("preconnect", l, t));
  }
  function R6(l, t, e) {
    ce.L(l, t, e);
    var a = Za;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Et(t) + '"]';
      t === "image" && e && e.imageSrcSet
        ? ((u += '[imagesrcset="' + Et(e.imageSrcSet) + '"]'),
          typeof e.imageSizes == "string" &&
            (u += '[imagesizes="' + Et(e.imageSizes) + '"]'))
        : (u += '[href="' + Et(l) + '"]');
      var n = u;
      switch (t) {
        case "style":
          n = Ya(l);
          break;
        case "script":
          n = La(l);
      }
      Ot.has(n) ||
        ((l = B(
          {
            rel: "preload",
            href: t === "image" && e && e.imageSrcSet ? void 0 : l,
            as: t,
          },
          e,
        )),
        Ot.set(n, l),
        a.querySelector(u) !== null ||
          (t === "style" && a.querySelector(Du(n))) ||
          (t === "script" && a.querySelector(Uu(n))) ||
          ((t = a.createElement("link")),
          Vl(t, "link", l),
          ql(t),
          a.head.appendChild(t)));
    }
  }
  function B6(l, t) {
    ce.m(l, t);
    var e = Za;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        u =
          'link[rel="modulepreload"][as="' + Et(a) + '"][href="' + Et(l) + '"]',
        n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = La(l);
      }
      if (
        !Ot.has(n) &&
        ((l = B({ rel: "modulepreload", href: l }, t)),
        Ot.set(n, l),
        e.querySelector(u) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Uu(n))) return;
        }
        ((a = e.createElement("link")),
          Vl(a, "link", l),
          ql(a),
          e.head.appendChild(a));
      }
    }
  }
  function q6(l, t, e) {
    ce.S(l, t, e);
    var a = Za;
    if (a && l) {
      var u = ca(a).hoistableStyles,
        n = Ya(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if ((i = a.querySelector(Du(n)))) c.loading = 5;
        else {
          ((l = B({ rel: "stylesheet", href: l, "data-precedence": t }, e)),
            (e = Ot.get(n)) && mc(l, e));
          var f = (i = a.createElement("link"));
          (ql(f),
            Vl(f, "link", l),
            (f._p = new Promise(function (y, S) {
              ((f.onload = y), (f.onerror = S));
            })),
            f.addEventListener("load", function () {
              c.loading |= 1;
            }),
            f.addEventListener("error", function () {
              c.loading |= 2;
            }),
            (c.loading |= 4),
            Jn(i, t, a));
        }
        ((i = { type: "stylesheet", instance: i, count: 1, state: c }),
          u.set(n, i));
      }
    }
  }
  function Z6(l, t) {
    ce.X(l, t);
    var e = Za;
    if (e && l) {
      var a = ca(e).hoistableScripts,
        u = La(l),
        n = a.get(u);
      n ||
        ((n = e.querySelector(Uu(u))),
        n ||
          ((l = B({ src: l, async: !0 }, t)),
          (t = Ot.get(u)) && vc(l, t),
          (n = e.createElement("script")),
          ql(n),
          Vl(n, "link", l),
          e.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        a.set(u, n));
    }
  }
  function Y6(l, t) {
    ce.M(l, t);
    var e = Za;
    if (e && l) {
      var a = ca(e).hoistableScripts,
        u = La(l),
        n = a.get(u);
      n ||
        ((n = e.querySelector(Uu(u))),
        n ||
          ((l = B({ src: l, async: !0, type: "module" }, t)),
          (t = Ot.get(u)) && vc(l, t),
          (n = e.createElement("script")),
          ql(n),
          Vl(n, "link", l),
          e.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        a.set(u, n));
    }
  }
  function f3(l, t, e, a) {
    var u = (u = w.current) ? Kn(u) : null;
    if (!u) throw Error(v(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string"
          ? ((t = Ya(e.href)),
            (e = ca(u).hoistableStyles),
            (a = e.get(t)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              e.set(t, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          e.rel === "stylesheet" &&
          typeof e.href == "string" &&
          typeof e.precedence == "string"
        ) {
          l = Ya(e.href);
          var n = ca(u).hoistableStyles,
            i = n.get(l);
          if (
            (i ||
              ((u = u.ownerDocument || u),
              (i = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              n.set(l, i),
              (n = u.querySelector(Du(l))) &&
                !n._p &&
                ((i.instance = n), (i.state.loading = 5)),
              Ot.has(l) ||
                ((e = {
                  rel: "preload",
                  as: "style",
                  href: e.href,
                  crossOrigin: e.crossOrigin,
                  integrity: e.integrity,
                  media: e.media,
                  hrefLang: e.hrefLang,
                  referrerPolicy: e.referrerPolicy,
                }),
                Ot.set(l, e),
                n || L6(u, l, e, i.state))),
            t && a === null)
          )
            throw Error(v(528, ""));
          return i;
        }
        if (t && a !== null) throw Error(v(529, ""));
        return null;
      case "script":
        return (
          (t = e.async),
          (e = e.src),
          typeof e == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = La(e)),
              (e = ca(u).hoistableScripts),
              (a = e.get(t)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                e.set(t, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(v(444, l));
    }
  }
  function Ya(l) {
    return 'href="' + Et(l) + '"';
  }
  function Du(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function s3(l) {
    return B({}, l, { "data-precedence": l.precedence, precedence: null });
  }
  function L6(l, t, e, a) {
    l.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (a.loading = 1)
      : ((t = l.createElement("link")),
        (a.preload = t),
        t.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        Vl(t, "link", e),
        ql(t),
        l.head.appendChild(t));
  }
  function La(l) {
    return '[src="' + Et(l) + '"]';
  }
  function Uu(l) {
    return "script[async]" + l;
  }
  function o3(l, t, e) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = l.querySelector('style[data-href~="' + Et(e.href) + '"]');
          if (a) return ((t.instance = a), ql(a), a);
          var u = B({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (l.ownerDocument || l).createElement("style")),
            ql(a),
            Vl(a, "style", u),
            Jn(a, e.precedence, l),
            (t.instance = a)
          );
        case "stylesheet":
          u = Ya(e.href);
          var n = l.querySelector(Du(u));
          if (n) return ((t.state.loading |= 4), (t.instance = n), ql(n), n);
          ((a = s3(e)),
            (u = Ot.get(u)) && mc(a, u),
            (n = (l.ownerDocument || l).createElement("link")),
            ql(n));
          var i = n;
          return (
            (i._p = new Promise(function (c, f) {
              ((i.onload = c), (i.onerror = f));
            })),
            Vl(n, "link", a),
            (t.state.loading |= 4),
            Jn(n, e.precedence, l),
            (t.instance = n)
          );
        case "script":
          return (
            (n = La(e.src)),
            (u = l.querySelector(Uu(n)))
              ? ((t.instance = u), ql(u), u)
              : ((a = e),
                (u = Ot.get(n)) && ((a = B({}, e)), vc(a, u)),
                (l = l.ownerDocument || l),
                (u = l.createElement("script")),
                ql(u),
                Vl(u, "link", a),
                l.head.appendChild(u),
                (t.instance = u))
          );
        case "void":
          return null;
        default:
          throw Error(v(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), Jn(a, e.precedence, l));
    return t.instance;
  }
  function Jn(l, t, e) {
    for (
      var a = e.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        u = a.length ? a[a.length - 1] : null,
        n = u,
        i = 0;
      i < a.length;
      i++
    ) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n
      ? n.parentNode.insertBefore(l, n.nextSibling)
      : ((t = e.nodeType === 9 ? e.head : e), t.insertBefore(l, t.firstChild));
  }
  function mc(l, t) {
    (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
      l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
      l.title == null && (l.title = t.title));
  }
  function vc(l, t) {
    (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
      l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
      l.integrity == null && (l.integrity = t.integrity));
  }
  var $n = null;
  function d3(l, t, e) {
    if ($n === null) {
      var a = new Map(),
        u = ($n = new Map());
      u.set(e, a);
    } else ((u = $n), (a = u.get(e)), a || ((a = new Map()), u.set(e, a)));
    if (a.has(l)) return a;
    for (
      a.set(l, null), e = e.getElementsByTagName(l), u = 0;
      u < e.length;
      u++
    ) {
      var n = e[u];
      if (
        !(
          n[Wa] ||
          n[Ll] ||
          (l === "link" && n.getAttribute("rel") === "stylesheet")
        ) &&
        n.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function r3(l, t, e) {
    ((l = l.ownerDocument || l),
      l.head.insertBefore(
        e,
        t === "title" ? l.querySelector("head > title") : null,
      ));
  }
  function G6(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((l = t.disabled), typeof t.precedence == "string" && l == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function m3(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function X6(l, t, e, a) {
    if (
      e.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var u = Ya(a.href),
          n = t.querySelector(Du(u));
        if (n) {
          ((t = n._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (l.count++, (l = Wn.bind(l)), t.then(l, l)),
            (e.state.loading |= 4),
            (e.instance = n),
            ql(n));
          return;
        }
        ((n = t.ownerDocument || t),
          (a = s3(a)),
          (u = Ot.get(u)) && mc(a, u),
          (n = n.createElement("link")),
          ql(n));
        var i = n;
        ((i._p = new Promise(function (c, f) {
          ((i.onload = c), (i.onerror = f));
        })),
          Vl(n, "link", a),
          (e.instance = n));
      }
      (l.stylesheets === null && (l.stylesheets = new Map()),
        l.stylesheets.set(e, t),
        (t = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (l.count++,
          (e = Wn.bind(l)),
          t.addEventListener("load", e),
          t.addEventListener("error", e)));
    }
  }
  var hc = 0;
  function Q6(l, t) {
    return (
      l.stylesheets && l.count === 0 && Fn(l, l.stylesheets),
      0 < l.count || 0 < l.imgCount
        ? function (e) {
            var a = setTimeout(function () {
              if ((l.stylesheets && Fn(l, l.stylesheets), l.unsuspend)) {
                var n = l.unsuspend;
                ((l.unsuspend = null), n());
              }
            }, 6e4 + t);
            0 < l.imgBytes && hc === 0 && (hc = 62500 * E6());
            var u = setTimeout(
              function () {
                if (
                  ((l.waitingForImages = !1),
                  l.count === 0 &&
                    (l.stylesheets && Fn(l, l.stylesheets), l.unsuspend))
                ) {
                  var n = l.unsuspend;
                  ((l.unsuspend = null), n());
                }
              },
              (l.imgBytes > hc ? 50 : 800) + t,
            );
            return (
              (l.unsuspend = e),
              function () {
                ((l.unsuspend = null), clearTimeout(a), clearTimeout(u));
              }
            );
          }
        : null
    );
  }
  function Wn() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Fn(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        ((this.unsuspend = null), l());
      }
    }
  }
  var kn = null;
  function Fn(l, t) {
    ((l.stylesheets = null),
      l.unsuspend !== null &&
        (l.count++,
        (kn = new Map()),
        t.forEach(V6, l),
        (kn = null),
        Wn.call(l)));
  }
  function V6(l, t) {
    if (!(t.state.loading & 4)) {
      var e = kn.get(l);
      if (e) var a = e.get(null);
      else {
        ((e = new Map()), kn.set(l, e));
        for (
          var u = l.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            n = 0;
          n < u.length;
          n++
        ) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
            (e.set(i.dataset.precedence, i), (a = i));
        }
        a && e.set(null, a);
      }
      ((u = t.instance),
        (i = u.getAttribute("data-precedence")),
        (n = e.get(i) || a),
        n === a && e.set(null, u),
        e.set(i, u),
        this.count++,
        (a = Wn.bind(this)),
        u.addEventListener("load", a),
        u.addEventListener("error", a),
        n
          ? n.parentNode.insertBefore(u, n.nextSibling)
          : ((l = l.nodeType === 9 ? l.head : l),
            l.insertBefore(u, l.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var Hu = {
    $$typeof: Ol,
    Provider: null,
    Consumer: null,
    _currentValue: p,
    _currentValue2: p,
    _threadCount: 0,
  };
  function w6(l, t, e, a, u, n, i, c, f) {
    ((this.tag = 1),
      (this.containerInfo = l),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Ja(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Ja(0)),
      (this.hiddenUpdates = Ja(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = u),
      (this.onCaughtError = n),
      (this.onRecoverableError = i),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = f),
      (this.incompleteTransitions = new Map()));
  }
  function v3(l, t, e, a, u, n, i, c, f, y, S, E) {
    return (
      (l = new w6(l, t, e, i, f, y, S, E, c)),
      (t = 1),
      n === !0 && (t |= 24),
      (n = ht(3, null, null, t)),
      (l.current = n),
      (n.stateNode = l),
      (t = $1()),
      t.refCount++,
      (l.pooledCache = t),
      t.refCount++,
      (n.memoizedState = { element: a, isDehydrated: e, cache: t }),
      I1(n),
      l
    );
  }
  function h3(l) {
    return l ? ((l = ga), l) : ga;
  }
  function y3(l, t, e, a, u, n) {
    ((u = h3(u)),
      a.context === null ? (a.context = u) : (a.pendingContext = u),
      (a = ge(t)),
      (a.payload = { element: e }),
      (n = n === void 0 ? null : n),
      n !== null && (a.callback = n),
      (e = Ce(l, a, t)),
      e !== null && (dt(e, l, t), ru(e, l, t)));
  }
  function g3(l, t) {
    if (((l = l.memoizedState), l !== null && l.dehydrated !== null)) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function yc(l, t) {
    (g3(l, t), (l = l.alternate) && g3(l, t));
  }
  function C3(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ve(l, 67108864);
      (t !== null && dt(t, l, 67108864), yc(l, 67108864));
    }
  }
  function b3(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = pt();
      t = d1(t);
      var e = Ve(l, t);
      (e !== null && dt(e, l, t), yc(l, t));
    }
  }
  var In = !0;
  function K6(l, t, e, a) {
    var u = b.T;
    b.T = null;
    var n = M.p;
    try {
      ((M.p = 2), gc(l, t, e, a));
    } finally {
      ((M.p = n), (b.T = u));
    }
  }
  function J6(l, t, e, a) {
    var u = b.T;
    b.T = null;
    var n = M.p;
    try {
      ((M.p = 8), gc(l, t, e, a));
    } finally {
      ((M.p = n), (b.T = u));
    }
  }
  function gc(l, t, e, a) {
    if (In) {
      var u = Cc(a);
      if (u === null) (ac(l, t, a, Pn, e), S3(l, a));
      else if (W6(u, l, t, e, a)) a.stopPropagation();
      else if ((S3(l, a), t & 4 && -1 < $6.indexOf(l))) {
        for (; u !== null; ) {
          var n = ia(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (((n = n.stateNode), n.current.memoizedState.isDehydrated)) {
                  var i = qt(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << (31 - lt(i));
                      ((c.entanglements[1] |= f), (i &= ~f));
                    }
                    (Xt(n), (nl & 6) === 0 && ((Rn = Il() + 500), ju(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((c = Ve(n, 2)), c !== null && dt(c, n, 2), qn(), yc(n, 2));
            }
          if (((n = Cc(a)), n === null && ac(l, t, a, Pn, e), n === u)) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else ac(l, t, a, null, e);
    }
  }
  function Cc(l) {
    return ((l = p1(l)), bc(l));
  }
  var Pn = null;
  function bc(l) {
    if (((Pn = null), (l = na(l)), l !== null)) {
      var t = L(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (((l = J(t)), l !== null)) return l;
          l = null;
        } else if (e === 31) {
          if (((l = ml(t)), l !== null)) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return ((Pn = l), null);
  }
  function p3(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Xu()) {
          case Qu:
            return 2;
          case aa:
            return 8;
          case qe:
          case Ze:
            return 32;
          case Vu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var pc = !1,
    _e = null,
    Ne = null,
    Oe = null,
    Ru = new Map(),
    Bu = new Map(),
    De = [],
    $6 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function S3(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        _e = null;
        break;
      case "dragenter":
      case "dragleave":
        Ne = null;
        break;
      case "mouseover":
      case "mouseout":
        Oe = null;
        break;
      case "pointerover":
      case "pointerout":
        Ru.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Bu.delete(t.pointerId);
    }
  }
  function qu(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n
      ? ((l = {
          blockedOn: t,
          domEventName: e,
          eventSystemFlags: a,
          nativeEvent: n,
          targetContainers: [u],
        }),
        t !== null && ((t = ia(t)), t !== null && C3(t)),
        l)
      : ((l.eventSystemFlags |= a),
        (t = l.targetContainers),
        u !== null && t.indexOf(u) === -1 && t.push(u),
        l);
  }
  function W6(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return ((_e = qu(_e, l, t, e, a, u)), !0);
      case "dragenter":
        return ((Ne = qu(Ne, l, t, e, a, u)), !0);
      case "mouseover":
        return ((Oe = qu(Oe, l, t, e, a, u)), !0);
      case "pointerover":
        var n = u.pointerId;
        return (Ru.set(n, qu(Ru.get(n) || null, l, t, e, a, u)), !0);
      case "gotpointercapture":
        return (
          (n = u.pointerId),
          Bu.set(n, qu(Bu.get(n) || null, l, t, e, a, u)),
          !0
        );
    }
    return !1;
  }
  function x3(l) {
    var t = na(l.target);
    if (t !== null) {
      var e = L(t);
      if (e !== null) {
        if (((t = e.tag), t === 13)) {
          if (((t = J(e)), t !== null)) {
            ((l.blockedOn = t),
              Rc(l.priority, function () {
                b3(e);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = ml(e)), t !== null)) {
            ((l.blockedOn = t),
              Rc(l.priority, function () {
                b3(e);
              }));
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function l1(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = Cc(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(e.type, e);
        ((b1 = a), e.target.dispatchEvent(a), (b1 = null));
      } else return ((t = ia(e)), t !== null && C3(t), (l.blockedOn = e), !1);
      t.shift();
    }
    return !0;
  }
  function E3(l, t, e) {
    l1(l) && e.delete(t);
  }
  function k6() {
    ((pc = !1),
      _e !== null && l1(_e) && (_e = null),
      Ne !== null && l1(Ne) && (Ne = null),
      Oe !== null && l1(Oe) && (Oe = null),
      Ru.forEach(E3),
      Bu.forEach(E3));
  }
  function t1(l, t) {
    l.blockedOn === t &&
      ((l.blockedOn = null),
      pc ||
        ((pc = !0),
        m.unstable_scheduleCallback(m.unstable_NormalPriority, k6)));
  }
  var e1 = null;
  function z3(l) {
    e1 !== l &&
      ((e1 = l),
      m.unstable_scheduleCallback(m.unstable_NormalPriority, function () {
        e1 === l && (e1 = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t],
            a = l[t + 1],
            u = l[t + 2];
          if (typeof a != "function") {
            if (bc(a || e) === null) continue;
            break;
          }
          var n = ia(e);
          n !== null &&
            (l.splice(t, 3),
            (t -= 3),
            Ci(n, { pending: !0, data: u, method: e.method, action: a }, a, u));
        }
      }));
  }
  function Ga(l) {
    function t(f) {
      return t1(f, l);
    }
    (_e !== null && t1(_e, l),
      Ne !== null && t1(Ne, l),
      Oe !== null && t1(Oe, l),
      Ru.forEach(t),
      Bu.forEach(t));
    for (var e = 0; e < De.length; e++) {
      var a = De[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < De.length && ((e = De[0]), e.blockedOn === null); )
      (x3(e), e.blockedOn === null && De.shift());
    if (((e = (l.ownerDocument || l).$$reactFormReplay), e != null))
      for (a = 0; a < e.length; a += 3) {
        var u = e[a],
          n = e[a + 1],
          i = u[nt] || null;
        if (typeof n == "function") i || z3(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (((u = n), (i = n[nt] || null))) c = i.formAction;
            else if (bc(u) !== null) continue;
          } else c = i.action;
          (typeof c == "function" ? (e[a + 1] = c) : (e.splice(a, 3), (a -= 3)),
            z3(e));
        }
      }
  }
  function T3() {
    function l(n) {
      n.canIntercept &&
        n.info === "react-transition" &&
        n.intercept({
          handler: function () {
            return new Promise(function (i) {
              return (u = i);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (u !== null && (u(), (u = null)), a || setTimeout(e, 20));
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n &&
          n.url != null &&
          navigation.navigate(n.url, {
            state: n.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        u = null;
      return (
        navigation.addEventListener("navigate", l),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(e, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", l),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            u !== null && (u(), (u = null)));
        }
      );
    }
  }
  function Sc(l) {
    this._internalRoot = l;
  }
  ((a1.prototype.render = Sc.prototype.render =
    function (l) {
      var t = this._internalRoot;
      if (t === null) throw Error(v(409));
      var e = t.current,
        a = pt();
      y3(e, a, l, t, null, null);
    }),
    (a1.prototype.unmount = Sc.prototype.unmount =
      function () {
        var l = this._internalRoot;
        if (l !== null) {
          this._internalRoot = null;
          var t = l.containerInfo;
          (y3(l.current, 2, null, l, null, null), qn(), (t[ua] = null));
        }
      }));
  function a1(l) {
    this._internalRoot = l;
  }
  a1.prototype.unstable_scheduleHydration = function (l) {
    if (l) {
      var t = Hc();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < De.length && t !== 0 && t < De[e].priority; e++);
      (De.splice(e, 0, l), e === 0 && x3(l));
    }
  };
  var A3 = Y.version;
  if (A3 !== "19.2.4") throw Error(v(527, A3, "19.2.4"));
  M.findDOMNode = function (l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function"
        ? Error(v(188))
        : ((l = Object.keys(l).join(",")), Error(v(268, l)));
    return (
      (l = T(t)),
      (l = l !== null ? I(l) : null),
      (l = l === null ? null : l.stateNode),
      l
    );
  };
  var F6 = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: b,
    reconcilerVersion: "19.2.4",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var u1 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!u1.isDisabled && u1.supportsFiber)
      try {
        ((Ye = u1.inject(F6)), (Pl = u1));
      } catch {}
  }
  return (
    (Yu.createRoot = function (l, t) {
      if (!H(l)) throw Error(v(299));
      var e = !1,
        a = "",
        u = U0,
        n = H0,
        i = R0;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (e = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (u = t.onUncaughtError),
          t.onCaughtError !== void 0 && (n = t.onCaughtError),
          t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
        (t = v3(l, 1, !1, null, null, e, a, null, u, n, i, T3)),
        (l[ua] = t.current),
        ec(l),
        new Sc(t)
      );
    }),
    (Yu.hydrateRoot = function (l, t, e) {
      if (!H(l)) throw Error(v(299));
      var a = !1,
        u = "",
        n = U0,
        i = H0,
        c = R0,
        f = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (a = !0),
          e.identifierPrefix !== void 0 && (u = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
          e.formState !== void 0 && (f = e.formState)),
        (t = v3(l, 1, !0, t, e ?? null, a, u, f, n, i, c, T3)),
        (t.context = h3(null)),
        (e = t.current),
        (a = pt()),
        (a = d1(a)),
        (u = ge(a)),
        (u.callback = null),
        Ce(e, u, a),
        (e = a),
        (t.current.lanes = e),
        $a(t, e),
        Xt(t),
        (l[ua] = t.current),
        ec(l),
        new a1(t)
      );
    }),
    (Yu.version = "19.2.4"),
    Yu
  );
}
var B3;
function i4() {
  if (B3) return zc.exports;
  B3 = 1;
  function m() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (Y) {
        console.error(Y);
      }
  }
  return (m(), (zc.exports = n4()), zc.exports);
}
var c4 = i4();
const Nc = {
  color: "#FFFFFF",
  audio: { defaultVolume: 0.05, autoplay: !0 },
  background: { type: "video", file: "video.mp4" },
  locales: {
    loading: "LOADING",
    loading_desc: "Downloading game data, please wait ...",
    viewImage: "View image",
    news: "News",
    events: "Events",
    gallery: "Gallery",
    keybinds: "Keybinds",
  },
  navbuttons: {
    website: {
      text: "Website",
      enabled: !0,
      url: "https://tuff-scripts.tebex.io/category/scripts",
    },
    discord: {
      text: "Discord",
      enabled: !0,
      url: "https://discord.gg/rJGkVkqcMe",
    },
    hideui: { text: "Hide UI" },
    showui: { text: "Show UI" },
  },
  news: [
    {
      title: "Welcome to Tuff Loading!",
      description:
        "This is a custom loading screen template built with React and Tailwind CSS, designed for FiveM servers. It features a sleek and modern design, with customizable background images, colors, and fonts. The loading screen also includes a progress bar and can display news or announcements to players while they wait for the game to load.",
      image: "news.png",
      date: "2/2/2026",
    },
    {
      title: "Welcome to Tuff Loading!",
      description:
        "This is a custom loading screen template built with React and Tailwind CSS, designed for FiveM servers. It features a sleek and modern design, with customizable background images, colors, and fonts. The loading screen also includes a progress bar and can display news or announcements to players while they wait for the game to load.",
      image: "news.png",
      date: "2/2/2026",
    },
    {
      title: "Welcome to Tuff Loading!",
      description:
        "This is a custom loading screen template built with React and Tailwind CSS, designed for FiveM servers. It features a sleek and modern design, with customizable background images, colors, and fonts. The loading screen also includes a progress bar and can display news or announcements to players while they wait for the game to load.",
      image: "news.png",
      date: "2/2/2026",
    },
  ],
  events: [
    {
      title: "Welcome to Tuff Loading!",
      description: "This is event desc.",
      image: "event.png",
      date: "2/2/2026",
    },
    {
      title: "Welcome to Tuff Loading!",
      description: "This is event desc.",
      image: "event.png",
      date: "2/2/2026",
    },
    {
      title: "Welcome to Tuff Loading!",
      description: "This is event desc.",
      image: "event.png",
      date: "2/2/2026",
    },
  ],
  gallery: [
    { image: "gallery.png" },
    { image: "gallery.png" },
    { image: "gallery.png" },
  ],
  keybinds: [
    { key: "F1", action: "Open Phone" },
    { key: "F2", action: "Open Inventory" },
  ],
  songs: [
    {
      title: "GTA 5",
      artist: "Logic Films",
      image: "song.png",
      file: "song.mp3",
    },
    {
      title: "GTA 5",
      artist: "Logic Films",
      image: "song.png",
      file: "song.mp3",
    },
    {
      title: "GTA 5",
      artist: "Logic Films",
      image: "song.png",
      file: "song.mp3",
    },
    {
      title: "GTA 5",
      artist: "Logic Films",
      image: "song.png",
      file: "song.mp3",
    },
    {
      title: "GTA 5",
      artist: "Logic Films",
      image: "song.png",
      file: "song.mp3",
    },
  ],
};
function f4(m) {
  return !m || typeof m != "object" ? null : { ...Nc, ...m };
}
async function s4() {
  const m = ["../config.json", "./config.json"];
  for (const Y of m)
    try {
      const U = await fetch(`${Y}?t=${Date.now()}`, { cache: "no-store" });
      if (!U.ok) continue;
      const v = await U.json(),
        H = f4(v);
      if (H) return H;
    } catch {}
  return Nc;
}
function o4(m) {
  const Y = m.replace("#", "").trim(),
    U =
      Y.length === 3
        ? Y.split("")
            .map((H) => H + H)
            .join("")
        : Y;
  if (!/^[0-9a-fA-F]{6}$/.test(U)) return null;
  const v = Number.parseInt(U, 16);
  return { r: (v >> 16) & 255, g: (v >> 8) & 255, b: v & 255 };
}
function q3(m) {
  const Y = m.trim();
  if (!Y) return;
  const U = /^https?:\/\//i.test(Y) ? Y : `https://${Y}`,
    v = window;
  if (typeof v.invokeNative == "function") {
    v.invokeNative("openUrl", U);
    return;
  }
  window.open(U, "_blank", "noopener,noreferrer");
}
function d4() {
  return o.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "50",
    height: "50",
    viewBox: "0 0 50 50",
    fill: "none",
    children: o.jsx("path", {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M24.0812 0.906258C23.3874 1.13126 22.9874 1.53126 22.7937 2.18438C22.6843 2.55001 22.6655 3.40001 22.6655 7.83751C22.6655 13.7156 22.6593 13.6406 23.2593 14.2406C24.0624 15.0406 25.9374 15.0406 26.7405 14.2406C27.3405 13.6406 27.3343 13.7156 27.3343 7.83751C27.3343 2.15001 27.3249 2.05001 26.8624 1.50001C26.4749 1.04063 26.0593 0.887508 25.1249 0.862508C24.7764 0.842765 24.4268 0.857419 24.0812 0.906258ZM8.60304 7.08126C8.10929 7.30626 7.38116 8.01876 7.12804 8.52501C6.99781 8.77774 6.92676 9.05677 6.92027 9.341C6.91377 9.62523 6.97199 9.90722 7.09054 10.1656C7.32179 10.6813 14.5843 17.9688 15.1562 18.2594C15.9687 18.6761 16.7947 18.474 17.6343 17.6531C18.4593 16.8469 18.678 15.9719 18.2593 15.1563C17.9687 14.5844 10.6812 7.32189 10.1655 7.09063C9.91905 6.98429 9.65368 6.92865 9.38524 6.92704C9.1168 6.92543 8.85078 6.97788 8.60304 7.08126ZM40.1655 7.13126C39.7812 7.30939 39.1249 7.92501 35.9937 11.0656C33.1155 13.95 32.2374 14.8813 32.0968 15.1875C31.9806 15.4416 31.9207 15.7178 31.9212 15.9972C31.9217 16.2766 31.9827 16.5526 32.0999 16.8063C32.3187 17.275 33.0374 18.0125 33.5218 18.2656C34.0124 18.5219 34.7405 18.5188 35.2499 18.2594C35.7718 17.9906 42.9905 10.7719 43.2593 10.25C43.3869 9.98121 43.4538 9.68766 43.4555 9.39012C43.4571 9.09258 43.3933 8.79831 43.2687 8.52814C42.9228 7.9498 42.4343 7.46991 41.8499 7.13438C41.5912 6.99495 41.302 6.92169 41.0081 6.92115C40.7142 6.9206 40.4248 6.99279 40.1655 7.13126ZM2.18428 22.7875C1.26345 23.0771 0.804076 23.8136 0.806159 24.9969C0.809284 26.2063 1.25928 26.9313 2.18116 27.2063C2.54991 27.3156 3.37178 27.3344 7.83741 27.3344C12.4905 27.3344 13.1124 27.3188 13.4937 27.1938C13.774 27.1022 14.0287 26.9458 14.2372 26.7373C14.4457 26.5288 14.6021 26.2741 14.6937 25.9938C14.9624 25.1656 14.828 23.9906 14.3999 23.4094C14.2293 23.2218 14.0273 23.0653 13.803 22.9469L13.3749 22.7094L7.95929 22.6906C3.59991 22.6781 2.47178 22.6969 2.18428 22.7875ZM36.703 22.7438C36.2807 22.8606 35.8989 23.0921 35.5999 23.4125C35.1718 23.9906 35.0374 25.1656 35.3062 25.9938C35.4874 26.5563 35.9437 27.0125 36.5062 27.1938C36.8874 27.3188 37.5093 27.3344 42.1624 27.3344C46.628 27.3344 47.4499 27.3156 47.8187 27.2063C48.7405 26.9313 49.1905 26.2063 49.1937 24.9969C49.1937 23.7938 48.7343 23.0719 47.7812 22.7844C47.4593 22.6875 46.4499 22.6688 42.1749 22.675C39.3062 22.6813 36.8437 22.7125 36.703 22.7438ZM15.1655 32.1313C14.7812 32.3094 14.1249 32.925 10.9937 36.0656C8.11554 38.95 7.23741 39.8813 7.09679 40.1875C6.98055 40.4416 6.92065 40.7178 6.92119 40.9972C6.92173 41.2766 6.9827 41.5526 7.09991 41.8063C7.31866 42.275 8.03741 43.0125 8.52179 43.2656C9.01241 43.5219 9.74054 43.5188 10.2499 43.2594C10.7718 42.9906 17.9905 35.7719 18.2593 35.25C18.3869 34.9812 18.4538 34.6877 18.4555 34.3901C18.4571 34.0926 18.3933 33.7983 18.2687 33.5281C17.9228 32.9498 17.4343 32.4699 16.8499 32.1344C16.5912 31.995 16.302 31.9217 16.0081 31.9212C15.7142 31.9206 15.4248 31.9928 15.1655 32.1313ZM33.603 32.0813C33.1093 32.3063 32.3812 33.0188 32.128 33.525C31.9978 33.7777 31.9268 34.0568 31.9203 34.341C31.9138 34.6252 31.972 34.9072 32.0905 35.1656C32.3218 35.6813 39.5843 42.9688 40.1562 43.2594C40.9687 43.6761 41.7947 43.474 42.6343 42.6531C43.4593 41.8469 43.678 40.9719 43.2593 40.1563C42.9687 39.5844 35.6812 32.3219 35.1655 32.0906C34.9191 31.9843 34.6537 31.9287 34.3852 31.927C34.1168 31.9254 33.8508 31.9779 33.603 32.0813ZM24.203 35.2406C23.781 35.3599 23.3995 35.5922 23.0999 35.9125C22.6687 36.4938 22.6655 36.5344 22.6655 42.1531C22.6655 46.6281 22.6843 47.45 22.7937 47.8188C23.0645 48.7354 23.7999 49.1927 24.9999 49.1906C26.1999 49.1948 26.9353 48.7375 27.2062 47.8188C27.3999 47.1563 27.3968 37.1094 27.1999 36.5313C27.139 36.2983 27.028 36.0815 26.8748 35.8958C26.7215 35.7102 26.5296 35.5602 26.3124 35.4563C25.9687 35.2688 25.7687 35.2219 25.178 35.2C24.8525 35.1796 24.5257 35.1932 24.203 35.2406Z",
      fill: "currentColor",
    }),
  });
}
function r4({ className: m }) {
  return o.jsx("svg", {
    width: "18",
    height: "18",
    className: m,
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M12 12.75V14.25H1.5V12.75C1.5 12.75 1.5 9.75 6.75 9.75C12 9.75 12 12.75 12 12.75ZM9.375 5.625C9.375 5.10582 9.22105 4.5983 8.93261 4.16663C8.64417 3.73495 8.2342 3.39849 7.75454 3.19981C7.27489 3.00113 6.74709 2.94915 6.23789 3.05044C5.72869 3.15172 5.26096 3.40173 4.89384 3.76884C4.52673 4.13595 4.27673 4.60368 4.17544 5.11288C4.07415 5.62208 4.12614 6.14988 4.32482 6.62954C4.5235 7.1092 4.85995 7.51917 5.29163 7.8076C5.72331 8.09604 6.23082 8.25 6.75 8.25C7.44619 8.25 8.11387 7.97343 8.60616 7.48115C9.09844 6.98887 9.375 6.32119 9.375 5.625ZM11.955 9.75C12.4161 10.1068 12.7933 10.5603 13.0603 11.0786C13.3272 11.5969 13.4773 12.1674 13.5 12.75V14.25H16.5V12.75C16.5 12.75 16.5 10.0275 11.955 9.75ZM11.25 3C10.7338 2.9976 10.2291 3.1519 9.8025 3.4425C10.2581 4.07905 10.503 4.84221 10.503 5.625C10.503 6.40778 10.2581 7.17094 9.8025 7.8075C10.2291 8.0981 10.7338 8.2524 11.25 8.25C11.9462 8.25 12.6139 7.97343 13.1062 7.48115C13.5984 6.98887 13.875 6.32119 13.875 5.625C13.875 4.9288 13.5984 4.26112 13.1062 3.76884C12.6139 3.27656 11.9462 3 11.25 3Z",
      fill: "currentColor",
    }),
  });
}
function m4({ className: m }) {
  return o.jsx("svg", {
    width: "18",
    height: "18",
    className: m,
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M9.00001 15.75C8.47501 15.75 8.03126 15.5687 7.66876 15.2062C7.30626 14.8438 7.12501 14.4 7.12501 13.875C7.12501 13.35 7.30626 12.9062 7.66876 12.5438C8.03126 12.1813 8.47501 12 9.00001 12C9.52501 12 9.96876 12.1813 10.3313 12.5438C10.6938 12.9062 10.875 13.35 10.875 13.875C10.875 14.4 10.6938 14.8438 10.3313 15.2062C9.96876 15.5687 9.52501 15.75 9.00001 15.75ZM9.00001 7.5C9.93751 7.5 10.8283 7.65 11.6723 7.95C12.5163 8.25 13.2818 8.6625 13.9688 9.1875C14.2188 9.375 14.347 9.622 14.3535 9.9285C14.36 10.235 14.2505 10.5005 14.025 10.725C13.8125 10.9375 13.55 11.047 13.2375 11.0535C12.925 11.06 12.6438 10.9755 12.3938 10.8C11.9188 10.475 11.3938 10.2188 10.8188 10.0312C10.2438 9.84375 9.63751 9.75 9.00001 9.75C8.36251 9.75 7.75626 9.84375 7.18126 10.0312C6.60626 10.2188 6.08126 10.475 5.60626 10.8C5.35626 10.975 5.07501 11.0563 4.76251 11.0438C4.45001 11.0312 4.18751 10.9187 3.97501 10.7062C3.76251 10.4812 3.65626 10.2158 3.65626 9.90975C3.65626 9.60375 3.78126 9.35675 4.03126 9.16875C4.71876 8.64375 5.48451 8.23425 6.32851 7.94025C7.17251 7.64625 8.06301 7.4995 9.00001 7.5ZM9.00001 3C10.5625 3 12.0345 3.25625 13.416 3.76875C14.7975 4.28125 16.038 5.00625 17.1375 5.94375C17.3875 6.15625 17.5188 6.41875 17.5313 6.73125C17.5438 7.04375 17.4375 7.3125 17.2125 7.5375C17 7.75 16.7375 7.8595 16.425 7.866C16.1125 7.8725 15.8313 7.7755 15.5813 7.575C14.6813 6.8375 13.672 6.26575 12.5535 5.85975C11.435 5.45375 10.2505 5.2505 9.00001 5.25C7.74951 5.2495 6.56526 5.45275 5.44726 5.85975C4.32926 6.26675 3.31976 6.8385 2.41876 7.575C2.16876 7.775 1.88751 7.872 1.57501 7.866C1.26251 7.86 1.00001 7.7505 0.78751 7.5375C0.56251 7.3125 0.45626 7.04375 0.46876 6.73125C0.48126 6.41875 0.61251 6.15625 0.86251 5.94375C1.96251 5.00625 3.20326 4.28125 4.58476 3.76875C5.96626 3.25625 7.43801 3 9.00001 3Z",
      fill: "currentColor",
    }),
  });
}
function jc({
  accentRgb: m,
  children: Y,
  className: U = "",
  baseBorderOpacity: v = 0.1,
  baseBgOpacity: H = 0.05,
  hoverBorderOpacity: L = 0.5,
  hoverBgOpacity: J = 0.2,
  hoverGlowOpacity: ml = 0.25,
  hoverScale: N = 1.01,
  hoverLiftPx: T = 1,
  ...I
}) {
  const B = {
    "--accent-rgb": `${m.r}, ${m.g}, ${m.b}`,
    "--accent-border-alpha": `${v}`,
    "--accent-bg-alpha": `${H}`,
    "--accent-hover-border-alpha": `${L}`,
    "--accent-hover-bg-alpha": `${J}`,
    "--accent-hover-glow-alpha": `${ml}`,
    "--accent-hover-scale": `${N}`,
    "--accent-hover-lift": `${T}px`,
    padding: "8px 12px",
    backdropFilter: "blur(10px)",
  };
  return o.jsx("button", {
    className:
      `accent-button rounded-full cursor-pointer font-semibold duration-300 border-1 ${U}`.trim(),
    style: B,
    ...I,
    children: Y,
  });
}
function v4({ className: m }) {
  return o.jsx("svg", {
    width: "15",
    height: "15",
    className: m,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M10.77 9C10.83 8.505 10.875 8.01 10.875 7.5C10.875 6.99 10.83 6.495 10.77 6H13.305C13.425 6.48 13.5 6.9825 13.5 7.5C13.5 8.0175 13.425 8.52 13.305 9M9.4425 13.17C9.8925 12.3375 10.2375 11.4375 10.4775 10.5H12.69C11.9634 11.7512 10.8106 12.699 9.4425 13.17ZM9.255 9H5.745C5.67 8.505 5.625 8.01 5.625 7.5C5.625 6.99 5.67 6.4875 5.745 6H9.255C9.3225 6.4875 9.375 6.99 9.375 7.5C9.375 8.01 9.3225 8.505 9.255 9ZM7.5 13.47C6.8775 12.57 6.375 11.5725 6.0675 10.5H8.9325C8.625 11.5725 8.1225 12.57 7.5 13.47ZM4.5 4.5H2.31C3.02898 3.24528 4.18099 2.29593 5.55 1.83C5.1 2.6625 4.7625 3.5625 4.5 4.5ZM2.31 10.5H4.5C4.7625 11.4375 5.1 12.3375 5.55 13.17C4.1837 12.6992 3.03322 11.7511 2.31 10.5ZM1.695 9C1.575 8.52 1.5 8.0175 1.5 7.5C1.5 6.9825 1.575 6.48 1.695 6H4.23C4.17 6.495 4.125 6.99 4.125 7.5C4.125 8.01 4.17 8.505 4.23 9M7.5 1.5225C8.1225 2.4225 8.625 3.4275 8.9325 4.5H6.0675C6.375 3.4275 6.8775 2.4225 7.5 1.5225ZM12.69 4.5H10.4775C10.2424 3.57121 9.89484 2.67458 9.4425 1.83C10.8225 2.3025 11.97 3.255 12.69 4.5ZM7.5 0C3.3525 0 0 3.375 0 7.5C0 9.48912 0.790176 11.3968 2.1967 12.8033C2.89314 13.4997 3.71993 14.0522 4.62987 14.4291C5.53982 14.806 6.51509 15 7.5 15C9.48912 15 11.3968 14.2098 12.8033 12.8033C14.2098 11.3968 15 9.48912 15 7.5C15 6.51509 14.806 5.53982 14.4291 4.62987C14.0522 3.71993 13.4997 2.89314 12.8033 2.1967C12.1069 1.50026 11.2801 0.947814 10.3701 0.570904C9.46018 0.193993 8.48491 0 7.5 0Z",
      fill: "currentColor",
    }),
  });
}
function h4({ className: m }) {
  return o.jsx("svg", {
    width: "18",
    height: "18",
    className: m,
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M14.4526 3.9975C13.4551 3.5325 12.3751 3.195 11.2501 3C11.2303 3.00028 11.2114 3.00837 11.1976 3.0225C11.0626 3.27 10.9051 3.5925 10.8001 3.84C9.60683 3.66011 8.39335 3.66011 7.20009 3.84C7.09509 3.585 6.93759 3.27 6.79509 3.0225C6.78759 3.0075 6.76509 3 6.74259 3C5.61759 3.195 4.54509 3.5325 3.54009 3.9975C3.53259 3.9975 3.52509 4.005 3.51759 4.0125C1.47759 7.065 0.915088 10.035 1.19259 12.975C1.19259 12.99 1.20009 13.005 1.21509 13.0125C2.56509 14.0025 3.86259 14.6025 5.14509 15C5.16759 15.0075 5.19009 15 5.19759 14.985C5.49759 14.5725 5.76759 14.1375 6.00009 13.68C6.01509 13.65 6.00009 13.62 5.97009 13.6125C5.54259 13.4475 5.13759 13.2525 4.74009 13.0275C4.71009 13.0125 4.71009 12.9675 4.73259 12.945C4.81509 12.885 4.89759 12.8175 4.98009 12.7575C4.99509 12.7425 5.01759 12.7425 5.03259 12.75C7.61259 13.9275 10.3951 13.9275 12.9451 12.75C12.9601 12.7425 12.9826 12.7425 12.9976 12.7575C13.0801 12.825 13.1626 12.885 13.2451 12.9525C13.2751 12.975 13.2751 13.02 13.2376 13.035C12.8476 13.2675 12.4351 13.455 12.0076 13.62C11.9776 13.6275 11.9701 13.665 11.9776 13.6875C12.2176 14.145 12.4876 14.58 12.7801 14.9925C12.8026 15 12.8251 15.0075 12.8476 15C14.1376 14.6025 15.4351 14.0025 16.7851 13.0125C16.8001 13.005 16.8076 12.99 16.8076 12.975C17.1376 9.5775 16.2601 6.63 14.4826 4.0125C14.4751 4.005 14.4676 3.9975 14.4526 3.9975ZM6.39009 11.1825C5.61759 11.1825 4.97259 10.47 4.97259 9.5925C4.97259 8.715 5.60259 8.0025 6.39009 8.0025C7.18509 8.0025 7.81509 8.7225 7.80759 9.5925C7.80759 10.47 7.17759 11.1825 6.39009 11.1825ZM11.6176 11.1825C10.8451 11.1825 10.2001 10.47 10.2001 9.5925C10.2001 8.715 10.8301 8.0025 11.6176 8.0025C12.4126 8.0025 13.0426 8.7225 13.0351 9.5925C13.0351 10.47 12.4126 11.1825 11.6176 11.1825Z",
      fill: "currentColor",
    }),
  });
}
function y4({ className: m }) {
  return o.jsx("svg", {
    width: "18",
    height: "18",
    className: m,
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M1.6648 1.66499C1.56954 1.76023 1.51161 1.8865 1.50157 2.02083C1.49152 2.15516 1.53001 2.28864 1.61005 2.39699L1.6648 2.45999L4.6903 5.48624C3.21575 6.52089 2.16283 8.05167 1.72405 9.79874C1.69028 9.9426 1.71448 10.094 1.7914 10.2201C1.86833 10.3463 1.99181 10.4371 2.13515 10.473C2.2785 10.5088 2.4302 10.4868 2.55746 10.4118C2.68473 10.3367 2.77735 10.2146 2.8153 10.0717C3.20515 8.52106 4.1635 7.17349 5.5003 6.29624L6.8578 7.65374C6.31555 8.22036 6.01674 8.9768 6.02539 9.76104C6.03404 10.5453 6.34946 11.2949 6.90408 11.8495C7.4587 12.404 8.20842 12.7193 8.99265 12.7278C9.77689 12.7363 10.5333 12.4373 11.0998 11.895L15.539 16.335C15.6394 16.4356 15.7742 16.4946 15.9162 16.4999C16.0582 16.5052 16.197 16.4566 16.3047 16.3638C16.4123 16.271 16.4808 16.1408 16.4964 15.9995C16.512 15.8583 16.4736 15.7163 16.3888 15.6022L16.334 15.5392L11.7493 10.9537L11.75 10.9522L6.53755 5.74274L6.53905 5.74124L5.6893 4.89374L2.4598 1.66499C2.35433 1.55966 2.21136 1.50049 2.0623 1.50049C1.91324 1.50049 1.77027 1.55966 1.6648 1.66499ZM8.9998 4.12499C8.2498 4.12499 7.5223 4.23599 6.83305 4.44374L7.7608 5.37074C9.36546 5.05301 11.0309 5.36406 12.4127 6.23956C13.7945 7.11507 14.787 8.48809 15.185 10.0747C15.2239 10.2164 15.3167 10.3373 15.4435 10.4115C15.5703 10.4857 15.7211 10.5073 15.8637 10.4718C16.0062 10.4362 16.1292 10.3463 16.2063 10.2212C16.2834 10.0961 16.3086 9.94584 16.2763 9.80249C15.8699 8.18039 14.9332 6.74062 13.6148 5.71195C12.2964 4.68327 10.672 4.1247 8.9998 4.12499ZM9.14605 6.75749L11.9968 9.60749C11.9599 8.86342 11.6477 8.15963 11.1209 7.63291C10.594 7.10619 9.89013 6.79417 9.14605 6.75749Z",
      fill: "currentColor",
    }),
  });
}
function g4({ className: m }) {
  return o.jsxs("svg", {
    width: "18",
    height: "18",
    className: m,
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      o.jsx("path", {
        d: "M2.25 9.75C4.95 3.75 13.05 3.75 15.75 9.75",
        stroke: "currentColor",
        strokeWidth: "1.25",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      o.jsx("path", {
        d: "M9 12.75C8.70453 12.75 8.41194 12.6918 8.13896 12.5787C7.86598 12.4657 7.61794 12.2999 7.40901 12.091C7.20008 11.8821 7.03434 11.634 6.92127 11.361C6.8082 11.0881 6.75 10.7955 6.75 10.5C6.75 10.2045 6.8082 9.91194 6.92127 9.63896C7.03434 9.36598 7.20008 9.11794 7.40901 8.90901C7.61794 8.70008 7.86598 8.53434 8.13896 8.42127C8.41194 8.3082 8.70453 8.25 9 8.25C9.59674 8.25 10.169 8.48705 10.591 8.90901C11.0129 9.33097 11.25 9.90326 11.25 10.5C11.25 11.0967 11.0129 11.669 10.591 12.091C10.169 12.5129 9.59674 12.75 9 12.75Z",
        fill: "currentColor",
        stroke: "currentColor",
        strokeWidth: "1.25",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
}
function n1({
  accentRgb: m,
  children: Y,
  selected: U = !1,
  className: v = "",
  baseBorderOpacity: H = 0.5,
  baseBgOpacity: L = 0.05,
  hoverBorderOpacity: J = 0.7,
  hoverBgOpacity: ml = 1,
  hoverGlowOpacity: N = 0.45,
  hoverScale: T = 1,
  hoverLiftPx: I = 0,
  ...B
}) {
  const tl = {
    "--accent-rgb": `${m.r}, ${m.g}, ${m.b}`,
    "--accent-border-alpha": `${H}`,
    "--accent-bg-alpha": `${L}`,
    "--accent-hover-border-alpha": `${J}`,
    "--accent-hover-bg-alpha": `${ml}`,
    "--accent-hover-glow-alpha": `${N}`,
    "--accent-hover-scale": `${T}`,
    "--accent-hover-lift": `${I}px`,
    padding: "8px 12px",
    backdropFilter: "blur(20px)",
  };
  return o.jsx("button", {
    className:
      `accent-button-secondary inline-flex w-auto rounded-full cursor-pointer font-semibold border ${U ? "selected" : ""}`.trim(),
    style: tl,
    ...B,
    children: o.jsx("span", {
      className: `accent-button-secondary__label ${v}`,
      children: Y,
    }),
  });
}
function C4({ className: m }) {
  return o.jsx("svg", {
    width: "20",
    height: "20",
    className: m,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M15.0001 3.33333V5.83333H17.5001C17.7211 5.83333 17.9331 5.92113 18.0893 6.07741C18.2456 6.23369 18.3334 6.44565 18.3334 6.66667V15C18.3334 15.663 18.07 16.2989 17.6012 16.7678C17.1323 17.2366 16.4965 17.5 15.8334 17.5H4.16675C3.50371 17.5 2.86782 17.2366 2.39898 16.7678C1.93014 16.2989 1.66675 15.663 1.66675 15V3.33333C1.66675 3.11232 1.75455 2.90036 1.91083 2.74408C2.06711 2.5878 2.27907 2.5 2.50008 2.5H14.1667C14.3878 2.5 14.5997 2.5878 14.756 2.74408C14.9123 2.90036 15.0001 3.11232 15.0001 3.33333ZM16.6667 15C16.6667 15.221 16.579 15.433 16.4227 15.5893C16.2664 15.7455 16.0544 15.8333 15.8334 15.8333C15.6124 15.8333 15.4004 15.7455 15.2442 15.5893C15.0879 15.433 15.0001 15.221 15.0001 15V7.5H16.6667V15ZM5.00008 6.66667C5.00008 6.44565 5.08788 6.23369 5.24416 6.07741C5.40044 5.92113 5.6124 5.83333 5.83341 5.83333H10.8334C11.0544 5.83333 11.2664 5.92113 11.4227 6.07741C11.5789 6.23369 11.6667 6.44565 11.6667 6.66667C11.6667 6.88768 11.5789 7.09964 11.4227 7.25592C11.2664 7.4122 11.0544 7.5 10.8334 7.5H5.83341C5.6124 7.5 5.40044 7.4122 5.24416 7.25592C5.08788 7.09964 5.00008 6.88768 5.00008 6.66667ZM6.66675 10C6.66675 9.77899 6.75455 9.56702 6.91083 9.41074C7.06711 9.25446 7.27907 9.16667 7.50008 9.16667H10.8334C11.0544 9.16667 11.2664 9.25446 11.4227 9.41074C11.5789 9.56702 11.6667 9.77899 11.6667 10C11.6667 10.221 11.5789 10.433 11.4227 10.5893C11.2664 10.7455 11.0544 10.8333 10.8334 10.8333H7.50008C7.27907 10.8333 7.06711 10.7455 6.91083 10.5893C6.75455 10.433 6.66675 10.221 6.66675 10Z",
      fill: "currentColor",
    }),
  });
}
function b4({ className: m }) {
  return o.jsxs("svg", {
    width: "20",
    height: "20",
    className: m,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      o.jsxs("g", {
        opacity: "0.8",
        "clip-path": "url(#clip0_1007_1094)",
        children: [
          o.jsx("path", {
            d: "M5.55556 5.55556C5.7029 5.55556 5.84421 5.49703 5.94839 5.39284C6.05258 5.28865 6.11111 5.14735 6.11111 5V1.66667C6.11111 1.51933 6.05258 1.37802 5.94839 1.27383C5.84421 1.16965 5.7029 1.11111 5.55556 1.11111C5.40821 1.11111 5.26691 1.16965 5.16272 1.27383C5.05853 1.37802 5 1.51933 5 1.66667V5C5 5.14735 5.05853 5.28865 5.16272 5.39284C5.26691 5.49703 5.40821 5.55556 5.55556 5.55556Z",
            fill: "currentColor",
          }),
          o.jsx("path", {
            d: "M14.4445 5.55556C14.5918 5.55556 14.7331 5.49703 14.8373 5.39284C14.9415 5.28865 15 5.14735 15 5V1.66667C15 1.51933 14.9415 1.37802 14.8373 1.27383C14.7331 1.16965 14.5918 1.11111 14.4445 1.11111C14.2971 1.11111 14.1558 1.16965 14.0516 1.27383C13.9474 1.37802 13.8889 1.51933 13.8889 1.66667V5C13.8889 5.14735 13.9474 5.28865 14.0516 5.39284C14.1558 5.49703 14.2971 5.55556 14.4445 5.55556Z",
            fill: "currentColor",
          }),
          o.jsx("path", {
            d: "M17.9168 3.33335H15.6946V5.00001C15.6946 5.32417 15.5658 5.63504 15.3366 5.86425C15.1074 6.09347 14.7965 6.22224 14.4723 6.22224C14.1482 6.22224 13.8373 6.09347 13.6081 5.86425C13.3789 5.63504 13.2501 5.32417 13.2501 5.00001V3.33335H6.77789V5.00001C6.77789 5.32417 6.64912 5.63504 6.41991 5.86425C6.1907 6.09347 5.87983 6.22224 5.55567 6.22224C5.23152 6.22224 4.92064 6.09347 4.69143 5.86425C4.46222 5.63504 4.33345 5.32417 4.33345 5.00001V3.33335H2.11123C1.97902 3.33184 1.84785 3.35687 1.72548 3.40694C1.60311 3.45701 1.49202 3.53111 1.39879 3.62486C1.30556 3.71861 1.23207 3.83011 1.18268 3.95275C1.13329 4.0754 1.10899 4.2067 1.11123 4.3389V16.7722C1.10902 16.9021 1.13242 17.0311 1.18009 17.152C1.22775 17.2728 1.29876 17.383 1.38904 17.4764C1.47932 17.5698 1.58712 17.6445 1.70626 17.6962C1.82541 17.7479 1.95358 17.7756 2.08345 17.7778H17.9168C18.0467 17.7756 18.1748 17.7479 18.294 17.6962C18.4131 17.6445 18.5209 17.5698 18.6112 17.4764C18.7015 17.383 18.7725 17.2728 18.8201 17.152C18.8678 17.0311 18.8912 16.9021 18.889 16.7722V4.3389C18.8912 4.20903 18.8678 4.08 18.8201 3.95918C18.7725 3.83836 18.7015 3.72811 18.6112 3.63473C18.5209 3.54135 18.4131 3.46667 18.294 3.41496C18.1748 3.36325 18.0467 3.33552 17.9168 3.33335ZM14.4112 9.21112L9.03901 14.5833L6.11123 11.6333C5.98152 11.4907 5.91126 11.3038 5.91483 11.1111C5.91841 10.9183 5.99555 10.7342 6.13046 10.5964C6.26538 10.4586 6.44785 10.3777 6.64051 10.3701C6.83317 10.3625 7.02145 10.4289 7.16678 10.5556L9.04456 12.4333L13.3335 8.14446C13.4039 8.07405 13.4874 8.01821 13.5794 7.98011C13.6714 7.942 13.77 7.92239 13.8696 7.92239C13.9691 7.92239 14.0677 7.942 14.1597 7.98011C14.2517 8.01821 14.3353 8.07405 14.4057 8.14446C14.4761 8.21486 14.5319 8.29844 14.57 8.39043C14.6081 8.48241 14.6277 8.581 14.6277 8.68057C14.6277 8.78013 14.6081 8.87872 14.57 8.97071C14.5319 9.0627 14.4761 9.14628 14.4057 9.21668L14.4112 9.21112Z",
            fill: "currentColor",
          }),
        ],
      }),
      o.jsx("defs", {
        children: o.jsx("clipPath", {
          id: "clip0_1007_1094",
          children: o.jsx("rect", { width: "20", height: "20", fill: "white" }),
        }),
      }),
    ],
  });
}
function p4({ className: m }) {
  return o.jsx("svg", {
    width: "20",
    height: "20",
    className: m,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsxs("g", {
      opacity: "0.8",
      children: [
        o.jsx("path", {
          d: "M15.0001 6.66667C15.0001 7.10869 14.8245 7.53262 14.5119 7.84518C14.1994 8.15774 13.7754 8.33333 13.3334 8.33333C12.8914 8.33333 12.4675 8.15774 12.1549 7.84518C11.8423 7.53262 11.6667 7.10869 11.6667 6.66667C11.6667 6.22464 11.8423 5.80072 12.1549 5.48816C12.4675 5.17559 12.8914 5 13.3334 5C13.7754 5 14.1994 5.17559 14.5119 5.48816C14.8245 5.80072 15.0001 6.22464 15.0001 6.66667Z",
          fill: "currentColor",
        }),
        o.jsx("path", {
          "fill-rule": "evenodd",
          "clip-rule": "evenodd",
          d: "M9.95258 1.04167H10.0476C11.9717 1.04167 13.4792 1.04167 14.6559 1.2C15.8592 1.36167 16.8092 1.7 17.5551 2.445C18.3009 3.19083 18.6384 4.14083 18.8001 5.345C18.9584 6.52083 18.9584 8.02833 18.9584 9.9525V10.0258C18.9584 11.6167 18.9584 12.9183 18.8717 13.9783C18.7851 15.045 18.6076 15.9342 18.2092 16.6742C18.0348 16.9997 17.8167 17.2933 17.5551 17.555C16.8092 18.3008 15.8592 18.6383 14.6551 18.8C13.4792 18.9583 11.9717 18.9583 10.0476 18.9583H9.95258C8.02841 18.9583 6.52091 18.9583 5.34425 18.8C4.14091 18.6383 3.19091 18.3 2.44508 17.555C1.78425 16.8942 1.44258 16.0717 1.26175 15.05C1.08258 14.0475 1.05008 12.8 1.04341 11.2517C1.0423 10.8572 1.04175 10.44 1.04175 10V9.95167C1.04175 8.0275 1.04175 6.52 1.20008 5.34333C1.36175 4.14 1.70008 3.19 2.44508 2.44417C3.19091 1.69833 4.14091 1.36083 5.34508 1.19917C6.52091 1.04083 8.02841 1.04083 9.95258 1.04083M5.51091 2.4375C4.44591 2.58083 3.80341 2.85417 3.32925 3.32833C2.85425 3.80333 2.58175 4.445 2.43841 5.51083C2.29341 6.59417 2.29175 8.0175 2.29175 9.99917V10.7025L3.12591 9.9725C3.49181 9.65221 3.96577 9.48297 4.45178 9.49906C4.93779 9.51515 5.39951 9.71537 5.74341 10.0592L9.31841 13.6342C9.59584 13.9115 9.96221 14.0821 10.353 14.116C10.7439 14.1498 11.1341 14.0447 11.4551 13.8192L11.7034 13.6442C12.1665 13.3188 12.7263 13.1601 13.2912 13.1942C13.8561 13.2283 14.3928 13.453 14.8134 13.8317L17.1717 15.9542C17.4101 15.4558 17.5509 14.8008 17.6259 13.8767C17.7076 12.8725 17.7084 11.6208 17.7084 9.99917C17.7084 8.0175 17.7067 6.59417 17.5617 5.51083C17.4184 4.445 17.1451 3.8025 16.6709 3.3275C16.1959 2.85333 15.5542 2.58083 14.4884 2.4375C13.4051 2.2925 11.9817 2.29083 10.0001 2.29083C8.01841 2.29083 6.59425 2.2925 5.51091 2.4375Z",
          fill: "currentColor",
        }),
      ],
    }),
  });
}
function S4({ className: m }) {
  return o.jsx("svg", {
    width: "20",
    height: "20",
    className: m,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("g", {
      opacity: "0.8",
      children: o.jsx("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M6.66675 4.16666H13.3334C15.6901 4.16666 16.8692 4.16666 17.6009 4.89916C18.3334 5.63082 18.3334 6.80999 18.3334 9.16666V10.8333C18.3334 13.19 18.3334 14.3692 17.6009 15.1008C16.8692 15.8333 15.6901 15.8333 13.3334 15.8333H6.66675C4.31008 15.8333 3.13091 15.8333 2.39925 15.1008C1.66675 14.3692 1.66675 13.19 1.66675 10.8333V9.16666C1.66675 6.80999 1.66675 5.63082 2.39925 4.89916C3.13091 4.16666 4.31008 4.16666 6.66675 4.16666ZM5.00008 8.33332C5.2211 8.33332 5.43306 8.24553 5.58934 8.08925C5.74562 7.93296 5.83341 7.721 5.83341 7.49999C5.83341 7.27898 5.74562 7.06701 5.58934 6.91073C5.43306 6.75445 5.2211 6.66666 5.00008 6.66666C4.77907 6.66666 4.56711 6.75445 4.41083 6.91073C4.25455 7.06701 4.16675 7.27898 4.16675 7.49999C4.16675 7.721 4.25455 7.93296 4.41083 8.08925C4.56711 8.24553 4.77907 8.33332 5.00008 8.33332ZM5.00008 10.8333C5.2211 10.8333 5.43306 10.7455 5.58934 10.5892C5.74562 10.433 5.83341 10.221 5.83341 9.99999C5.83341 9.77898 5.74562 9.56701 5.58934 9.41073C5.43306 9.25445 5.2211 9.16666 5.00008 9.16666C4.77907 9.16666 4.56711 9.25445 4.41083 9.41073C4.25455 9.56701 4.16675 9.77898 4.16675 9.99999C4.16675 10.221 4.25455 10.433 4.41083 10.5892C4.56711 10.7455 4.77907 10.8333 5.00008 10.8333ZM7.50008 10.8333C7.7211 10.8333 7.93306 10.7455 8.08934 10.5892C8.24562 10.433 8.33341 10.221 8.33341 9.99999C8.33341 9.77898 8.24562 9.56701 8.08934 9.41073C7.93306 9.25445 7.7211 9.16666 7.50008 9.16666C7.27907 9.16666 7.06711 9.25445 6.91083 9.41073C6.75455 9.56701 6.66675 9.77898 6.66675 9.99999C6.66675 10.221 6.75455 10.433 6.91083 10.5892C7.06711 10.7455 7.27907 10.8333 7.50008 10.8333ZM7.50008 8.33332C7.7211 8.33332 7.93306 8.24553 8.08934 8.08925C8.24562 7.93296 8.33341 7.721 8.33341 7.49999C8.33341 7.27898 8.24562 7.06701 8.08934 6.91073C7.93306 6.75445 7.7211 6.66666 7.50008 6.66666C7.27907 6.66666 7.06711 6.75445 6.91083 6.91073C6.75455 7.06701 6.66675 7.27898 6.66675 7.49999C6.66675 7.721 6.75455 7.93296 6.91083 8.08925C7.06711 8.24553 7.27907 8.33332 7.50008 8.33332ZM10.0001 8.33332C10.2211 8.33332 10.4331 8.24553 10.5893 8.08925C10.7456 7.93296 10.8334 7.721 10.8334 7.49999C10.8334 7.27898 10.7456 7.06701 10.5893 6.91073C10.4331 6.75445 10.2211 6.66666 10.0001 6.66666C9.77907 6.66666 9.56711 6.75445 9.41083 6.91073C9.25455 7.06701 9.16675 7.27898 9.16675 7.49999C9.16675 7.721 9.25455 7.93296 9.41083 8.08925C9.56711 8.24553 9.77907 8.33332 10.0001 8.33332ZM10.0001 10.8333C10.2211 10.8333 10.4331 10.7455 10.5893 10.5892C10.7456 10.433 10.8334 10.221 10.8334 9.99999C10.8334 9.77898 10.7456 9.56701 10.5893 9.41073C10.4331 9.25445 10.2211 9.16666 10.0001 9.16666C9.77907 9.16666 9.56711 9.25445 9.41083 9.41073C9.25455 9.56701 9.16675 9.77898 9.16675 9.99999C9.16675 10.221 9.25455 10.433 9.41083 10.5892C9.56711 10.7455 9.77907 10.8333 10.0001 10.8333ZM12.5001 8.33332C12.7211 8.33332 12.9331 8.24553 13.0893 8.08925C13.2456 7.93296 13.3334 7.721 13.3334 7.49999C13.3334 7.27898 13.2456 7.06701 13.0893 6.91073C12.9331 6.75445 12.7211 6.66666 12.5001 6.66666C12.2791 6.66666 12.0671 6.75445 11.9108 6.91073C11.7545 7.06701 11.6667 7.27898 11.6667 7.49999C11.6667 7.721 11.7545 7.93296 11.9108 8.08925C12.0671 8.24553 12.2791 8.33332 12.5001 8.33332ZM12.5001 10.8333C12.7211 10.8333 12.9331 10.7455 13.0893 10.5892C13.2456 10.433 13.3334 10.221 13.3334 9.99999C13.3334 9.77898 13.2456 9.56701 13.0893 9.41073C12.9331 9.25445 12.7211 9.16666 12.5001 9.16666C12.2791 9.16666 12.0671 9.25445 11.9108 9.41073C11.7545 9.56701 11.6667 9.77898 11.6667 9.99999C11.6667 10.221 11.7545 10.433 11.9108 10.5892C12.0671 10.7455 12.2791 10.8333 12.5001 10.8333ZM15.0001 8.33332C15.2211 8.33332 15.4331 8.24553 15.5893 8.08925C15.7456 7.93296 15.8334 7.721 15.8334 7.49999C15.8334 7.27898 15.7456 7.06701 15.5893 6.91073C15.4331 6.75445 15.2211 6.66666 15.0001 6.66666C14.7791 6.66666 14.5671 6.75445 14.4108 6.91073C14.2545 7.06701 14.1667 7.27898 14.1667 7.49999C14.1667 7.721 14.2545 7.93296 14.4108 8.08925C14.5671 8.24553 14.7791 8.33332 15.0001 8.33332ZM15.0001 10.8333C15.2211 10.8333 15.4331 10.7455 15.5893 10.5892C15.7456 10.433 15.8334 10.221 15.8334 9.99999C15.8334 9.77898 15.7456 9.56701 15.5893 9.41073C15.4331 9.25445 15.2211 9.16666 15.0001 9.16666C14.7791 9.16666 14.5671 9.25445 14.4108 9.41073C14.2545 9.56701 14.1667 9.77898 14.1667 9.99999C14.1667 10.221 14.2545 10.433 14.4108 10.5892C14.5671 10.7455 14.7791 10.8333 15.0001 10.8333ZM14.7917 13.3333C14.7917 13.4991 14.7259 13.6581 14.6087 13.7753C14.4915 13.8925 14.3325 13.9583 14.1667 13.9583H5.83341C5.66765 13.9583 5.50868 13.8925 5.39147 13.7753C5.27426 13.6581 5.20841 13.4991 5.20841 13.3333C5.20841 13.1676 5.27426 13.0086 5.39147 12.8914C5.50868 12.7742 5.66765 12.7083 5.83341 12.7083H14.1667C14.3325 12.7083 14.4915 12.7742 14.6087 12.8914C14.7259 13.0086 14.7917 13.1676 14.7917 13.3333Z",
        fill: "currentColor",
      }),
    }),
  });
}
function x4({ rgb: m, news: Y }) {
  return o.jsx("div", {
    className: "w-full max-h-full flex flex-col gap-[10px] pr-[10px]",
    children: Y?.map((U, v) =>
      o.jsxs(
        "div",
        {
          className:
            "news-card flex flex-col gap-[14px] px-[10px] py-[14px] rounded-lg",
          style: {
            "--news-rgb": `${m.r}, ${m.g}, ${m.b}`,
            backdropFilter: "blur(20px)",
          },
          children: [
            o.jsx("img", {
              className: "w-auto h-[200px] object-cover rounded-lg",
              src: `../../assets/news/${U.image}`,
            }),
            o.jsxs("div", {
              className: "flex items-center justify-between",
              children: [
                o.jsx("p", {
                  className: "font-[500] text-[16px]",
                  children: U.title,
                }),
                o.jsx("p", {
                  className: "font-[500] text-[16px]",
                  children: U.date,
                }),
              ],
            }),
            o.jsx("p", {
              className: "text-[14px] font-[400] text-[#AFAFAF]",
              children: U.description,
            }),
          ],
        },
        v,
      ),
    ),
  });
}
function E4({ rgb: m, events: Y }) {
  return o.jsx("div", {
    className: "w-full max-h-full flex flex-col gap-[10px] pr-[10px]",
    children: Y?.map((U, v) =>
      o.jsxs(
        "div",
        {
          className:
            "events-card flex flex-col gap-[14px] px-[10px] py-[14px] rounded-lg",
          style: {
            "--events-rgb": `${m.r}, ${m.g}, ${m.b}`,
            backdropFilter: "blur(20px)",
          },
          children: [
            o.jsx("img", {
              className: "w-full h-[20vh] object-cover rounded-lg",
              src: `../../assets/events/${U.image}`,
            }),
            o.jsxs("div", {
              className: "flex items-center justify-between",
              children: [
                o.jsx("p", {
                  className: "font-[500] text-[16px]",
                  children: U.title,
                }),
                o.jsx("p", {
                  className: "font-[500] text-[16px]",
                  children: U.date,
                }),
              ],
            }),
            o.jsx("p", {
              className: "text-[14px] font-[400] text-[#AFAFAF]",
              children: U.description,
            }),
          ],
        },
        v,
      ),
    ),
  });
}
var z4 = L3();
function T4({ className: m }) {
  return o.jsx("svg", {
    width: "30",
    height: "30",
    className: m,
    viewBox: "0 0 30 30",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M6.5625 21.4752L8.5248 23.4375L15 16.9623L21.4752 23.4375L23.4375 21.4752L16.9623 15L23.4375 8.5248L21.4752 6.5625L15 13.0377L8.5248 6.5625L6.5625 8.5248L13.0377 15L6.5625 21.4752Z",
      fill: "currentColor",
    }),
  });
}
function A4({ rgb: m, gallery: Y, viewImage: U }) {
  const [v, H] = il.useState(null);
  return (
    il.useEffect(() => {
      const L = (J) => {
        J.key === "Escape" && H(null);
      };
      return (
        window.addEventListener("keydown", L),
        () => window.removeEventListener("keydown", L)
      );
    }, []),
    o.jsxs(o.Fragment, {
      children: [
        o.jsx("div", {
          className: "w-full max-h-full flex flex-col gap-[10px] pr-[10px]",
          children: Y?.map((L, J) => {
            const ml = `../../assets/gallery/${L.image}`;
            return o.jsxs(
              "div",
              {
                onClick: () => H(ml),
                className:
                  "flex flex-col gap-4 group rounded-lg cursor-pointer duration-300 border-2 border-[#AFAFAF80] hover:border-[#AFAFAF]",
                style: {
                  backgroundColor: `rgba(${m.r}, ${m.g}, ${m.b}, 0.05)`,
                  backdropFilter: "blur(20px)",
                },
                children: [
                  o.jsx("div", {
                    className:
                      "hidden group group-hover:block absolute top-[20px] right-[20px] bg-[#F0F7FA0D] border border-[#F0F7FA1A] px-[12px] py-[10px] rounded-full text-[#F0F7FAcc] font-[500] text-[16px]",
                    style: { backdropFilter: "blur(20px)" },
                    children: U,
                  }),
                  o.jsx("img", {
                    className: "w-full h-[250px] rounded-lg object-cover",
                    src: ml,
                    alt: "Gallery item preview",
                  }),
                ],
              },
              J,
            );
          }),
        }),
        v &&
          z4.createPortal(
            o.jsx("div", {
              className:
                "fixed inset-0 z-[9999] flex items-center justify-center",
              style: { backdropFilter: "blur(20px)" },
              onClick: () => H(null),
              children: o.jsxs("div", {
                className: "relative group",
                onClick: (L) => L.stopPropagation(),
                children: [
                  o.jsx("img", {
                    src: v,
                    alt: "Opened gallery item",
                    className:
                      "w-[80vw] h-auto object-contain rounded-lg cursor-default border-2 border-[#AFAFAF80]",
                  }),
                  o.jsx("div", {
                    className:
                      "absolute top-4 right-4 flex items-center justify-center gap-3",
                    style: { backdropFilter: "blur(20px)" },
                    children: o.jsx("button", {
                      onClick: () => H(null),
                      className:
                        "hover:text-[#0E0E0E] text-[#FD4444] p-3 rounded-full bg-[#FD444408] duration-300 hover:bg-[#FD4444] cursor-pointer flex items-center justify-center border border-[#FD44441A]",
                      style: { backdropFilter: "blur(20px)" },
                      children: o.jsx(T4, { className: "" }),
                    }),
                  }),
                ],
              }),
            }),
            document.body,
          ),
      ],
    })
  );
}
function M4({ rgb: m, keybinds: Y }) {
  return o.jsx("div", {
    className: "w-full max-h-full flex flex-col pr-[10px] min-h-[60vh]",
    children: o.jsx("div", {
      className: "flex flex-col items-center justify-center w-full gap-[8px]",
      style: {},
      children: Y?.map((U, v) =>
        o.jsxs(
          "div",
          {
            className:
              "keybind-row flex items-center justify-center rounded-lg gap-[10px] w-full",
            style: { "--accent-rgb": `${m.r}, ${m.g}, ${m.b}` },
            children: [
              o.jsx("div", {
                className:
                  "font-medium text-[16px] px-8 py-3 border rounded-full",
                style: {
                  border: `1px solid rgba(${m.r}, ${m.g}, ${m.b}, 0.10)`,
                  backgroundColor: `rgba(${m.r}, ${m.g}, ${m.b}, 0.05)`,
                  backdropFilter: "blur(20px)",
                },
                children: U.key,
              }),
              o.jsx("div", {
                className:
                  "font-medium px-6 py-3 border rounded-full w-full text-[16px]",
                style: {
                  border: `1px solid rgba(${m.r}, ${m.g}, ${m.b}, 0.10)`,
                  backgroundColor: `rgba(${m.r}, ${m.g}, ${m.b}, 0.05)`,
                  backdropFilter: "blur(20px)",
                  color: `rgba(${m.r}, ${m.g}, ${m.b}, 0.8)`,
                },
                children: U.action,
              }),
            ],
          },
          `${U.key}-${v}`,
        ),
      ),
    }),
  });
}
function j4({ className: m }) {
  return o.jsx("svg", {
    width: "16",
    height: "16",
    className: m,
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M3 1.5C2.86739 1.5 2.74021 1.55268 2.64645 1.64645C2.55268 1.74021 2.5 1.86739 2.5 2V14C2.5 14.1326 2.55268 14.2598 2.64645 14.3536C2.74021 14.4473 2.86739 14.5 3 14.5C3.13261 14.5 3.25979 14.4473 3.35355 14.3536C3.44732 14.2598 3.5 14.1326 3.5 14V2C3.5 1.86739 3.44732 1.74021 3.35355 1.64645C3.25979 1.55268 3.13261 1.5 3 1.5ZM13.5 3.38667C13.5 2.40867 12.3687 1.86467 11.6047 2.476L5.838 7.08933C5.70138 7.19863 5.59109 7.33726 5.5153 7.49496C5.43951 7.65265 5.40016 7.82537 5.40016 8.00033C5.40016 8.17529 5.43951 8.34802 5.5153 8.50571C5.59109 8.6634 5.70138 8.80203 5.838 8.91133L11.6047 13.524C12.3687 14.1353 13.5 13.5907 13.5 12.6127V3.38667Z",
      fill: "currentColor",
    }),
  });
}
function _4({ className: m }) {
  return o.jsx("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    className: m,
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M13 1.5C13.1326 1.5 13.2598 1.55268 13.3536 1.64645C13.4473 1.74021 13.5 1.86739 13.5 2V14C13.5 14.1326 13.4473 14.2598 13.3536 14.3536C13.2598 14.4473 13.1326 14.5 13 14.5C12.8674 14.5 12.7402 14.4473 12.6464 14.3536C12.5527 14.2598 12.5 14.1326 12.5 14V2C12.5 1.86739 12.5527 1.74021 12.6464 1.64645C12.7402 1.55268 12.8674 1.5 13 1.5ZM2.5 3.38667C2.5 2.40867 3.63133 1.86467 4.39533 2.476L10.162 7.08933C10.2986 7.19863 10.4089 7.33726 10.4847 7.49496C10.5605 7.65265 10.5998 7.82537 10.5998 8.00033C10.5998 8.17529 10.5605 8.34802 10.4847 8.50571C10.4089 8.6634 10.2986 8.80203 10.162 8.91133L4.39533 13.524C3.63133 14.1353 2.5 13.5907 2.5 12.6127V3.38667Z",
      fill: "currentColor",
    }),
  });
}
function N4({ className: m }) {
  return o.jsxs("svg", {
    width: "16",
    height: "16",
    className: m,
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      o.jsx("path", {
        d: "M8.66659 4.02467C8.66659 2.87534 7.34792 2.24801 6.47992 2.98334L3.75859 5.28867H2.66659C1.92992 5.28867 1.33325 5.89534 1.33325 6.64467V9.35534C1.33325 10.104 1.92992 10.7113 2.66659 10.7113H3.75859L6.47992 13.0167C7.34792 13.7527 8.66659 13.1247 8.66659 11.9753V4.02467Z",
        fill: "currentColor",
      }),
      o.jsx("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M9.85736 5.10535C9.91818 5.04204 9.99102 4.99151 10.0716 4.95671C10.1522 4.92191 10.2389 4.90354 10.3267 4.90267C10.4145 4.9018 10.5016 4.91845 10.5829 4.95165C10.6641 4.98485 10.738 5.03393 10.8 5.09601C11.1815 5.47716 11.4838 5.92992 11.6898 6.42828C11.8957 6.92664 12.0011 7.46078 12 8.00001C12 9.10801 11.5634 10.1133 10.8567 10.8467C10.7959 10.91 10.723 10.9605 10.6424 10.9953C10.5618 11.0301 10.4751 11.0485 10.3873 11.0494C10.2995 11.0502 10.2125 11.0336 10.1312 11.0004C10.0499 10.9672 9.97609 10.9181 9.91402 10.856C9.78795 10.729 9.71643 10.5578 9.71468 10.3789C9.71294 10.2 9.78111 10.0274 9.90469 9.89801C10.3947 9.3878 10.6679 8.70745 10.6667 8.00001C10.6672 7.64056 10.5968 7.28454 10.4595 6.95233C10.3222 6.62013 10.1208 6.31826 9.86669 6.06401C9.74042 5.937 9.66877 5.76567 9.66702 5.58658C9.66528 5.40748 9.73358 5.2348 9.85736 5.10535Z",
        fill: "currentColor",
      }),
      o.jsx("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M11.7712 3.20734C11.8326 3.14465 11.9059 3.09485 11.9869 3.06085C12.0678 3.02685 12.1547 3.00934 12.2425 3.00934C12.3303 3.00934 12.4172 3.02685 12.4981 3.06085C12.579 3.09485 12.6524 3.14465 12.7138 3.20734C13.9697 4.4859 14.6713 6.20781 14.6665 8C14.6665 9.87134 13.9198 11.5667 12.7138 12.7927C12.6524 12.8554 12.579 12.9052 12.4981 12.9392C12.4172 12.9732 12.3303 12.9907 12.2425 12.9907C12.1547 12.9907 12.0678 12.9732 11.9869 12.9392C11.9059 12.9052 11.8326 12.8554 11.7712 12.7927C11.6461 12.6644 11.5762 12.4924 11.5762 12.3133C11.5762 12.1342 11.6461 11.9622 11.7712 11.834C12.7762 10.8114 13.3374 9.43378 13.3332 8C13.3374 6.56623 12.7762 5.1886 11.7712 4.166C11.6461 4.03777 11.5762 3.86576 11.5762 3.68667C11.5762 3.50758 11.6461 3.33557 11.7712 3.20734Z",
        fill: "currentColor",
      }),
    ],
  });
}
function Z3({ className: m }) {
  return o.jsx("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    className: m,
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M12.5001 15C12.2767 15 12.082 14.9169 11.9159 14.7508C11.7498 14.5847 11.6667 14.39 11.6667 14.1667V5.83333C11.6667 5.61 11.7498 5.41528 11.9159 5.24917C12.082 5.08306 12.2767 5 12.5001 5H13.7501C13.9734 5 14.1681 5.08306 14.3343 5.24917C14.5004 5.41528 14.5834 5.61 14.5834 5.83333V14.1667C14.5834 14.39 14.5004 14.5847 14.3343 14.7508C14.1681 14.9169 13.9734 15 13.7501 15H12.5001ZM6.25008 15C6.02675 15 5.83203 14.9169 5.66591 14.7508C5.4998 14.5847 5.41675 14.39 5.41675 14.1667V5.83333C5.41675 5.61 5.4998 5.41528 5.66591 5.24917C5.83203 5.08306 6.02675 5 6.25008 5H7.50008C7.72342 5 7.91814 5.08306 8.08425 5.24917C8.25036 5.41528 8.33342 5.61 8.33342 5.83333V14.1667C8.33342 14.39 8.25036 14.5847 8.08425 14.7508C7.91814 14.9169 7.72342 15 7.50008 15H6.25008Z",
      fill: "#0E0E0E",
    }),
  });
}
function Y3({ className: m }) {
  return o.jsx("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    className: m,
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: o.jsx("path", {
      d: "M6.66675 14.3125V5.68749C6.66675 5.45138 6.75008 5.25333 6.91675 5.09333C7.08341 4.93333 7.27786 4.8536 7.50008 4.85416C7.56953 4.85416 7.64258 4.86444 7.71925 4.88499C7.79591 4.90555 7.86869 4.93694 7.93758 4.97916L14.7292 9.29166C14.8542 9.37499 14.9481 9.47916 15.0109 9.60416C15.0737 9.72916 15.1048 9.8611 15.1042 9.99999C15.1037 10.1389 15.0726 10.2708 15.0109 10.3958C14.9493 10.5208 14.8554 10.625 14.7292 10.7083L7.93758 15.0208C7.86814 15.0625 7.79536 15.0939 7.71925 15.115C7.64314 15.1361 7.57008 15.1464 7.50008 15.1458C7.27786 15.1458 7.08341 15.0658 6.91675 14.9058C6.75008 14.7458 6.66675 14.548 6.66675 14.3125Z",
      fill: "#0E0E0E",
    }),
  });
}
function O4({ className: m }) {
  return o.jsxs("svg", {
    width: "20",
    height: "20",
    className: m,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      o.jsx("g", {
        "clip-path": "url(#clip0_1086_1362)",
        children: o.jsx("path", {
          "fill-rule": "evenodd",
          "clip-rule": "evenodd",
          d: "M10.589 6.91083C10.4328 6.75461 10.2208 6.66684 9.99988 6.66684C9.77891 6.66684 9.56699 6.75461 9.41071 6.91083L4.69655 11.625C4.61695 11.7019 4.55347 11.7938 4.50979 11.8955C4.46612 11.9972 4.44313 12.1065 4.44217 12.2172C4.44121 12.3278 4.46229 12.4375 4.50419 12.54C4.5461 12.6424 4.60797 12.7354 4.68622 12.8137C4.76446 12.8919 4.8575 12.9538 4.95992 12.9957C5.06233 13.0376 5.17206 13.0587 5.28271 13.0577C5.39336 13.0567 5.50271 13.0338 5.60438 12.9901C5.70605 12.9464 5.79801 12.8829 5.87488 12.8033L9.99988 8.67833L14.1249 12.8033C14.282 12.9551 14.4925 13.0391 14.711 13.0372C14.9295 13.0353 15.1386 12.9477 15.2931 12.7932C15.4476 12.6387 15.5352 12.4297 15.5371 12.2112C15.539 11.9927 15.455 11.7822 15.3032 11.625L10.589 6.91083Z",
          fill: "currentColor",
        }),
      }),
      o.jsx("defs", {
        children: o.jsx("clipPath", {
          id: "clip0_1086_1362",
          children: o.jsx("rect", {
            width: "20",
            height: "20",
            fill: "white",
            transform: "matrix(1 0 0 -1 0 20)",
          }),
        }),
      }),
    ],
  });
}
function D4({ className: m }) {
  return o.jsxs("svg", {
    width: "20",
    height: "20",
    className: m,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      o.jsx("g", {
        "clip-path": "url(#clip0_1086_1417)",
        children: o.jsx("path", {
          "fill-rule": "evenodd",
          "clip-rule": "evenodd",
          d: "M10.589 13.0892C10.4328 13.2454 10.2208 13.3332 9.99988 13.3332C9.77891 13.3332 9.56699 13.2454 9.41071 13.0892L4.69655 8.375C4.61695 8.29813 4.55347 8.20617 4.50979 8.1045C4.46612 8.00283 4.44313 7.89348 4.44217 7.78284C4.44121 7.67219 4.46229 7.56245 4.50419 7.46004C4.5461 7.35763 4.60797 7.26458 4.68622 7.18634C4.76446 7.10809 4.8575 7.04622 4.95992 7.00432C5.06233 6.96242 5.17206 6.94133 5.28271 6.94229C5.39336 6.94325 5.50271 6.96624 5.60438 7.00992C5.70605 7.05359 5.79801 7.11708 5.87488 7.19667L9.99988 11.3217L14.1249 7.19667C14.282 7.04487 14.4925 6.96087 14.711 6.96277C14.9295 6.96467 15.1386 7.05231 15.2931 7.20682C15.4476 7.36133 15.5352 7.57034 15.5371 7.78883C15.539 8.00733 15.455 8.21783 15.3032 8.375L10.589 13.0892Z",
          fill: "currentColor",
        }),
      }),
      o.jsx("defs", {
        children: o.jsx("clipPath", {
          id: "clip0_1086_1417",
          children: o.jsx("rect", { width: "20", height: "20", fill: "white" }),
        }),
      }),
    ],
  });
}
function U4() {
  const [m, Y] = il.useState(Nc),
    [U, v] = il.useState(0),
    [H, L] = il.useState(!1),
    [J, ml] = il.useState("news"),
    [N, T] = il.useState(null),
    [I, B] = il.useState({}),
    [tl, wl] = il.useState(!1),
    [Kl, Nl] = il.useState(!1),
    Wl = il.useRef(null),
    [pl, St] = il.useState(0),
    [Ol, gl] = il.useState(!1),
    [et, Hl] = il.useState(0),
    [K, Yl] = il.useState(0),
    at = Math.min(Math.max(m?.audio?.defaultVolume ?? 0.6, 0), 1),
    [kl, Fl] = il.useState(at),
    Tl = il.useRef(at > 0 ? at : 0.6),
    Dt = m?.audio?.autoplay ?? !0,
    Jl = il.useRef(!1),
    rt = il.useRef(Date.now().toString()),
    b = il.useRef(null),
    M = m?.color ?? "#abfe08",
    p = o4(M) ?? { r: 171, g: 254, b: 8 },
    el = "../assets",
    cl = (j) => {
      const Z = j.includes("?") ? "&" : "?";
      return `${j}${Z}v=${rt.current}`;
    },
    d =
      "radial-gradient(64.4% 114.49% at 50% 50%, rgba(14, 14, 14, 0.50) 0%, #0E0E0E 100%)",
    z = `0 0 40px 0 rgba(${p.r}, ${p.g}, ${p.b}, 0.60)`,
    A = m?.songs ?? [],
    _ = A[pl],
    G = (j) =>
      j
        ? j.startsWith("http://") || j.startsWith("https://")
          ? j
          : `${el}/songs/${j}`
        : "",
    w = (j) =>
      j
        ? j.startsWith("http://") || j.startsWith("https://")
          ? j
          : `${el}/songs/${j}`
        : "",
    ll = (j) => {
      if (!j || !Number.isFinite(j)) return "0:00";
      const Z = Math.round(j),
        Bl = Math.floor(Z / 60),
        Dl = Z % 60;
      return `${Bl}:${Dl.toString().padStart(2, "0")}`;
    },
    Rl = (j) => {
      if (!Number.isFinite(j)) return 0;
      const Z = j > 1 ? j / 100 : j;
      return Math.min(Math.max(Z, 0), 1);
    },
    Cl = (j, Z, Bl) => {
      const Dl = Bl > Z ? Bl : Z + 1,
        mt = ((Math.min(Math.max(j, Z), Dl) - Z) / (Dl - Z)) * 100;
      return `linear-gradient(90deg, ${M} ${mt}%, rgba(${p.r},${p.g},${p.b},0.18) ${mt}%)`;
    },
    fe =
      m?.background?.type === "image" && m?.background?.file
        ? `url(${cl(`${el}/background/${m.background.file}`)})`
        : void 0,
    He = m?.background?.type === "video",
    Re =
      He && m?.background?.file
        ? cl(`${el}/background/${m.background.file}`)
        : void 0;
  (il.useEffect(() => {
    let j = !0;
    return (
      s4().then((Z) => {
        j && Y(Z);
      }),
      () => {
        j = !1;
      }
    );
  }, []),
    il.useEffect(() => {
      const j = Math.min(Math.max(m?.audio?.defaultVolume ?? 0.6, 0), 1);
      (Fl(j), j > 0 && (Tl.current = j));
    }, [m?.audio?.defaultVolume]),
    il.useEffect(() => {
      T(window?.nuiHandoverData ? window.nuiHandoverData : null);
    }, []),
    il.useEffect(() => {
      A.length && pl > A.length - 1 && St(0);
    }, [A, pl]),
    il.useEffect(() => {
      let j = !1;
      return (
        (async () => {
          const Bl = await Promise.all(
            A.map(
              (ut) =>
                new Promise((mt) => {
                  const qt = w(ut.file);
                  if (!qt) return mt([ut.title, "0:00"]);
                  const Zt = new Audio(qt),
                    se = () => {
                      const Ja = ll(Zt.duration);
                      (Ka(), mt([ut.title, Ja]));
                    },
                    wu = () => {
                      (Ka(), mt([ut.title, "0:00"]));
                    },
                    Ka = () => {
                      (Zt.removeEventListener("loadedmetadata", se),
                        Zt.removeEventListener("error", wu));
                    };
                  (Zt.addEventListener("loadedmetadata", se),
                    Zt.addEventListener("error", wu));
                }),
            ),
          );
          if (j) return;
          const Dl = {};
          for (const [ut, mt] of Bl) Dl[ut] = mt;
          B(Dl);
        })(),
        () => {
          j = !0;
        }
      );
    }, [A]),
    il.useEffect(() => {
      const j = b.current;
      if (!j || !_?.file) return;
      const Z = w(_.file);
      if (Z)
        if (
          (j.src !== Z && (j.src = Z),
          (j.volume = kl),
          (j.loop = !1),
          Hl(0),
          Yl(0),
          j.load(),
          Dt)
        ) {
          const Bl = j.play();
          Bl && typeof Bl.then == "function"
            ? Bl.then(() => {
                ((Jl.current = !1), gl(!0));
              }).catch(() => {
                ((Jl.current = !0), gl(!1));
              })
            : ((Jl.current = !1), gl(!0));
        } else gl(!1);
    }, [pl, _?.file]),
    il.useEffect(() => {
      if (!Dt) return;
      const j = () => {
          const Bl = b.current;
          if (!Bl || !Jl.current) return;
          const Dl = Bl.play();
          Dl && typeof Dl.then == "function"
            ? Dl.then(() => {
                ((Jl.current = !1), gl(!0));
              }).catch(() => {})
            : ((Jl.current = !1), gl(!0));
        },
        Z = () => j();
      return (
        window.addEventListener("pointerdown", Z),
        window.addEventListener("keydown", Z),
        () => {
          (window.removeEventListener("pointerdown", Z),
            window.removeEventListener("keydown", Z));
        }
      );
    }, [Dt]),
    il.useEffect(() => {
      const j = b.current;
      j && (j.volume = kl);
    }, [kl]),
    il.useEffect(() => {
      const j = b.current;
      if (!j) return;
      const Z = () => Hl(j.currentTime || 0),
        Bl = () => Yl(j.duration || 0),
        Dl = () => {
          (gl(!1), A.length && St((ut) => (ut + 1) % A.length));
        };
      return (
        j.addEventListener("timeupdate", Z),
        j.addEventListener("loadedmetadata", Bl),
        j.addEventListener("ended", Dl),
        () => {
          (j.removeEventListener("timeupdate", Z),
            j.removeEventListener("loadedmetadata", Bl),
            j.removeEventListener("ended", Dl));
        }
      );
    }, [pl, A.length]),
    il.useEffect(() => {
      const j = (Z) => {
        Z.data.eventName === "loadProgress" &&
          v(Rl(Number(Z.data.loadFraction)));
      };
      return (
        window.addEventListener("message", j),
        () => window.removeEventListener("message", j)
      );
    }, []));
  const Lu = () => {
      L(!0);
    },
    Qt = () => {
      L(!1);
    },
    Xa = () => {
      const j = b.current;
      if (j)
        if (j.paused) {
          const Z = j.play();
          Z && typeof Z.then == "function"
            ? Z.then(() => gl(!0)).catch(() => gl(!1))
            : gl(!0);
        } else (j.pause(), gl(!1));
    },
    Be = (j) => {
      if (!A.length) return;
      const Z = (j + A.length) % A.length;
      St(Z);
    },
    i1 = () => {
      A.length && Be(pl - 1);
    },
    Gu = () => {
      A.length && Be(pl + 1);
    },
    Qa = (j) => {
      const Z = b.current;
      !Z || !Number.isFinite(j) || ((Z.currentTime = j), Hl(j));
    },
    Va = (j) => {
      const Z = Math.min(Math.max(j, 0), 1);
      (Fl(Z), Z > 0 && (Tl.current = Z));
    },
    wa = () => {
      if (kl <= 0) {
        Fl(Tl.current > 0 ? Tl.current : 0.6);
        return;
      }
      ((Tl.current = kl), Fl(0));
    },
    c1 = () => {
      (Wl.current && (window.clearTimeout(Wl.current), (Wl.current = null)),
        tl
          ? (wl(!1),
            Nl(!0),
            (Wl.current = window.setTimeout(() => {
              (Nl(!1), (Wl.current = null));
            }, 700)))
          : (Nl(!1), wl(!0)));
    },
    f1 = ll(K),
    Il = ll(et),
    Xu = Rl(U || 0),
    Qu = Math.round(Xu * 100),
    aa = [
      { label: "MAP", start: 0, end: 20 },
      { label: "SCRIPTS", start: 20, end: 50 },
      { label: "SESSIONS", start: 50, end: 80 },
    ],
    qe = aa.find((j) => Qu < j.end) ?? aa[aa.length - 1],
    Ze = H
      ? "opacity-0 translate-y-2 scale-[0.985] pointer-events-none"
      : "opacity-100 translate-y-0 scale-100 pointer-events-auto",
    Vu = N?.discord?.avatar ?? "https://cdn.discordapp.com/embed/avatars/0.png",
    s1 = N?.name ?? "Player",
    o1 = N?.discord?.username,
    Ye = N?.players ?? 0,
    Pl = N?.slots ?? 64,
    Ut = typeof N?.ping == "number" && N.ping > 0 ? N.ping : null,
    lt = `
    ::-webkit-scrollbar {
      width: 2px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(${p.r}, ${p.g}, ${p.b}, 0.2);
      border-radius: 10px;
    }
    ::-webkit-scrollbar-thumb {
      background: ${M}; 
      border-radius: 10px;
    }
  `;
  return o.jsxs(o.Fragment, {
    children: [
      o.jsx("style", { children: lt }),
      o.jsxs("div", {
        style: {
          backgroundImage: fe ?? d,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          color: M,
        },
        className: "relative overflow-hidden",
        children: [
          fe &&
            o.jsx("div", {
              className: `pointer-events-none absolute inset-0 object-cover transition-opacity duration-500 ease-out ${H ? "opacity-0" : "opacity-100"}`,
              style: { backgroundImage: d },
            }),
          He &&
            o.jsxs("div", {
              className: "pointer-events-none absolute inset-0",
              children: [
                Re &&
                  o.jsx(
                    "video",
                    {
                      className: "h-full w-full object-cover",
                      autoPlay: !0,
                      loop: !0,
                      muted: !0,
                      playsInline: !0,
                      children: o.jsx("source", { src: Re }),
                    },
                    Re,
                  ),
                o.jsx("div", {
                  className: `absolute inset-0 transition-opacity duration-500 ease-out ${H ? "opacity-0" : "opacity-100"}`,
                  style: { backgroundImage: d },
                }),
              ],
            }),
          o.jsxs("div", {
            className:
              "relative z-10 flex h-full flex-col p-[2vw] justify-between",
            children: [
              o.jsxs("div", {
                className: "flex justify-between",
                children: [
                  o.jsxs("div", {
                    className: `flex gap-[20px] items-center justify-center transition-all duration-500 ease-out transform-gpu ${Ze}`,
                    children: [
                      o.jsxs("div", {
                        className: "flex gap-4",
                        children: [
                          o.jsxs("div", {
                            className: "relative w-[40px] h-[40px]",
                            children: [
                              o.jsx("img", {
                                src: Vu,
                                className:
                                  "w-[40px] h-[40px] object-cover rounded-full spin-360-infinite",
                                alt: "",
                              }),
                              o.jsx("div", {
                                className:
                                  "absolute -bottom-[2px] -right-[2px] w-[10px] h-[10px] rounded-full bg-[#0E0E0E] flex items-center justify-center",
                                children: o.jsx("div", {
                                  className: "w-[9px] h-[9px] rounded-full",
                                  style: { backgroundColor: "#ABFE08" },
                                }),
                              }),
                            ],
                          }),
                          o.jsxs("div", {
                            className: "flex flex-col",
                            children: [
                              o.jsx("div", {
                                className: "font-[600] -mb-0.5 text-[16px]",
                                children: s1,
                              }),
                              o.jsx("div", {
                                className:
                                  "text-[#AFAFAF] font-[500] text-[14px]",
                                children: o1,
                              }),
                            ],
                          }),
                        ],
                      }),
                      o.jsxs("div", {
                        className:
                          "font-medium flex gap-[6px] items-center text-[14px] font-[500]",
                        children: [
                          o.jsx(r4, { className: "w-[18px] h-[18px]" }),
                          " ",
                          Ye,
                          " /",
                          Pl,
                        ],
                      }),
                      o.jsxs("div", {
                        className:
                          "font-medium flex gap-[6px] items-center text-[14px] font-[500]",
                        children: [
                          o.jsx(m4, { className: "w-[18px] h-[18px]" }),
                          " ",
                          o.jsx("span", { children: Ut ?? "N/A" }),
                          Ut ? "ms" : "",
                        ],
                      }),
                    ],
                  }),
                  o.jsxs("div", {
                    className: "flex gap-4 items-center justify-center",
                    children: [
                      o.jsxs("div", {
                        className: `flex gap-4 items-center justify-center transition-all duration-500 ease-out transform-gpu ${Ze}`,
                        children: [
                          m?.navbuttons?.website?.enabled !== !1 &&
                            o.jsxs(jc, {
                              accentRgb: p,
                              onClick: () =>
                                q3(m?.navbuttons?.website?.url ?? ""),
                              className:
                                "flex items-center justify-center gap-2",
                              children: [
                                o.jsx(v4, {}),
                                m?.navbuttons?.website?.text ?? "Website",
                              ],
                            }),
                          m?.navbuttons?.discord?.enabled !== !1 &&
                            o.jsxs(jc, {
                              accentRgb: p,
                              onClick: () =>
                                q3(m?.navbuttons?.discord?.url ?? ""),
                              className:
                                "flex items-center justify-center gap-2",
                              children: [
                                o.jsx(h4, {}),
                                m?.navbuttons?.discord?.text ?? "Discord",
                              ],
                            }),
                        ],
                      }),
                      o.jsxs(jc, {
                        accentRgb: p,
                        onClick: H ? Qt : Lu,
                        className: "flex items-center justify-center gap-2",
                        children: [
                          H ? o.jsx(g4, { className: "" }) : o.jsx(y4, {}),
                          H
                            ? (m?.navbuttons?.showui?.text ?? "Show UI")
                            : (m?.navbuttons?.hideui?.text ?? "Hide UI"),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              o.jsxs("div", {
                className: `flex flex-col gap-[10px] transition-all duration-500 ease-out transform-gpu ${Ze} w-min`,
                children: [
                  o.jsxs("div", {
                    className: "flex gap-[6px] whitespace-nowrap",
                    children: [
                      o.jsxs(n1, {
                        onClick: () => ml("news"),
                        selected: J === "news",
                        className:
                          "flex items-center justify-center gap-[10px] text-[16px] font-[500]",
                        accentRgb: p,
                        children: [
                          o.jsx(C4, { className: "w-[20px] h-[20px]" }),
                          m?.locales?.news,
                        ],
                      }),
                      o.jsxs(n1, {
                        onClick: () => ml("events"),
                        selected: J === "events",
                        className:
                          "flex items-center justify-center gap-[10px] text-[16px] font-[500]",
                        accentRgb: p,
                        children: [
                          o.jsx(b4, { className: "w-[20px] h-[20px]" }),
                          m?.locales?.events,
                        ],
                      }),
                      o.jsxs(n1, {
                        onClick: () => ml("gallery"),
                        selected: J === "gallery",
                        className:
                          "flex items-center justify-center gap-[10px] text-[16px] font-[500]",
                        accentRgb: p,
                        children: [
                          o.jsx(p4, { className: "w-[20px] h-[20px]" }),
                          m?.locales?.gallery,
                        ],
                      }),
                      o.jsxs(n1, {
                        onClick: () => ml("keybinds"),
                        selected: J === "keybinds",
                        className:
                          "flex items-center justify-center gap-[10px] text-[16px] font-[500]",
                        accentRgb: p,
                        children: [
                          o.jsx(S4, { className: "w-[20px] h-[20px]" }),
                          m?.locales?.keybinds,
                        ],
                      }),
                    ],
                  }),
                  J === "news"
                    ? o.jsx("div", {
                        className: "w-full h-[60vh] overflow-y-auto",
                        children: o.jsx(x4, { rgb: p, news: m?.news ?? [] }),
                      })
                    : J === "events"
                      ? o.jsx("div", {
                          className: "w-full h-[60vh] overflow-y-auto",
                          children: o.jsx(E4, {
                            rgb: p,
                            events: m?.events ?? [],
                          }),
                        })
                      : J === "gallery"
                        ? o.jsx("div", {
                            className: "w-full h-[60vh] overflow-y-auto",
                            children: o.jsx(A4, {
                              rgb: p,
                              gallery: m?.gallery ?? [],
                              viewImage: m?.locales?.viewImage ?? "",
                            }),
                          })
                        : J === "keybinds"
                          ? o.jsx("div", {
                              className: "w-full h-[60vh] overflow-y-auto",
                              children: o.jsx(M4, {
                                rgb: p,
                                keybinds: m?.keybinds ?? [],
                              }),
                            })
                          : null,
                ],
              }),
              o.jsxs("div", {
                className: `flex flex-col gap-6 transition-all duration-500 ease-out transform-gpu ${Ze}`,
                children: [
                  o.jsxs("div", {
                    className: "w-full flex justify-between items-center",
                    children: [
                      o.jsxs("div", {
                        className: "flex gap-4 items-center",
                        style: { color: M },
                        children: [
                          o.jsx("div", {
                            className: "spin-360-infinite",
                            children: o.jsx(d4, {}),
                          }),
                          o.jsxs("div", {
                            className: "flex flex-col",
                            children: [
                              o.jsx("div", {
                                className: "text-[32px] font-[600]",
                                children: m?.locales?.loading ?? "LOADING",
                              }),
                              o.jsx("div", {
                                className: "text-[16px] opacity-60 font-[500]",
                                children:
                                  m?.locales?.loading_desc ??
                                  "Downloading game data, please wait ...",
                              }),
                            ],
                          }),
                        ],
                      }),
                      o.jsx("div", {
                        className:
                          "flex flex-col items-end text-[32px] font-[700] leading-5",
                        style: { color: `rgba(${p.r}, ${p.g}, ${p.b}, 0.85)` },
                        children: o.jsx(
                          "div",
                          {
                            className: "phase-label-enter",
                            children: qe.label,
                          },
                          qe.label,
                        ),
                      }),
                    ],
                  }),
                  o.jsx("div", {
                    className:
                      "border-2 h-[1.5vh] rounded-full relative flex items-center",
                    style: {
                      backgroundColor: `rgba(${p.r}, ${p.g}, ${p.b}, 0.10)`,
                      borderColor: `rgba(${p.r}, ${p.g}, ${p.b}, 0.20)`,
                      backdropFilter: "blur(17px)",
                    },
                    children: o.jsx("div", {
                      className: "h-[1vh] rounded-full ml-0.5",
                      style: {
                        backgroundColor: `rgba(${p.r}, ${p.g}, ${p.b}, 1)`,
                        width: `${Xu * 100}%`,
                        boxShadow: z,
                      },
                    }),
                  }),
                ],
              }),
              o.jsxs("div", {
                className: `absolute bottom-[8vh] left-1/2 -translate-x-1/2 flex flex-col gap-[14px] transition-all duration-500 ease-out transform-gpu ${Ze}`,
                children: [
                  o.jsx(
                    "audio",
                    { ref: b, preload: "metadata" },
                    _?.file ?? "no-song",
                  ),
                  o.jsxs("div", {
                    className: `w-full overflow-hidden ${tl && "pb-[14px] flex flex-col gap-[10px]"}`,
                    style: {
                      borderRadius: tl
                        ? "28px"
                        : Kl
                          ? "28px 28px 0 0"
                          : "100px",
                      backgroundColor: `rgba(${p.r}, ${p.g}, ${p.b}, 0.08)`,
                      backdropFilter: "blur(20px)",
                      border: `2px solid rgba(${p.r}, ${p.g}, ${p.b}, 0.25)`,
                    },
                    children: [
                      o.jsxs("div", {
                        className: "flex items-center justify-between p-2",
                        children: [
                          o.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              o.jsx("div", {
                                className:
                                  "w-[40px] h-[40px] rounded-full overflow-hidden",
                                style: {
                                  backgroundColor: `rgba(${p.r}, ${p.g}, ${p.b}, 0.2)`,
                                  border: `2px solid rgba(${p.r}, ${p.g}, ${p.b}, 0.6)`,
                                },
                                children:
                                  _?.image &&
                                  o.jsx("img", {
                                    src: G(_.image),
                                    alt: "",
                                    className: "w-full h-full object-cover",
                                  }),
                              }),
                              o.jsxs("div", {
                                className: "flex flex-col",
                                children: [
                                  o.jsx("div", {
                                    className: "font-[600] text-[14px]",
                                    style: { color: M },
                                    children: _?.title,
                                  }),
                                  o.jsx("div", {
                                    className: "text-[14px] font-[500]",
                                    style: {
                                      color: `rgba(${p.r}, ${p.g}, ${p.b}, .65)`,
                                    },
                                    children: _?.artist,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          o.jsxs("div", {
                            className: "flex items-center gap-3 pr-1",
                            children: [
                              o.jsx("div", {
                                className:
                                  "flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer",
                                style: {
                                  backgroundColor: M,
                                  outline: `2px solid rgba(${p.r}, ${p.g}, ${p.b}, 0.5)`,
                                },
                                onClick: Xa,
                                children: Ol
                                  ? o.jsx("div", { children: o.jsx(Z3, {}) })
                                  : o.jsx(Y3, {}),
                              }),
                              o.jsx("button", {
                                type: "button",
                                onClick: c1,
                                className:
                                  "icon-button flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer",
                                style: {
                                  "--accent-rgb": `${p.r}, ${p.g}, ${p.b}`,
                                  outline: `2px solid ${M}80`,
                                  border: "0px",
                                },
                                children: tl ? o.jsx(D4, {}) : o.jsx(O4, {}),
                              }),
                            ],
                          }),
                        ],
                      }),
                      A.length > 0 &&
                        o.jsx("div", {
                          className: `transition-all duration-700 ease-out ${tl ? "max-h-[36vh] opacity-100" : "max-h-0 opacity-0"} overflow-hidden px-[14px]`,
                          style: {
                            borderRadius: tl ? "0 0 28px 28px" : "0",
                            backgroundColor: "transparent",
                          },
                          children: o.jsx("div", {
                            className:
                              "pr-[10px] flex flex-col gap-2 max-h-[21vh] overflow-y-auto",
                            children: A.map((j, Z) =>
                              o.jsxs(
                                "div",
                                {
                                  className:
                                    "song-list-item flex items-center justify-between rounded-full p-[8px] cursor-pointer",
                                  onClick: () => Be(Z),
                                  style: {
                                    "--accent-rgb": `${p.r}, ${p.g}, ${p.b}`,
                                    backgroundColor: `rgba(${p.r}, ${p.g}, ${p.b}, 0.03)`,
                                    border: `1px solid rgba(${p.r}, ${p.g}, ${p.b}, 0.20)`,
                                  },
                                  children: [
                                    o.jsxs("div", {
                                      className: "flex items-center gap-[20px]",
                                      children: [
                                        o.jsx("div", {
                                          className:
                                            "w-[40px] h-[40px] rounded-full overflow-hidden",
                                          style: {
                                            backgroundColor: `rgba(${p.r}, ${p.g}, ${p.b}, 0.2)`,
                                            border: `2px solid rgba(${p.r}, ${p.g}, ${p.b}, 0.5)`,
                                          },
                                          children:
                                            j.image &&
                                            o.jsx("img", {
                                              src: G(j.image),
                                              alt: "",
                                              className:
                                                "w-[40px] h-[40px] object-cover",
                                            }),
                                        }),
                                        o.jsxs("div", {
                                          className: "leading-tight",
                                          children: [
                                            o.jsx("div", {
                                              className:
                                                "font-[600] text-[1rem]",
                                              style: { color: M },
                                              children: j.title,
                                            }),
                                            o.jsx("div", {
                                              className:
                                                "text-[0.85rem] font-medium",
                                              style: {
                                                color: `rgba(${p.r}, ${p.g}, ${p.b}, .65)`,
                                              },
                                              children: j.artist,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    o.jsx("div", {
                                      className: "flex items-center gap-2",
                                      children: o.jsx("div", {
                                        className:
                                          "flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer",
                                        style: {
                                          backgroundColor: M,
                                          outline: `2px solid ${M}80`,
                                        },
                                        children:
                                          Z === pl && Ol
                                            ? o.jsx(Z3, {})
                                            : o.jsx(Y3, {}),
                                      }),
                                    }),
                                  ],
                                },
                                `${j.title}-${Z}`,
                              ),
                            ),
                          }),
                        }),
                    ],
                  }),
                  o.jsxs("div", {
                    className: "flex items-center gap-3 px-4",
                    children: [
                      o.jsx("button", {
                        className:
                          "icon-button flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer",
                        style: { "--accent-rgb": `${p.r}, ${p.g}, ${p.b}` },
                        onClick: i1,
                        children: o.jsx(j4, {}),
                      }),
                      o.jsx("div", {
                        className:
                          "w-[48px] text-[0.95rem] text-center tabular-nums",
                        children: Il,
                      }),
                      o.jsx("input", {
                        type: "range",
                        min: 0,
                        max: K || 0,
                        step: 0.1,
                        value: et,
                        onChange: (j) => Qa(Number(j.target.value)),
                        className: "range-slider flex-1",
                        style: {
                          backgroundImage: Cl(et, 0, K),
                          "--range-thumb-border": M,
                        },
                      }),
                      o.jsx("div", {
                        className:
                          "w-[48px] text-[0.95rem] text-center tabular-nums",
                        children: f1,
                      }),
                      o.jsx("button", {
                        className:
                          "icon-button flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer",
                        style: { "--accent-rgb": `${p.r}, ${p.g}, ${p.b}` },
                        onClick: Gu,
                        children: o.jsx(_4, {}),
                      }),
                      o.jsx("button", {
                        type: "button",
                        className:
                          "icon-button flex items-center justify-center w-[30px] h-[30px] rounded-full cursor-pointer",
                        style: { "--accent-rgb": `${p.r}, ${p.g}, ${p.b}` },
                        onClick: wa,
                        "aria-label": kl <= 0 ? "Unmute" : "Mute",
                        children: o.jsx(N4, {}),
                      }),
                      o.jsx("input", {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.01,
                        value: kl,
                        onChange: (j) => Va(Number(j.target.value)),
                        className: "range-slider w-[110px]",
                        style: {
                          backgroundImage: Cl(kl, 0, 1),
                          "--range-thumb-border": M,
                        },
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
c4.createRoot(document.getElementById("root")).render(
  o.jsx(il.StrictMode, { children: o.jsx(U4, {}) }),
);
