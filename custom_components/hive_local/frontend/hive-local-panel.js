// \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = /* @__PURE__ */ e(((e) => {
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
})), n = /* @__PURE__ */ e(((e, n) => {
	n.exports = t();
})), r = /* @__PURE__ */ e(((e) => {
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
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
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
	function ee(e) {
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
	}
	function A(e, r, i, a, o) {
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
				case d: return c = e._init, A(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + k(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(O, "$&/") + "/"), A(o, r, i, "", function(e) {
			return e;
		})) : o != null && (D(o) && (o = function(e, t) {
			return E(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(O, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + k(a, u), c += A(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + k(a, u++), c += A(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return A(ee(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function j(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return A(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function M(e) {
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
	var te = typeof reportError == "function" ? reportError : function(e) {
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
	function ne(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, te);
		} catch (e) {
			te(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function re(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ne(re.bind(null, e));
	}
	var ie = {
		map: j,
		forEach: function(e, t, n) {
			j(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return j(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return j(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!D(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ie, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = re, e.cache = function(e) {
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
			_init: M
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ne, e.unstable_useCacheRefresh = function() {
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
})), i = /* @__PURE__ */ e(((e, t) => {
	t.exports = r();
})), a = /* @__PURE__ */ e(((e) => {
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
})), o = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
})), s = /* @__PURE__ */ e(((e) => {
	var t = n(), r = i(), a = o();
	function s(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function c(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function l(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function u(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (c(e) !== e) throw Error(s(188));
	}
	function f(e) {
		var t = e.alternate;
		if (!t) {
			if ((t = c(e)) === null) throw Error(s(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if ((r = i.return) !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return d(i), e;
					if (a === r) return d(i), t;
					a = a.sibling;
				}
				throw Error(s(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var o = !1, l = i.child; l;) {
					if (l === n) {
						o = !0, n = i, r = a;
						break;
					}
					if (l === r) {
						o = !0, r = i, n = a;
						break;
					}
					l = l.sibling;
				}
				if (!o) {
					for (l = a.child; l;) {
						if (l === n) {
							o = !0, n = a, r = i;
							break;
						}
						if (l === r) {
							o = !0, r = a, n = i;
							break;
						}
						l = l.sibling;
					}
					if (!o) throw Error(s(189));
				}
			}
			if (n.alternate !== r) throw Error(s(190));
		}
		if (n.tag !== 3) throw Error(s(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = p(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function m(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && m(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function g(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function _(e) {
		var t = [null, null], n = h(e);
		return n === null || v(t, e, n.child, { foundSelf: !1 }), t;
	}
	function v(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && v(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function y(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(s(559));
		}
	}
	var b = null, x = null;
	function S(e, t, n) {
		return e === n || e === t && (b = e, !0);
	}
	function C(e, t, n) {
		return e === n ? (x = e, !1) : e === t && (x !== null && (b = e), !0);
	}
	function w(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function T(e, t, n) {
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
	var E = Object.assign, D = Symbol.for("react.element"), O = Symbol.for("react.transitional.element"), k = Symbol.for("react.portal"), ee = Symbol.for("react.fragment"), A = Symbol.for("react.strict_mode"), j = Symbol.for("react.profiler"), M = Symbol.for("react.consumer"), te = Symbol.for("react.context"), ne = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), ie = Symbol.for("react.suspense_list"), ae = Symbol.for("react.memo"), oe = Symbol.for("react.lazy"), se = Symbol.for("react.activity"), ce = Symbol.for("react.legacy_hidden"), le = Symbol.for("react.memo_cache_sentinel"), ue = Symbol.for("react.view_transition"), de = Symbol.for("react.recoverable"), fe = Symbol.iterator;
	function pe(e) {
		return typeof e != "object" || !e ? null : typeof (e = fe && e[fe] || e["@@iterator"]) == "function" ? e : null;
	}
	var me = Symbol.for("react.client.reference");
	function he(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === me ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ee: return "Fragment";
			case j: return "Profiler";
			case A: return "StrictMode";
			case re: return "Suspense";
			case ie: return "SuspenseList";
			case se: return "Activity";
			case ue: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case k: return "Portal";
			case te: return e.displayName || "Context";
			case M: return (e._context.displayName || "Context") + ".Consumer";
			case ne:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case ae: return (t = e.displayName || null) === null ? he(e.type) || "Memo" : t;
			case oe:
				t = e._payload, e = e._init;
				try {
					return he(e(t));
				} catch {}
		}
		return null;
	}
	var ge = Array.isArray, N = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _e = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ve = [], F = -1;
	function ye(e) {
		return { current: e };
	}
	function I(e) {
		0 > F || (e.current = ve[F], ve[F] = null, F--);
	}
	function L(e, t) {
		F++, ve[F] = e.current, e.current = t;
	}
	var be = ye(null), xe = ye(null), Se = ye(null), Ce = ye(null);
	function we(e, t) {
		switch (L(Se, t), L(xe, e), L(be, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? ib(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = ib(t), e = ab(t, e);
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
		I(be), L(be, e);
	}
	function Te() {
		I(be), I(xe), I(Se);
	}
	function Ee(e) {
		var t = e.memoizedState;
		t !== null && (_5._currentValue = t.memoizedState, L(Ce, e)), t = be.current;
		var n = ab(t, e.type);
		t !== n && (L(xe, e), L(be, n));
	}
	function et(e) {
		xe.current === e && (I(be), I(xe)), Ce.current === e && (I(Ce), _5._currentValue = _e);
	}
	var tt, nt;
	function rt(e) {
		if (tt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			tt = t && t[1] || "", nt = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + tt + e + nt;
	}
	var it = !1;
	function at(e, t) {
		if (!e || it) return "";
		it = !0;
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
			it = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? rt(n) : "";
	}
	function ot(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return rt(e.type);
			case 16: return rt("Lazy");
			case 13: return e.child !== t && t !== null ? rt("Suspense Fallback") : rt("Suspense");
			case 19: return rt("SuspenseList");
			case 0:
			case 15: return at(e.type, !1);
			case 11: return at(e.type.render, !1);
			case 1: return at(e.type, !0);
			case 31: return rt("Activity");
			case 30: return rt("ViewTransition");
			default: return "";
		}
	}
	function st(e) {
		try {
			var t = "", n = null;
			do
				t += ot(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ct = Object.prototype.hasOwnProperty, lt = t.unstable_scheduleCallback, ut = t.unstable_cancelCallback, dt = t.unstable_shouldYield, ft = t.unstable_requestPaint, pt = t.unstable_now, mt = t.unstable_getCurrentPriorityLevel, ht = t.unstable_ImmediatePriority, gt = t.unstable_UserBlockingPriority, _t = t.unstable_NormalPriority, vt = t.unstable_LowPriority, yt = t.unstable_IdlePriority, bt = t.log, xt = t.unstable_setDisableYieldValue, St = null, Ct = null;
	function wt(e) {
		if (typeof bt == "function" && xt(e), Ct && typeof Ct.setStrictMode == "function") try {
			Ct.setStrictMode(St, e);
		} catch {}
	}
	var Tt = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (Et(e) / en | 0) | 0;
	}, Et = Math.log, en = Math.LN2, tn = 256, nn = 262144, rn = 4194304;
	function an(e) {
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
	function on(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = an(n)) : i = an(o) : i = an(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = an(n)) : i = an(o) : i = an(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function sn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function cn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Tt(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ln(e, t) {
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
	function un() {
		var e = rn;
		return !((rn <<= 1) & 62914560) && (rn = 4194304), e;
	}
	function dn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function fn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function pn(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Tt(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && mn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function mn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Tt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function hn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Tt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function gn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : _n(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function _n(e) {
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
	function vn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function yn() {
		var e = P.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : a7(e.type) : e;
	}
	function bn(e, t) {
		var n = P.p;
		try {
			return P.p = e, t();
		} finally {
			P.p = n;
		}
	}
	var xn = Math.random().toString(36).slice(2), Sn = "__reactFiber$" + xn, Cn = "__reactProps$" + xn, wn = "__reactContainer$" + xn, Tn = "__reactEvents$" + xn, En = "__reactListeners$" + xn, er = "__reactHandles$" + xn, tr = "__reactResources$" + xn, nr = "__reactMarker$" + xn, rr = "__reactLoad$" + xn;
	function ir(e) {
		delete e[Sn], delete e[Cn], delete e[En], delete e[er];
	}
	function ar(e) {
		var t;
		if (t = e[Sn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[wn] || n[Sn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ax(e); e !== null;) {
					if (n = e[Sn]) return n;
					e = ax(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function or(e) {
		if (e = e[Sn] || e[wn]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function sr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(s(33));
	}
	function cr(e) {
		var t = e[tr];
		return t ||= e[tr] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function lr(e) {
		e[nr] = !0;
	}
	function ur(e) {
		e[rr] = void 0;
	}
	var dr = /* @__PURE__ */ new Set(), fr = {};
	function pr(e, t) {
		mr(e, t), mr(e + "Capture", t);
	}
	function mr(e, t) {
		for (fr[e] = t, e = 0; e < t.length; e++) dr.add(t[e]);
	}
	var hr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), gr = {}, _r = {};
	function vr(e) {
		return ct.call(_r, e) ? !0 : ct.call(gr, e) ? !1 : hr.test(e) ? _r[e] = !0 : (gr[e] = !0, !1);
	}
	var R = !1;
	function yr() {
		var e = R;
		return R = !1, e;
	}
	function br(e, t, n) {
		if (vr(t)) {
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
	function xr(e, t, n) {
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
	function Sr(e, t, n, r) {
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
	function Cr(e) {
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
	function wr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Tr(e, t, n) {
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
	}
	function Er(e) {
		if (!e._valueTracker) {
			var t = wr(e) ? "checked" : "value";
			e._valueTracker = Tr(e, t, "" + e[t]);
		}
	}
	function ei(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = wr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var ti = /[\n"\\]/g;
	function ni(e) {
		return e.replace(ti, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function ri(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Cr(t)) : e.value !== "" + Cr(t) && (e.value = "" + Cr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ai(e, Cr(n)) : o === "number" && e.value == t ? ai(e, Cr(e.value)) : ai(e, Cr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Cr(s) : e.removeAttribute("name");
	}
	function ii(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Er(e);
				return;
			}
			n = n == null ? "" : "" + Cr(n), t = t == null ? n : "" + Cr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Er(e);
	}
	function ai(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function oi(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Cr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function si(e, t, n) {
		t != null && ((t = "" + Cr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Cr(n);
	}
	function ci(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(s(92));
				if (ge(r)) {
					if (1 < r.length) throw Error(s(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = Cr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), Er(e);
	}
	function li(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var ui = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function di(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || ui.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function fi(e, t, n) {
		if (t != null && typeof t != "object") throw Error(s(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", R = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (di(e, i, r), R = !0);
		} else for (var a in t) t.hasOwnProperty(a) && di(e, a, t[a]);
	}
	function pi(e) {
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
	var mi = /* @__PURE__ */ new Map([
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
	]), hi = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function gi(e) {
		return hi.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function _i() {}
	var vi = null;
	function yi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var bi = null, xi = null;
	function Si(e) {
		var t = or(e);
		if (t && (e = t.stateNode)) {
			var n = e[Cn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (ri(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + ni("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[Cn] || null;
								if (!i) throw Error(s(90));
								ri(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && ei(r);
					}
					break;
				case "textarea":
					si(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && oi(e, !!n.multiple, t, !1);
			}
		}
	}
	var Ci = !1;
	function wi(e, t, n) {
		if (Ci) return e(t, n);
		Ci = !0;
		try {
			return e(t);
		} finally {
			if (Ci = !1, (bi !== null || xi !== null) && (l4(), bi && (t = bi, e = xi, xi = bi = null, Si(t), e))) for (t = 0; t < e.length; t++) Si(e[t]);
		}
	}
	function Ti(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Cn] || null;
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
		if (n && typeof n != "function") throw Error(s(231, t, typeof n));
		return n;
	}
	var Ei = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, ea = !1;
	if (Ei) try {
		var ta = {};
		Object.defineProperty(ta, "passive", { get: function() {
			ea = !0;
		} }), window.addEventListener("test", ta, ta), window.removeEventListener("test", ta, ta);
	} catch {
		ea = !1;
	}
	var na = null, ra = null, ia = null;
	function aa() {
		if (ia) return ia;
		var e, t = ra, n = t.length, r, i = "value" in na ? na.value : na.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ia = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function oa(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function sa() {
		return !0;
	}
	function ca() {
		return !1;
	}
	function la(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? sa : ca, this.isPropagationStopped = ca, this;
		}
		return E(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = sa);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = sa);
			},
			persist: function() {},
			isPersistent: sa
		}), t;
	}
	var ua = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, da = la(ua), fa = E({}, ua, {
		view: 0,
		detail: 0
	}), pa = la(fa), ma, ha, ga, _a = E({}, fa, {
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
		getModifierState: to,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ga && (ga && e.type === "mousemove" ? (ma = e.screenX - ga.screenX, ha = e.screenY - ga.screenY) : ha = ma = 0, ga = e), ma);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : ha;
		}
	}), va = la(_a), ya = la(E({}, _a, { dataTransfer: 0 })), ba = la(E({}, fa, { relatedTarget: 0 })), xa = la(E({}, ua, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Sa = la(E({}, ua, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Ca = la(E({}, ua, { data: 0 })), wa = {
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
	}, Ta = {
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
	}, Ea = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function eo(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Ea[e]) ? !!t[e] : !1;
	}
	function to() {
		return eo;
	}
	var no = la(E({}, fa, {
		key: function(e) {
			if (e.key) {
				var t = wa[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = oa(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? Ta[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: to,
		charCode: function(e) {
			return e.type === "keypress" ? oa(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? oa(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), ro = la(E({}, _a, {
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
	})), io = la(E({}, ua, { submitter: 0 })), ao = la(E({}, fa, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: to
	})), oo = la(E({}, ua, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), so = la(E({}, _a, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), co = la(E({}, ua, {
		newState: 0,
		oldState: 0,
		source: 0
	})), lo = [
		9,
		13,
		27,
		32
	], uo = Ei && "CompositionEvent" in window, fo = null;
	Ei && "documentMode" in document && (fo = document.documentMode);
	var po = Ei && "TextEvent" in window && !fo, mo = Ei && (!uo || fo && 8 < fo && 11 >= fo), ho = " ", go = !1;
	function _o(e, t) {
		switch (e) {
			case "keyup": return lo.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function vo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var yo = !1;
	function bo(e, t) {
		switch (e) {
			case "compositionend": return vo(t);
			case "keypress": return t.which === 32 ? (go = !0, ho) : null;
			case "textInput": return (e = t.data) === ho && go ? null : e;
			default: return null;
		}
	}
	function xo(e, t) {
		if (yo) return e === "compositionend" || !uo && _o(e, t) ? (e = aa(), ia = ra = na = null, yo = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return mo && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var So = {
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
	function Co(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!So[e.type] : t === "textarea";
	}
	function wo(e, t, n, r) {
		bi ? xi ? xi.push(r) : xi = [r] : bi = r, t = h6(t, "onChange"), 0 < t.length && (n = new da("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var To = null, Eo = null;
	function es(e) {
		c6(e, 0);
	}
	function ts(e) {
		if (ei(sr(e))) return e;
	}
	function ns(e, t) {
		if (e === "change") return t;
	}
	var rs = !1;
	if (Ei) {
		var is;
		if (Ei) {
			var as = "oninput" in document;
			if (!as) {
				var os = document.createElement("div");
				os.setAttribute("oninput", "return;"), as = typeof os.oninput == "function";
			}
			is = as;
		} else is = !1;
		rs = is && (!document.documentMode || 9 < document.documentMode);
	}
	function ss() {
		To && (To.detachEvent("onpropertychange", cs), Eo = To = null);
	}
	function cs(e) {
		if (e.propertyName === "value" && ts(Eo)) {
			var t = [];
			wo(t, Eo, e, yi(e)), wi(es, t);
		}
	}
	function ls(e, t, n) {
		e === "focusin" ? (ss(), To = t, Eo = n, To.attachEvent("onpropertychange", cs)) : e === "focusout" && ss();
	}
	function us(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ts(Eo);
	}
	function ds(e, t) {
		if (e === "click") return ts(t);
	}
	function fs(e, t) {
		if (e === "input" || e === "change") return ts(t);
	}
	var ps = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ms(e, t) {
		if (ps(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!ct.call(t, i) || !ps(e[i], t[i])) return !1;
		}
		return !0;
	}
	function hs(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function gs(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function _s(e, t) {
		var n = gs(e);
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
			n = gs(n);
		}
	}
	function vs(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ys(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = hs(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = hs(e.document);
		}
		return t;
	}
	function bs(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var xs = Ei && "documentMode" in document && 11 >= document.documentMode, Ss = null, Cs = null, ws = null, Ts = !1;
	function Es(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Ts || Ss == null || Ss !== hs(r) || (r = Ss, "selectionStart" in r && bs(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ws && ms(ws, r) || (ws = r, r = h6(Cs, "onSelect"), 0 < r.length && (t = new da("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Ss)));
	}
	function ec(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var tc = {
		animationend: ec("Animation", "AnimationEnd"),
		animationiteration: ec("Animation", "AnimationIteration"),
		animationstart: ec("Animation", "AnimationStart"),
		transitionrun: ec("Transition", "TransitionRun"),
		transitionstart: ec("Transition", "TransitionStart"),
		transitioncancel: ec("Transition", "TransitionCancel"),
		transitionend: ec("Transition", "TransitionEnd")
	}, nc = {}, rc = {};
	Ei && (rc = document.createElement("div").style, "AnimationEvent" in window || (delete tc.animationend.animation, delete tc.animationiteration.animation, delete tc.animationstart.animation), "TransitionEvent" in window || delete tc.transitionend.transition);
	function ic(e) {
		if (nc[e]) return nc[e];
		if (!tc[e]) return e;
		var t = tc[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in rc) return nc[e] = t[n];
		return e;
	}
	var ac = ic("animationend"), oc = ic("animationiteration"), sc = ic("animationstart"), cc = ic("transitionrun"), lc = ic("transitionstart"), uc = ic("transitioncancel"), dc = ic("transitionend"), fc = /* @__PURE__ */ new Map(), pc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	pc.push("scrollEnd");
	function mc(e, t) {
		fc.set(e, t), pr(t, [e]);
	}
	var hc = 0;
	function gc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = _2.identifierPrefix;
		var n = hc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function _c(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = T2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function vc(e, t) {
		return e = _c(e), (t = _c(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var yc = typeof reportError == "function" ? reportError : function(e) {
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
	}, bc = [], xc = 0, Sc = 0;
	function Cc() {
		for (var e = xc, t = Sc = xc = 0; t < e;) {
			var n = bc[t];
			bc[t++] = null;
			var r = bc[t];
			bc[t++] = null;
			var i = bc[t];
			bc[t++] = null;
			var a = bc[t];
			if (bc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && el(n, i, a);
		}
	}
	function wc(e, t, n, r) {
		bc[xc++] = e, bc[xc++] = t, bc[xc++] = n, bc[xc++] = r, Sc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function Tc(e, t, n, r) {
		return wc(e, t, n, r), tl(e);
	}
	function Ec(e, t) {
		return wc(e, null, null, t), tl(e);
	}
	function el(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Tt(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function tl(e) {
		if (50 < E2) throw E2 = 0, e4 = null, Error(s(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var nl = {};
	function rl(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function il(e, t, n, r) {
		return new rl(e, t, n, r);
	}
	function al(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function ol(e, t) {
		var n = e.alternate;
		return n === null ? (n = il(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function sl(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function cl(e, t, n, r, i, a) {
		var o = 0;
		if (typeof (r = e) == "function") al(r) && (o = 1);
		else if (typeof r == "string") o = r5(e, n, be.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case se: return e = il(31, n, t, i), e.elementType = se, e.lanes = a, e;
			case ee: return ll(n.children, i, a, t);
			case A:
				o = 8, i |= 24;
				break;
			case j: return e = il(12, n, t, i | 2), e.elementType = j, e.lanes = a, e;
			case re: return e = il(13, n, t, i), e.elementType = re, e.lanes = a, e;
			case ie: return e = il(19, n, t, i), e.elementType = ie, e.lanes = a, e;
			case ce:
			case ue: return e = i | 32, e = il(30, n, t, e), e.elementType = ue, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case te:
						o = 10;
						break e;
					case M:
						o = 9;
						break e;
					case ne:
						o = 11;
						break e;
					case ae:
						o = 14;
						break e;
					case oe:
						o = 16, r = null;
						break e;
				}
				o = 29, n = Error(s(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = il(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function ll(e, t, n, r) {
		return e = il(7, e, r, t), e.lanes = n, e;
	}
	function ul(e, t, n) {
		return e = il(6, e, null, t), e.lanes = n, e;
	}
	function dl(e) {
		var t = il(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function fl(e, t, n) {
		return t = il(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var pl = /* @__PURE__ */ new WeakMap();
	function ml(e, t) {
		if (typeof e == "object" && e) {
			var n = pl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: st(t)
			}, pl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: st(t)
		};
	}
	var hl = [], gl = 0, _l = null, vl = 0, yl = [], bl = 0, xl = null, Sl = 1, Cl = "";
	function wl(e, t) {
		hl[gl++] = vl, hl[gl++] = _l, _l = e, vl = t;
	}
	function Tl(e, t, n) {
		yl[bl++] = Sl, yl[bl++] = Cl, yl[bl++] = xl, xl = e;
		var r = Sl;
		e = Cl;
		var i = 32 - Tt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Tt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Sl = 1 << 32 - Tt(t) + i | n << i | r, Cl = a + e;
		} else Sl = 1 << a | n << i | r, Cl = e;
	}
	function El(e) {
		e.return !== null && (wl(e, 1), Tl(e, 1, 0));
	}
	function eu(e) {
		for (; e === _l;) _l = hl[--gl], hl[gl] = null, vl = hl[--gl], hl[gl] = null;
		for (; e === xl;) xl = yl[--bl], yl[bl] = null, Cl = yl[--bl], yl[bl] = null, Sl = yl[--bl], yl[bl] = null;
	}
	function tu(e, t) {
		yl[bl++] = Sl, yl[bl++] = Cl, yl[bl++] = xl, Sl = t.id, Cl = t.overflow, xl = e;
	}
	var nu = null, z = null, B = !1, ru = null, iu = !1, au = Error(s(519));
	function ou(e) {
		throw fu(ml(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), au;
	}
	function su(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Sn] = e, t[Cn] = r, n) {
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
				for (n = 0; n < o6.length; n++) Q(o6[n], t);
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
				Q("invalid", t), ii(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), ci(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || x6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = _i), t = !0) : t = !1, t || ou(e, !0);
	}
	function cu(e) {
		for (nu = e.return; nu;) switch (nu.tag) {
			case 5:
			case 31:
			case 13:
				iu = !1;
				return;
			case 27:
			case 3:
				iu = !0;
				return;
			default: nu = nu.return;
		}
	}
	function lu(e) {
		if (e !== nu) return !1;
		if (!B) return cu(e), B = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || sb(e.type, e.memoizedProps)), n = !n), n && z && ou(e), cu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(s(317));
			z = ix(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(s(317));
			z = ix(e);
		} else t === 27 ? (t = z, hb(e.type) ? (e = rx, rx = null, z = e) : z = t) : z = nu ? nx(e.stateNode.nextSibling) : null;
		return !0;
	}
	function uu() {
		z = nu = null, B = !1;
	}
	function du() {
		var e = ru;
		return e !== null && (l2 === null ? l2 = e : l2.push.apply(l2, e), ru = null), e;
	}
	function fu(e) {
		ru === null ? ru = [e] : ru.push(e);
	}
	var pu = ye(null), mu = null, hu = null;
	function gu(e, t, n) {
		L(pu, t._currentValue), t._currentValue = n;
	}
	function _u(e) {
		e._currentValue = pu.current, I(pu);
	}
	function vu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function yu(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, (c = a.alternate) !== null && (c.lanes |= n), vu(a.return, n, e), r || (o = null);
						break e;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if ((o = i.return) === null) throw Error(s(341));
				o.lanes |= n, (a = o.alternate) !== null && (a.lanes |= n), vu(o, n, e), o = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, (o = i.alternate) !== null && (o.lanes |= n), vu(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if ((i = o.sibling) !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function bu(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(s(387));
				if ((o = o.memoizedProps) !== null) {
					var c = i.type;
					ps(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === Ce.current) {
				if ((o = i.alternate) === null) throw Error(s(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [_5] : e.push(_5));
			}
			i = i.return;
		}
		return e !== null && yu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function xu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!ps(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Su(e) {
		mu = e, hu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function Cu(e) {
		return Tu(mu, e);
	}
	function wu(e, t) {
		return mu === null && Su(e), Tu(e, t);
	}
	function Tu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, hu === null) {
			if (e === null) throw Error(s(308));
			hu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else hu = hu.next = t;
		return n;
	}
	var Eu = typeof AbortController < "u" ? AbortController : function() {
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
	}, ed = t.unstable_scheduleCallback, td = t.unstable_NormalPriority, nd = {
		$$typeof: te,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function rd() {
		return {
			controller: new Eu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function id(e) {
		e.refCount--, e.refCount === 0 && ed(td, function() {
			e.controller.abort();
		});
	}
	function ad(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var od = null, sd = null, cd = 0, ld = 0, ud = null;
	function dd(e, t) {
		if (sd === null) {
			var n = sd = [];
			cd = 0, ld = t6(), ud = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return cd++, t.then(fd, fd), t;
	}
	function fd() {
		if (--cd === 0 && (od = null, sd !== null)) {
			ud !== null && (ud.status = "fulfilled");
			var e = sd;
			sd = null, ld = 0, ud = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function pd(e, t) {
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
	var md = N.S;
	N.S = function(e, t) {
		if (f2 = pt(), typeof t == "object" && t && typeof t.then == "function" && dd(e, t), od !== null) for (var n = h3; n !== null;) ad(n, od), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = h3; r !== null;) ad(r, n), r = r.next;
			if (ld !== 0) {
				(r = od) === null && (r = od = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		md !== null && md(e, t);
	};
	var hd = ye(null);
	function gd() {
		var e = hd.current;
		return e === null ? q.pooledCache : e;
	}
	function _d(e, t) {
		t === null ? L(hd, hd.current) : L(hd, t.pool);
	}
	function vd() {
		var e = gd();
		return e === null ? null : {
			parent: nd._currentValue,
			pool: e
		};
	}
	var yd = Error(s(460)), bd = Error(s(474)), xd = Error(s(542)), Sd = { then: function() {} };
	function Cd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function wd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(_i, _i), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, tf(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
			default:
				if (typeof t.status == "string") t.then(_i, _i);
				else {
					if ((e = q) !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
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
					case "rejected": throw e = t.reason, tf(e), e;
				}
				throw Ed = t, yd;
		}
	}
	function Td(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Ed = e, yd) : e;
		}
	}
	var Ed = null;
	function ef() {
		if (Ed === null) throw Error(s(459));
		var e = Ed;
		return Ed = null, e;
	}
	function tf(e) {
		if (e === yd || e === xd) throw Error(s(483));
	}
	var nf = null, rf = 0;
	function af(e) {
		var t = rf;
		return rf += 1, nf === null && (nf = []), wd(nf, e, t);
	}
	function of(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function sf(e, t) {
		throw t.$$typeof === D ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function cf(e) {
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
			return e = ol(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = ul(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === ee ? (e = d(e, t, n.props.children, r, n.key), of(e, n), e) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === oe && Td(a) === t.type) ? (t = i(t, n.props), of(t, n), t.return = e, t) : (t = cl(n.type, n.key, n.props, null, e.mode, r), of(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = fl(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = ll(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ul("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case O: return n = cl(t.type, t.key, t.props, null, e.mode, n), of(n, t), n.return = e, n;
					case k: return t = fl(t, e.mode, n), t.return = e, t;
					case oe: return t = Td(t), f(e, t, n);
				}
				if (ge(t) || pe(t)) return t = ll(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, af(t), n);
				if (t.$$typeof === te) return f(e, wu(e, t), n);
				sf(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case O: return n.key === i ? l(e, t, n, r) : null;
					case k: return n.key === i ? u(e, t, n, r) : null;
					case oe: return n = Td(n), p(e, t, n, r);
				}
				if (ge(n) || pe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, af(n), r);
				if (n.$$typeof === te) return p(e, t, wu(e, n), r);
				sf(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case O: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case k: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case oe: return r = Td(r), m(e, t, n, r, i);
				}
				if (ge(r) || pe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, af(r), i);
				if (r.$$typeof === te) return m(e, t, n, wu(t, r), i);
				sf(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), B && wl(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return B && wl(i, h), l;
			}
			for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), B && wl(i, h), l;
		}
		function g(i, o, c, l) {
			if (c == null) throw Error(s(151));
			for (var u = null, d = null, h = o, g = o = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), B && wl(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) (v = f(i, v.value, l)) !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return B && wl(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, i, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), B && wl(i, g), u;
		}
		function _(e, r, a, c) {
			if (typeof a == "object" && a && a.type === ee && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
				switch (a.$$typeof) {
					case O:
						e: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if ((l = a.type) === ee) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, a.props.children), of(c, a), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === oe && Td(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), of(c, a), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							a.type === ee ? (c = ll(a.props.children, e.mode, c, a.key), of(c, a), c.return = e, e = c) : (c = cl(a.type, a.key, a.props, null, e.mode, c), of(c, a), c.return = e, e = c);
						}
						return o(e);
					case k:
						e: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = fl(a, e.mode, c), c.return = e, e = c;
						}
						return o(e);
					case oe: return a = Td(a), _(e, r, a, c);
				}
				if (ge(a)) return h(e, r, a, c);
				if (pe(a)) {
					if (typeof (l = pe(a)) != "function") throw Error(s(150));
					return a = l.call(a), g(e, r, a, c);
				}
				if (typeof a.then == "function") return _(e, r, af(a), c);
				if (a.$$typeof === te) return _(e, r, wu(e, a), c);
				sf(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = ul(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				rf = 0;
				var i = _(e, t, n, r);
				return nf = null, i;
			} catch (t) {
				if (t === yd || t === xd) throw t;
				var a = il(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var lf = cf(!0), uf = cf(!1), df = !1;
	function ff(e) {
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
	function pf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function mf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function hf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = tl(e), el(e, null, n), t;
		}
		return wc(e, r, t, n), tl(e);
	}
	function gf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
		}
	}
	function _f(e, t) {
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
	var vf = !1;
	function yf() {
		if (vf) {
			var e = ud;
			if (e !== null) throw e;
		}
	}
	function bf(e, t, n, r) {
		vf = !1;
		var i = e.updateQueue;
		df = !1;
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
					f !== 0 && f === ld && (vf = !0), u !== null && (u = u.next = {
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
								d = E({}, d, f);
								break e;
							case 2: df = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), r2 |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function xf(e, t) {
		if (typeof e != "function") throw Error(s(191, e));
		e.call(t);
	}
	function Sf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) xf(n[e], t);
	}
	var Cf = ye(null), wf = ye(0);
	function Tf(e, t) {
		e = t2, L(wf, e), L(Cf, t), t2 = e | t.baseLanes;
	}
	function Ef() {
		L(wf, t2), L(Cf, Cf.current);
	}
	function ep() {
		t2 = wf.current, I(Cf), I(wf);
	}
	var tp = ye(null), np = null;
	function rp(e) {
		var t = e.alternate;
		L(cp, cp.current & 1), L(tp, e), np === null && (t === null || Cf.current !== null || t.memoizedState !== null) && (np = e);
	}
	function ip(e) {
		L(cp, cp.current), L(tp, e), np === null && (np = e);
	}
	function ap(e) {
		e.tag === 22 ? (L(cp, cp.current), L(tp, e), np === null && (np = e)) : op();
	}
	function op() {
		L(cp, cp.current), L(tp, tp.current);
	}
	function sp(e) {
		I(tp), np === e && (np = null), I(cp);
	}
	var cp = ye(0);
	function lp(e, t) {
		L(tp, tp.current), L(cp, t);
	}
	function up(e) {
		I(cp), I(tp), np === e && (np = null);
	}
	function dp(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || E8(n) || ex(n))) return t;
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
	var fp = 0, V = null, H = null, pp = null, mp = !1, hp = !1, gp = !1, _p = 0, vp = 0, yp = null, bp = 0;
	function xp() {
		throw Error(s(321));
	}
	function Sp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!ps(e[n], t[n])) return !1;
		return !0;
	}
	function Cp(e, t, n, r, i, a) {
		return fp = a, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? pg : mg, gp = !1, a = n(r, i), gp = !1, hp && (a = Tp(t, n, r, i)), wp(e), a;
	}
	function wp(e) {
		N.H = fg;
		var t = H !== null && H.next !== null;
		if (fp = 0, pp = H = V = null, mp = !1, vp = 0, yp = null, t) throw Error(s(300));
		e === null || i_ || (e = e.dependencies) !== null && xu(e) && (i_ = !0);
	}
	function Tp(e, t, n, r) {
		V = e;
		var i = 0;
		do {
			if (hp && (yp = null), vp = 0, hp = !1, 25 <= i) throw Error(s(301));
			if (i += 1, pp = H = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			N.H = hg, a = t(n, r);
		} while (hp);
		return a;
	}
	function Ep() {
		var e = N.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? om(t) : t, e = e.useState()[0], (H === null ? null : H.memoizedState) !== e && (V.flags |= 1024), t;
	}
	function em() {
		var e = _p !== 0;
		return _p = 0, e;
	}
	function tm(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function nm(e) {
		if (mp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			mp = !1;
		}
		fp = 0, pp = H = V = null, hp = !1, vp = _p = 0, yp = null;
	}
	function rm() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return pp === null ? V.memoizedState = pp = e : pp = pp.next = e, pp;
	}
	function im() {
		if (H === null) {
			var e = V.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = H.next;
		var t = pp === null ? V.memoizedState : pp.next;
		if (t !== null) pp = t, H = e;
		else {
			if (e === null) throw V.alternate === null ? Error(s(467)) : Error(s(310));
			H = e, e = {
				memoizedState: H.memoizedState,
				baseState: H.baseState,
				baseQueue: H.baseQueue,
				queue: H.queue,
				next: null
			}, pp === null ? V.memoizedState = pp = e : pp = pp.next = e;
		}
		return pp;
	}
	function am() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function om(e) {
		var t = vp;
		return vp += 1, yp === null && (yp = []), e = wd(yp, e, t), t = V, (pp === null ? t.memoizedState : pp.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? pg : mg), e;
	}
	function sm(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return om(e);
			if (e.$$typeof === de) return;
			if (e.$$typeof === te) return Cu(e);
		}
		throw Error(s(438, String(e)));
	}
	function cm(e) {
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
		}, n === null && (n = am(), V.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = le;
		return t.index++, n;
	}
	function lm(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function um(e) {
		return dm(im(), H, e);
	}
	function dm(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(s(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (fp & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ld && (d = !0);
					else if ((fp & p) === p) {
						u = u.next, p === ld && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, o = a) : l = l.next = f, V.lanes |= p, r2 |= p;
					f = u.action, gp && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, o = a) : l = l.next = p, V.lanes |= f, r2 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = c, !ps(a, e.memoizedState) && (i_ = !0, d && (n = ud) !== null)) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function fm(e) {
		var t = im(), n = t.queue;
		if (n === null) throw Error(s(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			ps(a, t.memoizedState) || (i_ = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function pm(e, t, n) {
		var r = V, i = im(), a = B;
		if (a) {
			if (n === void 0) throw Error(s(407));
			n = n();
		} else n = t();
		var o = !ps((H || i).memoizedState, n);
		if (o && (i.memoizedState = n, i_ = !0), i = i.queue, dh(gm.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || pp !== null && !!(pp.memoizedState.tag & 1), oh(e ? 9 : 8, { destroy: void 0 }, hm.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(s(349));
			a || fp & 127 || mm(r, t, n);
		}
		return n;
	}
	function mm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = V.updateQueue) === null ? (t = am(), V.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function hm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, _m(t) && vm(e);
	}
	function gm(e, t, n) {
		return n(function() {
			_m(t) && vm(e);
		});
	}
	function _m(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !ps(e, n);
		} catch {
			return !0;
		}
	}
	function vm(e) {
		var t = Ec(e, 2);
		t !== null && i4(t, e, 2);
	}
	function ym(e) {
		var t = rm();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), gp) {
				wt(!0);
				try {
					n();
				} finally {
					wt(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: lm,
			lastRenderedState: e
		}, t;
	}
	function bm(e, t, n, r) {
		return e.baseState = n, dm(e, H, typeof r == "function" ? r : lm);
	}
	function xm(e, t, n, r, i) {
		if (lg(e)) throw Error(s(485));
		if ((e = t.action) !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			N.T === null ? a.isTransition = !1 : n(!0), r(a), (n = t.pending) === null ? (a.next = t.pending = a, Sm(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function Sm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = N.T, o = {};
			o.types = a === null ? null : a.types, N.T = o;
			try {
				var s = n(i, r), c = N.S;
				c !== null && c(o, s), Cm(e, t, s);
			} catch (n) {
				Tm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), N.T = a;
			}
		} else try {
			a = n(i, r), Cm(e, t, a);
		} catch (n) {
			Tm(e, t, n);
		}
	}
	function Cm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			wm(e, t, n);
		}, function(n) {
			return Tm(e, t, n);
		}) : wm(e, t, n);
	}
	function wm(e, t, n) {
		t.status = "fulfilled", t.value = n, Em(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, Sm(e, n)));
	}
	function Tm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Em(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Em(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function eh(e, t) {
		return t;
	}
	function th(e, t) {
		if (B) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = V;
					if (B) {
						if (z) {
							t: {
								for (var i = z, a = iu; i.nodeType !== 8;) if (!a || (i = nx(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								z = nx(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						ou(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = rm(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: eh,
			lastRenderedState: t
		}, n.queue = r, n = og.bind(null, V, r), r.dispatch = n, r = ym(!1), a = cg.bind(null, V, !1, r.queue), r = rm(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = xm.bind(null, V, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function nh(e) {
		return rh(im(), H, e);
	}
	function rh(e, t, n) {
		if (t = dm(e, t, eh)[0], e = um(lm)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = om(t);
		} catch (e) {
			throw e === yd ? xd : e;
		}
		else r = t;
		t = im();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (V.flags |= 2048, oh(9, { destroy: void 0 }, ih.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ih(e, t) {
		e.action = t;
	}
	function ah(e) {
		var t = im(), n = H;
		if (n !== null) return rh(t, n, e);
		im(), t = t.memoizedState, n = im();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function oh(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = V.updateQueue) === null && (t = am(), V.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function sh() {
		return im().memoizedState;
	}
	function ch(e, t, n, r) {
		var i = rm();
		V.flags |= e, i.memoizedState = oh(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function lh(e, t, n, r) {
		var i = im();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		H !== null && r !== null && Sp(r, H.memoizedState.deps) ? i.memoizedState = oh(t, a, n, r) : (V.flags |= e, i.memoizedState = oh(1 | t, a, n, r));
	}
	function uh(e, t) {
		ch(8390656, 8, e, t);
	}
	function dh(e, t) {
		lh(2048, 8, e, t);
	}
	function fh(e) {
		V.flags |= 4;
		var t = V.updateQueue;
		if (t === null) t = am(), V.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ph(e) {
		var t = im().memoizedState;
		return fh({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(s(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function mh(e, t) {
		return lh(4, 2, e, t);
	}
	function hh(e, t) {
		return lh(4, 4, e, t);
	}
	function gh(e, t) {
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
	function _h(e, t, n) {
		n = n == null ? null : n.concat([e]), lh(4, 4, gh.bind(null, t, e), n);
	}
	function vh() {}
	function yh(e, t) {
		var n = im();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Sp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function bh(e, t) {
		var n = im();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Sp(t, r[1])) return r[0];
		if (r = e(), gp) {
			wt(!0);
			try {
				e();
			} finally {
				wt(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function xh(e, t, n) {
		return n === void 0 || fp & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = n4(), V.lanes |= e, r2 |= e, n);
	}
	function Sh(e, t, n, r) {
		return ps(n, t) ? n : Cf.current === null ? !(fp & 106) || fp & 0x40000000 && !(Y & 261930) ? (i_ = !0, e.memoizedState = n) : (e = n4(), V.lanes |= e, r2 |= e, t) : (e = xh(e, n, r), ps(e, t) || (i_ = !0), e);
	}
	function Ch(e, t, n, r, i) {
		var a = P.p;
		P.p = a !== 0 && 8 > a ? a : 8;
		var o = N.T, s = {};
		s.types = o === null ? null : o.types, N.T = s, cg(e, !1, t, n);
		try {
			var c = i(), l = N.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? sg(e, t, pd(c, r), t4(e)) : sg(e, t, r, t4(e));
		} catch (n) {
			sg(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, t4());
		} finally {
			P.p = a, o !== null && s.types !== null && (o.types = s.types), N.T = o;
		}
	}
	function wh() {}
	function Th(e, t, n, r) {
		if (e.tag !== 5) throw Error(s(476));
		Ch(e, Eh(e).queue, t, _e, n === null ? wh : function() {
			return eg(e), n(r);
		});
	}
	function Eh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: _e,
			baseState: _e,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: lm,
				lastRenderedState: _e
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
				lastRenderedReducer: lm,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function eg(e) {
		var t = Eh(e);
		t.next === null && (t = e.alternate.memoizedState), sg(e, t.next.queue, {}, t4());
	}
	function tg() {
		return Cu(_5);
	}
	function ng() {
		return im().memoizedState;
	}
	function rg() {
		return im().memoizedState;
	}
	function ig(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = t4();
					e = mf(n);
					var r = hf(t, e, n);
					r !== null && (i4(r, t, n), gf(r, t, n)), t = { cache: rd() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ag(e, t, n) {
		var r = t4();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, lg(e) ? ug(t, n) : (n = Tc(e, t, n, r)) !== null && (i4(n, e, r), dg(n, t, r));
	}
	function og(e, t, n) {
		sg(e, t, n, t4());
	}
	function sg(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (lg(e)) ug(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, ps(s, o)) return wc(e, t, i, 0), q === null && Cc(), !1;
			} catch {}
			if ((n = Tc(e, t, i, r)) !== null) return i4(n, e, r), dg(n, t, r), !0;
		}
		return !1;
	}
	function cg(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: t6(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, lg(e)) {
			if (t) throw Error(s(479));
		} else (t = Tc(e, n, r, 2)) !== null && i4(t, e, 2);
	}
	function lg(e) {
		var t = e.alternate;
		return e === V || t !== null && t === V;
	}
	function ug(e, t) {
		hp = mp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function dg(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
		}
	}
	var fg = {
		readContext: Cu,
		use: sm,
		useCallback: xp,
		useContext: xp,
		useEffect: xp,
		useImperativeHandle: xp,
		useLayoutEffect: xp,
		useInsertionEffect: xp,
		useMemo: xp,
		useReducer: xp,
		useRef: xp,
		useState: xp,
		useDebugValue: xp,
		useDeferredValue: xp,
		useTransition: xp,
		useSyncExternalStore: xp,
		useId: xp,
		useHostTransitionStatus: xp,
		useFormState: xp,
		useActionState: xp,
		useOptimistic: xp,
		useMemoCache: xp,
		useCacheRefresh: xp,
		useEffectEvent: xp
	}, pg = {
		readContext: Cu,
		use: sm,
		useCallback: function(e, t) {
			return rm().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Cu,
		useEffect: uh,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), ch(4194308, 4, gh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return ch(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			ch(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = rm();
			t = t === void 0 ? null : t;
			var r = e();
			if (gp) {
				wt(!0);
				try {
					e();
				} finally {
					wt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = rm();
			if (n !== void 0) {
				var i = n(t);
				if (gp) {
					wt(!0);
					try {
						n(t);
					} finally {
						wt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ag.bind(null, V, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = rm();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = ym(e);
			var t = e.queue, n = og.bind(null, V, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: vh,
		useDeferredValue: function(e, t) {
			return xh(rm(), e, t);
		},
		useTransition: function() {
			var e = ym(!1);
			return e = Ch.bind(null, V, e.queue, !0, !1), rm().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = V, i = rm();
			if (B) {
				if (n === void 0) throw Error(s(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(s(349));
				Y & 127 || mm(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, uh(gm.bind(null, r, a, e), [e]), r.flags |= 2048, oh(9, { destroy: void 0 }, hm.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = rm(), t = q.identifierPrefix;
			if (B) {
				var n = Cl, r = Sl;
				n = (r & ~(1 << 32 - Tt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = _p++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = bp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: tg,
		useFormState: th,
		useActionState: th,
		useOptimistic: function(e) {
			var t = rm();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = cg.bind(null, V, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: cm,
		useCacheRefresh: function() {
			return rm().memoizedState = ig.bind(null, V);
		},
		useEffectEvent: function(e) {
			var t = rm(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(s(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, mg = {
		readContext: Cu,
		use: sm,
		useCallback: yh,
		useContext: Cu,
		useEffect: dh,
		useImperativeHandle: _h,
		useInsertionEffect: mh,
		useLayoutEffect: hh,
		useMemo: bh,
		useReducer: um,
		useRef: sh,
		useState: function() {
			return um(lm);
		},
		useDebugValue: vh,
		useDeferredValue: function(e, t) {
			return Sh(im(), H.memoizedState, e, t);
		},
		useTransition: function() {
			var e = um(lm)[0], t = im().memoizedState;
			return [typeof e == "boolean" ? e : om(e), t];
		},
		useSyncExternalStore: pm,
		useId: ng,
		useHostTransitionStatus: tg,
		useFormState: nh,
		useActionState: nh,
		useOptimistic: function(e, t) {
			return bm(im(), H, e, t);
		},
		useMemoCache: cm,
		useCacheRefresh: rg,
		useEffectEvent: ph
	}, hg = {
		readContext: Cu,
		use: sm,
		useCallback: yh,
		useContext: Cu,
		useEffect: dh,
		useImperativeHandle: _h,
		useInsertionEffect: mh,
		useLayoutEffect: hh,
		useMemo: bh,
		useReducer: fm,
		useRef: sh,
		useState: function() {
			return fm(lm);
		},
		useDebugValue: vh,
		useDeferredValue: function(e, t) {
			var n = im();
			return H === null ? xh(n, e, t) : Sh(n, H.memoizedState, e, t);
		},
		useTransition: function() {
			var e = fm(lm)[0], t = im().memoizedState;
			return [typeof e == "boolean" ? e : om(e), t];
		},
		useSyncExternalStore: pm,
		useId: ng,
		useHostTransitionStatus: tg,
		useFormState: ah,
		useActionState: ah,
		useOptimistic: function(e, t) {
			var n = im();
			return H === null ? (n.baseState = e, [e, n.queue.dispatch]) : bm(n, H, e, t);
		},
		useMemoCache: cm,
		useCacheRefresh: rg,
		useEffectEvent: ph
	};
	function gg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : E({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var _g = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = t4(), i = mf(r);
			i.payload = t, n != null && (i.callback = n), (t = hf(e, i, r)) !== null && (i4(t, e, r), gf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = t4(), i = mf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = hf(e, i, r)) !== null && (i4(t, e, r), gf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = t4(), r = mf(n);
			r.tag = 2, t != null && (r.callback = t), (t = hf(e, r, n)) !== null && (i4(t, e, n), gf(t, e, n));
		}
	};
	function vg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ms(n, r) || !ms(i, a) : !0;
	}
	function yg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && _g.enqueueReplaceState(t, t.state, null);
	}
	function bg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = E({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function xg(e) {
		yc(e);
	}
	function Sg(e) {
		console.error(e);
	}
	function Cg(e) {
		yc(e);
	}
	function wg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Tg(e, t, n) {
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
	function Eg(e, t, n) {
		return n = mf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			wg(e, t);
		}, n;
	}
	function e_(e) {
		return e = mf(e), e.tag = 3, e;
	}
	function t_(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Tg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Tg(t, n, r), typeof i != "function" && (h2 === null ? h2 = /* @__PURE__ */ new Set([this]) : h2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function n_(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && bu(t, n, i, !0), (n = tp.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return np === null ? g4() : n.alternate === null && n2 === 0 && (n2 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Sd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), u3(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === Sd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), u3(e, r, i)), !1;
				}
				throw Error(s(435, n.tag));
			}
			return u3(e, r, i), g4(), !1;
		}
		if (B) return (t = tp.current) === null ? (r !== au && (t = Error(s(423), { cause: r }), fu(ml(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = ml(r, n), i = Eg(e.stateNode, r, i), _f(e, i), n2 !== 4 && (n2 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== au && (e = Error(s(422), { cause: r }), fu(ml(e, n)))), !1;
		var a = Error(s(520), { cause: r });
		if (a = ml(a, n), c2 === null ? c2 = [a] : c2.push(a), n2 !== 4 && (n2 = 2), t === null) return !0;
		r = ml(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Eg(n.stateNode, r, e), _f(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (h2 === null || !h2.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = e_(i), t_(i, e, n, r), _f(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var r_ = Error(s(461)), i_ = !1;
	function a_(e, t, n, r) {
		t.child = e === null ? uf(t, null, n, r) : lf(t, e.child, n, r);
	}
	function o_(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Su(t), r = Cp(e, t, n, o, a, i), s = em(), e !== null && !i_ ? (tm(e, t, i), s1(e, t, i)) : (B && s && El(t), t.flags |= 1, a_(e, t, r, i), t.child);
	}
	function s_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !al(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, c_(e, t, a, r, i)) : (e = cl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !c1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ms : n, n(o, r) && e.ref === t.ref) return s1(e, t, i);
		}
		return t.flags |= 1, e = ol(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function c_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ms(a, r) && e.ref === t.ref) {
				if (i_ = !1, t.pendingProps = r = a, c1(e, i)) e.flags & 131072 && (i_ = !0);
				else return t.lanes = e.lanes, s1(e, t, i);
			}
		}
		return g_(e, t, n, r, i);
	}
	function l_(e, t, n, r) {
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
				return d_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && _d(t, a === null ? null : a.cachePool), a === null ? Ef() : Tf(t, a), ap(t);
			else return r = t.lanes = 536870912, d_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && _d(t, null), Ef(), op()) : (_d(t, a.cachePool), Tf(t, a), op(), t.memoizedState = null);
		return a_(e, t, i, n), t.child;
	}
	function u_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function d_(e, t, n, r, i) {
		var a = gd();
		return a = a === null ? null : {
			parent: nd._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && _d(t, null), Ef(), ap(t), e !== null && bu(e, t, r, !0), t.childLanes = i, null;
	}
	function f_(e, t) {
		return t = T_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function p_(e, t, n) {
		return lf(t, e.child, null, n), e = f_(t, t.pendingProps), e.flags |= 2, sp(t), t.memoizedState = null, e;
	}
	function m_(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (B) {
				if (r.mode === "hidden") return e = f_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, u_(null, e);
				if (ip(t), (e = z) ? (e = T8(e, iu), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: xl === null ? null : {
						id: Sl,
						overflow: Cl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = dl(e), n.return = t, t.child = n, nu = t, z = null)) : e = null, e === null) throw ou(t);
				return t.lanes = 536870912, null;
			}
			return f_(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (ip(t), i) {
				if (t.flags & 256) t.flags &= -257, t = p_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(s(558));
			} else if (i_ || bu(e, t, n, !1), i = (n & e.childLanes) !== 0, i_ || i) {
				if (Cf.current === null) {
					if ((r = q) !== null && (o = gn(r, n)) !== 0 && o !== a.retryLane) throw a.retryLane = o, Ec(e, o), i4(r, e, o), r_;
					g4();
				}
				t = p_(e, t, n);
			} else e = a.treeContext, z = nx(o.nextSibling), nu = t, B = !0, ru = null, iu = !1, e !== null && tu(t, e), t = f_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = ol(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function h_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(s(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function g_(e, t, n, r, i) {
		return Su(t), n = Cp(e, t, n, r, void 0, i), r = em(), e !== null && !i_ ? (tm(e, t, i), s1(e, t, i)) : (B && r && El(t), t.flags |= 1, a_(e, t, n, i), t.child);
	}
	function __(e, t, n, r, i, a) {
		return Su(t), t.updateQueue = null, n = Tp(t, r, n, i), wp(e), r = em(), e !== null && !i_ ? (tm(e, t, a), s1(e, t, a)) : (B && r && El(t), t.flags |= 1, a_(e, t, n, a), t.child);
	}
	function v_(e, t, n, r, i) {
		if (Su(t), t.stateNode === null) {
			var a = nl, o = n.contextType;
			typeof o == "object" && o && (a = Cu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = _g, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ff(t), o = n.contextType, a.context = typeof o == "object" && o ? Cu(o) : nl, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (gg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && _g.enqueueReplaceState(a, a.state, null), bf(t, r, a, i), yf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = bg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = nl, typeof u == "object" && u && (o = Cu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && yg(t, a, r, o), df = !1;
			var f = t.memoizedState;
			a.state = f, bf(t, r, a, i), yf(), l = t.memoizedState, s || f !== l || df ? (typeof d == "function" && (gg(t, n, d, r), l = t.memoizedState), (c = df || vg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, pf(e, t), o = t.memoizedProps, u = bg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = nl, typeof l == "object" && l && (c = Cu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && yg(t, a, r, c), df = !1, f = t.memoizedState, a.state = f, bf(t, r, a, i), yf();
			var p = t.memoizedState;
			o !== d || f !== p || df || e !== null && e.dependencies !== null && xu(e.dependencies) ? (typeof s == "function" && (gg(t, n, s, r), p = t.memoizedState), (u = df || vg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && xu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, h_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = lf(t, e.child, null, i), t.child = lf(t, null, n, i)) : a_(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = s1(e, t, i), e;
	}
	function y_(e, t, n, r) {
		return uu(), t.flags |= 256, a_(e, t, n, r), t.child;
	}
	var b_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function x_(e) {
		return {
			baseLanes: e,
			cachePool: vd()
		};
	}
	function S_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= o2), e;
	}
	function C_(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(cp.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (B) {
				if (i ? rp(t) : op(), (e = z) ? (e = T8(e, iu), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: xl === null ? null : {
						id: Sl,
						overflow: Cl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = dl(e), n.return = t, t.child = n, nu = t, z = null)) : e = null, e === null) throw ou(t);
				return t.lanes = ex(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (op(), i = t.mode, a = T_({
				mode: "hidden",
				children: a
			}, i), r = ll(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = x_(n), r.childLanes = S_(e, o, n), t.memoizedState = b_, u_(null, r)) : (rp(t), w_(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return e1(e, t, a, o, r, c, s, n);
		}
		return i ? (op(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = ol(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = ll(i, a, n, null), i.flags |= 2) : i = ol(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, u_(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = x_(n) : ((a = i.cachePool) === null ? a = vd() : (s = nd._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = S_(e, o, n), t.memoizedState = b_, u_(e.child, r)) : (rp(t), n = e.child, e = n.sibling, n = ol(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function w_(e, t) {
		return t = T_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function T_(e, t) {
		return e = il(22, e, null, t), e.lanes = 0, e;
	}
	function E_(e, t, n) {
		return lf(t, e.child, null, n), e = w_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function e1(e, t, n, r, i, a, o, c) {
		if (n) return t.flags & 256 ? (rp(t), t.flags &= -257, E_(e, t, c)) : t.memoizedState === null ? (op(), a = i.fallback, o = t.mode, i = T_({
			mode: "visible",
			children: i.children
		}, o), a = ll(a, o, c, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, lf(t, e.child, null, c), i = t.child, i.memoizedState = x_(c), i.childLanes = S_(e, r, c), t.memoizedState = b_, u_(null, i)) : (op(), t.child = e.child, t.flags |= 128, null);
		if (rp(t), ex(a)) {
			if (r = a.nextSibling && a.nextSibling.dataset) var l = r.dgst;
			return (r = l) !== "" && (i = Error(s(419)), i.stack = "", i.digest = r, fu({
				value: i,
				source: null,
				stack: null
			})), E_(e, t, c);
		}
		if (i_ || bu(e, t, c, !1), r = (c & e.childLanes) !== 0, i_ || r) {
			if (Cf.current !== null) return E_(e, t, c);
			if ((r = q) !== null && (i = gn(r, c)) !== 0 && i !== o.retryLane) throw o.retryLane = i, Ec(e, i), i4(r, e, i), r_;
			return E8(a) || g4(), E_(e, t, c);
		}
		return E8(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, z = nx(a.nextSibling), nu = t, B = !0, ru = null, iu = !1, e !== null && tu(t, e), t = w_(t, i.children), t.flags |= 0x8001000, t);
	}
	function t1(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), vu(e.return, t, n);
	}
	function n1(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && dp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function r1(e, t, n, r, i, a) {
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
	function i1(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function a1(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = cp.current;
		if (t.flags & 128) return lp(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, lp(t, o), i === "backwards" && e !== null ? (i1(e), a_(e, t, r, n), i1(e)) : a_(e, t, r, n), r = B ? vl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && t1(e, n, t);
			else if (e.tag === 19) t1(e, n, t);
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
				(n = n1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, i1(t)), r1(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && dp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				r1(t, !0, n, null, a, r);
				break;
			case "together":
				r1(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = n1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), r1(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function o1(e, t, n) {
		var r = t.pendingProps;
		return gu(t, t.type, r.value), a_(e, t, r.children, n), t.child;
	}
	function s1(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), r2 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (bu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(s(153));
		if (t.child !== null) {
			for (e = t.child, n = ol(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ol(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function c1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && xu(e));
	}
	function l1(e, t, n) {
		switch (t.tag) {
			case 3:
				we(t, t.stateNode.containerInfo), gu(t, nd, e.memoizedState.cache), uu();
				break;
			case 27:
			case 5:
				Ee(t);
				break;
			case 4:
				we(t, t.stateNode.containerInfo);
				break;
			case 10:
				gu(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, ip(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return rp(t), t.flags |= 128, null;
					r = bu(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? C_(e, t, n) : (rp(t), (e = s1(e, t, n)) === null ? null : e.sibling);
				}
				rp(t);
				break;
			case 19:
				if (t.flags & 128) return a1(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (bu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return a1(e, t, n);
					t.flags |= 128;
				}
				if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), lp(t, cp.current), r) break;
				return null;
			case 22: return t.lanes = 0, l_(e, t, n, t.pendingProps);
			case 24: gu(t, nd, e.memoizedState.cache);
		}
		return s1(e, t, n);
	}
	function u1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) i_ = !0;
			else {
				if (!c1(e, n) && !(t.flags & 128)) return i_ = !1, l1(e, t, n);
				i_ = !!(e.flags & 131072);
			}
		} else i_ = !1, B && t.flags & 1048576 && Tl(t, vl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = Td(t.elementType), t.type = e, typeof e == "function") al(e) ? (r = bg(e, r), t.tag = 1, t = v_(null, t, e, r, n)) : (t.tag = 0, t = g_(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === ne) {
								t.tag = 11, t = o_(null, t, e, r, n);
								break e;
							}
							if (i === ae) {
								t.tag = 14, t = s_(null, t, e, r, n);
								break e;
							}
							if (i === te) {
								t.tag = 10, t.type = e, t = o1(null, t, n);
								break e;
							}
						}
						throw t = he(e) || e, Error(s(306, t, ""));
					}
				}
				return t;
			case 0: return g_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = bg(r, t.pendingProps), v_(e, t, r, i, n);
			case 3:
				e: {
					if (we(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, pf(e, t), bf(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, gu(t, nd, r), r !== a.cache && yu(t, [nd], n, !0), yf(), r = o.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = y_(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = ml(Error(s(424)), t), fu(i), t = y_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, z = nx(e.firstChild), nu = t, B = !0, ru = null, iu = !0, n = uf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (uu(), r === i) {
							t = s1(e, t, n);
							break e;
						}
						a_(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return h_(e, t), e === null ? (n = gx(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : B || (t.stateNode = ob(t.type, t.pendingProps, Se.current, t)) : t.memoizedState = gx(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ee(t), e === null && B && (r = t.stateNode = sx(t.type, t.pendingProps, Se.current), nu = t, iu = !0, i = z, hb(t.type) ? (rx = i, z = nx(r.firstChild)) : z = i), a_(e, t, t.pendingProps.children, n), h_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && B && ((i = r = z) && ((r = C8(r, t.type, t.pendingProps, iu)) === null ? i = !1 : (t.stateNode = r, nu = t, z = nx(r.firstChild), iu = !1, i = !0)), i || ou(t)), Ee(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, sb(i, a) ? r = null : o !== null && sb(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Cp(e, t, Ep, null, null, n), _5._currentValue = i), h_(e, t), a_(e, t, r, n), t.child;
			case 6: return e === null && B && ((e = n = z) && ((n = w8(n, t.pendingProps, iu)) === null ? e = !1 : (t.stateNode = n, nu = t, z = null, e = !0)), e || ou(t)), null;
			case 13: return C_(e, t, n);
			case 4: return we(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = lf(t, null, r, n) : a_(e, t, r, n), t.child;
			case 11: return o_(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, h_(e, t), a_(e, t, r, n), t.child;
			case 8:
			case 12: return a_(e, t, t.pendingProps.children, n), t.child;
			case 10: return o1(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, Su(t), i = Cu(i), r = r(i), t.flags |= 1, a_(e, t, r, n), t.child;
			case 14: return s_(e, t, t.type, t.pendingProps, n);
			case 15: return c_(e, t, t.type, t.pendingProps, n);
			case 19: return a1(e, t, n);
			case 31: return m_(e, t, n);
			case 22: return l_(e, t, n, t.pendingProps);
			case 24: return Su(t), r = Cu(nd), e === null ? ((i = gd()) === null && (i = q, a = rd(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, ff(t), gu(t, nd, i)) : ((e.lanes & n) !== 0 && (pf(e, t), bf(t, null, null, n), yf()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, gu(t, nd, r), r !== i.cache && yu(t, [nd], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), gu(t, nd, r))), a_(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : B && El(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : h_(e, t), a_(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(s(156, t.tag));
	}
	function d1(e) {
		e.flags |= 4;
	}
	function f1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? i5(t, r) : i5(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (p4()) e.flags |= 8192;
				else throw Ed = Sd, bd;
			}
		} else e.flags &= -16777217;
	}
	function p1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !a5(t)) {
			if (p4()) e.flags |= 8192;
			else throw Ed = Sd, bd;
		}
	}
	function m1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : un(), e.lanes |= t, s2 |= t);
	}
	function h1(e, t) {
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
	function g1(e, t, n) {
		var r = t.pendingProps;
		switch (eu(t), t.tag) {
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
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), _u(nd), Te(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (lu(t) ? d1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, du())), U(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (d1(t), a === null ? (U(t), f1(t, i, null, r, n)) : (U(t), p1(t, a))) : a ? a === e.memoizedState ? (U(t), t.flags &= -16777217) : (d1(t), U(t), p1(t, a)) : ((e = e.memoizedProps) !== r && d1(t), U(t), f1(t, i, e, r, n)), null;
			case 27:
				if (et(t), n = Se.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && d1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return U(t), t.subtreeFlags &= -33554433, null;
					}
					e = be.current, lu(t) ? su(t, e) : (e = sx(i, r, n), t.stateNode = e, d1(t));
				}
				return U(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (et(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && d1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return U(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = be.current, lu(t)) su(t, a);
					else {
						var o = rb(Se.current);
						switch (a) {
							case 1:
								a = o.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = o.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = o.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? o.createElement("select", { is: r.is }) : o.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[Sn] = t, a[Cn] = r;
						e: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break e;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						switch (t.stateNode = a, C6(a, i, r), i) {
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
						r && d1(t);
					}
				}
				return U(t), t.subtreeFlags &= -33554433, f1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && d1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
					if (e = Se.current, lu(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (i = nu) !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[Sn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || x6(e.nodeValue, n))) || ou(t, !0);
					} else e = rb(e).createTextNode(r), e[Sn] = t, t.stateNode = e;
				}
				return U(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = lu(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(s(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(s(557));
							e[Sn] = t;
						} else uu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						U(t), e = !1;
					} else n = du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (sp(t), t) : (sp(t), null);
					if (t.flags & 128) throw Error(s(558));
				}
				return U(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = lu(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(s(318));
							if (i = t.memoizedState, !(i = i === null ? null : i.dehydrated)) throw Error(s(317));
							i[Sn] = t;
						} else uu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						U(t), i = !1;
					} else i = du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (sp(t), t) : (sp(t), null);
				}
				return sp(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), m1(t, t.updateQueue), U(t), null);
			case 4: return Te(), e === null && d6(t.stateNode.containerInfo), t.flags |= 67108864, U(t), null;
			case 10: return _u(t.type), U(t), null;
			case 19:
				if (up(t), (r = t.memoizedState) === null) return U(t), null;
				if (i = !!(t.flags & 128), (a = r.rendering) === null) {
					if (i) h1(r, !1);
					else {
						if (n2 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((a = dp(e)) !== null) {
								for (t.flags |= 128, h1(r, !1), e = a.updateQueue, t.updateQueue = e, m1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) sl(n, e), n = n.sibling;
								return lp(t, cp.current & 1 | 2), B && wl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && pt() > p2 && (t.flags |= 128, i = !0, h1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if ((e = dp(a)) !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, m1(t, e), h1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !B) return U(t), null;
						} else 2 * pt() - r.renderingStartTime > p2 && n !== 536870912 && (t.flags |= 128, i = !0, h1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : ((e = r.last) === null ? t.child = a : e.sibling = a, r.last = a);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = pt(), e.sibling = null, a = cp.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || B ? lp(t, a) : (n = a, L(tp, t), L(cp, n), np === null && (np = t)), B && wl(t, r.treeForkCount), e;
				}
				return U(t), null;
			case 22:
			case 23: return sp(t), ep(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (U(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : U(t), (n = t.updateQueue) !== null && m1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && I(hd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), _u(nd), U(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, U(t), null;
		}
		throw Error(s(156, t.tag));
	}
	function _1(e, t) {
		switch (eu(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return _u(nd), Te(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return et(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (sp(t), t.alternate === null) throw Error(s(340));
					uu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (sp(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(s(340));
					uu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return up(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Te(), null;
			case 10: return _u(t.type), null;
			case 22:
			case 23: return sp(t), ep(), e !== null && I(hd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return _u(nd), null;
			default: return null;
		}
	}
	function v1(e, t) {
		switch (eu(t), t.tag) {
			case 3:
				_u(nd), Te();
				break;
			case 26:
			case 27:
			case 5:
				et(t);
				break;
			case 4:
				Te();
				break;
			case 31:
				t.memoizedState !== null && sp(t);
				break;
			case 13:
				sp(t);
				break;
			case 19:
				up(t);
				break;
			case 10:
				_u(t.type);
				break;
			case 22:
			case 23:
				sp(t), ep(), e !== null && I(hd);
				break;
			case 24: _u(nd);
		}
	}
	function y1(e, t) {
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
	function b1(e, t, n) {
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
	function x1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Sf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function S1(e, t, n) {
		n.props = bg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function C1(e, t) {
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
						var i = e.stateNode, a = gc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = e8(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new t8(e);
							m(e.child, !1, v8, o, void 0, void 0), e.stateNode = o;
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
	function w1(e, t) {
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
	function T1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) b8(e.stateNode, t[n]);
	}
	function E1(e) {
		for (var t = e.return; t !== null && (n0(t) && b8(e.stateNode, t.stateNode), !t0(t));) t = t.return;
	}
	function e0(e) {
		for (var t = e.return; t !== null && (n0(t) && x8(e.stateNode, t.stateNode), !t0(t));) t = t.return;
	}
	function t0(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function n0(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function r0(e) {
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
	function i0(e, t, n) {
		try {
			var r = e.stateNode;
			T6(r, e.type, n, t), r[Cn] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function a0(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && hb(e.type) || e.tag === 4;
	}
	function o0(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || a0(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && hb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function s0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = _i)), T1(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (T1(e, r), r = null, hb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (s0(e, t, n, r), e = e.sibling; e !== null;) s0(e, t, n, r), e = e.sibling;
	}
	function c0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), T1(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (T1(e, r), r = null, hb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (c0(e, t, n, r), e = e.sibling; e !== null;) c0(e, t, n, r), e = e.sibling;
	}
	function l0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			C6(t, r, n), t[Sn] = e, t[Cn] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var u0 = !1, d0 = null;
	function f0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (u0 = !0);
	}
	var p0 = null;
	function m0() {
		var e = p0;
		return p0 = null, e;
	}
	var h0 = 0;
	function g0(e, t, n, r, i) {
		return h0 = 0, _0(e.child, t, n, r, i);
	}
	function _0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = xb(o);
					r.push(s), s.view && (a = !0);
				} else a || xb(o).view && (a = !0);
				u0 = !0, vb(o, h0 === 0 ? t : t + "_" + h0, n), h0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || _0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function v0(e, t) {
		for (; e !== null;) e.tag === 5 ? yb(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || v0(e.child, t), e = e.sibling;
	}
	function y0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (y0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(s(544));
				var n = t.name;
				(t = vc(t.default, t.share)) !== "none" && (g0(e, n, t, null, !1) || v0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function b0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = gc(r, n), a = vc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? y0(e) : g0(e, i, a, null, !1) ? (y0(e), n.paired || t || r4(e, r.onEnter)) : v0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) b0(e, t), e = e.sibling;
		else y0(e);
	}
	function x0(e) {
		if (d0 !== null && d0.size !== 0) {
			var t = d0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = vc(n.default, n.share);
								if (a !== "none" && (g0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, r4(e, n.onShare)) : v0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					x0(e);
				}
				e = e.sibling;
			}
		}
	}
	function S0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = gc(t, e.stateNode), r = d0 === null ? void 0 : d0.get(n), i = vc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (g0(e, n, i, null, !1) ? r === void 0 ? r4(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, d0.delete(n), r4(e, t.onShare)) : v0(e.child, !1)), d0 !== null && x0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) S0(e), e = e.sibling;
		else d0 !== null && x0(e);
	}
	function C0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = gc(t, e.stateNode);
				t = vc(t.default, t.update), e.flags &= -5, t !== "none" && g0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && C0(e);
			e = e.sibling;
		}
	}
	function w0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, v0(e.child, !1));
				}
				w0(e);
			}
			e = e.sibling;
		}
	}
	function T0(e) {
		if (e.tag === 30) e.stateNode.paired = null, v0(e.child, !1), w0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) T0(e), e = e.sibling;
		else w0(e);
	}
	function E0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? v0(e.child, !1) : e.subtreeFlags & 33554432 && E0(e), e = e.sibling;
	}
	function ev(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && h0 < a.length) {
					var l = a[h0], u = xb(c);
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
				e.flags & 4 && vb(c, h0 === 0 ? n : n + "_" + h0, i), s && e.flags & 4 || (p0 === null && (p0 = []), p0.push(c, h0 === 0 ? r : r + "_" + h0, t.memoizedProps)), h0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ev(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function tv(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = gc(n, r), a = vc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				h0 = 0, i = ev(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || r4(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && tv(e, t);
			e = e.sibling;
		}
	}
	var nv = !1, W = !1, rv = !1, iv = !1, av = typeof WeakSet == "function" ? WeakSet : Set, ov = null, sv = !1, cv = !1, lv = !1, uv = !1;
	function dv(e, t, n) {
		if (e = e.containerInfo, tb = T5, e = ys(e), bs(e)) {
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
		for (nb = {
			focusedElem: e,
			selectionRange: r
		}, T5 = !1, n = (n & 335544064) === n, ov = t, t = n ? 9270 : 1024; ov !== null;) {
			if (e = ov, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && S0(r[a]);
			if (e.alternate === null && e.flags & 2) n && f0(e), fv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && S0(r), fv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && f0(e), fv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, ov = r) : (n && C0(e), fv(n));
			}
		}
		d0 = null;
	}
	function fv(e) {
		for (; ov !== null;) {
			var t = ov, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var o = bg(t.type, i);
							n = a.getSnapshotBeforeUpdate(o, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) S8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								S8(r);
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
					n && r !== null && (n = gc(r.memoizedProps, r.stateNode), i = t.memoizedProps, (i = vc(i.default, i.update)) !== "none" && g0(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(s(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, ov = r;
				break;
			}
			ov = t.return;
		}
	}
	function pv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				ay(e, n), r & 4 && y1(5, n);
				break;
			case 1:
				if (ay(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = bg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && x1(n), r & 512 && C1(n, n.return);
				break;
			case 3:
				if (ay(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Sf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && l0(n);
			case 26:
			case 5:
				ay(e, n), t === null && r & 4 && r0(n), r & 512 && C1(n, n.return);
				break;
			case 12:
				ay(e, n);
				break;
			case 31:
				ay(e, n), r & 4 && xv(e, n);
				break;
			case 13:
				ay(e, n), r & 4 && Sv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = p3.bind(null, n), tx(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || nv)) {
					var a = t !== null && t.memoizedState !== null || W;
					t = nv, i = W, nv = r, (W = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), sy(e, n, r)) : ay(e, n), nv = t, W = i;
				}
				break;
			case 30:
				ay(e, n), r & 512 && C1(n, n.return);
				break;
			case 7: r & 512 && C1(n, n.return);
			default: ay(e, n);
		}
	}
	function mv(e, t) {
		for (e = e.child; e !== null;) hv(e, t), e = e.sibling;
	}
	function hv(e, t) {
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
				gv(e, t);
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
					t ? _b(s, !0) : _b(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && mv(e, t);
				break;
			default: mv(e, t);
		}
	}
	function gv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						hv(n, r);
						break e;
					case 22:
						n.memoizedState === null && gv(n, r);
						break e;
					default: gv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function _v(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, _v(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && ir(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var G = null, vv = !1;
	function yv(e, t, n) {
		for (n = n.child; n !== null;) bv(e, t, n), n = n.sibling;
	}
	function bv(e, t, n) {
		if (Ct && typeof Ct.onCommitFiberUnmount == "function") try {
			Ct.onCommitFiberUnmount(St, n);
		} catch {}
		switch (n.tag) {
			case 26:
				W || w1(n, t), yv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !W && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				W || w1(n, t), e0(n);
				var r = G, i = vv;
				hb(n.type) && (G = n.stateNode, vv = !1), yv(e, t, n), cx(n.stateNode, n.type, n.memoizedProps), G = r, vv = i;
				break;
			case 5: W || w1(n, t), e0(n);
			case 6:
				if (n.tag === 6 && e0(n), r = G, i = vv, G = null, yv(e, t, n), G = r, vv = i, G !== null) {
					if (vv) try {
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
				G !== null && (vv ? (e = G, gb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), w7(e)) : gb(G, n.stateNode));
				break;
			case 4:
				r = G, i = vv, G = n.stateNode.containerInfo, vv = !0, yv(e, t, n), G = r, vv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				b1(2, n, t), W || b1(4, n, t), yv(e, t, n);
				break;
			case 1:
				W || (w1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && S1(n, t, r)), yv(e, t, n);
				break;
			case 21:
				yv(e, t, n);
				break;
			case 22:
				W = (r = W) || n.memoizedState !== null, yv(e, t, n), W = r;
				break;
			case 30:
				w1(n, t), yv(e, t, n);
				break;
			case 7:
				W || w1(n, t), yv(e, t, n);
				break;
			default: yv(e, t, n);
		}
	}
	function xv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				w7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Sv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			w7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cv(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new av()), t;
			case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new av()), t;
			default: throw Error(s(435, e.tag));
		}
	}
	function wv(e, t) {
		var n = Cv(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = m3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Tv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], o = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (hb(l.type)) {
							G = l.stateNode, vv = !1;
							break e;
						}
						break;
					case 5:
						G = l.stateNode, vv = !1;
						break e;
					case 3:
					case 4:
						G = l.stateNode.containerInfo, vv = !0;
						break e;
				}
				l = l.return;
			}
			if (G === null) throw Error(s(160));
			bv(o, c, a), G = null, vv = !1, (o = a.alternate) !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) ey(t, e, n), t = t.sibling;
	}
	var Ev = null;
	function ey(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var a = 0; a < r.length; a++) {
					var o = r[a];
					o.ref.impl = o.nextImpl;
				}
				Tv(t, e, n), ty(e), i & 4 && (b1(3, e, e.return), y1(3, e), b1(5, e, e.return));
				break;
			case 1:
				Tv(t, e, n), ty(e), i & 512 && (W || r === null || w1(r, r.return)), i & 64 && nv && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (a = Ev, Tv(t, e, n), ty(e), i & 512 && (W || r === null || w1(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (nv) e.stateNode = ob(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case "title":
												(!(r = i.getElementsByTagName("title")[0]) || r[nr] || r[Sn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector("head > title"))), C6(r, t, n), r[Sn] = e, lr(r), t = r;
												break e;
											case "link":
												if (a = t5("link", "href", i).get(t + (n.href || ""))) {
													for (o = 0; o < a.length; o++) if ((r = a[o]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), C6(r, t, n), i.head.appendChild(r);
												break;
											case "meta":
												if (a = t5("meta", "content", i).get(t + (n.content || ""))) {
													for (o = 0; o < a.length; o++) if ((r = a[o]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), C6(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(s(468, t));
										}
										r[Sn] = e, lr(r), t = r;
									}
									e.stateNode = t;
								}
							} else nv || n5(a, e.type, e.stateNode);
						} else e.stateNode = Cx(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && i0(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode) === null || W || t.parentNode.removeChild(t) : i.count--, n === null ? nv || n5(a, e.type, e.stateNode) : Cx(a, n, e.memoizedProps));
				}
				break;
			case 27:
				Tv(t, e, n), ty(e), i & 512 && (W || r === null || w1(r, r.return)), r !== null && i & 4 && i0(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = rv, rv = !1, Tv(t, e, n), rv = a, ty(e), i & 512 && (W || r === null || w1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						li(t, ""), R = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, i0(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (iv = !0);
				break;
			case 6:
				if (Tv(t, e, n), ty(e), i & 4) {
					if (e.stateNode === null) throw Error(s(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, R = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (R = !1, e5 = null, a = Ev, Ev = fx(t.containerInfo), Tv(t, e, n), Ev = a, ty(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					w7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				iv && (iv = !1, ny(e)), R = !1;
				break;
			case 4:
				i = rv, rv = nv, r = yr(), a = Ev, Ev = fx(e.stateNode.containerInfo), Tv(t, e, n), ty(e), Ev = a, R && cv && (lv = !0), R = r, rv = i;
				break;
			case 12:
				Tv(t, e, n), ty(e);
				break;
			case 31:
				Tv(t, e, n), ty(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
				break;
			case 13:
				Tv(t, e, n), ty(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (d2 = pt()), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
				break;
			case 22:
				a = e.memoizedState !== null, o = r !== null && r.memoizedState !== null;
				var c = nv, l = W, u = rv;
				nv = c || a, rv = u || a, W = l || o, Tv(t, e, n), W = l, rv = u, nv = c, ty(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || o || nv || W || (t = o || W, n = nv, r = W, nv = a || nv, W = t, oy(e, 2), nv = n, W = r), !a && rv || mv(e, a)), i & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, wv(e, n));
				break;
			case 19:
				Tv(t, e, n), ty(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
				break;
			case 30:
				i & 512 && (W || r === null || w1(r, r.return)), i = yr(), a = cv, o = (n & 335544064) === n, c = e.memoizedProps, cv = o && vc(c.default, c.update) !== "none", Tv(t, e, n), ty(e), o && r !== null && R && (e.flags |= 4), cv = a, R = i;
				break;
			case 21: break;
			case 7: i & 512 && (W || r === null || w1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Tv(t, e, n), ty(e);
		}
	}
	function ty(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (a0(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (n0(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (t0(i)) break;
					i = i.return;
				}
				var o = r;
				if (n == null) throw Error(s(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						c0(e, o0(e), c, o);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (li(l, ""), n.flags &= -33), c0(e, o0(e), l, o);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						s0(e, o0(e), u, o);
						break;
					default: throw Error(s(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function ny(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			ny(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, T5 = !0, t.reset(), T5 = !1), e = e.sibling;
		}
	}
	function ry(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) iy(t, e), t = t.sibling;
		else tv(t, !1);
	}
	function iy(e, t) {
		var n = e.alternate;
		if (n === null) b0(e, !1);
		else switch (e.tag) {
			case 3:
				if (uv = sv = !1, m0(), ry(t, e), !sv && !lv) {
					if ((e = p0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						yb(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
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
					})), uv = !0;
				}
				p0 = null;
				break;
			case 5:
				ry(t, e);
				break;
			case 4:
				r = sv, sv = !1, ry(t, e), sv && (lv = !0), sv = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? ry(t, e) : b0(e, !1));
				break;
			case 30:
				r = sv, i = m0(), sv = !1, ry(t, e), sv && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = gc(a, o), o = gc(n.memoizedProps, o);
				var s = vc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, h0 = 0, t = ev(e, n, t, o, s, a, !0), h0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (r4(e, e.memoizedProps.onUpdate), p0 = i) : i !== null && (i.push.apply(i, p0), p0 = i), sv = e.flags & 32 ? !0 : r;
				break;
			default: ry(t, e);
		}
	}
	function ay(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) pv(e, t.alternate, t), t = t.sibling;
	}
	function oy(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					b1(4, n, n.return), oy(n, r);
					break;
				case 1:
					w1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && S1(n, n.return, i), oy(n, r);
					break;
				case 27: r & 2 && cx(n.stateNode, n.type, n.memoizedProps);
				case 5:
					w1(n, n.return), n.tag !== 5 && n.tag !== 27 || e0(n), oy(n, r);
					break;
				case 6:
					e0(n);
					break;
				case 26:
					w1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || W || i.parentNode.removeChild(i), oy(n, r);
					break;
				case 22:
					n.memoizedState === null && oy(n, r);
					break;
				case 30:
					w1(n, n.return), oy(n, r);
					break;
				case 7: w1(n, n.return);
				default: oy(n, r);
			}
			e = e.sibling;
		}
	}
	function sy(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					sy(i, a, n), y1(4, a);
					break;
				case 1:
					if (sy(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) xf(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && x1(a), C1(a, a.return);
					break;
				case 27: n & 2 && l0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || E1(a), sy(i, a, n), s && r === null && o & 4 && r0(a), C1(a, a.return);
					break;
				case 6:
					E1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || nv || n5(fx(c.ownerDocument), a.type, c), sy(i, a, n), s && r === null && o & 4 && r0(a), C1(a, a.return);
					break;
				case 12:
					sy(i, a, n);
					break;
				case 31:
					sy(i, a, n), s && o & 4 && xv(i, a);
					break;
				case 13:
					sy(i, a, n), s && o & 4 && Sv(i, a);
					break;
				case 22:
					a.memoizedState === null && sy(i, a, n), C1(a, a.return);
					break;
				case 30:
					sy(i, a, n), C1(a, a.return);
					break;
				case 7: C1(a, a.return);
				default: sy(i, a, n);
			}
			t = t.sibling;
		}
	}
	function cy(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && id(n));
	}
	function ly(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && id(e));
	}
	function uy(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) dy(e, t, n, r), t = t.sibling;
		else i && E0(t);
	}
	function dy(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && T0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				uy(e, t, n, r), a & 2048 && y1(9, t);
				break;
			case 1:
				uy(e, t, n, r);
				break;
			case 3:
				uy(e, t, n, r), i && uv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && id(a)));
				break;
			case 12:
				if (a & 2048) {
					uy(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else uy(e, t, n, r);
				break;
			case 31:
			case 13:
				uy(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && T0(t), o._visibility & 2 ? uy(e, t, n, r) : (o._visibility |= 2, fy(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && T0(s), o._visibility & 2 ? uy(e, t, n, r) : py(e, t)), a & 2048 && cy(s, t);
				break;
			case 24:
				uy(e, t, n, r), a & 2048 && ly(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (v0(a.child, !0), v0(t.child, !0)), uy(e, t, n, r);
				break;
			default: uy(e, t, n, r);
		}
	}
	function fy(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					fy(a, o, s, c, i), y1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, fy(a, o, s, c, i)) : u._visibility & 2 ? fy(a, o, s, c, i) : py(a, o), i && l & 2048 && cy(o.alternate, o);
					break;
				case 24:
					fy(a, o, s, c, i), i && l & 2048 && ly(o.alternate, o);
					break;
				default: fy(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function py(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					py(n, r), i & 2048 && cy(r.alternate, r);
					break;
				case 24:
					py(n, r), i & 2048 && ly(r.alternate, r);
					break;
				default: py(n, r);
			}
			t = t.sibling;
		}
	}
	var my = 8192;
	function hy(e, t, n) {
		if (e.subtreeFlags & my) for (e = e.child; e !== null;) gy(e, t, n), e = e.sibling;
	}
	function gy(e, t, n) {
		switch (e.tag) {
			case 26:
				hy(e, t, n), e.flags & my && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && s5(n, e)) : c5(n, Ev, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				hy(e, t, n), e.flags & my && (e = e.stateNode, (t & 335544128) === t && s5(n, e));
				break;
			case 3:
			case 4:
				var r = Ev;
				Ev = fx(e.stateNode.containerInfo), hy(e, t, n), Ev = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = my, my = 16777216, hy(e, t, n), my = r) : hy(e, t, n));
				break;
			case 30:
				if ((e.flags & my) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, d0 === null && (d0 = /* @__PURE__ */ new Map()), d0.set(r, i);
				}
				hy(e, t, n);
				break;
			default: hy(e, t, n);
		}
	}
	function _y(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function vy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ov = r, xy(r, e);
			}
			_y(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) yy(e), e = e.sibling;
	}
	function yy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				vy(e), e.flags & 2048 && b1(9, e, e.return);
				break;
			case 3:
			case 12:
				vy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, by(e)) : vy(e);
				break;
			default: vy(e);
		}
	}
	function by(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ov = r, xy(r, e);
			}
			_y(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					b1(8, t, t.return), by(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, by(t));
					break;
				default: by(t);
			}
			e = e.sibling;
		}
	}
	function xy(e, t) {
		for (; ov !== null;) {
			var n = ov;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					b1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: id(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, ov = r;
			else for (n = e; ov !== null;) {
				r = ov;
				var i = r.sibling, a = r.return;
				if (_v(r), r === n) {
					ov = null;
					break;
				}
				if (i !== null) {
					i.return = a, ov = i;
					break;
				}
				ov = a;
			}
		}
	}
	var Sy = {
		getCacheForType: function(e) {
			var t = Cu(nd), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Cu(nd).controller.signal;
		}
	}, Cy = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, wy = null, Ty = !1, Ey = !1, e2 = !1, t2 = 0, n2 = 0, r2 = 0, i2 = 0, a2 = 0, o2 = 0, s2 = 0, c2 = null, l2 = null, u2 = !1, d2 = 0, f2 = 0, p2 = 1e400, m2 = null, h2 = null, g2 = 0, _2 = null, v2 = null, y2 = 0, b2 = 0, x2 = null, S2 = null, C2 = null, w2 = null, T2 = null, E2 = 0, e4 = null;
	function t4() {
		return K & 2 && Y !== 0 ? Y & -Y : N.T === null ? yn() : t6();
	}
	function n4() {
		if (o2 === 0) {
			if (!(Y & 536870912) || B) {
				var e = nn;
				!((nn <<= 1) & 3932160) && (nn = 262144), o2 = e;
			} else o2 = 536870912;
		}
		return (e = tp.current) !== null && (e.flags |= 32), o2;
	}
	function r4(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = e8(gc(e.memoizedProps, n))), w2 === null && (w2 = []), w2.push(t.bind(null, r));
		}
	}
	function i4(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (d4(e, 0), c4(e, Y, o2, !1)), fn(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (i2 |= n), n2 === 4 && c4(e, Y, o2, !1)), x3(e));
	}
	function a4(e, t, n) {
		if (K & 6) throw Error(s(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || sn(e, t), i = r ? y4(e, t) : _4(e, t, !0), a = r;
		do {
			if (i === 0) {
				Ey && !r && c4(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !s4(n)) i = _4(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						e: {
							var c = e;
							i = c2;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (d4(c, o).flags |= 256), (o = _4(c, o, !1)) !== 2 && o !== 6) {
								if (e2 && !l) {
									c.errorRecoveryDisabledLanes |= a, i2 |= a, i = 4;
									break e;
								}
								a = l2, l2 = i, a !== null && (l2 === null ? l2 = a : l2.push.apply(l2, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					d4(e, 0), c4(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i) {
						case 0:
						case 1: throw Error(s(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							c4(r, t, o2, !Ty);
							break e;
						case 2:
							l2 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(s(329));
					}
					if ((t & 62914560) === t && (i = d2 + 300 - pt(), 10 < i)) {
						if (c4(r, t, o2, !Ty), on(r, 0, !0) !== 0) break e;
						y2 = t, r.timeoutHandle = lb(o4.bind(null, r, n, l2, m2, u2, t, o2, i2, s2, Ty, a, "Throttled", -0, 0), i);
						break e;
					}
					o4(r, n, l2, m2, u2, t, o2, i2, s2, Ty, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		x3(e);
	}
	function o4(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
			unsuspend: _i
		}, d0 = null, gy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = f5.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? d2 - pt() : (a & 4194048) === a ? f2 - pt() : 0, (m = u5(d, m)) !== null) ? (y2 = a, e.cancelPendingCommit = m(E4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), c4(e, a, o, !l)) : E4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function s4(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!ps(a(), i)) return !1;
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
	function c4(e, t, n, r) {
		t = cn(e, t), t &= ~a2, t &= ~i2, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Tt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && mn(e, n, t);
	}
	function l4() {
		return K & 6 ? !0 : (S3(0, !1), !1);
	}
	function u4() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, hu = mu = null, nm(e), nf = null, rf = 0, e = J;
			for (; e !== null;) v1(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function d4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, ub(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), y2 = 0, u4(), q = e, J = n = ol(e.current, null), Y = t, X = 0, wy = null, Ty = !1, Ey = sn(e, t), e2 = !1, s2 = o2 = a2 = i2 = r2 = n2 = 0, l2 = c2 = null, u2 = !1, t2 = cn(e, t), Cc(), n;
	}
	function f4(e, t) {
		V = null, N.H = fg, t === yd || t === xd ? (t = ef(), X = 3) : t === bd ? (t = ef(), X = 4) : X = t === r_ ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, wy = t, J === null && (n2 = 1, wg(e, ml(t, e.current)));
	}
	function p4() {
		var e = tp.current;
		return e === null ? !0 : (Y & 4194048) === Y ? np === null : (Y & 62914560) === Y || Y & 536870912 ? e === np : !1;
	}
	function m4() {
		var e = N.H;
		return N.H = fg, e === null ? fg : e;
	}
	function h4() {
		var e = N.A;
		return N.A = Sy, e;
	}
	function g4() {
		n2 = 4, Ty || (Y & 4194048) !== Y && tp.current !== null || (Ey = !0), !(r2 & 0x7ffffff) && !(i2 & 0x7ffffff) || q === null || c4(q, Y, o2, !1);
	}
	function _4(e, t, n) {
		var r = K;
		K |= 2;
		var i = m4(), a = h4();
		(q !== e || Y !== t) && (m2 = null, d4(e, t)), t = !1;
		var o = n2;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = wy;
					switch (X) {
						case 8:
							u4(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							tp.current === null && (t = !0);
							var l = X;
							if (X = 0, wy = null, C4(e, s, c, l), n && Ey) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, wy = null, C4(e, s, c, l);
					}
				}
				v4(), o = n2;
				break;
			} catch (t) {
				f4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, hu = mu = null, K = r, N.H = i, N.A = a, J === null && (q = null, Y = 0, Cc()), o;
	}
	function v4() {
		for (; J !== null;) x4(J);
	}
	function y4(e, t) {
		var n = K;
		K |= 2;
		var r = m4(), i = h4();
		q !== e || Y !== t ? (m2 = null, p2 = pt() + 500, d4(e, t)) : Ey = sn(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var a = wy;
					t: switch (X) {
						case 1:
							X = 0, wy = null, C4(e, t, a, 1);
							break;
						case 2:
						case 9:
							if (Cd(a)) {
								X = 0, wy = null, S4(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), x3(e);
							}, a.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							Cd(a) ? (X = 0, wy = null, S4(t)) : (X = 0, wy = null, C4(e, t, a, 7));
							break;
						case 5:
							var o = null;
							switch (J.tag) {
								case 26: o = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (o ? a5(o) : c.stateNode.complete) {
										X = 0, wy = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, w4(u));
										}
										break t;
									}
							}
							X = 0, wy = null, C4(e, t, a, 5);
							break;
						case 6:
							X = 0, wy = null, C4(e, t, a, 6);
							break;
						case 8:
							u4(), n2 = 6;
							break e;
						default: throw Error(s(462));
					}
				}
				b4();
				break;
			} catch (t) {
				f4(e, t);
			}
		while (1);
		return hu = mu = null, N.H = r, N.A = i, K = n, J === null ? (q = null, Y = 0, Cc(), n2) : 0;
	}
	function b4() {
		for (; J !== null && !dt();) x4(J);
	}
	function x4(e) {
		var t = u1(e.alternate, e, t2);
		e.memoizedProps = e.pendingProps, t === null ? w4(e) : J = t;
	}
	function S4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = __(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = __(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				nm(t);
				var r = t;
				r === nu && (B ? (cu(r), r.tag === 5 && r.stateNode != null && (z = r.stateNode)) : (cu(r), B = !0));
			default: v1(n, t), t = J = sl(t, t2), t = u1(n, t, t2);
		}
		e.memoizedProps = e.pendingProps, t === null ? w4(e) : J = t;
	}
	function C4(e, t, n, r) {
		hu = mu = null, nm(t), nf = null, rf = 0;
		var i = t.return;
		try {
			if (n_(e, i, t, n, Y)) {
				n2 = 1, wg(e, ml(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			n2 = 1, wg(e, ml(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (B || r === 1 ? e = !0 : Ey || Y & 536870912 ? e = !1 : (Ty = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = tp.current) !== null && r.tag === 13 && (r.flags |= 16384)), T4(t, e)) : w4(t);
	}
	function w4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				T4(t, Ty);
				return;
			}
			e = t.return;
			var n = g1(t.alternate, t, t2);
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
		n2 === 0 && (n2 = 5);
	}
	function T4(e, t) {
		do {
			var n = _1(e.alternate, e);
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
		n2 = 6, J = null;
	}
	function E4(e, t, n, r, i, a, o, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			s3();
		while (g2 !== 0);
		if (K & 6) throw Error(s(327));
		if (t !== null) {
			if (t === e.current) throw Error(s(177));
			e === q && (J = q = null, Y = 0), v2 = t, _2 = e, y2 = n, x2 = i, S2 = r, e3(e, t, n, o, c, l, f);
		}
	}
	function e3(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (b2 = s, s |= Sc, pn(e, n, s, r, i, a), w2 = null, (n & 335544064) === n ? (T2 = function(e) {
			var t = e.transitionTypes;
			return e.transitionTypes = null, t;
		}(e), r = 10262) : (T2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
			return lt(e, t);
		}(_t, function() {
			return c3(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), u0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = N.T, N.T = null, i = P.p, P.p = 2, a = K, K |= 4;
			try {
				dv(e, t, n);
			} finally {
				K = a, P.p = i, N.T = r;
			}
		}
		g2 = 1, u0 ? C2 = Tb(o, e.containerInfo, T2, r3, i3, n3, a3, c3, t3, null, null) : (r3(), i3(), a3());
	}
	function t3(e) {
		g2 !== 0 && (0, _2.onRecoverableError)(e, { componentStack: null });
	}
	function n3() {
		g2 === 3 && (g2 = 0, iy(v2, _2), g2 = 4);
	}
	function r3() {
		if (g2 === 1) {
			g2 = 0;
			var e = _2, t = v2, n = y2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = N.T, N.T = null;
				var i = P.p;
				P.p = 2;
				var a = K;
				K |= 4;
				try {
					cv = lv = !1, ey(t, e, n), n = nb;
					var o = ys(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && vs(s.ownerDocument.documentElement, s)) {
						if (c !== null && bs(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = _s(s, h), v = _s(s, g);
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
					T5 = !!tb, nb = tb = null;
				} finally {
					K = a, P.p = i, N.T = r;
				}
			}
			e.current = t, g2 = 2;
		}
	}
	function i3() {
		if (g2 === 2) {
			g2 = 0;
			var e = _2, t = v2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = N.T, N.T = null;
				var r = P.p;
				P.p = 2;
				var i = K;
				K |= 4;
				try {
					pv(e, t.alternate, t);
				} finally {
					K = i, P.p = r, N.T = n;
				}
			}
			g2 = 3;
		}
	}
	function a3() {
		if (g2 === 4 || g2 === 3) {
			g2 = 0;
			var e = C2;
			C2 = null, ft();
			var t = _2, n = v2, r = y2, i = S2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? g2 = 5 : (g2 = 0, v2 = _2 = null, o3(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (h2 = null), vn(r), n = n.stateNode, Ct && typeof Ct.onCommitFiberRoot == "function") try {
				Ct.onCommitFiberRoot(St, n, void 0, (n.current.flags & 128) == 128);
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
			if (i = w2, o = T2, T2 = null, i !== null && (w2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			y2 & 3 && s3(), x3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === e4 ? E2++ : (E2 = 0, e4 = t) : (E2 = 0, e4 = null), S3(0, !1);
		}
	}
	function o3(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, id(t));
	}
	function s3() {
		return C2 !== null && (C2.skipTransition(), C2 = null), r3(), i3(), a3(), c3();
	}
	function c3() {
		if (g2 !== 5) return !1;
		var e = _2, t = b2;
		b2 = 0;
		var n = vn(y2), r = N.T, i = P.p;
		try {
			P.p = 32 > n ? 32 : n, N.T = null, n = x2, x2 = null;
			var a = _2, o = y2;
			if (g2 = 0, v2 = _2 = null, y2 = 0, K & 6) throw Error(s(331));
			var c = K;
			if (K |= 4, yy(a.current), dy(a, a.current, o, n), K = c, S3(0, !1), Ct && typeof Ct.onPostCommitFiberRoot == "function") try {
				Ct.onPostCommitFiberRoot(St, a);
			} catch {}
			return !0;
		} finally {
			P.p = i, N.T = r, o3(e, t);
		}
	}
	function l3(e, t, n) {
		t = ml(n, t), t = Eg(e.stateNode, t, 2), (e = hf(e, t, 2)) !== null && (fn(e, 2), x3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) l3(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				l3(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (h2 === null || !h2.has(r))) {
					e = ml(n, e), n = e_(2), (r = hf(t, n, 2)) !== null && (t_(n, r, t, e), fn(r, 2), x3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function u3(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Cy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (e2 = !0, i.add(n), e = d3.bind(null, e, t, n), t.then(e, e));
	}
	function d3(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (n2 === 4 || n2 === 3 && (Y & 62914560) === Y && 300 > pt() - d2 ? K & 2 ? a2 |= n : d4(e, 0) : a2 |= n, s2 === Y && (s2 = 0)), x3(e);
	}
	function f3(e, t) {
		t === 0 && (t = un()), (e = Ec(e, t)) !== null && (fn(e, t), x3(e));
	}
	function p3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), f3(e, n);
	}
	function m3(e, t) {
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
			default: throw Error(s(314));
		}
		r !== null && r.delete(t), f3(e, n);
	}
	var h3 = null, g3 = null, _3 = !1, v3 = !1, y3 = !1, b3 = 0;
	function x3(e) {
		e !== g3 && e.next === null && (g3 === null ? h3 = g3 = e : g3 = g3.next = e), v3 = !0, _3 || (_3 = !0, pb(function() {
			K & 6 ? lt(ht, C3) : w3();
		}));
	}
	function S3(e, t) {
		if (!y3 && v3) {
			y3 = !0;
			do
				for (var n = !1, r = h3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Tt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, e6(r, a));
						} else a = Y, !((a = on(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || sn(r, a) || (n = !0, e6(r, a));
					}
					r = r.next;
				}
			while (n);
			y3 = !1;
		}
	}
	function C3() {
		w3();
	}
	function w3() {
		v3 = _3 = !1;
		var e = 0;
		b3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== cb && (cb = e, !0) : (cb = null, !1);
		}() && (e = b3);
		for (var t = pt(), n = null, r = h3; r !== null;) {
			var i = r.next, a = T3(r, t);
			a === 0 ? (r.next = null, n === null ? h3 = i : n.next = i, i === null && (g3 = n)) : (n = r, (e !== 0 || a & 3) && (v3 = !0)), r = i;
		}
		g2 !== 0 && g2 !== 5 || S3(e, !1), b3 !== 0 && (b3 = 0);
	}
	function T3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Tt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ln(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = on(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ut(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || sn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && ut(r), vn(n)) {
				case 2:
				case 8:
					n = gt;
					break;
				case 32:
					n = _t;
					break;
				case 268435456:
					n = yt;
					break;
				default: n = _t;
			}
			return r = E3.bind(null, e), n = lt(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ut(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function E3(e, t) {
		if (g2 !== 0 && g2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (s3() && e.callbackNode !== n) return null;
		var r = Y;
		return (r = on(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (a4(e, r, t), T3(e, pt()), e.callbackNode != null && e.callbackNode === n ? E3.bind(null, e) : null);
	}
	function e6(e, t) {
		if (s3()) return null;
		a4(e, t, !0);
	}
	function t6() {
		if (b3 === 0) {
			var e = ld;
			e === 0 && (e = tn, !((tn <<= 1) & 261888) && (tn = 256)), b3 = e;
		}
		return b3;
	}
	function n6(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : gi(e);
	}
	function r6(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = n6((i[Cn] || null).action), o = r.submitter;
			o && (t = (t = o[Cn] || null) ? n6(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
			var s = new da("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (b3 !== 0) {
								var e = new FormData(i, o);
								Th(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), Th(n, {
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
	}
	for (var i6 = 0; i6 < pc.length; i6++) {
		var a6 = pc[i6];
		mc(a6.toLowerCase(), "on" + (a6[0].toUpperCase() + a6.slice(1)));
	}
	mc(ac, "onAnimationEnd"), mc(oc, "onAnimationIteration"), mc(sc, "onAnimationStart"), mc("dblclick", "onDoubleClick"), mc("focusin", "onFocus"), mc("focusout", "onBlur"), mc(cc, "onTransitionRun"), mc(lc, "onTransitionStart"), mc(uc, "onTransitionCancel"), mc(dc, "onTransitionEnd"), mr("onMouseEnter", ["mouseout", "mouseover"]), mr("onMouseLeave", ["mouseout", "mouseover"]), mr("onPointerEnter", ["pointerout", "pointerover"]), mr("onPointerLeave", ["pointerout", "pointerover"]), pr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), pr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), pr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), pr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), pr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), pr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var o6 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), s6 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(o6));
	function c6(e, t) {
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
						yc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						yc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Tn];
		n === void 0 && (n = t[Tn] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (f6(t, e, 2, !1), n.add(r));
	}
	function l6(e, t, n) {
		var r = 0;
		t && (r |= 4), f6(n, e, r, t);
	}
	var u6 = "_reactListening" + Math.random().toString(36).slice(2);
	function d6(e) {
		if (!e[u6]) {
			e[u6] = !0, dr.forEach(function(t) {
				t !== "selectionchange" && (s6.has(t) || l6(t, !1, e), l6(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[u6] || (t[u6] = !0, l6("selectionchange", !1, t));
		}
	}
	function f6(e, t, n, r) {
		switch (a7(t)) {
			case 2:
				var i = E5;
				break;
			case 8:
				i = e7;
				break;
			default: i = t7;
		}
		n = i.bind(null, t, n, e), i = void 0, !ea || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function p6(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var l = o.tag;
					if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if ((o = ar(s)) === null) return;
					if ((l = o.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		wi(function() {
			var r = a, i = yi(n), o = [];
			e: {
				var s = fc.get(e);
				if (s !== void 0) {
					var l = da, u = e;
					switch (e) {
						case "keypress": if (oa(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = no;
							break;
						case "focusin":
							u = "focus", l = ba;
							break;
						case "focusout":
							u = "blur", l = ba;
							break;
						case "beforeblur":
						case "afterblur":
							l = ba;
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
							l = va;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ya;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = ao;
							break;
						case ac:
						case oc:
						case sc:
							l = xa;
							break;
						case dc:
							l = oo;
							break;
						case "scroll":
						case "scrollend":
							l = pa;
							break;
						case "wheel":
							l = so;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Sa;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = ro;
							break;
						case "submit":
							l = io;
							break;
						case "toggle":
						case "beforetoggle": l = co;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Ti(m, p)) != null && d.push(m6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (s = new l(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", l && n !== vi && (u = n.relatedTarget || n.fromElement) && (ar(u) || u[wn])) break e;
					(s || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, s ? (l = n.relatedTarget || n.toElement, s = r, (l = l ? ar(l) : null) !== null && (f = c(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (s = null, l = r), s !== l && (d = va, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = ro, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = s == null ? u : sr(s), h = l == null ? u : sr(l), u = new d(g, m + "leave", s, n, i), u.target = f, u.relatedTarget = h, g = null, ar(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && l ? T(s, l, g6) : null, s !== null && _6(o, u, s, d, !1), l !== null && f !== null && _6(o, f, l, d, !0)));
				}
				e: {
					if (s = r ? sr(r) : window, (l = s.nodeName && s.nodeName.toLowerCase()) === "select" || l === "input" && s.type === "file") var _ = ns;
					else if (Co(s)) {
						if (rs) _ = fs;
						else {
							_ = us;
							var v = ls;
						}
					} else !(l = s.nodeName) || l.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && pi(r.elementType) && (_ = ns) : _ = ds;
					if (_ &&= _(e, r)) {
						wo(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? sr(r) : window, e) {
					case "focusin":
						(Co(v) || v.contentEditable === "true") && (Ss = v, Cs = r, ws = null);
						break;
					case "focusout":
						ws = Cs = Ss = null;
						break;
					case "mousedown":
						Ts = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Ts = !1, Es(o, n, i);
						break;
					case "selectionchange": if (xs) break;
					case "keydown":
					case "keyup": Es(o, n, i);
				}
				var y;
				if (uo) e: {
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
				else yo ? _o(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (mo && n.locale !== "ko" && (yo || b !== "onCompositionStart" ? b === "onCompositionEnd" && yo && (y = aa()) : (na = i, ra = "value" in na ? na.value : na.textContent, yo = !0)), v = h6(r, b), 0 < v.length && (b = new Ca(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), (y || (y = vo(n)) !== null) && (b.data = y))), (y = po ? bo(e, n) : xo(e, n)) && (b = h6(r, "onBeforeInput"), 0 < b.length && (v = new Ca("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), r6(o, e, r, n, i);
			}
			c6(o, t);
		});
	}
	function m6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function h6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = Ti(e, n)) != null && r.unshift(m6(e, i, a)), (i = Ti(e, t)) != null && r.push(m6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function g6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function _6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Ti(n, a)) != null && o.unshift(m6(n, l, c)) : i || (l = Ti(n, a)) != null && o.push(m6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var v6 = /\r\n?/g, y6 = /\u0000|\uFFFD/g;
	function b6(e) {
		return (typeof e == "string" ? e : "" + e).replace(v6, "\n").replace(y6, "");
	}
	function x6(e, t) {
		return t = b6(t), b6(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || li(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && li(e, "" + r);
				else return;
				break;
			case "className":
				xr(e, "class", r);
				break;
			case "tabIndex":
				xr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				xr(e, n, r);
				break;
			case "style":
				fi(e, r, a);
				return;
			case "data": if (t !== "object") {
				xr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = gi(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof a == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = gi(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = _i);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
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
				n = gi(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Q("beforetoggle", e), Q("toggle", e), br(e, "popover", r);
				break;
			case "xlinkActuate":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				br(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = mi.get(n) || n, br(e, n, r);
			else return;
		}
		R = !0;
	}
	function S6(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				fi(e, r, a);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") li(e, r);
				else if (typeof r == "number" || typeof r == "bigint") li(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = _i);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!fr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[Cn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					R = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : br(e, n, r);
				}
				return;
		}
		R = !0;
	}
	function C6(e, t, n) {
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
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(s(137, t));
						default: $(e, t, a, o, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							o = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(s(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				ii(e, a, c, l, u, o, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (c = n[i]) != null) switch (i) {
					case "value":
						a = c;
						break;
					case "defaultValue":
						o = c;
						break;
					case "multiple": r = c;
					default: $(e, t, i, c, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && oi(e, !!r, n, !0) : oi(e, !!r, t, !1);
				return;
			case "textarea":
				for (o in Q("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (c = n[o]) != null) switch (o) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						a = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(s(91));
						break;
					default: $(e, t, o, c, n, null);
				}
				ci(e, r, i, a);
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
				for (r = 0; r < o6.length; r++) Q(o6[r], e);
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
					case "dangerouslySetInnerHTML": throw Error(s(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (pi(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && S6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	var w6 = {};
	function T6(e, t, n, r) {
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
				var i = null, a = null, o = null, c = null, l = null, u = null, d = null;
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
							m !== f && (R = !0), a = m;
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
							m !== f && (R = !0), o = m;
							break;
						case "defaultValue":
							m !== f && (R = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(s(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				ri(e, o, c, l, u, d, a, i);
				return;
			case "select":
				for (a in m = o = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						a !== l && (R = !0), p = a;
						break;
					case "defaultValue":
						a !== l && (R = !0), c = a;
						break;
					case "multiple": a !== l && (R = !0), o = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? oi(e, !!n, n ? [] : "", !1) : oi(e, !!n, t, !0)) : oi(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case "value":
						i !== a && (R = !0), p = i;
						break;
					case "defaultValue":
						i !== a && (R = !0), m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(s(91));
						break;
					default: i !== a && $(e, t, o, i, r, a);
				}
				si(e, p, m);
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
						if (p != null) throw Error(s(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (pi(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && S6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || S6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function E6(e) {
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
	function eb() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && E6(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && E6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
	}
	var tb = null, nb = null;
	function rb(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function ib(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function ab(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function ob(e, t, n, r) {
		return n = rb(n).createElement(e), n[Sn] = r, n[Cn] = t, C6(n, e, t), lr(n), n;
	}
	function sb(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var cb = null, lb = typeof setTimeout == "function" ? setTimeout : void 0, ub = typeof clearTimeout == "function" ? clearTimeout : void 0, db = typeof Promise == "function" ? Promise : void 0, fb = typeof requestAnimationFrame == "function" ? requestAnimationFrame : lb, pb = typeof queueMicrotask == "function" ? queueMicrotask : db === void 0 ? lb : function(e) {
		return db.resolve(null).then(e).catch(mb);
	};
	function mb(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function hb(e) {
		return e === "head";
	}
	function gb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), w7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") lx(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, lx(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[nr] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && lx(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		w7(t);
	}
	function _b(e, t) {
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
	function vb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function yb(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function bb(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function xb(e) {
		return bb(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return bb(t, n, e);
	}
	function Cb(e) {
		return e.documentElement.clientHeight;
	}
	function wb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Tb(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if ((u += o5(f)) > l5) {
									s.length = o;
									break;
								}
								f = new Promise(wb.bind(f)), s.push(f);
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
	}
	function Eb(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Eb.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : E({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Eb.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Eb.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function e8(e) {
		return {
			name: e,
			group: new Eb("group", e),
			imagePair: new Eb("image-pair", e),
			old: new Eb("old", e),
			new: new Eb("new", e)
		};
	}
	function t8(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	t8.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (o8(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = i8(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), m(this._fragmentFiber.child, !1, n8, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function n8(e, t, n, r) {
		return y(e).addEventListener(t, n, r), !1;
	}
	t8.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = o8(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = i8(i.optionsOrUseCapture), m(this._fragmentFiber.child, !1, r8, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function r8(e, t, n, r) {
		return y(e).removeEventListener(t, n, r), !1;
	}
	function i8(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function a8(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function o8(e, t, n, r) {
		if (e.length === 0) return -1;
		r = a8(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && a8(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	t8.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = y(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, i8(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, i8(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, t8.prototype.focus = function(e) {
		m(this._fragmentFiber.child, !0, s8, e, void 0, void 0);
	};
	function s8(e, t) {
		return e.tag !== 6 && (e = y(e), ox(e, t));
	}
	t8.prototype.focusLast = function(e) {
		var t = [];
		m(this._fragmentFiber.child, !0, c8, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !s8(t[n], e); n--);
	};
	function c8(e, t) {
		return t.push(e), !1;
	}
	t8.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = y(e), (e = rb(e).activeElement) !== null && m(this._fragmentFiber.child, !1, l8, e, void 0, void 0));
	};
	function l8(e, t) {
		return e.tag === 6 ? !1 : (e = y(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	t8.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), m(this._fragmentFiber.child, !1, u8, e, void 0, void 0);
	};
	function u8(e, t) {
		return e.tag === 6 || (e = y(e), t.observe(e)), !1;
	}
	t8.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), m(this._fragmentFiber.child, !1, d8, e, void 0, void 0);
			for (var n = t = 0; n < f8.length; n++) {
				var r = f8[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : f8[t++] = r;
			}
			f8.length = t;
		}
	};
	function d8(e, t) {
		return e.tag === 6 || (e = y(e), t.unobserve(e)), !1;
	}
	var f8 = [], p8 = !1;
	function m8(e, t, n) {
		f8.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), p8 || (p8 = !0, function(e) {
			fb(function() {
				fb(function(t) {
					return e(t);
				});
			});
		}(function() {
			p8 = !1;
			var e = f8;
			f8 = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	t8.prototype.getClientRects = function() {
		var e = [];
		return m(this._fragmentFiber.child, !1, h8, e, void 0, void 0), e;
	};
	function h8(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = y(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	t8.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : y(t).getRootNode(e);
	}, t8.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		m(this._fragmentFiber.child, !1, c8, n, void 0, void 0);
		var r = y(t);
		if (n.length === 0) {
			if (n = r, g(this._fragmentFiber)) {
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
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = _(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = y(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = y(n[0]), i = y(n[n.length - 1]);
		var a = g(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || g8(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function g8(e, t, n, r, i) {
		var a = ar(i);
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
				for (a = t, t = h(t); a !== null;) {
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
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = T(n, a, w)) === null ? t = !1 : (m(t, !0, S, a, n), a = b, b = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = T(r, a, w)) === null ? t = !1 : (m(t, !0, C, a, r), a = b, x = b = null, t = a !== null)), t) : !1;
	}
	function _8(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	t8.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(s(566));
		var t = [];
		m(this._fragmentFiber.child, !1, c8, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = _(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = y(r), _8(e, n);
				return;
			}
			if ((r = y(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = y(i), _8(i, n)) : y(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function v8(e, t) {
		return e = y(e), y8(e, t), !1;
	}
	function y8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function b8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, i8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < f8.length; i++) {
				var a = f8[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (f8[r++] = a);
			}
			f8.length = r, n.observe(e);
		}), y8(e, t));
	}
	function x8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, i8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? m8(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function S8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					S8(n), ir(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function C8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[nr]) switch (t) {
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
			if ((e = nx(e.nextSibling)) === null) break;
		}
		return null;
	}
	function w8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = nx(e.nextSibling)) === null) return null;
		return e;
	}
	function T8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = nx(e.nextSibling)) === null) return null;
		return e;
	}
	function E8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function ex(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function tx(e, t) {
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
	function nx(e) {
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
	var rx = null;
	function ix(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return nx(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function ax(e) {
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
	function ox(e, t) {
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
	}
	function sx(e, t, n) {
		switch (t = rb(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(s(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(s(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(s(454));
				return e;
			default: throw Error(s(451));
		}
	}
	function cx(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, w6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === _i && (e.onclick = null), ir(e);
	}
	function lx(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		ir(e);
	}
	var ux = /* @__PURE__ */ new Map(), dx = /* @__PURE__ */ new Set();
	function fx(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var px = P.d;
	P.d = {
		f: function() {
			var e = px.f(), t = l4();
			return e || t;
		},
		r: function(e) {
			var t = or(e);
			t !== null && t.tag === 5 && t.type === "form" ? eg(t) : px.r(e);
		},
		D: function(e) {
			px.D(e), hx("dns-prefetch", e, null);
		},
		C: function(e, t) {
			px.C(e, t), hx("preconnect", e, t);
		},
		L: function(e, t, n) {
			px.L(e, t, n);
			var r = mx;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + ni(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + ni(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + ni(n.imageSizes) + "\"]")) : i += "[href=\"" + ni(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = _x(e);
						break;
					case "script": a = xx(e);
				}
				if (!(ux.has(a) || (e = E({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), ux.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(vx(a)) || t === "script" && r.querySelector(Sx(a))))) {
					var o = r.createElement("link");
					C6(o, "link", e), t === "style" && (o[rr] = !0, o.onload = o.onerror = function() {
						ur(o);
					}), lr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			px.m(e, t);
			var n = mx;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + ni(r) + "\"][href=\"" + ni(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = xx(e);
				}
				if (!ux.has(a) && (e = E({
					rel: "modulepreload",
					href: e
				}, t), ux.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(Sx(a))) return;
					}
					r = n.createElement("link"), C6(r, "link", e), lr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			px.X(e, t);
			var n = mx;
			if (n && e) {
				var r = cr(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = E({
					src: e,
					async: !0
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), lr(a), C6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			px.S(e, t, n);
			var r = mx;
			if (r && e) {
				var i = cr(r).hoistableStyles, a = _x(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(vx(a))) s.loading = 5;
					else {
						e = E({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = ux.get(a)) && Tx(e, n);
						var c = o = r.createElement("link");
						lr(c), C6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, wx(o, t, r);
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
			px.M(e, t);
			var n = mx;
			if (n && e) {
				var r = cr(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = E({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), lr(a), C6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var mx = typeof document > "u" ? null : document;
	function hx(e, t, n) {
		var r = mx;
		if (r && typeof t == "string" && t) {
			var i = ni(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), dx.has(i) || (dx.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), C6(t, "link", e), lr(t), r.head.appendChild(t)));
		}
	}
	function gx(e, t, n, r) {
		var i = (i = Se.current) ? fx(i) : null;
		if (!i) throw Error(s(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = _x(n.href), t = cr(i).hoistableStyles, (r = t.get(n)) || (r = {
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
					e = _x(n.href);
					var a = cr(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(vx(e))) ? a._p || (o.instance = a, o.state.loading = 5) : ((a = ux.get(e)) || (a = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, ux.set(e, a)), bx(i, e, a, o.state))), t && r === null) throw Error(s(528, ""));
					return o;
				}
				if (t && r !== null) throw Error(s(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = xx(n), t = cr(i).hoistableScripts, (r = t.get(n)) || (r = {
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
			default: throw Error(s(444, e));
		}
	}
	function _x(e) {
		return "href=\"" + ni(e) + "\"";
	}
	function vx(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function yx(e) {
		return E({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function bx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[rr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[rr] = !0, t.onload = t.onerror = ur.bind(null, t), C6(t, "link", n), lr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function xx(e) {
		return "[src=\"" + ni(e) + "\"]";
	}
	function Sx(e) {
		return "script[async]" + e;
	}
	function Cx(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + ni(n.href) + "\"]");
				if (r) return t.instance = r, lr(r), r;
				var i = E({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), lr(r), C6(r, "style", i), wx(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = _x(n.href);
				var a = e.querySelector(vx(i));
				if (a) return t.state.loading |= 4, t.instance = a, lr(a), a;
				r = yx(n), (i = ux.get(i)) && Tx(r, i), a = (e.ownerDocument || e).createElement("link"), lr(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), C6(a, "link", r), t.state.loading |= 4, wx(a, n.precedence, e), t.instance = a;
			case "script": return a = xx(n.src), (i = e.querySelector(Sx(a))) ? (t.instance = i, lr(i), i) : (r = n, (i = ux.get(a)) && (r = E({}, n), Ex(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), lr(i), C6(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(s(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, wx(r, n.precedence, e));
		return t.instance;
	}
	function wx(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function Tx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Ex(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var e5 = null;
	function t5(e, t, n) {
		if (e5 === null) {
			var r = /* @__PURE__ */ new Map(), i = e5 = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = e5, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[nr] || a[Sn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function n5(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function r5(e, t, n) {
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
	}
	function i5(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function a5(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function o5(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function s5(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += o5(t), e.suspenseyImages.push(t)), e = p5.bind(e), t.decode().then(e, e));
	}
	function c5(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = _x(r.href), a = t.querySelector(vx(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = f5.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, lr(a);
					return;
				}
				a = t.ownerDocument || t, r = yx(r), (i = ux.get(i)) && Tx(r, i), a = a.createElement("link"), lr(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), C6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = f5.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var l5 = 0;
	function u5(e, t) {
		return e.stylesheets && e.count === 0 && h5(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && h5(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && l5 === 0 && (l5 = 62500 * eb());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && h5(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > l5 ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function d5(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) h5(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function f5() {
		this.count--, d5(this);
	}
	function p5() {
		this.imgCount--, d5(this);
	}
	var m5 = null;
	function h5(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, m5 = /* @__PURE__ */ new Map(), t.forEach(g5, e), m5 = null, f5.call(e));
	}
	function g5(e, t) {
		if (!(t.state.loading & 4)) {
			var n = m5.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), m5.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = f5.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var _5 = {
		$$typeof: te,
		Provider: null,
		Consumer: null,
		_currentValue: _e,
		_currentValue2: _e,
		_threadCount: 0
	};
	function v5(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = dn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = dn(0), this.hiddenUpdates = dn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function y5(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new v5(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = il(3, null, null, t), e.current = a, a.stateNode = e, t = rd(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, ff(a), e;
	}
	function b5(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = nl : nl;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = mf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = hf(e, r, t)) !== null && (i4(n, e, t), gf(n, e, t));
	}
	function x5(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function S5(e, t) {
		x5(e, t), (e = e.alternate) && x5(e, t);
	}
	function C5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ec(e, 67108864);
			t !== null && i4(t, e, 67108864), S5(e, 67108864);
		}
	}
	function w5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = t4();
			t = _n(t);
			var n = Ec(e, t);
			n !== null && i4(n, e, t), S5(e, t);
		}
	}
	var T5 = !0;
	function E5(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 2, t7(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function e7(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 8, t7(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function t7(e, t, n, r) {
		if (T5) {
			var i = n7(r);
			if (i === null) p6(e, t, r, r7, n), m7(e, r);
			else if (g7(i, e, t, n, r)) r.stopPropagation();
			else if (m7(e, r), t & 4 && -1 < p7.indexOf(e)) {
				for (; i !== null;) {
					var a = or(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = an(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Tt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									x3(a), !(K & 6) && (p2 = pt() + 500, S3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = Ec(a, 2)) !== null && i4(s, a, 2), l4(), S5(a, 2);
					}
					if ((a = n7(r)) === null && p6(e, t, r, r7, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else p6(e, t, r, null, n);
		}
	}
	function n7(e) {
		return e = yi(e), i7(e);
	}
	var r7 = null;
	function i7(e) {
		if (r7 = null, (e = ar(e)) !== null) {
			var t = c(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = l(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = u(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return r7 = e, null;
	}
	function a7(e) {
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
			case "message": switch (mt()) {
				case ht: return 2;
				case gt: return 8;
				case _t:
				case vt: return 32;
				case yt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var o7 = !1, s7 = null, c7 = null, l7 = null, u7 = /* @__PURE__ */ new Map(), d7 = /* @__PURE__ */ new Map(), f7 = [], p7 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function m7(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				s7 = null;
				break;
			case "dragenter":
			case "dragleave":
				c7 = null;
				break;
			case "mouseover":
			case "mouseout":
				l7 = null;
				break;
			case "pointerover":
			case "pointerout":
				u7.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": d7.delete(t.pointerId);
		}
	}
	function h7(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = or(t)) !== null && C5(t), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function g7(e, t, n, r, i) {
		switch (t) {
			case "focusin": return s7 = h7(s7, e, t, n, r, i), !0;
			case "dragenter": return c7 = h7(c7, e, t, n, r, i), !0;
			case "mouseover": return l7 = h7(l7, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return u7.set(a, h7(u7.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, d7.set(a, h7(d7.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function _7(e) {
		var t = ar(e.target);
		if (t !== null) {
			var n = c(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = l(n)) !== null) {
						e.blockedOn = t, bn(e.priority, function() {
							w5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = u(n)) !== null) {
						e.blockedOn = t, bn(e.priority, function() {
							w5(n);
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
	function v7(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = n7(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				vi = r, n.target.dispatchEvent(r), vi = null;
			} else return (t = or(n)) !== null && C5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function y7(e, t, n) {
		v7(e) && n.delete(t);
	}
	function b7() {
		o7 = !1, s7 !== null && v7(s7) && (s7 = null), c7 !== null && v7(c7) && (c7 = null), l7 !== null && v7(l7) && (l7 = null), u7.forEach(y7), d7.forEach(y7);
	}
	function x7(e, n) {
		e.blockedOn === n && (e.blockedOn = null, o7 || (o7 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, b7)));
	}
	var S7 = null;
	function C7(e) {
		S7 !== e && (S7 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			S7 === e && (S7 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (i7(r || n) === null) continue;
					break;
				}
				var a = or(n);
				a !== null && (e.splice(t, 3), t -= 3, Th(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function w7(e) {
		function t(t) {
			return x7(t, e);
		}
		s7 !== null && x7(s7, e), c7 !== null && x7(c7, e), l7 !== null && x7(l7, e), u7.forEach(t), d7.forEach(t);
		for (var n = 0; n < f7.length; n++) {
			var r = f7[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < f7.length && (n = f7[0]).blockedOn === null;) _7(n), n.blockedOn === null && f7.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Cn] || null;
			if (typeof a == "function") o || C7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Cn] || null) s = o.formAction;
					else if (i7(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), C7(n);
			}
		}
	}
	function T7() {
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
	function E7(e) {
		this._internalRoot = e;
	}
	e9.prototype.render = E7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(s(409));
		b5(t.current, t4(), e, t, null, null);
	}, e9.prototype.unmount = E7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			b5(e.current, 2, null, e, null, null), l4(), t[wn] = null;
		}
	};
	function e9(e) {
		this._internalRoot = e;
	}
	e9.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = yn();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < f7.length && t !== 0 && t < f7[n].priority; n++);
			f7.splice(n, 0, e), n === 0 && _7(e);
		}
	};
	var t9 = r.version;
	if (t9 !== "19.3.1") throw Error(s(527, t9, "19.3.1"));
	P.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
		return e = f(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode;
	};
	var n9 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: N,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var r9 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!r9.isDisabled && r9.supportsFiber) try {
			St = r9.inject(n9), Ct = r9;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(s(299));
		var n = !1, r = "", i = xg, a = Sg, o = Cg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = y5(e, 1, !1, null, null, n, r, null, i, a, o, T7), e[wn] = t.current, d6(e), new E7(t);
	};
})), c = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
})), l = /* @__PURE__ */ e(((e) => {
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
})), u = /* @__PURE__ */ e(((e, t) => {
	t.exports = l();
})), d = c(), f = i(), p = u(), m = {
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
	let t = e.sensor_states ?? [];
	if (t.length < 2) return null;
	let n = t.map((e) => `${e.name} ${e.temperature == null ? "not responding" : se(e.temperature)}`).join(", "), r = t.filter((e) => e.temperature != null).length;
	return r ? {
		text: `Average of ${r === t.length ? t.length : `${r} of ${t.length}`} sensors: ${n}`,
		warn: r < t.length
	} : null;
}
function le(e) {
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
function ue(e) {
	return e.window ? e.window.source === "sensor" ? "Window open" : "Window open?" : null;
}
var de = (e) => e ? new Date(e).toLocaleTimeString([], {
	hour: "2-digit",
	minute: "2-digit"
}) : null;
function fe(e) {
	let t = e.window;
	if (!t) return null;
	let n = `${(e.frost ?? 12).toFixed(0)}°`;
	if (t.source === "sensor") return `${t.sensors.length ? t.sensors.join(", ") : "A window"} ${t.sensors.length > 1 ? "are" : "is"} open: the valves are at ${n} until it's closed`;
	if (t.source === "drop") {
		let e = de(t.until);
		return `The room cooled quickly, so a window may be open: the valves are at ${n}${e ? ` until ${e}` : ""}, or until it warms up again`;
	}
	return `${t.valves.join(", ") || "A valve"} closed itself for an open window. The boiler won't fire for this room meanwhile`;
}
function pe(e) {
	return e.boost ? `Boost · ${M(e.boost.remaining)} left` : e.away ? "Away" : e.preheat?.active_for ? `Pre-heating for ${e.preheat.active_for}` : e.mode === "schedule" ? "On the valves' schedule" : e.mode === "off" ? "Off" : "Manual";
}
// src/Overview.tsx
var me = [
	30,
	60,
	120,
	180
];
function he({ getHass: e, devices: t, status: n, limits: r, onOpenDevice: i, onOpenRoom: a }) {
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
			}), /* @__PURE__ */ p.jsx(ge, {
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
				children: [d.filter(({ c: e }) => c === "all" || c === e).map(({ d: t, c: a }) => /* @__PURE__ */ p.jsx(_e, {
					getHass: e,
					device: t,
					channel: a,
					info: n[t.entry_id]?.[a],
					showDevice: m,
					limits: r,
					onOpen: () => i(t.entry_id, a)
				}, `${t.entry_id}-${a}`)), (c === "all" || c === "heat") && o.map((i) => {
					let o = n[i.receiver ?? t[0]?.entry_id ?? ""]?.heat;
					return /* @__PURE__ */ p.jsx(P, {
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
function ge({ getHass: e, devices: t, status: n, rooms: r }) {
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
var N = [
	30,
	60,
	120,
	180
];
function P({ getHass: e, room: t, showReceiver: n, limits: r, defaultMinutes: i, defaultTemp: a, onOpen: o, page: s }) {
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
	}, b = t.boost ?? null, x = ue(t), S = b ? `${b.temperature}°` : t.window_target == null ? t.target == null ? t.target_range ? `${t.target_range[0]}–${t.target_range[1]}°` : null : `${t.target}°` : `${t.window_target}°`, C = b ? `Boost · ${M(b.remaining)} left` : t.preheat?.active_for ? `Pre-heating for ${t.preheat.active_for}` : `${t.valves.length} valve${t.valves.length === 1 ? "" : "s"}`, w = (e) => Math.min(r?.heat_max ?? 32, Math.max(5, Math.round(e * 2) / 2)), T = Math.min(360, Math.max(15, i)), D = [.../* @__PURE__ */ new Set([...N, T])].sort((e, t) => e - t);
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
			l && /* @__PURE__ */ p.jsx(ve, {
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
function _e({ getHass: e, device: t, channel: n, info: r, showDevice: i, limits: a, onOpen: o, page: s = !1 }) {
	let c = n === "water", { control: l } = g(), u = r?.status ?? null, { busy: d, result: m, send: h } = D(e, t.entry_id, n), y = !!u && u.mode !== "off" && u.heating, b = !u || u.mode === "off" ? "off" : y ? "heating" : "idle", x = !c && u?.setpoint != null && u.setpoint <= 1, C = r?.demand?.on_manual ? r.demand.manual_setpoint : null, w = c || u?.setpoint == null ? null : C ?? (x ? r?.frost_temperature ?? null : u.setpoint), T = [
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
	], E = r?.boost_minutes ?? 30, O = r?.boost_temperature ?? 21, [k, ee] = f.useState(!1), ne = a?.boost_min_temp ?? 5, ie = a?.heat_max ?? 32, ae = (e) => Math.min(ie, Math.max(ne, Math.round(e * 2) / 2)), oe = [.../* @__PURE__ */ new Set([...me, E])].filter((e) => e <= (a?.boost_max_minutes ?? 360)).sort((e, t) => e - t), [se, ce] = f.useState(null), le = f.useRef(void 0);
	f.useEffect(() => () => window.clearTimeout(le.current), []), f.useEffect(() => ce(null), [u?.setpoint, u?.mode]);
	let ue = !c && !!u && u.mode !== "off", de = (e) => {
		let t = ae((se ?? w ?? 20) + e);
		ce(t), window.clearTimeout(le.current), le.current = window.setTimeout(() => {
			h({
				type: "hive_local/target",
				temperature: t
			}, `Set to ${t}°`).then(() => window.setTimeout(() => ce(null), 8e3));
		}, 1200);
	}, fe = se ?? w, pe = (e, t) => h({
		type: "hive_local/boost",
		minutes: e,
		...c ? {} : { temperature: t }
	}, `Boosting for ${M(e)}`).then(() => ee(!1)), he = !!r?.holiday?.holding, ge = u ? he ? "Away at" : C == null ? u.mode === "boost" ? "Boost to" : x && se == null ? "Frost" : u.mode === "manual" ? "Hold at" : "Target" : "Hold at" : "", N = u?.mode === "boost" && !he, P = N ? r?.preheat?.active_for ?? null : null, _e = P != null, F = N && !_e && r?.demand?.active ? j(r.demand.rooms) : null, ye = F != null && !!r?.demand?.on_manual, I = "Waiting for the receiver…";
	u && (I = u.mode === "off" ? "Off" : N ? c ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Boosting ", /* @__PURE__ */ p.jsx(v, {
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
		/* @__PURE__ */ p.jsxs("b", { children: [w, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "fire",
			className: "status-icon"
		})
	] }) : x ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Frost protection ", /* @__PURE__ */ p.jsxs("b", { children: [w, "°"] })] }) : w == null ? "Idle" : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		"Target ",
		/* @__PURE__ */ p.jsxs("b", { children: [w, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "check-circle-outline",
			className: "status-icon done"
		})
	] })), u && _e && (I = /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
		"Pre-heating to ",
		/* @__PURE__ */ p.jsxs("b", { children: [u.setpoint, "°"] }),
		" ",
		/* @__PURE__ */ p.jsx(v, {
			name: "sun-clock",
			className: "status-icon"
		})
	] })), u && F && (I = /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Heating for rooms ", /* @__PURE__ */ p.jsx(v, {
		name: "home-thermometer-outline",
		className: "status-icon"
	})] }));
	let L = r?.holiday ?? null, be = L ? te(L.until) : null;
	u && L && !N && !y && (I = c ? /* @__PURE__ */ p.jsxs(p.Fragment, { children: ["Off while away ", /* @__PURE__ */ p.jsx(v, {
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
	] }));
	let xe = u ? be && !N ? be : _e ? `Pre-heating for ${r?.preheat?.active_for}` : F ? `Heating for ${F}` : u.mode === "boost" ? u.boost_remaining == null ? "Boost" : `Boost · ${M(u.boost_remaining)} left` : u.mode === "schedule" ? "On schedule" : T.find((e) => e.id === u.mode)?.label : "", Se = s;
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
								children: i ? `${t.name} · ${xe}` : xe
							})]
						}),
						/* @__PURE__ */ p.jsx("span", {
							className: "device-status",
							children: I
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
						className: `device-action ${N ? "boosting" : ""}`,
						disabled: d || !u,
						onClick: (e) => {
							e.stopPropagation(), ee(!0);
						},
						children: [
							/* @__PURE__ */ p.jsx(v, { name: _e ? "sun-clock" : F ? "home-thermometer-outline" : "rocket-launch" }),
							" ",
							_e ? "Pre-heating" : F ? "For rooms" : N ? "Boosting" : "Boost"
						]
					})]
				})]
			}),
			Se && /* @__PURE__ */ p.jsx(_, { children: /* @__PURE__ */ p.jsxs("div", {
				className: "device-body",
				children: [
					!c && /* @__PURE__ */ p.jsxs("div", {
						className: "target-row",
						children: [/* @__PURE__ */ p.jsxs("div", {
							className: "target-text",
							children: [/* @__PURE__ */ p.jsx("span", {
								className: "target-label",
								children: ge || "Target"
							}), /* @__PURE__ */ p.jsx("span", {
								className: "muted small",
								children: u ? he && L ? L.until ? `While you're away, until ${A(L.until)}` : "While you're away" : u.mode === "off" ? "Turn the heating on to set a target" : u.mode === "schedule" ? "Until the next scheduled change" : C == null && u.mode === "boost" ? "Keeps the boost time left" : "Held until you change it" : ""
							})]
						}), /* @__PURE__ */ p.jsxs("div", {
							className: "target-control",
							children: [
								/* @__PURE__ */ p.jsx("button", {
									className: "round target-btn",
									disabled: !ue,
									onClick: () => de(-.5),
									"aria-label": "Lower the target",
									children: /* @__PURE__ */ p.jsx(v, { name: "minus" })
								}),
								/* @__PURE__ */ p.jsx("span", {
									className: `target-value ${se == null ? "" : "pending"}`,
									children: fe != null && u?.mode !== "off" ? `${fe.toFixed(1)}°` : "–"
								}),
								/* @__PURE__ */ p.jsx("button", {
									className: "round target-btn",
									disabled: !ue,
									onClick: () => de(.5),
									"aria-label": "Raise the target",
									children: /* @__PURE__ */ p.jsx(v, { name: "plus" })
								})
							]
						})]
					}),
					L && /* @__PURE__ */ p.jsxs("div", {
						className: "holiday-row",
						children: [
							/* @__PURE__ */ p.jsx(v, { name: "bag-suitcase" }),
							/* @__PURE__ */ p.jsxs("span", {
								className: "holiday-text",
								children: [
									L.until ? be : "Away until you're back",
									", then back to ",
									L.restore_mode === "schedule" ? "the schedule" : T.find((e) => e.id === L.restore_mode)?.label.toLowerCase()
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
					u && !L && !_e && (!F || ye) && u.mode !== "schedule" && /* @__PURE__ */ p.jsx(re, {
						text: N && !F ? "Boosting instead of your schedule" : "Your schedule isn't being used",
						busy: d,
						onClick: () => h({ type: "hive_local/back_to_schedule" }, "Following the schedule")
					}),
					/* @__PURE__ */ p.jsx("div", {
						className: "segmented full",
						children: T.map((e) => /* @__PURE__ */ p.jsx("button", {
							className: u?.mode === e.id || (_e || F && !ye) && e.id === "schedule" || ye && e.id === "manual" ? "on" : "",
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
			k && /* @__PURE__ */ p.jsx(ve, {
				title: _e ? "Pre-heating" : F ? "Heating for rooms" : N ? "Boosting" : "Boost",
				subtitle: i ? `${t.name} · ${S[n]}` : S[n],
				water: c,
				boosting: N,
				preheatFor: P,
				demandFor: F,
				demandManual: ye,
				remaining: u?.boost_remaining ?? null,
				boostTarget: N ? u?.setpoint ?? null : null,
				defaultMinutes: E,
				defaultTemp: O,
				durations: oe,
				clampTemp: ae,
				busy: d,
				onBoost: pe,
				onStop: () => h({ type: "hive_local/cancel_boost" }, F ? ye ? "Back to Manual" : "Back to the schedule" : "Boost cancelled").then(() => ee(!1)),
				onClose: () => ee(!1)
			})
		]
	});
}
function ve({ title: e, subtitle: t, water: n, boosting: r, preheatFor: i, demandFor: a, demandManual: o, remaining: s, boostTarget: c, defaultMinutes: l, defaultTemp: u, durations: d, clampTemp: m, busy: h, onBoost: g, onStop: _, onClose: y }) {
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
var F = [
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
function ye({ title: e, subtitle: t, tab: n, onTab: r, onBack: i }) {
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
		children: F.map((e) => /* @__PURE__ */ p.jsx("button", {
			role: "tab",
			"aria-selected": e.id === n,
			className: e.id === n ? "on" : "",
			onClick: () => r(e.id),
			children: e.label
		}, e.id))
	})] });
}
// src/Preheat.tsx
var I = [
	60,
	90,
	120,
	180
], L = [
	15,
	30,
	45,
	60
];
function be(e) {
	return e < 60 ? `${e} min` : `${e / 60} h`.replace(".5 h", "½ h");
}
function xe({ getHass: e, device: t, info: n }) {
	let { busy: r, result: i, send: a } = D(e, t.entry_id, "heat");
	return /* @__PURE__ */ p.jsx(Ce, {
		info: n,
		busy: r,
		result: i,
		send: (e, t) => a({
			type: "hive_local/preheat",
			...e
		}, t)
	});
}
function Se({ getHass: e, room: t }) {
	let [n, r] = f.useState(!1), [i, a] = f.useState(null);
	return t.preheat ? /* @__PURE__ */ p.jsx(Ce, {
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
function Ce({ info: e, busy: t, result: n, send: r, room: i }) {
	let a = i ? "this room" : "your home", o = [.../* @__PURE__ */ new Set([...I, e.max_lead])].sort((e, t) => e - t), s, c = i && i.mode !== "schedule";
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
						children: we(e, i ? "This room" : "Your home")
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
						children: be(n)
					}, n))
				})]
			}),
			!i && e.early_stop && /* @__PURE__ */ p.jsx(Te, {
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
function we(e, t) {
	return e.rate == null ? "Before the scheduled time" : e.slope != null && e.rate_now != null && e.outdoor != null ? `${t} warms about ${e.rate_now.toFixed(1)}° an hour at ${Math.round(e.outdoor)}° outside` : `${t} warms about ${e.rate.toFixed(1)}° an hour`;
}
function Te({ info: e, busy: t, send: n }) {
	let r = [.../* @__PURE__ */ new Set([...L, e.max_lead])].sort((e, t) => e - t), i;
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
				children: be(r)
			}, r))
		})]
	})] });
}
// src/ScheduleLibrary.tsx
var Ee = (e) => e[0].toUpperCase() + e.slice(1, 3), et = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit"
}), tt = new Intl.DateTimeFormat(void 0, {
	weekday: "short",
	day: "numeric",
	month: "short"
}), nt = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function rt(e, t) {
	return x.filter((n) => t[n]?.length && JSON.stringify(t[n]) !== JSON.stringify(e[n]));
}
function it(e) {
	return e.length ? e.length === 7 ? "Different every day" : `Different on ${e.map(Ee).join(", ")}` : "Same as now";
}
function at(e, t) {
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
function ot({ title: e, intro: t, onClose: n, children: r }) {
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
function st({ getHass: e, which: t, noun: n, current: r, onRestore: i, onClose: a }) {
	let { library: o, error: s } = at(e, t), c = o?.versions ?? [];
	return /* @__PURE__ */ p.jsxs(ot, {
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
					let n = rt(r, e.schedule), a = function(e) {
						let t = /* @__PURE__ */ new Date(e * 1e3), n = Math.round((nt(/* @__PURE__ */ new Date()) - nt(t)) / 864e5);
						return `${n === 0 ? "Today" : n === 1 ? "Yesterday" : tt.format(t)}, ${et.format(t)}`;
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
										it(n)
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
function ct({ getHass: e, which: t, current: n, onApply: r, onClose: i }) {
	let { library: a, setLibrary: o, error: s, setError: c } = at(e, t), [l, u] = f.useState(""), [d, m] = f.useState(!1), [h, _] = f.useState(null), [y, b] = f.useState(null), S = a?.profiles ?? [], C = a?.presets ?? [], w = !x.some((e) => n[e]?.length), { admin: T } = g(), D = async (n) => {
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
	return /* @__PURE__ */ p.jsxs(ot, {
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
					let t = rt(n, e.schedule);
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
										it(t)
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
					let t = rt(n, e.schedule);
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
									children: it(t)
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
var lt = [
	"monday",
	"tuesday",
	"wednesday",
	"thursday",
	"friday"
], ut = ["saturday", "sunday"], dt = (e) => e[0].toUpperCase() + e.slice(1, 3), ft = (e) => {
	let [t, n] = e.split(":").map(Number);
	return t * 60 + n;
};
function pt({ getHass: e, device: t, channel: n, limits: r, mode: i, preheatFor: a, demandFor: o, source: s }) {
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
			r.length && !t.note && (t.note = `${r.map(dt).join(", ")} ${r.length === 1 ? "was" : "were"} written by an older Hive Local in a way the receiver doesn't take as off, so the water may come on in an off slot. Save to write ${r.length === 1 ? "it" : "them"} again.`), u(t.edited ?? t.schedule), m(t.edited ? t.schedule : i);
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
		[h]: [...e].sort((e, t) => ft(e.time) - ft(t.time))
	})), te = () => {
		let e = A[A.length - 1], t = e ? mt(A, ft(e.time) + 60) : "06:00", n = T ? r.water_on : e?.setpoint ?? 20;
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
	}), ge = (e, t) => {
		u((t) => ({
			...t,
			...e
		})), oe(null), ue(null), b({
			kind: "ok",
			text: `${t}. Check it, then Save to write it to the ${O}.`
		});
	}, N = x.filter((e) => JSON.stringify(l[e]) !== JSON.stringify(d[e])), P = x[(x.indexOf(h) + 1) % 7], _e = (l[P] ?? [])[0]?.time, ve = (e) => T ? e.setpoint < r.water_on : _t(e.setpoint, r), F = "Stored on the receiver, so it keeps running without Home Assistant.";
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
										title: `Copy ${dt(h)} to…`,
										"aria-label": `Copy ${dt(h)} to…`,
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
													ce(!1), ne(lt);
												},
												children: [
													"Copy ",
													dt(h),
													" to weekdays"
												]
											}),
											/* @__PURE__ */ p.jsxs("button", {
												role: "menuitem",
												onClick: () => {
													ce(!1), ne(ut);
												},
												children: [
													"Copy ",
													dt(h),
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
													dt(h),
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
					children: [e[0].toUpperCase(), N.includes(e) && /* @__PURE__ */ p.jsx("i", {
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
						let n = A[t + 1]?.time ?? (_e ? `${_e} (${dt(P)})` : "00:00"), i = ve(e);
						return /* @__PURE__ */ p.jsxs("button", {
							className: "slot",
							onClick: () => oe(t),
							disabled: S || !c,
							children: [
								/* @__PURE__ */ p.jsx("span", {
									className: `slot-badge ${i ? "off" : ""}`,
									style: i ? void 0 : { borderColor: T ? "var(--hl-brand)" : ht(e.setpoint, re, r) },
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
						title: `Changed: ${N.map(dt).join(", ")}`,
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
			de && le === "versions" && /* @__PURE__ */ p.jsx(st, {
				getHass: e,
				which: de,
				noun: O,
				current: l,
				onRestore: (e, t) => ge(e.schedule, `Restored the version from ${t}`),
				onClose: () => ue(null)
			}),
			de && le === "profiles" && /* @__PURE__ */ p.jsx(ct, {
				getHass: e,
				which: de,
				current: l,
				onApply: (e) => ge(e.schedule, `Applied ${e.name}`),
				onClose: () => ue(null)
			}),
			ae != null && A[ae] && /* @__PURE__ */ p.jsx(gt, {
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
function mt(e, t) {
	let n = new Set(e.map((e) => ft(e.time))), r = Math.min(t, 1410);
	for (; n.has(r) && r < 1439;) r += 15;
	return `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}`;
}
function ht(e, t, n) {
	if (e <= n.heat_min) return "var(--hl-off-fill)";
	let r = Math.min(1, Math.max(0, (e - t.lo) / Math.max(1, t.hi - t.lo)));
	return `hsl(${Math.round(42 - 34 * r)} ${Math.round(88 + 4 * r)}% ${Math.round(64 - 14 * r)}%)`;
}
function gt({ slot: e, dayName: t, isWater: n, limits: r, canDelete: i, onChange: a, onDelete: o, onClose: s }) {
	ne(s);
	let c = n ? e.setpoint < r.water_on : _t(e.setpoint, r), l = (e) => Math.min(r.heat_max, Math.max(5, Math.round(e * 2) / 2)), u = c ? 20 : e.setpoint;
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
function _t(e, t) {
	return e <= t.heat_min || t.frost != null && e === t.frost;
}
// src/Insights.tsx
var vt = (e) => e.toFixed(1);
function yt({ insights: e }) {
	if (!e) return null;
	let { short: t, cooling: n, warming: r, cooling_compare: i, warming_compare: a } = e;
	if (!t && n == null && r == null) return null;
	let o = null;
	i && (o = e.cools_fast ? `${i.ratio >= 1.9 ? `About ${Math.round(i.ratio)} times` : `${i.ratio.toFixed(1)}×`} as fast as the ${i.room}: worth checking for draughts or gaps.` : i.rank === "slowest" ? "It holds its heat best of your rooms." : `The ${i.room} cools ${vt(i.rate)}° an hour.`);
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
						vt(t.shortfall),
						"° short. Check the radiator gets hot all over (bleed it if the top stays cold), and that the valve's pin isn't stuck."
					]
				})]
			}),
			n != null && /* @__PURE__ */ p.jsxs("div", {
				className: "insight",
				children: [/* @__PURE__ */ p.jsxs("b", { children: [
					"Cools ",
					vt(n),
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
					vt(r),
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
var bt = [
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
], xt = 3e5, St = (e) => {
	let t = Math.round(e);
	return t < 60 ? `${t}m` : t % 60 ? `${Math.floor(t / 60)}h ${t % 60}m` : `${t / 60}h`;
}, Ct = (e, t, n = 2) => {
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
}, wt = (e, t) => Ct(e, t, 4), Tt = (e, t) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString([], t), Et = (e) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleTimeString([], {
	hour: "2-digit",
	minute: "2-digit"
});
function en(e, t, n) {
	if (n === 1) return Tt(e, {
		weekday: "short",
		day: "numeric",
		month: "short"
	});
	let r = t - 86400, i = /* @__PURE__ */ new Date(e * 1e3), a = /* @__PURE__ */ new Date(r * 1e3), o = (e) => e.toLocaleDateString([], { month: "short" });
	return i.getMonth() === a.getMonth() ? `${i.getDate()}–${a.getDate()} ${o(a)}` : `${i.getDate()} ${o(i)} – ${a.getDate()} ${o(a)}`;
}
var tn = (e) => e.filter((e) => e != null);
function nn(e) {
	if (e.period === 1) {
		let t = [];
		for (let n = 0; n < e.series.length; n += 4) {
			let r = e.series.slice(n, n + 4).filter((e) => e.heating != null);
			if (!r.length) continue;
			let i = tn(r.map((e) => e.current)), a = tn(e.series.slice(n, n + 4).map((e) => e.outdoor));
			t.push({
				key: e.series[n].t,
				label: [Et(e.series[n].t), ""],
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
		label: [Tt(e.start, { weekday: "short" }), Tt(e.start, { day: "numeric" })],
		minutes: e.heating_minutes,
		avg: e.temp_avg,
		min: e.temp_min,
		max: e.temp_max,
		outMin: e.outdoor_min,
		outMax: e.outdoor_max
	})).reverse();
}
function rn({ getHass: e, devices: t, channel: n, roomId: r }) {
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
		let e = setInterval(D, xt);
		return () => clearInterval(e);
	}, [D, h]), !s && !r) return null;
	let O = _ && _.period === l && _.offset === h ? _ : null, k = O ? nn(O) : [], ee = l === 1 ? "hour" : "day", A = !w && !!O?.outdoor, j = w ? null : O?.cost ?? null, M = w || d === "cost" && !j && O ? "time" : d;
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
					children: bt.map((e) => /* @__PURE__ */ p.jsx("button", {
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
							O ? en(O.start, O.period_end, l) : "…"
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
					bt.find((e) => e.id === l).name.toLowerCase(),
					". Home Assistant keeps 10 days unless",
					" ",
					/* @__PURE__ */ p.jsx("code", { children: "purge_keep_days" }),
					" is raised."
				]
			}),
			O?.has_data && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
				/* @__PURE__ */ p.jsx(on, {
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
					}), k.map((e) => /* @__PURE__ */ p.jsx(ln, {
						row: e,
						metric: M,
						water: w,
						outdoor: A,
						cost: j,
						scale: an(k, M, l)
					}, e.key))]
				}),
				M === "cost" && j && /* @__PURE__ */ p.jsxs("p", {
					className: "history-hint muted small",
					children: [
						"An estimate: the boiler's time on × ",
						j.kw.toFixed(1),
						" kW × ",
						wt(j.price, j.currency),
						" per kWh, at today's price.",
						" ",
						j.basis === "meter" ? "The kW is the boiler's average while on, learned from your gas meter." : `The kW is 40% of the boiler's ${j.boiler_kw ?? "?"} kW rating, as a modulating boiler rarely runs flat out. Pick a gas meter in Settings for a closer figure.`
					]
				}),
				r && /* @__PURE__ */ p.jsx(yt, { insights: O.insights }),
				!w && O.outdoor_entity == null && /* @__PURE__ */ p.jsx("p", {
					className: "history-hint muted small",
					children: "To see the temperature outside here, pick a weather entity or outdoor sensor in the Settings tab."
				})
			] })
		]
	});
}
function an(e, t, n) {
	if (t === "time" || t === "cost") return {
		lo: 0,
		hi: Math.max(60, ...e.map((e) => e.minutes ?? 0))
	};
	let r = e.map((e) => e.avg).filter((e) => e != null), i = r.length ? Math.floor(Math.min(...r)) - 2 : 10, a = r.length ? Math.ceil(Math.max(...r)) : 25;
	return {
		lo: i,
		hi: Math.max(a, i + 4)
	};
}
function on({ data: e, metric: t, water: n, room: r, units: i, rows: a, cost: o }) {
	let s = Math.max(1, a.filter((e) => e.minutes != null).length), c = e.previous, l = !!c?.has_data && c.known_minutes >= .5 * e.known_minutes, u = l ? e.heating_minutes - c.heating_minutes : 0, d = e.temperature, f = (e) => o ? Ct(e / 60 * o.per_hour, o.currency) : "–", [m, h, g, _] = t === "cost" ? [
		"Estimated cost",
		f(e.heating_minutes),
		`Average per ${i}`,
		f(e.heating_minutes / s)
	] : t === "time" ? [
		n ? "Hot water on" : r ? "Valves heating" : "Boiler on",
		St(e.heating_minutes),
		`Average per ${i}`,
		St(e.heating_minutes / s)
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
			t === "time" && l && (Math.abs(u) < 1 ? "Same as the period before · " : `${St(Math.abs(u))} ${u > 0 ? "more" : "less"} than the period before · `),
			t === "cost" && o && l && (Math.abs(u) < 1 ? "Same as the period before · " : `${f(Math.abs(u))} ${u > 0 ? "more" : "less"} than the period before · `),
			r ? "Started heating" : "Fired up",
			" ",
			e.cycles,
			" time",
			e.cycles === 1 ? "" : "s",
			e.boosts ? ` · ${e.boosts} boost${e.boosts === 1 ? "" : "s"}` : "",
			t === "temp" && e.target_avg != null ? ` · average target ${e.target_avg.toFixed(1)}°` : "",
			!n && sn(e)
		]
	})] });
}
function sn(e) {
	let t = e.outdoor?.avg;
	if (t == null) return "";
	let n = e.previous?.outdoor_avg, r = n == null ? null : t - n, i = r == null ? "" : Math.abs(r) < .5 ? ", about the same as the period before" : `, ${Math.abs(r).toFixed(0)}° ${r < 0 ? "colder" : "milder"} than the period before`;
	return ` · ${t.toFixed(0)}° outside${i}`;
}
function cn(e, t) {
	if (e == null || t == null) return "–";
	let [n, r] = [e.toFixed(0), t.toFixed(0)];
	return n === r ? `${n}°` : `${n}–${r}°`;
}
function ln({ row: e, metric: t, water: n, outdoor: r, cost: i, scale: a }) {
	let o = t === "temp" ? e.avg : e.minutes, s = o == null ? "–" : t === "time" ? St(o) : t === "cost" && i ? Ct(o / 60 * i.per_hour, i.currency) : `${o.toFixed(1)}°`, c = o == null ? 0 : Math.max(.02, Math.min(1, (o - a.lo) / (a.hi - a.lo || 1)));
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
				children: cn(e.outMin, e.outMax)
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
function un({ getHass: e, device: t, channel: n, info: r, limits: i, showDevice: a, tab: o, onTab: s, onBack: c }) {
	let [l, u] = f.useState(o === "schedule");
	f.useEffect(() => {
		o === "schedule" && u(!0);
	}, [o]);
	let d = r?.status, m = [a ? t.name : null, d ? r?.holiday && (d.mode !== "boost" || r.holiday.holding) ? te(r.holiday.until) : d.mode === "schedule" ? "On schedule" : d.mode === "boost" ? r?.preheat?.active_for ? `Pre-heating for ${r.preheat.active_for}` : r?.demand?.active ? `Heating for ${j(r.demand.rooms)}` : "Boosting" : d.mode === "off" ? "Off" : n === "water" ? "Always on" : "Manual" : "Waiting for the receiver"].filter(Boolean).join(" · ");
	return /* @__PURE__ */ p.jsxs("div", {
		className: "device-page",
		children: [
			/* @__PURE__ */ p.jsx(ye, {
				title: S[n],
				subtitle: m,
				tab: o,
				onTab: s,
				onBack: c
			}),
			o === "control" && /* @__PURE__ */ p.jsx(_e, {
				getHass: e,
				device: t,
				channel: n,
				info: r,
				showDevice: !1,
				limits: i,
				page: !0
			}),
			o === "control" && n === "heat" && r?.preheat && /* @__PURE__ */ p.jsx(_, { children: /* @__PURE__ */ p.jsx(xe, {
				getHass: e,
				device: t,
				info: r.preheat
			}) }),
			l && /* @__PURE__ */ p.jsx("div", {
				hidden: o !== "schedule",
				children: /* @__PURE__ */ p.jsx(pt, {
					getHass: e,
					device: t,
					channel: n,
					limits: i,
					mode: d?.mode === "boost" && r?.demand?.on_manual ? "manual" : d?.mode ?? null,
					preheatFor: d?.mode === "boost" ? r?.preheat?.active_for ?? null : null,
					demandFor: d?.mode === "boost" && r?.demand?.active && !r.demand.on_manual ? j(r.demand.rooms) : null
				})
			}),
			o === "history" && /* @__PURE__ */ p.jsx(rn, {
				getHass: e,
				devices: [t],
				channel: n
			})
		]
	});
}
// src/Devices.tsx
var dn = 20, fn = 6e4;
function pn({ getHass: e, devices: t, status: n, onOpenDevice: r }) {
	let [i, a] = f.useState(null), [o, s] = f.useState(""), { admin: c } = g(), [l, u] = f.useState(!1), d = f.useCallback(() => {
		e().callWS({ type: "hive_local/rooms/valves" }).then((e) => a(e.valves)).catch((e) => s(E(e)));
	}, [e]);
	f.useEffect(() => {
		d();
		let e = setInterval(d, fn);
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
				children: [t.map((e) => /* @__PURE__ */ p.jsx(_n, {
					device: e,
					status: n,
					onOpen: (t) => r(e.entry_id, t)
				}, e.entry_id)), i?.map((e) => /* @__PURE__ */ p.jsx(vn, { valve: e }, e.entity_id))]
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
			l && /* @__PURE__ */ p.jsx(yn, { onClose: () => u(!1) })
		]
	});
}
var mn = {
	z2m: "Zigbee2MQTT",
	zha: "ZHA"
};
function hn({ items: e }) {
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
function gn({ online: e, text: t }) {
	return /* @__PURE__ */ p.jsxs("span", {
		className: `online ${e ? "" : "no"}`,
		children: [/* @__PURE__ */ p.jsx("i", {}), t ?? (e ? "Online" : "Not responding")]
	});
}
function _n({ device: e, status: t, onOpen: n }) {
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
					/* @__PURE__ */ p.jsx(gn, {
						online: r,
						text: r ? "Online" : "Waiting"
					})
				]
			}),
			/* @__PURE__ */ p.jsx(hn, { items: [{
				icon: "zigbee",
				text: mn[e.transport ?? "z2m"]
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
function vn({ valve: e }) {
	let t = e.battery != null && !Number.isNaN(Number(e.battery)) ? Number(e.battery) : null, n = t != null && t < dn;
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
				/* @__PURE__ */ p.jsx(gn, { online: e.available })
			]
		}), /* @__PURE__ */ p.jsx(hn, { items: [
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
function yn({ onClose: e }) {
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
var bn = 8;
function xn({ getHass: e, valves: t, info: n, roomName: r, thisRoom: i, chosen: a, onToggle: o }) {
	let [s, c] = f.useState(null), [l, u] = f.useState(null), d = f.useRef(void 0);
	f.useEffect(() => () => window.clearTimeout(d.current), []);
	let [m, h] = f.useState(""), g = t.length > bn, _ = m.trim().toLowerCase(), y = r.trim().toLowerCase(), b = (e) => !!y && (e.area ?? "").toLowerCase() === y, x = (e) => {
		let t = n.get(e.entity_id)?.room;
		return t && t !== i ? t : null;
	}, [S] = f.useState(() => new Set(a)), C = (e) => S.has(e.entity_id) ? 0 : b(e) ? 1 : x(e) ? 3 : 2, w = [...t].sort((e, t) => C(e) - C(t)), T = _ ? w.filter((e) => e.name.toLowerCase().includes(_) || (e.area ?? "").toLowerCase().includes(_)) : w, D = async (t) => {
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
			!T.length && _ && /* @__PURE__ */ p.jsxs("span", {
				className: "muted small",
				children: [
					"No valves match \"",
					m.trim(),
					"\"."
				]
			}),
			T.length > 0 && /* @__PURE__ */ p.jsx("div", {
				className: "valve-list",
				children: T.map((e) => {
					let t = n.get(e.entity_id), r = a.has(e.entity_id), i = t?.battery == null ? null : Number(t.battery), c = i != null && !Number.isNaN(i), l = c && i <= 20, u = x(e);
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
							onClick: () => D(e),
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
function Sn({ candidates: e, chosen: t, onToggle: n, enabled: r, onEnabled: i, method: a, roomName: o }) {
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
function Cn({ candidates: e, chosen: t, onToggle: n, roomName: r }) {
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
function wn({ dialog: e, label: t, onClose: n, children: r }) {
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
function Tn(e) {
	return /* @__PURE__ */ p.jsx(En, {
		...e,
		dialog: !0
	});
}
function En({ getHass: e, room: t, onDone: n, dialog: r }) {
	ne(n, !!r);
	let [i, a] = f.useState(null), [o, s] = f.useState(t?.receiver ?? ""), [c, l] = f.useState(t?.name ?? ""), [u, d] = f.useState(new Set(t?.valves ?? [])), [m, h] = f.useState(new Set(t?.sensors ?? [])), [g, _] = f.useState(t?.sensor_on_valves ?? !0), [y, b] = f.useState(new Set(t?.windows ?? [])), [x, S] = f.useState(t?.window_detection ?? !0), [C, w] = f.useState(!1), [T, D] = f.useState(!1), [O, k] = f.useState(""), [ee, A] = f.useState(/* @__PURE__ */ new Map());
	f.useEffect(() => {
		e().callWS({ type: "hive_local/rooms/candidates" }).then(a).catch((e) => k(E(e))), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => A(new Map(e.valves.map((e) => [e.entity_id, e])))).catch(() => {});
	}, [e]);
	let j = (i?.receivers.length ?? 0) > 1, M = (i?.valves ?? []).filter((e) => u.has(e.entity_id)), te = (e) => e.capabilities?.includes("room_sensor") ?? !0, re = M.some(te), ie = M.every(te) ? "The valves heat to the room temperature instead of their own reading, taken beside the radiator." : "The Hive valves heat to the room temperature instead of their own reading. A Sonoff TRVZB keeps using its own.", ae = !!t && t.sensors.length === m.size && t.sensors.every((e) => m.has(e)), oe = t && ae && g && (t.sensor_on_valves ?? !0) ? le(t) : null, se = async (t) => {
		w(!0), k("");
		try {
			await e().callWS(t), n();
		} catch (e) {
			k(E(e)), w(!1);
		}
	};
	return /* @__PURE__ */ p.jsxs(wn, {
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
						/* @__PURE__ */ p.jsx(xn, {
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
				i && /* @__PURE__ */ p.jsx(Cn, {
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
				/* @__PURE__ */ p.jsx(Sn, {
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
// src/RoomSetup.tsx
function er(e) {
	let t = e.toLowerCase();
	return /lounge|living|sitting|family|snug/.test(t) ? "sofa-outline" : /bed|nursery|guest/.test(t) ? "bed-outline" : /kitchen|dining/.test(t) ? "silverware-fork-knife" : /landing|hall|stair/.test(t) ? "stairs" : /study|office/.test(t) ? "desk" : /bath|shower|en-?suite|wc|toilet/.test(t) ? "shower" : "home-thermometer-outline";
}
function tr({ getHass: e, onDone: t }) {
	let [n, r] = f.useState(null), [i, a] = f.useState(/* @__PURE__ */ new Map()), [o, s] = f.useState(/* @__PURE__ */ new Set()), [c, l] = f.useState({}), [u, d] = f.useState(!1), [m, h] = f.useState("");
	f.useEffect(() => {
		e().callWS({ type: "hive_local/rooms/suggest" }).then((e) => {
			r(e), s(new Set(e.rooms.map((e, t) => t)));
		}).catch((e) => h(E(e))), e().callWS({ type: "hive_local/rooms/candidates" }).then((e) => a(new Map([...e.valves, ...e.sensors].map((e) => [e.entity_id, e.name])))).catch(() => {});
	}, [e]);
	let g = (n?.receivers.length ?? 0) > 1, _ = (n?.rooms ?? []).map((e, t) => [e, t]).filter(([, e]) => o.has(e)), y = _.length > 0 && (!g || _.every(([, e]) => c[e])), b = (n?.rooms ?? []).reduce((e, t) => e + t.valves.length, 0), x = async () => {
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
	}, S = (e) => s((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	});
	return /* @__PURE__ */ p.jsxs(wn, {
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
					let r = o.has(t), a = e.valves.map((e) => i.get(e) ?? e).join(", "), s = e.sensors.map((e) => i.get(e) ?? e), u = s.length > 1 ? `Temperature: average of ${s.slice(0, -1).join(", ")} and ${s[s.length - 1]}` : s.length ? `Temperature: ${s[0]}` : e.valves.length === 1 ? "Temperature: from the valve" : "Temperature: average of the valves";
					return /* @__PURE__ */ p.jsxs("div", {
						className: `setup-room ${r ? "on" : ""}`,
						children: [/* @__PURE__ */ p.jsxs("button", {
							type: "button",
							role: "checkbox",
							"aria-checked": r,
							className: "setup-room-main",
							onClick: () => S(t),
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
											children: u
										})
									]
								}),
								/* @__PURE__ */ p.jsx("span", {
									className: "device-icon",
									children: /* @__PURE__ */ p.jsx(v, { name: er(e.name) })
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
				onClick: x,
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
function nr({ getHass: e, devices: t, status: n, onSetup: r }) {
	let [i, a] = f.useState(null), [o, s] = f.useState(""), [c, l] = f.useState(null), u = f.useRef(null), d = f.useRef(!0);
	f.useEffect(() => {
		d.current ? d.current = !1 : u.current?.scrollIntoView({ block: "start" });
	}, [c]);
	let [m, h] = f.useState(null), [g, _] = f.useState([]), [y, b] = f.useState(0), x = or(e);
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
	}, C = (e) => S({ outdoor_entity: e || null }), w = () => l(null), T = c?.startsWith("receiver:") ? t.find((e) => e.entry_id === c.slice(9)) : void 0, D = m == null ? "Group your radiator valves into rooms" : [m.length ? ar(m.length, "room") : "No rooms yet", y > 0 ? `${ar(y, "area")} to add` : null].filter(Boolean).join(" · "), O = (e) => {
		let t = n[e.entry_id]?.heat, r = n[e.entry_id]?.water, i = [
			t ? `Heating boost ${pr(t.boost_minutes)} at ${t.boost_temperature.toFixed(1)}°` : null,
			!t && r ? `Hot water boost ${pr(r.boost_minutes)}` : null,
			t?.demand ? `rooms call for heat ${t.demand.enabled ? "on" : "off"}` : null
		].filter(Boolean);
		return i.length ? i.join(" · ") : "Boost defaults and frost protection";
	}, k = i?.outdoor_candidates.find((e) => e.entity_id === i.outdoor_entity), ee = i ? i.outdoor_entity ? k ? `${k.name}${k.area ? ` · ${k.area}` : ""}` : i.outdoor_entity : "None chosen" : "Shown in the heating history", A = i?.output_kw != null && i.price != null ? `${Ct(i.output_kw * i.price, i.currency)} / h while heating, estimated` : "Boiler output and gas price, not set up yet", j = x.data?.pending ? `${ar(x.data.pending, "duplicate entity", "duplicate entities")} to tidy up` : x.data && (x.data.receiver.length || x.data.valves.length) ? "Duplicate entities tidied up" : "The duplicates ZHA and Zigbee2MQTT make";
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
					/* @__PURE__ */ p.jsx(rr, {
						icon: "home-thermometer-outline",
						title: "Rooms",
						summary: D,
						onClick: () => l("rooms")
					}),
					t.map((e) => /* @__PURE__ */ p.jsx(rr, {
						icon: "thermostat",
						title: t.length > 1 ? e.name : "Receiver",
						summary: O(e),
						onClick: () => l(`receiver:${e.entry_id}`)
					}, e.entry_id)),
					/* @__PURE__ */ p.jsx(rr, {
						icon: "weather-partly-cloudy",
						title: "Outside temperature",
						summary: ee,
						onClick: () => l("outside")
					}),
					/* @__PURE__ */ p.jsx(rr, {
						icon: "cash",
						title: "Heating cost",
						summary: A,
						onClick: () => l("cost")
					}),
					/* @__PURE__ */ p.jsx(rr, {
						icon: "broom",
						title: "Entities",
						summary: j,
						onClick: () => l("entities")
					}),
					r && /* @__PURE__ */ p.jsx(rr, {
						icon: "map-marker-path",
						title: "Setup",
						summary: "Run the setup walkthrough again",
						onClick: () => l("setup")
					})
				]
			})] }),
			c === "rooms" && /* @__PURE__ */ p.jsx(ir, {
				title: "Rooms",
				help: "Group your radiator valves into rooms. Each room then has a card on the Overview.",
				onBack: w,
				children: /* @__PURE__ */ p.jsx(fr, {
					getHass: e,
					rooms: m,
					receivers: g,
					suggested: y
				})
			}),
			T && /* @__PURE__ */ p.jsx(ir, {
				title: t.length > 1 ? T.name : "Receiver",
				help: "What Boost does by default, and whether rooms can call this receiver for heat.",
				onBack: w,
				children: /* @__PURE__ */ p.jsxs("div", {
					className: "settings-group",
					children: [T.channels.map((t) => /* @__PURE__ */ p.jsx(hr, {
						getHass: e,
						device: T,
						channel: t,
						info: n[T.entry_id]?.[t]
					}, t)), n[T.entry_id]?.heat?.demand && /* @__PURE__ */ p.jsx(_r, {
						getHass: e,
						device: T,
						info: n[T.entry_id].heat.demand
					})]
				})
			}),
			c === "outside" && /* @__PURE__ */ p.jsx(ir, {
				title: "Outside temperature",
				help: "Shown in the heating history, next to the boiler's time on.",
				onBack: w,
				children: /* @__PURE__ */ p.jsx(yr, {
					value: i?.outdoor_entity ?? null,
					candidates: i?.outdoor_candidates ?? null,
					onChange: C,
					hint: i?.outdoor_entity ? "Used for the Outside column in Stats." : "None chosen: Stats won't show the outside temperature."
				})
			}),
			c === "cost" && /* @__PURE__ */ p.jsx(ir, {
				title: "Heating cost",
				help: "An estimated cost in the heating history: the boiler's time on × its average output while on × the gas price. A modern boiler turns its flame down, so it averages well below its rating: a gas meter gives the real figure.",
				onBack: w,
				children: i ? /* @__PURE__ */ p.jsx(ur, {
					data: i,
					save: S
				}) : /* @__PURE__ */ p.jsx("p", {
					className: "muted",
					children: "Loading…"
				})
			}),
			c === "entities" && /* @__PURE__ */ p.jsx(ir, {
				title: "Entities",
				help: "Hive Local's own entities replace the duplicates ZHA and Zigbee2MQTT make.",
				onBack: w,
				children: /* @__PURE__ */ p.jsx(sr, {
					tidy: x,
					empty: "Nothing to tidy up: no duplicates found."
				})
			}),
			c === "setup" && r && /* @__PURE__ */ p.jsx(ir, {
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
function rr({ icon: e, title: t, summary: n, onClick: r }) {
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
function ir({ title: e, help: t, onBack: n, children: r }) {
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
var ar = (e, t, n = `${t}s`) => `${e} ${e === 1 ? t : n}`;
function or(e) {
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
function sr({ tidy: { data: e, busy: t, error: n, run: r }, empty: i }) {
	if (!e || !e.receiver.length && !e.valves.length) return i && e ? /* @__PURE__ */ p.jsx("p", {
		className: "muted",
		children: i
	}) : null;
	let a = [e.receiver.length ? `${ar(e.receiver.length, "receiver thermostat")} from ZHA or Zigbee2MQTT ${e.receiver.length === 1 ? "is" : "are"} disabled` : null, e.valves.length ? `${ar(e.valves.length, "room valve")} ${e.valves.length === 1 ? "is" : "are"} hidden` : null].filter(Boolean), o = e.pending ? "Hive Local's heating and room entities replace them. Valves are only hidden: rooms still use them." : `Done: ${a.join(", and ")}. Switch any back in their entity settings, or Undo.`;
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
function cr({ getHass: e, empty: t }) {
	let n = or(e);
	return /* @__PURE__ */ p.jsx(sr, {
		tidy: n,
		empty: t
	});
}
var lr = [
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
function ur({ data: e, save: t }) {
	let [n, r] = f.useState(null), i = f.useRef(null), a = f.useRef(void 0), o = e.boiler_kw, s = (e) => {
		if (o == null) return t({ boiler_kw: 24 });
		t({ boiler_kw: (e > 0 ? lr.find((e) => e > o) : [...lr].reverse().find((e) => e < o)) ?? o });
	}, c = dr[e.currency], l = n ?? e.fixed_price, u = (n, o = 0) => {
		let s = i.current ?? e.fixed_price ?? .06, c = o > 15 ? .001 : 1e-4, l = Math.max(0, Math.round((n > 0 ? Math.floor(s / c + 1e-6) + 1 : Math.ceil(s / c - 1e-6) - 1) * c * 1e4) / 1e4);
		i.current = l, r(l), window.clearTimeout(a.current), a.current = window.setTimeout(() => {
			t({
				price_source: "fixed",
				fixed_price: l
			}), i.current = null, r(null);
		}, 800);
	}, d = (n) => t(n === "fixed" && e.fixed_price == null ? {
		price_source: n,
		fixed_price: e.price ?? .06
	} : { price_source: n || null }), m = e.fit, h = e.gas_meter ? m ? `Learned ${m.kw.toFixed(1)} kW while heating from ${m.days} days${m.baseline >= .5 ? ` (plus ${m.baseline.toFixed(0)} kWh a day for hot water and cooking)` : ""}.` : e.learned_at ? "Not enough yet: it needs at least 4 days of readings with the heating on. Checked every 6 hours." : "Learning from the last 14 days…" : "Learns the boiler's real average output from your gas use. Hot water and cooking on the same meter are allowed for.", g = e.price_source === "fixed" ? "Your unit rate, below." : e.price_source === "energy" && e.energy_price == null ? "The Energy dashboard has no gas price (or it can't be read)." : e.price_source && e.price_source !== "fixed" && e.price == null ? "That entity has no price right now." : ((t) => t == null ? null : `${wt(t, e.currency)} per kWh`)(e.price) ?? "Pick where the price comes from.";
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
						/* @__PURE__ */ p.jsx("b", { children: e.price == null ? "Not set" : wt(e.price, e.currency) }),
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
						/* @__PURE__ */ p.jsx("b", { children: e.output_kw != null && e.price != null ? `${Ct(e.output_kw * e.price, e.currency)} / h` : "–" }),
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
							children: h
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
						children: [/* @__PURE__ */ p.jsx(vr, {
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
							children: g
						})]
					}),
					/* @__PURE__ */ p.jsx("div", {
						className: "settings-controls",
						children: /* @__PURE__ */ p.jsxs("select", {
							"aria-label": "Gas price",
							value: e.price_source ?? "",
							onChange: (e) => d(e.target.value),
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
						children: /* @__PURE__ */ p.jsx(vr, {
							value: l == null ? "–" : c ? `${(l * 100).toFixed(2)}${c}` : wt(l, e.currency),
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
var dr = {
	GBP: "p",
	EUR: "c",
	USD: "¢",
	CAD: "¢",
	AUD: "c",
	NZD: "c",
	IEP: "p"
};
function fr({ getHass: e, rooms: t, receivers: n, suggested: r }) {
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
		o && /* @__PURE__ */ p.jsx(tr, {
			getHass: e,
			onDone: () => s(!1)
		}),
		i && /* @__PURE__ */ p.jsx(Tn, {
			getHass: e,
			room: i === "new" ? void 0 : t?.find((e) => e.id === i),
			onDone: () => a(null)
		})
	] });
}
var pr = (e) => e < 60 ? `${e} min` : e % 60 ? `${Math.floor(e / 60)} h ${e % 60} min` : `${e / 60} h`, mr = [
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
function hr({ getHass: e, device: t, channel: n, info: r }) {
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
		let t = mr.findIndex((e) => e >= s.boost_minutes), n = t < 0 ? mr.length - 1 : t;
		return mr[Math.min(mr.length - 1, Math.max(0, n + e))];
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
				children: [/* @__PURE__ */ p.jsx(vr, {
					label: "How long",
					value: pr(s.boost_minutes),
					onLower: () => c("boost_minutes", l(-1)),
					onRaise: () => c("boost_minutes", l(1))
				}), !u && /* @__PURE__ */ p.jsx(vr, {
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
				children: /* @__PURE__ */ p.jsx(vr, {
					value: `${s.frost_temperature.toFixed(1)}°`,
					onLower: () => c("frost_temperature", Math.max(5, s.frost_temperature - .5)),
					onRaise: () => c("frost_temperature", Math.min(16, s.frost_temperature + .5))
				})
			})
		]
	})] });
}
var gr = {
	warm: "On. The rooms are warm.",
	no_rooms: "On, but no room has recent valve readings.",
	stopped: "Stopped for now: it starts again once the rooms are warm.",
	mode: "On. It only acts while the heating is on Schedule (or Manual, if allowed below).",
	schedule_off: "On. The schedule has the heating off now.",
	heating: "On. The receiver is already heating.",
	holiday: "On, but not while you're away.",
	preheat: "On. Pre-heating comes first.",
	waiting: "On. The boiler rests a few minutes between requests."
};
function _r({ getHass: e, device: t, info: n }) {
	let { busy: r, result: i, send: a } = D(e, t.entry_id, "heat"), o = n.enabled ? n.active ? `On. Heating for ${j(n.rooms)} now.` : gr[n.reason ?? ""] ?? "On." : "When a room this receiver heats is cold, or one of its valves is heating, the heating comes on for it. Each request lasts 30 min at a time, so it stops by itself if Home Assistant does.", s = (e, t, n) => /* @__PURE__ */ p.jsx("div", {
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
		i?.kind === "error" && /* @__PURE__ */ p.jsx("div", {
			className: "status error",
			children: i.text
		})
	] });
}
function vr({ label: e, value: t, onLower: n, onRaise: r, hold: i }) {
	let a = R(n, i), o = R(r, i);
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
function R(e, t) {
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
function yr({ value: e, candidates: t, onChange: n, hint: r }) {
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
var br = {
	rooms: "Your rooms",
	demand: "Rooms call for heat",
	tidy: "Tidy up duplicate entities",
	outside: "Outside temperature",
	done: "You're all set"
};
function xr({ getHass: e, devices: t, status: n, onDone: r }) {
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
				/* @__PURE__ */ p.jsx("h2", { children: br[c] }),
				/* @__PURE__ */ p.jsxs("div", {
					className: "onboarding-body",
					children: [
						c === "rooms" && /* @__PURE__ */ p.jsx(Sr, { getHass: e }),
						c === "demand" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx("p", {
							className: "muted",
							children: "Lets a cold room bring the heating on even when the receiver's own thermostat is warm enough. Off unless you turn it on."
						}), /* @__PURE__ */ p.jsx("div", {
							className: "settings-group",
							children: i.map((t) => n[t.entry_id]?.heat?.demand ? /* @__PURE__ */ p.jsx(_r, {
								getHass: e,
								device: t,
								info: n[t.entry_id].heat.demand
							}, t.entry_id) : null)
						})] }),
						c === "tidy" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx("p", {
							className: "muted",
							children: "ZHA or Zigbee2MQTT makes its own thermostat for the receiver and for each valve."
						}), /* @__PURE__ */ p.jsx(cr, {
							getHass: e,
							empty: "Nothing to tidy up: no duplicates found."
						})] }),
						c === "outside" && /* @__PURE__ */ p.jsx(Cr, { getHass: e }),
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
function Sr({ getHass: e }) {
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
		a && /* @__PURE__ */ p.jsx(tr, {
			getHass: e,
			onDone: () => {
				o(!1), l(), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => i(new Set(e.valves.map((e) => e.room).filter(Boolean)).size)).catch(() => {});
			}
		})
	] });
}
function Cr({ getHass: e }) {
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
		/* @__PURE__ */ p.jsx(yr, {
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
function wr({ valve: e, heating: t }) {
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
var Tr = [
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
function Er({ getHass: e, room: t }) {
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
	}, S = le(t), C = ce(t), w = fe(t), T = t.boost ? "Keeps the boost's time left" : t.window_target != null && m !== "off" ? "What the valves go back to when the window's closed" : m === "off" ? "Turn the room on to set a target" : m === "schedule" ? "Until the valves' next scheduled change" : t.target_range && a == null ? `The valves are set to ${se(t.target_range[0])}–${se(t.target_range[1])}` : "Held until you change it";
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
				children: Tr.map((e) => /* @__PURE__ */ p.jsx("button", {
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
					children: t.valve_states.map((e) => /* @__PURE__ */ p.jsx(wr, {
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
			r && /* @__PURE__ */ p.jsx(En, {
				getHass: e,
				room: t,
				onDone: () => i(!1),
				dialog: !0
			})
		]
	});
}
// src/RoomSchedule.tsx
var ei = {
	max_transitions: 6,
	heat_min: 5,
	heat_max: 32,
	boost_min_temp: 5,
	boost_max_minutes: 360,
	water_on: 22,
	water_off: 1
}, ti = (e) => e[0].toUpperCase() + e.slice(1, 3);
function ni(e) {
	if (e == null) return "its clock isn't set";
	let t = Math.abs(e);
	return `its clock is ${t < 3600 ? `${Math.round(t / 60)} min` : t < 86400 ? `${Math.round(t / 360) / 10} hours` : t < 5184e3 ? `${Math.round(t / 86400)} days` : `${Math.round(t / 3155760) / 10} years`} ${e < 0 ? "behind" : "ahead"}`;
}
function ri({ getHass: e, room: t, onClose: n, page: r }) {
	let [i, a] = f.useState([]), [o, s] = f.useState([]), [c, l] = f.useState(ei);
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
				...ei,
				...n.limits
			});
			let r = n.valves.length && n.valves.every((e) => e.pushed_only) ? {
				...n,
				complete: !0,
				note: Object.keys(n.schedule).length ? `Zigbee2MQTT has no copy of the ${n.valves.length === 1 ? "valve's" : "valves'"} schedule, so this is the last one Hive Local knows${Object.keys(n.schedule).length < 7 ? ` (${Object.keys(n.schedule).length} of 7 days)` : ""}.` : `No schedule sent to the ${n.valves.length === 1 ? "valve" : "valves"} yet: add times and Save to send one.`
			} : n, i = n.limits.frost;
			if (i == null) return r;
			let o = 0, c = Object.fromEntries(Object.entries(n.schedule).map(([e, t]) => [e, (t ?? []).map((e) => e.setpoint <= ei.heat_min && e.setpoint !== i ? (o++, {
				...e,
				setpoint: i
			}) : e)]));
			return o ? {
				...r,
				edited: c,
				note: [r.note, `Off used to keep the valves at ${ei.heat_min}°; it's now frost protection, ${i}°. Save to write the change to the valves.`].filter(Boolean).join(" ")
			} : r;
		},
		write: async (n) => {
			let r = await e().callWS({
				type: "hive_local/rooms/schedule/set",
				room_id: t.id,
				schedule: n
			}), i = x.filter((e) => e in r.schedule).map(ti).join(", "), a = r.valves.filter((e) => e.clock?.set).map((e) => e.name), o = r.valves.filter((e) => e.error), s = [o.length ? `Wrote ${i} to ${r.valves.length - o.length} of ${r.valves.length} valves. ${o.map((e) => `${e.name}: ${e.error}`).join(" ")}` : `Wrote ${i} to ${r.valves.length === 1 ? "the valve" : `all ${r.valves.length} valves`}. Read back to confirm they kept it.`, a.length ? `Set the clock on ${a.join(", ")}.` : ""];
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
	for (let e of i) e.error ? d.push(`${e.name} didn't answer: ${e.error}`) : e.pushed_only ? i.some((e) => !e.pushed_only) && d.push(`Zigbee2MQTT has no copy of ${e.name}'s schedule. Saving sends it the days you save.`) : e.complete || d.push(`${e.name} sent ${e.days} of 7 days.`), e.clock && !e.clock.ok && !e.error && d.push(`${e.name}: ${ni(e.clock.offset)}. It's set automatically, or when you save.`);
	let m = t.mode === "schedule" ? i.filter((e) => e.schedule_mode === !1) : [];
	m.length && d.push(`${m.map((e) => e.name).join(", ")} ${m.length === 1 ? "isn't" : "aren't"} following the schedule yet: choose Manual and then Schedule again on the Control tab.`), o.length && i.length > 1 && d.push(`The valves have different times on ${o.map(ti).join(", ")}. This shows ${i.find((e) => e.days)?.name ?? "the first valve"}'s; saving a day writes it to them all.`);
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
		/* @__PURE__ */ p.jsx(pt, {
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
function ii({ getHass: e, roomId: t, devices: n, status: r, limits: i, tab: a, onTab: o, onBack: s }) {
	let [c, l] = f.useState(null), [u, d] = f.useState(!1);
	f.useEffect(() => {
		let n = e().connection.subscribeMessage((e) => {
			let n = e.rooms.find((e) => e.id === t) ?? null;
			l(n), d(!n);
		}, { type: "hive_local/rooms/subscribe" });
		return () => {
			n.then((e) => e()).catch(() => {});
		};
	}, [e, t]), f.useEffect(() => {
		u && s();
	}, [u, s]);
	let [m, h] = f.useState(a === "schedule");
	if (f.useEffect(() => {
		a === "schedule" && h(!0);
	}, [a]), !c) return null;
	let g = n.length > 1, v = r[c.receiver ?? n[0]?.entry_id ?? ""]?.heat, y = [g ? c.receiver_name : null, pe(c)].filter(Boolean).join(" · ");
	return /* @__PURE__ */ p.jsxs("div", {
		className: "device-page room-page",
		children: [
			/* @__PURE__ */ p.jsx(ye, {
				title: c.name,
				subtitle: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [y, ue(c) && /* @__PURE__ */ p.jsxs("span", {
					className: "warn",
					children: [" · ", ue(c)]
				})] }),
				tab: a,
				onTab: o,
				onBack: s
			}),
			a === "control" && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [/* @__PURE__ */ p.jsx(P, {
				getHass: e,
				room: c,
				showReceiver: !1,
				limits: i,
				defaultMinutes: v?.boost_minutes ?? 60,
				defaultTemp: v?.boost_temperature ?? 21,
				page: !0
			}), /* @__PURE__ */ p.jsxs(_, { children: [/* @__PURE__ */ p.jsx(Er, {
				getHass: e,
				room: c
			}), /* @__PURE__ */ p.jsx(Se, {
				getHass: e,
				room: c
			})] })] }),
			m && /* @__PURE__ */ p.jsx("div", {
				hidden: a !== "schedule",
				children: /* @__PURE__ */ p.jsx(ri, {
					getHass: e,
					room: c,
					page: !0
				})
			}),
			a === "history" && /* @__PURE__ */ p.jsx(rn, {
				getHass: e,
				devices: n,
				roomId: c.id
			})
		]
	});
}
// src/App.tsx
var ai = [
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
function oi({ getHass: e, narrow: t, onToggleMenu: n }) {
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
	}, te = _ && r.find((e) => e.entry_id === _.entry), ne = s.admin ? ai : ai.filter((e) => e.id !== "settings");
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
					te && a ? /* @__PURE__ */ p.jsx(un, {
						getHass: e,
						device: te,
						channel: _.channel,
						info: l[te.entry_id]?.[_.channel],
						limits: a,
						showDevice: r.length > 1,
						tab: x,
						onTab: S,
						onBack: () => y(null)
					}, `${_.entry}-${_.channel}`) : C ? /* @__PURE__ */ p.jsx(ii, {
						getHass: e,
						roomId: C,
						devices: r,
						status: l,
						limits: a,
						tab: x,
						onTab: S,
						onBack: A
					}, C) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
						d === "overview" && /* @__PURE__ */ p.jsx(he, {
							getHass: e,
							devices: r,
							status: l,
							limits: a,
							onOpenDevice: j,
							onOpenRoom: ee
						}),
						d === "devices" && r.length > 0 && /* @__PURE__ */ p.jsx(pn, {
							getHass: e,
							devices: r,
							status: l,
							onOpenDevice: j
						}),
						d === "stats" && r.length > 0 && /* @__PURE__ */ p.jsx(rn, {
							getHass: e,
							devices: r
						}),
						d === "settings" && s.admin && r.length > 0 && /* @__PURE__ */ p.jsx(nr, {
							getHass: e,
							devices: r,
							status: l,
							onSetup: () => k(!0)
						})
					] })
				] }),
				O && s.admin && r.length > 0 && /* @__PURE__ */ p.jsx(xr, {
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
var si = "\n/* A user who can't change the heating (#130): controls sit in a disabled fieldset that doesn't affect the layout. */\n.hl-controls {\n  display: contents;\n  border: 0;\n  margin: 0;\n  padding: 0;\n  min-width: 0;\n}\n.hl-controls:disabled button,\n.hl-controls:disabled input,\n.hl-controls:disabled select {\n  cursor: default;\n}\n.view-only-note {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  padding: 8px 12px;\n  border: 1px solid var(--divider-color);\n  border-radius: 10px;\n  background: var(--hl-soft);\n  color: var(--secondary-text-color);\n  font-size: 14px;\n}\n.view-only-note ha-icon {\n  --mdc-icon-size: 18px;\n}\n:host {\n  /* One accent for everything that's on or active (heating, hot water, boosting, the selected tab):\n     HA's heating orange. Heating and hot water share it. */\n  --hl-brand: var(--state-climate-heat-color, #ff8100);\n  --hl-heat: var(--hl-brand);\n  /* Main buttons and selected chips use the accent too, not HA's blue. */\n  --hl-accent: var(--hl-brand);\n  --hl-water: var(--hl-brand);\n  --hl-idle: var(--secondary-text-color, #727272);\n  --hl-off: var(--disabled-text-color, #9e9e9e);\n  --hl-off-fill: color-mix(in srgb, var(--secondary-text-color, #888) 18%, transparent);\n  --hl-radius: 18px;\n  --hl-soft: color-mix(in srgb, var(--primary-text-color, #000) 6%, transparent);\n  display: block; height: 100%;\n  background: var(--primary-background-color);\n  color: var(--primary-text-color);\n  font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));\n  -webkit-font-smoothing: antialiased;\n}\n* { box-sizing: border-box; }\n.panel { min-height: 100%; background: var(--primary-background-color); }\n.icon-wrap { display: inline-flex; align-items: center; justify-content: center; line-height: 0; --mdc-icon-size: 20px; }\n.spacer { flex: 1; }\n.muted { color: var(--secondary-text-color); font-size: 14px; }\n.small { font-size: 12px; }\n\n/* Header: logo and title, with the tabs inline beside them (they wrap to a row of their own when there's no room) */\nheader { position: sticky; top: 0; z-index: 2; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, #fff); border-bottom: var(--app-header-border-bottom, none); }\n/* In the companion app HA already places the panel below the status bar / Dynamic Island,\n   leaving that strip in its own colour. Paint the header's colour up into it, as HA's own\n   top bars reach it. Nothing shows where there's no safe area (desktop, browsers). */\nheader::before { content: \"\"; position: absolute; left: 0; right: 0; bottom: 100%; height: env(safe-area-inset-top, 0px); background: inherit; pointer-events: none; }\n.toolbar-row { display: flex; align-items: center; flex-wrap: wrap; column-gap: 20px; min-height: 56px; padding: 0 16px; }\n.brand { display: flex; align-items: center; gap: 10px; height: 56px; flex: none; }\n.toolbar-row h1 { font-size: 20px; font-weight: 400; margin: 0; white-space: nowrap; }\n.logo-mark { display: block; flex: none; }\n.empty-state .logo-mark { opacity: .9; }\n.toolbar-row .menu { background: transparent; border: 0; color: inherit; padding: 8px; margin-left: -8px; margin-right: -10px; border-radius: 50%; }\n.toolbar-row .menu:hover { background: rgba(255,255,255,.12); }\n/* Pills. flex-shrink 0: when they don't fit beside the logo, the tabs wrap onto their own row instead of squashing. */\n.tabs { display: flex; align-items: center; gap: 4px; flex: 1 0 auto; padding: 10px 0; margin: 0 -8px 0 -4px; overflow-x: auto; scrollbar-width: none; }\n.tabs::-webkit-scrollbar { display: none; }\n.tabs button { flex: none; display: inline-flex; align-items: center; gap: 8px; height: 36px; border: 0; border-radius: 999px; background: transparent; color: inherit; opacity: .75; padding: 0 14px; font-weight: 500; letter-spacing: .01em; }\n.tabs button:hover:not(:disabled) { opacity: .95; background: color-mix(in srgb, currentColor 7%, transparent); }\n.tabs button:active:not(:disabled) { transform: none; }\n.tabs button.on, .tabs button.on:hover:not(:disabled) { opacity: 1; background: color-mix(in srgb, currentColor 13%, transparent); }\n.tabs .icon-wrap { --mdc-icon-size: 18px; }\n\nmain { max-width: 1040px; margin: 0 auto; padding: 20px 16px 32px; display: flex; flex-direction: column; gap: 16px; }\n.stack { display: flex; flex-direction: column; gap: 16px; }\n\n/* Cards */\n.card { background: var(--card-background-color); border-radius: var(--hl-radius); border: 1px solid var(--divider-color); padding: 18px; display: flex; flex-direction: column; gap: 14px; }\n.title { display: flex; align-items: center; gap: 12px; }\n.card.heat { --hl-accent: var(--hl-heat); }\n.card.water { --hl-accent: var(--hl-water); }\nh2 { font-size: 18px; font-weight: 500; margin: 0; }\nh3 { font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; color: var(--secondary-text-color); margin: 6px 0 -4px; }\n\n/* Controls */\nbutton { font: inherit; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 14px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); cursor: pointer; transition: background .15s, border-color .15s, opacity .15s, transform .1s; }\nbutton:hover:not(:disabled) { background: var(--hl-soft); }\nbutton:active:not(:disabled) { transform: scale(.98); }\nbutton:disabled { opacity: .45; cursor: default; }\nbutton:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }\nbutton.primary { background: var(--hl-accent, var(--primary-color)); color: var(--text-primary-color, #fff); border-color: transparent; }\nbutton.primary:hover:not(:disabled) { background: var(--hl-accent, var(--primary-color)); filter: brightness(1.08); }\nbutton.ghost { border-color: transparent; background: transparent; color: var(--secondary-text-color); padding-right: 6px; }\nbutton.round { width: 36px; height: 36px; padding: 0; border-radius: 50%; }\nbutton.danger { color: var(--error-color); border-color: transparent; background: transparent; }\nselect, input[type=time], input[type=text] { font: inherit; font-size: 14px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; }\n.toolbar, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n\n.segmented { display: inline-flex; padding: 3px; gap: 3px; border-radius: 12px; background: var(--hl-soft); }\n.segmented.full { display: flex; }\n.segmented.full button { flex: 1; }\n.segmented button { border: 0; border-radius: 9px; background: transparent; padding: 7px 12px; color: var(--secondary-text-color); }\n.segmented button.on { background: var(--card-background-color); color: var(--primary-text-color); font-weight: 500; }\n\n.chip { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); white-space: nowrap; }\n.chip .icon-wrap { --mdc-icon-size: 14px; }\n.chip.unsaved { background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent); color: var(--warning-color, #ffa600); }\n\n.status { padding: 10px 14px; border-radius: 10px; font-size: 14px; background: var(--hl-soft); }\n.status.ok { background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent); }\n.status.error { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); color: var(--error-color); }\n.status.busy { opacity: .8; }\n\n.empty-state { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; padding: 48px 16px; color: var(--secondary-text-color); }\n.empty-state .icon-wrap { --mdc-icon-size: 48px; opacity: .5; }\n\n/* Overview: quick actions, filter pills and device cards */\n.home { display: flex; flex-direction: column; gap: 12px; }\n.home-section { font-size: 19px; font-weight: 700; letter-spacing: -.01em; text-transform: none; letter-spacing: 0; color: var(--primary-text-color); margin: 6px 0 0; }\n.quick { display: flex; gap: 10px; overflow-x: auto; scrollbar-width: none; padding: 2px 2px 6px; margin: 0 -2px; }\n.quick::-webkit-scrollbar { display: none; }\n.quick-action { flex: none; padding: 0; gap: 0; border-radius: 14px; overflow: hidden; align-items: stretch; background: var(--card-background-color); }\n.quick-icon { padding-left: 14px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); }\n.quick-icon .icon-wrap { --mdc-icon-size: 22px; }\n.quick-label { padding: 14px 16px 14px 10px; white-space: nowrap; }\n.pills { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 2px; }\n.pills::-webkit-scrollbar { display: none; }\n.pill { flex: none; border-radius: 999px; padding: 8px 16px; background: var(--card-background-color); }\n.pill .icon-wrap { --mdc-icon-size: 18px; }\n.pill.on, .pill.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; border-color: transparent; font-weight: 500; }\n/* Cards in a row share its height. */\n.device-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 12px; align-items: stretch; }\n.card.device { padding: 0; gap: 0; overflow: hidden; height: 100%; }\n.device-head { flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 18px 18px 20px; cursor: pointer; outline: none; transition: background .15s; }\n.device-head:hover { background: color-mix(in srgb, var(--primary-text-color) 3%, transparent); }\n.device-head:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }\n.device-row { display: flex; align-items: center; gap: 12px; }\n/* Our own icon tile: a rounded square with the logo's warm gradient (not a diamond). */\n/* Icons: grey, in a shaded rounded box. */\n.device-icon { width: 40px; height: 40px; flex: none; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); background: var(--hl-soft); }\n.device-icon .icon-wrap { --mdc-icon-size: 22px; }\n.device-name { display: flex; flex-direction: column; min-width: 0; flex: 1; font-size: 17px; font-weight: 500; }\n.device-name .small { font-weight: 400; }\n.device-status { font-size: 14px; color: var(--secondary-text-color); white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }\n.device-status b { color: var(--primary-text-color); font-weight: 600; }\n.status-icon { --mdc-icon-size: 18px; color: var(--hl-heat); }\n.water .status-icon { color: var(--hl-water); }\n.device-big { flex: 1; font-size: 54px; font-weight: 400; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; display: grid; grid-template-columns: auto 1fr; }\n.device-big span { font-size: 30px; line-height: 1.1; }\n.device-big small { grid-column: 1 / -1; font-size: 13px; letter-spacing: 0; color: var(--secondary-text-color); margin-top: 4px; font-weight: 400; }\n.device-action { min-width: 120px; height: 50px; border-radius: 14px; border: 0; font-size: 17px; font-weight: 500; color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 12%, transparent); }\n.device-action:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 20%, transparent); }\n.device-action.boosting, .device-action.boosting:hover:not(:disabled) { color: #fff; background: var(--hl-accent); }\n.status-icon.done { color: var(--success-color, #43a047); }\n.status-icon.away { color: var(--secondary-text-color); }\n.stop-square { width: 16px; height: 16px; border-radius: 3px; background: currentColor; }\n.device.heat { --hl-accent: var(--hl-heat); }\n.device.water { --hl-accent: var(--hl-water); }\n.device-name .warn { color: var(--warning-color, #ffa600); font-weight: 500; }\n\n\n.device-body { display: flex; flex-direction: column; gap: 14px; padding: 4px 16px 16px; border-top: 1px solid var(--divider-color); }\n\n/* Boost sheet: slides up from the bottom on phones, a centred dialog on wider screens */\n.sheet-backdrop { position: fixed; inset: 0; z-index: 10; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.45); animation: hl-fade .15s ease-out; }\n.sheet { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 18px; padding: 14px 20px 18px; border-radius: 24px; background: var(--card-background-color); color: var(--primary-text-color); }\n.sheet.heat { --hl-accent: var(--hl-heat); }\n.sheet.water { --hl-accent: var(--hl-water); }\n.sheet-handle { align-self: center; width: 40px; height: 4px; border-radius: 2px; background: var(--divider-color); }\n.sheet-title { display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; }\n.sheet-title h2 { font-size: 24px; }\n.sheet-field { display: flex; flex-direction: column; gap: 10px; }\n.sheet-label { font-size: 14px; color: var(--secondary-text-color); }\n.sheet-temp { display: flex; align-items: center; gap: 12px; }\n.sheet-step { width: 52px; height: 52px; flex: none; border-color: var(--divider-color); }\n.sheet-step .icon-wrap { --mdc-icon-size: 24px; }\n.sheet-temp-value { flex: 1; text-align: center; padding: 14px 0; border-radius: 18px; color: #fff; font-size: 44px; font-weight: 300; font-variant-numeric: tabular-nums; background: linear-gradient(135deg, #FF9F43, #F0532B); }\n.sheet-lengths { display: grid; grid-template-columns: repeat(auto-fit, minmax(64px, 1fr)); gap: 8px; }\n.sheet-lengths button { height: 46px; padding: 0 6px; border-radius: 12px; }\n.sheet-lengths button.on, .sheet-lengths button.on:hover:not(:disabled) { background: var(--hl-accent); border-color: transparent; color: #fff; font-weight: 500; }\n.sheet-live { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 18px; padding: 8px 0; }\n.sheet-live .icon-wrap { --mdc-icon-size: 22px; color: var(--secondary-text-color); }\n.sheet-go { height: 52px; border: 0; border-radius: 14px; font-size: 16px; font-weight: 600; color: #fff; background: var(--hl-accent); }\n.sheet-go:hover:not(:disabled) { background: var(--hl-accent); filter: brightness(1.06); }\n.sheet-go.stop { color: var(--error-color, #db4437); background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent); }\n.sheet-cancel { align-self: center; padding: 8px 16px; font-size: 15px; }\n@keyframes hl-fade { from { opacity: 0; } }\n@keyframes hl-rise { from { transform: translateY(40px); opacity: 0; } }\n\n/* Device controls (opened from a card) */\n.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }\n.channel { gap: 16px; }\n.holiday-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: var(--hl-soft); }\n.holiday-row > .icon-wrap { --mdc-icon-size: 20px; color: var(--secondary-text-color); }\n.holiday-text { flex: 1; }\n.holiday-row > button { padding: 6px 12px; }\n.target-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding-top: 8px; }\n.target-text { display: flex; flex-direction: column; gap: 2px; }\n.target-label { font-size: 16px; font-weight: 500; }\n.target-control { display: inline-flex; align-items: center; gap: 6px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }\n.target-btn { width: 44px; height: 44px; background: var(--card-background-color); }\n.target-btn .icon-wrap { --mdc-icon-size: 22px; }\n.target-value { min-width: 76px; text-align: center; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; }\n.target-value.pending { color: var(--hl-heat); }\n\n.stepper { display: inline-flex; align-items: center; gap: 4px; padding: 2px; border-radius: 999px; background: var(--hl-soft); }\n.stepper button.round { border-color: transparent; background: transparent; width: 32px; height: 32px; }\n.stepper button.round:hover { background: var(--card-background-color); }\n.stepper-value { min-width: 56px; text-align: center; font-variant-numeric: tabular-nums; font-weight: 500; }\n\n/* Schedule: a status line, a strip of day circles, and the day's time slots */\n.sched { display: flex; flex-direction: column; gap: 14px; position: relative; padding-bottom: 72px; }\n\n.sched-head { position: relative; display: flex; flex-direction: column; gap: 10px; }\n.sched-status { margin: 0; font-size: 14px; }\n/* Read, Earlier versions, Profiles and Copy: one row of labelled pills under the status line that scrolls sideways when it doesn't fit. */\n.sched-tools { display: flex; gap: 8px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; }\n.sched-tools::-webkit-scrollbar { display: none; }\n.sched-tool { flex: none; gap: 6px; padding: 8px 14px 8px 11px; border-radius: 999px; border: 1px solid var(--divider-color); background: transparent; color: var(--primary-text-color); font-size: 14px; font-weight: 500; white-space: nowrap; }\n.sched-tool .icon-wrap { --mdc-icon-size: 18px; color: var(--secondary-text-color); }\n.sched-tool:hover:not(:disabled) { background: var(--hl-soft); }\n.sched-tool[aria-expanded=\"true\"] { background: var(--hl-soft); border-color: var(--secondary-text-color); }\n.sched-tools-wrap { position: relative; }\n/* On a phone the row runs to the screen's edges. */\n@media (max-width: 600px) { .sched-tools-wrap { margin: 0 -16px; } .sched-tools { padding: 0 16px; scroll-padding: 0 16px; } }\n/* On a phone the row fades out at an end with more to scroll to, and a grey chevron there scrolls it along. */\n.sched-tools.more-right { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to right, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-tools.more-left { -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to left, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-tools.more-left.more-right { -webkit-mask-image: linear-gradient(to right, transparent 40px, #000 110px, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to right, transparent 40px, #000 110px, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-more { position: absolute; top: 0; bottom: 0; z-index: 1; width: 48px; padding: 0; border: 0; border-radius: 0; background: none; color: var(--secondary-text-color); }\n.sched-more .icon-wrap { --mdc-icon-size: 26px; }\n.sched-more.right { right: 0; justify-content: flex-end; padding-right: 10px; }\n.sched-more.left { left: 0; justify-content: flex-start; padding-left: 10px; }\n.sched-more:hover:not(:disabled) { background: none; color: var(--primary-text-color); }\n/* The menu hangs off the head, not the pill, so the scrolling row doesn't clip it. */\n.sched-copy { display: contents; }\n.sched-menu-backdrop { position: fixed; inset: 0; z-index: 4; }\n.sched-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 5; min-width: 240px; display: flex; flex-direction: column; padding: 6px; border-radius: 14px; background: var(--card-background-color); border: 1px solid var(--divider-color); }\n.sched-menu button { justify-content: flex-start; border: 0; border-radius: 10px; padding: 11px 12px; background: transparent; white-space: nowrap; }\n.sched-menu button:hover:not(:disabled) { background: var(--hl-soft); }\n.sched-days { display: flex; justify-content: space-between; gap: 4px; padding: 12px 10px; border-radius: 16px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }\n.sched-day { position: relative; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 2px solid transparent; background: transparent; font-size: 18px; font-weight: 500; color: var(--primary-text-color); }\n.sched-day:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }\n.sched-day.today { border-color: var(--hl-brand); color: var(--hl-brand); }\n.sched-day.on, .sched-day.on:hover:not(:disabled) { background: var(--hl-brand); border-color: var(--hl-brand); color: #fff; }\n.sched-dot { position: absolute; top: 2px; right: 2px; width: 8px; height: 8px; border-radius: 50%; background: var(--warning-color, #ffa600); border: 2px solid var(--card-background-color); }\n.sched-list { display: flex; flex-direction: column; gap: 4px; }\n.sched-empty { margin: 8px 4px; }\n.slot { justify-content: flex-start; gap: 18px; padding: 10px 8px; border: 0; border-radius: 16px; background: transparent; text-align: left; }\n.slot:hover:not(:disabled) { background: var(--hl-soft); }\n.slot-badge { width: 58px; height: 58px; flex: none; border-radius: 50%; border: 3px solid var(--hl-brand); display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 500; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }\n.slot-badge.off { border-color: var(--divider-color); color: var(--secondary-text-color); }\n.slot-badge.off .icon-wrap, .slot-badge.add .icon-wrap { --mdc-icon-size: 24px; }\n.slot-badge.add { border: 2px dashed var(--divider-color); color: var(--secondary-text-color); }\n.slot-time { flex: 1; font-size: 20px; font-variant-numeric: tabular-nums; }\n.slot-add .slot-time { font-size: 16px; color: var(--secondary-text-color); }\n.slot-chev { color: var(--secondary-text-color); }\n/* Unwritten changes: a dark bar across the bottom, above the tab bar on phones. */\n.sched-save { position: sticky; bottom: 16px; z-index: 2; display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 16px; border-radius: 16px; background: var(--primary-text-color); color: var(--card-background-color); }\n.sched-save-icon { --mdc-icon-size: 20px; opacity: .8; }\n.sched-undo { border: 0; background: transparent; color: inherit; opacity: .8; padding: 10px 12px; }\n.sched-undo:hover:not(:disabled) { background: color-mix(in srgb, var(--card-background-color) 12%, transparent); opacity: 1; }\n.sched-write { border: 0; border-radius: 12px; padding: 10px 20px; background: var(--hl-brand); color: #fff; font-weight: 600; }\n.sched-write:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }\n.sched-changed { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; }\n.fab-wrap { position: fixed; right: 24px; bottom: 24px; z-index: 4; }\n.fab { width: 56px; height: 56px; padding: 0; border-radius: 50%; border: 0; background: var(--hl-brand); color: #fff; }\n.fab:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }\n.fab .icon-wrap { --mdc-icon-size: 26px; }\n.sheet-time { font: inherit; font-size: 28px; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; text-align: center; }\n.sheet-note { margin: -6px 0 0; text-align: center; }\n/* Schedule versions and profiles (ScheduleLibrary.tsx). */\n.lib-sheet { max-height: calc(100vh - 32px); overflow-y: auto; gap: 14px; }\n.lib-sheet .sheet-title .muted { max-width: 360px; }\n.lib-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; }\n.lib-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }\n.lib-row + .lib-row { border-top: 1px solid var(--divider-color); }\n.lib-icon { flex: none; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }\n.lib-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.lib-name { display: flex; align-items: center; gap: 8px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.lib-chip { font-size: 11px; font-weight: 500; padding: 1px 8px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); }\n.lib-row > button { flex: none; }\n.lib-empty { margin: 0; text-align: center; }\n.lib-save { display: flex; flex-direction: column; gap: 8px; }\n.lib-save-row { display: flex; gap: 8px; }\n.lib-save-row input { flex: 1; min-width: 0; }\n.room-sheet { max-height: calc(100vh - 32px); overflow-y: auto; }\n.room-sheet .sheet-live .heating { color: var(--hl-heat); }\n.room-sheet-actions { display: flex; justify-content: space-between; align-items: center; }\n.room-sheet-actions .sheet-cancel { align-self: auto; }\n.room-sensor-note { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: -8px; text-align: center; --mdc-icon-size: 16px; }\n.room-sensor-note.warn { color: var(--warning-color, #ffa600); }\n.sensor-toggle { display: flex; flex-direction: column; gap: 6px; max-width: 420px; }\n.sensor-toggle-main { justify-content: flex-start; gap: 12px; padding: 11px 14px; border: 1px solid var(--divider-color); border-radius: 12px; background: transparent; text-align: left; }\n.sensor-toggle-main:hover:not(:disabled) { background: transparent; }\n.sensor-toggle .warn { color: var(--warning-color, #ffa600); }\n.window-legend { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; max-width: 420px; }\n.window-legend .segmented button { padding: 5px 12px; font-size: 13px; }\n.window-how { display: flex; align-items: flex-start; gap: 10px; max-width: 420px; padding: 10px 12px; border-radius: 12px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); }\n.window-how ha-icon { --mdc-icon-size: 18px; flex: none; margin-top: -1px; }\n.window-list { max-width: 420px; max-height: 260px; margin-top: 4px; }\n.window-kind { display: inline-flex; color: var(--secondary-text-color); }\n.window-kind ha-icon { --mdc-icon-size: 20px; }\n.window-kind.open { color: var(--warning-color, #ffa600); }\n.window-group { padding: 8px 14px 6px; border-top: 1px solid var(--divider-color); font-size: 12px; font-weight: 500; color: var(--secondary-text-color); background: var(--hl-soft); }\n.window-group + .valve-pick { border-top: 1px solid var(--divider-color); }\n.page-title .warn { color: var(--warning-color, #ffa600); font-weight: 500; }\n.room-schedule { max-width: 520px; gap: 14px; }\n.room-schedule-head { display: flex; align-items: center; gap: 10px; }\n.room-schedule-head .page-title { flex: 1; min-width: 0; }\n.room-schedule-head h2 { font-size: 20px; }\n.room-schedule-note { margin: 0; }\n.room-schedule-notes { margin: 0; padding: 10px 14px 10px 28px; border-radius: 10px; background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent); display: flex; flex-direction: column; gap: 4px; }\n/* In a dialog the save bar sticks to its bottom instead of the page's. */\n.sched.embedded { padding-bottom: 0; }\n.sched.embedded .sched-save { bottom: 0; }\n.valve-count { margin-left: 8px; padding: 2px 8px; border-radius: 999px; font-size: 12px; background: color-mix(in srgb, var(--hl-brand) 14%, transparent); color: var(--hl-brand); }\n.valve-picker { display: flex; flex-direction: column; gap: 8px; }\n.valve-search { display: flex; align-items: center; gap: 8px; padding: 0 6px 0 12px; border-radius: 12px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }\n.valve-search input { flex: 1; min-width: 0; font: inherit; font-size: 15px; padding: 10px 0; border: 0; background: transparent; color: var(--primary-text-color); outline: none; }\n.valve-search input::-webkit-search-cancel-button { display: none; }\n.valve-search .round { width: 30px; height: 30px; }\n.valve-search:focus-within { outline: 2px solid var(--primary-color); outline-offset: 0; }\n.valve-list { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; overflow-y: auto; max-height: 300px; overscroll-behavior: contain; }\n.valve-pick { flex: none; display: flex; align-items: center; gap: 8px; padding-right: 10px; }\n.valve-pick + .valve-pick { border-top: 1px solid var(--divider-color); }\n.valve-pick.on { background: color-mix(in srgb, var(--hl-brand) 7%, transparent); }\n.valve-pick-main { flex: 1; min-width: 0; justify-content: flex-start; gap: 12px; padding: 11px 6px 11px 14px; border: 0; border-radius: 0; background: transparent; text-align: left; }\n.valve-pick-main:hover:not(:disabled) { background: transparent; }\n.valve-check { width: 22px; height: 22px; flex: none; border-radius: 50%; border: 1.5px solid var(--divider-color); display: flex; align-items: center; justify-content: center; --mdc-icon-size: 16px; color: #fff; }\n.valve-check.on { background: var(--hl-brand); border-color: var(--hl-brand); }\n.valve-pick-text { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 14.5px; }\n.valve-pick-read { color: var(--secondary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }\n.valve-pick .warn { color: var(--warning-color, #ffa600); }\n.valve-find { flex: none; padding: 5px 10px; border-radius: 999px; font-size: 12.5px; color: var(--secondary-text-color); --mdc-icon-size: 16px; }\n.valve-find.on, .valve-find.on:disabled { opacity: 1; border-color: var(--hl-brand); color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }\n.setup-intro { text-align: center; margin: -6px 8px 0; line-height: 1.45; }\n.setup-list { display: flex; flex-direction: column; gap: 8px; }\n.setup-room { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--divider-color); border-radius: 14px; padding-bottom: 0; }\n.setup-room.on { border-color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 6%, transparent); }\n.setup-room.on select { margin: 0 14px 12px 48px; }\n.setup-room-main { justify-content: flex-start; align-items: flex-start; gap: 12px; padding: 12px 14px; border: 0; background: transparent; text-align: left; }\n.setup-room-main:hover:not(:disabled) { background: transparent; }\n.setup-room-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: 15px; font-weight: 500; }\n.setup-room-text .muted { font-weight: 400; }\n.room-sheet.room-editor h2 { text-align: center; font-size: 22px; }\n.danger-text { color: var(--error-color, #db4437); }\n\n/* Rooms */\n.zone { display: flex; flex-direction: column; gap: 10px; }\n.zone h3 { margin: 4px 0 0; }\n/* Room for the + button under the last room / device. */\n.devices-page { padding-bottom: 72px; }\n.add-options { display: flex; flex-direction: column; gap: 8px; }\n.add-option { justify-content: flex-start; gap: 14px; padding: 14px; border-radius: 16px; text-align: left; }\n.add-text { flex: 1; display: flex; flex-direction: column; gap: 2px; }\n.add-text b { font-size: 16px; font-weight: 500; }\n.room.heating { --hl-accent: var(--hl-heat); }\n.chip.heating { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); color: var(--hl-heat); }\n.valves { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }\n.valve { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-top: 1px solid var(--divider-color); font-size: 14px; }\n.valve.off { opacity: .6; }\n.valve-icon { color: var(--secondary-text-color); --mdc-icon-size: 18px; }\n.valve-icon.heating { color: var(--hl-heat); }\n.valve-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.valve-temps { font-variant-numeric: tabular-nums; white-space: nowrap; }\n.battery { display: inline-flex; align-items: center; gap: 3px; font-size: 12px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }\n.battery .icon-wrap { --mdc-icon-size: 16px; }\n.battery.low { color: var(--warning-color, #ffa600); font-weight: 500; }\n.room-editor h2 { margin: 0; }\n.field { display: flex; flex-direction: column; gap: 6px; border: 0; padding: 0; margin: 0; min-width: 0; }\n.field > span, .field legend { font-size: 13px; font-weight: 500; color: var(--secondary-text-color); padding: 0; margin-bottom: 6px; }\n.field input[type=text], .field select { width: 100%; max-width: 420px; }\n.pick { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; cursor: pointer; }\n\n/* A device's own page (heating or hot water), opened from its Overview card */\n.device-page { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }\n.device-page .history { max-width: none; }\n.page-head { display: flex; align-items: center; gap: 6px; margin-left: -8px; }\n.page-head .round { width: 44px; height: 44px; }\n.page-head .round .icon-wrap { --mdc-icon-size: 26px; }\n.page-title { display: flex; flex-direction: column; }\n.page-title h2 { font-size: 24px; font-weight: 700; }\n.page-tabs { margin-top: -6px; }\n.card.device.page .device-head { cursor: default; }\n.room-device.off { opacity: .6; }\n/* Devices tab: about the hardware, not controlling it */\n.card.hw { gap: 12px; padding: 18px; }\n.card.hw.off .device-name, .card.hw.off .facts { opacity: .6; }\n.hw-head { display: flex; align-items: center; gap: 12px; }\n.online { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--secondary-text-color); white-space: nowrap; }\n.online i { width: 8px; height: 8px; border-radius: 50%; background: var(--success-color, #43a047); }\n.online.no { color: var(--warning-color, #ffa600); }\n.online.no i { background: var(--warning-color, #ffa600); }\n.facts { display: flex; flex-wrap: wrap; gap: 6px; }\n.fact { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); }\n.fact .icon-wrap { --mdc-icon-size: 15px; }\n.fact.warn { color: var(--warning-color, #ffa600); background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent); font-weight: 500; }\n.hw-links { display: flex; gap: 8px; border-top: 1px solid var(--divider-color); margin: 0 -18px -18px; padding: 6px 8px; }\n.hw-link { flex: 1; justify-content: space-between; border: 0; background: transparent; padding: 10px; font-weight: 500; }\n.hw-link .icon-wrap { color: var(--secondary-text-color); }\n/* The page title already names it. */\n.card.device.page .device-icon, .card.device.page .device-name { display: none; }\n.history-title { font-size: 24px; font-weight: 700; margin: 4px 0 -4px; }\n.card.device.page .device-head:hover { background: transparent; }\n\n/* Stats: heating history, after the Hive app's */\n.history { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }\n/* Underlined tabs: receivers on Stats, Control · Schedule · History on a device page. */\n.history-tabs, .page-tabs { display: flex; border-bottom: 1px solid var(--divider-color); overflow-x: auto; scrollbar-width: none; }\n.history-tabs button, .page-tabs button { flex: 1 0 auto; border: 0; border-radius: 0; background: transparent; padding: 12px 16px; color: var(--secondary-text-color); border-bottom: 2px solid transparent; margin-bottom: -1px; }\n.history-tabs button.on, .page-tabs button.on { color: var(--hl-brand); border-bottom-color: var(--hl-brand); font-weight: 500; }\n.history-controls { display: flex; justify-content: space-between; gap: 12px; }\n.history-toggle { display: inline-flex; gap: 2px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }\n.history-toggle button { min-width: 44px; height: 40px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; font-weight: 600; color: var(--primary-text-color); }\n.history-toggle button.wide { min-width: 60px; }\n.history-toggle button.on, .history-toggle button.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; }\n.history-toggle .icon-wrap { --mdc-icon-size: 22px; }\n.history-date { display: flex; align-items: center; justify-content: space-between; }\n.history-date .round { width: 40px; height: 40px; }\n.history-range { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; background: color-mix(in srgb, var(--hl-brand) 10%, transparent); color: var(--hl-brand); font-weight: 500; }\n.history-range .icon-wrap { --mdc-icon-size: 18px; }\n.history-summary { display: flex; align-items: center; padding: 22px 12px; border-radius: 18px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }\n.history-summary > div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; }\n.history-summary b { font-size: 30px; font-weight: 500; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }\n.history-summary i { width: 1px; align-self: stretch; background: var(--divider-color); }\n.history-note { margin: -6px 0 0; text-align: center; }\n.history-empty { text-align: center; margin: 24px 0; }\n.history-rows { display: flex; flex-direction: column; gap: 6px; }\n.history-key { align-self: flex-end; display: inline-flex; align-items: center; gap: 4px; }\n.history-key .icon-wrap { --mdc-icon-size: 16px; }\n.history-row { display: grid; grid-template-columns: 64px 1fr auto; align-items: center; gap: 12px; min-height: 40px; }\n.history-day { font-size: 15px; color: var(--secondary-text-color); white-space: nowrap; }\n.history-day span { display: inline-block; min-width: 20px; margin-left: 4px; }\n.history-bar { display: flex; align-items: center; gap: 8px; min-width: 0; }\n.history-bar i { display: block; height: 14px; max-width: calc(100% - 64px); border-radius: 999px; background: var(--hl-brand); flex: none; }\n.history-value { font-size: 15px; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.history-temps { display: inline-flex; gap: 10px; padding: 4px 10px; border-radius: 10px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }\n.history-temps span { color: var(--primary-text-color); }\n.history-row.with-outdoor { grid-template-columns: 64px 1fr auto auto; }\n.history-key.with-outdoor { display: flex; justify-content: flex-end; gap: 16px; align-self: stretch; }\n.history-key span { display: inline-flex; align-items: center; gap: 4px; }\n.history-outdoor { min-width: 52px; text-align: right; font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; white-space: nowrap; }\n.history-hint { text-align: center; margin: 0; }\n.insights { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px 16px; border-radius: 18px; border: 1px solid var(--divider-color); }\n.insights-head { display: flex; align-items: center; gap: 12px; }\n.insight { display: flex; flex-direction: column; gap: 2px; padding-left: 52px; }\n.insight b { font-weight: 500; }\n.insight b.warn { color: var(--warning-color, #ffa600); }\n\n/* Settings: a menu of sub-menus, grouped rows like a phone's settings */\n.settings { display: flex; flex-direction: column; gap: 20px; width: 100%; max-width: 640px; margin: 0 auto; }\n.settings-head { display: flex; flex-direction: column; gap: 4px; margin: 0 4px; }\n.settings-head p { margin: 0; line-height: 1.45; }\n.settings-subpage { display: flex; flex-direction: column; gap: 14px; }\n.settings-subpage .page-head { align-items: flex-start; }\n.settings-subpage .page-title { min-width: 0; padding-top: 6px; }\n.settings-help { margin: 0; line-height: 1.45; }\n.settings-group { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: var(--hl-radius); background: var(--card-background-color); overflow: hidden; box-shadow: 0 1px 2px color-mix(in srgb, var(--primary-text-color) 4%, transparent); }\n.settings-row { display: flex; align-items: center; gap: 14px; padding: 14px 16px; min-height: 68px; flex-wrap: wrap; text-align: left; width: 100%; border: 0; border-radius: 0; background: transparent; justify-content: flex-start; transition: background .15s; }\n/* Dividers start after the icon tile, like a phone's settings. */\n.settings-group > * + * { position: relative; }\n.settings-group > * + *::before { content: \"\"; position: absolute; top: 0; left: 70px; right: 0; border-top: 1px solid var(--divider-color); }\n.settings-row.link:hover:not(:disabled) { background: var(--hl-soft); }\n.settings-row.link:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--primary-color); }\n.settings-row.add .device-icon { color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 12%, transparent); }\n.settings-row.add .settings-text > span:first-child { color: var(--hl-brand); font-weight: 500; }\n.settings-text { flex: 1 1 180px; display: flex; flex-direction: column; gap: 3px; min-width: 0; font-size: 15px; }\n.settings-text > span:first-child { font-weight: 500; }\n.settings-text .muted { line-height: 1.4; }\n.settings-row select { max-width: 240px; min-height: 40px; }\n.settings-row select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }\n.settings-chevron { color: var(--secondary-text-color); flex: none; }\n.settings-controls { display: flex; gap: 16px; flex-wrap: wrap; margin-left: auto; align-items: flex-end; }\n.adjust { display: flex; flex-direction: column; align-items: center; gap: 4px; }\n.adjust .stepper-value { min-width: 72px; text-align: center; }\n/* Heating cost at a glance: output, price, and what an hour of heating costs. */\n.settings-summary { display: flex; padding: 16px; gap: 12px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); }\n.settings-summary > div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; text-align: center; min-width: 0; }\n.settings-summary > div + div { border-left: 1px solid var(--divider-color); }\n.settings-summary b { font-size: 19px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; white-space: nowrap; }\n@media (max-width: 600px) {\n  .settings { gap: 16px; }\n  .settings-row { padding: 12px 14px; gap: 12px; }\n  .settings-group > * + *::before { left: 66px; }\n  .settings-controls { width: 100%; justify-content: flex-end; }\n  .settings-row select { flex: 1 1 100%; max-width: none; margin-left: 52px; }\n  .settings-summary { padding: 14px 8px; }\n  .settings-summary b { font-size: 16px; }\n  .valve-find-label { display: none; } .valve-find { width: 36px; height: 36px; padding: 0; }\n}\n.onboarding { max-width: 560px; gap: 14px; }\n.onboarding h2 { margin: 0; text-align: center; }\n.onboarding-body { display: flex; flex-direction: column; gap: 12px; }\n.onboarding-body p { margin: 0; line-height: 1.45; }\n.onboarding-dots { display: flex; justify-content: center; gap: 6px; }\n.onboarding-dots i { width: 8px; height: 8px; border-radius: 50%; background: var(--divider-color); }\n.onboarding-dots i.past { background: color-mix(in srgb, var(--hl-brand) 45%, transparent); }\n.onboarding-dots i.on { background: var(--hl-brand); width: 20px; border-radius: 4px; }\n.onboarding-actions { display: flex; gap: 10px; justify-content: flex-end; align-items: center; }\n.onboarding-actions .sheet-go { flex: 1; }\n.room-control { display: flex; flex-direction: column; gap: 14px; }\n.room-control .room-sensor-note { margin-top: 0; justify-content: flex-start; text-align: left; }\n.room-mode-note { margin: -4px 0 0; }\n.room-schedule-page { max-width: none; display: flex; flex-direction: column; gap: 12px; }\n.room-schedule-page .room-schedule-head { justify-content: flex-end; }\n.tidy-action { min-width: 0; height: 40px; padding: 0 18px; font-size: 15px; }\n.stepper .round { touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }\ncode { font-size: 12px; padding: 1px 5px; border-radius: 5px; background: var(--hl-soft); }\n\n@media (max-width: 600px) {\n  /* Room at the bottom for the tab bar (and the phone's home indicator). */\n  main { padding: 12px 8px calc(88px + env(safe-area-inset-bottom)); gap: 12px; }\n  .card { padding: 14px; }\n  .grid { grid-template-columns: 1fr; }\n  .device-grid { grid-template-columns: 1fr; }\n    .device-big { font-size: 46px; }\n  .sheet-backdrop { align-items: flex-end; padding: 0; }\n  .fab-wrap { right: 16px; bottom: calc(84px + env(safe-area-inset-bottom)); }\n  /* Above the bottom tab bar. */\n  .sched-save { bottom: calc(84px + env(safe-area-inset-bottom)); }\n  .sched.embedded .sched-save { bottom: 0; right: auto; }\n  .sheet { max-width: none; border-radius: 24px 24px 0 0; padding-bottom: calc(18px + env(safe-area-inset-bottom)); animation: hl-rise .2s ease-out; }\n  /* Phones: the tabs become a bar along the bottom, in thumb reach. */\n  .tabs { position: fixed; left: 0; right: 0; bottom: 0; z-index: 3; margin: 0; gap: 0; justify-content: space-around;\n    padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); overflow: visible;\n    background: var(--card-background-color); color: var(--primary-text-color); border-top: 1px solid var(--divider-color); }\n  .tabs button { flex: 1 1 0; flex-direction: column; gap: 2px; height: 54px; padding: 0; border-radius: 14px; font-size: 11.5px; letter-spacing: 0; opacity: .7; }\n  .tabs button:hover:not(:disabled) { background: transparent; }\n  .tabs button.on, .tabs button.on:hover:not(:disabled) { background: transparent; color: var(--hl-heat); opacity: 1; }\n  .tabs .icon-wrap { --mdc-icon-size: 22px; padding: 3px 16px; border-radius: 999px; transition: background .15s; }\n  .tabs button.on .icon-wrap { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); }\n}\n", ci = "/hive";
function li(e) {
	history.pushState(null, "", `${ci}?${new URLSearchParams(e)}`), window.dispatchEvent(new CustomEvent("location-changed"));
}
var ui = "\n:host { background: none; height: 100%; }\nha-card { height: 100%; overflow: hidden; }\n.card.device { border: 0; border-radius: 0; background: none; }\n.card-note { padding: 16px; }\n";
function di({ getHass: e, config: t }) {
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
			children: /* @__PURE__ */ p.jsx(P, {
				getHass: e,
				room: t,
				showReceiver: b,
				limits: i,
				defaultMinutes: r?.boost_minutes ?? 60,
				defaultTemp: r?.boost_temperature ?? 21,
				onOpen: () => li({ room: t.id })
			})
		});
	}
	let x = t.entry_id ? n.find((e) => e.entry_id === t.entry_id) : n[0];
	if (!x) return y("This receiver isn't in Hive Local any more. Pick another in the card's settings.");
	let C = t.channel ?? x.channels[0];
	return x.channels.includes(C) ? /* @__PURE__ */ p.jsx(h.Provider, {
		value: o,
		children: /* @__PURE__ */ p.jsx(_e, {
			getHass: e,
			device: x,
			channel: C,
			info: c[x.entry_id]?.[C],
			showDevice: b,
			limits: i,
			onOpen: () => li({
				device: x.entry_id,
				channel: C
			})
		})
	}) : y(`${x.name} has no ${S[C].toLowerCase()}.`);
}
var fi = class extends HTMLElement {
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
			t.textContent = si + ui;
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
		this._root.render(/* @__PURE__ */ p.jsx(di, {
			getHass: () => this._hass,
			config: e
		}, JSON.stringify(e)));
	}
}, pi = class extends HTMLElement {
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
customElements.get("hive-local-card-content") || customElements.define("hive-local-card-content", fi), customElements.get("hive-local-card-editor") || customElements.define("hive-local-card-editor", pi);
// src/main.tsx
var mi = class extends HTMLElement {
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
			t.textContent = si;
			let n = document.createElement("div");
			e.append(t, n), this._root = d.createRoot(n);
		}
		this._render();
	}
	disconnectedCallback() {
		this._root?.unmount(), this._root = void 0, this.shadowRoot?.replaceChildren();
	}
	_render() {
		this._root && this._hass && this._root.render(/* @__PURE__ */ p.jsx(oi, {
			getHass: () => this._hass,
			narrow: this._narrow,
			onToggleMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}))
		}));
	}
};
customElements.get("hive-local-panel") || customElements.define("hive-local-panel", mi);
