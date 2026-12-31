// \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), 
// node_modules/scheduler/cjs/scheduler.production.js
c = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && A(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && A(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), ee = k.port2;
		k.port1.onmessage = D, O = function() {
			ee.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function A(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, A(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/index.js
u = /* @__PURE__ */ e(((e, t) => {
	t.exports = c();
})), 
// node_modules/react/cjs/react.production.js
ei = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator, h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	function y() {}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var O = /\/+/g;
	function k(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function ee(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ee(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + k(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(O, "$&/") + "/"), ee(o, r, i, "", function(e) {
			return e;
		})) : o != null && (D(o) && (o = function(e, t) {
			return E(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(O, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + k(a, u), c += ee(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + k(a, u++), c += ee(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ee(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function A(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ee(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function j(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var M = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function te(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, M);
		} catch (e) {
			M(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function ne(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else te(ne.bind(null, e));
	}
	var re = {
		map: A,
		forEach: function(e, t, n) {
			A(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return A(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return A(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!D(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = re, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = ne, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = D, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: j
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = te, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.1";
})), 
// node_modules/react/index.js
i = /* @__PURE__ */ e(((e, t) => {
	t.exports = ei();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
a = /* @__PURE__ */ e(((e) => {
	var t = i();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var a = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), c = Symbol.for("react.optimistic_key"), l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: o,
				key: r == null ? null : r === c ? c : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = a.p;
		try {
			if (l.T = null, a.p = 2, e) return e();
		} finally {
			l.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/index.js
o = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
s = /* @__PURE__ */ e(((e) => {
	var t = u(), n = i(), r = o();
	function a(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function s(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function c(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (s(e) !== e) throw Error(a(188));
	}
	function f(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = f(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function p(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function m(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function h(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function g(e) {
		var t = [null, null], n = m(e);
		return n === null || _(t, e, n.child, { foundSelf: !1 }), t;
	}
	function _(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && _(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function v(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(a(559));
		}
	}
	var y = null, b = null;
	function x(e, t, n) {
		return e === n || e === t && (y = e, !0);
	}
	function S(e, t, n) {
		return e === n ? (b = e, !1) : e === t && (b !== null && (y = e), !0);
	}
	function C(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function w(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var T = Object.assign, E = Symbol.for("react.element"), D = Symbol.for("react.transitional.element"), O = Symbol.for("react.portal"), k = Symbol.for("react.fragment"), ee = Symbol.for("react.strict_mode"), A = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), M = Symbol.for("react.context"), te = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), re = Symbol.for("react.suspense_list"), ie = Symbol.for("react.memo"), ae = Symbol.for("react.lazy"), oe = Symbol.for("react.activity"), se = Symbol.for("react.legacy_hidden"), ce = Symbol.for("react.memo_cache_sentinel"), le = Symbol.for("react.view_transition"), ue = Symbol.for("react.recoverable"), de = Symbol.iterator;
	function fe(e) {
		return typeof e != "object" || !e ? null : typeof (e = de && e[de] || e["@@iterator"]) == "function" ? e : null;
	}
	var pe = Symbol.for("react.client.reference");
	function me(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === pe ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case k: return "Fragment";
			case A: return "Profiler";
			case ee: return "StrictMode";
			case ne: return "Suspense";
			case re: return "SuspenseList";
			case oe: return "Activity";
			case le: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case O: return "Portal";
			case M: return e.displayName || "Context";
			case j: return (e._context.displayName || "Context") + ".Consumer";
			case te:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case ie: return (t = e.displayName || null) === null ? me(e.type) || "Memo" : t;
			case ae:
				t = e._payload, e = e._init;
				try {
					return me(e(t));
				} catch {}
		}
		return null;
	}
	var he = Array.isArray, N = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ge = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, _e = [], F = -1;
	function ve(e) {
		return { current: e };
	}
	function I(e) {
		0 > F || (e.current = _e[F], _e[F] = null, F--);
	}
	function L(e, t) {
		F++, _e[F] = e.current, e.current = t;
	}
	var ye = ve(null), be = ve(null), xe = ve(null), Se = ve(null);
	function Ce(e, t) {
		switch (L(xe, t), L(be, e), L(ye, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? g6(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = g6(t), e = _6(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		I(ye), L(ye, e);
	}
	function we() {
		I(ye), I(be), I(xe);
	}
	function Te(e) {
		var t = e.memoizedState;
		t !== null && (Cx._currentValue = t.memoizedState, L(Se, e)), t = ye.current;
		var n = _6(t, e.type);
		t !== n && (L(be, e), L(ye, n));
	}
	function Ee(e) {
		be.current === e && (I(ye), I(be)), Se.current === e && (I(Se), Cx._currentValue = ge);
	}
	var et, tt;
	function nt(e) {
		if (et === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			et = t && t[1] || "", tt = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + et + e + tt;
	}
	var rt = !1;
	function it(e, t) {
		if (!e || rt) return "";
		rt = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			rt = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? nt(n) : "";
	}
	function at(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return nt(e.type);
			case 16: return nt("Lazy");
			case 13: return e.child !== t && t !== null ? nt("Suspense Fallback") : nt("Suspense");
			case 19: return nt("SuspenseList");
			case 0:
			case 15: return it(e.type, !1);
			case 11: return it(e.type.render, !1);
			case 1: return it(e.type, !0);
			case 31: return nt("Activity");
			case 30: return nt("ViewTransition");
			default: return "";
		}
	}
	function ot(e) {
		try {
			var t = "", n = null;
			do
				t += at(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var st = Object.prototype.hasOwnProperty, ct = t.unstable_scheduleCallback, lt = t.unstable_cancelCallback, ut = t.unstable_shouldYield, dt = t.unstable_requestPaint, ft = t.unstable_now, pt = t.unstable_getCurrentPriorityLevel, mt = t.unstable_ImmediatePriority, ht = t.unstable_UserBlockingPriority, gt = t.unstable_NormalPriority, _t = t.unstable_LowPriority, vt = t.unstable_IdlePriority, yt = t.log, bt = t.unstable_setDisableYieldValue, xt = null, St = null;
	function Ct(e) {
		if (typeof yt == "function" && bt(e), St && typeof St.setStrictMode == "function") try {
			St.setStrictMode(xt, e);
		} catch {}
	}
	var wt = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (Tt(e) / Et | 0) | 0;
	}, Tt = Math.log, Et = Math.LN2, en = 256, tn = 262144, nn = 4194304;
	function rn(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function an(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = rn(n)) : i = rn(o) : i = rn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = rn(n)) : i = rn(o) : i = rn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function on(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function sn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - wt(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function cn(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function ln() {
		var e = nn;
		return !((nn <<= 1) & 62914560) && (nn = 4194304), e;
	}
	function un(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function dn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function fn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - wt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function pn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - wt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function mn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : hn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function hn(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function gn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function _n() {
		var e = P.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : u5(e.type) : e;
	}
	function vn(e, t) {
		var n = P.p;
		try {
			return P.p = e, t();
		} finally {
			P.p = n;
		}
	}
	var yn = Math.random().toString(36).slice(2), bn = "__reactFiber$" + yn, xn = "__reactProps$" + yn, Sn = "__reactContainer$" + yn, Cn = "__reactEvents$" + yn, wn = "__reactListeners$" + yn, Tn = "__reactHandles$" + yn, En = "__reactResources$" + yn, er = "__reactMarker$" + yn, tr = "__reactLoad$" + yn;
	function nr(e) {
		delete e[bn], delete e[xn], delete e[wn], delete e[Tn];
	}
	function rr(e) {
		var t;
		if (t = e[bn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Sn] || n[bn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = m8(e); e !== null;) {
					if (n = e[bn]) return n;
					e = m8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function ir(e) {
		if (e = e[bn] || e[Sn]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ar(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(a(33));
	}
	function or(e) {
		var t = e[En];
		return t ||= e[En] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function sr(e) {
		e[er] = !0;
	}
	function cr(e) {
		e[tr] = void 0;
	}
	var lr = /* @__PURE__ */ new Set(), ur = {};
	function dr(e, t) {
		fr(e, t), fr(e + "Capture", t);
	}
	function fr(e, t) {
		for (ur[e] = t, e = 0; e < t.length; e++) lr.add(t[e]);
	}
	var pr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), mr = {}, hr = {}, R = !1;
	function gr() {
		var e = R;
		return R = !1, e;
	}
	function _r(e, t, n) {
		if (st.call(hr, t) || !st.call(mr, t) && (pr.test(t) ? hr[t] = !0 : (mr[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function vr(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function yr(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function br(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function xr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Sr(e) {
		if (!e._valueTracker) {
			var t = xr(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function Cr(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = xr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var wr = /[\n"\\]/g;
	function Tr(e) {
		return e.replace(wr, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Er(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + br(t)) : e.value !== "" + br(t) && (e.value = "" + br(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ti(e, br(n)) : o === "number" && e.value == t ? ti(e, br(e.value)) : ti(e, br(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + br(s) : e.removeAttribute("name");
	}
	function ei(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Sr(e);
				return;
			}
			n = n == null ? "" : "" + br(n), t = t == null ? n : "" + br(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Sr(e);
	}
	function ti(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ni(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + br(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function ri(e, t, n) {
		t != null && ((t = "" + br(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + br(n);
	}
	function ii(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(a(92));
				if (he(r)) {
					if (1 < r.length) throw Error(a(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = br(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), Sr(e);
	}
	function ai(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var oi = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function si(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || oi.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function ci(e, t, n) {
		if (t != null && typeof t != "object") throw Error(a(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", R = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (si(e, i, r), R = !0);
		} else for (var o in t) t.hasOwnProperty(o) && si(e, o, t[o]);
	}
	function li(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var ui = /* @__PURE__ */ new Map([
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
		["maskType", "mask-type"],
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
		["xHeight", "x-height"]
	]), di = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function fi(e) {
		return di.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function pi() {}
	var mi = null;
	function hi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var gi = null, _i = null;
	function vi(e) {
		var t = ir(e);
		if (t && (e = t.stateNode)) {
			var n = e[xn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (Er(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Tr("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[xn] || null;
								if (!i) throw Error(a(90));
								Er(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && Cr(r);
					}
					break;
				case "textarea":
					ri(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && ni(e, !!n.multiple, t, !1);
			}
		}
	}
	var yi = !1;
	function bi(e, t, n) {
		if (yi) return e(t, n);
		yi = !0;
		try {
			return e(t);
		} finally {
			if (yi = !1, (gi !== null || _i !== null) && (T2(), gi && (t = gi, e = _i, _i = gi = null, vi(t), e))) for (t = 0; t < e.length; t++) vi(e[t]);
		}
	}
	function xi(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[xn] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(a(231, t, typeof n));
		return n;
	}
	var Si = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Ci = !1;
	if (Si) try {
		var wi = {};
		Object.defineProperty(wi, "passive", { get: function() {
			Ci = !0;
		} }), window.addEventListener("test", wi, wi), window.removeEventListener("test", wi, wi);
	} catch {
		Ci = !1;
	}
	var Ti = null, Ei = null, ea = null;
	function ta() {
		if (ea) return ea;
		var e, t = Ei, n = t.length, r, i = "value" in Ti ? Ti.value : Ti.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ea = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function na(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ra() {
		return !0;
	}
	function ia() {
		return !1;
	}
	function aa(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ra : ia, this.isPropagationStopped = ia, this;
		}
		return T(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ra);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ra);
			},
			persist: function() {},
			isPersistent: ra
		}), t;
	}
	var oa = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, sa = aa(oa), ca = T({}, oa, {
		view: 0,
		detail: 0
	}), la = aa(ca), ua, da, fa, pa = T({}, ca, {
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
		getModifierState: wa,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== fa && (fa && e.type === "mousemove" ? (ua = e.screenX - fa.screenX, da = e.screenY - fa.screenY) : da = ua = 0, fa = e), ua);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : da;
		}
	}), ma = aa(pa), ha = aa(T({}, pa, { dataTransfer: 0 })), ga = aa(T({}, ca, { relatedTarget: 0 })), _a = aa(T({}, oa, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), va = aa(T({}, oa, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), ya = aa(T({}, oa, { data: 0 })), ba = {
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
		MozPrintableKey: "Unidentified"
	}, xa = {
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
		224: "Meta"
	}, Sa = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Ca(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Sa[e]) ? !!t[e] : !1;
	}
	function wa() {
		return Ca;
	}
	var Ta = aa(T({}, ca, {
		key: function(e) {
			if (e.key) {
				var t = ba[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = na(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? xa[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: wa,
		charCode: function(e) {
			return e.type === "keypress" ? na(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? na(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Ea = aa(T({}, pa, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), eo = aa(T({}, oa, { submitter: 0 })), to = aa(T({}, ca, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: wa
	})), no = aa(T({}, oa, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ro = aa(T({}, pa, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), io = aa(T({}, oa, {
		newState: 0,
		oldState: 0,
		source: 0
	})), ao = [
		9,
		13,
		27,
		32
	], oo = Si && "CompositionEvent" in window, so = null;
	Si && "documentMode" in document && (so = document.documentMode);
	var co = Si && "TextEvent" in window && !so, lo = Si && (!oo || so && 8 < so && 11 >= so), uo = " ", fo = !1;
	function po(e, t) {
		switch (e) {
			case "keyup": return ao.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function mo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var ho = !1, go = {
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
		week: !0
	};
	function _o(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!go[e.type] : t === "textarea";
	}
	function vo(e, t, n, r) {
		gi ? _i ? _i.push(r) : _i = [r] : gi = r, t = t6(t, "onChange"), 0 < t.length && (n = new sa("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var yo = null, bo = null;
	function xo(e) {
		x3(e, 0);
	}
	function So(e) {
		if (Cr(ar(e))) return e;
	}
	function Co(e, t) {
		if (e === "change") return t;
	}
	var wo = !1;
	if (Si) {
		var To;
		if (Si) {
			var Eo = "oninput" in document;
			if (!Eo) {
				var es = document.createElement("div");
				es.setAttribute("oninput", "return;"), Eo = typeof es.oninput == "function";
			}
			To = Eo;
		} else To = !1;
		wo = To && (!document.documentMode || 9 < document.documentMode);
	}
	function ts() {
		yo && (yo.detachEvent("onpropertychange", ns), bo = yo = null);
	}
	function ns(e) {
		if (e.propertyName === "value" && So(bo)) {
			var t = [];
			vo(t, bo, e, hi(e)), bi(xo, t);
		}
	}
	function rs(e, t, n) {
		e === "focusin" ? (ts(), yo = t, bo = n, yo.attachEvent("onpropertychange", ns)) : e === "focusout" && ts();
	}
	function is(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return So(bo);
	}
	function as(e, t) {
		if (e === "click") return So(t);
	}
	function os(e, t) {
		if (e === "input" || e === "change") return So(t);
	}
	var ss = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function cs(e, t) {
		if (ss(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!st.call(t, i) || !ss(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ls(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function us(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ds(e, t) {
		var n = us(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = us(n);
		}
	}
	function fs(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ps(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ls(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ls(e.document);
		}
		return t;
	}
	function ms(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var hs = Si && "documentMode" in document && 11 >= document.documentMode, gs = null, _s = null, vs = null, ys = !1;
	function bs(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ys || gs == null || gs !== ls(r) || (r = gs, "selectionStart" in r && ms(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), vs && cs(vs, r) || (vs = r, r = t6(_s, "onSelect"), 0 < r.length && (t = new sa("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = gs)));
	}
	function xs(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Ss = {
		animationend: xs("Animation", "AnimationEnd"),
		animationiteration: xs("Animation", "AnimationIteration"),
		animationstart: xs("Animation", "AnimationStart"),
		transitionrun: xs("Transition", "TransitionRun"),
		transitionstart: xs("Transition", "TransitionStart"),
		transitioncancel: xs("Transition", "TransitionCancel"),
		transitionend: xs("Transition", "TransitionEnd")
	}, Cs = {}, ws = {};
	Si && (ws = document.createElement("div").style, "AnimationEvent" in window || (delete Ss.animationend.animation, delete Ss.animationiteration.animation, delete Ss.animationstart.animation), "TransitionEvent" in window || delete Ss.transitionend.transition);
	function Ts(e) {
		if (Cs[e]) return Cs[e];
		if (!Ss[e]) return e;
		var t = Ss[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ws) return Cs[e] = t[n];
		return e;
	}
	var Es = Ts("animationend"), ec = Ts("animationiteration"), tc = Ts("animationstart"), nc = Ts("transitionrun"), rc = Ts("transitionstart"), ic = Ts("transitioncancel"), ac = Ts("transitionend"), oc = /* @__PURE__ */ new Map(), sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	sc.push("scrollEnd");
	function cc(e, t) {
		oc.set(e, t), dr(t, [e]);
	}
	var lc = 0;
	function uc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = o2.identifierPrefix;
		var n = lc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function dc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = m2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function fc(e, t) {
		return e = dc(e), (t = dc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var pc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, mc = [], hc = 0, gc = 0;
	function _c() {
		for (var e = hc, t = gc = hc = 0; t < e;) {
			var n = mc[t];
			mc[t++] = null;
			var r = mc[t];
			mc[t++] = null;
			var i = mc[t];
			mc[t++] = null;
			var a = mc[t];
			if (mc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && xc(n, i, a);
		}
	}
	function vc(e, t, n, r) {
		mc[hc++] = e, mc[hc++] = t, mc[hc++] = n, mc[hc++] = r, gc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function yc(e, t, n, r) {
		return vc(e, t, n, r), Sc(e);
	}
	function bc(e, t) {
		return vc(e, null, null, t), Sc(e);
	}
	function xc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - wt(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Sc(e) {
		if (50 < h2) throw h2 = 0, g2 = null, Error(a(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Cc = {};
	function wc(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Tc(e, t, n, r) {
		return new wc(e, t, n, r);
	}
	function Ec(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function el(e, t) {
		var n = e.alternate;
		return n === null ? (n = Tc(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function tl(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function nl(e, t, n, r, i, o) {
		var s = 0;
		if (typeof (r = e) == "function") Ec(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, ye.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case oe: return e = Tc(31, n, t, i), e.elementType = oe, e.lanes = o, e;
			case k: return rl(n.children, i, o, t);
			case ee:
				s = 8, i |= 24;
				break;
			case A: return e = Tc(12, n, t, i | 2), e.elementType = A, e.lanes = o, e;
			case ne: return e = Tc(13, n, t, i), e.elementType = ne, e.lanes = o, e;
			case re: return e = Tc(19, n, t, i), e.elementType = re, e.lanes = o, e;
			case se:
			case le: return e = i | 32, e = Tc(30, n, t, e), e.elementType = le, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case M:
						s = 10;
						break e;
					case j:
						s = 9;
						break e;
					case te:
						s = 11;
						break e;
					case ie:
						s = 14;
						break e;
					case ae:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(a(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Tc(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function rl(e, t, n, r) {
		return e = Tc(7, e, r, t), e.lanes = n, e;
	}
	function il(e, t, n) {
		return e = Tc(6, e, null, t), e.lanes = n, e;
	}
	function al(e) {
		var t = Tc(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ol(e, t, n) {
		return t = Tc(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var sl = /* @__PURE__ */ new WeakMap();
	function cl(e, t) {
		if (typeof e == "object" && e) {
			var n = sl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ot(t)
			}, sl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ot(t)
		};
	}
	var ll = [], ul = 0, dl = null, fl = 0, pl = [], ml = 0, hl = null, gl = 1, _l = "";
	function vl(e, t) {
		ll[ul++] = fl, ll[ul++] = dl, dl = e, fl = t;
	}
	function yl(e, t, n) {
		pl[ml++] = gl, pl[ml++] = _l, pl[ml++] = hl, hl = e;
		var r = gl;
		e = _l;
		var i = 32 - wt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - wt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, gl = 1 << 32 - wt(t) + i | n << i | r, _l = a + e;
		} else gl = 1 << a | n << i | r, _l = e;
	}
	function bl(e) {
		e.return !== null && (vl(e, 1), yl(e, 1, 0));
	}
	function xl(e) {
		for (; e === dl;) dl = ll[--ul], ll[ul] = null, fl = ll[--ul], ll[ul] = null;
		for (; e === hl;) hl = pl[--ml], pl[ml] = null, _l = pl[--ml], pl[ml] = null, gl = pl[--ml], pl[ml] = null;
	}
	function Sl(e, t) {
		pl[ml++] = gl, pl[ml++] = _l, pl[ml++] = hl, gl = t.id, _l = t.overflow, hl = e;
	}
	var Cl = null, z = null, B = !1, wl = null, Tl = !1, El = Error(a(519));
	function eu(e) {
		throw ou(cl(Error(a(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), El;
	}
	function tu(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[bn] = e, t[xn] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < y3.length; n++) Q(y3[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), ei(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), ii(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || s6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = pi), t = !0) : t = !1, t || eu(e, !0);
	}
	function nu(e) {
		for (Cl = e.return; Cl;) switch (Cl.tag) {
			case 5:
			case 31:
			case 13:
				Tl = !1;
				return;
			case 27:
			case 3:
				Tl = !0;
				return;
			default: Cl = Cl.return;
		}
	}
	function ru(e) {
		if (e !== Cl) return !1;
		if (!B) return nu(e), B = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || y6(e.type, e.memoizedProps)), n = !n), n && z && eu(e), nu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(a(317));
			z = p8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(a(317));
			z = p8(e);
		} else t === 27 ? (t = z, eb(e.type) ? (e = f8, f8 = null, z = e) : z = t) : z = Cl ? d8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function iu() {
		z = Cl = null, B = !1;
	}
	function au() {
		var e = wl;
		return e !== null && (Ty === null ? Ty = e : Ty.push.apply(Ty, e), wl = null), e;
	}
	function ou(e) {
		wl === null ? wl = [e] : wl.push(e);
	}
	var su = ve(null), cu = null, lu = null;
	function uu(e, t, n) {
		L(su, t._currentValue), t._currentValue = n;
	}
	function du(e) {
		e._currentValue = su.current, I(su);
	}
	function fu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function pu(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var o = i.dependencies;
			if (o !== null) {
				var s = i.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), fu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (i.tag === 18) {
				if ((s = i.return) === null) throw Error(a(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), fu(s, n, e), s = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, (s = i.alternate) !== null && (s.lanes |= n), fu(i.return, n, e), s = i.child, s = s === null ? null : s.sibling) : s = i.child;
			if (s !== null) s.return = i;
			else for (s = i; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((i = s.sibling) !== null) {
					i.return = s.return, s = i;
					break;
				}
				s = s.return;
			}
			i = s;
		}
	}
	function mu(e, t, n, r) {
		e = null;
		for (var i = t, o = !1; i !== null;) {
			if (!o) {
				if (i.flags & 524288) o = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var s = i.alternate;
				if (s === null) throw Error(a(387));
				if ((s = s.memoizedProps) !== null) {
					var c = i.type;
					ss(i.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === Se.current) {
				if ((s = i.alternate) === null) throw Error(a(387));
				s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [Cx] : e.push(Cx));
			}
			i = i.return;
		}
		return e !== null && pu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function hu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!ss(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function gu(e) {
		cu = e, lu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function _u(e) {
		return yu(cu, e);
	}
	function vu(e, t) {
		return cu === null && gu(e), yu(e, t);
	}
	function yu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, lu === null) {
			if (e === null) throw Error(a(308));
			lu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else lu = lu.next = t;
		return n;
	}
	var bu = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, xu = t.unstable_scheduleCallback, Su = t.unstable_NormalPriority, Cu = {
		$$typeof: M,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function wu() {
		return {
			controller: new bu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Tu(e) {
		e.refCount--, e.refCount === 0 && xu(Su, function() {
			e.controller.abort();
		});
	}
	function Eu(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var ed = null, td = null, nd = 0, rd = 0, id = null;
	function ad() {
		if (--nd === 0 && (ed = null, td !== null)) {
			id !== null && (id.status = "fulfilled");
			var e = td;
			td = null, rd = 0, id = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function od(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var sd = N.S;
	N.S = function(e, t) {
		if (t2 = ft(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (td === null) {
				var n = td = [];
				nd = 0, rd = h3(), id = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return nd++, t.then(ad, ad), t;
		}(e, t), ed !== null) for (var n = n3; n !== null;) Eu(n, ed), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = n3; r !== null;) Eu(r, n), r = r.next;
			if (rd !== 0) {
				(r = ed) === null && (r = ed = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		sd !== null && sd(e, t);
	};
	var cd = ve(null);
	function ld() {
		var e = cd.current;
		return e === null ? q.pooledCache : e;
	}
	function ud(e, t) {
		t === null ? L(cd, cd.current) : L(cd, t.pool);
	}
	function dd() {
		var e = ld();
		return e === null ? null : {
			parent: Cu._currentValue,
			pool: e
		};
	}
	var fd = Error(a(460)), pd = Error(a(474)), md = Error(a(542)), hd = { then: function() {} };
	function gd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function _d(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(pi, pi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, xd(e), e === void 0 && !("reason" in t) ? Error(a(600)) : e;
			default:
				if (typeof t.status == "string") t.then(pi, pi);
				else {
					if ((e = q) !== null && 100 < e.shellSuspendCounter) throw Error(a(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, xd(e), e;
				}
				throw yd = t, fd;
		}
	}
	function vd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (yd = e, fd) : e;
		}
	}
	var yd = null;
	function bd() {
		if (yd === null) throw Error(a(459));
		var e = yd;
		return yd = null, e;
	}
	function xd(e) {
		if (e === fd || e === md) throw Error(a(483));
	}
	var Sd = null, Cd = 0;
	function wd(e) {
		var t = Cd;
		return Cd += 1, Sd === null && (Sd = []), _d(Sd, e, t);
	}
	function Td(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ed(e, t) {
		throw t.$$typeof === E ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function ef(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = el(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? il(n, e.mode, r) : i(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === k ? (e = d(e, t, n.props.children, r, n.key), Td(e, n), e) : (t = t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === ae && vd(a) === t.type) ? i(t, n.props) : nl(n.type, n.key, n.props, null, e.mode, r), Td(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? ol(n, e.mode, r) : i(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, a) {
			return t = t === null || t.tag !== 7 ? rl(n, e.mode, r, a) : i(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = il("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case D: return n = nl(t.type, t.key, t.props, null, e.mode, n), Td(n, t), n.return = e, n;
					case O: return t = ol(t, e.mode, n), t.return = e, t;
					case ae: return t = vd(t), f(e, t, n);
				}
				if (he(t) || fe(t)) return t = rl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, wd(t), n);
				if (t.$$typeof === M) return f(e, vu(e, t), n);
				Ed(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case D: return n.key === i ? l(e, t, n, r) : null;
					case O: return n.key === i ? u(e, t, n, r) : null;
					case ae: return n = vd(n), p(e, t, n, r);
				}
				if (he(n) || fe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, wd(n), r);
				if (n.$$typeof === M) return p(e, t, vu(e, n), r);
				Ed(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case D: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case O: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ae: return r = vd(r), m(e, t, n, r, i);
				}
				if (he(r) || fe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, wd(r), i);
				if (r.$$typeof === M) return m(e, t, n, vu(t, r), i);
				Ed(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === k && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case D:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === k) {
										if (l.tag === 7) {
											n(c, l.sibling), d = i(l, u.props.children), Td(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === ae && vd(g) === l.type) {
										n(c, l.sibling), d = i(l, u.props), Td(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === k ? rl(u.props.children, c.mode, d, u.key) : nl(u.type, u.key, u.props, null, c.mode, d), Td(d, u), d.return = c, c = d;
						}
						return s(c);
					case O:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = i(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = ol(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case ae: return u = vd(u), h(c, l, u, d);
				}
				if (he(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), B && vl(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
						return B && vl(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), B && vl(i, h), l;
				}(c, l, u, d);
				if (fe(u)) {
					if (typeof (g = fe(u)) != "function") throw Error(a(150));
					return u = g.call(u), function(i, s, c, l) {
						if (c == null) throw Error(a(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(i, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(i, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(i, h), B && vl(i, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(i, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return B && vl(i, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, i, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(i, e);
						}), B && vl(i, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, wd(u), d);
				if (u.$$typeof === M) return h(c, l, vu(c, u), d);
				Ed(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = i(l, u)) : (n(c, l), d = il(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				Cd = 0;
				var i = h(e, t, n, r);
				return Sd = null, i;
			} catch (t) {
				if (t === fd || t === md) throw t;
				var a = Tc(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var tf = ef(!0), nf = ef(!1), rf = !1;
	function af(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function of(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function sf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function cf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Sc(e), xc(e, null, n), t;
		}
		return vc(e, r, t, n), Sc(e);
	}
	function lf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, pn(e, n);
		}
	}
	function uf(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var df = !1;
	function ff() {
		if (df) {
			var e = id;
			if (e !== null) throw e;
		}
	}
	function pf(e, t, n, r) {
		df = !1;
		var i = e.updateQueue;
		rf = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === rd && (df = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = T({}, d, f);
								break e;
							case 2: rf = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), yy |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function mf(e, t) {
		if (typeof e != "function") throw Error(a(191, e));
		e.call(t);
	}
	function hf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) mf(n[e], t);
	}
	var gf = ve(null), _f = ve(0);
	function vf(e, t) {
		e = _y, L(_f, e), L(gf, t), _y = e | t.baseLanes;
	}
	function yf() {
		L(_f, _y), L(gf, gf.current);
	}
	function bf() {
		_y = _f.current, I(gf), I(_f);
	}
	var xf = ve(null), Sf = null;
	function Cf(e) {
		var t = e.alternate;
		L(tp, tp.current & 1), L(xf, e), Sf === null && (t === null || gf.current !== null || t.memoizedState !== null) && (Sf = e);
	}
	function wf(e) {
		L(tp, tp.current), L(xf, e), Sf === null && (Sf = e);
	}
	function Tf(e) {
		e.tag === 22 ? (L(tp, tp.current), L(xf, e), Sf === null && (Sf = e)) : Ef();
	}
	function Ef() {
		L(tp, tp.current), L(xf, xf.current);
	}
	function ep(e) {
		I(xf), Sf === e && (Sf = null), I(tp);
	}
	var tp = ve(0);
	function np(e, t) {
		L(xf, xf.current), L(tp, t);
	}
	function rp(e) {
		I(tp), I(xf), Sf === e && (Sf = null);
	}
	function ip(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || c8(n) || l8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var ap = 0, V = null, H = null, op = null, sp = !1, cp = !1, lp = !1, up = 0, dp = 0, fp = null, pp = 0;
	function mp() {
		throw Error(a(321));
	}
	function hp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!ss(e[n], t[n])) return !1;
		return !0;
	}
	function gp(e, t, n, r, i, a) {
		return ap = a, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? ag : og, lp = !1, a = n(r, i), lp = !1, cp && (a = vp(t, n, r, i)), _p(e), a;
	}
	function _p(e) {
		N.H = ig;
		var t = H !== null && H.next !== null;
		if (ap = 0, op = H = V = null, sp = !1, dp = 0, fp = null, t) throw Error(a(300));
		e === null || Cg || (e = e.dependencies) !== null && hu(e) && (Cg = !0);
	}
	function vp(e, t, n, r) {
		V = e;
		var i = 0;
		do {
			if (cp && (fp = null), dp = 0, cp = !1, 25 <= i) throw Error(a(301));
			if (i += 1, op = H = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			N.H = sg, o = t(n, r);
		} while (cp);
		return o;
	}
	function yp() {
		var e = N.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Ep(t) : t, e = e.useState()[0], (H === null ? null : H.memoizedState) !== e && (V.flags |= 1024), t;
	}
	function bp() {
		var e = up !== 0;
		return up = 0, e;
	}
	function xp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Sp(e) {
		if (sp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			sp = !1;
		}
		ap = 0, op = H = V = null, cp = !1, dp = up = 0, fp = null;
	}
	function Cp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return op === null ? V.memoizedState = op = e : op = op.next = e, op;
	}
	function wp() {
		if (H === null) {
			var e = V.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = H.next;
		var t = op === null ? V.memoizedState : op.next;
		if (t !== null) op = t, H = e;
		else {
			if (e === null) throw V.alternate === null ? Error(a(467)) : Error(a(310));
			H = e, e = {
				memoizedState: H.memoizedState,
				baseState: H.baseState,
				baseQueue: H.baseQueue,
				queue: H.queue,
				next: null
			}, op === null ? V.memoizedState = op = e : op = op.next = e;
		}
		return op;
	}
	function Tp() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Ep(e) {
		var t = dp;
		return dp += 1, fp === null && (fp = []), e = _d(fp, e, t), t = V, (op === null ? t.memoizedState : op.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? ag : og), e;
	}
	function em(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Ep(e);
			if (e.$$typeof === ue) return;
			if (e.$$typeof === M) return _u(e);
		}
		throw Error(a(438, String(e)));
	}
	function tm(e) {
		var t = null, n = V.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = V.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Tp(), V.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ce;
		return t.index++, n;
	}
	function nm(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function rm(e) {
		return im(wp(), H, e);
	}
	function im(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(a(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (i !== null) {
				var s = i.next;
				i.next = o.next, o.next = s;
			}
			t.baseQueue = i = o, r.pending = null;
		}
		if (o = e.baseState, i === null) e.memoizedState = o;
		else {
			t = i.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (ap & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === rd && (d = !0);
					else if ((ap & p) === p) {
						u = u.next, p === rd && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, V.lanes |= p, yy |= p;
					f = u.action, lp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, V.lanes |= f, yy |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !ss(o, e.memoizedState) && (Cg = !0, d && (n = id) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function am(e) {
		var t = wp(), n = t.queue;
		if (n === null) throw Error(a(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, o = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var s = i = i.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== i);
			ss(o, t.memoizedState) || (Cg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function om(e, t, n) {
		var r = V, i = wp(), o = B;
		if (o) {
			if (n === void 0) throw Error(a(407));
			n = n();
		} else n = t();
		var s = !ss((H || i).memoizedState, n);
		if (s && (i.memoizedState = n, Cg = !0), i = i.queue, ih(lm.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || s || op !== null && !!(op.memoizedState.tag & 1), Em(e ? 9 : 8, { destroy: void 0 }, cm.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(a(349));
			o || ap & 127 || sm(r, t, n);
		}
		return n;
	}
	function sm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = V.updateQueue) === null ? (t = Tp(), V.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function cm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, um(t) && dm(e);
	}
	function lm(e, t, n) {
		return n(function() {
			um(t) && dm(e);
		});
	}
	function um(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !ss(e, n);
		} catch {
			return !0;
		}
	}
	function dm(e) {
		var t = bc(e, 2);
		t !== null && b2(t, e, 2);
	}
	function fm(e) {
		var t = Cp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), lp) {
				Ct(!0);
				try {
					n();
				} finally {
					Ct(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: nm,
			lastRenderedState: e
		}, t;
	}
	function pm(e, t, n, r) {
		return e.baseState = n, im(e, H, typeof r == "function" ? r : nm);
	}
	function mm(e, t, n, r, i) {
		if (tg(e)) throw Error(a(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			N.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, hm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function hm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = N.T, o = {};
			o.types = a === null ? null : a.types, N.T = o;
			try {
				var s = n(i, r), c = N.S;
				c !== null && c(o, s), gm(e, t, s);
			} catch (n) {
				vm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), N.T = a;
			}
		} else try {
			a = n(i, r), gm(e, t, a);
		} catch (n) {
			vm(e, t, n);
		}
	}
	function gm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			_m(e, t, n);
		}, function(n) {
			return vm(e, t, n);
		}) : _m(e, t, n);
	}
	function _m(e, t, n) {
		t.status = "fulfilled", t.value = n, ym(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, hm(e, n)));
	}
	function vm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, ym(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function ym(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function bm(e, t) {
		return t;
	}
	function xm(e, t) {
		if (B) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = V;
					if (B) {
						if (z) {
							t: {
								for (var i = z, a = Tl; i.nodeType !== 8;) if (!a || (i = d8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								z = d8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						eu(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Cp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: bm,
			lastRenderedState: t
		}, n.queue = r, n = Th.bind(null, V, r), r.dispatch = n, r = fm(!1), a = eg.bind(null, V, !1, r.queue), r = Cp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = mm.bind(null, V, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Sm(e) {
		return Cm(wp(), H, e);
	}
	function Cm(e, t, n) {
		if (t = im(e, t, bm)[0], e = rm(nm)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Ep(t);
		} catch (e) {
			throw e === fd ? md : e;
		}
		else r = t;
		t = wp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (V.flags |= 2048, Em(9, { destroy: void 0 }, wm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function wm(e, t) {
		e.action = t;
	}
	function Tm(e) {
		var t = wp(), n = H;
		if (n !== null) return Cm(t, n, e);
		wp(), t = t.memoizedState, n = wp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Em(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = V.updateQueue) === null && (t = Tp(), V.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function eh() {
		return wp().memoizedState;
	}
	function th(e, t, n, r) {
		var i = Cp();
		V.flags |= e, i.memoizedState = Em(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function nh(e, t, n, r) {
		var i = wp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		H !== null && r !== null && hp(r, H.memoizedState.deps) ? i.memoizedState = Em(t, a, n, r) : (V.flags |= e, i.memoizedState = Em(1 | t, a, n, r));
	}
	function rh(e, t) {
		th(8390656, 8, e, t);
	}
	function ih(e, t) {
		nh(2048, 8, e, t);
	}
	function ah(e) {
		var t = wp().memoizedState;
		return function(e) {
			V.flags |= 4;
			var t = V.updateQueue;
			if (t === null) t = Tp(), V.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(a(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function oh(e, t) {
		return nh(4, 2, e, t);
	}
	function sh(e, t) {
		return nh(4, 4, e, t);
	}
	function ch(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function lh(e, t, n) {
		n = n == null ? null : n.concat([e]), nh(4, 4, ch.bind(null, t, e), n);
	}
	function uh() {}
	function dh(e, t) {
		var n = wp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && hp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function fh(e, t) {
		var n = wp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && hp(t, r[1])) return r[0];
		if (r = e(), lp) {
			Ct(!0);
			try {
				e();
			} finally {
				Ct(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ph(e, t, n) {
		return n === void 0 || ap & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = v2(), V.lanes |= e, yy |= e, n);
	}
	function mh(e, t, n, r) {
		return ss(n, t) ? n : gf.current === null ? !(ap & 106) || ap & 0x40000000 && !(Y & 261930) ? (Cg = !0, e.memoizedState = n) : (e = v2(), V.lanes |= e, yy |= e, t) : (e = ph(e, n, r), ss(e, t) || (Cg = !0), e);
	}
	function hh(e, t, n, r, i) {
		var a = P.p;
		P.p = a !== 0 && 8 > a ? a : 8;
		var o = N.T, s = {};
		s.types = o === null ? null : o.types, N.T = s, eg(e, !1, t, n);
		try {
			var c = i(), l = N.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Eh(e, t, od(c, r), _2(e)) : Eh(e, t, r, _2(e));
		} catch (n) {
			Eh(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, _2());
		} finally {
			P.p = a, o !== null && s.types !== null && (o.types = s.types), N.T = o;
		}
	}
	function gh() {}
	function _h(e, t, n, r) {
		if (e.tag !== 5) throw Error(a(476));
		hh(e, vh(e).queue, t, ge, n === null ? gh : function() {
			return yh(e), n(r);
		});
	}
	function vh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ge,
			baseState: ge,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: nm,
				lastRenderedState: ge
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: nm,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function yh(e) {
		var t = vh(e);
		t.next === null && (t = e.alternate.memoizedState), Eh(e, t.next.queue, {}, _2());
	}
	function bh() {
		return _u(Cx);
	}
	function xh() {
		return wp().memoizedState;
	}
	function Sh() {
		return wp().memoizedState;
	}
	function Ch(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = _2();
					e = sf(n);
					var r = cf(t, e, n);
					r !== null && (b2(r, t, n), lf(r, t, n)), t = { cache: wu() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function wh(e, t, n) {
		var r = _2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, tg(e) ? ng(t, n) : (n = yc(e, t, n, r)) !== null && (b2(n, e, r), rg(n, t, r));
	}
	function Th(e, t, n) {
		Eh(e, t, n, _2());
	}
	function Eh(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (tg(e)) ng(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, ss(s, o)) return vc(e, t, i, 0), q === null && _c(), !1;
			} catch {}
			if ((n = yc(e, t, i, r)) !== null) return b2(n, e, r), rg(n, t, r), !0;
		}
		return !1;
	}
	function eg(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: h3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, tg(e)) {
			if (t) throw Error(a(479));
		} else (t = yc(e, n, r, 2)) !== null && b2(t, e, 2);
	}
	function tg(e) {
		var t = e.alternate;
		return e === V || t !== null && t === V;
	}
	function ng(e, t) {
		cp = sp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function rg(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, pn(e, n);
		}
	}
	var ig = {
		readContext: _u,
		use: em,
		useCallback: mp,
		useContext: mp,
		useEffect: mp,
		useImperativeHandle: mp,
		useLayoutEffect: mp,
		useInsertionEffect: mp,
		useMemo: mp,
		useReducer: mp,
		useRef: mp,
		useState: mp,
		useDebugValue: mp,
		useDeferredValue: mp,
		useTransition: mp,
		useSyncExternalStore: mp,
		useId: mp,
		useHostTransitionStatus: mp,
		useFormState: mp,
		useActionState: mp,
		useOptimistic: mp,
		useMemoCache: mp,
		useCacheRefresh: mp,
		useEffectEvent: mp
	}, ag = {
		readContext: _u,
		use: em,
		useCallback: function(e, t) {
			return Cp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: _u,
		useEffect: rh,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), th(4194308, 4, ch.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return th(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			th(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Cp();
			t = t === void 0 ? null : t;
			var r = e();
			if (lp) {
				Ct(!0);
				try {
					e();
				} finally {
					Ct(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Cp();
			if (n !== void 0) {
				var i = n(t);
				if (lp) {
					Ct(!0);
					try {
						n(t);
					} finally {
						Ct(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = wh.bind(null, V, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Cp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = fm(e);
			var t = e.queue, n = Th.bind(null, V, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: uh,
		useDeferredValue: function(e, t) {
			return ph(Cp(), e, t);
		},
		useTransition: function() {
			var e = fm(!1);
			return e = hh.bind(null, V, e.queue, !0, !1), Cp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = V, i = Cp();
			if (B) {
				if (n === void 0) throw Error(a(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(a(349));
				Y & 127 || sm(r, t, n);
			}
			i.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return i.queue = o, rh(lm.bind(null, r, o, e), [e]), r.flags |= 2048, Em(9, { destroy: void 0 }, cm.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Cp(), t = q.identifierPrefix;
			if (B) {
				var n = _l, r = gl;
				n = (r & ~(1 << 32 - wt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = up++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = pp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: bh,
		useFormState: xm,
		useActionState: xm,
		useOptimistic: function(e) {
			var t = Cp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = eg.bind(null, V, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: tm,
		useCacheRefresh: function() {
			return Cp().memoizedState = Ch.bind(null, V);
		},
		useEffectEvent: function(e) {
			var t = Cp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(a(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, og = {
		readContext: _u,
		use: em,
		useCallback: dh,
		useContext: _u,
		useEffect: ih,
		useImperativeHandle: lh,
		useInsertionEffect: oh,
		useLayoutEffect: sh,
		useMemo: fh,
		useReducer: rm,
		useRef: eh,
		useState: function() {
			return rm(nm);
		},
		useDebugValue: uh,
		useDeferredValue: function(e, t) {
			return mh(wp(), H.memoizedState, e, t);
		},
		useTransition: function() {
			var e = rm(nm)[0], t = wp().memoizedState;
			return [typeof e == "boolean" ? e : Ep(e), t];
		},
		useSyncExternalStore: om,
		useId: xh,
		useHostTransitionStatus: bh,
		useFormState: Sm,
		useActionState: Sm,
		useOptimistic: function(e, t) {
			return pm(wp(), H, e, t);
		},
		useMemoCache: tm,
		useCacheRefresh: Sh,
		useEffectEvent: ah
	}, sg = {
		readContext: _u,
		use: em,
		useCallback: dh,
		useContext: _u,
		useEffect: ih,
		useImperativeHandle: lh,
		useInsertionEffect: oh,
		useLayoutEffect: sh,
		useMemo: fh,
		useReducer: am,
		useRef: eh,
		useState: function() {
			return am(nm);
		},
		useDebugValue: uh,
		useDeferredValue: function(e, t) {
			var n = wp();
			return H === null ? ph(n, e, t) : mh(n, H.memoizedState, e, t);
		},
		useTransition: function() {
			var e = am(nm)[0], t = wp().memoizedState;
			return [typeof e == "boolean" ? e : Ep(e), t];
		},
		useSyncExternalStore: om,
		useId: xh,
		useHostTransitionStatus: bh,
		useFormState: Tm,
		useActionState: Tm,
		useOptimistic: function(e, t) {
			var n = wp();
			return H === null ? (n.baseState = e, [e, n.queue.dispatch]) : pm(n, H, e, t);
		},
		useMemoCache: tm,
		useCacheRefresh: Sh,
		useEffectEvent: ah
	};
	function cg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var lg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = sf(r);
			i.payload = t, n != null && (i.callback = n), (t = cf(e, i, r)) !== null && (b2(t, e, r), lf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = sf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = cf(e, i, r)) !== null && (b2(t, e, r), lf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = _2(), r = sf(n);
			r.tag = 2, t != null && (r.callback = t), (t = cf(e, r, n)) !== null && (b2(t, e, n), lf(t, e, n));
		}
	};
	function ug(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !cs(n, r) || !cs(i, a) : !0;
	}
	function dg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && lg.enqueueReplaceState(t, t.state, null);
	}
	function fg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = T({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function pg(e) {
		pc(e);
	}
	function mg(e) {
		console.error(e);
	}
	function hg(e) {
		pc(e);
	}
	function gg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function _g(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function vg(e, t, n) {
		return n = sf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			gg(e, t);
		}, n;
	}
	function yg(e) {
		return e = sf(e), e.tag = 3, e;
	}
	function bg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				_g(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			_g(t, n, r), typeof i != "function" && (i2 === null ? i2 = /* @__PURE__ */ new Set([this]) : i2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function xg(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && mu(t, n, i, !0), (n = xf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Sf === null ? a4() : n.alternate === null && vy === 0 && (vy = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === hd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), w4(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === hd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), w4(e, r, i)), !1;
				}
				throw Error(a(435, n.tag));
			}
			return w4(e, r, i), a4(), !1;
		}
		if (B) return (t = xf.current) === null ? (r !== El && (t = Error(a(423), { cause: r }), ou(cl(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = cl(r, n), i = vg(e.stateNode, r, i), uf(e, i), vy !== 4 && (vy = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== El && (e = Error(a(422), { cause: r }), ou(cl(e, n)))), !1;
		var o = Error(a(520), { cause: r });
		if (o = cl(o, n), wy === null ? wy = [o] : wy.push(o), vy !== 4 && (vy = 2), t === null) return !0;
		r = cl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = vg(n.stateNode, r, e), uf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (i2 === null || !i2.has(o)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = yg(i), bg(i, e, n, r), uf(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Sg = Error(a(461)), Cg = !1;
	function wg(e, t, n, r) {
		t.child = e === null ? nf(t, null, n, r) : tf(t, e.child, n, r);
	}
	function Tg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return gu(t), r = gp(e, t, n, o, a, i), s = bp(), e !== null && !Cg ? (xp(e, t, i), T_(e, t, i)) : (B && s && bl(t), t.flags |= 1, wg(e, t, r, i), t.child);
	}
	function Eg(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ec(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, e_(e, t, a, r, i)) : (e = nl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !E_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? cs : n, n(o, r) && e.ref === t.ref) return T_(e, t, i);
		}
		return t.flags |= 1, e = el(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function e_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (cs(a, r) && e.ref === t.ref) {
				if (Cg = !1, t.pendingProps = r = a, E_(e, i)) e.flags & 131072 && (Cg = !0);
				else return t.lanes = e.lanes, T_(e, t, i);
			}
		}
		return c_(e, t, n, r, i);
	}
	function t_(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return r_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ud(t, a === null ? null : a.cachePool), a === null ? yf() : vf(t, a), Tf(t);
			else return r = t.lanes = 536870912, r_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ud(t, null), yf(), Ef()) : (ud(t, a.cachePool), vf(t, a), Ef(), t.memoizedState = null);
		return wg(e, t, i, n), t.child;
	}
	function n_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function r_(e, t, n, r, i) {
		var a = ld();
		return a = a === null ? null : {
			parent: Cu._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ud(t, null), yf(), Tf(t), e !== null && mu(e, t, r, !0), t.childLanes = i, null;
	}
	function i_(e, t) {
		return t = __({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function a_(e, t, n) {
		return tf(t, e.child, null, n), e = i_(t, t.pendingProps), e.flags |= 2, ep(t), t.memoizedState = null, e;
	}
	function o_(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (B) {
				if (r.mode === "hidden") return e = i_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, n_(null, e);
				if (wf(t), (e = z) ? (e = s8(e, Tl), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hl === null ? null : {
						id: gl,
						overflow: _l
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = al(e), n.return = t, t.child = n, Cl = t, z = null)) : e = null, e === null) throw eu(t);
				return t.lanes = 536870912, null;
			}
			return i_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (wf(t), i) {
				if (t.flags & 256) t.flags &= -257, t = a_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(a(558));
			} else if (Cg || mu(e, t, n, !1), i = (n & e.childLanes) !== 0, Cg || i) {
				if (gf.current === null) {
					if ((r = q) !== null && (s = mn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, bc(e, s), b2(r, e, s), Sg;
					a4();
				}
				t = a_(e, t, n);
			} else e = o.treeContext, z = d8(s.nextSibling), Cl = t, B = !0, wl = null, Tl = !1, e !== null && Sl(t, e), t = i_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = el(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function s_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(a(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function c_(e, t, n, r, i) {
		return gu(t), n = gp(e, t, n, r, void 0, i), r = bp(), e !== null && !Cg ? (xp(e, t, i), T_(e, t, i)) : (B && r && bl(t), t.flags |= 1, wg(e, t, n, i), t.child);
	}
	function l_(e, t, n, r, i, a) {
		return gu(t), t.updateQueue = null, n = vp(t, r, n, i), _p(e), r = bp(), e !== null && !Cg ? (xp(e, t, a), T_(e, t, a)) : (B && r && bl(t), t.flags |= 1, wg(e, t, n, a), t.child);
	}
	function u_(e, t, n, r, i) {
		if (gu(t), t.stateNode === null) {
			var a = Cc, o = n.contextType;
			typeof o == "object" && o && (a = _u(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = lg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, af(t), o = n.contextType, a.context = typeof o == "object" && o ? _u(o) : Cc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (cg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && lg.enqueueReplaceState(a, a.state, null), pf(t, r, a, i), ff(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = fg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Cc, typeof u == "object" && u && (o = _u(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && dg(t, a, r, o), rf = !1;
			var f = t.memoizedState;
			a.state = f, pf(t, r, a, i), ff(), l = t.memoizedState, s || f !== l || rf ? (typeof d == "function" && (cg(t, n, d, r), l = t.memoizedState), (c = rf || ug(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, of(e, t), o = t.memoizedProps, u = fg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Cc, typeof l == "object" && l && (c = _u(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && dg(t, a, r, c), rf = !1, f = t.memoizedState, a.state = f, pf(t, r, a, i), ff();
			var p = t.memoizedState;
			o !== d || f !== p || rf || e !== null && e.dependencies !== null && hu(e.dependencies) ? (typeof s == "function" && (cg(t, n, s, r), p = t.memoizedState), (u = rf || ug(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && hu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, s_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = tf(t, e.child, null, i), t.child = tf(t, null, n, i)) : wg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = T_(e, t, i), e;
	}
	function d_(e, t, n, r) {
		return iu(), t.flags |= 256, wg(e, t, n, r), t.child;
	}
	var f_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function p_(e) {
		return {
			baseLanes: e,
			cachePool: dd()
		};
	}
	function m_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Sy), e;
	}
	function h_(e, t, n) {
		var r = t.pendingProps, i = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(tp.current & 2)), s && (i = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (B) {
				if (i ? Cf(t) : Ef(), (e = z) ? (e = s8(e, Tl), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hl === null ? null : {
						id: gl,
						overflow: _l
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = al(e), n.return = t, t.child = n, Cl = t, z = null)) : e = null, e === null) throw eu(t);
				return t.lanes = l8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, i ? (Ef(), i = t.mode, o = __({
				mode: "hidden",
				children: o
			}, i), r = rl(r, i, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = p_(n), r.childLanes = m_(e, s, n), t.memoizedState = f_, n_(null, r)) : (Cf(t), g_(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, i, o, s, c) {
				if (n) return t.flags & 256 ? (Cf(t), t.flags &= -257, v_(e, t, c)) : t.memoizedState === null ? (Ef(), o = i.fallback, s = t.mode, i = __({
					mode: "visible",
					children: i.children
				}, s), o = rl(o, s, c, null), o.flags |= 2, i.return = t, o.return = t, i.sibling = o, t.child = i, tf(t, e.child, null, c), i = t.child, i.memoizedState = p_(c), i.childLanes = m_(e, r, c), t.memoizedState = f_, n_(null, i)) : (Ef(), t.child = e.child, t.flags |= 128, null);
				if (Cf(t), l8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (i = Error(a(419)), i.stack = "", i.digest = r, ou({
						value: i,
						source: null,
						stack: null
					})), v_(e, t, c);
				}
				if (Cg || mu(e, t, c, !1), r = (c & e.childLanes) !== 0, Cg || r) {
					if (gf.current !== null) return v_(e, t, c);
					if ((r = q) !== null && (i = mn(r, c)) !== 0 && i !== s.retryLane) throw s.retryLane = i, bc(e, i), b2(r, e, i), Sg;
					return c8(o) || a4(), v_(e, t, c);
				}
				return c8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, z = d8(o.nextSibling), Cl = t, B = !0, wl = null, Tl = !1, e !== null && Sl(t, e), t = g_(t, i.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return i ? (Ef(), i = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = el(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (i = rl(i, o, n, null), i.flags |= 2) : i = el(l, i), i.return = t, r.return = t, r.sibling = i, t.child = r, n_(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = p_(n) : ((o = i.cachePool) === null ? o = dd() : (c = Cu._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: o
		}), r.memoizedState = i, r.childLanes = m_(e, s, n), t.memoizedState = f_, n_(e.child, r)) : (Cf(t), n = e.child, e = n.sibling, n = el(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function g_(e, t) {
		return t = __({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function __(e, t) {
		return e = Tc(22, e, null, t), e.lanes = 0, e;
	}
	function v_(e, t, n) {
		return tf(t, e.child, null, n), e = g_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function y_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), fu(e.return, t, n);
	}
	function b_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && ip(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function x_(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function S_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function C_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = tp.current;
		if (t.flags & 128) return np(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, np(t, o), i === "backwards" && e !== null ? (S_(e), wg(e, t, r, n), S_(e)) : wg(e, t, r, n), r = B ? fl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && y_(e, n, t);
			else if (e.tag === 19) y_(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = b_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, S_(t)), x_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && ip(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				x_(t, !0, n, null, a, r);
				break;
			case "together":
				x_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = b_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), x_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function w_(e, t, n) {
		var r = t.pendingProps;
		return uu(t, t.type, r.value), wg(e, t, r.children, n), t.child;
	}
	function T_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), yy |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (mu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(a(153));
		if (t.child !== null) {
			for (e = t.child, n = el(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = el(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function E_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && hu(e));
	}
	function e1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Cg = !0;
			else {
				if (!E_(e, n) && !(t.flags & 128)) return Cg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							Ce(t, t.stateNode.containerInfo), uu(t, Cu, e.memoizedState.cache), iu();
							break;
						case 27:
						case 5:
							Te(t);
							break;
						case 4:
							Ce(t, t.stateNode.containerInfo);
							break;
						case 10:
							uu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, wf(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return Cf(t), t.flags |= 128, null;
								r = mu(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? h_(e, t, n) : (Cf(t), (e = T_(e, t, n)) === null ? null : e.sibling);
							}
							Cf(t);
							break;
						case 19:
							if (t.flags & 128) return C_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (mu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return C_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), np(t, tp.current), r) break;
							return null;
						case 22: return t.lanes = 0, t_(e, t, n, t.pendingProps);
						case 24: uu(t, Cu, e.memoizedState.cache);
					}
					return T_(e, t, n);
				}(e, t, n);
				Cg = !!(e.flags & 131072);
			}
		} else Cg = !1, B && t.flags & 1048576 && yl(t, fl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = vd(t.elementType), t.type = e, typeof e == "function") Ec(e) ? (r = fg(e, r), t.tag = 1, t = u_(null, t, e, r, n)) : (t.tag = 0, t = c_(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === te) {
								t.tag = 11, t = Tg(null, t, e, r, n);
								break e;
							}
							if (i === ie) {
								t.tag = 14, t = Eg(null, t, e, r, n);
								break e;
							}
							if (i === M) {
								t.tag = 10, t.type = e, t = w_(null, t, n);
								break e;
							}
						}
						throw t = me(e) || e, Error(a(306, t, ""));
					}
				}
				return t;
			case 0: return c_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = fg(r, t.pendingProps), u_(e, t, r, i, n);
			case 3:
				e: {
					if (Ce(t, t.stateNode.containerInfo), e === null) throw Error(a(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					i = o.element, of(e, t), pf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, uu(t, Cu, r), r !== o.cache && pu(t, [Cu], n, !0), ff(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = d_(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = cl(Error(a(424)), t), ou(i), t = d_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, z = d8(e.firstChild), Cl = t, B = !0, wl = null, Tl = !0, n = nf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (iu(), r === i) {
							t = T_(e, t, n);
							break e;
						}
						wg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return s_(e, t), e === null ? (n = w8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : B || (t.stateNode = v6(t.type, t.pendingProps, xe.current, t)) : t.memoizedState = w8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Te(t), e === null && B && (r = t.stateNode = h8(t.type, t.pendingProps, xe.current), Cl = t, Tl = !0, i = z, eb(t.type) ? (f8 = i, z = d8(r.firstChild)) : z = i), wg(e, t, t.pendingProps.children, n), s_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && B && ((i = r = z) && ((r = a8(r, t.type, t.pendingProps, Tl)) === null ? i = !1 : (t.stateNode = r, Cl = t, z = d8(r.firstChild), Tl = !1, i = !0)), i || eu(t)), Te(t), i = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, y6(i, o) ? r = null : s !== null && y6(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = gp(e, t, yp, null, null, n), Cx._currentValue = i), s_(e, t), wg(e, t, r, n), t.child;
			case 6: return e === null && B && ((e = n = z) && ((n = o8(n, t.pendingProps, Tl)) === null ? e = !1 : (t.stateNode = n, Cl = t, z = null, e = !0)), e || eu(t)), null;
			case 13: return h_(e, t, n);
			case 4: return Ce(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = tf(t, null, r, n) : wg(e, t, r, n), t.child;
			case 11: return Tg(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, s_(e, t), wg(e, t, r, n), t.child;
			case 8:
			case 12: return wg(e, t, t.pendingProps.children, n), t.child;
			case 10: return w_(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, gu(t), i = _u(i), r = r(i), t.flags |= 1, wg(e, t, r, n), t.child;
			case 14: return Eg(e, t, t.type, t.pendingProps, n);
			case 15: return e_(e, t, t.type, t.pendingProps, n);
			case 19: return C_(e, t, n);
			case 31: return o_(e, t, n);
			case 22: return t_(e, t, n, t.pendingProps);
			case 24: return gu(t), r = _u(Cu), e === null ? ((i = ld()) === null && (i = q, o = wu(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), t.memoizedState = {
				parent: r,
				cache: i
			}, af(t), uu(t, Cu, i)) : ((e.lanes & n) !== 0 && (of(e, t), pf(t, null, null, n), ff()), i = e.memoizedState, o = t.memoizedState, i.parent === r ? (r = o.cache, uu(t, Cu, r), r !== i.cache && pu(t, [Cu], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), uu(t, Cu, r))), wg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : B && bl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : s_(e, t), wg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(a(156, t.tag));
	}
	function t1(e) {
		e.flags |= 4;
	}
	function n1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? dx(t, r) : dx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (n4()) e.flags |= 8192;
				else throw yd = hd, pd;
			}
		} else e.flags &= -16777217;
	}
	function r1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !fx(t)) {
			if (n4()) e.flags |= 8192;
			else throw yd = hd, pd;
		}
	}
	function i1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ln(), e.lanes |= t, Cy |= t);
	}
	function a1(e, t) {
		if (!B) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function U(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function o1(e, t, n) {
		var r = t.pendingProps;
		switch (xl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return U(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), du(Cu), we(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ru(t) ? t1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, au())), U(t), null;
			case 26:
				var i = t.type, o = t.memoizedState;
				return e === null ? (t1(t), o === null ? (U(t), n1(t, i, null, r, n)) : (U(t), r1(t, o))) : o ? o === e.memoizedState ? (U(t), t.flags &= -16777217) : (t1(t), U(t), r1(t, o)) : ((e = e.memoizedProps) !== r && t1(t), U(t), n1(t, i, e, r, n)), null;
			case 27:
				if (Ee(t), n = xe.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && t1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return U(t), t.subtreeFlags &= -33554433, null;
					}
					e = ye.current, ru(t) ? tu(t, e) : (e = h8(i, r, n), t.stateNode = e, t1(t));
				}
				return U(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Ee(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && t1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return U(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = ye.current, ru(t)) tu(t, o);
					else {
						var s = h6(xe.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(i, { is: r.is }) : s.createElement(i);
							}
						}
						o[bn] = t, o[xn] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, l6(o, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && t1(t);
					}
				}
				return U(t), t.subtreeFlags &= -33554433, n1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && t1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
					if (e = xe.current, ru(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (i = Cl) !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[bn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || s6(e.nodeValue, n))) || eu(t, !0);
					} else e = h6(e).createTextNode(r), e[bn] = t, t.stateNode = e;
				}
				return U(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ru(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(a(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(a(557));
							e[bn] = t;
						} else iu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						U(t), e = !1;
					} else n = au(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (ep(t), t) : (ep(t), null);
					if (t.flags & 128) throw Error(a(558));
				}
				return U(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = ru(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(a(318));
							if (i = t.memoizedState, !(i = i === null ? null : i.dehydrated)) throw Error(a(317));
							i[bn] = t;
						} else iu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						U(t), i = !1;
					} else i = au(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (ep(t), t) : (ep(t), null);
				}
				return ep(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), i1(t, t.updateQueue), U(t), null);
			case 4: return we(), e === null && w3(t.stateNode.containerInfo), t.flags |= 67108864, U(t), null;
			case 10: return du(t.type), U(t), null;
			case 19:
				if (rp(t), (r = t.memoizedState) === null) return U(t), null;
				if (i = !!(t.flags & 128), (o = r.rendering) === null) {
					if (i) a1(r, !1);
					else {
						if (vy !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = ip(e)) !== null) {
								for (t.flags |= 128, a1(r, !1), e = o.updateQueue, t.updateQueue = e, i1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) tl(n, e), n = n.sibling;
								return np(t, tp.current & 1 | 2), B && vl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && ft() > n2 && (t.flags |= 128, i = !0, a1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if ((e = ip(o)) !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, i1(t, e), a1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !B) return U(t), null;
						} else 2 * ft() - r.renderingStartTime > n2 && n !== 536870912 && (t.flags |= 128, i = !0, a1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = ft(), e.sibling = null, o = tp.current, o = i ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || B ? np(t, o) : (n = o, L(xf, t), L(tp, n), Sf === null && (Sf = t)), B && vl(t, r.treeForkCount), e;
				}
				return U(t), null;
			case 22:
			case 23: return ep(t), bf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (U(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : U(t), (n = t.updateQueue) !== null && i1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && I(cd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), du(Cu), U(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, U(t), null;
		}
		throw Error(a(156, t.tag));
	}
	function s1(e, t) {
		switch (xl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return du(Cu), we(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ee(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (ep(t), t.alternate === null) throw Error(a(340));
					iu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (ep(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(a(340));
					iu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return rp(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return we(), null;
			case 10: return du(t.type), null;
			case 22:
			case 23: return ep(t), bf(), e !== null && I(cd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return du(Cu), null;
			default: return null;
		}
	}
	function c1(e, t) {
		switch (xl(t), t.tag) {
			case 3:
				du(Cu), we();
				break;
			case 26:
			case 27:
			case 5:
				Ee(t);
				break;
			case 4:
				we();
				break;
			case 31:
				t.memoizedState !== null && ep(t);
				break;
			case 13:
				ep(t);
				break;
			case 19:
				rp(t);
				break;
			case 10:
				du(t.type);
				break;
			case 22:
			case 23:
				ep(t), bf(), e !== null && I(cd);
				break;
			case 24: du(Cu);
		}
	}
	function l1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function u1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function d1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				hf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function f1(e, t, n) {
		n.props = fg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function p1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = uc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = db(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new fb(e);
							p(e.child, !1, e8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function m1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function h1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) n8(e.stateNode, t[n]);
	}
	function g1(e) {
		for (var t = e.return; t !== null && (y1(t) && n8(e.stateNode, t.stateNode), !v1(t));) t = t.return;
	}
	function _1(e) {
		for (var t = e.return; t !== null && (y1(t) && r8(e.stateNode, t.stateNode), !v1(t));) t = t.return;
	}
	function v1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function y1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function b1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function x1(e, t, n) {
		try {
			var r = e.stateNode;
			d6(r, e.type, n, t), r[xn] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function S1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && eb(e.type) || e.tag === 4;
	}
	function C1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || S1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && eb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function w1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = pi)), h1(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (h1(e, r), r = null, eb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (w1(e, t, n, r), e = e.sibling; e !== null;) w1(e, t, n, r), e = e.sibling;
	}
	function T1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), h1(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (h1(e, r), r = null, eb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (T1(e, t, n, r), e = e.sibling; e !== null;) T1(e, t, n, r), e = e.sibling;
	}
	function E1(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			l6(t, r, n), t[bn] = e, t[xn] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var e0 = !1, t0 = null;
	function n0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (e0 = !0);
	}
	var r0 = null;
	function i0() {
		var e = r0;
		return r0 = null, e;
	}
	var a0 = 0;
	function o0(e, t, n, r, i) {
		return a0 = 0, s0(e.child, t, n, r, i);
	}
	function s0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = ob(o);
					r.push(s), s.view && (a = !0);
				} else a || ob(o).view && (a = !0);
				e0 = !0, rb(o, a0 === 0 ? t : t + "_" + a0, n), a0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || s0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function c0(e, t) {
		for (; e !== null;) e.tag === 5 ? ib(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || c0(e.child, t), e = e.sibling;
	}
	function l0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (l0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(a(544));
				var n = t.name;
				(t = fc(t.default, t.share)) !== "none" && (o0(e, n, t, null, !1) || c0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function u0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = uc(r, n), a = fc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? l0(e) : o0(e, i, a, null, !1) ? (l0(e), n.paired || t || y2(e, r.onEnter)) : c0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) u0(e, t), e = e.sibling;
		else l0(e);
	}
	function d0(e) {
		if (t0 !== null && t0.size !== 0) {
			var t = t0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = fc(n.default, n.share);
								if (a !== "none" && (o0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, y2(e, n.onShare)) : c0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					d0(e);
				}
				e = e.sibling;
			}
		}
	}
	function f0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = uc(t, e.stateNode), r = t0 === null ? void 0 : t0.get(n), i = fc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (o0(e, n, i, null, !1) ? r === void 0 ? y2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, t0.delete(n), y2(e, t.onShare)) : c0(e.child, !1)), t0 !== null && d0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) f0(e), e = e.sibling;
		else t0 !== null && d0(e);
	}
	function p0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = uc(t, e.stateNode);
				t = fc(t.default, t.update), e.flags &= -5, t !== "none" && o0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && p0(e);
			e = e.sibling;
		}
	}
	function m0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, c0(e.child, !1));
				}
				m0(e);
			}
			e = e.sibling;
		}
	}
	function h0(e) {
		if (e.tag === 30) e.stateNode.paired = null, c0(e.child, !1), m0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) h0(e), e = e.sibling;
		else m0(e);
	}
	function g0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? c0(e.child, !1) : e.subtreeFlags & 33554432 && g0(e), e = e.sibling;
	}
	function _0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && a0 < a.length) {
					var l = a[a0], u = ob(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && rb(c, a0 === 0 ? n : n + "_" + a0, i), s && e.flags & 4 || (r0 === null && (r0 = []), r0.push(c, a0 === 0 ? r : r + "_" + a0, t.memoizedProps)), a0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : _0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function v0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = uc(n, r), a = fc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				a0 = 0, i = _0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || y2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && v0(e, t);
			e = e.sibling;
		}
	}
	var y0 = !1, W = !1, b0 = !1, x0 = !1, S0 = typeof WeakSet == "function" ? WeakSet : Set, C0 = null, w0 = !1, T0 = !1, E0 = !1, ev = !1;
	function tv(e, t, n) {
		if (e = e.containerInfo, p6 = r5, e = ps(e), ms(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (m6 = {
			focusedElem: e,
			selectionRange: r
		}, r5 = !1, n = (n & 335544064) === n, C0 = t, t = n ? 9270 : 1024; C0 !== null;) {
			if (e = C0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && f0(r[a]);
			if (e.alternate === null && e.flags & 2) n && n0(e), nv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && f0(r), nv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && n0(e), nv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, C0 = r) : (n && p0(e), nv(n));
			}
		}
		t0 = null;
	}
	function nv(e) {
		for (; C0 !== null;) {
			var t = C0, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = fg(t.type, i);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) i8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								i8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = uc(r.memoizedProps, r.stateNode), i = t.memoizedProps, (i = fc(i.default, i.update)) !== "none" && o0(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(a(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, C0 = r;
				break;
			}
			C0 = t.return;
		}
	}
	function rv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				xv(e, n), r & 4 && l1(5, n);
				break;
			case 1:
				if (xv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = fg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && d1(n), r & 512 && p1(n, n.return);
				break;
			case 3:
				if (xv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						hf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && E1(n);
			case 26:
			case 5:
				xv(e, n), t === null && r & 4 && b1(n), r & 512 && p1(n, n.return);
				break;
			case 12:
				xv(e, n);
				break;
			case 31:
				xv(e, n), r & 4 && dv(e, n);
				break;
			case 13:
				xv(e, n), r & 4 && fv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = e3.bind(null, n), u8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || y0)) {
					var a = t !== null && t.memoizedState !== null || W;
					t = y0, i = W, y0 = r, (W = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Cv(e, n, r)) : xv(e, n), y0 = t, W = i;
				}
				break;
			case 30:
				xv(e, n), r & 512 && p1(n, n.return);
				break;
			case 7: r & 512 && p1(n, n.return);
			default: xv(e, n);
		}
	}
	function iv(e, t) {
		for (e = e.child; e !== null;) av(e, t), e = e.sibling;
	}
	function av(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				ov(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, R = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? nb(s, !0) : nb(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && iv(e, t);
				break;
			default: iv(e, t);
		}
	}
	function ov(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						av(n, r);
						break e;
					case 22:
						n.memoizedState === null && ov(n, r);
						break e;
					default: ov(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function sv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, sv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && nr(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var G = null, cv = !1;
	function lv(e, t, n) {
		for (n = n.child; n !== null;) uv(e, t, n), n = n.sibling;
	}
	function uv(e, t, n) {
		if (St && typeof St.onCommitFiberUnmount == "function") try {
			St.onCommitFiberUnmount(xt, n);
		} catch {}
		switch (n.tag) {
			case 26:
				W || m1(n, t), lv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !W && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				W || m1(n, t), _1(n);
				var r = G, i = cv;
				eb(n.type) && (G = n.stateNode, cv = !1), lv(e, t, n), g8(n.stateNode, n.type, n.memoizedProps), G = r, cv = i;
				break;
			case 5: W || m1(n, t), _1(n);
			case 6:
				if (n.tag === 6 && _1(n), r = G, i = cv, G = null, lv(e, t, n), G = r, cv = i, G !== null) {
					if (cv) try {
						(G.nodeType === 9 ? G.body : G.nodeName === "HTML" ? G.ownerDocument.body : G).removeChild(n.stateNode), R = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						G.removeChild(n.stateNode), R = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				G !== null && (cv ? (e = G, tb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), t7(e)) : tb(G, n.stateNode));
				break;
			case 4:
				r = G, i = cv, G = n.stateNode.containerInfo, cv = !0, lv(e, t, n), G = r, cv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				u1(2, n, t), W || u1(4, n, t), lv(e, t, n);
				break;
			case 1:
				W || (m1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && f1(n, t, r)), lv(e, t, n);
				break;
			case 21:
				lv(e, t, n);
				break;
			case 22:
				W = (r = W) || n.memoizedState !== null, lv(e, t, n), W = r;
				break;
			case 30:
				m1(n, t), lv(e, t, n);
				break;
			case 7:
				W || m1(n, t), lv(e, t, n);
				break;
			default: lv(e, t, n);
		}
	}
	function dv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				t7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function fv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			t7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function pv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new S0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new S0()), t;
				default: throw Error(a(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = t3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function mv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var o = r[i], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (eb(l.type)) {
							G = l.stateNode, cv = !1;
							break e;
						}
						break;
					case 5:
						G = l.stateNode, cv = !1;
						break e;
					case 3:
					case 4:
						G = l.stateNode.containerInfo, cv = !0;
						break e;
				}
				l = l.return;
			}
			if (G === null) throw Error(a(160));
			uv(s, c, o), G = null, cv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) gv(t, e, n), t = t.sibling;
	}
	var hv = null;
	function gv(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				mv(t, e, n), _v(e), i & 4 && (u1(3, e, e.return), l1(3, e), u1(5, e, e.return));
				break;
			case 1:
				mv(t, e, n), _v(e), i & 512 && (W || r === null || m1(r, r.return)), i & 64 && y0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = hv, mv(t, e, n), _v(e), i & 512 && (W || r === null || m1(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (y0) e.stateNode = v6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = i.getElementsByTagName("title")[0]) || r[er] || r[bn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector("head > title"))), l6(r, t, n), r[bn] = e, sr(r), t = r;
												break e;
											case "link":
												if (o = lx("link", "href", i).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = i.createElement(t), l6(r, t, n), i.head.appendChild(r);
												break;
											case "meta":
												if (o = lx("meta", "content", i).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = i.createElement(t), l6(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(a(468, t));
										}
										r[bn] = e, sr(r), t = r;
									}
									e.stateNode = t;
								}
							} else y0 || ux(o, e.type, e.stateNode);
						} else e.stateNode = ix(o, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && x1(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode) === null || W || t.parentNode.removeChild(t) : i.count--, n === null ? y0 || ux(o, e.type, e.stateNode) : ix(o, n, e.memoizedProps));
				}
				break;
			case 27:
				mv(t, e, n), _v(e), i & 512 && (W || r === null || m1(r, r.return)), r !== null && i & 4 && x1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = b0, b0 = !1, mv(t, e, n), b0 = o, _v(e), i & 512 && (W || r === null || m1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						ai(t, ""), R = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, x1(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (x0 = !0);
				break;
			case 6:
				if (mv(t, e, n), _v(e), i & 4) {
					if (e.stateNode === null) throw Error(a(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, R = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (R = !1, cx = null, o = hv, hv = b8(t.containerInfo), mv(t, e, n), hv = o, _v(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					t7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				x0 && (x0 = !1, vv(e)), R = !1;
				break;
			case 4:
				i = b0, b0 = y0, r = gr(), o = hv, hv = b8(e.stateNode.containerInfo), mv(t, e, n), _v(e), hv = o, R && T0 && (E0 = !0), R = r, b0 = i;
				break;
			case 12:
				mv(t, e, n), _v(e);
				break;
			case 31:
				mv(t, e, n), _v(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 13:
				mv(t, e, n), _v(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (e2 = ft()), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = y0, l = W, u = b0;
				y0 = c || o, b0 = u || o, W = l || s, mv(t, e, n), W = l, b0 = u, y0 = c, _v(e), i & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || y0 || W || (t = s || W, n = y0, r = W, y0 = o || y0, W = t, Sv(e, 2), y0 = n, W = r), !o && b0 || iv(e, o)), i & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, pv(e, n));
				break;
			case 19:
				mv(t, e, n), _v(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 30:
				i & 512 && (W || r === null || m1(r, r.return)), i = gr(), o = T0, s = (n & 335544064) === n, c = e.memoizedProps, T0 = s && fc(c.default, c.update) !== "none", mv(t, e, n), _v(e), s && r !== null && R && (e.flags |= 4), T0 = o, R = i;
				break;
			case 21: break;
			case 7: i & 512 && (W || r === null || m1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: mv(t, e, n), _v(e);
		}
	}
	function _v(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (S1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (y1(i)) {
						var o = i.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (v1(i)) break;
					i = i.return;
				}
				var s = r;
				if (n == null) throw Error(a(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						T1(e, C1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (ai(l, ""), n.flags &= -33), T1(e, C1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						w1(e, C1(e), u, s);
						break;
					default: throw Error(a(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function vv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			vv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, r5 = !0, t.reset(), r5 = !1), e = e.sibling;
		}
	}
	function yv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) bv(t, e), t = t.sibling;
		else v0(t, !1);
	}
	function bv(e, t) {
		var n = e.alternate;
		if (n === null) u0(e, !1);
		else switch (e.tag) {
			case 3:
				if (ev = w0 = !1, i0(), yv(t, e), !w0 && !E0) {
					if ((e = r0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						ib(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), ev = !0;
				}
				r0 = null;
				break;
			case 5:
				yv(t, e);
				break;
			case 4:
				r = w0, w0 = !1, yv(t, e), w0 && (E0 = !0), w0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? yv(t, e) : u0(e, !1));
				break;
			case 30:
				r = w0, i = i0(), w0 = !1, yv(t, e), w0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = uc(a, o), o = uc(n.memoizedProps, o);
				var s = fc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, a0 = 0, t = _0(e, n, t, o, s, a, !0), a0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (y2(e, e.memoizedProps.onUpdate), r0 = i) : i !== null && (i.push.apply(i, r0), r0 = i), w0 = e.flags & 32 ? !0 : r;
				break;
			default: yv(t, e);
		}
	}
	function xv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) rv(e, t.alternate, t), t = t.sibling;
	}
	function Sv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					u1(4, n, n.return), Sv(n, r);
					break;
				case 1:
					m1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && f1(n, n.return, i), Sv(n, r);
					break;
				case 27: r & 2 && g8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					m1(n, n.return), n.tag !== 5 && n.tag !== 27 || _1(n), Sv(n, r);
					break;
				case 6:
					_1(n);
					break;
				case 26:
					m1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || W || i.parentNode.removeChild(i), Sv(n, r);
					break;
				case 22:
					n.memoizedState === null && Sv(n, r);
					break;
				case 30:
					m1(n, n.return), Sv(n, r);
					break;
				case 7: m1(n, n.return);
				default: Sv(n, r);
			}
			e = e.sibling;
		}
	}
	function Cv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Cv(i, a, n), l1(4, a);
					break;
				case 1:
					if (Cv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) mf(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && d1(a), p1(a, a.return);
					break;
				case 27: n & 2 && E1(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || g1(a), Cv(i, a, n), s && r === null && o & 4 && b1(a), p1(a, a.return);
					break;
				case 6:
					g1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || y0 || ux(b8(c.ownerDocument), a.type, c), Cv(i, a, n), s && r === null && o & 4 && b1(a), p1(a, a.return);
					break;
				case 12:
					Cv(i, a, n);
					break;
				case 31:
					Cv(i, a, n), s && o & 4 && dv(i, a);
					break;
				case 13:
					Cv(i, a, n), s && o & 4 && fv(i, a);
					break;
				case 22:
					a.memoizedState === null && Cv(i, a, n), p1(a, a.return);
					break;
				case 30:
					Cv(i, a, n), p1(a, a.return);
					break;
				case 7: p1(a, a.return);
				default: Cv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function wv(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Tu(n));
	}
	function Tv(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && Tu(e));
	}
	function Ev(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ey(e, t, n, r), t = t.sibling;
		else i && g0(t);
	}
	function ey(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && h0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Ev(e, t, n, r), a & 2048 && l1(9, t);
				break;
			case 1:
				Ev(e, t, n, r);
				break;
			case 3:
				Ev(e, t, n, r), i && ev && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && Tu(a)));
				break;
			case 12:
				if (a & 2048) {
					Ev(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Ev(e, t, n, r);
				break;
			case 31:
			case 13:
				Ev(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && h0(t), o._visibility & 2 ? Ev(e, t, n, r) : (o._visibility |= 2, ty(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && h0(s), o._visibility & 2 ? Ev(e, t, n, r) : ny(e, t)), a & 2048 && wv(s, t);
				break;
			case 24:
				Ev(e, t, n, r), a & 2048 && Tv(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (c0(a.child, !0), c0(t.child, !0)), Ev(e, t, n, r);
				break;
			default: Ev(e, t, n, r);
		}
	}
	function ty(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					ty(a, o, s, c, i), l1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, ty(a, o, s, c, i)) : u._visibility & 2 ? ty(a, o, s, c, i) : ny(a, o), i && l & 2048 && wv(o.alternate, o);
					break;
				case 24:
					ty(a, o, s, c, i), i && l & 2048 && Tv(o.alternate, o);
					break;
				default: ty(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ny(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ny(n, r), i & 2048 && wv(r.alternate, r);
					break;
				case 24:
					ny(n, r), i & 2048 && Tv(r.alternate, r);
					break;
				default: ny(n, r);
			}
			t = t.sibling;
		}
	}
	var ry = 8192;
	function iy(e, t, n) {
		if (e.subtreeFlags & ry) for (e = e.child; e !== null;) ay(e, t, n), e = e.sibling;
	}
	function ay(e, t, n) {
		switch (e.tag) {
			case 26:
				iy(e, t, n), e.flags & ry && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && mx(n, e)) : hx(n, hv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				iy(e, t, n), e.flags & ry && (e = e.stateNode, (t & 335544128) === t && mx(n, e));
				break;
			case 3:
			case 4:
				var r = hv;
				hv = b8(e.stateNode.containerInfo), iy(e, t, n), hv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = ry, ry = 16777216, iy(e, t, n), ry = r) : iy(e, t, n));
				break;
			case 30:
				if ((e.flags & ry) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, t0 === null && (t0 = /* @__PURE__ */ new Map()), t0.set(r, i);
				}
				iy(e, t, n);
				break;
			default: iy(e, t, n);
		}
	}
	function oy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function sy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				C0 = r, uy(r, e);
			}
			oy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) cy(e), e = e.sibling;
	}
	function cy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				sy(e), e.flags & 2048 && u1(9, e, e.return);
				break;
			case 3:
			case 12:
				sy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ly(e)) : sy(e);
				break;
			default: sy(e);
		}
	}
	function ly(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				C0 = r, uy(r, e);
			}
			oy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					u1(8, t, t.return), ly(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, ly(t));
					break;
				default: ly(t);
			}
			e = e.sibling;
		}
	}
	function uy(e, t) {
		for (; C0 !== null;) {
			var n = C0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					u1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Tu(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, C0 = r;
			else for (n = e; C0 !== null;) {
				r = C0;
				var i = r.sibling, a = r.return;
				if (sv(r), r === n) {
					C0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, C0 = i;
					break;
				}
				C0 = a;
			}
		}
	}
	var dy = {
		getCacheForType: function(e) {
			var t = _u(Cu), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return _u(Cu).controller.signal;
		}
	}, fy = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, py = null, my = !1, hy = !1, gy = !1, _y = 0, vy = 0, yy = 0, by = 0, xy = 0, Sy = 0, Cy = 0, wy = null, Ty = null, Ey = !1, e2 = 0, t2 = 0, n2 = 1e400, r2 = null, i2 = null, a2 = 0, o2 = null, s2 = null, c2 = 0, l2 = 0, u2 = null, d2 = null, f2 = null, p2 = null, m2 = null, h2 = 0, g2 = null;
	function _2() {
		return K & 2 && Y !== 0 ? Y & -Y : N.T === null ? _n() : h3();
	}
	function v2() {
		if (Sy === 0) {
			if (!(Y & 536870912) || B) {
				var e = tn;
				!((tn <<= 1) & 3932160) && (tn = 262144), Sy = e;
			} else Sy = 536870912;
		}
		return (e = xf.current) !== null && (e.flags |= 32), Sy;
	}
	function y2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = db(uc(e.memoizedProps, n))), p2 === null && (p2 = []), p2.push(t.bind(null, r));
		}
	}
	function b2(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (e4(e, 0), w2(e, Y, Sy, !1)), dn(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (by |= n), vy === 4 && w2(e, Y, Sy, !1)), c3(e));
	}
	function x2(e, t, n) {
		if (K & 6) throw Error(a(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || on(e, t), i = r ? function(e, t) {
			var n = K;
			K |= 2;
			var r = r4(), i = i4();
			q !== e || Y !== t ? (r2 = null, n2 = ft() + 500, e4(e, t)) : hy = on(e, t);
			e: do
				try {
					if (X !== 0 && J !== null) {
						t = J;
						var o = py;
						t: switch (X) {
							case 1:
								X = 0, py = null, d4(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (gd(o)) {
									X = 0, py = null, u4(t);
									break;
								}
								t = function() {
									X !== 2 && X !== 9 || q !== e || (X = 7), c3(e);
								}, o.then(t, t);
								break e;
							case 3:
								X = 7;
								break e;
							case 4:
								X = 5;
								break e;
							case 7:
								gd(o) ? (X = 0, py = null, u4(t)) : (X = 0, py = null, d4(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (J.tag) {
									case 26: s = J.memoizedState;
									case 5:
									case 27:
										var c = J;
										if (s ? fx(s) : c.stateNode.complete) {
											X = 0, py = null;
											var l = c.sibling;
											if (l !== null) J = l;
											else {
												var u = c.return;
												u === null ? J = null : (J = u, f4(u));
											}
											break t;
										}
								}
								X = 0, py = null, d4(e, t, o, 5);
								break;
							case 6:
								X = 0, py = null, d4(e, t, o, 6);
								break;
							case 8:
								E2(), vy = 6;
								break e;
							default: throw Error(a(462));
						}
					}
					c4();
					break;
				} catch (t) {
					t4(e, t);
				}
			while (1);
			return lu = cu = null, N.H = r, N.A = i, K = n, J === null ? (q = null, Y = 0, _c(), vy) : 0;
		}(e, t) : o4(e, t, !0), o = r;
		do {
			if (i === 0) {
				hy && !r && w2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !C2(n)) i = o4(e, t, !1), o = !1;
			else {
				if (i === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							i = wy;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (e4(c, s).flags |= 256), (s = o4(c, s, !1)) !== 2 && s !== 6) {
								if (gy && !l) {
									c.errorRecoveryDisabledLanes |= o, by |= o, i = 4;
									break e;
								}
								o = Ty, Ty = i, o !== null && (Ty === null ? Ty = o : Ty.push.apply(Ty, o));
							}
							i = s;
						}
						if (o = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					e4(e, 0), w2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = i) {
						case 0:
						case 1: throw Error(a(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							w2(r, t, Sy, !my);
							break e;
						case 2:
							Ty = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(a(329));
					}
					if ((t & 62914560) === t && (i = e2 + 300 - ft(), 10 < i)) {
						if (w2(r, t, Sy, !my), an(r, 0, !0) !== 0) break e;
						c2 = t, r.timeoutHandle = x6(S2.bind(null, r, n, Ty, r2, Ey, t, Sy, by, Cy, my, o, "Throttled", -0, 0), i);
						break e;
					}
					S2(r, n, Ty, r2, Ey, t, Sy, by, Cy, my, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		c3(e);
	}
	function S2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: pi
		}, t0 = null, ay(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = vx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? e2 - ft() : (a & 4194048) === a ? t2 - ft() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && xx(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && xx(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && gx === 0 && (gx = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && f6(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && f6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && xx(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > gx ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (c2 = a, e.cancelPendingCommit = m(m4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), w2(e, a, o, !l)) : m4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function C2(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!ss(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function w2(e, t, n, r) {
		t = sn(e, t), t &= ~xy, t &= ~by, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - wt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && fn(e, n, t);
	}
	function T2() {
		return K & 6 ? !0 : (l3(0, !1), !1);
	}
	function E2() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, lu = cu = null, Sp(e), Sd = null, Cd = 0, e = J;
			for (; e !== null;) c1(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function e4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, S6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), c2 = 0, E2(), q = e, J = n = el(e.current, null), Y = t, X = 0, py = null, my = !1, hy = on(e, t), gy = !1, Cy = Sy = xy = by = yy = vy = 0, Ty = wy = null, Ey = !1, _y = sn(e, t), _c(), n;
	}
	function t4(e, t) {
		V = null, N.H = ig, t === fd || t === md ? (t = bd(), X = 3) : t === pd ? (t = bd(), X = 4) : X = t === Sg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, py = t, J === null && (vy = 1, gg(e, cl(t, e.current)));
	}
	function n4() {
		var e = xf.current;
		return e === null ? !0 : (Y & 4194048) === Y ? Sf === null : (Y & 62914560) === Y || Y & 536870912 ? e === Sf : !1;
	}
	function r4() {
		var e = N.H;
		return N.H = ig, e === null ? ig : e;
	}
	function i4() {
		var e = N.A;
		return N.A = dy, e;
	}
	function a4() {
		vy = 4, my || (Y & 4194048) !== Y && xf.current !== null || (hy = !0), !(yy & 0x7ffffff) && !(by & 0x7ffffff) || q === null || w2(q, Y, Sy, !1);
	}
	function o4(e, t, n) {
		var r = K;
		K |= 2;
		var i = r4(), a = i4();
		(q !== e || Y !== t) && (r2 = null, e4(e, t)), t = !1;
		var o = vy;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = py;
					switch (X) {
						case 8:
							E2(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							xf.current === null && (t = !0);
							var l = X;
							if (X = 0, py = null, d4(e, s, c, l), n && hy) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, py = null, d4(e, s, c, l);
					}
				}
				s4(), o = vy;
				break;
			} catch (t) {
				t4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, lu = cu = null, K = r, N.H = i, N.A = a, J === null && (q = null, Y = 0, _c()), o;
	}
	function s4() {
		for (; J !== null;) l4(J);
	}
	function c4() {
		for (; J !== null && !ut();) l4(J);
	}
	function l4(e) {
		var t = e1(e.alternate, e, _y);
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : J = t;
	}
	function u4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = l_(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = l_(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				Sp(t);
				var r = t;
				r === Cl && (B ? (nu(r), r.tag === 5 && r.stateNode != null && (z = r.stateNode)) : (nu(r), B = !0));
			default: c1(n, t), t = J = tl(t, _y), t = e1(n, t, _y);
		}
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : J = t;
	}
	function d4(e, t, n, r) {
		lu = cu = null, Sp(t), Sd = null, Cd = 0;
		var i = t.return;
		try {
			if (xg(e, i, t, n, Y)) {
				vy = 1, gg(e, cl(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			vy = 1, gg(e, cl(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (B || r === 1 ? e = !0 : hy || Y & 536870912 ? e = !1 : (my = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = xf.current) !== null && r.tag === 13 && (r.flags |= 16384)), p4(t, e)) : f4(t);
	}
	function f4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				p4(t, my);
				return;
			}
			e = t.return;
			var n = o1(t.alternate, t, _y);
			if (n !== null) {
				J = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		vy === 0 && (vy = 5);
	}
	function p4(e, t) {
		do {
			var n = s1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		vy = 6, J = null;
	}
	function m4(e, t, n, r, i, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			x4();
		while (a2 !== 0);
		if (K & 6) throw Error(a(327));
		if (t !== null) {
			if (t === e.current) throw Error(a(177));
			e === q && (J = q = null, Y = 0), s2 = t, o2 = e, c2 = n, u2 = i, d2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (l2 = s, s |= gc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - wt(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && fn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), p2 = null, (n & 335544064) === n ? (m2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (m2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return ct(e, t);
				}(gt, function() {
					return S4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), e0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = N.T, N.T = null, i = P.p, P.p = 2, a = K, K |= 4;
					try {
						tv(e, t, n);
					} finally {
						K = a, P.p = i, N.T = r;
					}
				}
				a2 = 1, e0 ? f2 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += px(f)) > gx) {
												s.length = o;
												break;
											}
											f = new Promise(lb.bind(f)), s.push(f);
										}
									}
								}
								if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
									return setTimeout(e, 500);
								})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
								if (i(), n) return n.finished.then(a, a);
								a();
							},
							types: n
						});
						l.__reactViewTransition = u;
						var d = [];
						return u.ready.then(function() {
							for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
								var n = e[t], r = n.effect, i = r.pseudoElement;
								if (i != null && i.startsWith("::view-transition")) {
									d.push(n), n = r.getKeyframes();
									for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
										var u = n[c], f = u.width;
										if (i === void 0) i = f;
										else if (i !== f) {
											s = !1;
											break;
										}
										if (f = u.height, a === void 0) a = f;
										else if (a !== f) {
											s = !1;
											break;
										}
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
								}
								e !== null && c(e);
							} finally {
								r(), i(), o();
							}
						}), u.finished.finally(function() {
							for (var e = 0; e < d.length; e++) d[e].cancel();
							l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
						}), u;
					} catch {
						return r(), i(), o(), null;
					}
				}(o, e.containerInfo, m2, _4, v4, g4, y4, S4, h4, null, null) : (_4(), v4(), y4());
			}(e, t, n, s, c, l, f);
		}
	}
	function h4(e) {
		a2 !== 0 && (0, o2.onRecoverableError)(e, { componentStack: null });
	}
	function g4() {
		a2 === 3 && (a2 = 0, bv(s2, o2), a2 = 4);
	}
	function _4() {
		if (a2 === 1) {
			a2 = 0;
			var e = o2, t = s2, n = c2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = N.T, N.T = null;
				var i = P.p;
				P.p = 2;
				var a = K;
				K |= 4;
				try {
					T0 = E0 = !1, gv(t, e, n), n = m6;
					var o = ps(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && fs(s.ownerDocument.documentElement, s)) {
						if (c !== null && ms(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ds(s, h), v = ds(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					r5 = !!p6, m6 = p6 = null;
				} finally {
					K = a, P.p = i, N.T = r;
				}
			}
			e.current = t, a2 = 2;
		}
	}
	function v4() {
		if (a2 === 2) {
			a2 = 0;
			var e = o2, t = s2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = N.T, N.T = null;
				var r = P.p;
				P.p = 2;
				var i = K;
				K |= 4;
				try {
					rv(e, t.alternate, t);
				} finally {
					K = i, P.p = r, N.T = n;
				}
			}
			a2 = 3;
		}
	}
	function y4() {
		if (a2 === 4 || a2 === 3) {
			a2 = 0;
			var e = f2;
			f2 = null, dt();
			var t = o2, n = s2, r = c2, i = d2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? a2 = 5 : (a2 = 0, s2 = o2 = null, b4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (i2 = null), gn(r), n = n.stateNode, St && typeof St.onCommitFiberRoot == "function") try {
				St.onCommitFiberRoot(xt, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = N.T, a = P.p, P.p = 2, N.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					N.T = n, P.p = a;
				}
			}
			if (i = p2, o = m2, m2 = null, i !== null && (p2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			c2 & 3 && x4(), c3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === g2 ? h2++ : (h2 = 0, g2 = t) : (h2 = 0, g2 = null), l3(0, !1);
		}
	}
	function b4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, Tu(t));
	}
	function x4() {
		return f2 !== null && (f2.skipTransition(), f2 = null), _4(), v4(), y4(), S4();
	}
	function S4() {
		if (a2 !== 5) return !1;
		var e = o2, t = l2;
		l2 = 0;
		var n = gn(c2), r = N.T, i = P.p;
		try {
			P.p = 32 > n ? 32 : n, N.T = null, n = u2, u2 = null;
			var o = o2, s = c2;
			if (a2 = 0, s2 = o2 = null, c2 = 0, K & 6) throw Error(a(331));
			var c = K;
			if (K |= 4, cy(o.current), ey(o, o.current, s, n), K = c, l3(0, !1), St && typeof St.onPostCommitFiberRoot == "function") try {
				St.onPostCommitFiberRoot(xt, o);
			} catch {}
			return !0;
		} finally {
			P.p = i, N.T = r, b4(e, t);
		}
	}
	function C4(e, t, n) {
		t = cl(n, t), t = vg(e.stateNode, t, 2), (e = cf(e, t, 2)) !== null && (dn(e, 2), c3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) C4(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				C4(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (i2 === null || !i2.has(r))) {
					e = cl(n, e), n = yg(2), (r = cf(t, n, 2)) !== null && (bg(n, r, t, e), dn(r, 2), c3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function w4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new fy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (gy = !0, i.add(n), e = T4.bind(null, e, t, n), t.then(e, e));
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (vy === 4 || vy === 3 && (Y & 62914560) === Y && 300 > ft() - e2 ? K & 2 ? xy |= n : e4(e, 0) : xy |= n, Cy === Y && (Cy = 0)), c3(e);
	}
	function E4(e, t) {
		t === 0 && (t = ln()), (e = bc(e, t)) !== null && (dn(e, t), c3(e));
	}
	function e3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), E4(e, n);
	}
	function t3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(a(314));
		}
		r !== null && r.delete(t), E4(e, n);
	}
	var n3 = null, r3 = null, i3 = !1, a3 = !1, o3 = !1, s3 = 0;
	function c3(e) {
		e !== r3 && e.next === null && (r3 === null ? n3 = r3 = e : r3 = r3.next = e), a3 = !0, i3 || (i3 = !0, T6(function() {
			K & 6 ? ct(mt, u3) : d3();
		}));
	}
	function l3(e, t) {
		if (!o3 && a3) {
			o3 = !0;
			do
				for (var n = !1, r = n3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - wt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, m3(r, a));
						} else a = Y, !((a = an(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || on(r, a) || (n = !0, m3(r, a));
					}
					r = r.next;
				}
			while (n);
			o3 = !1;
		}
	}
	function u3() {
		d3();
	}
	function d3() {
		a3 = i3 = !1;
		var e = 0;
		s3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== b6 && (b6 = e, !0) : (b6 = null, !1);
		}() && (e = s3);
		for (var t = ft(), n = null, r = n3; r !== null;) {
			var i = r.next, a = f3(r, t);
			a === 0 ? (r.next = null, n === null ? n3 = i : n.next = i, i === null && (r3 = n)) : (n = r, (e !== 0 || a & 3) && (a3 = !0)), r = i;
		}
		a2 !== 0 && a2 !== 5 || l3(e, !1), s3 !== 0 && (s3 = 0);
	}
	function f3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - wt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = cn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = an(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && lt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || on(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && lt(r), gn(n)) {
				case 2:
				case 8:
					n = ht;
					break;
				case 32:
					n = gt;
					break;
				case 268435456:
					n = vt;
					break;
				default: n = gt;
			}
			return r = p3.bind(null, e), n = ct(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && lt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function p3(e, t) {
		if (a2 !== 0 && a2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (x4() && e.callbackNode !== n) return null;
		var r = Y;
		return (r = an(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (x2(e, r, t), f3(e, ft()), e.callbackNode != null && e.callbackNode === n ? p3.bind(null, e) : null);
	}
	function m3(e, t) {
		if (x4()) return null;
		x2(e, t, !0);
	}
	function h3() {
		if (s3 === 0) {
			var e = rd;
			e === 0 && (e = en, !((en <<= 1) & 261888) && (en = 256)), s3 = e;
		}
		return s3;
	}
	function g3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : fi(e);
	}
	for (var _3 = 0; _3 < sc.length; _3++) {
		var v3 = sc[_3];
		cc(v3.toLowerCase(), "on" + (v3[0].toUpperCase() + v3.slice(1)));
	}
	cc(Es, "onAnimationEnd"), cc(ec, "onAnimationIteration"), cc(tc, "onAnimationStart"), cc("dblclick", "onDoubleClick"), cc("focusin", "onFocus"), cc("focusout", "onBlur"), cc(nc, "onTransitionRun"), cc(rc, "onTransitionStart"), cc(ic, "onTransitionCancel"), cc(ac, "onTransitionEnd"), fr("onMouseEnter", ["mouseout", "mouseover"]), fr("onMouseLeave", ["mouseout", "mouseover"]), fr("onPointerEnter", ["pointerout", "pointerover"]), fr("onPointerLeave", ["pointerout", "pointerover"]), dr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), dr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), dr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), dr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), dr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), dr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var y3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), b3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(y3));
	function x3(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						pc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						pc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Cn];
		n === void 0 && (n = t[Cn] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (T3(t, e, 2, !1), n.add(r));
	}
	function S3(e, t, n) {
		var r = 0;
		t && (r |= 4), T3(n, e, r, t);
	}
	var C3 = "_reactListening" + Math.random().toString(36).slice(2);
	function w3(e) {
		if (!e[C3]) {
			e[C3] = !0, lr.forEach(function(t) {
				t !== "selectionchange" && (b3.has(t) || S3(t, !1, e), S3(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[C3] || (t[C3] = !0, S3("selectionchange", !1, t));
		}
	}
	function T3(e, t, n, r) {
		switch (u5(t)) {
			case 2:
				var i = i5;
				break;
			case 8:
				i = a5;
				break;
			default: i = o5;
		}
		n = i.bind(null, t, n, e), i = void 0, !Ci || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function E3(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var l = o.tag;
					if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; c !== null;) {
					if ((o = rr(c)) === null) return;
					if ((l = o.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = a = o;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		bi(function() {
			var r = a, i = hi(n), o = [];
			e: {
				var c = oc.get(e);
				if (c !== void 0) {
					var l = sa, u = e;
					switch (e) {
						case "keypress": if (na(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Ta;
							break;
						case "focusin":
							u = "focus", l = ga;
							break;
						case "focusout":
							u = "blur", l = ga;
							break;
						case "beforeblur":
						case "afterblur":
							l = ga;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = ma;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ha;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = to;
							break;
						case Es:
						case ec:
						case tc:
							l = _a;
							break;
						case ac:
							l = no;
							break;
						case "scroll":
						case "scrollend":
							l = la;
							break;
						case "wheel":
							l = ro;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = va;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Ea;
							break;
						case "submit":
							l = eo;
							break;
						case "toggle":
						case "beforetoggle": l = io;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = xi(m, p)) != null && d.push(e6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), o.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== mi && (u = n.relatedTarget || n.fromElement) && (rr(u) || u[Sn])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? rr(l) : null) !== null && (f = s(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = ma, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Ea, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : ar(c), h = l == null ? u : ar(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, rr(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? w(c, l, n6) : null, c !== null && r6(o, u, c, d, !1), l !== null && f !== null && r6(o, f, l, d, !0)));
				}
				e: {
					if (c = r ? ar(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = Co;
					else if (_o(c)) {
						if (wo) _ = os;
						else {
							_ = is;
							var v = rs;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && li(r.elementType) && (_ = Co) : _ = as;
					if (_ &&= _(e, r)) {
						vo(o, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? ar(r) : window, e) {
					case "focusin":
						(_o(v) || v.contentEditable === "true") && (gs = v, _s = r, vs = null);
						break;
					case "focusout":
						vs = _s = gs = null;
						break;
					case "mousedown":
						ys = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ys = !1, bs(o, n, i);
						break;
					case "selectionchange": if (hs) break;
					case "keydown":
					case "keyup": bs(o, n, i);
				}
				var y;
				if (oo) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else ho ? po(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (lo && n.locale !== "ko" && (ho || b !== "onCompositionStart" ? b === "onCompositionEnd" && ho && (y = ta()) : (Ti = i, Ei = "value" in Ti ? Ti.value : Ti.textContent, ho = !0)), v = t6(r, b), 0 < v.length && (b = new ya(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), (y || (y = mo(n)) !== null) && (b.data = y))), (y = co ? function(e, t) {
					switch (e) {
						case "compositionend": return mo(t);
						case "keypress": return t.which === 32 ? (fo = !0, uo) : null;
						case "textInput": return (e = t.data) === uo && fo ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (ho) return e === "compositionend" || !oo && po(e, t) ? (e = ta(), ea = Ei = Ti = null, ho = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return lo && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = t6(r, "onBeforeInput"), 0 < b.length && (v = new ya("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = g3((i[xn] || null).action), o = r.submitter;
						o && (t = (t = o[xn] || null) ? g3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new sa("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (s3 !== 0) {
											var e = new FormData(i, o);
											_h(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), _h(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(o, e, r, n, i);
			}
			x3(o, t);
		});
	}
	function e6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function t6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = xi(e, n)) != null && r.unshift(e6(e, i, a)), (i = xi(e, t)) != null && r.push(e6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function n6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function r6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = xi(n, a)) != null && o.unshift(e6(n, l, c)) : i || (l = xi(n, a)) != null && o.push(e6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var i6 = /\r\n?/g, a6 = /\u0000|\uFFFD/g;
	function o6(e) {
		return (typeof e == "string" ? e : "" + e).replace(i6, "\n").replace(a6, "");
	}
	function s6(e, t) {
		return t = o6(t), o6(e) === t;
	}
	function $(e, t, n, r, i, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || ai(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && ai(e, "" + r);
				else return;
				break;
			case "className":
				vr(e, "class", r);
				break;
			case "tabIndex":
				vr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				vr(e, n, r);
				break;
			case "style":
				ci(e, r, o);
				return;
			case "data": if (t !== "object") {
				vr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = fi(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = fi(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = pi);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(a(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = fi(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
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
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), _r(e, "popover", r);
				break;
			case "xlinkActuate":
				yr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				yr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				yr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				yr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				yr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				yr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				yr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				yr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				yr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				_r(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ui.get(n) || n, _r(e, n, r);
			else return;
		}
		R = !0;
	}
	function c6(e, t, n, r, i, o) {
		switch (n) {
			case "style":
				ci(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(a(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") ai(e, r);
				else if (typeof r == "number" || typeof r == "bigint") ai(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = pi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!ur.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), o = n.slice(2, i ? n.length - 7 : void 0), t = e[xn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, i), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, i);
						break e;
					}
					R = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : _r(e, n, r);
				}
				return;
		}
		R = !0;
	}
	function l6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(a(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(a(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				ei(e, o, c, l, u, s, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(i) && (c = n[i]) != null) switch (i) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, i, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && ni(e, !!r, n, !0) : ni(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = i = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(a(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				ii(e, r, i, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < y3.length; r++) Q(y3[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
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
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(a(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (li(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && c6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	var u6 = {};
	function d6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (R = !0), o = m;
							break;
						case "name":
							m !== f && (R = !0), i = m;
							break;
						case "checked":
							m !== f && (R = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (R = !0), d = m;
							break;
						case "value":
							m !== f && (R = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (R = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(a(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				Er(e, s, c, l, u, d, o, i);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (i in r) if (o = r[i], l = n[i], r.hasOwnProperty(i) && (o != null || l != null)) switch (i) {
					case "value":
						o !== l && (R = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (R = !0), c = o;
						break;
					case "multiple": o !== l && (R = !0), s = o;
					default: o !== l && $(e, t, i, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? ni(e, !!n, n ? [] : "", !1) : ni(e, !!n, t, !0)) : ni(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, i);
				}
				for (s in r) if (i = r[s], o = n[s], r.hasOwnProperty(s) && (i != null || o != null)) switch (s) {
					case "value":
						i !== o && (R = !0), p = i;
						break;
					case "defaultValue":
						i !== o && (R = !0), m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(a(91));
						break;
					default: i !== o && $(e, t, s, i, r, o);
				}
				ri(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (R = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(a(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (li(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && c6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || c6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function f6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var p6 = null, m6 = null;
	function h6(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function g6(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function _6(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function v6(e, t, n, r) {
		return n = h6(n).createElement(e), n[bn] = r, n[xn] = t, l6(n, e, t), sr(n), n;
	}
	function y6(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var b6 = null, x6 = typeof setTimeout == "function" ? setTimeout : void 0, S6 = typeof clearTimeout == "function" ? clearTimeout : void 0, C6 = typeof Promise == "function" ? Promise : void 0, w6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : x6, T6 = typeof queueMicrotask == "function" ? queueMicrotask : C6 === void 0 ? x6 : function(e) {
		return C6.resolve(null).then(e).catch(E6);
	};
	function E6(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function eb(e) {
		return e === "head";
	}
	function tb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), t7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _8(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _8(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[er] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _8(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		t7(t);
	}
	function nb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function ib(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function ab(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function ob(e) {
		return ab(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return ab(t, n, e);
	}
	function cb(e) {
		return e.documentElement.clientHeight;
	}
	function lb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function ub(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function db(e) {
		return {
			name: e,
			group: new ub("group", e),
			imagePair: new ub("image-pair", e),
			old: new ub("old", e),
			new: new ub("new", e)
		};
	}
	function fb(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function pb(e, t, n, r) {
		return v(e).addEventListener(t, n, r), !1;
	}
	function mb(e, t, n, r) {
		return v(e).removeEventListener(t, n, r), !1;
	}
	function hb(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function gb(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function _b(e, t, n, r) {
		if (e.length === 0) return -1;
		r = gb(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && gb(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function vb(e, t) {
		return e.tag !== 6 && (e = v(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function yb(e, t) {
		return t.push(e), !1;
	}
	function bb(e, t) {
		return e.tag === 6 ? !1 : (e = v(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function xb(e, t) {
		return e.tag === 6 || (e = v(e), t.observe(e)), !1;
	}
	ub.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : T({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, ub.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, ub.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, fb.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (_b(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = hb(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), p(this._fragmentFiber.child, !1, pb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, fb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = _b(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = hb(i.optionsOrUseCapture), p(this._fragmentFiber.child, !1, mb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, fb.prototype.dispatchEvent = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return !0;
		t = v(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, fb.prototype.focus = function(e) {
		p(this._fragmentFiber.child, !0, vb, e, void 0, void 0);
	}, fb.prototype.focusLast = function(e) {
		var t = [];
		p(this._fragmentFiber.child, !0, yb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !vb(t[n], e); n--);
	}, fb.prototype.blur = function() {
		var e = m(this._fragmentFiber);
		e !== null && (e = v(e), (e = h6(e).activeElement) !== null && p(this._fragmentFiber.child, !1, bb, e, void 0, void 0));
	}, fb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(this._fragmentFiber.child, !1, xb, e, void 0, void 0);
	}, fb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), p(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
			for (var n = t = 0; n < Cb.length; n++) {
				var r = Cb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Cb[t++] = r;
			}
			Cb.length = t;
		}
	};
	function Sb(e, t) {
		return e.tag === 6 || (e = v(e), t.unobserve(e)), !1;
	}
	var Cb = [], wb = !1;
	function Tb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = v(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function Eb(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	fb.prototype.getClientRects = function() {
		var e = [];
		return p(this._fragmentFiber.child, !1, Tb, e, void 0, void 0), e;
	}, fb.prototype.getRootNode = function(e) {
		var t = m(this._fragmentFiber);
		return t === null ? this : v(t).getRootNode(e);
	}, fb.prototype.compareDocumentPosition = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		p(this._fragmentFiber.child, !1, yb, n, void 0, void 0);
		var r = v(t);
		if (n.length === 0) {
			if (n = r, h(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = g(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = v(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = v(n[0]), i = v(n[n.length - 1]);
		var a = h(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = rr(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = m(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = w(n, a, C)) === null ? t = !1 : (p(t, !0, x, a, n), a = y, y = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = w(r, a, C)) === null ? t = !1 : (p(t, !0, S, a, r), a = y, b = y = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, fb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(a(566));
		var t = [];
		p(this._fragmentFiber.child, !1, yb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = g(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || m(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = v(r), Eb(e, n);
				return;
			}
			if ((r = v(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = v(i), Eb(i, n)) : v(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function e8(e, t) {
		return e = v(e), t8(e, t), !1;
	}
	function t8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function n8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Cb.length; i++) {
				var a = Cb[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Cb[r++] = a);
			}
			Cb.length = r, n.observe(e);
		}), t8(e, t));
	}
	function r8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				Cb.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), wb || (wb = !0, function(e) {
					w6(function() {
						w6(function(t) {
							return e(t);
						});
					});
				}(function() {
					wb = !1;
					var e = Cb;
					Cb = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function i8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					i8(n), nr(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function a8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[er]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = d8(e.nextSibling)) === null) break;
		}
		return null;
	}
	function o8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function s8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function c8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function l8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function u8(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function d8(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var f8 = null;
	function p8(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return d8(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function m8(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function h8(e, t, n) {
		switch (t = h6(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(a(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(a(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(a(454));
				return e;
			default: throw Error(a(451));
		}
	}
	function g8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, u6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pi && (e.onclick = null), nr(e);
	}
	function _8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		nr(e);
	}
	var v8 = /* @__PURE__ */ new Map(), y8 = /* @__PURE__ */ new Set();
	function b8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var x8 = P.d;
	P.d = {
		f: function() {
			var e = x8.f(), t = T2();
			return e || t;
		},
		r: function(e) {
			var t = ir(e);
			t !== null && t.tag === 5 && t.type === "form" ? yh(t) : x8.r(e);
		},
		D: function(e) {
			x8.D(e), C8("dns-prefetch", e, null);
		},
		C: function(e, t) {
			x8.C(e, t), C8("preconnect", e, t);
		},
		L: function(e, t, n) {
			x8.L(e, t, n);
			var r = S8;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + Tr(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Tr(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Tr(n.imageSizes) + "\"]")) : i += "[href=\"" + Tr(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = T8(e);
						break;
					case "script": a = nx(e);
				}
				if (!(v8.has(a) || (e = T({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), v8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(E8(a)) || t === "script" && r.querySelector(rx(a))))) {
					var o = r.createElement("link");
					l6(o, "link", e), t === "style" && (o[tr] = !0, o.onload = o.onerror = function() {
						cr(o);
					}), sr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			x8.m(e, t);
			var n = S8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Tr(r) + "\"][href=\"" + Tr(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = nx(e);
				}
				if (!v8.has(a) && (e = T({
					rel: "modulepreload",
					href: e
				}, t), v8.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(rx(a))) return;
					}
					r = n.createElement("link"), l6(r, "link", e), sr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			x8.X(e, t);
			var n = S8;
			if (n && e) {
				var r = or(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = T({
					src: e,
					async: !0
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), sr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			x8.S(e, t, n);
			var r = S8;
			if (r && e) {
				var i = or(r).hoistableStyles, a = T8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(E8(a))) s.loading = 5;
					else {
						e = T({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = v8.get(a)) && ox(e, n);
						var c = o = r.createElement("link");
						sr(c), l6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, ax(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			x8.M(e, t);
			var n = S8;
			if (n && e) {
				var r = or(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = T({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), sr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var S8 = typeof document > "u" ? null : document;
	function C8(e, t, n) {
		var r = S8;
		if (r && typeof t == "string" && t) {
			var i = Tr(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), y8.has(i) || (y8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), l6(t, "link", e), sr(t), r.head.appendChild(t)));
		}
	}
	function w8(e, t, n, r) {
		var i = (i = xe.current) ? b8(i) : null;
		if (!i) throw Error(a(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = T8(n.href), t = or(i).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = T8(n.href);
					var o = or(i).hoistableStyles, s = o.get(e);
					if (s || (i = i.ownerDocument || i, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = i.querySelector(E8(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = v8.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, v8.set(e, o)), tx(i, e, o, s.state))), t && r === null) throw Error(a(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(a(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = nx(n), t = or(i).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(a(444, e));
		}
	}
	function T8(e) {
		return "href=\"" + Tr(e) + "\"";
	}
	function E8(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function ex(e) {
		return T({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function tx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[tr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[tr] = !0, t.onload = t.onerror = cr.bind(null, t), l6(t, "link", n), sr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function nx(e) {
		return "[src=\"" + Tr(e) + "\"]";
	}
	function rx(e) {
		return "script[async]" + e;
	}
	function ix(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Tr(n.href) + "\"]");
				if (r) return t.instance = r, sr(r), r;
				var i = T({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), sr(r), l6(r, "style", i), ax(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = T8(n.href);
				var o = e.querySelector(E8(i));
				if (o) return t.state.loading |= 4, t.instance = o, sr(o), o;
				r = ex(n), (i = v8.get(i)) && ox(r, i), o = (e.ownerDocument || e).createElement("link"), sr(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), l6(o, "link", r), t.state.loading |= 4, ax(o, n.precedence, e), t.instance = o;
			case "script": return o = nx(n.src), (i = e.querySelector(rx(o))) ? (t.instance = i, sr(i), i) : (r = n, (i = v8.get(o)) && (r = T({}, n), sx(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), sr(i), l6(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(a(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, ax(r, n.precedence, e));
		return t.instance;
	}
	function ax(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function ox(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var cx = null;
	function lx(e, t, n) {
		if (cx === null) {
			var r = /* @__PURE__ */ new Map(), i = cx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = cx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[er] || a[bn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function ux(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function dx(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function fx(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function px(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function mx(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += px(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
	}
	function hx(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = T8(r.href), a = t.querySelector(E8(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = vx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, sr(a);
					return;
				}
				a = t.ownerDocument || t, r = ex(r), (i = v8.get(i)) && ox(r, i), a = a.createElement("link"), sr(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), l6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = vx.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var gx = 0;
	function _x(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) xx(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function vx() {
		this.count--, _x(this);
	}
	function yx() {
		this.imgCount--, _x(this);
	}
	var bx = null;
	function xx(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, bx = /* @__PURE__ */ new Map(), t.forEach(Sx, e), bx = null, vx.call(e));
	}
	function Sx(e, t) {
		if (!(t.state.loading & 4)) {
			var n = bx.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), bx.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = vx.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var Cx = {
		$$typeof: M,
		Provider: null,
		Consumer: null,
		_currentValue: ge,
		_currentValue2: ge,
		_threadCount: 0
	};
	function wx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = un(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = un(0), this.hiddenUpdates = un(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Tx(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = Cc : Cc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = sf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = cf(e, r, t)) !== null && (b2(n, e, t), lf(n, e, t));
	}
	function Ex(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function e5(e, t) {
		Ex(e, t), (e = e.alternate) && Ex(e, t);
	}
	function t5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = bc(e, 67108864);
			t !== null && b2(t, e, 67108864), e5(e, 67108864);
		}
	}
	function n5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = _2();
			t = hn(t);
			var n = bc(e, t);
			n !== null && b2(n, e, t), e5(e, t);
		}
	}
	var r5 = !0;
	function i5(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 2, o5(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function a5(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 8, o5(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function o5(e, t, n, r) {
		if (r5) {
			var i = s5(r);
			if (i === null) E3(e, t, r, c5, n), y5(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return f5 = b5(f5, e, t, n, r, i), !0;
					case "dragenter": return p5 = b5(p5, e, t, n, r, i), !0;
					case "mouseover": return m5 = b5(m5, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return h5.set(a, b5(h5.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, g5.set(a, b5(g5.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (y5(e, r), t & 4 && -1 < v5.indexOf(e)) {
				for (; i !== null;) {
					var a = ir(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = rn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - wt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									c3(a), !(K & 6) && (n2 = ft() + 500, l3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = bc(a, 2)) !== null && b2(s, a, 2), T2(), e5(a, 2);
					}
					if ((a = s5(r)) === null && E3(e, t, r, c5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else E3(e, t, r, null, n);
		}
	}
	function s5(e) {
		return e = hi(e), l5(e);
	}
	var c5 = null;
	function l5(e) {
		if (c5 = null, (e = rr(e)) !== null) {
			var t = s(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = c(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = l(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return c5 = e, null;
	}
	function u5(e) {
		switch (e) {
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
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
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
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (pt()) {
				case mt: return 2;
				case ht: return 8;
				case gt:
				case _t: return 32;
				case vt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var d5 = !1, f5 = null, p5 = null, m5 = null, h5 = /* @__PURE__ */ new Map(), g5 = /* @__PURE__ */ new Map(), _5 = [], v5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function y5(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				f5 = null;
				break;
			case "dragenter":
			case "dragleave":
				p5 = null;
				break;
			case "mouseover":
			case "mouseout":
				m5 = null;
				break;
			case "pointerover":
			case "pointerout":
				h5.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": g5.delete(t.pointerId);
		}
	}
	function b5(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = ir(t)) !== null && t5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function x5(e) {
		var t = rr(e.target);
		if (t !== null) {
			var n = s(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = c(n)) !== null) {
						e.blockedOn = t, vn(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = l(n)) !== null) {
						e.blockedOn = t, vn(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function S5(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = s5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				mi = r, n.target.dispatchEvent(r), mi = null;
			} else return (t = ir(n)) !== null && t5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function C5(e, t, n) {
		S5(e) && n.delete(t);
	}
	function w5() {
		d5 = !1, f5 !== null && S5(f5) && (f5 = null), p5 !== null && S5(p5) && (p5 = null), m5 !== null && S5(m5) && (m5 = null), h5.forEach(C5), g5.forEach(C5);
	}
	function T5(e, n) {
		e.blockedOn === n && (e.blockedOn = null, d5 || (d5 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, w5)));
	}
	var E5 = null;
	function e7(e) {
		E5 !== e && (E5 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			E5 === e && (E5 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (l5(r || n) === null) continue;
					break;
				}
				var a = ir(n);
				a !== null && (e.splice(t, 3), t -= 3, _h(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function t7(e) {
		function t(t) {
			return T5(t, e);
		}
		f5 !== null && T5(f5, e), p5 !== null && T5(p5, e), m5 !== null && T5(m5, e), h5.forEach(t), g5.forEach(t);
		for (var n = 0; n < _5.length; n++) {
			var r = _5[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < _5.length && (n = _5[0]).blockedOn === null;) x5(n), n.blockedOn === null && _5.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[xn] || null;
			if (typeof a == "function") o || e7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[xn] || null) s = o.formAction;
					else if (l5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), e7(n);
			}
		}
	}
	function n7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function r7(e) {
		this._internalRoot = e;
	}
	function i7(e) {
		this._internalRoot = e;
	}
	i7.prototype.render = r7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(a(409));
		Tx(t.current, _2(), e, t, null, null);
	}, i7.prototype.unmount = r7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Tx(e.current, 2, null, e, null, null), T2(), t[Sn] = null;
		}
	}, i7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = _n();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < _5.length && t !== 0 && t < _5[n].priority; n++);
			_5.splice(n, 0, e), n === 0 && x5(e);
		}
	};
	var a7 = n.version;
	if (a7 !== "19.3.1") throw Error(a(527, a7, "19.3.1"));
	P.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = s(e)) === null) throw Error(a(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var i = n.return;
				if (i === null) break;
				var o = i.alternate;
				if (o === null) {
					if ((r = i.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (i.child === o.child) {
					for (o = i.child; o;) {
						if (o === n) return d(i), e;
						if (o === r) return d(i), t;
						o = o.sibling;
					}
					throw Error(a(188));
				}
				if (n.return !== r.return) n = i, r = o;
				else {
					for (var c = !1, l = i.child; l;) {
						if (l === n) {
							c = !0, n = i, r = o;
							break;
						}
						if (l === r) {
							c = !0, r = i, n = o;
							break;
						}
						l = l.sibling;
					}
					if (!c) {
						for (l = o.child; l;) {
							if (l === n) {
								c = !0, n = o, r = i;
								break;
							}
							if (l === r) {
								c = !0, r = o, n = i;
								break;
							}
							l = l.sibling;
						}
						if (!c) throw Error(a(189));
					}
				}
				if (n.alternate !== r) throw Error(a(190));
			}
			if (n.tag !== 3) throw Error(a(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : f(e), e = e === null ? null : e.stateNode;
	};
	var o7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: N,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var s7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!s7.isDisabled && s7.supportsFiber) try {
			xt = s7.inject(o7), St = s7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(a(299));
		var n = !1, r = "", i = pg, o = mg, s = hg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new wx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Tc(3, null, null, t), e.current = a, a.stateNode = e, t = wu(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, af(a), e;
		}(e, 1, !1, null, null, n, r, null, i, o, s, n7), e[Sn] = t.current, w3(e), new r7(t);
	};
})), 
// node_modules/react-dom/client.js
t = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
})), 
// node_modules/react/cjs/react-jsx-runtime.production.js
l = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// node_modules/react/jsx-runtime.js
n = /* @__PURE__ */ e(((e, t) => {
	t.exports = l();
})), 
// src/access.tsx
d = t(), f = i(), p = n(), m = {
	admin: !0,
	control: !0
}, h = f.createContext(m), g = () => f.useContext(h);
function _({ children: e }) {
	let { control: t } = g();
	return /* @__PURE__ */ p.jsx("fieldset", {
		className: "hl-controls",
		disabled: !t,
		children: e
	});
}
// src/Icon.tsx
function v({ name: e, className: t }) {
	return /* @__PURE__ */ p.jsx("span", {
		className: `icon-wrap ${t ?? ""}`,
		"aria-hidden": "true",
		children: /* @__PURE__ */ p.jsx("ha-icon", { icon: `mdi:${e}` })
	});
}
// src/Logo.tsx
var y = "<defs><linearGradient id=\"hl-mark-g\" x1=\"0\" y1=\"0\" x2=\"0.35\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFB547\"/><stop offset=\"1\" stop-color=\"#FF5A1F\"/></linearGradient></defs><polygon points=\"256,62 452,222 452,446 60,446 60,222\" fill=\"url(#hl-mark-g)\" stroke=\"url(#hl-mark-g)\" stroke-width=\"56\" stroke-linejoin=\"round\"/><path d=\"M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z\" fill=\"#fff\" transform=\"translate(256 292) scale(10) translate(-12 -12)\"/>";
function b({ size: e = 28 }) {
	return /* @__PURE__ */ p.jsx("svg", {
		className: "logo-mark",
		viewBox: "0 0 512 512",
		width: e,
		height: e,
		"aria-hidden": "true",
		dangerouslySetInnerHTML: { __html: y }
	});
}
// src/types.ts
var x = [
	"monday",
	"tuesday",
	"wednesday",
	"thursday",
	"friday",
	"saturday",
	"sunday"
], S = {
	heat: "Heating",
	water: "Hot water"
}, C = 3, w = (e) => e && typeof e == "object" && e.error && typeof e.error == "object" ? e.error : e, T = (e) => w(e)?.code === C, E = (e) => {
	let t = w(e);
	if (typeof t == "string") return t;
	if (typeof t?.message == "string" && t.message) return t.message;
	if (t?.code !== void 0) return `Error: ${t.code}`;
	try {
		return JSON.stringify(t);
	} catch {
		return String(t);
	}
};
// src/api.ts
function D(e, t, n) {
	let [r, i] = f.useState(!1), [a, o] = f.useState(null);
	return {
		busy: r,
		result: a,
		send: async (r, a) => {
			i(!0);
			try {
				await e().callWS({
					entry_id: t,
					channel: n,
					...r
				}), o({
					kind: "ok",
					text: a
				});
			} catch (e) {
				o({
					kind: "error",
					text: E(e)
				});
			} finally {
				i(!1);
			}
		}
	};
}
var O = new Intl.DateTimeFormat(void 0, { weekday: "short" }), k = new Intl.DateTimeFormat(void 0, {
	weekday: "short",
	day: "numeric",
	month: "short"
}), ee = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit"
});
function A(e) {
	let t = typeof e == "string" ? new Date(e) : e;
	return Number.isNaN(t.getTime()) ? "" : `${((t.getTime() - Date.now()) / 864e5 < 6 ? O : k).format(t)} ${ee.format(t)}`;
}
var j = (e) => e.length === 0 ? "rooms" : e.length <= 2 ? e.join(" and ") : `${e.length} rooms`, M = (e) => e < 60 ? `${e} min` : e % 60 ? `${Math.floor(e / 60)} h ${e % 60} min` : `${e / 60} h`;
function te(e) {
	return e ? `Away until ${A(e)}` : "Away";
}
function ne(e, t = !0) {
	f.useEffect(() => {
		if (!t || !e) return;
		let n = (t) => t.key === "Escape" && e();
		return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
	}, [e, t]);
}
// src/BackToSchedule.tsx
function re({ text: e, busy: t, onClick: n }) {
	return /* @__PURE__ */ p.jsxs("div", {
		className: "holiday-row back-to-schedule",
		children: [
			/* @__PURE__ */ p.jsx(v, { name: "calendar-clock" }),
			/* @__PURE__ */ p.jsx("span", {
				className: "holiday-text",
				children: e
			}),
			/* @__PURE__ */ p.jsx("button", {
				className: "ghost",
				disabled: t,
				onClick: n,
				children: "Back to schedule"
			})
		]
	});
}
// src/Holiday.tsx
var ie = (e) => String(e).padStart(2, "0"), ae = (e) => `${e.getFullYear()}-${ie(e.getMonth() + 1)}-${ie(e.getDate())}T${ie(e.getHours())}:${ie(e.getMinutes())}`;
function oe({ hasHeat: e, hasWater: t, frost: n, busy: r, onGo: i, onClose: a }) {
	let [o, s] = f.useState(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setDate(e.getDate() + 7), e.setHours(14, 0, 0, 0), ae(e);
	}), [c, l] = f.useState(!1);
	ne(a);
	let u = new Date(o), d = !c || !Number.isNaN(u.getTime()) && u.getTime() > Date.now() + 6e4, m = [e && `the heating and rooms hold frost protection (${n.toFixed(1)}°)`, t && "hot water is off"].filter(Boolean).join(", ").replace(/, ([^,]*)$/, " and $1");
	return /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), a();
		},
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "sheet heat",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Away",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }),
				/* @__PURE__ */ p.jsxs("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ p.jsx("h2", { children: "Away" }), /* @__PURE__ */ p.jsxs("span", {
						className: "muted",
						children: [
							"While you're away, ",
							m,
							". Then everything goes back to what it was doing."
						]
					})]
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: "How long"
					}), /* @__PURE__ */ p.jsxs("div", {
						className: "sheet-lengths",
						children: [/* @__PURE__ */ p.jsx("button", {
							className: c ? "" : "on",
							onClick: () => l(!1),
							children: "Until I'm back"
						}), /* @__PURE__ */ p.jsx("button", {
							className: c ? "on" : "",
							onClick: () => l(!0),
							children: "Until a date"
						})]
					})]
				}),
				c && /* @__PURE__ */ p.jsxs("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: "Back on"
					}), /* @__PURE__ */ p.jsx("input", {
						className: "sheet-time",
						type: "datetime-local",
						value: o,
						min: ae(/* @__PURE__ */ new Date()),
						onChange: (e) => s(e.target.value)
					})]
				}),
				/* @__PURE__ */ p.jsx("button", {
					className: "sheet-go",
					disabled: r || !d,
					onClick: () => i(c ? u : null),
					children: c ? d ? `Away until ${A(u)}` : "Pick a time in the future" : "Away until I'm back"
				}),
				/* @__PURE__ */ p.jsx("button", {
					className: "ghost sheet-cancel",
					onClick: a,
					children: "Cancel"
				})
			]
		})
	});
}
// src/roomText.ts
var se = (e) => e == null ? "–" : `${e.toFixed(1)}°`;
function ce(e) {
	if (!(e.sensors ?? []).length || !e.external_sensor) return null;
	let t = e.valve_states.length, n = (t) => e.valve_states.filter((e) => e.external_sensor === t).map((e) => e.name);
	if (e.external_sensor === "off") return {
		text: t === 1 ? "The valve uses its own sensor" : "The valves use their own sensors",
		warn: !1
	};
	if (e.external_sensor === "using") return {
		text: t === 1 ? "The valve uses the room sensor" : "The valves use the room sensor",
		warn: !1
	};
	if (e.external_sensor === "unsupported") return e.capabilities?.includes("room_sensor") ?? !0 ? {
		text: t === 1 ? "This valve can't use the room sensor" : "These valves can't use the room sensor",
		warn: !1
	} : {
		text: t === 1 ? "The valve heats to its own reading" : "The valves heat to their own readings",
		warn: !1
	};
	if (e.temperature_source !== "sensor") return {
		text: e.sensors.length > 1 ? "Room sensors not responding: the valves use their own" : "Room sensor not responding: the valves use their own",
		warn: !0
	};
	if (e.external_sensor === "partly") {
		let e = n("unsupported"), r = n("using").length;
		return {
			text: `${r} of ${t} valves ${r === 1 ? "uses" : "use"} the room sensor${e.length ? `; ${e.join(", ")} can't` : ""}`,
			warn: !1
		};
	}
	return {
		text: "Giving the valves the room temperature…",
		warn: !1
	};
}
function le(e) {
	return e.window ? e.window.source === "sensor" ? "Window open" : "Window open?" : null;
}
var ue = (e) => e ? new Date(e).toLocaleTimeString([], {
	hour: "2-digit",
	minute: "2-digit"
}) : null, 
// src/Overview.tsx
de = [
	30,
	60,
	120,
	180
];
function fe({ getHass: e, devices: t, status: n, limits: r, onOpenDevice: i, onOpenRoom: a }) {
	let [o, s] = f.useState([]), [c, l] = f.useState("all");
	f.useEffect(() => {
		let t = e().connection.subscribeMessage((e) => s(e.rooms), { type: "hive_local/rooms/subscribe" });
		return () => {
			t.then((e) => e()).catch(() => {});
		};
	}, [e]);
	let { control: u } = g(), d = t.flatMap((e) => e.channels.map((t) => ({
		d: e,
		c: t,
		s: n[e.entry_id]?.[t]?.status ?? null
	}))), m = t.length > 1, h = [
		{
			id: "all",
			label: "All",
			icon: ""
		},
		{
			id: "heat",
			label: "Heating",
			icon: "radiator"
		},
		...d.some(({ c: e }) => e === "water") ? [{
			id: "water",
			label: "Hot water",
			icon: "water-boiler"
		}] : []
	];
	return /* @__PURE__ */ p.jsx("div", {
		className: "home",
		children: t.length > 0 && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
			u && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx("h3", {
				className: "home-section",
				children: "Quick actions"
			}), /* @__PURE__ */ p.jsx(pe, {
				getHass: e,
				devices: t,
				status: n,
				rooms: o
			})] }),
			/* @__PURE__ */ p.jsx("h3", {
				className: "home-section",
				children: "Your devices"
			}),
			h.length > 2 && /* @__PURE__ */ p.jsx("div", {
				className: "pills",
				role: "tablist",
				"aria-label": "Show",
				children: h.map((e) => /* @__PURE__ */ p.jsxs("button", {
					role: "tab",
					"aria-selected": c === e.id,
					className: `pill ${c === e.id ? "on" : ""}`,
					onClick: () => l(e.id),
					children: [
						e.icon && /* @__PURE__ */ p.jsx(v, { name: e.icon }),
						" ",
						e.label
					]
				}, e.id))
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "device-grid",
				children: [d.filter(({ c: e }) => c === "all" || c === e).map(({ d: t, c: a }) => /* @__PURE__ */ p.jsx(N, {
					getHass: e,
					device: t,
					channel: a,
					info: n[t.entry_id]?.[a],
					showDevice: m,
					limits: r,
					onOpen: () => i(t.entry_id, a)
				}, `${t.entry_id}-${a}`)), (c === "all" || c === "heat") && o.map((i) => {
					let o = n[i.receiver ?? t[0]?.entry_id ?? ""]?.heat;
					return /* @__PURE__ */ p.jsx(he, {
						getHass: e,
						room: i,
						showReceiver: m,
						limits: r,
						defaultMinutes: o?.boost_minutes ?? 60,
						defaultTemp: o?.boost_temperature ?? 21,
						onOpen: () => a(i.id)
					}, i.id);
				})]
			})
		] })
	});
}
function pe({ getHass: e, devices: t, status: n, rooms: r }) {
	let [i, a] = f.useState(null), [o, s] = f.useState(null), [c, l] = f.useState(!1), u = t.length > 1, d = async (t, n, r) => {
		a(t);
		try {
			let t = 0;
			for (let r of n) t += (await e().callWS(r))?.failed?.length ?? 0;
			return s(t ? {
				ok: !1,
				text: `${r}, but ${t} valve${t > 1 ? "s" : ""} didn't take it`
			} : {
				ok: !0,
				text: r
			}), !0;
		} catch (e) {
			return s({
				ok: !1,
				text: E(e)
			}), !1;
		} finally {
			a(null);
		}
	}, m = [], h = t.flatMap((e) => e.channels.map((t) => ({
		d: e,
		c: t,
		info: n[e.entry_id]?.[t]
	}))), g = h.map(({ info: e }) => e?.holiday).find((e) => e), _ = h.find(({ c: e }) => e === "heat")?.info;
	g ? m.push({
		id: "holiday-end",
		label: g.until ? `I'm back · away until ${A(g.until)}` : "I'm back",
		icon: "home-import-outline",
		kind: "neutral",
		msgs: [{ type: "hive_local/holiday/cancel" }],
		done: "Welcome back: everything's back to what it was doing"
	}) : m.push({
		id: "holiday",
		label: "Away",
		icon: "bag-suitcase",
		kind: "neutral",
		msgs: [],
		done: "",
		open: () => l(!0)
	});
	for (let e of t) for (let t of e.channels) {
		let r = n[e.entry_id]?.[t];
		if (r?.status?.mode === "boost" && !r?.holiday?.holding) continue;
		let i = M(r?.boost_minutes ?? 30), a = t === "water" ? "hot water" : "heating";
		m.push({
			id: `boost-${e.entry_id}-${t}`,
			label: `Boost ${a} · ${i}${u ? ` (${e.name})` : ""}`,
			icon: "rocket-launch",
			kind: t,
			msgs: [{
				type: "hive_local/boost",
				entry_id: e.entry_id,
				channel: t
			}],
			done: `Boosting ${a} for ${i}`
		});
	}
	let y = t.flatMap((e) => e.channels.filter((t) => {
		let r = n[e.entry_id]?.[t], i = r?.status?.mode;
		return i && i !== "schedule" && !r?.holiday && !(r?.demand?.active && !r.demand.on_manual) && !r?.preheat?.active_for;
	}).map((t) => ({
		d: e,
		c: t
	}))), b = r.filter((e) => e.valves.length && !e.away && e.has_schedule && (e.boost || e.mode !== "schedule"));
	return (y.length || b.length) && m.push({
		id: "schedule",
		label: "Everything back to schedule",
		icon: "calendar-clock",
		kind: "neutral",
		msgs: [...y.map(({ d: e, c: t }) => ({
			type: "hive_local/back_to_schedule",
			entry_id: e.entry_id,
			channel: t
		})), ...b.map((e) => ({
			type: "hive_local/rooms/back_to_schedule",
			room_id: e.id
		}))],
		done: "Back on the schedule"
	}), /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		/* @__PURE__ */ p.jsx("div", {
			className: "quick",
			children: m.map((e) => /* @__PURE__ */ p.jsxs("button", {
				className: `quick-action ${e.kind}`,
				disabled: i != null,
				onClick: () => e.open ? e.open() : d(e.id, e.msgs, e.done),
				children: [/* @__PURE__ */ p.jsx("span", {
					className: "quick-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: i === e.id ? "timer-sand" : e.icon })
				}), /* @__PURE__ */ p.jsx("span", {
					className: "quick-label",
					children: e.label
				})]
			}, e.id))
		}),
		o && /* @__PURE__ */ p.jsx("div", {
			className: `status ${o.ok ? "ok" : "error"}`,
			children: o.text
		}),
		c && /* @__PURE__ */ p.jsx(oe, {
			hasHeat: h.some(({ c: e }) => e === "heat"),
			hasWater: h.some(({ c: e }) => e === "water"),
			frost: _?.frost_temperature ?? 12,
			busy: i != null,
			onGo: (e) => d("holiday", [{
				type: "hive_local/holiday/set",
				...e ? { until: e.toISOString() } : {}
			}], e ? `Away until ${A(e)}` : "Away until you're back").then((e) => e && l(!1)),
			onClose: () => l(!1)
		})
	] });
}
var me = [
	30,
	60,
	120,
	180
];
function he({ getHass: e, room: t, showReceiver: n, limits: r, defaultMinutes: i, defaultTemp: a, onOpen: o, page: s }) {
	let { control: c } = g(), [l, u] = f.useState(!1), [d, m] = f.useState(!1), [h, _] = f.useState(""), y = async (n) => {
		m(!0);
		try {
			await e().callWS({
				room_id: t.id,
				...n
			}), _(""), u(!1);
		} catch (e) {
			_(E(e));
		} finally {
			m(!1);
		}
	}, b = t.boost ?? null, x = le(t), S = b ? `${b.temperature}°` : t.window_target == null ? t.target == null ? t.target_range ? `${t.target_range[0]}–${t.target_range[1]}°` : null : `${t.target}°` : `${t.window_target}°`, C = b ? `Boost · ${M(b.remaining)} left` : t.preheat?.active_for ? `Pre-heating for ${t.preheat.active_for}` : `${t.valves.length} valve${t.valves.length === 1 ? "" : "s"}`, w = (e) => Math.min(r?.heat_max ?? 32, Math.max(5, Math.round(e * 2) / 2)), T = Math.min(360, Math.max(15, i)), D = [.../* @__PURE__ */ new Set([...me, T])].sort((e, t) => e - t);
	return /* @__PURE__ */ p.jsxs("section", {
		className: `card device room-device ${t.heating ? "heating" : "idle"}`,
		children: [
			/* @__PURE__ */ p.jsxs("div", {
				className: "device-head",
				...s ? {} : {
					role: "button",
					tabIndex: 0,
					onClick: o,
					onKeyDown: (e) => e.key === "Enter" && o?.()
				},
				children: [/* @__PURE__ */ p.jsxs("div", {
					className: "device-row",
					children: [
						/* @__PURE__ */ p.jsx("span", {
							className: "device-icon room",
							children: /* @__PURE__ */ p.jsx(v, { name: "home-thermometer-outline" })
						}),
						/* @__PURE__ */ p.jsxs("div", {
							className: "device-name",
							children: [/* @__PURE__ */ p.jsx("span", { children: t.name }), /* @__PURE__ */ p.jsxs("span", {
								className: "muted small",
								children: [n && t.receiver_name ? `${t.receiver_name} · ${C}` : C, x ? /* @__PURE__ */ p.jsxs("span", {
									className: "warn",
									children: [" · ", x]
								}) : t.battery_low ? /* @__PURE__ */ p.jsxs("span", {
									className: "warn",
									children: [
										" · battery ",
										t.lowest_battery,
										"%"
									]
								}) : t.unavailable.length ? /* @__PURE__ */ p.jsxs("span", {
									className: "warn",
									children: [
										" · ",
										t.unavailable.length,
										" not responding"
									]
								}) : null]
							})]
						}),
						/* @__PURE__ */ p.jsx("span", {
							className: "device-status",
							children: t.away && !b ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
								"Away ",
								/* @__PURE__ */ p.jsxs("b", { children: [t.frost ?? 12, "°"] }),
								" ",
								/* @__PURE__ */ p.jsx(v, {
									name: "bag-suitcase",
									className: "status-icon away"
								})
							] }) : t.heating ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
								"Heating to ",
								/* @__PURE__ */ p.jsx("b", { children: S }),
								" ",
								/* @__PURE__ */ p.jsx(v, {
									name: "fire",
									className: "status-icon heat"
								})
							] }) : S ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
								"Target ",
								/* @__PURE__ */ p.jsx("b", { children: S }),
								t.mode !== "off" && !t.window && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [" ", /* @__PURE__ */ p.jsx(v, {
									name: "check-circle-outline",
									className: "status-icon done"
								})] })
							] }) : "No target"
						})
					]
				}), /* @__PURE__ */ p.jsxs("div", {
					className: "device-row",
					children: [/* @__PURE__ */ p.jsxs("div", {
						className: "device-big",
						children: [
							t.current_temperature == null ? "–" : t.current_temperature.toFixed(1),
							/* @__PURE__ */ p.jsx("span", { children: "°" }),
							/* @__PURE__ */ p.jsx("small", { children: t.temperature_source === "sensor" ? "Actual" : "Valves" })
						]
					}), c && /* @__PURE__ */ p.jsxs("button", {
						className: `device-action ${b ? "boosting" : ""}`,
						disabled: d,
						onClick: (e) => {
							e.stopPropagation(), u(!0);
						},
						children: [
							/* @__PURE__ */ p.jsx(v, { name: "rocket-launch" }),
							" ",
							b ? "Boosting" : "Boost"
						]
					})]
				})]
			}),
			h && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: h
			}),
			l && /* @__PURE__ */ p.jsx(P, {
				title: b ? "Boosting" : "Boost",
				subtitle: t.name,
				water: !1,
				boosting: !!b,
				preheatFor: null,
				remaining: b?.remaining ?? null,
				boostTarget: b?.temperature ?? null,
				defaultMinutes: T,
				defaultTemp: w(a),
				durations: D,
				clampTemp: w,
				busy: d,
				onBoost: (e, t) => y({
					type: "hive_local/rooms/boost",
					minutes: e,
					temperature: t
				}),
				onStop: () => y({ type: "hive_local/rooms/cancel_boost" }),
				onClose: () => u(!1)
			})
		]
	});
}
function N({ getHass: e, device: t, channel: n, info: r, showDevice: i, limits: a, onOpen: o, page: s = !1 }) {
	let c = n === "water", { control: l } = g(), u = r?.status ?? null, { busy: d, result: m, send: h } = D(e, t.entry_id, n), y = !!u && u.mode !== "off" && u.heating, b = !u || u.mode === "off" ? "off" : y ? "heating" : "idle", x = !c && u?.setpoint != null && u.setpoint <= 1, C = r?.demand?.on_manual ? r.demand.manual_setpoint : null, w = r?.holiday?.holding && r.demand?.active ? j(r.demand.rooms) : null, T = w ? r?.holiday?.temperature ?? null : null, E = c || u?.setpoint == null ? null : T ?? C ?? (x ? r?.frost_temperature ?? null : u.setpoint), O = [
		{
			id: "schedule",
			label: "Schedule"
		},
		{
			id: "manual",
			label: c ? "Always on" : "Manual"
		},
		{
			id: "off",
			label: "Off"
		}
	], k = r?.boost_minutes ?? 30, ee = r?.boost_temperature ?? 21, [ne, ie] = f.useState(!1), ae = a?.boost_min_temp ?? 5, oe = a?.heat_max ?? 32, se = (e) => Math.min(oe, Math.max(ae, Math.round(e * 2) / 2)), ce = [.../* @__PURE__ */ new Set([...de, k])].filter((e) => e <= (a?.boost_max_minutes ?? 360)).sort((e, t) => e - t), [le, ue] = f.useState(null), fe = f.useRef(void 0);
	f.useEffect(() => () => window.clearTimeout(fe.current), []), f.useEffect(() => ue(null), [u?.setpoint, u?.mode]);
	let pe = !c && !!u && u.mode !== "off", me = (e) => {
		let t = se((le ?? E ?? 20) + e);
		ue(t), window.clearTimeout(fe.current), fe.current = window.setTimeout(() => {
			h({
				type: "hive_local/target",
				temperature: t
			}, `Set to ${t}°`).then(() => window.setTimeout(() => ue(null), 8e3));
		}, 1200);
	}, he = le ?? E, N = (e, t) => h({
		type: "hive_local/boost",
		minutes: e,
		...c ? {} : { temperature: t }
	}, `Boosting for ${M(e)}`).then(() => ie(!1)), ge = !!r?.holiday?.holding, _e = u ? ge ? "Away at" : C == null ? u.mode === "boost" ? "Boost to" : x && le == null ? "Frost" : u.mode === "manual" ? "Hold at" : "Target" : "Hold at" : "", F = u?.mode === "boost" && !ge, ve = F ? r?.preheat?.active_for ?? null : null, I = ve != null, L = F && !I && r?.demand?.active ? j(r.demand.rooms) : null, ye = L != null && !!r?.demand?.on_manual, be = "Waiting for the receiver…";
	u && (be = u.mode === "off" ? "Off" : F ? c ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Boosting ", /* @__PURE__ */ p.jsx(v, {
		name: "rocket-launch",
		className: "status-icon"
	})] }) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		"Boosting to ",
		/* @__PURE__ */ p.jsxs("b", { children: [u.setpoint, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "rocket-launch",
			className: "status-icon"
		})
	] }) : c ? y ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Heating water ", /* @__PURE__ */ p.jsx(v, {
		name: "water",
		className: "status-icon"
	})] }) : "Not heating now" : y ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		"Heating to ",
		/* @__PURE__ */ p.jsxs("b", { children: [E, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "fire",
			className: "status-icon"
		})
	] }) : x ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Frost protection ", /* @__PURE__ */ p.jsxs("b", { children: [E, "°"] })] }) : E == null ? "Idle" : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		"Target ",
		/* @__PURE__ */ p.jsxs("b", { children: [E, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "check-circle-outline",
			className: "status-icon done"
		})
	] })), u && I && (be = /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		"Pre-heating to ",
		/* @__PURE__ */ p.jsxs("b", { children: [u.setpoint, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "sun-clock",
			className: "status-icon"
		})
	] })), u && L && (be = /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Heating for rooms ", /* @__PURE__ */ p.jsx(v, {
		name: "home-thermometer-outline",
		className: "status-icon"
	})] }));
	let xe = r?.holiday ?? null, Se = xe ? te(xe.until) : null;
	u && xe && !F && !y && (be = c ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Off while away ", /* @__PURE__ */ p.jsx(v, {
		name: "bag-suitcase",
		className: "status-icon away"
	})] }) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		"Away ",
		/* @__PURE__ */ p.jsxs("b", { children: [u.setpoint, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "bag-suitcase",
			className: "status-icon away"
		})
	] })), u && w && (be = /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Heating for rooms ", /* @__PURE__ */ p.jsx(v, {
		name: "home-thermometer-outline",
		className: "status-icon"
	})] }));
	let Ce = u ? w ? `Away · heating for ${w}` : Se && !F ? Se : I ? `Pre-heating for ${r?.preheat?.active_for}` : L ? `Heating for ${L}` : u.mode === "boost" ? u.boost_remaining == null ? "Boost" : `Boost · ${M(u.boost_remaining)} left` : u.mode === "schedule" ? "On schedule" : O.find((e) => e.id === u.mode)?.label : "";
	return /* @__PURE__ */ p.jsxs("section", {
		className: `card device ${n} ${b} ${s ? "page" : ""}`,
		children: [
			/* @__PURE__ */ p.jsxs("div", {
				className: "device-head",
				...s ? {} : {
					role: "button",
					tabIndex: 0,
					onClick: o,
					onKeyDown: (e) => e.key === "Enter" && e.target === e.currentTarget && o?.()
				},
				children: [/* @__PURE__ */ p.jsxs("div", {
					className: "device-row",
					children: [
						/* @__PURE__ */ p.jsx("span", {
							className: `device-icon ${n}`,
							children: /* @__PURE__ */ p.jsx(v, { name: c ? "water-boiler" : "radiator" })
						}),
						/* @__PURE__ */ p.jsxs("div", {
							className: "device-name",
							children: [/* @__PURE__ */ p.jsx("span", { children: S[n] }), /* @__PURE__ */ p.jsx("span", {
								className: "muted small",
								children: i ? `${t.name} · ${Ce}` : Ce
							})]
						}),
						/* @__PURE__ */ p.jsx("span", {
							className: "device-status",
							children: be
						})
					]
				}), /* @__PURE__ */ p.jsxs("div", {
					className: "device-row",
					children: [/* @__PURE__ */ p.jsxs("div", {
						className: "device-big",
						children: [
							c ? u ? u.mode === "off" ? "Off" : y ? "On" : "Idle" : "–" : u?.current_temperature == null ? "–" : u.current_temperature.toFixed(1),
							!c && /* @__PURE__ */ p.jsx("span", { children: "°" }),
							/* @__PURE__ */ p.jsx("small", { children: c ? "Now" : "Actual" })
						]
					}), l && /* @__PURE__ */ p.jsxs("button", {
						className: `device-action ${F ? "boosting" : ""}`,
						disabled: d || !u,
						onClick: (e) => {
							e.stopPropagation(), ie(!0);
						},
						children: [
							/* @__PURE__ */ p.jsx(v, { name: I ? "sun-clock" : L ? "home-thermometer-outline" : "rocket-launch" }),
							" ",
							I ? "Pre-heating" : L ? "For rooms" : F ? "Boosting" : "Boost"
						]
					})]
				})]
			}),
			s && /* @__PURE__ */ p.jsx(_, { children: /* @__PURE__ */ p.jsxs("div", {
				className: "device-body",
				children: [
					!c && /* @__PURE__ */ p.jsxs("div", {
						className: "target-row",
						children: [/* @__PURE__ */ p.jsxs("div", {
							className: "target-text",
							children: [/* @__PURE__ */ p.jsx("span", {
								className: "target-label",
								children: _e || "Target"
							}), /* @__PURE__ */ p.jsx("span", {
								className: "muted small",
								children: u ? ge && xe ? xe.until ? `While you're away, until ${A(xe.until)}` : "While you're away" : u.mode === "off" ? "Turn the heating on to set a target" : u.mode === "schedule" ? "Until the next scheduled change" : C == null && u.mode === "boost" ? "Keeps the boost time left" : "Held until you change it" : ""
							})]
						}), /* @__PURE__ */ p.jsxs("div", {
							className: "target-control",
							children: [
								/* @__PURE__ */ p.jsx("button", {
									className: "round target-btn",
									disabled: !pe,
									onClick: () => me(-.5),
									"aria-label": "Lower the target",
									children: /* @__PURE__ */ p.jsx(v, { name: "minus" })
								}),
								/* @__PURE__ */ p.jsx("span", {
									className: `target-value ${le == null ? "" : "pending"}`,
									children: he != null && u?.mode !== "off" ? `${he.toFixed(1)}°` : "–"
								}),
								/* @__PURE__ */ p.jsx("button", {
									className: "round target-btn",
									disabled: !pe,
									onClick: () => me(.5),
									"aria-label": "Raise the target",
									children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
								})
							]
						})]
					}),
					xe && /* @__PURE__ */ p.jsxs("div", {
						className: "holiday-row",
						children: [
							/* @__PURE__ */ p.jsx(v, { name: "bag-suitcase" }),
							/* @__PURE__ */ p.jsxs("span", {
								className: "holiday-text",
								children: [
									xe.until ? Se : "Away until you're back",
									", then back to ",
									xe.restore_mode === "schedule" ? "the schedule" : O.find((e) => e.id === xe.restore_mode)?.label.toLowerCase()
								]
							}),
							/* @__PURE__ */ p.jsx("button", {
								className: "ghost",
								disabled: d,
								onClick: () => h({ type: "hive_local/holiday/cancel" }, "Holiday ended"),
								children: "End"
							})
						]
					}),
					u && !xe && !I && (!L || ye) && u.mode !== "schedule" && /* @__PURE__ */ p.jsx(re, {
						text: F && !L ? "Boosting instead of your schedule" : "Your schedule isn't being used",
						busy: d,
						onClick: () => h({ type: "hive_local/back_to_schedule" }, "Following the schedule")
					}),
					/* @__PURE__ */ p.jsx("div", {
						className: "segmented full",
						children: O.map((e) => /* @__PURE__ */ p.jsx("button", {
							className: u?.mode === e.id || (I || L && !ye) && e.id === "schedule" || ye && e.id === "manual" ? "on" : "",
							disabled: d || !u,
							onClick: () => h({
								type: "hive_local/mode",
								mode: e.id
							}, e.id === "schedule" ? "Following the schedule" : e.label),
							children: e.label
						}, e.id))
					})
				]
			}) }),
			m?.kind === "error" && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: m.text
			}),
			ne && /* @__PURE__ */ p.jsx(P, {
				title: I ? "Pre-heating" : L ? "Heating for rooms" : F ? "Boosting" : "Boost",
				subtitle: i ? `${t.name} · ${S[n]}` : S[n],
				water: c,
				boosting: F,
				preheatFor: ve,
				demandFor: L,
				demandManual: ye,
				remaining: u?.boost_remaining ?? null,
				boostTarget: F ? u?.setpoint ?? null : null,
				defaultMinutes: k,
				defaultTemp: ee,
				durations: ce,
				clampTemp: se,
				busy: d,
				onBoost: N,
				onStop: () => h({ type: "hive_local/cancel_boost" }, L ? ye ? "Back to Manual" : "Back to the schedule" : "Boost cancelled").then(() => ie(!1)),
				onClose: () => ie(!1)
			})
		]
	});
}
function P({ title: e, subtitle: t, water: n, boosting: r, preheatFor: i, demandFor: a, demandManual: o, remaining: s, boostTarget: c, defaultMinutes: l, defaultTemp: u, durations: d, clampTemp: m, busy: h, onBoost: g, onStop: _, onClose: y }) {
	let [b, x] = f.useState(l), [S, C] = f.useState(u);
	return ne(y), /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), y();
		},
		children: /* @__PURE__ */ p.jsxs("div", {
			className: `sheet ${n ? "water" : "heat"}`,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `${e} ${t}`,
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }),
				/* @__PURE__ */ p.jsxs("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ p.jsx("h2", { children: e }), /* @__PURE__ */ p.jsx("span", {
						className: "muted",
						children: t
					})]
				}),
				r ? /* @__PURE__ */ p.jsxs("div", {
					className: "sheet-live",
					children: [/* @__PURE__ */ p.jsx(v, { name: "clock-outline" }), /* @__PURE__ */ p.jsx("span", { children: i ? `Warming up${c == null ? "" : ` to ${c}°`} for ${i}, when your schedule changes` : a ? `Heating for ${a} until warm, then back to ${o ? "Manual" : "your schedule"}` : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [s == null ? "Boosting" : `${M(s)} left`, !n && c != null ? ` · to ${c}°` : ""] }) })]
				}) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [!n && /* @__PURE__ */ p.jsxs("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: "Temperature"
					}), /* @__PURE__ */ p.jsxs("div", {
						className: "sheet-temp",
						children: [
							/* @__PURE__ */ p.jsx("button", {
								className: "round sheet-step",
								onClick: () => C(m(S - .5)),
								"aria-label": "Lower",
								children: /* @__PURE__ */ p.jsx(v, { name: "minus" })
							}),
							/* @__PURE__ */ p.jsxs("span", {
								className: "sheet-temp-value",
								children: [S.toFixed(1), "°"]
							}),
							/* @__PURE__ */ p.jsx("button", {
								className: "round sheet-step",
								onClick: () => C(m(S + .5)),
								"aria-label": "Raise",
								children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
							})
						]
					})]
				}), /* @__PURE__ */ p.jsxs("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: "How long"
					}), /* @__PURE__ */ p.jsx("div", {
						className: "sheet-lengths",
						role: "radiogroup",
						"aria-label": "How long",
						children: d.map((e) => /* @__PURE__ */ p.jsx("button", {
							role: "radio",
							"aria-checked": e === b,
							className: e === b ? "on" : "",
							onClick: () => x(e),
							children: M(e)
						}, e))
					})]
				})] }),
				r ? /* @__PURE__ */ p.jsxs("button", {
					className: "sheet-go stop",
					disabled: h,
					onClick: _,
					children: [
						/* @__PURE__ */ p.jsx("span", { className: "stop-square" }),
						" ",
						i ? "Stop pre-heating" : a ? "Stop for now" : "Stop boost"
					]
				}) : /* @__PURE__ */ p.jsx("button", {
					className: "sheet-go",
					disabled: h,
					onClick: () => g(b, S),
					children: n ? `Boost hot water for ${M(b)}` : `Boost to ${S.toFixed(1)}° for ${M(b)}`
				}),
				/* @__PURE__ */ p.jsx("button", {
					className: "ghost sheet-cancel",
					onClick: y,
					children: "Cancel"
				})
			]
		})
	});
}
// src/PageHeader.tsx
var ge = [
	{
		id: "control",
		label: "Control"
	},
	{
		id: "schedule",
		label: "Schedule"
	},
	{
		id: "history",
		label: "History"
	}
];
function _e({ title: e, subtitle: t, tab: n, onTab: r, onBack: i }) {
	return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsxs("div", {
		className: "page-head",
		children: [/* @__PURE__ */ p.jsx("button", {
			className: "round ghost",
			onClick: i,
			"aria-label": "Back to the overview",
			children: /* @__PURE__ */ p.jsx(v, { name: "chevron-left" })
		}), /* @__PURE__ */ p.jsxs("div", {
			className: "page-title",
			children: [/* @__PURE__ */ p.jsx("h2", { children: e }), /* @__PURE__ */ p.jsx("span", {
				className: "muted small",
				children: t
			})]
		})]
	}), /* @__PURE__ */ p.jsx("div", {
		className: "page-tabs",
		role: "tablist",
		children: ge.map((e) => /* @__PURE__ */ p.jsx("button", {
			role: "tab",
			"aria-selected": e.id === n,
			className: e.id === n ? "on" : "",
			onClick: () => r(e.id),
			children: e.label
		}, e.id))
	})] });
}
// src/Preheat.tsx
var F = [
	60,
	90,
	120,
	180
], ve = [
	15,
	30,
	45,
	60
];
function I(e) {
	return e < 60 ? `${e} min` : `${e / 60} h`.replace(".5 h", "½ h");
}
function L({ getHass: e, device: t, info: n }) {
	let { busy: r, result: i, send: a } = D(e, t.entry_id, "heat");
	return /* @__PURE__ */ p.jsx(be, {
		info: n,
		busy: r,
		result: i,
		send: (e, t) => a({
			type: "hive_local/preheat",
			...e
		}, t)
	});
}
function ye({ getHass: e, room: t }) {
	let [n, r] = f.useState(!1), [i, a] = f.useState(null);
	return t.preheat ? /* @__PURE__ */ p.jsx(be, {
		info: t.preheat,
		busy: n,
		result: i,
		send: async (n, i) => {
			r(!0);
			try {
				await e().callWS({
					type: "hive_local/rooms/preheat",
					room_id: t.id,
					...n
				}), a({
					kind: "ok",
					text: i
				});
			} catch (e) {
				a({
					kind: "error",
					text: E(e)
				});
			} finally {
				r(!1);
			}
		},
		room: t
	}) : null;
}
function be({ info: e, busy: t, result: n, send: r, room: i }) {
	let a = i ? "this room" : "your home", o = [.../* @__PURE__ */ new Set([...F, e.max_lead])].sort((e, t) => e - t), s, c = i && i.mode !== "schedule";
	return s = e.enabled ? e.active_for ? `Pre-heating now${e.setpoint == null ? "" : ` to ${e.setpoint}°`}, for ${e.active_for}.` : c ? "Only while the room is on Schedule (its valves' own schedule)." : e.rate == null && e.rate_known === !1 ? `Working out how fast ${a} warms up…` : e.rate == null ? `Still learning how fast ${a} warms up (${e.warmups} of ${e.warmups_needed} warm-ups seen).` : e.schedule_known ? e.next?.skipped ? `Not pre-heating for ${e.next.at}: it was stopped early. Turn pre-heat off and on to start it again.` : e.next ? `Next: starts ${e.next.start} to reach ${e.next.setpoint}° by ${e.next.at}` + (e.slope != null && e.outdoor != null ? `, it's ${Math.round(e.outdoor)}° outside.` : ".") : "Nothing to pre-heat for yet." : i ? "Reading the valves' schedule (open the Schedule tab, or press a valve's dial to wake it)…" : "Reading the heating schedule…" : i ? "Warm the room up early, so it's there by the time its valves' schedule says." : "Start heating early, so it's warm by the time the schedule says.", /* @__PURE__ */ p.jsxs("section", {
		className: "card preheat",
		children: [
			/* @__PURE__ */ p.jsxs("div", {
				className: "target-row",
				children: [/* @__PURE__ */ p.jsxs("div", {
					className: "device-row",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "sun-clock" })
					}), /* @__PURE__ */ p.jsxs("div", {
						className: "target-text",
						children: [/* @__PURE__ */ p.jsx("span", {
							className: "target-label",
							children: "Pre-heat"
						}), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: s
						})]
					})]
				}), /* @__PURE__ */ p.jsx("div", {
					className: "segmented",
					role: "radiogroup",
					"aria-label": "Pre-heat",
					children: [!0, !1].map((n) => /* @__PURE__ */ p.jsx("button", {
						role: "radio",
						"aria-checked": e.enabled === n,
						className: e.enabled === n ? "on" : "",
						disabled: t,
						onClick: () => r({ enabled: n }, n ? "Pre-heat on" : "Pre-heat off"),
						children: n ? "On" : "Off"
					}, String(n)))
				})]
			}),
			e.enabled && /* @__PURE__ */ p.jsxs("div", {
				className: "target-row",
				children: [/* @__PURE__ */ p.jsxs("div", {
					className: "target-text",
					children: [/* @__PURE__ */ p.jsx("span", { children: "Start at most" }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: function(e, t) {
							return e.rate == null ? "Before the scheduled time" : e.slope != null && e.rate_now != null && e.outdoor != null ? `${t} warms about ${e.rate_now.toFixed(1)}° an hour at ${Math.round(e.outdoor)}° outside` : `${t} warms about ${e.rate.toFixed(1)}° an hour`;
						}(e, i ? "This room" : "Your home")
					})]
				}), /* @__PURE__ */ p.jsx("div", {
					className: "segmented",
					role: "radiogroup",
					"aria-label": "Start at most",
					children: o.map((n) => /* @__PURE__ */ p.jsx("button", {
						role: "radio",
						"aria-checked": e.max_lead === n,
						className: e.max_lead === n ? "on" : "",
						disabled: t,
						onClick: () => r({ max_lead: n }, "Saved"),
						children: I(n)
					}, n))
				})]
			}),
			!i && e.early_stop && /* @__PURE__ */ p.jsx(xe, {
				info: e.early_stop,
				busy: t,
				send: r
			}),
			i && e.active_for && /* @__PURE__ */ p.jsx("div", {
				className: "room-sheet-actions",
				children: /* @__PURE__ */ p.jsxs("button", {
					className: "ghost",
					disabled: t,
					onClick: () => r({ stop: !0 }, "Stopped"),
					children: [/* @__PURE__ */ p.jsx("span", { className: "stop-square" }), " Stop pre-heating"]
				})
			}),
			n?.kind === "error" && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: n.text
			})
		]
	});
}
function xe({ info: e, busy: t, send: n }) {
	let r = [.../* @__PURE__ */ new Set([...ve, e.max_lead])].sort((e, t) => e - t), i;
	return i = e.enabled ? e.stopping_for ? `Stopped early: the schedule takes over at ${e.stopping_for}.` : e.cooling == null ? `Still learning how fast your home cools (${e.cooldowns} of ${e.cooldowns_needed} cool-downs seen).` : e.next?.skipped ? `Not stopping early for ${e.next.at}: it was changed by hand.` : e.next ? `Stopping early at ${e.next.start}, for ${e.next.at}.` : "Nothing to stop early for yet." : "Turn the heating down before the schedule drops, when your home will stay warm until then.", /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsxs("div", {
		className: "target-row early-stop",
		children: [/* @__PURE__ */ p.jsxs("div", {
			className: "device-row",
			children: [/* @__PURE__ */ p.jsx("span", {
				className: "device-icon",
				children: /* @__PURE__ */ p.jsx(v, { name: "weather-night" })
			}), /* @__PURE__ */ p.jsxs("div", {
				className: "target-text",
				children: [/* @__PURE__ */ p.jsx("span", {
					className: "target-label",
					children: "Stop early"
				}), /* @__PURE__ */ p.jsx("span", {
					className: "muted small",
					children: i
				})]
			})]
		}), /* @__PURE__ */ p.jsx("div", {
			className: "segmented",
			role: "radiogroup",
			"aria-label": "Stop early",
			children: [!0, !1].map((r) => /* @__PURE__ */ p.jsx("button", {
				role: "radio",
				"aria-checked": e.enabled === r,
				className: e.enabled === r ? "on" : "",
				disabled: t,
				onClick: () => n({ early_stop: r }, r ? "Early stop on" : "Early stop off"),
				children: r ? "On" : "Off"
			}, String(r)))
		})]
	}), e.enabled && /* @__PURE__ */ p.jsxs("div", {
		className: "target-row",
		children: [/* @__PURE__ */ p.jsxs("div", {
			className: "target-text",
			children: [/* @__PURE__ */ p.jsx("span", { children: "Stop at most" }), /* @__PURE__ */ p.jsx("span", {
				className: "muted small",
				children: e.cooling == null ? "Before the scheduled drop" : `Your home cools about ${e.cooling.toFixed(1)}° an hour with the boiler off`
			})]
		}), /* @__PURE__ */ p.jsx("div", {
			className: "segmented",
			role: "radiogroup",
			"aria-label": "Stop at most",
			children: r.map((r) => /* @__PURE__ */ p.jsx("button", {
				role: "radio",
				"aria-checked": e.max_lead === r,
				className: e.max_lead === r ? "on" : "",
				disabled: t,
				onClick: () => n({ early_stop_max_lead: r }, "Saved"),
				children: I(r)
			}, r))
		})]
	})] });
}
// src/ScheduleLibrary.tsx
var Se = (e) => e[0].toUpperCase() + e.slice(1, 3), Ce = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit"
}), we = new Intl.DateTimeFormat(void 0, {
	weekday: "short",
	day: "numeric",
	month: "short"
}), Te = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function Ee(e, t) {
	return x.filter((n) => t[n]?.length && JSON.stringify(t[n]) !== JSON.stringify(e[n]));
}
function et(e) {
	return e.length ? e.length === 7 ? "Different every day" : `Different on ${e.map(Se).join(", ")}` : "Same as now";
}
function tt(e, t) {
	let [n, r] = f.useState(null), [i, a] = f.useState(null);
	return f.useEffect(() => {
		e().callWS({
			type: "hive_local/schedules",
			...t
		}).then(r, (e) => a(E(e)));
	}, [e, JSON.stringify(t)]), {
		library: n,
		setLibrary: r,
		error: i,
		setError: a
	};
}
function nt({ title: e, intro: t, onClose: n, children: r }) {
	return ne(n), /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), n();
		},
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "sheet heat lib-sheet",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": e,
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }),
				/* @__PURE__ */ p.jsxs("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ p.jsx("h2", { children: e }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: t
					})]
				}),
				r,
				/* @__PURE__ */ p.jsx("button", {
					className: "ghost sheet-cancel",
					onClick: n,
					children: "Close"
				})
			]
		})
	});
}
function rt({ getHass: e, which: t, noun: n, current: r, onRestore: i, onClose: a }) {
	let { library: o, error: s } = tt(e, t), c = o?.versions ?? [];
	return /* @__PURE__ */ p.jsxs(nt, {
		title: "Earlier versions",
		intro: `Every read and save is kept here, the last 20. Restoring one shows it as unsaved changes, so you can check it before saving it to the ${n}.`,
		onClose: a,
		children: [
			s && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: s
			}),
			o && !c.length && /* @__PURE__ */ p.jsx("p", {
				className: "muted lib-empty",
				children: "Nothing yet: each read and save adds one."
			}),
			c.length > 0 && /* @__PURE__ */ p.jsx("ul", {
				className: "lib-list",
				children: c.map((e, t) => {
					let n = Ee(r, e.schedule), a = function(e) {
						let t = /* @__PURE__ */ new Date(e * 1e3), n = Math.round((Te(/* @__PURE__ */ new Date()) - Te(t)) / 864e5);
						return `${n === 0 ? "Today" : n === 1 ? "Yesterday" : we.format(t)}, ${Ce.format(t)}`;
					}(e.at), o = x.filter((t) => !e.schedule[t]?.length).length;
					return /* @__PURE__ */ p.jsxs("li", {
						className: "lib-row",
						children: [
							/* @__PURE__ */ p.jsx("span", {
								className: "lib-icon",
								children: /* @__PURE__ */ p.jsx(v, { name: e.source === "write" ? "upload" : "download" })
							}),
							/* @__PURE__ */ p.jsxs("span", {
								className: "lib-text",
								children: [/* @__PURE__ */ p.jsxs("span", {
									className: "lib-name",
									children: [a, t === 0 && /* @__PURE__ */ p.jsx("span", {
										className: "lib-chip",
										children: "Latest"
									})]
								}), /* @__PURE__ */ p.jsxs("span", {
									className: "muted small",
									children: [
										e.source === "write" ? "Saved" : "Read",
										o ? ` · ${7 - o} of 7 days` : "",
										" · ",
										et(n)
									]
								})]
							}),
							/* @__PURE__ */ p.jsx("button", {
								onClick: () => i(e, a),
								disabled: !n.length,
								children: "Restore"
							})
						]
					}, e.id);
				})
			})
		]
	});
}
function it({ getHass: e, which: t, current: n, onApply: r, onClose: i }) {
	let { library: a, setLibrary: o, error: s, setError: c } = tt(e, t), [l, u] = f.useState(""), [d, m] = f.useState(!1), [h, _] = f.useState(null), [y, b] = f.useState(null), S = a?.profiles ?? [], C = a?.presets ?? [], w = !x.some((e) => n[e]?.length), { admin: T } = g(), D = async (n) => {
		m(!0), c(null);
		try {
			let r = await e().callWS({
				...n,
				...t
			});
			return o(r), r;
		} catch (e) {
			return c(E(e)), null;
		} finally {
			m(!1);
		}
	}, O = async () => {
		let e = await D({
			type: "hive_local/schedules/profile/save",
			name: l,
			schedule: n
		});
		e && (_(`${e.replaced ? "Replaced" : "Saved"} ${l.trim()}.`), u(""));
	};
	return /* @__PURE__ */ p.jsxs(nt, {
		title: "Profiles",
		intro: "Weeks you switch between, like Winter or Working from home, plus a recommended week to start from. Applying one shows it as unsaved changes; saving writes only the days that differ.",
		onClose: i,
		children: [
			T && /* @__PURE__ */ p.jsxs("form", {
				className: "lib-save",
				onSubmit: (e) => {
					e.preventDefault(), O();
				},
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: "Save the schedule shown now as"
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "lib-save-row",
						children: [/* @__PURE__ */ p.jsx("input", {
							type: "text",
							value: l,
							maxLength: 40,
							placeholder: "A name, like Winter",
							onChange: (e) => {
								u(e.target.value), _(null);
							},
							"aria-label": "Profile name"
						}), /* @__PURE__ */ p.jsx("button", {
							type: "submit",
							className: "primary",
							disabled: d || w || !l.trim(),
							children: "Save"
						})]
					}),
					S.some((e) => e.name.toLowerCase() === l.trim().toLowerCase()) && /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: "This replaces the profile of the same name."
					})
				]
			}),
			s && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: s
			}),
			h && /* @__PURE__ */ p.jsx("div", {
				className: "status ok",
				children: h
			}),
			a && !S.length && !C.length && /* @__PURE__ */ p.jsx("p", {
				className: "muted lib-empty",
				children: "No profiles yet."
			}),
			(C.length > 0 || S.length > 0) && /* @__PURE__ */ p.jsxs("ul", {
				className: "lib-list",
				children: [C.map((e) => {
					let t = Ee(n, e.schedule);
					return /* @__PURE__ */ p.jsxs("li", {
						className: "lib-row",
						children: [
							/* @__PURE__ */ p.jsx("span", {
								className: "lib-icon",
								children: /* @__PURE__ */ p.jsx(v, { name: "bookmark-outline" })
							}),
							/* @__PURE__ */ p.jsxs("span", {
								className: "lib-text",
								children: [/* @__PURE__ */ p.jsxs("span", {
									className: "lib-name",
									children: [e.name, /* @__PURE__ */ p.jsx("span", {
										className: "lib-chip",
										children: "Recommended"
									})]
								}), /* @__PURE__ */ p.jsxs("span", {
									className: "muted small",
									children: [
										e.description,
										" · ",
										et(t)
									]
								})]
							}),
							/* @__PURE__ */ p.jsx("button", {
								onClick: () => r(e),
								disabled: !t.length,
								children: "Apply"
							})
						]
					}, `preset:${e.name}`);
				}), S.map((e) => {
					let t = Ee(n, e.schedule);
					return /* @__PURE__ */ p.jsxs("li", {
						className: "lib-row",
						children: [
							/* @__PURE__ */ p.jsx("span", {
								className: "lib-icon",
								children: /* @__PURE__ */ p.jsx(v, { name: "bookmark-outline" })
							}),
							/* @__PURE__ */ p.jsxs("span", {
								className: "lib-text",
								children: [/* @__PURE__ */ p.jsx("span", {
									className: "lib-name",
									children: e.name
								}), /* @__PURE__ */ p.jsx("span", {
									className: "muted small",
									children: et(t)
								})]
							}),
							y === e.name ? /* @__PURE__ */ p.jsx("button", {
								className: "danger",
								onClick: () => {
									b(null), D({
										type: "hive_local/schedules/profile/delete",
										name: e.name
									});
								},
								disabled: d,
								children: "Delete"
							}) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [T && /* @__PURE__ */ p.jsx("button", {
								className: "round ghost",
								"aria-label": `Delete ${e.name}`,
								onClick: () => b(e.name),
								disabled: d,
								children: /* @__PURE__ */ p.jsx(v, { name: "delete-outline" })
							}), /* @__PURE__ */ p.jsx("button", {
								onClick: () => r(e),
								disabled: !t.length,
								children: "Apply"
							})] })
						]
					}, e.name);
				})]
			})
		]
	});
}
// src/ScheduleEditor.tsx
var at = [
	"monday",
	"tuesday",
	"wednesday",
	"thursday",
	"friday"
], ot = ["saturday", "sunday"], st = (e) => e[0].toUpperCase() + e.slice(1, 3), ct = (e) => {
	let [t, n] = e.split(":").map(Number);
	return t * 60 + n;
};
function lt({ getHass: e, device: t, channel: n, limits: r, mode: i, preheatFor: a, demandFor: o, source: s }) {
	let { control: c } = g(), [l, u] = f.useState({}), [d, m] = f.useState({}), [h, _] = f.useState("monday"), [y, b] = f.useState({ kind: "idle" }), [S, C] = f.useState(!1), w = t?.entry_id, T = n === "water", D = JSON.stringify(l) !== JSON.stringify(d), O = s?.noun ?? "receiver", k = f.useCallback(async () => {
		b({
			kind: "busy",
			text: `Reading from the ${O}…`
		}), C(!0), s?.onReading?.(!0);
		try {
			let t = s ? await s.read() : await e().callWS({
				type: "hive_local/get",
				entry_id: w,
				channel: n
			}), r = t.rewrite ?? [], i = r.length ? Object.fromEntries(Object.entries(t.schedule).filter(([e]) => !r.includes(e))) : t.schedule;
			r.length && !t.note && (t.note = `${r.map(st).join(", ")} ${r.length === 1 ? "was" : "were"} written by an older Hive Local in a way the receiver doesn't take as off, so the water may come on in an off slot. Save to write ${r.length === 1 ? "it" : "them"} again.`), u(t.edited ?? t.schedule), m(t.edited ? t.schedule : i);
			let a = Object.keys(t.schedule).length;
			b(t.complete && t.note ? {
				kind: "ok",
				text: t.note
			} : t.complete ? {
				kind: "ok",
				text: `Schedule read from the ${O}`
			} : a ? {
				kind: "error",
				text: `Only got ${a}/7 days — try reading again`
			} : {
				kind: "error",
				text: s ? `No reply from the ${O}. They sleep between check-ins: press a valve's dial to wake it and try again.` : "No reply. On Zigbee2MQTT, check the receiver's friendly name; on ZHA, check the receiver is online."
			});
		} catch (e) {
			b({
				kind: "error",
				text: E(e)
			});
		} finally {
			C(!1), s?.onReading?.(!1);
		}
	}, [
		w,
		n,
		e,
		O
	]);
	f.useEffect(() => {
		k();
	}, [k]), f.useEffect(() => {
		if (y.kind !== "ok") return;
		let e = setTimeout(() => b({ kind: "idle" }), 4e3);
		return () => clearTimeout(e);
	}, [y]);
	let ee = async () => {
		let t = Object.fromEntries(x.filter((e) => JSON.stringify(l[e]) !== JSON.stringify(d[e]) && l[e]?.length).map((e) => [e, l[e]]));
		if (Object.keys(t).length) {
			b({
				kind: "busy",
				text: `Writing to the ${O}…`
			});
			try {
				let r = s ? await s.write(t) : await e().callWS({
					type: "hive_local/set",
					entry_id: w,
					channel: n,
					schedule: t
				}), i = {
					...l,
					...r.schedule
				};
				u(i), m(i);
				let a = Object.keys(r.schedule).map((e) => e[0].toUpperCase() + e.slice(1, 3));
				b({
					kind: r.error ? "error" : "ok",
					text: r.note ?? `Wrote ${a.join(", ")}. Read back to confirm the ${O} kept it.`
				});
			} catch (e) {
				b({
					kind: "error",
					text: E(e)
				});
			}
		}
	}, A = l[h] ?? [], j = r.max_transitions, M = (e) => u((t) => ({
		...t,
		[h]: [...e].sort((e, t) => ct(e.time) - ct(t.time))
	})), te = () => {
		let e = A[A.length - 1], t = e ? function(e, t) {
			let n = new Set(e.map((e) => ct(e.time))), r = Math.min(t, 1410);
			for (; n.has(r) && r < 1439;) r += 15;
			return `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}`;
		}(A, ct(e.time) + 60) : "06:00", n = T ? r.water_on : e?.setpoint ?? 20;
		M([...A, {
			time: t,
			setpoint: n
		}]);
	}, ne = (e) => u((t) => {
		let n = { ...t };
		for (let t of e) n[t] = A.map((e) => ({ ...e }));
		return n;
	}), re = f.useMemo(() => {
		let e = Object.values(l).flat().map((e) => e.setpoint).filter((e) => e > r.heat_min);
		return {
			lo: Math.min(15, ...e),
			hi: Math.max(24, ...e)
		};
	}, [l, r.heat_min]), ie = x[((/* @__PURE__ */ new Date()).getDay() + 6) % 7], [ae, oe] = f.useState(null), [se, ce] = f.useState(!1), [le, ue] = f.useState(null), de = s?.library ?? (w ? {
		entry_id: w,
		channel: n ?? "heat"
	} : null), fe = f.useRef(null), [pe, me] = f.useState({
		left: !1,
		right: !1
	});
	f.useEffect(() => {
		let e = fe.current;
		if (!e) return;
		let t = () => me({
			left: e.scrollLeft > 4,
			right: e.scrollLeft + e.clientWidth < e.scrollWidth - 4
		});
		t(), e.addEventListener("scroll", t, { passive: !0 });
		let n = new ResizeObserver(t);
		n.observe(e);
		for (let t of e.children) n.observe(t);
		return () => {
			e.removeEventListener("scroll", t), n.disconnect();
		};
	}, [de != null]);
	let he = (e) => fe.current?.scrollBy({
		left: e * fe.current.clientWidth * .7,
		behavior: "smooth"
	}), N = (e, t) => {
		u((t) => ({
			...t,
			...e
		})), oe(null), ue(null), b({
			kind: "ok",
			text: `${t}. Check it, then Save to write it to the ${O}.`
		});
	}, P = x.filter((e) => JSON.stringify(l[e]) !== JSON.stringify(d[e])), ge = x[(x.indexOf(h) + 1) % 7], _e = (l[ge] ?? [])[0]?.time, F = "Stored on the receiver, so it keeps running without Home Assistant.";
	return s?.statusLine ? F = s.statusLine : i === "schedule" ? F = "Your schedule is running." : i === "manual" ? F = `Your schedule isn't being used: ${T ? "hot water is always on" : "heating is on Manual"}.` : i === "off" ? F = `Your schedule isn't being used: ${T ? "hot water" : "heating"} is off.` : i === "boost" && a ? F = `Your schedule is running, starting early so it's warm by ${a}.` : i === "boost" && o ? F = `Your schedule is running, with extra heat for ${o}.` : i === "boost" && (F = "Boosting now. Your schedule carries on after the boost."), /* @__PURE__ */ p.jsxs("div", {
		className: `sched ${s?.embedded ? "embedded" : ""} ${c ? "" : "view-only"}`,
		children: [
			/* @__PURE__ */ p.jsxs("div", {
				className: "sched-head",
				children: [/* @__PURE__ */ p.jsx("p", {
					className: "sched-status muted",
					children: F
				}), /* @__PURE__ */ p.jsxs("div", {
					className: "sched-tools-wrap",
					children: [
						pe.left && /* @__PURE__ */ p.jsx("button", {
							className: "sched-more left",
							"aria-label": "Scroll back",
							tabIndex: -1,
							onClick: () => he(-1),
							children: /* @__PURE__ */ p.jsx(v, { name: "chevron-left" })
						}),
						pe.right && /* @__PURE__ */ p.jsx("button", {
							className: "sched-more right",
							"aria-label": "Scroll for more",
							tabIndex: -1,
							onClick: () => he(1),
							children: /* @__PURE__ */ p.jsx(v, { name: "chevron-right" })
						}),
						/* @__PURE__ */ p.jsxs("div", {
							className: `sched-tools ${pe.left ? "more-left" : ""} ${pe.right ? "more-right" : ""}`,
							ref: fe,
							children: [
								/* @__PURE__ */ p.jsxs("button", {
									className: "sched-tool",
									title: `Read from the ${O}`,
									"aria-label": `Read from the ${O}`,
									onClick: k,
									disabled: y.kind === "busy",
									children: [/* @__PURE__ */ p.jsx(v, { name: "download" }), /* @__PURE__ */ p.jsx("span", { children: "Read" })]
								}),
								de && c && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsxs("button", {
									className: "sched-tool",
									title: "Earlier versions",
									"aria-label": "Earlier versions",
									onClick: () => ue("versions"),
									disabled: S,
									children: [/* @__PURE__ */ p.jsx(v, { name: "history" }), /* @__PURE__ */ p.jsx("span", { children: "Versions" })]
								}), /* @__PURE__ */ p.jsxs("button", {
									className: "sched-tool",
									title: "Profiles",
									"aria-label": "Profiles",
									onClick: () => ue("profiles"),
									disabled: S,
									children: [/* @__PURE__ */ p.jsx(v, { name: "bookmark-outline" }), /* @__PURE__ */ p.jsx("span", { children: "Profiles" })]
								})] }),
								c && /* @__PURE__ */ p.jsxs("div", {
									className: "sched-copy",
									children: [/* @__PURE__ */ p.jsxs("button", {
										className: "sched-tool",
										title: `Copy ${st(h)} to…`,
										"aria-label": `Copy ${st(h)} to…`,
										"aria-expanded": se,
										onClick: () => ce(!se),
										disabled: S || !A.length,
										children: [/* @__PURE__ */ p.jsx(v, { name: "content-copy" }), /* @__PURE__ */ p.jsx("span", { children: "Copy day" })]
									}), se && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx("div", {
										className: "sched-menu-backdrop",
										onClick: () => ce(!1)
									}), /* @__PURE__ */ p.jsxs("div", {
										className: "sched-menu",
										role: "menu",
										children: [
											/* @__PURE__ */ p.jsxs("button", {
												role: "menuitem",
												onClick: () => {
													ce(!1), ne(at);
												},
												children: [
													"Copy ",
													st(h),
													" to weekdays"
												]
											}),
											/* @__PURE__ */ p.jsxs("button", {
												role: "menuitem",
												onClick: () => {
													ce(!1), ne(ot);
												},
												children: [
													"Copy ",
													st(h),
													" to the weekend"
												]
											}),
											/* @__PURE__ */ p.jsxs("button", {
												role: "menuitem",
												onClick: () => {
													ce(!1), ne([...x]);
												},
												children: [
													"Copy ",
													st(h),
													" to every day"
												]
											})
										]
									})] })]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ p.jsx("div", {
				className: "sched-days",
				role: "tablist",
				"aria-label": "Day",
				children: x.map((e) => /* @__PURE__ */ p.jsxs("button", {
					role: "tab",
					"aria-selected": e === h,
					"aria-label": e,
					className: `sched-day ${e === h ? "on" : ""} ${e === ie ? "today" : ""}`,
					onClick: () => {
						_(e), oe(null);
					},
					children: [e[0].toUpperCase(), P.includes(e) && /* @__PURE__ */ p.jsx("i", {
						className: "sched-dot",
						"aria-label": "changed"
					})]
				}, e))
			}),
			y.text && y.kind !== "idle" && /* @__PURE__ */ p.jsx("div", {
				className: `status ${y.kind}`,
				children: y.text
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "sched-list",
				children: [
					A.length === 0 && /* @__PURE__ */ p.jsxs("p", {
						className: "muted sched-empty",
						children: [
							"Nothing scheduled on ",
							h[0].toUpperCase() + h.slice(1),
							" yet."
						]
					}),
					A.map((e, t) => {
						let n = A[t + 1]?.time ?? (_e ? `${_e} (${st(ge)})` : "00:00"), i = T ? e.setpoint < r.water_on : dt(e.setpoint, r);
						return /* @__PURE__ */ p.jsxs("button", {
							className: "slot",
							onClick: () => oe(t),
							disabled: S || !c,
							children: [
								/* @__PURE__ */ p.jsx("span", {
									className: `slot-badge ${i ? "off" : ""}`,
									style: i ? void 0 : { borderColor: T ? "var(--hl-brand)" : function(e, t, n) {
										if (e <= n.heat_min) return "var(--hl-off-fill)";
										let r = Math.min(1, Math.max(0, (e - t.lo) / Math.max(1, t.hi - t.lo)));
										return `hsl(${Math.round(42 - 34 * r)} ${Math.round(88 + 4 * r)}% ${Math.round(64 - 14 * r)}%)`;
									}(e.setpoint, re, r) },
									children: i ? /* @__PURE__ */ p.jsx(v, { name: T ? "power" : "snowflake" }) : T ? "On" : `${e.setpoint}°`
								}),
								/* @__PURE__ */ p.jsxs("span", {
									className: "slot-time",
									children: [
										e.time,
										" – ",
										n
									]
								}),
								c && /* @__PURE__ */ p.jsx(v, {
									name: "chevron-right",
									className: "slot-chev"
								})
							]
						}, t);
					}),
					c && /* @__PURE__ */ p.jsxs("button", {
						className: "slot slot-add",
						onClick: () => {
							te(), oe(A.length);
						},
						disabled: S || A.length >= j,
						children: [/* @__PURE__ */ p.jsx("span", {
							className: "slot-badge add",
							children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
						}), /* @__PURE__ */ p.jsx("span", {
							className: "slot-time",
							children: A.length >= j ? `${j} times a day at most` : "Add a time"
						})]
					})
				]
			}),
			D && c && /* @__PURE__ */ p.jsxs("div", {
				className: "sched-save",
				children: [
					/* @__PURE__ */ p.jsx(v, {
						name: "pencil-outline",
						className: "sched-save-icon"
					}),
					/* @__PURE__ */ p.jsx("span", {
						className: "sched-changed",
						title: `Changed: ${P.map(st).join(", ")}`,
						children: "Unsaved changes"
					}),
					/* @__PURE__ */ p.jsx("button", {
						className: "sched-undo",
						onClick: () => {
							u(d), oe(null);
						},
						disabled: S,
						children: "Undo"
					}),
					/* @__PURE__ */ p.jsx("button", {
						className: "sched-write",
						onClick: ee,
						disabled: y.kind === "busy",
						children: "Save"
					})
				]
			}),
			de && le === "versions" && /* @__PURE__ */ p.jsx(rt, {
				getHass: e,
				which: de,
				noun: O,
				current: l,
				onRestore: (e, t) => N(e.schedule, `Restored the version from ${t}`),
				onClose: () => ue(null)
			}),
			de && le === "profiles" && /* @__PURE__ */ p.jsx(it, {
				getHass: e,
				which: de,
				current: l,
				onApply: (e) => N(e.schedule, `Applied ${e.name}`),
				onClose: () => ue(null)
			}),
			ae != null && A[ae] && /* @__PURE__ */ p.jsx(ut, {
				slot: A[ae],
				dayName: h[0].toUpperCase() + h.slice(1),
				isWater: T,
				limits: r,
				canDelete: !0,
				onChange: (e) => M(A.map((t, n) => n === ae ? e : t)),
				onDelete: () => {
					M(A.filter((e, t) => t !== ae)), oe(null);
				},
				onClose: () => oe(null)
			})
		]
	});
}
function ut({ slot: e, dayName: t, isWater: n, limits: r, canDelete: i, onChange: a, onDelete: o, onClose: s }) {
	ne(s);
	let c = n ? e.setpoint < r.water_on : dt(e.setpoint, r), l = (e) => Math.min(r.heat_max, Math.max(5, Math.round(e * 2) / 2)), u = c ? 20 : e.setpoint;
	return /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: s,
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "sheet heat",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Edit ${t} at ${e.time}`,
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }),
				/* @__PURE__ */ p.jsxs("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ p.jsx("h2", { children: e.time }), /* @__PURE__ */ p.jsx("span", {
						className: "muted",
						children: t
					})]
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: "Starts at"
					}), /* @__PURE__ */ p.jsx("input", {
						className: "sheet-time",
						type: "time",
						value: e.time,
						onChange: (t) => t.target.value && a({
							...e,
							time: t.target.value
						})
					})]
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: n ? "Hot water" : "Heating"
					}), /* @__PURE__ */ p.jsxs("div", {
						className: "sheet-lengths",
						children: [/* @__PURE__ */ p.jsx("button", {
							className: c ? "" : "on",
							onClick: () => a({
								...e,
								setpoint: n ? r.water_on : u
							}),
							children: n ? "On" : "Heat to"
						}), /* @__PURE__ */ p.jsx("button", {
							className: c ? "on" : "",
							onClick: () => a({
								...e,
								setpoint: n ? r.water_off : r.frost ?? r.heat_min
							}),
							children: "Off"
						})]
					})]
				}),
				!n && !c && /* @__PURE__ */ p.jsxs("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "sheet-label",
						children: "Temperature"
					}), /* @__PURE__ */ p.jsxs("div", {
						className: "sheet-temp",
						children: [
							/* @__PURE__ */ p.jsx("button", {
								className: "round sheet-step",
								onClick: () => a({
									...e,
									setpoint: l(e.setpoint - .5)
								}),
								"aria-label": "Lower",
								children: /* @__PURE__ */ p.jsx(v, { name: "minus" })
							}),
							/* @__PURE__ */ p.jsxs("span", {
								className: "sheet-temp-value",
								children: [e.setpoint.toFixed(1), "°"]
							}),
							/* @__PURE__ */ p.jsx("button", {
								className: "round sheet-step",
								onClick: () => a({
									...e,
									setpoint: l(e.setpoint + .5)
								}),
								"aria-label": "Raise",
								children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
							})
						]
					})]
				}),
				!n && c && /* @__PURE__ */ p.jsx("p", {
					className: "muted small sheet-note",
					children: r.frost == null ? "Off means the thermostat only keeps the house above its frost protection temperature." : `Off holds the room at frost protection, ${r.frost}° (a Hive valve can't switch off). Change it in Settings → Receiver.`
				}),
				/* @__PURE__ */ p.jsx("button", {
					className: "sheet-go",
					onClick: s,
					children: "Done"
				}),
				i && /* @__PURE__ */ p.jsxs("button", {
					className: "ghost sheet-cancel danger-text",
					onClick: o,
					children: [/* @__PURE__ */ p.jsx(v, { name: "delete-outline" }), " Remove this time"]
				})
			]
		})
	});
}
function dt(e, t) {
	return e <= t.heat_min || t.frost != null && e === t.frost;
}
// src/Insights.tsx
var ft = (e) => e.toFixed(1);
function pt({ insights: e }) {
	if (!e) return null;
	let { short: t, cooling: n, warming: r, cooling_compare: i, warming_compare: a } = e;
	if (!t && n == null && r == null) return null;
	let o = null;
	i && (o = e.cools_fast ? `${i.ratio >= 1.9 ? `About ${Math.round(i.ratio)} times` : `${i.ratio.toFixed(1)}×`} as fast as the ${i.room}: worth checking for draughts or gaps.` : i.rank === "slowest" ? "It holds its heat best of your rooms." : `The ${i.room} cools ${ft(i.rate)}° an hour.`);
	let s = null;
	return a?.rank === "slowest" ? s = "The slowest of your rooms to warm up." : a?.rank === "fastest" && (s = "The quickest of your rooms to warm up."), /* @__PURE__ */ p.jsxs("section", {
		className: "insights",
		children: [
			/* @__PURE__ */ p.jsxs("div", {
				className: "insights-head",
				children: [/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "lightbulb-on-outline" })
				}), /* @__PURE__ */ p.jsx("span", {
					className: "target-label",
					children: "Insights"
				})]
			}),
			t && /* @__PURE__ */ p.jsxs("div", {
				className: "insight",
				children: [/* @__PURE__ */ p.jsxs("b", {
					className: "warn",
					children: [
						"Hasn't reached ",
						t.target,
						"° on ",
						t.days,
						" of the last ",
						t.of,
						" days"
					]
				}), /* @__PURE__ */ p.jsxs("span", {
					className: "muted small",
					children: [
						"After two hours of heating it stays about ",
						ft(t.shortfall),
						"° short. Check the radiator gets hot all over (bleed it if the top stays cold), and that the valve's pin isn't stuck."
					]
				})]
			}),
			n != null && /* @__PURE__ */ p.jsxs("div", {
				className: "insight",
				children: [/* @__PURE__ */ p.jsxs("b", { children: [
					"Cools ",
					ft(n),
					"° an hour"
				] }), /* @__PURE__ */ p.jsx("span", {
					className: "muted small",
					children: o ?? "With the boiler off."
				})]
			}),
			r != null && /* @__PURE__ */ p.jsxs("div", {
				className: "insight",
				children: [/* @__PURE__ */ p.jsxs("b", { children: [
					"Warms ",
					ft(r),
					"° an hour"
				] }), /* @__PURE__ */ p.jsx("span", {
					className: "muted small",
					children: s ?? "With its valves open and the boiler firing."
				})]
			})
		]
	});
}
// src/Stats.tsx
var mt = [
	{
		id: 1,
		label: "D",
		name: "Day"
	},
	{
		id: 7,
		label: "W",
		name: "Week"
	},
	{
		id: 30,
		label: "M",
		name: "Month"
	}
], ht = 3e5, gt = (e) => {
	let t = Math.round(e);
	return t < 60 ? `${t}m` : t % 60 ? `${Math.floor(t / 60)}h ${t % 60}m` : `${t / 60}h`;
}, _t = (e, t, n = 2) => {
	try {
		return e.toLocaleString([], {
			style: "currency",
			currency: t,
			maximumFractionDigits: n,
			minimumFractionDigits: 2
		});
	} catch {
		return `${e.toFixed(n)} ${t}`;
	}
}, vt = (e, t) => _t(e, t, 4), yt = (e, t) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString([], t), bt = (e) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleTimeString([], {
	hour: "2-digit",
	minute: "2-digit"
}), xt = (e) => e.filter((e) => e != null);
function St({ getHass: e, devices: t, channel: n, roomId: r }) {
	let i = n ?? (r ? "heat" : void 0), [a, o] = f.useState(t[0]?.entry_id), s = t.find((e) => e.entry_id === a) ?? t[0], c = i ?? "heat", [l, u] = f.useState(7), [d, m] = f.useState("time"), [h, g] = f.useState(0), [_, y] = f.useState(null), [b, x] = f.useState(""), [S, C] = f.useState(!0), w = c === "water", D = f.useCallback(() => {
		(s || r) && e().callWS(r ? {
			type: "hive_local/rooms/stats",
			room_id: r,
			days: l,
			offset: h
		} : {
			type: "hive_local/stats",
			entry_id: s.entry_id,
			channel: c,
			days: l,
			offset: h
		}).then((e) => {
			y(e), x("");
		}).catch((e) => {
			T(e) || x(E(e));
		}).finally(() => C(!1));
	}, [
		e,
		s,
		c,
		l,
		h,
		r
	]);
	if (f.useEffect(() => {
		let t = e().connection;
		return t.addEventListener?.("ready", D), () => t.removeEventListener?.("ready", D);
	}, [e, D]), f.useEffect(() => {
		if (C(!0), D(), h) return;
		let e = setInterval(D, ht);
		return () => clearInterval(e);
	}, [D, h]), !s && !r) return null;
	let O = _ && _.period === l && _.offset === h ? _ : null, k = O ? function(e) {
		if (e.period === 1) {
			let t = [];
			for (let n = 0; n < e.series.length; n += 4) {
				let r = e.series.slice(n, n + 4).filter((e) => e.heating != null);
				if (!r.length) continue;
				let i = xt(r.map((e) => e.current)), a = xt(e.series.slice(n, n + 4).map((e) => e.outdoor));
				t.push({
					key: e.series[n].t,
					label: [bt(e.series[n].t), ""],
					minutes: r.reduce((e, t) => e + (t.heating ?? 0) * 15, 0),
					avg: i.length ? i.reduce((e, t) => e + t, 0) / i.length : null,
					min: i.length ? Math.min(...i) : null,
					max: i.length ? Math.max(...i) : null,
					outMin: a.length ? Math.min(...a) : null,
					outMax: a.length ? Math.max(...a) : null
				});
			}
			return t.reverse();
		}
		return e.days.filter((e) => e.heating_minutes != null).map((e) => ({
			key: e.start,
			label: [yt(e.start, { weekday: "short" }), yt(e.start, { day: "numeric" })],
			minutes: e.heating_minutes,
			avg: e.temp_avg,
			min: e.temp_min,
			max: e.temp_max,
			outMin: e.outdoor_min,
			outMax: e.outdoor_max
		})).reverse();
	}(O) : [], ee = l === 1 ? "hour" : "day", A = !w && !!O?.outdoor, j = w ? null : O?.cost ?? null, M = w || d === "cost" && !j && O ? "time" : d;
	return /* @__PURE__ */ p.jsxs("div", {
		className: "history",
		children: [
			!i && /* @__PURE__ */ p.jsx("h2", {
				className: "history-title",
				children: "Heating history"
			}),
			!i && t.length > 1 && /* @__PURE__ */ p.jsx("div", {
				className: "history-tabs",
				role: "tablist",
				children: t.map((e) => /* @__PURE__ */ p.jsx("button", {
					role: "tab",
					"aria-selected": e.entry_id === s.entry_id,
					className: e.entry_id === s.entry_id ? "on" : "",
					onClick: () => {
						o(e.entry_id), g(0);
					},
					children: e.name
				}, e.entry_id))
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "history-controls",
				children: [/* @__PURE__ */ p.jsx("div", {
					className: "history-toggle",
					role: "radiogroup",
					"aria-label": "Period",
					children: mt.map((e) => /* @__PURE__ */ p.jsx("button", {
						role: "radio",
						"aria-checked": e.id === l,
						"aria-label": e.name,
						title: e.name,
						className: e.id === l ? "on" : "",
						onClick: () => {
							u(e.id), g(0);
						},
						children: e.label
					}, e.id))
				}), !w && /* @__PURE__ */ p.jsxs("div", {
					className: "history-toggle",
					role: "radiogroup",
					"aria-label": "Show",
					children: [
						/* @__PURE__ */ p.jsx("button", {
							role: "radio",
							"aria-checked": M === "time",
							title: "Time on",
							"aria-label": "Time on",
							className: `wide ${M === "time" ? "on" : ""}`,
							onClick: () => m("time"),
							children: /* @__PURE__ */ p.jsx(v, { name: "clock-outline" })
						}),
						/* @__PURE__ */ p.jsx("button", {
							role: "radio",
							"aria-checked": M === "temp",
							title: "Temperature",
							"aria-label": "Temperature",
							className: `wide ${M === "temp" ? "on" : ""}`,
							onClick: () => m("temp"),
							children: /* @__PURE__ */ p.jsx(v, { name: "thermometer" })
						}),
						(j || d === "cost") && /* @__PURE__ */ p.jsx("button", {
							role: "radio",
							"aria-checked": M === "cost",
							title: "Estimated cost",
							"aria-label": "Estimated cost",
							className: `wide ${M === "cost" ? "on" : ""}`,
							onClick: () => m("cost"),
							children: /* @__PURE__ */ p.jsx(v, { name: "cash" })
						})
					]
				})]
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "history-date",
				children: [
					/* @__PURE__ */ p.jsx("button", {
						className: "round ghost",
						onClick: () => g(h + 1),
						"aria-label": "Earlier",
						children: /* @__PURE__ */ p.jsx(v, { name: "chevron-left" })
					}),
					/* @__PURE__ */ p.jsxs("span", {
						className: "history-range",
						children: [
							/* @__PURE__ */ p.jsx(v, { name: "calendar-blank-outline" }),
							" ",
							O ? function(e, t, n) {
								if (n === 1) return yt(e, {
									weekday: "short",
									day: "numeric",
									month: "short"
								});
								let r = t - 86400, i = /* @__PURE__ */ new Date(e * 1e3), a = /* @__PURE__ */ new Date(r * 1e3), o = (e) => e.toLocaleDateString([], { month: "short" });
								return i.getMonth() === a.getMonth() ? `${i.getDate()}–${a.getDate()} ${o(a)}` : `${i.getDate()} ${o(i)} – ${a.getDate()} ${o(a)}`;
							}(O.start, O.period_end, l) : "…"
						]
					}),
					/* @__PURE__ */ p.jsx("button", {
						className: "round ghost",
						onClick: () => g(Math.max(0, h - 1)),
						disabled: h === 0,
						"aria-label": "Later",
						children: /* @__PURE__ */ p.jsx(v, { name: "chevron-right" })
					})
				]
			}),
			b && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: b
			}),
			S && !O && /* @__PURE__ */ p.jsx("p", {
				className: "muted history-empty",
				children: "Loading…"
			}),
			O && !O.has_data && /* @__PURE__ */ p.jsxs("p", {
				className: "muted history-empty",
				children: [
					"No history for this ",
					mt.find((e) => e.id === l).name.toLowerCase(),
					". Home Assistant keeps 10 days unless",
					" ",
					/* @__PURE__ */ p.jsx("code", { children: "purge_keep_days" }),
					" is raised."
				]
			}),
			O?.has_data && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
				/* @__PURE__ */ p.jsx(Ct, {
					data: O,
					metric: M,
					water: w,
					room: !!r,
					units: ee,
					rows: k,
					cost: j
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "history-rows",
					children: [k.length > 0 && !w && /* @__PURE__ */ p.jsxs("div", {
						className: `history-key muted small ${A ? "with-outdoor" : ""}`,
						children: [A && /* @__PURE__ */ p.jsxs("span", {
							title: "Outside temperature",
							children: [/* @__PURE__ */ p.jsx(v, { name: "weather-partly-cloudy" }), " Outside"]
						}), /* @__PURE__ */ p.jsxs("span", {
							title: "Lowest and highest room temperature",
							children: [/* @__PURE__ */ p.jsx(v, { name: "thermometer" }), " Low · high"]
						})]
					}), k.map((e) => /* @__PURE__ */ p.jsx(wt, {
						row: e,
						metric: M,
						water: w,
						outdoor: A,
						cost: j,
						scale: function(e, t, n) {
							if (t === "time" || t === "cost") return {
								lo: 0,
								hi: Math.max(60, ...e.map((e) => e.minutes ?? 0))
							};
							let r = e.map((e) => e.avg).filter((e) => e != null), i = r.length ? Math.floor(Math.min(...r)) - 2 : 10, a = r.length ? Math.ceil(Math.max(...r)) : 25;
							return {
								lo: i,
								hi: Math.max(a, i + 4)
							};
						}(k, M, l)
					}, e.key))]
				}),
				M === "cost" && j && /* @__PURE__ */ p.jsxs("p", {
					className: "history-hint muted small",
					children: [
						"An estimate: the boiler's time on × ",
						j.kw.toFixed(1),
						" kW × ",
						vt(j.price, j.currency),
						" per kWh, at today's price.",
						" ",
						j.basis === "meter" ? "The kW is the boiler's average while on, learned from your gas meter." : `The kW is 40% of the boiler's ${j.boiler_kw ?? "?"} kW rating, as a modulating boiler rarely runs flat out. Pick a gas meter in Settings for a closer figure.`
					]
				}),
				r && /* @__PURE__ */ p.jsx(pt, { insights: O.insights }),
				!w && O.outdoor_entity == null && /* @__PURE__ */ p.jsx("p", {
					className: "history-hint muted small",
					children: "To see the temperature outside here, pick a weather entity or outdoor sensor in the Settings tab."
				})
			] })
		]
	});
}
function Ct({ data: e, metric: t, water: n, room: r, units: i, rows: a, cost: o }) {
	let s = Math.max(1, a.filter((e) => e.minutes != null).length), c = e.previous, l = !!c?.has_data && c.known_minutes >= .5 * e.known_minutes, u = l ? e.heating_minutes - c.heating_minutes : 0, d = e.temperature, f = (e) => o ? _t(e / 60 * o.per_hour, o.currency) : "–", [m, h, g, _] = t === "cost" ? [
		"Estimated cost",
		f(e.heating_minutes),
		`Average per ${i}`,
		f(e.heating_minutes / s)
	] : t === "time" ? [
		n ? "Hot water on" : r ? "Valves heating" : "Boiler on",
		gt(e.heating_minutes),
		`Average per ${i}`,
		gt(e.heating_minutes / s)
	] : [
		"Average",
		d.avg == null ? "–" : `${d.avg.toFixed(1)}°`,
		"Lowest – highest",
		d.min != null && d.max != null ? `${d.min.toFixed(1)}–${d.max.toFixed(1)}°` : "–"
	];
	return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsxs("div", {
		className: "history-summary",
		children: [
			/* @__PURE__ */ p.jsxs("div", { children: [/* @__PURE__ */ p.jsx("span", {
				className: "muted",
				children: m
			}), /* @__PURE__ */ p.jsx("b", { children: h })] }),
			/* @__PURE__ */ p.jsx("i", {}),
			/* @__PURE__ */ p.jsxs("div", { children: [/* @__PURE__ */ p.jsx("span", {
				className: "muted",
				children: g
			}), /* @__PURE__ */ p.jsx("b", { children: _ })] })
		]
	}), /* @__PURE__ */ p.jsxs("p", {
		className: "history-note muted small",
		children: [
			t === "time" && l && (Math.abs(u) < 1 ? "Same as the period before · " : `${gt(Math.abs(u))} ${u > 0 ? "more" : "less"} than the period before · `),
			t === "cost" && o && l && (Math.abs(u) < 1 ? "Same as the period before · " : `${f(Math.abs(u))} ${u > 0 ? "more" : "less"} than the period before · `),
			r ? "Started heating" : "Fired up",
			" ",
			e.cycles,
			" time",
			e.cycles === 1 ? "" : "s",
			e.boosts ? ` · ${e.boosts} boost${e.boosts === 1 ? "" : "s"}` : "",
			t === "temp" && e.target_avg != null ? ` · average target ${e.target_avg.toFixed(1)}°` : "",
			!n && function(e) {
				let t = e.outdoor?.avg;
				if (t == null) return "";
				let n = e.previous?.outdoor_avg, r = n == null ? null : t - n, i = r == null ? "" : Math.abs(r) < .5 ? ", about the same as the period before" : `, ${Math.abs(r).toFixed(0)}° ${r < 0 ? "colder" : "milder"} than the period before`;
				return ` · ${t.toFixed(0)}° outside${i}`;
			}(e)
		]
	})] });
}
function wt({ row: e, metric: t, water: n, outdoor: r, cost: i, scale: a }) {
	let o = t === "temp" ? e.avg : e.minutes, s = o == null ? "–" : t === "time" ? gt(o) : t === "cost" && i ? _t(o / 60 * i.per_hour, i.currency) : `${o.toFixed(1)}°`, c = o == null ? 0 : Math.max(.02, Math.min(1, (o - a.lo) / (a.hi - a.lo || 1)));
	return /* @__PURE__ */ p.jsxs("div", {
		className: `history-row ${r ? "with-outdoor" : ""}`,
		children: [
			/* @__PURE__ */ p.jsxs("span", {
				className: "history-day",
				children: [
					e.label[0],
					" ",
					/* @__PURE__ */ p.jsx("span", { children: e.label[1] })
				]
			}),
			/* @__PURE__ */ p.jsxs("span", {
				className: "history-bar",
				children: [o != null && o > 0 && /* @__PURE__ */ p.jsx("i", { style: { width: `${c * 100}%` } }), /* @__PURE__ */ p.jsx("span", {
					className: "history-value",
					children: s
				})]
			}),
			r && /* @__PURE__ */ p.jsx("span", {
				className: "history-outdoor",
				title: "Lowest and highest outside temperature",
				children: function(e, t) {
					if (e == null || t == null) return "–";
					let [n, r] = [e.toFixed(0), t.toFixed(0)];
					return n === r ? `${n}°` : `${n}–${r}°`;
				}(e.outMin, e.outMax)
			}),
			!n && /* @__PURE__ */ p.jsxs("span", {
				className: "history-temps",
				title: "Lowest and highest room temperature",
				children: [e.min == null ? "–" : `${e.min.toFixed(0)}°`, /* @__PURE__ */ p.jsx("span", { children: e.max == null ? "–" : `${e.max.toFixed(0)}°` })]
			})
		]
	});
}
// src/DevicePage.tsx
function Tt({ getHass: e, device: t, channel: n, info: r, limits: i, showDevice: a, tab: o, onTab: s, onBack: c }) {
	let [l, u] = f.useState(o === "schedule");
	f.useEffect(() => {
		o === "schedule" && u(!0);
	}, [o]);
	let d = r?.status, m = [a ? t.name : null, d ? r?.holiday?.holding && r.demand?.active ? `Away · heating for ${j(r.demand.rooms)}` : r?.holiday && (d.mode !== "boost" || r.holiday.holding) ? te(r.holiday.until) : d.mode === "schedule" ? "On schedule" : d.mode === "boost" ? r?.preheat?.active_for ? `Pre-heating for ${r.preheat.active_for}` : r?.demand?.active ? `Heating for ${j(r.demand.rooms)}` : "Boosting" : d.mode === "off" ? "Off" : n === "water" ? "Always on" : "Manual" : "Waiting for the receiver"].filter(Boolean).join(" · ");
	return /* @__PURE__ */ p.jsxs("div", {
		className: "device-page",
		children: [
			/* @__PURE__ */ p.jsx(_e, {
				title: S[n],
				subtitle: m,
				tab: o,
				onTab: s,
				onBack: c
			}),
			o === "control" && /* @__PURE__ */ p.jsx(N, {
				getHass: e,
				device: t,
				channel: n,
				info: r,
				showDevice: !1,
				limits: i,
				page: !0
			}),
			o === "control" && n === "heat" && r?.preheat && /* @__PURE__ */ p.jsx(_, { children: /* @__PURE__ */ p.jsx(L, {
				getHass: e,
				device: t,
				info: r.preheat
			}) }),
			l && /* @__PURE__ */ p.jsx("div", {
				hidden: o !== "schedule",
				children: /* @__PURE__ */ p.jsx(lt, {
					getHass: e,
					device: t,
					channel: n,
					limits: i,
					mode: d?.mode === "boost" && r?.demand?.on_manual ? "manual" : d?.mode ?? null,
					preheatFor: d?.mode === "boost" ? r?.preheat?.active_for ?? null : null,
					demandFor: d?.mode === "boost" && r?.demand?.active && !r.demand.on_manual && !r.holiday ? j(r.demand.rooms) : null
				})
			}),
			o === "history" && /* @__PURE__ */ p.jsx(St, {
				getHass: e,
				devices: [t],
				channel: n
			})
		]
	});
}
// src/Devices.tsx
var Et = 20, en = 6e4;
function tn({ getHass: e, devices: t, status: n, onOpenDevice: r }) {
	let [i, a] = f.useState(null), [o, s] = f.useState(""), { admin: c } = g(), [l, u] = f.useState(!1), d = f.useCallback(() => {
		e().callWS({ type: "hive_local/rooms/valves" }).then((e) => a(e.valves)).catch((e) => s(E(e)));
	}, [e]);
	f.useEffect(() => {
		d();
		let e = setInterval(d, en);
		return () => clearInterval(e);
	}, [d]);
	let m = t.length > 1;
	return /* @__PURE__ */ p.jsxs("div", {
		className: "stack devices-page",
		children: [
			/* @__PURE__ */ p.jsx("h2", {
				className: "history-title",
				children: "Devices"
			}),
			o && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: o
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "device-grid",
				children: [t.map((e) => /* @__PURE__ */ p.jsx(on, {
					device: e,
					status: n,
					onOpen: (t) => r(e.entry_id, t)
				}, e.entry_id)), i?.map((e) => /* @__PURE__ */ p.jsx(sn, { valve: e }, e.entity_id))]
			}),
			i && !i.length && /* @__PURE__ */ p.jsx("p", {
				className: "muted",
				children: "No radiator valves yet. Pair them with ZHA or Zigbee2MQTT and they'll show up here."
			}),
			m && /* @__PURE__ */ p.jsx("p", {
				className: "muted small",
				children: "Each receiver is a heating zone."
			}),
			c && /* @__PURE__ */ p.jsx("div", {
				className: "fab-wrap",
				children: /* @__PURE__ */ p.jsx("button", {
					className: "fab",
					"aria-label": "Add a device",
					onClick: () => u(!0),
					children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
				})
			}),
			l && /* @__PURE__ */ p.jsx(cn, { onClose: () => u(!1) })
		]
	});
}
var nn = {
	z2m: "Zigbee2MQTT",
	zha: "ZHA"
};
function rn({ items: e }) {
	return /* @__PURE__ */ p.jsx("div", {
		className: "facts",
		children: e.map((e) => /* @__PURE__ */ p.jsxs("span", {
			className: `fact ${e.warn ? "warn" : ""}`,
			children: [
				/* @__PURE__ */ p.jsx(v, { name: e.icon }),
				" ",
				e.text
			]
		}, e.text))
	});
}
function an({ online: e, text: t }) {
	return /* @__PURE__ */ p.jsxs("span", {
		className: `online ${e ? "" : "no"}`,
		children: [/* @__PURE__ */ p.jsx("i", {}), t ?? (e ? "Online" : "Not responding")]
	});
}
function on({ device: e, status: t, onOpen: n }) {
	let r = e.channels.some((n) => t[e.entry_id]?.[n]?.status);
	return /* @__PURE__ */ p.jsxs("section", {
		className: "card hw",
		children: [
			/* @__PURE__ */ p.jsxs("div", {
				className: "hw-head",
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "radiator" })
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "device-name",
						children: [/* @__PURE__ */ p.jsx("span", { children: e.name }), /* @__PURE__ */ p.jsxs("span", {
							className: "muted small",
							children: ["Hive receiver", e.model ? ` · ${e.model}` : ""]
						})]
					}),
					/* @__PURE__ */ p.jsx(an, {
						online: r,
						text: r ? "Online" : "Waiting"
					})
				]
			}),
			/* @__PURE__ */ p.jsx(rn, { items: [{
				icon: "zigbee",
				text: nn[e.transport ?? "z2m"]
			}, {
				icon: "fire",
				text: e.channels.includes("water") ? "Heating and hot water" : "Heating only"
			}] }),
			/* @__PURE__ */ p.jsx("div", {
				className: "hw-links",
				children: e.channels.map((e) => /* @__PURE__ */ p.jsxs("button", {
					className: "hw-link",
					onClick: () => n(e),
					children: [
						S[e],
						" ",
						/* @__PURE__ */ p.jsx(v, { name: "chevron-right" })
					]
				}, e))
			})
		]
	});
}
function sn({ valve: e }) {
	let t = e.battery != null && !Number.isNaN(Number(e.battery)) ? Number(e.battery) : null, n = t != null && t < Et;
	return /* @__PURE__ */ p.jsxs("section", {
		className: `card hw ${e.available ? "" : "off"}`,
		children: [/* @__PURE__ */ p.jsxs("div", {
			className: "hw-head",
			children: [
				/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "thermostat" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "device-name",
					children: [/* @__PURE__ */ p.jsx("span", { children: e.name }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: e.kind === "sonoff_trvzb" ? "Sonoff TRVZB radiator valve" : "Hive radiator valve"
					})]
				}),
				/* @__PURE__ */ p.jsx(an, { online: e.available })
			]
		}), /* @__PURE__ */ p.jsx(rn, { items: [
			{
				icon: "home-outline",
				text: e.room ?? "Not in a room"
			},
			...t == null ? [] : [{
				icon: n ? "battery-alert-variant-outline" : "battery-high",
				text: `Battery ${t}%`,
				warn: n
			}],
			...e.available && e.current_temperature != null ? [{
				icon: "thermometer",
				text: `${Number(e.current_temperature).toFixed(1)}° now`
			}] : []
		] })]
	});
}
function cn({ onClose: e }) {
	let [t, n] = f.useState(!1);
	return ne(e), /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: e,
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "sheet heat",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Add a device",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }),
				/* @__PURE__ */ p.jsx("div", {
					className: "sheet-title",
					children: /* @__PURE__ */ p.jsx("h2", { children: "Add a device" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "add-options",
					children: [/* @__PURE__ */ p.jsxs("button", {
						className: "add-option",
						onClick: () => {
							history.pushState(null, "", "/config/integrations/dashboard/add?domain=hive_local"), window.dispatchEvent(new CustomEvent("location-changed")), e();
						},
						children: [
							/* @__PURE__ */ p.jsx("span", {
								className: "device-icon",
								children: /* @__PURE__ */ p.jsx(v, { name: "radiator" })
							}),
							/* @__PURE__ */ p.jsxs("span", {
								className: "add-text",
								children: [/* @__PURE__ */ p.jsx("b", { children: "Hive receiver" }), /* @__PURE__ */ p.jsx("span", {
									className: "muted small",
									children: "A boiler receiver (another heating zone). Opens Home Assistant's setup for Hive Local."
								})]
							}),
							/* @__PURE__ */ p.jsx(v, { name: "chevron-right" })
						]
					}), /* @__PURE__ */ p.jsxs("button", {
						className: "add-option",
						onClick: () => n(!t),
						children: [
							/* @__PURE__ */ p.jsx("span", {
								className: "device-icon",
								children: /* @__PURE__ */ p.jsx(v, { name: "thermostat" })
							}),
							/* @__PURE__ */ p.jsxs("span", {
								className: "add-text",
								children: [/* @__PURE__ */ p.jsx("b", { children: "Radiator valve" }), /* @__PURE__ */ p.jsx("span", {
									className: "muted small",
									children: t ? "Pair it first (Settings → Devices & services): with ZHA or Zigbee2MQTT. It then appears here, and you can put it in a room in the Settings tab." : "A Hive radiator valve (UK7004240) or a Sonoff TRVZB."
								})]
							}),
							/* @__PURE__ */ p.jsx(v, { name: t ? "chevron-up" : "chevron-down" })
						]
					})]
				}),
				/* @__PURE__ */ p.jsx("button", {
					className: "ghost sheet-cancel",
					onClick: e,
					children: "Close"
				})
			]
		})
	});
}
// src/RoomEditor.tsx
var ln = 8;
function un({ getHass: e, valves: t, info: n, roomName: r, thisRoom: i, chosen: a, onToggle: o }) {
	let [s, c] = f.useState(null), [l, u] = f.useState(null), d = f.useRef(void 0);
	f.useEffect(() => () => window.clearTimeout(d.current), []);
	let [m, h] = f.useState(""), g = t.length > ln, _ = m.trim().toLowerCase(), y = r.trim().toLowerCase(), b = (e) => {
		let t = n.get(e.entity_id)?.room;
		return t && t !== i ? t : null;
	}, [x] = f.useState(() => new Set(a)), S = (e) => x.has(e.entity_id) ? 0 : ((e) => !!y && (e.area ?? "").toLowerCase() === y)(e) ? 1 : b(e) ? 3 : 2, C = [...t].sort((e, t) => S(e) - S(t)), w = _ ? C.filter((e) => e.name.toLowerCase().includes(_) || (e.area ?? "").toLowerCase().includes(_)) : C, T = async (t) => {
		u(null), c(t.entity_id);
		try {
			await e().callWS({
				type: "hive_local/rooms/identify",
				entity_id: t.entity_id
			}), u({
				kind: "ok",
				text: `${t.name} is flashing its light.`
			}), window.clearTimeout(d.current), d.current = window.setTimeout(() => {
				c(null), u(null);
			}, 1e4);
		} catch (e) {
			c(null), u({
				kind: "error",
				text: E(e)
			});
		}
	};
	return t.length ? /* @__PURE__ */ p.jsxs("div", {
		className: "valve-picker",
		children: [
			g && /* @__PURE__ */ p.jsxs("label", {
				className: "valve-search",
				children: [
					/* @__PURE__ */ p.jsx(v, { name: "magnify" }),
					/* @__PURE__ */ p.jsx("input", {
						type: "search",
						value: m,
						placeholder: "Search valves or areas",
						"aria-label": "Search valves or areas",
						onChange: (e) => h(e.target.value)
					}),
					m && /* @__PURE__ */ p.jsx("button", {
						type: "button",
						className: "ghost round",
						"aria-label": "Clear the search",
						onClick: () => h(""),
						children: /* @__PURE__ */ p.jsx(v, { name: "close" })
					})
				]
			}),
			!w.length && _ && /* @__PURE__ */ p.jsxs("span", {
				className: "muted small",
				children: [
					"No valves match \"",
					m.trim(),
					"\"."
				]
			}),
			w.length > 0 && /* @__PURE__ */ p.jsx("div", {
				className: "valve-list",
				children: w.map((e) => {
					let t = n.get(e.entity_id), r = a.has(e.entity_id), i = t?.battery == null ? null : Number(t.battery), c = i != null && !Number.isNaN(i), l = c && i <= 20, u = b(e);
					return /* @__PURE__ */ p.jsxs("div", {
						className: `valve-pick ${r ? "on" : ""}`,
						children: [/* @__PURE__ */ p.jsxs("button", {
							type: "button",
							role: "checkbox",
							"aria-checked": r,
							className: "valve-pick-main",
							onClick: () => o(e.entity_id),
							children: [
								/* @__PURE__ */ p.jsx("span", {
									className: `valve-check ${r ? "on" : ""}`,
									"aria-hidden": "true",
									children: r && /* @__PURE__ */ p.jsx(v, { name: "check" })
								}),
								/* @__PURE__ */ p.jsxs("span", {
									className: "valve-pick-text",
									children: [/* @__PURE__ */ p.jsx("span", { children: e.name }), /* @__PURE__ */ p.jsx("span", {
										className: "muted small",
										children: [e.area ?? "No area", u ? `in ${u}` : null].filter(Boolean).join(" · ")
									})]
								}),
								/* @__PURE__ */ p.jsx("span", {
									className: "valve-pick-read small",
									children: t && !t.available ? "Not responding" : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [t?.current_temperature == null ? "" : `${t.current_temperature.toFixed(1)}°`, c && /* @__PURE__ */ p.jsxs("span", {
										className: l ? "warn" : "",
										children: [
											t?.current_temperature == null ? "" : " · ",
											Math.round(i),
											"%"
										]
									})] })
								})
							]
						}), t?.identify && /* @__PURE__ */ p.jsxs("button", {
							type: "button",
							className: `valve-find ${s === e.entity_id ? "on" : ""}`,
							onClick: () => T(e),
							disabled: s === e.entity_id,
							"aria-label": `Find ${e.name}: flash its light`,
							children: [
								/* @__PURE__ */ p.jsx(v, { name: "lightbulb-on-outline" }),
								" ",
								/* @__PURE__ */ p.jsx("span", {
									className: "valve-find-label",
									children: s === e.entity_id ? "Flashing" : "Find"
								})
							]
						})]
					}, e.entity_id);
				})
			}),
			l && /* @__PURE__ */ p.jsx("div", {
				className: `status ${l.kind} small`,
				children: l.text
			})
		]
	}) : null;
}
function dn({ candidates: e, chosen: t, onToggle: n, enabled: r, onEnabled: i, method: a, roomName: o }) {
	let s = o.trim().toLowerCase(), c = (e) => t.has(e.entity_id) || !!s && e.area?.toLowerCase() === s, l = e.filter(c), u = e.filter((e) => !c(e)), d = r ? t.size ? {
		icon: "window-open-variant",
		text: "A minute after a sensor opens, the valves go to frost protection until it's closed."
	} : a === "valves" ? {
		icon: "radiator",
		text: "The valves see open windows themselves and close for a while. The boiler won't fire for the room meanwhile."
	} : {
		icon: "thermometer-chevron-down",
		text: "No sensor chosen: if the room cools 1.5° in 5 minutes, the valves go to frost protection for 30 minutes."
	} : {
		icon: "radiator",
		text: "The valves carry on heating. A valve that sees an open window itself still closes."
	}, f = (e) => {
		let r = t.has(e.entity_id), i = e.state === "on" ? {
			text: "Open",
			warn: !0
		} : e.state === "off" ? { text: "Closed" } : e.state === "unavailable" || e.state === "unknown" ? { text: "Not responding" } : null;
		return /* @__PURE__ */ p.jsx("div", {
			className: `valve-pick ${r ? "on" : ""}`,
			children: /* @__PURE__ */ p.jsxs("button", {
				type: "button",
				role: "checkbox",
				"aria-checked": r,
				className: "valve-pick-main",
				onClick: () => n(e.entity_id),
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: `valve-check ${r ? "on" : ""}`,
						"aria-hidden": "true",
						children: r && /* @__PURE__ */ p.jsx(v, { name: "check" })
					}),
					/* @__PURE__ */ p.jsx("span", {
						className: `window-kind ${e.state === "on" ? "open" : ""}`,
						"aria-hidden": "true",
						children: /* @__PURE__ */ p.jsx(v, { name: function(e) {
							let t = e.state === "on";
							return e.device_class === "door" ? t ? "door-open" : "door-closed" : e.device_class === "garage_door" ? t ? "garage-open" : "garage" : t ? "window-open-variant" : "window-closed-variant";
						}(e) })
					}),
					/* @__PURE__ */ p.jsxs("span", {
						className: "valve-pick-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: e.name }), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: e.area ?? "No area"
						})]
					}),
					i && /* @__PURE__ */ p.jsx("span", {
						className: `valve-pick-read small ${i.warn ? "warn" : ""}`,
						children: i.text
					})
				]
			})
		}, e.entity_id);
	};
	return /* @__PURE__ */ p.jsxs("fieldset", {
		className: "field window-field",
		children: [
			/* @__PURE__ */ p.jsxs("legend", {
				className: "window-legend",
				children: [/* @__PURE__ */ p.jsxs("span", { children: ["Open windows", r && t.size > 0 && /* @__PURE__ */ p.jsxs("span", {
					className: "valve-count",
					children: [
						t.size,
						" sensor",
						t.size === 1 ? "" : "s"
					]
				})] }), /* @__PURE__ */ p.jsx("span", {
					className: "segmented",
					role: "radiogroup",
					"aria-label": "Turn the valves down when a window's open",
					children: [!0, !1].map((e) => /* @__PURE__ */ p.jsx("button", {
						type: "button",
						role: "radio",
						"aria-checked": r === e,
						className: r === e ? "on" : "",
						onClick: () => i(e),
						children: e ? "On" : "Off"
					}, String(e)))
				})]
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: `window-how ${r ? "" : "off"}`,
				children: [/* @__PURE__ */ p.jsx(v, { name: d.icon }), /* @__PURE__ */ p.jsx("span", { children: d.text })]
			}),
			r && (e.length > 0 ? /* @__PURE__ */ p.jsxs("div", {
				className: "valve-list window-list",
				role: "group",
				"aria-label": "Window and door sensors",
				children: [
					l.map(f),
					l.length > 0 && u.length > 0 && /* @__PURE__ */ p.jsx("div", {
						className: "window-group",
						children: "Other areas"
					}),
					u.map(f)
				]
			}) : /* @__PURE__ */ p.jsx("span", {
				className: "muted small",
				children: "No window or door sensors in Home Assistant. Add one to know for certain when a window's open."
			}))
		]
	});
}
function fn({ candidates: e, chosen: t, onToggle: n, roomName: r }) {
	let i = r.trim().toLowerCase(), [a] = f.useState(() => new Set(t)), o = (e) => a.has(e.entity_id) || !!i && e.area?.toLowerCase() === i, s = e.filter(o), c = e.filter((e) => !o(e)), l = t.size ? t.size === 1 ? "The room temperature is this sensor's reading." : "The room temperature is the average of these. One that stops reporting is left out until it's back." : "None ticked: the average of the valves' own readings.", u = (e) => {
		let r = t.has(e.entity_id);
		return /* @__PURE__ */ p.jsx("div", {
			className: `valve-pick ${r ? "on" : ""}`,
			children: /* @__PURE__ */ p.jsxs("button", {
				type: "button",
				role: "checkbox",
				"aria-checked": r,
				className: "valve-pick-main",
				onClick: () => n(e.entity_id),
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: `valve-check ${r ? "on" : ""}`,
						"aria-hidden": "true",
						children: r && /* @__PURE__ */ p.jsx(v, { name: "check" })
					}),
					/* @__PURE__ */ p.jsxs("span", {
						className: "valve-pick-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: e.name }), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: e.area ?? "No area"
						})]
					}),
					/* @__PURE__ */ p.jsx("span", {
						className: "valve-pick-read small",
						children: e.temperature == null ? "Not responding" : `${e.temperature.toFixed(1)}°`
					})
				]
			})
		}, e.entity_id);
	};
	return /* @__PURE__ */ p.jsxs("fieldset", {
		className: "field",
		children: [
			/* @__PURE__ */ p.jsxs("legend", { children: ["Room temperature from", t.size > 1 && /* @__PURE__ */ p.jsxs("span", {
				className: "valve-count",
				children: ["average of ", t.size]
			})] }),
			/* @__PURE__ */ p.jsx("span", {
				className: "muted small",
				children: l
			}),
			e.length > 0 ? /* @__PURE__ */ p.jsxs("div", {
				className: "valve-list window-list",
				role: "group",
				"aria-label": "Temperature sensors",
				children: [
					s.map(u),
					s.length > 0 && c.length > 0 && /* @__PURE__ */ p.jsx("div", {
						className: "window-group",
						children: "Other areas"
					}),
					c.map(u)
				]
			}) : /* @__PURE__ */ p.jsx("span", {
				className: "muted small",
				children: "No temperature sensors in Home Assistant."
			})
		]
	});
}
function pn({ dialog: e, label: t, onClose: n, children: r }) {
	return e ? /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), n();
		},
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "sheet room-sheet room-editor",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": t,
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }), r]
		})
	}) : /* @__PURE__ */ p.jsx("section", {
		className: "card room-editor",
		children: r
	});
}
function mn(e) {
	return /* @__PURE__ */ p.jsx(hn, {
		...e,
		dialog: !0
	});
}
function hn({ getHass: e, room: t, onDone: n, dialog: r }) {
	ne(n, !!r);
	let [i, a] = f.useState(null), [o, s] = f.useState(t?.receiver ?? ""), [c, l] = f.useState(t?.name ?? ""), [u, d] = f.useState(new Set(t?.valves ?? [])), [m, h] = f.useState(new Set(t?.sensors ?? [])), [g, _] = f.useState(t?.sensor_on_valves ?? !0), [y, b] = f.useState(new Set(t?.windows ?? [])), [x, S] = f.useState(t?.window_detection ?? !0), [C, w] = f.useState(!1), [T, D] = f.useState(!1), [O, k] = f.useState(""), [ee, A] = f.useState(/* @__PURE__ */ new Map());
	f.useEffect(() => {
		e().callWS({ type: "hive_local/rooms/candidates" }).then(a).catch((e) => k(E(e))), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => A(new Map(e.valves.map((e) => [e.entity_id, e])))).catch(() => {});
	}, [e]);
	let j = (i?.receivers.length ?? 0) > 1, M = (i?.valves ?? []).filter((e) => u.has(e.entity_id)), te = (e) => e.capabilities?.includes("room_sensor") ?? !0, re = M.some(te), ie = M.every(te) ? "The valves heat to the room temperature instead of their own reading, taken beside the radiator." : "The Hive valves heat to the room temperature instead of their own reading. A Sonoff TRVZB keeps using its own.", ae = !!t && t.sensors.length === m.size && t.sensors.every((e) => m.has(e)), oe = t && ae && g && (t.sensor_on_valves ?? !0) ? ce(t) : null, se = async (t) => {
		w(!0), k("");
		try {
			await e().callWS(t), n();
		} catch (e) {
			k(E(e)), w(!1);
		}
	};
	return /* @__PURE__ */ p.jsxs(pn, {
		dialog: !!r,
		label: t ? `Edit ${t.name}` : "New room",
		onClose: n,
		children: [/* @__PURE__ */ p.jsx("h2", { children: t ? `Edit ${t.name}` : "New room" }), /* @__PURE__ */ p.jsxs("form", {
			className: "stack",
			onSubmit: (e) => {
				e.preventDefault(), se({
					type: "hive_local/rooms/save",
					...t ? { room_id: t.id } : {},
					name: c,
					valves: [...u],
					sensors: [...m],
					receiver: o || null,
					sensor_on_valves: g,
					windows: [...y],
					window_detection: x
				});
			},
			children: [
				/* @__PURE__ */ p.jsxs("label", {
					className: "field",
					children: [/* @__PURE__ */ p.jsx("span", { children: "Name" }), /* @__PURE__ */ p.jsx("input", {
						id: `room-name-${t?.id ?? "new"}`,
						type: "text",
						value: c,
						maxLength: 40,
						placeholder: "Lounge",
						onChange: (e) => l(e.target.value)
					})]
				}),
				/* @__PURE__ */ p.jsxs("fieldset", {
					className: "field",
					children: [
						/* @__PURE__ */ p.jsxs("legend", { children: ["Radiator valves", u.size > 0 && /* @__PURE__ */ p.jsxs("span", {
							className: "valve-count",
							children: [u.size, " chosen"]
						})] }),
						!i && !O && /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "Loading…"
						}),
						i && !i.valves.length && /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "No radiator valves found. Pair Hive valves or Sonoff TRVZBs with ZHA or Zigbee2MQTT first."
						}),
						/* @__PURE__ */ p.jsx(un, {
							getHass: e,
							valves: i?.valves ?? [],
							info: ee,
							roomName: c,
							thisRoom: t?.name ?? null,
							chosen: u,
							onToggle: (e) => d((t) => {
								let n = new Set(t);
								return n.has(e) ? n.delete(e) : n.add(e), n;
							})
						})
					]
				}),
				i && /* @__PURE__ */ p.jsx(fn, {
					candidates: [...i.sensors, ...(t?.sensor_states ?? []).filter((e) => !i.sensors.some((t) => t.entity_id === e.entity_id)).map((e) => ({
						entity_id: e.entity_id,
						name: e.name,
						area: null,
						temperature: null
					}))],
					chosen: m,
					onToggle: (e) => h((t) => {
						let n = new Set(t);
						return n.has(e) ? n.delete(e) : n.add(e), n;
					}),
					roomName: c
				}),
				m.size > 0 && re && /* @__PURE__ */ p.jsxs("div", {
					className: "sensor-toggle",
					children: [/* @__PURE__ */ p.jsxs("button", {
						type: "button",
						role: "checkbox",
						"aria-checked": g,
						className: "sensor-toggle-main",
						onClick: () => _((e) => !e),
						children: [/* @__PURE__ */ p.jsx("span", {
							className: `valve-check ${g ? "on" : ""}`,
							"aria-hidden": "true",
							children: g && /* @__PURE__ */ p.jsx(v, { name: "check" })
						}), /* @__PURE__ */ p.jsxs("span", {
							className: "valve-pick-text",
							children: [/* @__PURE__ */ p.jsx("span", { children: "Use the room sensor on the valves" }), /* @__PURE__ */ p.jsx("span", {
								className: "muted small",
								children: ie
							})]
						})]
					}), oe && /* @__PURE__ */ p.jsxs("span", {
						className: `small ${oe.warn ? "warn" : "muted"}`,
						children: [oe.text, "."]
					})]
				}),
				/* @__PURE__ */ p.jsx(dn, {
					candidates: i?.windows ?? [],
					chosen: y,
					onToggle: (e) => b((t) => {
						let n = new Set(t);
						return n.has(e) ? n.delete(e) : n.add(e), n;
					}),
					enabled: x,
					onEnabled: S,
					method: t && (t.windows ?? []).length === y.size ? t.window_method ?? null : null,
					roomName: c
				}),
				j && /* @__PURE__ */ p.jsxs("label", {
					className: "field",
					children: [/* @__PURE__ */ p.jsx("span", { children: "Heated by" }), /* @__PURE__ */ p.jsxs("select", {
						id: `room-receiver-${t?.id ?? "new"}`,
						value: o,
						onChange: (e) => s(e.target.value),
						children: [/* @__PURE__ */ p.jsx("option", {
							value: "",
							disabled: !0,
							children: "Choose the receiver for this room's radiators"
						}), i.receivers.map((e) => /* @__PURE__ */ p.jsx("option", {
							value: e.entry_id,
							children: e.name
						}, e.entry_id))]
					})]
				}),
				O && /* @__PURE__ */ p.jsx("div", {
					className: "status error",
					children: O
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "actions",
					children: [
						/* @__PURE__ */ p.jsx("button", {
							className: "primary",
							type: "submit",
							disabled: C || !c.trim() || !u.size || j && !o,
							children: t ? "Save" : "Add room"
						}),
						/* @__PURE__ */ p.jsx("button", {
							type: "button",
							className: "ghost",
							onClick: n,
							disabled: C,
							children: "Cancel"
						}),
						/* @__PURE__ */ p.jsx("span", { className: "spacer" }),
						t && (T ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
							/* @__PURE__ */ p.jsxs("span", {
								className: "muted small",
								children: [
									"Delete ",
									t.name,
									"? The valves aren't changed."
								]
							}),
							/* @__PURE__ */ p.jsx("button", {
								type: "button",
								className: "danger",
								disabled: C,
								onClick: () => se({
									type: "hive_local/rooms/delete",
									room_id: t.id
								}),
								children: "Delete"
							}),
							/* @__PURE__ */ p.jsx("button", {
								type: "button",
								className: "ghost",
								onClick: () => D(!1),
								children: "Keep"
							})
						] }) : /* @__PURE__ */ p.jsxs("button", {
							type: "button",
							className: "danger",
							onClick: () => D(!0),
							disabled: C,
							children: [/* @__PURE__ */ p.jsx(v, { name: "delete-outline" }), " Delete room"]
						}))
					]
				})
			]
		})]
	});
}
function gn({ getHass: e, onDone: t }) {
	let [n, r] = f.useState(null), [i, a] = f.useState(/* @__PURE__ */ new Map()), [o, s] = f.useState(/* @__PURE__ */ new Set()), [c, l] = f.useState({}), [u, d] = f.useState(!1), [m, h] = f.useState("");
	f.useEffect(() => {
		e().callWS({ type: "hive_local/rooms/suggest" }).then((e) => {
			r(e), s(new Set(e.rooms.map((e, t) => t)));
		}).catch((e) => h(E(e))), e().callWS({ type: "hive_local/rooms/candidates" }).then((e) => a(new Map([...e.valves, ...e.sensors].map((e) => [e.entity_id, e.name])))).catch(() => {});
	}, [e]);
	let g = (n?.receivers.length ?? 0) > 1, _ = (n?.rooms ?? []).map((e, t) => [e, t]).filter(([, e]) => o.has(e)), y = _.length > 0 && (!g || _.every(([, e]) => c[e])), b = (n?.rooms ?? []).reduce((e, t) => e + t.valves.length, 0);
	return /* @__PURE__ */ p.jsxs(pn, {
		dialog: !0,
		label: "Set up your rooms",
		onClose: t,
		children: [
			/* @__PURE__ */ p.jsx("h2", { children: "Set up your rooms" }),
			!n && !m && /* @__PURE__ */ p.jsx("p", {
				className: "muted setup-intro",
				children: "Looking for your valves…"
			}),
			n && !n.rooms.length && /* @__PURE__ */ p.jsx("p", {
				className: "muted setup-intro",
				children: "Every radiator valve with an area is already in a room. Give the others an area in Home Assistant, or add rooms by hand."
			}),
			n && n.rooms.length > 0 && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsxs("p", {
				className: "muted setup-intro",
				children: [
					"Found ",
					b,
					" radiator valve",
					b === 1 ? "" : "s",
					" in ",
					n.rooms.length,
					" area",
					n.rooms.length === 1 ? "" : "s",
					". Pick the rooms to create. You can rename or change any of them later."
				]
			}), /* @__PURE__ */ p.jsx("div", {
				className: "setup-list",
				children: n.rooms.map((e, t) => {
					let r = o.has(t), a = e.valves.map((e) => i.get(e) ?? e).join(", "), u = e.sensors.map((e) => i.get(e) ?? e), d = u.length > 1 ? `Temperature: average of ${u.slice(0, -1).join(", ")} and ${u[u.length - 1]}` : u.length ? `Temperature: ${u[0]}` : e.valves.length === 1 ? "Temperature: from the valve" : "Temperature: average of the valves";
					return /* @__PURE__ */ p.jsxs("div", {
						className: `setup-room ${r ? "on" : ""}`,
						children: [/* @__PURE__ */ p.jsxs("button", {
							type: "button",
							role: "checkbox",
							"aria-checked": r,
							className: "setup-room-main",
							onClick: () => ((e) => s((t) => {
								let n = new Set(t);
								return n.has(e) ? n.delete(e) : n.add(e), n;
							}))(t),
							children: [
								/* @__PURE__ */ p.jsx("span", {
									className: `valve-check ${r ? "on" : ""}`,
									"aria-hidden": "true",
									children: r && /* @__PURE__ */ p.jsx(v, { name: "check" })
								}),
								/* @__PURE__ */ p.jsxs("span", {
									className: "setup-room-text",
									children: [
										/* @__PURE__ */ p.jsx("span", { children: e.name }),
										/* @__PURE__ */ p.jsx("span", {
											className: "muted small",
											children: a
										}),
										/* @__PURE__ */ p.jsx("span", {
											className: "muted small",
											children: d
										})
									]
								}),
								/* @__PURE__ */ p.jsx("span", {
									className: "device-icon",
									children: /* @__PURE__ */ p.jsx(v, { name: (
									// src/RoomSetup.tsx
									function(e) {
										let t = e.toLowerCase();
										return /lounge|living|sitting|family|snug/.test(t) ? "sofa-outline" : /bed|nursery|guest/.test(t) ? "bed-outline" : /kitchen|dining/.test(t) ? "silverware-fork-knife" : /landing|hall|stair/.test(t) ? "stairs" : /study|office/.test(t) ? "desk" : /bath|shower|en-?suite|wc|toilet/.test(t) ? "shower" : "home-thermometer-outline";
									})(e.name) })
								})
							]
						}), g && r && /* @__PURE__ */ p.jsxs("select", {
							"aria-label": `Which receiver heats ${e.name}`,
							value: c[t] ?? "",
							onChange: (e) => l((n) => ({
								...n,
								[t]: e.target.value
							})),
							children: [/* @__PURE__ */ p.jsx("option", {
								value: "",
								disabled: !0,
								children: "Heated by…"
							}), n.receivers.map((e) => /* @__PURE__ */ p.jsx("option", {
								value: e.entry_id,
								children: e.name
							}, e.entry_id))]
						})]
					}, e.name);
				})
			})] }),
			m && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: m
			}),
			n && n.rooms.length > 0 && /* @__PURE__ */ p.jsx("button", {
				className: "sheet-go",
				style: { "--hl-accent": "var(--hl-brand)" },
				disabled: u || !y,
				onClick: async () => {
					d(!0), h("");
					try {
						for (let [t, n] of _) await e().callWS({
							type: "hive_local/rooms/save",
							name: t.name,
							valves: t.valves,
							sensors: t.sensors,
							receiver: c[n] ?? null
						});
						t();
					} catch (e) {
						h(E(e)), d(!1);
					}
				},
				children: u ? "Creating…" : `Create ${_.length} room${_.length === 1 ? "" : "s"}`
			}),
			/* @__PURE__ */ p.jsx("button", {
				className: "ghost sheet-cancel",
				onClick: t,
				disabled: u,
				children: n?.rooms.length ? "I'll set them up myself" : "Close"
			})
		]
	});
}
// src/Settings.tsx
function _n({ getHass: e, devices: t, status: n, onSetup: r }) {
	let [i, a] = f.useState(null), [o, s] = f.useState(""), [c, l] = f.useState(null), u = f.useRef(null), d = f.useRef(!0);
	f.useEffect(() => {
		d.current ? d.current = !1 : u.current?.scrollIntoView({ block: "start" });
	}, [c]);
	let [m, h] = f.useState(null), [g, _] = f.useState([]), [y, b] = f.useState(0), x = xn(e);
	f.useEffect(() => {
		e().callWS({ type: "hive_local/settings" }).then(a).catch((e) => s(E(e)));
	}, [e]), f.useEffect(() => {
		e().callWS({ type: "hive_local/rooms/suggest" }).then((e) => b(e.rooms.length)).catch(() => {});
	}, [e, m]), f.useEffect(() => {
		let t = e().connection.subscribeMessage((e) => {
			h(e.rooms), _(e.receivers);
		}, { type: "hive_local/rooms/subscribe" });
		return () => {
			t.then((e) => e()).catch(() => {});
		};
	}, [e]);
	let S = (t) => {
		a((e) => e && {
			...e,
			...t
		}), e().callWS({
			type: "hive_local/settings/set",
			...t
		}).then((e) => {
			a(e), s("");
		}).catch((e) => s(E(e)));
	}, C = (e) => S({ outdoor_entity: e || null }), w = () => l(null), T = c?.startsWith("receiver:") ? t.find((e) => e.entry_id === c.slice(9)) : void 0, D = m == null ? "Group your radiator valves into rooms" : [m.length ? bn(m.length, "room") : "No rooms yet", y > 0 ? `${bn(y, "area")} to add` : null].filter(Boolean).join(" · "), O = (e) => {
		let t = n[e.entry_id]?.heat, r = n[e.entry_id]?.water, i = [
			t ? `Heating boost ${tr(t.boost_minutes)} at ${t.boost_temperature.toFixed(1)}°` : null,
			!t && r ? `Hot water boost ${tr(r.boost_minutes)}` : null,
			t?.demand ? `rooms call for heat ${t.demand.enabled ? "on" : "off"}` : null
		].filter(Boolean);
		return i.length ? i.join(" · ") : "Boost defaults and frost protection";
	}, k = i?.outdoor_candidates.find((e) => e.entity_id === i.outdoor_entity), ee = i ? i.outdoor_entity ? k ? `${k.name}${k.area ? ` · ${k.area}` : ""}` : i.outdoor_entity : "None chosen" : "Shown in the heating history", A = i?.output_kw != null && i.price != null ? `${_t(i.output_kw * i.price, i.currency)} / h while heating, estimated` : "Boiler output and gas price, not set up yet", j = x.data?.pending ? `${bn(x.data.pending, "duplicate entity", "duplicate entities")} to tidy up` : x.data && (x.data.receiver.length || x.data.valves.length) ? "Duplicate entities tidied up" : "The duplicates ZHA and Zigbee2MQTT make";
	return /* @__PURE__ */ p.jsxs("div", {
		className: "settings",
		ref: u,
		children: [
			o && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: o
			}),
			c == null && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsxs("div", {
				className: "settings-head",
				children: [/* @__PURE__ */ p.jsx("h2", {
					className: "history-title",
					children: "Settings"
				}), /* @__PURE__ */ p.jsx("p", {
					className: "muted",
					children: "Rooms, boost defaults, and the figures behind the heating history. Changes save as you make them."
				})]
			}), /* @__PURE__ */ p.jsxs("div", {
				className: "settings-group",
				children: [
					/* @__PURE__ */ p.jsx(vn, {
						icon: "home-thermometer-outline",
						title: "Rooms",
						summary: D,
						onClick: () => l("rooms")
					}),
					t.map((e) => /* @__PURE__ */ p.jsx(vn, {
						icon: "thermostat",
						title: t.length > 1 ? e.name : "Receiver",
						summary: O(e),
						onClick: () => l(`receiver:${e.entry_id}`)
					}, e.entry_id)),
					/* @__PURE__ */ p.jsx(vn, {
						icon: "weather-partly-cloudy",
						title: "Outside temperature",
						summary: ee,
						onClick: () => l("outside")
					}),
					/* @__PURE__ */ p.jsx(vn, {
						icon: "cash",
						title: "Heating cost",
						summary: A,
						onClick: () => l("cost")
					}),
					/* @__PURE__ */ p.jsx(vn, {
						icon: "broom",
						title: "Entities",
						summary: j,
						onClick: () => l("entities")
					}),
					r && /* @__PURE__ */ p.jsx(vn, {
						icon: "map-marker-path",
						title: "Setup",
						summary: "Run the setup walkthrough again",
						onClick: () => l("setup")
					})
				]
			})] }),
			c === "rooms" && /* @__PURE__ */ p.jsx(yn, {
				title: "Rooms",
				help: "Group your radiator valves into rooms. Each room then has a card on the Overview.",
				onBack: w,
				children: /* @__PURE__ */ p.jsx(er, {
					getHass: e,
					rooms: m,
					receivers: g,
					suggested: y
				})
			}),
			T && /* @__PURE__ */ p.jsx(yn, {
				title: t.length > 1 ? T.name : "Receiver",
				help: "What Boost does by default, and whether rooms can call this receiver for heat.",
				onBack: w,
				children: /* @__PURE__ */ p.jsxs("div", {
					className: "settings-group",
					children: [T.channels.map((t) => /* @__PURE__ */ p.jsx(rr, {
						getHass: e,
						device: T,
						channel: t,
						info: n[T.entry_id]?.[t]
					}, t)), n[T.entry_id]?.heat?.demand && /* @__PURE__ */ p.jsx(ar, {
						getHass: e,
						device: T,
						info: n[T.entry_id].heat.demand
					})]
				})
			}),
			c === "outside" && /* @__PURE__ */ p.jsx(yn, {
				title: "Outside temperature",
				help: "Shown in the heating history, next to the boiler's time on.",
				onBack: w,
				children: /* @__PURE__ */ p.jsx(cr, {
					value: i?.outdoor_entity ?? null,
					candidates: i?.outdoor_candidates ?? null,
					onChange: C,
					hint: i?.outdoor_entity ? "Used for the Outside column in Stats." : "None chosen: Stats won't show the outside temperature."
				})
			}),
			c === "cost" && /* @__PURE__ */ p.jsx(yn, {
				title: "Heating cost",
				help: "An estimated cost in the heating history: the boiler's time on × its average output while on × the gas price. A modern boiler turns its flame down, so it averages well below its rating: a gas meter gives the real figure.",
				onBack: w,
				children: i ? /* @__PURE__ */ p.jsx(Tn, {
					data: i,
					save: S
				}) : /* @__PURE__ */ p.jsx("p", {
					className: "muted",
					children: "Loading…"
				})
			}),
			c === "entities" && /* @__PURE__ */ p.jsx(yn, {
				title: "Entities",
				help: "Hive Local's own entities replace the duplicates ZHA and Zigbee2MQTT make.",
				onBack: w,
				children: /* @__PURE__ */ p.jsx(Sn, {
					tidy: x,
					empty: "Nothing to tidy up: no duplicates found."
				})
			}),
			c === "setup" && r && /* @__PURE__ */ p.jsx(yn, {
				title: "Setup",
				help: "The first-run walkthrough, again.",
				onBack: w,
				children: /* @__PURE__ */ p.jsx("div", {
					className: "settings-group",
					children: /* @__PURE__ */ p.jsxs("button", {
						className: "settings-row link",
						onClick: r,
						children: [
							/* @__PURE__ */ p.jsx("span", {
								className: "device-icon",
								children: /* @__PURE__ */ p.jsx(v, { name: "map-marker-path" })
							}),
							/* @__PURE__ */ p.jsxs("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ p.jsx("span", { children: "Run setup again" }), /* @__PURE__ */ p.jsx("span", {
									className: "muted small",
									children: "Rooms, rooms calling for heat, duplicate entities and the outside temperature, one step at a time."
								})]
							}),
							/* @__PURE__ */ p.jsx(v, {
								name: "chevron-right",
								className: "settings-chevron"
							})
						]
					})
				})
			})
		]
	});
}
function vn({ icon: e, title: t, summary: n, onClick: r }) {
	return /* @__PURE__ */ p.jsxs("button", {
		className: "settings-row link",
		onClick: r,
		children: [
			/* @__PURE__ */ p.jsx("span", {
				className: "device-icon",
				children: /* @__PURE__ */ p.jsx(v, { name: e })
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-text",
				children: [/* @__PURE__ */ p.jsx("span", { children: t }), /* @__PURE__ */ p.jsx("span", {
					className: "muted small",
					children: n
				})]
			}),
			/* @__PURE__ */ p.jsx(v, {
				name: "chevron-right",
				className: "settings-chevron"
			})
		]
	});
}
function yn({ title: e, help: t, onBack: n, children: r }) {
	return /* @__PURE__ */ p.jsxs("div", {
		className: "settings-subpage",
		children: [/* @__PURE__ */ p.jsxs("div", {
			className: "page-head",
			children: [/* @__PURE__ */ p.jsx("button", {
				className: "round ghost",
				onClick: n,
				"aria-label": "Back to Settings",
				children: /* @__PURE__ */ p.jsx(v, { name: "chevron-left" })
			}), /* @__PURE__ */ p.jsxs("div", {
				className: "page-title",
				children: [/* @__PURE__ */ p.jsx("h2", { children: e }), t && /* @__PURE__ */ p.jsx("span", {
					className: "muted small settings-help",
					children: t
				})]
			})]
		}), r]
	});
}
var bn = (e, t, n = `${t}s`) => `${e} ${e === 1 ? t : n}`;
function xn(e) {
	let [t, n] = f.useState(null), [r, i] = f.useState(!1), [a, o] = f.useState(""), s = (t) => {
		i(!0), e().callWS({ type: t }).then((e) => {
			n(e), o("");
		}).catch((e) => o(E(e))).finally(() => i(!1));
	};
	return f.useEffect(() => s("hive_local/tidy"), [e]), {
		data: t,
		busy: r,
		error: a,
		run: s
	};
}
function Sn({ tidy: { data: e, busy: t, error: n, run: r }, empty: i }) {
	if (!e || !e.receiver.length && !e.valves.length) return i && e ? /* @__PURE__ */ p.jsx("p", {
		className: "muted",
		children: i
	}) : null;
	let a = [e.receiver.length ? `${bn(e.receiver.length, "receiver thermostat")} from ZHA or Zigbee2MQTT ${e.receiver.length === 1 ? "is" : "are"} disabled` : null, e.valves.length ? `${bn(e.valves.length, "room valve")} ${e.valves.length === 1 ? "is" : "are"} hidden` : null].filter(Boolean), o = e.pending ? "Hive Local's heating and room entities replace them. Valves are only hidden: rooms still use them." : `Done: ${a.join(", and ")}. Switch any back in their entity settings, or Undo.`;
	return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [n && /* @__PURE__ */ p.jsx("div", {
		className: "status error",
		children: n
	}), /* @__PURE__ */ p.jsx("div", {
		className: "settings-group",
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "broom" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ p.jsx("span", { children: e.pending ? "Tidy up duplicate entities" : "Duplicate entities tidied up" }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: o
					})]
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "settings-controls",
					children: [e.undoable > 0 && /* @__PURE__ */ p.jsx("button", {
						className: "ghost",
						disabled: t,
						onClick: () => r("hive_local/tidy/undo"),
						children: "Undo"
					}), e.pending > 0 && /* @__PURE__ */ p.jsxs("button", {
						className: "device-action tidy-action",
						disabled: t,
						onClick: () => r("hive_local/tidy/apply"),
						children: ["Tidy up ", e.pending]
					})]
				})
			]
		})
	})] });
}
function Cn({ getHass: e, empty: t }) {
	let n = xn(e);
	return /* @__PURE__ */ p.jsx(Sn, {
		tidy: n,
		empty: t
	});
}
var wn = [
	6,
	9,
	12,
	15,
	18,
	20,
	24,
	25,
	28,
	30,
	32,
	35,
	40,
	45,
	50
];
function Tn({ data: e, save: t }) {
	let [n, r] = f.useState(null), i = f.useRef(null), a = f.useRef(void 0), o = e.boiler_kw, s = (e) => {
		if (o == null) return t({ boiler_kw: 24 });
		t({ boiler_kw: (e > 0 ? wn.find((e) => e > o) : [...wn].reverse().find((e) => e < o)) ?? o });
	}, c = En[e.currency], l = n ?? e.fixed_price, u = (n, o = 0) => {
		let s = i.current ?? e.fixed_price ?? .06, c = o > 15 ? .001 : 1e-4, l = Math.max(0, Math.round((n > 0 ? Math.floor(s / c + 1e-6) + 1 : Math.ceil(s / c - 1e-6) - 1) * c * 1e4) / 1e4);
		i.current = l, r(l), window.clearTimeout(a.current), a.current = window.setTimeout(() => {
			t({
				price_source: "fixed",
				fixed_price: l
			}), i.current = null, r(null);
		}, 800);
	}, d = e.fit, m = e.gas_meter ? d ? `Learned ${d.kw.toFixed(1)} kW while heating from ${d.days} days${d.baseline >= .5 ? ` (plus ${d.baseline.toFixed(0)} kWh a day for hot water and cooking)` : ""}.` : e.learned_at ? "Not enough yet: it needs at least 4 days of readings with the heating on. Checked every 6 hours." : "Learning from the last 14 days…" : "Learns the boiler's real average output from your gas use. Hot water and cooking on the same meter are allowed for.", h = e.price_source === "fixed" ? "Your unit rate, below." : e.price_source === "energy" && e.energy_price == null ? "The Energy dashboard has no gas price (or it can't be read)." : e.price_source && e.price_source !== "fixed" && e.price == null ? "That entity has no price right now." : ((t) => t == null ? null : `${vt(t, e.currency)} per kWh`)(e.price) ?? "Pick where the price comes from.";
	return /* @__PURE__ */ p.jsxs("div", {
		className: "settings-group",
		children: [
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-summary",
				children: [
					/* @__PURE__ */ p.jsxs("div", { children: [
						/* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "Average output"
						}),
						/* @__PURE__ */ p.jsx("b", { children: e.output_kw == null ? "Not set" : `${e.output_kw.toFixed(1)} kW` }),
						/* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: e.output_basis === "meter" ? "learned from the gas meter" : e.output_basis === "rated" ? "from the boiler rating" : "add a meter or a rating"
						})
					] }),
					/* @__PURE__ */ p.jsxs("div", { children: [
						/* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "Gas price"
						}),
						/* @__PURE__ */ p.jsx("b", { children: e.price == null ? "Not set" : vt(e.price, e.currency) }),
						/* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: e.price == null ? "pick a source below" : "per kWh"
						})
					] }),
					/* @__PURE__ */ p.jsxs("div", { children: [
						/* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "While heating"
						}),
						/* @__PURE__ */ p.jsx("b", { children: e.output_kw != null && e.price != null ? `${_t(e.output_kw * e.price, e.currency)} / h` : "–" }),
						/* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "estimated, at today's price"
						})
					] })
				]
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-row",
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "meter-gas-outline" })
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: "Gas meter" }), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: m
						})]
					}),
					/* @__PURE__ */ p.jsxs("select", {
						"aria-label": "Gas meter",
						value: e.gas_meter ?? "",
						onChange: (e) => t({ gas_meter: e.target.value || null }),
						children: [/* @__PURE__ */ p.jsx("option", {
							value: "",
							children: "None"
						}), e.gas_meter_candidates.map((e) => /* @__PURE__ */ p.jsxs("option", {
							value: e.entity_id,
							children: [e.name, e.area ? ` · ${e.area}` : ""]
						}, e.entity_id))]
					})
				]
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-row",
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "fire" })
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: "Boiler rating" }), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: e.output_basis === "meter" ? "Not needed while the gas meter gives the output." : `Its heating output in kW, from the manual or label (often 24–35 kW for a combi). Counted at ${Math.round(e.modulation * 100)}% without a gas meter.`
						})]
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "settings-controls",
						children: [/* @__PURE__ */ p.jsx(or, {
							value: o == null ? "Not set" : `${o.toLocaleString()} kW`,
							onLower: () => s(-1),
							onRaise: () => s(1)
						}), o != null && /* @__PURE__ */ p.jsx("button", {
							className: "ghost small",
							onClick: () => t({ boiler_kw: null }),
							children: "Clear"
						})]
					})
				]
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-row",
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "cash" })
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: "Gas price" }), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: h
						})]
					}),
					/* @__PURE__ */ p.jsx("div", {
						className: "settings-controls",
						children: /* @__PURE__ */ p.jsxs("select", {
							"aria-label": "Gas price",
							value: e.price_source ?? "",
							onChange: (n) => ((n) => t(n === "fixed" && e.fixed_price == null ? {
								price_source: n,
								fixed_price: e.price ?? .06
							} : { price_source: n || null }))(n.target.value),
							children: [
								/* @__PURE__ */ p.jsx("option", {
									value: "",
									children: "None"
								}),
								/* @__PURE__ */ p.jsx("option", {
									value: "energy",
									children: "Energy dashboard"
								}),
								/* @__PURE__ */ p.jsx("option", {
									value: "fixed",
									children: "Unit rate"
								}),
								e.price_candidates.map((e) => /* @__PURE__ */ p.jsxs("option", {
									value: e.entity_id,
									children: [
										e.name,
										" (",
										e.unit,
										")"
									]
								}, e.entity_id))
							]
						})
					})
				]
			}),
			e.price_source === "fixed" && /* @__PURE__ */ p.jsxs("div", {
				className: "settings-row",
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "tag-outline" })
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: "Unit rate" }), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "From your bill or tariff: the gas price per kWh, without the standing charge."
						})]
					}),
					/* @__PURE__ */ p.jsx("div", {
						className: "settings-controls",
						children: /* @__PURE__ */ p.jsx(or, {
							value: l == null ? "–" : c ? `${(l * 100).toFixed(2)}${c}` : vt(l, e.currency),
							onLower: (e) => u(-1, e),
							onRaise: (e) => u(1, e),
							hold: !0
						})
					})
				]
			})
		]
	});
}
var En = {
	GBP: "p",
	EUR: "c",
	USD: "¢",
	CAD: "¢",
	AUD: "c",
	NZD: "c",
	IEP: "p"
};
function er({ getHass: e, rooms: t, receivers: n, suggested: r }) {
	let [i, a] = f.useState(null), [o, s] = f.useState(!1), c = n.length > 1;
	return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		/* @__PURE__ */ p.jsxs("div", {
			className: "settings-group",
			children: [
				(t ?? []).map((e) => /* @__PURE__ */ p.jsxs("button", {
					className: "settings-row link",
					onClick: () => a(e.id),
					children: [
						/* @__PURE__ */ p.jsx("span", {
							className: "device-icon",
							children: /* @__PURE__ */ p.jsx(v, { name: "home-thermometer-outline" })
						}),
						/* @__PURE__ */ p.jsxs("div", {
							className: "settings-text",
							children: [/* @__PURE__ */ p.jsx("span", { children: e.name }), /* @__PURE__ */ p.jsx("span", {
								className: "muted small",
								children: [
									`${e.valves.length} valve${e.valves.length === 1 ? "" : "s"}`,
									function(e) {
										let t = e.sensor_states ?? [];
										return t.length ? t.length === 1 ? t[0].name : `average of ${t.length} sensors` : "temperature from the valves";
									}(e),
									c ? `heated by ${e.receiver_name}` : null
								].filter(Boolean).join(" · ")
							})]
						}),
						/* @__PURE__ */ p.jsx(v, {
							name: "chevron-right",
							className: "settings-chevron"
						})
					]
				}, e.id)),
				r > 0 && /* @__PURE__ */ p.jsxs("button", {
					className: "settings-row link add",
					onClick: () => s(!0),
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "auto-fix" })
					}), /* @__PURE__ */ p.jsxs("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: t?.length ? "Add rooms from your areas" : "Set up rooms from your areas" }), /* @__PURE__ */ p.jsxs("span", {
							className: "muted small",
							children: [
								r,
								" area",
								r === 1 ? " has" : "s have",
								" valves that aren't in a room yet"
							]
						})]
					})]
				}),
				/* @__PURE__ */ p.jsxs("button", {
					className: "settings-row link add",
					onClick: () => a("new"),
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
					}), /* @__PURE__ */ p.jsxs("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: "Add a room" }), /* @__PURE__ */ p.jsx("span", {
							className: "muted small",
							children: "Pick its valves, and a room sensor if you have one."
						})]
					})]
				})
			]
		}),
		o && /* @__PURE__ */ p.jsx(gn, {
			getHass: e,
			onDone: () => s(!1)
		}),
		i && /* @__PURE__ */ p.jsx(mn, {
			getHass: e,
			room: i === "new" ? void 0 : t?.find((e) => e.id === i),
			onDone: () => a(null)
		})
	] });
}
var tr = (e) => e < 60 ? `${e} min` : e % 60 ? `${Math.floor(e / 60)} h ${e % 60} min` : `${e / 60} h`, nr = [
	15,
	30,
	45,
	60,
	90,
	120,
	180,
	240,
	360
];
function rr({ getHass: e, device: t, channel: n, info: r }) {
	let [i, a] = f.useState(null), o = f.useRef(void 0), s = i ?? r;
	if (!s) return null;
	let c = (r, i) => {
		let c = {
			...s,
			[r]: i
		};
		a(c), window.clearTimeout(o.current), o.current = window.setTimeout(() => {
			e().callWS({
				type: "hive_local/defaults",
				entry_id: t.entry_id,
				channel: n,
				[r]: i
			}).finally(() => a(null));
		}, 800);
	}, l = (e) => {
		let t = nr.findIndex((e) => e >= s.boost_minutes), n = t < 0 ? nr.length - 1 : t;
		return nr[Math.min(nr.length - 1, Math.max(0, n + e))];
	}, u = n === "water";
	return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsxs("div", {
		className: "settings-row",
		children: [
			/* @__PURE__ */ p.jsx("span", {
				className: "device-icon",
				children: /* @__PURE__ */ p.jsx(v, { name: u ? "water-boiler" : "radiator" })
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-text",
				children: [/* @__PURE__ */ p.jsx("span", { children: u ? "Hot water boost" : "Heating boost" }), /* @__PURE__ */ p.jsx("span", {
					className: "muted small",
					children: "What Boost does unless you choose otherwise."
				})]
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-controls",
				children: [/* @__PURE__ */ p.jsx(or, {
					label: "How long",
					value: tr(s.boost_minutes),
					onLower: () => c("boost_minutes", l(-1)),
					onRaise: () => c("boost_minutes", l(1))
				}), !u && /* @__PURE__ */ p.jsx(or, {
					label: "Temperature",
					value: `${s.boost_temperature.toFixed(1)}°`,
					onLower: () => c("boost_temperature", Math.max(5, s.boost_temperature - .5)),
					onRaise: () => c("boost_temperature", Math.min(32, s.boost_temperature + .5))
				})]
			})
		]
	}), !u && /* @__PURE__ */ p.jsxs("div", {
		className: "settings-row",
		children: [
			/* @__PURE__ */ p.jsx("span", {
				className: "device-icon",
				children: /* @__PURE__ */ p.jsx(v, { name: "snowflake" })
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "settings-text",
				children: [/* @__PURE__ */ p.jsx("span", { children: "Frost protection" }), /* @__PURE__ */ p.jsx("span", {
					className: "muted small",
					children: "The target shown while the schedule has the heating off. Only for display: the receiver isn't changed."
				})]
			}),
			/* @__PURE__ */ p.jsx("div", {
				className: "settings-controls",
				children: /* @__PURE__ */ p.jsx(or, {
					value: `${s.frost_temperature.toFixed(1)}°`,
					onLower: () => c("frost_temperature", Math.max(5, s.frost_temperature - .5)),
					onRaise: () => c("frost_temperature", Math.min(16, s.frost_temperature + .5))
				})
			})
		]
	})] });
}
var ir = {
	warm: "On. The rooms are warm.",
	no_rooms: "On, but no room has recent valve readings.",
	stopped: "Stopped for now: it starts again once the rooms are warm.",
	mode: "On. It only acts while the heating is on Schedule (or Manual, if allowed below).",
	schedule_off: "On. The schedule has the heating off now.",
	heating: "On. The receiver is already heating.",
	holiday: "On, but not while you're away (unless allowed below).",
	preheat: "On. Pre-heating comes first.",
	waiting: "On. The boiler rests a few minutes between requests."
};
function ar({ getHass: e, device: t, info: n }) {
	let { busy: r, result: i, send: a } = D(e, t.entry_id, "heat"), o = n.enabled ? n.active ? `On. Heating for ${j(n.rooms)} now.` : ir[n.reason ?? ""] ?? "On." : "When a room this receiver heats is cold, or one of its valves is heating, the heating comes on for it. Each request lasts 30 min at a time, so it stops by itself if Home Assistant does.", s = (e, t, n) => /* @__PURE__ */ p.jsx("div", {
		className: "segmented",
		role: "radiogroup",
		"aria-label": n,
		children: [!0, !1].map((i) => /* @__PURE__ */ p.jsx("button", {
			role: "radio",
			"aria-checked": e === i,
			className: e === i ? "on" : "",
			disabled: r,
			onClick: () => a({
				type: "hive_local/demand",
				[t]: i
			}, i ? `${n}: on` : `${n}: off`),
			children: i ? "On" : "Off"
		}, String(i)))
	});
	return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		/* @__PURE__ */ p.jsxs("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "home-thermometer-outline" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ p.jsx("span", { children: "Rooms call for heat" }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: o
					})]
				}),
				/* @__PURE__ */ p.jsx("div", {
					className: "settings-controls",
					children: s(n.enabled, "enabled", "Rooms call for heat")
				})
			]
		}),
		n.enabled && /* @__PURE__ */ p.jsxs("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "calendar-remove-outline" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ p.jsx("span", { children: "Outside the schedule" }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: "Rooms can heat while the schedule has the heating off. Never while the heating is Off."
					})]
				}),
				/* @__PURE__ */ p.jsx("div", {
					className: "settings-controls",
					children: s(n.outside_schedule, "outside_schedule", "Outside the schedule")
				})
			]
		}),
		n.enabled && /* @__PURE__ */ p.jsxs("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "hand-back-right-outline" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ p.jsx("span", { children: "When on Manual" }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: "Rooms can heat while the heating is on Manual, and it goes back to Manual after. Never while the heating is Off."
					})]
				}),
				/* @__PURE__ */ p.jsx("div", {
					className: "settings-controls",
					children: s(n.from_manual, "from_manual", "When on Manual")
				})
			]
		}),
		n.enabled && /* @__PURE__ */ p.jsxs("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "bag-suitcase-outline" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ p.jsx("span", { children: "While away" }), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: "Rooms that drop below frost protection can heat while you're away. It goes back to Away after."
					})]
				}),
				/* @__PURE__ */ p.jsx("div", {
					className: "settings-controls",
					children: s(n.while_away, "while_away", "While away")
				})
			]
		}),
		i?.kind === "error" && /* @__PURE__ */ p.jsx("div", {
			className: "status error",
			children: i.text
		})
	] });
}
function or({ label: e, value: t, onLower: n, onRaise: r, hold: i }) {
	let a = sr(n, i), o = sr(r, i);
	return /* @__PURE__ */ p.jsxs("div", {
		className: "adjust",
		children: [e && /* @__PURE__ */ p.jsx("span", {
			className: "muted small",
			children: e
		}), /* @__PURE__ */ p.jsxs("div", {
			className: "stepper",
			children: [
				/* @__PURE__ */ p.jsx("button", {
					className: "round",
					...a,
					"aria-label": `Lower ${e ?? ""}`.trim(),
					children: /* @__PURE__ */ p.jsx(v, { name: "minus" })
				}),
				/* @__PURE__ */ p.jsx("span", {
					className: "stepper-value",
					children: t
				}),
				/* @__PURE__ */ p.jsx("button", {
					className: "round",
					...o,
					"aria-label": `Raise ${e ?? ""}`.trim(),
					children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
				})
			]
		})]
	});
}
function sr(e, t) {
	let n = f.useRef(e);
	n.current = e;
	let r = f.useRef(void 0), i = () => window.clearTimeout(r.current);
	return f.useEffect(() => i, []), t ? {
		onPointerDown: (e) => {
			if (e.button !== 0) return;
			n.current(0);
			let t = 400, i = 0, a = () => {
				i += 1, n.current(i), t = i < 5 ? 150 : i < 20 ? 70 : 30, r.current = window.setTimeout(a, t);
			};
			r.current = window.setTimeout(a, t);
		},
		onPointerUp: i,
		onPointerLeave: i,
		onPointerCancel: i,
		onContextMenu: (e) => e.preventDefault(),
		onClick: (t) => {
			t.detail === 0 && e(0);
		}
	} : { onClick: () => e(0) };
}
function cr({ value: e, candidates: t, onChange: n, hint: r }) {
	return /* @__PURE__ */ p.jsx("div", {
		className: "settings-group",
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ p.jsx("span", {
					className: "device-icon",
					children: /* @__PURE__ */ p.jsx(v, { name: "weather-partly-cloudy" })
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ p.jsx("span", { children: "Weather or outdoor sensor" }), r && /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: r
					})]
				}),
				/* @__PURE__ */ p.jsxs("select", {
					"aria-label": "Outside temperature",
					value: e ?? "",
					onChange: (e) => n(e.target.value),
					disabled: !t,
					children: [/* @__PURE__ */ p.jsx("option", {
						value: "",
						children: "None"
					}), (t ?? []).map((e) => /* @__PURE__ */ p.jsxs("option", {
						value: e.entity_id,
						children: [e.name, e.area ? ` · ${e.area}` : ""]
					}, e.entity_id))]
				})
			]
		})
	});
}
// src/Onboarding.tsx
var lr = {
	rooms: "Your rooms",
	demand: "Rooms call for heat",
	tidy: "Tidy up duplicate entities",
	outside: "Outside temperature",
	done: "You're all set"
};
function ur({ getHass: e, devices: t, status: n, onDone: r }) {
	let i = t.filter((e) => e.channels.includes("heat")), a = [
		"rooms",
		...i.length ? ["demand"] : [],
		"tidy",
		"outside",
		"done"
	], [o, s] = f.useState(0), c = a[o], l = o === a.length - 1;
	return ne(r), /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: (e) => e.stopPropagation(),
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "sheet room-sheet onboarding",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Set up Hive Local",
			children: [
				/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }),
				/* @__PURE__ */ p.jsx("div", {
					className: "onboarding-dots",
					"aria-hidden": "true",
					children: a.map((e, t) => /* @__PURE__ */ p.jsx("i", { className: t === o ? "on" : t < o ? "past" : "" }, e))
				}),
				/* @__PURE__ */ p.jsx("h2", { children: lr[c] }),
				/* @__PURE__ */ p.jsxs("div", {
					className: "onboarding-body",
					children: [
						c === "rooms" && /* @__PURE__ */ p.jsx(dr, { getHass: e }),
						c === "demand" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx("p", {
							className: "muted",
							children: "Lets a cold room bring the heating on even when the receiver's own thermostat is warm enough. Off unless you turn it on."
						}), /* @__PURE__ */ p.jsx("div", {
							className: "settings-group",
							children: i.map((t) => n[t.entry_id]?.heat?.demand ? /* @__PURE__ */ p.jsx(ar, {
								getHass: e,
								device: t,
								info: n[t.entry_id].heat.demand
							}, t.entry_id) : null)
						})] }),
						c === "tidy" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx("p", {
							className: "muted",
							children: "ZHA or Zigbee2MQTT makes its own thermostat for the receiver and for each valve."
						}), /* @__PURE__ */ p.jsx(Cn, {
							getHass: e,
							empty: "Nothing to tidy up: no duplicates found."
						})] }),
						c === "outside" && /* @__PURE__ */ p.jsx(fr, { getHass: e }),
						c === "done" && /* @__PURE__ */ p.jsxs("p", {
							className: "muted",
							children: [
								"Everything here is in ",
								/* @__PURE__ */ p.jsx("b", { children: "Settings" }),
								", along with boost defaults, frost protection and the gas price for cost estimates. Tap a room on the Overview to set its temperature, boost it or give its valves a schedule."
							]
						})
					]
				}),
				/* @__PURE__ */ p.jsxs("div", {
					className: "onboarding-actions",
					children: [o > 0 && !l && /* @__PURE__ */ p.jsx("button", {
						className: "ghost",
						onClick: () => s(o - 1),
						children: "Back"
					}), /* @__PURE__ */ p.jsx("button", {
						className: "sheet-go",
						style: { "--hl-accent": "var(--hl-brand)" },
						onClick: () => l ? r() : s(o + 1),
						children: l ? "Go to the Overview" : "Next"
					})]
				}),
				!l && /* @__PURE__ */ p.jsx("button", {
					className: "ghost sheet-cancel",
					onClick: r,
					children: "Skip setup"
				})
			]
		})
	});
}
function dr({ getHass: e }) {
	let [t, n] = f.useState(null), [r, i] = f.useState(0), [a, o] = f.useState(!1), [s, c] = f.useState(""), l = () => e().callWS({ type: "hive_local/rooms/suggest" }).then((e) => n(e.rooms.length)).catch((e) => c(E(e)));
	return f.useEffect(() => {
		l(), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => i(new Set(e.valves.map((e) => e.room).filter(Boolean)).size)).catch(() => {});
	}, [e]), /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		/* @__PURE__ */ p.jsx("p", {
			className: "muted",
			children: "A room groups its radiator valves, so you can set, boost and schedule them together. Give a room a temperature sensor and its Hive valves heat to its reading instead of their own, taken beside the radiator."
		}),
		s && /* @__PURE__ */ p.jsx("div", {
			className: "status error",
			children: s
		}),
		/* @__PURE__ */ p.jsx("div", {
			className: "settings-group",
			children: /* @__PURE__ */ p.jsxs("div", {
				className: "settings-row",
				children: [
					/* @__PURE__ */ p.jsx("span", {
						className: "device-icon",
						children: /* @__PURE__ */ p.jsx(v, { name: "home-thermometer-outline" })
					}),
					/* @__PURE__ */ p.jsxs("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ p.jsx("span", { children: t == null ? "Looking for your valves…" : t ? `${t} ${t === 1 ? "area has" : "areas have"} valves that aren't in a room yet` : r ? "Every valve with an area is in a room" : "No radiator valves found" }), /* @__PURE__ */ p.jsxs("span", {
							className: "muted small",
							children: [r ? `${r} ${r === 1 ? "room" : "rooms"} so far. ` : "", t === 0 && !r ? "Pair them with ZHA or Zigbee2MQTT and give them an area; you can add rooms later in Settings." : "You can add or change rooms later in Settings."]
						})]
					}),
					!!t && /* @__PURE__ */ p.jsx("button", {
						className: "device-action tidy-action",
						onClick: () => o(!0),
						children: "Set up rooms"
					})
				]
			})
		}),
		a && /* @__PURE__ */ p.jsx(gn, {
			getHass: e,
			onDone: () => {
				o(!1), l(), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => i(new Set(e.valves.map((e) => e.room).filter(Boolean)).size)).catch(() => {});
			}
		})
	] });
}
function fr({ getHass: e }) {
	let [t, n] = f.useState(null), [r, i] = f.useState("");
	return f.useEffect(() => {
		e().callWS({ type: "hive_local/settings" }).then(n).catch((e) => i(E(e)));
	}, [e]), /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		/* @__PURE__ */ p.jsx("p", {
			className: "muted",
			children: "Shown in the heating history next to how long the boiler was on, so a cold week makes sense."
		}),
		r && /* @__PURE__ */ p.jsx("div", {
			className: "status error",
			children: r
		}),
		/* @__PURE__ */ p.jsx(cr, {
			value: t?.outdoor_entity ?? null,
			candidates: t?.outdoor_candidates ?? null,
			onChange: (t) => {
				n((e) => e && {
					...e,
					outdoor_entity: t || null
				}), e().callWS({
					type: "hive_local/settings/set",
					outdoor_entity: t || null
				}).catch((e) => i(E(e)));
			}
		})
	] });
}
// src/Rooms.tsx
function pr({ valve: e, heating: t }) {
	let n = e.battery == null ? null : Number(e.battery), r = n != null && !Number.isNaN(n) && n <= 20;
	return /* @__PURE__ */ p.jsxs("li", {
		className: `valve ${e.available ? "" : "off"}`,
		children: [
			/* @__PURE__ */ p.jsx(v, {
				name: t ? "fire" : "radiator",
				className: t ? "valve-icon heating" : "valve-icon"
			}),
			/* @__PURE__ */ p.jsx("span", {
				className: "valve-name",
				children: e.name
			}),
			e.available ? /* @__PURE__ */ p.jsxs("span", {
				className: "valve-temps",
				children: [
					se(e.current_temperature),
					" ",
					/* @__PURE__ */ p.jsxs("span", {
						className: "muted",
						children: ["→ ", se(e.target)]
					})
				]
			}) : /* @__PURE__ */ p.jsx("span", {
				className: "chip",
				children: "Unavailable"
			}),
			n != null && !Number.isNaN(n) && /* @__PURE__ */ p.jsxs("span", {
				className: `battery ${r ? "low" : ""}`,
				title: r ? "Battery low" : "Battery",
				children: [
					/* @__PURE__ */ p.jsx(v, { name: r ? "battery-alert-variant-outline" : "battery-outline" }),
					" ",
					Math.round(n),
					"%"
				]
			})
		]
	});
}
var mr = [
	{
		id: "schedule",
		label: "Schedule"
	},
	{
		id: "manual",
		label: "Manual"
	},
	{
		id: "off",
		label: "Off"
	}
];
function hr({ getHass: e, room: t }) {
	let { admin: n } = g(), [r, i] = f.useState(!1), [a, o] = f.useState(null), [s, c] = f.useState(!1), [l, u] = f.useState(""), d = f.useRef(void 0);
	f.useEffect(() => () => window.clearTimeout(d.current), []);
	let m = t.mode ?? "manual", h = (e) => `Didn't take on ${t.valve_states.filter((t) => e.includes(t.entity_id)).map((e) => e.name).join(", ")}. It may be asleep: press its dial to wake it and try again.`, _ = a ?? t.boost?.temperature ?? t.window_target ?? t.target ?? t.target_range?.[1] ?? 20, y = m !== "off" || !!t.boost, b = (n) => {
		let r = Math.min(32, Math.max(5, n));
		o(r), u(""), window.clearTimeout(d.current), d.current = window.setTimeout(async () => {
			try {
				let n = await e().callWS({
					type: "hive_local/rooms/set_target",
					room_id: t.id,
					temperature: r
				});
				n.failed.length && u(h(n.failed));
			} catch (e) {
				u(E(e));
			} finally {
				o(null);
			}
		}, 1200);
	}, x = async (n) => {
		c(!0), u("");
		try {
			let r = await e().callWS(n === "back" ? {
				type: "hive_local/rooms/back_to_schedule",
				room_id: t.id
			} : {
				type: "hive_local/rooms/mode",
				room_id: t.id,
				mode: n
			});
			r.failed.length && u(h(r.failed));
		} catch (e) {
			u(E(e));
		} finally {
			c(!1);
		}
	}, S = ce(t), C = function(e) {
		let t = e.sensor_states ?? [];
		if (t.length < 2) return null;
		let n = t.map((e) => `${e.name} ${e.temperature == null ? "not responding" : se(e.temperature)}`).join(", "), r = t.filter((e) => e.temperature != null).length;
		return r ? {
			text: `Average of ${r === t.length ? t.length : `${r} of ${t.length}`} sensors: ${n}`,
			warn: r < t.length
		} : null;
	}(t), w = function(e) {
		let t = e.window;
		if (!t) return null;
		let n = `${(e.frost ?? 12).toFixed(0)}°`;
		if (t.source === "sensor") return `${t.sensors.length ? t.sensors.join(", ") : "A window"} ${t.sensors.length > 1 ? "are" : "is"} open: the valves are at ${n} until it's closed`;
		if (t.source === "drop") {
			let e = ue(t.until);
			return `The room cooled quickly, so a window may be open: the valves are at ${n}${e ? ` until ${e}` : ""}, or until it warms up again`;
		}
		return `${t.valves.join(", ") || "A valve"} closed itself for an open window. The boiler won't fire for this room meanwhile`;
	}(t), T = t.boost ? "Keeps the boost's time left" : t.window_target != null && m !== "off" ? "What the valves go back to when the window's closed" : m === "off" ? "Turn the room on to set a target" : m === "schedule" ? "Until the valves' next scheduled change" : t.target_range && a == null ? `The valves are set to ${se(t.target_range[0])}–${se(t.target_range[1])}` : "Held until you change it";
	return /* @__PURE__ */ p.jsxs("section", {
		className: "card room-control",
		children: [
			w && /* @__PURE__ */ p.jsxs("div", {
				className: "room-sensor-note small warn",
				children: [
					/* @__PURE__ */ p.jsx(v, { name: "window-open-variant" }),
					" ",
					w,
					"."
				]
			}),
			C && /* @__PURE__ */ p.jsxs("div", {
				className: `room-sensor-note small ${C.warn ? "warn" : "muted"}`,
				children: [
					/* @__PURE__ */ p.jsx(v, { name: "thermometer" }),
					" ",
					C.text,
					"."
				]
			}),
			S && /* @__PURE__ */ p.jsxs("div", {
				className: `room-sensor-note small ${S.warn ? "warn" : "muted"}`,
				children: [
					/* @__PURE__ */ p.jsx(v, { name: S.warn ? "thermometer-alert" : "thermometer-check" }),
					" ",
					S.text
				]
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "target-row",
				children: [/* @__PURE__ */ p.jsxs("div", {
					className: "target-text",
					children: [/* @__PURE__ */ p.jsx("span", {
						className: "target-label",
						children: t.boost ? "Boost to" : m === "off" ? "Off" : "Target"
					}), /* @__PURE__ */ p.jsx("span", {
						className: "muted small",
						children: T
					})]
				}), /* @__PURE__ */ p.jsxs("div", {
					className: "target-control",
					children: [
						/* @__PURE__ */ p.jsx("button", {
							className: "round target-btn",
							disabled: !y,
							onClick: () => b(_ - .5),
							"aria-label": "Lower the target",
							children: /* @__PURE__ */ p.jsx(v, { name: "minus" })
						}),
						/* @__PURE__ */ p.jsx("span", {
							className: `target-value ${a == null ? "" : "pending"}`,
							children: y ? `${_.toFixed(1)}°` : "–"
						}),
						/* @__PURE__ */ p.jsx("button", {
							className: "round target-btn",
							disabled: !y,
							onClick: () => b(_ + .5),
							"aria-label": "Raise the target",
							children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
						})
					]
				})]
			}),
			!t.away && t.has_schedule && (t.boost || m !== "schedule") && /* @__PURE__ */ p.jsx(re, {
				text: t.boost ? "Boosting instead of the valves' schedule" : "The valves' schedule isn't being used",
				busy: s,
				onClick: () => x("back")
			}),
			/* @__PURE__ */ p.jsx("div", {
				className: "segmented full",
				role: "radiogroup",
				"aria-label": "Mode",
				children: mr.map((e) => /* @__PURE__ */ p.jsx("button", {
					role: "radio",
					"aria-checked": m === e.id,
					className: m === e.id ? "on" : "",
					disabled: s,
					onClick: () => m !== e.id && x(e.id),
					children: e.label
				}, e.id))
			}),
			m === "schedule" && /* @__PURE__ */ p.jsx("p", {
				className: "muted small room-mode-note",
				children: "The valves follow the schedule kept on them (the Schedule tab)."
			}),
			t.away && /* @__PURE__ */ p.jsxs("p", {
				className: "muted small room-mode-note",
				children: [
					"Away: the valves hold frost protection, ",
					t.frost ?? 12,
					"°. The room goes back to how it was when you're back (choosing a mode here keeps that instead)."
				]
			}),
			m === "off" && !t.away && /* @__PURE__ */ p.jsxs("p", {
				className: "muted small room-mode-note",
				children: [
					"Off holds the valves at frost protection, ",
					t.frost ?? 12,
					"° (frost protection in Settings → Receiver). Their targets come back when you turn the room on."
				]
			}),
			l && /* @__PURE__ */ p.jsx("div", {
				className: "status error",
				children: l
			}),
			/* @__PURE__ */ p.jsxs("div", {
				className: "sheet-field",
				children: [/* @__PURE__ */ p.jsx("span", {
					className: "sheet-label",
					children: "Valves"
				}), /* @__PURE__ */ p.jsx("ul", {
					className: "valves",
					children: t.valve_states.map((e) => /* @__PURE__ */ p.jsx(pr, {
						valve: e,
						heating: t.heating_valves.includes(e.entity_id)
					}, e.entity_id))
				})]
			}),
			/* @__PURE__ */ p.jsx("div", {
				className: "room-sheet-actions",
				children: n && /* @__PURE__ */ p.jsxs("button", {
					className: "ghost",
					onClick: () => i(!0),
					children: [/* @__PURE__ */ p.jsx(v, { name: "pencil-outline" }), " Edit room"]
				})
			}),
			r && /* @__PURE__ */ p.jsx(hn, {
				getHass: e,
				room: t,
				onDone: () => i(!1),
				dialog: !0
			})
		]
	});
}
// src/RoomSchedule.tsx
var R = {
	max_transitions: 6,
	heat_min: 5,
	heat_max: 32,
	boost_min_temp: 5,
	boost_max_minutes: 360,
	water_on: 22,
	water_off: 1
}, gr = (e) => e[0].toUpperCase() + e.slice(1, 3);
function _r(e) {
	if (e == null) return "its clock isn't set";
	let t = Math.abs(e);
	return `its clock is ${t < 3600 ? `${Math.round(t / 60)} min` : t < 86400 ? `${Math.round(t / 360) / 10} hours` : t < 5184e3 ? `${Math.round(t / 86400)} days` : `${Math.round(t / 3155760) / 10} years`} ${e < 0 ? "behind" : "ahead"}`;
}
function vr({ getHass: e, room: t, onClose: n, page: r }) {
	let [i, a] = f.useState([]), [o, s] = f.useState([]), [c, l] = f.useState(R);
	ne(n, !r);
	let u = f.useMemo(() => ({
		noun: "valves",
		embedded: !r,
		library: { room_id: t.id },
		statusLine: t.mode === "schedule" ? "Your schedule is running. It's kept on each valve, so it runs without Home Assistant; saving writes the changed days to every valve." : `Your schedule isn't being used: the room is ${t.mode === "off" ? "off" : "on Manual"}. Choose Schedule on the Control tab to use it.`,
		read: async () => {
			let n = await e().callWS({
				type: "hive_local/rooms/schedule/get",
				room_id: t.id
			});
			a(n.valves), s(n.differs), l({
				...R,
				...n.limits
			});
			let r = n.valves.length && n.valves.every((e) => e.pushed_only) ? {
				...n,
				complete: !0,
				note: Object.keys(n.schedule).length ? `Zigbee2MQTT has no copy of the ${n.valves.length === 1 ? "valve's" : "valves'"} schedule, so this is the last one Hive Local knows${Object.keys(n.schedule).length < 7 ? ` (${Object.keys(n.schedule).length} of 7 days)` : ""}.` : `No schedule sent to the ${n.valves.length === 1 ? "valve" : "valves"} yet: add times and Save to send one.`
			} : n, i = n.limits.frost;
			if (i == null) return r;
			let o = 0, c = Object.fromEntries(Object.entries(n.schedule).map(([e, t]) => [e, (t ?? []).map((e) => e.setpoint <= R.heat_min && e.setpoint !== i ? (o++, {
				...e,
				setpoint: i
			}) : e)]));
			return o ? {
				...r,
				edited: c,
				note: [r.note, `Off used to keep the valves at ${R.heat_min}°; it's now frost protection, ${i}°. Save to write the change to the valves.`].filter(Boolean).join(" ")
			} : r;
		},
		write: async (n) => {
			let r = await e().callWS({
				type: "hive_local/rooms/schedule/set",
				room_id: t.id,
				schedule: n
			}), i = x.filter((e) => e in r.schedule).map(gr).join(", "), a = r.valves.filter((e) => e.clock?.set).map((e) => e.name), o = r.valves.filter((e) => e.error), s = [o.length ? `Wrote ${i} to ${r.valves.length - o.length} of ${r.valves.length} valves. ${o.map((e) => `${e.name}: ${e.error}`).join(" ")}` : `Wrote ${i} to ${r.valves.length === 1 ? "the valve" : `all ${r.valves.length} valves`}. Read back to confirm they kept it.`, a.length ? `Set the clock on ${a.join(", ")}.` : ""];
			return {
				schedule: r.schedule,
				note: s.filter(Boolean).join(" "),
				error: o.length > 0
			};
		}
	}), [
		e,
		t.id,
		t.mode
	]), d = [];
	for (let e of i) e.error ? d.push(`${e.name} didn't answer: ${e.error}`) : e.pushed_only ? i.some((e) => !e.pushed_only) && d.push(`Zigbee2MQTT has no copy of ${e.name}'s schedule. Saving sends it the days you save.`) : e.complete || d.push(`${e.name} sent ${e.days} of 7 days.`), e.clock && !e.clock.ok && !e.error && d.push(`${e.name}: ${_r(e.clock.offset)}. It's set automatically, or when you save.`);
	let m = t.mode === "schedule" ? i.filter((e) => e.schedule_mode === !1) : [];
	m.length && d.push(`${m.map((e) => e.name).join(", ")} ${m.length === 1 ? "isn't" : "aren't"} following the schedule yet: choose Manual and then Schedule again on the Control tab.`), o.length && i.length > 1 && d.push(`The valves have different times on ${o.map(gr).join(", ")}. This shows ${i.find((e) => e.days)?.name ?? "the first valve"}'s; saving a day writes it to them all.`);
	let h = /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		r ? null : /* @__PURE__ */ p.jsxs("div", {
			className: "room-schedule-head",
			children: [/* @__PURE__ */ p.jsx("button", {
				className: "round ghost",
				onClick: () => n?.(),
				"aria-label": "Back to the room",
				children: /* @__PURE__ */ p.jsx(v, { name: "chevron-left" })
			}), /* @__PURE__ */ p.jsxs("div", {
				className: "page-title",
				children: [/* @__PURE__ */ p.jsx("h2", { children: "Schedule" }), /* @__PURE__ */ p.jsxs("span", {
					className: "muted small",
					children: [
						t.name,
						" · ",
						t.valves.length,
						" valve",
						t.valves.length === 1 ? "" : "s"
					]
				})]
			})]
		}),
		d.length > 0 && /* @__PURE__ */ p.jsx("ul", {
			className: "room-schedule-notes small",
			children: d.map((e) => /* @__PURE__ */ p.jsx("li", { children: e }, e))
		}),
		/* @__PURE__ */ p.jsx(lt, {
			getHass: e,
			limits: c,
			source: u
		}),
		/* @__PURE__ */ p.jsx("p", {
			className: "muted small room-schedule-note",
			children: "The valves sleep between check-ins, so reading or saving can take up to a couple of minutes; pressing a valve's dial wakes it. On ZHA, Hive Local keeps each valve's clock set, and checks it again before saving, or the schedule would run at the wrong times."
		})
	] });
	return r ? /* @__PURE__ */ p.jsx("div", {
		className: "room-schedule room-schedule-page",
		children: h
	}) : /* @__PURE__ */ p.jsx("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), n?.();
		},
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "sheet heat room-sheet room-schedule",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `${t.name} schedule`,
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ p.jsx("span", { className: "sheet-handle" }), h]
		})
	});
}
// src/RoomPage.tsx
function yr({ getHass: e, roomId: t, devices: n, status: r, limits: i, tab: a, onTab: o, onBack: s }) {
	var c;
	let [l, u] = f.useState(null), [d, m] = f.useState(!1);
	f.useEffect(() => {
		let n = e().connection.subscribeMessage((e) => {
			let n = e.rooms.find((e) => e.id === t) ?? null;
			u(n), m(!n);
		}, { type: "hive_local/rooms/subscribe" });
		return () => {
			n.then((e) => e()).catch(() => {});
		};
	}, [e, t]), f.useEffect(() => {
		d && s();
	}, [d, s]);
	let [h, g] = f.useState(a === "schedule");
	if (f.useEffect(() => {
		a === "schedule" && g(!0);
	}, [a]), !l) return null;
	let v = n.length > 1, y = r[l.receiver ?? n[0]?.entry_id ?? ""]?.heat, b = [v ? l.receiver_name : null, (c = l).boost ? `Boost · ${M(c.boost.remaining)} left` : c.away ? "Away" : c.preheat?.active_for ? `Pre-heating for ${c.preheat.active_for}` : c.mode === "schedule" ? "On the valves' schedule" : c.mode === "off" ? "Off" : "Manual"].filter(Boolean).join(" · ");
	return /* @__PURE__ */ p.jsxs("div", {
		className: "device-page room-page",
		children: [
			/* @__PURE__ */ p.jsx(_e, {
				title: l.name,
				subtitle: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [b, le(l) && /* @__PURE__ */ p.jsxs("span", {
					className: "warn",
					children: [" · ", le(l)]
				})] }),
				tab: a,
				onTab: o,
				onBack: s
			}),
			a === "control" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx(he, {
				getHass: e,
				room: l,
				showReceiver: !1,
				limits: i,
				defaultMinutes: y?.boost_minutes ?? 60,
				defaultTemp: y?.boost_temperature ?? 21,
				page: !0
			}), /* @__PURE__ */ p.jsxs(_, { children: [/* @__PURE__ */ p.jsx(hr, {
				getHass: e,
				room: l
			}), /* @__PURE__ */ p.jsx(ye, {
				getHass: e,
				room: l
			})] })] }),
			h && /* @__PURE__ */ p.jsx("div", {
				hidden: a !== "schedule",
				children: /* @__PURE__ */ p.jsx(vr, {
					getHass: e,
					room: l,
					page: !0
				})
			}),
			a === "history" && /* @__PURE__ */ p.jsx(St, {
				getHass: e,
				devices: n,
				roomId: l.id
			})
		]
	});
}
// src/App.tsx
var br = [
	{
		id: "overview",
		label: "Overview",
		icon: "view-dashboard-outline"
	},
	{
		id: "devices",
		label: "Devices",
		icon: "devices"
	},
	{
		id: "stats",
		label: "Stats",
		icon: "chart-box-outline"
	},
	{
		id: "settings",
		label: "Settings",
		icon: "tune-variant"
	}
];
function xr({ getHass: e, narrow: t, onToggleMenu: n }) {
	let [r, i] = f.useState([]), [a, o] = f.useState(null), [s, c] = f.useState(m), [l, u] = f.useState({}), [d, g] = f.useState("overview"), [_, y] = f.useState(null), [x, S] = f.useState("control"), [C, w] = f.useState(null), [T, D] = f.useState(""), [O, k] = f.useState(!1);
	f.useEffect(() => {
		e().callWS({ type: "hive_local/devices" }).then((e) => {
			i(e.devices), o(e.limits), e.access && c(e.access);
		}).catch((e) => D(E(e))), e().callWS({ type: "hive_local/settings" }).then((e) => k(e.onboarded === !1)).catch(() => {});
		let t = e().connection.subscribeMessage((e) => u(e.status), { type: "hive_local/subscribe" });
		return () => {
			t.then((e) => e()).catch(() => {});
		};
	}, [e]), f.useEffect(() => {
		let e = () => {
			let e = new URLSearchParams(window.location.search), t = e.get("device"), n = e.get("room");
			(t || n) && (g("overview"), S("control"), n ? (y(null), w(n)) : (w(null), y({
				entry: t,
				channel: e.get("channel") === "water" ? "water" : "heat"
			})), history.replaceState(history.state, "", window.location.pathname));
		};
		return e(), window.addEventListener("location-changed", e), () => window.removeEventListener("location-changed", e);
	}, []);
	let ee = (e) => {
		w(e), S("control");
	}, A = f.useCallback(() => w(null), []), j = (e, t) => {
		y({
			entry: e,
			channel: t
		}), S("control");
	}, M = (e) => {
		g(e), y(null), w(null);
	}, te = _ && r.find((e) => e.entry_id === _.entry), ne = s.admin ? br : br.filter((e) => e.id !== "settings");
	return /* @__PURE__ */ p.jsx(h.Provider, {
		value: s,
		children: /* @__PURE__ */ p.jsxs("div", {
			className: "panel",
			children: [
				/* @__PURE__ */ p.jsx("header", { children: /* @__PURE__ */ p.jsxs("div", {
					className: "toolbar-row",
					children: [
						t && /* @__PURE__ */ p.jsx("button", {
							className: "menu",
							onClick: n,
							"aria-label": "Menu",
							children: /* @__PURE__ */ p.jsx(v, { name: "menu" })
						}),
						/* @__PURE__ */ p.jsxs("div", {
							className: "brand",
							children: [/* @__PURE__ */ p.jsx(b, {}), /* @__PURE__ */ p.jsx("h1", { children: "Hive Local" })]
						}),
						/* @__PURE__ */ p.jsx("nav", {
							className: "tabs",
							role: "tablist",
							children: ne.map((e) => /* @__PURE__ */ p.jsxs("button", {
								role: "tab",
								"aria-selected": e.id === d,
								className: e.id === d ? "on" : "",
								onClick: () => M(e.id),
								children: [/* @__PURE__ */ p.jsx(v, { name: e.icon }), /* @__PURE__ */ p.jsx("span", { children: e.label })]
							}, e.id))
						})
					]
				}) }),
				/* @__PURE__ */ p.jsxs("main", { children: [
					T && /* @__PURE__ */ p.jsx("div", {
						className: "status error",
						children: T
					}),
					!s.control && r.length > 0 && /* @__PURE__ */ p.jsxs("div", {
						className: "view-only-note",
						children: [/* @__PURE__ */ p.jsx(v, { name: "eye-outline" }), " View only: your Home Assistant user can't change the heating."]
					}),
					!r.length && !T && /* @__PURE__ */ p.jsxs("div", {
						className: "empty-state",
						children: [/* @__PURE__ */ p.jsx(b, { size: 56 }), /* @__PURE__ */ p.jsx("p", { children: "No receivers yet. Add one under Settings → Devices & services → Add integration → Hive Local." })]
					}),
					te && a ? /* @__PURE__ */ p.jsx(Tt, {
						getHass: e,
						device: te,
						channel: _.channel,
						info: l[te.entry_id]?.[_.channel],
						limits: a,
						showDevice: r.length > 1,
						tab: x,
						onTab: S,
						onBack: () => y(null)
					}, `${_.entry}-${_.channel}`) : C ? /* @__PURE__ */ p.jsx(yr, {
						getHass: e,
						roomId: C,
						devices: r,
						status: l,
						limits: a,
						tab: x,
						onTab: S,
						onBack: A
					}, C) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
						d === "overview" && /* @__PURE__ */ p.jsx(fe, {
							getHass: e,
							devices: r,
							status: l,
							limits: a,
							onOpenDevice: j,
							onOpenRoom: ee
						}),
						d === "devices" && r.length > 0 && /* @__PURE__ */ p.jsx(tn, {
							getHass: e,
							devices: r,
							status: l,
							onOpenDevice: j
						}),
						d === "stats" && r.length > 0 && /* @__PURE__ */ p.jsx(St, {
							getHass: e,
							devices: r
						}),
						d === "settings" && s.admin && r.length > 0 && /* @__PURE__ */ p.jsx(_n, {
							getHass: e,
							devices: r,
							status: l,
							onSetup: () => k(!0)
						})
					] })
				] }),
				O && s.admin && r.length > 0 && /* @__PURE__ */ p.jsx(ur, {
					getHass: e,
					devices: r,
					status: l,
					onDone: () => {
						k(!1), g("overview"), e().callWS({
							type: "hive_local/settings/set",
							onboarded: !0
						}).catch(() => {});
					}
				})
			]
		})
	});
}
// src/styles.ts
var Sr = "\n/* A user who can't change the heating (#130): controls sit in a disabled fieldset that doesn't affect the layout. */\n.hl-controls {\n  display: contents;\n  border: 0;\n  margin: 0;\n  padding: 0;\n  min-width: 0;\n}\n.hl-controls:disabled button,\n.hl-controls:disabled input,\n.hl-controls:disabled select {\n  cursor: default;\n}\n.view-only-note {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  padding: 8px 12px;\n  border: 1px solid var(--divider-color);\n  border-radius: 10px;\n  background: var(--hl-soft);\n  color: var(--secondary-text-color);\n  font-size: 14px;\n}\n.view-only-note ha-icon {\n  --mdc-icon-size: 18px;\n}\n:host {\n  /* One accent for everything that's on or active (heating, hot water, boosting, the selected tab):\n     HA's heating orange. Heating and hot water share it. */\n  --hl-brand: var(--state-climate-heat-color, #ff8100);\n  --hl-heat: var(--hl-brand);\n  /* Main buttons and selected chips use the accent too, not HA's blue. */\n  --hl-accent: var(--hl-brand);\n  --hl-water: var(--hl-brand);\n  --hl-idle: var(--secondary-text-color, #727272);\n  --hl-off: var(--disabled-text-color, #9e9e9e);\n  --hl-off-fill: color-mix(in srgb, var(--secondary-text-color, #888) 18%, transparent);\n  --hl-radius: 18px;\n  --hl-soft: color-mix(in srgb, var(--primary-text-color, #000) 6%, transparent);\n  display: block; height: 100%;\n  background: var(--primary-background-color);\n  color: var(--primary-text-color);\n  font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));\n  -webkit-font-smoothing: antialiased;\n}\n* { box-sizing: border-box; }\n.panel { min-height: 100%; background: var(--primary-background-color); }\n.icon-wrap { display: inline-flex; align-items: center; justify-content: center; line-height: 0; --mdc-icon-size: 20px; }\n.spacer { flex: 1; }\n.muted { color: var(--secondary-text-color); font-size: 14px; }\n.small { font-size: 12px; }\n\n/* Header: logo and title, with the tabs inline beside them (they wrap to a row of their own when there's no room) */\nheader { position: sticky; top: 0; z-index: 2; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, #fff); border-bottom: var(--app-header-border-bottom, none); }\n/* In the companion app HA already places the panel below the status bar / Dynamic Island,\n   leaving that strip in its own colour. Paint the header's colour up into it, as HA's own\n   top bars reach it. Nothing shows where there's no safe area (desktop, browsers). */\nheader::before { content: \"\"; position: absolute; left: 0; right: 0; bottom: 100%; height: env(safe-area-inset-top, 0px); background: inherit; pointer-events: none; }\n.toolbar-row { display: flex; align-items: center; flex-wrap: wrap; column-gap: 20px; min-height: 56px; padding: 0 16px; }\n.brand { display: flex; align-items: center; gap: 10px; height: 56px; flex: none; }\n.toolbar-row h1 { font-size: 20px; font-weight: 400; margin: 0; white-space: nowrap; }\n.logo-mark { display: block; flex: none; }\n.empty-state .logo-mark { opacity: .9; }\n.toolbar-row .menu { background: transparent; border: 0; color: inherit; padding: 8px; margin-left: -8px; margin-right: -10px; border-radius: 50%; }\n.toolbar-row .menu:hover { background: rgba(255,255,255,.12); }\n/* Pills. flex-shrink 0: when they don't fit beside the logo, the tabs wrap onto their own row instead of squashing. */\n.tabs { display: flex; align-items: center; gap: 4px; flex: 1 0 auto; padding: 10px 0; margin: 0 -8px 0 -4px; overflow-x: auto; scrollbar-width: none; }\n.tabs::-webkit-scrollbar { display: none; }\n.tabs button { flex: none; display: inline-flex; align-items: center; gap: 8px; height: 36px; border: 0; border-radius: 999px; background: transparent; color: inherit; opacity: .75; padding: 0 14px; font-weight: 500; letter-spacing: .01em; }\n.tabs button:hover:not(:disabled) { opacity: .95; background: color-mix(in srgb, currentColor 7%, transparent); }\n.tabs button:active:not(:disabled) { transform: none; }\n.tabs button.on, .tabs button.on:hover:not(:disabled) { opacity: 1; background: color-mix(in srgb, currentColor 13%, transparent); }\n.tabs .icon-wrap { --mdc-icon-size: 18px; }\n\nmain { max-width: 1040px; margin: 0 auto; padding: 20px 16px 32px; display: flex; flex-direction: column; gap: 16px; }\n.stack { display: flex; flex-direction: column; gap: 16px; }\n\n/* Cards */\n.card { background: var(--card-background-color); border-radius: var(--hl-radius); border: 1px solid var(--divider-color); padding: 18px; display: flex; flex-direction: column; gap: 14px; }\n.title { display: flex; align-items: center; gap: 12px; }\n.card.heat { --hl-accent: var(--hl-heat); }\n.card.water { --hl-accent: var(--hl-water); }\nh2 { font-size: 18px; font-weight: 500; margin: 0; }\nh3 { font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; color: var(--secondary-text-color); margin: 6px 0 -4px; }\n\n/* Controls */\nbutton { font: inherit; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 14px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); cursor: pointer; transition: background .15s, border-color .15s, opacity .15s, transform .1s; }\nbutton:hover:not(:disabled) { background: var(--hl-soft); }\nbutton:active:not(:disabled) { transform: scale(.98); }\nbutton:disabled { opacity: .45; cursor: default; }\nbutton:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }\nbutton.primary { background: var(--hl-accent, var(--primary-color)); color: var(--text-primary-color, #fff); border-color: transparent; }\nbutton.primary:hover:not(:disabled) { background: var(--hl-accent, var(--primary-color)); filter: brightness(1.08); }\nbutton.ghost { border-color: transparent; background: transparent; color: var(--secondary-text-color); padding-right: 6px; }\nbutton.round { width: 36px; height: 36px; padding: 0; border-radius: 50%; }\nbutton.danger { color: var(--error-color); border-color: transparent; background: transparent; }\nselect, input[type=time], input[type=text] { font: inherit; font-size: 14px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; }\n.toolbar, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n\n.segmented { display: inline-flex; padding: 3px; gap: 3px; border-radius: 12px; background: var(--hl-soft); }\n.segmented.full { display: flex; }\n.segmented.full button { flex: 1; }\n.segmented button { border: 0; border-radius: 9px; background: transparent; padding: 7px 12px; color: var(--secondary-text-color); }\n.segmented button.on { background: var(--card-background-color); color: var(--primary-text-color); font-weight: 500; }\n\n.chip { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); white-space: nowrap; }\n.chip .icon-wrap { --mdc-icon-size: 14px; }\n.chip.unsaved { background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent); color: var(--warning-color, #ffa600); }\n\n.status { padding: 10px 14px; border-radius: 10px; font-size: 14px; background: var(--hl-soft); }\n.status.ok { background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent); }\n.status.error { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); color: var(--error-color); }\n.status.busy { opacity: .8; }\n\n.empty-state { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; padding: 48px 16px; color: var(--secondary-text-color); }\n.empty-state .icon-wrap { --mdc-icon-size: 48px; opacity: .5; }\n\n/* Overview: quick actions, filter pills and device cards */\n.home { display: flex; flex-direction: column; gap: 12px; }\n.home-section { font-size: 19px; font-weight: 700; letter-spacing: -.01em; text-transform: none; letter-spacing: 0; color: var(--primary-text-color); margin: 6px 0 0; }\n.quick { display: flex; gap: 10px; overflow-x: auto; scrollbar-width: none; padding: 2px 2px 6px; margin: 0 -2px; }\n.quick::-webkit-scrollbar { display: none; }\n.quick-action { flex: none; padding: 0; gap: 0; border-radius: 14px; overflow: hidden; align-items: stretch; background: var(--card-background-color); }\n.quick-icon { padding-left: 14px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); }\n.quick-icon .icon-wrap { --mdc-icon-size: 22px; }\n.quick-label { padding: 14px 16px 14px 10px; white-space: nowrap; }\n.pills { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 2px; }\n.pills::-webkit-scrollbar { display: none; }\n.pill { flex: none; border-radius: 999px; padding: 8px 16px; background: var(--card-background-color); }\n.pill .icon-wrap { --mdc-icon-size: 18px; }\n.pill.on, .pill.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; border-color: transparent; font-weight: 500; }\n/* Cards in a row share its height. */\n.device-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 12px; align-items: stretch; }\n.card.device { padding: 0; gap: 0; overflow: hidden; height: 100%; }\n.device-head { flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 18px 18px 20px; cursor: pointer; outline: none; transition: background .15s; }\n.device-head:hover { background: color-mix(in srgb, var(--primary-text-color) 3%, transparent); }\n.device-head:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }\n.device-row { display: flex; align-items: center; gap: 12px; }\n/* Our own icon tile: a rounded square with the logo's warm gradient (not a diamond). */\n/* Icons: grey, in a shaded rounded box. */\n.device-icon { width: 40px; height: 40px; flex: none; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); background: var(--hl-soft); }\n.device-icon .icon-wrap { --mdc-icon-size: 22px; }\n.device-name { display: flex; flex-direction: column; min-width: 0; flex: 1; font-size: 17px; font-weight: 500; }\n.device-name .small { font-weight: 400; }\n.device-status { font-size: 14px; color: var(--secondary-text-color); white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }\n.device-status b { color: var(--primary-text-color); font-weight: 600; }\n.status-icon { --mdc-icon-size: 18px; color: var(--hl-heat); }\n.water .status-icon { color: var(--hl-water); }\n.device-big { flex: 1; font-size: 54px; font-weight: 400; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; display: grid; grid-template-columns: auto 1fr; }\n.device-big span { font-size: 30px; line-height: 1.1; }\n.device-big small { grid-column: 1 / -1; font-size: 13px; letter-spacing: 0; color: var(--secondary-text-color); margin-top: 4px; font-weight: 400; }\n.device-action { min-width: 120px; height: 50px; border-radius: 14px; border: 0; font-size: 17px; font-weight: 500; color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 12%, transparent); }\n.device-action:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 20%, transparent); }\n.device-action.boosting, .device-action.boosting:hover:not(:disabled) { color: #fff; background: var(--hl-accent); }\n.status-icon.done { color: var(--success-color, #43a047); }\n.status-icon.away { color: var(--secondary-text-color); }\n.stop-square { width: 16px; height: 16px; border-radius: 3px; background: currentColor; }\n.device.heat { --hl-accent: var(--hl-heat); }\n.device.water { --hl-accent: var(--hl-water); }\n.device-name .warn { color: var(--warning-color, #ffa600); font-weight: 500; }\n\n\n.device-body { display: flex; flex-direction: column; gap: 14px; padding: 4px 16px 16px; border-top: 1px solid var(--divider-color); }\n\n/* Boost sheet: slides up from the bottom on phones, a centred dialog on wider screens */\n.sheet-backdrop { position: fixed; inset: 0; z-index: 10; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.45); animation: hl-fade .15s ease-out; }\n.sheet { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 18px; padding: 14px 20px 18px; border-radius: 24px; background: var(--card-background-color); color: var(--primary-text-color); }\n.sheet.heat { --hl-accent: var(--hl-heat); }\n.sheet.water { --hl-accent: var(--hl-water); }\n.sheet-handle { align-self: center; width: 40px; height: 4px; border-radius: 2px; background: var(--divider-color); }\n.sheet-title { display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; }\n.sheet-title h2 { font-size: 24px; }\n.sheet-field { display: flex; flex-direction: column; gap: 10px; }\n.sheet-label { font-size: 14px; color: var(--secondary-text-color); }\n.sheet-temp { display: flex; align-items: center; gap: 12px; }\n.sheet-step { width: 52px; height: 52px; flex: none; border-color: var(--divider-color); }\n.sheet-step .icon-wrap { --mdc-icon-size: 24px; }\n.sheet-temp-value { flex: 1; text-align: center; padding: 14px 0; border-radius: 18px; color: #fff; font-size: 44px; font-weight: 300; font-variant-numeric: tabular-nums; background: linear-gradient(135deg, #FF9F43, #F0532B); }\n.sheet-lengths { display: grid; grid-template-columns: repeat(auto-fit, minmax(64px, 1fr)); gap: 8px; }\n.sheet-lengths button { height: 46px; padding: 0 6px; border-radius: 12px; }\n.sheet-lengths button.on, .sheet-lengths button.on:hover:not(:disabled) { background: var(--hl-accent); border-color: transparent; color: #fff; font-weight: 500; }\n.sheet-live { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 18px; padding: 8px 0; }\n.sheet-live .icon-wrap { --mdc-icon-size: 22px; color: var(--secondary-text-color); }\n.sheet-go { height: 52px; border: 0; border-radius: 14px; font-size: 16px; font-weight: 600; color: #fff; background: var(--hl-accent); }\n.sheet-go:hover:not(:disabled) { background: var(--hl-accent); filter: brightness(1.06); }\n.sheet-go.stop { color: var(--error-color, #db4437); background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent); }\n.sheet-cancel { align-self: center; padding: 8px 16px; font-size: 15px; }\n@keyframes hl-fade { from { opacity: 0; } }\n@keyframes hl-rise { from { transform: translateY(40px); opacity: 0; } }\n\n/* Device controls (opened from a card) */\n.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }\n.channel { gap: 16px; }\n.holiday-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: var(--hl-soft); }\n.holiday-row > .icon-wrap { --mdc-icon-size: 20px; color: var(--secondary-text-color); }\n.holiday-text { flex: 1; }\n.holiday-row > button { padding: 6px 12px; }\n.target-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding-top: 8px; }\n.target-text { display: flex; flex-direction: column; gap: 2px; }\n.target-label { font-size: 16px; font-weight: 500; }\n.target-control { display: inline-flex; align-items: center; gap: 6px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }\n.target-btn { width: 44px; height: 44px; background: var(--card-background-color); }\n.target-btn .icon-wrap { --mdc-icon-size: 22px; }\n.target-value { min-width: 76px; text-align: center; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; }\n.target-value.pending { color: var(--hl-heat); }\n\n.stepper { display: inline-flex; align-items: center; gap: 4px; padding: 2px; border-radius: 999px; background: var(--hl-soft); }\n.stepper button.round { border-color: transparent; background: transparent; width: 32px; height: 32px; }\n.stepper button.round:hover { background: var(--card-background-color); }\n.stepper-value { min-width: 56px; text-align: center; font-variant-numeric: tabular-nums; font-weight: 500; }\n\n/* Schedule: a status line, a strip of day circles, and the day's time slots */\n.sched { display: flex; flex-direction: column; gap: 14px; position: relative; padding-bottom: 72px; }\n\n.sched-head { position: relative; display: flex; flex-direction: column; gap: 10px; }\n.sched-status { margin: 0; font-size: 14px; }\n/* Read, Earlier versions, Profiles and Copy: one row of labelled pills under the status line that scrolls sideways when it doesn't fit. */\n.sched-tools { display: flex; gap: 8px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; }\n.sched-tools::-webkit-scrollbar { display: none; }\n.sched-tool { flex: none; gap: 6px; padding: 8px 14px 8px 11px; border-radius: 999px; border: 1px solid var(--divider-color); background: transparent; color: var(--primary-text-color); font-size: 14px; font-weight: 500; white-space: nowrap; }\n.sched-tool .icon-wrap { --mdc-icon-size: 18px; color: var(--secondary-text-color); }\n.sched-tool:hover:not(:disabled) { background: var(--hl-soft); }\n.sched-tool[aria-expanded=\"true\"] { background: var(--hl-soft); border-color: var(--secondary-text-color); }\n.sched-tools-wrap { position: relative; }\n/* On a phone the row runs to the screen's edges. */\n@media (max-width: 600px) { .sched-tools-wrap { margin: 0 -16px; } .sched-tools { padding: 0 16px; scroll-padding: 0 16px; } }\n/* On a phone the row fades out at an end with more to scroll to, and a grey chevron there scrolls it along. */\n.sched-tools.more-right { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to right, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-tools.more-left { -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to left, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-tools.more-left.more-right { -webkit-mask-image: linear-gradient(to right, transparent 40px, #000 110px, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to right, transparent 40px, #000 110px, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-more { position: absolute; top: 0; bottom: 0; z-index: 1; width: 48px; padding: 0; border: 0; border-radius: 0; background: none; color: var(--secondary-text-color); }\n.sched-more .icon-wrap { --mdc-icon-size: 26px; }\n.sched-more.right { right: 0; justify-content: flex-end; padding-right: 10px; }\n.sched-more.left { left: 0; justify-content: flex-start; padding-left: 10px; }\n.sched-more:hover:not(:disabled) { background: none; color: var(--primary-text-color); }\n/* The menu hangs off the head, not the pill, so the scrolling row doesn't clip it. */\n.sched-copy { display: contents; }\n.sched-menu-backdrop { position: fixed; inset: 0; z-index: 4; }\n.sched-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 5; min-width: 240px; display: flex; flex-direction: column; padding: 6px; border-radius: 14px; background: var(--card-background-color); border: 1px solid var(--divider-color); }\n.sched-menu button { justify-content: flex-start; border: 0; border-radius: 10px; padding: 11px 12px; background: transparent; white-space: nowrap; }\n.sched-menu button:hover:not(:disabled) { background: var(--hl-soft); }\n.sched-days { display: flex; justify-content: space-between; gap: 4px; padding: 12px 10px; border-radius: 16px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }\n.sched-day { position: relative; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 2px solid transparent; background: transparent; font-size: 18px; font-weight: 500; color: var(--primary-text-color); }\n.sched-day:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }\n.sched-day.today { border-color: var(--hl-brand); color: var(--hl-brand); }\n.sched-day.on, .sched-day.on:hover:not(:disabled) { background: var(--hl-brand); border-color: var(--hl-brand); color: #fff; }\n.sched-dot { position: absolute; top: 2px; right: 2px; width: 8px; height: 8px; border-radius: 50%; background: var(--warning-color, #ffa600); border: 2px solid var(--card-background-color); }\n.sched-list { display: flex; flex-direction: column; gap: 4px; }\n.sched-empty { margin: 8px 4px; }\n.slot { justify-content: flex-start; gap: 18px; padding: 10px 8px; border: 0; border-radius: 16px; background: transparent; text-align: left; }\n.slot:hover:not(:disabled) { background: var(--hl-soft); }\n.slot-badge { width: 58px; height: 58px; flex: none; border-radius: 50%; border: 3px solid var(--hl-brand); display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 500; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }\n.slot-badge.off { border-color: var(--divider-color); color: var(--secondary-text-color); }\n.slot-badge.off .icon-wrap, .slot-badge.add .icon-wrap { --mdc-icon-size: 24px; }\n.slot-badge.add { border: 2px dashed var(--divider-color); color: var(--secondary-text-color); }\n.slot-time { flex: 1; font-size: 20px; font-variant-numeric: tabular-nums; }\n.slot-add .slot-time { font-size: 16px; color: var(--secondary-text-color); }\n.slot-chev { color: var(--secondary-text-color); }\n/* Unwritten changes: a dark bar across the bottom, above the tab bar on phones. */\n.sched-save { position: sticky; bottom: 16px; z-index: 2; display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 16px; border-radius: 16px; background: var(--primary-text-color); color: var(--card-background-color); }\n.sched-save-icon { --mdc-icon-size: 20px; opacity: .8; }\n.sched-undo { border: 0; background: transparent; color: inherit; opacity: .8; padding: 10px 12px; }\n.sched-undo:hover:not(:disabled) { background: color-mix(in srgb, var(--card-background-color) 12%, transparent); opacity: 1; }\n.sched-write { border: 0; border-radius: 12px; padding: 10px 20px; background: var(--hl-brand); color: #fff; font-weight: 600; }\n.sched-write:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }\n.sched-changed { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; }\n.fab-wrap { position: fixed; right: 24px; bottom: 24px; z-index: 4; }\n.fab { width: 56px; height: 56px; padding: 0; border-radius: 50%; border: 0; background: var(--hl-brand); color: #fff; }\n.fab:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }\n.fab .icon-wrap { --mdc-icon-size: 26px; }\n.sheet-time { font: inherit; font-size: 28px; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; text-align: center; }\n.sheet-note { margin: -6px 0 0; text-align: center; }\n/* Schedule versions and profiles (ScheduleLibrary.tsx). */\n.lib-sheet { max-height: calc(100vh - 32px); overflow-y: auto; gap: 14px; }\n.lib-sheet .sheet-title .muted { max-width: 360px; }\n.lib-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; }\n.lib-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }\n.lib-row + .lib-row { border-top: 1px solid var(--divider-color); }\n.lib-icon { flex: none; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }\n.lib-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.lib-name { display: flex; align-items: center; gap: 8px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.lib-chip { font-size: 11px; font-weight: 500; padding: 1px 8px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); }\n.lib-row > button { flex: none; }\n.lib-empty { margin: 0; text-align: center; }\n.lib-save { display: flex; flex-direction: column; gap: 8px; }\n.lib-save-row { display: flex; gap: 8px; }\n.lib-save-row input { flex: 1; min-width: 0; }\n.room-sheet { max-height: calc(100vh - 32px); overflow-y: auto; }\n.room-sheet .sheet-live .heating { color: var(--hl-heat); }\n.room-sheet-actions { display: flex; justify-content: space-between; align-items: center; }\n.room-sheet-actions .sheet-cancel { align-self: auto; }\n.room-sensor-note { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: -8px; text-align: center; --mdc-icon-size: 16px; }\n.room-sensor-note.warn { color: var(--warning-color, #ffa600); }\n.sensor-toggle { display: flex; flex-direction: column; gap: 6px; max-width: 420px; }\n.sensor-toggle-main { justify-content: flex-start; gap: 12px; padding: 11px 14px; border: 1px solid var(--divider-color); border-radius: 12px; background: transparent; text-align: left; }\n.sensor-toggle-main:hover:not(:disabled) { background: transparent; }\n.sensor-toggle .warn { color: var(--warning-color, #ffa600); }\n.window-legend { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; max-width: 420px; }\n.window-legend .segmented button { padding: 5px 12px; font-size: 13px; }\n.window-how { display: flex; align-items: flex-start; gap: 10px; max-width: 420px; padding: 10px 12px; border-radius: 12px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); }\n.window-how ha-icon { --mdc-icon-size: 18px; flex: none; margin-top: -1px; }\n.window-list { max-width: 420px; max-height: 260px; margin-top: 4px; }\n.window-kind { display: inline-flex; color: var(--secondary-text-color); }\n.window-kind ha-icon { --mdc-icon-size: 20px; }\n.window-kind.open { color: var(--warning-color, #ffa600); }\n.window-group { padding: 8px 14px 6px; border-top: 1px solid var(--divider-color); font-size: 12px; font-weight: 500; color: var(--secondary-text-color); background: var(--hl-soft); }\n.window-group + .valve-pick { border-top: 1px solid var(--divider-color); }\n.page-title .warn { color: var(--warning-color, #ffa600); font-weight: 500; }\n.room-schedule { max-width: 520px; gap: 14px; }\n.room-schedule-head { display: flex; align-items: center; gap: 10px; }\n.room-schedule-head .page-title { flex: 1; min-width: 0; }\n.room-schedule-head h2 { font-size: 20px; }\n.room-schedule-note { margin: 0; }\n.room-schedule-notes { margin: 0; padding: 10px 14px 10px 28px; border-radius: 10px; background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent); display: flex; flex-direction: column; gap: 4px; }\n/* In a dialog the save bar sticks to its bottom instead of the page's. */\n.sched.embedded { padding-bottom: 0; }\n.sched.embedded .sched-save { bottom: 0; }\n.valve-count { margin-left: 8px; padding: 2px 8px; border-radius: 999px; font-size: 12px; background: color-mix(in srgb, var(--hl-brand) 14%, transparent); color: var(--hl-brand); }\n.valve-picker { display: flex; flex-direction: column; gap: 8px; }\n.valve-search { display: flex; align-items: center; gap: 8px; padding: 0 6px 0 12px; border-radius: 12px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }\n.valve-search input { flex: 1; min-width: 0; font: inherit; font-size: 15px; padding: 10px 0; border: 0; background: transparent; color: var(--primary-text-color); outline: none; }\n.valve-search input::-webkit-search-cancel-button { display: none; }\n.valve-search .round { width: 30px; height: 30px; }\n.valve-search:focus-within { outline: 2px solid var(--primary-color); outline-offset: 0; }\n.valve-list { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; overflow-y: auto; max-height: 300px; overscroll-behavior: contain; }\n.valve-pick { flex: none; display: flex; align-items: center; gap: 8px; padding-right: 10px; }\n.valve-pick + .valve-pick { border-top: 1px solid var(--divider-color); }\n.valve-pick.on { background: color-mix(in srgb, var(--hl-brand) 7%, transparent); }\n.valve-pick-main { flex: 1; min-width: 0; justify-content: flex-start; gap: 12px; padding: 11px 6px 11px 14px; border: 0; border-radius: 0; background: transparent; text-align: left; }\n.valve-pick-main:hover:not(:disabled) { background: transparent; }\n.valve-check { width: 22px; height: 22px; flex: none; border-radius: 50%; border: 1.5px solid var(--divider-color); display: flex; align-items: center; justify-content: center; --mdc-icon-size: 16px; color: #fff; }\n.valve-check.on { background: var(--hl-brand); border-color: var(--hl-brand); }\n.valve-pick-text { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 14.5px; }\n.valve-pick-read { color: var(--secondary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }\n.valve-pick .warn { color: var(--warning-color, #ffa600); }\n.valve-find { flex: none; padding: 5px 10px; border-radius: 999px; font-size: 12.5px; color: var(--secondary-text-color); --mdc-icon-size: 16px; }\n.valve-find.on, .valve-find.on:disabled { opacity: 1; border-color: var(--hl-brand); color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }\n.setup-intro { text-align: center; margin: -6px 8px 0; line-height: 1.45; }\n.setup-list { display: flex; flex-direction: column; gap: 8px; }\n.setup-room { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--divider-color); border-radius: 14px; padding-bottom: 0; }\n.setup-room.on { border-color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 6%, transparent); }\n.setup-room.on select { margin: 0 14px 12px 48px; }\n.setup-room-main { justify-content: flex-start; align-items: flex-start; gap: 12px; padding: 12px 14px; border: 0; background: transparent; text-align: left; }\n.setup-room-main:hover:not(:disabled) { background: transparent; }\n.setup-room-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: 15px; font-weight: 500; }\n.setup-room-text .muted { font-weight: 400; }\n.room-sheet.room-editor h2 { text-align: center; font-size: 22px; }\n.danger-text { color: var(--error-color, #db4437); }\n\n/* Rooms */\n.zone { display: flex; flex-direction: column; gap: 10px; }\n.zone h3 { margin: 4px 0 0; }\n/* Room for the + button under the last room / device. */\n.devices-page { padding-bottom: 72px; }\n.add-options { display: flex; flex-direction: column; gap: 8px; }\n.add-option { justify-content: flex-start; gap: 14px; padding: 14px; border-radius: 16px; text-align: left; }\n.add-text { flex: 1; display: flex; flex-direction: column; gap: 2px; }\n.add-text b { font-size: 16px; font-weight: 500; }\n.room.heating { --hl-accent: var(--hl-heat); }\n.chip.heating { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); color: var(--hl-heat); }\n.valves { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }\n.valve { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-top: 1px solid var(--divider-color); font-size: 14px; }\n.valve.off { opacity: .6; }\n.valve-icon { color: var(--secondary-text-color); --mdc-icon-size: 18px; }\n.valve-icon.heating { color: var(--hl-heat); }\n.valve-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.valve-temps { font-variant-numeric: tabular-nums; white-space: nowrap; }\n.battery { display: inline-flex; align-items: center; gap: 3px; font-size: 12px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }\n.battery .icon-wrap { --mdc-icon-size: 16px; }\n.battery.low { color: var(--warning-color, #ffa600); font-weight: 500; }\n.room-editor h2 { margin: 0; }\n.field { display: flex; flex-direction: column; gap: 6px; border: 0; padding: 0; margin: 0; min-width: 0; }\n.field > span, .field legend { font-size: 13px; font-weight: 500; color: var(--secondary-text-color); padding: 0; margin-bottom: 6px; }\n.field input[type=text], .field select { width: 100%; max-width: 420px; }\n.pick { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; cursor: pointer; }\n\n/* A device's own page (heating or hot water), opened from its Overview card */\n.device-page { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }\n.device-page .history { max-width: none; }\n.page-head { display: flex; align-items: center; gap: 6px; margin-left: -8px; }\n.page-head .round { width: 44px; height: 44px; }\n.page-head .round .icon-wrap { --mdc-icon-size: 26px; }\n.page-title { display: flex; flex-direction: column; }\n.page-title h2 { font-size: 24px; font-weight: 700; }\n.page-tabs { margin-top: -6px; }\n.card.device.page .device-head { cursor: default; }\n.room-device.off { opacity: .6; }\n/* Devices tab: about the hardware, not controlling it */\n.card.hw { gap: 12px; padding: 18px; }\n.card.hw.off .device-name, .card.hw.off .facts { opacity: .6; }\n.hw-head { display: flex; align-items: center; gap: 12px; }\n.online { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--secondary-text-color); white-space: nowrap; }\n.online i { width: 8px; height: 8px; border-radius: 50%; background: var(--success-color, #43a047); }\n.online.no { color: var(--warning-color, #ffa600); }\n.online.no i { background: var(--warning-color, #ffa600); }\n.facts { display: flex; flex-wrap: wrap; gap: 6px; }\n.fact { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); }\n.fact .icon-wrap { --mdc-icon-size: 15px; }\n.fact.warn { color: var(--warning-color, #ffa600); background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent); font-weight: 500; }\n.hw-links { display: flex; gap: 8px; border-top: 1px solid var(--divider-color); margin: 0 -18px -18px; padding: 6px 8px; }\n.hw-link { flex: 1; justify-content: space-between; border: 0; background: transparent; padding: 10px; font-weight: 500; }\n.hw-link .icon-wrap { color: var(--secondary-text-color); }\n/* The page title already names it. */\n.card.device.page .device-icon, .card.device.page .device-name { display: none; }\n.history-title { font-size: 24px; font-weight: 700; margin: 4px 0 -4px; }\n.card.device.page .device-head:hover { background: transparent; }\n\n/* Stats: heating history, after the Hive app's */\n.history { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }\n/* Underlined tabs: receivers on Stats, Control · Schedule · History on a device page. */\n.history-tabs, .page-tabs { display: flex; border-bottom: 1px solid var(--divider-color); overflow-x: auto; scrollbar-width: none; }\n.history-tabs button, .page-tabs button { flex: 1 0 auto; border: 0; border-radius: 0; background: transparent; padding: 12px 16px; color: var(--secondary-text-color); border-bottom: 2px solid transparent; margin-bottom: -1px; }\n.history-tabs button.on, .page-tabs button.on { color: var(--hl-brand); border-bottom-color: var(--hl-brand); font-weight: 500; }\n.history-controls { display: flex; justify-content: space-between; gap: 12px; }\n.history-toggle { display: inline-flex; gap: 2px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }\n.history-toggle button { min-width: 44px; height: 40px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; font-weight: 600; color: var(--primary-text-color); }\n.history-toggle button.wide { min-width: 60px; }\n.history-toggle button.on, .history-toggle button.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; }\n.history-toggle .icon-wrap { --mdc-icon-size: 22px; }\n.history-date { display: flex; align-items: center; justify-content: space-between; }\n.history-date .round { width: 40px; height: 40px; }\n.history-range { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; background: color-mix(in srgb, var(--hl-brand) 10%, transparent); color: var(--hl-brand); font-weight: 500; }\n.history-range .icon-wrap { --mdc-icon-size: 18px; }\n.history-summary { display: flex; align-items: center; padding: 22px 12px; border-radius: 18px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }\n.history-summary > div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; }\n.history-summary b { font-size: 30px; font-weight: 500; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }\n.history-summary i { width: 1px; align-self: stretch; background: var(--divider-color); }\n.history-note { margin: -6px 0 0; text-align: center; }\n.history-empty { text-align: center; margin: 24px 0; }\n.history-rows { display: flex; flex-direction: column; gap: 6px; }\n.history-key { align-self: flex-end; display: inline-flex; align-items: center; gap: 4px; }\n.history-key .icon-wrap { --mdc-icon-size: 16px; }\n.history-row { display: grid; grid-template-columns: 64px 1fr auto; align-items: center; gap: 12px; min-height: 40px; }\n.history-day { font-size: 15px; color: var(--secondary-text-color); white-space: nowrap; }\n.history-day span { display: inline-block; min-width: 20px; margin-left: 4px; }\n.history-bar { display: flex; align-items: center; gap: 8px; min-width: 0; }\n.history-bar i { display: block; height: 14px; max-width: calc(100% - 64px); border-radius: 999px; background: var(--hl-brand); flex: none; }\n.history-value { font-size: 15px; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.history-temps { display: inline-flex; gap: 10px; padding: 4px 10px; border-radius: 10px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }\n.history-temps span { color: var(--primary-text-color); }\n.history-row.with-outdoor { grid-template-columns: 64px 1fr auto auto; }\n.history-key.with-outdoor { display: flex; justify-content: flex-end; gap: 16px; align-self: stretch; }\n.history-key span { display: inline-flex; align-items: center; gap: 4px; }\n.history-outdoor { min-width: 52px; text-align: right; font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; white-space: nowrap; }\n.history-hint { text-align: center; margin: 0; }\n.insights { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px 16px; border-radius: 18px; border: 1px solid var(--divider-color); }\n.insights-head { display: flex; align-items: center; gap: 12px; }\n.insight { display: flex; flex-direction: column; gap: 2px; padding-left: 52px; }\n.insight b { font-weight: 500; }\n.insight b.warn { color: var(--warning-color, #ffa600); }\n\n/* Settings: a menu of sub-menus, grouped rows like a phone's settings */\n.settings { display: flex; flex-direction: column; gap: 20px; width: 100%; max-width: 640px; margin: 0 auto; }\n.settings-head { display: flex; flex-direction: column; gap: 4px; margin: 0 4px; }\n.settings-head p { margin: 0; line-height: 1.45; }\n.settings-subpage { display: flex; flex-direction: column; gap: 14px; }\n.settings-subpage .page-head { align-items: flex-start; }\n.settings-subpage .page-title { min-width: 0; padding-top: 6px; }\n.settings-help { margin: 0; line-height: 1.45; }\n.settings-group { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: var(--hl-radius); background: var(--card-background-color); overflow: hidden; box-shadow: 0 1px 2px color-mix(in srgb, var(--primary-text-color) 4%, transparent); }\n.settings-row { display: flex; align-items: center; gap: 14px; padding: 14px 16px; min-height: 68px; flex-wrap: wrap; text-align: left; width: 100%; border: 0; border-radius: 0; background: transparent; justify-content: flex-start; transition: background .15s; }\n/* Dividers start after the icon tile, like a phone's settings. */\n.settings-group > * + * { position: relative; }\n.settings-group > * + *::before { content: \"\"; position: absolute; top: 0; left: 70px; right: 0; border-top: 1px solid var(--divider-color); }\n.settings-row.link:hover:not(:disabled) { background: var(--hl-soft); }\n.settings-row.link:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--primary-color); }\n.settings-row.add .device-icon { color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 12%, transparent); }\n.settings-row.add .settings-text > span:first-child { color: var(--hl-brand); font-weight: 500; }\n.settings-text { flex: 1 1 180px; display: flex; flex-direction: column; gap: 3px; min-width: 0; font-size: 15px; }\n.settings-text > span:first-child { font-weight: 500; }\n.settings-text .muted { line-height: 1.4; }\n.settings-row select { max-width: 240px; min-height: 40px; }\n.settings-row select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }\n.settings-chevron { color: var(--secondary-text-color); flex: none; }\n.settings-controls { display: flex; gap: 16px; flex-wrap: wrap; margin-left: auto; align-items: flex-end; }\n.adjust { display: flex; flex-direction: column; align-items: center; gap: 4px; }\n.adjust .stepper-value { min-width: 72px; text-align: center; }\n/* Heating cost at a glance: output, price, and what an hour of heating costs. */\n.settings-summary { display: flex; padding: 16px; gap: 12px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); }\n.settings-summary > div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; text-align: center; min-width: 0; }\n.settings-summary > div + div { border-left: 1px solid var(--divider-color); }\n.settings-summary b { font-size: 19px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; white-space: nowrap; }\n@media (max-width: 600px) {\n  .settings { gap: 16px; }\n  .settings-row { padding: 12px 14px; gap: 12px; }\n  .settings-group > * + *::before { left: 66px; }\n  .settings-controls { width: 100%; justify-content: flex-end; }\n  .settings-row select { flex: 1 1 100%; max-width: none; margin-left: 52px; }\n  .settings-summary { padding: 14px 8px; }\n  .settings-summary b { font-size: 16px; }\n  .valve-find-label { display: none; } .valve-find { width: 36px; height: 36px; padding: 0; }\n}\n.onboarding { max-width: 560px; gap: 14px; }\n.onboarding h2 { margin: 0; text-align: center; }\n.onboarding-body { display: flex; flex-direction: column; gap: 12px; }\n.onboarding-body p { margin: 0; line-height: 1.45; }\n.onboarding-dots { display: flex; justify-content: center; gap: 6px; }\n.onboarding-dots i { width: 8px; height: 8px; border-radius: 50%; background: var(--divider-color); }\n.onboarding-dots i.past { background: color-mix(in srgb, var(--hl-brand) 45%, transparent); }\n.onboarding-dots i.on { background: var(--hl-brand); width: 20px; border-radius: 4px; }\n.onboarding-actions { display: flex; gap: 10px; justify-content: flex-end; align-items: center; }\n.onboarding-actions .sheet-go { flex: 1; }\n.room-control { display: flex; flex-direction: column; gap: 14px; }\n.room-control .room-sensor-note { margin-top: 0; justify-content: flex-start; text-align: left; }\n.room-mode-note { margin: -4px 0 0; }\n.room-schedule-page { max-width: none; display: flex; flex-direction: column; gap: 12px; }\n.room-schedule-page .room-schedule-head { justify-content: flex-end; }\n.tidy-action { min-width: 0; height: 40px; padding: 0 18px; font-size: 15px; }\n.stepper .round { touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }\ncode { font-size: 12px; padding: 1px 5px; border-radius: 5px; background: var(--hl-soft); }\n\n@media (max-width: 600px) {\n  /* Room at the bottom for the tab bar (and the phone's home indicator). */\n  main { padding: 12px 8px calc(88px + env(safe-area-inset-bottom)); gap: 12px; }\n  .card { padding: 14px; }\n  .grid { grid-template-columns: 1fr; }\n  .device-grid { grid-template-columns: 1fr; }\n    .device-big { font-size: 46px; }\n  .sheet-backdrop { align-items: flex-end; padding: 0; }\n  .fab-wrap { right: 16px; bottom: calc(84px + env(safe-area-inset-bottom)); }\n  /* Above the bottom tab bar. */\n  .sched-save { bottom: calc(84px + env(safe-area-inset-bottom)); }\n  .sched.embedded .sched-save { bottom: 0; right: auto; }\n  .sheet { max-width: none; border-radius: 24px 24px 0 0; padding-bottom: calc(18px + env(safe-area-inset-bottom)); animation: hl-rise .2s ease-out; }\n  /* Phones: the tabs become a bar along the bottom, in thumb reach. */\n  .tabs { position: fixed; left: 0; right: 0; bottom: 0; z-index: 3; margin: 0; gap: 0; justify-content: space-around;\n    padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); overflow: visible;\n    background: var(--card-background-color); color: var(--primary-text-color); border-top: 1px solid var(--divider-color); }\n  .tabs button { flex: 1 1 0; flex-direction: column; gap: 2px; height: 54px; padding: 0; border-radius: 14px; font-size: 11.5px; letter-spacing: 0; opacity: .7; }\n  .tabs button:hover:not(:disabled) { background: transparent; }\n  .tabs button.on, .tabs button.on:hover:not(:disabled) { background: transparent; color: var(--hl-heat); opacity: 1; }\n  .tabs .icon-wrap { --mdc-icon-size: 22px; padding: 3px 16px; border-radius: 999px; transition: background .15s; }\n  .tabs button.on .icon-wrap { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); }\n}\n", 
// src/card.tsx
Cr = "/hive";
function wr(e) {
	history.pushState(null, "", `${Cr}?${new URLSearchParams(e)}`), window.dispatchEvent(new CustomEvent("location-changed"));
}
var Tr = "\n:host { background: none; height: 100%; }\nha-card { height: 100%; overflow: hidden; }\n.card.device { border: 0; border-radius: 0; background: none; }\n.card-note { padding: 16px; }\n";
function Er({ getHass: e, config: t }) {
	let [n, r] = f.useState(null), [i, a] = f.useState(null), [o, s] = f.useState(m), [c, l] = f.useState({}), [u, d] = f.useState(null), [g, _] = f.useState(""), v = t.room_id;
	f.useEffect(() => {
		e().callWS({ type: "hive_local/devices" }).then((e) => {
			r(e.devices), a(e.limits), e.access && s(e.access);
		}).catch((e) => _(E(e)));
		let t = [e().connection.subscribeMessage((e) => l(e.status), { type: "hive_local/subscribe" })];
		return v && t.push(e().connection.subscribeMessage((e) => d(e.rooms), { type: "hive_local/rooms/subscribe" })), () => {
			for (let e of t) e.then((e) => e()).catch(() => {});
		};
	}, [e, v]);
	let y = (e) => /* @__PURE__ */ p.jsx("div", {
		className: "card-note muted",
		children: e
	});
	if (g) return y(g);
	if (!n || v && !u) return y("Loading…");
	if (!n.length) return y("No Hive receivers yet. Add one under Settings → Devices & services.");
	let b = n.length > 1;
	if (v) {
		let t = u.find((e) => e.id === v);
		if (!t) return y("This room isn't in Hive Local any more. Pick another in the card's settings.");
		let r = c[t.receiver ?? n[0].entry_id]?.heat;
		return /* @__PURE__ */ p.jsx(h.Provider, {
			value: o,
			children: /* @__PURE__ */ p.jsx(he, {
				getHass: e,
				room: t,
				showReceiver: b,
				limits: i,
				defaultMinutes: r?.boost_minutes ?? 60,
				defaultTemp: r?.boost_temperature ?? 21,
				onOpen: () => wr({ room: t.id })
			})
		});
	}
	let x = t.entry_id ? n.find((e) => e.entry_id === t.entry_id) : n[0];
	if (!x) return y("This receiver isn't in Hive Local any more. Pick another in the card's settings.");
	let C = t.channel ?? x.channels[0];
	return x.channels.includes(C) ? /* @__PURE__ */ p.jsx(h.Provider, {
		value: o,
		children: /* @__PURE__ */ p.jsx(N, {
			getHass: e,
			device: x,
			channel: C,
			info: c[x.entry_id]?.[C],
			showDevice: b,
			limits: i,
			onOpen: () => wr({
				device: x.entry_id,
				channel: C
			})
		})
	}) : y(`${x.name} has no ${S[C].toLowerCase()}.`);
}
var r = class extends HTMLElement {
	_hass;
	_config;
	_root;
	set hass(e) {
		let t = !this._hass;
		this._hass = e, t && this._render();
	}
	setConfig(e) {
		this._config = e, this._render();
	}
	connectedCallback() {
		if (!this._root) {
			let e = this.shadowRoot ?? this.attachShadow({ mode: "open" }), t = document.createElement("style");
			t.textContent = Sr + Tr;
			let n = document.createElement("ha-card");
			e.append(t, n), this._root = d.createRoot(n);
		}
		this._render();
	}
	disconnectedCallback() {
		this._root?.unmount(), this._root = void 0, this.shadowRoot?.replaceChildren();
	}
	_render() {
		if (!this._root || !this._hass || !this._config) return;
		let e = this._config;
		this._root.render(/* @__PURE__ */ p.jsx(Er, {
			getHass: () => this._hass,
			config: e
		}, JSON.stringify(e)));
	}
}, ti = class extends HTMLElement {
	_hass;
	_config;
	_options = null;
	_form;
	set hass(e) {
		this._hass = e, this._form && (this._form.hass = e), this._options || this._load();
	}
	setConfig(e) {
		this._config = e, this._render();
	}
	async _load() {
		this._options = [];
		let e = this._hass;
		try {
			let { devices: t } = await e.callWS({ type: "hive_local/devices" }), n = await new Promise((t) => {
				let n = e.connection.subscribeMessage((e) => {
					t(e.rooms), n.then((e) => e()).catch(() => {});
				}, { type: "hive_local/rooms/subscribe" });
				n.catch(() => t([]));
			}), r = t.length > 1;
			this._options = [...t.flatMap((e) => e.channels.map((t) => ({
				value: `${e.entry_id}/${t}`,
				label: r ? `${e.name} · ${S[t]}` : S[t]
			}))), ...n.map((e) => ({
				value: `room/${e.id}`,
				label: e.name
			}))];
		} catch {}
		this._render();
	}
	_value() {
		let e = this._config;
		if (!e) return "";
		if (e.room_id) return `room/${e.room_id}`;
		let t = this._options?.find((e) => !e.value.startsWith("room/"))?.value.split("/")[0];
		return `${e.entry_id ?? t ?? ""}/${e.channel ?? "heat"}`;
	}
	_render() {
		this._config && this._options && (this._form || (this._form = document.createElement("ha-form"), this._form.computeLabel = () => "Show", this._form.addEventListener("value-changed", (e) => {
			e.stopPropagation();
			let [t, n] = String(e.detail.value.show ?? "").split("/"), r = t === "room" ? {
				type: this._config.type,
				room_id: n
			} : {
				type: this._config.type,
				entry_id: t,
				channel: n
			};
			this._config = r, this.dispatchEvent(new CustomEvent("config-changed", {
				detail: { config: r },
				bubbles: !0,
				composed: !0
			}));
		}), this.append(this._form)), this._form.hass = this._hass, this._form.schema = [{
			name: "show",
			required: !0,
			selector: { select: {
				mode: "dropdown",
				options: this._options
			} }
		}], this._form.data = { show: this._value() });
	}
};
customElements.get("hive-local-card-content") || customElements.define("hive-local-card-content", r), customElements.get("hive-local-card-editor") || customElements.define("hive-local-card-editor", ti);
// src/main.tsx
var ni = class extends HTMLElement {
	_hass;
	_narrow = !1;
	_root;
	set hass(e) {
		let t = !this._hass;
		this._hass = e, t && this._render();
	}
	set narrow(e) {
		e !== this._narrow && (this._narrow = e, this._render());
	}
	connectedCallback() {
		if (!this._root) {
			let e = this.shadowRoot ?? this.attachShadow({ mode: "open" }), t = document.createElement("style");
			t.textContent = Sr;
			let n = document.createElement("div");
			e.append(t, n), this._root = d.createRoot(n);
		}
		this._render();
	}
	disconnectedCallback() {
		this._root?.unmount(), this._root = void 0, this.shadowRoot?.replaceChildren();
	}
	_render() {
		this._root && this._hass && this._root.render(/* @__PURE__ */ p.jsx(xr, {
			getHass: () => this._hass,
			narrow: this._narrow,
			onToggleMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}))
		}));
	}
};
customElements.get("hive-local-panel") || customElements.define("hive-local-panel", ni);
