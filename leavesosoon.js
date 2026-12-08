const isLeavingSoSoonExitIntentBot = navigator.userAgent.includes('Lighthouse') || navigator.userAgent.includes('PSTS');

if (!isLeavingSoSoonExitIntentBot) {
    if (typeof $ === "undefined") {
        /*! jQuery v3.7.0 | (c) OpenJS Foundation and other contributors | jquery.org/license */
        !function (e, t) { "use strict"; "object" == typeof module && "object" == typeof module.exports ? module.exports = e.document ? t(e, !0) : function (e) { if (!e.document) throw new Error("jQuery requires a window with a document"); return t(e) } : t(e) }("undefined" != typeof window ? window : this, function (ie, e) { "use strict"; var oe = [], r = Object.getPrototypeOf, ae = oe.slice, g = oe.flat ? function (e) { return oe.flat.call(e) } : function (e) { return oe.concat.apply([], e) }, s = oe.push, se = oe.indexOf, n = {}, i = n.toString, ue = n.hasOwnProperty, o = ue.toString, a = o.call(Object), le = {}, v = function (e) { return "function" == typeof e && "number" != typeof e.nodeType && "function" != typeof e.item }, y = function (e) { return null != e && e === e.window }, C = ie.document, u = { type: !0, src: !0, nonce: !0, noModule: !0 }; function m(e, t, n) { var r, i, o = (n = n || C).createElement("script"); if (o.text = e, t) for (r in u) (i = t[r] || t.getAttribute && t.getAttribute(r)) && o.setAttribute(r, i); n.head.appendChild(o).parentNode.removeChild(o) } function x(e) { return null == e ? e + "" : "object" == typeof e || "function" == typeof e ? n[i.call(e)] || "object" : typeof e } var t = "3.7.0", l = /HTML$/i, ce = function (e, t) { return new ce.fn.init(e, t) }; function c(e) { var t = !!e && "length" in e && e.length, n = x(e); return !v(e) && !y(e) && ("array" === n || 0 === t || "number" == typeof t && 0 < t && t - 1 in e) } function fe(e, t) { return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase() } ce.fn = ce.prototype = { jquery: t, constructor: ce, length: 0, toArray: function () { return ae.call(this) }, get: function (e) { return null == e ? ae.call(this) : e < 0 ? this[e + this.length] : this[e] }, pushStack: function (e) { var t = ce.merge(this.constructor(), e); return t.prevObject = this, t }, each: function (e) { return ce.each(this, e) }, map: function (n) { return this.pushStack(ce.map(this, function (e, t) { return n.call(e, t, e) })) }, slice: function () { return this.pushStack(ae.apply(this, arguments)) }, first: function () { return this.eq(0) }, last: function () { return this.eq(-1) }, even: function () { return this.pushStack(ce.grep(this, function (e, t) { return (t + 1) % 2 })) }, odd: function () { return this.pushStack(ce.grep(this, function (e, t) { return t % 2 })) }, eq: function (e) { var t = this.length, n = +e + (e < 0 ? t : 0); return this.pushStack(0 <= n && n < t ? [this[n]] : []) }, end: function () { return this.prevObject || this.constructor() }, push: s, sort: oe.sort, splice: oe.splice }, ce.extend = ce.fn.extend = function () { var e, t, n, r, i, o, a = arguments[0] || {}, s = 1, u = arguments.length, l = !1; for ("boolean" == typeof a && (l = a, a = arguments[s] || {}, s++), "object" == typeof a || v(a) || (a = {}), s === u && (a = this, s--); s < u; s++)if (null != (e = arguments[s])) for (t in e) r = e[t], "__proto__" !== t && a !== r && (l && r && (ce.isPlainObject(r) || (i = Array.isArray(r))) ? (n = a[t], o = i && !Array.isArray(n) ? [] : i || ce.isPlainObject(n) ? n : {}, i = !1, a[t] = ce.extend(l, o, r)) : void 0 !== r && (a[t] = r)); return a }, ce.extend({ expando: "jQuery" + (t + Math.random()).replace(/\D/g, ""), isReady: !0, error: function (e) { throw new Error(e) }, noop: function () { }, isPlainObject: function (e) { var t, n; return !(!e || "[object Object]" !== i.call(e)) && (!(t = r(e)) || "function" == typeof (n = ue.call(t, "constructor") && t.constructor) && o.call(n) === a) }, isEmptyObject: function (e) { var t; for (t in e) return !1; return !0 }, globalEval: function (e, t, n) { m(e, { nonce: t && t.nonce }, n) }, each: function (e, t) { var n, r = 0; if (c(e)) { for (n = e.length; r < n; r++)if (!1 === t.call(e[r], r, e[r])) break } else for (r in e) if (!1 === t.call(e[r], r, e[r])) break; return e }, text: function (e) { var t, n = "", r = 0, i = e.nodeType; if (i) { if (1 === i || 9 === i || 11 === i) return e.textContent; if (3 === i || 4 === i) return e.nodeValue } else while (t = e[r++]) n += ce.text(t); return n }, makeArray: function (e, t) { var n = t || []; return null != e && (c(Object(e)) ? ce.merge(n, "string" == typeof e ? [e] : e) : s.call(n, e)), n }, inArray: function (e, t, n) { return null == t ? -1 : se.call(t, e, n) }, isXMLDoc: function (e) { var t = e && e.namespaceURI, n = e && (e.ownerDocument || e).documentElement; return !l.test(t || n && n.nodeName || "HTML") }, merge: function (e, t) { for (var n = +t.length, r = 0, i = e.length; r < n; r++)e[i++] = t[r]; return e.length = i, e }, grep: function (e, t, n) { for (var r = [], i = 0, o = e.length, a = !n; i < o; i++)!t(e[i], i) !== a && r.push(e[i]); return r }, map: function (e, t, n) { var r, i, o = 0, a = []; if (c(e)) for (r = e.length; o < r; o++)null != (i = t(e[o], o, n)) && a.push(i); else for (o in e) null != (i = t(e[o], o, n)) && a.push(i); return g(a) }, guid: 1, support: le }), "function" == typeof Symbol && (ce.fn[Symbol.iterator] = oe[Symbol.iterator]), ce.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), function (e, t) { n["[object " + t + "]"] = t.toLowerCase() }); var pe = oe.pop, de = oe.sort, he = oe.splice, ge = "[\\x20\\t\\r\\n\\f]", ve = new RegExp("^" + ge + "+|((?:^|[^\\\\])(?:\\\\.)*)" + ge + "+$", "g"); ce.contains = function (e, t) { var n = t && t.parentNode; return e === n || !(!n || 1 !== n.nodeType || !(e.contains ? e.contains(n) : e.compareDocumentPosition && 16 & e.compareDocumentPosition(n))) }; var f = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g; function p(e, t) { return t ? "\0" === e ? "\ufffd" : e.slice(0, -1) + "\\" + e.charCodeAt(e.length - 1).toString(16) + " " : "\\" + e } ce.escapeSelector = function (e) { return (e + "").replace(f, p) }; var ye = C, me = s; !function () { var e, b, w, o, a, T, r, C, d, i, k = me, S = ce.expando, E = 0, n = 0, s = W(), c = W(), u = W(), h = W(), l = function (e, t) { return e === t && (a = !0), 0 }, f = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", t = "(?:\\\\[\\da-fA-F]{1,6}" + ge + "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+", p = "\\[" + ge + "*(" + t + ")(?:" + ge + "*([*^$|!~]?=)" + ge + "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + t + "))|)" + ge + "*\\]", g = ":(" + t + ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" + p + ")*)|.*)\\)|)", v = new RegExp(ge + "+", "g"), y = new RegExp("^" + ge + "*," + ge + "*"), m = new RegExp("^" + ge + "*([>+~]|" + ge + ")" + ge + "*"), x = new RegExp(ge + "|>"), j = new RegExp(g), A = new RegExp("^" + t + "$"), D = { ID: new RegExp("^#(" + t + ")"), CLASS: new RegExp("^\\.(" + t + ")"), TAG: new RegExp("^(" + t + "|[*])"), ATTR: new RegExp("^" + p), PSEUDO: new RegExp("^" + g), CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + ge + "*(even|odd|(([+-]|)(\\d*)n|)" + ge + "*(?:([+-]|)" + ge + "*(\\d+)|))" + ge + "*\\)|)", "i"), bool: new RegExp("^(?:" + f + ")$", "i"), needsContext: new RegExp("^" + ge + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + ge + "*((?:-\\d)?\\d*)" + ge + "*\\)|)(?=[^-]|$)", "i") }, N = /^(?:input|select|textarea|button)$/i, q = /^h\d$/i, L = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, H = /[+~]/, O = new RegExp("\\\\[\\da-fA-F]{1,6}" + ge + "?|\\\\([^\\r\\n\\f])", "g"), P = function (e, t) { var n = "0x" + e.slice(1) - 65536; return t || (n < 0 ? String.fromCharCode(n + 65536) : String.fromCharCode(n >> 10 | 55296, 1023 & n | 56320)) }, R = function () { V() }, M = J(function (e) { return !0 === e.disabled && fe(e, "fieldset") }, { dir: "parentNode", next: "legend" }); try { k.apply(oe = ae.call(ye.childNodes), ye.childNodes), oe[ye.childNodes.length].nodeType } catch (e) { k = { apply: function (e, t) { me.apply(e, ae.call(t)) }, call: function (e) { me.apply(e, ae.call(arguments, 1)) } } } function I(t, e, n, r) { var i, o, a, s, u, l, c, f = e && e.ownerDocument, p = e ? e.nodeType : 9; if (n = n || [], "string" != typeof t || !t || 1 !== p && 9 !== p && 11 !== p) return n; if (!r && (V(e), e = e || T, C)) { if (11 !== p && (u = L.exec(t))) if (i = u[1]) { if (9 === p) { if (!(a = e.getElementById(i))) return n; if (a.id === i) return k.call(n, a), n } else if (f && (a = f.getElementById(i)) && I.contains(e, a) && a.id === i) return k.call(n, a), n } else { if (u[2]) return k.apply(n, e.getElementsByTagName(t)), n; if ((i = u[3]) && e.getElementsByClassName) return k.apply(n, e.getElementsByClassName(i)), n } if (!(h[t + " "] || d && d.test(t))) { if (c = t, f = e, 1 === p && (x.test(t) || m.test(t))) { (f = H.test(t) && z(e.parentNode) || e) == e && le.scope || ((s = e.getAttribute("id")) ? s = ce.escapeSelector(s) : e.setAttribute("id", s = S)), o = (l = Y(t)).length; while (o--) l[o] = (s ? "#" + s : ":scope") + " " + Q(l[o]); c = l.join(",") } try { return k.apply(n, f.querySelectorAll(c)), n } catch (e) { h(t, !0) } finally { s === S && e.removeAttribute("id") } } } return re(t.replace(ve, "$1"), e, n, r) } function W() { var r = []; return function e(t, n) { return r.push(t + " ") > b.cacheLength && delete e[r.shift()], e[t + " "] = n } } function F(e) { return e[S] = !0, e } function $(e) { var t = T.createElement("fieldset"); try { return !!e(t) } catch (e) { return !1 } finally { t.parentNode && t.parentNode.removeChild(t), t = null } } function B(t) { return function (e) { return fe(e, "input") && e.type === t } } function _(t) { return function (e) { return (fe(e, "input") || fe(e, "button")) && e.type === t } } function X(t) { return function (e) { return "form" in e ? e.parentNode && !1 === e.disabled ? "label" in e ? "label" in e.parentNode ? e.parentNode.disabled === t : e.disabled === t : e.isDisabled === t || e.isDisabled !== !t && M(e) === t : e.disabled === t : "label" in e && e.disabled === t } } function U(a) { return F(function (o) { return o = +o, F(function (e, t) { var n, r = a([], e.length, o), i = r.length; while (i--) e[n = r[i]] && (e[n] = !(t[n] = e[n])) }) }) } function z(e) { return e && "undefined" != typeof e.getElementsByTagName && e } function V(e) { var t, n = e ? e.ownerDocument || e : ye; return n != T && 9 === n.nodeType && n.documentElement && (r = (T = n).documentElement, C = !ce.isXMLDoc(T), i = r.matches || r.webkitMatchesSelector || r.msMatchesSelector, ye != T && (t = T.defaultView) && t.top !== t && t.addEventListener("unload", R), le.getById = $(function (e) { return r.appendChild(e).id = ce.expando, !T.getElementsByName || !T.getElementsByName(ce.expando).length }), le.disconnectedMatch = $(function (e) { return i.call(e, "*") }), le.scope = $(function () { return T.querySelectorAll(":scope") }), le.cssHas = $(function () { try { return T.querySelector(":has(*,:jqfake)"), !1 } catch (e) { return !0 } }), le.getById ? (b.filter.ID = function (e) { var t = e.replace(O, P); return function (e) { return e.getAttribute("id") === t } }, b.find.ID = function (e, t) { if ("undefined" != typeof t.getElementById && C) { var n = t.getElementById(e); return n ? [n] : [] } }) : (b.filter.ID = function (e) { var n = e.replace(O, P); return function (e) { var t = "undefined" != typeof e.getAttributeNode && e.getAttributeNode("id"); return t && t.value === n } }, b.find.ID = function (e, t) { if ("undefined" != typeof t.getElementById && C) { var n, r, i, o = t.getElementById(e); if (o) { if ((n = o.getAttributeNode("id")) && n.value === e) return [o]; i = t.getElementsByName(e), r = 0; while (o = i[r++]) if ((n = o.getAttributeNode("id")) && n.value === e) return [o] } return [] } }), b.find.TAG = function (e, t) { return "undefined" != typeof t.getElementsByTagName ? t.getElementsByTagName(e) : t.querySelectorAll(e) }, b.find.CLASS = function (e, t) { if ("undefined" != typeof t.getElementsByClassName && C) return t.getElementsByClassName(e) }, d = [], $(function (e) { var t; r.appendChild(e).innerHTML = "<a id='" + S + "' href='' disabled='disabled'></a><select id='" + S + "-\r\\' disabled='disabled'><option selected=''></option></select>", e.querySelectorAll("[selected]").length || d.push("\\[" + ge + "*(?:value|" + f + ")"), e.querySelectorAll("[id~=" + S + "-]").length || d.push("~="), e.querySelectorAll("a#" + S + "+*").length || d.push(".#.+[+~]"), e.querySelectorAll(":checked").length || d.push(":checked"), (t = T.createElement("input")).setAttribute("type", "hidden"), e.appendChild(t).setAttribute("name", "D"), r.appendChild(e).disabled = !0, 2 !== e.querySelectorAll(":disabled").length && d.push(":enabled", ":disabled"), (t = T.createElement("input")).setAttribute("name", ""), e.appendChild(t), e.querySelectorAll("[name='']").length || d.push("\\[" + ge + "*name" + ge + "*=" + ge + "*(?:''|\"\")") }), le.cssHas || d.push(":has"), d = d.length && new RegExp(d.join("|")), l = function (e, t) { if (e === t) return a = !0, 0; var n = !e.compareDocumentPosition - !t.compareDocumentPosition; return n || (1 & (n = (e.ownerDocument || e) == (t.ownerDocument || t) ? e.compareDocumentPosition(t) : 1) || !le.sortDetached && t.compareDocumentPosition(e) === n ? e === T || e.ownerDocument == ye && I.contains(ye, e) ? -1 : t === T || t.ownerDocument == ye && I.contains(ye, t) ? 1 : o ? se.call(o, e) - se.call(o, t) : 0 : 4 & n ? -1 : 1) }), T } for (e in I.matches = function (e, t) { return I(e, null, null, t) }, I.matchesSelector = function (e, t) { if (V(e), C && !h[t + " "] && (!d || !d.test(t))) try { var n = i.call(e, t); if (n || le.disconnectedMatch || e.document && 11 !== e.document.nodeType) return n } catch (e) { h(t, !0) } return 0 < I(t, T, null, [e]).length }, I.contains = function (e, t) { return (e.ownerDocument || e) != T && V(e), ce.contains(e, t) }, I.attr = function (e, t) { (e.ownerDocument || e) != T && V(e); var n = b.attrHandle[t.toLowerCase()], r = n && ue.call(b.attrHandle, t.toLowerCase()) ? n(e, t, !C) : void 0; return void 0 !== r ? r : e.getAttribute(t) }, I.error = function (e) { throw new Error("Syntax error, unrecognized expression: " + e) }, ce.uniqueSort = function (e) { var t, n = [], r = 0, i = 0; if (a = !le.sortStable, o = !le.sortStable && ae.call(e, 0), de.call(e, l), a) { while (t = e[i++]) t === e[i] && (r = n.push(i)); while (r--) he.call(e, n[r], 1) } return o = null, e }, ce.fn.uniqueSort = function () { return this.pushStack(ce.uniqueSort(ae.apply(this))) }, (b = ce.expr = { cacheLength: 50, createPseudo: F, match: D, attrHandle: {}, find: {}, relative: { ">": { dir: "parentNode", first: !0 }, " ": { dir: "parentNode" }, "+": { dir: "previousSibling", first: !0 }, "~": { dir: "previousSibling" } }, preFilter: { ATTR: function (e) { return e[1] = e[1].replace(O, P), e[3] = (e[3] || e[4] || e[5] || "").replace(O, P), "~=" === e[2] && (e[3] = " " + e[3] + " "), e.slice(0, 4) }, CHILD: function (e) { return e[1] = e[1].toLowerCase(), "nth" === e[1].slice(0, 3) ? (e[3] || I.error(e[0]), e[4] = +(e[4] ? e[5] + (e[6] || 1) : 2 * ("even" === e[3] || "odd" === e[3])), e[5] = +(e[7] + e[8] || "odd" === e[3])) : e[3] && I.error(e[0]), e }, PSEUDO: function (e) { var t, n = !e[6] && e[2]; return D.CHILD.test(e[0]) ? null : (e[3] ? e[2] = e[4] || e[5] || "" : n && j.test(n) && (t = Y(n, !0)) && (t = n.indexOf(")", n.length - t) - n.length) && (e[0] = e[0].slice(0, t), e[2] = n.slice(0, t)), e.slice(0, 3)) } }, filter: { TAG: function (e) { var t = e.replace(O, P).toLowerCase(); return "*" === e ? function () { return !0 } : function (e) { return fe(e, t) } }, CLASS: function (e) { var t = s[e + " "]; return t || (t = new RegExp("(^|" + ge + ")" + e + "(" + ge + "|$)")) && s(e, function (e) { return t.test("string" == typeof e.className && e.className || "undefined" != typeof e.getAttribute && e.getAttribute("class") || "") }) }, ATTR: function (n, r, i) { return function (e) { var t = I.attr(e, n); return null == t ? "!=" === r : !r || (t += "", "=" === r ? t === i : "!=" === r ? t !== i : "^=" === r ? i && 0 === t.indexOf(i) : "*=" === r ? i && -1 < t.indexOf(i) : "$=" === r ? i && t.slice(-i.length) === i : "~=" === r ? -1 < (" " + t.replace(v, " ") + " ").indexOf(i) : "|=" === r && (t === i || t.slice(0, i.length + 1) === i + "-")) } }, CHILD: function (d, e, t, h, g) { var v = "nth" !== d.slice(0, 3), y = "last" !== d.slice(-4), m = "of-type" === e; return 1 === h && 0 === g ? function (e) { return !!e.parentNode } : function (e, t, n) { var r, i, o, a, s, u = v !== y ? "nextSibling" : "previousSibling", l = e.parentNode, c = m && e.nodeName.toLowerCase(), f = !n && !m, p = !1; if (l) { if (v) { while (u) { o = e; while (o = o[u]) if (m ? fe(o, c) : 1 === o.nodeType) return !1; s = u = "only" === d && !s && "nextSibling" } return !0 } if (s = [y ? l.firstChild : l.lastChild], y && f) { p = (a = (r = (i = l[S] || (l[S] = {}))[d] || [])[0] === E && r[1]) && r[2], o = a && l.childNodes[a]; while (o = ++a && o && o[u] || (p = a = 0) || s.pop()) if (1 === o.nodeType && ++p && o === e) { i[d] = [E, a, p]; break } } else if (f && (p = a = (r = (i = e[S] || (e[S] = {}))[d] || [])[0] === E && r[1]), !1 === p) while (o = ++a && o && o[u] || (p = a = 0) || s.pop()) if ((m ? fe(o, c) : 1 === o.nodeType) && ++p && (f && ((i = o[S] || (o[S] = {}))[d] = [E, p]), o === e)) break; return (p -= g) === h || p % h == 0 && 0 <= p / h } } }, PSEUDO: function (e, o) { var t, a = b.pseudos[e] || b.setFilters[e.toLowerCase()] || I.error("unsupported pseudo: " + e); return a[S] ? a(o) : 1 < a.length ? (t = [e, e, "", o], b.setFilters.hasOwnProperty(e.toLowerCase()) ? F(function (e, t) { var n, r = a(e, o), i = r.length; while (i--) e[n = se.call(e, r[i])] = !(t[n] = r[i]) }) : function (e) { return a(e, 0, t) }) : a } }, pseudos: { not: F(function (e) { var r = [], i = [], s = ne(e.replace(ve, "$1")); return s[S] ? F(function (e, t, n, r) { var i, o = s(e, null, r, []), a = e.length; while (a--) (i = o[a]) && (e[a] = !(t[a] = i)) }) : function (e, t, n) { return r[0] = e, s(r, null, n, i), r[0] = null, !i.pop() } }), has: F(function (t) { return function (e) { return 0 < I(t, e).length } }), contains: F(function (t) { return t = t.replace(O, P), function (e) { return -1 < (e.textContent || ce.text(e)).indexOf(t) } }), lang: F(function (n) { return A.test(n || "") || I.error("unsupported lang: " + n), n = n.replace(O, P).toLowerCase(), function (e) { var t; do { if (t = C ? e.lang : e.getAttribute("xml:lang") || e.getAttribute("lang")) return (t = t.toLowerCase()) === n || 0 === t.indexOf(n + "-") } while ((e = e.parentNode) && 1 === e.nodeType); return !1 } }), target: function (e) { var t = ie.location && ie.location.hash; return t && t.slice(1) === e.id }, root: function (e) { return e === r }, focus: function (e) { return e === function () { try { return T.activeElement } catch (e) { } }() && T.hasFocus() && !!(e.type || e.href || ~e.tabIndex) }, enabled: X(!1), disabled: X(!0), checked: function (e) { return fe(e, "input") && !!e.checked || fe(e, "option") && !!e.selected }, selected: function (e) { return e.parentNode && e.parentNode.selectedIndex, !0 === e.selected }, empty: function (e) { for (e = e.firstChild; e; e = e.nextSibling)if (e.nodeType < 6) return !1; return !0 }, parent: function (e) { return !b.pseudos.empty(e) }, header: function (e) { return q.test(e.nodeName) }, input: function (e) { return N.test(e.nodeName) }, button: function (e) { return fe(e, "input") && "button" === e.type || fe(e, "button") }, text: function (e) { var t; return fe(e, "input") && "text" === e.type && (null == (t = e.getAttribute("type")) || "text" === t.toLowerCase()) }, first: U(function () { return [0] }), last: U(function (e, t) { return [t - 1] }), eq: U(function (e, t, n) { return [n < 0 ? n + t : n] }), even: U(function (e, t) { for (var n = 0; n < t; n += 2)e.push(n); return e }), odd: U(function (e, t) { for (var n = 1; n < t; n += 2)e.push(n); return e }), lt: U(function (e, t, n) { var r; for (r = n < 0 ? n + t : t < n ? t : n; 0 <= --r;)e.push(r); return e }), gt: U(function (e, t, n) { for (var r = n < 0 ? n + t : n; ++r < t;)e.push(r); return e }) } }).pseudos.nth = b.pseudos.eq, { radio: !0, checkbox: !0, file: !0, password: !0, image: !0 }) b.pseudos[e] = B(e); for (e in { submit: !0, reset: !0 }) b.pseudos[e] = _(e); function G() { } function Y(e, t) { var n, r, i, o, a, s, u, l = c[e + " "]; if (l) return t ? 0 : l.slice(0); a = e, s = [], u = b.preFilter; while (a) { for (o in n && !(r = y.exec(a)) || (r && (a = a.slice(r[0].length) || a), s.push(i = [])), n = !1, (r = m.exec(a)) && (n = r.shift(), i.push({ value: n, type: r[0].replace(ve, " ") }), a = a.slice(n.length)), b.filter) !(r = D[o].exec(a)) || u[o] && !(r = u[o](r)) || (n = r.shift(), i.push({ value: n, type: o, matches: r }), a = a.slice(n.length)); if (!n) break } return t ? a.length : a ? I.error(e) : c(e, s).slice(0) } function Q(e) { for (var t = 0, n = e.length, r = ""; t < n; t++)r += e[t].value; return r } function J(a, e, t) { var s = e.dir, u = e.next, l = u || s, c = t && "parentNode" === l, f = n++; return e.first ? function (e, t, n) { while (e = e[s]) if (1 === e.nodeType || c) return a(e, t, n); return !1 } : function (e, t, n) { var r, i, o = [E, f]; if (n) { while (e = e[s]) if ((1 === e.nodeType || c) && a(e, t, n)) return !0 } else while (e = e[s]) if (1 === e.nodeType || c) if (i = e[S] || (e[S] = {}), u && fe(e, u)) e = e[s] || e; else { if ((r = i[l]) && r[0] === E && r[1] === f) return o[2] = r[2]; if ((i[l] = o)[2] = a(e, t, n)) return !0 } return !1 } } function K(i) { return 1 < i.length ? function (e, t, n) { var r = i.length; while (r--) if (!i[r](e, t, n)) return !1; return !0 } : i[0] } function Z(e, t, n, r, i) { for (var o, a = [], s = 0, u = e.length, l = null != t; s < u; s++)(o = e[s]) && (n && !n(o, r, i) || (a.push(o), l && t.push(s))); return a } function ee(d, h, g, v, y, e) { return v && !v[S] && (v = ee(v)), y && !y[S] && (y = ee(y, e)), F(function (e, t, n, r) { var i, o, a, s, u = [], l = [], c = t.length, f = e || function (e, t, n) { for (var r = 0, i = t.length; r < i; r++)I(e, t[r], n); return n }(h || "*", n.nodeType ? [n] : n, []), p = !d || !e && h ? f : Z(f, u, d, n, r); if (g ? g(p, s = y || (e ? d : c || v) ? [] : t, n, r) : s = p, v) { i = Z(s, l), v(i, [], n, r), o = i.length; while (o--) (a = i[o]) && (s[l[o]] = !(p[l[o]] = a)) } if (e) { if (y || d) { if (y) { i = [], o = s.length; while (o--) (a = s[o]) && i.push(p[o] = a); y(null, s = [], i, r) } o = s.length; while (o--) (a = s[o]) && -1 < (i = y ? se.call(e, a) : u[o]) && (e[i] = !(t[i] = a)) } } else s = Z(s === t ? s.splice(c, s.length) : s), y ? y(null, t, s, r) : k.apply(t, s) }) } function te(e) { for (var i, t, n, r = e.length, o = b.relative[e[0].type], a = o || b.relative[" "], s = o ? 1 : 0, u = J(function (e) { return e === i }, a, !0), l = J(function (e) { return -1 < se.call(i, e) }, a, !0), c = [function (e, t, n) { var r = !o && (n || t != w) || ((i = t).nodeType ? u(e, t, n) : l(e, t, n)); return i = null, r }]; s < r; s++)if (t = b.relative[e[s].type]) c = [J(K(c), t)]; else { if ((t = b.filter[e[s].type].apply(null, e[s].matches))[S]) { for (n = ++s; n < r; n++)if (b.relative[e[n].type]) break; return ee(1 < s && K(c), 1 < s && Q(e.slice(0, s - 1).concat({ value: " " === e[s - 2].type ? "*" : "" })).replace(ve, "$1"), t, s < n && te(e.slice(s, n)), n < r && te(e = e.slice(n)), n < r && Q(e)) } c.push(t) } return K(c) } function ne(e, t) { var n, v, y, m, x, r, i = [], o = [], a = u[e + " "]; if (!a) { t || (t = Y(e)), n = t.length; while (n--) (a = te(t[n]))[S] ? i.push(a) : o.push(a); (a = u(e, (v = o, m = 0 < (y = i).length, x = 0 < v.length, r = function (e, t, n, r, i) { var o, a, s, u = 0, l = "0", c = e && [], f = [], p = w, d = e || x && b.find.TAG("*", i), h = E += null == p ? 1 : Math.random() || .1, g = d.length; for (i && (w = t == T || t || i); l !== g && null != (o = d[l]); l++) { if (x && o) { a = 0, t || o.ownerDocument == T || (V(o), n = !C); while (s = v[a++]) if (s(o, t || T, n)) { k.call(r, o); break } i && (E = h) } m && ((o = !s && o) && u--, e && c.push(o)) } if (u += l, m && l !== u) { a = 0; while (s = y[a++]) s(c, f, t, n); if (e) { if (0 < u) while (l--) c[l] || f[l] || (f[l] = pe.call(r)); f = Z(f) } k.apply(r, f), i && !e && 0 < f.length && 1 < u + y.length && ce.uniqueSort(r) } return i && (E = h, w = p), c }, m ? F(r) : r))).selector = e } return a } function re(e, t, n, r) { var i, o, a, s, u, l = "function" == typeof e && e, c = !r && Y(e = l.selector || e); if (n = n || [], 1 === c.length) { if (2 < (o = c[0] = c[0].slice(0)).length && "ID" === (a = o[0]).type && 9 === t.nodeType && C && b.relative[o[1].type]) { if (!(t = (b.find.ID(a.matches[0].replace(O, P), t) || [])[0])) return n; l && (t = t.parentNode), e = e.slice(o.shift().value.length) } i = D.needsContext.test(e) ? 0 : o.length; while (i--) { if (a = o[i], b.relative[s = a.type]) break; if ((u = b.find[s]) && (r = u(a.matches[0].replace(O, P), H.test(o[0].type) && z(t.parentNode) || t))) { if (o.splice(i, 1), !(e = r.length && Q(o))) return k.apply(n, r), n; break } } } return (l || ne(e, c))(r, t, !C, n, !t || H.test(e) && z(t.parentNode) || t), n } G.prototype = b.filters = b.pseudos, b.setFilters = new G, le.sortStable = S.split("").sort(l).join("") === S, V(), le.sortDetached = $(function (e) { return 1 & e.compareDocumentPosition(T.createElement("fieldset")) }), ce.find = I, ce.expr[":"] = ce.expr.pseudos, ce.unique = ce.uniqueSort, I.compile = ne, I.select = re, I.setDocument = V, I.escape = ce.escapeSelector, I.getText = ce.text, I.isXML = ce.isXMLDoc, I.selectors = ce.expr, I.support = ce.support, I.uniqueSort = ce.uniqueSort }(); var d = function (e, t, n) { var r = [], i = void 0 !== n; while ((e = e[t]) && 9 !== e.nodeType) if (1 === e.nodeType) { if (i && ce(e).is(n)) break; r.push(e) } return r }, h = function (e, t) { for (var n = []; e; e = e.nextSibling)1 === e.nodeType && e !== t && n.push(e); return n }, b = ce.expr.match.needsContext, w = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i; function T(e, n, r) { return v(n) ? ce.grep(e, function (e, t) { return !!n.call(e, t, e) !== r }) : n.nodeType ? ce.grep(e, function (e) { return e === n !== r }) : "string" != typeof n ? ce.grep(e, function (e) { return -1 < se.call(n, e) !== r }) : ce.filter(n, e, r) } ce.filter = function (e, t, n) { var r = t[0]; return n && (e = ":not(" + e + ")"), 1 === t.length && 1 === r.nodeType ? ce.find.matchesSelector(r, e) ? [r] : [] : ce.find.matches(e, ce.grep(t, function (e) { return 1 === e.nodeType })) }, ce.fn.extend({ find: function (e) { var t, n, r = this.length, i = this; if ("string" != typeof e) return this.pushStack(ce(e).filter(function () { for (t = 0; t < r; t++)if (ce.contains(i[t], this)) return !0 })); for (n = this.pushStack([]), t = 0; t < r; t++)ce.find(e, i[t], n); return 1 < r ? ce.uniqueSort(n) : n }, filter: function (e) { return this.pushStack(T(this, e || [], !1)) }, not: function (e) { return this.pushStack(T(this, e || [], !0)) }, is: function (e) { return !!T(this, "string" == typeof e && b.test(e) ? ce(e) : e || [], !1).length } }); var k, S = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/; (ce.fn.init = function (e, t, n) { var r, i; if (!e) return this; if (n = n || k, "string" == typeof e) { if (!(r = "<" === e[0] && ">" === e[e.length - 1] && 3 <= e.length ? [null, e, null] : S.exec(e)) || !r[1] && t) return !t || t.jquery ? (t || n).find(e) : this.constructor(t).find(e); if (r[1]) { if (t = t instanceof ce ? t[0] : t, ce.merge(this, ce.parseHTML(r[1], t && t.nodeType ? t.ownerDocument || t : C, !0)), w.test(r[1]) && ce.isPlainObject(t)) for (r in t) v(this[r]) ? this[r](t[r]) : this.attr(r, t[r]); return this } return (i = C.getElementById(r[2])) && (this[0] = i, this.length = 1), this } return e.nodeType ? (this[0] = e, this.length = 1, this) : v(e) ? void 0 !== n.ready ? n.ready(e) : e(ce) : ce.makeArray(e, this) }).prototype = ce.fn, k = ce(C); var E = /^(?:parents|prev(?:Until|All))/, j = { children: !0, contents: !0, next: !0, prev: !0 }; function A(e, t) { while ((e = e[t]) && 1 !== e.nodeType); return e } ce.fn.extend({ has: function (e) { var t = ce(e, this), n = t.length; return this.filter(function () { for (var e = 0; e < n; e++)if (ce.contains(this, t[e])) return !0 }) }, closest: function (e, t) { var n, r = 0, i = this.length, o = [], a = "string" != typeof e && ce(e); if (!b.test(e)) for (; r < i; r++)for (n = this[r]; n && n !== t; n = n.parentNode)if (n.nodeType < 11 && (a ? -1 < a.index(n) : 1 === n.nodeType && ce.find.matchesSelector(n, e))) { o.push(n); break } return this.pushStack(1 < o.length ? ce.uniqueSort(o) : o) }, index: function (e) { return e ? "string" == typeof e ? se.call(ce(e), this[0]) : se.call(this, e.jquery ? e[0] : e) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1 }, add: function (e, t) { return this.pushStack(ce.uniqueSort(ce.merge(this.get(), ce(e, t)))) }, addBack: function (e) { return this.add(null == e ? this.prevObject : this.prevObject.filter(e)) } }), ce.each({ parent: function (e) { var t = e.parentNode; return t && 11 !== t.nodeType ? t : null }, parents: function (e) { return d(e, "parentNode") }, parentsUntil: function (e, t, n) { return d(e, "parentNode", n) }, next: function (e) { return A(e, "nextSibling") }, prev: function (e) { return A(e, "previousSibling") }, nextAll: function (e) { return d(e, "nextSibling") }, prevAll: function (e) { return d(e, "previousSibling") }, nextUntil: function (e, t, n) { return d(e, "nextSibling", n) }, prevUntil: function (e, t, n) { return d(e, "previousSibling", n) }, siblings: function (e) { return h((e.parentNode || {}).firstChild, e) }, children: function (e) { return h(e.firstChild) }, contents: function (e) { return null != e.contentDocument && r(e.contentDocument) ? e.contentDocument : (fe(e, "template") && (e = e.content || e), ce.merge([], e.childNodes)) } }, function (r, i) { ce.fn[r] = function (e, t) { var n = ce.map(this, i, e); return "Until" !== r.slice(-5) && (t = e), t && "string" == typeof t && (n = ce.filter(t, n)), 1 < this.length && (j[r] || ce.uniqueSort(n), E.test(r) && n.reverse()), this.pushStack(n) } }); var D = /[^\x20\t\r\n\f]+/g; function N(e) { return e } function q(e) { throw e } function L(e, t, n, r) { var i; try { e && v(i = e.promise) ? i.call(e).done(t).fail(n) : e && v(i = e.then) ? i.call(e, t, n) : t.apply(void 0, [e].slice(r)) } catch (e) { n.apply(void 0, [e]) } } ce.Callbacks = function (r) { var e, n; r = "string" == typeof r ? (e = r, n = {}, ce.each(e.match(D) || [], function (e, t) { n[t] = !0 }), n) : ce.extend({}, r); var i, t, o, a, s = [], u = [], l = -1, c = function () { for (a = a || r.once, o = i = !0; u.length; l = -1) { t = u.shift(); while (++l < s.length) !1 === s[l].apply(t[0], t[1]) && r.stopOnFalse && (l = s.length, t = !1) } r.memory || (t = !1), i = !1, a && (s = t ? [] : "") }, f = { add: function () { return s && (t && !i && (l = s.length - 1, u.push(t)), function n(e) { ce.each(e, function (e, t) { v(t) ? r.unique && f.has(t) || s.push(t) : t && t.length && "string" !== x(t) && n(t) }) }(arguments), t && !i && c()), this }, remove: function () { return ce.each(arguments, function (e, t) { var n; while (-1 < (n = ce.inArray(t, s, n))) s.splice(n, 1), n <= l && l-- }), this }, has: function (e) { return e ? -1 < ce.inArray(e, s) : 0 < s.length }, empty: function () { return s && (s = []), this }, disable: function () { return a = u = [], s = t = "", this }, disabled: function () { return !s }, lock: function () { return a = u = [], t || i || (s = t = ""), this }, locked: function () { return !!a }, fireWith: function (e, t) { return a || (t = [e, (t = t || []).slice ? t.slice() : t], u.push(t), i || c()), this }, fire: function () { return f.fireWith(this, arguments), this }, fired: function () { return !!o } }; return f }, ce.extend({ Deferred: function (e) { var o = [["notify", "progress", ce.Callbacks("memory"), ce.Callbacks("memory"), 2], ["resolve", "done", ce.Callbacks("once memory"), ce.Callbacks("once memory"), 0, "resolved"], ["reject", "fail", ce.Callbacks("once memory"), ce.Callbacks("once memory"), 1, "rejected"]], i = "pending", a = { state: function () { return i }, always: function () { return s.done(arguments).fail(arguments), this }, "catch": function (e) { return a.then(null, e) }, pipe: function () { var i = arguments; return ce.Deferred(function (r) { ce.each(o, function (e, t) { var n = v(i[t[4]]) && i[t[4]]; s[t[1]](function () { var e = n && n.apply(this, arguments); e && v(e.promise) ? e.promise().progress(r.notify).done(r.resolve).fail(r.reject) : r[t[0] + "With"](this, n ? [e] : arguments) }) }), i = null }).promise() }, then: function (t, n, r) { var u = 0; function l(i, o, a, s) { return function () { var n = this, r = arguments, e = function () { var e, t; if (!(i < u)) { if ((e = a.apply(n, r)) === o.promise()) throw new TypeError("Thenable self-resolution"); t = e && ("object" == typeof e || "function" == typeof e) && e.then, v(t) ? s ? t.call(e, l(u, o, N, s), l(u, o, q, s)) : (u++, t.call(e, l(u, o, N, s), l(u, o, q, s), l(u, o, N, o.notifyWith))) : (a !== N && (n = void 0, r = [e]), (s || o.resolveWith)(n, r)) } }, t = s ? e : function () { try { e() } catch (e) { ce.Deferred.exceptionHook && ce.Deferred.exceptionHook(e, t.error), u <= i + 1 && (a !== q && (n = void 0, r = [e]), o.rejectWith(n, r)) } }; i ? t() : (ce.Deferred.getErrorHook ? t.error = ce.Deferred.getErrorHook() : ce.Deferred.getStackHook && (t.error = ce.Deferred.getStackHook()), ie.setTimeout(t)) } } return ce.Deferred(function (e) { o[0][3].add(l(0, e, v(r) ? r : N, e.notifyWith)), o[1][3].add(l(0, e, v(t) ? t : N)), o[2][3].add(l(0, e, v(n) ? n : q)) }).promise() }, promise: function (e) { return null != e ? ce.extend(e, a) : a } }, s = {}; return ce.each(o, function (e, t) { var n = t[2], r = t[5]; a[t[1]] = n.add, r && n.add(function () { i = r }, o[3 - e][2].disable, o[3 - e][3].disable, o[0][2].lock, o[0][3].lock), n.add(t[3].fire), s[t[0]] = function () { return s[t[0] + "With"](this === s ? void 0 : this, arguments), this }, s[t[0] + "With"] = n.fireWith }), a.promise(s), e && e.call(s, s), s }, when: function (e) { var n = arguments.length, t = n, r = Array(t), i = ae.call(arguments), o = ce.Deferred(), a = function (t) { return function (e) { r[t] = this, i[t] = 1 < arguments.length ? ae.call(arguments) : e, --n || o.resolveWith(r, i) } }; if (n <= 1 && (L(e, o.done(a(t)).resolve, o.reject, !n), "pending" === o.state() || v(i[t] && i[t].then))) return o.then(); while (t--) L(i[t], a(t), o.reject); return o.promise() } }); var H = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/; ce.Deferred.exceptionHook = function (e, t) { ie.console && ie.console.warn && e && H.test(e.name) && ie.console.warn("jQuery.Deferred exception: " + e.message, e.stack, t) }, ce.readyException = function (e) { ie.setTimeout(function () { throw e }) }; var O = ce.Deferred(); function P() { C.removeEventListener("DOMContentLoaded", P), ie.removeEventListener("load", P), ce.ready() } ce.fn.ready = function (e) { return O.then(e)["catch"](function (e) { ce.readyException(e) }), this }, ce.extend({ isReady: !1, readyWait: 1, ready: function (e) { (!0 === e ? --ce.readyWait : ce.isReady) || (ce.isReady = !0) !== e && 0 < --ce.readyWait || O.resolveWith(C, [ce]) } }), ce.ready.then = O.then, "complete" === C.readyState || "loading" !== C.readyState && !C.documentElement.doScroll ? ie.setTimeout(ce.ready) : (C.addEventListener("DOMContentLoaded", P), ie.addEventListener("load", P)); var R = function (e, t, n, r, i, o, a) { var s = 0, u = e.length, l = null == n; if ("object" === x(n)) for (s in i = !0, n) R(e, t, s, n[s], !0, o, a); else if (void 0 !== r && (i = !0, v(r) || (a = !0), l && (a ? (t.call(e, r), t = null) : (l = t, t = function (e, t, n) { return l.call(ce(e), n) })), t)) for (; s < u; s++)t(e[s], n, a ? r : r.call(e[s], s, t(e[s], n))); return i ? e : l ? t.call(e) : u ? t(e[0], n) : o }, M = /^-ms-/, I = /-([a-z])/g; function W(e, t) { return t.toUpperCase() } function F(e) { return e.replace(M, "ms-").replace(I, W) } var $ = function (e) { return 1 === e.nodeType || 9 === e.nodeType || !+e.nodeType }; function B() { this.expando = ce.expando + B.uid++ } B.uid = 1, B.prototype = { cache: function (e) { var t = e[this.expando]; return t || (t = {}, $(e) && (e.nodeType ? e[this.expando] = t : Object.defineProperty(e, this.expando, { value: t, configurable: !0 }))), t }, set: function (e, t, n) { var r, i = this.cache(e); if ("string" == typeof t) i[F(t)] = n; else for (r in t) i[F(r)] = t[r]; return i }, get: function (e, t) { return void 0 === t ? this.cache(e) : e[this.expando] && e[this.expando][F(t)] }, access: function (e, t, n) { return void 0 === t || t && "string" == typeof t && void 0 === n ? this.get(e, t) : (this.set(e, t, n), void 0 !== n ? n : t) }, remove: function (e, t) { var n, r = e[this.expando]; if (void 0 !== r) { if (void 0 !== t) { n = (t = Array.isArray(t) ? t.map(F) : (t = F(t)) in r ? [t] : t.match(D) || []).length; while (n--) delete r[t[n]] } (void 0 === t || ce.isEmptyObject(r)) && (e.nodeType ? e[this.expando] = void 0 : delete e[this.expando]) } }, hasData: function (e) { var t = e[this.expando]; return void 0 !== t && !ce.isEmptyObject(t) } }; var _ = new B, X = new B, U = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/, z = /[A-Z]/g; function V(e, t, n) { var r, i; if (void 0 === n && 1 === e.nodeType) if (r = "data-" + t.replace(z, "-$&").toLowerCase(), "string" == typeof (n = e.getAttribute(r))) { try { n = "true" === (i = n) || "false" !== i && ("null" === i ? null : i === +i + "" ? +i : U.test(i) ? JSON.parse(i) : i) } catch (e) { } X.set(e, t, n) } else n = void 0; return n } ce.extend({ hasData: function (e) { return X.hasData(e) || _.hasData(e) }, data: function (e, t, n) { return X.access(e, t, n) }, removeData: function (e, t) { X.remove(e, t) }, _data: function (e, t, n) { return _.access(e, t, n) }, _removeData: function (e, t) { _.remove(e, t) } }), ce.fn.extend({ data: function (n, e) { var t, r, i, o = this[0], a = o && o.attributes; if (void 0 === n) { if (this.length && (i = X.get(o), 1 === o.nodeType && !_.get(o, "hasDataAttrs"))) { t = a.length; while (t--) a[t] && 0 === (r = a[t].name).indexOf("data-") && (r = F(r.slice(5)), V(o, r, i[r])); _.set(o, "hasDataAttrs", !0) } return i } return "object" == typeof n ? this.each(function () { X.set(this, n) }) : R(this, function (e) { var t; if (o && void 0 === e) return void 0 !== (t = X.get(o, n)) ? t : void 0 !== (t = V(o, n)) ? t : void 0; this.each(function () { X.set(this, n, e) }) }, null, e, 1 < arguments.length, null, !0) }, removeData: function (e) { return this.each(function () { X.remove(this, e) }) } }), ce.extend({ queue: function (e, t, n) { var r; if (e) return t = (t || "fx") + "queue", r = _.get(e, t), n && (!r || Array.isArray(n) ? r = _.access(e, t, ce.makeArray(n)) : r.push(n)), r || [] }, dequeue: function (e, t) { t = t || "fx"; var n = ce.queue(e, t), r = n.length, i = n.shift(), o = ce._queueHooks(e, t); "inprogress" === i && (i = n.shift(), r--), i && ("fx" === t && n.unshift("inprogress"), delete o.stop, i.call(e, function () { ce.dequeue(e, t) }, o)), !r && o && o.empty.fire() }, _queueHooks: function (e, t) { var n = t + "queueHooks"; return _.get(e, n) || _.access(e, n, { empty: ce.Callbacks("once memory").add(function () { _.remove(e, [t + "queue", n]) }) }) } }), ce.fn.extend({ queue: function (t, n) { var e = 2; return "string" != typeof t && (n = t, t = "fx", e--), arguments.length < e ? ce.queue(this[0], t) : void 0 === n ? this : this.each(function () { var e = ce.queue(this, t, n); ce._queueHooks(this, t), "fx" === t && "inprogress" !== e[0] && ce.dequeue(this, t) }) }, dequeue: function (e) { return this.each(function () { ce.dequeue(this, e) }) }, clearQueue: function (e) { return this.queue(e || "fx", []) }, promise: function (e, t) { var n, r = 1, i = ce.Deferred(), o = this, a = this.length, s = function () { --r || i.resolveWith(o, [o]) }; "string" != typeof e && (t = e, e = void 0), e = e || "fx"; while (a--) (n = _.get(o[a], e + "queueHooks")) && n.empty && (r++, n.empty.add(s)); return s(), i.promise(t) } }); var G = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source, Y = new RegExp("^(?:([+-])=|)(" + G + ")([a-z%]*)$", "i"), Q = ["Top", "Right", "Bottom", "Left"], J = C.documentElement, K = function (e) { return ce.contains(e.ownerDocument, e) }, Z = { composed: !0 }; J.getRootNode && (K = function (e) { return ce.contains(e.ownerDocument, e) || e.getRootNode(Z) === e.ownerDocument }); var ee = function (e, t) { return "none" === (e = t || e).style.display || "" === e.style.display && K(e) && "none" === ce.css(e, "display") }; function te(e, t, n, r) { var i, o, a = 20, s = r ? function () { return r.cur() } : function () { return ce.css(e, t, "") }, u = s(), l = n && n[3] || (ce.cssNumber[t] ? "" : "px"), c = e.nodeType && (ce.cssNumber[t] || "px" !== l && +u) && Y.exec(ce.css(e, t)); if (c && c[3] !== l) { u /= 2, l = l || c[3], c = +u || 1; while (a--) ce.style(e, t, c + l), (1 - o) * (1 - (o = s() / u || .5)) <= 0 && (a = 0), c /= o; c *= 2, ce.style(e, t, c + l), n = n || [] } return n && (c = +c || +u || 0, i = n[1] ? c + (n[1] + 1) * n[2] : +n[2], r && (r.unit = l, r.start = c, r.end = i)), i } var ne = {}; function re(e, t) { for (var n, r, i, o, a, s, u, l = [], c = 0, f = e.length; c < f; c++)(r = e[c]).style && (n = r.style.display, t ? ("none" === n && (l[c] = _.get(r, "display") || null, l[c] || (r.style.display = "")), "" === r.style.display && ee(r) && (l[c] = (u = a = o = void 0, a = (i = r).ownerDocument, s = i.nodeName, (u = ne[s]) || (o = a.body.appendChild(a.createElement(s)), u = ce.css(o, "display"), o.parentNode.removeChild(o), "none" === u && (u = "block"), ne[s] = u)))) : "none" !== n && (l[c] = "none", _.set(r, "display", n))); for (c = 0; c < f; c++)null != l[c] && (e[c].style.display = l[c]); return e } ce.fn.extend({ show: function () { return re(this, !0) }, hide: function () { return re(this) }, toggle: function (e) { return "boolean" == typeof e ? e ? this.show() : this.hide() : this.each(function () { ee(this) ? ce(this).show() : ce(this).hide() }) } }); var xe, be, we = /^(?:checkbox|radio)$/i, Te = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i, Ce = /^$|^module$|\/(?:java|ecma)script/i; xe = C.createDocumentFragment().appendChild(C.createElement("div")), (be = C.createElement("input")).setAttribute("type", "radio"), be.setAttribute("checked", "checked"), be.setAttribute("name", "t"), xe.appendChild(be), le.checkClone = xe.cloneNode(!0).cloneNode(!0).lastChild.checked, xe.innerHTML = "<textarea>x</textarea>", le.noCloneChecked = !!xe.cloneNode(!0).lastChild.defaultValue, xe.innerHTML = "<option></option>", le.option = !!xe.lastChild; var ke = { thead: [1, "<table>", "</table>"], col: [2, "<table><colgroup>", "</colgroup></table>"], tr: [2, "<table><tbody>", "</tbody></table>"], td: [3, "<table><tbody><tr>", "</tr></tbody></table>"], _default: [0, "", ""] }; function Se(e, t) { var n; return n = "undefined" != typeof e.getElementsByTagName ? e.getElementsByTagName(t || "*") : "undefined" != typeof e.querySelectorAll ? e.querySelectorAll(t || "*") : [], void 0 === t || t && fe(e, t) ? ce.merge([e], n) : n } function Ee(e, t) { for (var n = 0, r = e.length; n < r; n++)_.set(e[n], "globalEval", !t || _.get(t[n], "globalEval")) } ke.tbody = ke.tfoot = ke.colgroup = ke.caption = ke.thead, ke.th = ke.td, le.option || (ke.optgroup = ke.option = [1, "<select multiple='multiple'>", "</select>"]); var je = /<|&#?\w+;/; function Ae(e, t, n, r, i) { for (var o, a, s, u, l, c, f = t.createDocumentFragment(), p = [], d = 0, h = e.length; d < h; d++)if ((o = e[d]) || 0 === o) if ("object" === x(o)) ce.merge(p, o.nodeType ? [o] : o); else if (je.test(o)) { a = a || f.appendChild(t.createElement("div")), s = (Te.exec(o) || ["", ""])[1].toLowerCase(), u = ke[s] || ke._default, a.innerHTML = u[1] + ce.htmlPrefilter(o) + u[2], c = u[0]; while (c--) a = a.lastChild; ce.merge(p, a.childNodes), (a = f.firstChild).textContent = "" } else p.push(t.createTextNode(o)); f.textContent = "", d = 0; while (o = p[d++]) if (r && -1 < ce.inArray(o, r)) i && i.push(o); else if (l = K(o), a = Se(f.appendChild(o), "script"), l && Ee(a), n) { c = 0; while (o = a[c++]) Ce.test(o.type || "") && n.push(o) } return f } var De = /^([^.]*)(?:\.(.+)|)/; function Ne() { return !0 } function qe() { return !1 } function Le(e, t, n, r, i, o) { var a, s; if ("object" == typeof t) { for (s in "string" != typeof n && (r = r || n, n = void 0), t) Le(e, s, n, r, t[s], o); return e } if (null == r && null == i ? (i = n, r = n = void 0) : null == i && ("string" == typeof n ? (i = r, r = void 0) : (i = r, r = n, n = void 0)), !1 === i) i = qe; else if (!i) return e; return 1 === o && (a = i, (i = function (e) { return ce().off(e), a.apply(this, arguments) }).guid = a.guid || (a.guid = ce.guid++)), e.each(function () { ce.event.add(this, t, i, r, n) }) } function He(e, r, t) { t ? (_.set(e, r, !1), ce.event.add(e, r, { namespace: !1, handler: function (e) { var t, n = _.get(this, r); if (1 & e.isTrigger && this[r]) { if (n) (ce.event.special[r] || {}).delegateType && e.stopPropagation(); else if (n = ae.call(arguments), _.set(this, r, n), this[r](), t = _.get(this, r), _.set(this, r, !1), n !== t) return e.stopImmediatePropagation(), e.preventDefault(), t } else n && (_.set(this, r, ce.event.trigger(n[0], n.slice(1), this)), e.stopPropagation(), e.isImmediatePropagationStopped = Ne) } })) : void 0 === _.get(e, r) && ce.event.add(e, r, Ne) } ce.event = { global: {}, add: function (t, e, n, r, i) { var o, a, s, u, l, c, f, p, d, h, g, v = _.get(t); if ($(t)) { n.handler && (n = (o = n).handler, i = o.selector), i && ce.find.matchesSelector(J, i), n.guid || (n.guid = ce.guid++), (u = v.events) || (u = v.events = Object.create(null)), (a = v.handle) || (a = v.handle = function (e) { return "undefined" != typeof ce && ce.event.triggered !== e.type ? ce.event.dispatch.apply(t, arguments) : void 0 }), l = (e = (e || "").match(D) || [""]).length; while (l--) d = g = (s = De.exec(e[l]) || [])[1], h = (s[2] || "").split(".").sort(), d && (f = ce.event.special[d] || {}, d = (i ? f.delegateType : f.bindType) || d, f = ce.event.special[d] || {}, c = ce.extend({ type: d, origType: g, data: r, handler: n, guid: n.guid, selector: i, needsContext: i && ce.expr.match.needsContext.test(i), namespace: h.join(".") }, o), (p = u[d]) || ((p = u[d] = []).delegateCount = 0, f.setup && !1 !== f.setup.call(t, r, h, a) || t.addEventListener && t.addEventListener(d, a)), f.add && (f.add.call(t, c), c.handler.guid || (c.handler.guid = n.guid)), i ? p.splice(p.delegateCount++, 0, c) : p.push(c), ce.event.global[d] = !0) } }, remove: function (e, t, n, r, i) { var o, a, s, u, l, c, f, p, d, h, g, v = _.hasData(e) && _.get(e); if (v && (u = v.events)) { l = (t = (t || "").match(D) || [""]).length; while (l--) if (d = g = (s = De.exec(t[l]) || [])[1], h = (s[2] || "").split(".").sort(), d) { f = ce.event.special[d] || {}, p = u[d = (r ? f.delegateType : f.bindType) || d] || [], s = s[2] && new RegExp("(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)"), a = o = p.length; while (o--) c = p[o], !i && g !== c.origType || n && n.guid !== c.guid || s && !s.test(c.namespace) || r && r !== c.selector && ("**" !== r || !c.selector) || (p.splice(o, 1), c.selector && p.delegateCount--, f.remove && f.remove.call(e, c)); a && !p.length && (f.teardown && !1 !== f.teardown.call(e, h, v.handle) || ce.removeEvent(e, d, v.handle), delete u[d]) } else for (d in u) ce.event.remove(e, d + t[l], n, r, !0); ce.isEmptyObject(u) && _.remove(e, "handle events") } }, dispatch: function (e) { var t, n, r, i, o, a, s = new Array(arguments.length), u = ce.event.fix(e), l = (_.get(this, "events") || Object.create(null))[u.type] || [], c = ce.event.special[u.type] || {}; for (s[0] = u, t = 1; t < arguments.length; t++)s[t] = arguments[t]; if (u.delegateTarget = this, !c.preDispatch || !1 !== c.preDispatch.call(this, u)) { a = ce.event.handlers.call(this, u, l), t = 0; while ((i = a[t++]) && !u.isPropagationStopped()) { u.currentTarget = i.elem, n = 0; while ((o = i.handlers[n++]) && !u.isImmediatePropagationStopped()) u.rnamespace && !1 !== o.namespace && !u.rnamespace.test(o.namespace) || (u.handleObj = o, u.data = o.data, void 0 !== (r = ((ce.event.special[o.origType] || {}).handle || o.handler).apply(i.elem, s)) && !1 === (u.result = r) && (u.preventDefault(), u.stopPropagation())) } return c.postDispatch && c.postDispatch.call(this, u), u.result } }, handlers: function (e, t) { var n, r, i, o, a, s = [], u = t.delegateCount, l = e.target; if (u && l.nodeType && !("click" === e.type && 1 <= e.button)) for (; l !== this; l = l.parentNode || this)if (1 === l.nodeType && ("click" !== e.type || !0 !== l.disabled)) { for (o = [], a = {}, n = 0; n < u; n++)void 0 === a[i = (r = t[n]).selector + " "] && (a[i] = r.needsContext ? -1 < ce(i, this).index(l) : ce.find(i, this, null, [l]).length), a[i] && o.push(r); o.length && s.push({ elem: l, handlers: o }) } return l = this, u < t.length && s.push({ elem: l, handlers: t.slice(u) }), s }, addProp: function (t, e) { Object.defineProperty(ce.Event.prototype, t, { enumerable: !0, configurable: !0, get: v(e) ? function () { if (this.originalEvent) return e(this.originalEvent) } : function () { if (this.originalEvent) return this.originalEvent[t] }, set: function (e) { Object.defineProperty(this, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) } }) }, fix: function (e) { return e[ce.expando] ? e : new ce.Event(e) }, special: { load: { noBubble: !0 }, click: { setup: function (e) { var t = this || e; return we.test(t.type) && t.click && fe(t, "input") && He(t, "click", !0), !1 }, trigger: function (e) { var t = this || e; return we.test(t.type) && t.click && fe(t, "input") && He(t, "click"), !0 }, _default: function (e) { var t = e.target; return we.test(t.type) && t.click && fe(t, "input") && _.get(t, "click") || fe(t, "a") } }, beforeunload: { postDispatch: function (e) { void 0 !== e.result && e.originalEvent && (e.originalEvent.returnValue = e.result) } } } }, ce.removeEvent = function (e, t, n) { e.removeEventListener && e.removeEventListener(t, n) }, ce.Event = function (e, t) { if (!(this instanceof ce.Event)) return new ce.Event(e, t); e && e.type ? (this.originalEvent = e, this.type = e.type, this.isDefaultPrevented = e.defaultPrevented || void 0 === e.defaultPrevented && !1 === e.returnValue ? Ne : qe, this.target = e.target && 3 === e.target.nodeType ? e.target.parentNode : e.target, this.currentTarget = e.currentTarget, this.relatedTarget = e.relatedTarget) : this.type = e, t && ce.extend(this, t), this.timeStamp = e && e.timeStamp || Date.now(), this[ce.expando] = !0 }, ce.Event.prototype = { constructor: ce.Event, isDefaultPrevented: qe, isPropagationStopped: qe, isImmediatePropagationStopped: qe, isSimulated: !1, preventDefault: function () { var e = this.originalEvent; this.isDefaultPrevented = Ne, e && !this.isSimulated && e.preventDefault() }, stopPropagation: function () { var e = this.originalEvent; this.isPropagationStopped = Ne, e && !this.isSimulated && e.stopPropagation() }, stopImmediatePropagation: function () { var e = this.originalEvent; this.isImmediatePropagationStopped = Ne, e && !this.isSimulated && e.stopImmediatePropagation(), this.stopPropagation() } }, ce.each({ altKey: !0, bubbles: !0, cancelable: !0, changedTouches: !0, ctrlKey: !0, detail: !0, eventPhase: !0, metaKey: !0, pageX: !0, pageY: !0, shiftKey: !0, view: !0, "char": !0, code: !0, charCode: !0, key: !0, keyCode: !0, button: !0, buttons: !0, clientX: !0, clientY: !0, offsetX: !0, offsetY: !0, pointerId: !0, pointerType: !0, screenX: !0, screenY: !0, targetTouches: !0, toElement: !0, touches: !0, which: !0 }, ce.event.addProp), ce.each({ focus: "focusin", blur: "focusout" }, function (r, i) { function o(e) { if (C.documentMode) { var t = _.get(this, "handle"), n = ce.event.fix(e); n.type = "focusin" === e.type ? "focus" : "blur", n.isSimulated = !0, t(e), n.target === n.currentTarget && t(n) } else ce.event.simulate(i, e.target, ce.event.fix(e)) } ce.event.special[r] = { setup: function () { var e; if (He(this, r, !0), !C.documentMode) return !1; (e = _.get(this, i)) || this.addEventListener(i, o), _.set(this, i, (e || 0) + 1) }, trigger: function () { return He(this, r), !0 }, teardown: function () { var e; if (!C.documentMode) return !1; (e = _.get(this, i) - 1) ? _.set(this, i, e) : (this.removeEventListener(i, o), _.remove(this, i)) }, _default: function (e) { return _.get(e.target, r) }, delegateType: i }, ce.event.special[i] = { setup: function () { var e = this.ownerDocument || this.document || this, t = C.documentMode ? this : e, n = _.get(t, i); n || (C.documentMode ? this.addEventListener(i, o) : e.addEventListener(r, o, !0)), _.set(t, i, (n || 0) + 1) }, teardown: function () { var e = this.ownerDocument || this.document || this, t = C.documentMode ? this : e, n = _.get(t, i) - 1; n ? _.set(t, i, n) : (C.documentMode ? this.removeEventListener(i, o) : e.removeEventListener(r, o, !0), _.remove(t, i)) } } }), ce.each({ mouseenter: "mouseover", mouseleave: "mouseout", pointerenter: "pointerover", pointerleave: "pointerout" }, function (e, i) { ce.event.special[e] = { delegateType: i, bindType: i, handle: function (e) { var t, n = e.relatedTarget, r = e.handleObj; return n && (n === this || ce.contains(this, n)) || (e.type = r.origType, t = r.handler.apply(this, arguments), e.type = i), t } } }), ce.fn.extend({ on: function (e, t, n, r) { return Le(this, e, t, n, r) }, one: function (e, t, n, r) { return Le(this, e, t, n, r, 1) }, off: function (e, t, n) { var r, i; if (e && e.preventDefault && e.handleObj) return r = e.handleObj, ce(e.delegateTarget).off(r.namespace ? r.origType + "." + r.namespace : r.origType, r.selector, r.handler), this; if ("object" == typeof e) { for (i in e) this.off(i, t, e[i]); return this } return !1 !== t && "function" != typeof t || (n = t, t = void 0), !1 === n && (n = qe), this.each(function () { ce.event.remove(this, e, n, t) }) } }); var Oe = /<script|<style|<link/i, Pe = /checked\s*(?:[^=]|=\s*.checked.)/i, Re = /^\s*<!\[CDATA\[|\]\]>\s*$/g; function Me(e, t) { return fe(e, "table") && fe(11 !== t.nodeType ? t : t.firstChild, "tr") && ce(e).children("tbody")[0] || e } function Ie(e) { return e.type = (null !== e.getAttribute("type")) + "/" + e.type, e } function We(e) { return "true/" === (e.type || "").slice(0, 5) ? e.type = e.type.slice(5) : e.removeAttribute("type"), e } function Fe(e, t) { var n, r, i, o, a, s; if (1 === t.nodeType) { if (_.hasData(e) && (s = _.get(e).events)) for (i in _.remove(t, "handle events"), s) for (n = 0, r = s[i].length; n < r; n++)ce.event.add(t, i, s[i][n]); X.hasData(e) && (o = X.access(e), a = ce.extend({}, o), X.set(t, a)) } } function $e(n, r, i, o) { r = g(r); var e, t, a, s, u, l, c = 0, f = n.length, p = f - 1, d = r[0], h = v(d); if (h || 1 < f && "string" == typeof d && !le.checkClone && Pe.test(d)) return n.each(function (e) { var t = n.eq(e); h && (r[0] = d.call(this, e, t.html())), $e(t, r, i, o) }); if (f && (t = (e = Ae(r, n[0].ownerDocument, !1, n, o)).firstChild, 1 === e.childNodes.length && (e = t), t || o)) { for (s = (a = ce.map(Se(e, "script"), Ie)).length; c < f; c++)u = e, c !== p && (u = ce.clone(u, !0, !0), s && ce.merge(a, Se(u, "script"))), i.call(n[c], u, c); if (s) for (l = a[a.length - 1].ownerDocument, ce.map(a, We), c = 0; c < s; c++)u = a[c], Ce.test(u.type || "") && !_.access(u, "globalEval") && ce.contains(l, u) && (u.src && "module" !== (u.type || "").toLowerCase() ? ce._evalUrl && !u.noModule && ce._evalUrl(u.src, { nonce: u.nonce || u.getAttribute("nonce") }, l) : m(u.textContent.replace(Re, ""), u, l)) } return n } function Be(e, t, n) { for (var r, i = t ? ce.filter(t, e) : e, o = 0; null != (r = i[o]); o++)n || 1 !== r.nodeType || ce.cleanData(Se(r)), r.parentNode && (n && K(r) && Ee(Se(r, "script")), r.parentNode.removeChild(r)); return e } ce.extend({ htmlPrefilter: function (e) { return e }, clone: function (e, t, n) { var r, i, o, a, s, u, l, c = e.cloneNode(!0), f = K(e); if (!(le.noCloneChecked || 1 !== e.nodeType && 11 !== e.nodeType || ce.isXMLDoc(e))) for (a = Se(c), r = 0, i = (o = Se(e)).length; r < i; r++)s = o[r], u = a[r], void 0, "input" === (l = u.nodeName.toLowerCase()) && we.test(s.type) ? u.checked = s.checked : "input" !== l && "textarea" !== l || (u.defaultValue = s.defaultValue); if (t) if (n) for (o = o || Se(e), a = a || Se(c), r = 0, i = o.length; r < i; r++)Fe(o[r], a[r]); else Fe(e, c); return 0 < (a = Se(c, "script")).length && Ee(a, !f && Se(e, "script")), c }, cleanData: function (e) { for (var t, n, r, i = ce.event.special, o = 0; void 0 !== (n = e[o]); o++)if ($(n)) { if (t = n[_.expando]) { if (t.events) for (r in t.events) i[r] ? ce.event.remove(n, r) : ce.removeEvent(n, r, t.handle); n[_.expando] = void 0 } n[X.expando] && (n[X.expando] = void 0) } } }), ce.fn.extend({ detach: function (e) { return Be(this, e, !0) }, remove: function (e) { return Be(this, e) }, text: function (e) { return R(this, function (e) { return void 0 === e ? ce.text(this) : this.empty().each(function () { 1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || (this.textContent = e) }) }, null, e, arguments.length) }, append: function () { return $e(this, arguments, function (e) { 1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || Me(this, e).appendChild(e) }) }, prepend: function () { return $e(this, arguments, function (e) { if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) { var t = Me(this, e); t.insertBefore(e, t.firstChild) } }) }, before: function () { return $e(this, arguments, function (e) { this.parentNode && this.parentNode.insertBefore(e, this) }) }, after: function () { return $e(this, arguments, function (e) { this.parentNode && this.parentNode.insertBefore(e, this.nextSibling) }) }, empty: function () { for (var e, t = 0; null != (e = this[t]); t++)1 === e.nodeType && (ce.cleanData(Se(e, !1)), e.textContent = ""); return this }, clone: function (e, t) { return e = null != e && e, t = null == t ? e : t, this.map(function () { return ce.clone(this, e, t) }) }, html: function (e) { return R(this, function (e) { var t = this[0] || {}, n = 0, r = this.length; if (void 0 === e && 1 === t.nodeType) return t.innerHTML; if ("string" == typeof e && !Oe.test(e) && !ke[(Te.exec(e) || ["", ""])[1].toLowerCase()]) { e = ce.htmlPrefilter(e); try { for (; n < r; n++)1 === (t = this[n] || {}).nodeType && (ce.cleanData(Se(t, !1)), t.innerHTML = e); t = 0 } catch (e) { } } t && this.empty().append(e) }, null, e, arguments.length) }, replaceWith: function () { var n = []; return $e(this, arguments, function (e) { var t = this.parentNode; ce.inArray(this, n) < 0 && (ce.cleanData(Se(this)), t && t.replaceChild(e, this)) }, n) } }), ce.each({ appendTo: "append", prependTo: "prepend", insertBefore: "before", insertAfter: "after", replaceAll: "replaceWith" }, function (e, a) { ce.fn[e] = function (e) { for (var t, n = [], r = ce(e), i = r.length - 1, o = 0; o <= i; o++)t = o === i ? this : this.clone(!0), ce(r[o])[a](t), s.apply(n, t.get()); return this.pushStack(n) } }); var _e = new RegExp("^(" + G + ")(?!px)[a-z%]+$", "i"), Xe = /^--/, Ue = function (e) { var t = e.ownerDocument.defaultView; return t && t.opener || (t = ie), t.getComputedStyle(e) }, ze = function (e, t, n) { var r, i, o = {}; for (i in t) o[i] = e.style[i], e.style[i] = t[i]; for (i in r = n.call(e), t) e.style[i] = o[i]; return r }, Ve = new RegExp(Q.join("|"), "i"); function Ge(e, t, n) { var r, i, o, a, s = Xe.test(t), u = e.style; return (n = n || Ue(e)) && (a = n.getPropertyValue(t) || n[t], s && a && (a = a.replace(ve, "$1") || void 0), "" !== a || K(e) || (a = ce.style(e, t)), !le.pixelBoxStyles() && _e.test(a) && Ve.test(t) && (r = u.width, i = u.minWidth, o = u.maxWidth, u.minWidth = u.maxWidth = u.width = a, a = n.width, u.width = r, u.minWidth = i, u.maxWidth = o)), void 0 !== a ? a + "" : a } function Ye(e, t) { return { get: function () { if (!e()) return (this.get = t).apply(this, arguments); delete this.get } } } !function () { function e() { if (l) { u.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0", l.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%", J.appendChild(u).appendChild(l); var e = ie.getComputedStyle(l); n = "1%" !== e.top, s = 12 === t(e.marginLeft), l.style.right = "60%", o = 36 === t(e.right), r = 36 === t(e.width), l.style.position = "absolute", i = 12 === t(l.offsetWidth / 3), J.removeChild(u), l = null } } function t(e) { return Math.round(parseFloat(e)) } var n, r, i, o, a, s, u = C.createElement("div"), l = C.createElement("div"); l.style && (l.style.backgroundClip = "content-box", l.cloneNode(!0).style.backgroundClip = "", le.clearCloneStyle = "content-box" === l.style.backgroundClip, ce.extend(le, { boxSizingReliable: function () { return e(), r }, pixelBoxStyles: function () { return e(), o }, pixelPosition: function () { return e(), n }, reliableMarginLeft: function () { return e(), s }, scrollboxSize: function () { return e(), i }, reliableTrDimensions: function () { var e, t, n, r; return null == a && (e = C.createElement("table"), t = C.createElement("tr"), n = C.createElement("div"), e.style.cssText = "position:absolute;left:-11111px;border-collapse:separate", t.style.cssText = "border:1px solid", t.style.height = "1px", n.style.height = "9px", n.style.display = "block", J.appendChild(e).appendChild(t).appendChild(n), r = ie.getComputedStyle(t), a = parseInt(r.height, 10) + parseInt(r.borderTopWidth, 10) + parseInt(r.borderBottomWidth, 10) === t.offsetHeight, J.removeChild(e)), a } })) }(); var Qe = ["Webkit", "Moz", "ms"], Je = C.createElement("div").style, Ke = {}; function Ze(e) { var t = ce.cssProps[e] || Ke[e]; return t || (e in Je ? e : Ke[e] = function (e) { var t = e[0].toUpperCase() + e.slice(1), n = Qe.length; while (n--) if ((e = Qe[n] + t) in Je) return e }(e) || e) } var et = /^(none|table(?!-c[ea]).+)/, tt = { position: "absolute", visibility: "hidden", display: "block" }, nt = { letterSpacing: "0", fontWeight: "400" }; function rt(e, t, n) { var r = Y.exec(t); return r ? Math.max(0, r[2] - (n || 0)) + (r[3] || "px") : t } function it(e, t, n, r, i, o) { var a = "width" === t ? 1 : 0, s = 0, u = 0, l = 0; if (n === (r ? "border" : "content")) return 0; for (; a < 4; a += 2)"margin" === n && (l += ce.css(e, n + Q[a], !0, i)), r ? ("content" === n && (u -= ce.css(e, "padding" + Q[a], !0, i)), "margin" !== n && (u -= ce.css(e, "border" + Q[a] + "Width", !0, i))) : (u += ce.css(e, "padding" + Q[a], !0, i), "padding" !== n ? u += ce.css(e, "border" + Q[a] + "Width", !0, i) : s += ce.css(e, "border" + Q[a] + "Width", !0, i)); return !r && 0 <= o && (u += Math.max(0, Math.ceil(e["offset" + t[0].toUpperCase() + t.slice(1)] - o - u - s - .5)) || 0), u + l } function ot(e, t, n) { var r = Ue(e), i = (!le.boxSizingReliable() || n) && "border-box" === ce.css(e, "boxSizing", !1, r), o = i, a = Ge(e, t, r), s = "offset" + t[0].toUpperCase() + t.slice(1); if (_e.test(a)) { if (!n) return a; a = "auto" } return (!le.boxSizingReliable() && i || !le.reliableTrDimensions() && fe(e, "tr") || "auto" === a || !parseFloat(a) && "inline" === ce.css(e, "display", !1, r)) && e.getClientRects().length && (i = "border-box" === ce.css(e, "boxSizing", !1, r), (o = s in e) && (a = e[s])), (a = parseFloat(a) || 0) + it(e, t, n || (i ? "border" : "content"), o, r, a) + "px" } function at(e, t, n, r, i) { return new at.prototype.init(e, t, n, r, i) } ce.extend({ cssHooks: { opacity: { get: function (e, t) { if (t) { var n = Ge(e, "opacity"); return "" === n ? "1" : n } } } }, cssNumber: { animationIterationCount: !0, aspectRatio: !0, borderImageSlice: !0, columnCount: !0, flexGrow: !0, flexShrink: !0, fontWeight: !0, gridArea: !0, gridColumn: !0, gridColumnEnd: !0, gridColumnStart: !0, gridRow: !0, gridRowEnd: !0, gridRowStart: !0, lineHeight: !0, opacity: !0, order: !0, orphans: !0, scale: !0, widows: !0, zIndex: !0, zoom: !0, fillOpacity: !0, floodOpacity: !0, stopOpacity: !0, strokeMiterlimit: !0, strokeOpacity: !0 }, cssProps: {}, style: function (e, t, n, r) { if (e && 3 !== e.nodeType && 8 !== e.nodeType && e.style) { var i, o, a, s = F(t), u = Xe.test(t), l = e.style; if (u || (t = Ze(s)), a = ce.cssHooks[t] || ce.cssHooks[s], void 0 === n) return a && "get" in a && void 0 !== (i = a.get(e, !1, r)) ? i : l[t]; "string" === (o = typeof n) && (i = Y.exec(n)) && i[1] && (n = te(e, t, i), o = "number"), null != n && n == n && ("number" !== o || u || (n += i && i[3] || (ce.cssNumber[s] ? "" : "px")), le.clearCloneStyle || "" !== n || 0 !== t.indexOf("background") || (l[t] = "inherit"), a && "set" in a && void 0 === (n = a.set(e, n, r)) || (u ? l.setProperty(t, n) : l[t] = n)) } }, css: function (e, t, n, r) { var i, o, a, s = F(t); return Xe.test(t) || (t = Ze(s)), (a = ce.cssHooks[t] || ce.cssHooks[s]) && "get" in a && (i = a.get(e, !0, n)), void 0 === i && (i = Ge(e, t, r)), "normal" === i && t in nt && (i = nt[t]), "" === n || n ? (o = parseFloat(i), !0 === n || isFinite(o) ? o || 0 : i) : i } }), ce.each(["height", "width"], function (e, u) { ce.cssHooks[u] = { get: function (e, t, n) { if (t) return !et.test(ce.css(e, "display")) || e.getClientRects().length && e.getBoundingClientRect().width ? ot(e, u, n) : ze(e, tt, function () { return ot(e, u, n) }) }, set: function (e, t, n) { var r, i = Ue(e), o = !le.scrollboxSize() && "absolute" === i.position, a = (o || n) && "border-box" === ce.css(e, "boxSizing", !1, i), s = n ? it(e, u, n, a, i) : 0; return a && o && (s -= Math.ceil(e["offset" + u[0].toUpperCase() + u.slice(1)] - parseFloat(i[u]) - it(e, u, "border", !1, i) - .5)), s && (r = Y.exec(t)) && "px" !== (r[3] || "px") && (e.style[u] = t, t = ce.css(e, u)), rt(0, t, s) } } }), ce.cssHooks.marginLeft = Ye(le.reliableMarginLeft, function (e, t) { if (t) return (parseFloat(Ge(e, "marginLeft")) || e.getBoundingClientRect().left - ze(e, { marginLeft: 0 }, function () { return e.getBoundingClientRect().left })) + "px" }), ce.each({ margin: "", padding: "", border: "Width" }, function (i, o) { ce.cssHooks[i + o] = { expand: function (e) { for (var t = 0, n = {}, r = "string" == typeof e ? e.split(" ") : [e]; t < 4; t++)n[i + Q[t] + o] = r[t] || r[t - 2] || r[0]; return n } }, "margin" !== i && (ce.cssHooks[i + o].set = rt) }), ce.fn.extend({ css: function (e, t) { return R(this, function (e, t, n) { var r, i, o = {}, a = 0; if (Array.isArray(t)) { for (r = Ue(e), i = t.length; a < i; a++)o[t[a]] = ce.css(e, t[a], !1, r); return o } return void 0 !== n ? ce.style(e, t, n) : ce.css(e, t) }, e, t, 1 < arguments.length) } }), ((ce.Tween = at).prototype = { constructor: at, init: function (e, t, n, r, i, o) { this.elem = e, this.prop = n, this.easing = i || ce.easing._default, this.options = t, this.start = this.now = this.cur(), this.end = r, this.unit = o || (ce.cssNumber[n] ? "" : "px") }, cur: function () { var e = at.propHooks[this.prop]; return e && e.get ? e.get(this) : at.propHooks._default.get(this) }, run: function (e) { var t, n = at.propHooks[this.prop]; return this.options.duration ? this.pos = t = ce.easing[this.easing](e, this.options.duration * e, 0, 1, this.options.duration) : this.pos = t = e, this.now = (this.end - this.start) * t + this.start, this.options.step && this.options.step.call(this.elem, this.now, this), n && n.set ? n.set(this) : at.propHooks._default.set(this), this } }).init.prototype = at.prototype, (at.propHooks = { _default: { get: function (e) { var t; return 1 !== e.elem.nodeType || null != e.elem[e.prop] && null == e.elem.style[e.prop] ? e.elem[e.prop] : (t = ce.css(e.elem, e.prop, "")) && "auto" !== t ? t : 0 }, set: function (e) { ce.fx.step[e.prop] ? ce.fx.step[e.prop](e) : 1 !== e.elem.nodeType || !ce.cssHooks[e.prop] && null == e.elem.style[Ze(e.prop)] ? e.elem[e.prop] = e.now : ce.style(e.elem, e.prop, e.now + e.unit) } } }).scrollTop = at.propHooks.scrollLeft = { set: function (e) { e.elem.nodeType && e.elem.parentNode && (e.elem[e.prop] = e.now) } }, ce.easing = { linear: function (e) { return e }, swing: function (e) { return .5 - Math.cos(e * Math.PI) / 2 }, _default: "swing" }, ce.fx = at.prototype.init, ce.fx.step = {}; var st, ut, lt, ct, ft = /^(?:toggle|show|hide)$/, pt = /queueHooks$/; function dt() { ut && (!1 === C.hidden && ie.requestAnimationFrame ? ie.requestAnimationFrame(dt) : ie.setTimeout(dt, ce.fx.interval), ce.fx.tick()) } function ht() { return ie.setTimeout(function () { st = void 0 }), st = Date.now() } function gt(e, t) { var n, r = 0, i = { height: e }; for (t = t ? 1 : 0; r < 4; r += 2 - t)i["margin" + (n = Q[r])] = i["padding" + n] = e; return t && (i.opacity = i.width = e), i } function vt(e, t, n) { for (var r, i = (yt.tweeners[t] || []).concat(yt.tweeners["*"]), o = 0, a = i.length; o < a; o++)if (r = i[o].call(n, t, e)) return r } function yt(o, e, t) { var n, a, r = 0, i = yt.prefilters.length, s = ce.Deferred().always(function () { delete u.elem }), u = function () { if (a) return !1; for (var e = st || ht(), t = Math.max(0, l.startTime + l.duration - e), n = 1 - (t / l.duration || 0), r = 0, i = l.tweens.length; r < i; r++)l.tweens[r].run(n); return s.notifyWith(o, [l, n, t]), n < 1 && i ? t : (i || s.notifyWith(o, [l, 1, 0]), s.resolveWith(o, [l]), !1) }, l = s.promise({ elem: o, props: ce.extend({}, e), opts: ce.extend(!0, { specialEasing: {}, easing: ce.easing._default }, t), originalProperties: e, originalOptions: t, startTime: st || ht(), duration: t.duration, tweens: [], createTween: function (e, t) { var n = ce.Tween(o, l.opts, e, t, l.opts.specialEasing[e] || l.opts.easing); return l.tweens.push(n), n }, stop: function (e) { var t = 0, n = e ? l.tweens.length : 0; if (a) return this; for (a = !0; t < n; t++)l.tweens[t].run(1); return e ? (s.notifyWith(o, [l, 1, 0]), s.resolveWith(o, [l, e])) : s.rejectWith(o, [l, e]), this } }), c = l.props; for (!function (e, t) { var n, r, i, o, a; for (n in e) if (i = t[r = F(n)], o = e[n], Array.isArray(o) && (i = o[1], o = e[n] = o[0]), n !== r && (e[r] = o, delete e[n]), (a = ce.cssHooks[r]) && "expand" in a) for (n in o = a.expand(o), delete e[r], o) n in e || (e[n] = o[n], t[n] = i); else t[r] = i }(c, l.opts.specialEasing); r < i; r++)if (n = yt.prefilters[r].call(l, o, c, l.opts)) return v(n.stop) && (ce._queueHooks(l.elem, l.opts.queue).stop = n.stop.bind(n)), n; return ce.map(c, vt, l), v(l.opts.start) && l.opts.start.call(o, l), l.progress(l.opts.progress).done(l.opts.done, l.opts.complete).fail(l.opts.fail).always(l.opts.always), ce.fx.timer(ce.extend(u, { elem: o, anim: l, queue: l.opts.queue })), l } ce.Animation = ce.extend(yt, { tweeners: { "*": [function (e, t) { var n = this.createTween(e, t); return te(n.elem, e, Y.exec(t), n), n }] }, tweener: function (e, t) { v(e) ? (t = e, e = ["*"]) : e = e.match(D); for (var n, r = 0, i = e.length; r < i; r++)n = e[r], yt.tweeners[n] = yt.tweeners[n] || [], yt.tweeners[n].unshift(t) }, prefilters: [function (e, t, n) { var r, i, o, a, s, u, l, c, f = "width" in t || "height" in t, p = this, d = {}, h = e.style, g = e.nodeType && ee(e), v = _.get(e, "fxshow"); for (r in n.queue || (null == (a = ce._queueHooks(e, "fx")).unqueued && (a.unqueued = 0, s = a.empty.fire, a.empty.fire = function () { a.unqueued || s() }), a.unqueued++, p.always(function () { p.always(function () { a.unqueued--, ce.queue(e, "fx").length || a.empty.fire() }) })), t) if (i = t[r], ft.test(i)) { if (delete t[r], o = o || "toggle" === i, i === (g ? "hide" : "show")) { if ("show" !== i || !v || void 0 === v[r]) continue; g = !0 } d[r] = v && v[r] || ce.style(e, r) } if ((u = !ce.isEmptyObject(t)) || !ce.isEmptyObject(d)) for (r in f && 1 === e.nodeType && (n.overflow = [h.overflow, h.overflowX, h.overflowY], null == (l = v && v.display) && (l = _.get(e, "display")), "none" === (c = ce.css(e, "display")) && (l ? c = l : (re([e], !0), l = e.style.display || l, c = ce.css(e, "display"), re([e]))), ("inline" === c || "inline-block" === c && null != l) && "none" === ce.css(e, "float") && (u || (p.done(function () { h.display = l }), null == l && (c = h.display, l = "none" === c ? "" : c)), h.display = "inline-block")), n.overflow && (h.overflow = "hidden", p.always(function () { h.overflow = n.overflow[0], h.overflowX = n.overflow[1], h.overflowY = n.overflow[2] })), u = !1, d) u || (v ? "hidden" in v && (g = v.hidden) : v = _.access(e, "fxshow", { display: l }), o && (v.hidden = !g), g && re([e], !0), p.done(function () { for (r in g || re([e]), _.remove(e, "fxshow"), d) ce.style(e, r, d[r]) })), u = vt(g ? v[r] : 0, r, p), r in v || (v[r] = u.start, g && (u.end = u.start, u.start = 0)) }], prefilter: function (e, t) { t ? yt.prefilters.unshift(e) : yt.prefilters.push(e) } }), ce.speed = function (e, t, n) { var r = e && "object" == typeof e ? ce.extend({}, e) : { complete: n || !n && t || v(e) && e, duration: e, easing: n && t || t && !v(t) && t }; return ce.fx.off ? r.duration = 0 : "number" != typeof r.duration && (r.duration in ce.fx.speeds ? r.duration = ce.fx.speeds[r.duration] : r.duration = ce.fx.speeds._default), null != r.queue && !0 !== r.queue || (r.queue = "fx"), r.old = r.complete, r.complete = function () { v(r.old) && r.old.call(this), r.queue && ce.dequeue(this, r.queue) }, r }, ce.fn.extend({ fadeTo: function (e, t, n, r) { return this.filter(ee).css("opacity", 0).show().end().animate({ opacity: t }, e, n, r) }, animate: function (t, e, n, r) { var i = ce.isEmptyObject(t), o = ce.speed(e, n, r), a = function () { var e = yt(this, ce.extend({}, t), o); (i || _.get(this, "finish")) && e.stop(!0) }; return a.finish = a, i || !1 === o.queue ? this.each(a) : this.queue(o.queue, a) }, stop: function (i, e, o) { var a = function (e) { var t = e.stop; delete e.stop, t(o) }; return "string" != typeof i && (o = e, e = i, i = void 0), e && this.queue(i || "fx", []), this.each(function () { var e = !0, t = null != i && i + "queueHooks", n = ce.timers, r = _.get(this); if (t) r[t] && r[t].stop && a(r[t]); else for (t in r) r[t] && r[t].stop && pt.test(t) && a(r[t]); for (t = n.length; t--;)n[t].elem !== this || null != i && n[t].queue !== i || (n[t].anim.stop(o), e = !1, n.splice(t, 1)); !e && o || ce.dequeue(this, i) }) }, finish: function (a) { return !1 !== a && (a = a || "fx"), this.each(function () { var e, t = _.get(this), n = t[a + "queue"], r = t[a + "queueHooks"], i = ce.timers, o = n ? n.length : 0; for (t.finish = !0, ce.queue(this, a, []), r && r.stop && r.stop.call(this, !0), e = i.length; e--;)i[e].elem === this && i[e].queue === a && (i[e].anim.stop(!0), i.splice(e, 1)); for (e = 0; e < o; e++)n[e] && n[e].finish && n[e].finish.call(this); delete t.finish }) } }), ce.each(["toggle", "show", "hide"], function (e, r) { var i = ce.fn[r]; ce.fn[r] = function (e, t, n) { return null == e || "boolean" == typeof e ? i.apply(this, arguments) : this.animate(gt(r, !0), e, t, n) } }), ce.each({ slideDown: gt("show"), slideUp: gt("hide"), slideToggle: gt("toggle"), fadeIn: { opacity: "show" }, fadeOut: { opacity: "hide" }, fadeToggle: { opacity: "toggle" } }, function (e, r) { ce.fn[e] = function (e, t, n) { return this.animate(r, e, t, n) } }), ce.timers = [], ce.fx.tick = function () { var e, t = 0, n = ce.timers; for (st = Date.now(); t < n.length; t++)(e = n[t])() || n[t] !== e || n.splice(t--, 1); n.length || ce.fx.stop(), st = void 0 }, ce.fx.timer = function (e) { ce.timers.push(e), ce.fx.start() }, ce.fx.interval = 13, ce.fx.start = function () { ut || (ut = !0, dt()) }, ce.fx.stop = function () { ut = null }, ce.fx.speeds = { slow: 600, fast: 200, _default: 400 }, ce.fn.delay = function (r, e) { return r = ce.fx && ce.fx.speeds[r] || r, e = e || "fx", this.queue(e, function (e, t) { var n = ie.setTimeout(e, r); t.stop = function () { ie.clearTimeout(n) } }) }, lt = C.createElement("input"), ct = C.createElement("select").appendChild(C.createElement("option")), lt.type = "checkbox", le.checkOn = "" !== lt.value, le.optSelected = ct.selected, (lt = C.createElement("input")).value = "t", lt.type = "radio", le.radioValue = "t" === lt.value; var mt, xt = ce.expr.attrHandle; ce.fn.extend({ attr: function (e, t) { return R(this, ce.attr, e, t, 1 < arguments.length) }, removeAttr: function (e) { return this.each(function () { ce.removeAttr(this, e) }) } }), ce.extend({ attr: function (e, t, n) { var r, i, o = e.nodeType; if (3 !== o && 8 !== o && 2 !== o) return "undefined" == typeof e.getAttribute ? ce.prop(e, t, n) : (1 === o && ce.isXMLDoc(e) || (i = ce.attrHooks[t.toLowerCase()] || (ce.expr.match.bool.test(t) ? mt : void 0)), void 0 !== n ? null === n ? void ce.removeAttr(e, t) : i && "set" in i && void 0 !== (r = i.set(e, n, t)) ? r : (e.setAttribute(t, n + ""), n) : i && "get" in i && null !== (r = i.get(e, t)) ? r : null == (r = ce.find.attr(e, t)) ? void 0 : r) }, attrHooks: { type: { set: function (e, t) { if (!le.radioValue && "radio" === t && fe(e, "input")) { var n = e.value; return e.setAttribute("type", t), n && (e.value = n), t } } } }, removeAttr: function (e, t) { var n, r = 0, i = t && t.match(D); if (i && 1 === e.nodeType) while (n = i[r++]) e.removeAttribute(n) } }), mt = { set: function (e, t, n) { return !1 === t ? ce.removeAttr(e, n) : e.setAttribute(n, n), n } }, ce.each(ce.expr.match.bool.source.match(/\w+/g), function (e, t) { var a = xt[t] || ce.find.attr; xt[t] = function (e, t, n) { var r, i, o = t.toLowerCase(); return n || (i = xt[o], xt[o] = r, r = null != a(e, t, n) ? o : null, xt[o] = i), r } }); var bt = /^(?:input|select|textarea|button)$/i, wt = /^(?:a|area)$/i; function Tt(e) { return (e.match(D) || []).join(" ") } function Ct(e) { return e.getAttribute && e.getAttribute("class") || "" } function kt(e) { return Array.isArray(e) ? e : "string" == typeof e && e.match(D) || [] } ce.fn.extend({ prop: function (e, t) { return R(this, ce.prop, e, t, 1 < arguments.length) }, removeProp: function (e) { return this.each(function () { delete this[ce.propFix[e] || e] }) } }), ce.extend({ prop: function (e, t, n) { var r, i, o = e.nodeType; if (3 !== o && 8 !== o && 2 !== o) return 1 === o && ce.isXMLDoc(e) || (t = ce.propFix[t] || t, i = ce.propHooks[t]), void 0 !== n ? i && "set" in i && void 0 !== (r = i.set(e, n, t)) ? r : e[t] = n : i && "get" in i && null !== (r = i.get(e, t)) ? r : e[t] }, propHooks: { tabIndex: { get: function (e) { var t = ce.find.attr(e, "tabindex"); return t ? parseInt(t, 10) : bt.test(e.nodeName) || wt.test(e.nodeName) && e.href ? 0 : -1 } } }, propFix: { "for": "htmlFor", "class": "className" } }), le.optSelected || (ce.propHooks.selected = { get: function (e) { var t = e.parentNode; return t && t.parentNode && t.parentNode.selectedIndex, null }, set: function (e) { var t = e.parentNode; t && (t.selectedIndex, t.parentNode && t.parentNode.selectedIndex) } }), ce.each(["tabIndex", "readOnly", "maxLength", "cellSpacing", "cellPadding", "rowSpan", "colSpan", "useMap", "frameBorder", "contentEditable"], function () { ce.propFix[this.toLowerCase()] = this }), ce.fn.extend({ addClass: function (t) { var e, n, r, i, o, a; return v(t) ? this.each(function (e) { ce(this).addClass(t.call(this, e, Ct(this))) }) : (e = kt(t)).length ? this.each(function () { if (r = Ct(this), n = 1 === this.nodeType && " " + Tt(r) + " ") { for (o = 0; o < e.length; o++)i = e[o], n.indexOf(" " + i + " ") < 0 && (n += i + " "); a = Tt(n), r !== a && this.setAttribute("class", a) } }) : this }, removeClass: function (t) { var e, n, r, i, o, a; return v(t) ? this.each(function (e) { ce(this).removeClass(t.call(this, e, Ct(this))) }) : arguments.length ? (e = kt(t)).length ? this.each(function () { if (r = Ct(this), n = 1 === this.nodeType && " " + Tt(r) + " ") { for (o = 0; o < e.length; o++) { i = e[o]; while (-1 < n.indexOf(" " + i + " ")) n = n.replace(" " + i + " ", " ") } a = Tt(n), r !== a && this.setAttribute("class", a) } }) : this : this.attr("class", "") }, toggleClass: function (t, n) { var e, r, i, o, a = typeof t, s = "string" === a || Array.isArray(t); return v(t) ? this.each(function (e) { ce(this).toggleClass(t.call(this, e, Ct(this), n), n) }) : "boolean" == typeof n && s ? n ? this.addClass(t) : this.removeClass(t) : (e = kt(t), this.each(function () { if (s) for (o = ce(this), i = 0; i < e.length; i++)r = e[i], o.hasClass(r) ? o.removeClass(r) : o.addClass(r); else void 0 !== t && "boolean" !== a || ((r = Ct(this)) && _.set(this, "__className__", r), this.setAttribute && this.setAttribute("class", r || !1 === t ? "" : _.get(this, "__className__") || "")) })) }, hasClass: function (e) { var t, n, r = 0; t = " " + e + " "; while (n = this[r++]) if (1 === n.nodeType && -1 < (" " + Tt(Ct(n)) + " ").indexOf(t)) return !0; return !1 } }); var St = /\r/g; ce.fn.extend({ val: function (n) { var r, e, i, t = this[0]; return arguments.length ? (i = v(n), this.each(function (e) { var t; 1 === this.nodeType && (null == (t = i ? n.call(this, e, ce(this).val()) : n) ? t = "" : "number" == typeof t ? t += "" : Array.isArray(t) && (t = ce.map(t, function (e) { return null == e ? "" : e + "" })), (r = ce.valHooks[this.type] || ce.valHooks[this.nodeName.toLowerCase()]) && "set" in r && void 0 !== r.set(this, t, "value") || (this.value = t)) })) : t ? (r = ce.valHooks[t.type] || ce.valHooks[t.nodeName.toLowerCase()]) && "get" in r && void 0 !== (e = r.get(t, "value")) ? e : "string" == typeof (e = t.value) ? e.replace(St, "") : null == e ? "" : e : void 0 } }), ce.extend({ valHooks: { option: { get: function (e) { var t = ce.find.attr(e, "value"); return null != t ? t : Tt(ce.text(e)) } }, select: { get: function (e) { var t, n, r, i = e.options, o = e.selectedIndex, a = "select-one" === e.type, s = a ? null : [], u = a ? o + 1 : i.length; for (r = o < 0 ? u : a ? o : 0; r < u; r++)if (((n = i[r]).selected || r === o) && !n.disabled && (!n.parentNode.disabled || !fe(n.parentNode, "optgroup"))) { if (t = ce(n).val(), a) return t; s.push(t) } return s }, set: function (e, t) { var n, r, i = e.options, o = ce.makeArray(t), a = i.length; while (a--) ((r = i[a]).selected = -1 < ce.inArray(ce.valHooks.option.get(r), o)) && (n = !0); return n || (e.selectedIndex = -1), o } } } }), ce.each(["radio", "checkbox"], function () { ce.valHooks[this] = { set: function (e, t) { if (Array.isArray(t)) return e.checked = -1 < ce.inArray(ce(e).val(), t) } }, le.checkOn || (ce.valHooks[this].get = function (e) { return null === e.getAttribute("value") ? "on" : e.value }) }); var Et = ie.location, jt = { guid: Date.now() }, At = /\?/; ce.parseXML = function (e) { var t, n; if (!e || "string" != typeof e) return null; try { t = (new ie.DOMParser).parseFromString(e, "text/xml") } catch (e) { } return n = t && t.getElementsByTagName("parsererror")[0], t && !n || ce.error("Invalid XML: " + (n ? ce.map(n.childNodes, function (e) { return e.textContent }).join("\n") : e)), t }; var Dt = /^(?:focusinfocus|focusoutblur)$/, Nt = function (e) { e.stopPropagation() }; ce.extend(ce.event, { trigger: function (e, t, n, r) { var i, o, a, s, u, l, c, f, p = [n || C], d = ue.call(e, "type") ? e.type : e, h = ue.call(e, "namespace") ? e.namespace.split(".") : []; if (o = f = a = n = n || C, 3 !== n.nodeType && 8 !== n.nodeType && !Dt.test(d + ce.event.triggered) && (-1 < d.indexOf(".") && (d = (h = d.split(".")).shift(), h.sort()), u = d.indexOf(":") < 0 && "on" + d, (e = e[ce.expando] ? e : new ce.Event(d, "object" == typeof e && e)).isTrigger = r ? 2 : 3, e.namespace = h.join("."), e.rnamespace = e.namespace ? new RegExp("(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)") : null, e.result = void 0, e.target || (e.target = n), t = null == t ? [e] : ce.makeArray(t, [e]), c = ce.event.special[d] || {}, r || !c.trigger || !1 !== c.trigger.apply(n, t))) { if (!r && !c.noBubble && !y(n)) { for (s = c.delegateType || d, Dt.test(s + d) || (o = o.parentNode); o; o = o.parentNode)p.push(o), a = o; a === (n.ownerDocument || C) && p.push(a.defaultView || a.parentWindow || ie) } i = 0; while ((o = p[i++]) && !e.isPropagationStopped()) f = o, e.type = 1 < i ? s : c.bindType || d, (l = (_.get(o, "events") || Object.create(null))[e.type] && _.get(o, "handle")) && l.apply(o, t), (l = u && o[u]) && l.apply && $(o) && (e.result = l.apply(o, t), !1 === e.result && e.preventDefault()); return e.type = d, r || e.isDefaultPrevented() || c._default && !1 !== c._default.apply(p.pop(), t) || !$(n) || u && v(n[d]) && !y(n) && ((a = n[u]) && (n[u] = null), ce.event.triggered = d, e.isPropagationStopped() && f.addEventListener(d, Nt), n[d](), e.isPropagationStopped() && f.removeEventListener(d, Nt), ce.event.triggered = void 0, a && (n[u] = a)), e.result } }, simulate: function (e, t, n) { var r = ce.extend(new ce.Event, n, { type: e, isSimulated: !0 }); ce.event.trigger(r, null, t) } }), ce.fn.extend({ trigger: function (e, t) { return this.each(function () { ce.event.trigger(e, t, this) }) }, triggerHandler: function (e, t) { var n = this[0]; if (n) return ce.event.trigger(e, t, n, !0) } }); var qt = /\[\]$/, Lt = /\r?\n/g, Ht = /^(?:submit|button|image|reset|file)$/i, Ot = /^(?:input|select|textarea|keygen)/i; function Pt(n, e, r, i) { var t; if (Array.isArray(e)) ce.each(e, function (e, t) { r || qt.test(n) ? i(n, t) : Pt(n + "[" + ("object" == typeof t && null != t ? e : "") + "]", t, r, i) }); else if (r || "object" !== x(e)) i(n, e); else for (t in e) Pt(n + "[" + t + "]", e[t], r, i) } ce.param = function (e, t) { var n, r = [], i = function (e, t) { var n = v(t) ? t() : t; r[r.length] = encodeURIComponent(e) + "=" + encodeURIComponent(null == n ? "" : n) }; if (null == e) return ""; if (Array.isArray(e) || e.jquery && !ce.isPlainObject(e)) ce.each(e, function () { i(this.name, this.value) }); else for (n in e) Pt(n, e[n], t, i); return r.join("&") }, ce.fn.extend({ serialize: function () { return ce.param(this.serializeArray()) }, serializeArray: function () { return this.map(function () { var e = ce.prop(this, "elements"); return e ? ce.makeArray(e) : this }).filter(function () { var e = this.type; return this.name && !ce(this).is(":disabled") && Ot.test(this.nodeName) && !Ht.test(e) && (this.checked || !we.test(e)) }).map(function (e, t) { var n = ce(this).val(); return null == n ? null : Array.isArray(n) ? ce.map(n, function (e) { return { name: t.name, value: e.replace(Lt, "\r\n") } }) : { name: t.name, value: n.replace(Lt, "\r\n") } }).get() } }); var Rt = /%20/g, Mt = /#.*$/, It = /([?&])_=[^&]*/, Wt = /^(.*?):[ \t]*([^\r\n]*)$/gm, Ft = /^(?:GET|HEAD)$/, $t = /^\/\//, Bt = {}, _t = {}, Xt = "*/".concat("*"), Ut = C.createElement("a"); function zt(o) { return function (e, t) { "string" != typeof e && (t = e, e = "*"); var n, r = 0, i = e.toLowerCase().match(D) || []; if (v(t)) while (n = i[r++]) "+" === n[0] ? (n = n.slice(1) || "*", (o[n] = o[n] || []).unshift(t)) : (o[n] = o[n] || []).push(t) } } function Vt(t, i, o, a) { var s = {}, u = t === _t; function l(e) { var r; return s[e] = !0, ce.each(t[e] || [], function (e, t) { var n = t(i, o, a); return "string" != typeof n || u || s[n] ? u ? !(r = n) : void 0 : (i.dataTypes.unshift(n), l(n), !1) }), r } return l(i.dataTypes[0]) || !s["*"] && l("*") } function Gt(e, t) { var n, r, i = ce.ajaxSettings.flatOptions || {}; for (n in t) void 0 !== t[n] && ((i[n] ? e : r || (r = {}))[n] = t[n]); return r && ce.extend(!0, e, r), e } Ut.href = Et.href, ce.extend({ active: 0, lastModified: {}, etag: {}, ajaxSettings: { url: Et.href, type: "GET", isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Et.protocol), global: !0, processData: !0, async: !0, contentType: "application/x-www-form-urlencoded; charset=UTF-8", accepts: { "*": Xt, text: "text/plain", html: "text/html", xml: "application/xml, text/xml", json: "application/json, text/javascript" }, contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ }, responseFields: { xml: "responseXML", text: "responseText", json: "responseJSON" }, converters: { "* text": String, "text html": !0, "text json": JSON.parse, "text xml": ce.parseXML }, flatOptions: { url: !0, context: !0 } }, ajaxSetup: function (e, t) { return t ? Gt(Gt(e, ce.ajaxSettings), t) : Gt(ce.ajaxSettings, e) }, ajaxPrefilter: zt(Bt), ajaxTransport: zt(_t), ajax: function (e, t) { "object" == typeof e && (t = e, e = void 0), t = t || {}; var c, f, p, n, d, r, h, g, i, o, v = ce.ajaxSetup({}, t), y = v.context || v, m = v.context && (y.nodeType || y.jquery) ? ce(y) : ce.event, x = ce.Deferred(), b = ce.Callbacks("once memory"), w = v.statusCode || {}, a = {}, s = {}, u = "canceled", T = { readyState: 0, getResponseHeader: function (e) { var t; if (h) { if (!n) { n = {}; while (t = Wt.exec(p)) n[t[1].toLowerCase() + " "] = (n[t[1].toLowerCase() + " "] || []).concat(t[2]) } t = n[e.toLowerCase() + " "] } return null == t ? null : t.join(", ") }, getAllResponseHeaders: function () { return h ? p : null }, setRequestHeader: function (e, t) { return null == h && (e = s[e.toLowerCase()] = s[e.toLowerCase()] || e, a[e] = t), this }, overrideMimeType: function (e) { return null == h && (v.mimeType = e), this }, statusCode: function (e) { var t; if (e) if (h) T.always(e[T.status]); else for (t in e) w[t] = [w[t], e[t]]; return this }, abort: function (e) { var t = e || u; return c && c.abort(t), l(0, t), this } }; if (x.promise(T), v.url = ((e || v.url || Et.href) + "").replace($t, Et.protocol + "//"), v.type = t.method || t.type || v.method || v.type, v.dataTypes = (v.dataType || "*").toLowerCase().match(D) || [""], null == v.crossDomain) { r = C.createElement("a"); try { r.href = v.url, r.href = r.href, v.crossDomain = Ut.protocol + "//" + Ut.host != r.protocol + "//" + r.host } catch (e) { v.crossDomain = !0 } } if (v.data && v.processData && "string" != typeof v.data && (v.data = ce.param(v.data, v.traditional)), Vt(Bt, v, t, T), h) return T; for (i in (g = ce.event && v.global) && 0 == ce.active++ && ce.event.trigger("ajaxStart"), v.type = v.type.toUpperCase(), v.hasContent = !Ft.test(v.type), f = v.url.replace(Mt, ""), v.hasContent ? v.data && v.processData && 0 === (v.contentType || "").indexOf("application/x-www-form-urlencoded") && (v.data = v.data.replace(Rt, "+")) : (o = v.url.slice(f.length), v.data && (v.processData || "string" == typeof v.data) && (f += (At.test(f) ? "&" : "?") + v.data, delete v.data), !1 === v.cache && (f = f.replace(It, "$1"), o = (At.test(f) ? "&" : "?") + "_=" + jt.guid++ + o), v.url = f + o), v.ifModified && (ce.lastModified[f] && T.setRequestHeader("If-Modified-Since", ce.lastModified[f]), ce.etag[f] && T.setRequestHeader("If-None-Match", ce.etag[f])), (v.data && v.hasContent && !1 !== v.contentType || t.contentType) && T.setRequestHeader("Content-Type", v.contentType), T.setRequestHeader("Accept", v.dataTypes[0] && v.accepts[v.dataTypes[0]] ? v.accepts[v.dataTypes[0]] + ("*" !== v.dataTypes[0] ? ", " + Xt + "; q=0.01" : "") : v.accepts["*"]), v.headers) T.setRequestHeader(i, v.headers[i]); if (v.beforeSend && (!1 === v.beforeSend.call(y, T, v) || h)) return T.abort(); if (u = "abort", b.add(v.complete), T.done(v.success), T.fail(v.error), c = Vt(_t, v, t, T)) { if (T.readyState = 1, g && m.trigger("ajaxSend", [T, v]), h) return T; v.async && 0 < v.timeout && (d = ie.setTimeout(function () { T.abort("timeout") }, v.timeout)); try { h = !1, c.send(a, l) } catch (e) { if (h) throw e; l(-1, e) } } else l(-1, "No Transport"); function l(e, t, n, r) { var i, o, a, s, u, l = t; h || (h = !0, d && ie.clearTimeout(d), c = void 0, p = r || "", T.readyState = 0 < e ? 4 : 0, i = 200 <= e && e < 300 || 304 === e, n && (s = function (e, t, n) { var r, i, o, a, s = e.contents, u = e.dataTypes; while ("*" === u[0]) u.shift(), void 0 === r && (r = e.mimeType || t.getResponseHeader("Content-Type")); if (r) for (i in s) if (s[i] && s[i].test(r)) { u.unshift(i); break } if (u[0] in n) o = u[0]; else { for (i in n) { if (!u[0] || e.converters[i + " " + u[0]]) { o = i; break } a || (a = i) } o = o || a } if (o) return o !== u[0] && u.unshift(o), n[o] }(v, T, n)), !i && -1 < ce.inArray("script", v.dataTypes) && ce.inArray("json", v.dataTypes) < 0 && (v.converters["text script"] = function () { }), s = function (e, t, n, r) { var i, o, a, s, u, l = {}, c = e.dataTypes.slice(); if (c[1]) for (a in e.converters) l[a.toLowerCase()] = e.converters[a]; o = c.shift(); while (o) if (e.responseFields[o] && (n[e.responseFields[o]] = t), !u && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)), u = o, o = c.shift()) if ("*" === o) o = u; else if ("*" !== u && u !== o) { if (!(a = l[u + " " + o] || l["* " + o])) for (i in l) if ((s = i.split(" "))[1] === o && (a = l[u + " " + s[0]] || l["* " + s[0]])) { !0 === a ? a = l[i] : !0 !== l[i] && (o = s[0], c.unshift(s[1])); break } if (!0 !== a) if (a && e["throws"]) t = a(t); else try { t = a(t) } catch (e) { return { state: "parsererror", error: a ? e : "No conversion from " + u + " to " + o } } } return { state: "success", data: t } }(v, s, T, i), i ? (v.ifModified && ((u = T.getResponseHeader("Last-Modified")) && (ce.lastModified[f] = u), (u = T.getResponseHeader("etag")) && (ce.etag[f] = u)), 204 === e || "HEAD" === v.type ? l = "nocontent" : 304 === e ? l = "notmodified" : (l = s.state, o = s.data, i = !(a = s.error))) : (a = l, !e && l || (l = "error", e < 0 && (e = 0))), T.status = e, T.statusText = (t || l) + "", i ? x.resolveWith(y, [o, l, T]) : x.rejectWith(y, [T, l, a]), T.statusCode(w), w = void 0, g && m.trigger(i ? "ajaxSuccess" : "ajaxError", [T, v, i ? o : a]), b.fireWith(y, [T, l]), g && (m.trigger("ajaxComplete", [T, v]), --ce.active || ce.event.trigger("ajaxStop"))) } return T }, getJSON: function (e, t, n) { return ce.get(e, t, n, "json") }, getScript: function (e, t) { return ce.get(e, void 0, t, "script") } }), ce.each(["get", "post"], function (e, i) { ce[i] = function (e, t, n, r) { return v(t) && (r = r || n, n = t, t = void 0), ce.ajax(ce.extend({ url: e, type: i, dataType: r, data: t, success: n }, ce.isPlainObject(e) && e)) } }), ce.ajaxPrefilter(function (e) { var t; for (t in e.headers) "content-type" === t.toLowerCase() && (e.contentType = e.headers[t] || "") }), ce._evalUrl = function (e, t, n) { return ce.ajax({ url: e, type: "GET", dataType: "script", cache: !0, async: !1, global: !1, converters: { "text script": function () { } }, dataFilter: function (e) { ce.globalEval(e, t, n) } }) }, ce.fn.extend({ wrapAll: function (e) { var t; return this[0] && (v(e) && (e = e.call(this[0])), t = ce(e, this[0].ownerDocument).eq(0).clone(!0), this[0].parentNode && t.insertBefore(this[0]), t.map(function () { var e = this; while (e.firstElementChild) e = e.firstElementChild; return e }).append(this)), this }, wrapInner: function (n) { return v(n) ? this.each(function (e) { ce(this).wrapInner(n.call(this, e)) }) : this.each(function () { var e = ce(this), t = e.contents(); t.length ? t.wrapAll(n) : e.append(n) }) }, wrap: function (t) { var n = v(t); return this.each(function (e) { ce(this).wrapAll(n ? t.call(this, e) : t) }) }, unwrap: function (e) { return this.parent(e).not("body").each(function () { ce(this).replaceWith(this.childNodes) }), this } }), ce.expr.pseudos.hidden = function (e) { return !ce.expr.pseudos.visible(e) }, ce.expr.pseudos.visible = function (e) { return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length) }, ce.ajaxSettings.xhr = function () { try { return new ie.XMLHttpRequest } catch (e) { } }; var Yt = { 0: 200, 1223: 204 }, Qt = ce.ajaxSettings.xhr(); le.cors = !!Qt && "withCredentials" in Qt, le.ajax = Qt = !!Qt, ce.ajaxTransport(function (i) { var o, a; if (le.cors || Qt && !i.crossDomain) return { send: function (e, t) { var n, r = i.xhr(); if (r.open(i.type, i.url, i.async, i.username, i.password), i.xhrFields) for (n in i.xhrFields) r[n] = i.xhrFields[n]; for (n in i.mimeType && r.overrideMimeType && r.overrideMimeType(i.mimeType), i.crossDomain || e["X-Requested-With"] || (e["X-Requested-With"] = "XMLHttpRequest"), e) r.setRequestHeader(n, e[n]); o = function (e) { return function () { o && (o = a = r.onload = r.onerror = r.onabort = r.ontimeout = r.onreadystatechange = null, "abort" === e ? r.abort() : "error" === e ? "number" != typeof r.status ? t(0, "error") : t(r.status, r.statusText) : t(Yt[r.status] || r.status, r.statusText, "text" !== (r.responseType || "text") || "string" != typeof r.responseText ? { binary: r.response } : { text: r.responseText }, r.getAllResponseHeaders())) } }, r.onload = o(), a = r.onerror = r.ontimeout = o("error"), void 0 !== r.onabort ? r.onabort = a : r.onreadystatechange = function () { 4 === r.readyState && ie.setTimeout(function () { o && a() }) }, o = o("abort"); try { r.send(i.hasContent && i.data || null) } catch (e) { if (o) throw e } }, abort: function () { o && o() } } }), ce.ajaxPrefilter(function (e) { e.crossDomain && (e.contents.script = !1) }), ce.ajaxSetup({ accepts: { script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript" }, contents: { script: /\b(?:java|ecma)script\b/ }, converters: { "text script": function (e) { return ce.globalEval(e), e } } }), ce.ajaxPrefilter("script", function (e) { void 0 === e.cache && (e.cache = !1), e.crossDomain && (e.type = "GET") }), ce.ajaxTransport("script", function (n) { var r, i; if (n.crossDomain || n.scriptAttrs) return { send: function (e, t) { r = ce("<script>").attr(n.scriptAttrs || {}).prop({ charset: n.scriptCharset, src: n.url }).on("load error", i = function (e) { r.remove(), i = null, e && t("error" === e.type ? 404 : 200, e.type) }), C.head.appendChild(r[0]) }, abort: function () { i && i() } } }); var Jt, Kt = [], Zt = /(=)\?(?=&|$)|\?\?/; ce.ajaxSetup({ jsonp: "callback", jsonpCallback: function () { var e = Kt.pop() || ce.expando + "_" + jt.guid++; return this[e] = !0, e } }), ce.ajaxPrefilter("json jsonp", function (e, t, n) { var r, i, o, a = !1 !== e.jsonp && (Zt.test(e.url) ? "url" : "string" == typeof e.data && 0 === (e.contentType || "").indexOf("application/x-www-form-urlencoded") && Zt.test(e.data) && "data"); if (a || "jsonp" === e.dataTypes[0]) return r = e.jsonpCallback = v(e.jsonpCallback) ? e.jsonpCallback() : e.jsonpCallback, a ? e[a] = e[a].replace(Zt, "$1" + r) : !1 !== e.jsonp && (e.url += (At.test(e.url) ? "&" : "?") + e.jsonp + "=" + r), e.converters["script json"] = function () { return o || ce.error(r + " was not called"), o[0] }, e.dataTypes[0] = "json", i = ie[r], ie[r] = function () { o = arguments }, n.always(function () { void 0 === i ? ce(ie).removeProp(r) : ie[r] = i, e[r] && (e.jsonpCallback = t.jsonpCallback, Kt.push(r)), o && v(i) && i(o[0]), o = i = void 0 }), "script" }), le.createHTMLDocument = ((Jt = C.implementation.createHTMLDocument("").body).innerHTML = "<form></form><form></form>", 2 === Jt.childNodes.length), ce.parseHTML = function (e, t, n) { return "string" != typeof e ? [] : ("boolean" == typeof t && (n = t, t = !1), t || (le.createHTMLDocument ? ((r = (t = C.implementation.createHTMLDocument("")).createElement("base")).href = C.location.href, t.head.appendChild(r)) : t = C), o = !n && [], (i = w.exec(e)) ? [t.createElement(i[1])] : (i = Ae([e], t, o), o && o.length && ce(o).remove(), ce.merge([], i.childNodes))); var r, i, o }, ce.fn.load = function (e, t, n) { var r, i, o, a = this, s = e.indexOf(" "); return -1 < s && (r = Tt(e.slice(s)), e = e.slice(0, s)), v(t) ? (n = t, t = void 0) : t && "object" == typeof t && (i = "POST"), 0 < a.length && ce.ajax({ url: e, type: i || "GET", dataType: "html", data: t }).done(function (e) { o = arguments, a.html(r ? ce("<div>").append(ce.parseHTML(e)).find(r) : e) }).always(n && function (e, t) { a.each(function () { n.apply(this, o || [e.responseText, t, e]) }) }), this }, ce.expr.pseudos.animated = function (t) { return ce.grep(ce.timers, function (e) { return t === e.elem }).length }, ce.offset = { setOffset: function (e, t, n) { var r, i, o, a, s, u, l = ce.css(e, "position"), c = ce(e), f = {}; "static" === l && (e.style.position = "relative"), s = c.offset(), o = ce.css(e, "top"), u = ce.css(e, "left"), ("absolute" === l || "fixed" === l) && -1 < (o + u).indexOf("auto") ? (a = (r = c.position()).top, i = r.left) : (a = parseFloat(o) || 0, i = parseFloat(u) || 0), v(t) && (t = t.call(e, n, ce.extend({}, s))), null != t.top && (f.top = t.top - s.top + a), null != t.left && (f.left = t.left - s.left + i), "using" in t ? t.using.call(e, f) : c.css(f) } }, ce.fn.extend({ offset: function (t) { if (arguments.length) return void 0 === t ? this : this.each(function (e) { ce.offset.setOffset(this, t, e) }); var e, n, r = this[0]; return r ? r.getClientRects().length ? (e = r.getBoundingClientRect(), n = r.ownerDocument.defaultView, { top: e.top + n.pageYOffset, left: e.left + n.pageXOffset }) : { top: 0, left: 0 } : void 0 }, position: function () { if (this[0]) { var e, t, n, r = this[0], i = { top: 0, left: 0 }; if ("fixed" === ce.css(r, "position")) t = r.getBoundingClientRect(); else { t = this.offset(), n = r.ownerDocument, e = r.offsetParent || n.documentElement; while (e && (e === n.body || e === n.documentElement) && "static" === ce.css(e, "position")) e = e.parentNode; e && e !== r && 1 === e.nodeType && ((i = ce(e).offset()).top += ce.css(e, "borderTopWidth", !0), i.left += ce.css(e, "borderLeftWidth", !0)) } return { top: t.top - i.top - ce.css(r, "marginTop", !0), left: t.left - i.left - ce.css(r, "marginLeft", !0) } } }, offsetParent: function () { return this.map(function () { var e = this.offsetParent; while (e && "static" === ce.css(e, "position")) e = e.offsetParent; return e || J }) } }), ce.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function (t, i) { var o = "pageYOffset" === i; ce.fn[t] = function (e) { return R(this, function (e, t, n) { var r; if (y(e) ? r = e : 9 === e.nodeType && (r = e.defaultView), void 0 === n) return r ? r[i] : e[t]; r ? r.scrollTo(o ? r.pageXOffset : n, o ? n : r.pageYOffset) : e[t] = n }, t, e, arguments.length) } }), ce.each(["top", "left"], function (e, n) { ce.cssHooks[n] = Ye(le.pixelPosition, function (e, t) { if (t) return t = Ge(e, n), _e.test(t) ? ce(e).position()[n] + "px" : t }) }), ce.each({ Height: "height", Width: "width" }, function (a, s) { ce.each({ padding: "inner" + a, content: s, "": "outer" + a }, function (r, o) { ce.fn[o] = function (e, t) { var n = arguments.length && (r || "boolean" != typeof e), i = r || (!0 === e || !0 === t ? "margin" : "border"); return R(this, function (e, t, n) { var r; return y(e) ? 0 === o.indexOf("outer") ? e["inner" + a] : e.document.documentElement["client" + a] : 9 === e.nodeType ? (r = e.documentElement, Math.max(e.body["scroll" + a], r["scroll" + a], e.body["offset" + a], r["offset" + a], r["client" + a])) : void 0 === n ? ce.css(e, t, i) : ce.style(e, t, n, i) }, s, n ? e : void 0, n) } }) }), ce.each(["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"], function (e, t) { ce.fn[t] = function (e) { return this.on(t, e) } }), ce.fn.extend({ bind: function (e, t, n) { return this.on(e, null, t, n) }, unbind: function (e, t) { return this.off(e, null, t) }, delegate: function (e, t, n, r) { return this.on(t, e, n, r) }, undelegate: function (e, t, n) { return 1 === arguments.length ? this.off(e, "**") : this.off(t, e || "**", n) }, hover: function (e, t) { return this.mouseenter(e).mouseleave(t || e) } }), ce.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "), function (e, n) { ce.fn[n] = function (e, t) { return 0 < arguments.length ? this.on(n, null, e, t) : this.trigger(n) } }); var en = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g; ce.proxy = function (e, t) { var n, r, i; if ("string" == typeof t && (n = e[t], t = e, e = n), v(e)) return r = ae.call(arguments, 2), (i = function () { return e.apply(t || this, r.concat(ae.call(arguments))) }).guid = e.guid = e.guid || ce.guid++, i }, ce.holdReady = function (e) { e ? ce.readyWait++ : ce.ready(!0) }, ce.isArray = Array.isArray, ce.parseJSON = JSON.parse, ce.nodeName = fe, ce.isFunction = v, ce.isWindow = y, ce.camelCase = F, ce.type = x, ce.now = Date.now, ce.isNumeric = function (e) { var t = ce.type(e); return ("number" === t || "string" === t) && !isNaN(e - parseFloat(e)) }, ce.trim = function (e) { return null == e ? "" : (e + "").replace(en, "$1") }, "function" == typeof define && define.amd && define("jquery", [], function () { return ce }); var tn = ie.jQuery, nn = ie.$; return ce.noConflict = function (e) { return ie.$ === ce && (ie.$ = nn), e && ie.jQuery === ce && (ie.jQuery = tn), ce }, "undefined" == typeof e && (ie.jQuery = ie.$ = ce), ce });
    }

    (function () {

        var EXIT_WINDOW_TIME = 10000;
        var HISTORY_KEY = '__exitIntent';
        var STORAGE_KEY = 'exitintentPopupShown';
        var POPUP_VARIANT = 'LSSPopupVariant';
        const sourceUrl = 'https://beta.asianpaints.com/content/dam/apcolourcatalogue/asset/ap-revamp/target-assets/cc/Beta_Trending_Shades_In_Your_City_V2.json';

        var matchedKey;
        var cityMatchPromise = Promise.resolve();

        // Add ?lssdebug=1 to the URL to bypass the "already shown" flag / time window and see an on-screen event log (for devices without a console)
        var LSS_DEBUG = /[?&]lssdebug=1/.test(location.search);
        function dbg(msg) {
            if (!LSS_DEBUG) return;
            console.log('[LSS] ' + msg);
            var render = function () {
                var box = document.getElementById('lss-debug');
                if (!box) {
                    box = document.createElement('div');
                    box.id = 'lss-debug';
                    box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;max-height:35vh;overflow:auto;background:rgba(0,0,0,.85);color:#0f0;font:11px/1.3 monospace;padding:4px;z-index:2147483647;pointer-events:none';
                    document.body.appendChild(box);
                }
                box.appendChild(document.createElement('div')).textContent = Math.round(performance.now()) + 'ms ' + msg;
            };
            if (document.body) render(); else document.addEventListener('DOMContentLoaded', render);
        }

        function hasSeenPopup() {
            if (LSS_DEBUG) return false;
            try { return localStorage.getItem(STORAGE_KEY) === 'true'; } catch (e) { return false; } // storage blocked
        }

        function setPopupVariantInCookie() {
            try { localStorage.setItem(POPUP_VARIANT, matchedKey ? 'LSSLocationEnabled' : 'LSSLocationDisabled'); } catch (e) { /* storage blocked */ }
        }

        function showExitIntent(leftAt) {
            if (hasSeenPopup()) { dbg('showExitIntent: blocked, already shown (localStorage ' + STORAGE_KEY + ')'); return false; }
            if (leftAt === undefined) leftAt = performance.now();
            if (leftAt > EXIT_WINDOW_TIME && !LSS_DEBUG) { dbg('showExitIntent: blocked, ' + Math.round(leftAt) + 'ms > ' + EXIT_WINDOW_TIME + 'ms window'); return false; }
            dbg('showExitIntent: showing popup');
            checkPageForExitIntent();
            try { localStorage.setItem(STORAGE_KEY, 'true'); } catch (e) { /* storage blocked */ }
            return true;
        }

        function checkPageForExitIntent() {
            if ($('.root.responsivegrid').length) {
                generateExitIntentContentforAEM();
            }
            else {
                generateExitIntentContentforEDS();
            }
        }

        function generateExitIntentContentforAEM() {
            $('.ccforms #exitPopupmodal').css({ 'z-index': 1054 });
            (function () {

                var CONFIG = {
                    eyebrow: 'Leaving so soon?',
                    title: 'Discover Trending Shades',
                    locationLabel: 'Not your city?',
                    locationLinkText: 'Use my location',
                    formHeading: 'Save these shades for your next painting project.',
                    locationSubmitText: 'Download Shades',
                    bannerSubmitText: 'Book an appointment',
                    bannerDesktopImage:
                        'https://beta.asianpaints.com/eds/forms/media_13bb91c46dc5b3581db7caac290a06405c2a8484c.png?width=750&format=png&optimize=medium',

                    bannerMobileImage:
                        'https://beta.asianpaints.com/eds/forms/media_171cc8b06174cf2b3506ccd8074fc9dd169928f30.png?width=750&format=png&optimize=medium',

                    locationButtonIcon:
                        'https://beta.asianpaints.com/eds/icons/down_black.svg',

                    bannerButtonIcon:
                        'https://beta.asianpaints.com/eds/icons/arrow-black.webp',

                };

                var SOURCE_SELECTOR = '#exitPopupmodal.exit-intent-aem';

                var currentTeardown = null;

                function applyStyles(el, styles) {
                    Object.assign(el.style, styles);
                }

                function restoreStyle(el, prevStyleAttr) {
                    if (prevStyleAttr === null || prevStyleAttr === undefined) el.removeAttribute('style');
                    else el.setAttribute('style', prevStyleAttr);
                }

                function applyStylesTracked(el, styles, remember) {
                    var prev = el.getAttribute('style');
                    applyStyles(el, styles);
                    remember(function () { restoreStyle(el, prev); });
                }

                function isMobileViewport() {
                    return window.matchMedia('(max-width: 991px)').matches;
                }

                function extractCallUsInfo(modal) {
                    var wrap = modal.querySelector('.exit-popup-call-us--wraper');
                    if (!wrap) return null;

                    var link = wrap.querySelector('a[href^="tel:"]');
                    var href = '#';
                    var phone = '';
                    if (link) {
                        href = link.getAttribute('href');
                        var numEl = link.querySelector('.mob-num');
                        phone = (numEl ? numEl.textContent : href.replace('tel:', '')).trim();
                    }

                    var textOnly = wrap.cloneNode(true);
                    var innerLink = textOnly.querySelector('a');
                    if (innerLink) innerLink.remove();
                    var text = textOnly.textContent.replace(/\s+/g, ' ').trim();

                    return { text: text, phone: phone, href: href };
                }

                function buildShadeCard(shade, mobile) {
                    var card = document.createElement('div');

                    var swatch = document.createElement('div');
                    swatch.classList.add('shade-card-swatch');
                    card.classList.add('shade-card')
                    card.setAttribute('data-attr-city', '')
                    card.setAttribute('data-attr-shade-code', '')
                    card.setAttribute('data-attr-shade-name', '')
                    card.setAttribute('data-attr-shade-rank', '')
                    card.setAttribute('data-attr-shade-hex', '')
                    card.setAttribute('data-attr-swatch-image', '')
                    applyStyles(swatch, {
                        width: mobile ? '55px' : '78px',
                        height: mobile ? '55px' : '78px',
                        borderTopRightRadius: '10px',
                        background: shade.hex || '#ccc',
                    });

                    var nameWrap = document.createElement('div');
                    nameWrap.classList.add('shade-card-name');
                    applyStyles(nameWrap, {
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        marginTop: '10px',
                    });

                    var name = document.createElement('span');
                    name.classList.add('shade-name');
                    name.textContent = shade.name || '';
                    applyStyles(name, {
                        fontSize: '12px', lineHeight: '13.2px', fontWeight: '500', color: '#75787B',
                    });

                    var code = document.createElement('span');
                    code.classList.add('shade-code');
                    code.textContent = shade.code || '';
                    applyStyles(code, {
                        fontSize: '12px', lineHeight: '7.16px', fontWeight: '500', color: '#75787B',
                    });

                    nameWrap.append(name, code);
                    card.append(swatch, nameWrap);
                    return card;
                }

                function buildHero() {
                    var mobile = isMobileViewport();

                    var wrapper = document.createElement('div');
                    applyStyles(wrapper, {
                        padding: mobile ? '15px 8px 6px' : '50px 33px 29px',
                        backgroundImage: mobile ? 'url("https://beta.asianpaints.com/content/dam/leave-soon/lll_mob.png")' : 'url("https://beta.asianpaints.com/content/dam/leave-soon/lll_Des.png")',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: mobile ? '84% 3%' : '35% 100%',
                        backgroundSize: mobile ? '95px auto' : '257px auto',
                        backgroundColor: '#FDF3E4',
                        borderTopRightRadius: '10px',
                        borderTopLeftRadius: '10px'
                    });

                    var hero = document.createElement('div');
                    hero.classList.add('leave-soon-hero')
                    applyStyles(hero, { display: mobile ? 'block' : 'flex' });

                    var pin = document.createElement('span');

                    applyStyles(pin, {
                        display: 'inline-block',
                        width: '10px',
                        height: '10px',
                        marginLeft: '4px',
                        verticalAlign: 'middle',
                        backgroundImage:
                            'url("https://beta.asianpaints.com/eds/icons/location-02.svg")',
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                    });

                    var content = document.createElement('div');
                    content.classList.add('leave-soon-hero-content')
                    if (!mobile) applyStyles(content, { flex: '1 1 auto', minWidth: '0' });

                    var eyebrow = document.createElement('p');
                    eyebrow.textContent = CONFIG.eyebrow;
                    applyStyles(eyebrow, {
                        color: '#1E1A13',
                        fontSize: mobile ? '16px' : '22px',
                        lineHeight: '24px',
                        margin: '0 0 15px',
                        fontWeight: '500',
                    });

                    var title = document.createElement('h2');
                    title.className = 'leave-soon-title';
                    title.textContent = CONFIG.title;
                    applyStyles(title, {
                        color: '#F3493E',
                        fontSize: mobile ? '16px' : '28px',
                        lineHeight: mobile ? '23px' : '31px',
                        fontWeight: '700',
                        margin: '0',
                    });

                    var locationWrap = document.createElement('div');
                    locationWrap.className = 'leave-soon-location';
                    applyStyles(locationWrap, { marginTop: mobile ? '10px' : '30px' });

                    var locationSpan = document.createElement('span');
                    locationSpan.textContent = CONFIG.locationLabel;
                    applyStyles(locationSpan, {
                        color: '#000000',
                        fontSize: mobile ? '11px' : '12px',
                        lineHeight: '100%',
                        fontWeight: '400',
                        marginRight: '6px',
                    });

                    var locationLink = document.createElement('span');
                    locationLink.textContent = CONFIG.locationLinkText;
                    locationLink.classList.add('precise-location')
                    applyStyles(locationLink, {
                        color: '#000',
                        fontWeight: '700',
                        fontSize: mobile ? '10px' : '12px',
                        lineHeight: '21px',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                    });

                    var pin = document.createElement('span');
                    applyStyles(pin, {
                        display: 'inline-block',
                        width: '10px',
                        height: '10px',
                        marginLeft: '4px',
                        verticalAlign: 'middle',
                        backgroundImage:
                            'url("https://beta.asianpaints.com/eds/icons/location-02.svg")',
                        backgroundRepeat: 'no-repeat',
                    });
                    locationLink.appendChild(pin);

                    locationWrap.append(locationSpan, locationLink);
                    content.append(eyebrow, title, locationWrap);

                    var shadesWrap = document.createElement('div');
                    shadesWrap.classList.add('leave-soon-hero-shades');
                    applyStyles(shadesWrap, {
                        display: 'flex',
                        background: '#fff',
                        padding: '20px',
                        borderRadius: '6px',
                        maxWidth: '490px',
                        width: '100%',
                        gap: mobile ? '9px' : '15px',
                        marginTop: mobile ? '15px' : '0',
                        boxSizing: 'border-box',
                    });

                    hero.append(content, shadesWrap);
                    wrapper.append(hero);

                    [
                        {
                            name: 'Morning glory',
                            code: '765',
                            hex: '#F1ECE2',
                        },
                        {
                            name: 'Sonnet',
                            code: 'L146',
                            hex: '#F1ECE2',
                        },
                        {
                            name: 'Cream pie',
                            code: 'L152',
                            hex: '#F1ECE2',
                        },
                        {
                            name: 'Pebble white',
                            code: 'L136',
                            hex: '#F1ECE2',
                        },
                        {
                            name: 'Raw cotton',
                            code: '8459',
                            hex: '#F1ECE2',
                        }
                    ].forEach(function (shade) {
                        shadesWrap.appendChild(
                            buildShadeCard(shade, mobile)
                        );
                    });
                    return wrapper;
                }

                function buildFormHeading() {
                    var heading = document.createElement('h2');
                    heading.textContent = CONFIG.formHeading;
                    applyStyles(heading, {
                        margin: '0',
                        padding: '16px 0 5px 0',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: isMobileViewport() ? '12px' : '14px',
                        lineHeight: isMobileViewport() ? '16px' : '32px',
                        color: '#252B42',
                    });
                    return heading;
                }

                function buildCallUsLine(callUsInfo) {
                    if (!callUsInfo || !callUsInfo.text) return null;

                    var callUs = document.createElement('p');
                    callUs.textContent = 'Call us for Painting Services';
                    applyStyles(callUs, {
                        color: '#53565A',
                        fontWeight: '600',
                        fontSize: '12px',
                        lineHeight: '20px',
                        marginBottom: '0',
                        paddingTop: '10px',
                        textAlign: 'center',
                        display: 'flex',
                        justifyContent: 'center'
                    });

                    if (!callUsInfo.phone) return callUs;

                    var callLink = document.createElement('a');
                    callLink.href = callUsInfo.href;
                    applyStyles(callLink, {
                        fontWeight: '700',
                        color: '#00A500',
                        fontSize: '12px',
                        lineHeight: '20px',
                        marginLeft: '7px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                        textDecoration: 'none',
                    });

                    var phoneIcon = document.createElement('span');
                    applyStyles(phoneIcon, {
                        display: 'inline-block',
                        width: '14px',
                        height: '14px',
                        backgroundImage: 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" '
                            + 'viewBox="0 0 24 24" fill="%2300A500"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 '
                            + '1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 '
                            + '1 1 0 1.3.2 2.5.6 3.6.1.3.1.7-.2 1l-2.3 2.2z"/></svg>\')',
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                    });

                    callLink.append(phoneIcon, document.createTextNode(callUsInfo.phone));
                    callUs.appendChild(callLink);
                    return callUs;
                }

                function applyFormFieldGrid(modal, remember) {
                    var mobile = isMobileViewport();
                    var wrap = modal.querySelector('.form-group-global__enquire-form--elements-wrap');
                    if (!wrap) return;

                    applyStylesTracked(wrap, {
                        display: 'grid',
                        gridTemplateColumns: mobile ? '1fr' : 'repeat(2, 1fr)',
                        columnGap: mobile ? '0' : '35px',
                        rowGap: mobile ? '12px' : '15px'
                    }, remember);

                    var rowParent = wrap.querySelector('.row-parent');
                    if (!rowParent) return;

                    applyStylesTracked(rowParent, {
                        gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', gap: isMobileViewport() ? '12px' : '35px',
                    }, remember);

                    var phoneWrap = rowParent.querySelector('.phone-number-revamp');
                    var pincodeWrap = rowParent.querySelector('.pincode-revamp');

                    var mobilePrefix = rowParent.querySelector('.MobileNum');

                    if (phoneWrap) {
                        var errorObserver = new MutationObserver(function () {
                            var phoneErrorWrap = phoneWrap.querySelector(
                                '.form-global--error.form-text-input--error'
                            );

                            if (!phoneErrorWrap) return;

                            var mobileErrMessage = phoneErrorWrap.querySelector(
                                '.form-global__field-message'
                            );

                            if (mobileErrMessage) {
                                mobileErrMessage.style.setProperty(
                                    'margin-left',
                                    '0',
                                    'important'
                                );
                            }
                        });

                        errorObserver.observe(phoneWrap, {
                            childList: true,
                            subtree: true,
                            attributes: true,
                            attributeFilter: ['class']
                        });

                        remember(function () {
                            errorObserver.disconnect();
                        });
                    }

                    if (mobilePrefix) {
                        const prevStyle = mobilePrefix.getAttribute('style');

                        mobilePrefix.style.setProperty('display', 'none', 'important');

                        remember(function () {
                            restoreStyle(mobilePrefix, prevStyle);
                        });
                    }

                    var mobileField = rowParent.querySelector('.mobile_num_revamp');

                    var phoneLabel = rowParent.querySelector('.phoneNumLabel');

                    if (phoneLabel) {
                        const prevStyle = phoneLabel.getAttribute('style');

                        phoneLabel.style.setProperty('left', '0', 'important');

                        remember(function () {
                            restoreStyle(phoneLabel, prevStyle);
                        });
                    }

                    if (mobileField) {
                        const prevStyle = mobileField.getAttribute('style');

                        mobileField.style.setProperty('flex-basis', '100%', 'important');
                        mobileField.style.setProperty('width', '100%', 'important');

                        remember(function () {
                            restoreStyle(mobileField, prevStyle);
                        });
                    }

                    if (phoneWrap) applyStylesTracked(phoneWrap, { flexBasis: isMobileViewport() ? '48%' : 'unset', flexGrow: '0', flexShrink: '0', flex: isMobileViewport() ? '1' : '1' }, remember);
                    if (pincodeWrap) applyStylesTracked(pincodeWrap, { flexBasis: isMobileViewport() ? '48%' : 'unset', flexGrow: '0', flexShrink: '0', flex: isMobileViewport() ? '1' : '1' }, remember);
                }

                function reorderConsentAndQuestion(modal, remember) {
                    var mobile = isMobileViewport();
                    var questions = modal.querySelector('.disclaimer-questions');

                    if (questions) {


                        var secondQuestionTitle = questions.querySelector(
                            '.disclaimer-ques-two p'
                        );

                        var secondQuestion = questions.querySelector(
                            '.disclaimer-ques-two'
                        );

                        var wrapperFields = secondQuestion && secondQuestion.querySelector(
                            '.wraper-label-fields'
                        );

                        if (wrapperFields) {
                            var prevWrapperStyle = wrapperFields.getAttribute('style');

                            wrapperFields.style.setProperty(
                                'gap',
                                '20px',
                                'important'
                            );

                            remember(function () {
                                restoreStyle(
                                    wrapperFields,
                                    prevWrapperStyle
                                );
                            });
                        }

                        if (secondQuestion) {

                            var prevSecondQuestionStyle =
                                secondQuestion.getAttribute('style');

                            secondQuestion.style.setProperty(
                                'display',
                                'inline-flex',
                                'important'
                            );

                            secondQuestion.style.setProperty(
                                'flex-direction',
                                'row',
                                'important'
                            );

                            secondQuestion.style.setProperty(
                                'justify-content',
                                'unset',
                                'important'
                            );

                            secondQuestion.style.setProperty(
                                'gap',
                                '10px',
                                'important'
                            );
                            secondQuestion.style.setProperty(
                                'padding',
                                '0',
                                'important'
                            );

                            remember(function () {
                                restoreStyle(
                                    secondQuestion,
                                    prevSecondQuestionStyle
                                );
                            });
                        }


                        if (secondQuestionTitle) {
                            secondQuestionTitle.textContent = 'Are you looking for painting service?';
                        }

                        if (secondQuestionTitle) {

                            var prevTitleStyle = secondQuestionTitle.getAttribute('style');

                            secondQuestionTitle.style.setProperty(
                                'font-size',
                                isMobileViewport() ? '11px' : '14px',
                                'important'
                            );

                            secondQuestionTitle.style.setProperty(
                                'line-height',
                                isMobileViewport() ? '24px' : '19px',
                                'important'
                            );

                            secondQuestionTitle.style.setProperty(
                                'font-weight',
                                '600',
                                'important'
                            );

                            remember(function () {
                                restoreStyle(secondQuestionTitle, prevTitleStyle);
                            });

                        }

                        var firstQuestion = questions.querySelector('.disclaimer-ques-one');

                        if (firstQuestion) {

                            var defaultRadio = firstQuestion.querySelector(
                                'input[name="CUSTOM_RADIO_customer_response_one"]'
                            );

                            if (defaultRadio) {
                                defaultRadio.checked = true;
                            }

                            var prevStyle = firstQuestion.getAttribute('style');

                            firstQuestion.style.setProperty(
                                'position',
                                'absolute',
                                'important'
                            );

                            firstQuestion.style.setProperty(
                                'left',
                                '-9999px',
                                'important'
                            );

                            firstQuestion.style.setProperty(
                                'opacity',
                                '0',
                                'important'
                            );

                            firstQuestion.style.setProperty(
                                'pointer-events',
                                'none',
                                'important'
                            );

                            remember(function () {
                                restoreStyle(firstQuestion, prevStyle);
                            });

                        }


                    }

                    var consents = modal.querySelectorAll('.form-whatsapp-consent');

                    if (!consents.length) return;

                    var consent = consents[0];

                    Array.prototype.slice.call(consents, 1).forEach(function (extraConsent) {
                        applyStylesTracked(extraConsent, {
                            display: 'none',
                        }, remember);
                    });
                    if (!consent || !questions || !consent.parentNode || !questions.parentNode) return;

                    var consentMarker = document.createComment('leave-soon-consent-anchor');
                    var questionsMarker = document.createComment('leave-soon-questions-anchor');
                    consent.parentNode.insertBefore(consentMarker, consent);
                    questions.parentNode.insertBefore(questionsMarker, questions);

                    var consentPrevStyle = consent.getAttribute('style');
                    var questionsPrevStyle = questions.getAttribute('style');

                    var row = document.createElement('div');
                    applyStyles(row, {
                        display: 'flex', flexDirection: 'column', gap: isMobileViewport() ? '10px' : '', width: '100%',
                    });
                    applyStyles(consent, { alignSelf: mobile ? 'flex-start' : 'flex-end' });
                    applyStyles(questions, { alignSelf: 'flex-start', width: '100%' });

                    questionsMarker.parentNode.insertBefore(row, questionsMarker);
                    row.append(consent, questions);

                    remember(function () {
                        restoreStyle(consent, consentPrevStyle);
                        restoreStyle(questions, questionsPrevStyle);
                        consentMarker.parentNode.insertBefore(consent, consentMarker);
                        questionsMarker.parentNode.insertBefore(questions, questionsMarker);
                        consentMarker.remove();
                        questionsMarker.remove();
                        row.remove();
                    });
                }

                function buildBannerHero() {
                    var wrapper = document.createElement('div');
                    wrapper.className = 'leave-soon-banner';

                    var picture = document.createElement('picture');

                    var source = document.createElement('source');
                    source.media = '(max-width: 991px)';
                    source.srcset = CONFIG.bannerMobileImage;

                    var img = document.createElement('img');
                    img.src = CONFIG.bannerDesktopImage;
                    img.alt = '';
                    img.loading = 'lazy';

                    img.style.width = '100%';
                    img.style.display = 'block';
                    img.style.borderTopRightRadius = '10px';
                    img.style.borderTopLeftRadius = '10px'

                    picture.append(source, img);
                    wrapper.appendChild(picture);

                    return wrapper;
                }


                function swapSubmitText(modal, newText, iconUrl, remember) {
                    if (!newText) return;
                    var submitBtn = modal.querySelector('.form-revamp-submit');
                    if (!submitBtn) return;

                    var textNode = Array.prototype.filter.call(submitBtn.childNodes, function (node) {
                        return node.nodeType === 3 && node.textContent.trim();
                    })[0];
                    if (!textNode) return;

                    var prevText = textNode.textContent;
                    textNode.textContent = ' ' + newText + ' ';
                    remember(function () { textNode.textContent = prevText; });

                    if (!iconUrl) return;

                    var existingIcon = submitBtn.querySelector('.leave-soon-submit-icon');

                    if (existingIcon) {
                        existingIcon.remove();
                    }

                    var icon = document.createElement('img');

                    icon.className = 'leave-soon-submit-icon';
                    icon.src = iconUrl;
                    icon.alt = '';

                    icon.style.width = '16px';
                    icon.style.height = '16px';
                    icon.style.marginLeft = '8px';
                    icon.style.verticalAlign = 'middle';

                    submitBtn.appendChild(icon);

                    remember(function () {
                        icon.remove();
                    });
                }

                function repositionCloseButton(modal, remember) {
                    var exitPopup = modal.querySelector('.exit-popup');
                    var header = modal.querySelector('.exit-popup-header');
                    var closeBtn = header && header.querySelector('.closeExitPopup');
                    if (!exitPopup || !header || !closeBtn) return;

                    var closeBtnPrevStyle = closeBtn.getAttribute('style');
                    var closeBtnOriginalNext = closeBtn.nextSibling;
                    var headerPrevStyle = header.getAttribute('style');

                    applyStyles(closeBtn, {
                        position: 'absolute', top: '8px', right: '10px', zIndex: '10', margin: '0',
                    });

                    var closeIconStyle = document.createElement('style');

                    closeIconStyle.textContent =
                        '.header-popup-close-icon:before{' +
                        'font-size:16px !important;' +
                        '}';

                    document.head.appendChild(closeIconStyle);

                    remember(function () {
                        closeIconStyle.remove();
                    });
                    exitPopup.insertBefore(closeBtn, exitPopup.firstChild);
                    header.style.display = 'none';

                    remember(function () {
                        restoreStyle(closeBtn, closeBtnPrevStyle);
                        header.insertBefore(closeBtn, closeBtnOriginalNext);
                        restoreStyle(header, headerPrevStyle);
                    });
                }

                window.openLeaveSoonVariant = function (variant) {
                    if (currentTeardown) currentTeardown();

                    var modal = document.querySelector(SOURCE_SELECTOR);
                    if (!modal) {
                        // eslint-disable-next-line no-console
                        console.error('Leave-soon: ' + SOURCE_SELECTOR + ' not found on this page.');
                        return;
                    }

                    var showBanner = variant === 'banner';
                    var undoFns = [];
                    function remember(fn) { if (fn) undoFns.push(fn); }

                    var callUsInfo = extractCallUsInfo(modal);
                    var callUs = modal.querySelector('.exit-popup-call-us');
                    if (callUs) applyStylesTracked(callUs, { display: 'none' }, remember);

                    var heroOrBannerEl;
                    if (showBanner) {
                        heroOrBannerEl = buildBannerHero();
                    } else {
                        var left = modal.querySelector('.exit-popup-left');
                        if (left) applyStylesTracked(left, { display: 'none' }, remember);
                        heroOrBannerEl = buildHero();
                    }

                    var right = modal.querySelector('.exit-popup-right');

                    if (right) {

                        var addedClasses = ['leave-soon-column-wrapper'];
                        if (!showBanner) addedClasses.push('location-view');
                        addedClasses = addedClasses.filter(function (c) {
                            return !right.classList.contains(c);
                        });
                        addedClasses.forEach(function (c) { right.classList.add(c); });
                        remember(function () {
                            addedClasses.forEach(function (c) { right.classList.remove(c); });
                        });

                        var dialog = modal.querySelector('.modal-dialog');

                        if (dialog) {
                            applyStylesTracked(dialog, {
                                maxWidth: isMobileViewport() ? 'none' : '830px',
                                width: isMobileViewport() ? 'auto' : '830px',
                            }, remember);
                        }
                        applyStylesTracked(right, {
                            padding: '0',
                        }, remember);

                        var formAttributes = modal.querySelector('.ccforms.form-attributes');

                        if (formAttributes) {
                            applyStylesTracked(formAttributes, {
                                padding: isMobileViewport() ? '0 13px' : '0 24px 18px 24px',
                            }, remember);
                        }

                        var submitWrap = modal.querySelector(
                            '.form-group-global__enquire-form--elements-submit-wrap.whatsapp-desktop'
                        );

                        if (submitWrap) {
                            applyStylesTracked(submitWrap, {
                                marginTop: '0'
                            }, remember);
                        }

                        var formStep = modal.querySelector('.custom-enquire-form-step-1');

                        var ctaWrapper = modal.querySelector('.ctaComp.baseBtn');

                        if (ctaWrapper && !isMobileViewport()) {
                            applyStylesTracked(ctaWrapper, {
                                width: '50%',
                                margin: isMobileViewport() ? '0 auto' : '20px auto 0',
                            }, remember);
                        }

                        var submitBtn = modal.querySelector('.ctaComp.baseBtn .form-revamp-submit');

                        if (submitBtn) {

                            applyStylesTracked(submitBtn, {
                                height: '44px',
                                background:
                                    'linear-gradient(180deg, #f5c842 0%, #f0a830 100%)',
                            }, remember);

                            var updateButtonState = function () {

                                if (submitBtn.classList.contains('disabled-btn')) {

                                    submitBtn.style.setProperty(
                                        'background',
                                        '#dddddd',
                                        'important'
                                    );

                                } else {

                                    submitBtn.style.setProperty(
                                        'background',
                                        'linear-gradient(180deg, #f5c842 0%, #f0a830 100%)',
                                        'important'
                                    );

                                }
                            };

                            updateButtonState();

                            var buttonObserver = new MutationObserver(
                                updateButtonState
                            );

                            buttonObserver.observe(submitBtn, {
                                attributes: true,
                                attributeFilter: ['class']
                            });

                            remember(function () {
                                buttonObserver.disconnect();
                            });
                        }

                        if (formStep) {
                            applyStylesTracked(formStep, {
                                maxWidth: '100%',
                                width: '100%',
                            }, remember);
                        }


                        applyStylesTracked(right, { flex: '1 1 100%', width: '100%' }, remember);

                        if (heroOrBannerEl) {
                            right.insertBefore(heroOrBannerEl, right.firstChild);

                            remember(function () {
                                heroOrBannerEl.remove();
                            });
                        }

                        var successPanel = modal.querySelector('.exitPopup-success');
                        var errorPanel = modal.querySelector('.exitPopup-error');

                        var updateLeaveSoonVisibility = function () {

                            var thankYouVisible =
                                successPanel && !successPanel.classList.contains('d-none');

                            var errorVisible =
                                errorPanel && !errorPanel.classList.contains('d-none');

                            if (thankYouVisible || errorVisible) {

                                if (heroOrBannerEl) {
                                    heroOrBannerEl.style.display = 'none';
                                }

                                if (callUsLineEl) {
                                    callUsLineEl.style.display = 'none';
                                }

                                if (dialog) {
                                    dialog.style.maxWidth = '';
                                    dialog.style.width = '';
                                }

                                if (right) right.style.padding = '';

                                if (headingEl) {
                                    headingEl.style.display = 'none';
                                }

                            } else {

                                if (heroOrBannerEl) {
                                    heroOrBannerEl.style.display = '';
                                }

                                if (headingEl) {
                                    headingEl.style.display = '';
                                }

                                if (callUsLineEl) {
                                    callUsLineEl.style.display = 'flex';
                                }

                                if (dialog) {
                                    dialog.style.maxWidth = isMobileViewport() ? 'none' : '830px';
                                    dialog.style.width = isMobileViewport() ? 'auto' : '830px';
                                }

                                if (right) right.style.padding = '0';
                            }
                        };

                        var headingEl = buildFormHeading();

                        right.insertBefore(
                            headingEl,
                            heroOrBannerEl ? heroOrBannerEl.nextSibling : right.firstChild
                        );

                        remember(function () {
                            headingEl.remove();
                        });

                        var callUsLineEl = buildCallUsLine(callUsInfo);

                        if (callUsLineEl && formAttributes) {

                            formAttributes.appendChild(callUsLineEl);

                            remember(function () {
                                callUsLineEl.remove();
                            });

                        }

                        var successObserver = new MutationObserver(
                            updateLeaveSoonVisibility
                        );

                        if (successPanel) {
                            successObserver.observe(successPanel, {
                                attributes: true,
                                attributeFilter: ['class']
                            });
                        }

                        if (errorPanel) {
                            successObserver.observe(errorPanel, {
                                attributes: true,
                                attributeFilter: ['class']
                            });
                        }

                        updateLeaveSoonVisibility();

                        remember(function () {
                            successObserver.disconnect();
                        });

                    }

                    repositionCloseButton(modal, remember);
                    applyFormFieldGrid(modal, remember);
                    reorderConsentAndQuestion(modal, remember);

                    var nameField = modal.querySelector('#enquire-name');
                    var emailField = modal.querySelector('#enquire-email');
                    var mobileField = modal.querySelector('#enquire-mobile');
                    var pincodeField = modal.querySelector('#enquire-pincode');

                    if (nameField) {
                        var prevPlaceholder = nameField.getAttribute('placeholder');

                        nameField.setAttribute(
                            'placeholder',
                            'Enter your name'
                        );

                        remember(function () {
                            nameField.setAttribute(
                                'placeholder',
                                prevPlaceholder
                            );
                        });
                    }

                    if (emailField) {
                        var prevPlaceholder = emailField.getAttribute('placeholder');

                        emailField.setAttribute(
                            'placeholder',
                            'Enter your email'
                        );

                        remember(function () {
                            emailField.setAttribute(
                                'placeholder',
                                prevPlaceholder
                            );
                        });
                    }

                    if (mobileField) {
                        var prevPlaceholder = mobileField.getAttribute('placeholder');

                        mobileField.setAttribute(
                            'placeholder',
                            'Enter mobile number'
                        );

                        remember(function () {
                            mobileField.setAttribute(
                                'placeholder',
                                prevPlaceholder
                            );
                        });
                    }

                    if (pincodeField) {
                        var prevPlaceholder = pincodeField.getAttribute('placeholder');

                        pincodeField.setAttribute(
                            'placeholder',
                            'Pincode'
                        );

                        remember(function () {
                            pincodeField.setAttribute(
                                'placeholder',
                                prevPlaceholder
                            );
                        });
                    }

                    var revisedDisclaimer = modal.querySelector('.revisedDisclaimer');

                    if (revisedDisclaimer) {

                        var prevContent = revisedDisclaimer.innerHTML;

                        revisedDisclaimer.innerHTML =
                            'By proceeding, you are authorizing Asian Paints and its suggested contractors to get in touch with you through calls, sms, or e-mail.';



                        var prevStyle = revisedDisclaimer.getAttribute('style');

                        revisedDisclaimer.style.setProperty(
                            'font-size',
                            '12px',
                            'important'
                        );

                        revisedDisclaimer.style.setProperty(
                            'line-height',
                            '18px',
                            'important'
                        );
                        revisedDisclaimer.style.setProperty(
                            'letter-spacing',
                            '0%',
                        );
                        revisedDisclaimer.style.setProperty(
                            'color',
                            '#8C8E90',
                            'important'
                        );

                        remember(function () {

                            revisedDisclaimer.innerHTML = prevContent;
                            restoreStyle(revisedDisclaimer, prevStyle);

                        });
                    }


                    var customLabelText = modal.querySelector(
                        '.focus-visible-auto-imp.form-global__custom-label-text'
                    );

                    if (customLabelText) {
                        var prevText = customLabelText.textContent;

                        customLabelText.textContent = 'Get updates on WhatsApp';

                        remember(function () {
                            customLabelText.textContent = prevText;
                        });
                    }

                    var labelHideStyle = document.createElement('style');

                    labelHideStyle.textContent =
                        '#exitPopupmodal .form-text-input__label{' +
                        'display:none !important;' +
                        '}';

                    document.head.appendChild(labelHideStyle);

                    remember(function () {
                        labelHideStyle.remove();
                    });
                    var fieldMarginStyle = document.createElement('style');

                    fieldMarginStyle.textContent =
                        '#exitPopupmodal .form-text-input{' +
                        'margin: 0 !important;' +
                        '}';

                    document.head.appendChild(fieldMarginStyle);

                    remember(function () {
                        fieldMarginStyle.remove();
                    });
                    swapSubmitText(
                        modal,
                        showBanner
                            ? CONFIG.bannerSubmitText
                            : CONFIG.locationSubmitText,
                        showBanner
                            ? CONFIG.bannerButtonIcon
                            : CONFIG.locationButtonIcon,
                        remember
                    );


                    if (!modal.querySelector('.disclaimer-questions')) {
                        // eslint-disable-next-line no-console
                        console.info('Leave-soon: no .disclaimer-questions in the source modal — the renovation/'
                            + 'painter-hired question is likely disabled in this exit-popup component\'s authored '
                            + 'properties on this page, not something this script can add back.');
                    }

                    var observer = null;
                    function teardown() {
                        console.log('TEARDOWN CALLED');
                        if (currentTeardown !== teardown) return;
                        currentTeardown = null;
                        if (observer) observer.disconnect();
                        undoFns.reverse().forEach(function (fn) {
                            try { fn(); } catch (e) {
                                // eslint-disable-next-line no-console
                                console.error('Leave-soon: error while reverting a change', e);
                            }
                        });
                        // eslint-disable-next-line no-console
                        console.log('Leave-soon: reverted modal to its original state');
                    }

                    if (undoFns.length) {
                        function isModalClosed() {
                            console.log(
                                'LeaveSoon check',
                                modal.className,
                                modal.style.display,
                                modal.getAttribute('aria-hidden')
                            );

                            return modal.style.display === 'none'
                                || modal.getAttribute('aria-hidden') === 'true';
                        }

                        var observer = new MutationObserver(function () {
                            if (isModalClosed()) {
                                teardown();
                            }
                        });

                        observer.observe(modal, {
                            attributes: true,
                            attributeFilter: ['class', 'style', 'aria-hidden']
                        });
                        currentTeardown = teardown;
                        console.log('CURRENT TEARDOWN REGISTERED');
                        $(document)
                            .off('click.leaveSoonCleanup')
                            .on(
                                'click.leaveSoonCleanup',
                                '.closeExitPopup, .close_btn',
                                function () {
                                    console.log('CLOSE CLICKED');
                                    if (currentTeardown) {
                                        currentTeardown();
                                    }
                                }
                            );
                    }

                    if (typeof modalHandler !== 'undefined' && typeof modalHandler.showModal === 'function'
                        && typeof $ !== 'undefined') {
                        modalHandler.showModal($(modal));
                    } else {
                        modal.style.display = 'block';
                        modal.classList.add('in');
                    }

                    // eslint-disable-next-line no-console
                    console.log('Leave-soon variant opened (' + (showBanner ? 'banner' : 'location') + ')');
                };
            })();

            cityMatchPromise = fetch(sourceUrl).then(r => r.json()).then(data => {
                const city = '${profile.geolocation.city default=""}'.toLowerCase().trim();

                matchedKey = Object.keys(data).find(
                    key => key.toLowerCase().trim() === city
                );

                if (matchedKey) {
                    openLeaveSoonVariant();
                    console.log('matchedKey', matchedKey);
                    updateSwatchesBasisCityData();
                }
                else {
                    openLeaveSoonVariant('banner');
                }
            });
        }

        function generateExitIntentContentforEDS() {
            cityMatchPromise = fetch(sourceUrl).then(r => r.json()).then(data => {
                const city = '${profile.geolocation.city default=""}'.toLowerCase().trim();

                matchedKey = Object.keys(data).find(
                    key => key.toLowerCase().trim() === city
                );

                if (matchedKey) {
                    openLeaveSoonVariant('location');
                    console.log('matchedKey', matchedKey);
                    updateSwatchesBasisCityData();
                }
                else {
                    openLeaveSoonVariant('banner');
                }
            });
        }

        function updateSwatchesBasisCityData() {
            // <---- Geolocation logic Starts ---->

            let applyCityShades = null;

            showSwatchesBasisCity();

            function showSwatchesBasisCity() {
                let geoCitySwatches = `
    <style>
        .complete-look-trending {
            position: relative;
        }
    </style>`;

                $('body').append(geoCitySwatches);

                (function () {
                    var sourceUrl = 'https://beta.asianpaints.com/content/dam/apcolourcatalogue/asset/ap-revamp/target-assets/cc/Beta_Trending_Shades_In_Your_City_V2.json';

                    function normalizeCity(city) {
                        return (city || '').toLowerCase().trim().replace(/\s+/g, ' ');
                    }

                    function toTitleCase(text) {
                        return (text || '').toLowerCase().replace(/\b\w/g, function (c) {
                            return c.toUpperCase();
                        });
                    }

                    function findCityKey(data, city) {
                        for (var key in data) {
                            if (Object.prototype.hasOwnProperty.call(data, key) && normalizeCity(key) === city) {
                                return key;
                            }
                        }
                        return null;
                    }

                    function updateTrending(cityName, shades) {
                        var $trending = $('.leave-soon-hero');
                        var $swatches = $trending.find('.leave-soon-hero-shades .shade-card');

                        if (!$swatches.length || !shades || shades.length < $swatches.length) {
                            return;
                        }

                        $trending.find('.leave-soon-title').text('Discover Trending Shades in ' + cityName);
                        $trending.find('.leave-soon-title').attr('data-attr-city', cityName || '');

                        $swatches.each(function (index) {
                            var shade = shades[index];
                            var $swatch = $(this);

                            $swatch.find('.shade-card-swatch').css('background-color', escapeHtml(shade.hexCode) || '');
                            $swatch.find('.shade-name').text(toTitleCase(shade.shadeName));
                            $swatch.find('.shade-code').text(shade.shadeCode || '');

                            $swatch.attr('data-attr-city', cityName || '');
                            $swatch.attr('data-attr-shade-code', shade.shadeCode || '');
                            $swatch.attr('data-attr-shade-name', shade.shadeName || '');
                            $swatch.attr('data-attr-shade-rank', shade.shadeRank || '');
                            $swatch.attr('data-attr-shade-hex', shade.hexCode || '');
                            $swatch.attr('data-attr-swatch-image', shade.swatchImage || '');
                        });
                    }

                    function escapeHtml(value) {
                        return String(value == null ? '' : value)
                            .replace(/&/g, '&amp;')
                            .replace(/</g, '&lt;')
                            .replace(/>/g, '&gt;')
                            .replace(/"/g, '&quot;')
                            .replace(/'/g, '&#39;');
                    }

                    function waitForComponent(callback) {
                        var elapsed = 0;
                        var timer = setInterval(function () {
                            if ($('.leave-soon-hero .shade-card').length) {
                                clearInterval(timer);
                                callback();
                            } else if ((elapsed += 200) >= 10000) {
                                clearInterval(timer);
                            }
                        }, 200);
                    }

                    var cityDataPromise = null;
                    function getCityData() {
                        if (!cityDataPromise) {
                            cityDataPromise = fetch(sourceUrl)
                                .then(function (response) {
                                    return response.text();
                                })
                                .then(function (text) {
                                    return JSON.parse(text.replace(/^\uFEFF/, ''));
                                });
                        }
                        return cityDataPromise;
                    }

                    function applyCity(city) {
                        var normalizedCity = normalizeCity(city);
                        if (!normalizedCity) {
                            return Promise.resolve(false);
                        }

                        return getCityData()
                            .then(function (data) {
                                var cityKey = findCityKey(data, normalizedCity);

                                if (!cityKey) {
                                    console.log('Trending shades: city not found in JSON, swatches not updated:', city);
                                    return false;
                                }

                                return new Promise(function (resolve) {
                                    waitForComponent(function () {
                                        updateTrending(cityKey, data[cityKey]);
                                        resolve(true);
                                    });
                                });
                            })
                            .catch(function (error) {
                                console.error('Trending shades: failed to load city data', error);
                                return false;
                            });
                    }

                    applyCityShades = applyCity;

                    applyCity('${profile.geolocation.city default=""}');
                })();
            }

            $('.precise-location').on('click', function (e) {
                e.preventDefault();

                let renderedCityfromTarget = $('.leave-soon-hero .leave-soon-title').text() || '';

                if (window._satellite && typeof _satellite.track === 'function') {
                    _satellite.track("custom_cta_click", {
                        cta_: "Use precise location",
                        parentTitle: renderedCityfromTarget,
                        location: "initialLocation"
                    });
                }
                if ($('.root.responsivegrid').length) {
                    var dl = ccAnalytics.getAdobeBasePayload ? ccAnalytics.getAdobeBasePayload() : apDataLayer();
                }
                else {
                    var dl = getAdobeBasePayload ? getAdobeBasePayload() : apDataLayer();
                }
                dl.event = "custom_cta_click";
                dl.eventInfo.cta = "Use precise location";
                dl.eventInfo.parentTitle = renderedCityfromTarget;
                dl.eventInfo.target = "webSDKTarget";
                dl.eventInfo.location = "initialLocation";
                window.adobeDataLayer = window.adobeDataLayer || [];
                window.adobeDataLayer.push(dl);

                callGeolocationAPI()
            });

            function trackGeoDetectedLocation() {
                let renderedCityfromTarget = $('.leave-soon-hero .leave-soon-title').text() || '';

                if (window._satellite && typeof _satellite.track === 'function') {
                    _satellite.track("custom_cta_click", {
                        cta_: "Use precise location",
                        parentTitle: renderedCityfromTarget,
                        location: "geoDetectedLocation"
                    });
                }
                if ($('.root.responsivegrid').length) {
                    var dl = ccAnalytics.getAdobeBasePayload ? ccAnalytics.getAdobeBasePayload() : apDataLayer();
                }
                else {
                    var dl = getAdobeBasePayload ? getAdobeBasePayload() : apDataLayer();
                }
                dl.event = "custom_cta_click";
                dl.eventInfo.cta = "Use precise location";
                dl.eventInfo.parentTitle = renderedCityfromTarget;
                dl.eventInfo.target = "webSDKTarget";
                dl.eventInfo.location = "geoDetectedLocation";
                window.adobeDataLayer = window.adobeDataLayer || [];
                window.adobeDataLayer.push(dl);
            }

            function callGeolocationAPI() {
                var $btn = $('.precise-location');
                var $spinner = $btn.find('.rotating');

                if (!navigator.geolocation || $btn.data('loading')) {
                    return;
                }

                function setLoading(isLoading) {
                    $btn.data('loading', isLoading);
                    $spinner.toggleClass('d-none', !isLoading);
                }

                setLoading(true);

                navigator.geolocation.getCurrentPosition(function (position) {
                    var url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2'
                        + '&lat=' + position.coords.latitude
                        + '&lon=' + position.coords.longitude
                        + '&zoom=10&addressdetails=1';

                    $.ajax({ type: 'GET', url: url })
                        .done(function (response) {
                            var address = (response && response.address) || {};
                            var city = address.city || address.town || address.municipality
                                || address.city_district || address.village || '';

                            if (city && applyCityShades) {
                                applyCityShades(city).then(function (updated) {
                                    setLoading(false);
                                    if (updated) {
                                        trackGeoDetectedLocation();
                                    }
                                });
                            } else {
                                setLoading(false);
                            }
                        })
                        .fail(function () {
                            setLoading(false);
                        });
                }, function () {
                    setLoading(false);
                }, { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 });
            }

            // <---- Geolocation logic Ends ---->

            $('.location-submit.submit-wrapper button, .leave-soon-column-wrapper.location-view .form-revamp-submit').on('click', function () {
                var CityparentTitle =
                    $('.leave-soon-hero .leave-soon-title').text() ||
                    'Discover Trending Shades';

                if ($('.root.responsivegrid').length) {
                    var username =
                        $(this).closest('#exitPopup-form')
                            .find('#enquire-name').val() || '';

                    var useremail =
                        $(this).closest('#exitPopup-form')
                            .find('#enquire-email').val() || '';

                    var usermobile =
                        $(this).closest('#exitPopup-form')
                            .find('#enquire-mobile').val() || '';

                    var userpincode =
                        $(this).closest('#exitPopup-form')
                            .find('#enquire-pincode').val() || '';

                    var selectedRadioCustomerResponseOne =
                        $(this).closest('#exitPopup-form')
                            .find('input[name="CUSTOM_RADIO_customer_response_two"]:checked');

                }
                else {
                    var username =
                        $(this).closest('.lead-form-fields')
                            .find('.field-name #lead-name-1').val() || '';

                    var useremail =
                        $(this).closest('.lead-form-fields')
                            .find('.field-email #lead-email-2').val() || '';

                    var usermobile =
                        $(this).closest('.lead-form-fields')
                            .find('.field-mobile #lead-mobile-3').val() || '';

                    var userpincode =
                        $(this).closest('.lead-form-fields')
                            .find('.field-pincode #lead-pincode-4').val() || '';

                    var selectedRadioCustomerResponseOne =
                        $(this).closest('.lead-form-fields')
                            .find('input[name="painting_service"]:checked');
                }

                if (
                    username.length > 0 &&
                    useremail.length > 0 &&
                    usermobile.length > 0 &&
                    userpincode.length > 0 &&
                    selectedRadioCustomerResponseOne.length > 0
                ) {
                    ccUserName = ccToTitleCase(username);

                    setTimeout(function () {
                        generateTrendingShadesPdf();

                        if (window._satellite && typeof _satellite.track === 'function') {
                            _satellite.track("custom_cta_click", {
                                cta_: "Download Trending Shades",
                                parentTitle: CityparentTitle,
                                "flowType": "Download Button One"
                            });
                        }
                        if ($('.root.responsivegrid').length) {
                            var dl = ccAnalytics.getAdobeBasePayload ? ccAnalytics.getAdobeBasePayload() : apDataLayer();
                        }
                        else {
                            var dl = getAdobeBasePayload ? getAdobeBasePayload() : apDataLayer();
                        }
                        dl.event = "custom_cta_click";
                        dl.eventInfo.cta = "Download Trending Shades";
                        dl.eventInfo.parentTitle = CityparentTitle;
                        dl.eventInfo.flowType = "Download Button One";
                        dl.eventInfo.target = "webSDKTarget"
                        window.adobeDataLayer = window.adobeDataLayer || [];
                        window.adobeDataLayer.push(dl);
                    }, 6000);
                }
            });

            var ccPdfEndImages = [
                'https://beta.asianpaints.com/content/dam/apcolourcatalogue/asset/ap-revamp/target-assets/cc/BHPS_Banner.png',
                'https://beta.asianpaints.com/content/dam/apcolourcatalogue/asset/ap-revamp/target-assets/cc/City_Banner.png'
            ];

            var ccUserName = '';
            var ccPdfName = '';

            function ccToTitleCase(str) {
                return (str || '')
                    .toLowerCase()
                    .replace(/\b\w/g, function (char) {
                        return char.toUpperCase();
                    });
            }

            function ccHexToRgb(hex) {
                var clean = (hex || '').replace('#', '');

                if (clean.length === 3) {
                    clean = clean.split('').map(function (c) {
                        return c + c;
                    }).join('');
                }

                var num = parseInt(clean, 16);

                if (isNaN(num)) {
                    return { r: 255, g: 255, b: 255 };
                }

                return {
                    r: (num >> 16) & 255,
                    g: (num >> 8) & 255,
                    b: num & 255
                };
            }

            function ccIsLight(rgb) {
                return (
                    0.299 * rgb.r +
                    0.587 * rgb.g +
                    0.114 * rgb.b
                ) > 150;
            }

            function ccLoadScript(src) {
                return new Promise(function (resolve, reject) {
                    if (document.querySelector('script[data-cc-src="' + src + '"]')) {
                        resolve();
                        return;
                    }

                    var script = document.createElement('script');
                    script.src = src;
                    script.setAttribute('data-cc-src', src);

                    script.onload = function () {
                        resolve();
                    };

                    script.onerror = function () {
                        reject(new Error('Failed to load ' + src));
                    };

                    document.head.appendChild(script);
                });
            }

            function ccEnsureJsPdf() {
                if (window.jspdf && window.jspdf.jsPDF) {
                    return Promise.resolve();
                }

                return ccLoadScript(
                    'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
                );
            }

            function ccLoadImage(url) {
                return new Promise(function (resolve) {
                    if (!url) {
                        resolve(null);
                        return;
                    }

                    var img = new Image();
                    img.crossOrigin = 'anonymous';

                    img.onload = function () {
                        try {
                            var canvas = document.createElement('canvas');

                            canvas.width = img.naturalWidth;
                            canvas.height = img.naturalHeight;

                            var ctx = canvas.getContext('2d');

                            ctx.fillStyle = '#ffffff';
                            ctx.fillRect(
                                0,
                                0,
                                canvas.width,
                                canvas.height
                            );

                            ctx.drawImage(img, 0, 0);

                            resolve({
                                dataUrl: canvas.toDataURL('image/jpeg', 0.92),
                                w: img.naturalWidth,
                                h: img.naturalHeight
                            });
                        } catch (e) {
                            resolve(null);
                        }
                    };

                    img.onerror = function () {
                        resolve(null);
                    };

                    img.src = url;
                });
            }

            function ccCollectShades() {
                var shades = [];
                $('.leave-soon-hero .leave-soon-hero-shades .shade-card').each(function () {
                    var $s = $(this);

                    shades.push({
                        code: $s.attr('data-attr-shade-code') || '',
                        name: ccToTitleCase(
                            $s.attr('data-attr-shade-name') || ''
                        ),
                        hex: $s.attr('data-attr-shade-hex') || '#ffffff',
                        image: $s.attr('data-attr-swatch-image') || ''
                    });
                });

                return shades;
            }

            function ccBuildPdf(city, userName, shades, imgMap) {
                var jsPDF = window.jspdf.jsPDF;
                var doc = new jsPDF('p', 'mm', 'a4');

                var pageW = 210;
                var pageH = 297;
                var PX = 210 / 595;

                var frameW = 198;
                var radius = 130 * PX;
                var sideM = 6;
                var frameY = 8;
                var pad = 8;
                var cw = frameW - pad * 2;
                var cardAspect = 535.55 / 197.33;
                var cardH = cw / cardAspect;
                var cardGap = 6;

                var frameH1 =
                    2 * cardH +
                    2 * cardGap +
                    (cardH * 0.5);

                var frameH2 =
                    2 * cardH +
                    2 * cardGap +
                    18;

                function drawFrame(x, y, w, h, corner) {
                    var R = radius;
                    var k = 0.5523;
                    var x0 = x;
                    var y0 = y;
                    var x1 = x + w;
                    var y1 = y + h;

                    doc.setDrawColor(224, 216, 202);
                    doc.setLineWidth(0.5);

                    if (corner === 'TL') {
                        doc.lines([
                            [x1 - (x0 + R), 0],
                            [0, y1 - y0],
                            [-(x1 - x0), 0],
                            [0, (y0 + R) - y1],
                            [0, -R * k, R * (1 - k), -R, R, -R]
                        ], x0 + R, y0, [1, 1], 'S', true);
                    } else {
                        doc.lines([
                            [(x1 - R) - x0, 0],
                            [R * k, 0, R, R - R * k, R, R],
                            [0, y1 - (y0 + R)],
                            [-(x1 - x0), 0]
                        ], x0, y0, [1, 1], 'S', true);
                    }
                }

                function drawCard(x, y, shade) {
                    var gap = cardGap;
                    var availableW = cw - gap;
                    var cardImgW = availableW * 0.62;
                    var cardColorW = availableW * 0.38;
                    var img = imgMap[shade.image];

                    if (img && img.dataUrl) {
                        doc.addImage(
                            img.dataUrl,
                            'JPEG',
                            x,
                            y,
                            cardImgW,
                            cardH
                        );
                    } else {
                        doc.setFillColor(238, 238, 238);
                        doc.rect(
                            x,
                            y,
                            cardImgW,
                            cardH,
                            'F'
                        );
                    }

                    var cx = x + cardImgW + gap;
                    var rgb = ccHexToRgb(shade.hex);

                    doc.setFillColor(rgb.r, rgb.g, rgb.b);
                    doc.rect(
                        cx,
                        y,
                        cardColorW,
                        cardH,
                        'F'
                    );

                    var dark = !ccIsLight(rgb);

                    doc.setFont('helvetica', 'bold');
                    doc.setFontSize(12);
                    doc.setTextColor(
                        dark ? 255 : 51,
                        dark ? 255 : 51,
                        dark ? 255 : 51
                    );

                    doc.text(
                        shade.name,
                        cx + cardColorW / 2,
                        y + cardH / 2 - 1,
                        { align: 'center' }
                    );

                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(9.5);

                    if (dark) {
                        doc.setTextColor(230, 230, 230);
                    } else {
                        doc.setTextColor(120, 120, 120);
                    }

                    doc.text(
                        shade.code,
                        cx + cardColorW / 2,
                        y + cardH / 2 + 5,
                        { align: 'center' }
                    );
                }

                var f1x = pageW - sideM - frameW;
                var c1x = f1x + pad;

                drawFrame(
                    f1x,
                    frameY,
                    frameW,
                    frameH1,
                    'TR'
                );

                if (userName) {
                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(11);
                    doc.setTextColor(51, 51, 51);
                    doc.text('Dear ', c1x, 26);

                    var dearW = doc.getTextWidth('Dear ');

                    doc.setFont('helvetica', 'bold');
                    doc.text(
                        userName + ',',
                        c1x + dearW,
                        26
                    );
                }

                doc.setFont('helvetica', 'bold');
                doc.setFontSize(40);
                doc.setTextColor(207, 196, 171);
                doc.setCharSpace(-0.85);

                doc.text(
                    shades.length + ' Trending Shades In',
                    c1x,
                    46
                );

                doc.setFont('helvetica', 'normal');
                doc.setFontSize(36);
                doc.setTextColor(93, 79, 67);
                doc.setCharSpace(-0.63);

                doc.text(
                    city,
                    c1x,
                    58
                );

                doc.setCharSpace(0);

                var y = 70;

                shades.slice(0, 3).forEach(function (shade) {
                    drawCard(c1x, y, shade);
                    y += cardH + cardGap;
                });

                doc.addPage();

                var f2x = sideM;
                var c2x = f2x + pad;

                drawFrame(
                    f2x,
                    frameY,
                    frameW,
                    frameH2,
                    'TL'
                );

                y = frameY + pad + 6;

                shades.slice(3).forEach(function (shade) {
                    drawCard(c2x, y, shade);
                    y += cardH + cardGap;
                });

                var contentBottom = y - cardGap;

                var banner =
                    imgMap[ccPdfEndImages[0]];

                if (banner && banner.dataUrl) {
                    var bannerH =
                        (pageW - 2 * sideM) *
                        (banner.h / banner.w);

                    var bannerY =
                        contentBottom + 24;

                    doc.addImage(
                        banner.dataUrl,
                        'JPEG',
                        sideM,
                        bannerY,
                        pageW - 2 * sideM,
                        bannerH
                    );

                    doc.link(
                        sideM,
                        bannerY,
                        pageW - 2 * sideM,
                        bannerH,
                        { url: 'tel:1800-209-5678' }
                    );
                }

                var footer =
                    ccPdfEndImages.length > 1
                        ? imgMap[
                        ccPdfEndImages[
                        ccPdfEndImages.length - 1
                        ]
                        ]
                        : null;

                if (footer && footer.dataUrl) {
                    var footerH =
                        (pageW - 2 * sideM) *
                        (footer.h / footer.w);

                    doc.addImage(
                        footer.dataUrl,
                        'JPEG',
                        sideM,
                        pageH - footerH,
                        pageW - 2 * sideM,
                        footerH
                    );
                }

                ccPdfName =
                    'Trending-Shades-' +
                    (city || 'Asian-Paints')
                        .replace(/\s+/g, '-') +
                    '.pdf';

                doc.save(ccPdfName);
            }

            function generateTrendingShadesPdf() {
                ccEnsureJsPdf()
                    .then(function () {
                        var city =
                            $('.leave-soon-title')
                                .attr('data-attr-city') || '';

                        if (!city) {
                            var titleText =
                                $('.leave-soon-hero .leave-soon-title')
                                    .first()
                                    .text() || '';

                            city =
                                titleText
                                    .replace(/.*\bIn\b\s*/i, '')
                                    .trim();
                        }

                        var shades = ccCollectShades();

                        var urls =
                            shades
                                .map(function (s) {
                                    return s.image;
                                })
                                .concat(ccPdfEndImages);

                        return Promise.all(
                            urls.map(ccLoadImage)
                        ).then(function (loaded) {
                            var imgMap = {};

                            urls.forEach(function (url, i) {
                                imgMap[url] = loaded[i];
                            });

                            ccBuildPdf(
                                city,
                                ccUserName,
                                shades,
                                imgMap
                            );
                        });
                    })
                    .catch(function (err) {
                        console.error(
                            'Trending Shades PDF generation failed:',
                            err
                        );
                    });
            }
        }

        /* 1. Desktop: mouse leaves the page through any edge (top, right, bottom, left) */
        function initMouseExit() {
            var isTouchDevice = window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
            if (isTouchDevice || hasSeenPopup()) return;

            document.addEventListener('mouseout', function (e) {
                if (e.relatedTarget) return;
                if (e.target.nodeName === 'SELECT') return;

                var x = e.clientX, y = e.clientY, edge = 5;
                var leftViewport = y <= edge || x <= edge || x >= window.innerWidth - edge || y >= window.innerHeight - edge;
                if (leftViewport && showExitIntent()) {
                    console.log('Exit intent popup fired by mouse exit');
                    cityMatchPromise.catch(function () { }).then(function () {
                        setPopupVariantInCookie();
                        var flowType = matchedKey ? 'LSSLocationEnabled' : 'LSSLocationDisabled';
                        var cityfound = matchedKey ? matchedKey : 'default';
                        if ($(".root.responsivegrid").length) {
                            if (_satellite != undefined) {
                                _satellite.track("nc_pop_impressions", {
                                    "Title": 'Leaving So Soon Popup',
                                    "PopupNumber": 'Mouse Exit',
                                    "flowType": flowType
                                });
                            }
                        }
                        if ($('.root.responsivegrid').length) {
                            var dl = ccAnalytics.getAdobeBasePayload ? ccAnalytics.getAdobeBasePayload() : apDataLayer();
                        }
                        else {
                            var dl = getAdobeBasePayload ? getAdobeBasePayload() : apDataLayer();
                        }
                        dl.event = "nc_pop_impressions";
                        dl.eventInfo.title = 'Leaving So Soon Popup';
                        dl.eventInfo.PopupNumber = 'Mouse Exit';
                        dl.eventInfo.flowType = flowType;
                        dl.eventInfo.target = "webSDKTarget"
                        window.adobeDataLayer = window.adobeDataLayer || [];
                        window.adobeDataLayer.push(dl);
                    });
                }
            });
        }

        /* 2. Back button / swipe back (desktop, Android, iOS) */
        function initBackButton() {
            if (!window.history || !history.pushState) return;

            function stateWith(value, depth) {
                var current = history.state && typeof history.state === 'object' ? history.state : {};
                var state = Object.assign({}, current);
                state[HISTORY_KEY] = value;
                state[HISTORY_KEY + 'N'] = depth || 0;
                return state;
            }

            function depthOf(state) {
                return state && state[HISTORY_KEY] === 'copy' ? (state[HISTORY_KEY + 'N'] || 1) : 0;
            }

            var alreadyOnCopy = history.state && history.state[HISTORY_KEY] === 'copy';
            if (!alreadyOnCopy) {
                if (hasSeenPopup()) return;
                history.replaceState(stateWith('page'), '', location.href);

                // Entry 1 is pushed at load. iOS/Android browsers skip entries pushed without user activation, so entry 2 is
                // pushed on the first tap/click/key press as a fallback. Whichever entry survives sits right behind the current one.
                history.pushState(stateWith('copy', 1), '', location.href);
                dbg('copy entry 1 pushed at load, history.length=' + history.length);

                var activationEvents = ['pointerup', 'touchend', 'mousedown', 'click', 'keydown'];
                var pushCopy = function (ev) {
                    activationEvents.forEach(function (name) {
                        window.removeEventListener(name, pushCopy, true);
                    });
                    if (hasSeenPopup()) return;
                    if (depthOf(history.state) === 1) {
                        history.pushState(stateWith('copy', 2), '', location.href);
                        dbg('copy entry 2 pushed on ' + ev.type + ', history.length=' + history.length);
                    }
                };
                activationEvents.forEach(function (name) {
                    window.addEventListener(name, pushCopy, true);
                });
            }

            var currentDepth = depthOf(history.state);

            // Entries 1 and 2 hold the same page, so once the popup was fired from entry 1, a bounce is needed to reach "page" and leave
            function bounceToPrevious() {
                window.addEventListener('popstate', function onBounce(e) {
                    if (!e.state || e.state[HISTORY_KEY] !== 'page') return;
                    window.removeEventListener('popstate', onBounce, true);
                    e.stopImmediatePropagation();
                    history.back();
                }, true);
            }

            // Capture phase + stopImmediatePropagation: AEM clientlib-base registers $(window).on('popstate', location.reload),
            // which would reload the page and destroy the popup before it is seen.
            dbg('initBackButton: state=' + JSON.stringify(history.state) + ', history.length=' + history.length);
            window.addEventListener('pageshow', function (e) { dbg('pageshow persisted=' + e.persisted); });
            window.addEventListener('popstate', function onBack(e) {
                dbg('popstate state=' + JSON.stringify(e.state));
                var previousDepth = currentDepth;
                currentDepth = depthOf(e.state);
                var onPage = e.state && e.state[HISTORY_KEY] === 'page';
                var steppedBackToEntry1 = currentDepth === 1 && previousDepth === 2;
                if (!onPage && !steppedBackToEntry1) return;
                window.removeEventListener('popstate', onBack, true);
                e.stopImmediatePropagation();
                if (steppedBackToEntry1) bounceToPrevious();
                if (showExitIntent()) {
                    console.log('Exit intent popup fired by rule: Back button');
                    cityMatchPromise.catch(function () { }).then(function () {
                        setPopupVariantInCookie();
                        var flowType = matchedKey ? 'LSSLocationEnabled' : 'LSSLocationDisabled';
                        var cityfound = matchedKey ? matchedKey : 'default';
                        if ($(".root.responsivegrid").length) {
                            if (_satellite != undefined) {
                                _satellite.track("nc_pop_impressions", {
                                    "Title": 'Leaving So Soon Popup',
                                    "PopupNumber": 'Browser Back button Exit',
                                    "flowType": flowType
                                });
                            }
                        }
                        if ($('.root.responsivegrid').length) {
                            var dl = ccAnalytics.getAdobeBasePayload ? ccAnalytics.getAdobeBasePayload() : apDataLayer();
                        }
                        else {
                            var dl = getAdobeBasePayload ? getAdobeBasePayload() : apDataLayer();
                        }
                        dl.event = "nc_pop_impressions";
                        dl.eventInfo.title = 'Leaving So Soon Popup';
                        dl.eventInfo.PopupNumber = 'Browser Back button Exit';
                        dl.eventInfo.flowType = flowType;
                        dl.eventInfo.target = "webSDKTarget"
                        window.adobeDataLayer = window.adobeDataLayer || [];
                        window.adobeDataLayer.push(dl);
                    });
                } else history.back();
            }, true);
        }

        /* 3. Tab / app switch: if the user leaves within EXIT_WINDOW_TIME, the popup opens when they come back (whenever that is) */
        function initEarlyTabSwitch() {
            if (hasSeenPopup()) return;

            var leftAt;

            document.addEventListener('visibilitychange', function () {
                if (document.hidden) {
                    if (leftAt === undefined) leftAt = performance.now();
                } else if (leftAt !== undefined) {
                    if (showExitIntent(leftAt)) {
                        console.log('Exit intent popup fired by rule: Early tab switch');
                        cityMatchPromise.catch(function () { }).then(function () {
                            setPopupVariantInCookie();
                            var flowType = matchedKey ? 'LSSLocationEnabled' : 'LSSLocationDisabled';
                            var cityfound = matchedKey ? matchedKey : 'default';
                            if ($(".root.responsivegrid").length) {
                                if (_satellite != undefined) {
                                    _satellite.track("nc_pop_impressions", {
                                        "Title": 'Leaving So Soon Popup',
                                        "PopupNumber": 'Tab or App Switch Exit',
                                        "flowType": flowType
                                    });
                                }
                            }
                            if ($('.root.responsivegrid').length) {
                                var dl = ccAnalytics.getAdobeBasePayload ? ccAnalytics.getAdobeBasePayload() : apDataLayer();
                            }
                            else {
                                var dl = getAdobeBasePayload ? getAdobeBasePayload() : apDataLayer();
                            }
                            dl.event = "nc_pop_impressions";
                            dl.eventInfo.title = 'Leaving So Soon Popup';
                            dl.eventInfo.PopupNumber = 'Tab or App Switch Exit';
                            dl.eventInfo.flowType = flowType;
                            dl.eventInfo.target = "webSDKTarget"
                            window.adobeDataLayer = window.adobeDataLayer || [];
                            window.adobeDataLayer.push(dl);
                        });
                    }
                }
            });
        }

        initMouseExit();
        initBackButton();
        initEarlyTabSwitch();
    })();
}
