// \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.iterator;
	function p(e) {
		return typeof e != "object" || !e ? null : (e = f && e[f] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var m = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, h = Object.assign, g = {};
	function _(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	_.prototype.isReactComponent = {}, _.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, _.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function v() {}
	v.prototype = _.prototype;
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	var b = y.prototype = new v();
	b.constructor = y, h(b, _.prototype), b.isPureReactComponent = !0;
	var x = Array.isArray, S = Object.prototype.hasOwnProperty, C = { current: null }, w = {
		key: !0,
		ref: !0,
		__self: !0,
		__source: !0
	};
	function T(e, n, r) {
		var i, a = {}, o = null, s = null;
		if (n != null) for (i in n.ref !== void 0 && (s = n.ref), n.key !== void 0 && (o = "" + n.key), n) S.call(n, i) && !w.hasOwnProperty(i) && (a[i] = n[i]);
		var c = arguments.length - 2;
		if (c === 1) a.children = r;
		else if (1 < c) {
			for (var l = Array(c), u = 0; u < c; u++) l[u] = arguments[u + 2];
			a.children = l;
		}
		if (e && e.defaultProps) for (i in c = e.defaultProps, c) a[i] === void 0 && (a[i] = c[i]);
		return {
			$$typeof: t,
			type: e,
			key: o,
			ref: s,
			props: a,
			_owner: C.current
		};
	}
	function E(e, n) {
		return {
			$$typeof: t,
			type: e.type,
			key: n,
			ref: e.ref,
			props: e.props,
			_owner: e._owner
		};
	}
	function D(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function O(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var k = /\/+/g;
	function A(e, t) {
		return typeof e == "object" && e && e.key != null ? O("" + e.key) : t.toString(36);
	}
	function j(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n: c = !0;
			}
		}
		if (c) return c = e, o = o(c), e = a === "" ? "." + A(c, 0) : a, x(o) ? (i = "", e != null && (i = e.replace(k, "$&/") + "/"), j(o, r, i, "", function(e) {
			return e;
		})) : o != null && (D(o) && (o = E(o, i + (!o.key || c && c.key === o.key ? "" : ("" + o.key).replace(k, "$&/") + "/") + e)), r.push(o)), 1;
		if (c = 0, a = a === "" ? "." : a + ":", x(e)) for (var l = 0; l < e.length; l++) {
			s = e[l];
			var u = a + A(s, l);
			c += j(s, r, i, u, o);
		}
		else if (u = p(e), typeof u == "function") for (e = u.call(e), l = 0; !(s = e.next()).done;) s = s.value, u = a + A(s, l++), c += j(s, r, i, u, o);
		else if (s === "object") throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		return c;
	}
	function M(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return j(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function N(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var P = { current: null }, F = { transition: null }, ee = {
		ReactCurrentDispatcher: P,
		ReactCurrentBatchConfig: F,
		ReactCurrentOwner: C
	};
	function I() {
		throw Error("act(...) is not supported in production builds of React.");
	}
	e.Children = {
		map: M,
		forEach: function(e, t, n) {
			M(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return M(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return M(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!D(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	}, e.Component = _, e.Fragment = r, e.Profiler = a, e.PureComponent = y, e.StrictMode = i, e.Suspense = l, e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ee, e.act = I, e.cloneElement = function(e, n, r) {
		if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
		var i = h({}, e.props), a = e.key, o = e.ref, s = e._owner;
		if (n != null) {
			if (n.ref !== void 0 && (o = n.ref, s = C.current), n.key !== void 0 && (a = "" + n.key), e.type && e.type.defaultProps) var c = e.type.defaultProps;
			for (l in n) S.call(n, l) && !w.hasOwnProperty(l) && (i[l] = n[l] === void 0 && c !== void 0 ? c[l] : n[l]);
		}
		var l = arguments.length - 2;
		if (l === 1) i.children = r;
		else if (1 < l) {
			c = Array(l);
			for (var u = 0; u < l; u++) c[u] = arguments[u + 2];
			i.children = c;
		}
		return {
			$$typeof: t,
			type: e.type,
			key: a,
			ref: o,
			props: i,
			_owner: s
		};
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
			_defaultValue: null,
			_globalName: null
		}, e.Provider = {
			$$typeof: o,
			_context: e
		}, e.Consumer = e;
	}, e.createElement = T, e.createFactory = function(e) {
		var t = T.bind(null, e);
		return t.type = e, t;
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
			_init: N
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = F.transition;
		F.transition = {};
		try {
			e();
		} finally {
			F.transition = t;
		}
	}, e.unstable_act = I, e.useCallback = function(e, t) {
		return P.current.useCallback(e, t);
	}, e.useContext = function(e) {
		return P.current.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e) {
		return P.current.useDeferredValue(e);
	}, e.useEffect = function(e, t) {
		return P.current.useEffect(e, t);
	}, e.useId = function() {
		return P.current.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return P.current.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return P.current.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return P.current.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return P.current.useMemo(e, t);
	}, e.useReducer = function(e, t, n) {
		return P.current.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return P.current.useRef(e);
	}, e.useState = function(e) {
		return P.current.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return P.current.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return P.current.useTransition();
	}, e.version = "18.3.1";
})), n = /* @__PURE__ */ e(((e, n) => {
	n.exports = t();
})), r = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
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
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (typeof performance == "object" && typeof performance.now == "function") {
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
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, v = typeof setImmediate < "u" ? setImmediate : null;
	typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
	function y(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function b(e) {
		if (h = !1, y(e), !m) {
			if (n(c) !== null) m = !0, M(x);
			else {
				var t = n(l);
				t !== null && N(b, t.startTime - e);
			}
		}
	}
	function x(t, i) {
		m = !1, h && (h = !1, _(w), w = -1), p = !0;
		var a = f;
		try {
			for (y(i), d = n(c); d !== null && (!(d.expirationTime > i) || t && !D());) {
				var o = d.callback;
				if (typeof o == "function") {
					d.callback = null, f = d.priorityLevel;
					var s = o(d.expirationTime <= i);
					i = e.unstable_now(), typeof s == "function" ? d.callback = s : d === n(c) && r(c), y(i);
				} else r(c);
				d = n(c);
			}
			if (d !== null) var u = !0;
			else {
				var g = n(l);
				g !== null && N(b, g.startTime - i), u = !1;
			}
			return u;
		} finally {
			d = null, f = a, p = !1;
		}
	}
	var S = !1, C = null, w = -1, T = 5, E = -1;
	function D() {
		return !(e.unstable_now() - E < T);
	}
	function O() {
		if (C !== null) {
			var t = e.unstable_now();
			E = t;
			var n = !0;
			try {
				n = C(!0, t);
			} finally {
				n ? k() : (S = !1, C = null);
			}
		} else S = !1;
	}
	var k;
	if (typeof v == "function") k = function() {
		v(O);
	};
	else if (typeof MessageChannel < "u") {
		var A = new MessageChannel(), j = A.port2;
		A.port1.onmessage = O, k = function() {
			j.postMessage(null);
		};
	} else k = function() {
		g(O, 0);
	};
	function M(e) {
		C = e, S || (S = !0, k());
	}
	function N(t, n) {
		w = g(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_continueExecution = function() {
		m || p || (m = !0, M(x));
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : T = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_getFirstCallbackNode = function() {
		return n(c);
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
	}, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(e, t) {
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
				s = 1073741823;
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (_(w), w = -1) : h = !0, N(b, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, M(x))), r;
	}, e.unstable_shouldYield = D, e.unstable_wrapCallback = function(e) {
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
})), i = /* @__PURE__ */ e(((e, t) => {
	t.exports = r();
})), a = /* @__PURE__ */ e(((e) => {
	var t = n(), r = i();
	function a(e) {
		for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	var o = /* @__PURE__ */ new Set(), s = {};
	function c(e, t) {
		l(e, t), l(e + "Capture", t);
	}
	function l(e, t) {
		for (s[e] = t, e = 0; e < t.length; e++) o.add(t[e]);
	}
	var u = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, d = Object.prototype.hasOwnProperty, f = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, p = {}, m = {};
	function h(e) {
		return d.call(m, e) ? !0 : d.call(p, e) ? !1 : f.test(e) ? m[e] = !0 : (p[e] = !0, !1);
	}
	function g(e, t, n, r) {
		if (n !== null && n.type === 0) return !1;
		switch (typeof t) {
			case "function":
			case "symbol": return !0;
			case "boolean": return r ? !1 : n === null ? (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-") : !n.acceptsBooleans;
			default: return !1;
		}
	}
	function _(e, t, n, r) {
		if (t == null || g(e, t, n, r)) return !0;
		if (r) return !1;
		if (n !== null) switch (n.type) {
			case 3: return !t;
			case 4: return !1 === t;
			case 5: return isNaN(t);
			case 6: return isNaN(t) || 1 > t;
		}
		return !1;
	}
	function v(e, t, n, r, i, a, o) {
		this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = o;
	}
	var y = {};
	"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
		y[e] = new v(e, 0, !1, e, null, !1, !1);
	}), [
		["acceptCharset", "accept-charset"],
		["className", "class"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"]
	].forEach(function(e) {
		var t = e[0];
		y[t] = new v(t, 1, !1, e[1], null, !1, !1);
	}), [
		"contentEditable",
		"draggable",
		"spellCheck",
		"value"
	].forEach(function(e) {
		y[e] = new v(e, 2, !1, e.toLowerCase(), null, !1, !1);
	}), [
		"autoReverse",
		"externalResourcesRequired",
		"focusable",
		"preserveAlpha"
	].forEach(function(e) {
		y[e] = new v(e, 2, !1, e, null, !1, !1);
	}), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
		y[e] = new v(e, 3, !1, e.toLowerCase(), null, !1, !1);
	}), [
		"checked",
		"multiple",
		"muted",
		"selected"
	].forEach(function(e) {
		y[e] = new v(e, 3, !0, e, null, !1, !1);
	}), ["capture", "download"].forEach(function(e) {
		y[e] = new v(e, 4, !1, e, null, !1, !1);
	}), [
		"cols",
		"rows",
		"size",
		"span"
	].forEach(function(e) {
		y[e] = new v(e, 6, !1, e, null, !1, !1);
	}), ["rowSpan", "start"].forEach(function(e) {
		y[e] = new v(e, 5, !1, e.toLowerCase(), null, !1, !1);
	});
	var b = /[\-:]([a-z])/g;
	function x(e) {
		return e[1].toUpperCase();
	}
	"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
		var t = e.replace(b, x);
		y[t] = new v(t, 1, !1, e, null, !1, !1);
	}), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
		var t = e.replace(b, x);
		y[t] = new v(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
	}), [
		"xml:base",
		"xml:lang",
		"xml:space"
	].forEach(function(e) {
		var t = e.replace(b, x);
		y[t] = new v(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
	}), ["tabIndex", "crossOrigin"].forEach(function(e) {
		y[e] = new v(e, 1, !1, e.toLowerCase(), null, !1, !1);
	}), y.xlinkHref = new v("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), [
		"src",
		"href",
		"action",
		"formAction"
	].forEach(function(e) {
		y[e] = new v(e, 1, !1, e.toLowerCase(), null, !0, !0);
	});
	function S(e, t, n, r) {
		var i = y.hasOwnProperty(t) ? y[t] : null;
		(i === null ? r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N" : i.type !== 0) && (_(t, n, i, r) && (n = null), r || i === null ? h(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type !== 3 && "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && !0 === n ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
	}
	var C = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, w = Symbol.for("react.element"), T = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), D = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), k = Symbol.for("react.provider"), A = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), N = Symbol.for("react.suspense_list"), P = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), ee = Symbol.for("react.offscreen"), I = Symbol.iterator;
	function te(e) {
		return typeof e != "object" || !e ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var L = Object.assign, ne;
	function re(e) {
		if (ne === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ne = t && t[1] || "";
		}
		return "\n" + ne + e;
	}
	var ie = !1;
	function ae(e, t) {
		if (!e || ie) return "";
		ie = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			if (t) {
				if (t = function() {
					throw Error();
				}, Object.defineProperty(t.prototype, "props", { set: function() {
					throw Error();
				} }), typeof Reflect == "object" && Reflect.construct) {
					try {
						Reflect.construct(t, []);
					} catch (e) {
						var r = e;
					}
					Reflect.construct(e, [], t);
				} else {
					try {
						t.call();
					} catch (e) {
						r = e;
					}
					e.call(t.prototype);
				}
			} else {
				try {
					throw Error();
				} catch (e) {
					r = e;
				}
				e();
			}
		} catch (t) {
			if (t && r && typeof t.stack == "string") {
				for (var i = t.stack.split("\n"), a = r.stack.split("\n"), o = i.length - 1, s = a.length - 1; 1 <= o && 0 <= s && i[o] !== a[s];) s--;
				for (; 1 <= o && 0 <= s; o--, s--) if (i[o] !== a[s]) {
					if (o !== 1 || s !== 1) do
						if (o--, s--, 0 > s || i[o] !== a[s]) {
							var c = "\n" + i[o].replace(" at new ", " at ");
							return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)), c;
						}
					while (1 <= o && 0 <= s);
					break;
				}
			}
		} finally {
			ie = !1, Error.prepareStackTrace = n;
		}
		return (e = e ? e.displayName || e.name : "") ? re(e) : "";
	}
	function oe(e) {
		switch (e.tag) {
			case 5: return re(e.type);
			case 16: return re("Lazy");
			case 13: return re("Suspense");
			case 19: return re("SuspenseList");
			case 0:
			case 2:
			case 15: return e = ae(e.type, !1), e;
			case 11: return e = ae(e.type.render, !1), e;
			case 1: return e = ae(e.type, !0), e;
			default: return "";
		}
	}
	function R(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case E: return "Fragment";
			case T: return "Portal";
			case O: return "Profiler";
			case D: return "StrictMode";
			case M: return "Suspense";
			case N: return "SuspenseList";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case A: return (e.displayName || "Context") + ".Consumer";
			case k: return (e._context.displayName || "Context") + ".Provider";
			case j:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case P: return t = e.displayName || null, t === null ? R(e.type) || "Memo" : t;
			case F:
				t = e._payload, e = e._init;
				try {
					return R(e(t));
				} catch {}
		}
		return null;
	}
	function se(e) {
		var t = e.type;
		switch (e.tag) {
			case 24: return "Cache";
			case 9: return (t.displayName || "Context") + ".Consumer";
			case 10: return (t._context.displayName || "Context") + ".Provider";
			case 18: return "DehydratedFragment";
			case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
			case 7: return "Fragment";
			case 5: return t;
			case 4: return "Portal";
			case 3: return "Root";
			case 6: return "Text";
			case 16: return R(t);
			case 8: return t === D ? "StrictMode" : "Mode";
			case 22: return "Offscreen";
			case 12: return "Profiler";
			case 21: return "Scope";
			case 13: return "Suspense";
			case 19: return "SuspenseList";
			case 25: return "TracingMarker";
			case 1:
			case 0:
			case 17:
			case 2:
			case 14:
			case 15:
				if (typeof t == "function") return t.displayName || t.name || null;
				if (typeof t == "string") return t;
		}
		return null;
	}
	function ce(e) {
		switch (typeof e) {
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function le(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function ue(e) {
		var t = le(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
		if (!e.hasOwnProperty(t) && n !== void 0 && typeof n.get == "function" && typeof n.set == "function") {
			var i = n.get, a = n.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					r = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: n.enumerable }), {
				getValue: function() {
					return r;
				},
				setValue: function(e) {
					r = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function de(e) {
		e._valueTracker ||= ue(e);
	}
	function fe(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = le(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function pe(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function me(e, t) {
		var n = t.checked;
		return L({}, t, {
			defaultChecked: void 0,
			defaultValue: void 0,
			value: void 0,
			checked: n ?? e._wrapperState.initialChecked
		});
	}
	function he(e, t) {
		var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked == null ? t.defaultChecked : t.checked;
		n = ce(t.value == null ? n : t.value), e._wrapperState = {
			initialChecked: r,
			initialValue: n,
			controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
		};
	}
	function ge(e, t) {
		t = t.checked, t != null && S(e, "checked", t, !1);
	}
	function _e(e, t) {
		ge(e, t);
		var n = ce(t.value), r = t.type;
		if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
		else if (r === "submit" || r === "reset") {
			e.removeAttribute("value");
			return;
		}
		t.hasOwnProperty("value") ? ye(e, t.type, n) : t.hasOwnProperty("defaultValue") && ye(e, t.type, ce(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
	}
	function ve(e, t, n) {
		if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
			var r = t.type;
			if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
			t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
		}
		n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
	}
	function ye(e, t, n) {
		(t !== "number" || pe(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
	}
	var be = Array.isArray;
	function xe(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + ce(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Se(e, t) {
		if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
		return L({}, t, {
			value: void 0,
			defaultValue: void 0,
			children: "" + e._wrapperState.initialValue
		});
	}
	function Ce(e, t) {
		var n = t.value;
		if (n == null) {
			if (n = t.children, t = t.defaultValue, n != null) {
				if (t != null) throw Error(a(92));
				if (be(n)) {
					if (1 < n.length) throw Error(a(93));
					n = n[0];
				}
				t = n;
			}
			t ??= "", n = t;
		}
		e._wrapperState = { initialValue: ce(n) };
	}
	function we(e, t) {
		var n = ce(t.value), r = ce(t.defaultValue);
		n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
	}
	function Te(e) {
		var t = e.textContent;
		t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
	}
	function Ee(e) {
		switch (e) {
			case "svg": return "http://www.w3.org/2000/svg";
			case "math": return "http://www.w3.org/1998/Math/MathML";
			default: return "http://www.w3.org/1999/xhtml";
		}
	}
	function De(e, t) {
		return e == null || e === "http://www.w3.org/1999/xhtml" ? Ee(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
	}
	var Oe, ke = function(e) {
		return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
			MSApp.execUnsafeLocalFunction(function() {
				return e(t, n, r, i);
			});
		} : e;
	}(function(e, t) {
		if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
		else {
			for (Oe ||= document.createElement("div"), Oe.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Oe.firstChild; e.firstChild;) e.removeChild(e.firstChild);
			for (; t.firstChild;) e.appendChild(t.firstChild);
		}
	});
	function Ae(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var je = {
		animationIterationCount: !0,
		aspectRatio: !0,
		borderImageOutset: !0,
		borderImageSlice: !0,
		borderImageWidth: !0,
		boxFlex: !0,
		boxFlexGroup: !0,
		boxOrdinalGroup: !0,
		columnCount: !0,
		columns: !0,
		flex: !0,
		flexGrow: !0,
		flexPositive: !0,
		flexShrink: !0,
		flexNegative: !0,
		flexOrder: !0,
		gridArea: !0,
		gridRow: !0,
		gridRowEnd: !0,
		gridRowSpan: !0,
		gridRowStart: !0,
		gridColumn: !0,
		gridColumnEnd: !0,
		gridColumnSpan: !0,
		gridColumnStart: !0,
		fontWeight: !0,
		lineClamp: !0,
		lineHeight: !0,
		opacity: !0,
		order: !0,
		orphans: !0,
		tabSize: !0,
		widows: !0,
		zIndex: !0,
		zoom: !0,
		fillOpacity: !0,
		floodOpacity: !0,
		stopOpacity: !0,
		strokeDasharray: !0,
		strokeDashoffset: !0,
		strokeMiterlimit: !0,
		strokeOpacity: !0,
		strokeWidth: !0
	}, Me = [
		"Webkit",
		"ms",
		"Moz",
		"O"
	];
	Object.keys(je).forEach(function(e) {
		Me.forEach(function(t) {
			t = t + e.charAt(0).toUpperCase() + e.substring(1), je[t] = je[e];
		});
	});
	function Ne(e, t, n) {
		return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || je.hasOwnProperty(e) && je[e] ? ("" + t).trim() : t + "px";
	}
	function Pe(e, t) {
		for (var n in e = e.style, t) if (t.hasOwnProperty(n)) {
			var r = n.indexOf("--") === 0, i = Ne(n, t[n], r);
			n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
		}
	}
	var Fe = L({ menuitem: !0 }, {
		area: !0,
		base: !0,
		br: !0,
		col: !0,
		embed: !0,
		hr: !0,
		img: !0,
		input: !0,
		keygen: !0,
		link: !0,
		meta: !0,
		param: !0,
		source: !0,
		track: !0,
		wbr: !0
	});
	function Ie(e, t) {
		if (t) {
			if (Fe[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
			if (t.dangerouslySetInnerHTML != null) {
				if (t.children != null) throw Error(a(60));
				if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
			}
			if (t.style != null && typeof t.style != "object") throw Error(a(62));
		}
	}
	function Le(e, t) {
		if (e.indexOf("-") === -1) return typeof t.is == "string";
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
	var Re = null;
	function ze(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Be = null, Ve = null, He = null;
	function Ue(e) {
		if (e = Vi(e)) {
			if (typeof Be != "function") throw Error(a(280));
			var t = e.stateNode;
			t && (t = Ui(t), Be(e.stateNode, e.type, t));
		}
	}
	function We(e) {
		Ve ? He ? He.push(e) : He = [e] : Ve = e;
	}
	function Ge() {
		if (Ve) {
			var e = Ve, t = He;
			if (He = Ve = null, Ue(e), t) for (e = 0; e < t.length; e++) Ue(t[e]);
		}
	}
	function Ke(e, t) {
		return e(t);
	}
	function qe() {}
	var Je = !1;
	function Ye(e, t, n) {
		if (Je) return e(t, n);
		Je = !0;
		try {
			return Ke(e, t, n);
		} finally {
			Je = !1, (Ve !== null || He !== null) && (qe(), Ge());
		}
	}
	function Xe(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = Ui(n);
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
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
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(a(231, t, typeof n));
		return n;
	}
	var Ze = !1;
	if (u) try {
		var Qe = {};
		Object.defineProperty(Qe, "passive", { get: function() {
			Ze = !0;
		} }), window.addEventListener("test", Qe, Qe), window.removeEventListener("test", Qe, Qe);
	} catch {
		Ze = !1;
	}
	function $e(e, t, n, r, i, a, o, s, c) {
		var l = Array.prototype.slice.call(arguments, 3);
		try {
			t.apply(n, l);
		} catch (e) {
			this.onError(e);
		}
	}
	var et = !1, tt = null, nt = !1, rt = null, it = { onError: function(e) {
		et = !0, tt = e;
	} };
	function at(e, t, n, r, i, a, o, s, c) {
		et = !1, tt = null, $e.apply(it, arguments);
	}
	function ot(e, t, n, r, i, o, s, c, l) {
		if (at.apply(this, arguments), et) {
			if (et) {
				var u = tt;
				et = !1, tt = null;
			} else throw Error(a(198));
			nt || (nt = !0, rt = u);
		}
	}
	function st(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function ct(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function lt(e) {
		if (st(e) !== e) throw Error(a(188));
	}
	function ut(e) {
		var t = e.alternate;
		if (!t) {
			if (t = st(e), t === null) throw Error(a(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var o = i.alternate;
			if (o === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === o.child) {
				for (o = i.child; o;) {
					if (o === n) return lt(i), e;
					if (o === r) return lt(i), t;
					o = o.sibling;
				}
				throw Error(a(188));
			}
			if (n.return !== r.return) n = i, r = o;
			else {
				for (var s = !1, c = i.child; c;) {
					if (c === n) {
						s = !0, n = i, r = o;
						break;
					}
					if (c === r) {
						s = !0, r = i, n = o;
						break;
					}
					c = c.sibling;
				}
				if (!s) {
					for (c = o.child; c;) {
						if (c === n) {
							s = !0, n = o, r = i;
							break;
						}
						if (c === r) {
							s = !0, r = o, n = i;
							break;
						}
						c = c.sibling;
					}
					if (!s) throw Error(a(189));
				}
			}
			if (n.alternate !== r) throw Error(a(190));
		}
		if (n.tag !== 3) throw Error(a(188));
		return n.stateNode.current === n ? e : t;
	}
	function dt(e) {
		return e = ut(e), e === null ? null : ft(e);
	}
	function ft(e) {
		if (e.tag === 5 || e.tag === 6) return e;
		for (e = e.child; e !== null;) {
			var t = ft(e);
			if (t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var pt = r.unstable_scheduleCallback, mt = r.unstable_cancelCallback, ht = r.unstable_shouldYield, gt = r.unstable_requestPaint, z = r.unstable_now, _t = r.unstable_getCurrentPriorityLevel, vt = r.unstable_ImmediatePriority, yt = r.unstable_UserBlockingPriority, bt = r.unstable_NormalPriority, xt = r.unstable_LowPriority, St = r.unstable_IdlePriority, Ct = null, wt = null;
	function Tt(e) {
		if (wt && typeof wt.onCommitFiberRoot == "function") try {
			wt.onCommitFiberRoot(Ct, e, void 0, (e.current.flags & 128) == 128);
		} catch {}
	}
	var Et = Math.clz32 ? Math.clz32 : kt, Dt = Math.log, Ot = Math.LN2;
	function kt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Dt(e) / Ot | 0) | 0;
	}
	var At = 64, jt = 4194304;
	function Mt(e) {
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64:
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
			case 2097152: return e & 4194240;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
			case 67108864: return e & 130023424;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 1073741824;
			default: return e;
		}
	}
	function Nt(e, t) {
		var n = e.pendingLanes;
		if (n === 0) return 0;
		var r = 0, i = e.suspendedLanes, a = e.pingedLanes, o = n & 268435455;
		if (o !== 0) {
			var s = o & ~i;
			s === 0 ? (a &= o, a !== 0 && (r = Mt(a))) : r = Mt(s);
		} else o = n & ~i, o === 0 ? a !== 0 && (r = Mt(a)) : r = Mt(o);
		if (r === 0) return 0;
		if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, a = t & -t, i >= a || i === 16 && a & 4194240)) return t;
		if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t;) n = 31 - Et(t), i = 1 << n, r |= e[n], t &= ~i;
		return r;
	}
	function Pt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4: return t + 250;
			case 8:
			case 16:
			case 32:
			case 64:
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
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
			case 67108864: return -1;
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function Ft(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a;) {
			var o = 31 - Et(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Pt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
	}
	function It(e) {
		return e = e.pendingLanes & -1073741825, e === 0 ? e & 1073741824 ? 1073741824 : 0 : e;
	}
	function Lt() {
		var e = At;
		return At <<= 1, !(At & 4194240) && (At = 64), e;
	}
	function Rt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function zt(e, t, n) {
		e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Et(t), e[t] = n;
	}
	function Bt(e, t) {
		var n = e.pendingLanes & ~t;
		e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
		var r = e.eventTimes;
		for (e = e.expirationTimes; 0 < n;) {
			var i = 31 - Et(n), a = 1 << i;
			t[i] = 0, r[i] = -1, e[i] = -1, n &= ~a;
		}
	}
	function Vt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Et(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	var B = 0;
	function Ht(e) {
		return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
	}
	var Ut, Wt, Gt, Kt, qt, Jt = !1, Yt = [], Xt = null, Zt = null, Qt = null, $t = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), tn = [], nn = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
	function rn(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Xt = null;
				break;
			case "dragenter":
			case "dragleave":
				Zt = null;
				break;
			case "mouseover":
			case "mouseout":
				Qt = null;
				break;
			case "pointerover":
			case "pointerout":
				$t.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": en.delete(t.pointerId);
		}
	}
	function an(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Vi(t), t !== null && Wt(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function on(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Xt = an(Xt, e, t, n, r, i), !0;
			case "dragenter": return Zt = an(Zt, e, t, n, r, i), !0;
			case "mouseover": return Qt = an(Qt, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return $t.set(a, an($t.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, en.set(a, an(en.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function sn(e) {
		var t = Bi(e.target);
		if (t !== null) {
			var n = st(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = ct(n), t !== null) {
						e.blockedOn = t, qt(e.priority, function() {
							Gt(n);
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
	function cn(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = yn(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Re = r, n.target.dispatchEvent(r), Re = null;
			} else return t = Vi(n), t !== null && Wt(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function ln(e, t, n) {
		cn(e) && n.delete(t);
	}
	function un() {
		Jt = !1, Xt !== null && cn(Xt) && (Xt = null), Zt !== null && cn(Zt) && (Zt = null), Qt !== null && cn(Qt) && (Qt = null), $t.forEach(ln), en.forEach(ln);
	}
	function dn(e, t) {
		e.blockedOn === t && (e.blockedOn = null, Jt || (Jt = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, un)));
	}
	function fn(e) {
		function t(t) {
			return dn(t, e);
		}
		if (0 < Yt.length) {
			dn(Yt[0], e);
			for (var n = 1; n < Yt.length; n++) {
				var r = Yt[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
		}
		for (Xt !== null && dn(Xt, e), Zt !== null && dn(Zt, e), Qt !== null && dn(Qt, e), $t.forEach(t), en.forEach(t), n = 0; n < tn.length; n++) r = tn[n], r.blockedOn === e && (r.blockedOn = null);
		for (; 0 < tn.length && (n = tn[0], n.blockedOn === null);) sn(n), n.blockedOn === null && tn.shift();
	}
	var pn = C.ReactCurrentBatchConfig, mn = !0;
	function hn(e, t, n, r) {
		var i = B, a = pn.transition;
		pn.transition = null;
		try {
			B = 1, _n(e, t, n, r);
		} finally {
			B = i, pn.transition = a;
		}
	}
	function gn(e, t, n, r) {
		var i = B, a = pn.transition;
		pn.transition = null;
		try {
			B = 4, _n(e, t, n, r);
		} finally {
			B = i, pn.transition = a;
		}
	}
	function _n(e, t, n, r) {
		if (mn) {
			var i = yn(e, t, n, r);
			if (i === null) fi(e, t, r, vn, n), rn(e, r);
			else if (on(i, e, t, n, r)) r.stopPropagation();
			else if (rn(e, r), t & 4 && -1 < nn.indexOf(e)) {
				for (; i !== null;) {
					var a = Vi(i);
					if (a !== null && Ut(a), a = yn(e, t, n, r), a === null && fi(e, t, r, vn, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else fi(e, t, r, null, n);
		}
	}
	var vn = null;
	function yn(e, t, n, r) {
		if (vn = null, e = ze(r), e = Bi(e), e !== null) {
			if (t = st(e), t === null) e = null;
			else if (n = t.tag, n === 13) {
				if (e = ct(t), e !== null) return e;
				e = null;
			} else if (n === 3) {
				if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
				e = null;
			} else t !== e && (e = null);
		}
		return vn = e, null;
	}
	function bn(e) {
		switch (e) {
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
			case "selectstart": return 1;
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
			case "toggle":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 4;
			case "message": switch (_t()) {
				case vt: return 1;
				case yt: return 4;
				case bt:
				case xt: return 16;
				case St: return 536870912;
				default: return 16;
			}
			default: return 16;
		}
	}
	var xn = null, Sn = null, Cn = null;
	function wn() {
		if (Cn) return Cn;
		var e, t = Sn, n = t.length, r, i = "value" in xn ? xn.value : xn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Cn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Tn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function En() {
		return !0;
	}
	function Dn() {
		return !1;
	}
	function On(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? En : Dn, this.isPropagationStopped = Dn, this;
		}
		return L(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = En);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = En);
			},
			persist: function() {},
			isPersistent: En
		}), t;
	}
	var kn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, An = On(kn), jn = L({}, kn, {
		view: 0,
		detail: 0
	}), Mn = On(jn), Nn, Pn, Fn, In = L({}, jn, {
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
		getModifierState: qn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Fn && (Fn && e.type === "mousemove" ? (Nn = e.screenX - Fn.screenX, Pn = e.screenY - Fn.screenY) : Pn = Nn = 0, Fn = e), Nn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Pn;
		}
	}), Ln = On(In), Rn = On(L({}, In, { dataTransfer: 0 })), zn = On(L({}, jn, { relatedTarget: 0 })), Bn = On(L({}, kn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Vn = On(L({}, kn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Hn = On(L({}, kn, { data: 0 })), Un = {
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
	}, Wn = {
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
	}, Gn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Kn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Gn[e]) ? !!t[e] : !1;
	}
	function qn() {
		return Kn;
	}
	var Jn = On(L({}, jn, {
		key: function(e) {
			if (e.key) {
				var t = Un[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Tn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Wn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: qn,
		charCode: function(e) {
			return e.type === "keypress" ? Tn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Tn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Yn = On(L({}, In, {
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
	})), Xn = On(L({}, jn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: qn
	})), Zn = On(L({}, kn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Qn = On(L({}, In, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), $n = [
		9,
		13,
		27,
		32
	], er = u && "CompositionEvent" in window, tr = null;
	u && "documentMode" in document && (tr = document.documentMode);
	var nr = u && "TextEvent" in window && !tr, rr = u && (!er || tr && 8 < tr && 11 >= tr), ir = " ", ar = !1;
	function or(e, t) {
		switch (e) {
			case "keyup": return $n.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function sr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var cr = !1;
	function lr(e, t) {
		switch (e) {
			case "compositionend": return sr(t);
			case "keypress": return t.which === 32 ? (ar = !0, ir) : null;
			case "textInput": return e = t.data, e === ir && ar ? null : e;
			default: return null;
		}
	}
	function ur(e, t) {
		if (cr) return e === "compositionend" || !er && or(e, t) ? (e = wn(), Cn = Sn = xn = null, cr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return rr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var dr = {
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
	function fr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!dr[e.type] : t === "textarea";
	}
	function pr(e, t, n, r) {
		We(r), t = mi(t, "onChange"), 0 < t.length && (n = new An("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var mr = null, hr = null;
	function gr(e) {
		si(e, 0);
	}
	function _r(e) {
		if (fe(Hi(e))) return e;
	}
	function vr(e, t) {
		if (e === "change") return t;
	}
	var yr = !1;
	if (u) {
		var br;
		if (u) {
			var xr = "oninput" in document;
			if (!xr) {
				var Sr = document.createElement("div");
				Sr.setAttribute("oninput", "return;"), xr = typeof Sr.oninput == "function";
			}
			br = xr;
		} else br = !1;
		yr = br && (!document.documentMode || 9 < document.documentMode);
	}
	function Cr() {
		mr && (mr.detachEvent("onpropertychange", wr), hr = mr = null);
	}
	function wr(e) {
		if (e.propertyName === "value" && _r(hr)) {
			var t = [];
			pr(t, hr, e, ze(e)), Ye(gr, t);
		}
	}
	function Tr(e, t, n) {
		e === "focusin" ? (Cr(), mr = t, hr = n, mr.attachEvent("onpropertychange", wr)) : e === "focusout" && Cr();
	}
	function Er(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return _r(hr);
	}
	function Dr(e, t) {
		if (e === "click") return _r(t);
	}
	function Or(e, t) {
		if (e === "input" || e === "change") return _r(t);
	}
	function kr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Ar = typeof Object.is == "function" ? Object.is : kr;
	function jr(e, t) {
		if (Ar(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!d.call(t, i) || !Ar(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Mr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Nr(e, t) {
		var n = Mr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Mr(n);
		}
	}
	function Pr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Pr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Fr() {
		for (var e = window, t = pe(); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = pe(e.document);
		}
		return t;
	}
	function Ir(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	function Lr(e) {
		var t = Fr(), n = e.focusedElem, r = e.selectionRange;
		if (t !== n && n && n.ownerDocument && Pr(n.ownerDocument.documentElement, n)) {
			if (r !== null && Ir(n)) {
				if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
				else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
					e = e.getSelection();
					var i = n.textContent.length, a = Math.min(r.start, i);
					r = r.end === void 0 ? a : Math.min(r.end, i), !e.extend && a > r && (i = r, r = a, a = i), i = Nr(n, a);
					var o = Nr(n, r);
					i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
				}
			}
			for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
				element: e,
				left: e.scrollLeft,
				top: e.scrollTop
			});
			for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
		}
	}
	var Rr = u && "documentMode" in document && 11 >= document.documentMode, zr = null, Br = null, Vr = null, Hr = !1;
	function Ur(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Hr || zr == null || zr !== pe(r) || (r = zr, "selectionStart" in r && Ir(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Vr && jr(Vr, r) || (Vr = r, r = mi(Br, "onSelect"), 0 < r.length && (t = new An("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = zr)));
	}
	function Wr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Gr = {
		animationend: Wr("Animation", "AnimationEnd"),
		animationiteration: Wr("Animation", "AnimationIteration"),
		animationstart: Wr("Animation", "AnimationStart"),
		transitionend: Wr("Transition", "TransitionEnd")
	}, Kr = {}, qr = {};
	u && (qr = document.createElement("div").style, "AnimationEvent" in window || (delete Gr.animationend.animation, delete Gr.animationiteration.animation, delete Gr.animationstart.animation), "TransitionEvent" in window || delete Gr.transitionend.transition);
	function Jr(e) {
		if (Kr[e]) return Kr[e];
		if (!Gr[e]) return e;
		var t = Gr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in qr) return Kr[e] = t[n];
		return e;
	}
	var Yr = Jr("animationend"), Xr = Jr("animationiteration"), Zr = Jr("animationstart"), Qr = Jr("transitionend"), $r = /* @__PURE__ */ new Map(), ei = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	function ti(e, t) {
		$r.set(e, t), c(t, [e]);
	}
	for (var ni = 0; ni < ei.length; ni++) {
		var ri = ei[ni];
		ti(ri.toLowerCase(), "on" + (ri[0].toUpperCase() + ri.slice(1)));
	}
	ti(Yr, "onAnimationEnd"), ti(Xr, "onAnimationIteration"), ti(Zr, "onAnimationStart"), ti("dblclick", "onDoubleClick"), ti("focusin", "onFocus"), ti("focusout", "onBlur"), ti(Qr, "onTransitionEnd"), l("onMouseEnter", ["mouseout", "mouseover"]), l("onMouseLeave", ["mouseout", "mouseover"]), l("onPointerEnter", ["pointerout", "pointerover"]), l("onPointerLeave", ["pointerout", "pointerover"]), c("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), c("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), c("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), c("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var ii = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ai = new Set("cancel close invalid load scroll toggle".split(" ").concat(ii));
	function oi(e, t, n) {
		var r = e.type || "unknown-event";
		e.currentTarget = n, ot(r, t, void 0, e), e.currentTarget = null;
	}
	function si(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					oi(i, s, l), a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					oi(i, s, l), a = c;
				}
			}
		}
		if (nt) throw e = rt, nt = !1, rt = null, e;
	}
	function V(e, t) {
		var n = t[Li];
		n === void 0 && (n = t[Li] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (di(t, e, 2, !1), n.add(r));
	}
	function ci(e, t, n) {
		var r = 0;
		t && (r |= 4), di(n, e, r, t);
	}
	var li = "_reactListening" + Math.random().toString(36).slice(2);
	function ui(e) {
		if (!e[li]) {
			e[li] = !0, o.forEach(function(t) {
				t !== "selectionchange" && (ai.has(t) || ci(t, !1, e), ci(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[li] || (t[li] = !0, ci("selectionchange", !1, t));
		}
	}
	function di(e, t, n, r) {
		switch (bn(t)) {
			case 1:
				var i = hn;
				break;
			case 4:
				i = gn;
				break;
			default: i = _n;
		}
		n = i.bind(null, t, n, e), i = void 0, !Ze || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function fi(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i || s.nodeType === 8 && s.parentNode === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && (c = o.stateNode.containerInfo, c === i || c.nodeType === 8 && c.parentNode === i)) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Bi(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6) {
						r = a = o;
						continue a;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		Ye(function() {
			var r = a, i = ze(n), o = [];
			a: {
				var s = $r.get(e);
				if (s !== void 0) {
					var c = An, l = e;
					switch (e) {
						case "keypress": if (Tn(n) === 0) break a;
						case "keydown":
						case "keyup":
							c = Jn;
							break;
						case "focusin":
							l = "focus", c = zn;
							break;
						case "focusout":
							l = "blur", c = zn;
							break;
						case "beforeblur":
						case "afterblur":
							c = zn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = Ln;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = Rn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = Xn;
							break;
						case Yr:
						case Xr:
						case Zr:
							c = Bn;
							break;
						case Qr:
							c = Zn;
							break;
						case "scroll":
							c = Mn;
							break;
						case "wheel":
							c = Qn;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = Vn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup": c = Yn;
					}
					var u = !!(t & 4), d = !u && e === "scroll", f = u ? s === null ? null : s + "Capture" : s;
					u = [];
					for (var p = r, m; p !== null;) {
						m = p;
						var h = m.stateNode;
						if (m.tag === 5 && h !== null && (m = h, f !== null && (h = Xe(p, f), h != null && u.push(pi(p, h, m)))), d) break;
						p = p.return;
					}
					0 < u.length && (s = new c(s, l, null, n, i), o.push({
						event: s,
						listeners: u
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== Re && (l = n.relatedTarget || n.fromElement) && (Bi(l) || l[Ii])) break a;
					if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Bi(l) : null, l !== null && (d = st(l), l !== d || l.tag !== 5 && l.tag !== 6) && (l = null)) : (c = null, l = r), c !== l)) {
						if (u = Ln, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = Yn, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = c == null ? s : Hi(c), m = l == null ? s : Hi(l), s = new u(h, p + "leave", c, n, i), s.target = d, s.relatedTarget = m, h = null, Bi(i) === r && (u = new u(f, p + "enter", l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) b: {
							for (u = c, f = l, p = 0, m = u; m; m = hi(m)) p++;
							for (m = 0, h = f; h; h = hi(h)) m++;
							for (; 0 < p - m;) u = hi(u), p--;
							for (; 0 < m - p;) f = hi(f), m--;
							for (; p--;) {
								if (u === f || f !== null && u === f.alternate) break b;
								u = hi(u), f = hi(f);
							}
							u = null;
						}
						else u = null;
						c !== null && gi(o, s, c, u, !1), l !== null && d !== null && gi(o, d, l, u, !0);
					}
				}
				a: {
					if (s = r ? Hi(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var g = vr;
					else if (fr(s)) {
						if (yr) g = Or;
						else {
							g = Er;
							var _ = Tr;
						}
					} else (c = s.nodeName) && c.toLowerCase() === "input" && (s.type === "checkbox" || s.type === "radio") && (g = Dr);
					if (g &&= g(e, r)) {
						pr(o, g, n, i);
						break a;
					}
					_ && _(e, s, r), e === "focusout" && (_ = s._wrapperState) && _.controlled && s.type === "number" && ye(s, "number", s.value);
				}
				switch (_ = r ? Hi(r) : window, e) {
					case "focusin":
						(fr(_) || _.contentEditable === "true") && (zr = _, Br = r, Vr = null);
						break;
					case "focusout":
						Vr = Br = zr = null;
						break;
					case "mousedown":
						Hr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Hr = !1, Ur(o, n, i);
						break;
					case "selectionchange": if (Rr) break;
					case "keydown":
					case "keyup": Ur(o, n, i);
				}
				var v;
				if (er) b: {
					switch (e) {
						case "compositionstart":
							var y = "onCompositionStart";
							break b;
						case "compositionend":
							y = "onCompositionEnd";
							break b;
						case "compositionupdate":
							y = "onCompositionUpdate";
							break b;
					}
					y = void 0;
				}
				else cr ? or(e, n) && (y = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (y = "onCompositionStart");
				y && (rr && n.locale !== "ko" && (cr || y !== "onCompositionStart" ? y === "onCompositionEnd" && cr && (v = wn()) : (xn = i, Sn = "value" in xn ? xn.value : xn.textContent, cr = !0)), _ = mi(r, y), 0 < _.length && (y = new Hn(y, e, null, n, i), o.push({
					event: y,
					listeners: _
				}), v ? y.data = v : (v = sr(n), v !== null && (y.data = v)))), (v = nr ? lr(e, n) : ur(e, n)) && (r = mi(r, "onBeforeInput"), 0 < r.length && (i = new Hn("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: i,
					listeners: r
				}), i.data = v));
			}
			si(o, t);
		});
	}
	function pi(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function mi(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			i.tag === 5 && a !== null && (i = a, a = Xe(e, n), a != null && r.unshift(pi(e, a, i)), a = Xe(e, t), a != null && r.push(pi(e, a, i))), e = e.return;
		}
		return r;
	}
	function hi(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5);
		return e || null;
	}
	function gi(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (c !== null && c === r) break;
			s.tag === 5 && l !== null && (s = l, i ? (c = Xe(n, a), c != null && o.unshift(pi(n, c, s))) : i || (c = Xe(n, a), c != null && o.push(pi(n, c, s)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var _i = /\r\n?/g, vi = /\u0000|\uFFFD/g;
	function yi(e) {
		return (typeof e == "string" ? e : "" + e).replace(_i, "\n").replace(vi, "");
	}
	function bi(e, t, n) {
		if (t = yi(t), yi(e) !== t && n) throw Error(a(425));
	}
	function xi() {}
	var Si = null, Ci = null;
	function wi(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Ti = typeof setTimeout == "function" ? setTimeout : void 0, Ei = typeof clearTimeout == "function" ? clearTimeout : void 0, Di = typeof Promise == "function" ? Promise : void 0, Oi = typeof queueMicrotask == "function" ? queueMicrotask : Di === void 0 ? Ti : function(e) {
		return Di.resolve(null).then(e).catch(ki);
	};
	function ki(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Ai(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$") {
					if (r === 0) {
						e.removeChild(i), fn(t);
						return;
					}
					r--;
				} else n !== "$" && n !== "$?" && n !== "$!" || r++;
			}
			n = i;
		} while (n);
		fn(t);
	}
	function ji(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
				if (t === "/$") return null;
			}
		}
		return e;
	}
	function Mi(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?") {
					if (t === 0) return e;
					t--;
				} else n === "/$" && t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	var Ni = Math.random().toString(36).slice(2), Pi = "__reactFiber$" + Ni, Fi = "__reactProps$" + Ni, Ii = "__reactContainer$" + Ni, Li = "__reactEvents$" + Ni, Ri = "__reactListeners$" + Ni, zi = "__reactHandles$" + Ni;
	function Bi(e) {
		var t = e[Pi];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Ii] || n[Pi]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Mi(e); e !== null;) {
					if (n = e[Pi]) return n;
					e = Mi(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Vi(e) {
		return e = e[Pi] || e[Ii], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
	}
	function Hi(e) {
		if (e.tag === 5 || e.tag === 6) return e.stateNode;
		throw Error(a(33));
	}
	function Ui(e) {
		return e[Fi] || null;
	}
	var Wi = [], Gi = -1;
	function Ki(e) {
		return { current: e };
	}
	function H(e) {
		0 > Gi || (e.current = Wi[Gi], Wi[Gi] = null, Gi--);
	}
	function U(e, t) {
		Gi++, Wi[Gi] = e.current, e.current = t;
	}
	var qi = {}, Ji = Ki(qi), Yi = Ki(!1), Xi = qi;
	function Zi(e, t) {
		var n = e.type.contextTypes;
		if (!n) return qi;
		var r = e.stateNode;
		if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
		var i = {}, a;
		for (a in n) i[a] = t[a];
		return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
	}
	function Qi(e) {
		return e = e.childContextTypes, e != null;
	}
	function $i() {
		H(Yi), H(Ji);
	}
	function ea(e, t, n) {
		if (Ji.current !== qi) throw Error(a(168));
		U(Ji, t), U(Yi, n);
	}
	function ta(e, t, n) {
		var r = e.stateNode;
		if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
		for (var i in r = r.getChildContext(), r) if (!(i in t)) throw Error(a(108, se(e) || "Unknown", i));
		return L({}, n, r);
	}
	function na(e) {
		return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || qi, Xi = Ji.current, U(Ji, e), U(Yi, Yi.current), !0;
	}
	function ra(e, t, n) {
		var r = e.stateNode;
		if (!r) throw Error(a(169));
		n ? (e = ta(e, t, Xi), r.__reactInternalMemoizedMergedChildContext = e, H(Yi), H(Ji), U(Ji, e)) : H(Yi), U(Yi, n);
	}
	var ia = null, aa = !1, oa = !1;
	function sa(e) {
		ia === null ? ia = [e] : ia.push(e);
	}
	function ca(e) {
		aa = !0, sa(e);
	}
	function la() {
		if (!oa && ia !== null) {
			oa = !0;
			var e = 0, t = B;
			try {
				var n = ia;
				for (B = 1; e < n.length; e++) {
					var r = n[e];
					do
						r = r(!0);
					while (r !== null);
				}
				ia = null, aa = !1;
			} catch (t) {
				throw ia !== null && (ia = ia.slice(e + 1)), pt(vt, la), t;
			} finally {
				B = t, oa = !1;
			}
		}
		return null;
	}
	var ua = [], da = 0, fa = null, pa = 0, ma = [], ha = 0, ga = null, _a = 1, va = "";
	function ya(e, t) {
		ua[da++] = pa, ua[da++] = fa, fa = e, pa = t;
	}
	function ba(e, t, n) {
		ma[ha++] = _a, ma[ha++] = va, ma[ha++] = ga, ga = e;
		var r = _a;
		e = va;
		var i = 32 - Et(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Et(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, _a = 1 << 32 - Et(t) + i | n << i | r, va = a + e;
		} else _a = 1 << a | n << i | r, va = e;
	}
	function xa(e) {
		e.return !== null && (ya(e, 1), ba(e, 1, 0));
	}
	function Sa(e) {
		for (; e === fa;) fa = ua[--da], ua[da] = null, pa = ua[--da], ua[da] = null;
		for (; e === ga;) ga = ma[--ha], ma[ha] = null, va = ma[--ha], ma[ha] = null, _a = ma[--ha], ma[ha] = null;
	}
	var Ca = null, wa = null, W = !1, Ta = null;
	function Ea(e, t) {
		var n = Kl(5, null, null, 0);
		n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
	}
	function Da(e, t) {
		switch (e.tag) {
			case 5:
				var n = e.type;
				return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null && (e.stateNode = t, Ca = e, wa = ji(t.firstChild), !0);
			case 6: return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null && (e.stateNode = t, Ca = e, wa = null, !0);
			case 13: return t = t.nodeType === 8 ? t : null, t !== null && (n = ga === null ? null : {
				id: _a,
				overflow: va
			}, e.memoizedState = {
				dehydrated: t,
				treeContext: n,
				retryLane: 1073741824
			}, n = Kl(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ca = e, wa = null, !0);
			default: return !1;
		}
	}
	function Oa(e) {
		return !!(e.mode & 1) && !(e.flags & 128);
	}
	function ka(e) {
		if (W) {
			var t = wa;
			if (t) {
				var n = t;
				if (!Da(e, t)) {
					if (Oa(e)) throw Error(a(418));
					t = ji(n.nextSibling);
					var r = Ca;
					t && Da(e, t) ? Ea(r, n) : (e.flags = e.flags & -4097 | 2, W = !1, Ca = e);
				}
			} else {
				if (Oa(e)) throw Error(a(418));
				e.flags = e.flags & -4097 | 2, W = !1, Ca = e;
			}
		}
	}
	function Aa(e) {
		for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
		Ca = e;
	}
	function ja(e) {
		if (e !== Ca) return !1;
		if (!W) return Aa(e), W = !0, !1;
		var t;
		if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !wi(e.type, e.memoizedProps)), t &&= wa) {
			if (Oa(e)) throw Ma(), Error(a(418));
			for (; t;) Ea(e, t), t = ji(t.nextSibling);
		}
		if (Aa(e), e.tag === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
			a: {
				for (e = e.nextSibling, t = 0; e;) {
					if (e.nodeType === 8) {
						var n = e.data;
						if (n === "/$") {
							if (t === 0) {
								wa = ji(e.nextSibling);
								break a;
							}
							t--;
						} else n !== "$" && n !== "$!" && n !== "$?" || t++;
					}
					e = e.nextSibling;
				}
				wa = null;
			}
		} else wa = Ca ? ji(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Ma() {
		for (var e = wa; e;) e = ji(e.nextSibling);
	}
	function Na() {
		wa = Ca = null, W = !1;
	}
	function Pa(e) {
		Ta === null ? Ta = [e] : Ta.push(e);
	}
	var Fa = C.ReactCurrentBatchConfig;
	function Ia(e, t, n) {
		if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
			if (n._owner) {
				if (n = n._owner, n) {
					if (n.tag !== 1) throw Error(a(309));
					var r = n.stateNode;
				}
				if (!r) throw Error(a(147, e));
				var i = r, o = "" + e;
				return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(e) {
					var t = i.refs;
					e === null ? delete t[o] : t[o] = e;
				}, t._stringRef = o, t);
			}
			if (typeof e != "string") throw Error(a(284));
			if (!n._owner) throw Error(a(290, e));
		}
		return e;
	}
	function La(e, t) {
		throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
	}
	function Ra(e) {
		var t = e._init;
		return t(e._payload);
	}
	function za(e) {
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
		function r(e, t) {
			for (e = /* @__PURE__ */ new Map(); t !== null;) t.key === null ? e.set(t.index, t) : e.set(t.key, t), t = t.sibling;
			return e;
		}
		function i(e, t) {
			return e = Yl(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 2, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 2), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = $l(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === E ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === F && Ra(a) === t.type) ? (r = i(t, n.props), r.ref = Ia(e, t, n), r.return = e, r) : (r = Xl(n.type, n.key, n.props, null, e.mode, r), r.ref = Ia(e, t, n), r.return = e, r);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = eu(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = Zl(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number") return t = $l("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case w: return n = Xl(t.type, t.key, t.props, null, e.mode, n), n.ref = Ia(e, null, t), n.return = e, n;
					case T: return t = eu(t, e.mode, n), t.return = e, t;
					case F:
						var r = t._init;
						return f(e, r(t._payload), n);
				}
				if (be(t) || te(t)) return t = Zl(t, e.mode, n, null), t.return = e, t;
				La(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case w: return n.key === i ? l(e, t, n, r) : null;
					case T: return n.key === i ? u(e, t, n, r) : null;
					case F: return i = n._init, p(e, t, i(n._payload), r);
				}
				if (be(n) || te(n)) return i === null ? d(e, t, n, r, null) : null;
				La(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case w: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case T: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case F:
						var a = r._init;
						return m(e, t, n, a(r._payload), i);
				}
				if (be(r) || te(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				La(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), W && ya(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return W && ya(i, h), l;
			}
			for (d = r(i, d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), W && ya(i, h), l;
		}
		function g(i, s, c, l) {
			var u = te(c);
			if (typeof u != "function") throw Error(a(150));
			if (c = u.call(c), c == null) throw Error(a(151));
			for (var d = u = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), W && ya(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return W && ya(i, g), u;
			}
			for (h = r(i, h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), W && ya(i, g), u;
		}
		function _(e, r, a, o) {
			if (typeof a == "object" && a && a.type === E && a.key === null && (a = a.props.children), typeof a == "object" && a) {
				switch (a.$$typeof) {
					case w:
						a: {
							for (var c = a.key, l = r; l !== null;) {
								if (l.key === c) {
									if (c = a.type, c === E) {
										if (l.tag === 7) {
											n(e, l.sibling), r = i(l, a.props.children), r.return = e, e = r;
											break a;
										}
									} else if (l.elementType === c || typeof c == "object" && c && c.$$typeof === F && Ra(c) === l.type) {
										n(e, l.sibling), r = i(l, a.props), r.ref = Ia(e, l, a), r.return = e, e = r;
										break a;
									}
									n(e, l);
									break;
								}
								t(e, l), l = l.sibling;
							}
							a.type === E ? (r = Zl(a.props.children, e.mode, o, a.key), r.return = e, e = r) : (o = Xl(a.type, a.key, a.props, null, e.mode, o), o.ref = Ia(e, r, a), o.return = e, e = o);
						}
						return s(e);
					case T:
						a: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), r = i(r, a.children || []), r.return = e, e = r;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							r = eu(a, e.mode, o), r.return = e, e = r;
						}
						return s(e);
					case F: return l = a._init, _(e, r, l(a._payload), o);
				}
				if (be(a)) return h(e, r, a, o);
				if (te(a)) return g(e, r, a, o);
				La(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), r = i(r, a), r.return = e, e = r) : (n(e, r), r = $l(a, e.mode, o), r.return = e, e = r), s(e)) : n(e, r);
		}
		return _;
	}
	var Ba = za(!0), Va = za(!1), Ha = Ki(null), Ua = null, Wa = null, Ga = null;
	function Ka() {
		Ga = Wa = Ua = null;
	}
	function qa(e) {
		var t = Ha.current;
		H(Ha), e._currentValue = t;
	}
	function Ja(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ya(e, t) {
		Ua = e, Ga = Wa = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Fs = !0), e.firstContext = null);
	}
	function Xa(e) {
		var t = e._currentValue;
		if (Ga !== e) {
			if (e = {
				context: e,
				memoizedValue: t,
				next: null
			}, Wa === null) {
				if (Ua === null) throw Error(a(308));
				Wa = e, Ua.dependencies = {
					lanes: 0,
					firstContext: e
				};
			} else Wa = Wa.next = e;
		}
		return t;
	}
	var Za = null;
	function Qa(e) {
		Za === null ? Za = [e] : Za.push(e);
	}
	function $a(e, t, n, r) {
		var i = t.interleaved;
		return i === null ? (n.next = n, Qa(t)) : (n.next = i.next, i.next = n), t.interleaved = n, eo(e, r);
	}
	function eo(e, t) {
		e.lanes |= t;
		var n = e.alternate;
		for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
		return n.tag === 3 ? n.stateNode : null;
	}
	var to = !1;
	function no(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				interleaved: null,
				lanes: 0
			},
			effects: null
		};
	}
	function ro(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			effects: e.effects
		});
	}
	function io(e, t) {
		return {
			eventTime: e,
			lane: t,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function ao(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, X & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, eo(e, n);
		}
		return i = r.interleaved, i === null ? (t.next = t, Qa(r)) : (t.next = i.next, i.next = t), r.interleaved = t, eo(e, n);
	}
	function oo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194240)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Vt(e, n);
		}
	}
	function so(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						eventTime: n.eventTime,
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: n.callback,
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
				effects: r.effects
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	function co(e, t, n, r) {
		var i = e.updateQueue;
		to = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane, p = s.eventTime;
				if ((r & f) === f) {
					u !== null && (u = u.next = {
						eventTime: p,
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: s.callback,
						next: null
					});
					a: {
						var m = e, h = s;
						switch (f = t, p = n, h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(p, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(p, d, f) : m, f == null) break a;
								d = L({}, d, f);
								break a;
							case 2: to = !0;
						}
					}
					s.callback !== null && s.lane !== 0 && (e.flags |= 64, f = i.effects, f === null ? i.effects = [s] : f.push(s));
				} else p = {
					eventTime: p,
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					f = s, s = f.next, f.next = null, i.lastBaseUpdate = f, i.shared.pending = null;
				}
			} while (1);
			if (u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, t = i.shared.interleaved, t !== null) {
				i = t;
				do
					o |= i.lane, i = i.next;
				while (i !== t);
			} else a === null && (i.shared.lanes = 0);
			Yc |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function lo(e, t, n) {
		if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
			var r = e[t], i = r.callback;
			if (i !== null) {
				if (r.callback = null, r = n, typeof i != "function") throw Error(a(191, i));
				i.call(r);
			}
		}
	}
	var uo = {}, fo = Ki(uo), po = Ki(uo), mo = Ki(uo);
	function ho(e) {
		if (e === uo) throw Error(a(174));
		return e;
	}
	function go(e, t) {
		switch (U(mo, t), U(po, e), U(fo, uo), e = t.nodeType, e) {
			case 9:
			case 11:
				t = (t = t.documentElement) ? t.namespaceURI : De(null, "");
				break;
			default: e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = De(t, e);
		}
		H(fo), U(fo, t);
	}
	function _o() {
		H(fo), H(po), H(mo);
	}
	function vo(e) {
		ho(mo.current);
		var t = ho(fo.current), n = De(t, e.type);
		t !== n && (U(po, e), U(fo, n));
	}
	function yo(e) {
		po.current === e && (H(fo), H(po));
	}
	var G = Ki(0);
	function bo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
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
	var xo = [];
	function So() {
		for (var e = 0; e < xo.length; e++) xo[e]._workInProgressVersionPrimary = null;
		xo.length = 0;
	}
	var Co = C.ReactCurrentDispatcher, wo = C.ReactCurrentBatchConfig, To = 0, K = null, q = null, J = null, Eo = !1, Do = !1, Oo = 0, ko = 0;
	function Ao() {
		throw Error(a(321));
	}
	function jo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Ar(e[n], t[n])) return !1;
		return !0;
	}
	function Mo(e, t, n, r, i, o) {
		if (To = o, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Co.current = e === null || e.memoizedState === null ? hs : gs, e = n(r, i), Do) {
			o = 0;
			do {
				if (Do = !1, Oo = 0, 25 <= o) throw Error(a(301));
				o += 1, J = q = null, t.updateQueue = null, Co.current = _s, e = n(r, i);
			} while (Do);
		}
		if (Co.current = ms, t = q !== null && q.next !== null, To = 0, J = q = K = null, Eo = !1, t) throw Error(a(300));
		return e;
	}
	function No() {
		var e = Oo !== 0;
		return Oo = 0, e;
	}
	function Po() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return J === null ? K.memoizedState = J = e : J = J.next = e, J;
	}
	function Fo() {
		if (q === null) {
			var e = K.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = q.next;
		var t = J === null ? K.memoizedState : J.next;
		if (t !== null) J = t, q = e;
		else {
			if (e === null) throw Error(a(310));
			q = e, e = {
				memoizedState: q.memoizedState,
				baseState: q.baseState,
				baseQueue: q.baseQueue,
				queue: q.queue,
				next: null
			}, J === null ? K.memoizedState = J = e : J = J.next = e;
		}
		return J;
	}
	function Io(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Lo(e) {
		var t = Fo(), n = t.queue;
		if (n === null) throw Error(a(311));
		n.lastRenderedReducer = e;
		var r = q, i = r.baseQueue, o = n.pending;
		if (o !== null) {
			if (i !== null) {
				var s = i.next;
				i.next = o.next, o.next = s;
			}
			r.baseQueue = i = o, n.pending = null;
		}
		if (i !== null) {
			o = i.next, r = r.baseState;
			var c = s = null, l = null, u = o;
			do {
				var d = u.lane;
				if ((To & d) === d) l !== null && (l = l.next = {
					lane: 0,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}), r = u.hasEagerState ? u.eagerState : e(r, u.action);
				else {
					var f = {
						lane: d,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					};
					l === null ? (c = l = f, s = r) : l = l.next = f, K.lanes |= d, Yc |= d;
				}
				u = u.next;
			} while (u !== null && u !== o);
			l === null ? s = r : l.next = c, Ar(r, t.memoizedState) || (Fs = !0), t.memoizedState = r, t.baseState = s, t.baseQueue = l, n.lastRenderedState = r;
		}
		if (e = n.interleaved, e !== null) {
			i = e;
			do
				o = i.lane, K.lanes |= o, Yc |= o, i = i.next;
			while (i !== e);
		} else i === null && (n.lanes = 0);
		return [t.memoizedState, n.dispatch];
	}
	function Ro(e) {
		var t = Fo(), n = t.queue;
		if (n === null) throw Error(a(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, o = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var s = i = i.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== i);
			Ar(o, t.memoizedState) || (Fs = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function zo() {}
	function Bo(e, t) {
		var n = K, r = Fo(), i = t(), o = !Ar(r.memoizedState, i);
		if (o && (r.memoizedState = i, Fs = !0), r = r.queue, Qo(Uo.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || J !== null && J.memoizedState.tag & 1) {
			if (n.flags |= 2048, qo(9, Ho.bind(null, n, r, i, t), void 0, null), Wc === null) throw Error(a(349));
			To & 30 || Vo(n, t, i);
		}
		return i;
	}
	function Vo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = K.updateQueue, t === null ? (t = {
			lastEffect: null,
			stores: null
		}, K.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ho(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Wo(t) && Go(e);
	}
	function Uo(e, t, n) {
		return n(function() {
			Wo(t) && Go(e);
		});
	}
	function Wo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Ar(e, n);
		} catch {
			return !0;
		}
	}
	function Go(e) {
		var t = eo(e, 1);
		t !== null && hl(t, e, 1, -1);
	}
	function Ko(e) {
		var t = Po();
		return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
			pending: null,
			interleaved: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Io,
			lastRenderedState: e
		}, t.queue = e, e = e.dispatch = us.bind(null, K, e), [t.memoizedState, e];
	}
	function qo(e, t, n, r) {
		return e = {
			tag: e,
			create: t,
			destroy: n,
			deps: r,
			next: null
		}, t = K.updateQueue, t === null ? (t = {
			lastEffect: null,
			stores: null
		}, K.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
	}
	function Jo() {
		return Fo().memoizedState;
	}
	function Yo(e, t, n, r) {
		var i = Po();
		K.flags |= e, i.memoizedState = qo(1 | t, n, void 0, r === void 0 ? null : r);
	}
	function Xo(e, t, n, r) {
		var i = Fo();
		r = r === void 0 ? null : r;
		var a = void 0;
		if (q !== null) {
			var o = q.memoizedState;
			if (a = o.destroy, r !== null && jo(r, o.deps)) {
				i.memoizedState = qo(t, n, a, r);
				return;
			}
		}
		K.flags |= e, i.memoizedState = qo(1 | t, n, a, r);
	}
	function Zo(e, t) {
		return Yo(8390656, 8, e, t);
	}
	function Qo(e, t) {
		return Xo(2048, 8, e, t);
	}
	function $o(e, t) {
		return Xo(4, 2, e, t);
	}
	function es(e, t) {
		return Xo(4, 4, e, t);
	}
	function ts(e, t) {
		if (typeof t == "function") return e = e(), t(e), function() {
			t(null);
		};
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ns(e, t, n) {
		return n = n == null ? null : n.concat([e]), Xo(4, 4, ts.bind(null, t, e), n);
	}
	function rs() {}
	function is(e, t) {
		var n = Fo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return r !== null && t !== null && jo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function as(e, t) {
		var n = Fo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return r !== null && t !== null && jo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
	}
	function os(e, t, n) {
		return To & 21 ? (Ar(n, t) || (n = Lt(), K.lanes |= n, Yc |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Fs = !0), e.memoizedState = n);
	}
	function ss(e, t) {
		var n = B;
		B = n !== 0 && 4 > n ? n : 4, e(!0);
		var r = wo.transition;
		wo.transition = {};
		try {
			e(!1), t();
		} finally {
			B = n, wo.transition = r;
		}
	}
	function cs() {
		return Fo().memoizedState;
	}
	function ls(e, t, n) {
		var r = ml(e);
		if (n = {
			lane: r,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ds(e)) fs(t, n);
		else if (n = $a(e, t, n, r), n !== null) {
			var i = pl();
			hl(n, e, r, i), ps(n, t, r);
		}
	}
	function us(e, t, n) {
		var r = ml(e), i = {
			lane: r,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ds(e)) fs(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Ar(s, o)) {
					var c = t.interleaved;
					c === null ? (i.next = i, Qa(t)) : (i.next = c.next, c.next = i), t.interleaved = i;
					return;
				}
			} catch {}
			n = $a(e, t, i, r), n !== null && (i = pl(), hl(n, e, r, i), ps(n, t, r));
		}
	}
	function ds(e) {
		var t = e.alternate;
		return e === K || t !== null && t === K;
	}
	function fs(e, t) {
		Do = Eo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ps(e, t, n) {
		if (n & 4194240) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Vt(e, n);
		}
	}
	var ms = {
		readContext: Xa,
		useCallback: Ao,
		useContext: Ao,
		useEffect: Ao,
		useImperativeHandle: Ao,
		useInsertionEffect: Ao,
		useLayoutEffect: Ao,
		useMemo: Ao,
		useReducer: Ao,
		useRef: Ao,
		useState: Ao,
		useDebugValue: Ao,
		useDeferredValue: Ao,
		useTransition: Ao,
		useMutableSource: Ao,
		useSyncExternalStore: Ao,
		useId: Ao,
		unstable_isNewReconciler: !1
	}, hs = {
		readContext: Xa,
		useCallback: function(e, t) {
			return Po().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Xa,
		useEffect: Zo,
		useImperativeHandle: function(e, t, n) {
			return n = n == null ? null : n.concat([e]), Yo(4194308, 4, ts.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Yo(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			return Yo(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Po();
			return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
		},
		useReducer: function(e, t, n) {
			var r = Po();
			return t = n === void 0 ? t : n(t), r.memoizedState = r.baseState = t, e = {
				pending: null,
				interleaved: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: t
			}, r.queue = e, e = e.dispatch = ls.bind(null, K, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Po();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: Ko,
		useDebugValue: rs,
		useDeferredValue: function(e) {
			return Po().memoizedState = e;
		},
		useTransition: function() {
			var e = Ko(!1), t = e[0];
			return e = ss.bind(null, e[1]), Po().memoizedState = e, [t, e];
		},
		useMutableSource: function() {},
		useSyncExternalStore: function(e, t, n) {
			var r = K, i = Po();
			if (W) {
				if (n === void 0) throw Error(a(407));
				n = n();
			} else {
				if (n = t(), Wc === null) throw Error(a(349));
				To & 30 || Vo(r, t, n);
			}
			i.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return i.queue = o, Zo(Uo.bind(null, r, o, e), [e]), r.flags |= 2048, qo(9, Ho.bind(null, r, o, n, t), void 0, null), n;
		},
		useId: function() {
			var e = Po(), t = Wc.identifierPrefix;
			if (W) {
				var n = va, r = _a;
				n = (r & ~(1 << 32 - Et(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Oo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
			} else n = ko++, t = ":" + t + "r" + n.toString(32) + ":";
			return e.memoizedState = t;
		},
		unstable_isNewReconciler: !1
	}, gs = {
		readContext: Xa,
		useCallback: is,
		useContext: Xa,
		useEffect: Qo,
		useImperativeHandle: ns,
		useInsertionEffect: $o,
		useLayoutEffect: es,
		useMemo: as,
		useReducer: Lo,
		useRef: Jo,
		useState: function() {
			return Lo(Io);
		},
		useDebugValue: rs,
		useDeferredValue: function(e) {
			return os(Fo(), q.memoizedState, e);
		},
		useTransition: function() {
			return [Lo(Io)[0], Fo().memoizedState];
		},
		useMutableSource: zo,
		useSyncExternalStore: Bo,
		useId: cs,
		unstable_isNewReconciler: !1
	}, _s = {
		readContext: Xa,
		useCallback: is,
		useContext: Xa,
		useEffect: Qo,
		useImperativeHandle: ns,
		useInsertionEffect: $o,
		useLayoutEffect: es,
		useMemo: as,
		useReducer: Ro,
		useRef: Jo,
		useState: function() {
			return Ro(Io);
		},
		useDebugValue: rs,
		useDeferredValue: function(e) {
			var t = Fo();
			return q === null ? t.memoizedState = e : os(t, q.memoizedState, e);
		},
		useTransition: function() {
			return [Ro(Io)[0], Fo().memoizedState];
		},
		useMutableSource: zo,
		useSyncExternalStore: Bo,
		useId: cs,
		unstable_isNewReconciler: !1
	};
	function vs(e, t) {
		if (e && e.defaultProps) {
			for (var n in t = L({}, t), e = e.defaultProps, e) t[n] === void 0 && (t[n] = e[n]);
			return t;
		}
		return t;
	}
	function ys(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : L({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var bs = {
		isMounted: function(e) {
			return (e = e._reactInternals) ? st(e) === e : !1;
		},
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = pl(), i = ml(e), a = io(r, i);
			a.payload = t, n != null && (a.callback = n), t = ao(e, a, i), t !== null && (hl(t, e, i, r), oo(t, e, i));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = pl(), i = ml(e), a = io(r, i);
			a.tag = 1, a.payload = t, n != null && (a.callback = n), t = ao(e, a, i), t !== null && (hl(t, e, i, r), oo(t, e, i));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = pl(), r = ml(e), i = io(n, r);
			i.tag = 2, t != null && (i.callback = t), t = ao(e, i, r), t !== null && (hl(t, e, r, n), oo(t, e, r));
		}
	};
	function xs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !jr(n, r) || !jr(i, a) : !0;
	}
	function Ss(e, t, n) {
		var r = !1, i = qi, a = t.contextType;
		return typeof a == "object" && a ? a = Xa(a) : (i = Qi(t) ? Xi : Ji.current, r = t.contextTypes, a = (r = r != null) ? Zi(e, i) : qi), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = bs, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = a), t;
	}
	function Cs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && bs.enqueueReplaceState(t, t.state, null);
	}
	function ws(e, t, n, r) {
		var i = e.stateNode;
		i.props = n, i.state = e.memoizedState, i.refs = {}, no(e);
		var a = t.contextType;
		typeof a == "object" && a ? i.context = Xa(a) : (a = Qi(t) ? Xi : Ji.current, i.context = Zi(e, a)), i.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (ys(e, t, a, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && bs.enqueueReplaceState(i, i.state, null), co(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
	}
	function Ts(e, t) {
		try {
			var n = "", r = t;
			do
				n += oe(r), r = r.return;
			while (r);
			var i = n;
		} catch (e) {
			i = "\nError generating stack: " + e.message + "\n" + e.stack;
		}
		return {
			value: e,
			source: t,
			stack: i,
			digest: null
		};
	}
	function Es(e, t, n) {
		return {
			value: e,
			source: null,
			stack: n ?? null,
			digest: t ?? null
		};
	}
	function Ds(e, t) {
		try {
			console.error(t.value);
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	var Os = typeof WeakMap == "function" ? WeakMap : Map;
	function ks(e, t, n) {
		n = io(-1, n), n.tag = 3, n.payload = { element: null };
		var r = t.value;
		return n.callback = function() {
			rl || (rl = !0, il = r), Ds(e, t);
		}, n;
	}
	function As(e, t, n) {
		n = io(-1, n), n.tag = 3;
		var r = e.type.getDerivedStateFromError;
		if (typeof r == "function") {
			var i = t.value;
			n.payload = function() {
				return r(i);
			}, n.callback = function() {
				Ds(e, t);
			};
		}
		var a = e.stateNode;
		return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
			Ds(e, t), typeof r != "function" && (al === null ? al = /* @__PURE__ */ new Set([this]) : al.add(this));
			var n = t.stack;
			this.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		}), n;
	}
	function js(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Os();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (i.add(n), e = zl.bind(null, e, t, n), t.then(e, e));
	}
	function Ms(e) {
		do {
			var t;
			if ((t = e.tag === 13) && (t = e.memoizedState, t = t === null || t.dehydrated !== null), t) return e;
			e = e.return;
		} while (e !== null);
		return null;
	}
	function Ns(e, t, n, r, i) {
		return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = io(-1, 1), t.tag = 2, ao(n, t, 1))), n.lanes |= 1), e);
	}
	var Ps = C.ReactCurrentOwner, Fs = !1;
	function Is(e, t, n, r) {
		t.child = e === null ? Va(t, null, n, r) : Ba(t, e.child, n, r);
	}
	function Ls(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		return Ya(t, i), r = Mo(e, t, n, r, a, i), n = No(), e !== null && !Fs ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, rc(e, t, i)) : (W && n && xa(t), t.flags |= 1, Is(e, t, r, i), t.child);
	}
	function Rs(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ql(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, zs(e, t, a, r, i)) : (e = Xl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, (e.lanes & i) === 0) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? jr : n, n(o, r) && e.ref === t.ref) return rc(e, t, i);
		}
		return t.flags |= 1, e = Yl(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function zs(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (jr(a, r) && e.ref === t.ref) {
				if (Fs = !1, t.pendingProps = r = a, (e.lanes & i) !== 0) e.flags & 131072 && (Fs = !0);
				else return t.lanes = e.lanes, rc(e, t, i);
			}
		}
		return Hs(e, t, n, r, i);
	}
	function Bs(e, t, n) {
		var r = t.pendingProps, i = r.children, a = e === null ? null : e.memoizedState;
		if (r.mode === "hidden") {
			if (!(t.mode & 1)) t.memoizedState = {
				baseLanes: 0,
				cachePool: null,
				transitions: null
			}, U(qc, Kc), Kc |= n;
			else {
				if (!(n & 1073741824)) return e = a === null ? n : a.baseLanes | n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
					baseLanes: e,
					cachePool: null,
					transitions: null
				}, t.updateQueue = null, U(qc, Kc), Kc |= e, null;
				t.memoizedState = {
					baseLanes: 0,
					cachePool: null,
					transitions: null
				}, r = a === null ? n : a.baseLanes, U(qc, Kc), Kc |= r;
			}
		} else a === null ? r = n : (r = a.baseLanes | n, t.memoizedState = null), U(qc, Kc), Kc |= r;
		return Is(e, t, i, n), t.child;
	}
	function Vs(e, t) {
		var n = t.ref;
		(e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
	}
	function Hs(e, t, n, r, i) {
		var a = Qi(n) ? Xi : Ji.current;
		return a = Zi(t, a), Ya(t, i), n = Mo(e, t, n, r, a, i), r = No(), e !== null && !Fs ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, rc(e, t, i)) : (W && r && xa(t), t.flags |= 1, Is(e, t, n, i), t.child);
	}
	function Us(e, t, n, r, i) {
		if (Qi(n)) {
			var a = !0;
			na(t);
		} else a = !1;
		if (Ya(t, i), t.stateNode === null) nc(e, t), Ss(t, n, r), ws(t, n, r, i), r = !0;
		else if (e === null) {
			var o = t.stateNode, s = t.memoizedProps;
			o.props = s;
			var c = o.context, l = n.contextType;
			typeof l == "object" && l ? l = Xa(l) : (l = Qi(n) ? Xi : Ji.current, l = Zi(t, l));
			var u = n.getDerivedStateFromProps, d = typeof u == "function" || typeof o.getSnapshotBeforeUpdate == "function";
			d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== r || c !== l) && Cs(t, o, r, l), to = !1;
			var f = t.memoizedState;
			o.state = f, co(t, r, o, i), c = t.memoizedState, s !== r || f !== c || Yi.current || to ? (typeof u == "function" && (ys(t, n, u, r), c = t.memoizedState), (s = to || xs(t, n, s, r, f, c, l)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = c), o.props = r, o.state = c, o.context = l, r = s) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			o = t.stateNode, ro(e, t), s = t.memoizedProps, l = t.type === t.elementType ? s : vs(t.type, s), o.props = l, d = t.pendingProps, f = o.context, c = n.contextType, typeof c == "object" && c ? c = Xa(c) : (c = Qi(n) ? Xi : Ji.current, c = Zi(t, c));
			var p = n.getDerivedStateFromProps;
			(u = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== d || f !== c) && Cs(t, o, r, c), to = !1, f = t.memoizedState, o.state = f, co(t, r, o, i);
			var m = t.memoizedState;
			s !== d || f !== m || Yi.current || to ? (typeof p == "function" && (ys(t, n, p, r), m = t.memoizedState), (l = to || xs(t, n, l, r, f, m, c) || !1) ? (u || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, m, c), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, m, c)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), o.props = r, o.state = m, o.context = c, r = l) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return Ws(e, t, n, r, a, i);
	}
	function Ws(e, t, n, r, i, a) {
		Vs(e, t);
		var o = !!(t.flags & 128);
		if (!r && !o) return i && ra(t, n, !1), rc(e, t, a);
		r = t.stateNode, Ps.current = t;
		var s = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
		return t.flags |= 1, e !== null && o ? (t.child = Ba(t, e.child, null, a), t.child = Ba(t, null, s, a)) : Is(e, t, s, a), t.memoizedState = r.state, i && ra(t, n, !0), t.child;
	}
	function Gs(e) {
		var t = e.stateNode;
		t.pendingContext ? ea(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ea(e, t.context, !1), go(e, t.containerInfo);
	}
	function Ks(e, t, n, r, i) {
		return Na(), Pa(i), t.flags |= 256, Is(e, t, n, r), t.child;
	}
	var qs = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0
	};
	function Js(e) {
		return {
			baseLanes: e,
			cachePool: null,
			transitions: null
		};
	}
	function Ys(e, t, n) {
		var r = t.pendingProps, i = G.current, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(i & 2)), s ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), U(G, i & 1), e === null) return ka(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.lanes = t.mode & 1 ? e.data === "$!" ? 8 : 1073741824 : 1, null) : (o = r.children, e = r.fallback, a ? (r = t.mode, a = t.child, o = {
			mode: "hidden",
			children: o
		}, !(r & 1) && a !== null ? (a.childLanes = 0, a.pendingProps = o) : a = Ql(o, r, 0, null), e = Zl(e, r, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = Js(n), t.memoizedState = qs, e) : Xs(t, o));
		if (i = e.memoizedState, i !== null && (s = i.dehydrated, s !== null)) return Qs(e, t, o, r, s, i, n);
		if (a) {
			a = r.fallback, o = t.mode, i = e.child, s = i.sibling;
			var c = {
				mode: "hidden",
				children: r.children
			};
			return !(o & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = c, t.deletions = null) : (r = Yl(i, c), r.subtreeFlags = i.subtreeFlags & 14680064), s === null ? (a = Zl(a, o, n, null), a.flags |= 2) : a = Yl(s, a), a.return = t, r.return = t, r.sibling = a, t.child = r, r = a, a = t.child, o = e.child.memoizedState, o = o === null ? Js(n) : {
				baseLanes: o.baseLanes | n,
				cachePool: null,
				transitions: o.transitions
			}, a.memoizedState = o, a.childLanes = e.childLanes & ~n, t.memoizedState = qs, r;
		}
		return a = e.child, e = a.sibling, r = Yl(a, {
			mode: "visible",
			children: r.children
		}), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
	}
	function Xs(e, t) {
		return t = Ql({
			mode: "visible",
			children: t
		}, e.mode, 0, null), t.return = e, e.child = t;
	}
	function Zs(e, t, n, r) {
		return r !== null && Pa(r), Ba(t, e.child, null, n), e = Xs(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Qs(e, t, n, r, i, o, s) {
		if (n) return t.flags & 256 ? (t.flags &= -257, r = Es(Error(a(422))), Zs(e, t, s, r)) : t.memoizedState === null ? (o = r.fallback, i = t.mode, r = Ql({
			mode: "visible",
			children: r.children
		}, i, 0, null), o = Zl(o, i, s, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Ba(t, e.child, null, s), t.child.memoizedState = Js(s), t.memoizedState = qs, o) : (t.child = e.child, t.flags |= 128, null);
		if (!(t.mode & 1)) return Zs(e, t, s, null);
		if (i.data === "$!") {
			if (r = i.nextSibling && i.nextSibling.dataset, r) var c = r.dgst;
			return r = c, o = Error(a(419)), r = Es(o, r, void 0), Zs(e, t, s, r);
		}
		if (c = (s & e.childLanes) !== 0, Fs || c) {
			if (r = Wc, r !== null) {
				switch (s & -s) {
					case 4:
						i = 2;
						break;
					case 16:
						i = 8;
						break;
					case 64:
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
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432:
					case 67108864:
						i = 32;
						break;
					case 536870912:
						i = 268435456;
						break;
					default: i = 0;
				}
				i = (i & (r.suspendedLanes | s)) === 0 ? i : 0, i !== 0 && i !== o.retryLane && (o.retryLane = i, eo(e, i), hl(r, e, i, -1));
			}
			return kl(), r = Es(Error(a(421))), Zs(e, t, s, r);
		}
		return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Vl.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, wa = ji(i.nextSibling), Ca = t, W = !0, Ta = null, e !== null && (ma[ha++] = _a, ma[ha++] = va, ma[ha++] = ga, _a = e.id, va = e.overflow, ga = t), t = Xs(t, r.children), t.flags |= 4096, t);
	}
	function $s(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Ja(e.return, t, n);
	}
	function ec(e, t, n, r, i) {
		var a = e.memoizedState;
		a === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i
		} : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = i);
	}
	function tc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		if (Is(e, t, r.children, n), r = G.current, r & 2) r = r & 1 | 2, t.flags |= 128;
		else {
			if (e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && $s(e, n, t);
				else if (e.tag === 19) $s(e, n, t);
				else if (e.child !== null) {
					e.child.return = e, e = e.child;
					continue;
				}
				if (e === t) break a;
				for (; e.sibling === null;) {
					if (e.return === null || e.return === t) break a;
					e = e.return;
				}
				e.sibling.return = e.return, e = e.sibling;
			}
			r &= 1;
		}
		if (U(G, r), !(t.mode & 1)) t.memoizedState = null;
		else switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && bo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ec(t, !1, i, n, a);
				break;
			case "backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && bo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				ec(t, !0, n, null, a);
				break;
			case "together":
				ec(t, !1, null, null, void 0);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function nc(e, t) {
		!(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
	}
	function rc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Yc |= t.lanes, (n & t.childLanes) === 0) return null;
		if (e !== null && t.child !== e.child) throw Error(a(153));
		if (t.child !== null) {
			for (e = t.child, n = Yl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Yl(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ic(e, t, n) {
		switch (t.tag) {
			case 3:
				Gs(t), Na();
				break;
			case 5:
				vo(t);
				break;
			case 1:
				Qi(t.type) && na(t);
				break;
			case 4:
				go(t, t.stateNode.containerInfo);
				break;
			case 10:
				var r = t.type._context, i = t.memoizedProps.value;
				U(Ha, r._currentValue), r._currentValue = i;
				break;
			case 13:
				if (r = t.memoizedState, r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (U(G, G.current & 1), e = rc(e, t, n), e === null ? null : e.sibling) : Ys(e, t, n) : (U(G, G.current & 1), t.flags |= 128, null);
				U(G, G.current & 1);
				break;
			case 19:
				if (r = (n & t.childLanes) !== 0, e.flags & 128) {
					if (r) return tc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), U(G, G.current), r) break;
				return null;
			case 22:
			case 23: return t.lanes = 0, Bs(e, t, n);
		}
		return rc(e, t, n);
	}
	var ac = function(e, t) {
		for (var n = t.child; n !== null;) {
			if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
			else if (n.tag !== 4 && n.child !== null) {
				n.child.return = n, n = n.child;
				continue;
			}
			if (n === t) break;
			for (; n.sibling === null;) {
				if (n.return === null || n.return === t) return;
				n = n.return;
			}
			n.sibling.return = n.return, n = n.sibling;
		}
	}, oc = function(e, t, n, r) {
		var i = e.memoizedProps;
		if (i !== r) {
			e = t.stateNode, ho(fo.current);
			var a = null;
			switch (n) {
				case "input":
					i = me(e, i), r = me(e, r), a = [];
					break;
				case "select":
					i = L({}, i, { value: void 0 }), r = L({}, r, { value: void 0 }), a = [];
					break;
				case "textarea":
					i = Se(e, i), r = Se(e, r), a = [];
					break;
				default: typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = xi);
			}
			Ie(n, r);
			var o;
			for (u in n = null, i) if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null) {
				if (u === "style") {
					var c = i[u];
					for (o in c) c.hasOwnProperty(o) && (n ||= {}, n[o] = "");
				} else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (s.hasOwnProperty(u) ? a ||= [] : (a ||= []).push(u, null));
			}
			for (u in r) {
				var l = r[u];
				if (c = i?.[u], r.hasOwnProperty(u) && l !== c && (l != null || c != null)) {
					if (u === "style") {
						if (c) {
							for (o in c) !c.hasOwnProperty(o) || l && l.hasOwnProperty(o) || (n ||= {}, n[o] = "");
							for (o in l) l.hasOwnProperty(o) && c[o] !== l[o] && (n ||= {}, n[o] = l[o]);
						} else n || (a ||= [], a.push(u, n)), n = l;
					} else u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, c = c ? c.__html : void 0, l != null && c !== l && (a ||= []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (a ||= []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (s.hasOwnProperty(u) ? (l != null && u === "onScroll" && V("scroll", e), a || c === l || (a = [])) : (a ||= []).push(u, l));
				}
			}
			n && (a ||= []).push("style", n);
			var u = a;
			(t.updateQueue = u) && (t.flags |= 4);
		}
	}, sc = function(e, t, n, r) {
		n !== r && (t.flags |= 4);
	};
	function cc(e, t) {
		if (!W) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function lc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function uc(e, t, n) {
		var r = t.pendingProps;
		switch (Sa(t), t.tag) {
			case 2:
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return lc(t), null;
			case 1: return Qi(t.type) && $i(), lc(t), null;
			case 3: return r = t.stateNode, _o(), H(Yi), H(Ji), So(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ja(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ta !== null && (yl(Ta), Ta = null))), lc(t), null;
			case 5:
				yo(t);
				var i = ho(mo.current);
				if (n = t.type, e !== null && t.stateNode != null) oc(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return lc(t), null;
					}
					if (e = ho(fo.current), ja(t)) {
						r = t.stateNode, n = t.type;
						var o = t.memoizedProps;
						switch (r[Pi] = t, r[Fi] = o, e = !!(t.mode & 1), n) {
							case "dialog":
								V("cancel", r), V("close", r);
								break;
							case "iframe":
							case "object":
							case "embed":
								V("load", r);
								break;
							case "video":
							case "audio":
								for (i = 0; i < ii.length; i++) V(ii[i], r);
								break;
							case "source":
								V("error", r);
								break;
							case "img":
							case "image":
							case "link":
								V("error", r), V("load", r);
								break;
							case "details":
								V("toggle", r);
								break;
							case "input":
								he(r, o), V("invalid", r);
								break;
							case "select":
								r._wrapperState = { wasMultiple: !!o.multiple }, V("invalid", r);
								break;
							case "textarea": Ce(r, o), V("invalid", r);
						}
						for (var c in Ie(n, o), i = null, o) if (o.hasOwnProperty(c)) {
							var l = o[c];
							c === "children" ? typeof l == "string" ? r.textContent !== l && (!0 !== o.suppressHydrationWarning && bi(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (!0 !== o.suppressHydrationWarning && bi(r.textContent, l, e), i = ["children", "" + l]) : s.hasOwnProperty(c) && l != null && c === "onScroll" && V("scroll", r);
						}
						switch (n) {
							case "input":
								de(r), ve(r, o, !0);
								break;
							case "textarea":
								de(r), Te(r);
								break;
							case "select":
							case "option": break;
							default: typeof o.onClick == "function" && (r.onclick = xi);
						}
						r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
					} else {
						c = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ee(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = c.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = c.createElement(n, { is: r.is }) : (e = c.createElement(n), n === "select" && (c = e, r.multiple ? c.multiple = !0 : r.size && (c.size = r.size))) : e = c.createElementNS(e, n), e[Pi] = t, e[Fi] = r, ac(e, t, !1, !1), t.stateNode = e;
						a: {
							switch (c = Le(n, r), n) {
								case "dialog":
									V("cancel", e), V("close", e), i = r;
									break;
								case "iframe":
								case "object":
								case "embed":
									V("load", e), i = r;
									break;
								case "video":
								case "audio":
									for (i = 0; i < ii.length; i++) V(ii[i], e);
									i = r;
									break;
								case "source":
									V("error", e), i = r;
									break;
								case "img":
								case "image":
								case "link":
									V("error", e), V("load", e), i = r;
									break;
								case "details":
									V("toggle", e), i = r;
									break;
								case "input":
									he(e, r), i = me(e, r), V("invalid", e);
									break;
								case "option":
									i = r;
									break;
								case "select":
									e._wrapperState = { wasMultiple: !!r.multiple }, i = L({}, r, { value: void 0 }), V("invalid", e);
									break;
								case "textarea":
									Ce(e, r), i = Se(e, r), V("invalid", e);
									break;
								default: i = r;
							}
							for (o in Ie(n, i), l = i, l) if (l.hasOwnProperty(o)) {
								var u = l[o];
								o === "style" ? Pe(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && ke(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && Ae(e, u) : typeof u == "number" && Ae(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (s.hasOwnProperty(o) ? u != null && o === "onScroll" && V("scroll", e) : u != null && S(e, o, u, c));
							}
							switch (n) {
								case "input":
									de(e), ve(e, r, !1);
									break;
								case "textarea":
									de(e), Te(e);
									break;
								case "option":
									r.value != null && e.setAttribute("value", "" + ce(r.value));
									break;
								case "select":
									e.multiple = !!r.multiple, o = r.value, o == null ? r.defaultValue != null && xe(e, !!r.multiple, r.defaultValue, !0) : xe(e, !!r.multiple, o, !1);
									break;
								default: typeof i.onClick == "function" && (e.onclick = xi);
							}
							switch (n) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									r = !!r.autoFocus;
									break a;
								case "img":
									r = !0;
									break a;
								default: r = !1;
							}
						}
						r && (t.flags |= 4);
					}
					t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
				}
				return lc(t), null;
			case 6:
				if (e && t.stateNode != null) sc(e, t, e.memoizedProps, r);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
					if (n = ho(mo.current), ho(fo.current), ja(t)) {
						if (r = t.stateNode, n = t.memoizedProps, r[Pi] = t, (o = r.nodeValue !== n) && (e = Ca, e !== null)) switch (e.tag) {
							case 3:
								bi(r.nodeValue, n, !!(e.mode & 1));
								break;
							case 5: !0 !== e.memoizedProps.suppressHydrationWarning && bi(r.nodeValue, n, !!(e.mode & 1));
						}
						o && (t.flags |= 4);
					} else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Pi] = t, t.stateNode = r;
				}
				return lc(t), null;
			case 13:
				if (H(G), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (W && wa !== null && t.mode & 1 && !(t.flags & 128)) Ma(), Na(), t.flags |= 98560, o = !1;
					else if (o = ja(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!o) throw Error(a(318));
							if (o = t.memoizedState, o = o === null ? null : o.dehydrated, !o) throw Error(a(317));
							o[Pi] = t;
						} else Na(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						lc(t), o = !1;
					} else Ta !== null && (yl(Ta), Ta = null), o = !0;
					if (!o) return t.flags & 65536 ? t : null;
				}
				return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || G.current & 1 ? Q === 0 && (Q = 3) : kl())), t.updateQueue !== null && (t.flags |= 4), lc(t), null);
			case 4: return _o(), e === null && ui(t.stateNode.containerInfo), lc(t), null;
			case 10: return qa(t.type._context), lc(t), null;
			case 17: return Qi(t.type) && $i(), lc(t), null;
			case 19:
				if (H(G), o = t.memoizedState, o === null) return lc(t), null;
				if (r = !!(t.flags & 128), c = o.rendering, c === null) {
					if (r) cc(o, !1);
					else {
						if (Q !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (c = bo(e), c !== null) {
								for (t.flags |= 128, cc(o, !1), r = c.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) o = n, e = r, o.flags &= 14680066, c = o.alternate, c === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = c.childLanes, o.lanes = c.lanes, o.child = c.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = c.memoizedProps, o.memoizedState = c.memoizedState, o.updateQueue = c.updateQueue, o.type = c.type, e = c.dependencies, o.dependencies = e === null ? null : {
									lanes: e.lanes,
									firstContext: e.firstContext
								}), n = n.sibling;
								return U(G, G.current & 1 | 2), t.child;
							}
							e = e.sibling;
						}
						o.tail !== null && z() > tl && (t.flags |= 128, r = !0, cc(o, !1), t.lanes = 4194304);
					}
				} else {
					if (!r) {
						if (e = bo(c), e !== null) {
							if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), cc(o, !0), o.tail === null && o.tailMode === "hidden" && !c.alternate && !W) return lc(t), null;
						} else 2 * z() - o.renderingStartTime > tl && n !== 1073741824 && (t.flags |= 128, r = !0, cc(o, !1), t.lanes = 4194304);
					}
					o.isBackwards ? (c.sibling = t.child, t.child = c) : (n = o.last, n === null ? t.child = c : n.sibling = c, o.last = c);
				}
				return o.tail === null ? (lc(t), null) : (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = z(), t.sibling = null, n = G.current, U(G, r ? n & 1 | 2 : n & 1), t);
			case 22:
			case 23: return Tl(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Kc & 1073741824 && (lc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : lc(t), null;
			case 24: return null;
			case 25: return null;
		}
		throw Error(a(156, t.tag));
	}
	function dc(e, t) {
		switch (Sa(t), t.tag) {
			case 1: return Qi(t.type) && $i(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return _o(), H(Yi), H(Ji), So(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 5: return yo(t), null;
			case 13:
				if (H(G), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(a(340));
					Na();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return H(G), null;
			case 4: return _o(), null;
			case 10: return qa(t.type._context), null;
			case 22:
			case 23: return Tl(), null;
			case 24: return null;
			default: return null;
		}
	}
	var fc = !1, pc = !1, mc = typeof WeakSet == "function" ? WeakSet : Set, Y = null;
	function hc(e, t) {
		var n = e.ref;
		if (n !== null) {
			if (typeof n == "function") try {
				n(null);
			} catch (n) {
				$(e, t, n);
			}
			else n.current = null;
		}
	}
	function gc(e, t, n) {
		try {
			n();
		} catch (n) {
			$(e, t, n);
		}
	}
	var _c = !1;
	function vc(e, t) {
		if (Si = mn, e = Fr(), Ir(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var i = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = s + i), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === i && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Ci = {
			focusedElem: e,
			selectionRange: n
		}, mn = !1, Y = t; Y !== null;) if (t = Y, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, Y = e;
		else for (; Y !== null;) {
			t = Y;
			try {
				var h = t.alternate;
				if (t.flags & 1024) switch (t.tag) {
					case 0:
					case 11:
					case 15: break;
					case 1:
						if (h !== null) {
							var g = h.memoizedProps, _ = h.memoizedState, v = t.stateNode;
							v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : vs(t.type, g), _);
						}
						break;
					case 3:
						var y = t.stateNode.containerInfo;
						y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
						break;
					case 5:
					case 6:
					case 4:
					case 17: break;
					default: throw Error(a(163));
				}
			} catch (e) {
				$(t, t.return, e);
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, Y = e;
				break;
			}
			Y = t.return;
		}
		return h = _c, _c = !1, h;
	}
	function yc(e, t, n) {
		var r = t.updateQueue;
		if (r = r === null ? null : r.lastEffect, r !== null) {
			var i = r = r.next;
			do {
				if ((i.tag & e) === e) {
					var a = i.destroy;
					i.destroy = void 0, a !== void 0 && gc(t, n, a);
				}
				i = i.next;
			} while (i !== r);
		}
	}
	function bc(e, t) {
		if (t = t.updateQueue, t = t === null ? null : t.lastEffect, t !== null) {
			var n = t = t.next;
			do {
				if ((n.tag & e) === e) {
					var r = n.create;
					n.destroy = r();
				}
				n = n.next;
			} while (n !== t);
		}
	}
	function xc(e) {
		var t = e.ref;
		if (t !== null) {
			var n = e.stateNode;
			switch (e.tag) {
				case 5:
					e = n;
					break;
				default: e = n;
			}
			typeof t == "function" ? t(e) : t.current = e;
		}
	}
	function Sc(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, Sc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Pi], delete t[Fi], delete t[Li], delete t[Ri], delete t[zi])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	function Cc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 4;
	}
	function wc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Cc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Tc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = xi));
		else if (r !== 4 && (e = e.child, e !== null)) for (Tc(e, t, n), e = e.sibling; e !== null;) Tc(e, t, n), e = e.sibling;
	}
	function Ec(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (e = e.child, e !== null)) for (Ec(e, t, n), e = e.sibling; e !== null;) Ec(e, t, n), e = e.sibling;
	}
	var Dc = null, Oc = !1;
	function kc(e, t, n) {
		for (n = n.child; n !== null;) Ac(e, t, n), n = n.sibling;
	}
	function Ac(e, t, n) {
		if (wt && typeof wt.onCommitFiberUnmount == "function") try {
			wt.onCommitFiberUnmount(Ct, n);
		} catch {}
		switch (n.tag) {
			case 5: pc || hc(n, t);
			case 6:
				var r = Dc, i = Oc;
				Dc = null, kc(e, t, n), Dc = r, Oc = i, Dc !== null && (Oc ? (e = Dc, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Dc.removeChild(n.stateNode));
				break;
			case 18:
				Dc !== null && (Oc ? (e = Dc, n = n.stateNode, e.nodeType === 8 ? Ai(e.parentNode, n) : e.nodeType === 1 && Ai(e, n), fn(e)) : Ai(Dc, n.stateNode));
				break;
			case 4:
				r = Dc, i = Oc, Dc = n.stateNode.containerInfo, Oc = !0, kc(e, t, n), Dc = r, Oc = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				if (!pc && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
					i = r = r.next;
					do {
						var a = i, o = a.destroy;
						a = a.tag, o !== void 0 && (a & 2 || a & 4) && gc(n, t, o), i = i.next;
					} while (i !== r);
				}
				kc(e, t, n);
				break;
			case 1:
				if (!pc && (hc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
					r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
				} catch (e) {
					$(n, t, e);
				}
				kc(e, t, n);
				break;
			case 21:
				kc(e, t, n);
				break;
			case 22:
				n.mode & 1 ? (pc = (r = pc) || n.memoizedState !== null, kc(e, t, n), pc = r) : kc(e, t, n);
				break;
			default: kc(e, t, n);
		}
	}
	function jc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			e.updateQueue = null;
			var n = e.stateNode;
			n === null && (n = e.stateNode = new mc()), t.forEach(function(t) {
				var r = Hl.bind(null, e, t);
				n.has(t) || (n.add(t), t.then(r, r));
			});
		}
	}
	function Mc(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			try {
				var o = e, s = t, c = s;
				a: for (; c !== null;) {
					switch (c.tag) {
						case 5:
							Dc = c.stateNode, Oc = !1;
							break a;
						case 3:
							Dc = c.stateNode.containerInfo, Oc = !0;
							break a;
						case 4:
							Dc = c.stateNode.containerInfo, Oc = !0;
							break a;
					}
					c = c.return;
				}
				if (Dc === null) throw Error(a(160));
				Ac(o, s, i), Dc = null, Oc = !1;
				var l = i.alternate;
				l !== null && (l.return = null), i.return = null;
			} catch (e) {
				$(i, t, e);
			}
		}
		if (t.subtreeFlags & 12854) for (t = t.child; t !== null;) Nc(t, e), t = t.sibling;
	}
	function Nc(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (Mc(t, e), Pc(e), r & 4) {
					try {
						yc(3, e, e.return), bc(3, e);
					} catch (t) {
						$(e, e.return, t);
					}
					try {
						yc(5, e, e.return);
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 1:
				Mc(t, e), Pc(e), r & 512 && n !== null && hc(n, n.return);
				break;
			case 5:
				if (Mc(t, e), Pc(e), r & 512 && n !== null && hc(n, n.return), e.flags & 32) {
					var i = e.stateNode;
					try {
						Ae(i, "");
					} catch (t) {
						$(e, e.return, t);
					}
				}
				if (r & 4 && (i = e.stateNode, i != null)) {
					var o = e.memoizedProps, s = n === null ? o : n.memoizedProps, c = e.type, l = e.updateQueue;
					if (e.updateQueue = null, l !== null) try {
						c === "input" && o.type === "radio" && o.name != null && ge(i, o), Le(c, s);
						var u = Le(c, o);
						for (s = 0; s < l.length; s += 2) {
							var d = l[s], f = l[s + 1];
							d === "style" ? Pe(i, f) : d === "dangerouslySetInnerHTML" ? ke(i, f) : d === "children" ? Ae(i, f) : S(i, d, f, u);
						}
						switch (c) {
							case "input":
								_e(i, o);
								break;
							case "textarea":
								we(i, o);
								break;
							case "select":
								var p = i._wrapperState.wasMultiple;
								i._wrapperState.wasMultiple = !!o.multiple;
								var m = o.value;
								m == null ? p !== !!o.multiple && (o.defaultValue == null ? xe(i, !!o.multiple, o.multiple ? [] : "", !1) : xe(i, !!o.multiple, o.defaultValue, !0)) : xe(i, !!o.multiple, m, !1);
						}
						i[Fi] = o;
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 6:
				if (Mc(t, e), Pc(e), r & 4) {
					if (e.stateNode === null) throw Error(a(162));
					i = e.stateNode, o = e.memoizedProps;
					try {
						i.nodeValue = o;
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Mc(t, e), Pc(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					fn(t.containerInfo);
				} catch (t) {
					$(e, e.return, t);
				}
				break;
			case 4:
				Mc(t, e), Pc(e);
				break;
			case 13:
				Mc(t, e), Pc(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (el = z())), r & 4 && jc(e);
				break;
			case 22:
				if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (pc = (u = pc) || d, Mc(t, e), pc = u) : Mc(t, e), Pc(e), r & 8192) {
					if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !d && e.mode & 1) for (Y = e, d = e.child; d !== null;) {
						for (f = Y = d; Y !== null;) {
							switch (p = Y, m = p.child, p.tag) {
								case 0:
								case 11:
								case 14:
								case 15:
									yc(4, p, p.return);
									break;
								case 1:
									hc(p, p.return);
									var h = p.stateNode;
									if (typeof h.componentWillUnmount == "function") {
										r = p, n = p.return;
										try {
											t = r, h.props = t.memoizedProps, h.state = t.memoizedState, h.componentWillUnmount();
										} catch (e) {
											$(r, n, e);
										}
									}
									break;
								case 5:
									hc(p, p.return);
									break;
								case 22: if (p.memoizedState !== null) {
									Rc(f);
									continue;
								}
							}
							m === null ? Rc(f) : (m.return = p, Y = m);
						}
						d = d.sibling;
					}
					a: for (d = null, f = e;;) {
						if (f.tag === 5) {
							if (d === null) {
								d = f;
								try {
									i = f.stateNode, u ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (c = f.stateNode, l = f.memoizedProps.style, s = l != null && l.hasOwnProperty("display") ? l.display : null, c.style.display = Ne("display", s));
								} catch (t) {
									$(e, e.return, t);
								}
							}
						} else if (f.tag === 6) {
							if (d === null) try {
								f.stateNode.nodeValue = u ? "" : f.memoizedProps;
							} catch (t) {
								$(e, e.return, t);
							}
						} else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
							f.child.return = f, f = f.child;
							continue;
						}
						if (f === e) break a;
						for (; f.sibling === null;) {
							if (f.return === null || f.return === e) break a;
							d === f && (d = null), f = f.return;
						}
						d === f && (d = null), f.sibling.return = f.return, f = f.sibling;
					}
				}
				break;
			case 19:
				Mc(t, e), Pc(e), r & 4 && jc(e);
				break;
			case 21: break;
			default: Mc(t, e), Pc(e);
		}
	}
	function Pc(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				a: {
					for (var n = e.return; n !== null;) {
						if (Cc(n)) {
							var r = n;
							break a;
						}
						n = n.return;
					}
					throw Error(a(160));
				}
				switch (r.tag) {
					case 5:
						var i = r.stateNode;
						r.flags & 32 && (Ae(i, ""), r.flags &= -33), Ec(e, wc(e), i);
						break;
					case 3:
					case 4:
						var o = r.stateNode.containerInfo;
						Tc(e, wc(e), o);
						break;
					default: throw Error(a(161));
				}
			} catch (t) {
				$(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Fc(e, t, n) {
		Y = e, Ic(e, t, n);
	}
	function Ic(e, t, n) {
		for (var r = !!(e.mode & 1); Y !== null;) {
			var i = Y, a = i.child;
			if (i.tag === 22 && r) {
				var o = i.memoizedState !== null || fc;
				if (!o) {
					var s = i.alternate, c = s !== null && s.memoizedState !== null || pc;
					s = fc;
					var l = pc;
					if (fc = o, (pc = c) && !l) for (Y = i; Y !== null;) o = Y, c = o.child, o.tag === 22 && o.memoizedState !== null || c === null ? zc(i) : (c.return = o, Y = c);
					for (; a !== null;) Y = a, Ic(a, t, n), a = a.sibling;
					Y = i, fc = s, pc = l;
				}
				Lc(e, t, n);
			} else i.subtreeFlags & 8772 && a !== null ? (a.return = i, Y = a) : Lc(e, t, n);
		}
	}
	function Lc(e) {
		for (; Y !== null;) {
			var t = Y;
			if (t.flags & 8772) {
				var n = t.alternate;
				try {
					if (t.flags & 8772) switch (t.tag) {
						case 0:
						case 11:
						case 15:
							pc || bc(5, t);
							break;
						case 1:
							var r = t.stateNode;
							if (t.flags & 4 && !pc) {
								if (n === null) r.componentDidMount();
								else {
									var i = t.elementType === t.type ? n.memoizedProps : vs(t.type, n.memoizedProps);
									r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
								}
							}
							var o = t.updateQueue;
							o !== null && lo(t, o, r);
							break;
						case 3:
							var s = t.updateQueue;
							if (s !== null) {
								if (n = null, t.child !== null) switch (t.child.tag) {
									case 5:
										n = t.child.stateNode;
										break;
									case 1: n = t.child.stateNode;
								}
								lo(t, s, n);
							}
							break;
						case 5:
							var c = t.stateNode;
							if (n === null && t.flags & 4) {
								n = c;
								var l = t.memoizedProps;
								switch (t.type) {
									case "button":
									case "input":
									case "select":
									case "textarea":
										l.autoFocus && n.focus();
										break;
									case "img": l.src && (n.src = l.src);
								}
							}
							break;
						case 6: break;
						case 4: break;
						case 12: break;
						case 13:
							if (t.memoizedState === null) {
								var u = t.alternate;
								if (u !== null) {
									var d = u.memoizedState;
									if (d !== null) {
										var f = d.dehydrated;
										f !== null && fn(f);
									}
								}
							}
							break;
						case 19:
						case 17:
						case 21:
						case 22:
						case 23:
						case 25: break;
						default: throw Error(a(163));
					}
					pc || t.flags & 512 && xc(t);
				} catch (e) {
					$(t, t.return, e);
				}
			}
			if (t === e) {
				Y = null;
				break;
			}
			if (n = t.sibling, n !== null) {
				n.return = t.return, Y = n;
				break;
			}
			Y = t.return;
		}
	}
	function Rc(e) {
		for (; Y !== null;) {
			var t = Y;
			if (t === e) {
				Y = null;
				break;
			}
			var n = t.sibling;
			if (n !== null) {
				n.return = t.return, Y = n;
				break;
			}
			Y = t.return;
		}
	}
	function zc(e) {
		for (; Y !== null;) {
			var t = Y;
			try {
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						var n = t.return;
						try {
							bc(4, t);
						} catch (e) {
							$(t, n, e);
						}
						break;
					case 1:
						var r = t.stateNode;
						if (typeof r.componentDidMount == "function") {
							var i = t.return;
							try {
								r.componentDidMount();
							} catch (e) {
								$(t, i, e);
							}
						}
						var a = t.return;
						try {
							xc(t);
						} catch (e) {
							$(t, a, e);
						}
						break;
					case 5:
						var o = t.return;
						try {
							xc(t);
						} catch (e) {
							$(t, o, e);
						}
				}
			} catch (e) {
				$(t, t.return, e);
			}
			if (t === e) {
				Y = null;
				break;
			}
			var s = t.sibling;
			if (s !== null) {
				s.return = t.return, Y = s;
				break;
			}
			Y = t.return;
		}
	}
	var Bc = Math.ceil, Vc = C.ReactCurrentDispatcher, Hc = C.ReactCurrentOwner, Uc = C.ReactCurrentBatchConfig, X = 0, Wc = null, Z = null, Gc = 0, Kc = 0, qc = Ki(0), Q = 0, Jc = null, Yc = 0, Xc = 0, Zc = 0, Qc = null, $c = null, el = 0, tl = Infinity, nl = null, rl = !1, il = null, al = null, ol = !1, sl = null, cl = 0, ll = 0, ul = null, dl = -1, fl = 0;
	function pl() {
		return X & 6 ? z() : dl === -1 ? dl = z() : dl;
	}
	function ml(e) {
		return e.mode & 1 ? X & 2 && Gc !== 0 ? Gc & -Gc : Fa.transition === null ? (e = B, e === 0 && (e = window.event, e = e === void 0 ? 16 : bn(e.type)), e) : (fl === 0 && (fl = Lt()), fl) : 1;
	}
	function hl(e, t, n, r) {
		if (50 < ll) throw ll = 0, ul = null, Error(a(185));
		zt(e, n, r), X & 2 && e === Wc || (e === Wc && (!(X & 2) && (Xc |= n), Q === 4 && xl(e, Gc)), gl(e, r), n === 1 && X === 0 && !(t.mode & 1) && (tl = z() + 500, aa && la()));
	}
	function gl(e, t) {
		var n = e.callbackNode;
		Ft(e, t);
		var r = Nt(e, e === Wc ? Gc : 0);
		if (r === 0) n !== null && mt(n), e.callbackNode = null, e.callbackPriority = 0;
		else if (t = r & -r, e.callbackPriority !== t) {
			if (n != null && mt(n), t === 1) e.tag === 0 ? ca(Sl.bind(null, e)) : sa(Sl.bind(null, e)), Oi(function() {
				!(X & 6) && la();
			}), n = null;
			else {
				switch (Ht(r)) {
					case 1:
						n = vt;
						break;
					case 4:
						n = yt;
						break;
					case 16:
						n = bt;
						break;
					case 536870912:
						n = St;
						break;
					default: n = bt;
				}
				n = Wl(n, _l.bind(null, e));
			}
			e.callbackPriority = t, e.callbackNode = n;
		}
	}
	function _l(e, t) {
		if (dl = -1, fl = 0, X & 6) throw Error(a(327));
		var n = e.callbackNode;
		if (Ll() && e.callbackNode !== n) return null;
		var r = Nt(e, e === Wc ? Gc : 0);
		if (r === 0) return null;
		if (r & 30 || (r & e.expiredLanes) !== 0 || t) t = Al(e, r);
		else {
			t = r;
			var i = X;
			X |= 2;
			var o = Ol();
			(Wc !== e || Gc !== t) && (nl = null, tl = z() + 500, El(e, t));
			do
				try {
					Ml();
					break;
				} catch (t) {
					Dl(e, t);
				}
			while (1);
			Ka(), Vc.current = o, X = i, Z === null ? (Wc = null, Gc = 0, t = Q) : t = 0;
		}
		if (t !== 0) {
			if (t === 2 && (i = It(e), i !== 0 && (r = i, t = vl(e, i))), t === 1) throw n = Jc, El(e, 0), xl(e, r), gl(e, z()), n;
			if (t === 6) xl(e, r);
			else {
				if (i = e.current.alternate, !(r & 30) && !bl(i) && (t = Al(e, r), t === 2 && (o = It(e), o !== 0 && (r = o, t = vl(e, o))), t === 1)) throw n = Jc, El(e, 0), xl(e, r), gl(e, z()), n;
				switch (e.finishedWork = i, e.finishedLanes = r, t) {
					case 0:
					case 1: throw Error(a(345));
					case 2:
						Fl(e, $c, nl);
						break;
					case 3:
						if (xl(e, r), (r & 130023424) === r && (t = el + 500 - z(), 10 < t)) {
							if (Nt(e, 0) !== 0) break;
							if (i = e.suspendedLanes, (i & r) !== r) {
								pl(), e.pingedLanes |= e.suspendedLanes & i;
								break;
							}
							e.timeoutHandle = Ti(Fl.bind(null, e, $c, nl), t);
							break;
						}
						Fl(e, $c, nl);
						break;
					case 4:
						if (xl(e, r), (r & 4194240) === r) break;
						for (t = e.eventTimes, i = -1; 0 < r;) {
							var s = 31 - Et(r);
							o = 1 << s, s = t[s], s > i && (i = s), r &= ~o;
						}
						if (r = i, r = z() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Bc(r / 1960)) - r, 10 < r) {
							e.timeoutHandle = Ti(Fl.bind(null, e, $c, nl), r);
							break;
						}
						Fl(e, $c, nl);
						break;
					case 5:
						Fl(e, $c, nl);
						break;
					default: throw Error(a(329));
				}
			}
		}
		return gl(e, z()), e.callbackNode === n ? _l.bind(null, e) : null;
	}
	function vl(e, t) {
		var n = Qc;
		return e.current.memoizedState.isDehydrated && (El(e, t).flags |= 256), e = Al(e, t), e !== 2 && (t = $c, $c = n, t !== null && yl(t)), e;
	}
	function yl(e) {
		$c === null ? $c = e : $c.push.apply($c, e);
	}
	function bl(e) {
		for (var t = e;;) {
			if (t.flags & 16384) {
				var n = t.updateQueue;
				if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!Ar(a(), i)) return !1;
					} catch {
						return !1;
					}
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
	function xl(e, t) {
		for (t &= ~Zc, t &= ~Xc, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
			var n = 31 - Et(t), r = 1 << n;
			e[n] = -1, t &= ~r;
		}
	}
	function Sl(e) {
		if (X & 6) throw Error(a(327));
		Ll();
		var t = Nt(e, 0);
		if (!(t & 1)) return gl(e, z()), null;
		var n = Al(e, t);
		if (e.tag !== 0 && n === 2) {
			var r = It(e);
			r !== 0 && (t = r, n = vl(e, r));
		}
		if (n === 1) throw n = Jc, El(e, 0), xl(e, t), gl(e, z()), n;
		if (n === 6) throw Error(a(345));
		return e.finishedWork = e.current.alternate, e.finishedLanes = t, Fl(e, $c, nl), gl(e, z()), null;
	}
	function Cl(e, t) {
		var n = X;
		X |= 1;
		try {
			return e(t);
		} finally {
			X = n, X === 0 && (tl = z() + 500, aa && la());
		}
	}
	function wl(e) {
		sl !== null && sl.tag === 0 && !(X & 6) && Ll();
		var t = X;
		X |= 1;
		var n = Uc.transition, r = B;
		try {
			if (Uc.transition = null, B = 1, e) return e();
		} finally {
			B = r, Uc.transition = n, X = t, !(X & 6) && la();
		}
	}
	function Tl() {
		Kc = qc.current, H(qc);
	}
	function El(e, t) {
		e.finishedWork = null, e.finishedLanes = 0;
		var n = e.timeoutHandle;
		if (n !== -1 && (e.timeoutHandle = -1, Ei(n)), Z !== null) for (n = Z.return; n !== null;) {
			var r = n;
			switch (Sa(r), r.tag) {
				case 1:
					r = r.type.childContextTypes, r != null && $i();
					break;
				case 3:
					_o(), H(Yi), H(Ji), So();
					break;
				case 5:
					yo(r);
					break;
				case 4:
					_o();
					break;
				case 13:
					H(G);
					break;
				case 19:
					H(G);
					break;
				case 10:
					qa(r.type._context);
					break;
				case 22:
				case 23: Tl();
			}
			n = n.return;
		}
		if (Wc = e, Z = e = Yl(e.current, null), Gc = Kc = t, Q = 0, Jc = null, Zc = Xc = Yc = 0, $c = Qc = null, Za !== null) {
			for (t = 0; t < Za.length; t++) if (n = Za[t], r = n.interleaved, r !== null) {
				n.interleaved = null;
				var i = r.next, a = n.pending;
				if (a !== null) {
					var o = a.next;
					a.next = i, r.next = o;
				}
				n.pending = r;
			}
			Za = null;
		}
		return e;
	}
	function Dl(e, t) {
		do {
			var n = Z;
			try {
				if (Ka(), Co.current = ms, Eo) {
					for (var r = K.memoizedState; r !== null;) {
						var i = r.queue;
						i !== null && (i.pending = null), r = r.next;
					}
					Eo = !1;
				}
				if (To = 0, J = q = K = null, Do = !1, Oo = 0, Hc.current = null, n === null || n.return === null) {
					Q = 1, Jc = t, Z = null;
					break;
				}
				a: {
					var o = e, s = n.return, c = n, l = t;
					if (t = Gc, c.flags |= 32768, typeof l == "object" && l && typeof l.then == "function") {
						var u = l, d = c, f = d.tag;
						if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
							var p = d.alternate;
							p ? (d.updateQueue = p.updateQueue, d.memoizedState = p.memoizedState, d.lanes = p.lanes) : (d.updateQueue = null, d.memoizedState = null);
						}
						var m = Ms(s);
						if (m !== null) {
							m.flags &= -257, Ns(m, s, c, o, t), m.mode & 1 && js(o, u, t), t = m, l = u;
							var h = t.updateQueue;
							if (h === null) {
								var g = /* @__PURE__ */ new Set();
								g.add(l), t.updateQueue = g;
							} else h.add(l);
							break a;
						}
						if (!(t & 1)) {
							js(o, u, t), kl();
							break a;
						}
						l = Error(a(426));
					} else if (W && c.mode & 1) {
						var _ = Ms(s);
						if (_ !== null) {
							!(_.flags & 65536) && (_.flags |= 256), Ns(_, s, c, o, t), Pa(Ts(l, c));
							break a;
						}
					}
					o = l = Ts(l, c), Q !== 4 && (Q = 2), Qc === null ? Qc = [o] : Qc.push(o), o = s;
					do {
						switch (o.tag) {
							case 3:
								o.flags |= 65536, t &= -t, o.lanes |= t;
								var v = ks(o, l, t);
								so(o, v);
								break a;
							case 1:
								c = l;
								var y = o.type, b = o.stateNode;
								if (!(o.flags & 128) && (typeof y.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (al === null || !al.has(b)))) {
									o.flags |= 65536, t &= -t, o.lanes |= t;
									var x = As(o, c, t);
									so(o, x);
									break a;
								}
						}
						o = o.return;
					} while (o !== null);
				}
				Pl(n);
			} catch (e) {
				t = e, Z === n && n !== null && (Z = n = n.return);
				continue;
			}
			break;
		} while (1);
	}
	function Ol() {
		var e = Vc.current;
		return Vc.current = ms, e === null ? ms : e;
	}
	function kl() {
		(Q === 0 || Q === 3 || Q === 2) && (Q = 4), Wc === null || !(Yc & 268435455) && !(Xc & 268435455) || xl(Wc, Gc);
	}
	function Al(e, t) {
		var n = X;
		X |= 2;
		var r = Ol();
		(Wc !== e || Gc !== t) && (nl = null, El(e, t));
		do
			try {
				jl();
				break;
			} catch (t) {
				Dl(e, t);
			}
		while (1);
		if (Ka(), X = n, Vc.current = r, Z !== null) throw Error(a(261));
		return Wc = null, Gc = 0, Q;
	}
	function jl() {
		for (; Z !== null;) Nl(Z);
	}
	function Ml() {
		for (; Z !== null && !ht();) Nl(Z);
	}
	function Nl(e) {
		var t = Ul(e.alternate, e, Kc);
		e.memoizedProps = e.pendingProps, t === null ? Pl(e) : Z = t, Hc.current = null;
	}
	function Pl(e) {
		var t = e;
		do {
			var n = t.alternate;
			if (e = t.return, t.flags & 32768) {
				if (n = dc(n, t), n !== null) {
					n.flags &= 32767, Z = n;
					return;
				}
				if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
				else {
					Q = 6, Z = null;
					return;
				}
			} else if (n = uc(n, t, Kc), n !== null) {
				Z = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		Q === 0 && (Q = 5);
	}
	function Fl(e, t, n) {
		var r = B, i = Uc.transition;
		try {
			Uc.transition = null, B = 1, Il(e, t, n, r);
		} finally {
			Uc.transition = i, B = r;
		}
		return null;
	}
	function Il(e, t, n, r) {
		do
			Ll();
		while (sl !== null);
		if (X & 6) throw Error(a(327));
		n = e.finishedWork;
		var i = e.finishedLanes;
		if (n === null) return null;
		if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(a(177));
		e.callbackNode = null, e.callbackPriority = 0;
		var o = n.lanes | n.childLanes;
		if (Bt(e, o), e === Wc && (Z = Wc = null, Gc = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ol || (ol = !0, Wl(bt, function() {
			return Ll(), null;
		})), o = !!(n.flags & 15990), n.subtreeFlags & 15990 || o) {
			o = Uc.transition, Uc.transition = null;
			var s = B;
			B = 1;
			var c = X;
			X |= 4, Hc.current = null, vc(e, n), Nc(n, e), Lr(Ci), mn = !!Si, Ci = Si = null, e.current = n, Fc(n, e, i), gt(), X = c, B = s, Uc.transition = o;
		} else e.current = n;
		if (ol && (ol = !1, sl = e, cl = i), o = e.pendingLanes, o === 0 && (al = null), Tt(n.stateNode, r), gl(e, z()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, {
			componentStack: i.stack,
			digest: i.digest
		});
		if (rl) throw rl = !1, e = il, il = null, e;
		return cl & 1 && e.tag !== 0 && Ll(), o = e.pendingLanes, o & 1 ? e === ul ? ll++ : (ll = 0, ul = e) : ll = 0, la(), null;
	}
	function Ll() {
		if (sl !== null) {
			var e = Ht(cl), t = Uc.transition, n = B;
			try {
				if (Uc.transition = null, B = 16 > e ? 16 : e, sl === null) var r = !1;
				else {
					if (e = sl, sl = null, cl = 0, X & 6) throw Error(a(331));
					var i = X;
					for (X |= 4, Y = e.current; Y !== null;) {
						var o = Y, s = o.child;
						if (Y.flags & 16) {
							var c = o.deletions;
							if (c !== null) {
								for (var l = 0; l < c.length; l++) {
									var u = c[l];
									for (Y = u; Y !== null;) {
										var d = Y;
										switch (d.tag) {
											case 0:
											case 11:
											case 15: yc(8, d, o);
										}
										var f = d.child;
										if (f !== null) f.return = d, Y = f;
										else for (; Y !== null;) {
											d = Y;
											var p = d.sibling, m = d.return;
											if (Sc(d), d === u) {
												Y = null;
												break;
											}
											if (p !== null) {
												p.return = m, Y = p;
												break;
											}
											Y = m;
										}
									}
								}
								var h = o.alternate;
								if (h !== null) {
									var g = h.child;
									if (g !== null) {
										h.child = null;
										do {
											var _ = g.sibling;
											g.sibling = null, g = _;
										} while (g !== null);
									}
								}
								Y = o;
							}
						}
						if (o.subtreeFlags & 2064 && s !== null) s.return = o, Y = s;
						else b: for (; Y !== null;) {
							if (o = Y, o.flags & 2048) switch (o.tag) {
								case 0:
								case 11:
								case 15: yc(9, o, o.return);
							}
							var v = o.sibling;
							if (v !== null) {
								v.return = o.return, Y = v;
								break b;
							}
							Y = o.return;
						}
					}
					var y = e.current;
					for (Y = y; Y !== null;) {
						s = Y;
						var b = s.child;
						if (s.subtreeFlags & 2064 && b !== null) b.return = s, Y = b;
						else b: for (s = y; Y !== null;) {
							if (c = Y, c.flags & 2048) try {
								switch (c.tag) {
									case 0:
									case 11:
									case 15: bc(9, c);
								}
							} catch (e) {
								$(c, c.return, e);
							}
							if (c === s) {
								Y = null;
								break b;
							}
							var x = c.sibling;
							if (x !== null) {
								x.return = c.return, Y = x;
								break b;
							}
							Y = c.return;
						}
					}
					if (X = i, la(), wt && typeof wt.onPostCommitFiberRoot == "function") try {
						wt.onPostCommitFiberRoot(Ct, e);
					} catch {}
					r = !0;
				}
				return r;
			} finally {
				B = n, Uc.transition = t;
			}
		}
		return !1;
	}
	function Rl(e, t, n) {
		t = Ts(n, t), t = ks(e, t, 1), e = ao(e, t, 1), t = pl(), e !== null && (zt(e, 1, t), gl(e, t));
	}
	function $(e, t, n) {
		if (e.tag === 3) Rl(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Rl(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (al === null || !al.has(r))) {
					e = Ts(n, e), e = As(t, e, 1), t = ao(t, e, 1), e = pl(), t !== null && (zt(t, 1, e), gl(t, e));
					break;
				}
			}
			t = t.return;
		}
	}
	function zl(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), t = pl(), e.pingedLanes |= e.suspendedLanes & n, Wc === e && (Gc & n) === n && (Q === 4 || Q === 3 && (Gc & 130023424) === Gc && 500 > z() - el ? El(e, 0) : Zc |= n), gl(e, t);
	}
	function Bl(e, t) {
		t === 0 && (e.mode & 1 ? (t = jt, jt <<= 1, !(jt & 130023424) && (jt = 4194304)) : t = 1);
		var n = pl();
		e = eo(e, t), e !== null && (zt(e, t, n), gl(e, n));
	}
	function Vl(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Bl(e, n);
	}
	function Hl(e, t) {
		var n = 0;
		switch (e.tag) {
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			default: throw Error(a(314));
		}
		r !== null && r.delete(t), Bl(e, n);
	}
	var Ul = function(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps || Yi.current) Fs = !0;
			else {
				if ((e.lanes & n) === 0 && !(t.flags & 128)) return Fs = !1, ic(e, t, n);
				Fs = !!(e.flags & 131072);
			}
		} else Fs = !1, W && t.flags & 1048576 && ba(t, pa, t.index);
		switch (t.lanes = 0, t.tag) {
			case 2:
				var r = t.type;
				nc(e, t), e = t.pendingProps;
				var i = Zi(t, Ji.current);
				Ya(t, n), i = Mo(null, t, r, e, i, n);
				var o = No();
				return t.flags |= 1, typeof i == "object" && i && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Qi(r) ? (o = !0, na(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, no(t), i.updater = bs, t.stateNode = i, i._reactInternals = t, ws(t, r, e, n), t = Ws(null, t, r, !0, o, n)) : (t.tag = 0, W && o && xa(t), Is(null, t, i, n), t = t.child), t;
			case 16:
				r = t.elementType;
				a: {
					switch (nc(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Jl(r), e = vs(r, e), i) {
						case 0:
							t = Hs(null, t, r, e, n);
							break a;
						case 1:
							t = Us(null, t, r, e, n);
							break a;
						case 11:
							t = Ls(null, t, r, e, n);
							break a;
						case 14:
							t = Rs(null, t, r, vs(r.type, e), n);
							break a;
					}
					throw Error(a(306, r, ""));
				}
				return t;
			case 0: return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : vs(r, i), Hs(e, t, r, i, n);
			case 1: return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : vs(r, i), Us(e, t, r, i, n);
			case 3:
				a: {
					if (Gs(t), e === null) throw Error(a(387));
					r = t.pendingProps, o = t.memoizedState, i = o.element, ro(e, t), co(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache,
							pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
							transitions: s.transitions
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							i = Ts(Error(a(423)), t), t = Ks(e, t, r, n, i);
							break a;
						}
						if (r !== i) {
							i = Ts(Error(a(424)), t), t = Ks(e, t, r, n, i);
							break a;
						}
						for (wa = ji(t.stateNode.containerInfo.firstChild), Ca = t, W = !0, Ta = null, n = Va(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Na(), r === i) {
							t = rc(e, t, n);
							break a;
						}
						Is(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 5: return vo(t), e === null && ka(t), r = t.type, i = t.pendingProps, o = e === null ? null : e.memoizedProps, s = i.children, wi(r, i) ? s = null : o !== null && wi(r, o) && (t.flags |= 32), Vs(e, t), Is(e, t, s, n), t.child;
			case 6: return e === null && ka(t), null;
			case 13: return Ys(e, t, n);
			case 4: return go(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ba(t, null, r, n) : Is(e, t, r, n), t.child;
			case 11: return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : vs(r, i), Ls(e, t, r, i, n);
			case 7: return Is(e, t, t.pendingProps, n), t.child;
			case 8: return Is(e, t, t.pendingProps.children, n), t.child;
			case 12: return Is(e, t, t.pendingProps.children, n), t.child;
			case 10:
				a: {
					if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, s = i.value, U(Ha, r._currentValue), r._currentValue = s, o !== null) {
						if (Ar(o.value, s)) {
							if (o.children === i.children && !Yi.current) {
								t = rc(e, t, n);
								break a;
							}
						} else for (o = t.child, o !== null && (o.return = t); o !== null;) {
							var c = o.dependencies;
							if (c !== null) {
								s = o.child;
								for (var l = c.firstContext; l !== null;) {
									if (l.context === r) {
										if (o.tag === 1) {
											l = io(-1, n & -n), l.tag = 2;
											var u = o.updateQueue;
											if (u !== null) {
												u = u.shared;
												var d = u.pending;
												d === null ? l.next = l : (l.next = d.next, d.next = l), u.pending = l;
											}
										}
										o.lanes |= n, l = o.alternate, l !== null && (l.lanes |= n), Ja(o.return, n, t), c.lanes |= n;
										break;
									}
									l = l.next;
								}
							} else if (o.tag === 10) s = o.type === t.type ? null : o.child;
							else if (o.tag === 18) {
								if (s = o.return, s === null) throw Error(a(341));
								s.lanes |= n, c = s.alternate, c !== null && (c.lanes |= n), Ja(s, n, t), s = o.sibling;
							} else s = o.child;
							if (s !== null) s.return = o;
							else for (s = o; s !== null;) {
								if (s === t) {
									s = null;
									break;
								}
								if (o = s.sibling, o !== null) {
									o.return = s.return, s = o;
									break;
								}
								s = s.return;
							}
							o = s;
						}
					}
					Is(e, t, i.children, n), t = t.child;
				}
				return t;
			case 9: return i = t.type, r = t.pendingProps.children, Ya(t, n), i = Xa(i), r = r(i), t.flags |= 1, Is(e, t, r, n), t.child;
			case 14: return r = t.type, i = vs(r, t.pendingProps), i = vs(r.type, i), Rs(e, t, r, i, n);
			case 15: return zs(e, t, t.type, t.pendingProps, n);
			case 17: return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : vs(r, i), nc(e, t), t.tag = 1, Qi(r) ? (e = !0, na(t)) : e = !1, Ya(t, n), Ss(t, r, i), ws(t, r, i, n), Ws(null, t, r, !0, e, n);
			case 19: return tc(e, t, n);
			case 22: return Bs(e, t, n);
		}
		throw Error(a(156, t.tag));
	};
	function Wl(e, t) {
		return pt(e, t);
	}
	function Gl(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Kl(e, t, n, r) {
		return new Gl(e, t, n, r);
	}
	function ql(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Jl(e) {
		if (typeof e == "function") return +!!ql(e);
		if (e != null) {
			if (e = e.$$typeof, e === j) return 11;
			if (e === P) return 14;
		}
		return 2;
	}
	function Yl(e, t) {
		var n = e.alternate;
		return n === null ? (n = Kl(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
	}
	function Xl(e, t, n, r, i, o) {
		var s = 2;
		if (r = e, typeof e == "function") ql(e) && (s = 1);
		else if (typeof e == "string") s = 5;
		else a: switch (e) {
			case E: return Zl(n.children, i, o, t);
			case D:
				s = 8, i |= 8;
				break;
			case O: return e = Kl(12, n, t, i | 2), e.elementType = O, e.lanes = o, e;
			case M: return e = Kl(13, n, t, i), e.elementType = M, e.lanes = o, e;
			case N: return e = Kl(19, n, t, i), e.elementType = N, e.lanes = o, e;
			case ee: return Ql(n, i, o, t);
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case k:
						s = 10;
						break a;
					case A:
						s = 9;
						break a;
					case j:
						s = 11;
						break a;
					case P:
						s = 14;
						break a;
					case F:
						s = 16, r = null;
						break a;
				}
				throw Error(a(130, e == null ? e : typeof e, ""));
		}
		return t = Kl(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Zl(e, t, n, r) {
		return e = Kl(7, e, r, t), e.lanes = n, e;
	}
	function Ql(e, t, n, r) {
		return e = Kl(22, e, r, t), e.elementType = ee, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
	}
	function $l(e, t, n) {
		return e = Kl(6, e, null, t), e.lanes = n, e;
	}
	function eu(e, t, n) {
		return t = Kl(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	function tu(e, t, n, r, i) {
		this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Rt(0), this.expirationTimes = Rt(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rt(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
	}
	function nu(e, t, n, r, i, a, o, s, c) {
		return e = new tu(e, t, n, s, c), t === 1 ? (t = 1, !0 === a && (t |= 8)) : t = 0, a = Kl(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: null,
			transitions: null,
			pendingSuspenseBoundaries: null
		}, no(a), e;
	}
	function ru(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: T,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	function iu(e) {
		if (!e) return qi;
		e = e._reactInternals;
		a: {
			if (st(e) !== e || e.tag !== 1) throw Error(a(170));
			var t = e;
			do {
				switch (t.tag) {
					case 3:
						t = t.stateNode.context;
						break a;
					case 1: if (Qi(t.type)) {
						t = t.stateNode.__reactInternalMemoizedMergedChildContext;
						break a;
					}
				}
				t = t.return;
			} while (t !== null);
			throw Error(a(171));
		}
		if (e.tag === 1) {
			var n = e.type;
			if (Qi(n)) return ta(e, n, t);
		}
		return t;
	}
	function au(e, t, n, r, i, a, o, s, c) {
		return e = nu(n, r, !0, e, i, a, o, s, c), e.context = iu(null), n = e.current, r = pl(), i = ml(n), a = io(r, i), a.callback = t ?? null, ao(n, a, i), e.current.lanes = i, zt(e, i, r), gl(e, r), e;
	}
	function ou(e, t, n, r) {
		var i = t.current, a = pl(), o = ml(i);
		return n = iu(n), t.context === null ? t.context = n : t.pendingContext = n, t = io(a, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ao(i, t, o), e !== null && (hl(e, i, o, a), oo(e, i, o)), o;
	}
	function su(e) {
		if (e = e.current, !e.child) return null;
		switch (e.child.tag) {
			case 5: return e.child.stateNode;
			default: return e.child.stateNode;
		}
	}
	function cu(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function lu(e, t) {
		cu(e, t), (e = e.alternate) && cu(e, t);
	}
	function uu() {
		return null;
	}
	var du = typeof reportError == "function" ? reportError : function(e) {
		console.error(e);
	};
	function fu(e) {
		this._internalRoot = e;
	}
	pu.prototype.render = fu.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(a(409));
		ou(e, t, null, null);
	}, pu.prototype.unmount = fu.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			wl(function() {
				ou(null, e, null, null);
			}), t[Ii] = null;
		}
	};
	function pu(e) {
		this._internalRoot = e;
	}
	pu.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Kt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < tn.length && t !== 0 && t < tn[n].priority; n++);
			tn.splice(n, 0, e), n === 0 && sn(e);
		}
	};
	function mu(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function hu(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
	}
	function gu() {}
	function _u(e, t, n, r, i) {
		if (i) {
			if (typeof r == "function") {
				var a = r;
				r = function() {
					var e = su(o);
					a.call(e);
				};
			}
			var o = au(t, r, e, 0, null, !1, !1, "", gu);
			return e._reactRootContainer = o, e[Ii] = o.current, ui(e.nodeType === 8 ? e.parentNode : e), wl(), o;
		}
		for (; i = e.lastChild;) e.removeChild(i);
		if (typeof r == "function") {
			var s = r;
			r = function() {
				var e = su(c);
				s.call(e);
			};
		}
		var c = nu(e, 0, !1, null, null, !1, !1, "", gu);
		return e._reactRootContainer = c, e[Ii] = c.current, ui(e.nodeType === 8 ? e.parentNode : e), wl(function() {
			ou(t, c, n, r);
		}), c;
	}
	function vu(e, t, n, r, i) {
		var a = n._reactRootContainer;
		if (a) {
			var o = a;
			if (typeof i == "function") {
				var s = i;
				i = function() {
					var e = su(o);
					s.call(e);
				};
			}
			ou(t, o, e, i);
		} else o = _u(n, t, e, i, r);
		return su(o);
	}
	Ut = function(e) {
		switch (e.tag) {
			case 3:
				var t = e.stateNode;
				if (t.current.memoizedState.isDehydrated) {
					var n = Mt(t.pendingLanes);
					n !== 0 && (Vt(t, n | 1), gl(t, z()), !(X & 6) && (tl = z() + 500, la()));
				}
				break;
			case 13: wl(function() {
				var t = eo(e, 1);
				t !== null && hl(t, e, 1, pl());
			}), lu(e, 1);
		}
	}, Wt = function(e) {
		if (e.tag === 13) {
			var t = eo(e, 134217728);
			t !== null && hl(t, e, 134217728, pl()), lu(e, 134217728);
		}
	}, Gt = function(e) {
		if (e.tag === 13) {
			var t = ml(e), n = eo(e, t);
			n !== null && hl(n, e, t, pl()), lu(e, t);
		}
	}, Kt = function() {
		return B;
	}, qt = function(e, t) {
		var n = B;
		try {
			return B = e, t();
		} finally {
			B = n;
		}
	}, Be = function(e, t, n) {
		switch (t) {
			case "input":
				if (_e(e, n), t = n.name, n.type === "radio" && t != null) {
					for (n = e; n.parentNode;) n = n.parentNode;
					for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + "][type=\"radio\"]"), t = 0; t < n.length; t++) {
						var r = n[t];
						if (r !== e && r.form === e.form) {
							var i = Ui(r);
							if (!i) throw Error(a(90));
							fe(r), _e(r, i);
						}
					}
				}
				break;
			case "textarea":
				we(e, n);
				break;
			case "select": t = n.value, t != null && xe(e, !!n.multiple, t, !1);
		}
	}, Ke = Cl, qe = wl;
	var yu = {
		usingClientEntryPoint: !1,
		Events: [
			Vi,
			Hi,
			Ui,
			We,
			Ge,
			Cl
		]
	}, bu = {
		findFiberByHostInstance: Bi,
		bundleType: 0,
		version: "18.3.1",
		rendererPackageName: "react-dom"
	}, xu = {
		bundleType: bu.bundleType,
		version: bu.version,
		rendererPackageName: bu.rendererPackageName,
		rendererConfig: bu.rendererConfig,
		overrideHookState: null,
		overrideHookStateDeletePath: null,
		overrideHookStateRenamePath: null,
		overrideProps: null,
		overridePropsDeletePath: null,
		overridePropsRenamePath: null,
		setErrorHandler: null,
		setSuspenseHandler: null,
		scheduleUpdate: null,
		currentDispatcherRef: C.ReactCurrentDispatcher,
		findHostInstanceByFiber: function(e) {
			return e = dt(e), e === null ? null : e.stateNode;
		},
		findFiberByHostInstance: bu.findFiberByHostInstance || uu,
		findHostInstancesForRefresh: null,
		scheduleRefresh: null,
		scheduleRoot: null,
		setRefreshHandler: null,
		getCurrentFiber: null,
		reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Su = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Su.isDisabled && Su.supportsFiber) try {
			Ct = Su.inject(xu), wt = Su;
		} catch {}
	}
	e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yu, e.createPortal = function(e, t) {
		var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!mu(t)) throw Error(a(200));
		return ru(e, t, null, n);
	}, e.createRoot = function(e, t) {
		if (!mu(e)) throw Error(a(299));
		var n = !1, r = "", i = du;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = nu(e, 1, !1, null, null, n, !1, r, i), e[Ii] = t.current, ui(e.nodeType === 8 ? e.parentNode : e), new fu(t);
	}, e.findDOMNode = function(e) {
		if (e == null) return null;
		if (e.nodeType === 1) return e;
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
		return e = dt(t), e = e === null ? null : e.stateNode, e;
	}, e.flushSync = function(e) {
		return wl(e);
	}, e.hydrate = function(e, t, n) {
		if (!hu(t)) throw Error(a(200));
		return vu(null, e, t, !0, n);
	}, e.hydrateRoot = function(e, t, n) {
		if (!mu(e)) throw Error(a(405));
		var r = n != null && n.hydratedSources || null, i = !1, o = "", s = du;
		if (n != null && (!0 === n.unstable_strictMode && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = au(t, null, e, 1, n ?? null, i, !1, o, s), e[Ii] = t.current, ui(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
		return new pu(t);
	}, e.render = function(e, t, n) {
		if (!hu(t)) throw Error(a(200));
		return vu(null, e, t, !1, n);
	}, e.unmountComponentAtNode = function(e) {
		if (!hu(e)) throw Error(a(40));
		return e._reactRootContainer ? (wl(function() {
			vu(null, null, e, !1, function() {
				e._reactRootContainer = null, e[Ii] = null;
			});
		}), !0) : !1;
	}, e.unstable_batchedUpdates = Cl, e.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
		if (!hu(n)) throw Error(a(200));
		if (e == null || e._reactInternals === void 0) throw Error(a(38));
		return vu(e, t, n, !1, r);
	}, e.version = "18.3.1-next-f1338f8080-20240426";
})), o = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
})), s = (/* @__PURE__ */ e(((e) => {
	var t = o();
	e.createRoot = t.createRoot, e.hydrateRoot = t.hydrateRoot;
})))(), c = n(), l = [], u = 1, d = 0, f = 0, p = !1;
function m() {
	d > 0 ? --d : l.pop()?.back();
}
var h = !1;
function g() {
	h || (h = !0, window.addEventListener("popstate", m));
}
function _(e) {
	p = e, e && (l.length = 0);
}
function v(e, t) {
	let n = (0, c.useRef)(t);
	n.current = t, (0, c.useEffect)(() => {
		if (!e) return;
		g();
		let t = {
			id: u++,
			back: () => n.current()
		};
		return l.push(t), history.pushState({
			...history.state ?? {},
			hiveLocal: t.id
		}, ""), () => {
			let e = l.indexOf(t);
			e < 0 || p || (l.splice(e, 1), f += 1, queueMicrotask(() => {
				if (!f) return;
				let e = f;
				f = 0, d += 1, history.go(-e);
			}));
		};
	}, [e]);
}
// node_modules/react/cjs/react-jsx-runtime.production.min.js
var y = /* @__PURE__ */ e(((e) => {
	var t = n(), r = Symbol.for("react.element"), i = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, o = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, s = {
		key: !0,
		ref: !0,
		__self: !0,
		__source: !0
	};
	function c(e, t, n) {
		var i, c = {}, l = null, u = null;
		for (i in n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (u = t.ref), t) a.call(t, i) && !s.hasOwnProperty(i) && (c[i] = t[i]);
		if (e && e.defaultProps) for (i in t = e.defaultProps, t) c[i] === void 0 && (c[i] = t[i]);
		return {
			$$typeof: r,
			type: e,
			key: l,
			ref: u,
			props: c,
			_owner: o.current
		};
	}
	e.Fragment = i, e.jsx = c, e.jsxs = c;
})), b = (/* @__PURE__ */ e(((e, t) => {
	t.exports = y();
})))();
function x({ name: e, className: t }) {
	return /* @__PURE__ */ (0, b.jsx)("span", {
		className: `icon-wrap ${t ?? ""}`,
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, b.jsx)("ha-icon", { icon: `mdi:${e}` })
	});
}
// src/Logo.tsx
var S = "<defs><linearGradient id=\"hl-mark-g\" x1=\"0\" y1=\"0\" x2=\"0.35\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFB547\"/><stop offset=\"1\" stop-color=\"#FF5A1F\"/></linearGradient></defs><polygon points=\"256,62 452,222 452,446 60,446 60,222\" fill=\"url(#hl-mark-g)\" stroke=\"url(#hl-mark-g)\" stroke-width=\"56\" stroke-linejoin=\"round\"/><path d=\"M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z\" fill=\"#fff\" transform=\"translate(256 292) scale(10) translate(-12 -12)\"/>";
function C({ size: e = 28 }) {
	return /* @__PURE__ */ (0, b.jsx)("svg", {
		className: "logo-mark",
		viewBox: "0 0 512 512",
		width: e,
		height: e,
		"aria-hidden": "true",
		dangerouslySetInnerHTML: { __html: S }
	});
}
// src/types.ts
var w = [
	"monday",
	"tuesday",
	"wednesday",
	"thursday",
	"friday",
	"saturday",
	"sunday"
], T = {
	heat: "Heating",
	water: "Hot water"
}, E = (e) => e && typeof e == "object" && e.error && typeof e.error == "object" ? e.error : e, D = (e) => E(e)?.code === 3, O = (e) => {
	let t = E(e);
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
function k(e, t, n) {
	let [r, i] = (0, c.useState)(!1), [a, o] = (0, c.useState)(null);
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
					text: O(e)
				});
			} finally {
				i(!1);
			}
		}
	};
}
var A = new Intl.DateTimeFormat(void 0, { weekday: "short" }), j = new Intl.DateTimeFormat(void 0, {
	weekday: "short",
	day: "numeric",
	month: "short"
}), M = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit"
});
function N(e) {
	let t = typeof e == "string" ? new Date(e) : e;
	return Number.isNaN(t.getTime()) ? "" : `${((t.getTime() - Date.now()) / 864e5 < 6 ? A : j).format(t)} ${M.format(t)}`;
}
var P = (e) => e.length === 0 ? "rooms" : e.length <= 2 ? e.join(" and ") : `${e.length} rooms`, F = (e) => e < 60 ? `${e} min` : e % 60 ? `${Math.floor(e / 60)} h ${e % 60} min` : `${e / 60} h`;
function ee(e) {
	return e ? `Away until ${N(e)}` : "Away";
}
// src/Holiday.tsx
var I = (e) => String(e).padStart(2, "0"), te = (e) => `${e.getFullYear()}-${I(e.getMonth() + 1)}-${I(e.getDate())}T${I(e.getHours())}:${I(e.getMinutes())}`;
function L({ hasHeat: e, hasWater: t, frost: n, busy: r, onGo: i, onClose: a }) {
	let [o, s] = (0, c.useState)(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setDate(e.getDate() + 7), e.setHours(14, 0, 0, 0), te(e);
	}), [l, u] = (0, c.useState)(!1);
	v(!0, a), (0, c.useEffect)(() => {
		let e = (e) => e.key === "Escape" && a();
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [a]);
	let d = new Date(o), f = !l || !Number.isNaN(d.getTime()) && d.getTime() > Date.now() + 6e4, p = [e && `the heating and rooms hold frost protection (${n.toFixed(1)}°)`, t && "hot water is off"].filter(Boolean).join(", ").replace(/, ([^,]*)$/, " and $1");
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), a();
		},
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "sheet heat",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Away",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: "Away" }), /* @__PURE__ */ (0, b.jsxs)("span", {
						className: "muted",
						children: [
							"While you're away, ",
							p,
							". Then everything goes back to what it was doing."
						]
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: "How long"
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "sheet-lengths",
						children: [/* @__PURE__ */ (0, b.jsx)("button", {
							className: l ? "" : "on",
							onClick: () => u(!1),
							children: "Until I'm back"
						}), /* @__PURE__ */ (0, b.jsx)("button", {
							className: l ? "on" : "",
							onClick: () => u(!0),
							children: "Until a date"
						})]
					})]
				}),
				l && /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: "Back on"
					}), /* @__PURE__ */ (0, b.jsx)("input", {
						className: "sheet-time",
						type: "datetime-local",
						value: o,
						min: te(/* @__PURE__ */ new Date()),
						onChange: (e) => s(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "sheet-go",
					disabled: r || !f,
					onClick: () => i(l ? d : null),
					children: l ? f ? `Away until ${N(d)}` : "Pick a time in the future" : "Away until I'm back"
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "ghost sheet-cancel",
					onClick: a,
					children: "Cancel"
				})
			]
		})
	});
}
// src/Preheat.tsx
var ne = [
	60,
	90,
	120,
	180
];
function re({ getHass: e, device: t, info: n }) {
	let { busy: r, result: i, send: a } = k(e, t.entry_id, "heat");
	return /* @__PURE__ */ (0, b.jsx)(oe, {
		info: n,
		busy: r,
		result: i,
		send: (e, t) => a({
			type: "hive_local/preheat",
			...e
		}, t),
		stop: () => a({ type: "hive_local/cancel_boost" }, "Stopped")
	});
}
function ie({ getHass: e, room: t }) {
	let [n, r] = (0, c.useState)(!1), [i, a] = (0, c.useState)(null);
	if (!t.preheat) return null;
	let o = async (n, i) => {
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
				text: O(e)
			});
		} finally {
			r(!1);
		}
	};
	return /* @__PURE__ */ (0, b.jsx)(oe, {
		info: t.preheat,
		busy: n,
		result: i,
		send: o,
		stop: () => o({ stop: !0 }, "Stopped"),
		room: t
	});
}
function ae(e, t) {
	return e.enabled ? e.active_for ? `Pre-heating for ${e.active_for}` : t && t.mode !== "schedule" ? "Pre-heat waits for Schedule" : e.rate == null && e.rate_known === !1 ? "Pre-heat: working it out…" : e.rate == null ? `Pre-heat: learning (${e.warmups} of ${e.warmups_needed})` : e.schedule_known ? e.next?.skipped ? `Pre-heat skipped for ${e.next.at}` : e.next ? `Pre-heat starts ${e.next.start} for ${e.next.at}` : "Nothing to pre-heat yet" : "Pre-heat: reading the schedule…" : "Pre-heat is off";
}
function oe({ info: e, busy: t, result: n, send: r, stop: i, room: a }) {
	let [o, s] = (0, c.useState)(!1), l = !!e.active_for;
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsxs)("div", {
			className: `preheat-line ${l ? "on" : ""}`,
			children: [/* @__PURE__ */ (0, b.jsxs)("button", {
				type: "button",
				className: "preheat-open",
				onClick: () => s(!0),
				"aria-label": "Pre-heat settings",
				children: [
					/* @__PURE__ */ (0, b.jsx)(x, { name: "sun-clock" }),
					/* @__PURE__ */ (0, b.jsx)("span", {
						className: "preheat-text",
						children: ae(e, a)
					}),
					/* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-right" })
				]
			}), l ? /* @__PURE__ */ (0, b.jsxs)("button", {
				type: "button",
				className: "ghost preheat-stop",
				disabled: t,
				onClick: i,
				children: [/* @__PURE__ */ (0, b.jsx)("span", { className: "stop-square" }), " Stop"]
			}) : /* @__PURE__ */ (0, b.jsx)("button", {
				type: "button",
				role: "switch",
				"aria-checked": e.enabled,
				"aria-label": "Pre-heat",
				className: "preheat-switch",
				disabled: t,
				onClick: () => r({ enabled: !e.enabled }, e.enabled ? "Pre-heat off" : "Pre-heat on"),
				children: /* @__PURE__ */ (0, b.jsx)("span", {
					className: `hl-switch ${e.enabled ? "on" : ""}`,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, b.jsx)("span", {})
				})
			})]
		}),
		n?.kind === "error" && /* @__PURE__ */ (0, b.jsx)("div", {
			className: "status error",
			children: n.text
		}),
		o && /* @__PURE__ */ (0, b.jsx)(R, {
			info: e,
			busy: t,
			result: n,
			send: r,
			stop: i,
			room: a,
			onClose: () => s(!1)
		})
	] });
}
function R({ info: e, busy: t, result: n, send: r, stop: i, room: a, onClose: o }) {
	return v(!0, o), (0, c.useEffect)(() => {
		let e = (e) => e.key === "Escape" && o();
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [o]), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: o,
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "sheet heat",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Pre-heat",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "sheet-title",
					children: /* @__PURE__ */ (0, b.jsx)("h2", { children: "Pre-heat" })
				}),
				/* @__PURE__ */ (0, b.jsx)(se, {
					info: e,
					busy: t,
					result: n,
					send: r,
					room: a
				}),
				e.active_for && /* @__PURE__ */ (0, b.jsxs)("button", {
					className: "ghost",
					disabled: t,
					onClick: i,
					children: [/* @__PURE__ */ (0, b.jsx)("span", { className: "stop-square" }), " Stop pre-heating"]
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "ghost sheet-cancel",
					onClick: o,
					children: "Close"
				})
			]
		})
	});
}
function se({ info: e, busy: t, result: n, send: r, room: i }) {
	let a = i ? "this room" : "your home", o = [.../* @__PURE__ */ new Set([...ne, e.max_lead])].sort((e, t) => e - t), s, c = i && i.mode !== "schedule";
	return s = e.enabled ? e.active_for ? `Pre-heating now${e.setpoint == null ? "" : ` to ${e.setpoint}°`}, for ${e.active_for}.` : c ? "Only while the room is on Schedule (its valves' own schedule)." : e.rate == null && e.rate_known === !1 ? `Working out how fast ${a} warms up…` : e.rate == null ? `Still learning how fast ${a} warms up (${e.warmups} of ${e.warmups_needed} warm-ups seen).` : e.schedule_known ? e.next?.skipped ? `Not pre-heating for ${e.next.at}: it was stopped early. Turn pre-heat off and on to start it again.` : e.next ? `Next: starts ${e.next.start} to reach ${e.next.setpoint}° by ${e.next.at}.` : "Nothing to pre-heat for yet." : i ? "Reading the valves' schedule (open the schedule, or press a valve's dial to wake it)…" : "Reading the heating schedule…" : i ? "Warm the room up early, so it's there by the time its valves' schedule says." : "Start heating early, so it's warm by the time the schedule says.", /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "preheat-body",
		children: [
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted small preheat-explain",
				children: s
			}),
			/* @__PURE__ */ (0, b.jsxs)("button", {
				type: "button",
				role: "switch",
				"aria-checked": e.enabled,
				className: "preheat-row",
				disabled: t,
				onClick: () => r({ enabled: !e.enabled }, e.enabled ? "Pre-heat off" : "Pre-heat on"),
				children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Pre-heat" }), /* @__PURE__ */ (0, b.jsx)("span", {
					className: `hl-switch ${e.enabled ? "on" : ""}`,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, b.jsx)("span", {})
				})]
			}),
			e.enabled && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "sheet-field",
				children: [/* @__PURE__ */ (0, b.jsxs)("span", {
					className: "sheet-label",
					children: [
						"Start at most",
						" ",
						e.rate == null ? "before the scheduled time" : `· ${i ? "this room" : "your home"} warms about ${e.rate.toFixed(1)}° an hour`
					]
				}), /* @__PURE__ */ (0, b.jsx)("div", {
					className: "sheet-lengths",
					role: "radiogroup",
					"aria-label": "Start at most",
					children: o.map((n) => /* @__PURE__ */ (0, b.jsx)("button", {
						role: "radio",
						"aria-checked": e.max_lead === n,
						className: e.max_lead === n ? "on" : "",
						disabled: t,
						onClick: () => r({ max_lead: n }, "Saved"),
						children: n % 60 ? `${n / 60} h`.replace(".5 h", "½ h") : `${n / 60} h`
					}, n))
				})]
			}),
			n?.kind === "error" && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: n.text
			})
		]
	});
}
// src/Overview.tsx
var ce = [
	30,
	60,
	120,
	180
];
function le({ getHass: e, devices: t, status: n, limits: r, onOpenDevice: i, onOpenRoom: a }) {
	let [o, s] = (0, c.useState)([]), [l, u] = (0, c.useState)("all");
	(0, c.useEffect)(() => {
		let t = e().connection.subscribeMessage((e) => s(e.rooms), { type: "hive_local/rooms/subscribe" });
		return () => {
			t.then((e) => e()).catch(() => {});
		};
	}, [e]);
	let d = t.flatMap((e) => e.channels.map((t) => ({
		d: e,
		c: t,
		s: n[e.entry_id]?.[t]?.status ?? null
	}))), f = t.length > 1, p = [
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
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "home",
		children: t.length > 0 && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
			/* @__PURE__ */ (0, b.jsx)("h3", {
				className: "home-section",
				children: "Quick actions"
			}),
			/* @__PURE__ */ (0, b.jsx)(ue, {
				getHass: e,
				devices: t,
				status: n,
				limits: r
			}),
			/* @__PURE__ */ (0, b.jsx)("h3", {
				className: "home-section",
				children: "Your devices"
			}),
			p.length > 2 && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "pills",
				role: "tablist",
				"aria-label": "Show",
				children: p.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
					role: "tab",
					"aria-selected": l === e.id,
					className: `pill ${l === e.id ? "on" : ""}`,
					onClick: () => u(e.id),
					children: [
						e.icon && /* @__PURE__ */ (0, b.jsx)(x, { name: e.icon }),
						" ",
						e.label
					]
				}, e.id))
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "device-grid",
				children: [d.filter(({ c: e }) => l === "all" || l === e).map(({ d: t, c: a }) => /* @__PURE__ */ (0, b.jsx)(ge, {
					getHass: e,
					device: t,
					channel: a,
					info: n[t.entry_id]?.[a],
					showDevice: f,
					limits: r,
					onOpen: () => i(t.entry_id, a)
				}, `${t.entry_id}-${a}`)), (l === "all" || l === "heat") && o.map((i) => {
					let o = n[i.receiver ?? t[0]?.entry_id ?? ""]?.heat;
					return /* @__PURE__ */ (0, b.jsx)(he, {
						getHass: e,
						room: i,
						showReceiver: f,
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
function ue({ getHass: e, devices: t, status: n, limits: r }) {
	let [i, a] = (0, c.useState)(null), [o, s] = (0, c.useState)(null), [l, u] = (0, c.useState)(!1), d = t.length > 1, f = async (t, n, r) => {
		a(t);
		try {
			for (let t of n) await e().callWS(t);
			return s({
				ok: !0,
				text: r
			}), !0;
		} catch (e) {
			return s({
				ok: !1,
				text: O(e)
			}), !1;
		} finally {
			a(null);
		}
	}, p = [], m = t.flatMap((e) => e.channels.map((t) => ({
		d: e,
		c: t,
		info: n[e.entry_id]?.[t]
	}))), h = m.map(({ info: e }) => e?.holiday).find((e) => e), g = m.find(({ c: e }) => e === "heat")?.info;
	h ? p.push({
		id: "holiday-end",
		label: h.until ? `I'm back · away until ${N(h.until)}` : "I'm back",
		icon: "home-import-outline",
		kind: "neutral",
		msgs: [{ type: "hive_local/holiday/cancel" }],
		done: "Welcome back: everything's back to what it was doing"
	}) : p.push({
		id: "holiday",
		label: "Away",
		icon: "bag-suitcase",
		kind: "neutral",
		msgs: [],
		done: "",
		open: () => u(!0)
	});
	for (let e of t) for (let t of e.channels) {
		let r = n[e.entry_id]?.[t];
		if (r?.status?.mode === "boost" && !r?.holiday?.holding) continue;
		let i = F(r?.boost_minutes ?? 30), a = t === "water" ? "hot water" : "heating";
		p.push({
			id: `boost-${e.entry_id}-${t}`,
			label: `Boost ${a} · ${i}${d ? ` (${e.name})` : ""}`,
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
	let _ = t.flatMap((e) => e.channels.filter((t) => {
		let r = n[e.entry_id]?.[t], i = r?.status?.mode;
		return i && i !== "schedule" && !r?.holiday && !r?.demand?.active;
	}).map((t) => ({
		d: e,
		c: t
	})));
	return _.length && p.push({
		id: "schedule",
		label: "Everything back to schedule",
		icon: "calendar-clock",
		kind: "neutral",
		msgs: _.map(({ d: e, c: t }) => n[e.entry_id]?.[t]?.status?.mode === "boost" ? {
			type: "hive_local/cancel_boost",
			entry_id: e.entry_id,
			channel: t
		} : {
			type: "hive_local/mode",
			entry_id: e.entry_id,
			channel: t,
			mode: "schedule"
		}),
		done: "Back on the schedule"
	}), /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsx)("div", {
			className: "quick",
			children: p.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
				className: `quick-action ${e.kind}`,
				disabled: i != null,
				onClick: () => e.open ? e.open() : f(e.id, e.msgs, e.done),
				children: [/* @__PURE__ */ (0, b.jsx)("span", {
					className: "quick-icon",
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: i === e.id ? "timer-sand" : e.icon })
				}), /* @__PURE__ */ (0, b.jsx)("span", {
					className: "quick-label",
					children: e.label
				})]
			}, e.id))
		}),
		o && /* @__PURE__ */ (0, b.jsx)("div", {
			className: `status ${o.ok ? "ok" : "error"}`,
			children: o.text
		}),
		l && /* @__PURE__ */ (0, b.jsx)(L, {
			hasHeat: m.some(({ c: e }) => e === "heat"),
			hasWater: m.some(({ c: e }) => e === "water"),
			frost: g?.frost_temperature ?? 12,
			busy: i != null,
			onGo: (e) => f("holiday", [{
				type: "hive_local/holiday/set",
				...e ? { until: e.toISOString() } : {}
			}], e ? `Away until ${N(e)}` : "Away until you're back").then((e) => e && u(!1)),
			onClose: () => u(!1)
		})
	] });
}
function de(e, t, n) {
	if (e == null || t == null || !n || n <= 0 || e >= t) return null;
	let r = Math.max(5, Math.round((t - e) / n * 12) * 5);
	return r > 180 ? null : `about ${F(r)}`;
}
function fe({ head: e, value: t, degrees: n = !0, status: r, icon: i, hot: a = !1 }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: `hero-top ${a ? "hot" : ""}`,
		children: [e, /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "hero-center",
			children: [/* @__PURE__ */ (0, b.jsxs)("span", {
				className: "hero-big",
				children: [t, n && /* @__PURE__ */ (0, b.jsx)("span", { children: "°" })]
			}), /* @__PURE__ */ (0, b.jsxs)("span", {
				className: "hero-status",
				children: [i && /* @__PURE__ */ (0, b.jsx)(x, { name: i }), r]
			})]
		})]
	});
}
function pe({ label: e, value: t, disabled: n, pending: r, onStep: i }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: `hero-target ${n ? "off" : ""}`,
		children: [/* @__PURE__ */ (0, b.jsx)("span", {
			className: "hero-target-label",
			children: e
		}), /* @__PURE__ */ (0, b.jsxs)("span", {
			className: "hero-tg",
			children: [
				/* @__PURE__ */ (0, b.jsx)("button", {
					type: "button",
					className: "hero-pm",
					disabled: n,
					onClick: () => i(-.5),
					"aria-label": "Lower the target",
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "minus" })
				}),
				/* @__PURE__ */ (0, b.jsx)("b", {
					className: r ? "pending" : "",
					children: t
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					type: "button",
					className: "hero-pm",
					disabled: n,
					onClick: () => i(.5),
					"aria-label": "Raise the target",
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
				})
			]
		})]
	});
}
var me = [
	30,
	60,
	120,
	180
];
function he({ getHass: e, room: t, showReceiver: n, limits: r, defaultMinutes: i, defaultTemp: a, onOpen: o, page: s, head: l, control: u }) {
	let [d, f] = (0, c.useState)(!1), [p, m] = (0, c.useState)(!1), [h, g] = (0, c.useState)(""), _ = async (n) => {
		m(!0);
		try {
			await e().callWS({
				room_id: t.id,
				...n
			}), g(""), f(!1);
		} catch (e) {
			g(O(e));
		} finally {
			m(!1);
		}
	}, v = t.boost ?? null, y = v ? `${v.temperature}°` : t.target == null ? t.target_range ? `${t.target_range[0]}–${t.target_range[1]}°` : null : `${t.target}°`, S = v ? `Boost · ${F(v.remaining)} left` : t.preheat?.active_for ? `Pre-heating for ${t.preheat.active_for}` : `${t.valves.length} valve${t.valves.length === 1 ? "" : "s"}`, C = (e) => Math.min(r?.heat_max ?? 32, Math.max(5, Math.round(e * 2) / 2)), w = Math.min(360, Math.max(15, i)), T = [.../* @__PURE__ */ new Set([...me, w])].sort((e, t) => e - t), E = /* @__PURE__ */ (0, b.jsxs)("button", {
		className: `device-action ${v ? "boosting" : ""}`,
		disabled: p,
		onClick: (e) => {
			e.stopPropagation(), f(!0);
		},
		children: [
			/* @__PURE__ */ (0, b.jsx)(x, { name: "rocket-launch" }),
			" ",
			v ? "Boosting" : "Boost"
		]
	}), D = d && /* @__PURE__ */ (0, b.jsx)(_e, {
		title: v ? "Boosting" : "Boost",
		subtitle: t.name,
		water: !1,
		boosting: !!v,
		preheatFor: null,
		remaining: v?.remaining ?? null,
		boostTarget: v?.temperature ?? null,
		defaultMinutes: w,
		defaultTemp: C(a),
		durations: T,
		clampTemp: C,
		busy: p,
		onBoost: (e, t) => _({
			type: "hive_local/rooms/boost",
			minutes: e,
			temperature: t
		}),
		onStop: () => _({ type: "hive_local/rooms/cancel_boost" }),
		onClose: () => f(!1)
	});
	if (s) {
		let [e, n, r] = v ? [
			"rocket-launch",
			`Boosting to ${v.temperature}°`,
			!0
		] : t.away ? [
			"bag-suitcase",
			`Away, ${t.frost ?? 12}°`,
			!1
		] : t.preheat?.active_for ? [
			"sun-clock",
			`Pre-heating to ${y}`,
			!0
		] : t.heating ? [
			"fire",
			[`Heating to ${y}`, de(t.current_temperature, t.target, t.preheat?.rate)].filter(Boolean).join(" · "),
			!0
		] : [
			void 0,
			y ? `Target ${y}` : "No target",
			!1
		];
		return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(fe, {
			head: l,
			value: t.current_temperature == null ? "–" : t.current_temperature.toFixed(1),
			status: n,
			icon: e,
			hot: r
		}), /* @__PURE__ */ (0, b.jsxs)("section", {
			className: `card hero hero-over room-hero ${t.heating ? "heating" : "idle"}`,
			children: [
				u?.(E),
				h && /* @__PURE__ */ (0, b.jsx)("div", {
					className: "status error",
					children: h
				}),
				D
			]
		})] });
	}
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: `card device room-device ${t.heating ? "heating" : "idle"}`,
		"data-back": `room:${t.id}`,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "device-head",
				role: "button",
				tabIndex: 0,
				onClick: o,
				onKeyDown: (e) => e.key === "Enter" && o?.(),
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "device-row",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: "device-icon room",
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "home-thermometer-outline" })
						}),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "device-name",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: t.name }), /* @__PURE__ */ (0, b.jsxs)("span", {
								className: "muted small",
								children: [n && t.receiver_name ? `${t.receiver_name} · ${S}` : S, t.battery_low ? /* @__PURE__ */ (0, b.jsxs)("span", {
									className: "warn",
									children: [
										" · battery ",
										t.lowest_battery,
										"%"
									]
								}) : t.unavailable.length ? /* @__PURE__ */ (0, b.jsxs)("span", {
									className: "warn",
									children: [
										" · ",
										t.unavailable.length,
										" not responding"
									]
								}) : null]
							})]
						}),
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: "device-status",
							children: t.away && !v ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
								"Away ",
								/* @__PURE__ */ (0, b.jsxs)("b", { children: [t.frost ?? 12, "°"] }),
								" ",
								/* @__PURE__ */ (0, b.jsx)(x, {
									name: "bag-suitcase",
									className: "status-icon away"
								})
							] }) : t.heating ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
								"Heating to ",
								/* @__PURE__ */ (0, b.jsx)("b", { children: y }),
								" ",
								/* @__PURE__ */ (0, b.jsx)(x, {
									name: "fire",
									className: "status-icon heat"
								})
							] }) : y ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: ["Target ", /* @__PURE__ */ (0, b.jsx)("b", { children: y })] }) : "No target"
						})
					]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "device-row",
					children: [/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "device-big",
						children: [
							t.current_temperature == null ? "–" : t.current_temperature.toFixed(1),
							/* @__PURE__ */ (0, b.jsx)("span", { children: "°" }),
							/* @__PURE__ */ (0, b.jsx)("small", { children: t.temperature_source === "sensor" ? "Actual" : "Valves" })
						]
					}), E]
				})]
			}),
			h && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: h
			}),
			D
		]
	});
}
function ge({ getHass: e, device: t, channel: n, info: r, showDevice: i, limits: a, onOpen: o, page: s = !1, head: l }) {
	let u = n === "water", d = r?.status ?? null, { busy: f, result: p, send: m } = k(e, t.entry_id, n), h = !!d && d.mode !== "off" && d.heating, g = !d || d.mode === "off" ? "off" : h ? "heating" : "idle", _ = !u && d?.setpoint != null && d.setpoint <= 1, v = u || d?.setpoint == null ? null : _ ? r?.frost_temperature ?? null : d.setpoint, y = [
		{
			id: "schedule",
			label: "Schedule"
		},
		{
			id: "manual",
			label: u ? "Always on" : "Manual"
		},
		{
			id: "off",
			label: "Off"
		}
	], S = r?.boost_minutes ?? 30, C = r?.boost_temperature ?? 21, [w, E] = (0, c.useState)(!1), D = a?.boost_min_temp ?? 5, O = a?.heat_max ?? 32, A = (e) => Math.min(O, Math.max(D, Math.round(e * 2) / 2)), j = [.../* @__PURE__ */ new Set([...ce, S])].filter((e) => e <= (a?.boost_max_minutes ?? 360)).sort((e, t) => e - t), [M, N] = (0, c.useState)(null), I = (0, c.useRef)();
	(0, c.useEffect)(() => () => window.clearTimeout(I.current), []), (0, c.useEffect)(() => N(null), [d?.setpoint, d?.mode]);
	let te = !u && !!d && d.mode !== "off", L = (e) => {
		let t = A((M ?? v ?? 20) + e);
		N(t), window.clearTimeout(I.current), I.current = window.setTimeout(() => {
			m({
				type: "hive_local/target",
				temperature: t
			}, `Set to ${t}°`).then(() => window.setTimeout(() => N(null), 8e3));
		}, 1200);
	}, ne = M ?? v, ie = (e, t) => m({
		type: "hive_local/boost",
		minutes: e,
		...u ? {} : { temperature: t }
	}, `Boosting for ${F(e)}`).then(() => E(!1)), ae = !!r?.holiday?.holding, oe = d ? ae ? "Away at" : d.mode === "boost" ? "Boost to" : _ && M == null ? "Frost" : d.mode === "manual" ? "Hold at" : "Target" : "", R = d?.mode === "boost" && !ae, se = R ? r?.preheat?.active_for ?? null : null, le = se != null, ue = R && !le && r?.demand?.active ? P(r.demand.rooms) : null, me = "Waiting for the receiver…";
	d && (me = d.mode === "off" ? "Off" : R ? u ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: ["Boosting ", /* @__PURE__ */ (0, b.jsx)(x, {
		name: "rocket-launch",
		className: "status-icon"
	})] }) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		"Boosting to ",
		/* @__PURE__ */ (0, b.jsxs)("b", { children: [d.setpoint, "°"] }),
		" ",
		/* @__PURE__ */ (0, b.jsx)(x, {
			name: "rocket-launch",
			className: "status-icon"
		})
	] }) : u ? h ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: ["Heating water ", /* @__PURE__ */ (0, b.jsx)(x, {
		name: "water",
		className: "status-icon"
	})] }) : "Not heating now" : h ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		"Heating to ",
		/* @__PURE__ */ (0, b.jsxs)("b", { children: [v, "°"] }),
		" ",
		/* @__PURE__ */ (0, b.jsx)(x, {
			name: "fire",
			className: "status-icon"
		})
	] }) : _ ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: ["Frost protection ", /* @__PURE__ */ (0, b.jsxs)("b", { children: [v, "°"] })] }) : v == null ? "Idle" : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		"Target ",
		/* @__PURE__ */ (0, b.jsxs)("b", { children: [v, "°"] }),
		" ",
		/* @__PURE__ */ (0, b.jsx)(x, {
			name: "check-circle-outline",
			className: "status-icon done"
		})
	] })), d && le && (me = /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		"Pre-heating to ",
		/* @__PURE__ */ (0, b.jsxs)("b", { children: [d.setpoint, "°"] }),
		" ",
		/* @__PURE__ */ (0, b.jsx)(x, {
			name: "sun-clock",
			className: "status-icon"
		})
	] })), d && ue && (me = /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: ["Heating for rooms ", /* @__PURE__ */ (0, b.jsx)(x, {
		name: "home-thermometer-outline",
		className: "status-icon"
	})] }));
	let he = r?.holiday ?? null, ge = he ? ee(he.until) : null;
	d && he && !R && !h && (me = u ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: ["Off while away ", /* @__PURE__ */ (0, b.jsx)(x, {
		name: "bag-suitcase",
		className: "status-icon away"
	})] }) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		"Away ",
		/* @__PURE__ */ (0, b.jsxs)("b", { children: [d.setpoint, "°"] }),
		" ",
		/* @__PURE__ */ (0, b.jsx)(x, {
			name: "bag-suitcase",
			className: "status-icon away"
		})
	] }));
	let ve = d ? ge && !R ? ge : le ? `Pre-heating for ${r?.preheat?.active_for}` : ue ? `Heating for ${ue}` : d.mode === "boost" ? d.boost_remaining == null ? "Boost" : `Boost · ${F(d.boost_remaining)} left` : d.mode === "schedule" ? "On schedule" : y.find((e) => e.id === d.mode)?.label : "", ye = /* @__PURE__ */ (0, b.jsxs)("button", {
		className: `device-action ${R ? "boosting" : ""}`,
		disabled: f || !d,
		onClick: (e) => {
			e.stopPropagation(), E(!0);
		},
		children: [
			/* @__PURE__ */ (0, b.jsx)(x, { name: le ? "sun-clock" : ue ? "home-thermometer-outline" : "rocket-launch" }),
			" ",
			le ? "Pre-heating" : ue ? "For rooms" : R ? "Boosting" : "Boost"
		]
	}), be = he && /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "holiday-row",
		children: [
			/* @__PURE__ */ (0, b.jsx)(x, { name: "bag-suitcase" }),
			/* @__PURE__ */ (0, b.jsxs)("span", {
				className: "holiday-text",
				children: [
					he.until ? ge : "Away until you're back",
					", then back to ",
					he.restore_mode === "schedule" ? "the schedule" : y.find((e) => e.id === he.restore_mode)?.label.toLowerCase()
				]
			}),
			/* @__PURE__ */ (0, b.jsx)("button", {
				className: "ghost",
				disabled: f,
				onClick: () => m({ type: "hive_local/holiday/cancel" }, "Holiday ended"),
				children: "End"
			})
		]
	}), xe = /* @__PURE__ */ (0, b.jsx)("div", {
		className: "segmented full",
		children: y.map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
			className: d?.mode === e.id || (le || ue) && e.id === "schedule" ? "on" : "",
			disabled: f || !d,
			onClick: () => m({
				type: "hive_local/mode",
				mode: e.id
			}, e.id === "schedule" ? "Following the schedule" : e.label),
			children: e.label
		}, e.id))
	}), Se = w && /* @__PURE__ */ (0, b.jsx)(_e, {
		title: le ? "Pre-heating" : ue ? "Heating for rooms" : R ? "Boosting" : "Boost",
		subtitle: i ? `${t.name} · ${T[n]}` : T[n],
		water: u,
		boosting: R,
		preheatFor: se,
		demandFor: ue,
		remaining: d?.boost_remaining ?? null,
		boostTarget: R ? d?.setpoint ?? null : null,
		defaultMinutes: S,
		defaultTemp: C,
		durations: j,
		clampTemp: A,
		busy: f,
		onBoost: ie,
		onStop: () => m({ type: "hive_local/cancel_boost" }, ue ? "Back to the schedule" : "Boost cancelled").then(() => E(!1)),
		onClose: () => E(!1)
	});
	if (s) {
		let [i, a, o] = d ? d.mode === "off" ? [
			void 0,
			u ? "Off" : "Heating off",
			!1
		] : he && !R && !h ? [
			"bag-suitcase",
			u ? "Off while away" : `Away, ${d.setpoint}°`,
			!1
		] : le ? [
			"sun-clock",
			`Pre-heating to ${d.setpoint}°`,
			!0
		] : ue ? [
			"home-thermometer-outline",
			`Heating for ${ue}`,
			!0
		] : R ? [
			"rocket-launch",
			u ? "Boosting" : `Boosting to ${d.setpoint}°`,
			!0
		] : u ? h ? [
			"water",
			"Heating water",
			!0
		] : [
			void 0,
			"Not heating now",
			!1
		] : h ? [
			"fire",
			[`Heating to ${v}°`, de(d.current_temperature, v, r?.preheat?.rate)].filter(Boolean).join(" · "),
			!0
		] : _ ? [
			"snowflake",
			`Frost protection, ${v}°`,
			!1
		] : [
			void 0,
			v == null ? "Idle" : `Target ${v}°`,
			!1
		] : [
			void 0,
			"Waiting for the receiver…",
			!1
		], s = u ? d ? d.mode === "off" ? "Off" : h ? "On" : "Idle" : "–" : d?.current_temperature == null ? "–" : d.current_temperature.toFixed(1);
		return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(fe, {
			head: l,
			value: s,
			degrees: !u,
			status: a,
			icon: i,
			hot: o
		}), /* @__PURE__ */ (0, b.jsxs)("section", {
			className: `card hero hero-over ${n} ${g}`,
			children: [
				!u && /* @__PURE__ */ (0, b.jsx)(pe, {
					label: oe || "Target",
					value: ne != null && d?.mode !== "off" ? `${ne.toFixed(1)}°` : "–",
					disabled: !te,
					pending: M != null,
					onStep: L
				}),
				be,
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "hero-modes",
					children: [xe, ye]
				}),
				n === "heat" && r?.preheat && (d?.mode === "schedule" || r.preheat.active_for) && /* @__PURE__ */ (0, b.jsx)(re, {
					getHass: e,
					device: t,
					info: r.preheat
				}),
				p?.kind === "error" && /* @__PURE__ */ (0, b.jsx)("div", {
					className: "status error",
					children: p.text
				}),
				Se
			]
		})] });
	}
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: `card device ${n} ${g}`,
		"data-back": `${t.entry_id}:${n}`,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "device-head",
				role: "button",
				tabIndex: 0,
				onClick: o,
				onKeyDown: (e) => e.key === "Enter" && e.target === e.currentTarget && o?.(),
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "device-row",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: `device-icon ${n}`,
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: u ? "water-boiler" : "radiator" })
						}),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "device-name",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: T[n] }), /* @__PURE__ */ (0, b.jsx)("span", {
								className: "muted small",
								children: i ? `${t.name} · ${ve}` : ve
							})]
						}),
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: "device-status",
							children: me
						})
					]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "device-row",
					children: [/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "device-big",
						children: [
							u ? d ? d.mode === "off" ? "Off" : h ? "On" : "Idle" : "–" : d?.current_temperature == null ? "–" : d.current_temperature.toFixed(1),
							!u && /* @__PURE__ */ (0, b.jsx)("span", { children: "°" }),
							/* @__PURE__ */ (0, b.jsx)("small", { children: u ? "Now" : "Actual" })
						]
					}), ye]
				})]
			}),
			p?.kind === "error" && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: p.text
			}),
			Se
		]
	});
}
function _e({ title: e, subtitle: t, water: n, boosting: r, preheatFor: i, demandFor: a, remaining: o, boostTarget: s, defaultMinutes: l, defaultTemp: u, durations: d, clampTemp: f, busy: p, onBoost: m, onStop: h, onClose: g }) {
	let [_, y] = (0, c.useState)(l), [S, C] = (0, c.useState)(u);
	return v(!0, g), (0, c.useEffect)(() => {
		let e = (e) => e.key === "Escape" && g();
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [g]), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), g();
		},
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: `sheet ${n ? "water" : "heat"}`,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `${e} ${t}`,
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: e }), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted",
						children: t
					})]
				}),
				r ? /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-live",
					children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "clock-outline" }), /* @__PURE__ */ (0, b.jsx)("span", { children: i ? `Warming up${s == null ? "" : ` to ${s}°`} for ${i}, when your schedule changes` : a ? `Heating for ${a} until warm, then back to your schedule` : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [o == null ? "Boosting" : `${F(o)} left`, !n && s != null ? ` · to ${s}°` : ""] }) })]
				}) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [!n && /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: "Temperature"
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "sheet-temp",
						children: [
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "round sheet-step",
								onClick: () => C(f(S - .5)),
								"aria-label": "Lower",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "minus" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("span", {
								className: "sheet-temp-value",
								children: [S.toFixed(1), "°"]
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "round sheet-step",
								onClick: () => C(f(S + .5)),
								"aria-label": "Raise",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: "How long"
					}), /* @__PURE__ */ (0, b.jsx)("div", {
						className: "sheet-lengths",
						role: "radiogroup",
						"aria-label": "How long",
						children: d.map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
							role: "radio",
							"aria-checked": e === _,
							className: e === _ ? "on" : "",
							onClick: () => y(e),
							children: F(e)
						}, e))
					})]
				})] }),
				r ? /* @__PURE__ */ (0, b.jsxs)("button", {
					className: "sheet-go stop",
					disabled: p,
					onClick: h,
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", { className: "stop-square" }),
						" ",
						i ? "Stop pre-heating" : a ? "Stop for now" : "Stop boost"
					]
				}) : /* @__PURE__ */ (0, b.jsx)("button", {
					className: "sheet-go",
					disabled: p,
					onClick: () => m(_, S),
					children: n ? `Boost hot water for ${F(_)}` : `Boost to ${S.toFixed(1)}° for ${F(_)}`
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "ghost sheet-cancel",
					onClick: g,
					children: "Cancel"
				})
			]
		})
	});
}
// src/ScheduleLibrary.tsx
var ve = (e) => e[0].toUpperCase() + e.slice(1, 3), ye = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit"
}), be = new Intl.DateTimeFormat(void 0, {
	weekday: "short",
	day: "numeric",
	month: "short"
});
function xe(e) {
	let t = /* @__PURE__ */ new Date(e * 1e3), n = Math.round((Se(/* @__PURE__ */ new Date()) - Se(t)) / 864e5);
	return `${n === 0 ? "Today" : n === 1 ? "Yesterday" : be.format(t)}, ${ye.format(t)}`;
}
var Se = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function Ce(e, t) {
	return w.filter((n) => t[n]?.length && JSON.stringify(t[n]) !== JSON.stringify(e[n]));
}
function we(e) {
	return e.length ? e.length === 7 ? "Different every day" : `Different on ${e.map(ve).join(", ")}` : "Same as now";
}
function Te(e, t) {
	let [n, r] = (0, c.useState)(null), [i, a] = (0, c.useState)(null);
	return (0, c.useEffect)(() => {
		e().callWS({
			type: "hive_local/schedules",
			...t
		}).then(r, (e) => a(O(e)));
	}, [e, JSON.stringify(t)]), {
		library: n,
		setLibrary: r,
		error: i,
		setError: a
	};
}
function Ee({ title: e, intro: t, onClose: n, children: r }) {
	return v(!0, n), (0, c.useEffect)(() => {
		let e = (e) => e.key === "Escape" && n();
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [n]), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), n();
		},
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "sheet heat lib-sheet",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": e,
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: e }), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: t
					})]
				}),
				r,
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "ghost sheet-cancel",
					onClick: n,
					children: "Close"
				})
			]
		})
	});
}
function De({ getHass: e, which: t, noun: n, current: r, onRestore: i, onClose: a }) {
	let { library: o, error: s } = Te(e, t), c = o?.versions ?? [];
	return /* @__PURE__ */ (0, b.jsxs)(Ee, {
		title: "Earlier versions",
		intro: `Every read and save is kept here, the last 20. Restoring one shows it as unsaved changes, so you can check it before saving it to the ${n}.`,
		onClose: a,
		children: [
			s && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: s
			}),
			o && !c.length && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted lib-empty",
				children: "Nothing yet: each read and save adds one."
			}),
			c.length > 0 && /* @__PURE__ */ (0, b.jsx)("ul", {
				className: "lib-list",
				children: c.map((e, t) => {
					let n = Ce(r, e.schedule), a = xe(e.at), o = w.filter((t) => !e.schedule[t]?.length).length;
					return /* @__PURE__ */ (0, b.jsxs)("li", {
						className: "lib-row",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "lib-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: e.source === "write" ? "upload" : "download" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("span", {
								className: "lib-text",
								children: [/* @__PURE__ */ (0, b.jsxs)("span", {
									className: "lib-name",
									children: [a, t === 0 && /* @__PURE__ */ (0, b.jsx)("span", {
										className: "lib-chip",
										children: "Latest"
									})]
								}), /* @__PURE__ */ (0, b.jsxs)("span", {
									className: "muted small",
									children: [
										e.source === "write" ? "Saved" : "Read",
										o ? ` · ${7 - o} of 7 days` : "",
										" · ",
										we(n)
									]
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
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
function Oe({ getHass: e, which: t, current: n, onApply: r, onClose: i }) {
	let { library: a, setLibrary: o, error: s, setError: l } = Te(e, t), [u, d] = (0, c.useState)(""), [f, p] = (0, c.useState)(!1), [m, h] = (0, c.useState)(null), [g, _] = (0, c.useState)(null), v = a?.profiles ?? [], y = !w.some((e) => n[e]?.length), S = async (n) => {
		p(!0), l(null);
		try {
			let r = await e().callWS({
				...n,
				...t
			});
			return o(r), r;
		} catch (e) {
			return l(O(e)), null;
		} finally {
			p(!1);
		}
	}, C = async () => {
		let e = await S({
			type: "hive_local/schedules/profile/save",
			name: u,
			schedule: n
		});
		e && (h(`${e.replaced ? "Replaced" : "Saved"} ${u.trim()}.`), d(""));
	};
	return /* @__PURE__ */ (0, b.jsxs)(Ee, {
		title: "Profiles",
		intro: "Weeks you switch between, like Winter or Working from home. Applying one shows it as unsaved changes; saving writes only the days that differ.",
		onClose: i,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("form", {
				className: "lib-save",
				onSubmit: (e) => {
					e.preventDefault(), C();
				},
				children: [
					/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: "Save the schedule shown now as"
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "lib-save-row",
						children: [/* @__PURE__ */ (0, b.jsx)("input", {
							type: "text",
							value: u,
							maxLength: 40,
							placeholder: "A name, like Winter",
							onChange: (e) => {
								d(e.target.value), h(null);
							},
							"aria-label": "Profile name"
						}), /* @__PURE__ */ (0, b.jsx)("button", {
							type: "submit",
							className: "primary",
							disabled: f || y || !u.trim(),
							children: "Save"
						})]
					}),
					v.some((e) => e.name.toLowerCase() === u.trim().toLowerCase()) && /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: "This replaces the profile of the same name."
					})
				]
			}),
			s && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: s
			}),
			m && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status ok",
				children: m
			}),
			a && !v.length && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted lib-empty",
				children: "No profiles yet."
			}),
			v.length > 0 && /* @__PURE__ */ (0, b.jsx)("ul", {
				className: "lib-list",
				children: v.map((e) => {
					let t = Ce(n, e.schedule);
					return /* @__PURE__ */ (0, b.jsxs)("li", {
						className: "lib-row",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "lib-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "bookmark-outline" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("span", {
								className: "lib-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", {
									className: "lib-name",
									children: e.name
								}), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: we(t)
								})]
							}),
							g === e.name ? /* @__PURE__ */ (0, b.jsx)("button", {
								className: "danger",
								onClick: () => {
									_(null), S({
										type: "hive_local/schedules/profile/delete",
										name: e.name
									});
								},
								disabled: f,
								children: "Delete"
							}) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("button", {
								className: "round ghost",
								"aria-label": `Delete ${e.name}`,
								onClick: () => _(e.name),
								disabled: f,
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "delete-outline" })
							}), /* @__PURE__ */ (0, b.jsx)("button", {
								onClick: () => r(e),
								disabled: !t.length,
								children: "Apply"
							})] })
						]
					}, e.name);
				})
			})
		]
	});
}
// src/ScheduleEditor.tsx
var ke = [
	"monday",
	"tuesday",
	"wednesday",
	"thursday",
	"friday"
], Ae = ["saturday", "sunday"], je = (e) => e[0].toUpperCase() + e.slice(1, 3), Me = (e) => {
	let [t, n] = e.split(":").map(Number);
	return t * 60 + n;
};
function Ne({ getHass: e, device: t, channel: n, limits: r, mode: i, preheatFor: a, demandFor: o, source: s }) {
	let [l, u] = (0, c.useState)({}), [d, f] = (0, c.useState)({}), [p, m] = (0, c.useState)("monday"), [h, g] = (0, c.useState)({ kind: "idle" }), [_, v] = (0, c.useState)(!1), y = t?.entry_id, S = n === "water", C = JSON.stringify(l) !== JSON.stringify(d), T = s?.noun ?? "receiver", E = (0, c.useCallback)(async () => {
		g({
			kind: "busy",
			text: `Reading from the ${T}…`
		}), v(!0), s?.onReading?.(!0);
		try {
			let t = s ? await s.read() : await e().callWS({
				type: "hive_local/get",
				entry_id: y,
				channel: n
			}), r = t.rewrite ?? [], i = r.length ? Object.fromEntries(Object.entries(t.schedule).filter(([e]) => !r.includes(e))) : t.schedule;
			r.length && !t.note && (t.note = `${r.map(je).join(", ")} ${r.length === 1 ? "was" : "were"} written by an older Hive Local in a way the receiver doesn't take as off, so the water may come on in an off slot. Save to write ${r.length === 1 ? "it" : "them"} again.`), u(t.edited ?? t.schedule), f(t.edited ? t.schedule : i);
			let a = Object.keys(t.schedule).length;
			g(t.complete && t.note ? {
				kind: "ok",
				text: t.note
			} : t.complete ? {
				kind: "ok",
				text: `Schedule read from the ${T}`
			} : a ? {
				kind: "error",
				text: `Only got ${a}/7 days — try reading again`
			} : {
				kind: "error",
				text: s ? `No reply from the ${T}. They sleep between check-ins: press a valve's dial to wake it and try again.` : "No reply. On Zigbee2MQTT, check the receiver's friendly name; on ZHA, check the receiver is online."
			});
		} catch (e) {
			g({
				kind: "error",
				text: O(e)
			});
		} finally {
			v(!1), s?.onReading?.(!1);
		}
	}, [
		y,
		n,
		e,
		T
	]);
	(0, c.useEffect)(() => {
		E();
	}, [E]), (0, c.useEffect)(() => {
		if (h.kind !== "ok") return;
		let e = setTimeout(() => g({ kind: "idle" }), 4e3);
		return () => clearTimeout(e);
	}, [h]);
	let D = async () => {
		let t = Object.fromEntries(w.filter((e) => JSON.stringify(l[e]) !== JSON.stringify(d[e]) && l[e]?.length).map((e) => [e, l[e]]));
		if (Object.keys(t).length) {
			g({
				kind: "busy",
				text: `Writing to the ${T}…`
			});
			try {
				let r = s ? await s.write(t) : await e().callWS({
					type: "hive_local/set",
					entry_id: y,
					channel: n,
					schedule: t
				}), i = {
					...l,
					...r.schedule
				};
				u(i), f(i);
				let a = Object.keys(r.schedule).map((e) => e[0].toUpperCase() + e.slice(1, 3));
				g({
					kind: r.error ? "error" : "ok",
					text: r.note ?? `Wrote ${a.join(", ")}. Read back to confirm the ${T} kept it.`
				});
			} catch (e) {
				g({
					kind: "error",
					text: O(e)
				});
			}
		}
	}, k = l[p] ?? [], A = r.max_transitions, j = (e) => u((t) => ({
		...t,
		[p]: [...e].sort((e, t) => Me(e.time) - Me(t.time))
	})), M = () => {
		let e = k[k.length - 1], t = e ? Pe(k, Me(e.time) + 60) : "06:00", n = S ? r.water_on : e?.setpoint ?? 20;
		j([...k, {
			time: t,
			setpoint: n
		}]);
	}, N = (e) => u((t) => {
		let n = { ...t };
		for (let t of e) n[t] = k.map((e) => ({ ...e }));
		return n;
	}), P = (0, c.useMemo)(() => {
		let e = Object.values(l).flat().map((e) => e.setpoint).filter((e) => e > r.heat_min);
		return {
			lo: Math.min(15, ...e),
			hi: Math.max(24, ...e)
		};
	}, [l, r.heat_min]), F = w[((/* @__PURE__ */ new Date()).getDay() + 6) % 7], [ee, I] = (0, c.useState)(null), [te, L] = (0, c.useState)(!1), [ne, re] = (0, c.useState)(null), ie = s?.library ?? (y ? {
		entry_id: y,
		channel: n ?? "heat"
	} : null), ae = (0, c.useRef)(null), [oe, R] = (0, c.useState)({
		left: !1,
		right: !1
	});
	(0, c.useEffect)(() => {
		let e = ae.current;
		if (!e) return;
		let t = () => R({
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
	}, [ie != null]);
	let se = (e) => ae.current?.scrollBy({
		left: e * ae.current.clientWidth * .7,
		behavior: "smooth"
	}), ce = (e, t) => {
		u((t) => ({
			...t,
			...e
		})), I(null), re(null), g({
			kind: "ok",
			text: `${t}. Check it, then Save to write it to the ${T}.`
		});
	}, le = w.filter((e) => JSON.stringify(l[e]) !== JSON.stringify(d[e])), ue = w[(w.indexOf(p) + 1) % 7], de = (l[ue] ?? [])[0]?.time, fe = (e) => S ? e.setpoint < r.water_on : Le(e.setpoint, r), pe = "Stored on the receiver, so it keeps running without Home Assistant.";
	return s?.statusLine ? pe = s.statusLine : i === "schedule" ? pe = "Your schedule is running." : i === "manual" ? pe = `Your schedule isn't being used: ${S ? "hot water is always on" : "heating is on Manual"}.` : i === "off" ? pe = `Your schedule isn't being used: ${S ? "hot water" : "heating"} is off.` : i === "boost" && a ? pe = `Your schedule is running, starting early so it's warm by ${a}.` : i === "boost" && o ? pe = `Your schedule is running, with extra heat for ${o}.` : i === "boost" && (pe = "Boosting now. Your schedule carries on after the boost."), /* @__PURE__ */ (0, b.jsxs)("div", {
		className: `sched ${s?.embedded ? "embedded" : ""}`,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "sched-head",
				children: [/* @__PURE__ */ (0, b.jsx)("p", {
					className: "sched-status muted",
					children: pe
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sched-tools-wrap",
					children: [
						oe.left && /* @__PURE__ */ (0, b.jsx)("button", {
							className: "sched-more left",
							"aria-label": "Scroll back",
							tabIndex: -1,
							onClick: () => se(-1),
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-left" })
						}),
						oe.right && /* @__PURE__ */ (0, b.jsx)("button", {
							className: "sched-more right",
							"aria-label": "Scroll for more",
							tabIndex: -1,
							onClick: () => se(1),
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-right" })
						}),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: `sched-tools ${oe.left ? "more-left" : ""} ${oe.right ? "more-right" : ""}`,
							ref: ae,
							children: [
								/* @__PURE__ */ (0, b.jsxs)("button", {
									className: "sched-tool",
									title: `Read from the ${T}`,
									"aria-label": `Read from the ${T}`,
									onClick: E,
									disabled: h.kind === "busy",
									children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "download" }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Read" })]
								}),
								ie && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("button", {
									className: "sched-tool",
									title: "Earlier versions",
									"aria-label": "Earlier versions",
									onClick: () => re("versions"),
									disabled: _,
									children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "history" }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Versions" })]
								}), /* @__PURE__ */ (0, b.jsxs)("button", {
									className: "sched-tool",
									title: "Profiles",
									"aria-label": "Profiles",
									onClick: () => re("profiles"),
									disabled: _,
									children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "bookmark-outline" }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Profiles" })]
								})] }),
								/* @__PURE__ */ (0, b.jsxs)("div", {
									className: "sched-copy",
									children: [/* @__PURE__ */ (0, b.jsxs)("button", {
										className: "sched-tool",
										title: `Copy ${je(p)} to…`,
										"aria-label": `Copy ${je(p)} to…`,
										"aria-expanded": te,
										onClick: () => L(!te),
										disabled: _ || !k.length,
										children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "content-copy" }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Copy day" })]
									}), te && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("div", {
										className: "sched-menu-backdrop",
										onClick: () => L(!1)
									}), /* @__PURE__ */ (0, b.jsxs)("div", {
										className: "sched-menu",
										role: "menu",
										children: [
											/* @__PURE__ */ (0, b.jsxs)("button", {
												role: "menuitem",
												onClick: () => {
													L(!1), N(ke);
												},
												children: [
													"Copy ",
													je(p),
													" to weekdays"
												]
											}),
											/* @__PURE__ */ (0, b.jsxs)("button", {
												role: "menuitem",
												onClick: () => {
													L(!1), N(Ae);
												},
												children: [
													"Copy ",
													je(p),
													" to the weekend"
												]
											}),
											/* @__PURE__ */ (0, b.jsxs)("button", {
												role: "menuitem",
												onClick: () => {
													L(!1), N([...w]);
												},
												children: [
													"Copy ",
													je(p),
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
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "sched-days",
				role: "tablist",
				"aria-label": "Day",
				children: w.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
					role: "tab",
					"aria-selected": e === p,
					"aria-label": e,
					className: `sched-day ${e === p ? "on" : ""} ${e === F ? "today" : ""}`,
					onClick: () => {
						m(e), I(null);
					},
					children: [e[0].toUpperCase(), le.includes(e) && /* @__PURE__ */ (0, b.jsx)("i", {
						className: "sched-dot",
						"aria-label": "changed"
					})]
				}, e))
			}),
			h.text && h.kind !== "idle" && /* @__PURE__ */ (0, b.jsx)("div", {
				className: `status ${h.kind}`,
				children: h.text
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "sched-list",
				children: [
					k.length === 0 && /* @__PURE__ */ (0, b.jsxs)("p", {
						className: "muted sched-empty",
						children: [
							"Nothing scheduled on ",
							p[0].toUpperCase() + p.slice(1),
							" yet."
						]
					}),
					k.map((e, t) => {
						let n = k[t + 1]?.time ?? (de ? `${de} (${je(ue)})` : "00:00"), i = fe(e);
						return /* @__PURE__ */ (0, b.jsxs)("button", {
							className: "slot",
							onClick: () => I(t),
							disabled: _,
							children: [
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: `slot-badge ${i ? "off" : ""}`,
									style: i ? void 0 : { borderColor: S ? "var(--hl-brand)" : Fe(e.setpoint, P, r) },
									children: i ? /* @__PURE__ */ (0, b.jsx)(x, { name: S ? "power" : "snowflake" }) : S ? "On" : `${e.setpoint}°`
								}),
								/* @__PURE__ */ (0, b.jsxs)("span", {
									className: "slot-time",
									children: [
										e.time,
										" – ",
										n
									]
								}),
								/* @__PURE__ */ (0, b.jsx)(x, {
									name: "chevron-right",
									className: "slot-chev"
								})
							]
						}, t);
					}),
					/* @__PURE__ */ (0, b.jsxs)("button", {
						className: "slot slot-add",
						onClick: () => {
							M(), I(k.length);
						},
						disabled: _ || k.length >= A,
						children: [/* @__PURE__ */ (0, b.jsx)("span", {
							className: "slot-badge add",
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
						}), /* @__PURE__ */ (0, b.jsx)("span", {
							className: "slot-time",
							children: k.length >= A ? `${A} times a day at most` : "Add a time"
						})]
					})
				]
			}),
			C && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "sched-save",
				children: [
					/* @__PURE__ */ (0, b.jsx)(x, {
						name: "pencil-outline",
						className: "sched-save-icon"
					}),
					/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sched-changed",
						title: `Changed: ${le.map(je).join(", ")}`,
						children: "Unsaved changes"
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						className: "sched-undo",
						onClick: () => {
							u(d), I(null);
						},
						disabled: _,
						children: "Undo"
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						className: "sched-write",
						onClick: D,
						disabled: h.kind === "busy",
						children: "Save"
					})
				]
			}),
			ie && ne === "versions" && /* @__PURE__ */ (0, b.jsx)(De, {
				getHass: e,
				which: ie,
				noun: T,
				current: l,
				onRestore: (e, t) => ce(e.schedule, `Restored the version from ${t}`),
				onClose: () => re(null)
			}),
			ie && ne === "profiles" && /* @__PURE__ */ (0, b.jsx)(Oe, {
				getHass: e,
				which: ie,
				current: l,
				onApply: (e) => ce(e.schedule, `Applied ${e.name}`),
				onClose: () => re(null)
			}),
			ee != null && k[ee] && /* @__PURE__ */ (0, b.jsx)(Ie, {
				slot: k[ee],
				dayName: p[0].toUpperCase() + p.slice(1),
				isWater: S,
				limits: r,
				canDelete: !0,
				onChange: (e) => j(k.map((t, n) => n === ee ? e : t)),
				onDelete: () => {
					j(k.filter((e, t) => t !== ee)), I(null);
				},
				onClose: () => I(null)
			})
		]
	});
}
function Pe(e, t) {
	let n = new Set(e.map((e) => Me(e.time))), r = Math.min(t, 1410);
	for (; n.has(r) && r < 1439;) r += 15;
	return `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}`;
}
function Fe(e, t, n) {
	if (e <= n.heat_min) return "var(--hl-off-fill)";
	let r = Math.min(1, Math.max(0, (e - t.lo) / Math.max(1, t.hi - t.lo)));
	return `hsl(${Math.round(42 - 34 * r)} ${Math.round(88 + 4 * r)}% ${Math.round(64 - 14 * r)}%)`;
}
function Ie({ slot: e, dayName: t, isWater: n, limits: r, canDelete: i, onChange: a, onDelete: o, onClose: s }) {
	v(!0, s), (0, c.useEffect)(() => {
		let e = (e) => e.key === "Escape" && s();
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [s]);
	let l = n ? e.setpoint < r.water_on : Le(e.setpoint, r), u = (e) => Math.min(r.heat_max, Math.max(5, Math.round(e * 2) / 2)), d = l ? 20 : e.setpoint;
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: s,
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "sheet heat",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Edit ${t} at ${e.time}`,
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-title",
					children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: e.time }), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted",
						children: t
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: "Starts at"
					}), /* @__PURE__ */ (0, b.jsx)("input", {
						className: "sheet-time",
						type: "time",
						value: e.time,
						onChange: (t) => t.target.value && a({
							...e,
							time: t.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: n ? "Hot water" : "Heating"
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "sheet-lengths",
						children: [/* @__PURE__ */ (0, b.jsx)("button", {
							className: l ? "" : "on",
							onClick: () => a({
								...e,
								setpoint: n ? r.water_on : d
							}),
							children: n ? "On" : "Heat to"
						}), /* @__PURE__ */ (0, b.jsx)("button", {
							className: l ? "on" : "",
							onClick: () => a({
								...e,
								setpoint: n ? r.water_off : r.frost ?? r.heat_min
							}),
							children: "Off"
						})]
					})]
				}),
				!n && !l && /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "sheet-field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "sheet-label",
						children: "Temperature"
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "sheet-temp",
						children: [
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "round sheet-step",
								onClick: () => a({
									...e,
									setpoint: u(e.setpoint - .5)
								}),
								"aria-label": "Lower",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "minus" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("span", {
								className: "sheet-temp-value",
								children: [e.setpoint.toFixed(1), "°"]
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "round sheet-step",
								onClick: () => a({
									...e,
									setpoint: u(e.setpoint + .5)
								}),
								"aria-label": "Raise",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
							})
						]
					})]
				}),
				!n && l && /* @__PURE__ */ (0, b.jsx)("p", {
					className: "muted small sheet-note",
					children: r.frost == null ? "Off means the thermostat only keeps the house above its frost protection temperature." : `Off holds the room at frost protection, ${r.frost}° (a Hive valve can't switch off). Change it in Settings → Frost protection.`
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "sheet-go",
					onClick: s,
					children: "Done"
				}),
				i && /* @__PURE__ */ (0, b.jsxs)("button", {
					className: "ghost sheet-cancel danger-text",
					onClick: o,
					children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "delete-outline" }), " Remove this time"]
				})
			]
		})
	});
}
function Le(e, t) {
	return e <= t.heat_min || t.frost != null && e === t.frost;
}
// src/Stats.tsx
var Re = [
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
], ze = 3e5, Be = (e) => {
	let t = Math.round(e);
	return t < 60 ? `${t}m` : t % 60 ? `${Math.floor(t / 60)}h ${t % 60}m` : `${t / 60}h`;
}, Ve = (e, t, n = 2) => {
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
}, He = (e, t) => Ve(e, t, 4), Ue = (e, t) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString([], t), We = (e) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleTimeString([], {
	hour: "2-digit",
	minute: "2-digit"
});
function Ge(e, t, n) {
	if (n === 1) return Ue(e, {
		weekday: "short",
		day: "numeric",
		month: "short"
	});
	let r = t - 86400, i = /* @__PURE__ */ new Date(e * 1e3), a = /* @__PURE__ */ new Date(r * 1e3), o = (e) => e.toLocaleDateString([], { month: "short" });
	return i.getMonth() === a.getMonth() ? `${i.getDate()}–${a.getDate()} ${o(a)}` : `${i.getDate()} ${o(i)} – ${a.getDate()} ${o(a)}`;
}
var Ke = (e) => e.filter((e) => e != null);
function qe(e) {
	if (e.period === 1) {
		let t = [];
		for (let n = 0; n < e.series.length; n += 4) {
			let r = e.series.slice(n, n + 4).filter((e) => e.heating != null);
			if (!r.length) continue;
			let i = Ke(r.map((e) => e.current)), a = Ke(e.series.slice(n, n + 4).map((e) => e.outdoor));
			t.push({
				key: e.series[n].t,
				label: [We(e.series[n].t), ""],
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
		label: [Ue(e.start, { weekday: "short" }), Ue(e.start, { day: "numeric" })],
		minutes: e.heating_minutes,
		avg: e.temp_avg,
		min: e.temp_min,
		max: e.temp_max,
		outMin: e.outdoor_min,
		outMax: e.outdoor_max
	})).reverse();
}
function Je({ getHass: e, devices: t, channel: n, roomId: r }) {
	let i = n ?? (r ? "heat" : void 0), [a, o] = (0, c.useState)(t[0]?.entry_id), s = t.find((e) => e.entry_id === a) ?? t[0], l = i ?? "heat", [u, d] = (0, c.useState)(7), [f, p] = (0, c.useState)("time"), [m, h] = (0, c.useState)(0), [g, _] = (0, c.useState)(null), [v, y] = (0, c.useState)(""), [S, C] = (0, c.useState)(!0), w = l === "water", T = (0, c.useCallback)(() => {
		(s || r) && e().callWS(r ? {
			type: "hive_local/rooms/stats",
			room_id: r,
			days: u,
			offset: m
		} : {
			type: "hive_local/stats",
			entry_id: s.entry_id,
			channel: l,
			days: u,
			offset: m
		}).then((e) => {
			_(e), y("");
		}).catch((e) => {
			D(e) || y(O(e));
		}).finally(() => C(!1));
	}, [
		e,
		s,
		l,
		u,
		m,
		r
	]);
	if ((0, c.useEffect)(() => {
		let t = e().connection;
		return t.addEventListener?.("ready", T), () => t.removeEventListener?.("ready", T);
	}, [e, T]), (0, c.useEffect)(() => {
		if (C(!0), T(), m) return;
		let e = setInterval(T, ze);
		return () => clearInterval(e);
	}, [T, m]), !s && !r) return null;
	let E = g && g.period === u && g.offset === m ? g : null, k = E ? qe(E) : [], A = u === 1 ? "hour" : "day", j = !w && !!E?.outdoor, M = w ? null : E?.cost ?? null, N = w || f === "cost" && !M && E ? "time" : f;
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "history",
		children: [
			!i && /* @__PURE__ */ (0, b.jsx)("h2", {
				className: "history-title",
				children: "Heating history"
			}),
			!i && t.length > 1 && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "history-tabs",
				role: "tablist",
				children: t.map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
					role: "tab",
					"aria-selected": e.entry_id === s.entry_id,
					className: e.entry_id === s.entry_id ? "on" : "",
					onClick: () => {
						o(e.entry_id), h(0);
					},
					children: e.name
				}, e.entry_id))
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "history-controls",
				children: [/* @__PURE__ */ (0, b.jsx)("div", {
					className: "history-toggle",
					role: "radiogroup",
					"aria-label": "Period",
					children: Re.map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
						role: "radio",
						"aria-checked": e.id === u,
						"aria-label": e.name,
						title: e.name,
						className: e.id === u ? "on" : "",
						onClick: () => {
							d(e.id), h(0);
						},
						children: e.label
					}, e.id))
				}), !w && /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "history-toggle",
					role: "radiogroup",
					"aria-label": "Show",
					children: [
						/* @__PURE__ */ (0, b.jsx)("button", {
							role: "radio",
							"aria-checked": N === "time",
							title: "Time on",
							"aria-label": "Time on",
							className: `wide ${N === "time" ? "on" : ""}`,
							onClick: () => p("time"),
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "clock-outline" })
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							role: "radio",
							"aria-checked": N === "temp",
							title: "Temperature",
							"aria-label": "Temperature",
							className: `wide ${N === "temp" ? "on" : ""}`,
							onClick: () => p("temp"),
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "thermometer" })
						}),
						(M || f === "cost") && /* @__PURE__ */ (0, b.jsx)("button", {
							role: "radio",
							"aria-checked": N === "cost",
							title: "Estimated cost",
							"aria-label": "Estimated cost",
							className: `wide ${N === "cost" ? "on" : ""}`,
							onClick: () => p("cost"),
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "cash" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "history-date",
				children: [
					/* @__PURE__ */ (0, b.jsx)("button", {
						className: "round ghost",
						onClick: () => h(m + 1),
						"aria-label": "Earlier",
						children: /* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-left" })
					}),
					/* @__PURE__ */ (0, b.jsxs)("span", {
						className: "history-range",
						children: [
							/* @__PURE__ */ (0, b.jsx)(x, { name: "calendar-blank-outline" }),
							" ",
							E ? Ge(E.start, E.period_end, u) : "…"
						]
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						className: "round ghost",
						onClick: () => h(Math.max(0, m - 1)),
						disabled: m === 0,
						"aria-label": "Later",
						children: /* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-right" })
					})
				]
			}),
			v && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: v
			}),
			S && !E && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted history-empty",
				children: "Loading…"
			}),
			E && !E.has_data && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "muted history-empty",
				children: [
					"No history for this ",
					Re.find((e) => e.id === u).name.toLowerCase(),
					". Home Assistant keeps 10 days unless",
					" ",
					/* @__PURE__ */ (0, b.jsx)("code", { children: "purge_keep_days" }),
					" is raised."
				]
			}),
			E?.has_data && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
				/* @__PURE__ */ (0, b.jsx)(Xe, {
					data: E,
					metric: N,
					water: w,
					room: !!r,
					units: A,
					rows: k,
					cost: M
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "history-rows",
					children: [k.length > 0 && !w && /* @__PURE__ */ (0, b.jsxs)("div", {
						className: `history-key muted small ${j ? "with-outdoor" : ""}`,
						children: [j && /* @__PURE__ */ (0, b.jsxs)("span", {
							title: "Outside temperature",
							children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "weather-partly-cloudy" }), " Outside"]
						}), /* @__PURE__ */ (0, b.jsxs)("span", {
							title: "Lowest and highest room temperature",
							children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "thermometer" }), " Low · high"]
						})]
					}), k.map((e) => /* @__PURE__ */ (0, b.jsx)($e, {
						row: e,
						metric: N,
						water: w,
						outdoor: j,
						cost: M,
						scale: Ye(k, N, u)
					}, e.key))]
				}),
				N === "cost" && M && /* @__PURE__ */ (0, b.jsxs)("p", {
					className: "history-hint muted small",
					children: [
						"An estimate: the boiler's time on × ",
						M.kw.toFixed(1),
						" kW × ",
						He(M.price, M.currency),
						" per kWh, at today's price.",
						" ",
						M.basis === "meter" ? "The kW is the boiler's average while on, learned from your gas meter." : `The kW is 40% of the boiler's ${M.boiler_kw ?? "?"} kW rating, as a modulating boiler rarely runs flat out. Pick a gas meter in Settings for a closer figure.`
					]
				}),
				!w && E.outdoor_entity == null && /* @__PURE__ */ (0, b.jsx)("p", {
					className: "history-hint muted small",
					children: "To see the temperature outside here, pick a weather entity or outdoor sensor in the Settings tab."
				})
			] })
		]
	});
}
function Ye(e, t, n) {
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
function Xe({ data: e, metric: t, water: n, room: r, units: i, rows: a, cost: o }) {
	let s = Math.max(1, a.filter((e) => e.minutes != null).length), c = e.previous, l = !!c?.has_data && c.known_minutes >= .5 * e.known_minutes, u = l ? e.heating_minutes - c.heating_minutes : 0, d = e.temperature, f = (e) => o ? Ve(e / 60 * o.per_hour, o.currency) : "–", [p, m, h, g] = t === "cost" ? [
		"Estimated cost",
		f(e.heating_minutes),
		`Average per ${i}`,
		f(e.heating_minutes / s)
	] : t === "time" ? [
		n ? "Hot water on" : r ? "Valves heating" : "Boiler on",
		Be(e.heating_minutes),
		`Average per ${i}`,
		Be(e.heating_minutes / s)
	] : [
		"Average",
		d.avg == null ? "–" : `${d.avg.toFixed(1)}°`,
		"Lowest – highest",
		d.min != null && d.max != null ? `${d.min.toFixed(1)}–${d.max.toFixed(1)}°` : "–"
	];
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("div", {
		className: "history-summary",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", {
				className: "muted",
				children: p
			}), /* @__PURE__ */ (0, b.jsx)("b", { children: m })] }),
			/* @__PURE__ */ (0, b.jsx)("i", {}),
			/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", {
				className: "muted",
				children: h
			}), /* @__PURE__ */ (0, b.jsx)("b", { children: g })] })
		]
	}), /* @__PURE__ */ (0, b.jsxs)("p", {
		className: "history-note muted small",
		children: [
			t === "time" && l && (Math.abs(u) < 1 ? "Same as the period before · " : `${Be(Math.abs(u))} ${u > 0 ? "more" : "less"} than the period before · `),
			t === "cost" && o && l && (Math.abs(u) < 1 ? "Same as the period before · " : `${f(Math.abs(u))} ${u > 0 ? "more" : "less"} than the period before · `),
			r ? "Started heating" : "Fired up",
			" ",
			e.cycles,
			" time",
			e.cycles === 1 ? "" : "s",
			e.boosts ? ` · ${e.boosts} boost${e.boosts === 1 ? "" : "s"}` : "",
			t === "temp" && e.target_avg != null ? ` · average target ${e.target_avg.toFixed(1)}°` : "",
			!n && Ze(e)
		]
	})] });
}
function Ze(e) {
	let t = e.outdoor?.avg;
	if (t == null) return "";
	let n = e.previous?.outdoor_avg, r = n == null ? null : t - n, i = r == null ? "" : Math.abs(r) < .5 ? ", about the same as the period before" : `, ${Math.abs(r).toFixed(0)}° ${r < 0 ? "colder" : "milder"} than the period before`;
	return ` · ${t.toFixed(0)}° outside${i}`;
}
function Qe(e, t) {
	if (e == null || t == null) return "–";
	let [n, r] = [e.toFixed(0), t.toFixed(0)];
	return n === r ? `${n}°` : `${n}–${r}°`;
}
function $e({ row: e, metric: t, water: n, outdoor: r, cost: i, scale: a }) {
	let o = t === "temp" ? e.avg : e.minutes, s = o == null ? "–" : t === "time" ? Be(o) : t === "cost" && i ? Ve(o / 60 * i.per_hour, i.currency) : `${o.toFixed(1)}°`, c = o == null ? 0 : Math.max(.02, Math.min(1, (o - a.lo) / (a.hi - a.lo || 1)));
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: `history-row ${r ? "with-outdoor" : ""}`,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("span", {
				className: "history-day",
				children: [
					e.label[0],
					" ",
					/* @__PURE__ */ (0, b.jsx)("span", { children: e.label[1] })
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("span", {
				className: "history-bar",
				children: [o != null && o > 0 && /* @__PURE__ */ (0, b.jsx)("i", { style: { width: `${c * 100}%` } }), /* @__PURE__ */ (0, b.jsx)("span", {
					className: "history-value",
					children: s
				})]
			}),
			r && /* @__PURE__ */ (0, b.jsx)("span", {
				className: "history-outdoor",
				title: "Lowest and highest outside temperature",
				children: Qe(e.outMin, e.outMax)
			}),
			!n && /* @__PURE__ */ (0, b.jsxs)("span", {
				className: "history-temps",
				title: "Lowest and highest room temperature",
				children: [e.min == null ? "–" : `${e.min.toFixed(0)}°`, /* @__PURE__ */ (0, b.jsx)("span", { children: e.max == null ? "–" : `${e.max.toFixed(0)}°` })]
			})
		]
	});
}
// src/Summary.tsx
var et = (e) => {
	let [t, n] = e.split(":").map(Number);
	return t * 60 + n;
};
function tt({ title: e, value: t, onOpen: n, children: r }) {
	return /* @__PURE__ */ (0, b.jsxs)("button", {
		type: "button",
		className: "card sum-card",
		onClick: n,
		children: [/* @__PURE__ */ (0, b.jsxs)("span", {
			className: "sum-head",
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "sum-title",
					children: e
				}),
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "sum-value muted",
					children: t
				}),
				/* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-right" })
			]
		}), r]
	});
}
function nt({ getHass: e, which: t, water: n = !1, limits: r, frost: i, inUse: a, onOpen: o }) {
	let [s, l] = (0, c.useState)(void 0), u = JSON.stringify(t);
	(0, c.useEffect)(() => {
		let n = !0;
		return e().callWS({
			type: "hive_local/schedules",
			...t
		}).then((e) => n && l(e.versions[0]?.schedule ?? null)).catch(() => n && l(null)), () => {
			n = !1;
		};
	}, [e, u]);
	let d = /* @__PURE__ */ new Date(), f = (d.getDay() + 6) % 7, p = d.getHours() * 60 + d.getMinutes(), m = (e) => [...s?.[e] ?? []].sort((e, t) => et(e.time) - et(t.time)), h = m(w[f]), g = m(w[(f + 1) % 7]), _ = m(w[(f + 6) % 7]), v = (e) => n ? e < r.water_on : e <= r.heat_min || i != null && (e === i || e <= 5), y = (e) => v(e.setpoint) ? "off" : n ? "on" : `${e.setpoint}°`, x = h.map((e) => e.setpoint).filter((e) => !v(e)), S = {
		lo: Math.min(...x, 99),
		hi: Math.max(...x, 0)
	}, C = (e) => v(e) ? "var(--hl-off-fill)" : n || S.hi <= S.lo ? "var(--hl-brand)" : `color-mix(in srgb, var(--hl-brand) ${Math.round(45 + 55 * (e - S.lo) / (S.hi - S.lo))}%, var(--card-background-color))`, T = _.at(-1)?.setpoint ?? h.at(-1)?.setpoint, E = [...T == null ? [] : [{
		from: 0,
		sp: T
	}], ...h.map((e) => ({
		from: et(e.time),
		sp: e.setpoint
	}))], D = h.find((e) => et(e.time) > p), O = s === void 0 ? "" : h.length ? D ? `Next: ${y(D)} at ${D.time}` : g[0] ? `Next: ${y(g[0])} at ${g[0].time} tomorrow` : "" : s ? "Nothing today" : "Not read yet";
	return /* @__PURE__ */ (0, b.jsxs)(tt, {
		title: "Schedule",
		value: O,
		onOpen: o,
		children: [h.length > 0 && /* @__PURE__ */ (0, b.jsxs)("span", {
			className: "sum-strip-wrap",
			children: [/* @__PURE__ */ (0, b.jsxs)("span", {
				className: `sum-strip ${a ? "" : "idle"}`,
				children: [E.map((e, t) => {
					let n = E[t + 1]?.from ?? 1440;
					return n > e.from ? /* @__PURE__ */ (0, b.jsx)("i", {
						style: {
							flexGrow: n - e.from,
							background: C(e.sp)
						},
						title: `${String(Math.floor(e.from / 60)).padStart(2, "0")}:${String(e.from % 60).padStart(2, "0")}`
					}, t) : null;
				}), /* @__PURE__ */ (0, b.jsx)("em", { style: { left: `${p / 1440 * 100}%` } })]
			}), /* @__PURE__ */ (0, b.jsxs)("span", {
				className: "sum-ticks muted",
				children: [
					/* @__PURE__ */ (0, b.jsx)("span", { children: "00" }),
					/* @__PURE__ */ (0, b.jsx)("span", { children: "06" }),
					/* @__PURE__ */ (0, b.jsx)("span", { children: "12" }),
					/* @__PURE__ */ (0, b.jsx)("span", { children: "18" }),
					/* @__PURE__ */ (0, b.jsx)("span", { children: "24" })
				]
			})]
		}), s === null && /* @__PURE__ */ (0, b.jsxs)("span", {
			className: "muted small sum-note",
			children: [
				"Open it to read it from the ",
				"room_id" in t ? "valves" : "receiver",
				"."
			]
		})]
	});
}
function rt({ getHass: e, query: t, onOpen: n }) {
	let [r, i] = (0, c.useState)(null), [a, o] = (0, c.useState)(!1), s = JSON.stringify(t);
	(0, c.useEffect)(() => {
		let n = !0;
		return e().callWS({
			...t,
			days: 7
		}).then((e) => n && i(e)).catch(() => n && o(!0)), () => {
			n = !1;
		};
	}, [e, s]);
	let l = r?.days ?? [], u = Math.max(1, ...l.map((e) => e.heating_minutes ?? 0)), d = a ? "Not available" : r ? r.has_data ? `${r.heating_minutes < 60 ? `${Math.round(r.heating_minutes)} min` : `${Math.round(r.heating_minutes / 60)} h`} this week` : "Nothing yet" : "";
	return /* @__PURE__ */ (0, b.jsx)(tt, {
		title: "History",
		value: d,
		onOpen: n,
		children: r?.has_data && /* @__PURE__ */ (0, b.jsx)("span", {
			className: "sum-bars",
			"aria-hidden": "true",
			children: l.map((e, t) => /* @__PURE__ */ (0, b.jsx)("i", {
				className: t === l.length - 1 ? "on" : "",
				style: { height: `${Math.max(4, (e.heating_minutes ?? 0) / u * 100)}%` }
			}, e.start))
		})
	});
}
// src/DevicePage.tsx
function it({ getHass: e, device: t, channel: n, info: r, limits: i, showDevice: a, tab: o, onTab: s, onBack: l }) {
	let [u, d] = (0, c.useState)(o === "schedule");
	(0, c.useEffect)(() => {
		o === "schedule" && d(!0);
	}, [o]);
	let f = (0, c.useRef)(null);
	(0, c.useEffect)(() => {
		f.current?.scrollIntoView?.({ block: "nearest" });
	}, [o]);
	let p = r?.status, m = [a ? t.name : null, p ? r?.holiday && (p.mode !== "boost" || r.holiday.holding) ? ee(r.holiday.until) : p.mode === "schedule" ? "On schedule" : p.mode === "boost" ? r?.preheat?.active_for ? `Pre-heating for ${r.preheat.active_for}` : r?.demand?.active ? `Heating for ${P(r.demand.rooms)}` : "Boosting" : p.mode === "off" ? "Off" : n === "water" ? "Always on" : "Manual" : "Waiting for the receiver"].filter(Boolean).join(" · "), h = o === "schedule" ? "Schedule" : o === "history" ? "History" : null, g = T[n], _ = p?.mode === "schedule" || p?.mode === "boost" && !!(r?.preheat?.active_for || r?.demand?.active), v = /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "page-head",
		ref: f,
		children: [/* @__PURE__ */ (0, b.jsx)("button", {
			className: "round ghost",
			onClick: h ? () => s("control") : l,
			"aria-label": h ? `Back to ${g}` : "Back to the overview",
			children: /* @__PURE__ */ (0, b.jsx)(x, { name: "arrow-left" })
		}), /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "page-title",
			children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: h ?? g }), /* @__PURE__ */ (0, b.jsx)("span", {
				className: "muted small",
				children: h ? g : m
			})]
		})]
	});
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "device-page",
		children: [
			o !== "control" && v,
			o === "control" && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "page-stack",
				children: [
					/* @__PURE__ */ (0, b.jsx)(ge, {
						getHass: e,
						device: t,
						channel: n,
						info: r,
						showDevice: !1,
						limits: i,
						page: !0,
						head: v
					}),
					/* @__PURE__ */ (0, b.jsx)(nt, {
						getHass: e,
						which: {
							entry_id: t.entry_id,
							channel: n
						},
						water: n === "water",
						limits: i,
						inUse: _,
						onOpen: () => s("schedule")
					}),
					/* @__PURE__ */ (0, b.jsx)(rt, {
						getHass: e,
						query: {
							type: "hive_local/stats",
							entry_id: t.entry_id,
							channel: n
						},
						water: n === "water",
						onOpen: () => s("history")
					})
				]
			}),
			u && /* @__PURE__ */ (0, b.jsx)("div", {
				hidden: o !== "schedule",
				children: /* @__PURE__ */ (0, b.jsx)(Ne, {
					getHass: e,
					device: t,
					channel: n,
					limits: i,
					mode: p?.mode ?? null,
					preheatFor: p?.mode === "boost" ? r?.preheat?.active_for ?? null : null,
					demandFor: p?.mode === "boost" && r?.demand?.active ? P(r.demand.rooms) : null
				})
			}),
			o === "history" && /* @__PURE__ */ (0, b.jsx)(Je, {
				getHass: e,
				devices: [t],
				channel: n
			})
		]
	});
}
// src/Devices.tsx
var at = 20, ot = 6e4;
function st({ getHass: e, devices: t, status: n, limits: r, onOpenDevice: i }) {
	let [a, o] = (0, c.useState)(null), [s, l] = (0, c.useState)(""), [u, d] = (0, c.useState)(!1), f = (0, c.useCallback)(() => {
		e().callWS({ type: "hive_local/rooms/valves" }).then((e) => o(e.valves)).catch((e) => l(O(e)));
	}, [e]);
	(0, c.useEffect)(() => {
		f();
		let e = setInterval(f, ot);
		return () => clearInterval(e);
	}, [f]);
	let p = t.length > 1;
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "stack devices-page",
		children: [
			/* @__PURE__ */ (0, b.jsx)("h2", {
				className: "history-title",
				children: "Devices"
			}),
			s && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: s
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "device-grid",
				children: [t.map((e) => /* @__PURE__ */ (0, b.jsx)(dt, {
					device: e,
					status: n,
					onOpen: (t) => i(e.entry_id, t)
				}, e.entry_id)), a?.map((e) => /* @__PURE__ */ (0, b.jsx)(ft, { valve: e }, e.entity_id))]
			}),
			a && !a.length && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted",
				children: "No Hive radiator valves yet. Pair them with ZHA or Zigbee2MQTT and they'll show up here."
			}),
			p && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted small",
				children: "Each receiver is a heating zone."
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "fab-wrap",
				children: /* @__PURE__ */ (0, b.jsx)("button", {
					className: "fab",
					"aria-label": "Add a device",
					onClick: () => d(!0),
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
				})
			}),
			u && /* @__PURE__ */ (0, b.jsx)(pt, { onClose: () => d(!1) })
		]
	});
}
var ct = {
	z2m: "Zigbee2MQTT",
	zha: "ZHA"
};
function lt({ items: e }) {
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "facts",
		children: e.map((e) => /* @__PURE__ */ (0, b.jsxs)("span", {
			className: `fact ${e.warn ? "warn" : ""}`,
			children: [
				/* @__PURE__ */ (0, b.jsx)(x, { name: e.icon }),
				" ",
				e.text
			]
		}, e.text))
	});
}
function ut({ online: e, text: t }) {
	return /* @__PURE__ */ (0, b.jsxs)("span", {
		className: `online ${e ? "" : "no"}`,
		children: [/* @__PURE__ */ (0, b.jsx)("i", {}), t ?? (e ? "Online" : "Not responding")]
	});
}
function dt({ device: e, status: t, onOpen: n }) {
	let r = e.channels.some((n) => t[e.entry_id]?.[n]?.status);
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "card hw",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "hw-head",
				children: [
					/* @__PURE__ */ (0, b.jsx)("span", {
						className: "device-icon",
						children: /* @__PURE__ */ (0, b.jsx)(x, { name: "radiator" })
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "device-name",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, b.jsxs)("span", {
							className: "muted small",
							children: ["Hive receiver", e.model ? ` · ${e.model}` : ""]
						})]
					}),
					/* @__PURE__ */ (0, b.jsx)(ut, {
						online: r,
						text: r ? "Online" : "Waiting"
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsx)(lt, { items: [{
				icon: "zigbee",
				text: ct[e.transport ?? "z2m"]
			}, {
				icon: "fire",
				text: e.channels.includes("water") ? "Heating and hot water" : "Heating only"
			}] }),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "hw-links",
				children: e.channels.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
					className: "hw-link",
					onClick: () => n(e),
					children: [
						T[e],
						" ",
						/* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-right" })
					]
				}, e))
			})
		]
	});
}
function ft({ valve: e }) {
	let t = e.battery != null && !Number.isNaN(Number(e.battery)) ? Number(e.battery) : null, n = t != null && t < at;
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: `card hw ${e.available ? "" : "off"}`,
		children: [/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "hw-head",
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "device-icon",
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "thermostat" })
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "device-name",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: "Hive radiator valve"
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)(ut, { online: e.available })
			]
		}), /* @__PURE__ */ (0, b.jsx)(lt, { items: [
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
function pt({ onClose: e }) {
	let [t, n] = (0, c.useState)(!1);
	return v(!0, e), (0, c.useEffect)(() => {
		let t = (t) => t.key === "Escape" && e();
		return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
	}, [e]), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: e,
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "sheet heat",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Add a device",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "sheet-title",
					children: /* @__PURE__ */ (0, b.jsx)("h2", { children: "Add a device" })
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "add-options",
					children: [/* @__PURE__ */ (0, b.jsxs)("button", {
						className: "add-option",
						onClick: () => {
							history.pushState(null, "", "/config/integrations/dashboard/add?domain=hive_local"), window.dispatchEvent(new CustomEvent("location-changed")), e();
						},
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "radiator" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("span", {
								className: "add-text",
								children: [/* @__PURE__ */ (0, b.jsx)("b", { children: "Hive receiver" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: "A boiler receiver (another heating zone). Opens Home Assistant's setup for Hive Local."
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-right" })
						]
					}), /* @__PURE__ */ (0, b.jsxs)("button", {
						className: "add-option",
						onClick: () => n(!t),
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "thermostat" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("span", {
								className: "add-text",
								children: [/* @__PURE__ */ (0, b.jsx)("b", { children: "Radiator valve" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: t ? "Pair it with ZHA or Zigbee2MQTT first (Settings → Devices & services). It then appears here, and you can put it in a room in the Settings tab." : "A Hive radiator valve (UK7004240)."
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)(x, { name: t ? "chevron-up" : "chevron-down" })
						]
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "ghost sheet-cancel",
					onClick: e,
					children: "Close"
				})
			]
		})
	});
}
// src/Rooms.tsx
var mt = 20, ht = (e) => e == null ? "–" : `${e.toFixed(1)}°`;
function gt({ valve: e, heating: t }) {
	let n = e.battery == null ? null : Number(e.battery), r = n != null && !Number.isNaN(n) && n <= mt;
	return /* @__PURE__ */ (0, b.jsxs)("li", {
		className: `valve ${e.available ? "" : "off"}`,
		children: [
			/* @__PURE__ */ (0, b.jsx)(x, {
				name: t ? "fire" : "radiator",
				className: t ? "valve-icon heating" : "valve-icon"
			}),
			/* @__PURE__ */ (0, b.jsx)("span", {
				className: "valve-name",
				children: e.name
			}),
			e.available ? /* @__PURE__ */ (0, b.jsxs)("span", {
				className: "valve-temps",
				children: [
					ht(e.current_temperature),
					" ",
					/* @__PURE__ */ (0, b.jsxs)("span", {
						className: "muted",
						children: ["→ ", ht(e.target)]
					})
				]
			}) : /* @__PURE__ */ (0, b.jsx)("span", {
				className: "chip",
				children: "Unavailable"
			}),
			n != null && !Number.isNaN(n) && /* @__PURE__ */ (0, b.jsxs)("span", {
				className: `battery ${r ? "low" : ""}`,
				title: r ? "Battery low" : "Battery",
				children: [
					/* @__PURE__ */ (0, b.jsx)(x, { name: r ? "battery-alert-variant-outline" : "battery-outline" }),
					" ",
					Math.round(n),
					"%"
				]
			})
		]
	});
}
function z(e) {
	if (!e.sensor || !e.external_sensor) return null;
	let t = e.valve_states.length, n = (t) => e.valve_states.filter((e) => e.external_sensor === t).map((e) => e.name);
	if (e.external_sensor === "off") return {
		text: t === 1 ? "The valve uses its own sensor" : "The valves use their own sensors",
		warn: !1
	};
	if (e.external_sensor === "using") return {
		text: t === 1 ? "The valve uses the room sensor" : "The valves use the room sensor",
		warn: !1
	};
	if (e.external_sensor === "unsupported") return {
		text: t === 1 ? "This valve can't use the room sensor" : "These valves can't use the room sensor",
		warn: !1
	};
	if (e.temperature_source !== "sensor") return {
		text: "Room sensor not responding: the valves use their own",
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
var _t = 8;
function vt({ getHass: e, valves: t, info: n, roomName: r, thisRoom: i, chosen: a, onToggle: o }) {
	let [s, l] = (0, c.useState)(null), [u, d] = (0, c.useState)(null), f = (0, c.useRef)();
	(0, c.useEffect)(() => () => window.clearTimeout(f.current), []);
	let [p, m] = (0, c.useState)(""), h = t.length > _t, g = p.trim().toLowerCase(), _ = r.trim().toLowerCase(), v = (e) => !!_ && (e.area ?? "").toLowerCase() === _, y = (e) => {
		let t = n.get(e.entity_id)?.room;
		return t && t !== i ? t : null;
	}, [S] = (0, c.useState)(() => new Set(a)), C = (e) => S.has(e.entity_id) ? 0 : v(e) ? 1 : y(e) ? 3 : 2, w = [...t].sort((e, t) => C(e) - C(t)), T = g ? w.filter((e) => e.name.toLowerCase().includes(g) || (e.area ?? "").toLowerCase().includes(g)) : w, E = async (t) => {
		d(null), l(t.entity_id);
		try {
			await e().callWS({
				type: "hive_local/rooms/identify",
				entity_id: t.entity_id
			}), d({
				kind: "ok",
				text: `${t.name} is flashing its light.`
			}), window.clearTimeout(f.current), f.current = window.setTimeout(() => {
				l(null), d(null);
			}, 1e4);
		} catch (e) {
			l(null), d({
				kind: "error",
				text: O(e)
			});
		}
	};
	return t.length ? /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "valve-picker",
		children: [
			h && /* @__PURE__ */ (0, b.jsxs)("label", {
				className: "valve-search",
				children: [
					/* @__PURE__ */ (0, b.jsx)(x, { name: "magnify" }),
					/* @__PURE__ */ (0, b.jsx)("input", {
						type: "search",
						value: p,
						placeholder: "Search valves or areas",
						"aria-label": "Search valves or areas",
						onChange: (e) => m(e.target.value)
					}),
					p && /* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						className: "ghost round",
						"aria-label": "Clear the search",
						onClick: () => m(""),
						children: /* @__PURE__ */ (0, b.jsx)(x, { name: "close" })
					})
				]
			}),
			!T.length && g && /* @__PURE__ */ (0, b.jsxs)("span", {
				className: "muted small",
				children: [
					"No valves match \"",
					p.trim(),
					"\"."
				]
			}),
			T.length > 0 && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "valve-list",
				children: T.map((e) => {
					let t = n.get(e.entity_id), r = a.has(e.entity_id), i = t?.battery == null ? null : Number(t.battery), c = i != null && !Number.isNaN(i), l = c && i <= mt, u = y(e);
					return /* @__PURE__ */ (0, b.jsxs)("div", {
						className: `valve-pick ${r ? "on" : ""}`,
						children: [/* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							role: "checkbox",
							"aria-checked": r,
							className: "valve-pick-main",
							onClick: () => o(e.entity_id),
							children: [
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: `valve-check ${r ? "on" : ""}`,
									"aria-hidden": "true",
									children: r && /* @__PURE__ */ (0, b.jsx)(x, { name: "check" })
								}),
								/* @__PURE__ */ (0, b.jsxs)("span", {
									className: "valve-pick-text",
									children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, b.jsx)("span", {
										className: "muted small",
										children: [e.area ?? "No area", u ? `in ${u}` : null].filter(Boolean).join(" · ")
									})]
								}),
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: "valve-pick-read small",
									children: t && !t.available ? "Not responding" : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [t?.current_temperature == null ? "" : `${t.current_temperature.toFixed(1)}°`, c && /* @__PURE__ */ (0, b.jsxs)("span", {
										className: l ? "warn" : "",
										children: [
											t?.current_temperature == null ? "" : " · ",
											Math.round(i),
											"%"
										]
									})] })
								})
							]
						}), t?.identify && /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: `valve-find ${s === e.entity_id ? "on" : ""}`,
							onClick: () => E(e),
							disabled: s === e.entity_id,
							title: "Find: flash its light",
							"aria-label": `Find ${e.name}: flash its light`,
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "lightbulb-on-outline" })
						})]
					}, e.entity_id);
				})
			}),
			u && /* @__PURE__ */ (0, b.jsx)("div", {
				className: `status ${u.kind} small`,
				children: u.text
			})
		]
	}) : null;
}
function yt({ dialog: e, label: t, onClose: n, children: r, className: i = "" }) {
	return e ? /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), n();
		},
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: `sheet room-sheet room-editor ${i}`,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": t,
			onClick: (e) => e.stopPropagation(),
			children: [!i && /* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }), r]
		})
	}) : /* @__PURE__ */ (0, b.jsx)("section", {
		className: `card room-editor ${i}`,
		children: r
	});
}
function bt(e) {
	return /* @__PURE__ */ (0, b.jsx)(Ot, {
		...e,
		dialog: !0
	});
}
function xt({ on: e }) {
	return /* @__PURE__ */ (0, b.jsx)("span", {
		className: `hl-switch ${e ? "on" : ""}`,
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, b.jsx)("span", {})
	});
}
function St({ title: e, sub: t, on: n, onChange: r }) {
	return /* @__PURE__ */ (0, b.jsxs)("button", {
		type: "button",
		role: "switch",
		"aria-checked": n,
		className: "ed-row",
		onClick: () => r(!n),
		children: [/* @__PURE__ */ (0, b.jsxs)("span", {
			className: "ed-text",
			children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e }), t && /* @__PURE__ */ (0, b.jsx)("span", {
				className: "muted small",
				children: t
			})]
		}), /* @__PURE__ */ (0, b.jsx)(xt, { on: n })]
	});
}
function Ct({ icon: e, title: t, value: n, warn: r, onOpen: i }) {
	return /* @__PURE__ */ (0, b.jsxs)("button", {
		type: "button",
		className: "ed-row ed-nav",
		onClick: i,
		children: [
			/* @__PURE__ */ (0, b.jsx)("span", {
				className: "ed-icon",
				children: /* @__PURE__ */ (0, b.jsx)(x, { name: e })
			}),
			/* @__PURE__ */ (0, b.jsx)("span", {
				className: "ed-text",
				children: /* @__PURE__ */ (0, b.jsx)("span", { children: t })
			}),
			/* @__PURE__ */ (0, b.jsx)("span", {
				className: `ed-value ${r ? "warn" : ""}`,
				children: n
			}),
			/* @__PURE__ */ (0, b.jsx)(x, {
				name: "chevron-right",
				className: "ed-chev"
			})
		]
	});
}
function wt({ on: e, title: t, sub: n, right: r, onPick: i }) {
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: `valve-pick ${e ? "on" : ""}`,
		children: /* @__PURE__ */ (0, b.jsxs)("button", {
			type: "button",
			role: "radio",
			"aria-checked": e,
			className: "valve-pick-main",
			onClick: i,
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: `ed-radio ${e ? "on" : ""}`,
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, b.jsxs)("span", {
					className: "valve-pick-text",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: t }), n && /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: n
					})]
				}),
				r != null && /* @__PURE__ */ (0, b.jsx)("span", {
					className: "valve-pick-read small",
					children: r
				})
			]
		})
	});
}
function Tt({ title: e, count: t, note: n, children: r }) {
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "ed-section",
		children: [
			e && /* @__PURE__ */ (0, b.jsxs)("h3", { children: [e, t && /* @__PURE__ */ (0, b.jsx)("span", {
				className: "valve-count",
				children: t
			})] }),
			r,
			n && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "ed-note muted small",
				children: n
			})
		]
	});
}
function Et(e) {
	let t = Number(e.state);
	return e.state == null || e.state === "" || Number.isNaN(t) ? e.state === "unavailable" ? "Not responding" : null : `${t.toFixed(1)}°`;
}
var Dt = {
	valves: "Radiator valves",
	temperature: "Temperature",
	heating: "Heated by",
	name: "Name"
};
function Ot({ getHass: e, room: t, onDone: n, dialog: r, inline: i, page: a, onPage: o, before: s }) {
	let [l, u] = (0, c.useState)(null), d = o ? a ?? null : l, [f, p] = (0, c.useState)(!1), m = (e) => {
		p(e == null), (o ?? u)(e);
	}, h = (0, c.useRef)(d);
	(0, c.useEffect)(() => {
		d !== h.current && p(d == null), h.current = d;
	}, [d]), v(!!r, n), v(!!r && !o && !!d, () => m(null)), (0, c.useEffect)(() => {
		if (!r) return;
		let e = (e) => {
			e.key === "Escape" && (d ? m(null) : n());
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		r,
		n,
		d
	]);
	let [g, _] = (0, c.useState)(null), [y, S] = (0, c.useState)(t?.receiver ?? ""), [C, w] = (0, c.useState)(t?.name ?? ""), [T, E] = (0, c.useState)(new Set(t?.valves ?? [])), [D, k] = (0, c.useState)(t?.sensor ?? ""), [A, j] = (0, c.useState)(t?.sensor_on_valves ?? !0), [M, N] = (0, c.useState)(!1), [P, F] = (0, c.useState)(!1), [ee, I] = (0, c.useState)(""), [te, L] = (0, c.useState)(/* @__PURE__ */ new Map());
	(0, c.useEffect)(() => {
		e().callWS({ type: "hive_local/rooms/candidates" }).then(_).catch((e) => I(O(e))), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => L(new Map(e.valves.map((e) => [e.entity_id, e])))).catch(() => {});
	}, [e]);
	let ne = (g?.receivers.length ?? 0) > 1, re = t && t.sensor === D && A && (t.sensor_on_valves ?? !0) ? z(t) : null, ie = async (t) => {
		N(!0), I("");
		try {
			await e().callWS(t), n();
		} catch (e) {
			I(O(e)), N(!1);
		}
	}, ae = (e) => E((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), oe = t ? `Edit ${t.name}` : "New room", R = !M && !!C.trim() && T.size > 0 && (!ne || !!y), se = g?.sensors.find((e) => e.entity_id === D)?.name ?? (D || null), ce = g?.receivers.find((e) => e.entry_id === y)?.name ?? null, le = C.trim().toLowerCase(), ue = [...g?.sensors ?? []].sort((e, t) => Number(t.area?.toLowerCase() === le) - Number(e.area?.toLowerCase() === le)), de = {
		valves: () => /* @__PURE__ */ (0, b.jsxs)(Tt, {
			note: "Tap the bulb to make a valve flash its light.",
			children: [
				!g && !ee && /* @__PURE__ */ (0, b.jsx)("span", {
					className: "muted small",
					children: "Loading…"
				}),
				g && !g.valves.length && /* @__PURE__ */ (0, b.jsx)("span", {
					className: "muted small",
					children: "No Hive radiator valves yet. Pair them with ZHA or Zigbee2MQTT first."
				}),
				/* @__PURE__ */ (0, b.jsx)(vt, {
					getHass: e,
					valves: g?.valves ?? [],
					info: te,
					roomName: C,
					thisRoom: t?.name ?? null,
					chosen: T,
					onToggle: ae
				})
			]
		}),
		temperature: () => /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Tt, {
			title: "Reading from",
			children: /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "valve-list ed-list",
				role: "radiogroup",
				"aria-label": "Room temperature from",
				children: [/* @__PURE__ */ (0, b.jsx)(wt, {
					on: !D,
					title: "The valves",
					sub: "Their average, taken beside the radiators",
					onPick: () => k("")
				}), ue.map((e) => /* @__PURE__ */ (0, b.jsx)(wt, {
					on: D === e.entity_id,
					title: e.name,
					sub: e.area,
					right: Et(e),
					onPick: () => k(e.entity_id)
				}, e.entity_id))]
			})
		}), D && /* @__PURE__ */ (0, b.jsx)(Tt, { children: /* @__PURE__ */ (0, b.jsx)("div", {
			className: "ed-group",
			children: /* @__PURE__ */ (0, b.jsx)(St, {
				title: "Send it to the valves",
				sub: re ? /* @__PURE__ */ (0, b.jsx)("span", {
					className: re.warn ? "warn" : "",
					children: re.text
				}) : "They heat to it, not their own reading",
				on: A,
				onChange: j
			})
		}) })] }),
		name: () => /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Tt, { children: /* @__PURE__ */ (0, b.jsx)("input", {
			className: "ed-name",
			id: `room-name-${t?.id ?? "new"}`,
			type: "text",
			value: C,
			maxLength: 40,
			placeholder: "Lounge",
			"aria-label": "Name",
			onChange: (e) => w(e.target.value)
		}) }), t && /* @__PURE__ */ (0, b.jsx)("div", {
			className: "ed-group",
			children: P ? /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ed-row",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("span", {
						className: "ed-text",
						children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: [
							"Delete ",
							t.name,
							"?"
						] }), /* @__PURE__ */ (0, b.jsx)("span", {
							className: "muted small",
							children: "The valves keep their settings"
						})]
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						className: "ghost",
						onClick: () => F(!1),
						children: "Keep"
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						className: "danger solid",
						disabled: M,
						onClick: () => ie({
							type: "hive_local/rooms/delete",
							room_id: t.id
						}),
						children: "Delete"
					})
				]
			}) : /* @__PURE__ */ (0, b.jsxs)("button", {
				type: "button",
				className: "ed-row ed-delete",
				onClick: () => F(!0),
				children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "delete-outline" }), /* @__PURE__ */ (0, b.jsx)("span", {
					className: "ed-text",
					children: /* @__PURE__ */ (0, b.jsx)("span", { children: "Delete room" })
				})]
			})
		})] }),
		heating: () => /* @__PURE__ */ (0, b.jsx)(Tt, {
			note: "The receiver whose heating zone the room's radiators are on.",
			children: /* @__PURE__ */ (0, b.jsx)("div", {
				className: "valve-list ed-list",
				role: "radiogroup",
				"aria-label": "Heated by",
				children: (g?.receivers ?? []).map((e) => /* @__PURE__ */ (0, b.jsx)(wt, {
					on: y === e.entry_id,
					title: e.name,
					onPick: () => S(e.entry_id)
				}, e.entry_id))
			})
		})
	}, fe = T.size ? i && t?.lowest_battery != null ? `${T.size} · ${t.lowest_battery}%` : `${T.size} valve${T.size === 1 ? "" : "s"}` : "Choose some", pe = /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "ed-group",
		children: [
			/* @__PURE__ */ (0, b.jsx)(Ct, {
				icon: "radiator",
				title: "Radiator valves",
				value: fe,
				warn: !T.size,
				onOpen: () => m("valves")
			}),
			/* @__PURE__ */ (0, b.jsx)(Ct, {
				icon: "thermometer",
				title: "Temperature",
				value: se ?? "The valves",
				onOpen: () => m("temperature")
			}),
			ne && /* @__PURE__ */ (0, b.jsx)(Ct, {
				icon: "fire",
				title: "Heated by",
				value: ce ?? "Choose one",
				warn: !y,
				onOpen: () => m("heating")
			}),
			i && /* @__PURE__ */ (0, b.jsx)(Ct, {
				icon: "pencil-outline",
				title: "Name",
				value: C || "Choose one",
				warn: !C.trim(),
				onOpen: () => m("name")
			})
		]
	}), me = /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Tt, {
		title: "Name",
		children: /* @__PURE__ */ (0, b.jsx)("input", {
			className: "ed-name",
			id: `room-name-${t?.id ?? "new"}`,
			type: "text",
			value: C,
			maxLength: 40,
			placeholder: "Lounge",
			"aria-label": "Name",
			onChange: (e) => w(e.target.value)
		})
	}), /* @__PURE__ */ (0, b.jsx)(Tt, {
		title: "Set up",
		children: pe
	})] }), he = !!C.trim() && T.size > 0 && (!ne || !!y), ge = {
		type: "hive_local/rooms/save",
		room_id: t?.id,
		name: C.trim(),
		valves: [...T].sort(),
		sensor: D || null,
		receiver: y || null,
		sensor_on_valves: A
	}, _e = JSON.stringify(ge), ve = (0, c.useRef)(_e), ye = (0, c.useRef)({
		payload: ge,
		key: _e,
		valid: he
	});
	ye.current = {
		payload: ge,
		key: _e,
		valid: he
	};
	let be = (0, c.useRef)(), [xe, Se] = (0, c.useState)("idle"), Ce = async () => {
		window.clearTimeout(be.current);
		let { payload: t, key: n, valid: r } = ye.current;
		if (r && n !== ve.current) {
			ve.current = n, Se("saving"), I("");
			try {
				await e().callWS(t), Se("saved");
			} catch (e) {
				ve.current = "", Se("idle"), I(O(e));
			}
		}
	};
	if ((0, c.useEffect)(() => {
		i && t && he && _e !== ve.current && (window.clearTimeout(be.current), be.current = window.setTimeout(Ce, 700));
	}, [
		i,
		_e,
		he
	]), (0, c.useEffect)(() => () => void (i && Ce()), []), i && t) {
		let e = C.trim() ? T.size ? ne && !y ? "Choose what heats it to save it" : null : "A room needs at least one valve: not saved" : "Give the room a name to save it";
		return /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "ed ed-inline",
			children: [d && !o && /* @__PURE__ */ (0, b.jsxs)("button", {
				type: "button",
				className: "ed-back",
				onClick: () => m(null),
				children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-left" }), /* @__PURE__ */ (0, b.jsx)("span", { children: Dt[d] })]
			}), /* @__PURE__ */ (0, b.jsxs)("div", {
				className: `ed-body ${f ? "back" : ""}`,
				children: [
					!d && s,
					d ? de[d]() : pe,
					ee && /* @__PURE__ */ (0, b.jsx)("div", {
						className: "status error",
						children: ee
					}),
					(d || e) && /* @__PURE__ */ (0, b.jsx)("div", {
						className: `ed-saved small ${e ? "warn" : "muted"}`,
						"aria-live": "polite",
						children: e ?? (xe === "saving" ? "Saving…" : xe === "saved" ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "check" }), " Saved"] }) : "Changes save as you make them")
					})
				]
			}, d ?? "main")]
		});
	}
	return /* @__PURE__ */ (0, b.jsx)(yt, {
		dialog: !!r,
		label: oe,
		onClose: n,
		className: "ed",
		children: /* @__PURE__ */ (0, b.jsxs)("form", {
			className: "ed-form",
			onSubmit: (e) => {
				e.preventDefault(), R && ie({
					type: "hive_local/rooms/save",
					...t ? { room_id: t.id } : {},
					name: C,
					valves: [...T],
					sensor: D || null,
					receiver: y || null,
					sensor_on_valves: A
				});
			},
			children: [
				/* @__PURE__ */ (0, b.jsxs)("header", {
					className: "ed-head",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "ed-title",
						children: [
							d ? /* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								className: "ghost round",
								"aria-label": "Back",
								onClick: () => m(null),
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-left" })
							}) : /* @__PURE__ */ (0, b.jsx)("span", { className: "ed-title-pad" }),
							/* @__PURE__ */ (0, b.jsx)("h2", { children: d ? Dt[d] : oe }),
							/* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								className: "ghost round",
								"aria-label": "Close",
								onClick: n,
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "close" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: `ed-body ${f ? "back" : ""}`,
					children: [d ? de[d]() : /* @__PURE__ */ (0, b.jsx)(b.Fragment, { children: me }), ee && /* @__PURE__ */ (0, b.jsx)("div", {
						className: "status error",
						children: ee
					})]
				}, d ?? "main"),
				/* @__PURE__ */ (0, b.jsx)("footer", {
					className: "ed-foot",
					children: P && t ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
						/* @__PURE__ */ (0, b.jsxs)("span", {
							className: "ed-confirm small",
							children: [
								"Delete ",
								t.name,
								"? The valves keep their settings."
							]
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "ghost",
							onClick: () => F(!1),
							children: "Keep"
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "danger solid",
							disabled: M,
							onClick: () => ie({
								type: "hive_local/rooms/delete",
								room_id: t.id
							}),
							children: "Delete"
						})
					] }) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
						t && !d && /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "ghost round danger-text",
							onClick: () => F(!0),
							disabled: M,
							title: "Delete room",
							"aria-label": `Delete ${t.name}`,
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "delete-outline" })
						}),
						/* @__PURE__ */ (0, b.jsx)("span", { className: "spacer" }),
						d ? /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "primary",
							onClick: () => m(null),
							children: "Done"
						}) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "ghost",
							onClick: n,
							disabled: M,
							children: "Cancel"
						}), /* @__PURE__ */ (0, b.jsx)("button", {
							className: "primary",
							type: "submit",
							disabled: !R,
							children: t ? "Save" : "Add room"
						})] })
					] })
				})
			]
		})
	});
}
var kt = [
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
function At(e) {
	return e.boost ? `Boost · ${F(e.boost.remaining)} left` : e.away ? "Away" : e.preheat?.active_for ? `Pre-heating for ${e.preheat.active_for}` : e.mode === "schedule" ? "On the valves' schedule" : e.mode === "off" ? "Off" : "Manual";
}
function jt({ getHass: e, room: t, page: n = !1, boost: r }) {
	let [i, a] = (0, c.useState)(!1), [o, s] = (0, c.useState)(null), [l, u] = (0, c.useState)(!1), [d, f] = (0, c.useState)(""), p = (0, c.useRef)();
	(0, c.useEffect)(() => () => window.clearTimeout(p.current), []);
	let m = t.mode ?? "manual", h = (e) => `Didn't take on ${t.valve_states.filter((t) => e.includes(t.entity_id)).map((e) => e.name).join(", ")}. It may be asleep: press its dial to wake it and try again.`, g = o ?? t.boost?.temperature ?? t.target ?? t.target_range?.[1] ?? 20, _ = m !== "off" || !!t.boost, v = (n) => {
		let r = Math.min(32, Math.max(5, n));
		s(r), f(""), window.clearTimeout(p.current), p.current = window.setTimeout(async () => {
			try {
				let n = await e().callWS({
					type: "hive_local/rooms/set_target",
					room_id: t.id,
					temperature: r
				});
				n.failed.length && f(h(n.failed));
			} catch (e) {
				f(O(e));
			} finally {
				s(null);
			}
		}, 1200);
	}, y = async (n) => {
		u(!0), f("");
		try {
			let r = await e().callWS({
				type: "hive_local/rooms/mode",
				room_id: t.id,
				mode: n
			});
			r.failed.length && f(h(r.failed));
		} catch (e) {
			f(O(e));
		} finally {
			u(!1);
		}
	}, S = z(t), C = t.boost ? "Keeps the boost's time left" : m === "off" ? "Turn the room on to set a target" : m === "schedule" ? "Until the valves' next scheduled change" : t.target_range && o == null ? `The valves are set to ${ht(t.target_range[0])}–${ht(t.target_range[1])}` : "Held until you change it";
	if (n) {
		let n = t.target_range && o == null && !t.boost;
		return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
			S?.warn && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "room-sensor-note small warn",
				children: [
					/* @__PURE__ */ (0, b.jsx)(x, { name: "thermometer-alert" }),
					" ",
					S.text
				]
			}),
			/* @__PURE__ */ (0, b.jsx)(pe, {
				label: n ? `Valves ${t.target_range[0]}–${t.target_range[1]}°` : t.boost ? "Boost to" : m === "off" ? "Off" : "Target",
				value: _ ? `${g.toFixed(1)}°` : "–",
				disabled: !_,
				pending: o != null,
				onStep: (e) => v(g + e)
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "hero-modes",
				children: [/* @__PURE__ */ (0, b.jsx)("div", {
					className: "segmented full",
					role: "radiogroup",
					"aria-label": "Mode",
					children: kt.map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
						role: "radio",
						"aria-checked": m === e.id,
						className: m === e.id ? "on" : "",
						disabled: l,
						onClick: () => m !== e.id && y(e.id),
						children: e.label
					}, e.id))
				}), r]
			}),
			t.preheat && (m === "schedule" || t.preheat.active_for) && /* @__PURE__ */ (0, b.jsx)(ie, {
				getHass: e,
				room: t
			}),
			t.away && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "muted small room-mode-note",
				children: [
					"Away: the valves hold frost protection, ",
					t.frost ?? 12,
					"°, until you're back."
				]
			}),
			m === "off" && !t.away && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "muted small room-mode-note",
				children: [
					"A Hive valve can't switch off, so they hold frost protection, ",
					t.frost ?? 12,
					"°."
				]
			}),
			d && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: d
			})
		] });
	}
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "card room-control",
		children: [
			S && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: `room-sensor-note small ${S.warn ? "warn" : "muted"}`,
				children: [
					/* @__PURE__ */ (0, b.jsx)(x, { name: S.warn ? "thermometer-alert" : "thermometer-check" }),
					" ",
					S.text
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "target-row",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "target-text",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "target-label",
						children: t.boost ? "Boost to" : m === "off" ? "Off" : "Target"
					}), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: C
					})]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "target-control",
					children: [
						/* @__PURE__ */ (0, b.jsx)("button", {
							className: "round target-btn",
							disabled: !_,
							onClick: () => v(g - .5),
							"aria-label": "Lower the target",
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "minus" })
						}),
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: `target-value ${o == null ? "" : "pending"}`,
							children: _ ? `${g.toFixed(1)}°` : "–"
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							className: "round target-btn",
							disabled: !_,
							onClick: () => v(g + .5),
							"aria-label": "Raise the target",
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "segmented full",
				role: "radiogroup",
				"aria-label": "Mode",
				children: kt.map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
					role: "radio",
					"aria-checked": m === e.id,
					className: m === e.id ? "on" : "",
					disabled: l,
					onClick: () => m !== e.id && y(e.id),
					children: e.label
				}, e.id))
			}),
			m === "schedule" && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted small room-mode-note",
				children: "The valves follow the schedule kept on them (Schedule, below)."
			}),
			t.away && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "muted small room-mode-note",
				children: [
					"Away: the valves hold frost protection, ",
					t.frost ?? 12,
					"°. The room goes back to how it was when you're back (choosing a mode here keeps that instead)."
				]
			}),
			m === "off" && !t.away && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "muted small room-mode-note",
				children: [
					"A Hive valve can't switch off, so they hold the room at frost protection, ",
					t.frost ?? 12,
					"° (Settings → Frost protection). Their targets come back when you turn the room on."
				]
			}),
			d && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: d
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "sheet-field",
				children: [/* @__PURE__ */ (0, b.jsx)("span", {
					className: "sheet-label",
					children: "Valves"
				}), /* @__PURE__ */ (0, b.jsx)("ul", {
					className: "valves",
					children: t.valve_states.map((e) => /* @__PURE__ */ (0, b.jsx)(gt, {
						valve: e,
						heating: t.heating_valves.includes(e.entity_id)
					}, e.entity_id))
				})]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "room-sheet-actions",
				children: /* @__PURE__ */ (0, b.jsxs)("button", {
					className: "ghost",
					onClick: () => a(!0),
					children: [/* @__PURE__ */ (0, b.jsx)(x, { name: "pencil-outline" }), " Edit room"]
				})
			}),
			i && /* @__PURE__ */ (0, b.jsx)(Ot, {
				getHass: e,
				room: t,
				onDone: () => a(!1),
				dialog: !0
			})
		]
	});
}
function Mt(e) {
	let t = e.toLowerCase();
	return /lounge|living|sitting|family|snug/.test(t) ? "sofa-outline" : /bed|nursery|guest/.test(t) ? "bed-outline" : /kitchen|dining/.test(t) ? "silverware-fork-knife" : /landing|hall|stair/.test(t) ? "stairs" : /study|office/.test(t) ? "desk" : /bath|shower|en-?suite|wc|toilet/.test(t) ? "shower" : "home-thermometer-outline";
}
function Nt({ getHass: e, onDone: t }) {
	let [n, r] = (0, c.useState)(null), [i, a] = (0, c.useState)(/* @__PURE__ */ new Map()), [o, s] = (0, c.useState)(/* @__PURE__ */ new Set()), [l, u] = (0, c.useState)({}), [d, f] = (0, c.useState)(!1), [p, m] = (0, c.useState)("");
	(0, c.useEffect)(() => {
		e().callWS({ type: "hive_local/rooms/suggest" }).then((e) => {
			r(e), s(new Set(e.rooms.map((e, t) => t)));
		}).catch((e) => m(O(e))), e().callWS({ type: "hive_local/rooms/candidates" }).then((e) => a(new Map([...e.valves, ...e.sensors].map((e) => [e.entity_id, e.name])))).catch(() => {});
	}, [e]);
	let h = (n?.receivers.length ?? 0) > 1, g = (n?.rooms ?? []).map((e, t) => [e, t]).filter(([, e]) => o.has(e)), _ = g.length > 0 && (!h || g.every(([, e]) => l[e])), v = (n?.rooms ?? []).reduce((e, t) => e + t.valves.length, 0), y = async () => {
		f(!0), m("");
		try {
			for (let [t, n] of g) await e().callWS({
				type: "hive_local/rooms/save",
				name: t.name,
				valves: t.valves,
				sensor: t.sensor,
				receiver: l[n] ?? null
			});
			t();
		} catch (e) {
			m(O(e)), f(!1);
		}
	}, S = (e) => s((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	});
	return /* @__PURE__ */ (0, b.jsxs)(yt, {
		dialog: !0,
		label: "Set up your rooms",
		onClose: t,
		children: [
			/* @__PURE__ */ (0, b.jsx)("h2", { children: "Set up your rooms" }),
			!n && !p && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted setup-intro",
				children: "Looking for your valves…"
			}),
			n && !n.rooms.length && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted setup-intro",
				children: "Every Hive radiator valve with an area is already in a room. Give the others an area in Home Assistant, or add rooms by hand."
			}),
			n && n.rooms.length > 0 && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("p", {
				className: "muted setup-intro",
				children: [
					"Found ",
					v,
					" Hive radiator valve",
					v === 1 ? "" : "s",
					" in ",
					n.rooms.length,
					" area",
					n.rooms.length === 1 ? "" : "s",
					". Pick the rooms to create. You can rename or change any of them later."
				]
			}), /* @__PURE__ */ (0, b.jsx)("div", {
				className: "setup-list",
				children: n.rooms.map((e, t) => {
					let r = o.has(t), a = e.valves.map((e) => i.get(e) ?? e).join(", "), s = e.sensor ? `Temperature: ${i.get(e.sensor) ?? e.sensor}` : e.valves.length === 1 ? "Temperature: from the valve" : "Temperature: average of the valves";
					return /* @__PURE__ */ (0, b.jsxs)("div", {
						className: `setup-room ${r ? "on" : ""}`,
						children: [/* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							role: "checkbox",
							"aria-checked": r,
							className: "setup-room-main",
							onClick: () => S(t),
							children: [
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: `valve-check ${r ? "on" : ""}`,
									"aria-hidden": "true",
									children: r && /* @__PURE__ */ (0, b.jsx)(x, { name: "check" })
								}),
								/* @__PURE__ */ (0, b.jsxs)("span", {
									className: "setup-room-text",
									children: [
										/* @__PURE__ */ (0, b.jsx)("span", { children: e.name }),
										/* @__PURE__ */ (0, b.jsx)("span", {
											className: "muted small",
											children: a
										}),
										/* @__PURE__ */ (0, b.jsx)("span", {
											className: "muted small",
											children: s
										})
									]
								}),
								/* @__PURE__ */ (0, b.jsx)("span", {
									className: "device-icon",
									children: /* @__PURE__ */ (0, b.jsx)(x, { name: Mt(e.name) })
								})
							]
						}), h && r && /* @__PURE__ */ (0, b.jsxs)("select", {
							"aria-label": `Which receiver heats ${e.name}`,
							value: l[t] ?? "",
							onChange: (e) => u((n) => ({
								...n,
								[t]: e.target.value
							})),
							children: [/* @__PURE__ */ (0, b.jsx)("option", {
								value: "",
								disabled: !0,
								children: "Heated by…"
							}), n.receivers.map((e) => /* @__PURE__ */ (0, b.jsx)("option", {
								value: e.entry_id,
								children: e.name
							}, e.entry_id))]
						})]
					}, e.name);
				})
			})] }),
			p && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: p
			}),
			n && n.rooms.length > 0 && /* @__PURE__ */ (0, b.jsx)("button", {
				className: "sheet-go",
				style: { "--hl-accent": "var(--hl-brand)" },
				disabled: d || !_,
				onClick: y,
				children: d ? "Creating…" : `Create ${g.length} room${g.length === 1 ? "" : "s"}`
			}),
			/* @__PURE__ */ (0, b.jsx)("button", {
				className: "ghost sheet-cancel",
				onClick: t,
				disabled: d,
				children: n?.rooms.length ? "I'll set them up myself" : "Close"
			})
		]
	});
}
// src/Settings.tsx
function Pt({ getHass: e, devices: t, status: n, onSetup: r, onOpenRoom: i }) {
	let [a, o] = (0, c.useState)(null), [s, l] = (0, c.useState)("");
	(0, c.useEffect)(() => {
		e().callWS({ type: "hive_local/settings" }).then(o).catch((e) => l(O(e)));
	}, [e]);
	let u = (t) => {
		o((e) => e && {
			...e,
			...t
		}), e().callWS({
			type: "hive_local/settings/set",
			...t
		}).then((e) => {
			o(e), l("");
		}).catch((e) => l(O(e)));
	}, d = (e) => u({ outdoor_entity: e || null });
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "settings",
		children: [
			/* @__PURE__ */ (0, b.jsx)("h2", {
				className: "history-title",
				children: "Settings"
			}),
			s && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: s
			}),
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "Outside temperature" }), /* @__PURE__ */ (0, b.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "settings-row",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "weather-partly-cloudy" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Weather or outdoor sensor" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: "Shown in the heating history, next to the boiler's time on."
								})]
							}),
							/* @__PURE__ */ (0, b.jsxs)("select", {
								"aria-label": "Outside temperature",
								value: a?.outdoor_entity ?? "",
								onChange: (e) => d(e.target.value),
								disabled: !a,
								children: [/* @__PURE__ */ (0, b.jsx)("option", {
									value: "",
									children: "None"
								}), (a?.outdoor_candidates ?? []).map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
									value: e.entity_id,
									children: [e.name, e.area ? ` · ${e.area}` : ""]
								}, e.entity_id))]
							})
						]
					})
				})]
			}),
			a && /* @__PURE__ */ (0, b.jsx)(Rt, {
				data: a,
				save: u
			}),
			/* @__PURE__ */ (0, b.jsx)(Bt, {
				getHass: e,
				onOpenRoom: i
			}),
			t.map((r) => /* @__PURE__ */ (0, b.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: t.length > 1 ? r.name : "Receiver" }), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "settings-group",
					children: [r.channels.map((t) => /* @__PURE__ */ (0, b.jsx)(Ht, {
						getHass: e,
						device: r,
						channel: t,
						info: n[r.entry_id]?.[t]
					}, t)), n[r.entry_id]?.heat?.demand && /* @__PURE__ */ (0, b.jsx)(Wt, {
						getHass: e,
						device: r,
						info: n[r.entry_id].heat.demand
					})]
				})]
			}, r.entry_id)),
			/* @__PURE__ */ (0, b.jsx)(It, { getHass: e }),
			r && /* @__PURE__ */ (0, b.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "Setup" }), /* @__PURE__ */ (0, b.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, b.jsxs)("button", {
						className: "settings-row link",
						onClick: r,
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "map-marker-path" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Run setup again" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: "Rooms, rooms calling for heat, duplicate entities and the outside temperature, one step at a time."
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)(x, {
								name: "chevron-right",
								className: "slot-chev"
							})
						]
					})
				})]
			})
		]
	});
}
var Ft = (e, t, n = `${t}s`) => `${e} ${e === 1 ? t : n}`;
function It({ getHass: e, bare: t, empty: n }) {
	let [r, i] = (0, c.useState)(null), [a, o] = (0, c.useState)(!1), [s, l] = (0, c.useState)(""), u = (t) => {
		o(!0), e().callWS({ type: t }).then((e) => {
			i(e), l("");
		}).catch((e) => l(O(e))).finally(() => o(!1));
	};
	if ((0, c.useEffect)(() => u("hive_local/tidy"), [e]), !r || !r.receiver.length && !r.valves.length) return n && r ? /* @__PURE__ */ (0, b.jsx)("p", {
		className: "muted",
		children: n
	}) : null;
	let d = [r.receiver.length ? `${Ft(r.receiver.length, "receiver thermostat")} from ZHA or Zigbee2MQTT ${r.receiver.length === 1 ? "is" : "are"} disabled` : null, r.valves.length ? `${Ft(r.valves.length, "room valve")} ${r.valves.length === 1 ? "is" : "are"} hidden` : null].filter(Boolean), f = r.pending ? "Hive Local's heating and room entities replace them. Valves are only hidden: rooms still use them." : `Done: ${d.join(", and ")}. Switch any back in their entity settings, or Undo.`, p = /* @__PURE__ */ (0, b.jsx)("div", {
		className: "settings-group",
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "device-icon",
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "broom" })
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: r.pending ? "Tidy up duplicate entities" : "Duplicate entities tidied up" }), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: f
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "settings-controls",
					children: [r.undoable > 0 && /* @__PURE__ */ (0, b.jsx)("button", {
						className: "ghost",
						disabled: a,
						onClick: () => u("hive_local/tidy/undo"),
						children: "Undo"
					}), r.pending > 0 && /* @__PURE__ */ (0, b.jsxs)("button", {
						className: "device-action tidy-action",
						disabled: a,
						onClick: () => u("hive_local/tidy/apply"),
						children: ["Tidy up ", r.pending]
					})]
				})
			]
		})
	});
	return t ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [s && /* @__PURE__ */ (0, b.jsx)("div", {
		className: "status error",
		children: s
	}), p] }) : /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "settings-section",
		children: [
			/* @__PURE__ */ (0, b.jsx)("h3", { children: "Entities" }),
			s && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "status error",
				children: s
			}),
			p
		]
	});
}
var Lt = [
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
function Rt({ data: e, save: t }) {
	let [n, r] = (0, c.useState)(null), i = (0, c.useRef)(null), a = (0, c.useRef)(), o = e.boiler_kw, s = (e) => {
		if (o == null) return t({ boiler_kw: 24 });
		t({ boiler_kw: (e > 0 ? Lt.find((e) => e > o) : [...Lt].reverse().find((e) => e < o)) ?? o });
	}, l = zt[e.currency], u = n ?? e.fixed_price, d = (n, o = 0) => {
		let s = i.current ?? e.fixed_price ?? .06, c = o > 15 ? .001 : 1e-4, l = Math.max(0, Math.round((n > 0 ? Math.floor(s / c + 1e-6) + 1 : Math.ceil(s / c - 1e-6) - 1) * c * 1e4) / 1e4);
		i.current = l, r(l), window.clearTimeout(a.current), a.current = window.setTimeout(() => {
			t({
				price_source: "fixed",
				fixed_price: l
			}), i.current = null, r(null);
		}, 800);
	}, f = (n) => t(n === "fixed" && e.fixed_price == null ? {
		price_source: n,
		fixed_price: e.price ?? .06
	} : { price_source: n || null }), p = e.fit, m = e.gas_meter ? p ? `Learned ${p.kw.toFixed(1)} kW while heating from ${p.days} days${p.baseline >= .5 ? ` (plus ${p.baseline.toFixed(0)} kWh a day for hot water and cooking)` : ""}.` : e.learned_at ? "Not enough yet: it needs at least 4 days of readings with the heating on. Checked every 6 hours." : "Learning from the last 14 days…" : "Learns the boiler's real average output from your gas use. Hot water and cooking on the same meter are allowed for.", h = e.price_source === "fixed" ? "Your unit rate, below." : e.price_source === "energy" && e.energy_price == null ? "The Energy dashboard has no gas price (or it can't be read)." : e.price_source && e.price_source !== "fixed" && e.price == null ? "That entity has no price right now." : ((t) => t == null ? null : `${He(t, e.currency)} per kWh`)(e.price) ?? "Pick where the price comes from.";
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "settings-section",
		children: [
			/* @__PURE__ */ (0, b.jsx)("h3", { children: "Heating cost" }),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted small settings-help",
				children: "An estimated cost in the heating history: the boiler's time on × its average output while on × the gas price. A modern boiler turns its flame down, so it averages well below its rating: a gas meter gives the real figure."
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "settings-group",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "settings-row",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "meter-gas-outline" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Gas meter" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: m
								})]
							}),
							/* @__PURE__ */ (0, b.jsxs)("select", {
								"aria-label": "Gas meter",
								value: e.gas_meter ?? "",
								onChange: (e) => t({ gas_meter: e.target.value || null }),
								children: [/* @__PURE__ */ (0, b.jsx)("option", {
									value: "",
									children: "None"
								}), e.gas_meter_candidates.map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
									value: e.entity_id,
									children: [e.name, e.area ? ` · ${e.area}` : ""]
								}, e.entity_id))]
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "settings-row",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "fire" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Boiler rating" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: e.output_basis === "meter" ? "Not needed while the gas meter gives the output." : `Its heating output in kW, from the manual or label (often 24–35 kW for a combi). Counted at ${Math.round(e.modulation * 100)}% without a gas meter.`
								})]
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-controls",
								children: [/* @__PURE__ */ (0, b.jsx)(Gt, {
									value: o == null ? "Not set" : `${o.toLocaleString()} kW`,
									onLower: () => s(-1),
									onRaise: () => s(1)
								}), o != null && /* @__PURE__ */ (0, b.jsx)("button", {
									className: "ghost small",
									onClick: () => t({ boiler_kw: null }),
									children: "Clear"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "settings-row",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "cash" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Gas price" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: h
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "settings-controls",
								children: /* @__PURE__ */ (0, b.jsxs)("select", {
									"aria-label": "Gas price",
									value: e.price_source ?? "",
									onChange: (e) => f(e.target.value),
									children: [
										/* @__PURE__ */ (0, b.jsx)("option", {
											value: "",
											children: "None"
										}),
										/* @__PURE__ */ (0, b.jsx)("option", {
											value: "energy",
											children: "Energy dashboard"
										}),
										/* @__PURE__ */ (0, b.jsx)("option", {
											value: "fixed",
											children: "Unit rate"
										}),
										e.price_candidates.map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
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
					e.price_source === "fixed" && /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "settings-row",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "tag-outline" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Unit rate" }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: "From your bill or tariff: the gas price per kWh, without the standing charge."
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "settings-controls",
								children: /* @__PURE__ */ (0, b.jsx)(Gt, {
									value: u == null ? "–" : l ? `${(u * 100).toFixed(2)}${l}` : He(u, e.currency),
									onLower: (e) => d(-1, e),
									onRaise: (e) => d(1, e),
									hold: !0
								})
							})
						]
					})
				]
			})
		]
	});
}
var zt = {
	GBP: "p",
	EUR: "c",
	USD: "¢",
	CAD: "¢",
	AUD: "c",
	NZD: "c",
	IEP: "p"
};
function Bt({ getHass: e, onOpenRoom: t }) {
	let [n, r] = (0, c.useState)(null), [i, a] = (0, c.useState)([]), [o, s] = (0, c.useState)(null), [l, u] = (0, c.useState)(!1), [d, f] = (0, c.useState)(0);
	(0, c.useEffect)(() => {
		e().callWS({ type: "hive_local/rooms/suggest" }).then((e) => f(e.rooms.length)).catch(() => {});
	}, [e, n]), (0, c.useEffect)(() => {
		let t = e().connection.subscribeMessage((e) => {
			r(e.rooms), a(e.receivers);
		}, { type: "hive_local/rooms/subscribe" });
		return () => {
			t.then((e) => e()).catch(() => {});
		};
	}, [e]);
	let p = i.length > 1;
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "settings-section",
		children: [
			/* @__PURE__ */ (0, b.jsx)("h3", { children: "Rooms" }),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted small settings-help",
				children: "Group your Hive radiator valves into rooms. Each room then has a card on the Overview."
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "settings-group",
				children: [
					(n ?? []).map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
						className: "settings-row link",
						"data-back": `room:${e.id}`,
						onClick: () => t ? t(e.id) : s(e.id),
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", {
								className: "device-icon",
								children: /* @__PURE__ */ (0, b.jsx)(x, { name: "home-thermometer-outline" })
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "settings-text",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "muted small",
									children: [
										`${e.valves.length} valve${e.valves.length === 1 ? "" : "s"}`,
										e.sensor_name ?? "temperature from the valves",
										p ? `heated by ${e.receiver_name}` : null
									].filter(Boolean).join(" · ")
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)(x, {
								name: "chevron-right",
								className: "settings-chevron"
							})
						]
					}, e.id)),
					d > 0 && /* @__PURE__ */ (0, b.jsxs)("button", {
						className: "settings-row link add",
						onClick: () => u(!0),
						children: [/* @__PURE__ */ (0, b.jsx)("span", {
							className: "device-icon",
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "auto-fix" })
						}), /* @__PURE__ */ (0, b.jsxs)("div", {
							className: "settings-text",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: n?.length ? "Add rooms from your areas" : "Set up rooms from your areas" }), /* @__PURE__ */ (0, b.jsxs)("span", {
								className: "muted small",
								children: [
									d,
									" area",
									d === 1 ? " has" : "s have",
									" Hive valves that aren't in a room yet"
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("button", {
						className: "settings-row link add",
						onClick: () => s("new"),
						children: [/* @__PURE__ */ (0, b.jsx)("span", {
							className: "device-icon",
							children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
						}), /* @__PURE__ */ (0, b.jsx)("div", {
							className: "settings-text",
							children: /* @__PURE__ */ (0, b.jsx)("span", { children: "Add a room" })
						})]
					})
				]
			}),
			l && /* @__PURE__ */ (0, b.jsx)(Nt, {
				getHass: e,
				onDone: () => u(!1)
			}),
			o && /* @__PURE__ */ (0, b.jsx)(bt, {
				getHass: e,
				room: o === "new" ? void 0 : n?.find((e) => e.id === o),
				onDone: () => s(null)
			})
		]
	});
}
var Vt = (e) => e < 60 ? `${e} min` : e % 60 ? `${Math.floor(e / 60)} h ${e % 60} min` : `${e / 60} h`, B = [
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
function Ht({ getHass: e, device: t, channel: n, info: r }) {
	let [i, a] = (0, c.useState)(null), o = (0, c.useRef)(), s = i ?? r;
	if (!s) return null;
	let l = (r, i) => {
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
	}, u = (e) => {
		let t = B.findIndex((e) => e >= s.boost_minutes), n = t < 0 ? B.length - 1 : t;
		return B[Math.min(B.length - 1, Math.max(0, n + e))];
	}, d = n === "water";
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("div", {
		className: "settings-row",
		children: [
			/* @__PURE__ */ (0, b.jsx)("span", {
				className: "device-icon",
				children: /* @__PURE__ */ (0, b.jsx)(x, { name: d ? "water-boiler" : "radiator" })
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "settings-text",
				children: [/* @__PURE__ */ (0, b.jsx)("span", { children: d ? "Hot water boost" : "Heating boost" }), /* @__PURE__ */ (0, b.jsx)("span", {
					className: "muted small",
					children: "What Boost does unless you choose otherwise."
				})]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "settings-controls",
				children: [/* @__PURE__ */ (0, b.jsx)(Gt, {
					label: "How long",
					value: Vt(s.boost_minutes),
					onLower: () => l("boost_minutes", u(-1)),
					onRaise: () => l("boost_minutes", u(1))
				}), !d && /* @__PURE__ */ (0, b.jsx)(Gt, {
					label: "Temperature",
					value: `${s.boost_temperature.toFixed(1)}°`,
					onLower: () => l("boost_temperature", Math.max(5, s.boost_temperature - .5)),
					onRaise: () => l("boost_temperature", Math.min(32, s.boost_temperature + .5))
				})]
			})
		]
	}), !d && /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "settings-row",
		children: [
			/* @__PURE__ */ (0, b.jsx)("span", {
				className: "device-icon",
				children: /* @__PURE__ */ (0, b.jsx)(x, { name: "snowflake" })
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "settings-text",
				children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Frost protection" }), /* @__PURE__ */ (0, b.jsx)("span", {
					className: "muted small",
					children: "The target shown while the schedule has the heating off. Only for display: the receiver isn't changed."
				})]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "settings-controls",
				children: /* @__PURE__ */ (0, b.jsx)(Gt, {
					value: `${s.frost_temperature.toFixed(1)}°`,
					onLower: () => l("frost_temperature", Math.max(5, s.frost_temperature - .5)),
					onRaise: () => l("frost_temperature", Math.min(16, s.frost_temperature + .5))
				})
			})
		]
	})] });
}
var Ut = {
	warm: "On. The rooms are warm.",
	no_rooms: "On, but no room has recent valve readings.",
	stopped: "Stopped for now: it starts again once the rooms are warm.",
	mode: "On. It only acts while the heating is on Schedule.",
	schedule_off: "On. The schedule has the heating off now.",
	heating: "On. The receiver is already heating.",
	holiday: "On, but not while you're away.",
	preheat: "On. Pre-heating comes first.",
	waiting: "On. The boiler rests a few minutes between requests."
};
function Wt({ getHass: e, device: t, info: n }) {
	let { busy: r, result: i, send: a } = k(e, t.entry_id, "heat"), o = n.enabled ? n.active ? `On. Heating for ${P(n.rooms)} now.` : Ut[n.reason ?? ""] ?? "On." : "When a room this receiver heats is cold, or one of its valves is heating, the heating comes on for it. Each request lasts 30 min at a time, so it stops by itself if Home Assistant does.", s = (e, t, n) => /* @__PURE__ */ (0, b.jsx)("div", {
		className: "segmented",
		role: "radiogroup",
		"aria-label": n,
		children: [!0, !1].map((i) => /* @__PURE__ */ (0, b.jsx)("button", {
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
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "device-icon",
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "home-thermometer-outline" })
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Rooms call for heat" }), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: o
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "settings-controls",
					children: s(n.enabled, "enabled", "Rooms call for heat")
				})
			]
		}),
		n.enabled && /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "settings-row",
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "device-icon",
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "calendar-remove-outline" })
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "settings-text",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Outside the schedule" }), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "muted small",
						children: "Rooms can heat while the schedule has the heating off. Never while the heating is Off."
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "settings-controls",
					children: s(n.outside_schedule, "outside_schedule", "Outside the schedule")
				})
			]
		}),
		i?.kind === "error" && /* @__PURE__ */ (0, b.jsx)("div", {
			className: "status error",
			children: i.text
		})
	] });
}
function Gt({ label: e, value: t, onLower: n, onRaise: r, hold: i }) {
	let a = Kt(n, i), o = Kt(r, i);
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "adjust",
		children: [e && /* @__PURE__ */ (0, b.jsx)("span", {
			className: "muted small",
			children: e
		}), /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "stepper",
			children: [
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "round",
					...a,
					"aria-label": `Lower ${e ?? ""}`.trim(),
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "minus" })
				}),
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "stepper-value",
					children: t
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "round",
					...o,
					"aria-label": `Raise ${e ?? ""}`.trim(),
					children: /* @__PURE__ */ (0, b.jsx)(x, { name: "plus" })
				})
			]
		})]
	});
}
function Kt(e, t) {
	let n = (0, c.useRef)(e);
	n.current = e;
	let r = (0, c.useRef)(), i = () => window.clearTimeout(r.current);
	return (0, c.useEffect)(() => i, []), t ? {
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
// src/Onboarding.tsx
var qt = {
	rooms: "Your rooms",
	demand: "Rooms call for heat",
	tidy: "Tidy up duplicate entities",
	outside: "Outside temperature",
	done: "You're all set"
};
function Jt({ getHass: e, devices: t, status: n, onDone: r }) {
	let i = t.filter((e) => e.channels.includes("heat")), a = [
		"rooms",
		...i.length ? ["demand"] : [],
		"tidy",
		"outside",
		"done"
	], [o, s] = (0, c.useState)(0), l = a[o], u = o === a.length - 1;
	return v(!0, r), (0, c.useEffect)(() => {
		let e = (e) => e.key === "Escape" && r();
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [r]), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: (e) => e.stopPropagation(),
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "sheet room-sheet onboarding",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Set up Hive Local",
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "onboarding-dots",
					"aria-hidden": "true",
					children: a.map((e, t) => /* @__PURE__ */ (0, b.jsx)("i", { className: t === o ? "on" : t < o ? "past" : "" }, e))
				}),
				/* @__PURE__ */ (0, b.jsx)("h2", { children: qt[l] }),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "onboarding-body",
					children: [
						l === "rooms" && /* @__PURE__ */ (0, b.jsx)(Yt, { getHass: e }),
						l === "demand" && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("p", {
							className: "muted",
							children: "Lets a cold room bring the heating on even when the receiver's own thermostat is warm enough. Off unless you turn it on."
						}), /* @__PURE__ */ (0, b.jsx)("div", {
							className: "settings-group",
							children: i.map((t) => n[t.entry_id]?.heat?.demand ? /* @__PURE__ */ (0, b.jsx)(Wt, {
								getHass: e,
								device: t,
								info: n[t.entry_id].heat.demand
							}, t.entry_id) : null)
						})] }),
						l === "tidy" && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("p", {
							className: "muted",
							children: "ZHA or Zigbee2MQTT makes its own thermostat for the receiver and for each valve."
						}), /* @__PURE__ */ (0, b.jsx)(It, {
							getHass: e,
							bare: !0,
							empty: "Nothing to tidy up: no duplicates found."
						})] }),
						l === "outside" && /* @__PURE__ */ (0, b.jsx)(Xt, { getHass: e }),
						l === "done" && /* @__PURE__ */ (0, b.jsxs)("p", {
							className: "muted",
							children: [
								"Everything here is in ",
								/* @__PURE__ */ (0, b.jsx)("b", { children: "Settings" }),
								", along with boost defaults, frost protection and the gas price for cost estimates. Tap a room on the Overview to set its temperature, boost it or give its valves a schedule."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "onboarding-actions",
					children: [o > 0 && !u && /* @__PURE__ */ (0, b.jsx)("button", {
						className: "ghost",
						onClick: () => s(o - 1),
						children: "Back"
					}), /* @__PURE__ */ (0, b.jsx)("button", {
						className: "sheet-go",
						style: { "--hl-accent": "var(--hl-brand)" },
						onClick: () => u ? r() : s(o + 1),
						children: u ? "Go to the Overview" : "Next"
					})]
				}),
				!u && /* @__PURE__ */ (0, b.jsx)("button", {
					className: "ghost sheet-cancel",
					onClick: r,
					children: "Skip setup"
				})
			]
		})
	});
}
function Yt({ getHass: e }) {
	let [t, n] = (0, c.useState)(null), [r, i] = (0, c.useState)(0), [a, o] = (0, c.useState)(!1), [s, l] = (0, c.useState)(""), u = () => e().callWS({ type: "hive_local/rooms/suggest" }).then((e) => n(e.rooms.length)).catch((e) => l(O(e)));
	return (0, c.useEffect)(() => {
		u(), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => i(new Set(e.valves.map((e) => e.room).filter(Boolean)).size)).catch(() => {});
	}, [e]), /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsx)("p", {
			className: "muted",
			children: "A room groups its Hive radiator valves, so you can set, boost and schedule them together. Give a room a temperature sensor and the valves heat to its reading instead of their own, taken beside the radiator."
		}),
		s && /* @__PURE__ */ (0, b.jsx)("div", {
			className: "status error",
			children: s
		}),
		/* @__PURE__ */ (0, b.jsx)("div", {
			className: "settings-group",
			children: /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "settings-row",
				children: [
					/* @__PURE__ */ (0, b.jsx)("span", {
						className: "device-icon",
						children: /* @__PURE__ */ (0, b.jsx)(x, { name: "home-thermometer-outline" })
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "settings-text",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: t == null ? "Looking for your valves…" : t ? `${t} ${t === 1 ? "area has" : "areas have"} Hive valves that aren't in a room yet` : r ? "Every Hive valve with an area is in a room" : "No Hive radiator valves found" }), /* @__PURE__ */ (0, b.jsxs)("span", {
							className: "muted small",
							children: [r ? `${r} ${r === 1 ? "room" : "rooms"} so far. ` : "", t === 0 && !r ? "Pair them with ZHA or Zigbee2MQTT and give them an area; you can add rooms later in Settings." : "You can add or change rooms later in Settings."]
						})]
					}),
					!!t && /* @__PURE__ */ (0, b.jsx)("button", {
						className: "device-action tidy-action",
						onClick: () => o(!0),
						children: "Set up rooms"
					})
				]
			})
		}),
		a && /* @__PURE__ */ (0, b.jsx)(Nt, {
			getHass: e,
			onDone: () => {
				o(!1), u(), e().callWS({ type: "hive_local/rooms/valves" }).then((e) => i(new Set(e.valves.map((e) => e.room).filter(Boolean)).size)).catch(() => {});
			}
		})
	] });
}
function Xt({ getHass: e }) {
	let [t, n] = (0, c.useState)(null), [r, i] = (0, c.useState)("");
	(0, c.useEffect)(() => {
		e().callWS({ type: "hive_local/settings" }).then(n).catch((e) => i(O(e)));
	}, [e]);
	let a = (t) => {
		n((e) => e && {
			...e,
			outdoor_entity: t || null
		}), e().callWS({
			type: "hive_local/settings/set",
			outdoor_entity: t || null
		}).catch((e) => i(O(e)));
	};
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsx)("p", {
			className: "muted",
			children: "Shown in the heating history next to how long the boiler was on, so a cold week makes sense."
		}),
		r && /* @__PURE__ */ (0, b.jsx)("div", {
			className: "status error",
			children: r
		}),
		/* @__PURE__ */ (0, b.jsx)("div", {
			className: "settings-group",
			children: /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "settings-row",
				children: [
					/* @__PURE__ */ (0, b.jsx)("span", {
						className: "device-icon",
						children: /* @__PURE__ */ (0, b.jsx)(x, { name: "weather-partly-cloudy" })
					}),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "settings-text",
						children: /* @__PURE__ */ (0, b.jsx)("span", { children: "Weather or outdoor sensor" })
					}),
					/* @__PURE__ */ (0, b.jsxs)("select", {
						"aria-label": "Outside temperature",
						value: t?.outdoor_entity ?? "",
						onChange: (e) => a(e.target.value),
						disabled: !t,
						children: [/* @__PURE__ */ (0, b.jsx)("option", {
							value: "",
							children: "None"
						}), (t?.outdoor_candidates ?? []).map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
							value: e.entity_id,
							children: [e.name, e.area ? ` · ${e.area}` : ""]
						}, e.entity_id))]
					})
				]
			})
		})
	] });
}
// src/RoomSchedule.tsx
var Zt = {
	max_transitions: 6,
	heat_min: 5,
	heat_max: 32,
	boost_min_temp: 5,
	boost_max_minutes: 360,
	water_on: 22,
	water_off: 1
}, Qt = (e) => e[0].toUpperCase() + e.slice(1, 3);
function $t(e) {
	return e == null ? "its clock isn't set" : `its clock is ${Math.round(Math.abs(e) / 60)} min ${e < 0 ? "behind" : "ahead"}`;
}
function en({ getHass: e, room: t, onClose: n, page: r }) {
	let [i, a] = (0, c.useState)([]), [o, s] = (0, c.useState)([]), [l, u] = (0, c.useState)(Zt);
	(0, c.useEffect)(() => {
		let e = (e) => !r && e.key === "Escape" && n?.();
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [n, r]);
	let d = (0, c.useMemo)(() => ({
		noun: "valves",
		embedded: !r,
		library: { room_id: t.id },
		statusLine: t.mode === "schedule" ? "Your schedule is running. It's kept on each valve, so it runs without Home Assistant; saving writes the changed days to every valve." : `Your schedule isn't being used: the room is ${t.mode === "off" ? "off" : "on Manual"}. Choose Schedule on the room's page to use it.`,
		read: async () => {
			let n = await e().callWS({
				type: "hive_local/rooms/schedule/get",
				room_id: t.id
			});
			a(n.valves), s(n.differs), u({
				...Zt,
				...n.limits
			});
			let r = n.limits.frost;
			if (r == null) return n;
			let i = 0, o = Object.fromEntries(Object.entries(n.schedule).map(([e, t]) => [e, (t ?? []).map((e) => e.setpoint <= Zt.heat_min && e.setpoint !== r ? (i++, {
				...e,
				setpoint: r
			}) : e)]));
			return i ? {
				...n,
				edited: o,
				note: `Off used to keep the valves at ${Zt.heat_min}°; it's now frost protection, ${r}°. Save to write the change to the valves.`
			} : n;
		},
		write: async (n) => {
			let r = await e().callWS({
				type: "hive_local/rooms/schedule/set",
				room_id: t.id,
				schedule: n
			}), i = w.filter((e) => e in r.schedule).map(Qt).join(", "), a = r.valves.filter((e) => e.clock?.set).map((e) => e.name), o = r.valves.filter((e) => e.error), s = [o.length ? `Wrote ${i} to ${r.valves.length - o.length} of ${r.valves.length} valves. ${o.map((e) => `${e.name}: ${e.error}`).join(" ")}` : `Wrote ${i} to ${r.valves.length === 1 ? "the valve" : `all ${r.valves.length} valves`}. Read back to confirm they kept it.`, a.length ? `Set the clock on ${a.join(", ")}.` : ""];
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
	]), f = [];
	for (let e of i) e.error ? f.push(`${e.name} didn't answer: ${e.error}`) : e.complete || f.push(`${e.name} sent ${e.days} of 7 days.`), e.clock && !e.clock.ok && !e.error && f.push(`${e.name}: ${$t(e.clock.offset)}. It's set when you save.`);
	let p = t.mode === "schedule" ? i.filter((e) => e.schedule_mode === !1) : [];
	p.length && f.push(`${p.map((e) => e.name).join(", ")} ${p.length === 1 ? "isn't" : "aren't"} following the schedule yet: choose Manual and then Schedule again on the room's page.`), o.length && i.length > 1 && f.push(`The valves have different times on ${o.map(Qt).join(", ")}. This shows ${i.find((e) => e.days)?.name ?? "the first valve"}'s; saving a day writes it to them all.`);
	let m = /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		r ? null : /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "room-schedule-head",
			children: [/* @__PURE__ */ (0, b.jsx)("button", {
				className: "round ghost",
				onClick: () => n?.(),
				"aria-label": "Back to the room",
				children: /* @__PURE__ */ (0, b.jsx)(x, { name: "chevron-left" })
			}), /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "page-title",
				children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: "Schedule" }), /* @__PURE__ */ (0, b.jsxs)("span", {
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
		f.length > 0 && /* @__PURE__ */ (0, b.jsx)("ul", {
			className: "room-schedule-notes small",
			children: f.map((e) => /* @__PURE__ */ (0, b.jsx)("li", { children: e }, e))
		}),
		/* @__PURE__ */ (0, b.jsx)(Ne, {
			getHass: e,
			limits: l,
			source: d
		}),
		/* @__PURE__ */ (0, b.jsx)("p", {
			className: "muted small room-schedule-note",
			children: "The valves sleep between check-ins, so reading or saving can take up to a couple of minutes; pressing a valve's dial wakes it. On ZHA, each valve's clock is checked first and set if it's wrong, or the schedule would run at the wrong times."
		})
	] });
	return r ? /* @__PURE__ */ (0, b.jsx)("div", {
		className: "room-schedule room-schedule-page",
		children: m
	}) : /* @__PURE__ */ (0, b.jsx)("div", {
		className: "sheet-backdrop",
		onClick: (e) => {
			e.stopPropagation(), n?.();
		},
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "sheet heat room-sheet room-schedule",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `${t.name} schedule`,
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, b.jsx)("span", { className: "sheet-handle" }), m]
		})
	});
}
// src/RoomPage.tsx
function tn({ getHass: e, roomId: t, devices: n, status: r, limits: i, tab: a, onTab: o, onBack: s }) {
	let [l, u] = (0, c.useState)(null), [d, f] = (0, c.useState)(!1), [p, m] = (0, c.useState)(null);
	v(!!p, () => m(null));
	let h = (0, c.useRef)(null);
	(0, c.useEffect)(() => {
		let n = e().connection.subscribeMessage((e) => {
			let n = e.rooms.find((e) => e.id === t) ?? null;
			u(n), f(!n);
		}, { type: "hive_local/rooms/subscribe" });
		return () => {
			n.then((e) => e()).catch(() => {});
		};
	}, [e, t]), (0, c.useEffect)(() => {
		d && s();
	}, [d, s]);
	let [g, _] = (0, c.useState)(a === "schedule");
	if ((0, c.useEffect)(() => {
		a === "schedule" && _(!0);
	}, [a]), (0, c.useEffect)(() => {
		h.current?.scrollIntoView?.({ block: "nearest" });
	}, [a, p]), !l) return null;
	let y = n.length > 1, S = r[l.receiver ?? n[0]?.entry_id ?? ""]?.heat, C = [y ? l.receiver_name : null, At(l)].filter(Boolean).join(" · "), w = p ? Dt[p] : a === "schedule" ? "Schedule" : a === "history" ? "History" : null, T = /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "page-head",
		ref: h,
		children: [/* @__PURE__ */ (0, b.jsx)("button", {
			className: "round ghost",
			onClick: () => p ? m(null) : a === "control" ? s() : o("control"),
			"aria-label": w ? `Back to ${l.name}` : "Back to the overview",
			children: /* @__PURE__ */ (0, b.jsx)(x, { name: "arrow-left" })
		}), /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "page-title",
			children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: w ?? l.name }), /* @__PURE__ */ (0, b.jsx)("span", {
				className: "muted small",
				children: w ? l.name : C
			})]
		})]
	});
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "device-page room-page",
		children: [
			(a !== "control" || p) && T,
			g && /* @__PURE__ */ (0, b.jsx)("div", {
				hidden: a !== "schedule",
				children: /* @__PURE__ */ (0, b.jsx)(en, {
					getHass: e,
					room: l,
					page: !0
				})
			}),
			a === "history" && /* @__PURE__ */ (0, b.jsx)(Je, {
				getHass: e,
				devices: n,
				roomId: l.id
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				hidden: a !== "control",
				children: /* @__PURE__ */ (0, b.jsx)(Ot, {
					getHass: e,
					room: l,
					onDone: () => {},
					inline: !0,
					page: p,
					onPage: m,
					before: a === "control" && /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "page-stack",
						children: [
							/* @__PURE__ */ (0, b.jsx)(he, {
								getHass: e,
								room: l,
								showReceiver: !1,
								limits: i,
								defaultMinutes: S?.boost_minutes ?? 60,
								defaultTemp: S?.boost_temperature ?? 21,
								page: !0,
								head: T,
								control: (t) => /* @__PURE__ */ (0, b.jsx)(jt, {
									getHass: e,
									room: l,
									page: !0,
									boost: t
								})
							}),
							/* @__PURE__ */ (0, b.jsx)(nt, {
								getHass: e,
								which: { room_id: l.id },
								limits: Zt,
								frost: l.frost,
								inUse: l.mode === "schedule",
								onOpen: () => o("schedule")
							}),
							/* @__PURE__ */ (0, b.jsx)(rt, {
								getHass: e,
								query: {
									type: "hive_local/rooms/stats",
									room_id: l.id
								},
								onOpen: () => o("history")
							})
						]
					})
				}, l.id)
			})
		]
	});
}
// src/App.tsx
var nn = [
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
function rn({ getHass: e, narrow: t, onToggleMenu: n }) {
	let [r, i] = (0, c.useState)([]), [a, o] = (0, c.useState)(null), [s, l] = (0, c.useState)({}), [u, d] = (0, c.useState)("overview"), [f, p] = (0, c.useState)(null), [m, h] = (0, c.useState)("control"), [g, _] = (0, c.useState)(null), [y, S] = (0, c.useState)(""), [w, T] = (0, c.useState)(!1);
	(0, c.useEffect)(() => {
		e().callWS({ type: "hive_local/devices" }).then((e) => {
			i(e.devices), o(e.limits);
		}).catch((e) => S(O(e))), e().callWS({ type: "hive_local/settings" }).then((e) => T(e.onboarded === !1)).catch(() => {});
		let t = e().connection.subscribeMessage((e) => l(e.status), { type: "hive_local/subscribe" });
		return () => {
			t.then((e) => e()).catch(() => {});
		};
	}, [e]);
	let E = (0, c.useRef)(null), [D, k] = (0, c.useState)(null), A = (e, t = "control") => {
		_(e), h(t), k(`room:${e}`);
	}, j = (0, c.useCallback)(() => _(null), []), M = (e, t) => {
		p({
			entry: e,
			channel: t
		}), h("control"), k(`${e}:${t}`);
	}, N = !!f || !!g;
	(0, c.useEffect)(() => {
		!N && D && (E.current?.querySelector(`[data-back="${CSS.escape(D)}"]`)?.scrollIntoView?.({ block: "center" }), k(null));
	}, [N, D]), v(!!f, () => p(null)), v(!!g, j), v(N && m !== "control", () => h("control"));
	let P = (e) => {
		d(e), p(null), _(null);
	}, F = f && r.find((e) => e.entry_id === f.entry);
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "panel",
		children: [
			/* @__PURE__ */ (0, b.jsx)("header", { children: /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "toolbar-row",
				children: [
					t && /* @__PURE__ */ (0, b.jsx)("button", {
						className: "menu",
						onClick: n,
						"aria-label": "Menu",
						children: /* @__PURE__ */ (0, b.jsx)(x, { name: "menu" })
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "brand",
						children: [/* @__PURE__ */ (0, b.jsx)(C, {}), /* @__PURE__ */ (0, b.jsx)("h1", { children: "Hive Local" })]
					}),
					/* @__PURE__ */ (0, b.jsx)("nav", {
						className: "tabs",
						role: "tablist",
						children: nn.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
							role: "tab",
							"aria-selected": e.id === u,
							className: e.id === u ? "on" : "",
							onClick: () => P(e.id),
							children: [/* @__PURE__ */ (0, b.jsx)(x, { name: e.icon }), /* @__PURE__ */ (0, b.jsx)("span", { children: e.label })]
						}, e.id))
					})
				]
			}) }),
			/* @__PURE__ */ (0, b.jsxs)("main", {
				ref: E,
				children: [
					y && /* @__PURE__ */ (0, b.jsx)("div", {
						className: "status error",
						children: y
					}),
					!r.length && !y && /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "empty-state",
						children: [/* @__PURE__ */ (0, b.jsx)(C, { size: 56 }), /* @__PURE__ */ (0, b.jsx)("p", { children: "No receivers yet. Add one under Settings → Devices & services → Add integration → Hive Local." })]
					}),
					F && a ? /* @__PURE__ */ (0, b.jsx)(it, {
						getHass: e,
						device: F,
						channel: f.channel,
						info: s[F.entry_id]?.[f.channel],
						limits: a,
						showDevice: r.length > 1,
						tab: m,
						onTab: h,
						onBack: () => p(null)
					}, `${f.entry}-${f.channel}`) : g ? /* @__PURE__ */ (0, b.jsx)(tn, {
						getHass: e,
						roomId: g,
						devices: r,
						status: s,
						limits: a,
						tab: m,
						onTab: h,
						onBack: j
					}, g) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
						u === "overview" && /* @__PURE__ */ (0, b.jsx)(le, {
							getHass: e,
							devices: r,
							status: s,
							limits: a,
							onOpenDevice: M,
							onOpenRoom: A
						}),
						u === "devices" && r.length > 0 && /* @__PURE__ */ (0, b.jsx)(st, {
							getHass: e,
							devices: r,
							status: s,
							limits: a,
							onOpenDevice: M
						}),
						u === "stats" && r.length > 0 && /* @__PURE__ */ (0, b.jsx)(Je, {
							getHass: e,
							devices: r
						}),
						u === "settings" && r.length > 0 && /* @__PURE__ */ (0, b.jsx)(Pt, {
							getHass: e,
							devices: r,
							status: s,
							onSetup: () => T(!0),
							onOpenRoom: (e) => A(e)
						})
					] })
				]
			}),
			w && r.length > 0 && /* @__PURE__ */ (0, b.jsx)(Jt, {
				getHass: e,
				devices: r,
				status: s,
				onDone: () => {
					T(!1), d("overview"), e().callWS({
						type: "hive_local/settings/set",
						onboarded: !0
					}).catch(() => {});
				}
			})
		]
	});
}
// src/styles.ts
var an = "\n:host {\n  /* One accent for everything that's on or active (heating, hot water, boosting, the selected tab):\n     HA's heating orange. Heating and hot water share it. */\n  --hl-brand: var(--state-climate-heat-color, #ff8100);\n  --hl-heat: var(--hl-brand);\n  /* Main buttons and selected chips use the accent too, not HA's blue. */\n  --hl-accent: var(--hl-brand);\n  --hl-water: var(--hl-brand);\n  --hl-idle: var(--secondary-text-color, #727272);\n  --hl-off: var(--disabled-text-color, #9e9e9e);\n  --hl-off-fill: color-mix(in srgb, var(--secondary-text-color, #888) 18%, transparent);\n  --hl-radius: 18px;\n  --hl-soft: color-mix(in srgb, var(--primary-text-color, #000) 6%, transparent);\n  display: block; height: 100%;\n  background: var(--primary-background-color);\n  color: var(--primary-text-color);\n  font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));\n  -webkit-font-smoothing: antialiased;\n}\n* { box-sizing: border-box; }\n.panel { min-height: 100%; background: var(--primary-background-color); }\n.icon-wrap { display: inline-flex; align-items: center; justify-content: center; line-height: 0; --mdc-icon-size: 20px; }\n.spacer { flex: 1; }\n.muted { color: var(--secondary-text-color); font-size: 14px; }\n.small { font-size: 12px; }\n\n/* Header: logo and title, with the tabs inline beside them (they wrap to a row of their own when there's no room) */\nheader { position: sticky; top: 0; z-index: 2; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, #fff); border-bottom: var(--app-header-border-bottom, none); }\n/* In the companion app HA already places the panel below the status bar / Dynamic Island,\n   leaving that strip in its own colour. Paint the header's colour up into it, as HA's own\n   top bars reach it. Nothing shows where there's no safe area (desktop, browsers). */\nheader::before { content: \"\"; position: absolute; left: 0; right: 0; bottom: 100%; height: env(safe-area-inset-top, 0px); background: inherit; pointer-events: none; }\n.toolbar-row { display: flex; align-items: center; flex-wrap: wrap; column-gap: 20px; min-height: 56px; padding: 0 16px; }\n.brand { display: flex; align-items: center; gap: 10px; height: 56px; flex: none; }\n.toolbar-row h1 { font-size: 20px; font-weight: 400; margin: 0; white-space: nowrap; }\n.logo-mark { display: block; flex: none; }\n.empty-state .logo-mark { opacity: .9; }\n.toolbar-row .menu { background: transparent; border: 0; color: inherit; padding: 8px; margin-left: -8px; margin-right: -10px; border-radius: 50%; }\n.toolbar-row .menu:hover { background: rgba(255,255,255,.12); }\n/* Pills. flex-shrink 0: when they don't fit beside the logo, the tabs wrap onto their own row instead of squashing. */\n.tabs { display: flex; align-items: center; gap: 4px; flex: 1 0 auto; padding: 10px 0; margin: 0 -8px 0 -4px; overflow-x: auto; scrollbar-width: none; }\n.tabs::-webkit-scrollbar { display: none; }\n.tabs button { flex: none; display: inline-flex; align-items: center; gap: 8px; height: 36px; border: 0; border-radius: 999px; background: transparent; color: inherit; opacity: .75; padding: 0 14px; font-weight: 500; letter-spacing: .01em; }\n.tabs button:hover:not(:disabled) { opacity: .95; background: color-mix(in srgb, currentColor 7%, transparent); }\n.tabs button:active:not(:disabled) { transform: none; }\n.tabs button.on, .tabs button.on:hover:not(:disabled) { opacity: 1; background: color-mix(in srgb, currentColor 13%, transparent); }\n.tabs .icon-wrap { --mdc-icon-size: 18px; }\n\nmain { max-width: 1040px; margin: 0 auto; padding: 20px 16px 32px; display: flex; flex-direction: column; gap: 16px; }\n.stack { display: flex; flex-direction: column; gap: 16px; }\n\n/* Cards */\n.card { background: var(--card-background-color); border-radius: var(--hl-radius); border: 1px solid var(--divider-color); padding: 18px; display: flex; flex-direction: column; gap: 14px; }\n.card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }\n.title { display: flex; align-items: center; gap: 12px; }\n.title-icon { width: 40px; height: 40px; flex: none; border-radius: 10px; --mdc-icon-size: 22px; color: var(--secondary-text-color); background: var(--hl-soft); }\n.card.heat { --hl-accent: var(--hl-heat); }\n.card.water { --hl-accent: var(--hl-water); }\nh2 { font-size: 18px; font-weight: 500; margin: 0; }\nh3 { font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; color: var(--secondary-text-color); margin: 6px 0 -4px; }\n\n/* Controls */\nbutton { font: inherit; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 14px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); cursor: pointer; transition: background .15s, border-color .15s, opacity .15s, transform .1s; }\nbutton:hover:not(:disabled) { background: var(--hl-soft); }\nbutton:active:not(:disabled) { transform: scale(.98); }\nbutton:disabled { opacity: .45; cursor: default; }\nbutton:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }\nbutton.primary { background: var(--hl-accent, var(--primary-color)); color: var(--text-primary-color, #fff); border-color: transparent; }\nbutton.primary:hover:not(:disabled) { background: var(--hl-accent, var(--primary-color)); filter: brightness(1.08); }\nbutton.ghost { border-color: transparent; background: transparent; color: var(--secondary-text-color); padding-right: 6px; }\nbutton.round { width: 36px; height: 36px; padding: 0; border-radius: 50%; }\nbutton.danger { color: var(--error-color); border-color: transparent; background: transparent; }\nselect, input[type=time], input[type=text] { font: inherit; font-size: 14px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; }\n.toolbar, .actions, .inline-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.inline-row { gap: 12px; }\n\n.segmented { display: inline-flex; padding: 3px; gap: 3px; border-radius: 12px; background: var(--hl-soft); }\n.segmented.full { display: flex; }\n.segmented.full button { flex: 1; }\n.segmented button { border: 0; border-radius: 9px; background: transparent; padding: 7px 12px; color: var(--secondary-text-color); }\n.segmented button.on { background: var(--card-background-color); color: var(--primary-text-color); font-weight: 500; }\n.segmented .raw { padding: 7px 10px; }\n\n.chip { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); white-space: nowrap; }\n.chip .icon-wrap { --mdc-icon-size: 14px; }\n.chip.mode-boost { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); color: var(--hl-heat); }\n.water .chip.mode-boost { background: color-mix(in srgb, var(--hl-water) 16%, transparent); color: var(--hl-water); }\n.chip.unsaved { background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent); color: var(--warning-color, #ffa600); }\n.channel-switch { align-self: flex-start; }\n.channel-switch .icon-wrap { --mdc-icon-size: 18px; }\n.chips { display: flex; flex-wrap: wrap; gap: 8px; }\n.chip-btn { border-radius: 999px; padding: 6px 14px; }\n.chip-btn.on { background: color-mix(in srgb, var(--hl-accent, var(--primary-color)) 16%, transparent); border-color: var(--hl-accent, var(--primary-color)); color: var(--hl-accent, var(--primary-color)); font-weight: 500; }\n\n.status { padding: 10px 14px; border-radius: 10px; font-size: 14px; background: var(--hl-soft); }\n.status.ok { background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent); }\n.status.error { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); color: var(--error-color); }\n.status.busy { opacity: .8; }\n\n.empty-state { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; padding: 48px 16px; color: var(--secondary-text-color); }\n.empty-state .icon-wrap { --mdc-icon-size: 48px; opacity: .5; }\n\n/* Overview: quick actions, filter pills and device cards */\n.home { display: flex; flex-direction: column; gap: 12px; }\n.home-section { font-size: 19px; font-weight: 700; letter-spacing: -.01em; text-transform: none; letter-spacing: 0; color: var(--primary-text-color); margin: 6px 0 0; }\n.quick { display: flex; gap: 10px; overflow-x: auto; scrollbar-width: none; padding: 2px 2px 6px; margin: 0 -2px; }\n.quick::-webkit-scrollbar { display: none; }\n.quick-action { flex: none; padding: 0; gap: 0; border-radius: 14px; overflow: hidden; align-items: stretch; background: var(--card-background-color); }\n.quick-icon { padding-left: 14px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); }\n.quick-icon .icon-wrap { --mdc-icon-size: 22px; }\n.quick-label { padding: 14px 16px 14px 10px; white-space: nowrap; }\n.pills { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 2px; }\n.pills::-webkit-scrollbar { display: none; }\n.pill { flex: none; border-radius: 999px; padding: 8px 16px; background: var(--card-background-color); }\n.pill .icon-wrap { --mdc-icon-size: 18px; }\n.pill.on, .pill.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; border-color: transparent; font-weight: 500; }\n/* Cards in a row share its height. */\n.device-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 12px; align-items: stretch; }\n.card.device { padding: 0; gap: 0; overflow: hidden; height: 100%; }\n.device-head { flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 18px 18px 20px; cursor: pointer; outline: none; transition: background .15s; }\n.device-head:hover { background: color-mix(in srgb, var(--primary-text-color) 3%, transparent); }\n.device-head:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }\n.device-row { display: flex; align-items: center; gap: 12px; }\n/* Our own icon tile: a rounded square with the logo's warm gradient (not a diamond). */\n/* Icons: grey, in a shaded rounded box. */\n.device-icon { width: 40px; height: 40px; flex: none; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); background: var(--hl-soft); }\n.device-icon .icon-wrap { --mdc-icon-size: 22px; }\n.device-name { display: flex; flex-direction: column; min-width: 0; flex: 1; font-size: 17px; font-weight: 500; }\n.device-name .small { font-weight: 400; }\n.device-status { font-size: 14px; color: var(--secondary-text-color); white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }\n.device-status b { color: var(--primary-text-color); font-weight: 600; }\n.status-icon { --mdc-icon-size: 18px; color: var(--hl-heat); }\n.water .status-icon { color: var(--hl-water); }\n.device-big { flex: 1; font-size: 54px; font-weight: 400; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; display: grid; grid-template-columns: auto 1fr; }\n.device-big span { font-size: 30px; line-height: 1.1; }\n.device-big small { grid-column: 1 / -1; font-size: 13px; letter-spacing: 0; color: var(--secondary-text-color); margin-top: 4px; font-weight: 400; }\n.device-action { min-width: 120px; height: 50px; border-radius: 14px; border: 0; font-size: 17px; font-weight: 500; color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 12%, transparent); }\n.device-action:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 20%, transparent); }\n.device-action.boosting, .device-action.boosting:hover:not(:disabled) { color: #fff; background: var(--hl-accent); }\n.status-icon.done { color: var(--success-color, #43a047); }\n.status-icon.away { color: var(--secondary-text-color); }\n.stop-square { width: 16px; height: 16px; border-radius: 3px; background: currentColor; }\n.device.heat { --hl-accent: var(--hl-heat); }\n.device.water { --hl-accent: var(--hl-water); }\n.device-name .warn { color: var(--warning-color, #ffa600); font-weight: 500; }\n\n\n.device-body { display: flex; flex-direction: column; gap: 14px; padding: 4px 16px 16px; border-top: 1px solid var(--divider-color); }\n.schedule-link { align-self: center; }\n\n/* Boost sheet: slides up from the bottom on phones, a centred dialog on wider screens */\n.sheet-backdrop { position: fixed; inset: 0; z-index: 10; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.45); animation: hl-fade .15s ease-out; }\n.sheet { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 18px; padding: 14px 20px 18px; border-radius: 24px; background: var(--card-background-color); color: var(--primary-text-color); }\n.sheet.heat { --hl-accent: var(--hl-heat); }\n.sheet.water { --hl-accent: var(--hl-water); }\n.sheet-handle { align-self: center; width: 40px; height: 4px; border-radius: 2px; background: var(--divider-color); }\n.sheet-title { display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; }\n.sheet-title h2 { font-size: 24px; }\n.sheet-field { display: flex; flex-direction: column; gap: 10px; }\n.sheet-label { font-size: 14px; color: var(--secondary-text-color); }\n.sheet-temp { display: flex; align-items: center; gap: 12px; }\n.sheet-step { width: 52px; height: 52px; flex: none; border-color: var(--divider-color); }\n.sheet-step .icon-wrap { --mdc-icon-size: 24px; }\n.sheet-temp-value { flex: 1; text-align: center; padding: 14px 0; border-radius: 18px; color: #fff; font-size: 44px; font-weight: 300; font-variant-numeric: tabular-nums; background: linear-gradient(135deg, #FF9F43, #F0532B); }\n.sheet-lengths { display: grid; grid-template-columns: repeat(auto-fit, minmax(64px, 1fr)); gap: 8px; }\n.sheet-lengths button { height: 46px; padding: 0 6px; border-radius: 12px; }\n.sheet-lengths button.on, .sheet-lengths button.on:hover:not(:disabled) { background: var(--hl-accent); border-color: transparent; color: #fff; font-weight: 500; }\n.sheet-live { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 18px; padding: 8px 0; }\n.sheet-live .icon-wrap { --mdc-icon-size: 22px; color: var(--secondary-text-color); }\n.sheet-go { height: 52px; border: 0; border-radius: 14px; font-size: 16px; font-weight: 600; color: #fff; background: var(--hl-accent); }\n.sheet-go:hover:not(:disabled) { background: var(--hl-accent); filter: brightness(1.06); }\n.sheet-go.stop { color: var(--error-color, #db4437); background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent); }\n.sheet-cancel { align-self: center; padding: 8px 16px; font-size: 15px; }\n@keyframes hl-fade { from { opacity: 0; } }\n@keyframes hl-rise { from { transform: translateY(40px); opacity: 0; } }\n\n/* Device controls (opened from a card) */\n.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }\n.channel { gap: 16px; }\n.holiday-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: var(--hl-soft); }\n.holiday-row > .icon-wrap { --mdc-icon-size: 20px; color: var(--secondary-text-color); }\n.holiday-text { flex: 1; }\n.holiday-row > button { padding: 6px 12px; }\n.target-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding-top: 8px; }\n.target-text { display: flex; flex-direction: column; gap: 2px; }\n.target-label { font-size: 16px; font-weight: 500; }\n.target-control { display: inline-flex; align-items: center; gap: 6px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }\n.target-btn { width: 44px; height: 44px; background: var(--card-background-color); }\n.target-btn .icon-wrap { --mdc-icon-size: 22px; }\n.target-value { min-width: 76px; text-align: center; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; }\n.target-value.pending { color: var(--hl-heat); }\n.card-actions { display: flex; align-items: center; gap: 8px; }\n\n.stepper { background: var(--card-background-color); }\n.stepper { display: inline-flex; align-items: center; gap: 4px; padding: 2px; border-radius: 999px; background: var(--hl-soft); }\n.stepper button.round { border-color: transparent; background: transparent; width: 32px; height: 32px; }\n.stepper button.round:hover { background: var(--card-background-color); }\n.stepper-value { min-width: 56px; text-align: center; font-variant-numeric: tabular-nums; font-weight: 500; }\n\n/* Schedule: a status line, a strip of day circles, and the day's time slots */\n.sched { display: flex; flex-direction: column; gap: 14px; position: relative; padding-bottom: 72px; }\n\n.sched-head { position: relative; display: flex; flex-direction: column; gap: 10px; }\n.sched-status { margin: 0; font-size: 14px; }\n/* Read, Earlier versions, Profiles and Copy: one row of labelled pills under the status line that scrolls sideways when it doesn't fit. */\n.sched-tools { display: flex; gap: 8px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; }\n.sched-tools::-webkit-scrollbar { display: none; }\n.sched-tool { flex: none; gap: 6px; padding: 8px 14px 8px 11px; border-radius: 999px; border: 1px solid var(--divider-color); background: transparent; color: var(--primary-text-color); font-size: 14px; font-weight: 500; white-space: nowrap; }\n.sched-tool .icon-wrap { --mdc-icon-size: 18px; color: var(--secondary-text-color); }\n.sched-tool:hover:not(:disabled) { background: var(--hl-soft); }\n.sched-tool[aria-expanded=\"true\"] { background: var(--hl-soft); border-color: var(--secondary-text-color); }\n.sched-tools-wrap { position: relative; }\n/* On a phone the row runs to the screen's edges. */\n@media (max-width: 600px) { .sched-tools-wrap { margin: 0 -16px; } .sched-tools { padding: 0 16px; scroll-padding: 0 16px; } }\n/* On a phone the row fades out at an end with more to scroll to, and a grey chevron there scrolls it along. */\n.sched-tools.more-right { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to right, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-tools.more-left { -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to left, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-tools.more-left.more-right { -webkit-mask-image: linear-gradient(to right, transparent 40px, #000 110px, #000 calc(100% - 110px), transparent calc(100% - 40px)); mask-image: linear-gradient(to right, transparent 40px, #000 110px, #000 calc(100% - 110px), transparent calc(100% - 40px)); }\n.sched-more { position: absolute; top: 0; bottom: 0; z-index: 1; width: 48px; padding: 0; border: 0; border-radius: 0; background: none; color: var(--secondary-text-color); }\n.sched-more .icon-wrap { --mdc-icon-size: 26px; }\n.sched-more.right { right: 0; justify-content: flex-end; padding-right: 10px; }\n.sched-more.left { left: 0; justify-content: flex-start; padding-left: 10px; }\n.sched-more:hover:not(:disabled) { background: none; color: var(--primary-text-color); }\n/* The menu hangs off the head, not the pill, so the scrolling row doesn't clip it. */\n.sched-copy { display: contents; }\n.sched-menu-backdrop { position: fixed; inset: 0; z-index: 4; }\n.sched-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 5; min-width: 240px; display: flex; flex-direction: column; padding: 6px; border-radius: 14px; background: var(--card-background-color); border: 1px solid var(--divider-color); }\n.sched-menu button { justify-content: flex-start; border: 0; border-radius: 10px; padding: 11px 12px; background: transparent; white-space: nowrap; }\n.sched-menu button:hover:not(:disabled) { background: var(--hl-soft); }\n.sched-days { display: flex; justify-content: space-between; gap: 4px; padding: 12px 10px; border-radius: 16px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }\n.sched-day { position: relative; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 2px solid transparent; background: transparent; font-size: 18px; font-weight: 500; color: var(--primary-text-color); }\n.sched-day:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }\n.sched-day.today { border-color: var(--hl-brand); color: var(--hl-brand); }\n.sched-day.on, .sched-day.on:hover:not(:disabled) { background: var(--hl-brand); border-color: var(--hl-brand); color: #fff; }\n.sched-dot { position: absolute; top: 2px; right: 2px; width: 8px; height: 8px; border-radius: 50%; background: var(--warning-color, #ffa600); border: 2px solid var(--card-background-color); }\n.sched-list { display: flex; flex-direction: column; gap: 4px; }\n.sched-empty { margin: 8px 4px; }\n.slot { justify-content: flex-start; gap: 18px; padding: 10px 8px; border: 0; border-radius: 16px; background: transparent; text-align: left; }\n.slot:hover:not(:disabled) { background: var(--hl-soft); }\n.slot-badge { width: 58px; height: 58px; flex: none; border-radius: 50%; border: 3px solid var(--hl-brand); display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 500; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }\n.slot-badge.off { border-color: var(--divider-color); color: var(--secondary-text-color); }\n.slot-badge.off .icon-wrap, .slot-badge.add .icon-wrap { --mdc-icon-size: 24px; }\n.slot-badge.add { border: 2px dashed var(--divider-color); color: var(--secondary-text-color); }\n.slot-time { flex: 1; font-size: 20px; font-variant-numeric: tabular-nums; }\n.slot-add .slot-time { font-size: 16px; color: var(--secondary-text-color); }\n.slot-chev { color: var(--secondary-text-color); }\n/* Unwritten changes: a dark bar across the bottom, above the tab bar on phones. */\n.sched-save { position: sticky; bottom: 16px; z-index: 2; display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 16px; border-radius: 16px; background: var(--primary-text-color); color: var(--card-background-color); }\n.sched-save-icon { --mdc-icon-size: 20px; opacity: .8; }\n.sched-undo { border: 0; background: transparent; color: inherit; opacity: .8; padding: 10px 12px; }\n.sched-undo:hover:not(:disabled) { background: color-mix(in srgb, var(--card-background-color) 12%, transparent); opacity: 1; }\n.sched-write { border: 0; border-radius: 12px; padding: 10px 20px; background: var(--hl-brand); color: #fff; font-weight: 600; }\n.sched-write:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }\n.sched-changed { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; }\n.fab-wrap { position: fixed; right: 24px; bottom: 24px; z-index: 4; }\n.fab { width: 56px; height: 56px; padding: 0; border-radius: 50%; border: 0; background: var(--hl-brand); color: #fff; }\n.fab:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }\n.fab .icon-wrap { --mdc-icon-size: 26px; }\n.sheet-time { font: inherit; font-size: 28px; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; text-align: center; }\n.sheet-note { margin: -6px 0 0; text-align: center; }\n/* Schedule versions and profiles (ScheduleLibrary.tsx). */\n.lib-sheet { max-height: calc(100vh - 32px); overflow-y: auto; gap: 14px; }\n.lib-sheet .sheet-title .muted { max-width: 360px; }\n.lib-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; }\n.lib-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }\n.lib-row + .lib-row { border-top: 1px solid var(--divider-color); }\n.lib-icon { flex: none; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }\n.lib-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.lib-name { display: flex; align-items: center; gap: 8px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.lib-chip { font-size: 11px; font-weight: 500; padding: 1px 8px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); }\n.lib-row > button { flex: none; }\n.lib-empty { margin: 0; text-align: center; }\n.lib-save { display: flex; flex-direction: column; gap: 8px; }\n.lib-save-row { display: flex; gap: 8px; }\n.lib-save-row input { flex: 1; min-width: 0; }\n.room-sheet { max-height: calc(100vh - 32px); overflow-y: auto; }\n.room-sheet .sheet-live .heating { color: var(--hl-heat); }\n.room-sheet-actions { display: flex; justify-content: space-between; align-items: center; }\n.room-sheet-actions .sheet-cancel { align-self: auto; }\n.room-sensor-note { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: -8px; text-align: center; --mdc-icon-size: 16px; }\n.room-sensor-note.warn { color: var(--warning-color, #ffa600); }\n.sensor-toggle { display: flex; flex-direction: column; gap: 6px; max-width: 420px; }\n.sensor-toggle-main { justify-content: flex-start; gap: 12px; padding: 11px 14px; border: 1px solid var(--divider-color); border-radius: 12px; background: transparent; text-align: left; }\n.sensor-toggle-main:hover:not(:disabled) { background: transparent; }\n.sensor-toggle .warn { color: var(--warning-color, #ffa600); }\n.room-sheet-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: transparent; text-align: left; justify-content: flex-start; }\n.room-sheet-row > span:nth-child(2) { flex: 1; }\n.room-sheet-row .icon-wrap { color: var(--secondary-text-color); }\n.room-schedule { max-width: 520px; gap: 14px; }\n.room-schedule-head { display: flex; align-items: center; gap: 10px; }\n.room-schedule-head .page-title { flex: 1; min-width: 0; }\n.room-schedule-head h2 { font-size: 20px; }\n.room-schedule-note { margin: 0; }\n.room-schedule-mode { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--divider-color); }\n.room-schedule-mode-text { flex: 1; }\n.room-schedule-mode .icon-wrap { color: var(--secondary-text-color); }\n.room-schedule-notes { margin: 0; padding: 10px 14px 10px 28px; border-radius: 10px; background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent); display: flex; flex-direction: column; gap: 4px; }\n/* In a dialog the save bar sticks to its bottom instead of the page's. */\n.sched.embedded { padding-bottom: 0; }\n.sched.embedded .sched-save { bottom: 0; }\n.valve-count { margin-left: 8px; padding: 2px 8px; border-radius: 999px; font-size: 12px; background: color-mix(in srgb, var(--hl-brand) 14%, transparent); color: var(--hl-brand); }\n.valve-picker { display: flex; flex-direction: column; gap: 8px; }\n.valve-search { display: flex; align-items: center; gap: 8px; padding: 0 6px 0 12px; border-radius: 12px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }\n.valve-search input { flex: 1; min-width: 0; font: inherit; font-size: 15px; padding: 10px 0; border: 0; background: transparent; color: var(--primary-text-color); outline: none; }\n.valve-search input::-webkit-search-cancel-button { display: none; }\n.valve-search .round { width: 30px; height: 30px; }\n.valve-search:focus-within { outline: 2px solid var(--primary-color); outline-offset: 0; }\n.valve-list { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; overflow-y: auto; max-height: 300px; overscroll-behavior: contain; }\n.valve-pick { flex: none; display: flex; align-items: center; gap: 8px; padding-right: 10px; }\n.valve-pick + .valve-pick { border-top: 1px solid var(--divider-color); }\n.valve-pick.on { background: color-mix(in srgb, var(--hl-brand) 7%, transparent); }\n.valve-pick-main { flex: 1; min-width: 0; justify-content: flex-start; gap: 12px; padding: 11px 6px 11px 14px; border: 0; border-radius: 0; background: transparent; text-align: left; }\n.valve-pick-main:hover:not(:disabled) { background: transparent; }\n.valve-check { width: 22px; height: 22px; flex: none; border-radius: 50%; border: 1.5px solid var(--divider-color); display: flex; align-items: center; justify-content: center; --mdc-icon-size: 16px; color: #fff; }\n.valve-check.on { background: var(--hl-brand); border-color: var(--hl-brand); }\n.valve-pick-text { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 14.5px; }\n.valve-pick-read { color: var(--secondary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }\n.valve-pick .warn { color: var(--warning-color, #ffa600); }\n.valve-find { flex: none; padding: 5px 10px; border-radius: 999px; font-size: 12.5px; color: var(--secondary-text-color); --mdc-icon-size: 16px; }\n.valve-find.on, .valve-find.on:disabled { opacity: 1; border-color: var(--hl-brand); color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }\n.setup-intro { text-align: center; margin: -6px 8px 0; line-height: 1.45; }\n.setup-list { display: flex; flex-direction: column; gap: 8px; }\n.setup-room { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--divider-color); border-radius: 14px; padding-bottom: 0; }\n.setup-room.on { border-color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 6%, transparent); }\n.setup-room.on select { margin: 0 14px 12px 48px; }\n.setup-room-main { justify-content: flex-start; align-items: flex-start; gap: 12px; padding: 12px 14px; border: 0; background: transparent; text-align: left; }\n.setup-room-main:hover:not(:disabled) { background: transparent; }\n.setup-room-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: 15px; font-weight: 500; }\n.setup-room-text .muted { font-weight: 400; }\n.room-sheet.room-editor:not(.ed) h2 { text-align: center; font-size: 22px; }\n/* The room editor: a sticky header (Back, title, Close), a first page of rows that open sub-pages, and a sticky footer. */\n.sheet.ed { max-width: 520px; padding: 0; gap: 0; overflow: hidden; display: flex; max-height: min(860px, calc(100vh - 32px)); }\n.ed-form { display: flex; flex-direction: column; min-height: 0; flex: 1; }\n.ed-head { display: flex; flex-direction: column; gap: 6px; padding: 10px 16px; border-bottom: 1px solid var(--divider-color); }\n.ed-head .sheet-handle { display: none; }\n.ed-title { display: flex; align-items: center; gap: 6px; min-height: 40px; }\n.ed-title h2 { flex: 1; min-width: 0; margin: 0; font-size: 20px; font-weight: 600; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ed-title-pad { width: 36px; flex: none; }\n.ed-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 22px; padding: 18px 22px 22px; animation: hl-ed-in .18s ease-out; }\n.ed-body.back { animation-name: hl-ed-back; }\n@keyframes hl-ed-in { from { opacity: 0; transform: translateX(24px); } }\n@keyframes hl-ed-back { from { opacity: 0; transform: translateX(-24px); } }\n@media (prefers-reduced-motion: reduce) { .ed-body { animation: none; } }\n.ed-section { display: flex; flex-direction: column; gap: 8px; }\n.ed-section h3 { display: flex; align-items: center; margin: 0 2px; font-size: 12px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--secondary-text-color); }\n.ed-section h3 .valve-count { text-transform: none; letter-spacing: 0; }\n.ed-note { margin: 0 2px; }\n.ed-name { width: 100%; box-sizing: border-box; font: inherit; font-size: 17px; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); }\n.ed-name:focus { outline: 2px solid var(--hl-brand); outline-offset: -1px; border-color: transparent; }\n.ed-group { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; overflow: hidden; }\n.ed-inline .ed-group { background: var(--card-background-color); border-radius: var(--hl-radius); }\n.ed .ed-group > * + * { border-top: 1px solid var(--divider-color); }\n.ed-row { display: flex; align-items: center; justify-content: flex-start; gap: 12px; width: 100%; min-height: 56px; padding: 10px 14px; border: 0; border-radius: 0; background: transparent; text-align: left; font: inherit; color: inherit; box-sizing: border-box; }\n.ed-row:hover:not(:disabled) { background: transparent; }\nbutton.ed-row { cursor: pointer; }\nbutton.ed-row:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }\n.ed-nav:hover:not(:disabled) { background: var(--hl-soft); }\n.ed-icon { width: 36px; height: 36px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }\n.ed-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; font-size: 15px; }\n.ed-text .warn { color: var(--warning-color, #ffa600); }\n.ed-value { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14.5px; color: var(--secondary-text-color); }\n.ed-value.warn { color: var(--warning-color, #ffa600); }\n.ed-chev { color: var(--secondary-text-color); --mdc-icon-size: 20px; margin-right: -4px; }\n.ed .valve-list { border-radius: 14px; max-height: none; overflow: hidden; }\n.ed .valve-find { width: 34px; height: 34px; padding: 0; border-radius: 50%; }\n.ed-radio { width: 22px; height: 22px; flex: none; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--divider-color); }\n.ed-radio.on { border: 7px solid var(--hl-brand); }\n.ed-foot { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--divider-color); background: var(--card-background-color); }\n.ed-foot .primary { min-width: 96px; }\n.ed-foot .spacer { flex: 1; }\n.ed-foot button.danger-text { color: var(--error-color, #db4437); }\n.ed-confirm { flex: 1; min-width: 0; }\nbutton.danger.solid { background: var(--error-color, #db4437); color: #fff; }\n/* The room page's Settings tab: the editor's rows and pages inline, saved as they change. */\n/* The top of a device or room page (Elliot, 2026-12-06: \"coloured top, like a weather app\"): a\n   tinted area fading into the page, orange while it heats, grey otherwise; the controls' card\n   overlaps its bottom edge. Full width on phones, a rounded panel on wider screens. */\n.hero-top { display: flex; flex-direction: column; gap: 8px; padding: 12px 18px 64px; border-radius: 24px; color: var(--primary-text-color);\n  background: linear-gradient(180deg, color-mix(in srgb, var(--secondary-text-color) 16%, var(--primary-background-color)) 0%, color-mix(in srgb, var(--secondary-text-color) 6%, var(--primary-background-color)) 70%, var(--primary-background-color) 100%); }\n.hero-top.hot { background: linear-gradient(180deg, color-mix(in srgb, var(--hl-brand) 58%, var(--primary-background-color)) 0%, color-mix(in srgb, var(--hl-brand) 22%, var(--primary-background-color)) 72%, var(--primary-background-color) 100%); }\n.hero-top .page-head .muted { color: inherit; opacity: .75; }\n.hero-center { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 0 4px; }\n.hero-big { font-size: 84px; font-weight: 200; line-height: 1; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }\n.hero-big span { font-size: 44px; vertical-align: top; line-height: 1.2; }\n.hero-status { display: flex; align-items: center; gap: 5px; font-size: 15px; opacity: .85; --mdc-icon-size: 18px; text-align: center; }\n.card.hero-over { position: relative; margin-top: -48px; gap: 14px; padding: 14px 16px 16px; }\n@media (max-width: 600px) {\n  .hero-top { margin: -12px -8px 0; border-radius: 0; padding: 24px 16px 64px; }\n  .room-page .hero-top { margin-top: -16px; }\n}\n.hero-target { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 15px; }\n.hero-tg { display: flex; align-items: center; gap: 10px; }\n.hero-tg b { min-width: 64px; text-align: center; font-size: 22px; font-weight: 500; color: var(--hl-brand); font-variant-numeric: tabular-nums; }\n.hero-tg b.pending { opacity: .7; }\n.hero-target.off .hero-tg b { color: var(--secondary-text-color); }\n.hero-pm { width: 38px; height: 38px; padding: 0; border: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 14%, transparent); --mdc-icon-size: 22px; }\n.hero-pm:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 24%, transparent); }\n.hero-pm:disabled { opacity: .4; }\n.hero-modes { display: flex; gap: 8px; align-items: stretch; }\n.hero-modes .segmented { flex: 1; min-width: 0; }\n.hero-modes .device-action { min-width: 0; height: auto; padding: 0 14px; border-radius: 12px; font-size: 14px; display: inline-flex; align-items: center; gap: 6px; flex: none; --mdc-icon-size: 18px; }\n.hero-modes .device-action.boosting { color: #fff; }\n.card.hero-over .room-mode-note, .card.hero-over .room-sensor-note { margin: 0; }\n.preheat-line { display: flex; align-items: center; gap: 8px; margin: 0 -16px -4px; padding: 10px 16px 0; border-top: 1px solid var(--divider-color); }\n.preheat-open { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; height: 40px; padding: 0; border: 0; background: transparent; color: var(--primary-text-color); font-size: 14px; text-align: left; --mdc-icon-size: 20px; }\n.preheat-open:hover:not(:disabled) { background: transparent; }\n.preheat-open .preheat-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.preheat-open .icon-wrap { flex: none; color: var(--secondary-text-color); }\n.preheat-open .preheat-text + .icon-wrap { --mdc-icon-size: 18px; }\n.preheat-line.on .preheat-open { color: var(--hl-brand); font-weight: 500; }\n.preheat-line.on .preheat-open .icon-wrap { color: var(--hl-brand); }\n.preheat-switch { flex: none; padding: 6px 0 6px 6px; border: 0; background: transparent; }\n.preheat-switch:hover:not(:disabled) { background: transparent; }\n.preheat-stop { flex: none; height: 34px; padding: 0 12px; border-radius: 17px; font-size: 14px; display: inline-flex; align-items: center; gap: 6px; }\n.preheat-body { display: flex; flex-direction: column; gap: 16px; }\n.preheat-explain { margin: 0; text-align: center; }\n.preheat-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 52px; padding: 0 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: transparent; color: var(--primary-text-color); font-size: 16px; }\n.preheat-row:hover:not(:disabled) { background: var(--hl-soft); }\n.ed-inline .ed-body { gap: 10px; }\n.page-stack { display: flex; flex-direction: column; gap: 10px; }\nbutton.sum-card { width: 100%; text-align: left; font: inherit; color: inherit; cursor: pointer; gap: 12px; padding: 16px 18px; }\nbutton.sum-card:hover:not(:disabled) { background: var(--card-background-color); border-color: var(--secondary-text-color); }\n.sum-head { display: flex; align-items: center; gap: 6px; width: 100%; --mdc-icon-size: 20px; }\n.sum-head .icon-wrap { color: var(--secondary-text-color); }\n.sum-title { flex: 1; font-size: 15px; font-weight: 500; }\n.sum-value { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.sum-strip-wrap { display: flex; flex-direction: column; gap: 4px; width: 100%; }\n.sum-strip { position: relative; display: flex; height: 12px; border-radius: 6px; overflow: hidden; background: var(--hl-off-fill); }\n.sum-strip.idle { opacity: .55; }\n.sum-strip i { display: block; flex-basis: 0; }\n.sum-strip em { position: absolute; top: 0; bottom: 0; width: 3px; margin-left: -1.5px; border-radius: 2px; background: var(--primary-text-color); }\n.sum-ticks { display: flex; justify-content: space-between; font-size: 11px; }\n.sum-note { width: 100%; }\n.sum-bars { display: flex; align-items: flex-end; gap: 6px; height: 40px; width: 100%; }\n.sum-bars i { flex: 1; border-radius: 4px 4px 2px 2px; background: color-mix(in srgb, var(--hl-brand) 30%, transparent); }\n.sum-bars i.on { background: var(--hl-brand); }\n.ed-inline { display: flex; flex-direction: column; gap: 6px; width: 100%; max-width: 640px; margin: 0 auto; }\n.ed-inline .ed-body { flex: none; overflow: visible; padding: 4px 0 24px; }\n.ed-back { align-self: flex-start; display: flex; align-items: center; gap: 4px; padding: 6px 10px 6px 2px; border: 0; background: transparent; color: var(--primary-text-color); font-size: 17px; font-weight: 600; --mdc-icon-size: 22px; }\n.ed-back:hover:not(:disabled) { background: transparent; }\nbutton.ed-delete, button.ed-delete .ed-text { color: var(--error-color, #db4437); }\n.ed-delete .icon-wrap { --mdc-icon-size: 20px; }\n.ed-saved { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 20px; --mdc-icon-size: 16px; }\n.ed-saved.warn { color: var(--warning-color, #ffa600); }\n.hl-switch { flex: none; position: relative; width: 44px; height: 26px; border-radius: 13px; background: color-mix(in srgb, var(--secondary-text-color) 35%, transparent); transition: background .15s; }\n.hl-switch > span { position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s; }\n.hl-switch.on { background: var(--hl-brand); }\n.hl-switch.on > span { transform: translateX(18px); }\n.danger-text { color: var(--error-color, #db4437); }\n\n/* Rooms */\n.dot-heating { width: 10px; height: 10px; border-radius: 50%; background: var(--hl-accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--hl-accent) 20%, transparent); flex: none; }\n.zone { display: flex; flex-direction: column; gap: 10px; }\n.zone h3 { margin: 4px 0 0; }\n/* Room for the + button under the last room / device. */\n.devices-page { padding-bottom: 72px; }\n.add-options { display: flex; flex-direction: column; gap: 8px; }\n.add-option { justify-content: flex-start; gap: 14px; padding: 14px; border-radius: 16px; text-align: left; }\n.add-text { flex: 1; display: flex; flex-direction: column; gap: 2px; }\n.add-text b { font-size: 16px; font-weight: 500; }\n.room.heating { --hl-accent: var(--hl-heat); }\n.chip.heating { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); color: var(--hl-heat); }\n.room-now { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }\n.room-temp { font-size: 44px; font-weight: 300; line-height: 1; font-variant-numeric: tabular-nums; }\n.room-temp .unit { font-size: 18px; margin-left: 2px; color: var(--secondary-text-color); vertical-align: top; }\n.room-target { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }\n.valves { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }\n.valve { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-top: 1px solid var(--divider-color); font-size: 14px; }\n.valve.off { opacity: .6; }\n.valve-icon { color: var(--secondary-text-color); --mdc-icon-size: 18px; }\n.valve-icon.heating { color: var(--hl-heat); }\n.valve-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.valve-temps { font-variant-numeric: tabular-nums; white-space: nowrap; }\n.battery { display: inline-flex; align-items: center; gap: 3px; font-size: 12px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }\n.battery .icon-wrap { --mdc-icon-size: 16px; }\n.battery.low { color: var(--warning-color, #ffa600); font-weight: 500; }\n.room-editor h2 { margin: 0; }\n.field { display: flex; flex-direction: column; gap: 6px; border: 0; padding: 0; margin: 0; min-width: 0; }\n.field > span, .field legend { font-size: 13px; font-weight: 500; color: var(--secondary-text-color); padding: 0; margin-bottom: 6px; }\n.field input[type=text], .field select { width: 100%; max-width: 420px; }\n.checklist { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; padding: 6px 0; }\n.checklist > .muted { width: 100%; }\n.pick { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; cursor: pointer; }\n\n/* A device's own page (heating or hot water), opened from its Overview card */\n.device-page { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }\n.device-page .history { max-width: none; }\n.page-head { display: flex; align-items: center; gap: 6px; }\n.page-head .round { width: 40px; height: 40px; flex: none; margin-right: 6px; background: color-mix(in srgb, var(--primary-text-color) 7%, transparent); }\n.page-head .round:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-text-color) 12%, transparent); }\n.hero-top .page-head .round { background: color-mix(in srgb, var(--card-background-color) 55%, transparent); }\n.hero-top .page-head .round:hover:not(:disabled) { background: color-mix(in srgb, var(--card-background-color) 80%, transparent); }\n.page-head .round .icon-wrap { --mdc-icon-size: 22px; }\n.page-title { display: flex; flex-direction: column; }\n.page-title h2 { font-size: 24px; font-weight: 700; }\n.page-tabs { margin-top: -6px; }\n.card.device.page .device-head, .device-head.static { cursor: default; }\n.device-head.static:hover { background: transparent; }\n.room-device.off { opacity: .6; }\n/* Devices tab: about the hardware, not controlling it */\n.card.hw { gap: 12px; padding: 18px; }\n.card.hw.off .device-name, .card.hw.off .facts { opacity: .6; }\n.hw-head { display: flex; align-items: center; gap: 12px; }\n.online { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--secondary-text-color); white-space: nowrap; }\n.online i { width: 8px; height: 8px; border-radius: 50%; background: var(--success-color, #43a047); }\n.online.no { color: var(--warning-color, #ffa600); }\n.online.no i { background: var(--warning-color, #ffa600); }\n.facts { display: flex; flex-wrap: wrap; gap: 6px; }\n.fact { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); }\n.fact .icon-wrap { --mdc-icon-size: 15px; }\n.fact.warn { color: var(--warning-color, #ffa600); background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent); font-weight: 500; }\n.hw-links { display: flex; gap: 8px; border-top: 1px solid var(--divider-color); margin: 0 -18px -18px; padding: 6px 8px; }\n.hw-link { flex: 1; justify-content: space-between; border: 0; background: transparent; padding: 10px; font-weight: 500; }\n.hw-link .icon-wrap { color: var(--secondary-text-color); }\n/* The page title already names it. */\n.card.device.page .device-icon, .card.device.page .device-name { display: none; }\n.history-title { font-size: 24px; font-weight: 700; margin: 4px 0 -4px; }\n.card.device.page .device-head:hover { background: transparent; }\n\n/* Stats: heating history, after the Hive app's */\n.history { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }\n/* Underlined tabs: receivers on Stats, Control · Schedule · History on a device page. */\n.history-tabs, .page-tabs { display: flex; border-bottom: 1px solid var(--divider-color); overflow-x: auto; scrollbar-width: none; }\n.history-tabs button, .page-tabs button { flex: 1 0 auto; border: 0; border-radius: 0; background: transparent; padding: 12px 16px; color: var(--secondary-text-color); border-bottom: 2px solid transparent; margin-bottom: -1px; }\n.history-tabs button.on, .page-tabs button.on { color: var(--hl-brand); border-bottom-color: var(--hl-brand); font-weight: 500; }\n.history-controls { display: flex; justify-content: space-between; gap: 12px; }\n.history-toggle { display: inline-flex; gap: 2px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }\n.history-toggle button { min-width: 44px; height: 40px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; font-weight: 600; color: var(--primary-text-color); }\n.history-toggle button.wide { min-width: 60px; }\n.history-toggle button.on, .history-toggle button.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; }\n.history-toggle .icon-wrap { --mdc-icon-size: 22px; }\n.history-date { display: flex; align-items: center; justify-content: space-between; }\n.history-date .round { width: 40px; height: 40px; }\n.history-range { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; background: color-mix(in srgb, var(--hl-brand) 10%, transparent); color: var(--hl-brand); font-weight: 500; }\n.history-range .icon-wrap { --mdc-icon-size: 18px; }\n.history-summary { display: flex; align-items: center; padding: 22px 12px; border-radius: 18px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }\n.history-summary > div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; }\n.history-summary b { font-size: 30px; font-weight: 500; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }\n.history-summary i { width: 1px; align-self: stretch; background: var(--divider-color); }\n.history-note { margin: -6px 0 0; text-align: center; }\n.history-empty { text-align: center; margin: 24px 0; }\n.history-rows { display: flex; flex-direction: column; gap: 6px; }\n.history-key { align-self: flex-end; display: inline-flex; align-items: center; gap: 4px; }\n.history-key .icon-wrap { --mdc-icon-size: 16px; }\n.history-row { display: grid; grid-template-columns: 64px 1fr auto; align-items: center; gap: 12px; min-height: 40px; }\n.history-day { font-size: 15px; color: var(--secondary-text-color); white-space: nowrap; }\n.history-day span { display: inline-block; min-width: 20px; margin-left: 4px; }\n.history-bar { display: flex; align-items: center; gap: 8px; min-width: 0; }\n.history-bar i { display: block; height: 14px; max-width: calc(100% - 64px); border-radius: 999px; background: var(--hl-brand); flex: none; }\n.history-value { font-size: 15px; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.history-temps { display: inline-flex; gap: 10px; padding: 4px 10px; border-radius: 10px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }\n.history-temps span { color: var(--primary-text-color); }\n.history-row.with-outdoor { grid-template-columns: 64px 1fr auto auto; }\n.history-key.with-outdoor { display: flex; justify-content: flex-end; gap: 16px; align-self: stretch; }\n.history-key span { display: inline-flex; align-items: center; gap: 4px; }\n.history-outdoor { min-width: 52px; text-align: right; font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; white-space: nowrap; }\n.history-hint { text-align: center; margin: 0; }\n\n/* Settings: grouped rows, like a phone's settings */\n.settings { display: flex; flex-direction: column; gap: 24px; width: 100%; max-width: 640px; margin: 0 auto; }\n.settings-section { display: flex; flex-direction: column; gap: 8px; }\n.settings-section h3 { margin: 0 4px; font-size: 13px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--secondary-text-color); }\n.settings-help { margin: -2px 4px 2px; }\n.settings-group { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: var(--hl-radius); background: var(--card-background-color); overflow: hidden; }\n.settings-row { display: flex; align-items: center; gap: 14px; padding: 14px 16px; min-height: 64px; flex-wrap: wrap; text-align: left; width: 100%; border: 0; border-radius: 0; background: transparent; justify-content: flex-start; transition: background .15s; }\n.settings-group > * + * { border-top: 1px solid var(--divider-color); }\n.settings-row.link:hover:not(:disabled) { background: var(--hl-soft); }\n.settings-row.add .settings-text > span:first-child { color: var(--hl-brand); font-weight: 500; }\n.settings-text { flex: 1 1 180px; display: flex; flex-direction: column; gap: 2px; min-width: 0; font-size: 15px; }\n.settings-row select { max-width: 220px; }\n.onboarding { max-width: 560px; gap: 14px; }\n.onboarding h2 { margin: 0; text-align: center; }\n.onboarding-body { display: flex; flex-direction: column; gap: 12px; }\n.onboarding-body p { margin: 0; line-height: 1.45; }\n.onboarding-dots { display: flex; justify-content: center; gap: 6px; }\n.onboarding-dots i { width: 8px; height: 8px; border-radius: 50%; background: var(--divider-color); }\n.onboarding-dots i.past { background: color-mix(in srgb, var(--hl-brand) 45%, transparent); }\n.onboarding-dots i.on { background: var(--hl-brand); width: 20px; border-radius: 4px; }\n.onboarding-actions { display: flex; gap: 10px; justify-content: flex-end; align-items: center; }\n.onboarding-actions .sheet-go { flex: 1; }\n.room-control { display: flex; flex-direction: column; gap: 14px; }\n.room-control .room-sensor-note { margin-top: 0; justify-content: flex-start; text-align: left; }\n.room-mode-note { margin: -4px 0 0; }\n.room-schedule-page { max-width: none; display: flex; flex-direction: column; gap: 12px; }\n.room-schedule-page .room-schedule-head { justify-content: flex-end; }\n.tidy-action { min-width: 0; height: 40px; padding: 0 18px; font-size: 15px; }\n.stepper .round { touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }\n.settings-chevron { color: var(--secondary-text-color); }\n.settings-controls { display: flex; gap: 16px; flex-wrap: wrap; margin-left: auto; }\n.adjust { display: flex; flex-direction: column; align-items: center; gap: 4px; }\n.adjust .stepper-value { min-width: 72px; text-align: center; }\n@media (max-width: 600px) { .settings-controls { width: 100%; justify-content: flex-end; } .valve-find-label { display: none; } .valve-find { width: 36px; height: 36px; padding: 0; } }\ncode { font-size: 12px; padding: 1px 5px; border-radius: 5px; background: var(--hl-soft); }\n\n@media (max-width: 600px) {\n  /* Room at the bottom for the tab bar (and the phone's home indicator). */\n  main { padding: 12px 8px calc(88px + env(safe-area-inset-bottom)); gap: 12px; overflow-x: clip; }\n  .card { padding: 14px; }\n  .grid { grid-template-columns: 1fr; }\n  .device-grid { grid-template-columns: 1fr; }\n    .device-big { font-size: 46px; }\n  .sheet-backdrop { align-items: flex-end; padding: 0; }\n  .fab-wrap { right: 16px; bottom: calc(84px + env(safe-area-inset-bottom)); }\n  /* Above the bottom tab bar. */\n  .sched-save { bottom: calc(84px + env(safe-area-inset-bottom)); }\n  .sched.embedded .sched-save { bottom: 0; right: auto; }\n  .sheet.ed { max-height: calc(100vh - 24px); }\n  .ed-head { padding-top: 8px; }\n  .ed-head .sheet-handle { display: block; align-self: center; }\n  .ed-body { padding: 16px 16px 20px; }\n  .ed-foot { padding-bottom: calc(12px + env(safe-area-inset-bottom)); }\n  .sheet { max-width: none; border-radius: 24px 24px 0 0; padding-bottom: calc(18px + env(safe-area-inset-bottom)); animation: hl-rise .2s ease-out; }\n  /* Phones: the tabs become a bar along the bottom, in thumb reach. */\n  .tabs { position: fixed; left: 0; right: 0; bottom: 0; z-index: 3; margin: 0; gap: 0; justify-content: space-around;\n    padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); overflow: visible;\n    background: var(--card-background-color); color: var(--primary-text-color); border-top: 1px solid var(--divider-color); }\n  .tabs button { flex: 1 1 0; flex-direction: column; gap: 2px; height: 54px; padding: 0; border-radius: 14px; font-size: 11.5px; letter-spacing: 0; opacity: .7; }\n  .tabs button:hover:not(:disabled) { background: transparent; }\n  .tabs button.on, .tabs button.on:hover:not(:disabled) { background: transparent; color: var(--hl-heat); opacity: 1; }\n  .tabs .icon-wrap { --mdc-icon-size: 22px; padding: 3px 16px; border-radius: 999px; transition: background .15s; }\n  .tabs button.on .icon-wrap { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); }\n}\n", on = class extends HTMLElement {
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
		if (_(!1), !this._root) {
			let e = this.shadowRoot ?? this.attachShadow({ mode: "open" }), t = document.createElement("style");
			t.textContent = an;
			let n = document.createElement("div");
			e.append(t, n), this._root = (0, s.createRoot)(n);
		}
		this._render();
	}
	disconnectedCallback() {
		_(!0), this._root?.unmount(), this._root = void 0, this.shadowRoot?.replaceChildren();
	}
	_render() {
		this._root && this._hass && this._root.render(/* @__PURE__ */ (0, b.jsx)(rn, {
			getHass: () => this._hass,
			narrow: this._narrow,
			onToggleMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}))
		}));
	}
};
customElements.get("hive-local-panel") || customElements.define("hive-local-panel", on);
