(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const i of u)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(u){const i={};return u.integrity&&(i.integrity=u.integrity),u.referrerPolicy&&(i.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?i.credentials="include":u.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(u){if(u.ep)return;u.ep=!0;const i=t(u);fetch(u.href,i)}})();function jh(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Fd={exports:{}},eo={},Pd={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gu=Symbol.for("react.element"),Oh=Symbol.for("react.portal"),Mh=Symbol.for("react.fragment"),Bh=Symbol.for("react.strict_mode"),zh=Symbol.for("react.profiler"),Hh=Symbol.for("react.provider"),$h=Symbol.for("react.context"),Uh=Symbol.for("react.forward_ref"),qh=Symbol.for("react.suspense"),Wh=Symbol.for("react.memo"),Gh=Symbol.for("react.lazy"),Tl=Symbol.iterator;function Vh(e){return e===null||typeof e!="object"?null:(e=Tl&&e[Tl]||e["@@iterator"],typeof e=="function"?e:null)}var Rd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Nd=Object.assign,Ld={};function fr(e,n,t){this.props=e,this.context=n,this.refs=Ld,this.updater=t||Rd}fr.prototype.isReactComponent={};fr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};fr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function jd(){}jd.prototype=fr.prototype;function hs(e,n,t){this.props=e,this.context=n,this.refs=Ld,this.updater=t||Rd}var ms=hs.prototype=new jd;ms.constructor=hs;Nd(ms,fr.prototype);ms.isPureReactComponent=!0;var Fl=Array.isArray,Od=Object.prototype.hasOwnProperty,gs={current:null},Md={key:!0,ref:!0,__self:!0,__source:!0};function Bd(e,n,t){var r,u={},i=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(i=""+n.key),n)Od.call(n,r)&&!Md.hasOwnProperty(r)&&(u[r]=n[r]);var a=arguments.length-2;if(a===1)u.children=t;else if(1<a){for(var s=Array(a),l=0;l<a;l++)s[l]=arguments[l+2];u.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)u[r]===void 0&&(u[r]=a[r]);return{$$typeof:gu,type:e,key:i,ref:o,props:u,_owner:gs.current}}function Qh(e,n){return{$$typeof:gu,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function ys(e){return typeof e=="object"&&e!==null&&e.$$typeof===gu}function Yh(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Pl=/\/+/g;function Io(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Yh(""+e.key):n.toString(36)}function ui(e,n,t,r,u){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case gu:case Oh:o=!0}}if(o)return o=e,u=u(o),e=r===""?"."+Io(o,0):r,Fl(u)?(t="",e!=null&&(t=e.replace(Pl,"$&/")+"/"),ui(u,n,t,"",function(l){return l})):u!=null&&(ys(u)&&(u=Qh(u,t+(!u.key||o&&o.key===u.key?"":(""+u.key).replace(Pl,"$&/")+"/")+e)),n.push(u)),1;if(o=0,r=r===""?".":r+":",Fl(e))for(var a=0;a<e.length;a++){i=e[a];var s=r+Io(i,a);o+=ui(i,n,t,s,u)}else if(s=Vh(e),typeof s=="function")for(e=s.call(e),a=0;!(i=e.next()).done;)i=i.value,s=r+Io(i,a++),o+=ui(i,n,t,s,u);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function ju(e,n,t){if(e==null)return e;var r=[],u=0;return ui(e,r,"","",function(i){return n.call(t,i,u++)}),r}function Kh(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var be={current:null},ii={transition:null},Jh={ReactCurrentDispatcher:be,ReactCurrentBatchConfig:ii,ReactCurrentOwner:gs};function zd(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:ju,forEach:function(e,n,t){ju(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return ju(e,function(){n++}),n},toArray:function(e){return ju(e,function(n){return n})||[]},only:function(e){if(!ys(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=fr;L.Fragment=Mh;L.Profiler=zh;L.PureComponent=hs;L.StrictMode=Bh;L.Suspense=qh;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jh;L.act=zd;L.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Nd({},e.props),u=e.key,i=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,o=gs.current),n.key!==void 0&&(u=""+n.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in n)Od.call(n,s)&&!Md.hasOwnProperty(s)&&(r[s]=n[s]===void 0&&a!==void 0?a[s]:n[s])}var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){a=Array(s);for(var l=0;l<s;l++)a[l]=arguments[l+2];r.children=a}return{$$typeof:gu,type:e.type,key:u,ref:i,props:r,_owner:o}};L.createContext=function(e){return e={$$typeof:$h,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Hh,_context:e},e.Consumer=e};L.createElement=Bd;L.createFactory=function(e){var n=Bd.bind(null,e);return n.type=e,n};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:Uh,render:e}};L.isValidElement=ys;L.lazy=function(e){return{$$typeof:Gh,_payload:{_status:-1,_result:e},_init:Kh}};L.memo=function(e,n){return{$$typeof:Wh,type:e,compare:n===void 0?null:n}};L.startTransition=function(e){var n=ii.transition;ii.transition={};try{e()}finally{ii.transition=n}};L.unstable_act=zd;L.useCallback=function(e,n){return be.current.useCallback(e,n)};L.useContext=function(e){return be.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return be.current.useDeferredValue(e)};L.useEffect=function(e,n){return be.current.useEffect(e,n)};L.useId=function(){return be.current.useId()};L.useImperativeHandle=function(e,n,t){return be.current.useImperativeHandle(e,n,t)};L.useInsertionEffect=function(e,n){return be.current.useInsertionEffect(e,n)};L.useLayoutEffect=function(e,n){return be.current.useLayoutEffect(e,n)};L.useMemo=function(e,n){return be.current.useMemo(e,n)};L.useReducer=function(e,n,t){return be.current.useReducer(e,n,t)};L.useRef=function(e){return be.current.useRef(e)};L.useState=function(e){return be.current.useState(e)};L.useSyncExternalStore=function(e,n,t){return be.current.useSyncExternalStore(e,n,t)};L.useTransition=function(){return be.current.useTransition()};L.version="18.3.1";Pd.exports=L;var w=Pd.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zh=w,Xh=Symbol.for("react.element"),em=Symbol.for("react.fragment"),nm=Object.prototype.hasOwnProperty,tm=Zh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,rm={key:!0,ref:!0,__self:!0,__source:!0};function Hd(e,n,t){var r,u={},i=null,o=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)nm.call(n,r)&&!rm.hasOwnProperty(r)&&(u[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)u[r]===void 0&&(u[r]=n[r]);return{$$typeof:Xh,type:e,key:i,ref:o,props:u,_owner:tm.current}}eo.Fragment=em;eo.jsx=Hd;eo.jsxs=Hd;Fd.exports=eo;var f=Fd.exports,$d={exports:{}},Ne={},Ud={exports:{}},qd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(I,R){var N=I.length;I.push(R);e:for(;0<N;){var Y=N-1>>>1,te=I[Y];if(0<u(te,R))I[Y]=R,I[N]=te,N=Y;else break e}}function t(I){return I.length===0?null:I[0]}function r(I){if(I.length===0)return null;var R=I[0],N=I.pop();if(N!==R){I[0]=N;e:for(var Y=0,te=I.length,Nu=te>>>1;Y<Nu;){var st=2*(Y+1)-1,Do=I[st],lt=st+1,Lu=I[lt];if(0>u(Do,N))lt<te&&0>u(Lu,Do)?(I[Y]=Lu,I[lt]=N,Y=lt):(I[Y]=Do,I[st]=N,Y=st);else if(lt<te&&0>u(Lu,N))I[Y]=Lu,I[lt]=N,Y=lt;else break e}}return R}function u(I,R){var N=I.sortIndex-R.sortIndex;return N!==0?N:I.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var s=[],l=[],c=1,d=null,p=3,m=!1,b=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(I){for(var R=t(l);R!==null;){if(R.callback===null)r(l);else if(R.startTime<=I)r(l),R.sortIndex=R.expirationTime,n(s,R);else break;R=t(l)}}function k(I){if(x=!1,y(I),!b)if(t(s)!==null)b=!0,vr(_);else{var R=t(l);R!==null&&Ao(k,R.startTime-I)}}function _(I,R){b=!1,x&&(x=!1,g(A),A=-1),m=!0;var N=p;try{for(y(R),d=t(s);d!==null&&(!(d.expirationTime>R)||I&&!ne());){var Y=d.callback;if(typeof Y=="function"){d.callback=null,p=d.priorityLevel;var te=Y(d.expirationTime<=R);R=e.unstable_now(),typeof te=="function"?d.callback=te:d===t(s)&&r(s),y(R)}else r(s);d=t(s)}if(d!==null)var Nu=!0;else{var st=t(l);st!==null&&Ao(k,st.startTime-R),Nu=!1}return Nu}finally{d=null,p=N,m=!1}}var S=!1,E=null,A=-1,P=5,F=-1;function ne(){return!(e.unstable_now()-F<P)}function ot(){if(E!==null){var I=e.unstable_now();F=I;var R=!0;try{R=E(!0,I)}finally{R?at():(S=!1,E=null)}}else S=!1}var at;if(typeof h=="function")at=function(){h(ot)};else if(typeof MessageChannel<"u"){var xr=new MessageChannel,Fn=xr.port2;xr.port1.onmessage=ot,at=function(){Fn.postMessage(null)}}else at=function(){v(ot,0)};function vr(I){E=I,S||(S=!0,at())}function Ao(I,R){A=v(function(){I(e.unstable_now())},R)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(I){I.callback=null},e.unstable_continueExecution=function(){b||m||(b=!0,vr(_))},e.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<I?Math.floor(1e3/I):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return t(s)},e.unstable_next=function(I){switch(p){case 1:case 2:case 3:var R=3;break;default:R=p}var N=p;p=R;try{return I()}finally{p=N}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(I,R){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var N=p;p=I;try{return R()}finally{p=N}},e.unstable_scheduleCallback=function(I,R,N){var Y=e.unstable_now();switch(typeof N=="object"&&N!==null?(N=N.delay,N=typeof N=="number"&&0<N?Y+N:Y):N=Y,I){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=N+te,I={id:c++,callback:R,priorityLevel:I,startTime:N,expirationTime:te,sortIndex:-1},N>Y?(I.sortIndex=N,n(l,I),t(s)===null&&I===t(l)&&(x?(g(A),A=-1):x=!0,Ao(k,N-Y))):(I.sortIndex=te,n(s,I),b||m||(b=!0,vr(_))),I},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(I){var R=p;return function(){var N=p;p=R;try{return I.apply(this,arguments)}finally{p=N}}}})(qd);Ud.exports=qd;var um=Ud.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im=w,Pe=um;function C(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Wd=new Set,qr={};function Ct(e,n){Xt(e,n),Xt(e+"Capture",n)}function Xt(e,n){for(qr[e]=n,e=0;e<n.length;e++)Wd.add(n[e])}var En=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pa=Object.prototype.hasOwnProperty,om=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Rl={},Nl={};function am(e){return pa.call(Nl,e)?!0:pa.call(Rl,e)?!1:om.test(e)?Nl[e]=!0:(Rl[e]=!0,!1)}function sm(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function lm(e,n,t,r){if(n===null||typeof n>"u"||sm(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function xe(e,n,t,r,u,i,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=u,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=o}var ce={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ce[e]=new xe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ce[n]=new xe(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ce[e]=new xe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ce[e]=new xe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ce[e]=new xe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ce[e]=new xe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ce[e]=new xe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ce[e]=new xe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ce[e]=new xe(e,5,!1,e.toLowerCase(),null,!1,!1)});var bs=/[\-:]([a-z])/g;function xs(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(bs,xs);ce[n]=new xe(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(bs,xs);ce[n]=new xe(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(bs,xs);ce[n]=new xe(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ce[e]=new xe(e,1,!1,e.toLowerCase(),null,!1,!1)});ce.xlinkHref=new xe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ce[e]=new xe(e,1,!1,e.toLowerCase(),null,!0,!0)});function vs(e,n,t,r){var u=ce.hasOwnProperty(n)?ce[n]:null;(u!==null?u.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(lm(n,t,u,r)&&(t=null),r||u===null?am(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):u.mustUseProperty?e[u.propertyName]=t===null?u.type===3?!1:"":t:(n=u.attributeName,r=u.attributeNamespace,t===null?e.removeAttribute(n):(u=u.type,t=u===3||u===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Tn=im.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ou=Symbol.for("react.element"),Ft=Symbol.for("react.portal"),Pt=Symbol.for("react.fragment"),ks=Symbol.for("react.strict_mode"),ha=Symbol.for("react.profiler"),Gd=Symbol.for("react.provider"),Vd=Symbol.for("react.context"),ws=Symbol.for("react.forward_ref"),ma=Symbol.for("react.suspense"),ga=Symbol.for("react.suspense_list"),_s=Symbol.for("react.memo"),Nn=Symbol.for("react.lazy"),Qd=Symbol.for("react.offscreen"),Ll=Symbol.iterator;function kr(e){return e===null||typeof e!="object"?null:(e=Ll&&e[Ll]||e["@@iterator"],typeof e=="function"?e:null)}var G=Object.assign,To;function Tr(e){if(To===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);To=n&&n[1]||""}return`
`+To+e}var Fo=!1;function Po(e,n){if(!e||Fo)return"";Fo=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(l){var r=l}Reflect.construct(e,[],n)}else{try{n.call()}catch(l){r=l}e.call(n.prototype)}else{try{throw Error()}catch(l){r=l}e()}}catch(l){if(l&&r&&typeof l.stack=="string"){for(var u=l.stack.split(`
`),i=r.stack.split(`
`),o=u.length-1,a=i.length-1;1<=o&&0<=a&&u[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(u[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||u[o]!==i[a]){var s=`
`+u[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=a);break}}}finally{Fo=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Tr(e):""}function cm(e){switch(e.tag){case 5:return Tr(e.type);case 16:return Tr("Lazy");case 13:return Tr("Suspense");case 19:return Tr("SuspenseList");case 0:case 2:case 15:return e=Po(e.type,!1),e;case 11:return e=Po(e.type.render,!1),e;case 1:return e=Po(e.type,!0),e;default:return""}}function ya(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Pt:return"Fragment";case Ft:return"Portal";case ha:return"Profiler";case ks:return"StrictMode";case ma:return"Suspense";case ga:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Vd:return(e.displayName||"Context")+".Consumer";case Gd:return(e._context.displayName||"Context")+".Provider";case ws:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _s:return n=e.displayName||null,n!==null?n:ya(e.type)||"Memo";case Nn:n=e._payload,e=e._init;try{return ya(e(n))}catch{}}return null}function dm(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ya(n);case 8:return n===ks?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Zn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Yd(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function fm(e){var n=Yd(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var u=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Mu(e){e._valueTracker||(e._valueTracker=fm(e))}function Kd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Yd(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function ki(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ba(e,n){var t=n.checked;return G({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function jl(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Zn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Jd(e,n){n=n.checked,n!=null&&vs(e,"checked",n,!1)}function xa(e,n){Jd(e,n);var t=Zn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?va(e,n.type,t):n.hasOwnProperty("defaultValue")&&va(e,n.type,Zn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ol(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function va(e,n,t){(n!=="number"||ki(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Fr=Array.isArray;function Gt(e,n,t,r){if(e=e.options,n){n={};for(var u=0;u<t.length;u++)n["$"+t[u]]=!0;for(t=0;t<e.length;t++)u=n.hasOwnProperty("$"+e[t].value),e[t].selected!==u&&(e[t].selected=u),u&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Zn(t),n=null,u=0;u<e.length;u++){if(e[u].value===t){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function ka(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(C(91));return G({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ml(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(C(92));if(Fr(t)){if(1<t.length)throw Error(C(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Zn(t)}}function Zd(e,n){var t=Zn(n.value),r=Zn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Bl(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Xd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wa(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Xd(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Bu,e0=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,u){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,u)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Bu=Bu||document.createElement("div"),Bu.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Bu.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Wr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Lr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},pm=["Webkit","ms","Moz","O"];Object.keys(Lr).forEach(function(e){pm.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Lr[n]=Lr[e]})});function n0(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Lr.hasOwnProperty(e)&&Lr[e]?(""+n).trim():n+"px"}function t0(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,u=n0(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,u):e[t]=u}}var hm=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _a(e,n){if(n){if(hm[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(C(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(C(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(C(61))}if(n.style!=null&&typeof n.style!="object")throw Error(C(62))}}function Sa(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ca=null;function Ss(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ea=null,Vt=null,Qt=null;function zl(e){if(e=xu(e)){if(typeof Ea!="function")throw Error(C(280));var n=e.stateNode;n&&(n=io(n),Ea(e.stateNode,e.type,n))}}function r0(e){Vt?Qt?Qt.push(e):Qt=[e]:Vt=e}function u0(){if(Vt){var e=Vt,n=Qt;if(Qt=Vt=null,zl(e),n)for(e=0;e<n.length;e++)zl(n[e])}}function i0(e,n){return e(n)}function o0(){}var Ro=!1;function a0(e,n,t){if(Ro)return e(n,t);Ro=!0;try{return i0(e,n,t)}finally{Ro=!1,(Vt!==null||Qt!==null)&&(o0(),u0())}}function Gr(e,n){var t=e.stateNode;if(t===null)return null;var r=io(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(C(231,n,typeof t));return t}var Aa=!1;if(En)try{var wr={};Object.defineProperty(wr,"passive",{get:function(){Aa=!0}}),window.addEventListener("test",wr,wr),window.removeEventListener("test",wr,wr)}catch{Aa=!1}function mm(e,n,t,r,u,i,o,a,s){var l=Array.prototype.slice.call(arguments,3);try{n.apply(t,l)}catch(c){this.onError(c)}}var jr=!1,wi=null,_i=!1,Da=null,gm={onError:function(e){jr=!0,wi=e}};function ym(e,n,t,r,u,i,o,a,s){jr=!1,wi=null,mm.apply(gm,arguments)}function bm(e,n,t,r,u,i,o,a,s){if(ym.apply(this,arguments),jr){if(jr){var l=wi;jr=!1,wi=null}else throw Error(C(198));_i||(_i=!0,Da=l)}}function Et(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function s0(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Hl(e){if(Et(e)!==e)throw Error(C(188))}function xm(e){var n=e.alternate;if(!n){if(n=Et(e),n===null)throw Error(C(188));return n!==e?null:e}for(var t=e,r=n;;){var u=t.return;if(u===null)break;var i=u.alternate;if(i===null){if(r=u.return,r!==null){t=r;continue}break}if(u.child===i.child){for(i=u.child;i;){if(i===t)return Hl(u),e;if(i===r)return Hl(u),n;i=i.sibling}throw Error(C(188))}if(t.return!==r.return)t=u,r=i;else{for(var o=!1,a=u.child;a;){if(a===t){o=!0,t=u,r=i;break}if(a===r){o=!0,r=u,t=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===t){o=!0,t=i,r=u;break}if(a===r){o=!0,r=i,t=u;break}a=a.sibling}if(!o)throw Error(C(189))}}if(t.alternate!==r)throw Error(C(190))}if(t.tag!==3)throw Error(C(188));return t.stateNode.current===t?e:n}function l0(e){return e=xm(e),e!==null?c0(e):null}function c0(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=c0(e);if(n!==null)return n;e=e.sibling}return null}var d0=Pe.unstable_scheduleCallback,$l=Pe.unstable_cancelCallback,vm=Pe.unstable_shouldYield,km=Pe.unstable_requestPaint,K=Pe.unstable_now,wm=Pe.unstable_getCurrentPriorityLevel,Cs=Pe.unstable_ImmediatePriority,f0=Pe.unstable_UserBlockingPriority,Si=Pe.unstable_NormalPriority,_m=Pe.unstable_LowPriority,p0=Pe.unstable_IdlePriority,no=null,an=null;function Sm(e){if(an&&typeof an.onCommitFiberRoot=="function")try{an.onCommitFiberRoot(no,e,void 0,(e.current.flags&128)===128)}catch{}}var Ye=Math.clz32?Math.clz32:Am,Cm=Math.log,Em=Math.LN2;function Am(e){return e>>>=0,e===0?32:31-(Cm(e)/Em|0)|0}var zu=64,Hu=4194304;function Pr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ci(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,u=e.suspendedLanes,i=e.pingedLanes,o=t&268435455;if(o!==0){var a=o&~u;a!==0?r=Pr(a):(i&=o,i!==0&&(r=Pr(i)))}else o=t&~u,o!==0?r=Pr(o):i!==0&&(r=Pr(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&u)&&(u=r&-r,i=n&-n,u>=i||u===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Ye(n),u=1<<t,r|=e[t],n&=~u;return r}function Dm(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Im(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Ye(i),a=1<<o,s=u[o];s===-1?(!(a&t)||a&r)&&(u[o]=Dm(a,n)):s<=n&&(e.expiredLanes|=a),i&=~a}}function Ia(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function h0(){var e=zu;return zu<<=1,!(zu&4194240)&&(zu=64),e}function No(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function yu(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Ye(n),e[n]=t}function Tm(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var u=31-Ye(t),i=1<<u;n[u]=0,r[u]=-1,e[u]=-1,t&=~i}}function Es(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Ye(t),u=1<<r;u&n|e[r]&n&&(e[r]|=n),t&=~u}}var O=0;function m0(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var g0,As,y0,b0,x0,Ta=!1,$u=[],Un=null,qn=null,Wn=null,Vr=new Map,Qr=new Map,On=[],Fm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ul(e,n){switch(e){case"focusin":case"focusout":Un=null;break;case"dragenter":case"dragleave":qn=null;break;case"mouseover":case"mouseout":Wn=null;break;case"pointerover":case"pointerout":Vr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qr.delete(n.pointerId)}}function _r(e,n,t,r,u,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[u]},n!==null&&(n=xu(n),n!==null&&As(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Pm(e,n,t,r,u){switch(n){case"focusin":return Un=_r(Un,e,n,t,r,u),!0;case"dragenter":return qn=_r(qn,e,n,t,r,u),!0;case"mouseover":return Wn=_r(Wn,e,n,t,r,u),!0;case"pointerover":var i=u.pointerId;return Vr.set(i,_r(Vr.get(i)||null,e,n,t,r,u)),!0;case"gotpointercapture":return i=u.pointerId,Qr.set(i,_r(Qr.get(i)||null,e,n,t,r,u)),!0}return!1}function v0(e){var n=ft(e.target);if(n!==null){var t=Et(n);if(t!==null){if(n=t.tag,n===13){if(n=s0(t),n!==null){e.blockedOn=n,x0(e.priority,function(){y0(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function oi(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Fa(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Ca=r,t.target.dispatchEvent(r),Ca=null}else return n=xu(t),n!==null&&As(n),e.blockedOn=t,!1;n.shift()}return!0}function ql(e,n,t){oi(e)&&t.delete(n)}function Rm(){Ta=!1,Un!==null&&oi(Un)&&(Un=null),qn!==null&&oi(qn)&&(qn=null),Wn!==null&&oi(Wn)&&(Wn=null),Vr.forEach(ql),Qr.forEach(ql)}function Sr(e,n){e.blockedOn===n&&(e.blockedOn=null,Ta||(Ta=!0,Pe.unstable_scheduleCallback(Pe.unstable_NormalPriority,Rm)))}function Yr(e){function n(u){return Sr(u,e)}if(0<$u.length){Sr($u[0],e);for(var t=1;t<$u.length;t++){var r=$u[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Un!==null&&Sr(Un,e),qn!==null&&Sr(qn,e),Wn!==null&&Sr(Wn,e),Vr.forEach(n),Qr.forEach(n),t=0;t<On.length;t++)r=On[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<On.length&&(t=On[0],t.blockedOn===null);)v0(t),t.blockedOn===null&&On.shift()}var Yt=Tn.ReactCurrentBatchConfig,Ei=!0;function Nm(e,n,t,r){var u=O,i=Yt.transition;Yt.transition=null;try{O=1,Ds(e,n,t,r)}finally{O=u,Yt.transition=i}}function Lm(e,n,t,r){var u=O,i=Yt.transition;Yt.transition=null;try{O=4,Ds(e,n,t,r)}finally{O=u,Yt.transition=i}}function Ds(e,n,t,r){if(Ei){var u=Fa(e,n,t,r);if(u===null)qo(e,n,r,Ai,t),Ul(e,r);else if(Pm(u,e,n,t,r))r.stopPropagation();else if(Ul(e,r),n&4&&-1<Fm.indexOf(e)){for(;u!==null;){var i=xu(u);if(i!==null&&g0(i),i=Fa(e,n,t,r),i===null&&qo(e,n,r,Ai,t),i===u)break;u=i}u!==null&&r.stopPropagation()}else qo(e,n,r,null,t)}}var Ai=null;function Fa(e,n,t,r){if(Ai=null,e=Ss(r),e=ft(e),e!==null)if(n=Et(e),n===null)e=null;else if(t=n.tag,t===13){if(e=s0(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ai=e,null}function k0(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(wm()){case Cs:return 1;case f0:return 4;case Si:case _m:return 16;case p0:return 536870912;default:return 16}default:return 16}}var zn=null,Is=null,ai=null;function w0(){if(ai)return ai;var e,n=Is,t=n.length,r,u="value"in zn?zn.value:zn.textContent,i=u.length;for(e=0;e<t&&n[e]===u[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===u[i-r];r++);return ai=u.slice(e,1<r?1-r:void 0)}function si(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Uu(){return!0}function Wl(){return!1}function Le(e){function n(t,r,u,i,o){this._reactName=t,this._targetInst=u,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(t=e[a],this[a]=t?t(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Uu:Wl,this.isPropagationStopped=Wl,this}return G(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Uu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Uu)},persist:function(){},isPersistent:Uu}),n}var pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ts=Le(pr),bu=G({},pr,{view:0,detail:0}),jm=Le(bu),Lo,jo,Cr,to=G({},bu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Cr&&(Cr&&e.type==="mousemove"?(Lo=e.screenX-Cr.screenX,jo=e.screenY-Cr.screenY):jo=Lo=0,Cr=e),Lo)},movementY:function(e){return"movementY"in e?e.movementY:jo}}),Gl=Le(to),Om=G({},to,{dataTransfer:0}),Mm=Le(Om),Bm=G({},bu,{relatedTarget:0}),Oo=Le(Bm),zm=G({},pr,{animationName:0,elapsedTime:0,pseudoElement:0}),Hm=Le(zm),$m=G({},pr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Um=Le($m),qm=G({},pr,{data:0}),Vl=Le(qm),Wm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Vm[e])?!!n[e]:!1}function Fs(){return Qm}var Ym=G({},bu,{key:function(e){if(e.key){var n=Wm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fs,charCode:function(e){return e.type==="keypress"?si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Km=Le(Ym),Jm=G({},to,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ql=Le(Jm),Zm=G({},bu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fs}),Xm=Le(Zm),e1=G({},pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),n1=Le(e1),t1=G({},to,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),r1=Le(t1),u1=[9,13,27,32],Ps=En&&"CompositionEvent"in window,Or=null;En&&"documentMode"in document&&(Or=document.documentMode);var i1=En&&"TextEvent"in window&&!Or,_0=En&&(!Ps||Or&&8<Or&&11>=Or),Yl=" ",Kl=!1;function S0(e,n){switch(e){case"keyup":return u1.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function C0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Rt=!1;function o1(e,n){switch(e){case"compositionend":return C0(n);case"keypress":return n.which!==32?null:(Kl=!0,Yl);case"textInput":return e=n.data,e===Yl&&Kl?null:e;default:return null}}function a1(e,n){if(Rt)return e==="compositionend"||!Ps&&S0(e,n)?(e=w0(),ai=Is=zn=null,Rt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return _0&&n.locale!=="ko"?null:n.data;default:return null}}var s1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!s1[e.type]:n==="textarea"}function E0(e,n,t,r){r0(r),n=Di(n,"onChange"),0<n.length&&(t=new Ts("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Mr=null,Kr=null;function l1(e){O0(e,0)}function ro(e){var n=jt(e);if(Kd(n))return e}function c1(e,n){if(e==="change")return n}var A0=!1;if(En){var Mo;if(En){var Bo="oninput"in document;if(!Bo){var Zl=document.createElement("div");Zl.setAttribute("oninput","return;"),Bo=typeof Zl.oninput=="function"}Mo=Bo}else Mo=!1;A0=Mo&&(!document.documentMode||9<document.documentMode)}function Xl(){Mr&&(Mr.detachEvent("onpropertychange",D0),Kr=Mr=null)}function D0(e){if(e.propertyName==="value"&&ro(Kr)){var n=[];E0(n,Kr,e,Ss(e)),a0(l1,n)}}function d1(e,n,t){e==="focusin"?(Xl(),Mr=n,Kr=t,Mr.attachEvent("onpropertychange",D0)):e==="focusout"&&Xl()}function f1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ro(Kr)}function p1(e,n){if(e==="click")return ro(n)}function h1(e,n){if(e==="input"||e==="change")return ro(n)}function m1(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Je=typeof Object.is=="function"?Object.is:m1;function Jr(e,n){if(Je(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var u=t[r];if(!pa.call(n,u)||!Je(e[u],n[u]))return!1}return!0}function ec(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function nc(e,n){var t=ec(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ec(t)}}function I0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?I0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function T0(){for(var e=window,n=ki();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=ki(e.document)}return n}function Rs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function g1(e){var n=T0(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&I0(t.ownerDocument.documentElement,t)){if(r!==null&&Rs(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var u=t.textContent.length,i=Math.min(r.start,u);r=r.end===void 0?i:Math.min(r.end,u),!e.extend&&i>r&&(u=r,r=i,i=u),u=nc(t,i);var o=nc(t,r);u&&o&&(e.rangeCount!==1||e.anchorNode!==u.node||e.anchorOffset!==u.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(u.node,u.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var y1=En&&"documentMode"in document&&11>=document.documentMode,Nt=null,Pa=null,Br=null,Ra=!1;function tc(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ra||Nt==null||Nt!==ki(r)||(r=Nt,"selectionStart"in r&&Rs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Br&&Jr(Br,r)||(Br=r,r=Di(Pa,"onSelect"),0<r.length&&(n=new Ts("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Nt)))}function qu(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Lt={animationend:qu("Animation","AnimationEnd"),animationiteration:qu("Animation","AnimationIteration"),animationstart:qu("Animation","AnimationStart"),transitionend:qu("Transition","TransitionEnd")},zo={},F0={};En&&(F0=document.createElement("div").style,"AnimationEvent"in window||(delete Lt.animationend.animation,delete Lt.animationiteration.animation,delete Lt.animationstart.animation),"TransitionEvent"in window||delete Lt.transitionend.transition);function uo(e){if(zo[e])return zo[e];if(!Lt[e])return e;var n=Lt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in F0)return zo[e]=n[t];return e}var P0=uo("animationend"),R0=uo("animationiteration"),N0=uo("animationstart"),L0=uo("transitionend"),j0=new Map,rc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function rt(e,n){j0.set(e,n),Ct(n,[e])}for(var Ho=0;Ho<rc.length;Ho++){var $o=rc[Ho],b1=$o.toLowerCase(),x1=$o[0].toUpperCase()+$o.slice(1);rt(b1,"on"+x1)}rt(P0,"onAnimationEnd");rt(R0,"onAnimationIteration");rt(N0,"onAnimationStart");rt("dblclick","onDoubleClick");rt("focusin","onFocus");rt("focusout","onBlur");rt(L0,"onTransitionEnd");Xt("onMouseEnter",["mouseout","mouseover"]);Xt("onMouseLeave",["mouseout","mouseover"]);Xt("onPointerEnter",["pointerout","pointerover"]);Xt("onPointerLeave",["pointerout","pointerover"]);Ct("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ct("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ct("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ct("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ct("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ct("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),v1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));function uc(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,bm(r,n,void 0,e),e.currentTarget=null}function O0(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],u=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var o=r.length-1;0<=o;o--){var a=r[o],s=a.instance,l=a.currentTarget;if(a=a.listener,s!==i&&u.isPropagationStopped())break e;uc(u,a,l),i=s}else for(o=0;o<r.length;o++){if(a=r[o],s=a.instance,l=a.currentTarget,a=a.listener,s!==i&&u.isPropagationStopped())break e;uc(u,a,l),i=s}}}if(_i)throw e=Da,_i=!1,Da=null,e}function z(e,n){var t=n[Ma];t===void 0&&(t=n[Ma]=new Set);var r=e+"__bubble";t.has(r)||(M0(n,e,2,!1),t.add(r))}function Uo(e,n,t){var r=0;n&&(r|=4),M0(t,e,r,n)}var Wu="_reactListening"+Math.random().toString(36).slice(2);function Zr(e){if(!e[Wu]){e[Wu]=!0,Wd.forEach(function(t){t!=="selectionchange"&&(v1.has(t)||Uo(t,!1,e),Uo(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Wu]||(n[Wu]=!0,Uo("selectionchange",!1,n))}}function M0(e,n,t,r){switch(k0(n)){case 1:var u=Nm;break;case 4:u=Lm;break;default:u=Ds}t=u.bind(null,n,t,e),u=void 0,!Aa||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,t,{capture:!0,passive:u}):e.addEventListener(n,t,!0):u!==void 0?e.addEventListener(n,t,{passive:u}):e.addEventListener(n,t,!1)}function qo(e,n,t,r,u){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===u||a.nodeType===8&&a.parentNode===u)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===u||s.nodeType===8&&s.parentNode===u))return;o=o.return}for(;a!==null;){if(o=ft(a),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}a=a.parentNode}}r=r.return}a0(function(){var l=i,c=Ss(t),d=[];e:{var p=j0.get(e);if(p!==void 0){var m=Ts,b=e;switch(e){case"keypress":if(si(t)===0)break e;case"keydown":case"keyup":m=Km;break;case"focusin":b="focus",m=Oo;break;case"focusout":b="blur",m=Oo;break;case"beforeblur":case"afterblur":m=Oo;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Gl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Mm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Xm;break;case P0:case R0:case N0:m=Hm;break;case L0:m=n1;break;case"scroll":m=jm;break;case"wheel":m=r1;break;case"copy":case"cut":case"paste":m=Um;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Ql}var x=(n&4)!==0,v=!x&&e==="scroll",g=x?p!==null?p+"Capture":null:p;x=[];for(var h=l,y;h!==null;){y=h;var k=y.stateNode;if(y.tag===5&&k!==null&&(y=k,g!==null&&(k=Gr(h,g),k!=null&&x.push(Xr(h,k,y)))),v)break;h=h.return}0<x.length&&(p=new m(p,b,null,t,c),d.push({event:p,listeners:x}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",p&&t!==Ca&&(b=t.relatedTarget||t.fromElement)&&(ft(b)||b[An]))break e;if((m||p)&&(p=c.window===c?c:(p=c.ownerDocument)?p.defaultView||p.parentWindow:window,m?(b=t.relatedTarget||t.toElement,m=l,b=b?ft(b):null,b!==null&&(v=Et(b),b!==v||b.tag!==5&&b.tag!==6)&&(b=null)):(m=null,b=l),m!==b)){if(x=Gl,k="onMouseLeave",g="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(x=Ql,k="onPointerLeave",g="onPointerEnter",h="pointer"),v=m==null?p:jt(m),y=b==null?p:jt(b),p=new x(k,h+"leave",m,t,c),p.target=v,p.relatedTarget=y,k=null,ft(c)===l&&(x=new x(g,h+"enter",b,t,c),x.target=y,x.relatedTarget=v,k=x),v=k,m&&b)n:{for(x=m,g=b,h=0,y=x;y;y=Dt(y))h++;for(y=0,k=g;k;k=Dt(k))y++;for(;0<h-y;)x=Dt(x),h--;for(;0<y-h;)g=Dt(g),y--;for(;h--;){if(x===g||g!==null&&x===g.alternate)break n;x=Dt(x),g=Dt(g)}x=null}else x=null;m!==null&&ic(d,p,m,x,!1),b!==null&&v!==null&&ic(d,v,b,x,!0)}}e:{if(p=l?jt(l):window,m=p.nodeName&&p.nodeName.toLowerCase(),m==="select"||m==="input"&&p.type==="file")var _=c1;else if(Jl(p))if(A0)_=h1;else{_=f1;var S=d1}else(m=p.nodeName)&&m.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(_=p1);if(_&&(_=_(e,l))){E0(d,_,t,c);break e}S&&S(e,p,l),e==="focusout"&&(S=p._wrapperState)&&S.controlled&&p.type==="number"&&va(p,"number",p.value)}switch(S=l?jt(l):window,e){case"focusin":(Jl(S)||S.contentEditable==="true")&&(Nt=S,Pa=l,Br=null);break;case"focusout":Br=Pa=Nt=null;break;case"mousedown":Ra=!0;break;case"contextmenu":case"mouseup":case"dragend":Ra=!1,tc(d,t,c);break;case"selectionchange":if(y1)break;case"keydown":case"keyup":tc(d,t,c)}var E;if(Ps)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else Rt?S0(e,t)&&(A="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(_0&&t.locale!=="ko"&&(Rt||A!=="onCompositionStart"?A==="onCompositionEnd"&&Rt&&(E=w0()):(zn=c,Is="value"in zn?zn.value:zn.textContent,Rt=!0)),S=Di(l,A),0<S.length&&(A=new Vl(A,e,null,t,c),d.push({event:A,listeners:S}),E?A.data=E:(E=C0(t),E!==null&&(A.data=E)))),(E=i1?o1(e,t):a1(e,t))&&(l=Di(l,"onBeforeInput"),0<l.length&&(c=new Vl("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:l}),c.data=E))}O0(d,n)})}function Xr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Di(e,n){for(var t=n+"Capture",r=[];e!==null;){var u=e,i=u.stateNode;u.tag===5&&i!==null&&(u=i,i=Gr(e,t),i!=null&&r.unshift(Xr(e,i,u)),i=Gr(e,n),i!=null&&r.push(Xr(e,i,u))),e=e.return}return r}function Dt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ic(e,n,t,r,u){for(var i=n._reactName,o=[];t!==null&&t!==r;){var a=t,s=a.alternate,l=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&l!==null&&(a=l,u?(s=Gr(t,i),s!=null&&o.unshift(Xr(t,s,a))):u||(s=Gr(t,i),s!=null&&o.push(Xr(t,s,a)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var k1=/\r\n?/g,w1=/\u0000|\uFFFD/g;function oc(e){return(typeof e=="string"?e:""+e).replace(k1,`
`).replace(w1,"")}function Gu(e,n,t){if(n=oc(n),oc(e)!==n&&t)throw Error(C(425))}function Ii(){}var Na=null,La=null;function ja(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Oa=typeof setTimeout=="function"?setTimeout:void 0,_1=typeof clearTimeout=="function"?clearTimeout:void 0,ac=typeof Promise=="function"?Promise:void 0,S1=typeof queueMicrotask=="function"?queueMicrotask:typeof ac<"u"?function(e){return ac.resolve(null).then(e).catch(C1)}:Oa;function C1(e){setTimeout(function(){throw e})}function Wo(e,n){var t=n,r=0;do{var u=t.nextSibling;if(e.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"){if(r===0){e.removeChild(u),Yr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=u}while(t);Yr(n)}function Gn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function sc(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var hr=Math.random().toString(36).slice(2),tn="__reactFiber$"+hr,eu="__reactProps$"+hr,An="__reactContainer$"+hr,Ma="__reactEvents$"+hr,E1="__reactListeners$"+hr,A1="__reactHandles$"+hr;function ft(e){var n=e[tn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[An]||t[tn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=sc(e);e!==null;){if(t=e[tn])return t;e=sc(e)}return n}e=t,t=e.parentNode}return null}function xu(e){return e=e[tn]||e[An],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function jt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(C(33))}function io(e){return e[eu]||null}var Ba=[],Ot=-1;function ut(e){return{current:e}}function H(e){0>Ot||(e.current=Ba[Ot],Ba[Ot]=null,Ot--)}function M(e,n){Ot++,Ba[Ot]=e.current,e.current=n}var Xn={},he=ut(Xn),Se=ut(!1),xt=Xn;function er(e,n){var t=e.type.contextTypes;if(!t)return Xn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var u={},i;for(i in t)u[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=u),u}function Ce(e){return e=e.childContextTypes,e!=null}function Ti(){H(Se),H(he)}function lc(e,n,t){if(he.current!==Xn)throw Error(C(168));M(he,n),M(Se,t)}function B0(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var u in r)if(!(u in n))throw Error(C(108,dm(e)||"Unknown",u));return G({},t,r)}function Fi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Xn,xt=he.current,M(he,e),M(Se,Se.current),!0}function cc(e,n,t){var r=e.stateNode;if(!r)throw Error(C(169));t?(e=B0(e,n,xt),r.__reactInternalMemoizedMergedChildContext=e,H(Se),H(he),M(he,e)):H(Se),M(Se,t)}var xn=null,oo=!1,Go=!1;function z0(e){xn===null?xn=[e]:xn.push(e)}function D1(e){oo=!0,z0(e)}function it(){if(!Go&&xn!==null){Go=!0;var e=0,n=O;try{var t=xn;for(O=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}xn=null,oo=!1}catch(u){throw xn!==null&&(xn=xn.slice(e+1)),d0(Cs,it),u}finally{O=n,Go=!1}}return null}var Mt=[],Bt=0,Pi=null,Ri=0,je=[],Oe=0,vt=null,wn=1,_n="";function ct(e,n){Mt[Bt++]=Ri,Mt[Bt++]=Pi,Pi=e,Ri=n}function H0(e,n,t){je[Oe++]=wn,je[Oe++]=_n,je[Oe++]=vt,vt=e;var r=wn;e=_n;var u=32-Ye(r)-1;r&=~(1<<u),t+=1;var i=32-Ye(n)+u;if(30<i){var o=u-u%5;i=(r&(1<<o)-1).toString(32),r>>=o,u-=o,wn=1<<32-Ye(n)+u|t<<u|r,_n=i+e}else wn=1<<i|t<<u|r,_n=e}function Ns(e){e.return!==null&&(ct(e,1),H0(e,1,0))}function Ls(e){for(;e===Pi;)Pi=Mt[--Bt],Mt[Bt]=null,Ri=Mt[--Bt],Mt[Bt]=null;for(;e===vt;)vt=je[--Oe],je[Oe]=null,_n=je[--Oe],je[Oe]=null,wn=je[--Oe],je[Oe]=null}var Fe=null,Te=null,$=!1,Qe=null;function $0(e,n){var t=Me(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function dc(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Fe=e,Te=Gn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Fe=e,Te=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=vt!==null?{id:wn,overflow:_n}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Me(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Fe=e,Te=null,!0):!1;default:return!1}}function za(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ha(e){if($){var n=Te;if(n){var t=n;if(!dc(e,n)){if(za(e))throw Error(C(418));n=Gn(t.nextSibling);var r=Fe;n&&dc(e,n)?$0(r,t):(e.flags=e.flags&-4097|2,$=!1,Fe=e)}}else{if(za(e))throw Error(C(418));e.flags=e.flags&-4097|2,$=!1,Fe=e}}}function fc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Fe=e}function Vu(e){if(e!==Fe)return!1;if(!$)return fc(e),$=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!ja(e.type,e.memoizedProps)),n&&(n=Te)){if(za(e))throw U0(),Error(C(418));for(;n;)$0(e,n),n=Gn(n.nextSibling)}if(fc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Te=Gn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Te=null}}else Te=Fe?Gn(e.stateNode.nextSibling):null;return!0}function U0(){for(var e=Te;e;)e=Gn(e.nextSibling)}function nr(){Te=Fe=null,$=!1}function js(e){Qe===null?Qe=[e]:Qe.push(e)}var I1=Tn.ReactCurrentBatchConfig;function Er(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(C(309));var r=t.stateNode}if(!r)throw Error(C(147,e));var u=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(o){var a=u.refs;o===null?delete a[i]:a[i]=o},n._stringRef=i,n)}if(typeof e!="string")throw Error(C(284));if(!t._owner)throw Error(C(290,e))}return e}function Qu(e,n){throw e=Object.prototype.toString.call(n),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function pc(e){var n=e._init;return n(e._payload)}function q0(e){function n(g,h){if(e){var y=g.deletions;y===null?(g.deletions=[h],g.flags|=16):y.push(h)}}function t(g,h){if(!e)return null;for(;h!==null;)n(g,h),h=h.sibling;return null}function r(g,h){for(g=new Map;h!==null;)h.key!==null?g.set(h.key,h):g.set(h.index,h),h=h.sibling;return g}function u(g,h){return g=Kn(g,h),g.index=0,g.sibling=null,g}function i(g,h,y){return g.index=y,e?(y=g.alternate,y!==null?(y=y.index,y<h?(g.flags|=2,h):y):(g.flags|=2,h)):(g.flags|=1048576,h)}function o(g){return e&&g.alternate===null&&(g.flags|=2),g}function a(g,h,y,k){return h===null||h.tag!==6?(h=Xo(y,g.mode,k),h.return=g,h):(h=u(h,y),h.return=g,h)}function s(g,h,y,k){var _=y.type;return _===Pt?c(g,h,y.props.children,k,y.key):h!==null&&(h.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Nn&&pc(_)===h.type)?(k=u(h,y.props),k.ref=Er(g,h,y),k.return=g,k):(k=mi(y.type,y.key,y.props,null,g.mode,k),k.ref=Er(g,h,y),k.return=g,k)}function l(g,h,y,k){return h===null||h.tag!==4||h.stateNode.containerInfo!==y.containerInfo||h.stateNode.implementation!==y.implementation?(h=ea(y,g.mode,k),h.return=g,h):(h=u(h,y.children||[]),h.return=g,h)}function c(g,h,y,k,_){return h===null||h.tag!==7?(h=yt(y,g.mode,k,_),h.return=g,h):(h=u(h,y),h.return=g,h)}function d(g,h,y){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Xo(""+h,g.mode,y),h.return=g,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ou:return y=mi(h.type,h.key,h.props,null,g.mode,y),y.ref=Er(g,null,h),y.return=g,y;case Ft:return h=ea(h,g.mode,y),h.return=g,h;case Nn:var k=h._init;return d(g,k(h._payload),y)}if(Fr(h)||kr(h))return h=yt(h,g.mode,y,null),h.return=g,h;Qu(g,h)}return null}function p(g,h,y,k){var _=h!==null?h.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return _!==null?null:a(g,h,""+y,k);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ou:return y.key===_?s(g,h,y,k):null;case Ft:return y.key===_?l(g,h,y,k):null;case Nn:return _=y._init,p(g,h,_(y._payload),k)}if(Fr(y)||kr(y))return _!==null?null:c(g,h,y,k,null);Qu(g,y)}return null}function m(g,h,y,k,_){if(typeof k=="string"&&k!==""||typeof k=="number")return g=g.get(y)||null,a(h,g,""+k,_);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Ou:return g=g.get(k.key===null?y:k.key)||null,s(h,g,k,_);case Ft:return g=g.get(k.key===null?y:k.key)||null,l(h,g,k,_);case Nn:var S=k._init;return m(g,h,y,S(k._payload),_)}if(Fr(k)||kr(k))return g=g.get(y)||null,c(h,g,k,_,null);Qu(h,k)}return null}function b(g,h,y,k){for(var _=null,S=null,E=h,A=h=0,P=null;E!==null&&A<y.length;A++){E.index>A?(P=E,E=null):P=E.sibling;var F=p(g,E,y[A],k);if(F===null){E===null&&(E=P);break}e&&E&&F.alternate===null&&n(g,E),h=i(F,h,A),S===null?_=F:S.sibling=F,S=F,E=P}if(A===y.length)return t(g,E),$&&ct(g,A),_;if(E===null){for(;A<y.length;A++)E=d(g,y[A],k),E!==null&&(h=i(E,h,A),S===null?_=E:S.sibling=E,S=E);return $&&ct(g,A),_}for(E=r(g,E);A<y.length;A++)P=m(E,g,A,y[A],k),P!==null&&(e&&P.alternate!==null&&E.delete(P.key===null?A:P.key),h=i(P,h,A),S===null?_=P:S.sibling=P,S=P);return e&&E.forEach(function(ne){return n(g,ne)}),$&&ct(g,A),_}function x(g,h,y,k){var _=kr(y);if(typeof _!="function")throw Error(C(150));if(y=_.call(y),y==null)throw Error(C(151));for(var S=_=null,E=h,A=h=0,P=null,F=y.next();E!==null&&!F.done;A++,F=y.next()){E.index>A?(P=E,E=null):P=E.sibling;var ne=p(g,E,F.value,k);if(ne===null){E===null&&(E=P);break}e&&E&&ne.alternate===null&&n(g,E),h=i(ne,h,A),S===null?_=ne:S.sibling=ne,S=ne,E=P}if(F.done)return t(g,E),$&&ct(g,A),_;if(E===null){for(;!F.done;A++,F=y.next())F=d(g,F.value,k),F!==null&&(h=i(F,h,A),S===null?_=F:S.sibling=F,S=F);return $&&ct(g,A),_}for(E=r(g,E);!F.done;A++,F=y.next())F=m(E,g,A,F.value,k),F!==null&&(e&&F.alternate!==null&&E.delete(F.key===null?A:F.key),h=i(F,h,A),S===null?_=F:S.sibling=F,S=F);return e&&E.forEach(function(ot){return n(g,ot)}),$&&ct(g,A),_}function v(g,h,y,k){if(typeof y=="object"&&y!==null&&y.type===Pt&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Ou:e:{for(var _=y.key,S=h;S!==null;){if(S.key===_){if(_=y.type,_===Pt){if(S.tag===7){t(g,S.sibling),h=u(S,y.props.children),h.return=g,g=h;break e}}else if(S.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Nn&&pc(_)===S.type){t(g,S.sibling),h=u(S,y.props),h.ref=Er(g,S,y),h.return=g,g=h;break e}t(g,S);break}else n(g,S);S=S.sibling}y.type===Pt?(h=yt(y.props.children,g.mode,k,y.key),h.return=g,g=h):(k=mi(y.type,y.key,y.props,null,g.mode,k),k.ref=Er(g,h,y),k.return=g,g=k)}return o(g);case Ft:e:{for(S=y.key;h!==null;){if(h.key===S)if(h.tag===4&&h.stateNode.containerInfo===y.containerInfo&&h.stateNode.implementation===y.implementation){t(g,h.sibling),h=u(h,y.children||[]),h.return=g,g=h;break e}else{t(g,h);break}else n(g,h);h=h.sibling}h=ea(y,g.mode,k),h.return=g,g=h}return o(g);case Nn:return S=y._init,v(g,h,S(y._payload),k)}if(Fr(y))return b(g,h,y,k);if(kr(y))return x(g,h,y,k);Qu(g,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,h!==null&&h.tag===6?(t(g,h.sibling),h=u(h,y),h.return=g,g=h):(t(g,h),h=Xo(y,g.mode,k),h.return=g,g=h),o(g)):t(g,h)}return v}var tr=q0(!0),W0=q0(!1),Ni=ut(null),Li=null,zt=null,Os=null;function Ms(){Os=zt=Li=null}function Bs(e){var n=Ni.current;H(Ni),e._currentValue=n}function $a(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Kt(e,n){Li=e,Os=zt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(we=!0),e.firstContext=null)}function He(e){var n=e._currentValue;if(Os!==e)if(e={context:e,memoizedValue:n,next:null},zt===null){if(Li===null)throw Error(C(308));zt=e,Li.dependencies={lanes:0,firstContext:e}}else zt=zt.next=e;return n}var pt=null;function zs(e){pt===null?pt=[e]:pt.push(e)}function G0(e,n,t,r){var u=n.interleaved;return u===null?(t.next=t,zs(n)):(t.next=u.next,u.next=t),n.interleaved=t,Dn(e,r)}function Dn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Ln=!1;function Hs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function V0(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Sn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Vn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,j&2){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,Dn(e,t)}return u=r.interleaved,u===null?(n.next=n,zs(r)):(n.next=u.next,u.next=n),r.interleaved=n,Dn(e,t)}function li(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Es(e,t)}}function hc(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var u=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?u=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?u=i=n:i=i.next=n}else u=i=n;t={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function ji(e,n,t,r){var u=e.updateQueue;Ln=!1;var i=u.firstBaseUpdate,o=u.lastBaseUpdate,a=u.shared.pending;if(a!==null){u.shared.pending=null;var s=a,l=s.next;s.next=null,o===null?i=l:o.next=l,o=s;var c=e.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=l:a.next=l,c.lastBaseUpdate=s))}if(i!==null){var d=u.baseState;o=0,c=l=s=null,a=i;do{var p=a.lane,m=a.eventTime;if((r&p)===p){c!==null&&(c=c.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var b=e,x=a;switch(p=n,m=t,x.tag){case 1:if(b=x.payload,typeof b=="function"){d=b.call(m,d,p);break e}d=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=x.payload,p=typeof b=="function"?b.call(m,d,p):b,p==null)break e;d=G({},d,p);break e;case 2:Ln=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,p=u.effects,p===null?u.effects=[a]:p.push(a))}else m={eventTime:m,lane:p,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(l=c=m,s=d):c=c.next=m,o|=p;if(a=a.next,a===null){if(a=u.shared.pending,a===null)break;p=a,a=p.next,p.next=null,u.lastBaseUpdate=p,u.shared.pending=null}}while(!0);if(c===null&&(s=d),u.baseState=s,u.firstBaseUpdate=l,u.lastBaseUpdate=c,n=u.shared.interleaved,n!==null){u=n;do o|=u.lane,u=u.next;while(u!==n)}else i===null&&(u.shared.lanes=0);wt|=o,e.lanes=o,e.memoizedState=d}}function mc(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],u=r.callback;if(u!==null){if(r.callback=null,r=t,typeof u!="function")throw Error(C(191,u));u.call(r)}}}var vu={},sn=ut(vu),nu=ut(vu),tu=ut(vu);function ht(e){if(e===vu)throw Error(C(174));return e}function $s(e,n){switch(M(tu,n),M(nu,e),M(sn,vu),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:wa(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=wa(n,e)}H(sn),M(sn,n)}function rr(){H(sn),H(nu),H(tu)}function Q0(e){ht(tu.current);var n=ht(sn.current),t=wa(n,e.type);n!==t&&(M(nu,e),M(sn,t))}function Us(e){nu.current===e&&(H(sn),H(nu))}var U=ut(0);function Oi(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Vo=[];function qs(){for(var e=0;e<Vo.length;e++)Vo[e]._workInProgressVersionPrimary=null;Vo.length=0}var ci=Tn.ReactCurrentDispatcher,Qo=Tn.ReactCurrentBatchConfig,kt=0,q=null,X=null,ue=null,Mi=!1,zr=!1,ru=0,T1=0;function de(){throw Error(C(321))}function Ws(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Je(e[t],n[t]))return!1;return!0}function Gs(e,n,t,r,u,i){if(kt=i,q=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ci.current=e===null||e.memoizedState===null?N1:L1,e=t(r,u),zr){i=0;do{if(zr=!1,ru=0,25<=i)throw Error(C(301));i+=1,ue=X=null,n.updateQueue=null,ci.current=j1,e=t(r,u)}while(zr)}if(ci.current=Bi,n=X!==null&&X.next!==null,kt=0,ue=X=q=null,Mi=!1,n)throw Error(C(300));return e}function Vs(){var e=ru!==0;return ru=0,e}function nn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ue===null?q.memoizedState=ue=e:ue=ue.next=e,ue}function $e(){if(X===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=X.next;var n=ue===null?q.memoizedState:ue.next;if(n!==null)ue=n,X=e;else{if(e===null)throw Error(C(310));X=e,e={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},ue===null?q.memoizedState=ue=e:ue=ue.next=e}return ue}function uu(e,n){return typeof n=="function"?n(e):n}function Yo(e){var n=$e(),t=n.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var r=X,u=r.baseQueue,i=t.pending;if(i!==null){if(u!==null){var o=u.next;u.next=i.next,i.next=o}r.baseQueue=u=i,t.pending=null}if(u!==null){i=u.next,r=r.baseState;var a=o=null,s=null,l=i;do{var c=l.lane;if((kt&c)===c)s!==null&&(s=s.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),r=l.hasEagerState?l.eagerState:e(r,l.action);else{var d={lane:c,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};s===null?(a=s=d,o=r):s=s.next=d,q.lanes|=c,wt|=c}l=l.next}while(l!==null&&l!==i);s===null?o=r:s.next=a,Je(r,n.memoizedState)||(we=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=s,t.lastRenderedState=r}if(e=t.interleaved,e!==null){u=e;do i=u.lane,q.lanes|=i,wt|=i,u=u.next;while(u!==e)}else u===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Ko(e){var n=$e(),t=n.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var r=t.dispatch,u=t.pending,i=n.memoizedState;if(u!==null){t.pending=null;var o=u=u.next;do i=e(i,o.action),o=o.next;while(o!==u);Je(i,n.memoizedState)||(we=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function Y0(){}function K0(e,n){var t=q,r=$e(),u=n(),i=!Je(r.memoizedState,u);if(i&&(r.memoizedState=u,we=!0),r=r.queue,Qs(X0.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||ue!==null&&ue.memoizedState.tag&1){if(t.flags|=2048,iu(9,Z0.bind(null,t,r,u,n),void 0,null),oe===null)throw Error(C(349));kt&30||J0(t,n,u)}return u}function J0(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=q.updateQueue,n===null?(n={lastEffect:null,stores:null},q.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Z0(e,n,t,r){n.value=t,n.getSnapshot=r,ef(n)&&nf(e)}function X0(e,n,t){return t(function(){ef(n)&&nf(e)})}function ef(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Je(e,t)}catch{return!0}}function nf(e){var n=Dn(e,1);n!==null&&Ke(n,e,1,-1)}function gc(e){var n=nn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:uu,lastRenderedState:e},n.queue=e,e=e.dispatch=R1.bind(null,q,e),[n.memoizedState,e]}function iu(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=q.updateQueue,n===null?(n={lastEffect:null,stores:null},q.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function tf(){return $e().memoizedState}function di(e,n,t,r){var u=nn();q.flags|=e,u.memoizedState=iu(1|n,t,void 0,r===void 0?null:r)}function ao(e,n,t,r){var u=$e();r=r===void 0?null:r;var i=void 0;if(X!==null){var o=X.memoizedState;if(i=o.destroy,r!==null&&Ws(r,o.deps)){u.memoizedState=iu(n,t,i,r);return}}q.flags|=e,u.memoizedState=iu(1|n,t,i,r)}function yc(e,n){return di(8390656,8,e,n)}function Qs(e,n){return ao(2048,8,e,n)}function rf(e,n){return ao(4,2,e,n)}function uf(e,n){return ao(4,4,e,n)}function of(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function af(e,n,t){return t=t!=null?t.concat([e]):null,ao(4,4,of.bind(null,n,e),t)}function Ys(){}function sf(e,n){var t=$e();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ws(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function lf(e,n){var t=$e();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ws(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function cf(e,n,t){return kt&21?(Je(t,n)||(t=h0(),q.lanes|=t,wt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,we=!0),e.memoizedState=t)}function F1(e,n){var t=O;O=t!==0&&4>t?t:4,e(!0);var r=Qo.transition;Qo.transition={};try{e(!1),n()}finally{O=t,Qo.transition=r}}function df(){return $e().memoizedState}function P1(e,n,t){var r=Yn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},ff(e))pf(n,t);else if(t=G0(e,n,t,r),t!==null){var u=ye();Ke(t,e,r,u),hf(t,n,r)}}function R1(e,n,t){var r=Yn(e),u={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(ff(e))pf(n,u);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,a=i(o,t);if(u.hasEagerState=!0,u.eagerState=a,Je(a,o)){var s=n.interleaved;s===null?(u.next=u,zs(n)):(u.next=s.next,s.next=u),n.interleaved=u;return}}catch{}finally{}t=G0(e,n,u,r),t!==null&&(u=ye(),Ke(t,e,r,u),hf(t,n,r))}}function ff(e){var n=e.alternate;return e===q||n!==null&&n===q}function pf(e,n){zr=Mi=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function hf(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Es(e,t)}}var Bi={readContext:He,useCallback:de,useContext:de,useEffect:de,useImperativeHandle:de,useInsertionEffect:de,useLayoutEffect:de,useMemo:de,useReducer:de,useRef:de,useState:de,useDebugValue:de,useDeferredValue:de,useTransition:de,useMutableSource:de,useSyncExternalStore:de,useId:de,unstable_isNewReconciler:!1},N1={readContext:He,useCallback:function(e,n){return nn().memoizedState=[e,n===void 0?null:n],e},useContext:He,useEffect:yc,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,di(4194308,4,of.bind(null,n,e),t)},useLayoutEffect:function(e,n){return di(4194308,4,e,n)},useInsertionEffect:function(e,n){return di(4,2,e,n)},useMemo:function(e,n){var t=nn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=nn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=P1.bind(null,q,e),[r.memoizedState,e]},useRef:function(e){var n=nn();return e={current:e},n.memoizedState=e},useState:gc,useDebugValue:Ys,useDeferredValue:function(e){return nn().memoizedState=e},useTransition:function(){var e=gc(!1),n=e[0];return e=F1.bind(null,e[1]),nn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=q,u=nn();if($){if(t===void 0)throw Error(C(407));t=t()}else{if(t=n(),oe===null)throw Error(C(349));kt&30||J0(r,n,t)}u.memoizedState=t;var i={value:t,getSnapshot:n};return u.queue=i,yc(X0.bind(null,r,i,e),[e]),r.flags|=2048,iu(9,Z0.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=nn(),n=oe.identifierPrefix;if($){var t=_n,r=wn;t=(r&~(1<<32-Ye(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=ru++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=T1++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},L1={readContext:He,useCallback:sf,useContext:He,useEffect:Qs,useImperativeHandle:af,useInsertionEffect:rf,useLayoutEffect:uf,useMemo:lf,useReducer:Yo,useRef:tf,useState:function(){return Yo(uu)},useDebugValue:Ys,useDeferredValue:function(e){var n=$e();return cf(n,X.memoizedState,e)},useTransition:function(){var e=Yo(uu)[0],n=$e().memoizedState;return[e,n]},useMutableSource:Y0,useSyncExternalStore:K0,useId:df,unstable_isNewReconciler:!1},j1={readContext:He,useCallback:sf,useContext:He,useEffect:Qs,useImperativeHandle:af,useInsertionEffect:rf,useLayoutEffect:uf,useMemo:lf,useReducer:Ko,useRef:tf,useState:function(){return Ko(uu)},useDebugValue:Ys,useDeferredValue:function(e){var n=$e();return X===null?n.memoizedState=e:cf(n,X.memoizedState,e)},useTransition:function(){var e=Ko(uu)[0],n=$e().memoizedState;return[e,n]},useMutableSource:Y0,useSyncExternalStore:K0,useId:df,unstable_isNewReconciler:!1};function Ge(e,n){if(e&&e.defaultProps){n=G({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Ua(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:G({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var so={isMounted:function(e){return(e=e._reactInternals)?Et(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ye(),u=Yn(e),i=Sn(r,u);i.payload=n,t!=null&&(i.callback=t),n=Vn(e,i,u),n!==null&&(Ke(n,e,u,r),li(n,e,u))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ye(),u=Yn(e),i=Sn(r,u);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=Vn(e,i,u),n!==null&&(Ke(n,e,u,r),li(n,e,u))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ye(),r=Yn(e),u=Sn(t,r);u.tag=2,n!=null&&(u.callback=n),n=Vn(e,u,r),n!==null&&(Ke(n,e,r,t),li(n,e,r))}};function bc(e,n,t,r,u,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):n.prototype&&n.prototype.isPureReactComponent?!Jr(t,r)||!Jr(u,i):!0}function mf(e,n,t){var r=!1,u=Xn,i=n.contextType;return typeof i=="object"&&i!==null?i=He(i):(u=Ce(n)?xt:he.current,r=n.contextTypes,i=(r=r!=null)?er(e,u):Xn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=so,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=u,e.__reactInternalMemoizedMaskedChildContext=i),n}function xc(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&so.enqueueReplaceState(n,n.state,null)}function qa(e,n,t,r){var u=e.stateNode;u.props=t,u.state=e.memoizedState,u.refs={},Hs(e);var i=n.contextType;typeof i=="object"&&i!==null?u.context=He(i):(i=Ce(n)?xt:he.current,u.context=er(e,i)),u.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Ua(e,n,i,t),u.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(n=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),n!==u.state&&so.enqueueReplaceState(u,u.state,null),ji(e,t,u,r),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308)}function ur(e,n){try{var t="",r=n;do t+=cm(r),r=r.return;while(r);var u=t}catch(i){u=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:u,digest:null}}function Jo(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Wa(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var O1=typeof WeakMap=="function"?WeakMap:Map;function gf(e,n,t){t=Sn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Hi||(Hi=!0,ns=r),Wa(e,n)},t}function yf(e,n,t){t=Sn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var u=n.value;t.payload=function(){return r(u)},t.callback=function(){Wa(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Wa(e,n),typeof r!="function"&&(Qn===null?Qn=new Set([this]):Qn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function vc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new O1;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(t)||(u.add(t),e=J1.bind(null,e,n,t),n.then(e,e))}function kc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function wc(e,n,t,r,u){return e.mode&1?(e.flags|=65536,e.lanes=u,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Sn(-1,1),n.tag=2,Vn(t,n,1))),t.lanes|=1),e)}var M1=Tn.ReactCurrentOwner,we=!1;function ge(e,n,t,r){n.child=e===null?W0(n,null,t,r):tr(n,e.child,t,r)}function _c(e,n,t,r,u){t=t.render;var i=n.ref;return Kt(n,u),r=Gs(e,n,t,r,i,u),t=Vs(),e!==null&&!we?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~u,In(e,n,u)):($&&t&&Ns(n),n.flags|=1,ge(e,n,r,u),n.child)}function Sc(e,n,t,r,u){if(e===null){var i=t.type;return typeof i=="function"&&!rl(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,bf(e,n,i,r,u)):(e=mi(t.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&u)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Jr,t(o,r)&&e.ref===n.ref)return In(e,n,u)}return n.flags|=1,e=Kn(i,r),e.ref=n.ref,e.return=n,n.child=e}function bf(e,n,t,r,u){if(e!==null){var i=e.memoizedProps;if(Jr(i,r)&&e.ref===n.ref)if(we=!1,n.pendingProps=r=i,(e.lanes&u)!==0)e.flags&131072&&(we=!0);else return n.lanes=e.lanes,In(e,n,u)}return Ga(e,n,t,r,u)}function xf(e,n,t){var r=n.pendingProps,u=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},M($t,Ie),Ie|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,M($t,Ie),Ie|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,M($t,Ie),Ie|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,M($t,Ie),Ie|=r;return ge(e,n,u,t),n.child}function vf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Ga(e,n,t,r,u){var i=Ce(t)?xt:he.current;return i=er(n,i),Kt(n,u),t=Gs(e,n,t,r,i,u),r=Vs(),e!==null&&!we?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~u,In(e,n,u)):($&&r&&Ns(n),n.flags|=1,ge(e,n,t,u),n.child)}function Cc(e,n,t,r,u){if(Ce(t)){var i=!0;Fi(n)}else i=!1;if(Kt(n,u),n.stateNode===null)fi(e,n),mf(n,t,r),qa(n,t,r,u),r=!0;else if(e===null){var o=n.stateNode,a=n.memoizedProps;o.props=a;var s=o.context,l=t.contextType;typeof l=="object"&&l!==null?l=He(l):(l=Ce(t)?xt:he.current,l=er(n,l));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||s!==l)&&xc(n,o,r,l),Ln=!1;var p=n.memoizedState;o.state=p,ji(n,r,o,u),s=n.memoizedState,a!==r||p!==s||Se.current||Ln?(typeof c=="function"&&(Ua(n,t,c,r),s=n.memoizedState),(a=Ln||bc(n,t,a,r,p,s,l))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=s),o.props=r,o.state=s,o.context=l,r=a):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,V0(e,n),a=n.memoizedProps,l=n.type===n.elementType?a:Ge(n.type,a),o.props=l,d=n.pendingProps,p=o.context,s=t.contextType,typeof s=="object"&&s!==null?s=He(s):(s=Ce(t)?xt:he.current,s=er(n,s));var m=t.getDerivedStateFromProps;(c=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||p!==s)&&xc(n,o,r,s),Ln=!1,p=n.memoizedState,o.state=p,ji(n,r,o,u);var b=n.memoizedState;a!==d||p!==b||Se.current||Ln?(typeof m=="function"&&(Ua(n,t,m,r),b=n.memoizedState),(l=Ln||bc(n,t,l,r,p,b,s)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,b,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,b,s)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=b),o.props=r,o.state=b,o.context=s,r=l):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),r=!1)}return Va(e,n,t,r,i,u)}function Va(e,n,t,r,u,i){vf(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return u&&cc(n,t,!1),In(e,n,i);r=n.stateNode,M1.current=n;var a=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=tr(n,e.child,null,i),n.child=tr(n,null,a,i)):ge(e,n,a,i),n.memoizedState=r.state,u&&cc(n,t,!0),n.child}function kf(e){var n=e.stateNode;n.pendingContext?lc(e,n.pendingContext,n.pendingContext!==n.context):n.context&&lc(e,n.context,!1),$s(e,n.containerInfo)}function Ec(e,n,t,r,u){return nr(),js(u),n.flags|=256,ge(e,n,t,r),n.child}var Qa={dehydrated:null,treeContext:null,retryLane:0};function Ya(e){return{baseLanes:e,cachePool:null,transitions:null}}function wf(e,n,t){var r=n.pendingProps,u=U.current,i=!1,o=(n.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(u&2)!==0),a?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(u|=1),M(U,u&1),e===null)return Ha(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,i?(r=n.mode,i=n.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=fo(o,r,0,null),e=yt(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=Ya(t),n.memoizedState=Qa,e):Ks(n,o));if(u=e.memoizedState,u!==null&&(a=u.dehydrated,a!==null))return B1(e,n,o,r,a,u,t);if(i){i=r.fallback,o=n.mode,u=e.child,a=u.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&n.child!==u?(r=n.child,r.childLanes=0,r.pendingProps=s,n.deletions=null):(r=Kn(u,s),r.subtreeFlags=u.subtreeFlags&14680064),a!==null?i=Kn(a,i):(i=yt(i,o,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,o=e.child.memoizedState,o=o===null?Ya(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~t,n.memoizedState=Qa,r}return i=e.child,e=i.sibling,r=Kn(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Ks(e,n){return n=fo({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Yu(e,n,t,r){return r!==null&&js(r),tr(n,e.child,null,t),e=Ks(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function B1(e,n,t,r,u,i,o){if(t)return n.flags&256?(n.flags&=-257,r=Jo(Error(C(422))),Yu(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,u=n.mode,r=fo({mode:"visible",children:r.children},u,0,null),i=yt(i,u,o,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&tr(n,e.child,null,o),n.child.memoizedState=Ya(o),n.memoizedState=Qa,i);if(!(n.mode&1))return Yu(e,n,o,null);if(u.data==="$!"){if(r=u.nextSibling&&u.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(C(419)),r=Jo(i,r,void 0),Yu(e,n,o,r)}if(a=(o&e.childLanes)!==0,we||a){if(r=oe,r!==null){switch(o&-o){case 4:u=2;break;case 16:u=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:u=32;break;case 536870912:u=268435456;break;default:u=0}u=u&(r.suspendedLanes|o)?0:u,u!==0&&u!==i.retryLane&&(i.retryLane=u,Dn(e,u),Ke(r,e,u,-1))}return tl(),r=Jo(Error(C(421))),Yu(e,n,o,r)}return u.data==="$?"?(n.flags|=128,n.child=e.child,n=Z1.bind(null,e),u._reactRetry=n,null):(e=i.treeContext,Te=Gn(u.nextSibling),Fe=n,$=!0,Qe=null,e!==null&&(je[Oe++]=wn,je[Oe++]=_n,je[Oe++]=vt,wn=e.id,_n=e.overflow,vt=n),n=Ks(n,r.children),n.flags|=4096,n)}function Ac(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),$a(e.return,n,t)}function Zo(e,n,t,r,u){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:u}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=u)}function _f(e,n,t){var r=n.pendingProps,u=r.revealOrder,i=r.tail;if(ge(e,n,r.children,t),r=U.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ac(e,t,n);else if(e.tag===19)Ac(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(M(U,r),!(n.mode&1))n.memoizedState=null;else switch(u){case"forwards":for(t=n.child,u=null;t!==null;)e=t.alternate,e!==null&&Oi(e)===null&&(u=t),t=t.sibling;t=u,t===null?(u=n.child,n.child=null):(u=t.sibling,t.sibling=null),Zo(n,!1,u,t,i);break;case"backwards":for(t=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Oi(e)===null){n.child=u;break}e=u.sibling,u.sibling=t,t=u,u=e}Zo(n,!0,t,null,i);break;case"together":Zo(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function fi(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function In(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),wt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(C(153));if(n.child!==null){for(e=n.child,t=Kn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Kn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function z1(e,n,t){switch(n.tag){case 3:kf(n),nr();break;case 5:Q0(n);break;case 1:Ce(n.type)&&Fi(n);break;case 4:$s(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,u=n.memoizedProps.value;M(Ni,r._currentValue),r._currentValue=u;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(M(U,U.current&1),n.flags|=128,null):t&n.child.childLanes?wf(e,n,t):(M(U,U.current&1),e=In(e,n,t),e!==null?e.sibling:null);M(U,U.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return _f(e,n,t);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),M(U,U.current),r)break;return null;case 22:case 23:return n.lanes=0,xf(e,n,t)}return In(e,n,t)}var Sf,Ka,Cf,Ef;Sf=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ka=function(){};Cf=function(e,n,t,r){var u=e.memoizedProps;if(u!==r){e=n.stateNode,ht(sn.current);var i=null;switch(t){case"input":u=ba(e,u),r=ba(e,r),i=[];break;case"select":u=G({},u,{value:void 0}),r=G({},r,{value:void 0}),i=[];break;case"textarea":u=ka(e,u),r=ka(e,r),i=[];break;default:typeof u.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ii)}_a(t,r);var o;t=null;for(l in u)if(!r.hasOwnProperty(l)&&u.hasOwnProperty(l)&&u[l]!=null)if(l==="style"){var a=u[l];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(qr.hasOwnProperty(l)?i||(i=[]):(i=i||[]).push(l,null));for(l in r){var s=r[l];if(a=u!=null?u[l]:void 0,r.hasOwnProperty(l)&&s!==a&&(s!=null||a!=null))if(l==="style")if(a){for(o in a)!a.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in s)s.hasOwnProperty(o)&&a[o]!==s[o]&&(t||(t={}),t[o]=s[o])}else t||(i||(i=[]),i.push(l,t)),t=s;else l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(i=i||[]).push(l,s)):l==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(l,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(qr.hasOwnProperty(l)?(s!=null&&l==="onScroll"&&z("scroll",e),i||a===s||(i=[])):(i=i||[]).push(l,s))}t&&(i=i||[]).push("style",t);var l=i;(n.updateQueue=l)&&(n.flags|=4)}};Ef=function(e,n,t,r){t!==r&&(n.flags|=4)};function Ar(e,n){if(!$)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function fe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var u=e.child;u!==null;)t|=u.lanes|u.childLanes,r|=u.subtreeFlags&14680064,r|=u.flags&14680064,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)t|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function H1(e,n,t){var r=n.pendingProps;switch(Ls(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fe(n),null;case 1:return Ce(n.type)&&Ti(),fe(n),null;case 3:return r=n.stateNode,rr(),H(Se),H(he),qs(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Vu(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Qe!==null&&(us(Qe),Qe=null))),Ka(e,n),fe(n),null;case 5:Us(n);var u=ht(tu.current);if(t=n.type,e!==null&&n.stateNode!=null)Cf(e,n,t,r,u),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(C(166));return fe(n),null}if(e=ht(sn.current),Vu(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[tn]=n,r[eu]=i,e=(n.mode&1)!==0,t){case"dialog":z("cancel",r),z("close",r);break;case"iframe":case"object":case"embed":z("load",r);break;case"video":case"audio":for(u=0;u<Rr.length;u++)z(Rr[u],r);break;case"source":z("error",r);break;case"img":case"image":case"link":z("error",r),z("load",r);break;case"details":z("toggle",r);break;case"input":jl(r,i),z("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},z("invalid",r);break;case"textarea":Ml(r,i),z("invalid",r)}_a(t,i),u=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Gu(r.textContent,a,e),u=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Gu(r.textContent,a,e),u=["children",""+a]):qr.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&z("scroll",r)}switch(t){case"input":Mu(r),Ol(r,i,!0);break;case"textarea":Mu(r),Bl(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Ii)}r=u,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=u.nodeType===9?u:u.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Xd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[tn]=n,e[eu]=r,Sf(e,n,!1,!1),n.stateNode=e;e:{switch(o=Sa(t,r),t){case"dialog":z("cancel",e),z("close",e),u=r;break;case"iframe":case"object":case"embed":z("load",e),u=r;break;case"video":case"audio":for(u=0;u<Rr.length;u++)z(Rr[u],e);u=r;break;case"source":z("error",e),u=r;break;case"img":case"image":case"link":z("error",e),z("load",e),u=r;break;case"details":z("toggle",e),u=r;break;case"input":jl(e,r),u=ba(e,r),z("invalid",e);break;case"option":u=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},u=G({},r,{value:void 0}),z("invalid",e);break;case"textarea":Ml(e,r),u=ka(e,r),z("invalid",e);break;default:u=r}_a(t,u),a=u;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="style"?t0(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&e0(e,s)):i==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&Wr(e,s):typeof s=="number"&&Wr(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(qr.hasOwnProperty(i)?s!=null&&i==="onScroll"&&z("scroll",e):s!=null&&vs(e,i,s,o))}switch(t){case"input":Mu(e),Ol(e,r,!1);break;case"textarea":Mu(e),Bl(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Zn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Gt(e,!!r.multiple,i,!1):r.defaultValue!=null&&Gt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof u.onClick=="function"&&(e.onclick=Ii)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return fe(n),null;case 6:if(e&&n.stateNode!=null)Ef(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(C(166));if(t=ht(tu.current),ht(sn.current),Vu(n)){if(r=n.stateNode,t=n.memoizedProps,r[tn]=n,(i=r.nodeValue!==t)&&(e=Fe,e!==null))switch(e.tag){case 3:Gu(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Gu(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[tn]=n,n.stateNode=r}return fe(n),null;case 13:if(H(U),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if($&&Te!==null&&n.mode&1&&!(n.flags&128))U0(),nr(),n.flags|=98560,i=!1;else if(i=Vu(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(C(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(C(317));i[tn]=n}else nr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;fe(n),i=!1}else Qe!==null&&(us(Qe),Qe=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||U.current&1?ee===0&&(ee=3):tl())),n.updateQueue!==null&&(n.flags|=4),fe(n),null);case 4:return rr(),Ka(e,n),e===null&&Zr(n.stateNode.containerInfo),fe(n),null;case 10:return Bs(n.type._context),fe(n),null;case 17:return Ce(n.type)&&Ti(),fe(n),null;case 19:if(H(U),i=n.memoizedState,i===null)return fe(n),null;if(r=(n.flags&128)!==0,o=i.rendering,o===null)if(r)Ar(i,!1);else{if(ee!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Oi(e),o!==null){for(n.flags|=128,Ar(i,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return M(U,U.current&1|2),n.child}e=e.sibling}i.tail!==null&&K()>ir&&(n.flags|=128,r=!0,Ar(i,!1),n.lanes=4194304)}else{if(!r)if(e=Oi(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Ar(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!$)return fe(n),null}else 2*K()-i.renderingStartTime>ir&&t!==1073741824&&(n.flags|=128,r=!0,Ar(i,!1),n.lanes=4194304);i.isBackwards?(o.sibling=n.child,n.child=o):(t=i.last,t!==null?t.sibling=o:n.child=o,i.last=o)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=K(),n.sibling=null,t=U.current,M(U,r?t&1|2:t&1),n):(fe(n),null);case 22:case 23:return nl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?Ie&1073741824&&(fe(n),n.subtreeFlags&6&&(n.flags|=8192)):fe(n),null;case 24:return null;case 25:return null}throw Error(C(156,n.tag))}function $1(e,n){switch(Ls(n),n.tag){case 1:return Ce(n.type)&&Ti(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return rr(),H(Se),H(he),qs(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Us(n),null;case 13:if(H(U),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(C(340));nr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return H(U),null;case 4:return rr(),null;case 10:return Bs(n.type._context),null;case 22:case 23:return nl(),null;case 24:return null;default:return null}}var Ku=!1,pe=!1,U1=typeof WeakSet=="function"?WeakSet:Set,D=null;function Ht(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){V(e,n,r)}else t.current=null}function Ja(e,n,t){try{t()}catch(r){V(e,n,r)}}var Dc=!1;function q1(e,n){if(Na=Ei,e=T0(),Rs(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var u=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,a=-1,s=-1,l=0,c=0,d=e,p=null;n:for(;;){for(var m;d!==t||u!==0&&d.nodeType!==3||(a=o+u),d!==i||r!==0&&d.nodeType!==3||(s=o+r),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)p=d,d=m;for(;;){if(d===e)break n;if(p===t&&++l===u&&(a=o),p===i&&++c===r&&(s=o),(m=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=m}t=a===-1||s===-1?null:{start:a,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(La={focusedElem:e,selectionRange:t},Ei=!1,D=n;D!==null;)if(n=D,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,D=e;else for(;D!==null;){n=D;try{var b=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var x=b.memoizedProps,v=b.memoizedState,g=n.stateNode,h=g.getSnapshotBeforeUpdate(n.elementType===n.type?x:Ge(n.type,x),v);g.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var y=n.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(C(163))}}catch(k){V(n,n.return,k)}if(e=n.sibling,e!==null){e.return=n.return,D=e;break}D=n.return}return b=Dc,Dc=!1,b}function Hr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var u=r=r.next;do{if((u.tag&e)===e){var i=u.destroy;u.destroy=void 0,i!==void 0&&Ja(n,t,i)}u=u.next}while(u!==r)}}function lo(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Za(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Af(e){var n=e.alternate;n!==null&&(e.alternate=null,Af(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[tn],delete n[eu],delete n[Ma],delete n[E1],delete n[A1])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Df(e){return e.tag===5||e.tag===3||e.tag===4}function Ic(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Df(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xa(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ii));else if(r!==4&&(e=e.child,e!==null))for(Xa(e,n,t),e=e.sibling;e!==null;)Xa(e,n,t),e=e.sibling}function es(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(es(e,n,t),e=e.sibling;e!==null;)es(e,n,t),e=e.sibling}var se=null,Ve=!1;function Pn(e,n,t){for(t=t.child;t!==null;)If(e,n,t),t=t.sibling}function If(e,n,t){if(an&&typeof an.onCommitFiberUnmount=="function")try{an.onCommitFiberUnmount(no,t)}catch{}switch(t.tag){case 5:pe||Ht(t,n);case 6:var r=se,u=Ve;se=null,Pn(e,n,t),se=r,Ve=u,se!==null&&(Ve?(e=se,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):se.removeChild(t.stateNode));break;case 18:se!==null&&(Ve?(e=se,t=t.stateNode,e.nodeType===8?Wo(e.parentNode,t):e.nodeType===1&&Wo(e,t),Yr(e)):Wo(se,t.stateNode));break;case 4:r=se,u=Ve,se=t.stateNode.containerInfo,Ve=!0,Pn(e,n,t),se=r,Ve=u;break;case 0:case 11:case 14:case 15:if(!pe&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){u=r=r.next;do{var i=u,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ja(t,n,o),u=u.next}while(u!==r)}Pn(e,n,t);break;case 1:if(!pe&&(Ht(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){V(t,n,a)}Pn(e,n,t);break;case 21:Pn(e,n,t);break;case 22:t.mode&1?(pe=(r=pe)||t.memoizedState!==null,Pn(e,n,t),pe=r):Pn(e,n,t);break;default:Pn(e,n,t)}}function Tc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new U1),n.forEach(function(r){var u=X1.bind(null,e,r);t.has(r)||(t.add(r),r.then(u,u))})}}function We(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var u=t[r];try{var i=e,o=n,a=o;e:for(;a!==null;){switch(a.tag){case 5:se=a.stateNode,Ve=!1;break e;case 3:se=a.stateNode.containerInfo,Ve=!0;break e;case 4:se=a.stateNode.containerInfo,Ve=!0;break e}a=a.return}if(se===null)throw Error(C(160));If(i,o,u),se=null,Ve=!1;var s=u.alternate;s!==null&&(s.return=null),u.return=null}catch(l){V(u,n,l)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Tf(n,e),n=n.sibling}function Tf(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(We(n,e),en(e),r&4){try{Hr(3,e,e.return),lo(3,e)}catch(x){V(e,e.return,x)}try{Hr(5,e,e.return)}catch(x){V(e,e.return,x)}}break;case 1:We(n,e),en(e),r&512&&t!==null&&Ht(t,t.return);break;case 5:if(We(n,e),en(e),r&512&&t!==null&&Ht(t,t.return),e.flags&32){var u=e.stateNode;try{Wr(u,"")}catch(x){V(e,e.return,x)}}if(r&4&&(u=e.stateNode,u!=null)){var i=e.memoizedProps,o=t!==null?t.memoizedProps:i,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&Jd(u,i),Sa(a,o);var l=Sa(a,i);for(o=0;o<s.length;o+=2){var c=s[o],d=s[o+1];c==="style"?t0(u,d):c==="dangerouslySetInnerHTML"?e0(u,d):c==="children"?Wr(u,d):vs(u,c,d,l)}switch(a){case"input":xa(u,i);break;case"textarea":Zd(u,i);break;case"select":var p=u._wrapperState.wasMultiple;u._wrapperState.wasMultiple=!!i.multiple;var m=i.value;m!=null?Gt(u,!!i.multiple,m,!1):p!==!!i.multiple&&(i.defaultValue!=null?Gt(u,!!i.multiple,i.defaultValue,!0):Gt(u,!!i.multiple,i.multiple?[]:"",!1))}u[eu]=i}catch(x){V(e,e.return,x)}}break;case 6:if(We(n,e),en(e),r&4){if(e.stateNode===null)throw Error(C(162));u=e.stateNode,i=e.memoizedProps;try{u.nodeValue=i}catch(x){V(e,e.return,x)}}break;case 3:if(We(n,e),en(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Yr(n.containerInfo)}catch(x){V(e,e.return,x)}break;case 4:We(n,e),en(e);break;case 13:We(n,e),en(e),u=e.child,u.flags&8192&&(i=u.memoizedState!==null,u.stateNode.isHidden=i,!i||u.alternate!==null&&u.alternate.memoizedState!==null||(Xs=K())),r&4&&Tc(e);break;case 22:if(c=t!==null&&t.memoizedState!==null,e.mode&1?(pe=(l=pe)||c,We(n,e),pe=l):We(n,e),en(e),r&8192){if(l=e.memoizedState!==null,(e.stateNode.isHidden=l)&&!c&&e.mode&1)for(D=e,c=e.child;c!==null;){for(d=D=c;D!==null;){switch(p=D,m=p.child,p.tag){case 0:case 11:case 14:case 15:Hr(4,p,p.return);break;case 1:Ht(p,p.return);var b=p.stateNode;if(typeof b.componentWillUnmount=="function"){r=p,t=p.return;try{n=r,b.props=n.memoizedProps,b.state=n.memoizedState,b.componentWillUnmount()}catch(x){V(r,t,x)}}break;case 5:Ht(p,p.return);break;case 22:if(p.memoizedState!==null){Pc(d);continue}}m!==null?(m.return=p,D=m):Pc(d)}c=c.sibling}e:for(c=null,d=e;;){if(d.tag===5){if(c===null){c=d;try{u=d.stateNode,l?(i=u.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=d.stateNode,s=d.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=n0("display",o))}catch(x){V(e,e.return,x)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=l?"":d.memoizedProps}catch(x){V(e,e.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:We(n,e),en(e),r&4&&Tc(e);break;case 21:break;default:We(n,e),en(e)}}function en(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Df(t)){var r=t;break e}t=t.return}throw Error(C(160))}switch(r.tag){case 5:var u=r.stateNode;r.flags&32&&(Wr(u,""),r.flags&=-33);var i=Ic(e);es(e,i,u);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Ic(e);Xa(e,a,o);break;default:throw Error(C(161))}}catch(s){V(e,e.return,s)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function W1(e,n,t){D=e,Ff(e)}function Ff(e,n,t){for(var r=(e.mode&1)!==0;D!==null;){var u=D,i=u.child;if(u.tag===22&&r){var o=u.memoizedState!==null||Ku;if(!o){var a=u.alternate,s=a!==null&&a.memoizedState!==null||pe;a=Ku;var l=pe;if(Ku=o,(pe=s)&&!l)for(D=u;D!==null;)o=D,s=o.child,o.tag===22&&o.memoizedState!==null?Rc(u):s!==null?(s.return=o,D=s):Rc(u);for(;i!==null;)D=i,Ff(i),i=i.sibling;D=u,Ku=a,pe=l}Fc(e)}else u.subtreeFlags&8772&&i!==null?(i.return=u,D=i):Fc(e)}}function Fc(e){for(;D!==null;){var n=D;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:pe||lo(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!pe)if(t===null)r.componentDidMount();else{var u=n.elementType===n.type?t.memoizedProps:Ge(n.type,t.memoizedProps);r.componentDidUpdate(u,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&mc(n,i,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}mc(n,o,t)}break;case 5:var a=n.stateNode;if(t===null&&n.flags&4){t=a;var s=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var l=n.alternate;if(l!==null){var c=l.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Yr(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(C(163))}pe||n.flags&512&&Za(n)}catch(p){V(n,n.return,p)}}if(n===e){D=null;break}if(t=n.sibling,t!==null){t.return=n.return,D=t;break}D=n.return}}function Pc(e){for(;D!==null;){var n=D;if(n===e){D=null;break}var t=n.sibling;if(t!==null){t.return=n.return,D=t;break}D=n.return}}function Rc(e){for(;D!==null;){var n=D;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{lo(4,n)}catch(s){V(n,t,s)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var u=n.return;try{r.componentDidMount()}catch(s){V(n,u,s)}}var i=n.return;try{Za(n)}catch(s){V(n,i,s)}break;case 5:var o=n.return;try{Za(n)}catch(s){V(n,o,s)}}}catch(s){V(n,n.return,s)}if(n===e){D=null;break}var a=n.sibling;if(a!==null){a.return=n.return,D=a;break}D=n.return}}var G1=Math.ceil,zi=Tn.ReactCurrentDispatcher,Js=Tn.ReactCurrentOwner,ze=Tn.ReactCurrentBatchConfig,j=0,oe=null,J=null,le=0,Ie=0,$t=ut(0),ee=0,ou=null,wt=0,co=0,Zs=0,$r=null,ke=null,Xs=0,ir=1/0,bn=null,Hi=!1,ns=null,Qn=null,Ju=!1,Hn=null,$i=0,Ur=0,ts=null,pi=-1,hi=0;function ye(){return j&6?K():pi!==-1?pi:pi=K()}function Yn(e){return e.mode&1?j&2&&le!==0?le&-le:I1.transition!==null?(hi===0&&(hi=h0()),hi):(e=O,e!==0||(e=window.event,e=e===void 0?16:k0(e.type)),e):1}function Ke(e,n,t,r){if(50<Ur)throw Ur=0,ts=null,Error(C(185));yu(e,t,r),(!(j&2)||e!==oe)&&(e===oe&&(!(j&2)&&(co|=t),ee===4&&Mn(e,le)),Ee(e,r),t===1&&j===0&&!(n.mode&1)&&(ir=K()+500,oo&&it()))}function Ee(e,n){var t=e.callbackNode;Im(e,n);var r=Ci(e,e===oe?le:0);if(r===0)t!==null&&$l(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&$l(t),n===1)e.tag===0?D1(Nc.bind(null,e)):z0(Nc.bind(null,e)),S1(function(){!(j&6)&&it()}),t=null;else{switch(m0(r)){case 1:t=Cs;break;case 4:t=f0;break;case 16:t=Si;break;case 536870912:t=p0;break;default:t=Si}t=Bf(t,Pf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Pf(e,n){if(pi=-1,hi=0,j&6)throw Error(C(327));var t=e.callbackNode;if(Jt()&&e.callbackNode!==t)return null;var r=Ci(e,e===oe?le:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Ui(e,r);else{n=r;var u=j;j|=2;var i=Nf();(oe!==e||le!==n)&&(bn=null,ir=K()+500,gt(e,n));do try{Y1();break}catch(a){Rf(e,a)}while(!0);Ms(),zi.current=i,j=u,J!==null?n=0:(oe=null,le=0,n=ee)}if(n!==0){if(n===2&&(u=Ia(e),u!==0&&(r=u,n=rs(e,u))),n===1)throw t=ou,gt(e,0),Mn(e,r),Ee(e,K()),t;if(n===6)Mn(e,r);else{if(u=e.current.alternate,!(r&30)&&!V1(u)&&(n=Ui(e,r),n===2&&(i=Ia(e),i!==0&&(r=i,n=rs(e,i))),n===1))throw t=ou,gt(e,0),Mn(e,r),Ee(e,K()),t;switch(e.finishedWork=u,e.finishedLanes=r,n){case 0:case 1:throw Error(C(345));case 2:dt(e,ke,bn);break;case 3:if(Mn(e,r),(r&130023424)===r&&(n=Xs+500-K(),10<n)){if(Ci(e,0)!==0)break;if(u=e.suspendedLanes,(u&r)!==r){ye(),e.pingedLanes|=e.suspendedLanes&u;break}e.timeoutHandle=Oa(dt.bind(null,e,ke,bn),n);break}dt(e,ke,bn);break;case 4:if(Mn(e,r),(r&4194240)===r)break;for(n=e.eventTimes,u=-1;0<r;){var o=31-Ye(r);i=1<<o,o=n[o],o>u&&(u=o),r&=~i}if(r=u,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*G1(r/1960))-r,10<r){e.timeoutHandle=Oa(dt.bind(null,e,ke,bn),r);break}dt(e,ke,bn);break;case 5:dt(e,ke,bn);break;default:throw Error(C(329))}}}return Ee(e,K()),e.callbackNode===t?Pf.bind(null,e):null}function rs(e,n){var t=$r;return e.current.memoizedState.isDehydrated&&(gt(e,n).flags|=256),e=Ui(e,n),e!==2&&(n=ke,ke=t,n!==null&&us(n)),e}function us(e){ke===null?ke=e:ke.push.apply(ke,e)}function V1(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var u=t[r],i=u.getSnapshot;u=u.value;try{if(!Je(i(),u))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Mn(e,n){for(n&=~Zs,n&=~co,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Ye(n),r=1<<t;e[t]=-1,n&=~r}}function Nc(e){if(j&6)throw Error(C(327));Jt();var n=Ci(e,0);if(!(n&1))return Ee(e,K()),null;var t=Ui(e,n);if(e.tag!==0&&t===2){var r=Ia(e);r!==0&&(n=r,t=rs(e,r))}if(t===1)throw t=ou,gt(e,0),Mn(e,n),Ee(e,K()),t;if(t===6)throw Error(C(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,dt(e,ke,bn),Ee(e,K()),null}function el(e,n){var t=j;j|=1;try{return e(n)}finally{j=t,j===0&&(ir=K()+500,oo&&it())}}function _t(e){Hn!==null&&Hn.tag===0&&!(j&6)&&Jt();var n=j;j|=1;var t=ze.transition,r=O;try{if(ze.transition=null,O=1,e)return e()}finally{O=r,ze.transition=t,j=n,!(j&6)&&it()}}function nl(){Ie=$t.current,H($t)}function gt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,_1(t)),J!==null)for(t=J.return;t!==null;){var r=t;switch(Ls(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ti();break;case 3:rr(),H(Se),H(he),qs();break;case 5:Us(r);break;case 4:rr();break;case 13:H(U);break;case 19:H(U);break;case 10:Bs(r.type._context);break;case 22:case 23:nl()}t=t.return}if(oe=e,J=e=Kn(e.current,null),le=Ie=n,ee=0,ou=null,Zs=co=wt=0,ke=$r=null,pt!==null){for(n=0;n<pt.length;n++)if(t=pt[n],r=t.interleaved,r!==null){t.interleaved=null;var u=r.next,i=t.pending;if(i!==null){var o=i.next;i.next=u,r.next=o}t.pending=r}pt=null}return e}function Rf(e,n){do{var t=J;try{if(Ms(),ci.current=Bi,Mi){for(var r=q.memoizedState;r!==null;){var u=r.queue;u!==null&&(u.pending=null),r=r.next}Mi=!1}if(kt=0,ue=X=q=null,zr=!1,ru=0,Js.current=null,t===null||t.return===null){ee=1,ou=n,J=null;break}e:{var i=e,o=t.return,a=t,s=n;if(n=le,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var l=s,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var p=c.alternate;p?(c.updateQueue=p.updateQueue,c.memoizedState=p.memoizedState,c.lanes=p.lanes):(c.updateQueue=null,c.memoizedState=null)}var m=kc(o);if(m!==null){m.flags&=-257,wc(m,o,a,i,n),m.mode&1&&vc(i,l,n),n=m,s=l;var b=n.updateQueue;if(b===null){var x=new Set;x.add(s),n.updateQueue=x}else b.add(s);break e}else{if(!(n&1)){vc(i,l,n),tl();break e}s=Error(C(426))}}else if($&&a.mode&1){var v=kc(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),wc(v,o,a,i,n),js(ur(s,a));break e}}i=s=ur(s,a),ee!==4&&(ee=2),$r===null?$r=[i]:$r.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var g=gf(i,s,n);hc(i,g);break e;case 1:a=s;var h=i.type,y=i.stateNode;if(!(i.flags&128)&&(typeof h.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Qn===null||!Qn.has(y)))){i.flags|=65536,n&=-n,i.lanes|=n;var k=yf(i,a,n);hc(i,k);break e}}i=i.return}while(i!==null)}jf(t)}catch(_){n=_,J===t&&t!==null&&(J=t=t.return);continue}break}while(!0)}function Nf(){var e=zi.current;return zi.current=Bi,e===null?Bi:e}function tl(){(ee===0||ee===3||ee===2)&&(ee=4),oe===null||!(wt&268435455)&&!(co&268435455)||Mn(oe,le)}function Ui(e,n){var t=j;j|=2;var r=Nf();(oe!==e||le!==n)&&(bn=null,gt(e,n));do try{Q1();break}catch(u){Rf(e,u)}while(!0);if(Ms(),j=t,zi.current=r,J!==null)throw Error(C(261));return oe=null,le=0,ee}function Q1(){for(;J!==null;)Lf(J)}function Y1(){for(;J!==null&&!vm();)Lf(J)}function Lf(e){var n=Mf(e.alternate,e,Ie);e.memoizedProps=e.pendingProps,n===null?jf(e):J=n,Js.current=null}function jf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=$1(t,n),t!==null){t.flags&=32767,J=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ee=6,J=null;return}}else if(t=H1(t,n,Ie),t!==null){J=t;return}if(n=n.sibling,n!==null){J=n;return}J=n=e}while(n!==null);ee===0&&(ee=5)}function dt(e,n,t){var r=O,u=ze.transition;try{ze.transition=null,O=1,K1(e,n,t,r)}finally{ze.transition=u,O=r}return null}function K1(e,n,t,r){do Jt();while(Hn!==null);if(j&6)throw Error(C(327));t=e.finishedWork;var u=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(C(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(Tm(e,i),e===oe&&(J=oe=null,le=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ju||(Ju=!0,Bf(Si,function(){return Jt(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=ze.transition,ze.transition=null;var o=O;O=1;var a=j;j|=4,Js.current=null,q1(e,t),Tf(t,e),g1(La),Ei=!!Na,La=Na=null,e.current=t,W1(t),km(),j=a,O=o,ze.transition=i}else e.current=t;if(Ju&&(Ju=!1,Hn=e,$i=u),i=e.pendingLanes,i===0&&(Qn=null),Sm(t.stateNode),Ee(e,K()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)u=n[t],r(u.value,{componentStack:u.stack,digest:u.digest});if(Hi)throw Hi=!1,e=ns,ns=null,e;return $i&1&&e.tag!==0&&Jt(),i=e.pendingLanes,i&1?e===ts?Ur++:(Ur=0,ts=e):Ur=0,it(),null}function Jt(){if(Hn!==null){var e=m0($i),n=ze.transition,t=O;try{if(ze.transition=null,O=16>e?16:e,Hn===null)var r=!1;else{if(e=Hn,Hn=null,$i=0,j&6)throw Error(C(331));var u=j;for(j|=4,D=e.current;D!==null;){var i=D,o=i.child;if(D.flags&16){var a=i.deletions;if(a!==null){for(var s=0;s<a.length;s++){var l=a[s];for(D=l;D!==null;){var c=D;switch(c.tag){case 0:case 11:case 15:Hr(8,c,i)}var d=c.child;if(d!==null)d.return=c,D=d;else for(;D!==null;){c=D;var p=c.sibling,m=c.return;if(Af(c),c===l){D=null;break}if(p!==null){p.return=m,D=p;break}D=m}}}var b=i.alternate;if(b!==null){var x=b.child;if(x!==null){b.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}D=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,D=o;else e:for(;D!==null;){if(i=D,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Hr(9,i,i.return)}var g=i.sibling;if(g!==null){g.return=i.return,D=g;break e}D=i.return}}var h=e.current;for(D=h;D!==null;){o=D;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,D=y;else e:for(o=h;D!==null;){if(a=D,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:lo(9,a)}}catch(_){V(a,a.return,_)}if(a===o){D=null;break e}var k=a.sibling;if(k!==null){k.return=a.return,D=k;break e}D=a.return}}if(j=u,it(),an&&typeof an.onPostCommitFiberRoot=="function")try{an.onPostCommitFiberRoot(no,e)}catch{}r=!0}return r}finally{O=t,ze.transition=n}}return!1}function Lc(e,n,t){n=ur(t,n),n=gf(e,n,1),e=Vn(e,n,1),n=ye(),e!==null&&(yu(e,1,n),Ee(e,n))}function V(e,n,t){if(e.tag===3)Lc(e,e,t);else for(;n!==null;){if(n.tag===3){Lc(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Qn===null||!Qn.has(r))){e=ur(t,e),e=yf(n,e,1),n=Vn(n,e,1),e=ye(),n!==null&&(yu(n,1,e),Ee(n,e));break}}n=n.return}}function J1(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ye(),e.pingedLanes|=e.suspendedLanes&t,oe===e&&(le&t)===t&&(ee===4||ee===3&&(le&130023424)===le&&500>K()-Xs?gt(e,0):Zs|=t),Ee(e,n)}function Of(e,n){n===0&&(e.mode&1?(n=Hu,Hu<<=1,!(Hu&130023424)&&(Hu=4194304)):n=1);var t=ye();e=Dn(e,n),e!==null&&(yu(e,n,t),Ee(e,t))}function Z1(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Of(e,t)}function X1(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(t=u.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(C(314))}r!==null&&r.delete(n),Of(e,t)}var Mf;Mf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Se.current)we=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return we=!1,z1(e,n,t);we=!!(e.flags&131072)}else we=!1,$&&n.flags&1048576&&H0(n,Ri,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;fi(e,n),e=n.pendingProps;var u=er(n,he.current);Kt(n,t),u=Gs(null,n,r,e,u,t);var i=Vs();return n.flags|=1,typeof u=="object"&&u!==null&&typeof u.render=="function"&&u.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Ce(r)?(i=!0,Fi(n)):i=!1,n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,Hs(n),u.updater=so,n.stateNode=u,u._reactInternals=n,qa(n,r,e,t),n=Va(null,n,r,!0,i,t)):(n.tag=0,$&&i&&Ns(n),ge(null,n,u,t),n=n.child),n;case 16:r=n.elementType;e:{switch(fi(e,n),e=n.pendingProps,u=r._init,r=u(r._payload),n.type=r,u=n.tag=ng(r),e=Ge(r,e),u){case 0:n=Ga(null,n,r,e,t);break e;case 1:n=Cc(null,n,r,e,t);break e;case 11:n=_c(null,n,r,e,t);break e;case 14:n=Sc(null,n,r,Ge(r.type,e),t);break e}throw Error(C(306,r,""))}return n;case 0:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),Ga(e,n,r,u,t);case 1:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),Cc(e,n,r,u,t);case 3:e:{if(kf(n),e===null)throw Error(C(387));r=n.pendingProps,i=n.memoizedState,u=i.element,V0(e,n),ji(n,r,null,t);var o=n.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){u=ur(Error(C(423)),n),n=Ec(e,n,r,t,u);break e}else if(r!==u){u=ur(Error(C(424)),n),n=Ec(e,n,r,t,u);break e}else for(Te=Gn(n.stateNode.containerInfo.firstChild),Fe=n,$=!0,Qe=null,t=W0(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(nr(),r===u){n=In(e,n,t);break e}ge(e,n,r,t)}n=n.child}return n;case 5:return Q0(n),e===null&&Ha(n),r=n.type,u=n.pendingProps,i=e!==null?e.memoizedProps:null,o=u.children,ja(r,u)?o=null:i!==null&&ja(r,i)&&(n.flags|=32),vf(e,n),ge(e,n,o,t),n.child;case 6:return e===null&&Ha(n),null;case 13:return wf(e,n,t);case 4:return $s(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=tr(n,null,r,t):ge(e,n,r,t),n.child;case 11:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),_c(e,n,r,u,t);case 7:return ge(e,n,n.pendingProps,t),n.child;case 8:return ge(e,n,n.pendingProps.children,t),n.child;case 12:return ge(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,u=n.pendingProps,i=n.memoizedProps,o=u.value,M(Ni,r._currentValue),r._currentValue=o,i!==null)if(Je(i.value,o)){if(i.children===u.children&&!Se.current){n=In(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=Sn(-1,t&-t),s.tag=2;var l=i.updateQueue;if(l!==null){l=l.shared;var c=l.pending;c===null?s.next=s:(s.next=c.next,c.next=s),l.pending=s}}i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),$a(i.return,t,n),a.lanes|=t;break}s=s.next}}else if(i.tag===10)o=i.type===n.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(C(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),$a(o,t,n),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===n){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}ge(e,n,u.children,t),n=n.child}return n;case 9:return u=n.type,r=n.pendingProps.children,Kt(n,t),u=He(u),r=r(u),n.flags|=1,ge(e,n,r,t),n.child;case 14:return r=n.type,u=Ge(r,n.pendingProps),u=Ge(r.type,u),Sc(e,n,r,u,t);case 15:return bf(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),fi(e,n),n.tag=1,Ce(r)?(e=!0,Fi(n)):e=!1,Kt(n,t),mf(n,r,u),qa(n,r,u,t),Va(null,n,r,!0,e,t);case 19:return _f(e,n,t);case 22:return xf(e,n,t)}throw Error(C(156,n.tag))};function Bf(e,n){return d0(e,n)}function eg(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Me(e,n,t,r){return new eg(e,n,t,r)}function rl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ng(e){if(typeof e=="function")return rl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ws)return 11;if(e===_s)return 14}return 2}function Kn(e,n){var t=e.alternate;return t===null?(t=Me(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function mi(e,n,t,r,u,i){var o=2;if(r=e,typeof e=="function")rl(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Pt:return yt(t.children,u,i,n);case ks:o=8,u|=8;break;case ha:return e=Me(12,t,n,u|2),e.elementType=ha,e.lanes=i,e;case ma:return e=Me(13,t,n,u),e.elementType=ma,e.lanes=i,e;case ga:return e=Me(19,t,n,u),e.elementType=ga,e.lanes=i,e;case Qd:return fo(t,u,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Gd:o=10;break e;case Vd:o=9;break e;case ws:o=11;break e;case _s:o=14;break e;case Nn:o=16,r=null;break e}throw Error(C(130,e==null?e:typeof e,""))}return n=Me(o,t,n,u),n.elementType=e,n.type=r,n.lanes=i,n}function yt(e,n,t,r){return e=Me(7,e,r,n),e.lanes=t,e}function fo(e,n,t,r){return e=Me(22,e,r,n),e.elementType=Qd,e.lanes=t,e.stateNode={isHidden:!1},e}function Xo(e,n,t){return e=Me(6,e,null,n),e.lanes=t,e}function ea(e,n,t){return n=Me(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function tg(e,n,t,r,u){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=No(0),this.expirationTimes=No(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=No(0),this.identifierPrefix=r,this.onRecoverableError=u,this.mutableSourceEagerHydrationData=null}function ul(e,n,t,r,u,i,o,a,s){return e=new tg(e,n,t,a,s),n===1?(n=1,i===!0&&(n|=8)):n=0,i=Me(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hs(i),e}function rg(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ft,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function zf(e){if(!e)return Xn;e=e._reactInternals;e:{if(Et(e)!==e||e.tag!==1)throw Error(C(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Ce(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(C(171))}if(e.tag===1){var t=e.type;if(Ce(t))return B0(e,t,n)}return n}function Hf(e,n,t,r,u,i,o,a,s){return e=ul(t,r,!0,e,u,i,o,a,s),e.context=zf(null),t=e.current,r=ye(),u=Yn(t),i=Sn(r,u),i.callback=n??null,Vn(t,i,u),e.current.lanes=u,yu(e,u,r),Ee(e,r),e}function po(e,n,t,r){var u=n.current,i=ye(),o=Yn(u);return t=zf(t),n.context===null?n.context=t:n.pendingContext=t,n=Sn(i,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Vn(u,n,o),e!==null&&(Ke(e,u,o,i),li(e,u,o)),o}function qi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function jc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function il(e,n){jc(e,n),(e=e.alternate)&&jc(e,n)}function ug(){return null}var $f=typeof reportError=="function"?reportError:function(e){console.error(e)};function ol(e){this._internalRoot=e}ho.prototype.render=ol.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(C(409));po(e,n,null,null)};ho.prototype.unmount=ol.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;_t(function(){po(null,e,null,null)}),n[An]=null}};function ho(e){this._internalRoot=e}ho.prototype.unstable_scheduleHydration=function(e){if(e){var n=b0();e={blockedOn:null,target:e,priority:n};for(var t=0;t<On.length&&n!==0&&n<On[t].priority;t++);On.splice(t,0,e),t===0&&v0(e)}};function al(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function mo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Oc(){}function ig(e,n,t,r,u){if(u){if(typeof r=="function"){var i=r;r=function(){var l=qi(o);i.call(l)}}var o=Hf(n,r,e,0,null,!1,!1,"",Oc);return e._reactRootContainer=o,e[An]=o.current,Zr(e.nodeType===8?e.parentNode:e),_t(),o}for(;u=e.lastChild;)e.removeChild(u);if(typeof r=="function"){var a=r;r=function(){var l=qi(s);a.call(l)}}var s=ul(e,0,!1,null,null,!1,!1,"",Oc);return e._reactRootContainer=s,e[An]=s.current,Zr(e.nodeType===8?e.parentNode:e),_t(function(){po(n,s,t,r)}),s}function go(e,n,t,r,u){var i=t._reactRootContainer;if(i){var o=i;if(typeof u=="function"){var a=u;u=function(){var s=qi(o);a.call(s)}}po(n,o,e,u)}else o=ig(t,n,e,u,r);return qi(o)}g0=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Pr(n.pendingLanes);t!==0&&(Es(n,t|1),Ee(n,K()),!(j&6)&&(ir=K()+500,it()))}break;case 13:_t(function(){var r=Dn(e,1);if(r!==null){var u=ye();Ke(r,e,1,u)}}),il(e,1)}};As=function(e){if(e.tag===13){var n=Dn(e,134217728);if(n!==null){var t=ye();Ke(n,e,134217728,t)}il(e,134217728)}};y0=function(e){if(e.tag===13){var n=Yn(e),t=Dn(e,n);if(t!==null){var r=ye();Ke(t,e,n,r)}il(e,n)}};b0=function(){return O};x0=function(e,n){var t=O;try{return O=e,n()}finally{O=t}};Ea=function(e,n,t){switch(n){case"input":if(xa(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var u=io(r);if(!u)throw Error(C(90));Kd(r),xa(r,u)}}}break;case"textarea":Zd(e,t);break;case"select":n=t.value,n!=null&&Gt(e,!!t.multiple,n,!1)}};i0=el;o0=_t;var og={usingClientEntryPoint:!1,Events:[xu,jt,io,r0,u0,el]},Dr={findFiberByHostInstance:ft,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ag={bundleType:Dr.bundleType,version:Dr.version,rendererPackageName:Dr.rendererPackageName,rendererConfig:Dr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Tn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=l0(e),e===null?null:e.stateNode},findFiberByHostInstance:Dr.findFiberByHostInstance||ug,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zu.isDisabled&&Zu.supportsFiber)try{no=Zu.inject(ag),an=Zu}catch{}}Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=og;Ne.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!al(n))throw Error(C(200));return rg(e,n,null,t)};Ne.createRoot=function(e,n){if(!al(e))throw Error(C(299));var t=!1,r="",u=$f;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=ul(e,1,!1,null,null,t,!1,r,u),e[An]=n.current,Zr(e.nodeType===8?e.parentNode:e),new ol(n)};Ne.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=l0(n),e=e===null?null:e.stateNode,e};Ne.flushSync=function(e){return _t(e)};Ne.hydrate=function(e,n,t){if(!mo(n))throw Error(C(200));return go(null,e,n,!0,t)};Ne.hydrateRoot=function(e,n,t){if(!al(e))throw Error(C(405));var r=t!=null&&t.hydratedSources||null,u=!1,i="",o=$f;if(t!=null&&(t.unstable_strictMode===!0&&(u=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=Hf(n,null,e,1,t??null,u,!1,i,o),e[An]=n.current,Zr(e),r)for(e=0;e<r.length;e++)t=r[e],u=t._getVersion,u=u(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,u]:n.mutableSourceEagerHydrationData.push(t,u);return new ho(n)};Ne.render=function(e,n,t){if(!mo(n))throw Error(C(200));return go(null,e,n,!1,t)};Ne.unmountComponentAtNode=function(e){if(!mo(e))throw Error(C(40));return e._reactRootContainer?(_t(function(){go(null,null,e,!1,function(){e._reactRootContainer=null,e[An]=null})}),!0):!1};Ne.unstable_batchedUpdates=el;Ne.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!mo(t))throw Error(C(200));if(e==null||e._reactInternals===void 0)throw Error(C(38));return go(e,n,t,!1,r)};Ne.version="18.3.1-next-f1338f8080-20240426";function Uf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Uf)}catch(e){console.error(e)}}Uf(),$d.exports=Ne;var sg=$d.exports,qf,Mc=sg;qf=Mc.createRoot,Mc.hydrateRoot;var sl={};Object.defineProperty(sl,"__esModule",{value:!0});sl.parse=mg;sl.serialize=gg;const lg=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,cg=/^[\u0021-\u003A\u003C-\u007E]*$/,dg=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,fg=/^[\u0020-\u003A\u003D-\u007E]*$/,pg=Object.prototype.toString,hg=(()=>{const e=function(){};return e.prototype=Object.create(null),e})();function mg(e,n){const t=new hg,r=e.length;if(r<2)return t;const u=(n==null?void 0:n.decode)||yg;let i=0;do{const o=e.indexOf("=",i);if(o===-1)break;const a=e.indexOf(";",i),s=a===-1?r:a;if(o>s){i=e.lastIndexOf(";",o-1)+1;continue}const l=Bc(e,i,o),c=zc(e,o,l),d=e.slice(l,c);if(t[d]===void 0){let p=Bc(e,o+1,s),m=zc(e,s,p);const b=u(e.slice(p,m));t[d]=b}i=s+1}while(i<r);return t}function Bc(e,n,t){do{const r=e.charCodeAt(n);if(r!==32&&r!==9)return n}while(++n<t);return t}function zc(e,n,t){for(;n>t;){const r=e.charCodeAt(--n);if(r!==32&&r!==9)return n+1}return t}function gg(e,n,t){const r=(t==null?void 0:t.encode)||encodeURIComponent;if(!lg.test(e))throw new TypeError(`argument name is invalid: ${e}`);const u=r(n);if(!cg.test(u))throw new TypeError(`argument val is invalid: ${n}`);let i=e+"="+u;if(!t)return i;if(t.maxAge!==void 0){if(!Number.isInteger(t.maxAge))throw new TypeError(`option maxAge is invalid: ${t.maxAge}`);i+="; Max-Age="+t.maxAge}if(t.domain){if(!dg.test(t.domain))throw new TypeError(`option domain is invalid: ${t.domain}`);i+="; Domain="+t.domain}if(t.path){if(!fg.test(t.path))throw new TypeError(`option path is invalid: ${t.path}`);i+="; Path="+t.path}if(t.expires){if(!bg(t.expires)||!Number.isFinite(t.expires.valueOf()))throw new TypeError(`option expires is invalid: ${t.expires}`);i+="; Expires="+t.expires.toUTCString()}if(t.httpOnly&&(i+="; HttpOnly"),t.secure&&(i+="; Secure"),t.partitioned&&(i+="; Partitioned"),t.priority)switch(typeof t.priority=="string"?t.priority.toLowerCase():void 0){case"low":i+="; Priority=Low";break;case"medium":i+="; Priority=Medium";break;case"high":i+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${t.priority}`)}if(t.sameSite)switch(typeof t.sameSite=="string"?t.sameSite.toLowerCase():t.sameSite){case!0:case"strict":i+="; SameSite=Strict";break;case"lax":i+="; SameSite=Lax";break;case"none":i+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${t.sameSite}`)}return i}function yg(e){if(e.indexOf("%")===-1)return e;try{return decodeURIComponent(e)}catch{return e}}function bg(e){return pg.call(e)==="[object Date]"}/**
 * react-router v7.1.5
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Hc="popstate";function xg(e={}){function n(r,u){let{pathname:i,search:o,hash:a}=r.location;return is("",{pathname:i,search:o,hash:a},u.state&&u.state.usr||null,u.state&&u.state.key||"default")}function t(r,u){return typeof u=="string"?u:au(u)}return kg(n,t,null,e)}function W(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function cn(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function vg(){return Math.random().toString(36).substring(2,10)}function $c(e,n){return{usr:e.state,key:e.key,idx:n}}function is(e,n,t=null,r){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof n=="string"?mr(n):n,state:t,key:n&&n.key||r||vg()}}function au({pathname:e="/",search:n="",hash:t=""}){return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),t&&t!=="#"&&(e+=t.charAt(0)==="#"?t:"#"+t),e}function mr(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substring(t),e=e.substring(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substring(r),e=e.substring(0,r)),e&&(n.pathname=e)}return n}function kg(e,n,t,r={}){let{window:u=document.defaultView,v5Compat:i=!1}=r,o=u.history,a="POP",s=null,l=c();l==null&&(l=0,o.replaceState({...o.state,idx:l},""));function c(){return(o.state||{idx:null}).idx}function d(){a="POP";let v=c(),g=v==null?null:v-l;l=v,s&&s({action:a,location:x.location,delta:g})}function p(v,g){a="PUSH";let h=is(x.location,v,g);l=c()+1;let y=$c(h,l),k=x.createHref(h);try{o.pushState(y,"",k)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;u.location.assign(k)}i&&s&&s({action:a,location:x.location,delta:1})}function m(v,g){a="REPLACE";let h=is(x.location,v,g);l=c();let y=$c(h,l),k=x.createHref(h);o.replaceState(y,"",k),i&&s&&s({action:a,location:x.location,delta:0})}function b(v){let g=u.location.origin!=="null"?u.location.origin:u.location.href,h=typeof v=="string"?v:au(v);return h=h.replace(/ $/,"%20"),W(g,`No window.location.(origin|href) available to create URL for href: ${h}`),new URL(h,g)}let x={get action(){return a},get location(){return e(u,o)},listen(v){if(s)throw new Error("A history only accepts one active listener");return u.addEventListener(Hc,d),s=v,()=>{u.removeEventListener(Hc,d),s=null}},createHref(v){return n(u,v)},createURL:b,encodeLocation(v){let g=b(v);return{pathname:g.pathname,search:g.search,hash:g.hash}},push:p,replace:m,go(v){return o.go(v)}};return x}function Wf(e,n,t="/"){return wg(e,n,t,!1)}function wg(e,n,t,r){let u=typeof n=="string"?mr(n):n,i=et(u.pathname||"/",t);if(i==null)return null;let o=Gf(e);_g(o);let a=null;for(let s=0;a==null&&s<o.length;++s){let l=Ng(i);a=Pg(o[s],l,r)}return a}function Gf(e,n=[],t=[],r=""){let u=(i,o,a)=>{let s={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};s.relativePath.startsWith("/")&&(W(s.relativePath.startsWith(r),`Absolute route path "${s.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),s.relativePath=s.relativePath.slice(r.length));let l=Cn([r,s.relativePath]),c=t.concat(s);i.children&&i.children.length>0&&(W(i.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),Gf(i.children,n,c,l)),!(i.path==null&&!i.index)&&n.push({path:l,score:Tg(l,i.index),routesMeta:c})};return e.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))u(i,o);else for(let s of Vf(i.path))u(i,o,s)}),n}function Vf(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,u=t.endsWith("?"),i=t.replace(/\?$/,"");if(r.length===0)return u?[i,""]:[i];let o=Vf(r.join("/")),a=[];return a.push(...o.map(s=>s===""?i:[i,s].join("/"))),u&&a.push(...o),a.map(s=>e.startsWith("/")&&s===""?"/":s)}function _g(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:Fg(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}var Sg=/^:[\w-]+$/,Cg=3,Eg=2,Ag=1,Dg=10,Ig=-2,Uc=e=>e==="*";function Tg(e,n){let t=e.split("/"),r=t.length;return t.some(Uc)&&(r+=Ig),n&&(r+=Eg),t.filter(u=>!Uc(u)).reduce((u,i)=>u+(Sg.test(i)?Cg:i===""?Ag:Dg),r)}function Fg(e,n){return e.length===n.length&&e.slice(0,-1).every((r,u)=>r===n[u])?e[e.length-1]-n[n.length-1]:0}function Pg(e,n,t=!1){let{routesMeta:r}=e,u={},i="/",o=[];for(let a=0;a<r.length;++a){let s=r[a],l=a===r.length-1,c=i==="/"?n:n.slice(i.length)||"/",d=Wi({path:s.relativePath,caseSensitive:s.caseSensitive,end:l},c),p=s.route;if(!d&&l&&t&&!r[r.length-1].route.index&&(d=Wi({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},c)),!d)return null;Object.assign(u,d.params),o.push({params:u,pathname:Cn([i,d.pathname]),pathnameBase:Mg(Cn([i,d.pathnameBase])),route:p}),d.pathnameBase!=="/"&&(i=Cn([i,d.pathnameBase]))}return o}function Wi(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=Rg(e.path,e.caseSensitive,e.end),u=n.match(t);if(!u)return null;let i=u[0],o=i.replace(/(.)\/+$/,"$1"),a=u.slice(1);return{params:r.reduce((l,{paramName:c,isOptional:d},p)=>{if(c==="*"){let b=a[p]||"";o=i.slice(0,i.length-b.length).replace(/(.)\/+$/,"$1")}const m=a[p];return d&&!m?l[c]=void 0:l[c]=(m||"").replace(/%2F/g,"/"),l},{}),pathname:i,pathnameBase:o,pattern:e}}function Rg(e,n=!1,t=!0){cn(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let r=[],u="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,s)=>(r.push({paramName:a,isOptional:s!=null}),s?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),u+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?u+="\\/*$":e!==""&&e!=="/"&&(u+="(?:(?=\\/|$))"),[new RegExp(u,n?void 0:"i"),r]}function Ng(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return cn(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${n}).`),e}}function et(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}function Lg(e,n="/"){let{pathname:t,search:r="",hash:u=""}=typeof e=="string"?mr(e):e;return{pathname:t?t.startsWith("/")?t:jg(t,n):n,search:Bg(r),hash:zg(u)}}function jg(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(u=>{u===".."?t.length>1&&t.pop():u!=="."&&t.push(u)}),t.length>1?t.join("/"):"/"}function na(e,n,t,r){return`Cannot include a '${e}' character in a manually specified \`to.${n}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${t}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Og(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function Qf(e){let n=Og(e);return n.map((t,r)=>r===n.length-1?t.pathname:t.pathnameBase)}function Yf(e,n,t,r=!1){let u;typeof e=="string"?u=mr(e):(u={...e},W(!u.pathname||!u.pathname.includes("?"),na("?","pathname","search",u)),W(!u.pathname||!u.pathname.includes("#"),na("#","pathname","hash",u)),W(!u.search||!u.search.includes("#"),na("#","search","hash",u)));let i=e===""||u.pathname==="",o=i?"/":u.pathname,a;if(o==null)a=t;else{let d=n.length-1;if(!r&&o.startsWith("..")){let p=o.split("/");for(;p[0]==="..";)p.shift(),d-=1;u.pathname=p.join("/")}a=d>=0?n[d]:"/"}let s=Lg(u,a),l=o&&o!=="/"&&o.endsWith("/"),c=(i||o===".")&&t.endsWith("/");return!s.pathname.endsWith("/")&&(l||c)&&(s.pathname+="/"),s}var Cn=e=>e.join("/").replace(/\/\/+/g,"/"),Mg=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Bg=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,zg=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Hg(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var Kf=["POST","PUT","PATCH","DELETE"];new Set(Kf);var $g=["GET",...Kf];new Set($g);var gr=w.createContext(null);gr.displayName="DataRouter";var yo=w.createContext(null);yo.displayName="DataRouterState";var Jf=w.createContext({isTransitioning:!1});Jf.displayName="ViewTransition";var Ug=w.createContext(new Map);Ug.displayName="Fetchers";var qg=w.createContext(null);qg.displayName="Await";var fn=w.createContext(null);fn.displayName="Navigation";var ku=w.createContext(null);ku.displayName="Location";var pn=w.createContext({outlet:null,matches:[],isDataRoute:!1});pn.displayName="Route";var ll=w.createContext(null);ll.displayName="RouteError";function Wg(e,{relative:n}={}){W(wu(),"useHref() may be used only in the context of a <Router> component.");let{basename:t,navigator:r}=w.useContext(fn),{hash:u,pathname:i,search:o}=_u(e,{relative:n}),a=i;return t!=="/"&&(a=i==="/"?t:Cn([t,i])),r.createHref({pathname:a,search:o,hash:u})}function wu(){return w.useContext(ku)!=null}function hn(){return W(wu(),"useLocation() may be used only in the context of a <Router> component."),w.useContext(ku).location}var Zf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Xf(e){w.useContext(fn).static||w.useLayoutEffect(e)}function ep(){let{isDataRoute:e}=w.useContext(pn);return e?i2():Gg()}function Gg(){W(wu(),"useNavigate() may be used only in the context of a <Router> component.");let e=w.useContext(gr),{basename:n,navigator:t}=w.useContext(fn),{matches:r}=w.useContext(pn),{pathname:u}=hn(),i=JSON.stringify(Qf(r)),o=w.useRef(!1);return Xf(()=>{o.current=!0}),w.useCallback((s,l={})=>{if(cn(o.current,Zf),!o.current)return;if(typeof s=="number"){t.go(s);return}let c=Yf(s,JSON.parse(i),u,l.relative==="path");e==null&&n!=="/"&&(c.pathname=c.pathname==="/"?n:Cn([n,c.pathname])),(l.replace?t.replace:t.push)(c,l.state,l)},[n,t,i,u,e])}w.createContext(null);function Vg(){let{matches:e}=w.useContext(pn),n=e[e.length-1];return n?n.params:{}}function _u(e,{relative:n}={}){let{matches:t}=w.useContext(pn),{pathname:r}=hn(),u=JSON.stringify(Qf(t));return w.useMemo(()=>Yf(e,JSON.parse(u),r,n==="path"),[e,u,r,n])}function Qg(e,n){return np(e,n)}function np(e,n,t,r){var h;W(wu(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u,static:i}=w.useContext(fn),{matches:o}=w.useContext(pn),a=o[o.length-1],s=a?a.params:{},l=a?a.pathname:"/",c=a?a.pathnameBase:"/",d=a&&a.route;{let y=d&&d.path||"";tp(l,!d||y.endsWith("*")||y.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${l}" (under <Route path="${y}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${y}"> to <Route path="${y==="/"?"*":`${y}/*`}">.`)}let p=hn(),m;if(n){let y=typeof n=="string"?mr(n):n;W(c==="/"||((h=y.pathname)==null?void 0:h.startsWith(c)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${y.pathname}" was given in the \`location\` prop.`),m=y}else m=p;let b=m.pathname||"/",x=b;if(c!=="/"){let y=c.replace(/^\//,"").split("/");x="/"+b.replace(/^\//,"").split("/").slice(y.length).join("/")}let v=!i&&t&&t.matches&&t.matches.length>0?t.matches:Wf(e,{pathname:x});cn(d||v!=null,`No routes matched location "${m.pathname}${m.search}${m.hash}" `),cn(v==null||v[v.length-1].route.element!==void 0||v[v.length-1].route.Component!==void 0||v[v.length-1].route.lazy!==void 0,`Matched leaf route at location "${m.pathname}${m.search}${m.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let g=Xg(v&&v.map(y=>Object.assign({},y,{params:Object.assign({},s,y.params),pathname:Cn([c,u.encodeLocation?u.encodeLocation(y.pathname).pathname:y.pathname]),pathnameBase:y.pathnameBase==="/"?c:Cn([c,u.encodeLocation?u.encodeLocation(y.pathnameBase).pathname:y.pathnameBase])})),o,t,r);return n&&g?w.createElement(ku.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...m},navigationType:"POP"}},g):g}function Yg(){let e=u2(),n=Hg(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,r="rgba(200,200,200, 0.5)",u={padding:"0.5rem",backgroundColor:r},i={padding:"2px 4px",backgroundColor:r},o=null;return console.error("Error handled by React Router default ErrorBoundary:",e),o=w.createElement(w.Fragment,null,w.createElement("p",null,"💿 Hey developer 👋"),w.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",w.createElement("code",{style:i},"ErrorBoundary")," or"," ",w.createElement("code",{style:i},"errorElement")," prop on your route.")),w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},n),t?w.createElement("pre",{style:u},t):null,o)}var Kg=w.createElement(Yg,null),Jg=class extends w.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?w.createElement(pn.Provider,{value:this.props.routeContext},w.createElement(ll.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Zg({routeContext:e,match:n,children:t}){let r=w.useContext(gr);return r&&r.static&&r.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=n.route.id),w.createElement(pn.Provider,{value:e},t)}function Xg(e,n=[],t=null,r=null){if(e==null){if(!t)return null;if(t.errors)e=t.matches;else if(n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let u=e,i=t==null?void 0:t.errors;if(i!=null){let s=u.findIndex(l=>l.route.id&&(i==null?void 0:i[l.route.id])!==void 0);W(s>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(i).join(",")}`),u=u.slice(0,Math.min(u.length,s+1))}let o=!1,a=-1;if(t)for(let s=0;s<u.length;s++){let l=u[s];if((l.route.HydrateFallback||l.route.hydrateFallbackElement)&&(a=s),l.route.id){let{loaderData:c,errors:d}=t,p=l.route.loader&&!c.hasOwnProperty(l.route.id)&&(!d||d[l.route.id]===void 0);if(l.route.lazy||p){o=!0,a>=0?u=u.slice(0,a+1):u=[u[0]];break}}}return u.reduceRight((s,l,c)=>{let d,p=!1,m=null,b=null;t&&(d=i&&l.route.id?i[l.route.id]:void 0,m=l.route.errorElement||Kg,o&&(a<0&&c===0?(tp("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),p=!0,b=null):a===c&&(p=!0,b=l.route.hydrateFallbackElement||null)));let x=n.concat(u.slice(0,c+1)),v=()=>{let g;return d?g=m:p?g=b:l.route.Component?g=w.createElement(l.route.Component,null):l.route.element?g=l.route.element:g=s,w.createElement(Zg,{match:l,routeContext:{outlet:s,matches:x,isDataRoute:t!=null},children:g})};return t&&(l.route.ErrorBoundary||l.route.errorElement||c===0)?w.createElement(Jg,{location:t.location,revalidation:t.revalidation,component:m,error:d,children:v(),routeContext:{outlet:null,matches:x,isDataRoute:!0}}):v()},null)}function cl(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function e2(e){let n=w.useContext(gr);return W(n,cl(e)),n}function n2(e){let n=w.useContext(yo);return W(n,cl(e)),n}function t2(e){let n=w.useContext(pn);return W(n,cl(e)),n}function dl(e){let n=t2(e),t=n.matches[n.matches.length-1];return W(t.route.id,`${e} can only be used on routes that contain a unique "id"`),t.route.id}function r2(){return dl("useRouteId")}function u2(){var r;let e=w.useContext(ll),n=n2("useRouteError"),t=dl("useRouteError");return e!==void 0?e:(r=n.errors)==null?void 0:r[t]}function i2(){let{router:e}=e2("useNavigate"),n=dl("useNavigate"),t=w.useRef(!1);return Xf(()=>{t.current=!0}),w.useCallback(async(u,i={})=>{cn(t.current,Zf),t.current&&(typeof u=="number"?e.navigate(u):await e.navigate(u,{fromRouteId:n,...i}))},[e,n])}var qc={};function tp(e,n,t){!n&&!qc[e]&&(qc[e]=!0,cn(!1,t))}w.memo(o2);function o2({routes:e,future:n,state:t}){return np(e,void 0,t,n)}function Rn(e){W(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function a2({basename:e="/",children:n=null,location:t,navigationType:r="POP",navigator:u,static:i=!1}){W(!wu(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let o=e.replace(/^\/*/,"/"),a=w.useMemo(()=>({basename:o,navigator:u,static:i,future:{}}),[o,u,i]);typeof t=="string"&&(t=mr(t));let{pathname:s="/",search:l="",hash:c="",state:d=null,key:p="default"}=t,m=w.useMemo(()=>{let b=et(s,o);return b==null?null:{location:{pathname:b,search:l,hash:c,state:d,key:p},navigationType:r}},[o,s,l,c,d,p,r]);return cn(m!=null,`<Router basename="${o}"> is not able to match the URL "${s}${l}${c}" because it does not start with the basename, so the <Router> won't render anything.`),m==null?null:w.createElement(fn.Provider,{value:a},w.createElement(ku.Provider,{children:n,value:m}))}function s2({children:e,location:n}){return Qg(os(e),n)}function os(e,n=[]){let t=[];return w.Children.forEach(e,(r,u)=>{if(!w.isValidElement(r))return;let i=[...n,u];if(r.type===w.Fragment){t.push.apply(t,os(r.props.children,i));return}W(r.type===Rn,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),W(!r.props.index||!r.props.children,"An index route cannot have child routes.");let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=os(r.props.children,i)),t.push(o)}),t}var gi="get",yi="application/x-www-form-urlencoded";function bo(e){return e!=null&&typeof e.tagName=="string"}function l2(e){return bo(e)&&e.tagName.toLowerCase()==="button"}function c2(e){return bo(e)&&e.tagName.toLowerCase()==="form"}function d2(e){return bo(e)&&e.tagName.toLowerCase()==="input"}function f2(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function p2(e,n){return e.button===0&&(!n||n==="_self")&&!f2(e)}var Xu=null;function h2(){if(Xu===null)try{new FormData(document.createElement("form"),0),Xu=!1}catch{Xu=!0}return Xu}var m2=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function ta(e){return e!=null&&!m2.has(e)?(cn(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${yi}"`),null):e}function g2(e,n){let t,r,u,i,o;if(c2(e)){let a=e.getAttribute("action");r=a?et(a,n):null,t=e.getAttribute("method")||gi,u=ta(e.getAttribute("enctype"))||yi,i=new FormData(e)}else if(l2(e)||d2(e)&&(e.type==="submit"||e.type==="image")){let a=e.form;if(a==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let s=e.getAttribute("formaction")||a.getAttribute("action");if(r=s?et(s,n):null,t=e.getAttribute("formmethod")||a.getAttribute("method")||gi,u=ta(e.getAttribute("formenctype"))||ta(a.getAttribute("enctype"))||yi,i=new FormData(a,e),!h2()){let{name:l,type:c,value:d}=e;if(c==="image"){let p=l?`${l}.`:"";i.append(`${p}x`,"0"),i.append(`${p}y`,"0")}else l&&i.append(l,d)}}else{if(bo(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');t=gi,r=null,u=yi,o=e}return i&&u==="text/plain"&&(o=i,i=void 0),{action:r,method:t.toLowerCase(),encType:u,formData:i,body:o}}function fl(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}async function y2(e,n){if(e.id in n)return n[e.id];try{let t=await import(e.module);return n[e.id]=t,t}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function b2(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function x2(e,n,t){let r=await Promise.all(e.map(async u=>{let i=n.routes[u.route.id];if(i){let o=await y2(i,t);return o.links?o.links():[]}return[]}));return _2(r.flat(1).filter(b2).filter(u=>u.rel==="stylesheet"||u.rel==="preload").map(u=>u.rel==="stylesheet"?{...u,rel:"prefetch",as:"style"}:{...u,rel:"prefetch"}))}function Wc(e,n,t,r,u,i){let o=(s,l)=>t[l]?s.route.id!==t[l].route.id:!0,a=(s,l)=>{var c;return t[l].pathname!==s.pathname||((c=t[l].route.path)==null?void 0:c.endsWith("*"))&&t[l].params["*"]!==s.params["*"]};return i==="assets"?n.filter((s,l)=>o(s,l)||a(s,l)):i==="data"?n.filter((s,l)=>{var d;let c=r.routes[s.route.id];if(!c||!c.hasLoader)return!1;if(o(s,l)||a(s,l))return!0;if(s.route.shouldRevalidate){let p=s.route.shouldRevalidate({currentUrl:new URL(u.pathname+u.search+u.hash,window.origin),currentParams:((d=t[0])==null?void 0:d.params)||{},nextUrl:new URL(e,window.origin),nextParams:s.params,defaultShouldRevalidate:!0});if(typeof p=="boolean")return p}return!0}):[]}function v2(e,n){return k2(e.map(t=>{let r=n.routes[t.route.id];if(!r)return[];let u=[r.module];return r.imports&&(u=u.concat(r.imports)),u}).flat(1))}function k2(e){return[...new Set(e)]}function w2(e){let n={},t=Object.keys(e).sort();for(let r of t)n[r]=e[r];return n}function _2(e,n){let t=new Set;return new Set(n),e.reduce((r,u)=>{let i=JSON.stringify(w2(u));return t.has(i)||(t.add(i),r.push({key:i,link:u})),r},[])}function S2(e){let n=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return n.pathname==="/"?n.pathname="_root.data":n.pathname=`${n.pathname.replace(/\/$/,"")}.data`,n}function C2(){let e=w.useContext(gr);return fl(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function E2(){let e=w.useContext(yo);return fl(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var pl=w.createContext(void 0);pl.displayName="FrameworkContext";function rp(){let e=w.useContext(pl);return fl(e,"You must render this element inside a <HydratedRouter> element"),e}function A2(e,n){let t=w.useContext(pl),[r,u]=w.useState(!1),[i,o]=w.useState(!1),{onFocus:a,onBlur:s,onMouseEnter:l,onMouseLeave:c,onTouchStart:d}=n,p=w.useRef(null);w.useEffect(()=>{if(e==="render"&&o(!0),e==="viewport"){let x=g=>{g.forEach(h=>{o(h.isIntersecting)})},v=new IntersectionObserver(x,{threshold:.5});return p.current&&v.observe(p.current),()=>{v.disconnect()}}},[e]),w.useEffect(()=>{if(r){let x=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(x)}}},[r]);let m=()=>{u(!0)},b=()=>{u(!1),o(!1)};return t?e!=="intent"?[i,p,{}]:[i,p,{onFocus:Ir(a,m),onBlur:Ir(s,b),onMouseEnter:Ir(l,m),onMouseLeave:Ir(c,b),onTouchStart:Ir(d,m)}]:[!1,p,{}]}function Ir(e,n){return t=>{e&&e(t),t.defaultPrevented||n(t)}}function D2({page:e,...n}){let{router:t}=C2(),r=w.useMemo(()=>Wf(t.routes,e,t.basename),[t.routes,e,t.basename]);return r?w.createElement(T2,{page:e,matches:r,...n}):null}function I2(e){let{manifest:n,routeModules:t}=rp(),[r,u]=w.useState([]);return w.useEffect(()=>{let i=!1;return x2(e,n,t).then(o=>{i||u(o)}),()=>{i=!0}},[e,n,t]),r}function T2({page:e,matches:n,...t}){let r=hn(),{manifest:u,routeModules:i}=rp(),{loaderData:o,matches:a}=E2(),s=w.useMemo(()=>Wc(e,n,a,u,r,"data"),[e,n,a,u,r]),l=w.useMemo(()=>Wc(e,n,a,u,r,"assets"),[e,n,a,u,r]),c=w.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let m=new Set,b=!1;if(n.forEach(v=>{var h;let g=u.routes[v.route.id];!g||!g.hasLoader||(!s.some(y=>y.route.id===v.route.id)&&v.route.id in o&&((h=i[v.route.id])!=null&&h.shouldRevalidate)||g.hasClientLoader?b=!0:m.add(v.route.id))}),m.size===0)return[];let x=S2(e);return b&&m.size>0&&x.searchParams.set("_routes",n.filter(v=>m.has(v.route.id)).map(v=>v.route.id).join(",")),[x.pathname+x.search]},[o,r,u,s,n,e,i]),d=w.useMemo(()=>v2(l,u),[l,u]),p=I2(l);return w.createElement(w.Fragment,null,c.map(m=>w.createElement("link",{key:m,rel:"prefetch",as:"fetch",href:m,...t})),d.map(m=>w.createElement("link",{key:m,rel:"modulepreload",href:m,...t})),p.map(({key:m,link:b})=>w.createElement("link",{key:m,...b})))}function F2(...e){return n=>{e.forEach(t=>{typeof t=="function"?t(n):t!=null&&(t.current=n)})}}var up=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{up&&(window.__reactRouterVersion="7.1.5")}catch{}function P2({basename:e,children:n,window:t}){let r=w.useRef();r.current==null&&(r.current=xg({window:t,v5Compat:!0}));let u=r.current,[i,o]=w.useState({action:u.action,location:u.location}),a=w.useCallback(s=>{w.startTransition(()=>o(s))},[o]);return w.useLayoutEffect(()=>u.listen(a),[u,a]),w.createElement(a2,{basename:e,children:n,location:i.location,navigationType:i.action,navigator:u})}var ip=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Be=w.forwardRef(function({onClick:n,discover:t="render",prefetch:r="none",relative:u,reloadDocument:i,replace:o,state:a,target:s,to:l,preventScrollReset:c,viewTransition:d,...p},m){let{basename:b}=w.useContext(fn),x=typeof l=="string"&&ip.test(l),v,g=!1;if(typeof l=="string"&&x&&(v=l,up))try{let P=new URL(window.location.href),F=l.startsWith("//")?new URL(P.protocol+l):new URL(l),ne=et(F.pathname,b);F.origin===P.origin&&ne!=null?l=ne+F.search+F.hash:g=!0}catch{cn(!1,`<Link to="${l}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let h=Wg(l,{relative:u}),[y,k,_]=A2(r,p),S=j2(l,{replace:o,state:a,target:s,preventScrollReset:c,relative:u,viewTransition:d});function E(P){n&&n(P),P.defaultPrevented||S(P)}let A=w.createElement("a",{...p,..._,href:v||h,onClick:g||i?n:E,ref:F2(m,k),target:s,"data-discover":!x&&t==="render"?"true":void 0});return y&&!x?w.createElement(w.Fragment,null,A,w.createElement(D2,{page:h})):A});Be.displayName="Link";var R2=w.forwardRef(function({"aria-current":n="page",caseSensitive:t=!1,className:r="",end:u=!1,style:i,to:o,viewTransition:a,children:s,...l},c){let d=_u(o,{relative:l.relative}),p=hn(),m=w.useContext(yo),{navigator:b,basename:x}=w.useContext(fn),v=m!=null&&H2(d)&&a===!0,g=b.encodeLocation?b.encodeLocation(d).pathname:d.pathname,h=p.pathname,y=m&&m.navigation&&m.navigation.location?m.navigation.location.pathname:null;t||(h=h.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&x&&(y=et(y,x)||y);const k=g!=="/"&&g.endsWith("/")?g.length-1:g.length;let _=h===g||!u&&h.startsWith(g)&&h.charAt(k)==="/",S=y!=null&&(y===g||!u&&y.startsWith(g)&&y.charAt(g.length)==="/"),E={isActive:_,isPending:S,isTransitioning:v},A=_?n:void 0,P;typeof r=="function"?P=r(E):P=[r,_?"active":null,S?"pending":null,v?"transitioning":null].filter(Boolean).join(" ");let F=typeof i=="function"?i(E):i;return w.createElement(Be,{...l,"aria-current":A,className:P,ref:c,style:F,to:o,viewTransition:a},typeof s=="function"?s(E):s)});R2.displayName="NavLink";var N2=w.forwardRef(({discover:e="render",fetcherKey:n,navigate:t,reloadDocument:r,replace:u,state:i,method:o=gi,action:a,onSubmit:s,relative:l,preventScrollReset:c,viewTransition:d,...p},m)=>{let b=B2(),x=z2(a,{relative:l}),v=o.toLowerCase()==="get"?"get":"post",g=typeof a=="string"&&ip.test(a),h=y=>{if(s&&s(y),y.defaultPrevented)return;y.preventDefault();let k=y.nativeEvent.submitter,_=(k==null?void 0:k.getAttribute("formmethod"))||o;b(k||y.currentTarget,{fetcherKey:n,method:_,navigate:t,replace:u,state:i,relative:l,preventScrollReset:c,viewTransition:d})};return w.createElement("form",{ref:m,method:v,action:x,onSubmit:r?s:h,...p,"data-discover":!g&&e==="render"?"true":void 0})});N2.displayName="Form";function L2(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function op(e){let n=w.useContext(gr);return W(n,L2(e)),n}function j2(e,{target:n,replace:t,state:r,preventScrollReset:u,relative:i,viewTransition:o}={}){let a=ep(),s=hn(),l=_u(e,{relative:i});return w.useCallback(c=>{if(p2(c,n)){c.preventDefault();let d=t!==void 0?t:au(s)===au(l);a(e,{replace:d,state:r,preventScrollReset:u,relative:i,viewTransition:o})}},[s,a,l,t,r,n,e,u,i,o])}var O2=0,M2=()=>`__${String(++O2)}__`;function B2(){let{router:e}=op("useSubmit"),{basename:n}=w.useContext(fn),t=r2();return w.useCallback(async(r,u={})=>{let{action:i,method:o,encType:a,formData:s,body:l}=g2(r,n);if(u.navigate===!1){let c=u.fetcherKey||M2();await e.fetch(c,t,u.action||i,{preventScrollReset:u.preventScrollReset,formData:s,body:l,formMethod:u.method||o,formEncType:u.encType||a,flushSync:u.flushSync})}else await e.navigate(u.action||i,{preventScrollReset:u.preventScrollReset,formData:s,body:l,formMethod:u.method||o,formEncType:u.encType||a,replace:u.replace,state:u.state,fromRouteId:t,flushSync:u.flushSync,viewTransition:u.viewTransition})},[e,n,t])}function z2(e,{relative:n}={}){let{basename:t}=w.useContext(fn),r=w.useContext(pn);W(r,"useFormAction must be used inside a RouteContext");let[u]=r.matches.slice(-1),i={..._u(e||".",{relative:n})},o=hn();if(e==null){i.search=o.search;let a=new URLSearchParams(i.search),s=a.getAll("index");if(s.some(c=>c==="")){a.delete("index"),s.filter(d=>d).forEach(d=>a.append("index",d));let c=a.toString();i.search=c?`?${c}`:""}}return(!e||e===".")&&u.route.index&&(i.search=i.search?i.search.replace(/^\?/,"?index&"):"?index"),t!=="/"&&(i.pathname=i.pathname==="/"?t:Cn([t,i.pathname])),au(i)}function H2(e,n={}){let t=w.useContext(Jf);W(t!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=op("useViewTransitionState"),u=_u(e,{relative:n.relative});if(!t.isTransitioning)return!1;let i=et(t.currentLocation.pathname,r)||t.currentLocation.pathname,o=et(t.nextLocation.pathname,r)||t.nextLocation.pathname;return Wi(u.pathname,o)!=null||Wi(u.pathname,i)!=null}new TextEncoder;function $2(e,n=""){if(typeof window>"u"||!window.umami)return;const t=`${e}${n}`;window.umami.track(r=>({...r,url:t}))}function U2(){const e=hn(),n=w.useRef(!0);return w.useEffect(()=>{if(n.current){n.current=!1;return}$2(e.pathname,e.search)},[e.pathname,e.search]),null}/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q2=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ap=(...e)=>e.filter((n,t,r)=>!!n&&n.trim()!==""&&r.indexOf(n)===t).join(" ").trim();/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var W2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=w.forwardRef(({color:e="currentColor",size:n=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:u="",children:i,iconNode:o,...a},s)=>w.createElement("svg",{ref:s,...W2,width:n,height:n,stroke:e,strokeWidth:r?Number(t)*24/Number(n):t,className:ap("lucide",u),...a},[...o.map(([l,c])=>w.createElement(l,c)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=(e,n)=>{const t=w.forwardRef(({className:r,...u},i)=>w.createElement(G2,{ref:i,iconNode:n,className:ap(`lucide-${q2(e)}`,r),...u}));return t.displayName=`${e}`,t};/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V2=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Q2=Ze("ArrowLeft",V2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y2=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],su=Ze("ArrowUpRight",Y2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],J2=Ze("ExternalLink",K2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z2=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],X2=Ze("Github",Z2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],ny=Ze("Linkedin",ey);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],ry=Ze("Moon",ty);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M13 7 9 3 5 7l4 4",key:"vyckw6"}],["path",{d:"m17 11 4 4-4 4-4-4",key:"rchckc"}],["path",{d:"m8 12 4 4 6-6-4-4Z",key:"1sshf7"}],["path",{d:"m16 8 3-3",key:"x428zp"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}]],iy=Ze("Satellite",uy);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],ay=Ze("Sun",oy);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],ly=Ze("Twitter",sy);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],sp=Ze("X",cy);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],fy=Ze("ZoomIn",dy),dn="max-w-3xl mx-auto px-6",or="grid gap-y-1.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-8",lu="text-xs leading-6 text-gray-500 dark:text-gray-500 sm:pt-0.5",Gi="font-serif text-[21px] leading-snug text-gray-900 dark:text-gray-100",rn="text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",vn="text-[13px] text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-400 dark:decoration-gray-600 dark:hover:text-blue-300 dark:hover:decoration-blue-400",ar="https://drive.google.com/file/d/1jd2R2RyD9PpCPsIayLTL5Pi15gEE8YB6/view?usp=sharing",lp="https://www.linkedin.com/in/kriyanshi-shah",bi="kriyanshishah06@gmail.com",cp="https://github.com/kriyanshii",py="https://github.com/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged",hy="https://x.com/kriyanshii",my=[{project:"Dagu",count:"33 merged PRs",detail:"29 as author and 4 co-authored. Production Helm chart, queue capacity controls, step-level timeouts and the ps, ls and rm CLI.",href:"https://github.com/dagucloud/dagu/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Ray",count:"4 merged PRs",detail:"Shipped in Ray 2.54.0: an actor-handle kill crash, dual task error handling and a Grafana metric.",href:"https://github.com/ray-project/ray/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Temporal",count:"4 merged PRs",detail:"worker-controller: Kubernetes ServiceAccount token auth, plus Helm chart values.schema.json generation and CI validation.",href:"https://github.com/temporalio/temporal-worker-controller/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Dragonfly",count:"1 merged PR",detail:"StatefulSet podManagementPolicy on dragonfly-operator.",href:"https://github.com/dragonflydb/dragonfly-operator/pull/607"},{project:"Hatchet",count:"1 merged PR",detail:"Go SDK: fixed a data race between durable eviction and wait completion.",href:"https://github.com/hatchet-dev/hatchet/pull/5627"}],gy=[{type:"job",title:"Independent Software Engineer",role:"Remote",date:"Aug 2026 — Present",description:"",isNew:!0,bulletPoints:["Open source: 42 merged PRs as author, plus 4 co-authored with the Dagu maintainer, across workflow and distributed-systems projects. [Full list](https://github.com/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged).","Dagu (top contributor, 29 merged as author and 4 co-authored): production-grade Helm chart; queueing with global capacity controls for thousands of concurrent DAGs, including a fix for queue capacity on retry; queue override/clear; enqueue-from-spec API; step-level timeouts; retry with downstream steps; ps/ls/rm CLI with history purge; status-based search/filtering with real-time updates.","Ray (4 merged PRs, shipped in Ray 2.54.0): fixed an actor-handle kill crash, dual task error handling, and a Grafana metric.","Temporal worker-controller (4 merged PRs): Kubernetes ServiceAccount token auth for the controller and workers, plus Helm chart values.schema.json validation and CI improvements.","Products: [Serene](https://sereneworkspace.xyz), a focus-desk web app with tasks, notes and Pro billing, built solo, with 66 users and no marketing; also Recite and Android Skill Router.",'Speaker: "[Escaping Cron Hell: Building and Contributing to Dagu](https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc)" at IndiaFOSS 2026.']},{type:"job",title:"Matrix Business",role:"Software Engineer",date:"Mar 2026 — Aug 2026",description:"Built and deployed a production self-service Background Verification (BGV) platform, owning backend architecture, customer onboarding, verification workflows, and production deployment from design to launch.",bulletPoints:["Led the engineering of a production self-service BGV platform, from backend architecture and APIs to deployment and production support.","Designed backend services powering authentication, customer onboarding, document verification, reporting, and payment workflows using FastAPI and PostgreSQL.","Designed a Backend-for-Frontend (BFF) layer that simplified communication between the portal, verification services, payment gateway, and storage systems.","Managed production deployments using Docker and Nginx, resolving authentication, routing, and reverse proxy issues in production environments."]},{type:"job",title:"Cloudraft",role:"Software Engineer",date:"Jan 2026 — Mar 2026",description:"Led the migration of n8n workflows from Docker to self-managed Kubernetes, designing production platform primitives for reliable workflow orchestration at scale.",link:"https://cloudraft.io",bulletPoints:["Led migration of n8n workflows from Docker to self-managed Kubernetes for production reliability and scale.","Designed Kubernetes namespaces, Deployments, StatefulSets, Services, Ingress, ConfigMaps, and Secrets for the platform.","Architected a self-managed cluster layout that separates workloads, configuration, and secrets for safer operations.","Delivered platform engineering improvements that make workflow orchestration easier to deploy, operate, and extend."]},{type:"job",title:"Space Applications Centre (ISRO)",role:"Software Engineer",date:"Sep 2023 — Dec 2025",description:"Worked on mission-critical software powering the processing of geostationary weather satellite data for the INSAT-3DS mission, building distributed systems used for continuous scientific data processing.",bulletPoints:["Architected and developed a distributed workflow orchestration platform using Go and React for automated INSAT-3DS satellite image processing.","Designed and implemented end-to-end processing pipelines and microservices to ingest, process, and distribute geospatial satellite data.","Built an interactive scientific computing platform using JupyterHub, custom JupyterLab extensions, and domain-specific Docker images for meteorological and oceanographic analysis.","Engineered containerized environments that enabled reliable deployments in air-gapped infrastructure while simplifying software distribution and maintenance.","Integrated geospatial processing libraries and scientific tooling into production workflows to automate satellite data processing.","Improved the reliability and maintainability of systems responsible for continuous satellite data processing and workflow execution."]}],yy=[{type:"project",title:"Serene",date:"",description:"A calm in-browser focus desk with a timer, tasks, notes, account sync and Pro billing, built solo from scratch. 66 users with no marketing.",link:"https://sereneworkspace.xyz"},{type:"project",title:"Dagu",date:"",description:"Top contributor to an open-source workflow engine (33 merged PRs, 29 as author), including a production Helm chart, queueing with global capacity controls, step-level timeouts and CLI tools.",link:"https://dagu.sh"},{type:"project",title:"MapReduce, MIT 6.5840",date:"",description:"A distributed MapReduce in Go with a coordinator and workers, built for MIT's distributed systems course, with fault tolerance.",link:"https://github.com/kriyanshii/mit-6.5840"},{type:"project",title:"VisionBoardIt",date:"",description:"Vision boards of photos, notes, and emojis for personal goal-setting.",link:"https://visionboardit.art"},{type:"project",title:"Recite",date:"",description:"A web app that helps students practise speeches, poems, and recitations with progress tracking.",link:"https://www.recite.online/"},{type:"project",title:"Android Skill Router",date:"",description:"Turns natural language into reusable Android automation skills with a fine-tuned on-device model.",link:"https://huggingface.co/spaces/build-small-hackathon/android-skill-router"}],by=[{type:"project",title:"Serene",date:"",description:"A calm in-browser focus desk with a timer, tasks, notes, account sync and Pro billing, built solo from scratch. 66 users with no marketing.",link:"https://sereneworkspace.xyz/"},{type:"project",title:"MapReduce, MIT 6.5840",date:"",description:"A distributed MapReduce in Go with a coordinator and workers, built for MIT's distributed systems course, with fault tolerance.",link:"https://github.com/kriyanshii/mit-6.5840"},{type:"project",title:"Android Skill Router",date:"",description:"Turns natural language into reusable Android automation skills with a fine-tuned on-device model.",link:"https://huggingface.co/spaces/build-small-hackathon/android-skill-router"},{type:"project",title:"Recite",date:"",description:"A web app that helps students practise speeches, poems, and recitations with progress tracking.",link:"https://www.recite.online/"},{type:"project",title:"Shell",date:"",description:"A minimalist Unix shell built from scratch in Go.",link:"https://github.com/kriyanshii/shell-go"},{type:"project",title:"Grep",date:"",description:"An implementation of the classic grep utility built from scratch in Go.",link:"https://github.com/kriyanshii/grep-go"},{type:"project",title:"VisionBoardIt",date:"",description:"Vision boards of photos, notes, and emojis for personal goal-setting.",link:"https://visionboardit.art/"},{type:"project",title:"Wordle",date:"",description:"A from-scratch Wordle implementation in TypeScript.",link:"https://github.com/kriyanshii/wordle"},{type:"project",title:"Bubble Burst",date:"",description:"A browser game where you pop bubbles as they appear on screen.",link:"https://github.com/kriyanshii/bubble-burst"},{type:"project",title:"Rock Paper Scissors",date:"",description:"A classic Rock-Paper-Scissors game in TypeScript.",link:"https://github.com/kriyanshii/rock-paper-scissors"}],dp=[{title:"Escaping Cron Hell: Building and Contributing to Dagu",description:"IndiaFOSS 2026, Cloud & DevOps, 27 Sep.",year:"2026",tag:"Conference Talk",link:"https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc",linkLabel:"Session"},{title:"Interactive Computing Environments for Open Science",description:"JupyterHub and Mercury for open science.",year:"2025",tag:"Conference Talk",link:"https://youtu.be/6o_XY5jBchY"}],xy=[{project:"Hatchet",summary:"hatchet-dev/hatchet.",bullets:[{status:"merged",prs:[{label:"#5627",href:"https://github.com/hatchet-dev/hatchet/pull/5627"}],text:"fix a race in Go SDK durable eviction by snapshotting wait state under the record lock (Dec 2026)"}],links:[]},{project:"Dragonfly",summary:"dragonflydb/dragonfly-operator.",bullets:[{status:"merged",prs:[{label:"#607",href:"https://github.com/dragonflydb/dragonfly-operator/pull/607"}],text:"allow setting StatefulSet podManagementPolicy (Oct 2026)"}],links:[]},{project:"Temporal",summary:"temporalio/helm-charts and temporalio/temporal-worker-controller.",bullets:[{status:"merged",prs:[{label:"worker-controller #706",href:"https://github.com/temporalio/temporal-worker-controller/pull/706"}],text:"authenticate with rotating Kubernetes ServiceAccount tokens instead of long-lived Secrets (Dec 2026)"},{status:"merged",prs:[{label:"helm-charts #976",href:"https://github.com/temporalio/helm-charts/pull/976"}],text:"allow --defaultdb on the schema job (Oct 2026)"},{status:"merged",prs:[{label:"worker-controller #565",href:"https://github.com/temporalio/temporal-worker-controller/pull/565"}],text:"generate values.schema.json from values.yaml (Oct 2026)"},{status:"merged",prs:[{label:"worker-controller #561",href:"https://github.com/temporalio/temporal-worker-controller/pull/561"}],text:"fail CI when values.yaml changes without a schema update (Sep 2026)"},{status:"merged",prs:[{label:"worker-controller #558",href:"https://github.com/temporalio/temporal-worker-controller/pull/558"}],text:"document extraEnv proxy usage and validate EnvVar shape (Aug 2026)"}],links:[]},{project:"Grafana k6",summary:"grafana/k6.",bullets:[{status:"merged",prs:[{label:"#6561",href:"https://github.com/grafana/k6/pull/6561"}],text:"include the searched path when a local file cannot be found (Oct 2026)"}],links:[]},{project:"Dagu",summary:"33 merged PRs on dagucloud/dagu, 29 as author and 4 co-authored with the maintainer.",bullets:[{status:"merged",prs:[{label:"#3157",href:"https://github.com/dagucloud/dagu/pull/3157"}],text:"local command notification channel (Oct 2026)"},{status:"merged",prs:[{label:"#3189",href:"https://github.com/dagucloud/dagu/pull/3189"}],text:"route loopback certificates through the cert proxy (Oct 2026)"},{status:"merged",prs:[{label:"#3190",href:"https://github.com/dagucloud/dagu/pull/3190"}],text:"dagu dry --format json (Oct 2026)"},{status:"merged",join:"and",prs:[{label:"#3058",href:"https://github.com/dagucloud/dagu/pull/3058"},{label:"#3059",href:"https://github.com/dagucloud/dagu/pull/3059"}],text:"xlsx protected workbooks and whole-number column formatting (Oct 2026)"},{status:"merged",prs:[{label:"#2582",href:"https://github.com/dagucloud/dagu/pull/2582"}],text:"retry a step with its downstream steps (Aug 2026)"},{status:"merged",prs:[{label:"#2454",href:"https://github.com/dagucloud/dagu/pull/2454"},{label:"#2455",href:"https://github.com/dagucloud/dagu/pull/2455"},{label:"#2456",href:"https://github.com/dagucloud/dagu/pull/2456"}],text:"ps, rm and ls CLI commands (Aug 2026)"},{status:"merged",prs:[{label:"#2173",href:"https://github.com/dagucloud/dagu/pull/2173"}],text:"UI fix for eval-backed default params (May 2026)"},{status:"merged",prs:[{label:"#1676",href:"https://github.com/dagucloud/dagu/pull/1676"}],text:"scheduler respects global queue capacity on retry (Feb 2026)"},{status:"merged",prs:[{label:"#1613",href:"https://github.com/dagucloud/dagu/pull/1613"}],text:"production-ready Helm chart for Kubernetes (Feb 2026)"},{status:"merged",prs:[{label:"#1457",href:"https://github.com/dagucloud/dagu/pull/1457"}],text:"process a queue-specified job, co-authored with the maintainer (Dec 2025)"},{status:"merged",prs:[{label:"#1381",href:"https://github.com/dagucloud/dagu/pull/1381"}],text:"allow rescheduling a DAG run, co-authored with the maintainer (Nov 2025)"},{status:"merged",prs:[{label:"#1378",href:"https://github.com/dagucloud/dagu/pull/1378"}],text:"add --from-run-id to the start command, co-authored with the maintainer (Nov 2025)"},{status:"merged",prs:[{label:"#940",href:"https://github.com/dagucloud/dagu/pull/940"}],text:"queue feature, co-authored with the maintainer (May 2025)"}],links:[{label:"Merged as author",href:"https://github.com/dagucloud/dagu/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{label:"IndiaFOSS 2026 talk",href:"https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc"}]},{project:"Argo Workflows",summary:"argoproj/argo-workflows.",bullets:[{status:"merged",prs:[{label:"#16850",href:"https://github.com/argoproj/argo-workflows/pull/16850"}],text:"move concurrency fixtures into testdata (Sep 2026)"}],links:[]},{project:"Ray",summary:"ray-project/ray.",bullets:[{status:"merged",prs:[{label:"#60481",href:"https://github.com/ray-project/ray/pull/60481"}],text:"fix a Grafana panel metric name (Jan 2026)"},{status:"merged",prs:[{label:"#60171",href:"https://github.com/ray-project/ray/pull/60171"}],text:"move datasource/datasink tests into a subfolder (Jan 2026)"},{status:"merged",prs:[{label:"#59425",href:"https://github.com/ray-project/ray/pull/59425"}],text:"fix crash when killing an actor handle from a previous session (Jan 2026)"},{status:"merged",prs:[{label:"#59507",href:"https://github.com/ray-project/ray/pull/59507"}],text:"handle dual task errors with read-only args (Jan 2026)"}],links:[]}],fp="home-announcement-isro-tweet-dismissed-session",vy="https://x.com/kriyanshii/status/2116203185597804869";function ky(){try{return sessionStorage.getItem(fp)==="1"}catch{return!1}}const Gc="inline-flex items-center gap-0.5 whitespace-nowrap text-blue-700 underline decoration-blue-300 underline-offset-[3px] transition-colors hover:text-blue-900 hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-500/50 dark:hover:text-blue-200 dark:hover:decoration-blue-300";function wy(){const{pathname:e}=hn(),[n,t]=w.useState(ky);if(e!=="/"||n)return null;const r=()=>{try{sessionStorage.setItem(fp,"1")}catch{}t(!0)};return f.jsx("div",{className:"border-b border-blue-100 bg-blue-50/80 dark:border-blue-900/40 dark:bg-blue-950/30",children:f.jsxs("div",{className:`${dn} flex items-start gap-3 py-2.5 text-[13px] leading-relaxed sm:items-center`,children:[f.jsx(iy,{size:15,strokeWidth:1.75,"aria-hidden":"true",className:"mt-[3px] shrink-0 text-blue-600 dark:text-blue-400 sm:mt-0"}),f.jsxs("div",{className:"flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-1",children:[f.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[f.jsx("span",{className:"font-bold text-gray-900 dark:text-gray-100",children:"2.4k people"})," visited in a day after"," ",f.jsxs("a",{href:vy,target:"_blank",rel:"noopener noreferrer",className:Gc,children:["my ISRO satellite tweet",f.jsx(su,{size:12,"aria-hidden":"true"})]})]}),f.jsxs("a",{href:ar,target:"_blank",rel:"noopener noreferrer",className:Gc,children:["Resume",f.jsx(su,{size:12,"aria-hidden":"true"})]})]}),f.jsx("button",{type:"button",onClick:r,"aria-label":"Dismiss announcement",className:"-mr-1.5 shrink-0 rounded p-1 text-gray-500 transition-colors hover:bg-blue-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-blue-900/40 dark:hover:text-gray-100",children:f.jsx(sp,{size:14})})]})})}const pp=w.createContext(void 0);function _y({children:e}){const[n,t]=w.useState(()=>localStorage.getItem("theme")||"light");w.useEffect(()=>{localStorage.setItem("theme",n),document.documentElement.classList.toggle("dark",n==="dark")},[n]);const r=()=>{t(u=>u==="light"?"dark":"light")};return f.jsx(pp.Provider,{value:{theme:n,toggleTheme:r},children:e})}function Sy(){const e=w.useContext(pp);if(e===void 0)throw new Error("useTheme must be used within a ThemeProvider");return e}const Cy=[{to:"/",label:"Home",match:e=>e==="/"},{to:"/blog",label:"Blog",match:e=>e==="/blog"||e.startsWith("/blog/")},{to:"/projects",label:"Projects",match:e=>e==="/projects"},{to:"/resume",label:"Resume",match:e=>e==="/resume"},{to:"/talks",label:"Talks",match:e=>e==="/talks"},{to:"/opensource",label:"OSS",match:e=>e==="/opensource"}];function Ey(){const e=hn(),{theme:n,toggleTheme:t}=Sy();return f.jsx("nav",{className:"py-8",children:f.jsx("div",{className:dn,children:f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-x-6 gap-y-3",children:[f.jsx(Be,{to:"/",className:"font-serif text-xl text-gray-900 transition-colors hover:text-blue-700 dark:text-gray-100 dark:hover:text-blue-300",children:"kriyanshi"}),f.jsxs("div",{className:"flex flex-wrap items-center gap-x-5 gap-y-2",children:[Cy.map(({to:r,label:u,match:i})=>{const o=i(e.pathname);return f.jsx(Be,{to:r,"aria-current":o?"page":void 0,className:`text-[13px] underline-offset-[6px] transition-colors ${o?"text-gray-900 underline decoration-blue-600 decoration-2 dark:text-gray-100 dark:decoration-blue-400":"text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"}`,children:u},r)}),f.jsx("button",{onClick:t,className:"p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100","aria-label":"Toggle theme",children:n==="dark"?f.jsx(ay,{size:16}):f.jsx(ry,{size:16})})]})]})})})}const mn="https://kriyanshii.github.io",Ay="Kriyanshi",Dy="Independent software engineer building backend and platform systems.",as="Kriyanshi",hp="Independent software engineer building backend and platform systems. Previously at Matrix Business, Cloudraft and ISRO's Space Applications Centre (satellite data pipelines, JupyterHub platforms, workflow infrastructure). Open-source contributor to Dagu, Ray, Temporal and Dragonfly. Open to backend, Go and platform roles.",Su=`${mn}/og/blog-default.png`;function Nr(e){return e.startsWith("http")?e:`${mn}${e.startsWith("/")?e:`/${e}`}`}function Iy(e){return`${mn}/blog/${e}`}function Ty(e,n){return n?Nr(n):`${mn}/og/${e}.png`}function Fy(e){return`${e} | ${Ay}`}function Py(e){return{"@context":"https://schema.org","@type":"BlogPosting",headline:e.title,description:e.description,url:e.url,datePublished:e.datePublished,dateModified:e.dateModified??e.datePublished,image:e.image,author:{"@type":"Person","@id":`${Nr("/")}#person`,name:"Kriyanshi Shah",alternateName:as,url:Nr("/")},publisher:{"@type":"Person","@id":`${Nr("/")}#person`,name:"Kriyanshi Shah",alternateName:as,url:Nr("/")},...e.tag?{articleSection:e.tag}:{},mainEntityOfPage:{"@type":"WebPage","@id":e.url}}}function ve(e,n,t=!1){const r=t?`meta[property="${e}"]`:`meta[name="${e}"]`;let u=document.head.querySelector(r),i=!1;return u||(u=document.createElement("meta"),t?u.setAttribute("property",e):u.setAttribute("name",e),document.head.appendChild(u),i=!0),u.setAttribute("content",n),{element:u,created:i}}function Ry(e,n){let t=document.head.querySelector(`link[rel="${e}"]`),r=!1;return t||(t=document.createElement("link"),t.setAttribute("rel",e),document.head.appendChild(t),r=!0),t.setAttribute("href",n),{element:t,created:r}}function Ny(e,n){let t=document.head.querySelector(`script[data-seo-id="${e}"]`);return t||(t=document.createElement("script"),t.type="application/ld+json",t.setAttribute("data-seo-id",e),document.head.appendChild(t)),t.textContent=JSON.stringify(n),t}function Ly(e){const n=document.title;document.title=Fy(e.title);const t=[ve("description",e.description),Ry("canonical",e.canonical),ve("og:title",e.title,!0),ve("og:description",e.description,!0),ve("og:url",e.canonical,!0),ve("og:type",e.ogType??"website",!0),ve("og:locale","en_US",!0),ve("twitter:card",e.ogImage?"summary_large_image":"summary"),ve("twitter:title",e.title),ve("twitter:description",e.description)];e.ogImage&&t.push(ve("og:image",e.ogImage,!0),ve("twitter:image",e.ogImage)),e.publishedTime&&t.push(ve("article:published_time",e.publishedTime,!0)),e.author&&t.push(ve("article:author",e.author,!0)),e.tag&&t.push(ve("article:section",e.tag,!0));const u=e.ogType==="article"?Ny("page-seo-jsonld",Py({title:e.title,description:e.description,url:e.canonical,datePublished:e.publishedTime??new Date().toISOString().split("T")[0],image:e.ogImage,tag:e.tag})):null;return()=>{document.title=n,t.forEach(({element:i,created:o})=>{o&&i.remove()}),u==null||u.remove()}}function At(e){return w.useEffect(()=>Ly(e),[e.title,e.description,e.canonical,e.ogType,e.ogImage,e.publishedTime,e.author,e.tag]),null}function jy(e){const n=new URL(e),t=n.pathname.replace(/\/$/,"");return`${n.hostname.replace(/^www\./,"")}${t}`}function mp({items:e}){return f.jsx("ul",{className:"grid gap-x-10 gap-y-10 sm:grid-cols-2",children:e.map(n=>f.jsx("li",{children:f.jsxs("a",{href:n.link,target:"_blank",rel:"noopener noreferrer",className:"group block border-t border-gray-200 pt-5 transition-colors hover:border-blue-600 dark:border-gray-800 dark:hover:border-blue-400",children:[f.jsxs("div",{className:"flex items-start justify-between gap-3",children:[f.jsx("h3",{className:"font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300",children:n.title}),f.jsx(su,{size:16,"aria-hidden":"true",className:"mt-1.5 shrink-0 text-gray-400 transition-colors group-hover:text-blue-700 dark:text-gray-600 dark:group-hover:text-blue-300"})]}),f.jsx("p",{className:"mt-2 text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n.description}),n.link&&f.jsx("p",{className:"mt-3 truncate text-xs text-gray-500 dark:text-gray-500",children:jy(n.link)})]})},n.title))})}function ei({title:e,intro:n,action:t}){return f.jsxs("div",{className:"mb-10",children:[f.jsxs("div",{className:"flex items-baseline justify-between gap-4",children:[f.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:e}),t]}),n&&f.jsx("p",{className:"mt-2 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n})]})}const ra=3;function gp({href:e,children:n,className:t}){const r=e.startsWith("http");return f.jsx("a",{href:e,className:t,...r?{target:"_blank",rel:"noopener noreferrer"}:{},children:n})}function Oy({text:e}){const n=[],t=/\[([^\]]+)\]\(([^)]+)\)/g;let r=0,u;for(;(u=t.exec(e))!==null;){u.index>r&&n.push(e.slice(r,u.index));const[,i,o]=u;n.push(f.jsx(gp,{href:o,className:"text-gray-800 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-200 dark:decoration-gray-600 dark:hover:text-blue-300",children:i},`${o}-${u.index}`)),r=u.index+u[0].length}return r===0?e:(r<e.length&&n.push(e.slice(r)),f.jsx(f.Fragment,{children:n}))}function My({item:e}){const[n,t]=w.useState(!1),r=w.useId(),u=e.bulletPoints??[],i=u.length-ra>=2?u.length-ra:0,o=n||i===0?u:u.slice(0,ra);return f.jsxs("li",{className:or,children:[f.jsxs("div",{className:lu,children:[f.jsx("p",{children:e.date}),e.isNew&&f.jsxs("p",{className:"mt-1 inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-300",children:[f.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400","aria-hidden":"true"}),"Current"]})]}),f.jsxs("div",{className:"min-w-0",children:[f.jsx("h3",{className:Gi,children:e.link?f.jsx(gp,{href:e.link,className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:e.title}):e.title}),e.role&&f.jsx("p",{className:"mt-0.5 text-[13px] text-gray-500 dark:text-gray-500",children:e.role}),e.description&&f.jsx("p",{className:`mt-3 max-w-[62ch] ${rn}`,children:e.description}),o.length>0&&f.jsx("ul",{id:r,className:"mt-3 max-w-[62ch] space-y-2",children:o.map(a=>f.jsxs("li",{className:`flex gap-3 ${rn}`,children:[f.jsx("span",{className:"mt-[0.7em] h-px w-2.5 shrink-0 bg-gray-400 dark:bg-gray-600","aria-hidden":"true"}),f.jsx("span",{children:f.jsx(Oy,{text:a})})]},a))}),i>0&&f.jsx("button",{type:"button",onClick:()=>t(a=>!a),"aria-expanded":n,"aria-controls":r,className:"mt-3 pl-[1.375rem] text-[13px] text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-400 dark:decoration-gray-600 dark:hover:text-blue-300",children:n?"Show less":`Show ${i} more`})]})]})}function By({items:e}){return f.jsx("ol",{className:"space-y-14",children:e.map(n=>f.jsx(My,{item:n},`${n.title}-${n.date}`))})}const yp=`---
title: What Air-Gapped Systems Taught Me About Software Supply-Chain Trust
date: 2026-05-20
tag: Tech
description: Lessons from building secure JupyterHub environments in air-gapped systems at ISRO on software supply-chain trust, source builds, and reproducible scientific computing.
---

## Introduction

A few days ago, I was reading [Chainguard’s article on preventing malware in Chainguard Libraries](https://www.chainguard.dev/unchained/how-does-chainguard-prevent-malware-in-chainguard-libraries). Their emphasis on building binaries directly from source rather than inheriting trust from opaque upstream artifacts felt strangely familiar.

It reminded me of some of the work we did while building secure JupyterHub environments for scientific workloads at SAC, ISRO.

Building JupyterHub in partially air-gapped environments at ISRO taught me that software supply-chain trust is really about visibility, not just security policy.

At the time, I never thought about it in terms like “software supply-chain security” or “artifact provenance.” We were mostly trying to make scientific computing work reliably inside partially air-gapped environments. Looking back now, I realize many of the operational constraints we dealt with naturally pushed us toward questions the industry is now formalizing much more explicitly.

---

## Air-Gapped Workflow

The first thing air-gapped systems change is your relationship with the internet itself.

In most engineering environments today, the network quietly becomes part of the runtime. Dependencies are downloaded dynamically. Container images are pulled from registries without much thought. Package managers resolve transitive dependencies invisibly. Trust is inherited passively because the surrounding ecosystem is designed to feel frictionless.

Inside constrained systems, that abstraction disappears very quickly.

*Figure: Artifacts move from an internet-connected acquisition machine through controlled transfer into the air-gapped build environment, then into custom UBI9 container images and JupyterHub.*

\`\`\`mermaid
flowchart LR

A[Internet Connected Machine] --> B[Download Source Code]
A --> C[Fetch Python Packages]
A --> D[Collect RPM Dependencies]
A --> E[Access Documentation]
A --> F[Retrieve Build Requirements]

B --> G[Controlled Artifact Transfer]
C --> G
D --> G
E --> G
F --> G

G --> H[Air-Gapped Environment]

H --> I[Build Scientific Libraries From Source]
H --> J[Compile Native Dependencies]
H --> K[Configure Python Runtime]
H --> L[Resolve Shared Object Dependencies]

I --> M[Custom UBI9 Container Images]
J --> M
K --> M
L --> M

M --> N[JupyterHub Deployment]

N --> O[Persistent Notebook Environments]
N --> P[Isolated User Workloads]
N --> Q[Notebook Execution]
N --> R[Notebook to Webpage Conversion]
\`\`\`

We primarily worked on isolated systems with a single internet-connected machine acting as the external acquisition point. Source code, Python packages, RPM dependencies, documentation, and build requirements were collected there first and then transferred internally into the air-gapped environment where the actual builds happened.

That workflow changes how you think about software almost immediately.

A simple \`pip install\` no longer feels lightweight. Every dependency introduces questions around compatibility, reproducibility, runtime behavior, and operational trust boundaries. The movement of artifacts itself becomes important because software no longer enters the environment invisibly.

---

## Trust Boundaries

*Figure: External internet sources feed an artifact acquisition machine; only approved artifacts cross the trust boundary into the air-gapped environment for source builds and controlled deployment.*

\`\`\`mermaid
flowchart TD

A[External Internet Sources] --> B[Artifact Acquisition Machine]

B --> C{Trust Boundary}

C -->|Approved Artifacts Only| D[Air-Gapped Environment]

D --> E[Source Builds]
D --> F[Dependency Resolution]
D --> G[Runtime Validation]
D --> H[Container Image Creation]

H --> I[Controlled Deployment]
\`\`\`

Over time, source builds started feeling easier to trust than binaries we did not fully understand.

Not because source builds are automatically safer, but because they exposed more of the system. Compilation steps became visible. Linked libraries became visible. Runtime incompatibilities became visible. Hidden assumptions became visible.

---

## Scientific Python Dependencies

Scientific Python ecosystems amplified this in ways I did not fully appreciate initially.

A large part of the environment depended on libraries like Astropy, Skyfield, and SunPy, along with geospatial tooling around GDAL and several native dependencies sitting underneath the Python layer. Much of this work lives in the same design space as the [interactive computing platform](/blog/interacitve-computing-environments) we built for open science workloads in India.

At first, the environment looked manageable. Most libraries installed normally until geospatial tooling entered the picture.

*Figure: Scientific Python packages depend on C/C++ extensions, Fortran libraries, compiler toolchains, and OS-level dependencies; each layer can introduce build failures in isolated environments.*

\`\`\`mermaid
flowchart LR

A[Python Application Layer] --> B[Scientific Python Packages]

B --> C[C / C++ Extensions]
C --> D[Fortran Dependencies]
D --> E[System Libraries]
E --> F[Compiler Toolchains]
F --> G[OS-Level Dependencies]

G --> H[YUM Repositories]
G --> I[Shared Object Files]
G --> J[Python ABI Compatibility]

J --> K[Build Failures]
I --> K
H --> K

K --> L[Operational Complexity]
\`\`\`

GDAL in particular became a recurring source of operational pain.

Sometimes a build would succeed on one system and fail silently inside another environment with an almost identical dependency graph. Other times the Python environment itself looked healthy while a missing \`.so\` dependency several layers below quietly broke runtime behavior. There were cases where the compiler version was technically compatible, but linked against libraries the isolated runtime environment could not properly resolve later.

A surprising amount of engineering time went into tracing dependency behavior rather than writing application code.

That experience changed how I thought about dependency trees entirely.

In normal internet-connected environments, package managers hide most dependency complexity behind a single command. Inside isolated systems, every dependency becomes visible at once. Native libraries, compiler toolchains, Python ABI compatibility, yum repositories, runtime linkages - everything surfaces eventually.

Dependency drift stopped feeling like maintenance overhead and started feeling more like operational uncertainty.

---

## Source Builds vs Prebuilt Binaries

*Figure: Prebuilt binaries hide build assumptions and linked libraries, reducing trust; source builds expose compilation steps and dependencies, increasing confidence.*

\`\`\`mermaid
flowchart TD

A[Prebuilt Binary] --> B[Hidden Build Assumptions]
A --> C[Unknown Linked Libraries]
A --> D[Opaque Dependency Chains]

E[Source Build] --> F[Visible Compilation Steps]
E --> G[Traceable Dependencies]
E --> H[Better Runtime Visibility]

B --> I[Reduced Trust]
C --> I
D --> I

F --> J[Higher Confidence]
G --> J
H --> J
\`\`\`

One practical decision we made fairly early was locking Python versions and building the environment around a controlled runtime combination. Initially it felt like operational convenience. Over time it became clear it was actually a way of reducing uncertainty inside an already fragile ecosystem.

Scientific stacks are difficult enough without uncontrolled upgrades introducing additional instability.

Keeping runtimes predictable reduced rebuild complexity, minimized subtle incompatibilities, and made debugging far more survivable in constrained environments where iteration cycles were naturally slower. That same instinct, designing for predictable failure modes rather than hoping workflows succeed, shows up in [building resilient workflows](/blog/partial-success) more broadly.

---

## Locked Runtimes and Reproducibility

*Figure: Locking Python versions and controlling the runtime reduces dependency drift, leading to deterministic builds and operational stability.*

\`\`\`mermaid
flowchart LR

A[Uncontrolled Upgrades] --> B[Dependency Drift]
B --> C[Runtime Instability]
C --> D[Difficult Debugging]

E[Locked Python Version] --> F[Controlled Runtime]
F --> G[Deterministic Builds]
G --> H[Reduced Variability]
H --> I[Operational Stability]
\`\`\`

The container layer mattered for similar reasons.

We built our custom images on top of UBI9 largely because it provided a stable and enterprise-grade base to build on. In environments where scientific dependencies were already complicated enough, reducing variability at the operating system layer improved reproducibility and long-term maintainability significantly.

What I find interesting now is how many modern supply-chain-security conversations revolve around operational realities that constrained systems naturally expose.

At the time, we were not implementing SBOM pipelines, signed artifacts, provenance frameworks, or attestation systems explicitly. But many of the underlying concerns were already present. Questions around dependency trust, deterministic environments, artifact control, and reproducibility emerged naturally once internet access stopped being treated as invisible infrastructure.

---

## Platform Engineering Under Constraints

Even developer experience started looking different under those constraints.

The goal was not only to secure infrastructure. Researchers still needed environments that were usable. We spent considerable effort building persistent notebook environments, reproducible Python setups, isolated workloads, and workflows like one-click notebook-to-webpage conversion because security constraints alone are not enough to make a platform useful.

*Figure: Security constraints shaped platform design: persistent notebooks, reproducible environments, isolated workloads, and self-service workflows together produced a usable scientific platform.*

\`\`\`mermaid
flowchart TD

A[Security Constraints] --> B[Developer Platform Design]

B --> C[Persistent Notebook Environments]
B --> D[Reproducible Python Environments]
B --> E[Isolated User Workloads]
B --> F[Self-Service Workflows]
B --> G[Notebook to Webpage Conversion]

C --> H[Usable Scientific Platform]
D --> H
E --> H
F --> H
G --> H
\`\`\`

That experience changed how I think about platform engineering more broadly.

Infrastructure systems are also trust systems. And trust is often shaped less by explicit security policy and more by operational design decisions quietly accumulating underneath developer workflows.

Looking back, I do not think air-gapped systems necessarily made development harder.

They simply made inherited trust assumptions impossible to ignore.

*Figure: Air-gapped constraints force visibility, which leads to understanding, controlled dependencies, deterministic systems, and operational trust.*

\`\`\`mermaid
flowchart LR

A[Visibility] --> B[Understanding]
B --> C[Controlled Dependencies]
C --> D[Deterministic Systems]
D --> E[Operational Trust]

F[Air-Gapped Constraints] --> A
\`\`\`

---

## Further Context

I also had the opportunity to speak publicly about parts of this infrastructure work and the JupyterHub ecosystem we built around constrained scientific workloads. Looking back, many of the operational concerns discussed there now feel closely connected to broader conversations around software trust, reproducibility, and infrastructure design.

[Watch my talk on building JupyterHub for air-gapped scientific workloads](https://www.youtube.com/live/NyQced4oJVM?t=9548s)
`,bp=`---
title: From "Play My Workout Playlist" to a Real Android Tap Plan
date: 2026-06-16
tag: Tech
description: How a 3B-parameter model turns messy phone requests into replayable UI automation without shipping your life to a cloud API.
---

Built for the [Build Small Hackathon](https://huggingface.co/build-small-hackathon) Backyard AI track, sponsored by Modal. Also published on [Hugging Face](https://huggingface.co/blog/build-small-hackathon/android-skill-router).

## Introduction

How does a 3B-parameter model turn messy phone requests into replayable UI automation without shipping your life to a cloud API?

---

## The Problem with Phone Automation Today

You say: *"text mom on whatsapp i'm on my way."*

A voice assistant might reply with a web search, a generic "I can't do that," or a cloud API call that only works if WhatsApp cooperates. What you actually want is simpler and more direct: open WhatsApp, find Mom, type the message, send it.

That gap between **natural language** and **deterministic UI actions on a real device** is what **Android Skill Router** is built to close.

### Why cloud agents fall short for personal automation

Most phone automation today follows one of two paths:

| Approach | Strength | Weakness |
| --- | --- | --- |
| **Cloud voice assistants** | Understand broad language | Can't tap your apps; privacy concerns; needs network |
| **Macro/script tools** | Deterministic replay | Require exact trigger phrases; no natural language |
| **Vision-based agents** | Flexible | Slow, expensive, hallucinate UI coordinates |

Android Skill Router takes a third path: **a small local classifier that understands messy language, paired with pre-recorded UI trajectories that an accessibility runtime replays exactly.**

The core insight:

> You don't need a 70B frontier model to *do* the tapping. You need a 3B model to understand *what you mean*, then hand off to a fixed replay plan.

\`\`\`
"play my workout playlist"
    → spotify_play_playlist
    → trajectories/spotify_play_playlist.json
    → Pocket Automator replays taps on device
\`\`\`

This is the classifier layer of the **[Pocket Automator](https://github.com/kriyanshii/pocket-automator)** stack: record once on your phone, route forever with a tiny local model.

---

## The Architecture: Classify, Route, Replay

The system has three layers, each deliberately small and composable.

*Figure: Natural language prompts flow through a fine-tuned classifier into skill routing and trajectory replay.*

\`\`\`mermaid
flowchart LR
    A[Natural language prompt] --> B[Fine-tuned Qwen2.5-3B]
    B --> C["Structured intent\\n{skill, parameters}"]
    C --> D[Skill Router]
    D --> E[Trajectory JSON]
    E --> F[Pocket Automator replay]
\`\`\`

### Layer 1: Intent classifier

A fine-tuned **Qwen2.5-3B-Instruct** model receives a user prompt and returns structured JSON:

\`\`\`json
{
  "skill": "whatsapp_send_message",
  "parameters": {
    "contact": "mom",
    "message": "i'm on my way"
  }
}
\`\`\`

The model handles slang, typos, incomplete phrasing, and app disambiguation (WhatsApp vs Gmail vs Slack). It never invents UI steps. It only picks from 15 known skills and extracts parameter slots.

### Layer 2: Skill router

A deterministic lookup table maps skill names to trajectory files:

\`\`\`python
SKILL_TO_TRAJECTORY = {
    "whatsapp_send_message": "trajectories/whatsapp_send_message.json",
    "spotify_play_playlist": "trajectories/spotify_play_playlist.json",
    # ... 15 skills total
}
\`\`\`

If the model returns \`whatsapp_send_message\`, the router loads \`trajectories/whatsapp_send_message.json\`. No guessing, no hallucination. If the skill doesn't exist or the file is missing, the system fails loudly with a clear error.

The router also includes **defensive parsing**: skill aliases (\`send_whatsapp\` → \`whatsapp_send_message\`), JSON extraction from noisy model output, and keyword fallbacks when the model returns an unknown label.

### Layer 3: Trajectory replay

Each trajectory is a JSON file exported from **[Pocket Automator](https://github.com/kriyanshii/pocket-automator)**, an Android accessibility recorder. It contains:

- A **task description** (the original human intent)
- The **target app package** (\`com.whatsapp\`, \`com.spotify.music\`, etc.)
- A sequence of **steps**, each with a full UI tree snapshot and an action

Example step from a WhatsApp trajectory:

\`\`\`json
{
  "timestamp": 4024,
  "screen": { /* full accessibility tree */ },
  "action": {
    "type": "click",
    "resourceId": "com.motorola.launcher3:id/icon",
    "contentDescription": "WhatsApp",
    "path": [0, 0, 0, 0, 2, 0, 0]
  },
  "packageName": "com.motorola.launcher3"
}
\`\`\`

Action types include \`click\`, \`set_text\`, and scroll gestures. Pocket Automator resolves nodes at replay time using resource IDs, content descriptions, and tree paths, so minor UI changes don't break the flow.

### The separation of concerns

| Component | Responsibility | Can fail? |
| --- | --- | --- |
| Language model | Understand intent | Gracefully; fallbacks exist |
| Skill router | Map intent → file | Never; deterministic lookup |
| Trajectory | Store ground-truth UI steps | Never; fixed recording |
| Pocket Automator | Execute on device | Only if UI changed drastically |

This is the design bet: **language understanding is fuzzy; automation must be exact.**

---

## Recording UI Flows on Android

Every skill starts on hardware you own. No synthetic UI trees, no emulated taps, real recordings from a real Motorola device.

### Pocket Automator: the Android recorder

**[Pocket Automator](https://github.com/kriyanshii/pocket-automator)** is an Android accessibility app that:

1. **Records** taps, text input, and scrolls while you use any app
2. **Captures** the full accessibility tree at each step (node IDs, bounds, class names, text)
3. **Exports** recordings as JSON for training pipelines
4. **Replays** saved recordings with smart node resolution

Requirements: Android 10+ (API 29), accessibility service enabled, overlay permission.

### The recording workflow

1. Open Pocket Automator and tap **Record**
2. Name your task (e.g., "message hi to biraj on WhatsApp")
3. Perform the task naturally on your phone
4. Stop recording from the floating overlay
5. Export the JSON to your development machine
6. Place it in \`trajectories/\` and run \`scripts/generate_skill_dataset.py\`

The script reads each trajectory's \`task\` and \`app\` fields, derives a snake_case skill name, and writes \`data/skills.jsonl\`:

\`\`\`json
{"skill": "whatsapp_send_message", "task": "message hi to biraj on WhatsApp"}
{"skill": "spotify_play_playlist", "task": "play liked songs playlist from Spotify"}
{"skill": "create_alarm", "task": "create alarm for 7 am tomorrow"}
\`\`\`

Skill name derivation uses app package and task keywords, WhatsApp tasks become \`whatsapp_send_message\`, Spotify pause tasks become \`spotify_pause\`, and so on.

### The 15 skills

| Skill | App | Example task |
| --- | --- | --- |
| \`create_alarm\` | Clock | Set alarm for 7 am tomorrow |
| \`calendar_create_event\` | Calendar | Create event tomorrow 4 pm |
| \`wifi_enable\` | Settings | Enable Wi-Fi |
| \`bluetooth_enable\` | Settings | Turn on Bluetooth |
| \`whatsapp_send_message\` | WhatsApp | Message a contact |
| \`gmail_send_email\` | Gmail | Send email to recipient |
| \`slack_open_channel\` | Slack | Open a channel |
| \`spotify_play_playlist\` | Spotify | Play a playlist |
| \`spotify_search_play\` | Spotify | Search and play music |
| \`spotify_pause\` | Spotify | Pause playback |
| \`uber_request_ride\` | Uber | Request ride to destination |
| \`youtube_search\` | YouTube | Search for videos |
| \`linkedin_search_person\` | LinkedIn | Search for a person |
| \`contacts_search\` | Contacts | Find a contact |
| \`camera_take_photo\` | Camera | Take a picture |

Each trajectory file is large (often 5,000+ lines) because it includes the full accessibility tree at every step. That's intentional, replay engines need rich node metadata to resolve targets reliably.

### Why real recordings matter

Synthetic UI automation data is brittle. Real recordings capture:

- **Launcher states**: how your home screen looks with your app icons
- **Keyboard transitions**: when the soft keyboard appears during text input
- **Scroll positions**: where list items sit after scrolling
- **Timing**: natural pauses between actions

These details can't be generated. They're the ground truth that makes replay work on your specific device.

---

## Training a Tiny Classifier

The model is **[Qwen2.5-3B-Instruct](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct)**: deliberately under 4B parameters for the Build Small Hackathon's *Tiny Titan* achievement.

### Why 3B is enough

The classification task is narrow:

- **15 skill labels** (not open-ended tool use)
- **Structured JSON output** (not free-form text)
- **Parameter slot-filling** (contact, message, time, not reasoning chains)

A 3B instruct model already understands apps, contacts, times, and natural language phrasing. Fine-tuning teaches it *your* skill taxonomy and output format, not general Android knowledge.

### Training configuration

Training runs on **Modal** GPUs via \`modal_apps/train_modal.py\`:

| Hyperparameter | Value |
| --- | --- |
| Base model | Qwen2.5-3B-Instruct |
| Method | 4-bit QLoRA + SFT (Unsloth) |
| LoRA rank | 32 |
| LoRA alpha | 32 |
| Target modules | q/k/v/o_proj, gate/up/down_proj |
| Epochs | 5 |
| Batch size | 8 |
| Learning rate | 2e-4 |
| Optimizer | AdamW 8-bit |
| Max sequence length | 2048 |
| GPU | Modal A10G |

The training pipeline:

1. Upload \`data/train_intent.jsonl\` to a Modal Volume
2. Load base model in 4-bit quantization
3. Apply QLoRA adapters to attention and MLP layers
4. Format examples with Qwen 2.5 chat template
5. Train with TRL's \`SFTTrainer\`
6. Save LoRA adapter to \`/model/adapter\`
7. Save merged 16-bit model to \`/model/merged\`

\`\`\`bash
python scripts/generate_intent_dataset.py
modal run modal_apps/train_modal.py --dataset train_intent.jsonl
modal volume get android-dataset-model adapter ./trained_model/adapter
\`\`\`

### V1 → V2: from labels to intents

**V1 (skill classification only)** mapped prompts to a skill name:

\`\`\`
"play my workout playlist" → {"skill": "spotify_play_playlist"}
\`\`\`

Training data: ~510 examples in \`data/train.jsonl\` (~30 variations per skill).

**V2 (structured intent extraction)** adds parameter slot-filling:

\`\`\`
"text mom on whatsapp i'm on my way"
→ {"skill": "whatsapp_send_message", "parameters": {"contact": "mom", "message": "i'm on my way"}}
\`\`\`

Training data: ~15,000 examples in \`data/train_intent.jsonl\` (~1,000 per skill).

### Parameter schemas

Each skill declares its parameters in \`data/skill_schemas.json\`:

\`\`\`json
{
  "whatsapp_send_message": {
    "description": "Send a WhatsApp message to a contact",
    "parameters": {
      "contact": {"type": "string", "required": true},
      "message": {"type": "string", "required": true}
    }
  },
  "create_alarm": {
    "description": "Set an alarm at a specific time",
    "parameters": {
      "time": {"type": "string", "required": true},
      "day": {"type": "string", "required": false}
    }
  },
  "wifi_enable": {
    "description": "Enable Wi-Fi on the device",
    "parameters": {}
  }
}
\`\`\`

Skills with no variable inputs (\`wifi_enable\`, \`bluetooth_enable\`, \`spotify_pause\`, \`camera_take_photo\`) return empty parameter objects.

### The system prompt

The model receives a tight, deterministic instruction:

\`\`\`
You extract structured Android automation intents from natural language.
Reply with JSON only: {"skill": "<skill_name>", "parameters": {<extracted_fields>}}.
Pick exactly one skill. Extract all relevant parameters mentioned in the request
(contact names, messages, times, destinations, channel names, search queries, etc.).
Use an empty object for parameters when the skill needs none.
Use the app or action named in the request (contacts, Gmail, Slack, YouTube, etc.)
to pick the correct skill.
\`\`\`

No chain-of-thought. No tool descriptions. No examples in the prompt. Just JSON.

### Training example format

Each row in \`train_intent.jsonl\` is a three-turn chat:

\`\`\`json
{
  "messages": [
    {"role": "system", "content": "You extract structured Android automation intents..."},
    {"role": "user", "content": "whatsapp message Vikram see you tonight"},
    {"role": "assistant", "content": "{\\"skill\\":\\"whatsapp_send_message\\",\\"parameters\\":{\\"contact\\":\\"Vikram\\",\\"message\\":\\"see you tonight\\"}}"}
  ]
}
\`\`\`

The assistant always responds with compact JSON, no markdown fences, no explanation.

---

## Synthetic Data at Scale

Fifteen real trajectories can't train a robust classifier alone. The project generates **~15,000 synthetic SFT examples** locally via \`scripts/generate_intent_dataset.py\`.

### How data generation works

The generator follows a four-step pipeline:

\`\`\`
skill_schemas.json + skills.jsonl
        ↓
   Entity pools (contacts, messages, times, destinations...)
        ↓
   Template variations (24+ templates per skill)
        ↓
   train_intent.jsonl (~1000 examples/skill)
   eval_intent_prompts.json (~6 held-out prompts/skill)
\`\`\`

### Entity pools

Realistic but synthetic entities ensure diversity without privacy concerns:

| Pool | Examples |
| --- | --- |
| **Contacts** | Ri, Biraj, Mom, Parag Shah, grandma, my roommate |
| **Messages** | "see you soon", "running late", "project update attached" |
| **Alarm times** | 5 am, 6:30 am, 7 am, noon, 10 pm |
| **Alarm days** | today, tomorrow, monday, next friday |
| **Destinations** | airport, train station, home, office |
| **Playlists** | workout, liked songs, chill vibes, focus |
| **Channels** | engineering, general, data contributors |
| **Search queries** | pasta recipes, jazz music, ghibli food |

### Template variations

Each skill has 15–30 prompt templates with placeholder slots:

**WhatsApp templates:**
\`\`\`
"message {message} to {contact} on whatsapp"
"text {contact} {message} on whatsapp"
"whatsapp {contact} saying {message}"
"ping {contact} on whatsapp with {message}"
\`\`\`

**Alarm templates:**
\`\`\`
"create alarm for {time} {day}"
"wake me up at {time} {day}"
"set a {time} alarm for {day}"
"{time} alarm {day} please"
\`\`\`

**Uber templates:**
\`\`\`
"get an uber to {destination}"
"uber me to {destination}"
"book a cab to {destination} via uber"
\`\`\`

Templates are crossed with random entity samples to produce unique training pairs. The same intent can appear as:

- "set an alarm for 7 am tomorrow"
- "wake me up at seven tomorrow morning"
- "7am alarm pls"
- "please alarm 7 am tomorrow thanks"

### V1 training data (skill-only)

The earlier \`scripts/generate_training_data.py\` produces ~510 examples for V1 classification:

- 30 variations per skill from \`skills.jsonl\` task descriptions
- Guaranteed inclusion of Gradio demo prompts
- Regex-based parsing of task strings to derive alarm times, contacts, etc.

### Held-out evaluation sets

Two evaluation sets prevent overfitting to templates:

| File | Size | Purpose |
| --- | --- | --- |
| \`data/eval_intent_prompts.json\` | ~90 prompts | Structured eval during training |
| \`data/pocket_benchmark_prompts.json\` | 200 prompts | Real-world messy language benchmark |

The Pocket Automator benchmark is intentionally unlike training data, slang, typos, incomplete phrasing, conversational filler:

\`\`\`
"yo set an alrm for like 5:45 tmrw morning pls"
"need to b up at 6ish on monday ngl"
"hit up zoe on whatsapp say im omw"
"wa msg marcus 'running 20 min late'"
"lowkey need 11:11 pm alarm tonight"
"deadass need alarm sunday noon"
\`\`\`

Each benchmark case is tagged with \`domain\` (alarms, whatsapp, spotify...) and \`styles\` (slang, typo, incomplete, conversational). Prompts are filtered against training data to ensure zero overlap.

---

## Deployment and Demo

### Modal inference API

Training and inference both run on **Modal**: serverless GPU infrastructure with persistent volumes.

\`modal_apps/predict_api.py\` deploys a FastAPI endpoint:

\`\`\`bash
modal deploy modal_apps/predict_api.py
# → https://<workspace>--android-skill-predict-api-skillpredictor-web.modal.run
\`\`\`

Architecture:

- **Container class** \`SkillPredictor\` loads the QLoRA model once via \`@modal.enter()\`
- **4-bit quantized** base model + LoRA adapter from Modal Volume
- **Greedy decoding** (\`do_sample=False\`) for deterministic JSON output
- **128 max new tokens**: enough for any intent JSON
- **5-minute scale-down window**: containers stay warm between requests

Request/response:

\`\`\`bash
curl -X POST https://.../predict \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "text mom on whatsapp i am on my way"}'
\`\`\`

\`\`\`json
{
  "skill": "whatsapp_send_message",
  "parameters": {
    "contact": "mom",
    "message": "i am on my way"
  }
}
\`\`\`

The API applies the same post-processing as local evaluation: JSON extraction, skill normalization, alias resolution, and keyword fallbacks.

### Gradio demo

The **Gradio demo** (\`app.py\`) is the hackathon submission UI, hosted on Hugging Face Spaces.

Flow:

1. User types a natural language prompt (or picks an example)
2. App POSTs to Modal \`/predict\` endpoint
3. Response is parsed: skill label, parameter tiles, confidence display
4. Skill router loads the matching trajectory from \`trajectories/\`
5. UI shows task description, app package, step count, and trajectory preview

Example prompts built into the demo:

- "play my workout playlist"
- "turn bluetooth on"
- "wake me up tomorrow morning"
- "send ri a message on whatsapp"
- "book an uber to the airport"

The Space doesn't ship model weights, inference stays on Modal. Only a \`MODAL_PREDICT_URL\` secret is needed.

### Local development

Three commands to run everything locally:

\`\`\`bash
# 1. Generate training data
python scripts/generate_intent_dataset.py

# 2. Train on Modal GPU
modal run modal_apps/train_modal.py --dataset train_intent.jsonl

# 3. Deploy inference + run demo
modal deploy modal_apps/predict_api.py
export MODAL_PREDICT_URL="https://..."
python app.py
\`\`\`

Evaluation can run locally on CPU/MPS if you download the adapter:

\`\`\`bash
modal volume get android-dataset-model adapter ./trained_model/adapter
python -m src.evaluate_intent
\`\`\`

---

## Evaluation

### Metrics

Three metrics capture different levels of correctness:

| Metric | Definition | What it measures |
| --- | --- | --- |
| **Skill accuracy** | Predicted skill matches expected | App/action disambiguation |
| **Parameter accuracy** | All expected parameters match (normalized) | Slot-filling quality |
| **Exact JSON match** | Skill + all parameters match exactly | End-to-end correctness |

Parameter matching uses normalized lowercase comparison, \`"Mom"\` matches \`"mom"\`, extra whitespace is stripped.

### Pocket Automator benchmark results

Evaluation on **200 held-out prompts** with slang, typos, and conversational phrasing:

| Metric | Score |
| --- | --- |
| **Skill accuracy** | 99.0% |
| **Parameter accuracy** | 86.0% |
| **Exact JSON match** | 85.5% |

The model almost never picks the wrong app or action. Parameter extraction is harder, preserving informal time expressions like \`"6ish"\` vs normalizing to \`"6 am"\`, but 86% is strong for a 3B model with no cloud fallback.

### Where errors happen

Parameter failures tend to cluster around:

- **Informal time expressions**: "6ish on monday" vs \`"time": "6 am", "day": "monday"\`
- **Abbreviated days**: "tmrw" vs "tomorrow morning"
- **Message truncation**: model drops filler words the benchmark expects verbatim
- **Contact nicknames**: "roomie" vs a full name

Skill errors (1%) mostly involve near-miss disambiguation, Spotify search-and-play vs play-playlist when the prompt is ambiguous.

### Evaluation commands

\`\`\`bash
# On Modal GPU
modal run modal_apps/evaluate_intent_modal.py
modal run modal_apps/evaluate_pocket_benchmark_modal.py

# Locally
python -m src.evaluate_intent
python -m src.evaluate_pocket_benchmark
\`\`\`

The pocket benchmark runner produces a confusion matrix, per-domain breakdown, and a failure report saved to \`data/pocket_benchmark_report.txt\`.

---

## Why This Approach Works

### 1. Local-first, privacy-preserving

A 3B model can run on-device (via llama.cpp, MLC, or similar) or on a small GPU. Your "text mom I'm running late" never needs to hit a frontier API. The entire inference stack fits in ~2GB of VRAM with 4-bit quantization.

### 2. Deterministic replay, not hallucinated taps

The model outputs a skill label and parameters. The trajectory is a fixed file recorded on a real device. No invented button coordinates, no drift between runs. If the model says \`whatsapp_send_message\`, you get the exact same tap sequence every time.

This is fundamentally different from vision-based agents that re-locate UI elements on every run and can click the wrong thing.

### 3. Cheap to extend

Adding a new skill is a repeatable pipeline:

1. Record one trajectory with Pocket Automator
2. Add parameter schema to \`data/skill_schemas.json\`
3. Add skill mapping to \`src/skill_router.py\`
4. Regenerate training data: \`python scripts/generate_intent_dataset.py\`
5. Fine-tune: \`modal run modal_apps/train_modal.py --dataset train_intent.jsonl\`

No prompt engineering session. No re-architecting the model. Just more data and another training run.

### 4. Separation of concerns

| Component | Responsibility | Swappable? |
| --- | --- | --- |
| Language model | Understand intent | Yes; any 3B instruct model |
| Skill router | Map intent → file | Yes; add skills without retraining |
| Pocket Automator | Execute UI steps | Yes; any accessibility replay engine |
| Trajectory JSON | Store ground truth | Yes; re-record when UI changes |

Each piece can be improved independently. Better model? Swap the adapter. UI changed? Re-record one trajectory. New app? Add a skill.

### 5. Designed for the "backyard"

This project targets **personal automation on hardware you own**: the Backyard AI track. It's not trying to automate every Android app in existence. It's trying to automate *your* apps, *your* flows, *your* phrasing, with a model small enough to run locally.

---

## What's Next

### The current gap

V2 extracts parameters at inference time:

\`\`\`
"text mom on whatsapp i'm on my way"
→ {"contact": "mom", "message": "i'm on my way"}
\`\`\`

But trajectories are still recorded with **fixed entities**: the WhatsApp trajectory says "message hi to biraj" and the \`set_text\` actions contain \`"hi"\` and \`"biraj"\`. Replay uses those literal values, not the extracted parameters.

### The planned solution

**Slot-filling at replay time**: when the model returns \`{"contact": "mom", "message": "i'm on my way"}\`, the replay engine:

1. Identifies parameterizable steps in the trajectory (text input actions)
2. Substitutes extracted values into \`set_text\` actions
3. Uses smart node resolution to find the contact field, search box, etc.

This closes the loop:

\`\`\`
Natural language → structured intent → parameterized replay on any device
\`\`\`

The trajectory becomes a **template** rather than a fixed recording. Record once with placeholder entities, replay with any contact, message, time, or destination.

### Other future work

- **On-device inference**: run the 3B model locally without Modal
- **More skills**: maps, photos, settings toggles, banking apps
- **Multi-step intents**: "set alarm and text mom I'll be late"
- **Confidence calibration**: know when to ask the user for clarification
- **UI change detection**: alert when a trajectory needs re-recording

---

## Links

### Links

| Resource | URL |
| --- | --- |
| **Blog post** | [Hugging Face Blog; Android Skill Router](https://huggingface.co/blog/build-small-hackathon/android-skill-router) |
| **Live demo** | [android-skill-router on Hugging Face Spaces](https://huggingface.co/spaces/build-small-hackathon/android-skill-router) |
| **Demo video** | [YouTube Short](https://youtube.com/shorts/IQRHf7HfTDA) |
| **Pocket Automator** | [GitHub: Android recorder and replay](https://github.com/kriyanshii/pocket-automator) |
| **Social post** | [Twitter/X](https://x.com/kriyanshii/status/2066587828839141634) |

### Quick start

\`\`\`bash
git clone https://github.com/kriyanshii/android-dataset.git
cd android-dataset

# Generate intent training data
python scripts/generate_intent_dataset.py

# Train on Modal (requires modal setup)
pip install modal && modal setup
modal run modal_apps/train_modal.py --dataset train_intent.jsonl

# Deploy inference API
modal deploy modal_apps/predict_api.py

# Run Gradio demo
pip install -r requirements.txt
export MODAL_PREDICT_URL="https://<your-modal-url>/predict"
python app.py
\`\`\`

### Project layout

\`\`\`
app.py                      # Gradio demo (hackathon submission UI)
data/
  skill_schemas.json        # Parameter definitions per skill
  skills.jsonl              # Canonical skill ↔ task mapping
  train_intent.jsonl        # ~15k SFT examples (generated locally)
  eval_intent_prompts.json  # Held-out intent eval set
  pocket_benchmark_prompts.json  # 200 real-world messy prompts
src/
  skill_router.py           # Skill name → trajectory JSON
  skill_utils.py              # JSON parsing, aliases, fallbacks
  classifier_prompt.py        # System prompts for V1 and V2
  evaluate_intent.py          # Local evaluation
  pocket_benchmark.py         # Benchmark metrics and reports
modal_apps/
  train_modal.py              # QLoRA fine-tuning on Modal GPU
  predict_api.py              # FastAPI inference endpoint
  evaluate_intent_modal.py    # GPU evaluation
  evaluate_pocket_benchmark_modal.py
scripts/
  generate_skill_dataset.py   # trajectories → skills.jsonl
  generate_intent_dataset.py  # schemas → train_intent.jsonl
  generate_pocket_benchmark.py
trajectories/                 # Pocket Automator exports (15 skills)
\`\`\`

---

## Summary

**Android Skill Router** shows that personal phone automation doesn't require a 70B agent in the cloud.

1. **Record** UI flows once on your Android device with Pocket Automator
2. **Fine-tune** a 3B model to understand how you actually talk (slang, typos, and all)
3. **Route** to deterministic trajectories, no hallucinated taps
4. **Replay** through accessibility APIs on real hardware

Classify → route → replay. Small model, real hardware, backyard-scale AI that actually does something useful.

---

*Apache 2.0. Base model weights subject to [Qwen license](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct).*
`,xp=`---
title: Using SSH Executor in Dagu
date: 2025-11-02
tag: Tech
description: A Complete Guide
---

# Using SSH Executor in Dagu

Dagu is a powerful workflow engine that allows you to execute commands on remote servers using SSH. This capability is essential for tasks like remote deployments, server management, database backups, and distributed computing. In this comprehensive guide, we'll explore how to leverage Dagu's SSH executor to run commands securely on remote hosts.

> **Note**: This guide is based on the current version of Dagu as of the latest release. Features and syntax may have evolved since earlier versions.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Understanding SSH Executor](#understanding-ssh-executor)
3. [Basic SSH Configuration](#basic-ssh-configuration)
4. [DAG-Level vs Step-Level Configuration](#dag-level-vs-step-level-configuration)
5. [Authentication Methods](#authentication-methods)
6. [Real-World Examples](#real-world-examples)
7. [Security Best Practices](#security-best-practices)
8. [Common Patterns](#common-patterns)
9. [Troubleshooting](#troubleshooting)

## Prerequisites

Before diving into SSH execution, ensure you have:

- **Dagu Installed**: If you haven't installed Dagu yet, follow the [official installation guide](https://docs.dagu.cloud/getting-started/installation).
- **SSH Access**: Valid SSH access to remote servers with appropriate credentials.
- **SSH Keys**: A properly configured SSH key pair (recommended) or password authentication.

## Understanding SSH Executor

The SSH executor in Dagu allows you to execute commands on remote machines over SSH connections. It provides a seamless way to integrate remote operations into your workflows without leaving your local Dagu instance.

### How It Works

1. Dagu establishes an SSH connection to the remote host using the provided credentials
2. Commands are executed in a dedicated SSH session
3. Output (stdout/stderr) is captured and streamed back
4. The session is automatically cleaned up after command completion

## Basic SSH Configuration

At its simplest, SSH execution in Dagu requires just two fields: \`user\` and \`host\`. All other settings have sensible defaults.

\`\`\`yaml
ssh:
  user: deploy
  host: server.example.com

steps:
  - echo "Hello from remote server"
\`\`\`

This configuration will:
- Connect to \`server.example.com\` as user \`deploy\`
- Use port 22 (default SSH port)
- Try standard SSH keys from \`~/.ssh/id_rsa\`, \`~/.ssh/id_ecdsa\`, \`~/.ssh/id_ed25519\`, or \`~/.ssh/id_dsa\`

### Complete Configuration Example

Here's a full SSH configuration with all available options:

\`\`\`yaml
ssh:
  user: deploy                    # SSH username (required)
  host: server.example.com        # Hostname or IP (required)
  port: 2222                      # SSH port (default: 22)
  key: ~/.ssh/custom_deploy_key   # Path to private key (optional)
  password: mySecurePass          # Password (optional, not recommended)
  strictHostKey: true             # Host key verification (default: true)
  knownHostFile: ~/.ssh/known_hosts  # Known hosts file (default: ~/.ssh/known_hosts)

steps:
  - echo "Running on remote server"
\`\`\`

### Configuration Options Explained

| Field | Required | Default | Description |
|-------|----------|---------|-------------|
| \`user\` | Yes | - | SSH username for authentication |
| \`host\` or \`ip\` | Yes | - | Hostname or IP address of the remote server (both field names are supported) |
| \`port\` | No | \`22\` | SSH port number |
| \`key\` | No | Auto-detect | Path to SSH private key file |
| \`password\` | No | - | SSH password (key-based auth is recommended) |
| \`strictHostKey\` | No | \`true\` | Enable strict host key checking |
| \`knownHostFile\` | No | \`~/.ssh/known_hosts\` | Path to known_hosts file |



## DAG-Level vs Step-Level Configuration

Dagu provides flexibility in configuring SSH settings. You can define SSH configuration at two levels:

### 1. DAG-Level Configuration (Shared)

When you define SSH configuration at the DAG level, all steps inherit the same connection. This is perfect when all steps run on the same server.

\`\`\`yaml
# All steps will execute on the same remote server
ssh:
  user: deploy
  host: production.server.com
  key: ~/.ssh/production_key

steps:
  - name: backup-database
    command: pg_dump mydb > backup.sql
  
  - name: deploy-application
    command: |
      git pull origin main
      sudo systemctl restart myapp
  
  - name: verify-deployment
    command: curl http://localhost:8080/health
\`\`\`

### 2. Step-Level Configuration (Individual)

You can override SSH configuration for specific steps when you need to connect to different servers within the same workflow.

\`\`\`yaml
# Default configuration for most steps
ssh:
  user: deploy
  host: app-server.com
  key: ~/.ssh/app_key

steps:
  # Uses DAG-level configuration
  - name: deploy-app
    command: ./deploy.sh
  
  # Overrides SSH for this specific step
  - name: sync-backup
    command: rsync -av /backup backup-server:/archive/
    executor:
      type: ssh
      config:
        user: backup-admin
        ip: backup-server.com  # 'ip' or 'host' both work
        port: 2222
        key: ~/.ssh/backup_key
  
  # Back to using DAG-level configuration
  - name: send-notification
    command: curl -X POST http://webhook.example.com/notify
\`\`\`

### Inheritance Pattern

The SSH executor follows this priority order:

1. **Step-level executor config** (highest priority)
2. **DAG-level SSH configuration** (fallback)
3. **Error if neither is configured**

\`\`\`yaml
ssh:
  user: common-user
  host: common-host.com
  key: ~/.ssh/common_key

steps:
  - name: step1
    # Uses DAG-level: common-user@common-host.com
    command: echo "Step 1"
  
  - name: step2
    # Uses step-level override: special-user@special-host.com
    executor:
      type: ssh
      config:
        user: special-user
        host: special-host.com
        key: ~/.ssh/special_key
    command: echo "Step 2"
\`\`\`

## Authentication Methods

Dagu supports multiple authentication methods for SSH connections.

### 1. Key-Based Authentication (Recommended)

Key-based authentication is the most secure and recommended method.

\`\`\`yaml
ssh:
  user: deploy
  host: server.example.com
  key: ~/.ssh/id_rsa

steps:
  - command: echo "Authenticated with key"
\`\`\`

#### Auto-Detection

If you don't specify a key, Dagu will automatically try these locations in order:

1. \`~/.ssh/id_rsa\`
2. \`~/.ssh/id_ecdsa\`
3. \`~/.ssh/id_ed25519\`
4. \`~/.ssh/id_dsa\`

\`\`\`yaml
# This will automatically use one of the default keys if available
ssh:
  user: deploy
  host: server.example.com
  # No key specified - uses auto-detection

steps:
  - command: echo "Using auto-detected key"
\`\`\`

### 2. Password Authentication

Password authentication is supported but not recommended for security reasons.

\`\`\`yaml
ssh:
  user: deploy
  host: server.example.com
  password: mySecurePassword

steps:
  - command: echo "Authenticated with password"
\`\`\`

**⚠️ Security Warning**: Passwords in YAML files are visible in plain text. Consider using environment variables for sensitive credentials.

#### Using Environment Variables

\`\`\`yaml
ssh:
  user: deploy
  host: server.example.com
  password: \${SSH_PASSWORD}

steps:
  - command: echo "Using password from environment"
\`\`\`

Then set the environment variable:

\`\`\`bash
export SSH_PASSWORD="your-secure-password"
dagu start my-workflow.yaml
\`\`\`

### 3. Mixed Authentication

You can also use a specific key with an optional passphrase (handled by SSH agent):

\`\`\`yaml
ssh:
  user: deploy
  host: server.example.com
  key: ~/.ssh/encrypted_key

steps:
  - command: echo "Using key with passphrase"
\`\`\`

Make sure your SSH agent is running if using encrypted keys:

\`\`\`bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/encrypted_key
\`\`\`

## Real-World Examples

### Example 1: Database Backup and Archive

Automate database backups with remote storage archival.

\`\`\`yaml
name: Database Backup Workflow
schedule: "0 2 * * *"  # Daily at 2 AM

ssh:
  user: db-admin
  host: db-server.production.com
  key: ~/.ssh/db_key
  strictHostKey: true

steps:
  - name: create-backup
    command: |
      pg_dump -U postgres production_db | gzip > /backups/prod_$(date +%Y%m%d).sql.gz
  
  - name: transfer-to-archive
    command: |
      aws s3 cp /backups/prod_$(date +%Y%m%d).sql.gz \\
        s3://backup-archive/production/
  
  - name: cleanup-old-backups
    command: |
      find /backups -name "prod_*.sql.gz" -mtime +30 -delete
      echo "Old backups cleaned up"
\`\`\`

### Example 2: Multi-Server Deployment

Deploy to multiple servers with verification.

\`\`\`yaml
name: Multi-Stack Deployment

# Primary application server
ssh:
  user: deploy
  host: app.production.com
  key: ~/.ssh/production_key

steps:
  - name: deploy-frontend
    command: |
      cd /var/www/frontend
      git pull origin main
      npm run build
      sudo systemctl restart nginx
  
  - name: deploy-backend
    # Can also use backend.server.com with same credentials
    command: |
      cd /var/www/backend
      git pull origin main
      docker-compose up -d --build
  
  - name: update-database
    # Different server, different configuration
    executor:
      type: ssh
      config:
        user: db-admin
        host: db.production.com
        key: ~/.ssh/db_admin_key
    command: |
      psql -U postgres -d production << EOF
        \\i /opt/migrations/latest.sql
        SELECT 'Migration complete';
      EOF
  
  - name: health-check
    # Back to primary server
    command: |
      curl -f http://localhost:8080/health || exit 1
      echo "All services healthy"
\`\`\`

### Example 3: Parallel Remote Operations

Execute operations in parallel across multiple servers.

\`\`\`yaml
name: Parallel Server Maintenance

steps:
  - name: maintenance-start
    command: echo "Starting maintenance across all servers"
  
  - name: update-app-server-1
    executor:
      type: ssh
      config:
        user: admin
        host: app1.example.com
        key: ~/.ssh/admin_key
    command: |
      sudo apt update && sudo apt upgrade -y
      sudo systemctl restart app
  
  - name: update-app-server-2
    executor:
      type: ssh
      config:
        user: admin
        host: app2.example.com
        key: ~/.ssh/admin_key
    command: |
      sudo apt update && sudo apt upgrade -y
      sudo systemctl restart app
  
  - name: update-app-server-3
    executor:
      type: ssh
      config:
        user: admin
        host: app3.example.com
        key: ~/.ssh/admin_key
    command: |
      sudo apt update && sudo apt upgrade -y
      sudo systemctl restart app
  
  # These three steps run in parallel
  - name: verify-services
    command: echo "All maintenance complete"
    depends:
      - update-app-server-1
      - update-app-server-2
      - update-app-server-3
\`\`\`

### Example 4: CI/CD Integration

Integrate SSH execution into your CI/CD pipeline.

\`\`\`yaml
name: Deploy to Staging

env:
  - APP_VERSION: \${version}

ssh:
  user: \${SSH_USER}
  host: \${SSH_HOST}
  key: \${SSH_KEY_PATH}
  strictHostKey: false  # For dynamic/test environments

steps:
  - name: pull-latest-code
    command: |
      cd /opt/myapp
      git fetch origin
      git checkout \${APP_VERSION}
  
  - name: build-and-deploy
    command: |
      docker-compose down
      docker-compose build
      docker-compose up -d
  
  - name: run-migrations
    command: |
      docker-compose exec -T app npm run migrate
  
  - name: run-tests
    command: |
      docker-compose exec -T app npm test
  
  - name: notify-success
    command: |
      curl -X POST https://hooks.slack.com/services/YOUR/WEBHOOK/URL \\
        -d '{"text":"Deployment successful!"}'
  
  onExit:
    - name: notify-failure
      if: \${DAGU_ERR}
      command: |
        curl -X POST https://hooks.slack.com/services/YOUR/WEBHOOK/URL \\
          -d '{"text":"Deployment failed: \${DAGU_ERR}"}'
\`\`\`

### Example 5: Data Processing Pipeline

Move and process data across servers.

\`\`\`yaml
name: Data Processing Pipeline

steps:
  - name: collect-logs
    executor:
      type: ssh
      config:
        user: logger
        host: log-collector.com
        key: ~/.ssh/logger_key
    command: |
      tar -czf /tmp/logs_$(date +%Y%m%d).tar.gz /var/log/app
      mv /tmp/logs_*.tar.gz /shared/logs/
  
  - name: process-logs
    executor:
      type: ssh
      config:
        user: processor
        host: analytics-server.com
        key: ~/.ssh/processor_key
    command: |
      cd /opt/analytics
      ./process_logs.sh /shared/logs/*.tar.gz
      python3 generate_report.py
  
  - name: archive-results
    executor:
      type: ssh
      config:
        user: archiver
        host: storage-server.com
        key: ~/.ssh/storage_key
    command: |
      aws s3 sync /opt/analytics/reports/ \\
        s3://analytics-archive/$(date +%Y)/$(date +%m)/
\`\`\`

## Security Best Practices

### 1. Use Key-Based Authentication

Always prefer SSH keys over passwords:

\`\`\`yaml
# Good ✅
ssh:
  user: deploy
  host: server.example.com
  key: ~/.ssh/id_rsa

# Avoid ❌
ssh:
  user: deploy
  host: server.example.com
  password: plaintext-password
\`\`\`

### 2. Enable Host Key Verification

Keep strict host key checking enabled (it's the default):

\`\`\`yaml
# Good ✅ - Default behavior
ssh:
  user: deploy
  host: server.example.com
  strictHostKey: true  # Explicit for clarity

# Only for development/testing ❌
ssh:
  user: deploy
  host: test-server.local
  strictHostKey: false
\`\`\`

### 3. Use Environment Variables for Secrets

Never hardcode credentials in YAML files:

\`\`\`yaml
# Good ✅
ssh:
  user: \${SSH_USER}
  host: \${SSH_HOST}
  key: \${SSH_KEY_PATH}

# Bad ❌
ssh:
  user: myusername
  host: myserver.com
  password: mypassword123
\`\`\`

### 4. Restrict SSH Key Permissions

Ensure your SSH private keys have correct permissions:

\`\`\`bash
chmod 600 ~/.ssh/id_rsa
chmod 644 ~/.ssh/id_rsa.pub
\`\`\`

### 5. Use Dedicated Deployment Keys

Create separate SSH keys for deployments:

\`\`\`bash
ssh-keygen -t ed25519 -f ~/.ssh/deploy_key -C "dagu-deployment"
\`\`\`

Then reference them in your workflows:

\`\`\`yaml
ssh:
  user: deploy
  host: production.com
  key: ~/.ssh/deploy_key
\`\`\`

### 6. Rotate Keys Regularly

Periodically rotate SSH keys and update configurations:

\`\`\`yaml
# Version your keys
ssh:
  user: deploy
  host: production.com
  key: ~/.ssh/deploy_key_v2
\`\`\`

### 7. Use SSH Config for Consistency

Create an SSH config file for reusable configurations:

\`\`\`bash
# ~/.ssh/config
Host production
  HostName production.example.com
  User deploy
  IdentityFile ~/.ssh/deploy_key
  Port 2222

Host staging
  HostName staging.example.com
  User deploy
  IdentityFile ~/.ssh/deploy_key
\`\`\`

Then reference in Dagu (if your SSH client supports it):

\`\`\`yaml
# Note: Dagu uses direct SSH connections, 
# but you can still reference the host alias
ssh:
  user: deploy
  host: production
  key: ~/.ssh/deploy_key
\`\`\`

## Common Patterns

### Pattern 1: Fail-Safe Remote Operations

Add error handling and rollback capabilities:

\`\`\`yaml
name: Safe Deployment

ssh:
  user: deploy
  host: production.com
  key: ~/.ssh/deploy_key

steps:
  - name: pre-deployment-check
    command: |
      test -f /opt/app/backup.tar.gz || exit 1
      echo "Pre-deployment check passed"
  
  - name: create-backup
    command: tar -czf /tmp/app_backup_$(date +%s).tar.gz /opt/app/
  
  - name: deployment
    command: |
      cd /opt/app
      git pull origin main
  
  - name: verification
    command: |
      curl -f http://localhost:8080/health || {
        echo "Health check failed, rolling back..."
        exit 1
      }
  
  onExit:
    - name: rollback
      if: \${DAGU_ERR}
      command: |
        LATEST_BACKUP=$(ls -t /tmp/app_backup_*.tar.gz | head -1)
        tar -xzf "$LATEST_BACKUP" -C /
        sudo systemctl restart app
        echo "Rolled back to backup: $LATEST_BACKUP"
\`\`\`

### Pattern 2: Blue-Green Deployment

Implement zero-downtime deployments:

\`\`\`yaml
name: Blue-Green Deployment

ssh:
  user: deploy
  host: production.com
  key: ~/.ssh/deploy_key

steps:
  - name: deploy-green
    command: |
      cd /opt/app-green
      git pull origin main
      docker-compose up -d --build
  
  - name: health-check-green
    command: |
      for i in {1..10}; do
        curl -f http://green.example.com/health && break
        sleep 5
      done || exit 1
  
  - name: switch-traffic
    command: |
      # Update load balancer to point to green
      kubectl patch service app -p '{"spec":{"selector":{"version":"green"}}}'
  
  - name: health-check-blue
    command: |
      sleep 60  # Wait for connections to drain
      for i in {1..10}; do
        curl -f http://blue.example.com/metrics || exit 0
      done
  
  - name: scale-down-blue
    command: |
      kubectl scale deployment app-blue --replicas=0
\`\`\`

### Pattern 3: Conditional Remote Execution

Use environment detection for different targets:

\`\`\`yaml
name: Environment-Aware Deployment

env:
  - ENVIRONMENT: \${environment:-staging}

ssh:
  user: deploy
  host: \${HOST}
  key: ~/.ssh/deploy_key

steps:
  - name: detect-environment
    command: |
      if [ "\${ENVIRONMENT}" == "production" ]; then
        HOST="prod.example.com"
      elif [ "\${ENVIRONMENT}" == "staging" ]; then
        HOST="staging.example.com"
      else
        HOST="dev.example.com"
      fi
      echo "Deploying to: $HOST"
  
  - name: deploy-to-environment
    command: |
      cd /opt/app
      git checkout \${ENVIRONMENT}
      ./deploy.sh
\`\`\`

### Pattern 4: Batch Operations

Execute the same operation across multiple targets:

\`\`\`yaml
name: Batch Server Update

steps:
  - name: update-server-01
    executor:
      type: ssh
      config:
        user: admin
        host: server-01.cluster.internal
        key: ~/.ssh/cluster_key
    command: sudo apt update && sudo apt upgrade -y
  
  - name: update-server-02
    executor:
      type: ssh
      config:
        user: admin
        host: server-02.cluster.internal
        key: ~/.ssh/cluster_key
    command: sudo apt update && sudo apt upgrade -y
  
  - name: update-server-03
    executor:
      type: ssh
      config:
        user: admin
        host: server-03.cluster.internal
        key: ~/.ssh/cluster_key
    command: sudo apt update && sudo apt upgrade -y
  
  - name: verify-cluster
    command: echo "All servers updated"
    depends:
      - update-server-01
      - update-server-02
      - update-server-03
\`\`\`

## Troubleshooting

### Common Issues and Solutions

#### 1. "SSH configuration is not found"

This error occurs when neither DAG-level nor step-level SSH configuration is provided.

**Solution**: Add SSH configuration either at DAG level or step level:

\`\`\`yaml
# Option 1: DAG level
ssh:
  user: deploy
  host: server.example.com

steps:
  - command: echo "This works now"
\`\`\`

\`\`\`yaml
# Option 2: Step level
steps:
  - command: echo "This works now"
    executor:
      type: ssh
      config:
        user: deploy
        host: server.example.com
\`\`\`

#### 2. "No authentication method available"

This happens when no SSH key or password is provided.

**Solutions**:

- Specify a key explicitly:
  \`\`\`yaml
  ssh:
    user: deploy
    host: server.example.com
    key: ~/.ssh/id_rsa
  \`\`\`

- Ensure default keys exist:
  \`\`\`bash
  ls ~/.ssh/id_rsa ~/.ssh/id_ed25519 ~/.ssh/id_ecdsa
  \`\`\`

- Use password (not recommended):
  \`\`\`yaml
  ssh:
    user: deploy
    host: server.example.com
    password: \${SSH_PASSWORD}
  \`\`\`

#### 3. Host Key Verification Failure

SSH refuses to connect due to host key mismatch.

**Solutions**:

- **Production**: Verify the host key is correct:
  \`\`\`bash
  ssh-keyscan server.example.com >> ~/.ssh/known_hosts
  \`\`\`

- **Development**: Disable strict checking (not recommended for production):
  \`\`\`yaml
  ssh:
    user: deploy
    host: server.example.com
    strictHostKey: false
  \`\`\`

#### 4. Permission Denied

SSH authentication fails.

**Checklist**:

- Verify username is correct
- Ensure SSH key has correct permissions (600)
- Test SSH connection manually:
  \`\`\`bash
  ssh -i ~/.ssh/id_rsa user@server.example.com
  \`\`\`
- Check if the key is added to authorized_keys on remote server

#### 5. Connection Timeout

Cannot establish SSH connection.

**Checklist**:

- Verify host/port is correct
- Check firewall rules allow SSH traffic
- Test network connectivity:
  \`\`\`bash
  telnet server.example.com 22
  \`\`\`
- Verify SSH service is running on remote host:
  \`\`\`bash
  ssh user@server.example.com "sudo systemctl status sshd"
  \`\`\`

#### 6. Command Not Found on Remote Server

Remote commands fail with "command not found".

**Solution**: Use full paths or set environment:

\`\`\`yaml
steps:
  - command: /usr/local/bin/myapp --version
  # OR
  - command: |
      export PATH=/usr/local/bin:$PATH
      myapp --version
\`\`\`

#### 7. Script Field Not Supported

SSH executor doesn't support the \`script\` field.

**Solution**: Use \`command\` with multi-line syntax:

\`\`\`yaml
# Not supported ❌
steps:
  - name: backup
    script: |
      tar -czf backup.tar.gz /data

# Supported ✅
steps:
  - name: backup
    command: |
      tar -czf backup.tar.gz /data
\`\`\`

### Debugging Tips

#### 1. Enable Verbose Output

Test your SSH connection manually with verbose output:

\`\`\`bash
ssh -vvv -i ~/.ssh/id_rsa user@server.example.com
\`\`\`

#### 2. Dry Run Workflow

Use Dagu's dry-run feature to validate configuration:

\`\`\`bash
dagu dry ssh-workflow.yaml
\`\`\`

#### 3. Test Individual Steps

Execute a single step with verbose logging:

\`\`\`yaml
# Add this step first to test connectivity
steps:
  - name: test-connection
    command: echo "SSH connection successful"
\`\`\`

\`\`\`bash
dagu start ssh-workflow.yaml
\`\`\`

#### 4. Check Logs

View detailed execution logs:

\`\`\`bash
dagu status ssh-workflow
dagu logs ssh-workflow
\`\`\`

## Best Practices Summary

✅ **Do:**

- Use key-based authentication for security
- Enable strict host key checking in production
- Use environment variables for sensitive credentials
- Test SSH connections manually before using in workflows
- Create dedicated SSH keys for automation
- Set proper permissions on SSH keys (600)
- Use descriptive step names
- Add error handling and rollback mechanisms
- Document SSH configurations
- Rotate SSH keys periodically

❌ **Don't:**

- Hardcode passwords in YAML files
- Disable strict host key checking in production
- Use the same SSH key for multiple services
- Share SSH keys across team members
- Store SSH keys in version control
- Use script field with SSH executor
- Ignore authentication failures
- Skip security best practices
- Use SSH for high-frequency operations without connection pooling

## Conclusion

Dagu's SSH executor is a powerful feature that enables remote command execution seamlessly integrated into your workflows. By following the patterns and best practices outlined in this guide, you can:

- **Automate remote operations** across multiple servers
- **Maintain security** with key-based authentication and host verification
- **Build resilient workflows** with proper error handling
- **Scale your infrastructure** operations efficiently

Whether you're deploying applications, managing databases, processing logs, or orchestrating distributed systems, the SSH executor provides the flexibility and reliability you need.

For more information, refer to the [official Dagu documentation](https://docs.dagu.cloud/features/executors/ssh).

## Additional Resources

- [Dagu Official Documentation](https://docs.dagu.cloud/)
- [SSH Best Practices](https://wiki.archlinux.org/title/SSH_keys)
- [YAML Specification](https://yaml.org/spec/)
- [Cron Expression Guide](https://crontab.guru/)

Happy automating! 🚀

`,vp=`---
title: How we built enqueue, retry, and dedup in a Go DAG scheduler
date: 2026-08-12
tag: Tech
description: Capacity-aware queues, exit-code retries, and reproducible runs in Dagu — from INSAT-3DS ingest at ISRO to upstream, with real PR links.
---

# How we built enqueue, retry, and dedup in a Go DAG scheduler

**Dagu** is an open-source, local-first workflow orchestrator (YAML DAGs, scheduler, queues, UI). I contribute Go backend + UI to [dagucloud/dagu](https://github.com/dagucloud/dagu) (formerly \`dagu-org\` / \`yohamta\`). This post covers three problems that show up once "run a DAG" becomes a **durable work queue**: enqueue routing, capacity-aware retries, and keeping runs reproducible / non-duplicated.

I'm a contributor, not the sole author. Queues in Dagu didn't start as an OSS feature request — they started as a production need while I worked on **INSAT-3DS data ingestion at ISRO**: realtime raw-data image processing when a pass lands, plus bulk reprocess of historical chunks. We built and stress-tested the queue inside the org, then pitched it to maintainer [@yota-hamada](https://github.com/yohamta). That path is [#690](https://github.com/dagucloud/dagu/pull/690) → [#938](https://github.com/dagucloud/dagu/issues/938) → co-authored landing in [#940](https://github.com/dagucloud/dagu/pull/940) / [\`b98063d\`](https://github.com/dagucloud/dagu/commit/b98063dd874acdea7745a985e714b1f3b9f97754). Links below are my follow-on merged PRs on routing, capacity-aware retry, and reproducibility. Adjacent features (singleton enqueue, cursor pagination, SSE) are later maintainer work and noted as such.

---

## The shape of the problem

A DAG scheduler has to answer:

1. **Where does this run go?** (which queue / priority)
2. **What happens when it fails?** (retry now vs later, under what policy)
3. **How do we avoid duplicate or drifted runs?** (same identity, locked params, capacity honesty)

Naive answers ("just start the process") break under load: retries bypass capacity, queue config stuck in YAML can't handle "replay on the low-priority queue," and any nonzero exit gets treated the same.

\`\`\`mermaid
flowchart LR
  subgraph submit ["Submit paths"]
    direction TB
    CLI["CLI enqueue / retry"]
    API["HTTP API"]
    Sched["Scheduler"]
  end

  subgraph gate ["Gates"]
    direction TB
    Idem["Attempt identity"]
    Cap["Queue capacity"]
  end

  Q[("QueueStore")]
  Worker["Queue processor"]
  Run["Execute DAG"]
  X["reject"]

  CLI --> Idem
  API --> Idem
  Sched --> Idem
  Idem -->|"new attempt"| Cap
  Idem -->|"already exists"| X
  Cap --> Q
  Q --> Worker --> Run

  classDef gate fill:#e8eef5,stroke:#64748b,color:#1e293b
  classDef store fill:#f1f5f9,stroke:#475569,color:#1e293b,stroke-width:1.5px
  classDef reject fill:#fef2f2,stroke:#b91c1c,color:#7f1d1d
  class Idem,Cap gate
  class Q store
  class X reject
\`\`\`

---


## Origin: INSAT-3DS ingest at ISRO, then upstream

While working on **INSAT-3DS data ingestion at ISRO**, we ran Dagu on satellite raw-data image processing: realtime streams when a pass lands, and occasional **reprocess** jobs that dump a huge historical chunk back through the same DAGs. Capacity is the hard part — too many concurrent runs and the workers melt; too few and the downlink backlog grows.

**Before queues existed in Dagu**, we bolted on a sidecar microservice: watch how many DAGs are running, and only ingest/start new work when under a limit. That gated starts, but it was a blind spot for everything waiting. Operators couldn't tell **running vs queued vs stuck**, reprocess floods looked the same as realtime, and the control loop lived outside the orchestrator — another service to deploy, another source of truth to distrust under load.

So we **implemented a real queue inside Dagu in our org**, stress-tested it on production traffic (realtime + bulk reprocess), and only then pitched the design to maintainer [@yota-hamada](https://github.com/yohamta).

That production prototype is [#690](https://github.com/dagucloud/dagu/pull/690): file-backed queue + running-count stats, a path so dequeued work went straight to running, and \`DAGQueueLength\`. It ran with multiple concurrent DAGs in prod; upstream closed the PR as too large to review in one shot — fair for reviewability, painful when you've already proven it under satellite load.

The work didn't die. Issue [#938](https://github.com/dagucloud/dagu/issues/938) cites \`#690\` as the initial implementation and absorbed ideas we needed in ops: **config toggle to enable/disable queuing**, and **dequeue** so you can cancel work still waiting (critical when a bad reprocess batch is filling the pipe).

Queues landed in main as [#940](https://github.com/dagucloud/dagu/pull/940) ([\`b98063d\`](https://github.com/dagucloud/dagu/commit/b98063dd874acdea7745a985e714b1f3b9f97754)). The commit records the lineage in the open:

> Original implementation by Kriyanshi: …/pull/690  
> Co-authored-by: Kriyanshi Shah

What that change introduced (the foundation everything below builds on):

- **\`Queued\` status** (API + scheduler) — waiting work is first-class, not a fake "not started"
- **CLI \`enqueue\` / \`dequeue\`** — create a run as Queued, persist it, push/pop via \`QueueStore\`
- **File-backed \`DualQueue\`** — high/low priority item files under a per-DAG queue dir (local-first, no Redis)
- **Scheduler queue reader + processor** — drain when concurrency allows, with a \`ProcStore\` for live process tracking
- **Paths + UI** — \`queueDir\` / \`procDir\`, Queued chips, workflow actions wired to the new status

Lineage in one line: **INSAT-3DS ingest pain at ISRO → in-org implementation + prod stress test → pitch to Yota → co-authored upstream**. The rest of this post is what I built on top once queues lived in main: routing overrides (realtime vs reprocess queues), retries that honor capacity, and locks so bulk reprocess runs stay reproducible.

## 1. Enqueue is a first-class path (not a side door)

**Queue override.** DAG YAML can declare a default queue, but operators often need this run on a different queue (backfill vs realtime) without editing the file.

Design:

- Persist an optional \`Queue\` on run status at enqueue time
- Resolution order: **stored override → DAG YAML \`queue\` → DAG name**

\`\`\`bash
dagu enqueue --queue="realtime" data_processor.yaml
\`\`\`

PR: [#1240 Add Queue Override Support for DAG Enqueue Operations](https://github.com/dagucloud/dagu/pull/1240)

**Enqueue from a spec.** API to enqueue a DAG-run from inline YAML (not only a file on disk) — useful for automation that composes runs dynamically.

PR: [#1375 New API endpoint for enqueuing a DAGRun from a spec](https://github.com/dagucloud/dagu/pull/1375)

**Operator hygiene.** Clear a queue; dequeue must pass the queue name (\`ProcGroup\`) or items get lost.

PRs: [#1299 clear queue](https://github.com/dagucloud/dagu/pull/1299), [#1481 include queue name in dequeue](https://github.com/dagucloud/dagu/pull/1481)

---

## 2. Retry must respect the same capacity as enqueue

The bug class: **retry ran immediately and skipped global queue capacity.**

Symptom: capacity = 3, but after retries you'd see 4 running. UI and scheduler disagreed. "Retry = start again" was wrong once queues existed.

Fix for DAGs on a global queue:

- Mark attempt **Queued**, stamp queue metadata, trigger type = Retry
- Enqueue at **low priority**
- Let the queue processor start it when capacity exists
- Step-level retry still runs immediately (processor doesn't carry step context)

\`\`\`mermaid
sequenceDiagram
  autonumber
  participant User
  participant API as Retry API / CLI
  participant Store as DAGRunStore
  participant Q as QueueStore
  participant QP as Queue processor

  User->>API: retry run-id
  API->>API: FindQueueConfig(procGroup)

  alt has global queue and not already Queued
    API->>Store: persist Queued + Retry trigger
    API->>Q: Enqueue (low priority)
    API-->>User: accepted (Queued)
    QP->>Q: dequeue when capacity
    QP->>QP: ExecuteDAG
  else no queue / step retry
    API->>API: start immediately
    API-->>User: Running
  end
\`\`\`

PR: [#1676 scheduler: respect global queue capacity on retry](https://github.com/dagucloud/dagu/pull/1676)

**Exit-code-aware step retry.** Retries shouldn't fire on every failure. Step \`retry_policy\` can allowlist exit codes — retry on 429/503, fail fast otherwise.

\`\`\`yaml
steps:
  - run: curl https://api.example.com/data
    retry_policy:
      limit: 6
      interval_sec: 1
      exit_code: [429, 503]
\`\`\`

PR: [#902 custom exit codes on retry](https://github.com/dagucloud/dagu/pull/902)

Also: disable step-retry controls while the parent DAG is still running ([#1447](https://github.com/dagucloud/dagu/pull/1447)).

---

## 3. Dedup and reproducibility

**Parameter / run-ID locking.** For backfills, science pipelines, and audits, params and run identity shouldn't drift in the UI mid-flight:

\`\`\`yaml
run_config:
  disable_param_edit: true
  disable_run_id_edit: true
\`\`\`

PR: [#1176 Add DAG configuration to lock parameters and run ID](https://github.com/dagucloud/dagu/pull/1176)

**Attempt identity on enqueue.** Enqueue checks for an existing attempt before creating one — same DAG + run ID already exists ⇒ refuse. That store-backed identity is the foundation; opt-in **singleton** (409 if already running/queued) later landed as maintainer work ([#1483](https://github.com/dagucloud/dagu/pull/1483)) on top of the same problem space. Lesson: check-then-act alone is TOCTOU; real uniqueness needs store semantics.

---

## Status UX (supporting cast)

- Configurable "latest status" window ([#558](https://github.com/dagucloud/dagu/pull/558))
- Fix DAG list truncation from a hardcoded paginator cap ([#1126](https://github.com/dagucloud/dagu/pull/1126))
- Running/failed step names on run summaries for faster triage ([#1420](https://github.com/dagucloud/dagu/pull/1420))

Cursor pagination and SSE live updates were maintainer follow-ons — they scale the UI without changing the queue/retry core.

---

## Tradeoffs I'd make again

| Choice | Why | Cost |
|---|---|---|
| Retries go through the queue | Capacity stays honest; UI matches reality | Slightly higher latency to restart |
| Persist queue override on status | Routing survives restarts / processor hops | Extra field + resolution rules |
| Lock params / run ID | Reproducibility for batch & science | Less "edit and hot-retry" flexibility |
| Exit-code allowlist on retry | Fewer useless retries | Authors must document exit contracts |
| File-backed queues | Simple local-first ops | Harder atomic singleton than Redis |

---

## Why this matters for platform / workflow hiring

Same problem space as Temporal task queues, K8s job controllers, and CI runners — and the same shape we hit on INSAT-3DS ingest at ISRO: **admit work, bound concurrency, see running vs queued clearly, retries that don't stampede, reproducible dispatch for bulk reprocess.**

- GitHub: [github.com/kriyanshii](https://github.com/kriyanshii)
- Portfolio: [kriyanshii.github.io](https://kriyanshii.github.io/)
- Dagu: [github.com/dagucloud/dagu](https://github.com/dagucloud/dagu)
- Related: [Partial Success in DAG Systems (Medium)](https://medium.com/@kriyanshii/understanding-partial-success-in-dag-systems-building-resilient-workflows-977de786100f)

### My PRs referenced
- [#690](https://github.com/dagucloud/dagu/pull/690) original queue implementation (closed; design basis)
- [#938](https://github.com/dagucloud/dagu/issues/938) queue feature issue citing #690
- [#940](https://github.com/dagucloud/dagu/pull/940) / [\`b98063d\`](https://github.com/dagucloud/dagu/commit/b98063dd874acdea7745a985e714b1f3b9f97754) queues land in main (co-authored; credits #690)
- [#902](https://github.com/dagucloud/dagu/pull/902) exit-code retry  
- [#1176](https://github.com/dagucloud/dagu/pull/1176) lock parameters + run ID  
- [#1240](https://github.com/dagucloud/dagu/pull/1240) queue override on enqueue  
- [#1375](https://github.com/dagucloud/dagu/pull/1375) enqueue from spec API  
- [#1676](https://github.com/dagucloud/dagu/pull/1676) capacity-aware retry  
- [#1299](https://github.com/dagucloud/dagu/pull/1299) / [#1481](https://github.com/dagucloud/dagu/pull/1481) queue ops  
- [#1420](https://github.com/dagucloud/dagu/pull/1420) / [#1447](https://github.com/dagucloud/dagu/pull/1447) status UX  
- [#1613](https://github.com/dagucloud/dagu/pull/1613) production Helm chart (K8s signal)
`,kp=`---
title: Fuss found a data-loss bug in t4. The fix changed its TLA+ spec too.
date: 2026-12-14
tag: Tech
description: "Wiping a t4 leader's disk caused healthy followers to delete acknowledged writes. How fuss v1.0.0 caught t4#484 and closed a gap in its TLA+ spec."
---

I wiped a leader's disk in the middle of a workload. A few seconds later, the healthy followers deleted writes they had already acknowledged. The whole cluster rolled back.

The target was [t4](https://github.com/t4db/t4), an etcd v3-compatible key-value store that keeps its data in S3. It is well built and has a TLA+ spec for its leader election. The bug was there anyway. I filed it as [t4#484](https://github.com/t4db/t4/issues/484). The maintainer, makhov, fixed it in [PR #487](https://github.com/t4db/t4/pull/487), and the fix closed the same hole in the TLA+ model.

I found it using [fuss](https://github.com/kriyanshii/fuss), a black-box fault-injection and linearizability tester I built for Go binaries. Here's how it happened.

## How t4 picks a leader

t4 doesn't use Raft. Nodes compete for a lock object in S3. The leader streams WAL entries to followers. A write is acknowledged once a follower has it in its WAL. The upload to S3 happens later, in the background.

The lock also stores a fence: a number that marks how far the acknowledged writes go. Whoever holds the lock is supposed to hold every write up to that fence.

## What the test found

Three of five seeds came back \`NONLINEARIZABLE\`. Across those five runs, clients received acknowledgments for 598 writes. On seed 2, the restarted node served an empty read for a key that already had acknowledged writes.

The followers had the missing writes in their WALs. When they accepted the older state from the new leader, the cluster lost its last copies.

## The fix

\`writeAtomic\` now refuses any lock write that lowers the fence. Both \`TryAcquire\` and \`TakeOver\` go through it. My report found the \`TryAcquire\` hole. The maintainer found the same hole in \`TakeOver\`.

A wiped node can still rejoin, but as a follower. It waits for a node that has the missing writes to take over.

## Why the TLA+ spec didn't catch it

The spec had the same hole as the code. It checked the fence when a node took the lock from another node. It didn't check it when a node took back its own lock.

The fix closed it in the model too. \`mayWrite\` now requires every lock write to cover the fence, and a new invariant, \`FenceNeverRegresses\`, says the fence on the lock can never go down. Per the PR, the old model breaks that invariant in 216 transitions, with #484 as the counterexample.

A spec protects the rules you wrote down. "A node restarts with an empty disk under the same ID" wasn't one of them.

## Two notes on the test

1. One key hides rollbacks. With \`keyspace: 1\`, any new \`put\` after the restart overwrites the rolled-back value before a read can see it. That's why 2 of 5 seeds passed, and why replaying the failing bundle matched only 6 of 10 times. Next run uses more keys.
2. Timeouts aren't failures. When a write times out mid-fault, Fuss records it as unknown, not failed. Otherwise Porcupine would flag writes that did commit right before the kill.

Because replay matched 6/10, this one is not in the Fuss Trophy Case. The rule there is 10 out of 10 matching replays. The code trace held up line for line. The replay didn't, yet.

## Try it

[fuss on GitHub](https://github.com/kriyanshii/fuss):

\`\`\`sh
go install github.com/kriyanshii/fuss@v1.0.0
\`\`\`

Fuss also found:
- [IceFireDB#1082](https://github.com/IceFireDB/IceFireDB/issues/1082): acknowledged writes lost after a power cut because of a missing parent-directory fsync. 5/5 seeds, 10/10 replays.
- [netsy#12](https://github.com/netsy-dev/netsy/issues/12): follower heartbeats failed with HTTP 404 after a partition and a kill, because the election overwrote the peer address. Fixed in netsy v1.2.0.

If you maintain a Go distributed system, I'd love to point Fuss at it.
`,wp=`---
title: I got a 200 OK, cut the power, and lost the write
date: 2026-12-21
tag: Tech
description: "How Fuss exposed missing parent directory syncs in VaultS3, Dagu, IceFireDB, and OpenBao, and where to call fsync in Go."
---

VaultS3 already had a function called \`syncDir\`. That’s my favourite detail about this bug.

I’ve been building [Fuss](https://github.com/kriyanshii/fuss), a tool for testing what servers remember after a crash. VaultS3 gave me a particularly good test case. Its docs said that once a PUT returned HTTP 200, the object would survive a power loss. So I uploaded some objects, simulated a power cut, and tried to read them back.

I got a \`404 NoSuchKey\` for an object the server had just accepted.

Here are two numbers from the run where I cut power to both the object store and its metadata database.

\`\`\`text
dropped_bytes=0
dropped_dir_ops=47
\`\`\`

How do you lose an object without losing a single byte?

## The missing fsync

If you’d asked me to review the code, I’d have started with \`writeFileAtomic\`. It writes a temporary file, syncs it, renames it into place, and calls \`syncDir\` on the directory containing the new file.

I’d have been happy with that last line. It’s easy to forget.

The trouble starts a little earlier, when \`PutObject\` calls \`os.MkdirAll\`. Say the bucket already exists and I’m the first person to upload a file under \`dir1/dir2/\`.

\`\`\`mermaid
%%{init: {"flowchart": {"rankSpacing": 30, "padding": 12}}}%%
flowchart TD
    bucket["bucket/<br/>Missing sync for the dir1 entry"]:::missing
    first["dir1/<br/>Missing sync for the dir2 entry"]:::missing
    second["dir2/<br/>Synced the report.csv entry"]:::synced
    file["report.csv<br/>Synced the file contents"]:::synced
    bucket -.-> first -.-> second --> file
    classDef missing fill:#fff1f2,stroke:#be123c,color:#881337
    classDef synced fill:#ecfdf5,stroke:#047857,color:#065f46
\`\`\`

On Linux, [syncing a file](https://man7.org/linux/man-pages/man2/fsync.2.html) doesn’t guarantee that its name has made it to disk. That name lives in the parent directory. The same rule applies to the name of a directory.

VaultS3 synced the bottom two nodes of that tree. If the bucket forgets about \`dir1\`, good luck opening \`report.csv\`.

## Where did those 47 operations go?

VaultS3 keeps the objects and their metadata in separate places. That gave me a way to narrow this down. I could cut power to one and leave the other alone.

I did that with [crashfs](https://github.com/kriyanshii/fuss/blob/main/internal/crashfs/README.md), a user-space FUSE filesystem in Fuss. I point the unmodified server at a directory on that filesystem. When I trigger a \`power_cut\`, Fuss stops the server, rolls back unsynced changes, and starts it again. Just killing the process would leave the kernel free to finish writing everything out.

\`\`\`mermaid
sequenceDiagram
    participant C as Client
    participant V as VaultS3
    participant F as Fuss
    C->>V: PUT report.csv
    V-->>C: 200 OK
    F->>V: Stop server
    Note over V,F: crashfs rolls back unsynced<br/>directory entries
    F->>V: Restart server
    C->>V: GET report.csv
    V-->>C: 404 NoSuchKey
\`\`\`

Here’s what happened when I ran the [three scenarios](https://github.com/kriyanshii/fuss/tree/main/examples/vaults3) with the same seed.

| Where I simulated power loss | Directory operations rolled back | What I found after restart |
| --- | ---: | --- |
| Metadata only | 2 | The index was empty. The object files were still there. |
| Object data only | 45 | The index listed 11 objects. Fetching one returned \`404 NoSuchKey\`. |
| Both | 47 | The keys were gone from the index and the data tree. |

Two plus 45 accounted for all 47. The metadata side had its own version of the bug. VaultS3 created a directory and opened a new \`vaults3.db\` inside it without syncing the directory containing that new name.

After the fix, I replayed each saved failure 10 times and ran five fresh power cuts per scenario. **All 30 replays and all 15 fresh cuts passed.** Each fresh cut dropped zero directory operations.

## Where else I found this

![GitHub activity showing closed issues for Dagu, VaultS3, t4, and IceFireDB and an open issue for OpenBao](/images/fuss-github-issues.png)

*Figure: By December 21, Dagu, VaultS3, and IceFireDB had fixed the bugs I reported. The OpenBao report was still open.*

The same mistake showed up in four Go servers. What disappeared depended on what each one had just created.

| Report | What I saw after restart | Fix |
| --- | --- | --- |
| [IceFireDB #1082](https://github.com/IceFireDB/IceFireDB/issues/1082) | New Raft storage entries vanished. Reads contradicted acknowledged writes. | [PR #1083](https://github.com/IceFireDB/IceFireDB/pull/1083) merged December 14 |
| [Dagu #5168](https://github.com/dagucloud/dagu/issues/5168) | Of 55 workflow runs Dagu had accepted, 27 were missing. | [PR #5172](https://github.com/dagucloud/dagu/pull/5172) merged December 18 |
| [VaultS3 #66](https://github.com/Kodiqa-Solutions/VaultS3/issues/66) | An object I’d uploaded successfully returned a 404. | [v5.0.18](https://github.com/Kodiqa-Solutions/VaultS3/releases/tag/v5.0.18) released December 20 |
| [OpenBao #4690](https://github.com/openbao/openbao/issues/4690) | A cluster I’d initialized with \`bao operator init\` came back reporting \`initialized: false\`. | [PR #4696](https://github.com/openbao/openbao/pull/4696) open |

Dagu is why I wouldn’t turn \`dropped_dir_ops=0\` into a pass condition. The fix synced the directories for runs, attempts, and queues, along with the entry for the first \`status.jsonl\` file. My [post-fix tests](https://github.com/kriyanshii/fuss/blob/main/docs/benchmarks.md) still dropped hundreds of directory operations per cut. This time, though, I could look up every run ID Dagu had given me.

## The fix

Here’s the Go helper I’d use on Linux. It only needs the \`os\` package.

\`\`\`go
func syncDir(path string) error {
    d, err := os.Open(path)
    if err != nil {
        return err
    }
    if err := d.Sync(); err != nil {
        _ = d.Close()
        return err
    }
    return d.Close()
}
\`\`\`

For that first upload, I’d work down the tree from the already durable bucket.

1. Create \`dir1\`. Sync \`bucket\`.
2. Create \`dir2\`. Sync \`dir1\`.
3. Write a temporary file inside \`dir2\`. Call \`f.Sync()\`, then \`f.Close()\`.
4. Rename it to \`report.csv\`. Sync \`dir2\`.

Check every error before returning success. That last one is awkward. If the rename succeeds and the directory sync fails, I can open the file and read it right now. I still can’t promise you’ll be able to read it after a reboot.

## The test I’d add

Take a test that writes a file and reads it back. Give it a fresh bucket and a couple of directories that don’t exist yet. Cut power right after the first successful write.

That’s the case I’d want in my test suite. I could overwrite \`report.csv\` a thousand times in a directory I set up yesterday and never exercise the two lines at the top of that tree.

If you want to try it, here’s the [VaultS3 power-cut scenario](https://github.com/kriyanshii/fuss/blob/main/examples/vaults3/vaults3-powercut.yaml). If you’ve only got a minute, try this in your Go repo.

\`\`\`sh
git grep -nE 'os\\.(MkdirAll|Rename)\\(' -- '*.go'
\`\`\`

Pick one \`MkdirAll\` on the write path. How many directories could that one call create, and which of their parents get synced before you return 200?
`,_p=`---
title: Interactive Computing Environments
date: 2025-09-23
tag: Tech
description: Empowering Open Science with Scalable Interactive Computing Environments in India
---

# Empowering Open Science with Scalable Interactive Computing Environments in India

## Introduction

Open Science is transforming how research is conducted, shared, and reused across the globe.  
In India, where diverse scientific communities work on domains ranging from **planetary science** to **meteorology**, the need for scalable, reproducible, and accessible research platforms is stronger than ever.

To address this, I designed and developed a **cloud-native, Free and Open Source Software (FOSS)-powered platform** that lowers the barriers for scientists to adopt open, reproducible workflows.

This blog post outlines the motivation, architecture, and impact of this project.

---

## Challenges in Scientific Computing

Researchers in India face several challenges when working with scientific data and tools:

- Complex setup of software environments across different domains.  
- Limited access to scalable infrastructure.  
- Difficulty in converting computational notebooks into shareable tools.  
- Fragmentation in adopting FOSS workflows.  

These challenges slow down reproducible science and collaboration.  
Our solution aims to solve these problems using open-source technologies.

---

## The Solution: Scalable Interactive Environments

At the core of the platform is **JupyterHub**, deployed on **Kubernetes**, which provides a scalable environment for interactive computing.  
Each researcher logs into a web-based portal and gets access to a **customized containerized workspace**.

Key features:

- **Custom Docker Images**: Domain-specific environments (e.g., planetary science, meteorology) preloaded with required libraries.  
- **Shared Data Volumes**: Mounted with satellite datasets to allow direct access to scientific data.  
- **Secure & Scalable Pods**: Managed by Kubernetes using **KubeSpawner**, ensuring isolation and resource allocation.  

---

## Enhancing Interactivity with Mercury

While Jupyter Notebooks are powerful, sharing results often requires additional steps.  
To bridge this gap, I integrated **Mercury**, an open-source library, into the JupyterLab environment.

### Custom Mercury Enhancements
- Integrated Mercury inside **multi-user JupyterHub setup**.  
- Added support for **RESTful APIs**.  
- Built **custom JupyterLab extensions** to let users create, update, and delete Mercury web apps through a graphical interface.  

This enables researchers to **convert notebooks into web applications** seamlessly, making their analyses interactive and shareable with peers.

---

## Supporting Tools and Integrations

The platform leverages several open-source components:

- **JupyterHub** – Web interface for multi-user access.  
- **Kubernetes + KubeSpawner** – Scalable orchestration of user pods.  
- **Docker** – Containerization of domain-specific environments.  
- **JupyterLab** – Interactive computing workspace.  
- **Jupyter Server Proxy** – Secure access to additional services within JupyterHub.  
- **Mercury (custom build)** – Notebook-to-webapp conversion, enhanced for multi-user workflows.  
- **JupyterLab Extensions** – Simplified UI for managing Mercury apps.  

---

## User Flow

\`\`\`mermaid
flowchart LR
    A[Researcher Login] --> B[JupyterHub Authentication]
    B --> C[KubeSpawner launches User Pod]
    C --> D[Custom Docker Image Loaded with Domain Libraries]
    D --> E[Shared Satellite Data Volume Mounted]
    E --> F[JupyterLab Interactive Environment]
    F --> G[Jupyter Server Proxy Enables Access to Services]
    G --> H[Mercury Converts Notebook into Web App]
    H --> I[JupyterLab Extensions Manage Web Apps]
    I --> J[Researcher Shares Interactive App with Peers]
\`\`\`
`,Sp=`---
title: welcome
date: 2025-02-07
tag: Life
description: welcome to my portfolio
---

## hi, I'm Kriyanshi

I write Go, and then I try to break it.

My first real job was at ISRO's Space Applications Centre, turning raw data from the INSAT-3DS weather satellite into images forecasters use. The pipeline needed a queue, so I built one, and that work became my first big contribution to [Dagu](https://github.com/dagucloud/dagu), an open-source workflow engine. I've since merged 29 PRs there, plus a few in Ray, Temporal and Dragonfly.

Now I build [Fuss](https://github.com/kriyanshii/fuss). It sits between the nodes of a distributed database, quietly cuts their connections, kills a few of them, and records every read and write. Then it checks the history for one thing: did the system ever tell a client something that wasn't true? More often than you'd hope, the answer is yes. This blog is mostly those stories.

Off the keyboard, I play the flute, plant trees I've learned to name, bake on weekends, and read essays and quiet books.

I like systems that keep their promises, and I like finding out when they don't. Come break things with me.

[GitHub](https://github.com/kriyanshii) · [X](https://x.com/kriyanshii)
`,Cp=`---
title: Open Source Contributions to Dagu
date: 2026-01-26
tag: Tech
description: A summary of my contributions to Dagu — co-authoring the queue system, 20 merged PRs, 16 GitHub release credits, and production-ready features across Go, React, and Kubernetes.
---

*This post complements my other writing on [Dagu](https://github.com/dagucloud/dagu), including [enqueue, retry, and dedup](/blog/enqueue-retry-dedup), [partial success in DAG systems](/blog/partial-success), and [using the SSH executor](/blog/blog-ssh-executor). Where those posts explain how Dagu works, this one documents what I've contributed upstream.*

## Introduction

I started contributing to [Dagu](https://github.com/dagucloud/dagu) in early 2024. Dagu is a self-contained workflow orchestration engine — DAG-based, YAML-defined, and shipped as a single Go binary with a built-in web UI. It sits in a familiar space: lighter than Airflow, more capable than Cron, and practical for teams that want orchestration without standing up a heavy control plane.

The largest piece of work was **co-authoring Dagu's queue management system**, shipped in [v1.17.0](https://docs.dagu.sh/overview/changelog#v1170-2025-06-18) and credited in the official changelog under *Queue functionality implementation*. Since then I've landed **20 merged pull requests**, with **16 GitHub release credits** across 8 release pages — often co-authored with maintainer Yota Hamada.

This post is a map of that work: what shipped, where it was credited, and what's still in flight.

---

## At a Glance

| Metric | Value |
|--------|------:|
| Merged pull requests | **20** (+ co-authored core queue system) |
| GitHub releases crediting you | **16** across 8 release pages |
| Commits on \`main\` | **21** |
| Lines added | **~4,700** |
| Lines removed | **~1,200** |
| Files touched | **133** |
| Primary stacks | Go, React/TypeScript, OpenAPI, Helm/Kubernetes |

### By area

| Area | PRs | Approx. lines added |
|------|----:|------------------:|
| Runtime & executors | 5 | ~2,200 |
| API & backend services | 5 | ~1,000 |
| UI / frontend | 5 | ~350 |
| Infrastructure & DevOps | 3 | ~730 |
| Core configuration | 2 | ~400 |

Activity was sparse in 2024, then accelerated through 2025 — with a major queue merge in **May 2025**, a busy **November 2025** (API, jq executor, timeouts, DAG runs UI), and **February–May 2026** (Helm chart, scheduler capacity fixes, schema param defaults).

---

## About Dagu

Dagu runs workflows defined as directed acyclic graphs in YAML. A single binary handles scheduling, execution, and the web UI — no external database required. It supports local, queue-based, and distributed execution, with 18+ built-in step executors: shell, Docker, HTTP, SSH, jq, SQL, sub-DAGs, and more.

**Stack:** Go 1.26 · React 19 · TypeScript · Chi (REST) · gRPC · OpenAPI · Helm · Tailwind CSS

If you're new to the project, the [docs](https://docs.dagu.sh) are a good starting point.

---

## Featured Contributions

### Queue Management System — [v1.17.0](https://docs.dagu.sh/overview/changelog#v1170-2025-06-18) · Co-authored [#940](https://github.com/dagucloud/dagu/pull/940)

**Original implementation:** [#690](https://github.com/dagu-org/dagu/pull/690) (issue [#535](https://github.com/dagucloud/dagu/issues/535))  
**Merged to main:** May 24, 2025 · **Released in:** [v1.17.0 (June 18, 2025)](https://docs.dagu.sh/overview/changelog#v1170-2025-06-18)

Co-authored the core queue system that lets Dagu run workflows with controlled concurrency — one of the project's major v1.17.0 features. The official changelog credits **@kriyanshii** under *Queue functionality implementation*.

What it introduced:

- \`dagu enqueue\` / \`dagu dequeue\` CLI commands
- File-based persistent queue with priority and standard queues
- \`Queued\` workflow status and scheduler queue worker
- Queue management UI (enqueue/dequeue from the Web UI)
- Enqueue API for programmatic queueing

Foundational load-control primitive — queues, concurrency limits, and distributed workers all build on it. Original prototype ~847 lines across 21 files; shipped via [#940](https://github.com/dagucloud/dagu/pull/940) with ~5,200 lines across 115 files. Co-authored with Yota Hamada (integration & merge).

---

### Production-Ready Helm Chart for Kubernetes — [#1613](https://github.com/dagucloud/dagu/pull/1613) · [v2.0.2](https://github.com/dagucloud/dagu/releases/tag/v2.0.2)

Production Kubernetes Helm chart for the scheduler, worker, UI, and coordinator, including PVC. Merged 1 Feb 2026. **16 files, ~683 lines added**.

---

### Scheduler Global Queue Capacity on Retry — [#1676](https://github.com/dagucloud/dagu/pull/1676) · [v2.0.2](https://github.com/dagucloud/dagu/releases/tag/v2.0.2)

Retries for global-queue DAGs enqueue instead of running immediately, so retries respect queue capacity (API + CLI). Merged 16 Feb 2026. **13 files, ~497 lines.** Co-authored with Yota Hamada.

---

### Enqueue DAGRun from Spec API — [#1375](https://github.com/dagucloud/dagu/pull/1375) · [v1.24.0](https://github.com/dagucloud/dagu/releases/tag/v1.24.0)

REST endpoint to enqueue a DAG run from a YAML spec, without a pre-existing on-disk DAG file. **5 files, ~648 lines.** Co-authored with Yota Hamada.

---

### jq Executor \`raw-output\` Option — [#1392](https://github.com/dagucloud/dagu/pull/1392) · [v1.24.2](https://github.com/dagucloud/dagu/releases/tag/v1.24.2)

\`raw-output\` option for unquoted string output, matching \`jq -r\` behavior. **3 files, ~634 lines** including tests. Co-authored with Yota Hamada.

---

### Step-Level \`timeoutSec\` — [#1412](https://github.com/dagucloud/dagu/pull/1412) · [v1.24.8](https://github.com/dagucloud/dagu/releases/tag/v1.24.8)

Per-step timeout configuration, independent of DAG-level timeouts. **15 files, ~440 lines.** Co-authored with Yota Hamada.

---

### Custom Exit Codes on Retry — [#902](https://github.com/dagucloud/dagu/pull/902) · [v1.16.8](https://github.com/dagucloud/dagu/releases/tag/v1.16.8)

Define which exit codes trigger a step retry — retry on transient failures, not expected ones. **7 files, ~624 lines.**

---

### Lock Parameters and Run ID — [#1176](https://github.com/dagucloud/dagu/pull/1176) · [v1.20.0](https://github.com/dagucloud/dagu/releases/tag/v1.20.0)

DAG-level config to lock parameters and run IDs during re-runs or scheduled executions. **12 files, ~383 lines.** Co-authored with Yota Hamada.

---

### Clear Queue Functionality — [#1299](https://github.com/dagucloud/dagu/pull/1299) · [v1.22.10](https://github.com/dagucloud/dagu/releases/tag/v1.22.10)

REST API plus UI controls on \`/queues\` for draining stuck queue entries. **4 files, ~262 lines.** Co-authored with Yota Hamada.

---

### Running/Failed Steps on DAG Runs Page — [#1420](https://github.com/dagucloud/dagu/pull/1420) · [v1.24.11](https://github.com/dagucloud/dagu/releases/tag/v1.24.11)

Inline running and failed step names on the DAG runs list — faster triage without drilling into details. **4 files, ~177 lines.**

---

### Queue Override on Enqueue — [#1240](https://github.com/dagucloud/dagu/pull/1240) · [v1.22.3](https://github.com/dagucloud/dagu/releases/tag/v1.22.3)

Override the target queue when enqueuing a DAG run, via CLI flag and API request body. **15 files, ~118 lines.**

---

### \`--from-run-id\` CLI Flag — Co-authored [#1378](https://github.com/dagucloud/dagu/pull/1378) · [v1.24.0](https://github.com/dagucloud/dagu/releases/tag/v1.24.0)

\`--from-run-id\` on the \`start\` command — new runs inherit context from a previous DAG run history entry. Co-authored with Yota Hamada.

---

### Disable Step Retry While DAG Is Running — [#1447](https://github.com/dagucloud/dagu/pull/1447) · [v1.26.2](https://github.com/dagucloud/dagu/releases/tag/v1.26.2)

Disabled per-step retry controls in the Web UI during active execution — avoids conflicting retry actions mid-run. **1 file, ~10 lines.**

---

### Fix Dequeue Queue Name in Runtime — [#1481](https://github.com/dagucloud/dagu/pull/1481) · [v1.26.4](https://github.com/dagucloud/dagu/releases/tag/v1.26.4)

Fixed the runtime \`Dequeue\` command builder to pass the queue name as a positional argument. API-initiated dequeue was failing because the CLI expected \`dagu dequeue <queue-name>\` but the name was omitted. **2 files, ~23 lines.**

---

### Fix Empty Schema Params for Eval Defaults — [#2173](https://github.com/dagucloud/dagu/pull/2173) · [v2.7.2](https://github.com/dagucloud/dagu/releases/tag/v2.7.2)

Start/Enqueue modal now omits empty parameter values from the request payload, so eval-backed defaults (e.g. \`\${NOW}\`) resolve correctly instead of being overridden by blank strings. **2 files, ~20 lines.**

---

## All Merged Pull Requests

| # | Title | Date | Release | +Lines | Area |
|--:|-------|------|---------|-------:|------|
| — | **Queue management system** (co-authored [#940](https://github.com/dagucloud/dagu/pull/940)) | 2025-05 | [v1.17.0](https://github.com/dagucloud/dagu/releases/tag/v1.17.0-beta.1) | ~5,200 | Core / Scheduler |
| [558](https://github.com/dagucloud/dagu/pull/558) | Configurable DAG status display | 2024-04 | [v1.13.0](https://github.com/dagucloud/dagu/releases/tag/v1.13.0) | 16 | UI / Core |
| [765](https://github.com/dagucloud/dagu/pull/765) | Improved parameter handling | 2025-01 | — | 14 | Core |
| [805](https://github.com/dagucloud/dagu/pull/805) | Headless mode support | 2025-02 | [v1.16.1](https://github.com/dagucloud/dagu/releases/tag/v1.16.1) | 42 | CLI / Infra |
| [899](https://github.com/dagucloud/dagu/pull/899) | DAG graph zoom in/out | 2025-04 | [v1.16.8](https://github.com/dagucloud/dagu/releases/tag/v1.16.8) | 84 | UI |
| [904](https://github.com/dagucloud/dagu/pull/904) | Makefile \`build-ui\` target | 2025-04 | [v1.16.8](https://github.com/dagucloud/dagu/releases/tag/v1.16.8) | 6 | DevOps |
| [902](https://github.com/dagucloud/dagu/pull/902) | Custom exit codes on retry | 2025-04 | [v1.16.8](https://github.com/dagucloud/dagu/releases/tag/v1.16.8) | 624 | Runtime |
| [1126](https://github.com/dagucloud/dagu/pull/1126) | Remove hardcoded paginator limit | 2025-07 | — | 4 | API |
| [1176](https://github.com/dagucloud/dagu/pull/1176) | Lock parameters and run ID | 2025-08 | [v1.20.0](https://github.com/dagucloud/dagu/releases/tag/v1.20.0) | 383 | Core / API |
| [1240](https://github.com/dagucloud/dagu/pull/1240) | Queue override on enqueue (CLI + API) | 2025-09 | [v1.22.3](https://github.com/dagucloud/dagu/releases/tag/v1.22.3) | 118 | API / CLI |
| [1299](https://github.com/dagucloud/dagu/pull/1299) | Clear queue functionality | 2025-10 | [v1.22.10](https://github.com/dagucloud/dagu/releases/tag/v1.22.10) | 262 | API / UI |
| [1375](https://github.com/dagucloud/dagu/pull/1375) | Enqueue DAGRun from spec API | 2025-11 | [v1.24.0](https://github.com/dagucloud/dagu/releases/tag/v1.24.0) | 648 | API |
| [1378](https://github.com/dagucloud/dagu/pull/1378) | \`--from-run-id\` CLI flag (co-authored) | 2025-11 | [v1.24.0](https://github.com/dagucloud/dagu/releases/tag/v1.24.0) | — | CLI |
| [1383](https://github.com/dagucloud/dagu/pull/1383) | Fix DAG zoom-out rendering | 2025-11 | [v1.24.0](https://github.com/dagucloud/dagu/releases/tag/v1.24.0) | 26 | UI |
| [1392](https://github.com/dagucloud/dagu/pull/1392) | jq executor \`raw-output\` option | 2025-11 | [v1.24.2](https://github.com/dagucloud/dagu/releases/tag/v1.24.2) | 634 | Runtime |
| [1412](https://github.com/dagucloud/dagu/pull/1412) | Step-level \`timeoutSec\` | 2025-11 | [v1.24.8](https://github.com/dagucloud/dagu/releases/tag/v1.24.8) | 440 | Runtime |
| [1420](https://github.com/dagucloud/dagu/pull/1420) | Running/failed steps on DAG runs page | 2025-11 | [v1.24.11](https://github.com/dagucloud/dagu/releases/tag/v1.24.11) | 177 | UI |
| [1447](https://github.com/dagucloud/dagu/pull/1447) | Disable step retry while DAG is running | 2025-12 | [v1.26.2](https://github.com/dagucloud/dagu/releases/tag/v1.26.2) | 10 | UI |
| [1481](https://github.com/dagucloud/dagu/pull/1481) | Fix queue name in dequeue command | 2025-12 | [v1.26.4](https://github.com/dagucloud/dagu/releases/tag/v1.26.4) | 23 | Runtime |
| [1613](https://github.com/dagucloud/dagu/pull/1613) | Production-ready Helm chart | 2026-02 | [v2.0.2](https://github.com/dagucloud/dagu/releases/tag/v2.0.2) | 683 | Infra |
| [1676](https://github.com/dagucloud/dagu/pull/1676) | Scheduler queue capacity on retry | 2026-02 | [v2.0.2](https://github.com/dagucloud/dagu/releases/tag/v2.0.2) | 497 | Scheduler |
| [2173](https://github.com/dagucloud/dagu/pull/2173) | Fix empty schema params for eval defaults | 2026-05 | [v2.7.2](https://github.com/dagucloud/dagu/releases/tag/v2.7.2) | 20 | UI |

---

## GitHub Release Credits

Mentions of **@kriyanshii** across [dagucloud/dagu releases](https://github.com/dagucloud/dagu/releases) (16 releases on 8 pages):

| Page | Release | What you're credited for |
|------|---------|--------------------------|
| [1](https://github.com/dagucloud/dagu/releases) | [v2.7.2](https://github.com/dagucloud/dagu/releases/tag/v2.7.2) | Schema params eval-defaults fix ([#2173](https://github.com/dagucloud/dagu/pull/2173)) |
| [6](https://github.com/dagucloud/dagu/releases?page=6) | [v2.0.2](https://github.com/dagucloud/dagu/releases/tag/v2.0.2) | Helm chart ([#1613](https://github.com/dagucloud/dagu/pull/1613)), queue capacity on retry ([#1676](https://github.com/dagucloud/dagu/pull/1676)), tag-wise search ([#1494](https://github.com/dagucloud/dagu/issues/1494)); special thanks for v2.0.0 feedback |
| [7](https://github.com/dagucloud/dagu/releases?page=7) | [v1.26.4](https://github.com/dagucloud/dagu/releases/tag/v1.26.4) | Dequeue fix ([#1481](https://github.com/dagucloud/dagu/pull/1481)), singleton flag request ([#1460](https://github.com/dagucloud/dagu/issues/1460)) |
| [7](https://github.com/dagucloud/dagu/releases?page=7) | [v1.26.2](https://github.com/dagucloud/dagu/releases/tag/v1.26.2) | Stop step retry UI ([#1447](https://github.com/dagucloud/dagu/pull/1447)), queued DAGs bug report ([#1437](https://github.com/dagucloud/dagu/issues/1437)) |
| [7](https://github.com/dagucloud/dagu/releases?page=7) | [v1.24.11](https://github.com/dagucloud/dagu/releases/tag/v1.24.11) | Running/failed steps list ([#1420](https://github.com/dagucloud/dagu/pull/1420)) |
| [7](https://github.com/dagucloud/dagu/releases?page=7) | [v1.24.8](https://github.com/dagucloud/dagu/releases/tag/v1.24.8) | Step-level \`timeoutSec\` ([#1412](https://github.com/dagucloud/dagu/pull/1412)) |
| [8](https://github.com/dagucloud/dagu/releases?page=8) | [v1.24.2](https://github.com/dagucloud/dagu/releases/tag/v1.24.2) | jq raw-output ([#1392](https://github.com/dagucloud/dagu/pull/1392)) |
| [8](https://github.com/dagucloud/dagu/releases?page=8) | [v1.24.0](https://github.com/dagucloud/dagu/releases/tag/v1.24.0) | \`--from-run-id\` co-author ([#1378](https://github.com/dagucloud/dagu/pull/1378)), inline spec enqueue ([#1375](https://github.com/dagucloud/dagu/pull/1375)), zoom-out fix ([#1380](https://github.com/dagucloud/dagu/issues/1380)) |
| [8](https://github.com/dagucloud/dagu/releases?page=8) | [v1.23.0](https://github.com/dagucloud/dagu/releases/tag/v1.23.0) | Queue override + clear queue ([#1240](https://github.com/dagucloud/dagu/pull/1240), [#1299](https://github.com/dagucloud/dagu/pull/1299)) |
| [8](https://github.com/dagucloud/dagu/releases?page=8) | [v1.22.10](https://github.com/dagucloud/dagu/releases/tag/v1.22.10) | Clear queue UI ([#1299](https://github.com/dagucloud/dagu/pull/1299)) |
| [9](https://github.com/dagucloud/dagu/releases?page=9) | [v1.22.3](https://github.com/dagucloud/dagu/releases/tag/v1.22.3) | Queue override on enqueue ([#1240](https://github.com/dagucloud/dagu/pull/1240)) |
| [9](https://github.com/dagucloud/dagu/releases?page=9) | [v1.20.0](https://github.com/dagucloud/dagu/releases/tag/v1.20.0) | Lock parameters & run ID ([#1176](https://github.com/dagucloud/dagu/pull/1176)) |
| [12](https://github.com/dagucloud/dagu/releases?page=12) | [v1.17.0-beta.1](https://github.com/dagucloud/dagu/releases/tag/v1.17.0-beta.1) | Queue functionality implementation (co-authored [#940](https://github.com/dagucloud/dagu/pull/940)) |
| [13](https://github.com/dagucloud/dagu/releases?page=13) | [v1.16.8](https://github.com/dagucloud/dagu/releases/tag/v1.16.8) | Zoom in/out ([#899](https://github.com/dagucloud/dagu/pull/899)), Makefile ([#904](https://github.com/dagucloud/dagu/pull/904)), custom exit codes ([#902](https://github.com/dagucloud/dagu/pull/902)) |
| [13](https://github.com/dagucloud/dagu/releases?page=13) | [v1.16.1](https://github.com/dagucloud/dagu/releases/tag/v1.16.1) | Headless mode ([#805](https://github.com/dagucloud/dagu/pull/805)) |
| [15](https://github.com/dagucloud/dagu/releases?page=15) | [v1.13.0](https://github.com/dagucloud/dagu/releases/tag/v1.13.0) | Configurable DAG status ([#558](https://github.com/dagucloud/dagu/pull/558)) — first contribution |

> **Note:** [v1.17.0](https://github.com/dagucloud/dagu/releases/tag/v1.17.0) stable credits the queue system in the [docs changelog](https://docs.dagu.sh/overview/changelog#v1170-2025-06-18) but not in the GitHub release body. [#765](https://github.com/dagucloud/dagu/pull/765) and [#1126](https://github.com/dagucloud/dagu/pull/1126) are merged but not called out in any GitHub release notes.

---

## Community & Issue Credits

Credited in release notes without direct code PR authorship:

| Item | Type | Release |
|------|------|---------|
| [#1494](https://github.com/dagucloud/dagu/issues/1494) Tag-wise search for DAG runs | Feature request (shipped in [#1576](https://github.com/dagucloud/dagu/pull/1576)) | [v2.0.2](https://github.com/dagucloud/dagu/releases/tag/v2.0.2) |
| [#1460](https://github.com/dagucloud/dagu/issues/1460) Singleton enqueue flag | Feature request | [v1.26.4](https://github.com/dagucloud/dagu/releases/tag/v1.26.4) |
| [#1437](https://github.com/dagucloud/dagu/issues/1437) Queued DAGs not starting | Bug report | [v1.26.2](https://github.com/dagucloud/dagu/releases/tag/v1.26.2) |
| v2.0.0 development cycle | Feedback & ideas (special thanks) | [v2.0.2](https://github.com/dagucloud/dagu/releases/tag/v2.0.2) |

---

## What This Work Touches

- **Backend (Go):** Queue scheduler, REST API design, executor plugins, runtime engine, OpenAPI codegen
- **Frontend (React/TypeScript):** Queue management UI, DAG visualization, run monitoring, form/schema handling
- **DevOps:** Helm charts, Kubernetes manifests, Makefile tooling, headless/CLI modes
- **Testing:** Executor test suites, API integration patterns, race-detection CI compatibility
- **Open source process:** Issue-driven development, PR review cycles, co-authored features with maintainers

---

## Still in Progress

| Issue | Description |
|-------|-------------|
| [#1265](https://github.com/dagucloud/dagu/issues/1265) | Warning for explicit dependencies in chain-mode DAGs |
| [#1347](https://github.com/dagucloud/dagu/issues/1347) | Start fresh DAGRun with a different run ID from history |
| — | Status-wise search enhancements on DAG runs page |

---

## Links

- **GitHub:** [@kriyanshii](https://github.com/kriyanshii)
- **Project:** [dagu.sh](https://dagu.sh/) · [dagu-org/dagu](https://github.com/dagu-org/dagu)
- **Talk:** [Escaping Cron Hell: Building and Contributing to Dagu](https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc) — IndiaFOSS 2026, Cloud & DevOps, 27 Sep
- **Documentation:** [docs.dagu.sh](https://docs.dagu.sh)
- **Releases:** [github.com/dagucloud/dagu/releases](https://github.com/dagucloud/dagu/releases)
- **All PRs:** [github.com/kriyanshii?q=dagu](https://github.com/kriyanshii?q=dagu)
`,Ep=`---
title: Understanding Partial Success in DAG Systems
date: 2025-09-28
tag: Tech
description: Building Resilient Workflows
---
 
# Understanding Partial Success in DAG Systems

*This is the first post in a series where I explore and explain the powerful features of [Dagu](https://github.com/dagu-org/dagu), a modern workflow orchestration platform. In this series, we'll dive deep into the capabilities that make Dagu an excellent choice for building robust, production-ready data pipelines and automation workflows. From advanced error handling and retry mechanisms to distributed execution and monitoring, each post will provide practical insights and real-world examples to help you master workflow orchestration with Dagu.*

## Introduction

In the world of workflow orchestration, not all failures are created equal. Sometimes, a workflow can achieve its primary objectives even when some non-critical steps fail. This is where **partial success** becomes a powerful concept for building resilient, fault-tolerant systems.

Partial success represents a nuanced execution state where a DAG (Directed Acyclic Graph) completes its primary objectives despite encountering some failures that were explicitly allowed to continue. Unlike traditional binary success/failure states, partial success acknowledges that modern workflows often have optional components, fallback mechanisms, and non-critical operations that shouldn't halt the entire process.

## What is Partial Success?

Partial success is a DAG execution status that indicates:

- **Primary objectives were achieved**: The core business logic completed successfully
- **Some non-critical failures occurred**: Certain steps failed but were configured to continue
- **Workflow completed gracefully**: The DAG reached a terminal state without being aborted

This concept is particularly valuable in scenarios where:

- Optional cleanup tasks fail but don't affect the main process
- Non-critical monitoring or logging steps encounter issues
- Fallback mechanisms are in place for known failure scenarios
- Multi-cloud or multi-region deployments where some regions may be unavailable

## How Partial Success Works in DAG Systems

### The Implementation Logic

Based on the DAG scheduler implementation, partial success is determined through a sophisticated two-pass algorithm:

\`\`\`go
// First pass: Check if any failed node is NOT allowed to continue
for _, node := range g.nodes {
    if node.State().Status == status.NodeError {
        if !node.ShouldContinue(ctx) {
            // Found a failed node that was NOT allowed to continue
            // This disqualifies the DAG from being partial success
            return false
        }
    }
}

// Second pass: Check for partial success conditions
for _, node := range g.nodes {
    switch node.State().Status {
    case status.NodeSuccess:
        hasSuccessfulNodes = true
    case status.NodeError:
        if node.ShouldContinue(ctx) && !node.ShouldMarkSuccess(ctx) {
            hasFailuresWithContinueOn = true
        }
    case status.NodePartialSuccess:
        hasFailuresWithContinueOn = true
        hasSuccessfulNodes = true
    }
}

// Partial success requires:
// 1. At least one failed node with continueOn (some non-critical failures)
// 2. No failed nodes without continueOn (checked in first pass)
return hasSuccessfulNodes && hasFailuresWithContinueOn
\`\`\`

### Key Requirements for Partial Success

For a DAG to achieve partial success status, it must meet these criteria:

1. **At least one successful node**: The workflow must have completed some primary work
2. **At least one failed node with \`continueOn\`**: Some non-critical failures occurred but were allowed to continue
3. **No critical failures**: No failed nodes without \`continueOn\` configuration
4. **Graceful completion**: The DAG reached a terminal state without being aborted

### Status Hierarchy and Event Handlers

Partial success is treated as a success state for event handling purposes:

\`\`\`go
switch sc.Status(ctx, graph) {
case status.Success:
    eventHandlers = append(eventHandlers, digraph.HandlerOnSuccess)

case status.PartialSuccess:
    // PartialSuccess is treated as success since primary work was completed
    // despite some non-critical failures that were allowed to continue
    eventHandlers = append(eventHandlers, digraph.HandlerOnSuccess)

case status.Error:
    eventHandlers = append(eventHandlers, digraph.HandlerOnFailure)
}
\`\`\`

This means that \`onSuccess\` handlers will execute for both full success and partial success, while \`onFailure\` handlers only run for true failures.

## Real-World Use Cases

### 1. Multi-Cloud Deployment Strategy

\`\`\`yaml
steps:
  - name: deploy-aws
    command: aws-deploy.sh
    continueOn:
      failure: true # Continue even if AWS deployment fails

  - name: deploy-gcp
    command: gcp-deploy.sh
    continueOn:
      failure: true # Continue even if GCP deployment fails

  - name: verify-deployment
    command: verify-deployment.sh
    # This step must succeed - no continueOn
\`\`\`

**Scenario**: Deploy to multiple cloud providers for redundancy. If AWS fails but GCP succeeds, the deployment is still considered successful.

**Partial Success Outcome**: The workflow completes with partial success, indicating that at least one cloud deployment succeeded while the other failed but was allowed to continue.

### 2. Data Pipeline with Optional Enhancements

\`\`\`yaml
steps:
  - name: extract-data
    command: extract-from-source.sh

  - name: transform-data
    command: transform-data.sh
    depends: [extract-data]

  - name: load-data
    command: load-to-warehouse.sh
    depends: [transform-data]

  - name: generate-analytics
    command: generate-analytics.sh
    depends: [load-data]
    continueOn:
      failure: true # Analytics are nice-to-have

  - name: send-notifications
    command: send-notifications.sh
    depends: [load-data]
    continueOn:
      failure: true # Notifications are optional
\`\`\`

**Scenario**: A data pipeline where the core ETL process (extract, transform, load) is critical, but analytics generation and notifications are optional enhancements.

**Partial Success Outcome**: If analytics generation fails but the core data pipeline succeeds, the workflow achieves partial success.

### 3. Service Health Monitoring with Fallbacks

\`\`\`yaml
steps:
  - name: check-primary-service
    command: curl -f https://primary.example.com/health
    continueOn:
      exitCode: [0, 22, 7] # 22=HTTP error, 7=connection failed

  - name: check-secondary-service
    command: curl -f https://secondary.example.com/health
    preconditions:
      - condition: "\${CHECK_PRIMARY_SERVICE_EXIT_CODE}"
        expected: "re:[1-9][0-9]*" # Only if primary failed
    continueOn:
      exitCode: [0, 22, 7]

  - name: alert-oncall
    command: alert-oncall.sh
    continueOn:
      failure: true # Alerting failure shouldn't stop monitoring
\`\`\`

**Scenario**: Monitor multiple service instances with fallback mechanisms. If the primary service is down but the secondary is healthy, the monitoring workflow should continue.

**Partial Success Outcome**: The workflow completes with partial success if the secondary service is healthy, even if the primary service check failed.

### 4. Database Migration with Known Warnings

\`\`\`yaml
steps:
  - name: run-migration
    command: migrate-database.sh
    continueOn:
      output:
        - "re:WARNING:.*already exists"
        - "re:NOTICE:.*will be created"
      exitCode: [0, 1] # 1 might indicate warnings

  - name: verify-migration
    command: verify-database.sh
    depends: [run-migration]

  - name: update-schema-version
    command: update-schema-version.sh
    depends: [verify-migration]
\`\`\`

**Scenario**: Database migrations often produce warnings for existing objects or notices for new objects. These are expected and shouldn't fail the migration.

**Partial Success Outcome**: The migration completes successfully even if it produces expected warnings, resulting in partial success status.

### 5. Cleanup and Maintenance Tasks

\`\`\`yaml
steps:
  - name: process-main-task
    command: process-data.sh

  - name: cleanup-temp-files
    command: rm -rf /tmp/processing-*
    continueOn:
      failure: true # Cleanup failure shouldn't affect main task

  - name: archive-logs
    command: archive-logs.sh
    continueOn:
      failure: true # Archiving is optional

  - name: send-completion-notification
    command: send-notification.sh
    continueOn:
      failure: true # Notification failure is non-critical
\`\`\`

**Scenario**: A main processing task followed by optional cleanup and notification steps. The core business logic is the main task, while cleanup and notifications are nice-to-have.

**Partial Success Outcome**: If the main task succeeds but cleanup or notifications fail, the workflow achieves partial success.

## Best Practices for Partial Success

### 1. Clear Intent and Documentation

Always document why certain steps are configured with \`continueOn\`:

\`\`\`yaml
steps:
  - name: optional-cache-warmup
    command: warmup-cache.sh
    continueOn:
      failure: true
    # This step is optional - cache warmup failure doesn't affect core functionality
\`\`\`

### 2. Use \`markSuccess\` Judiciously

The \`markSuccess\` flag should be used carefully as it changes how dependent steps perceive the step's status:

\`\`\`yaml
steps:
  - name: step-a
    command: exit 1
    continueOn:
      failure: true
      markSuccess: false  # Default - dependent steps see it as failed

  - name: step-b
    command: echo "Step A status: failed"
    depends: [step-a]  # Runs because of continueOn

  - name: step-c
    command: exit 1
    continueOn:
      failure: true
      markSuccess: true  # Override status

  - name: step-d
    command: echo "Step C status: success"
    depends: [step-c]  # Sees step-c as successful
\`\`\`

### 3. Combine with Retry Policies

Use retry policies before falling back to \`continueOn\`:

\`\`\`yaml
steps:
  - name: flaky-service
    command: call-service.sh
    retryPolicy:
      limit: 3
      intervalSec: 5
    continueOn:
      exitCode: [503] # Continue if still 503 after retries
\`\`\`

### 4. Monitor Partial Success Rates

Track partial success rates to identify patterns:

\`\`\`yaml
handlerOn:
  success:
    command: |
      if [ "\${DAG_STATUS}" = "partial success" ]; then
        echo "Workflow completed with partial success - some non-critical steps failed"
        # Log to monitoring system
      fi
\`\`\`

### 5. Use Specific Exit Codes and Output Patterns

Be specific about which failures should continue:

\`\`\`yaml
steps:
  - name: security-scan
    command: security-scanner.sh
    continueOn:
      exitCode: [0, 4, 8] # 0=clean, 4=warnings, 8=info
      output:
        - "re:LOW SEVERITY:"
        - "re:INFORMATIONAL:"
\`\`\`

## Benefits of Partial Success

### 1. Improved Resilience

Partial success allows workflows to be more resilient to non-critical failures, reducing the need for manual intervention and retries.

### 2. Better Resource Utilization

Instead of failing entire workflows due to optional step failures, partial success enables better resource utilization by completing the core work.

### 3. Clearer Status Reporting

Partial success provides a more nuanced status that distinguishes between critical failures and non-critical issues, enabling better monitoring and alerting.

### 4. Graceful Degradation

Workflows can degrade gracefully, providing reduced functionality rather than complete failure when some components are unavailable.

### 5. Reduced False Alerts

By distinguishing between critical and non-critical failures, partial success reduces false alerts and improves signal-to-noise ratio in monitoring systems.

## Conclusion

Partial success is a powerful concept that enables the creation of resilient, fault-tolerant workflows. By allowing non-critical steps to fail while still considering the overall workflow successful, DAG systems can better handle the complexities of modern distributed systems.

The key to effective use of partial success lies in:

- **Clear identification** of which steps are critical vs. optional
- **Proper configuration** of \`continueOn\` conditions
- **Thoughtful use** of \`markSuccess\` flags
- **Comprehensive monitoring** of partial success rates
- **Good documentation** of the intended behavior

When implemented correctly, partial success transforms workflows from brittle, all-or-nothing processes into robust, adaptive systems that can handle real-world complexities while still achieving their primary objectives.

This approach is particularly valuable in scenarios involving:

- Multi-cloud deployments
- Data pipelines with optional enhancements
- Service monitoring with fallbacks
- Database operations with expected warnings
- Cleanup and maintenance tasks

By embracing partial success, organizations can build more reliable, maintainable, and resilient workflow systems that better reflect the reality of distributed computing environments.
`,Ap='---\ntitle: Three Ways Your Chaos Tests Lie to You in CI (And How to Catch Them)\ndate: 2026-12-12\ntag: Tech\ndescription: Building fuss to catch distributed-systems bugs in CI, and the three ways the harness itself faked green and red results on etcd, rqlite, hraftd, and nats-server.\n---\n\nI am building [fuss](https://github.com/kriyanshii/fuss), a fault injection and [Porcupine](https://github.com/anishathalye/porcupine) linearizability tool to debug distributed systems in Go. We have also tested it against etcd, rqlite, hraftd, and nats-server.\n\nI built it to run in CI and catch bugs in a distributed system before a new feature or version ships. While testing these four on fuss, we kept hitting three ways the harness itself faked green or red results.\n\n## 1. HTTP 200 with an error body looks like a successful write\n\nWe hit this first on [rqlite](https://rqlite.io/). rqlite is a lightweight, fault-tolerant database built on SQLite. The name is Raft + SQLite. Running fuss against `rqlited` v10.7.4 at `level=strong`, it returns **HTTP 200 OK** even when writes fail, with the error in two JSON paths:\n\n* **SQLite error** at `results.0.error` (for example, `no such table: missing`)\n* **Raft / node error** at top-level `error` (for example, `leadership lost while committing log`)\n\nOur first config only checked `results.0.error`, which is the failure of the first SQL statement in a batch. When a put lost leadership mid-commit, rqlite returned HTTP 200 with a top-level `error`. The harness missed it and recorded the write as `ok`, even though it did not commit. The next get returned the old value (`v1-29`), and Porcupine flagged 4 of 10 seeds as `NONLINEARIZABLE`. On another seed, a restarting node returned HTTP 200 with an empty `results` array, which got logged as an `ok` read of a missing key.\n\n```mermaid\nsequenceDiagram\n    participant W as Worker (http_kv)\n    participant N0 as rqlite Leader (isolated)\n    participant N1 as rqlite New Quorum\n    participant P as Porcupine\n\n    W->>N0: POST /db/execute (put k0 = v3-31)\n    Note over N0: Loses Raft quorum mid-commit\n    N0-->>W: HTTP 200 {"results":[],"error":"leadership lost..."}\n    Note over W: Only checked results.0.error -> logged as "ok"!\n    W->>N1: GET /db/query?level=strong (get k0)\n    N1-->>W: HTTP 200 (v1-29, actual latest value)\n    W->>P: Verify history\n    P-->>W: NONLINEARIZABLE (false positive)\n```\n\nTo fix it, we check both paths and map `"leadership lost"` to `info` instead of `ok` or `fail`. In Raft that entry might still commit under the next leader, so the client cannot call it either. Any other error at those paths, like `"not ready"`, is a `fail`.\n\n```yaml\nput:\n  error_from: [error, results.0.error]\n  info_on_error_contains: ["leadership lost"]\nget:\n  error_from: [error, results.0.error]\n```\n\n| `rqlited` v10.7.4 (`level=strong`) Run | Result | Porcupine | Acknowledged Ops |\n| :--- | :--- | :--- | :--- |\n| 10 seeds (`error_from: results.0.error`) | 6 `PASS`, 4 `NONLINEARIZABLE` | passed 6/10 | 3,613 |\n| 10 seeds (`error_from: [error, results.0.error]` + `info`) | 10 `PASS` | passed 10/10 | 3,650 |\n| 50-seed soak (same config) | 49 `PASS`, 1 `UNAVAILABLE` (seed 9) | passed 50/50 | 18,531 |\n\nOn the 50-seed soak, seed 9 missed post-recovery liveness (`eventually_available`). Linearizability held on all 50 seeds.\n\n## 2. A passing checker can mean the fault missed the traffic\n\nA 30-second schedule can kill a process or cut a network link, Porcupine can pass every seed, and CI goes green because the fault happened between requests. It can also fire on a no-op (`isolate_client` when there is no client proxy, or `partition_halves` on a single node), or only overlap traffic during `heal_all`. `heal_all` always runs while workers are still in flight, so counting it would make every run look covered.\n\n```mermaid\n%%{init: {"flowchart": {"wrappingWidth": 220, "htmlLabels": true, "padding": 6, "nodeSpacing": 24, "rankSpacing": 22, "diagramPadding": 4}}}%%\nflowchart TD\n    A[Trial runs under nemesis] --> B{Porcupine linearizable?}\n    B -- No --> F1["FAIL:<br/>NONLINEARIZABLE"]\n    B -- Yes --> C{Real fault overlapped<br/>an in-flight op?}\n    C -- "No (0 hits / no-ops only)" --> F2["FAIL: UNMET_SOMETIMES<br/>Catches vacuous CI"]\n    C -- "Yes (>= min_hits)" --> P[PASS]\n```\n\nWe hit the empty-window version of this in fuss\'s own `repkv` HTTP test. `quiet_period` was `450ms` while the client timeout was `500ms`. Under `go test` load, the recovery window logged zero `ok` calls, so healthy seeds came back `UNAVAILABLE`. Raising `quiet_period` to `2s`, past the timeout, gave in-flight workers time to finish and record `ok` calls before the liveness check ran.\n\nTo catch it, we track coverage as `SOMETIMES` properties across `-n` runs: `fault_during_inflight` (ignoring `heal_all` and no-ops), `info_ops_observed`, and `fault_action_fired` for specific actions like `isolate_node`. If any declared `SOMETIMES` property finishes with 0 hits across `-n` runs, fuss prints `UNMET_SOMETIMES` and exits 1. Porcupine checks whether the recorded history was linearizable. `SOMETIMES` checks that the fault actually hit real traffic.\n\n## 3. A blackhole that resumes the same socket is a different network\n\nA clean connection reset (`ModeReset`) gives the target an immediate `EOF` / `ECONNRESET`, and most distributed systems recover from that pretty fast. `ModeBlackhole` is different. It keeps the TCP socket open, drops the payload bytes, and makes the peer hang until its read deadline. The sender\'s `Write` still returns, because the proxy already read the chunk.\n\nOur first `Heal` left that open socket alive and started forwarding bytes again. Real TCP does not do that. TCP retransmits dropped segments. It never silently deletes bytes 1 to 10,000 and then delivers byte 10,001 on the same stream. Resuming a blackholed socket cut the middle out of a length-prefixed Raft or HTTP/2 frame, so the receiver tried to parse mid-frame garbage as the next message.\n\n```mermaid\nsequenceDiagram\n    participant A as etcd Node 0\n    participant P as fuss Proxy (ModeBlackhole)\n    participant B as etcd Node 2\n\n    rect rgb(255, 240, 240)\n    Note over A,B: Broken Heal: Resuming a dirty socket\n    A->>P: Frame 1 + Frame 2 (TCP stream)\n    Note over P: Blackhole discards Frame 1 & half of Frame 2\n    Note over P: Heal() resumes forwarding on SAME socket\n    P->>B: Second half of Frame 2 + Frame 3 (spliced!)\n    B-->>B: panic: raft.(*raftLog).maybeAppend index out of range\n    end\n\n    rect rgb(235, 250, 240)\n    Note over A,B: Fixed Heal: Closing dirty sockets\n    A->>P: Frame 1 (discarded during blackhole#59; socket marked dirty)\n    Note over P: Heal() closes dirty socket\n    P--xA: Close\n    P--xB: Close\n    A->>P: Dial fresh TCP connection\n    P->>B: Clean Raft stream resumes\n    end\n```\n\nOn `etcd` v3.7.4 (seed 1), both `etcd-serializable.yaml` and `etcd-linearizable.yaml` came back `UNKNOWN` (`nodes_not_ready`). Node 2 exited with status 2, and `target.log` had this crash:\n\n```text\npanic: index, 54, is out of range [1] in raft.(*raftLog).maybeAppend (from handleAppendEntries)\n```\n\nThe fix tracks whether an active connection dropped any bytes while in `ModeBlackhole`. When `Heal` leaves `ModeBlackhole`, we close every dirty connection so recovery has to open a fresh TCP stream. Idle sockets that never dropped bytes stay open. `TestBlackholeHealClosesDirtyConn` enforces this.\n\nAfter that fix, seed 1 ran with zero panics. `etcd-serializable.yaml` came back `NONLINEARIZABLE` (etcd\'s documented stale serializable range) and `etcd-linearizable.yaml` came back `PASS`.\n\n## Try it\n\nFull setup is in [docs/quickstart.md](https://github.com/kriyanshii/fuss/blob/v0.2.2/docs/quickstart.md) ([`v0.2.2` release](https://github.com/kriyanshii/fuss/releases/tag/v0.2.2)):\n\n```bash\ngo install github.com/kriyanshii/fuss@v0.2.2\n```\n\nFrom a clone of the repo, with the example binaries built, run a scenario and check `summary.txt` and `porcupine.html` inside the saved failure bundle:\n\n```bash\nfuss -target-config=examples/rqlite/rqlite-stress.yaml -n=10 -seed=1 -save-failed-bundle ./\n```\n',Dp=`---
title: 2026, a year in review
date: 2026-12-31
tag: Life
description: Leaving SAC, watching movies for ₹62 in Chennai, building Serene, Recite and Fuss, and a little thank you to the friends who held my hand through it all.
---

So on Jan 5, I left SAC, ISRO, with a heavy heart, a lot of new ambitions and an equal amount of fear in my heart!

## January to March

I joined Cloudraft in January and worked on moving n8n workflows from Docker to Kubernetes. I left in March and took some time to get my health back on track.

Somewhere in between all of this, I was still making time for my one true love, open source. :)

I've been contributing to [Dagu](/blog/open-source-contributions) since 2024. We needed a queue for our satellite data processing workflows at SAC, which is how I ended up building one for Dagu. So you can imagine how close this project is to my heart.

In January, my first four PRs to [Ray](https://github.com/ray-project/ray/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged) got merged. In February, my [Helm chart for Dagu](https://github.com/dagucloud/dagu/pull/1613) got merged, followed by [a fix for how the scheduler handles retries](https://github.com/dagucloud/dagu/pull/1676). And then I got to see [my name in the Dagu v2.0 release notes](https://x.com/kriyanshii/status/2027704861593378901)!

On the very last day of March, I [got into YC Startup School India](https://x.com/kriyanshii/status/2038803810207072654).

## April to June

On April 9, I posted a [sneak peek](https://x.com/kriyanshii/status/2042300151726031234) of something I'd started building for myself. I wanted to paste a piece of text somewhere, look away from it and have someone listen to me recite it and point out where I went wrong.

A very small problem to have, which somehow turned into a whole product, [Recite](https://www.recite.online/).

![The first version of Recite, with a little pixel art tulip and a button to start practising](/images/2026/recite.jpg)

Later that month I [attended Startup School](https://x.com/kriyanshii/status/2045923623744221225), met some really cool folks and got some really cool goodies. By far the most useful of the lot was a year's subscription to Cursor, which has been my ride or die ever since.

<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem">
  <img src="/images/2026/yc.jpg" alt="The welcome stage at YC Startup School India" loading="lazy" width="900" height="1200">
  <img src="/images/2026/tote.jpg" alt="Holding up my YC tote outside the venue" loading="lazy" width="900" height="1200">
</div>

Right after Startup School, I shifted to Chennai for a month and a half. I was working with Matrix Business, a background verification company, on their self-serve platform. The idea was to let customers pick the checks they needed, buy a package and get the verifications started on their own.

By April 27, I was already [looking for folks to meet in Chennai](https://x.com/kriyanshii/status/2048660241735417932).

I had the time of my life in Chennai, staying with my best friend, cooking, cleaning on my own and, the best part of it all, watching movies at ridiculously cheap prices.

₹62 for a movie. Mind you, our cab fare to the theatre was more than that!

Oh, and I ate a lot of dosa this year. A *lot*.

<div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:0.75rem">
  <img src="/images/2026/chennai.jpg" alt="A tree-lined street in Chennai" loading="lazy" width="900" height="1200">
  <img src="/images/2026/dosa.jpg" alt="Making dosas at home in Chennai" loading="lazy" width="900" height="1200">
  <img src="/images/2026/dosa-and-chutneys.png" alt="A plate of dosas with three chutneys" loading="lazy" width="165" height="220" style="width:100%">
</div>

To my closest friends, thank you for making my stay in Chennai so beautiful. I miss living with you.

I had to move back home and continued working with the team remotely. Somewhere in between all of this, I was also spending a lot of time on Serene and Recite.

## July to September

Now, [Serene](https://sereneworkspace.xyz) goes a little further back. I started building it in June 2025 because I liked having a to-do list with a timer, and while I was at it, I wanted some good music to go with it.

I went back and looked at my commits. This is an actual commit message from September 2025.

> sounds working finally omg i love this so much

In April this year I worked on the timer, in June I added sticky notes, and by August I was spending an awful lot of time curating rooms and looking for just the right music to go with each of them.

![My Serene desk with a café in the background, a sticky note, a clock and the focus timer](/images/2026/serene.jpg)

I wrote and rewrote [blogs](https://sereneworkspace.xyz/blog) so people could find Serene on Google, added PostHog to understand what people were using, added a Pro subscription and integrated Razorpay. On August 19, I [launched Serene](https://x.com/kriyanshii/status/2089906446997868669).

And then came the part I knew very little about. How do I get people to use this thing?

I tried making reels and [launch videos](https://x.com/kriyanshii/status/2092509493481669023). I was also posting about Recite on Threads, and it was ridiculously difficult to talk about both products from the same account. So I prioritised Serene. I'm still trying to understand distribution from first principles.

So far, **70+ people from all over the world have used Serene**. I made myself a to-do list with some music and now there are people I've never met using it to get their work done. How cool is that?

One thing I'm particularly happy about from my time at Matrix is that I got to build and ship the self-serve platform from scratch. I worked on everything from signing customers up and taking payments to getting their verification reports back to them.

In August, I had to say goodbye to the team because I couldn't relocate to Chennai permanently. Things hadn't quite worked out the way I'd imagined, and honestly, it took me a while to make peace with that.

One thing I could count on, though, was finding my way back to Dagu. In August I worked on [letting people retry a failed step along with the steps that depended on it](https://github.com/dagucloud/dagu/pull/2582). That same month, my [first PR to Temporal Worker Controller](https://github.com/temporalio/temporal-worker-controller/pull/558) got merged, followed by [one to Argo Workflows](https://github.com/argoproj/argo-workflows/pull/16850) in September.

And on September 27, I got to stand on stage at [IndiaFOSS](https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc) and talk about the work I did at ISRO and how I ended up contributing to Dagu.

![Presenting Escaping Cron Hell at IndiaFOSS 2026](/images/2026/indiafoss.jpg)

[Escaping Cron Hell: Building and Contributing to Dagu](https://www.youtube.com/live/7ChxYYjlvpc?t=7487), in case you'd like to watch it.

## October to December

In October I went back to Recite and added [Tongue Twisters](https://x.com/kriyanshii/status/2112240686103941451), [Daily Recite](https://x.com/kriyanshii/status/2113185652598780207) and a way to challenge your friends. In November I added Recall, a daily memory puzzle. The very modest ambition here is to make the next Wordle or Globle. Still a work in progress, but people are finding it organically!

October was also when I contributed to [Temporal's Helm charts](https://github.com/temporalio/helm-charts/pull/976), [Grafana k6](https://github.com/grafana/k6/pull/6561) and the [Dragonfly Operator](https://github.com/dragonflydb/dragonfly-operator/pull/607).

Looking at this list, I can see how random some of these contributions seem. But going through issues in repos I was curious about was probably the most consistent thing I did all year. I'd go in looking for something I could help with and come out with a whole lot of questions.

One of them stayed with me. When people are shipping code this fast, how do you keep track of what a change in one part of the system does to the rest of it?

I picked a very small part of that problem to start with. Say I write something to a database and it tells me the write was successful. If I pull the plug right then and start it back up, will my data still be there? And if it isn't, how do I get the maintainer to see exactly what I saw?

That's how [Fuss](https://github.com/kriyanshii/fuss) came about. I started on October 19. My first guinea pig was, of course, Dagu. I [filed an issue](https://github.com/dagucloud/dagu/issues/3246) the very next day.

On October 30, [this tweet about my satellite work at ISRO](https://x.com/kriyanshii/status/2116203185597804869) went viral. Your girl wrote code to generate images from that satellite!

By November I was using Porcupine to check if there was any order in which the reads and writes could have happened that would explain the results I got back. I wanted to be able to hand someone a failing test they could replay. On November 27, I finally posted [“I built fuss”](https://x.com/kriyanshii/status/2126307691996049542).

In December I got PRs merged in [Hatchet](https://github.com/hatchet-dev/hatchet/pull/5627) and [Temporal Worker Controller](https://github.com/temporalio/temporal-worker-controller/pull/706). With [Dkron](https://github.com/dkron-io/dkron/issues/2131), I got to find the bug, report it and write the fix myself. [It got merged on December 27](https://github.com/dkron-io/dkron/pull/2132).

That brings me to [27 PRs merged this year](https://github.com/search?q=is%3Apr+author%3Akriyanshii+is%3Amerged+merged%3A2026-01-01..2026-12-31+-user%3Akriyanshii+-org%3Aplantmamalabs&type=pullrequests), 44 in all across the projects I've mentioned here. With Fuss, I've [reported 16 bugs across 14 projects](https://github.com/kriyanshii/fuss/blob/main/docs/trophy-case.md). Seven have been fixed so far.

I wrote about [the things I got wrong while testing](/blog/three-ways-chaos-tests-lie), [how t4 lost data](/blog/fuss-t4-data-loss-bug) and [what actually happened when I got a 200 OK and cut the power](/blog/go-fsync-data-loss).

One last thing I want to remember from December. On the 26th, I hosted [Visionboardit 2027](https://luma.com/9qfmjug6), a vision board meetup in Ahmedabad. Completely out of my comfort zone and by far [the most fun I've had organising an event](https://x.com/kriyanshii/status/2137103434440757365).

![Making vision boards together around a table in Ahmedabad](/images/2026/visionboardit.jpg)

## A small thank you

Sitting here on December 31, I can tell you the exact date a PR got merged. I couldn't tell you how many times I cried this year or how often I wondered what on earth I was doing with my life.

To my closest friends, thank you for holding my hand on the days I felt lost and lonely. And for the cooking, the cleaning and the ₹62 movies. I miss those ordinary days in Chennai so much.

I owe you so much of what I managed to do this year. All my little adventures this year were a tribute to you.

And thank you, Twitter, for giving my work visibility and me some friends for life. ❤️
`;var hl={exports:{}},Q={},Cu={},qe={};function Ip(e){return typeof e>"u"||e===null}function zy(e){return typeof e=="object"&&e!==null}function Hy(e){return Array.isArray(e)?e:Ip(e)?[]:[e]}function $y(e,n){var t,r,u,i;if(n)for(i=Object.keys(n),t=0,r=i.length;t<r;t+=1)u=i[t],e[u]=n[u];return e}function Uy(e,n){var t="",r;for(r=0;r<n;r+=1)t+=e;return t}function qy(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}qe.isNothing=Ip;qe.isObject=zy;qe.toArray=Hy;qe.repeat=Uy;qe.isNegativeZero=qy;qe.extend=$y;function cu(e,n){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=n,this.message=(this.reason||"(unknown reason)")+(this.mark?" "+this.mark.toString():""),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}cu.prototype=Object.create(Error.prototype);cu.prototype.constructor=cu;cu.prototype.toString=function(n){var t=this.name+": ";return t+=this.reason||"(unknown reason)",!n&&this.mark&&(t+=" "+this.mark.toString()),t};var Eu=cu,Vc=qe;function ml(e,n,t,r,u){this.name=e,this.buffer=n,this.position=t,this.line=r,this.column=u}ml.prototype.getSnippet=function(n,t){var r,u,i,o,a;if(!this.buffer)return null;for(n=n||4,t=t||75,r="",u=this.position;u>0&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(u-1))===-1;)if(u-=1,this.position-u>t/2-1){r=" ... ",u+=5;break}for(i="",o=this.position;o<this.buffer.length&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(o))===-1;)if(o+=1,o-this.position>t/2-1){i=" ... ",o-=5;break}return a=this.buffer.slice(u,o),Vc.repeat(" ",n)+r+a+i+`
`+Vc.repeat(" ",n+this.position-u+r.length)+"^"};ml.prototype.toString=function(n){var t,r="";return this.name&&(r+='in "'+this.name+'" '),r+="at line "+(this.line+1)+", column "+(this.column+1),n||(t=this.getSnippet(),t&&(r+=`:
`+t)),r};var Wy=ml,Qc=Eu,Gy=["kind","resolve","construct","instanceOf","predicate","represent","defaultStyle","styleAliases"],Vy=["scalar","sequence","mapping"];function Qy(e){var n={};return e!==null&&Object.keys(e).forEach(function(t){e[t].forEach(function(r){n[String(r)]=t})}),n}function Yy(e,n){if(n=n||{},Object.keys(n).forEach(function(t){if(Gy.indexOf(t)===-1)throw new Qc('Unknown option "'+t+'" is met in definition of "'+e+'" YAML type.')}),this.tag=e,this.kind=n.kind||null,this.resolve=n.resolve||function(){return!0},this.construct=n.construct||function(t){return t},this.instanceOf=n.instanceOf||null,this.predicate=n.predicate||null,this.represent=n.represent||null,this.defaultStyle=n.defaultStyle||null,this.styleAliases=Qy(n.styleAliases||null),Vy.indexOf(this.kind)===-1)throw new Qc('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var ae=Yy,Yc=qe,xi=Eu,Ky=ae;function ss(e,n,t){var r=[];return e.include.forEach(function(u){t=ss(u,n,t)}),e[n].forEach(function(u){t.forEach(function(i,o){i.tag===u.tag&&i.kind===u.kind&&r.push(o)}),t.push(u)}),t.filter(function(u,i){return r.indexOf(i)===-1})}function Jy(){var e={scalar:{},sequence:{},mapping:{},fallback:{}},n,t;function r(u){e[u.kind][u.tag]=e.fallback[u.tag]=u}for(n=0,t=arguments.length;n<t;n+=1)arguments[n].forEach(r);return e}function Ut(e){this.include=e.include||[],this.implicit=e.implicit||[],this.explicit=e.explicit||[],this.implicit.forEach(function(n){if(n.loadKind&&n.loadKind!=="scalar")throw new xi("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.")}),this.compiledImplicit=ss(this,"implicit",[]),this.compiledExplicit=ss(this,"explicit",[]),this.compiledTypeMap=Jy(this.compiledImplicit,this.compiledExplicit)}Ut.DEFAULT=null;Ut.create=function(){var n,t;switch(arguments.length){case 1:n=Ut.DEFAULT,t=arguments[0];break;case 2:n=arguments[0],t=arguments[1];break;default:throw new xi("Wrong number of arguments for Schema.create function")}if(n=Yc.toArray(n),t=Yc.toArray(t),!n.every(function(r){return r instanceof Ut}))throw new xi("Specified list of super schemas (or a single Schema object) contains a non-Schema object.");if(!t.every(function(r){return r instanceof Ky}))throw new xi("Specified list of YAML types (or a single Type object) contains a non-Type object.");return new Ut({include:n,explicit:t})};var yr=Ut,Zy=ae,Xy=new Zy("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),eb=ae,nb=new eb("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),tb=ae,rb=new tb("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),ub=yr,gl=new ub({explicit:[Xy,nb,rb]}),ib=ae;function ob(e){if(e===null)return!0;var n=e.length;return n===1&&e==="~"||n===4&&(e==="null"||e==="Null"||e==="NULL")}function ab(){return null}function sb(e){return e===null}var lb=new ib("tag:yaml.org,2002:null",{kind:"scalar",resolve:ob,construct:ab,predicate:sb,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"}},defaultStyle:"lowercase"}),cb=ae;function db(e){if(e===null)return!1;var n=e.length;return n===4&&(e==="true"||e==="True"||e==="TRUE")||n===5&&(e==="false"||e==="False"||e==="FALSE")}function fb(e){return e==="true"||e==="True"||e==="TRUE"}function pb(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var hb=new cb("tag:yaml.org,2002:bool",{kind:"scalar",resolve:db,construct:fb,predicate:pb,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"}),mb=qe,gb=ae;function yb(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function bb(e){return 48<=e&&e<=55}function xb(e){return 48<=e&&e<=57}function vb(e){if(e===null)return!1;var n=e.length,t=0,r=!1,u;if(!n)return!1;if(u=e[t],(u==="-"||u==="+")&&(u=e[++t]),u==="0"){if(t+1===n)return!0;if(u=e[++t],u==="b"){for(t++;t<n;t++)if(u=e[t],u!=="_"){if(u!=="0"&&u!=="1")return!1;r=!0}return r&&u!=="_"}if(u==="x"){for(t++;t<n;t++)if(u=e[t],u!=="_"){if(!yb(e.charCodeAt(t)))return!1;r=!0}return r&&u!=="_"}for(;t<n;t++)if(u=e[t],u!=="_"){if(!bb(e.charCodeAt(t)))return!1;r=!0}return r&&u!=="_"}if(u==="_")return!1;for(;t<n;t++)if(u=e[t],u!=="_"){if(u===":")break;if(!xb(e.charCodeAt(t)))return!1;r=!0}return!r||u==="_"?!1:u!==":"?!0:/^(:[0-5]?[0-9])+$/.test(e.slice(t))}function kb(e){var n=e,t=1,r,u,i=[];return n.indexOf("_")!==-1&&(n=n.replace(/_/g,"")),r=n[0],(r==="-"||r==="+")&&(r==="-"&&(t=-1),n=n.slice(1),r=n[0]),n==="0"?0:r==="0"?n[1]==="b"?t*parseInt(n.slice(2),2):n[1]==="x"?t*parseInt(n,16):t*parseInt(n,8):n.indexOf(":")!==-1?(n.split(":").forEach(function(o){i.unshift(parseInt(o,10))}),n=0,u=1,i.forEach(function(o){n+=o*u,u*=60}),t*n):t*parseInt(n,10)}function wb(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!mb.isNegativeZero(e)}var _b=new gb("tag:yaml.org,2002:int",{kind:"scalar",resolve:vb,construct:kb,predicate:wb,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0"+e.toString(8):"-0"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Tp=qe,Sb=ae,Cb=new RegExp("^(?:[-+]?(?:0|[1-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Eb(e){return!(e===null||!Cb.test(e)||e[e.length-1]==="_")}function Ab(e){var n,t,r,u;return n=e.replace(/_/g,"").toLowerCase(),t=n[0]==="-"?-1:1,u=[],"+-".indexOf(n[0])>=0&&(n=n.slice(1)),n===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:n===".nan"?NaN:n.indexOf(":")>=0?(n.split(":").forEach(function(i){u.unshift(parseFloat(i,10))}),n=0,r=1,u.forEach(function(i){n+=i*r,r*=60}),t*n):t*parseFloat(n,10)}var Db=/^[-+]?[0-9]+e/;function Ib(e,n){var t;if(isNaN(e))switch(n){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(n){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(n){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Tp.isNegativeZero(e))return"-0.0";return t=e.toString(10),Db.test(t)?t.replace("e",".e"):t}function Tb(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||Tp.isNegativeZero(e))}var Fb=new Sb("tag:yaml.org,2002:float",{kind:"scalar",resolve:Eb,construct:Ab,predicate:Tb,represent:Ib,defaultStyle:"lowercase"}),Pb=yr,Fp=new Pb({include:[gl],implicit:[lb,hb,_b,Fb]}),Rb=yr,Pp=new Rb({include:[Fp]}),Nb=ae,Rp=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Np=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Lb(e){return e===null?!1:Rp.exec(e)!==null||Np.exec(e)!==null}function jb(e){var n,t,r,u,i,o,a,s=0,l=null,c,d,p;if(n=Rp.exec(e),n===null&&(n=Np.exec(e)),n===null)throw new Error("Date resolve error");if(t=+n[1],r=+n[2]-1,u=+n[3],!n[4])return new Date(Date.UTC(t,r,u));if(i=+n[4],o=+n[5],a=+n[6],n[7]){for(s=n[7].slice(0,3);s.length<3;)s+="0";s=+s}return n[9]&&(c=+n[10],d=+(n[11]||0),l=(c*60+d)*6e4,n[9]==="-"&&(l=-l)),p=new Date(Date.UTC(t,r,u,i,o,a,s)),l&&p.setTime(p.getTime()-l),p}function Ob(e){return e.toISOString()}var Mb=new Nb("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Lb,construct:jb,instanceOf:Date,represent:Ob}),Bb=ae;function zb(e){return e==="<<"||e===null}var Hb=new Bb("tag:yaml.org,2002:merge",{kind:"scalar",resolve:zb});function Lp(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var mt;try{var $b=Lp;mt=$b("buffer").Buffer}catch{}var Ub=ae,yl=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function qb(e){if(e===null)return!1;var n,t,r=0,u=e.length,i=yl;for(t=0;t<u;t++)if(n=i.indexOf(e.charAt(t)),!(n>64)){if(n<0)return!1;r+=6}return r%8===0}function Wb(e){var n,t,r=e.replace(/[\r\n=]/g,""),u=r.length,i=yl,o=0,a=[];for(n=0;n<u;n++)n%4===0&&n&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|i.indexOf(r.charAt(n));return t=u%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),mt?mt.from?mt.from(a):new mt(a):a}function Gb(e){var n="",t=0,r,u,i=e.length,o=yl;for(r=0;r<i;r++)r%3===0&&r&&(n+=o[t>>18&63],n+=o[t>>12&63],n+=o[t>>6&63],n+=o[t&63]),t=(t<<8)+e[r];return u=i%3,u===0?(n+=o[t>>18&63],n+=o[t>>12&63],n+=o[t>>6&63],n+=o[t&63]):u===2?(n+=o[t>>10&63],n+=o[t>>4&63],n+=o[t<<2&63],n+=o[64]):u===1&&(n+=o[t>>2&63],n+=o[t<<4&63],n+=o[64],n+=o[64]),n}function Vb(e){return mt&&mt.isBuffer(e)}var Qb=new Ub("tag:yaml.org,2002:binary",{kind:"scalar",resolve:qb,construct:Wb,predicate:Vb,represent:Gb}),Yb=ae,Kb=Object.prototype.hasOwnProperty,Jb=Object.prototype.toString;function Zb(e){if(e===null)return!0;var n=[],t,r,u,i,o,a=e;for(t=0,r=a.length;t<r;t+=1){if(u=a[t],o=!1,Jb.call(u)!=="[object Object]")return!1;for(i in u)if(Kb.call(u,i))if(!o)o=!0;else return!1;if(!o)return!1;if(n.indexOf(i)===-1)n.push(i);else return!1}return!0}function Xb(e){return e!==null?e:[]}var e3=new Yb("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Zb,construct:Xb}),n3=ae,t3=Object.prototype.toString;function r3(e){if(e===null)return!0;var n,t,r,u,i,o=e;for(i=new Array(o.length),n=0,t=o.length;n<t;n+=1){if(r=o[n],t3.call(r)!=="[object Object]"||(u=Object.keys(r),u.length!==1))return!1;i[n]=[u[0],r[u[0]]]}return!0}function u3(e){if(e===null)return[];var n,t,r,u,i,o=e;for(i=new Array(o.length),n=0,t=o.length;n<t;n+=1)r=o[n],u=Object.keys(r),i[n]=[u[0],r[u[0]]];return i}var i3=new n3("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:r3,construct:u3}),o3=ae,a3=Object.prototype.hasOwnProperty;function s3(e){if(e===null)return!0;var n,t=e;for(n in t)if(a3.call(t,n)&&t[n]!==null)return!1;return!0}function l3(e){return e!==null?e:{}}var c3=new o3("tag:yaml.org,2002:set",{kind:"mapping",resolve:s3,construct:l3}),d3=yr,Au=new d3({include:[Pp],implicit:[Mb,Hb],explicit:[Qb,e3,i3,c3]}),f3=ae;function p3(){return!0}function h3(){}function m3(){return""}function g3(e){return typeof e>"u"}var y3=new f3("tag:yaml.org,2002:js/undefined",{kind:"scalar",resolve:p3,construct:h3,predicate:g3,represent:m3}),b3=ae;function x3(e){if(e===null||e.length===0)return!1;var n=e,t=/\/([gim]*)$/.exec(e),r="";return!(n[0]==="/"&&(t&&(r=t[1]),r.length>3||n[n.length-r.length-1]!=="/"))}function v3(e){var n=e,t=/\/([gim]*)$/.exec(e),r="";return n[0]==="/"&&(t&&(r=t[1]),n=n.slice(1,n.length-r.length-1)),new RegExp(n,r)}function k3(e){var n="/"+e.source+"/";return e.global&&(n+="g"),e.multiline&&(n+="m"),e.ignoreCase&&(n+="i"),n}function w3(e){return Object.prototype.toString.call(e)==="[object RegExp]"}var _3=new b3("tag:yaml.org,2002:js/regexp",{kind:"scalar",resolve:x3,construct:v3,predicate:w3,represent:k3}),Vi;try{var S3=Lp;Vi=S3("esprima")}catch{typeof window<"u"&&(Vi=window.esprima)}var C3=ae;function E3(e){if(e===null)return!1;try{var n="("+e+")",t=Vi.parse(n,{range:!0});return!(t.type!=="Program"||t.body.length!==1||t.body[0].type!=="ExpressionStatement"||t.body[0].expression.type!=="ArrowFunctionExpression"&&t.body[0].expression.type!=="FunctionExpression")}catch{return!1}}function A3(e){var n="("+e+")",t=Vi.parse(n,{range:!0}),r=[],u;if(t.type!=="Program"||t.body.length!==1||t.body[0].type!=="ExpressionStatement"||t.body[0].expression.type!=="ArrowFunctionExpression"&&t.body[0].expression.type!=="FunctionExpression")throw new Error("Failed to resolve function");return t.body[0].expression.params.forEach(function(i){r.push(i.name)}),u=t.body[0].expression.body.range,t.body[0].expression.body.type==="BlockStatement"?new Function(r,n.slice(u[0]+1,u[1]-1)):new Function(r,"return "+n.slice(u[0],u[1]))}function D3(e){return e.toString()}function I3(e){return Object.prototype.toString.call(e)==="[object Function]"}var T3=new C3("tag:yaml.org,2002:js/function",{kind:"scalar",resolve:E3,construct:A3,predicate:I3,represent:D3}),Kc=yr,xo=Kc.DEFAULT=new Kc({include:[Au],explicit:[y3,_3,T3]}),kn=qe,jp=Eu,F3=Wy,Op=Au,P3=xo,nt=Object.prototype.hasOwnProperty,Qi=1,Mp=2,Bp=3,Yi=4,ua=1,R3=2,Jc=3,N3=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,L3=/[\x85\u2028\u2029]/,j3=/[,\[\]\{\}]/,zp=/^(?:!|!!|![a-z\-]+!)$/i,Hp=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Zc(e){return Object.prototype.toString.call(e)}function ln(e){return e===10||e===13}function bt(e){return e===9||e===32}function _e(e){return e===9||e===32||e===10||e===13}function qt(e){return e===44||e===91||e===93||e===123||e===125}function O3(e){var n;return 48<=e&&e<=57?e-48:(n=e|32,97<=n&&n<=102?n-97+10:-1)}function M3(e){return e===120?2:e===117?4:e===85?8:0}function B3(e){return 48<=e&&e<=57?e-48:-1}function Xc(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"":e===95?" ":e===76?"\u2028":e===80?"\u2029":""}function z3(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}var $p=new Array(256),Up=new Array(256);for(var It=0;It<256;It++)$p[It]=Xc(It)?1:0,Up[It]=Xc(It);function H3(e,n){this.input=e,this.filename=n.filename||null,this.schema=n.schema||P3,this.onWarning=n.onWarning||null,this.legacy=n.legacy||!1,this.json=n.json||!1,this.listener=n.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.documents=[]}function qp(e,n){return new jp(n,new F3(e.filename,e.input,e.position,e.line,e.position-e.lineStart))}function T(e,n){throw qp(e,n)}function Ki(e,n){e.onWarning&&e.onWarning.call(null,qp(e,n))}var ed={YAML:function(n,t,r){var u,i,o;n.version!==null&&T(n,"duplication of %YAML directive"),r.length!==1&&T(n,"YAML directive accepts exactly one argument"),u=/^([0-9]+)\.([0-9]+)$/.exec(r[0]),u===null&&T(n,"ill-formed argument of the YAML directive"),i=parseInt(u[1],10),o=parseInt(u[2],10),i!==1&&T(n,"unacceptable YAML version of the document"),n.version=r[0],n.checkLineBreaks=o<2,o!==1&&o!==2&&Ki(n,"unsupported YAML version of the document")},TAG:function(n,t,r){var u,i;r.length!==2&&T(n,"TAG directive accepts exactly two arguments"),u=r[0],i=r[1],zp.test(u)||T(n,"ill-formed tag handle (first argument) of the TAG directive"),nt.call(n.tagMap,u)&&T(n,'there is a previously declared suffix for "'+u+'" tag handle'),Hp.test(i)||T(n,"ill-formed tag prefix (second argument) of the TAG directive"),n.tagMap[u]=i}};function Jn(e,n,t,r){var u,i,o,a;if(n<t){if(a=e.input.slice(n,t),r)for(u=0,i=a.length;u<i;u+=1)o=a.charCodeAt(u),o===9||32<=o&&o<=1114111||T(e,"expected valid JSON character");else N3.test(a)&&T(e,"the stream contains non-printable characters");e.result+=a}}function nd(e,n,t,r){var u,i,o,a;for(kn.isObject(t)||T(e,"cannot merge mappings; the provided source object is unacceptable"),u=Object.keys(t),o=0,a=u.length;o<a;o+=1)i=u[o],nt.call(n,i)||(n[i]=t[i],r[i]=!0)}function Wt(e,n,t,r,u,i,o,a){var s,l;if(Array.isArray(u))for(u=Array.prototype.slice.call(u),s=0,l=u.length;s<l;s+=1)Array.isArray(u[s])&&T(e,"nested arrays are not supported inside keys"),typeof u=="object"&&Zc(u[s])==="[object Object]"&&(u[s]="[object Object]");if(typeof u=="object"&&Zc(u)==="[object Object]"&&(u="[object Object]"),u=String(u),n===null&&(n={}),r==="tag:yaml.org,2002:merge")if(Array.isArray(i))for(s=0,l=i.length;s<l;s+=1)nd(e,n,i[s],t);else nd(e,n,i,t);else!e.json&&!nt.call(t,u)&&nt.call(n,u)&&(e.line=o||e.line,e.position=a||e.position,T(e,"duplicated mapping key")),n[u]=i,delete t[u];return n}function bl(e){var n;n=e.input.charCodeAt(e.position),n===10?e.position++:n===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):T(e,"a line break is expected"),e.line+=1,e.lineStart=e.position}function Z(e,n,t){for(var r=0,u=e.input.charCodeAt(e.position);u!==0;){for(;bt(u);)u=e.input.charCodeAt(++e.position);if(n&&u===35)do u=e.input.charCodeAt(++e.position);while(u!==10&&u!==13&&u!==0);if(ln(u))for(bl(e),u=e.input.charCodeAt(e.position),r++,e.lineIndent=0;u===32;)e.lineIndent++,u=e.input.charCodeAt(++e.position);else break}return t!==-1&&r!==0&&e.lineIndent<t&&Ki(e,"deficient indentation"),r}function vo(e){var n=e.position,t;return t=e.input.charCodeAt(n),!!((t===45||t===46)&&t===e.input.charCodeAt(n+1)&&t===e.input.charCodeAt(n+2)&&(n+=3,t=e.input.charCodeAt(n),t===0||_e(t)))}function xl(e,n){n===1?e.result+=" ":n>1&&(e.result+=kn.repeat(`
`,n-1))}function $3(e,n,t){var r,u,i,o,a,s,l,c,d=e.kind,p=e.result,m;if(m=e.input.charCodeAt(e.position),_e(m)||qt(m)||m===35||m===38||m===42||m===33||m===124||m===62||m===39||m===34||m===37||m===64||m===96||(m===63||m===45)&&(u=e.input.charCodeAt(e.position+1),_e(u)||t&&qt(u)))return!1;for(e.kind="scalar",e.result="",i=o=e.position,a=!1;m!==0;){if(m===58){if(u=e.input.charCodeAt(e.position+1),_e(u)||t&&qt(u))break}else if(m===35){if(r=e.input.charCodeAt(e.position-1),_e(r))break}else{if(e.position===e.lineStart&&vo(e)||t&&qt(m))break;if(ln(m))if(s=e.line,l=e.lineStart,c=e.lineIndent,Z(e,!1,-1),e.lineIndent>=n){a=!0,m=e.input.charCodeAt(e.position);continue}else{e.position=o,e.line=s,e.lineStart=l,e.lineIndent=c;break}}a&&(Jn(e,i,o,!1),xl(e,e.line-s),i=o=e.position,a=!1),bt(m)||(o=e.position+1),m=e.input.charCodeAt(++e.position)}return Jn(e,i,o,!1),e.result?!0:(e.kind=d,e.result=p,!1)}function U3(e,n){var t,r,u;if(t=e.input.charCodeAt(e.position),t!==39)return!1;for(e.kind="scalar",e.result="",e.position++,r=u=e.position;(t=e.input.charCodeAt(e.position))!==0;)if(t===39)if(Jn(e,r,e.position,!0),t=e.input.charCodeAt(++e.position),t===39)r=e.position,e.position++,u=e.position;else return!0;else ln(t)?(Jn(e,r,u,!0),xl(e,Z(e,!1,n)),r=u=e.position):e.position===e.lineStart&&vo(e)?T(e,"unexpected end of the document within a single quoted scalar"):(e.position++,u=e.position);T(e,"unexpected end of the stream within a single quoted scalar")}function q3(e,n){var t,r,u,i,o,a;if(a=e.input.charCodeAt(e.position),a!==34)return!1;for(e.kind="scalar",e.result="",e.position++,t=r=e.position;(a=e.input.charCodeAt(e.position))!==0;){if(a===34)return Jn(e,t,e.position,!0),e.position++,!0;if(a===92){if(Jn(e,t,e.position,!0),a=e.input.charCodeAt(++e.position),ln(a))Z(e,!1,n);else if(a<256&&$p[a])e.result+=Up[a],e.position++;else if((o=M3(a))>0){for(u=o,i=0;u>0;u--)a=e.input.charCodeAt(++e.position),(o=O3(a))>=0?i=(i<<4)+o:T(e,"expected hexadecimal character");e.result+=z3(i),e.position++}else T(e,"unknown escape sequence");t=r=e.position}else ln(a)?(Jn(e,t,r,!0),xl(e,Z(e,!1,n)),t=r=e.position):e.position===e.lineStart&&vo(e)?T(e,"unexpected end of the document within a double quoted scalar"):(e.position++,r=e.position)}T(e,"unexpected end of the stream within a double quoted scalar")}function W3(e,n){var t=!0,r,u=e.tag,i,o=e.anchor,a,s,l,c,d,p={},m,b,x,v;if(v=e.input.charCodeAt(e.position),v===91)s=93,d=!1,i=[];else if(v===123)s=125,d=!0,i={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=i),v=e.input.charCodeAt(++e.position);v!==0;){if(Z(e,!0,n),v=e.input.charCodeAt(e.position),v===s)return e.position++,e.tag=u,e.anchor=o,e.kind=d?"mapping":"sequence",e.result=i,!0;t||T(e,"missed comma between flow collection entries"),b=m=x=null,l=c=!1,v===63&&(a=e.input.charCodeAt(e.position+1),_e(a)&&(l=c=!0,e.position++,Z(e,!0,n))),r=e.line,sr(e,n,Qi,!1,!0),b=e.tag,m=e.result,Z(e,!0,n),v=e.input.charCodeAt(e.position),(c||e.line===r)&&v===58&&(l=!0,v=e.input.charCodeAt(++e.position),Z(e,!0,n),sr(e,n,Qi,!1,!0),x=e.result),d?Wt(e,i,p,b,m,x):l?i.push(Wt(e,null,p,b,m,x)):i.push(m),Z(e,!0,n),v=e.input.charCodeAt(e.position),v===44?(t=!0,v=e.input.charCodeAt(++e.position)):t=!1}T(e,"unexpected end of the stream within a flow collection")}function G3(e,n){var t,r,u=ua,i=!1,o=!1,a=n,s=0,l=!1,c,d;if(d=e.input.charCodeAt(e.position),d===124)r=!1;else if(d===62)r=!0;else return!1;for(e.kind="scalar",e.result="";d!==0;)if(d=e.input.charCodeAt(++e.position),d===43||d===45)ua===u?u=d===43?Jc:R3:T(e,"repeat of a chomping mode identifier");else if((c=B3(d))>=0)c===0?T(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?T(e,"repeat of an indentation width identifier"):(a=n+c-1,o=!0);else break;if(bt(d)){do d=e.input.charCodeAt(++e.position);while(bt(d));if(d===35)do d=e.input.charCodeAt(++e.position);while(!ln(d)&&d!==0)}for(;d!==0;){for(bl(e),e.lineIndent=0,d=e.input.charCodeAt(e.position);(!o||e.lineIndent<a)&&d===32;)e.lineIndent++,d=e.input.charCodeAt(++e.position);if(!o&&e.lineIndent>a&&(a=e.lineIndent),ln(d)){s++;continue}if(e.lineIndent<a){u===Jc?e.result+=kn.repeat(`
`,i?1+s:s):u===ua&&i&&(e.result+=`
`);break}for(r?bt(d)?(l=!0,e.result+=kn.repeat(`
`,i?1+s:s)):l?(l=!1,e.result+=kn.repeat(`
`,s+1)):s===0?i&&(e.result+=" "):e.result+=kn.repeat(`
`,s):e.result+=kn.repeat(`
`,i?1+s:s),i=!0,o=!0,s=0,t=e.position;!ln(d)&&d!==0;)d=e.input.charCodeAt(++e.position);Jn(e,t,e.position,!1)}return!0}function td(e,n){var t,r=e.tag,u=e.anchor,i=[],o,a=!1,s;for(e.anchor!==null&&(e.anchorMap[e.anchor]=i),s=e.input.charCodeAt(e.position);s!==0&&!(s!==45||(o=e.input.charCodeAt(e.position+1),!_e(o)));){if(a=!0,e.position++,Z(e,!0,-1)&&e.lineIndent<=n){i.push(null),s=e.input.charCodeAt(e.position);continue}if(t=e.line,sr(e,n,Bp,!1,!0),i.push(e.result),Z(e,!0,-1),s=e.input.charCodeAt(e.position),(e.line===t||e.lineIndent>n)&&s!==0)T(e,"bad indentation of a sequence entry");else if(e.lineIndent<n)break}return a?(e.tag=r,e.anchor=u,e.kind="sequence",e.result=i,!0):!1}function V3(e,n,t){var r,u,i,o,a=e.tag,s=e.anchor,l={},c={},d=null,p=null,m=null,b=!1,x=!1,v;for(e.anchor!==null&&(e.anchorMap[e.anchor]=l),v=e.input.charCodeAt(e.position);v!==0;){if(r=e.input.charCodeAt(e.position+1),i=e.line,o=e.position,(v===63||v===58)&&_e(r))v===63?(b&&(Wt(e,l,c,d,p,null),d=p=m=null),x=!0,b=!0,u=!0):b?(b=!1,u=!0):T(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,v=r;else if(sr(e,t,Mp,!1,!0))if(e.line===i){for(v=e.input.charCodeAt(e.position);bt(v);)v=e.input.charCodeAt(++e.position);if(v===58)v=e.input.charCodeAt(++e.position),_e(v)||T(e,"a whitespace character is expected after the key-value separator within a block mapping"),b&&(Wt(e,l,c,d,p,null),d=p=m=null),x=!0,b=!1,u=!1,d=e.tag,p=e.result;else if(x)T(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=a,e.anchor=s,!0}else if(x)T(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=a,e.anchor=s,!0;else break;if((e.line===i||e.lineIndent>n)&&(sr(e,n,Yi,!0,u)&&(b?p=e.result:m=e.result),b||(Wt(e,l,c,d,p,m,i,o),d=p=m=null),Z(e,!0,-1),v=e.input.charCodeAt(e.position)),e.lineIndent>n&&v!==0)T(e,"bad indentation of a mapping entry");else if(e.lineIndent<n)break}return b&&Wt(e,l,c,d,p,null),x&&(e.tag=a,e.anchor=s,e.kind="mapping",e.result=l),x}function Q3(e){var n,t=!1,r=!1,u,i,o;if(o=e.input.charCodeAt(e.position),o!==33)return!1;if(e.tag!==null&&T(e,"duplication of a tag property"),o=e.input.charCodeAt(++e.position),o===60?(t=!0,o=e.input.charCodeAt(++e.position)):o===33?(r=!0,u="!!",o=e.input.charCodeAt(++e.position)):u="!",n=e.position,t){do o=e.input.charCodeAt(++e.position);while(o!==0&&o!==62);e.position<e.length?(i=e.input.slice(n,e.position),o=e.input.charCodeAt(++e.position)):T(e,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!_e(o);)o===33&&(r?T(e,"tag suffix cannot contain exclamation marks"):(u=e.input.slice(n-1,e.position+1),zp.test(u)||T(e,"named tag handle cannot contain such characters"),r=!0,n=e.position+1)),o=e.input.charCodeAt(++e.position);i=e.input.slice(n,e.position),j3.test(i)&&T(e,"tag suffix cannot contain flow indicator characters")}return i&&!Hp.test(i)&&T(e,"tag name cannot contain such characters: "+i),t?e.tag=i:nt.call(e.tagMap,u)?e.tag=e.tagMap[u]+i:u==="!"?e.tag="!"+i:u==="!!"?e.tag="tag:yaml.org,2002:"+i:T(e,'undeclared tag handle "'+u+'"'),!0}function Y3(e){var n,t;if(t=e.input.charCodeAt(e.position),t!==38)return!1;for(e.anchor!==null&&T(e,"duplication of an anchor property"),t=e.input.charCodeAt(++e.position),n=e.position;t!==0&&!_e(t)&&!qt(t);)t=e.input.charCodeAt(++e.position);return e.position===n&&T(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(n,e.position),!0}function K3(e){var n,t,r;if(r=e.input.charCodeAt(e.position),r!==42)return!1;for(r=e.input.charCodeAt(++e.position),n=e.position;r!==0&&!_e(r)&&!qt(r);)r=e.input.charCodeAt(++e.position);return e.position===n&&T(e,"name of an alias node must contain at least one character"),t=e.input.slice(n,e.position),nt.call(e.anchorMap,t)||T(e,'unidentified alias "'+t+'"'),e.result=e.anchorMap[t],Z(e,!0,-1),!0}function sr(e,n,t,r,u){var i,o,a,s=1,l=!1,c=!1,d,p,m,b,x;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,i=o=a=Yi===t||Bp===t,r&&Z(e,!0,-1)&&(l=!0,e.lineIndent>n?s=1:e.lineIndent===n?s=0:e.lineIndent<n&&(s=-1)),s===1)for(;Q3(e)||Y3(e);)Z(e,!0,-1)?(l=!0,a=i,e.lineIndent>n?s=1:e.lineIndent===n?s=0:e.lineIndent<n&&(s=-1)):a=!1;if(a&&(a=l||u),(s===1||Yi===t)&&(Qi===t||Mp===t?b=n:b=n+1,x=e.position-e.lineStart,s===1?a&&(td(e,x)||V3(e,x,b))||W3(e,b)?c=!0:(o&&G3(e,b)||U3(e,b)||q3(e,b)?c=!0:K3(e)?(c=!0,(e.tag!==null||e.anchor!==null)&&T(e,"alias node should not have any properties")):$3(e,b,Qi===t)&&(c=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):s===0&&(c=a&&td(e,x))),e.tag!==null&&e.tag!=="!")if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&T(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),d=0,p=e.implicitTypes.length;d<p;d+=1)if(m=e.implicitTypes[d],m.resolve(e.result)){e.result=m.construct(e.result),e.tag=m.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else nt.call(e.typeMap[e.kind||"fallback"],e.tag)?(m=e.typeMap[e.kind||"fallback"][e.tag],e.result!==null&&m.kind!==e.kind&&T(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+m.kind+'", not "'+e.kind+'"'),m.resolve(e.result)?(e.result=m.construct(e.result),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):T(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")):T(e,"unknown tag !<"+e.tag+">");return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||c}function J3(e){var n=e.position,t,r,u,i=!1,o;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap={},e.anchorMap={};(o=e.input.charCodeAt(e.position))!==0&&(Z(e,!0,-1),o=e.input.charCodeAt(e.position),!(e.lineIndent>0||o!==37));){for(i=!0,o=e.input.charCodeAt(++e.position),t=e.position;o!==0&&!_e(o);)o=e.input.charCodeAt(++e.position);for(r=e.input.slice(t,e.position),u=[],r.length<1&&T(e,"directive name must not be less than one character in length");o!==0;){for(;bt(o);)o=e.input.charCodeAt(++e.position);if(o===35){do o=e.input.charCodeAt(++e.position);while(o!==0&&!ln(o));break}if(ln(o))break;for(t=e.position;o!==0&&!_e(o);)o=e.input.charCodeAt(++e.position);u.push(e.input.slice(t,e.position))}o!==0&&bl(e),nt.call(ed,r)?ed[r](e,r,u):Ki(e,'unknown document directive "'+r+'"')}if(Z(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,Z(e,!0,-1)):i&&T(e,"directives end mark is expected"),sr(e,e.lineIndent-1,Yi,!1,!0),Z(e,!0,-1),e.checkLineBreaks&&L3.test(e.input.slice(n,e.position))&&Ki(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&vo(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,Z(e,!0,-1));return}if(e.position<e.length-1)T(e,"end of the stream or a document separator is expected");else return}function Wp(e,n){e=String(e),n=n||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var t=new H3(e,n),r=e.indexOf("\0");for(r!==-1&&(t.position=r,T(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)J3(t);return t.documents}function Gp(e,n,t){n!==null&&typeof n=="object"&&typeof t>"u"&&(t=n,n=null);var r=Wp(e,t);if(typeof n!="function")return r;for(var u=0,i=r.length;u<i;u+=1)n(r[u])}function Vp(e,n){var t=Wp(e,n);if(t.length!==0){if(t.length===1)return t[0];throw new jp("expected a single document in the stream, but found more")}}function Z3(e,n,t){return typeof n=="object"&&n!==null&&typeof t>"u"&&(t=n,n=null),Gp(e,n,kn.extend({schema:Op},t))}function X3(e,n){return Vp(e,kn.extend({schema:Op},n))}Cu.loadAll=Gp;Cu.load=Vp;Cu.safeLoadAll=Z3;Cu.safeLoad=X3;var vl={},Du=qe,Iu=Eu,ex=xo,nx=Au,Qp=Object.prototype.toString,Yp=Object.prototype.hasOwnProperty,tx=9,du=10,rx=13,ux=32,ix=33,ox=34,Kp=35,ax=37,sx=38,lx=39,cx=42,Jp=44,dx=45,Zp=58,fx=61,px=62,hx=63,mx=64,Xp=91,eh=93,gx=96,nh=123,yx=124,th=125,me={};me[0]="\\0";me[7]="\\a";me[8]="\\b";me[9]="\\t";me[10]="\\n";me[11]="\\v";me[12]="\\f";me[13]="\\r";me[27]="\\e";me[34]='\\"';me[92]="\\\\";me[133]="\\N";me[160]="\\_";me[8232]="\\L";me[8233]="\\P";var bx=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"];function xx(e,n){var t,r,u,i,o,a,s;if(n===null)return{};for(t={},r=Object.keys(n),u=0,i=r.length;u<i;u+=1)o=r[u],a=String(n[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),s=e.compiledTypeMap.fallback[o],s&&Yp.call(s.styleAliases,a)&&(a=s.styleAliases[a]),t[o]=a;return t}function rd(e){var n,t,r;if(n=e.toString(16).toUpperCase(),e<=255)t="x",r=2;else if(e<=65535)t="u",r=4;else if(e<=4294967295)t="U",r=8;else throw new Iu("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Du.repeat("0",r-n.length)+n}function vx(e){this.schema=e.schema||ex,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=Du.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=xx(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function ud(e,n){for(var t=Du.repeat(" ",n),r=0,u=-1,i="",o,a=e.length;r<a;)u=e.indexOf(`
`,r),u===-1?(o=e.slice(r),r=a):(o=e.slice(r,u+1),r=u+1),o.length&&o!==`
`&&(i+=t),i+=o;return i}function ls(e,n){return`
`+Du.repeat(" ",e.indent*n)}function kx(e,n){var t,r,u;for(t=0,r=e.implicitTypes.length;t<r;t+=1)if(u=e.implicitTypes[t],u.resolve(n))return!0;return!1}function kl(e){return e===ux||e===tx}function lr(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==65279||65536<=e&&e<=1114111}function wx(e){return lr(e)&&!kl(e)&&e!==65279&&e!==rx&&e!==du}function id(e,n){return lr(e)&&e!==65279&&e!==Jp&&e!==Xp&&e!==eh&&e!==nh&&e!==th&&e!==Zp&&(e!==Kp||n&&wx(n))}function _x(e){return lr(e)&&e!==65279&&!kl(e)&&e!==dx&&e!==hx&&e!==Zp&&e!==Jp&&e!==Xp&&e!==eh&&e!==nh&&e!==th&&e!==Kp&&e!==sx&&e!==cx&&e!==ix&&e!==yx&&e!==fx&&e!==px&&e!==lx&&e!==ox&&e!==ax&&e!==mx&&e!==gx}function rh(e){var n=/^\n* /;return n.test(e)}var uh=1,ih=2,oh=3,ah=4,vi=5;function Sx(e,n,t,r,u){var i,o,a,s=!1,l=!1,c=r!==-1,d=-1,p=_x(e.charCodeAt(0))&&!kl(e.charCodeAt(e.length-1));if(n)for(i=0;i<e.length;i++){if(o=e.charCodeAt(i),!lr(o))return vi;a=i>0?e.charCodeAt(i-1):null,p=p&&id(o,a)}else{for(i=0;i<e.length;i++){if(o=e.charCodeAt(i),o===du)s=!0,c&&(l=l||i-d-1>r&&e[d+1]!==" ",d=i);else if(!lr(o))return vi;a=i>0?e.charCodeAt(i-1):null,p=p&&id(o,a)}l=l||c&&i-d-1>r&&e[d+1]!==" "}return!s&&!l?p&&!u(e)?uh:ih:t>9&&rh(e)?vi:l?ah:oh}function Cx(e,n,t,r){e.dump=function(){if(n.length===0)return"''";if(!e.noCompatMode&&bx.indexOf(n)!==-1)return"'"+n+"'";var u=e.indent*Math.max(1,t),i=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-u),o=r||e.flowLevel>-1&&t>=e.flowLevel;function a(s){return kx(e,s)}switch(Sx(n,o,e.indent,i,a)){case uh:return n;case ih:return"'"+n.replace(/'/g,"''")+"'";case oh:return"|"+od(n,e.indent)+ad(ud(n,u));case ah:return">"+od(n,e.indent)+ad(ud(Ex(n,i),u));case vi:return'"'+Ax(n)+'"';default:throw new Iu("impossible error: invalid scalar style")}}()}function od(e,n){var t=rh(e)?String(n):"",r=e[e.length-1]===`
`,u=r&&(e[e.length-2]===`
`||e===`
`),i=u?"+":r?"":"-";return t+i+`
`}function ad(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function Ex(e,n){for(var t=/(\n+)([^\n]*)/g,r=function(){var l=e.indexOf(`
`);return l=l!==-1?l:e.length,t.lastIndex=l,sd(e.slice(0,l),n)}(),u=e[0]===`
`||e[0]===" ",i,o;o=t.exec(e);){var a=o[1],s=o[2];i=s[0]===" ",r+=a+(!u&&!i&&s!==""?`
`:"")+sd(s,n),u=i}return r}function sd(e,n){if(e===""||e[0]===" ")return e;for(var t=/ [^ ]/g,r,u=0,i,o=0,a=0,s="";r=t.exec(e);)a=r.index,a-u>n&&(i=o>u?o:a,s+=`
`+e.slice(u,i),u=i+1),o=a;return s+=`
`,e.length-u>n&&o>u?s+=e.slice(u,o)+`
`+e.slice(o+1):s+=e.slice(u),s.slice(1)}function Ax(e){for(var n="",t,r,u,i=0;i<e.length;i++){if(t=e.charCodeAt(i),t>=55296&&t<=56319&&(r=e.charCodeAt(i+1),r>=56320&&r<=57343)){n+=rd((t-55296)*1024+r-56320+65536),i++;continue}u=me[t],n+=!u&&lr(t)?e[i]:u||rd(t)}return n}function Dx(e,n,t){var r="",u=e.tag,i,o;for(i=0,o=t.length;i<o;i+=1)St(e,n,t[i],!1,!1)&&(i!==0&&(r+=","+(e.condenseFlow?"":" ")),r+=e.dump);e.tag=u,e.dump="["+r+"]"}function Ix(e,n,t,r){var u="",i=e.tag,o,a;for(o=0,a=t.length;o<a;o+=1)St(e,n+1,t[o],!0,!0)&&((!r||o!==0)&&(u+=ls(e,n)),e.dump&&du===e.dump.charCodeAt(0)?u+="-":u+="- ",u+=e.dump);e.tag=i,e.dump=u||"[]"}function Tx(e,n,t){var r="",u=e.tag,i=Object.keys(t),o,a,s,l,c;for(o=0,a=i.length;o<a;o+=1)c="",o!==0&&(c+=", "),e.condenseFlow&&(c+='"'),s=i[o],l=t[s],St(e,n,s,!1,!1)&&(e.dump.length>1024&&(c+="? "),c+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),St(e,n,l,!1,!1)&&(c+=e.dump,r+=c));e.tag=u,e.dump="{"+r+"}"}function Fx(e,n,t,r){var u="",i=e.tag,o=Object.keys(t),a,s,l,c,d,p;if(e.sortKeys===!0)o.sort();else if(typeof e.sortKeys=="function")o.sort(e.sortKeys);else if(e.sortKeys)throw new Iu("sortKeys must be a boolean or a function");for(a=0,s=o.length;a<s;a+=1)p="",(!r||a!==0)&&(p+=ls(e,n)),l=o[a],c=t[l],St(e,n+1,l,!0,!0,!0)&&(d=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,d&&(e.dump&&du===e.dump.charCodeAt(0)?p+="?":p+="? "),p+=e.dump,d&&(p+=ls(e,n)),St(e,n+1,c,!0,d)&&(e.dump&&du===e.dump.charCodeAt(0)?p+=":":p+=": ",p+=e.dump,u+=p));e.tag=i,e.dump=u||"{}"}function ld(e,n,t){var r,u,i,o,a,s;for(u=t?e.explicitTypes:e.implicitTypes,i=0,o=u.length;i<o;i+=1)if(a=u[i],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof n=="object"&&n instanceof a.instanceOf)&&(!a.predicate||a.predicate(n))){if(e.tag=t?a.tag:"?",a.represent){if(s=e.styleMap[a.tag]||a.defaultStyle,Qp.call(a.represent)==="[object Function]")r=a.represent(n,s);else if(Yp.call(a.represent,s))r=a.represent[s](n,s);else throw new Iu("!<"+a.tag+'> tag resolver accepts not "'+s+'" style');e.dump=r}return!0}return!1}function St(e,n,t,r,u,i){e.tag=null,e.dump=t,ld(e,t,!1)||ld(e,t,!0);var o=Qp.call(e.dump);r&&(r=e.flowLevel<0||e.flowLevel>n);var a=o==="[object Object]"||o==="[object Array]",s,l;if(a&&(s=e.duplicates.indexOf(t),l=s!==-1),(e.tag!==null&&e.tag!=="?"||l||e.indent!==2&&n>0)&&(u=!1),l&&e.usedDuplicates[s])e.dump="*ref_"+s;else{if(a&&l&&!e.usedDuplicates[s]&&(e.usedDuplicates[s]=!0),o==="[object Object]")r&&Object.keys(e.dump).length!==0?(Fx(e,n,e.dump,u),l&&(e.dump="&ref_"+s+e.dump)):(Tx(e,n,e.dump),l&&(e.dump="&ref_"+s+" "+e.dump));else if(o==="[object Array]"){var c=e.noArrayIndent&&n>0?n-1:n;r&&e.dump.length!==0?(Ix(e,c,e.dump,u),l&&(e.dump="&ref_"+s+e.dump)):(Dx(e,c,e.dump),l&&(e.dump="&ref_"+s+" "+e.dump))}else if(o==="[object String]")e.tag!=="?"&&Cx(e,e.dump,n,i);else{if(e.skipInvalid)return!1;throw new Iu("unacceptable kind of an object to dump "+o)}e.tag!==null&&e.tag!=="?"&&(e.dump="!<"+e.tag+"> "+e.dump)}return!0}function Px(e,n){var t=[],r=[],u,i;for(cs(e,t,r),u=0,i=r.length;u<i;u+=1)n.duplicates.push(t[r[u]]);n.usedDuplicates=new Array(i)}function cs(e,n,t){var r,u,i;if(e!==null&&typeof e=="object")if(u=n.indexOf(e),u!==-1)t.indexOf(u)===-1&&t.push(u);else if(n.push(e),Array.isArray(e))for(u=0,i=e.length;u<i;u+=1)cs(e[u],n,t);else for(r=Object.keys(e),u=0,i=r.length;u<i;u+=1)cs(e[r[u]],n,t)}function sh(e,n){n=n||{};var t=new vx(n);return t.noRefs||Px(e,t),St(t,0,e,!0,!0)?t.dump+`
`:""}function Rx(e,n){return sh(e,Du.extend({schema:nx},n))}vl.dump=sh;vl.safeDump=Rx;var ko=Cu,lh=vl;function wo(e){return function(){throw new Error("Function "+e+" is deprecated and cannot be used.")}}Q.Type=ae;Q.Schema=yr;Q.FAILSAFE_SCHEMA=gl;Q.JSON_SCHEMA=Fp;Q.CORE_SCHEMA=Pp;Q.DEFAULT_SAFE_SCHEMA=Au;Q.DEFAULT_FULL_SCHEMA=xo;Q.load=ko.load;Q.loadAll=ko.loadAll;Q.safeLoad=ko.safeLoad;Q.safeLoadAll=ko.safeLoadAll;Q.dump=lh.dump;Q.safeDump=lh.safeDump;Q.YAMLException=Eu;Q.MINIMAL_SCHEMA=gl;Q.SAFE_SCHEMA=Au;Q.DEFAULT_SCHEMA=xo;Q.scan=wo("scan");Q.parse=wo("parse");Q.compose=wo("compose");Q.addConstructor=wo("addConstructor");var Nx=Q,Lx=Nx,cd=Lx,jx="\\ufeff?",Ox=typeof process<"u"?process.platform:"",Mx="^("+jx+"(= yaml =|---)$([\\s\\S]*?)^(?:\\2|\\.\\.\\.)\\s*$"+(Ox==="win32"?"\\r?":"")+"(?:\\n)?)",ch=new RegExp(Mx,"m");hl.exports=Bx;hl.exports.test=$x;function Bx(e,n){e=e||"";var t={allowUnsafe:!1};n=n instanceof Object?{...t,...n}:t,n.allowUnsafe=!!n.allowUnsafe;var r=e.split(/(\r?\n)/);return r[0]&&/= yaml =|---/.test(r[0])?Hx(e,n.allowUnsafe):{attributes:{},body:e,bodyBegin:1}}function zx(e,n){for(var t=1,r=n.indexOf(`
`),u=e.index+e[0].length;r!==-1;){if(r>=u)return t;t++,r=n.indexOf(`
`,r+1)}return t}function Hx(e,n){var t=ch.exec(e);if(!t)return{attributes:{},body:e,bodyBegin:1};var r=n?cd.load:cd.safeLoad,u=t[t.length-1].replace(/^\s+|\s+$/g,""),i=r(u)||{},o=e.replace(t[0],""),a=zx(t,e);return{attributes:i,body:o,bodyBegin:a,frontmatter:u}}function $x(e){return e=e||"",ch.test(e)}var Ux=hl.exports;const qx=jh(Ux),dd={};function Wx(e){let n=dd[e];if(n)return n;n=dd[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);n.push(r)}for(let t=0;t<e.length;t++){const r=e.charCodeAt(t);n[r]="%"+("0"+r.toString(16).toUpperCase()).slice(-2)}return n}function cr(e,n){typeof n!="string"&&(n=cr.defaultChars);const t=Wx(n);return e.replace(/(%[a-f0-9]{2})+/gi,function(r){let u="";for(let i=0,o=r.length;i<o;i+=3){const a=parseInt(r.slice(i+1,i+3),16);if(a<128){u+=t[a];continue}if((a&224)===192&&i+3<o){const s=parseInt(r.slice(i+4,i+6),16);if((s&192)===128){const l=a<<6&1984|s&63;l<128?u+="��":u+=String.fromCharCode(l),i+=3;continue}}if((a&240)===224&&i+6<o){const s=parseInt(r.slice(i+4,i+6),16),l=parseInt(r.slice(i+7,i+9),16);if((s&192)===128&&(l&192)===128){const c=a<<12&61440|s<<6&4032|l&63;c<2048||c>=55296&&c<=57343?u+="���":u+=String.fromCharCode(c),i+=6;continue}}if((a&248)===240&&i+9<o){const s=parseInt(r.slice(i+4,i+6),16),l=parseInt(r.slice(i+7,i+9),16),c=parseInt(r.slice(i+10,i+12),16);if((s&192)===128&&(l&192)===128&&(c&192)===128){let d=a<<18&1835008|s<<12&258048|l<<6&4032|c&63;d<65536||d>1114111?u+="����":(d-=65536,u+=String.fromCharCode(55296+(d>>10),56320+(d&1023))),i+=9;continue}}u+="�"}return u})}cr.defaultChars=";/?:@&=+$,#";cr.componentChars="";const fd={};function Gx(e){let n=fd[e];if(n)return n;n=fd[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);/^[0-9a-z]$/i.test(r)?n.push(r):n.push("%"+("0"+t.toString(16).toUpperCase()).slice(-2))}for(let t=0;t<e.length;t++)n[e.charCodeAt(t)]=e[t];return n}function Tu(e,n,t){typeof n!="string"&&(t=n,n=Tu.defaultChars),typeof t>"u"&&(t=!0);const r=Gx(n);let u="";for(let i=0,o=e.length;i<o;i++){const a=e.charCodeAt(i);if(t&&a===37&&i+2<o&&/^[0-9a-f]{2}$/i.test(e.slice(i+1,i+3))){u+=e.slice(i,i+3),i+=2;continue}if(a<128){u+=r[a];continue}if(a>=55296&&a<=57343){if(a>=55296&&a<=56319&&i+1<o){const s=e.charCodeAt(i+1);if(s>=56320&&s<=57343){u+=encodeURIComponent(e[i]+e[i+1]),i++;continue}}u+="%EF%BF%BD";continue}u+=encodeURIComponent(e[i])}return u}Tu.defaultChars=";/?:@&=+$,-_.!~*'()#";Tu.componentChars="-_.!~*'()";function wl(e){let n="";return n+=e.protocol||"",n+=e.slashes?"//":"",n+=e.auth?e.auth+"@":"",e.hostname&&e.hostname.indexOf(":")!==-1?n+="["+e.hostname+"]":n+=e.hostname||"",n+=e.port?":"+e.port:"",n+=e.pathname||"",n+=e.search||"",n+=e.hash||"",n}function Ji(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}const Vx=/^([a-z0-9.+-]+:)/i,Qx=/:[0-9]*$/,Yx=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,Kx=["<",">",'"',"`"," ","\r",`
`,"	"],Jx=["{","}","|","\\","^","`"].concat(Kx),Zx=["'"].concat(Jx),pd=["%","/","?",";","#"].concat(Zx),hd=["/","?","#"],Xx=255,md=/^[+a-z0-9A-Z_-]{0,63}$/,ev=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,gd={javascript:!0,"javascript:":!0},yd={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function _l(e,n){if(e&&e instanceof Ji)return e;const t=new Ji;return t.parse(e,n),t}Ji.prototype.parse=function(e,n){let t,r,u,i=e;if(i=i.trim(),!n&&e.split("#").length===1){const l=Yx.exec(i);if(l)return this.pathname=l[1],l[2]&&(this.search=l[2]),this}let o=Vx.exec(i);if(o&&(o=o[0],t=o.toLowerCase(),this.protocol=o,i=i.substr(o.length)),(n||o||i.match(/^\/\/[^@\/]+@[^@\/]+/))&&(u=i.substr(0,2)==="//",u&&!(o&&gd[o])&&(i=i.substr(2),this.slashes=!0)),!gd[o]&&(u||o&&!yd[o])){let l=-1;for(let b=0;b<hd.length;b++)r=i.indexOf(hd[b]),r!==-1&&(l===-1||r<l)&&(l=r);let c,d;l===-1?d=i.lastIndexOf("@"):d=i.lastIndexOf("@",l),d!==-1&&(c=i.slice(0,d),i=i.slice(d+1),this.auth=c),l=-1;for(let b=0;b<pd.length;b++)r=i.indexOf(pd[b]),r!==-1&&(l===-1||r<l)&&(l=r);l===-1&&(l=i.length),i[l-1]===":"&&l--;const p=i.slice(0,l);i=i.slice(l),this.parseHost(p),this.hostname=this.hostname||"";const m=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!m){const b=this.hostname.split(/\./);for(let x=0,v=b.length;x<v;x++){const g=b[x];if(g&&!g.match(md)){let h="";for(let y=0,k=g.length;y<k;y++)g.charCodeAt(y)>127?h+="x":h+=g[y];if(!h.match(md)){const y=b.slice(0,x),k=b.slice(x+1),_=g.match(ev);_&&(y.push(_[1]),k.unshift(_[2])),k.length&&(i=k.join(".")+i),this.hostname=y.join(".");break}}}}this.hostname.length>Xx&&(this.hostname=""),m&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}const a=i.indexOf("#");a!==-1&&(this.hash=i.substr(a),i=i.slice(0,a));const s=i.indexOf("?");return s!==-1&&(this.search=i.substr(s),i=i.slice(0,s)),i&&(this.pathname=i),yd[t]&&this.hostname&&!this.pathname&&(this.pathname=""),this};Ji.prototype.parseHost=function(e){let n=Qx.exec(e);n&&(n=n[0],n!==":"&&(this.port=n.substr(1)),e=e.substr(0,e.length-n.length)),e&&(this.hostname=e)};const nv=Object.freeze(Object.defineProperty({__proto__:null,decode:cr,encode:Tu,format:wl,parse:_l},Symbol.toStringTag,{value:"Module"})),dh=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,fh=/[\0-\x1F\x7F-\x9F]/,tv=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,Sl=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,ph=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,hh=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,rv=Object.freeze(Object.defineProperty({__proto__:null,Any:dh,Cc:fh,Cf:tv,P:Sl,S:ph,Z:hh},Symbol.toStringTag,{value:"Module"})),uv=new Uint16Array('ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("").map(e=>e.charCodeAt(0))),iv=new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map(e=>e.charCodeAt(0)));var ia;const ov=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),av=(ia=String.fromCodePoint)!==null&&ia!==void 0?ia:function(e){let n="";return e>65535&&(e-=65536,n+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),n+=String.fromCharCode(e),n};function sv(e){var n;return e>=55296&&e<=57343||e>1114111?65533:(n=ov.get(e))!==null&&n!==void 0?n:e}var ie;(function(e){e[e.NUM=35]="NUM",e[e.SEMI=59]="SEMI",e[e.EQUALS=61]="EQUALS",e[e.ZERO=48]="ZERO",e[e.NINE=57]="NINE",e[e.LOWER_A=97]="LOWER_A",e[e.LOWER_F=102]="LOWER_F",e[e.LOWER_X=120]="LOWER_X",e[e.LOWER_Z=122]="LOWER_Z",e[e.UPPER_A=65]="UPPER_A",e[e.UPPER_F=70]="UPPER_F",e[e.UPPER_Z=90]="UPPER_Z"})(ie||(ie={}));const lv=32;var $n;(function(e){e[e.VALUE_LENGTH=49152]="VALUE_LENGTH",e[e.BRANCH_LENGTH=16256]="BRANCH_LENGTH",e[e.JUMP_TABLE=127]="JUMP_TABLE"})($n||($n={}));function ds(e){return e>=ie.ZERO&&e<=ie.NINE}function cv(e){return e>=ie.UPPER_A&&e<=ie.UPPER_F||e>=ie.LOWER_A&&e<=ie.LOWER_F}function dv(e){return e>=ie.UPPER_A&&e<=ie.UPPER_Z||e>=ie.LOWER_A&&e<=ie.LOWER_Z||ds(e)}function fv(e){return e===ie.EQUALS||dv(e)}var re;(function(e){e[e.EntityStart=0]="EntityStart",e[e.NumericStart=1]="NumericStart",e[e.NumericDecimal=2]="NumericDecimal",e[e.NumericHex=3]="NumericHex",e[e.NamedEntity=4]="NamedEntity"})(re||(re={}));var Bn;(function(e){e[e.Legacy=0]="Legacy",e[e.Strict=1]="Strict",e[e.Attribute=2]="Attribute"})(Bn||(Bn={}));class pv{constructor(n,t,r){this.decodeTree=n,this.emitCodePoint=t,this.errors=r,this.state=re.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=Bn.Strict}startEntity(n){this.decodeMode=n,this.state=re.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(n,t){switch(this.state){case re.EntityStart:return n.charCodeAt(t)===ie.NUM?(this.state=re.NumericStart,this.consumed+=1,this.stateNumericStart(n,t+1)):(this.state=re.NamedEntity,this.stateNamedEntity(n,t));case re.NumericStart:return this.stateNumericStart(n,t);case re.NumericDecimal:return this.stateNumericDecimal(n,t);case re.NumericHex:return this.stateNumericHex(n,t);case re.NamedEntity:return this.stateNamedEntity(n,t)}}stateNumericStart(n,t){return t>=n.length?-1:(n.charCodeAt(t)|lv)===ie.LOWER_X?(this.state=re.NumericHex,this.consumed+=1,this.stateNumericHex(n,t+1)):(this.state=re.NumericDecimal,this.stateNumericDecimal(n,t))}addToNumericResult(n,t,r,u){if(t!==r){const i=r-t;this.result=this.result*Math.pow(u,i)+parseInt(n.substr(t,i),u),this.consumed+=i}}stateNumericHex(n,t){const r=t;for(;t<n.length;){const u=n.charCodeAt(t);if(ds(u)||cv(u))t+=1;else return this.addToNumericResult(n,r,t,16),this.emitNumericEntity(u,3)}return this.addToNumericResult(n,r,t,16),-1}stateNumericDecimal(n,t){const r=t;for(;t<n.length;){const u=n.charCodeAt(t);if(ds(u))t+=1;else return this.addToNumericResult(n,r,t,10),this.emitNumericEntity(u,2)}return this.addToNumericResult(n,r,t,10),-1}emitNumericEntity(n,t){var r;if(this.consumed<=t)return(r=this.errors)===null||r===void 0||r.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(n===ie.SEMI)this.consumed+=1;else if(this.decodeMode===Bn.Strict)return 0;return this.emitCodePoint(sv(this.result),this.consumed),this.errors&&(n!==ie.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(n,t){const{decodeTree:r}=this;let u=r[this.treeIndex],i=(u&$n.VALUE_LENGTH)>>14;for(;t<n.length;t++,this.excess++){const o=n.charCodeAt(t);if(this.treeIndex=hv(r,u,this.treeIndex+Math.max(1,i),o),this.treeIndex<0)return this.result===0||this.decodeMode===Bn.Attribute&&(i===0||fv(o))?0:this.emitNotTerminatedNamedEntity();if(u=r[this.treeIndex],i=(u&$n.VALUE_LENGTH)>>14,i!==0){if(o===ie.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==Bn.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var n;const{result:t,decodeTree:r}=this,u=(r[t]&$n.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,u,this.consumed),(n=this.errors)===null||n===void 0||n.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(n,t,r){const{decodeTree:u}=this;return this.emitCodePoint(t===1?u[n]&~$n.VALUE_LENGTH:u[n+1],r),t===3&&this.emitCodePoint(u[n+2],r),r}end(){var n;switch(this.state){case re.NamedEntity:return this.result!==0&&(this.decodeMode!==Bn.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case re.NumericDecimal:return this.emitNumericEntity(0,2);case re.NumericHex:return this.emitNumericEntity(0,3);case re.NumericStart:return(n=this.errors)===null||n===void 0||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case re.EntityStart:return 0}}}function mh(e){let n="";const t=new pv(e,r=>n+=av(r));return function(u,i){let o=0,a=0;for(;(a=u.indexOf("&",a))>=0;){n+=u.slice(o,a),t.startEntity(i);const l=t.write(u,a+1);if(l<0){o=a+t.end();break}o=a+l,a=l===0?o+1:o}const s=n+u.slice(o);return n="",s}}function hv(e,n,t,r){const u=(n&$n.BRANCH_LENGTH)>>7,i=n&$n.JUMP_TABLE;if(u===0)return i!==0&&r===i?t:-1;if(i){const s=r-i;return s<0||s>=u?-1:e[t+s]-1}let o=t,a=o+u-1;for(;o<=a;){const s=o+a>>>1,l=e[s];if(l<r)o=s+1;else if(l>r)a=s-1;else return e[s+u]}return-1}const mv=mh(uv);mh(iv);function gh(e,n=Bn.Legacy){return mv(e,n)}function gv(e){return Object.prototype.toString.call(e)}function Cl(e){return gv(e)==="[object String]"}const yv=Object.prototype.hasOwnProperty;function bv(e,n){return yv.call(e,n)}function _o(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){if(t){if(typeof t!="object")throw new TypeError(t+"must be object");Object.keys(t).forEach(function(r){e[r]=t[r]})}}),e}function yh(e,n,t){return[].concat(e.slice(0,n),t,e.slice(n+1))}function El(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)===65535||(e&65535)===65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function Zi(e){if(e>65535){e-=65536;const n=55296+(e>>10),t=56320+(e&1023);return String.fromCharCode(n,t)}return String.fromCharCode(e)}const bh=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,xv=/&([a-z#][a-z0-9]{1,31});/gi,vv=new RegExp(bh.source+"|"+xv.source,"gi"),kv=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function wv(e,n){if(n.charCodeAt(0)===35&&kv.test(n)){const r=n[1].toLowerCase()==="x"?parseInt(n.slice(2),16):parseInt(n.slice(1),10);return El(r)?Zi(r):e}const t=gh(e);return t!==e?t:e}function _v(e){return e.indexOf("\\")<0?e:e.replace(bh,"$1")}function dr(e){return e.indexOf("\\")<0&&e.indexOf("&")<0?e:e.replace(vv,function(n,t,r){return t||wv(n,r)})}const Sv=/[&<>"]/,Cv=/[&<>"]/g,Ev={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function Av(e){return Ev[e]}function tt(e){return Sv.test(e)?e.replace(Cv,Av):e}const Dv=/[.?*+^$[\]\\(){}|-]/g;function Iv(e){return e.replace(Dv,"\\$&")}function B(e){switch(e){case 9:case 32:return!0}return!1}function fu(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function pu(e){return Sl.test(e)||ph.test(e)}function hu(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function So(e){return e=e.trim().replace(/\s+/g," "),"ẞ".toLowerCase()==="Ṿ"&&(e=e.replace(/ẞ/g,"ß")),e.toLowerCase().toUpperCase()}const Tv={mdurl:nv,ucmicro:rv},Fv=Object.freeze(Object.defineProperty({__proto__:null,arrayReplaceAt:yh,assign:_o,escapeHtml:tt,escapeRE:Iv,fromCodePoint:Zi,has:bv,isMdAsciiPunct:hu,isPunctChar:pu,isSpace:B,isString:Cl,isValidEntityCode:El,isWhiteSpace:fu,lib:Tv,normalizeReference:So,unescapeAll:dr,unescapeMd:_v},Symbol.toStringTag,{value:"Module"}));function Pv(e,n,t){let r,u,i,o;const a=e.posMax,s=e.pos;for(e.pos=n+1,r=1;e.pos<a;){if(i=e.src.charCodeAt(e.pos),i===93&&(r--,r===0)){u=!0;break}if(o=e.pos,e.md.inline.skipToken(e),i===91){if(o===e.pos-1)r++;else if(t)return e.pos=s,-1}}let l=-1;return u&&(l=e.pos),e.pos=s,l}function Rv(e,n,t){let r,u=n;const i={ok:!1,pos:0,str:""};if(e.charCodeAt(u)===60){for(u++;u<t;){if(r=e.charCodeAt(u),r===10||r===60)return i;if(r===62)return i.pos=u+1,i.str=dr(e.slice(n+1,u)),i.ok=!0,i;if(r===92&&u+1<t){u+=2;continue}u++}return i}let o=0;for(;u<t&&(r=e.charCodeAt(u),!(r===32||r<32||r===127));){if(r===92&&u+1<t){if(e.charCodeAt(u+1)===32)break;u+=2;continue}if(r===40&&(o++,o>32))return i;if(r===41){if(o===0)break;o--}u++}return n===u||o!==0||(i.str=dr(e.slice(n,u)),i.pos=u,i.ok=!0),i}function Nv(e,n,t,r){let u,i=n;const o={ok:!1,can_continue:!1,pos:0,str:"",marker:0};if(r)o.str=r.str,o.marker=r.marker;else{if(i>=t)return o;let a=e.charCodeAt(i);if(a!==34&&a!==39&&a!==40)return o;n++,i++,a===40&&(a=41),o.marker=a}for(;i<t;){if(u=e.charCodeAt(i),u===o.marker)return o.pos=i+1,o.str+=dr(e.slice(n,i)),o.ok=!0,o;if(u===40&&o.marker===41)return o;u===92&&i+1<t&&i++,i++}return o.can_continue=!0,o.str+=dr(e.slice(n,i)),o}const Lv=Object.freeze(Object.defineProperty({__proto__:null,parseLinkDestination:Rv,parseLinkLabel:Pv,parseLinkTitle:Nv},Symbol.toStringTag,{value:"Module"})),gn={};gn.code_inline=function(e,n,t,r,u){const i=e[n];return"<code"+u.renderAttrs(i)+">"+tt(i.content)+"</code>"};gn.code_block=function(e,n,t,r,u){const i=e[n];return"<pre"+u.renderAttrs(i)+"><code>"+tt(e[n].content)+`</code></pre>
`};gn.fence=function(e,n,t,r,u){const i=e[n],o=i.info?dr(i.info).trim():"";let a="",s="";if(o){const c=o.split(/(\s+)/g);a=c[0],s=c.slice(2).join("")}let l;if(t.highlight?l=t.highlight(i.content,a,s)||tt(i.content):l=tt(i.content),l.indexOf("<pre")===0)return l+`
`;if(o){const c=i.attrIndex("class"),d=i.attrs?i.attrs.slice():[];c<0?d.push(["class",t.langPrefix+a]):(d[c]=d[c].slice(),d[c][1]+=" "+t.langPrefix+a);const p={attrs:d};return`<pre><code${u.renderAttrs(p)}>${l}</code></pre>
`}return`<pre><code${u.renderAttrs(i)}>${l}</code></pre>
`};gn.image=function(e,n,t,r,u){const i=e[n];return i.attrs[i.attrIndex("alt")][1]=u.renderInlineAsText(i.children,t,r),u.renderToken(e,n,t)};gn.hardbreak=function(e,n,t){return t.xhtmlOut?`<br />
`:`<br>
`};gn.softbreak=function(e,n,t){return t.breaks?t.xhtmlOut?`<br />
`:`<br>
`:`
`};gn.text=function(e,n){return tt(e[n].content)};gn.html_block=function(e,n){return e[n].content};gn.html_inline=function(e,n){return e[n].content};function br(){this.rules=_o({},gn)}br.prototype.renderAttrs=function(n){let t,r,u;if(!n.attrs)return"";for(u="",t=0,r=n.attrs.length;t<r;t++)u+=" "+tt(n.attrs[t][0])+'="'+tt(n.attrs[t][1])+'"';return u};br.prototype.renderToken=function(n,t,r){const u=n[t];let i="";if(u.hidden)return"";u.block&&u.nesting!==-1&&t&&n[t-1].hidden&&(i+=`
`),i+=(u.nesting===-1?"</":"<")+u.tag,i+=this.renderAttrs(u),u.nesting===0&&r.xhtmlOut&&(i+=" /");let o=!1;if(u.block&&(o=!0,u.nesting===1&&t+1<n.length)){const a=n[t+1];(a.type==="inline"||a.hidden||a.nesting===-1&&a.tag===u.tag)&&(o=!1)}return i+=o?`>
`:">",i};br.prototype.renderInline=function(e,n,t){let r="";const u=this.rules;for(let i=0,o=e.length;i<o;i++){const a=e[i].type;typeof u[a]<"u"?r+=u[a](e,i,n,t,this):r+=this.renderToken(e,i,n)}return r};br.prototype.renderInlineAsText=function(e,n,t){let r="";for(let u=0,i=e.length;u<i;u++)switch(e[u].type){case"text":r+=e[u].content;break;case"image":r+=this.renderInlineAsText(e[u].children,n,t);break;case"html_inline":case"html_block":r+=e[u].content;break;case"softbreak":case"hardbreak":r+=`
`;break}return r};br.prototype.render=function(e,n,t){let r="";const u=this.rules;for(let i=0,o=e.length;i<o;i++){const a=e[i].type;a==="inline"?r+=this.renderInline(e[i].children,n,t):typeof u[a]<"u"?r+=u[a](e,i,n,t,this):r+=this.renderToken(e,i,n,t)}return r};function Ae(){this.__rules__=[],this.__cache__=null}Ae.prototype.__find__=function(e){for(let n=0;n<this.__rules__.length;n++)if(this.__rules__[n].name===e)return n;return-1};Ae.prototype.__compile__=function(){const e=this,n=[""];e.__rules__.forEach(function(t){t.enabled&&t.alt.forEach(function(r){n.indexOf(r)<0&&n.push(r)})}),e.__cache__={},n.forEach(function(t){e.__cache__[t]=[],e.__rules__.forEach(function(r){r.enabled&&(t&&r.alt.indexOf(t)<0||e.__cache__[t].push(r.fn))})})};Ae.prototype.at=function(e,n,t){const r=this.__find__(e),u=t||{};if(r===-1)throw new Error("Parser rule not found: "+e);this.__rules__[r].fn=n,this.__rules__[r].alt=u.alt||[],this.__cache__=null};Ae.prototype.before=function(e,n,t,r){const u=this.__find__(e),i=r||{};if(u===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(u,0,{name:n,enabled:!0,fn:t,alt:i.alt||[]}),this.__cache__=null};Ae.prototype.after=function(e,n,t,r){const u=this.__find__(e),i=r||{};if(u===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(u+1,0,{name:n,enabled:!0,fn:t,alt:i.alt||[]}),this.__cache__=null};Ae.prototype.push=function(e,n,t){const r=t||{};this.__rules__.push({name:e,enabled:!0,fn:n,alt:r.alt||[]}),this.__cache__=null};Ae.prototype.enable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(r){const u=this.__find__(r);if(u<0){if(n)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[u].enabled=!0,t.push(r)},this),this.__cache__=null,t};Ae.prototype.enableOnly=function(e,n){Array.isArray(e)||(e=[e]),this.__rules__.forEach(function(t){t.enabled=!1}),this.enable(e,n)};Ae.prototype.disable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(r){const u=this.__find__(r);if(u<0){if(n)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[u].enabled=!1,t.push(r)},this),this.__cache__=null,t};Ae.prototype.getRules=function(e){return this.__cache__===null&&this.__compile__(),this.__cache__[e]||[]};function Xe(e,n,t){this.type=e,this.tag=n,this.attrs=null,this.map=null,this.nesting=t,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.meta=null,this.block=!1,this.hidden=!1}Xe.prototype.attrIndex=function(n){if(!this.attrs)return-1;const t=this.attrs;for(let r=0,u=t.length;r<u;r++)if(t[r][0]===n)return r;return-1};Xe.prototype.attrPush=function(n){this.attrs?this.attrs.push(n):this.attrs=[n]};Xe.prototype.attrSet=function(n,t){const r=this.attrIndex(n),u=[n,t];r<0?this.attrPush(u):this.attrs[r]=u};Xe.prototype.attrGet=function(n){const t=this.attrIndex(n);let r=null;return t>=0&&(r=this.attrs[t][1]),r};Xe.prototype.attrJoin=function(n,t){const r=this.attrIndex(n);r<0?this.attrPush([n,t]):this.attrs[r][1]=this.attrs[r][1]+" "+t};function xh(e,n,t){this.src=e,this.env=t,this.tokens=[],this.inlineMode=!1,this.md=n}xh.prototype.Token=Xe;const jv=/\r\n?|\n/g,Ov=/\0/g;function Mv(e){let n;n=e.src.replace(jv,`
`),n=n.replace(Ov,"�"),e.src=n}function Bv(e){let n;e.inlineMode?(n=new e.Token("inline","",0),n.content=e.src,n.map=[0,1],n.children=[],e.tokens.push(n)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function zv(e){const n=e.tokens;for(let t=0,r=n.length;t<r;t++){const u=n[t];u.type==="inline"&&e.md.inline.parse(u.content,e.md,e.env,u.children)}}function Hv(e){return/^<a[>\s]/i.test(e)}function $v(e){return/^<\/a\s*>/i.test(e)}function Uv(e){const n=e.tokens;if(e.md.options.linkify)for(let t=0,r=n.length;t<r;t++){if(n[t].type!=="inline"||!e.md.linkify.pretest(n[t].content))continue;let u=n[t].children,i=0;for(let o=u.length-1;o>=0;o--){const a=u[o];if(a.type==="link_close"){for(o--;u[o].level!==a.level&&u[o].type!=="link_open";)o--;continue}if(a.type==="html_inline"&&(Hv(a.content)&&i>0&&i--,$v(a.content)&&i++),!(i>0)&&a.type==="text"&&e.md.linkify.test(a.content)){const s=a.content;let l=e.md.linkify.match(s);const c=[];let d=a.level,p=0;l.length>0&&l[0].index===0&&o>0&&u[o-1].type==="text_special"&&(l=l.slice(1));for(let m=0;m<l.length;m++){const b=l[m].url,x=e.md.normalizeLink(b);if(!e.md.validateLink(x))continue;let v=l[m].text;l[m].schema?l[m].schema==="mailto:"&&!/^mailto:/i.test(v)?v=e.md.normalizeLinkText("mailto:"+v).replace(/^mailto:/,""):v=e.md.normalizeLinkText(v):v=e.md.normalizeLinkText("http://"+v).replace(/^http:\/\//,"");const g=l[m].index;if(g>p){const _=new e.Token("text","",0);_.content=s.slice(p,g),_.level=d,c.push(_)}const h=new e.Token("link_open","a",1);h.attrs=[["href",x]],h.level=d++,h.markup="linkify",h.info="auto",c.push(h);const y=new e.Token("text","",0);y.content=v,y.level=d,c.push(y);const k=new e.Token("link_close","a",-1);k.level=--d,k.markup="linkify",k.info="auto",c.push(k),p=l[m].lastIndex}if(p<s.length){const m=new e.Token("text","",0);m.content=s.slice(p),m.level=d,c.push(m)}n[t].children=u=yh(u,o,c)}}}}const vh=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,qv=/\((c|tm|r)\)/i,Wv=/\((c|tm|r)\)/ig,Gv={c:"©",r:"®",tm:"™"};function Vv(e,n){return Gv[n.toLowerCase()]}function Qv(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&(r.content=r.content.replace(Wv,Vv)),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function Yv(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&vh.test(r.content)&&(r.content=r.content.replace(/\+-/g,"±").replace(/\.{2,}/g,"…").replace(/([?!])…/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---(?=[^-]|$)/mg,"$1—").replace(/(^|\s)--(?=\s|$)/mg,"$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg,"$1–")),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function Kv(e){let n;if(e.md.options.typographer)for(n=e.tokens.length-1;n>=0;n--)e.tokens[n].type==="inline"&&(qv.test(e.tokens[n].content)&&Qv(e.tokens[n].children),vh.test(e.tokens[n].content)&&Yv(e.tokens[n].children))}const Jv=/['"]/,bd=/['"]/g,xd="’";function ni(e,n,t){return e.slice(0,n)+t+e.slice(n+1)}function Zv(e,n){let t;const r=[];for(let u=0;u<e.length;u++){const i=e[u],o=e[u].level;for(t=r.length-1;t>=0&&!(r[t].level<=o);t--);if(r.length=t+1,i.type!=="text")continue;let a=i.content,s=0,l=a.length;e:for(;s<l;){bd.lastIndex=s;const c=bd.exec(a);if(!c)break;let d=!0,p=!0;s=c.index+1;const m=c[0]==="'";let b=32;if(c.index-1>=0)b=a.charCodeAt(c.index-1);else for(t=u-1;t>=0&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t--)if(e[t].content){b=e[t].content.charCodeAt(e[t].content.length-1);break}let x=32;if(s<l)x=a.charCodeAt(s);else for(t=u+1;t<e.length&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t++)if(e[t].content){x=e[t].content.charCodeAt(0);break}const v=hu(b)||pu(String.fromCharCode(b)),g=hu(x)||pu(String.fromCharCode(x)),h=fu(b),y=fu(x);if(y?d=!1:g&&(h||v||(d=!1)),h?p=!1:v&&(y||g||(p=!1)),x===34&&c[0]==='"'&&b>=48&&b<=57&&(p=d=!1),d&&p&&(d=v,p=g),!d&&!p){m&&(i.content=ni(i.content,c.index,xd));continue}if(p)for(t=r.length-1;t>=0;t--){let k=r[t];if(r[t].level<o)break;if(k.single===m&&r[t].level===o){k=r[t];let _,S;m?(_=n.md.options.quotes[2],S=n.md.options.quotes[3]):(_=n.md.options.quotes[0],S=n.md.options.quotes[1]),i.content=ni(i.content,c.index,S),e[k.token].content=ni(e[k.token].content,k.pos,_),s+=S.length-1,k.token===u&&(s+=_.length-1),a=i.content,l=a.length,r.length=t;continue e}}d?r.push({token:u,pos:c.index,single:m,level:o}):p&&m&&(i.content=ni(i.content,c.index,xd))}}}function Xv(e){if(e.md.options.typographer)for(let n=e.tokens.length-1;n>=0;n--)e.tokens[n].type!=="inline"||!Jv.test(e.tokens[n].content)||Zv(e.tokens[n].children,e)}function ek(e){let n,t;const r=e.tokens,u=r.length;for(let i=0;i<u;i++){if(r[i].type!=="inline")continue;const o=r[i].children,a=o.length;for(n=0;n<a;n++)o[n].type==="text_special"&&(o[n].type="text");for(n=t=0;n<a;n++)o[n].type==="text"&&n+1<a&&o[n+1].type==="text"?o[n+1].content=o[n].content+o[n+1].content:(n!==t&&(o[t]=o[n]),t++);n!==t&&(o.length=t)}}const oa=[["normalize",Mv],["block",Bv],["inline",zv],["linkify",Uv],["replacements",Kv],["smartquotes",Xv],["text_join",ek]];function Al(){this.ruler=new Ae;for(let e=0;e<oa.length;e++)this.ruler.push(oa[e][0],oa[e][1])}Al.prototype.process=function(e){const n=this.ruler.getRules("");for(let t=0,r=n.length;t<r;t++)n[t](e)};Al.prototype.State=xh;function yn(e,n,t,r){this.src=e,this.md=n,this.env=t,this.tokens=r,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType="root",this.level=0;const u=this.src;for(let i=0,o=0,a=0,s=0,l=u.length,c=!1;o<l;o++){const d=u.charCodeAt(o);if(!c)if(B(d)){a++,d===9?s+=4-s%4:s++;continue}else c=!0;(d===10||o===l-1)&&(d!==10&&o++,this.bMarks.push(i),this.eMarks.push(o),this.tShift.push(a),this.sCount.push(s),this.bsCount.push(0),c=!1,a=0,s=0,i=o+1)}this.bMarks.push(u.length),this.eMarks.push(u.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}yn.prototype.push=function(e,n,t){const r=new Xe(e,n,t);return r.block=!0,t<0&&this.level--,r.level=this.level,t>0&&this.level++,this.tokens.push(r),r};yn.prototype.isEmpty=function(n){return this.bMarks[n]+this.tShift[n]>=this.eMarks[n]};yn.prototype.skipEmptyLines=function(n){for(let t=this.lineMax;n<t&&!(this.bMarks[n]+this.tShift[n]<this.eMarks[n]);n++);return n};yn.prototype.skipSpaces=function(n){for(let t=this.src.length;n<t;n++){const r=this.src.charCodeAt(n);if(!B(r))break}return n};yn.prototype.skipSpacesBack=function(n,t){if(n<=t)return n;for(;n>t;)if(!B(this.src.charCodeAt(--n)))return n+1;return n};yn.prototype.skipChars=function(n,t){for(let r=this.src.length;n<r&&this.src.charCodeAt(n)===t;n++);return n};yn.prototype.skipCharsBack=function(n,t,r){if(n<=r)return n;for(;n>r;)if(t!==this.src.charCodeAt(--n))return n+1;return n};yn.prototype.getLines=function(n,t,r,u){if(n>=t)return"";const i=new Array(t-n);for(let o=0,a=n;a<t;a++,o++){let s=0;const l=this.bMarks[a];let c=l,d;for(a+1<t||u?d=this.eMarks[a]+1:d=this.eMarks[a];c<d&&s<r;){const p=this.src.charCodeAt(c);if(B(p))p===9?s+=4-(s+this.bsCount[a])%4:s++;else if(c-l<this.tShift[a])s++;else break;c++}s>r?i[o]=new Array(s-r+1).join(" ")+this.src.slice(c,d):i[o]=this.src.slice(c,d)}return i.join("")};yn.prototype.Token=Xe;const nk=65536;function aa(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];return e.src.slice(t,r)}function vd(e){const n=[],t=e.length;let r=0,u=e.charCodeAt(r),i=!1,o=0,a="";for(;r<t;)u===124&&(i?(a+=e.substring(o,r-1),o=r):(n.push(a+e.substring(o,r)),a="",o=r+1)),i=u===92,r++,u=e.charCodeAt(r);return n.push(a+e.substring(o)),n}function tk(e,n,t,r){if(n+2>t)return!1;let u=n+1;if(e.sCount[u]<e.blkIndent||e.sCount[u]-e.blkIndent>=4)return!1;let i=e.bMarks[u]+e.tShift[u];if(i>=e.eMarks[u])return!1;const o=e.src.charCodeAt(i++);if(o!==124&&o!==45&&o!==58||i>=e.eMarks[u])return!1;const a=e.src.charCodeAt(i++);if(a!==124&&a!==45&&a!==58&&!B(a)||o===45&&B(a))return!1;for(;i<e.eMarks[u];){const k=e.src.charCodeAt(i);if(k!==124&&k!==45&&k!==58&&!B(k))return!1;i++}let s=aa(e,n+1),l=s.split("|");const c=[];for(let k=0;k<l.length;k++){const _=l[k].trim();if(!_){if(k===0||k===l.length-1)continue;return!1}if(!/^:?-+:?$/.test(_))return!1;_.charCodeAt(_.length-1)===58?c.push(_.charCodeAt(0)===58?"center":"right"):_.charCodeAt(0)===58?c.push("left"):c.push("")}if(s=aa(e,n).trim(),s.indexOf("|")===-1||e.sCount[n]-e.blkIndent>=4)return!1;l=vd(s),l.length&&l[0]===""&&l.shift(),l.length&&l[l.length-1]===""&&l.pop();const d=l.length;if(d===0||d!==c.length)return!1;if(r)return!0;const p=e.parentType;e.parentType="table";const m=e.md.block.ruler.getRules("blockquote"),b=e.push("table_open","table",1),x=[n,0];b.map=x;const v=e.push("thead_open","thead",1);v.map=[n,n+1];const g=e.push("tr_open","tr",1);g.map=[n,n+1];for(let k=0;k<l.length;k++){const _=e.push("th_open","th",1);c[k]&&(_.attrs=[["style","text-align:"+c[k]]]);const S=e.push("inline","",0);S.content=l[k].trim(),S.children=[],e.push("th_close","th",-1)}e.push("tr_close","tr",-1),e.push("thead_close","thead",-1);let h,y=0;for(u=n+2;u<t&&!(e.sCount[u]<e.blkIndent);u++){let k=!1;for(let S=0,E=m.length;S<E;S++)if(m[S](e,u,t,!0)){k=!0;break}if(k||(s=aa(e,u).trim(),!s)||e.sCount[u]-e.blkIndent>=4||(l=vd(s),l.length&&l[0]===""&&l.shift(),l.length&&l[l.length-1]===""&&l.pop(),y+=d-l.length,y>nk))break;if(u===n+2){const S=e.push("tbody_open","tbody",1);S.map=h=[n+2,0]}const _=e.push("tr_open","tr",1);_.map=[u,u+1];for(let S=0;S<d;S++){const E=e.push("td_open","td",1);c[S]&&(E.attrs=[["style","text-align:"+c[S]]]);const A=e.push("inline","",0);A.content=l[S]?l[S].trim():"",A.children=[],e.push("td_close","td",-1)}e.push("tr_close","tr",-1)}return h&&(e.push("tbody_close","tbody",-1),h[1]=u),e.push("table_close","table",-1),x[1]=u,e.parentType=p,e.line=u,!0}function rk(e,n,t){if(e.sCount[n]-e.blkIndent<4)return!1;let r=n+1,u=r;for(;r<t;){if(e.isEmpty(r)){r++;continue}if(e.sCount[r]-e.blkIndent>=4){r++,u=r;continue}break}e.line=u;const i=e.push("code_block","code",0);return i.content=e.getLines(n,u,4+e.blkIndent,!1)+`
`,i.map=[n,e.line],!0}function uk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||u+3>i)return!1;const o=e.src.charCodeAt(u);if(o!==126&&o!==96)return!1;let a=u;u=e.skipChars(u,o);let s=u-a;if(s<3)return!1;const l=e.src.slice(a,u),c=e.src.slice(u,i);if(o===96&&c.indexOf(String.fromCharCode(o))>=0)return!1;if(r)return!0;let d=n,p=!1;for(;d++,!(d>=t||(u=a=e.bMarks[d]+e.tShift[d],i=e.eMarks[d],u<i&&e.sCount[d]<e.blkIndent));)if(e.src.charCodeAt(u)===o&&!(e.sCount[d]-e.blkIndent>=4)&&(u=e.skipChars(u,o),!(u-a<s)&&(u=e.skipSpaces(u),!(u<i)))){p=!0;break}s=e.sCount[n],e.line=d+(p?1:0);const m=e.push("fence","code",0);return m.info=c,m.content=e.getLines(n+1,d,s,!0),m.markup=l,m.map=[n,e.line],!0}function ik(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];const o=e.lineMax;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(u)!==62)return!1;if(r)return!0;const a=[],s=[],l=[],c=[],d=e.md.block.ruler.getRules("blockquote"),p=e.parentType;e.parentType="blockquote";let m=!1,b;for(b=n;b<t;b++){const y=e.sCount[b]<e.blkIndent;if(u=e.bMarks[b]+e.tShift[b],i=e.eMarks[b],u>=i)break;if(e.src.charCodeAt(u++)===62&&!y){let _=e.sCount[b]+1,S,E;e.src.charCodeAt(u)===32?(u++,_++,E=!1,S=!0):e.src.charCodeAt(u)===9?(S=!0,(e.bsCount[b]+_)%4===3?(u++,_++,E=!1):E=!0):S=!1;let A=_;for(a.push(e.bMarks[b]),e.bMarks[b]=u;u<i;){const P=e.src.charCodeAt(u);if(B(P))P===9?A+=4-(A+e.bsCount[b]+(E?1:0))%4:A++;else break;u++}m=u>=i,s.push(e.bsCount[b]),e.bsCount[b]=e.sCount[b]+1+(S?1:0),l.push(e.sCount[b]),e.sCount[b]=A-_,c.push(e.tShift[b]),e.tShift[b]=u-e.bMarks[b];continue}if(m)break;let k=!1;for(let _=0,S=d.length;_<S;_++)if(d[_](e,b,t,!0)){k=!0;break}if(k){e.lineMax=b,e.blkIndent!==0&&(a.push(e.bMarks[b]),s.push(e.bsCount[b]),c.push(e.tShift[b]),l.push(e.sCount[b]),e.sCount[b]-=e.blkIndent);break}a.push(e.bMarks[b]),s.push(e.bsCount[b]),c.push(e.tShift[b]),l.push(e.sCount[b]),e.sCount[b]=-1}const x=e.blkIndent;e.blkIndent=0;const v=e.push("blockquote_open","blockquote",1);v.markup=">";const g=[n,0];v.map=g,e.md.block.tokenize(e,n,b);const h=e.push("blockquote_close","blockquote",-1);h.markup=">",e.lineMax=o,e.parentType=p,g[1]=e.line;for(let y=0;y<c.length;y++)e.bMarks[y+n]=a[y],e.tShift[y+n]=c[y],e.sCount[y+n]=l[y],e.bsCount[y+n]=s[y];return e.blkIndent=x,!0}function ok(e,n,t,r){const u=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let i=e.bMarks[n]+e.tShift[n];const o=e.src.charCodeAt(i++);if(o!==42&&o!==45&&o!==95)return!1;let a=1;for(;i<u;){const l=e.src.charCodeAt(i++);if(l!==o&&!B(l))return!1;l===o&&a++}if(a<3)return!1;if(r)return!0;e.line=n+1;const s=e.push("hr","hr",0);return s.map=[n,e.line],s.markup=Array(a+1).join(String.fromCharCode(o)),!0}function kd(e,n){const t=e.eMarks[n];let r=e.bMarks[n]+e.tShift[n];const u=e.src.charCodeAt(r++);if(u!==42&&u!==45&&u!==43)return-1;if(r<t){const i=e.src.charCodeAt(r);if(!B(i))return-1}return r}function wd(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];let u=t;if(u+1>=r)return-1;let i=e.src.charCodeAt(u++);if(i<48||i>57)return-1;for(;;){if(u>=r)return-1;if(i=e.src.charCodeAt(u++),i>=48&&i<=57){if(u-t>=10)return-1;continue}if(i===41||i===46)break;return-1}return u<r&&(i=e.src.charCodeAt(u),!B(i))?-1:u}function ak(e,n){const t=e.level+2;for(let r=n+2,u=e.tokens.length-2;r<u;r++)e.tokens[r].level===t&&e.tokens[r].type==="paragraph_open"&&(e.tokens[r+2].hidden=!0,e.tokens[r].hidden=!0,r+=2)}function sk(e,n,t,r){let u,i,o,a,s=n,l=!0;if(e.sCount[s]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[s]-e.listIndent>=4&&e.sCount[s]<e.blkIndent)return!1;let c=!1;r&&e.parentType==="paragraph"&&e.sCount[s]>=e.blkIndent&&(c=!0);let d,p,m;if((m=wd(e,s))>=0){if(d=!0,o=e.bMarks[s]+e.tShift[s],p=Number(e.src.slice(o,m-1)),c&&p!==1)return!1}else if((m=kd(e,s))>=0)d=!1;else return!1;if(c&&e.skipSpaces(m)>=e.eMarks[s])return!1;if(r)return!0;const b=e.src.charCodeAt(m-1),x=e.tokens.length;d?(a=e.push("ordered_list_open","ol",1),p!==1&&(a.attrs=[["start",p]])):a=e.push("bullet_list_open","ul",1);const v=[s,0];a.map=v,a.markup=String.fromCharCode(b);let g=!1;const h=e.md.block.ruler.getRules("list"),y=e.parentType;for(e.parentType="list";s<t;){i=m,u=e.eMarks[s];const k=e.sCount[s]+m-(e.bMarks[s]+e.tShift[s]);let _=k;for(;i<u;){const Fn=e.src.charCodeAt(i);if(Fn===9)_+=4-(_+e.bsCount[s])%4;else if(Fn===32)_++;else break;i++}const S=i;let E;S>=u?E=1:E=_-k,E>4&&(E=1);const A=k+E;a=e.push("list_item_open","li",1),a.markup=String.fromCharCode(b);const P=[s,0];a.map=P,d&&(a.info=e.src.slice(o,m-1));const F=e.tight,ne=e.tShift[s],ot=e.sCount[s],at=e.listIndent;if(e.listIndent=e.blkIndent,e.blkIndent=A,e.tight=!0,e.tShift[s]=S-e.bMarks[s],e.sCount[s]=_,S>=u&&e.isEmpty(s+1)?e.line=Math.min(e.line+2,t):e.md.block.tokenize(e,s,t,!0),(!e.tight||g)&&(l=!1),g=e.line-s>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=at,e.tShift[s]=ne,e.sCount[s]=ot,e.tight=F,a=e.push("list_item_close","li",-1),a.markup=String.fromCharCode(b),s=e.line,P[1]=s,s>=t||e.sCount[s]<e.blkIndent||e.sCount[s]-e.blkIndent>=4)break;let xr=!1;for(let Fn=0,vr=h.length;Fn<vr;Fn++)if(h[Fn](e,s,t,!0)){xr=!0;break}if(xr)break;if(d){if(m=wd(e,s),m<0)break;o=e.bMarks[s]+e.tShift[s]}else if(m=kd(e,s),m<0)break;if(b!==e.src.charCodeAt(m-1))break}return d?a=e.push("ordered_list_close","ol",-1):a=e.push("bullet_list_close","ul",-1),a.markup=String.fromCharCode(b),v[1]=s,e.line=s,e.parentType=y,l&&ak(e,x),!0}function lk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n],o=n+1;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(u)!==91)return!1;function a(h){const y=e.lineMax;if(h>=y||e.isEmpty(h))return null;let k=!1;if(e.sCount[h]-e.blkIndent>3&&(k=!0),e.sCount[h]<0&&(k=!0),!k){const E=e.md.block.ruler.getRules("reference"),A=e.parentType;e.parentType="reference";let P=!1;for(let F=0,ne=E.length;F<ne;F++)if(E[F](e,h,y,!0)){P=!0;break}if(e.parentType=A,P)return null}const _=e.bMarks[h]+e.tShift[h],S=e.eMarks[h];return e.src.slice(_,S+1)}let s=e.src.slice(u,i+1);i=s.length;let l=-1;for(u=1;u<i;u++){const h=s.charCodeAt(u);if(h===91)return!1;if(h===93){l=u;break}else if(h===10){const y=a(o);y!==null&&(s+=y,i=s.length,o++)}else if(h===92&&(u++,u<i&&s.charCodeAt(u)===10)){const y=a(o);y!==null&&(s+=y,i=s.length,o++)}}if(l<0||s.charCodeAt(l+1)!==58)return!1;for(u=l+2;u<i;u++){const h=s.charCodeAt(u);if(h===10){const y=a(o);y!==null&&(s+=y,i=s.length,o++)}else if(!B(h))break}const c=e.md.helpers.parseLinkDestination(s,u,i);if(!c.ok)return!1;const d=e.md.normalizeLink(c.str);if(!e.md.validateLink(d))return!1;u=c.pos;const p=u,m=o,b=u;for(;u<i;u++){const h=s.charCodeAt(u);if(h===10){const y=a(o);y!==null&&(s+=y,i=s.length,o++)}else if(!B(h))break}let x=e.md.helpers.parseLinkTitle(s,u,i);for(;x.can_continue;){const h=a(o);if(h===null)break;s+=h,u=i,i=s.length,o++,x=e.md.helpers.parseLinkTitle(s,u,i,x)}let v;for(u<i&&b!==u&&x.ok?(v=x.str,u=x.pos):(v="",u=p,o=m);u<i;){const h=s.charCodeAt(u);if(!B(h))break;u++}if(u<i&&s.charCodeAt(u)!==10&&v)for(v="",u=p,o=m;u<i;){const h=s.charCodeAt(u);if(!B(h))break;u++}if(u<i&&s.charCodeAt(u)!==10)return!1;const g=So(s.slice(1,l));return g?(r||(typeof e.env.references>"u"&&(e.env.references={}),typeof e.env.references[g]>"u"&&(e.env.references[g]={title:v,href:d}),e.line=o),!0):!1}const ck=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],dk="[a-zA-Z_:][a-zA-Z0-9:._-]*",fk="[^\"'=<>`\\x00-\\x20]+",pk="'[^']*'",hk='"[^"]*"',mk="(?:"+fk+"|"+pk+"|"+hk+")",gk="(?:\\s+"+dk+"(?:\\s*=\\s*"+mk+")?)",kh="<[A-Za-z][A-Za-z0-9\\-]*"+gk+"*\\s*\\/?>",wh="<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",yk="<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->",bk="<[?][\\s\\S]*?[?]>",xk="<![A-Za-z][^>]*>",vk="<!\\[CDATA\\[[\\s\\S]*?\\]\\]>",kk=new RegExp("^(?:"+kh+"|"+wh+"|"+yk+"|"+bk+"|"+xk+"|"+vk+")"),wk=new RegExp("^(?:"+kh+"|"+wh+")"),Tt=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp("^</?("+ck.join("|")+")(?=(\\s|/?>|$))","i"),/^$/,!0],[new RegExp(wk.source+"\\s*$"),/^$/,!1]];function _k(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(u)!==60)return!1;let o=e.src.slice(u,i),a=0;for(;a<Tt.length&&!Tt[a][0].test(o);a++);if(a===Tt.length)return!1;if(r)return Tt[a][2];let s=n+1;if(!Tt[a][1].test(o)){for(;s<t&&!(e.sCount[s]<e.blkIndent);s++)if(u=e.bMarks[s]+e.tShift[s],i=e.eMarks[s],o=e.src.slice(u,i),Tt[a][1].test(o)){o.length!==0&&s++;break}}e.line=s;const l=e.push("html_block","",0);return l.map=[n,s],l.content=e.getLines(n,s,e.blkIndent,!0),!0}function Sk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let o=e.src.charCodeAt(u);if(o!==35||u>=i)return!1;let a=1;for(o=e.src.charCodeAt(++u);o===35&&u<i&&a<=6;)a++,o=e.src.charCodeAt(++u);if(a>6||u<i&&!B(o))return!1;if(r)return!0;i=e.skipSpacesBack(i,u);const s=e.skipCharsBack(i,35,u);s>u&&B(e.src.charCodeAt(s-1))&&(i=s),e.line=n+1;const l=e.push("heading_open","h"+String(a),1);l.markup="########".slice(0,a),l.map=[n,e.line];const c=e.push("inline","",0);c.content=e.src.slice(u,i).trim(),c.map=[n,e.line],c.children=[];const d=e.push("heading_close","h"+String(a),-1);return d.markup="########".slice(0,a),!0}function Ck(e,n,t){const r=e.md.block.ruler.getRules("paragraph");if(e.sCount[n]-e.blkIndent>=4)return!1;const u=e.parentType;e.parentType="paragraph";let i=0,o,a=n+1;for(;a<t&&!e.isEmpty(a);a++){if(e.sCount[a]-e.blkIndent>3)continue;if(e.sCount[a]>=e.blkIndent){let m=e.bMarks[a]+e.tShift[a];const b=e.eMarks[a];if(m<b&&(o=e.src.charCodeAt(m),(o===45||o===61)&&(m=e.skipChars(m,o),m=e.skipSpaces(m),m>=b))){i=o===61?1:2;break}}if(e.sCount[a]<0)continue;let p=!1;for(let m=0,b=r.length;m<b;m++)if(r[m](e,a,t,!0)){p=!0;break}if(p)break}if(!i)return!1;const s=e.getLines(n,a,e.blkIndent,!1).trim();e.line=a+1;const l=e.push("heading_open","h"+String(i),1);l.markup=String.fromCharCode(o),l.map=[n,e.line];const c=e.push("inline","",0);c.content=s,c.map=[n,e.line-1],c.children=[];const d=e.push("heading_close","h"+String(i),-1);return d.markup=String.fromCharCode(o),e.parentType=u,!0}function Ek(e,n,t){const r=e.md.block.ruler.getRules("paragraph"),u=e.parentType;let i=n+1;for(e.parentType="paragraph";i<t&&!e.isEmpty(i);i++){if(e.sCount[i]-e.blkIndent>3||e.sCount[i]<0)continue;let l=!1;for(let c=0,d=r.length;c<d;c++)if(r[c](e,i,t,!0)){l=!0;break}if(l)break}const o=e.getLines(n,i,e.blkIndent,!1).trim();e.line=i;const a=e.push("paragraph_open","p",1);a.map=[n,e.line];const s=e.push("inline","",0);return s.content=o,s.map=[n,e.line],s.children=[],e.push("paragraph_close","p",-1),e.parentType=u,!0}const ti=[["table",tk,["paragraph","reference"]],["code",rk],["fence",uk,["paragraph","reference","blockquote","list"]],["blockquote",ik,["paragraph","reference","blockquote","list"]],["hr",ok,["paragraph","reference","blockquote","list"]],["list",sk,["paragraph","reference","blockquote"]],["reference",lk],["html_block",_k,["paragraph","reference","blockquote"]],["heading",Sk,["paragraph","reference","blockquote"]],["lheading",Ck],["paragraph",Ek]];function Co(){this.ruler=new Ae;for(let e=0;e<ti.length;e++)this.ruler.push(ti[e][0],ti[e][1],{alt:(ti[e][2]||[]).slice()})}Co.prototype.tokenize=function(e,n,t){const r=this.ruler.getRules(""),u=r.length,i=e.md.options.maxNesting;let o=n,a=!1;for(;o<t&&(e.line=o=e.skipEmptyLines(o),!(o>=t||e.sCount[o]<e.blkIndent));){if(e.level>=i){e.line=t;break}const s=e.line;let l=!1;for(let c=0;c<u;c++)if(l=r[c](e,o,t,!1),l){if(s>=e.line)throw new Error("block rule didn't increment state.line");break}if(!l)throw new Error("none of the block rules matched");e.tight=!a,e.isEmpty(e.line-1)&&(a=!0),o=e.line,o<t&&e.isEmpty(o)&&(a=!0,o++,e.line=o)}};Co.prototype.parse=function(e,n,t,r){if(!e)return;const u=new this.State(e,n,t,r);this.tokenize(u,u.line,u.lineMax)};Co.prototype.State=yn;function Fu(e,n,t,r){this.src=e,this.env=t,this.md=n,this.tokens=r,this.tokens_meta=Array(r.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending="",this.pendingLevel=0,this.cache={},this.delimiters=[],this._prev_delimiters=[],this.backticks={},this.backticksScanned=!1,this.linkLevel=0}Fu.prototype.pushPending=function(){const e=new Xe("text","",0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending="",e};Fu.prototype.push=function(e,n,t){this.pending&&this.pushPending();const r=new Xe(e,n,t);let u=null;return t<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),r.level=this.level,t>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],u={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(r),this.tokens_meta.push(u),r};Fu.prototype.scanDelims=function(e,n){const t=this.posMax,r=this.src.charCodeAt(e),u=e>0?this.src.charCodeAt(e-1):32;let i=e;for(;i<t&&this.src.charCodeAt(i)===r;)i++;const o=i-e,a=i<t?this.src.charCodeAt(i):32,s=hu(u)||pu(String.fromCharCode(u)),l=hu(a)||pu(String.fromCharCode(a)),c=fu(u),d=fu(a),p=!d&&(!l||c||s),m=!c&&(!s||d||l);return{can_open:p&&(n||!m||s),can_close:m&&(n||!p||l),length:o}};Fu.prototype.Token=Xe;function Ak(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function Dk(e,n){let t=e.pos;for(;t<e.posMax&&!Ak(e.src.charCodeAt(t));)t++;return t===e.pos?!1:(n||(e.pending+=e.src.slice(e.pos,t)),e.pos=t,!0)}const Ik=/(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;function Tk(e,n){if(!e.md.options.linkify||e.linkLevel>0)return!1;const t=e.pos,r=e.posMax;if(t+3>r||e.src.charCodeAt(t)!==58||e.src.charCodeAt(t+1)!==47||e.src.charCodeAt(t+2)!==47)return!1;const u=e.pending.match(Ik);if(!u)return!1;const i=u[1],o=e.md.linkify.matchAtStart(e.src.slice(t-i.length));if(!o)return!1;let a=o.url;if(a.length<=i.length)return!1;a=a.replace(/\*+$/,"");const s=e.md.normalizeLink(a);if(!e.md.validateLink(s))return!1;if(!n){e.pending=e.pending.slice(0,-i.length);const l=e.push("link_open","a",1);l.attrs=[["href",s]],l.markup="linkify",l.info="auto";const c=e.push("text","",0);c.content=e.md.normalizeLinkText(a);const d=e.push("link_close","a",-1);d.markup="linkify",d.info="auto"}return e.pos+=a.length-i.length,!0}function Fk(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==10)return!1;const r=e.pending.length-1,u=e.posMax;if(!n)if(r>=0&&e.pending.charCodeAt(r)===32)if(r>=1&&e.pending.charCodeAt(r-1)===32){let i=r-1;for(;i>=1&&e.pending.charCodeAt(i-1)===32;)i--;e.pending=e.pending.slice(0,i),e.push("hardbreak","br",0)}else e.pending=e.pending.slice(0,-1),e.push("softbreak","br",0);else e.push("softbreak","br",0);for(t++;t<u&&B(e.src.charCodeAt(t));)t++;return e.pos=t,!0}const Dl=[];for(let e=0;e<256;e++)Dl.push(0);"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e){Dl[e.charCodeAt(0)]=1});function Pk(e,n){let t=e.pos;const r=e.posMax;if(e.src.charCodeAt(t)!==92||(t++,t>=r))return!1;let u=e.src.charCodeAt(t);if(u===10){for(n||e.push("hardbreak","br",0),t++;t<r&&(u=e.src.charCodeAt(t),!!B(u));)t++;return e.pos=t,!0}let i=e.src[t];if(u>=55296&&u<=56319&&t+1<r){const a=e.src.charCodeAt(t+1);a>=56320&&a<=57343&&(i+=e.src[t+1],t++)}const o="\\"+i;if(!n){const a=e.push("text_special","",0);u<256&&Dl[u]!==0?a.content=i:a.content=o,a.markup=o,a.info="escape"}return e.pos=t+1,!0}function Rk(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==96)return!1;const u=t;t++;const i=e.posMax;for(;t<i&&e.src.charCodeAt(t)===96;)t++;const o=e.src.slice(u,t),a=o.length;if(e.backticksScanned&&(e.backticks[a]||0)<=u)return n||(e.pending+=o),e.pos+=a,!0;let s=t,l;for(;(l=e.src.indexOf("`",s))!==-1;){for(s=l+1;s<i&&e.src.charCodeAt(s)===96;)s++;const c=s-l;if(c===a){if(!n){const d=e.push("code_inline","code",0);d.markup=o,d.content=e.src.slice(t,l).replace(/\n/g," ").replace(/^ (.+) $/,"$1")}return e.pos=s,!0}e.backticks[c]=l}return e.backticksScanned=!0,n||(e.pending+=o),e.pos+=a,!0}function Nk(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==126)return!1;const u=e.scanDelims(e.pos,!0);let i=u.length;const o=String.fromCharCode(r);if(i<2)return!1;let a;i%2&&(a=e.push("text","",0),a.content=o,i--);for(let s=0;s<i;s+=2)a=e.push("text","",0),a.content=o+o,e.delimiters.push({marker:r,length:0,token:e.tokens.length-1,end:-1,open:u.can_open,close:u.can_close});return e.pos+=u.length,!0}function _d(e,n){let t;const r=[],u=n.length;for(let i=0;i<u;i++){const o=n[i];if(o.marker!==126||o.end===-1)continue;const a=n[o.end];t=e.tokens[o.token],t.type="s_open",t.tag="s",t.nesting=1,t.markup="~~",t.content="",t=e.tokens[a.token],t.type="s_close",t.tag="s",t.nesting=-1,t.markup="~~",t.content="",e.tokens[a.token-1].type==="text"&&e.tokens[a.token-1].content==="~"&&r.push(a.token-1)}for(;r.length;){const i=r.pop();let o=i+1;for(;o<e.tokens.length&&e.tokens[o].type==="s_close";)o++;o--,i!==o&&(t=e.tokens[o],e.tokens[o]=e.tokens[i],e.tokens[i]=t)}}function Lk(e){const n=e.tokens_meta,t=e.tokens_meta.length;_d(e,e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&_d(e,n[r].delimiters)}const _h={tokenize:Nk,postProcess:Lk};function jk(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==95&&r!==42)return!1;const u=e.scanDelims(e.pos,r===42);for(let i=0;i<u.length;i++){const o=e.push("text","",0);o.content=String.fromCharCode(r),e.delimiters.push({marker:r,length:u.length,token:e.tokens.length-1,end:-1,open:u.can_open,close:u.can_close})}return e.pos+=u.length,!0}function Sd(e,n){const t=n.length;for(let r=t-1;r>=0;r--){const u=n[r];if(u.marker!==95&&u.marker!==42||u.end===-1)continue;const i=n[u.end],o=r>0&&n[r-1].end===u.end+1&&n[r-1].marker===u.marker&&n[r-1].token===u.token-1&&n[u.end+1].token===i.token+1,a=String.fromCharCode(u.marker),s=e.tokens[u.token];s.type=o?"strong_open":"em_open",s.tag=o?"strong":"em",s.nesting=1,s.markup=o?a+a:a,s.content="";const l=e.tokens[i.token];l.type=o?"strong_close":"em_close",l.tag=o?"strong":"em",l.nesting=-1,l.markup=o?a+a:a,l.content="",o&&(e.tokens[n[r-1].token].content="",e.tokens[n[u.end+1].token].content="",r--)}}function Ok(e){const n=e.tokens_meta,t=e.tokens_meta.length;Sd(e,e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&Sd(e,n[r].delimiters)}const Sh={tokenize:jk,postProcess:Ok};function Mk(e,n){let t,r,u,i,o="",a="",s=e.pos,l=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;const c=e.pos,d=e.posMax,p=e.pos+1,m=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(m<0)return!1;let b=m+1;if(b<d&&e.src.charCodeAt(b)===40){for(l=!1,b++;b<d&&(t=e.src.charCodeAt(b),!(!B(t)&&t!==10));b++);if(b>=d)return!1;if(s=b,u=e.md.helpers.parseLinkDestination(e.src,b,e.posMax),u.ok){for(o=e.md.normalizeLink(u.str),e.md.validateLink(o)?b=u.pos:o="",s=b;b<d&&(t=e.src.charCodeAt(b),!(!B(t)&&t!==10));b++);if(u=e.md.helpers.parseLinkTitle(e.src,b,e.posMax),b<d&&s!==b&&u.ok)for(a=u.str,b=u.pos;b<d&&(t=e.src.charCodeAt(b),!(!B(t)&&t!==10));b++);}(b>=d||e.src.charCodeAt(b)!==41)&&(l=!0),b++}if(l){if(typeof e.env.references>"u")return!1;if(b<d&&e.src.charCodeAt(b)===91?(s=b+1,b=e.md.helpers.parseLinkLabel(e,b),b>=0?r=e.src.slice(s,b++):b=m+1):b=m+1,r||(r=e.src.slice(p,m)),i=e.env.references[So(r)],!i)return e.pos=c,!1;o=i.href,a=i.title}if(!n){e.pos=p,e.posMax=m;const x=e.push("link_open","a",1),v=[["href",o]];x.attrs=v,a&&v.push(["title",a]),e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push("link_close","a",-1)}return e.pos=b,e.posMax=d,!0}function Bk(e,n){let t,r,u,i,o,a,s,l,c="";const d=e.pos,p=e.posMax;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;const m=e.pos+2,b=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(b<0)return!1;if(i=b+1,i<p&&e.src.charCodeAt(i)===40){for(i++;i<p&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);if(i>=p)return!1;for(l=i,a=e.md.helpers.parseLinkDestination(e.src,i,e.posMax),a.ok&&(c=e.md.normalizeLink(a.str),e.md.validateLink(c)?i=a.pos:c=""),l=i;i<p&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);if(a=e.md.helpers.parseLinkTitle(e.src,i,e.posMax),i<p&&l!==i&&a.ok)for(s=a.str,i=a.pos;i<p&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);else s="";if(i>=p||e.src.charCodeAt(i)!==41)return e.pos=d,!1;i++}else{if(typeof e.env.references>"u")return!1;if(i<p&&e.src.charCodeAt(i)===91?(l=i+1,i=e.md.helpers.parseLinkLabel(e,i),i>=0?u=e.src.slice(l,i++):i=b+1):i=b+1,u||(u=e.src.slice(m,b)),o=e.env.references[So(u)],!o)return e.pos=d,!1;c=o.href,s=o.title}if(!n){r=e.src.slice(m,b);const x=[];e.md.inline.parse(r,e.md,e.env,x);const v=e.push("image","img",0),g=[["src",c],["alt",""]];v.attrs=g,v.children=x,v.content=r,s&&g.push(["title",s])}return e.pos=i,e.posMax=p,!0}const zk=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,Hk=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;function $k(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==60)return!1;const r=e.pos,u=e.posMax;for(;;){if(++t>=u)return!1;const o=e.src.charCodeAt(t);if(o===60)return!1;if(o===62)break}const i=e.src.slice(r+1,t);if(Hk.test(i)){const o=e.md.normalizeLink(i);if(!e.md.validateLink(o))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",o]],a.markup="autolink",a.info="auto";const s=e.push("text","",0);s.content=e.md.normalizeLinkText(i);const l=e.push("link_close","a",-1);l.markup="autolink",l.info="auto"}return e.pos+=i.length+2,!0}if(zk.test(i)){const o=e.md.normalizeLink("mailto:"+i);if(!e.md.validateLink(o))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",o]],a.markup="autolink",a.info="auto";const s=e.push("text","",0);s.content=e.md.normalizeLinkText(i);const l=e.push("link_close","a",-1);l.markup="autolink",l.info="auto"}return e.pos+=i.length+2,!0}return!1}function Uk(e){return/^<a[>\s]/i.test(e)}function qk(e){return/^<\/a\s*>/i.test(e)}function Wk(e){const n=e|32;return n>=97&&n<=122}function Gk(e,n){if(!e.md.options.html)return!1;const t=e.posMax,r=e.pos;if(e.src.charCodeAt(r)!==60||r+2>=t)return!1;const u=e.src.charCodeAt(r+1);if(u!==33&&u!==63&&u!==47&&!Wk(u))return!1;const i=e.src.slice(r).match(kk);if(!i)return!1;if(!n){const o=e.push("html_inline","",0);o.content=i[0],Uk(o.content)&&e.linkLevel++,qk(o.content)&&e.linkLevel--}return e.pos+=i[0].length,!0}const Vk=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,Qk=/^&([a-z][a-z0-9]{1,31});/i;function Yk(e,n){const t=e.pos,r=e.posMax;if(e.src.charCodeAt(t)!==38||t+1>=r)return!1;if(e.src.charCodeAt(t+1)===35){const i=e.src.slice(t).match(Vk);if(i){if(!n){const o=i[1][0].toLowerCase()==="x"?parseInt(i[1].slice(1),16):parseInt(i[1],10),a=e.push("text_special","",0);a.content=El(o)?Zi(o):Zi(65533),a.markup=i[0],a.info="entity"}return e.pos+=i[0].length,!0}}else{const i=e.src.slice(t).match(Qk);if(i){const o=gh(i[0]);if(o!==i[0]){if(!n){const a=e.push("text_special","",0);a.content=o,a.markup=i[0],a.info="entity"}return e.pos+=i[0].length,!0}}}return!1}function Cd(e){const n={},t=e.length;if(!t)return;let r=0,u=-2;const i=[];for(let o=0;o<t;o++){const a=e[o];if(i.push(0),(e[r].marker!==a.marker||u!==a.token-1)&&(r=o),u=a.token,a.length=a.length||0,!a.close)continue;n.hasOwnProperty(a.marker)||(n[a.marker]=[-1,-1,-1,-1,-1,-1]);const s=n[a.marker][(a.open?3:0)+a.length%3];let l=r-i[r]-1,c=l;for(;l>s;l-=i[l]+1){const d=e[l];if(d.marker===a.marker&&d.open&&d.end<0){let p=!1;if((d.close||a.open)&&(d.length+a.length)%3===0&&(d.length%3!==0||a.length%3!==0)&&(p=!0),!p){const m=l>0&&!e[l-1].open?i[l-1]+1:0;i[o]=o-l+m,i[l]=m,a.open=!1,d.end=o,d.close=!1,c=-1,u=-2;break}}}c!==-1&&(n[a.marker][(a.open?3:0)+(a.length||0)%3]=c)}}function Kk(e){const n=e.tokens_meta,t=e.tokens_meta.length;Cd(e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&Cd(n[r].delimiters)}function Jk(e){let n,t,r=0;const u=e.tokens,i=e.tokens.length;for(n=t=0;n<i;n++)u[n].nesting<0&&r--,u[n].level=r,u[n].nesting>0&&r++,u[n].type==="text"&&n+1<i&&u[n+1].type==="text"?u[n+1].content=u[n].content+u[n+1].content:(n!==t&&(u[t]=u[n]),t++);n!==t&&(u.length=t)}const sa=[["text",Dk],["linkify",Tk],["newline",Fk],["escape",Pk],["backticks",Rk],["strikethrough",_h.tokenize],["emphasis",Sh.tokenize],["link",Mk],["image",Bk],["autolink",$k],["html_inline",Gk],["entity",Yk]],la=[["balance_pairs",Kk],["strikethrough",_h.postProcess],["emphasis",Sh.postProcess],["fragments_join",Jk]];function Pu(){this.ruler=new Ae;for(let e=0;e<sa.length;e++)this.ruler.push(sa[e][0],sa[e][1]);this.ruler2=new Ae;for(let e=0;e<la.length;e++)this.ruler2.push(la[e][0],la[e][1])}Pu.prototype.skipToken=function(e){const n=e.pos,t=this.ruler.getRules(""),r=t.length,u=e.md.options.maxNesting,i=e.cache;if(typeof i[n]<"u"){e.pos=i[n];return}let o=!1;if(e.level<u){for(let a=0;a<r;a++)if(e.level++,o=t[a](e,!0),e.level--,o){if(n>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}else e.pos=e.posMax;o||e.pos++,i[n]=e.pos};Pu.prototype.tokenize=function(e){const n=this.ruler.getRules(""),t=n.length,r=e.posMax,u=e.md.options.maxNesting;for(;e.pos<r;){const i=e.pos;let o=!1;if(e.level<u){for(let a=0;a<t;a++)if(o=n[a](e,!1),o){if(i>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}if(o){if(e.pos>=r)break;continue}e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()};Pu.prototype.parse=function(e,n,t,r){const u=new this.State(e,n,t,r);this.tokenize(u);const i=this.ruler2.getRules(""),o=i.length;for(let a=0;a<o;a++)i[a](u)};Pu.prototype.State=Fu;function Zk(e){const n={};e=e||{},n.src_Any=dh.source,n.src_Cc=fh.source,n.src_Z=hh.source,n.src_P=Sl.source,n.src_ZPCc=[n.src_Z,n.src_P,n.src_Cc].join("|"),n.src_ZCc=[n.src_Z,n.src_Cc].join("|");const t="[><｜]";return n.src_pseudo_letter="(?:(?!"+t+"|"+n.src_ZPCc+")"+n.src_Any+")",n.src_ip4="(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)",n.src_auth="(?:(?:(?!"+n.src_ZCc+"|[@/\\[\\]()]).)+@)?",n.src_port="(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?",n.src_host_terminator="(?=$|"+t+"|"+n.src_ZPCc+")(?!"+(e["---"]?"-(?!--)|":"-|")+"_|:\\d|\\.-|\\.(?!$|"+n.src_ZPCc+"))",n.src_path="(?:[/?#](?:(?!"+n.src_ZCc+"|"+t+`|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!`+n.src_ZCc+"|\\]).)*\\]|\\((?:(?!"+n.src_ZCc+"|[)]).)*\\)|\\{(?:(?!"+n.src_ZCc+'|[}]).)*\\}|\\"(?:(?!'+n.src_ZCc+`|["]).)+\\"|\\'(?:(?!`+n.src_ZCc+"|[']).)+\\'|\\'(?="+n.src_pseudo_letter+"|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!"+n.src_ZCc+"|[.]|$)|"+(e["---"]?"\\-(?!--(?:[^-]|$))(?:-*)|":"\\-+|")+",(?!"+n.src_ZCc+"|$)|;(?!"+n.src_ZCc+"|$)|\\!+(?!"+n.src_ZCc+"|[!]|$)|\\?(?!"+n.src_ZCc+"|[?]|$))+|\\/)?",n.src_email_name='[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*',n.src_xn="xn--[a-z0-9\\-]{1,59}",n.src_domain_root="(?:"+n.src_xn+"|"+n.src_pseudo_letter+"{1,63})",n.src_domain="(?:"+n.src_xn+"|(?:"+n.src_pseudo_letter+")|(?:"+n.src_pseudo_letter+"(?:-|"+n.src_pseudo_letter+"){0,61}"+n.src_pseudo_letter+"))",n.src_host="(?:(?:(?:(?:"+n.src_domain+")\\.)*"+n.src_domain+"))",n.tpl_host_fuzzy="(?:"+n.src_ip4+"|(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%)))",n.tpl_host_no_ip_fuzzy="(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%))",n.src_host_strict=n.src_host+n.src_host_terminator,n.tpl_host_fuzzy_strict=n.tpl_host_fuzzy+n.src_host_terminator,n.src_host_port_strict=n.src_host+n.src_port+n.src_host_terminator,n.tpl_host_port_fuzzy_strict=n.tpl_host_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_port_no_ip_fuzzy_strict=n.tpl_host_no_ip_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_fuzzy_test="localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:"+n.src_ZPCc+"|>|$))",n.tpl_email_fuzzy="(^|"+t+'|"|\\(|'+n.src_ZCc+")("+n.src_email_name+"@"+n.tpl_host_fuzzy_strict+")",n.tpl_link_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_fuzzy_strict+n.src_path+")",n.tpl_link_no_ip_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_no_ip_fuzzy_strict+n.src_path+")",n}function fs(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){t&&Object.keys(t).forEach(function(r){e[r]=t[r]})}),e}function Eo(e){return Object.prototype.toString.call(e)}function Xk(e){return Eo(e)==="[object String]"}function e6(e){return Eo(e)==="[object Object]"}function n6(e){return Eo(e)==="[object RegExp]"}function Ed(e){return Eo(e)==="[object Function]"}function t6(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}const Ch={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1};function r6(e){return Object.keys(e||{}).reduce(function(n,t){return n||Ch.hasOwnProperty(t)},!1)}const u6={"http:":{validate:function(e,n,t){const r=e.slice(n);return t.re.http||(t.re.http=new RegExp("^\\/\\/"+t.re.src_auth+t.re.src_host_port_strict+t.re.src_path,"i")),t.re.http.test(r)?r.match(t.re.http)[0].length:0}},"https:":"http:","ftp:":"http:","//":{validate:function(e,n,t){const r=e.slice(n);return t.re.no_http||(t.re.no_http=new RegExp("^"+t.re.src_auth+"(?:localhost|(?:(?:"+t.re.src_domain+")\\.)+"+t.re.src_domain_root+")"+t.re.src_port+t.re.src_host_terminator+t.re.src_path,"i")),t.re.no_http.test(r)?n>=3&&e[n-3]===":"||n>=3&&e[n-3]==="/"?0:r.match(t.re.no_http)[0].length:0}},"mailto:":{validate:function(e,n,t){const r=e.slice(n);return t.re.mailto||(t.re.mailto=new RegExp("^"+t.re.src_email_name+"@"+t.re.src_host_strict,"i")),t.re.mailto.test(r)?r.match(t.re.mailto)[0].length:0}}},i6="a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",o6="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");function a6(e){e.__index__=-1,e.__text_cache__=""}function s6(e){return function(n,t){const r=n.slice(t);return e.test(r)?r.match(e)[0].length:0}}function Ad(){return function(e,n){n.normalize(e)}}function Xi(e){const n=e.re=Zk(e.__opts__),t=e.__tlds__.slice();e.onCompile(),e.__tlds_replaced__||t.push(i6),t.push(n.src_xn),n.src_tlds=t.join("|");function r(a){return a.replace("%TLDS%",n.src_tlds)}n.email_fuzzy=RegExp(r(n.tpl_email_fuzzy),"i"),n.link_fuzzy=RegExp(r(n.tpl_link_fuzzy),"i"),n.link_no_ip_fuzzy=RegExp(r(n.tpl_link_no_ip_fuzzy),"i"),n.host_fuzzy_test=RegExp(r(n.tpl_host_fuzzy_test),"i");const u=[];e.__compiled__={};function i(a,s){throw new Error('(LinkifyIt) Invalid schema "'+a+'": '+s)}Object.keys(e.__schemas__).forEach(function(a){const s=e.__schemas__[a];if(s===null)return;const l={validate:null,link:null};if(e.__compiled__[a]=l,e6(s)){n6(s.validate)?l.validate=s6(s.validate):Ed(s.validate)?l.validate=s.validate:i(a,s),Ed(s.normalize)?l.normalize=s.normalize:s.normalize?i(a,s):l.normalize=Ad();return}if(Xk(s)){u.push(a);return}i(a,s)}),u.forEach(function(a){e.__compiled__[e.__schemas__[a]]&&(e.__compiled__[a].validate=e.__compiled__[e.__schemas__[a]].validate,e.__compiled__[a].normalize=e.__compiled__[e.__schemas__[a]].normalize)}),e.__compiled__[""]={validate:null,normalize:Ad()};const o=Object.keys(e.__compiled__).filter(function(a){return a.length>0&&e.__compiled__[a]}).map(t6).join("|");e.re.schema_test=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+o+")","i"),e.re.schema_search=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+o+")","ig"),e.re.schema_at_start=RegExp("^"+e.re.schema_search.source,"i"),e.re.pretest=RegExp("("+e.re.schema_test.source+")|("+e.re.host_fuzzy_test.source+")|@","i"),a6(e)}function l6(e,n){const t=e.__index__,r=e.__last_index__,u=e.__text_cache__.slice(t,r);this.schema=e.__schema__.toLowerCase(),this.index=t+n,this.lastIndex=r+n,this.raw=u,this.text=u,this.url=u}function ps(e,n){const t=new l6(e,n);return e.__compiled__[t.schema].normalize(t,e),t}function Re(e,n){if(!(this instanceof Re))return new Re(e,n);n||r6(e)&&(n=e,e={}),this.__opts__=fs({},Ch,n),this.__index__=-1,this.__last_index__=-1,this.__schema__="",this.__text_cache__="",this.__schemas__=fs({},u6,e),this.__compiled__={},this.__tlds__=o6,this.__tlds_replaced__=!1,this.re={},Xi(this)}Re.prototype.add=function(n,t){return this.__schemas__[n]=t,Xi(this),this};Re.prototype.set=function(n){return this.__opts__=fs(this.__opts__,n),this};Re.prototype.test=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return!1;let t,r,u,i,o,a,s,l,c;if(this.re.schema_test.test(n)){for(s=this.re.schema_search,s.lastIndex=0;(t=s.exec(n))!==null;)if(i=this.testSchemaAt(n,t[2],s.lastIndex),i){this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+i;break}}return this.__opts__.fuzzyLink&&this.__compiled__["http:"]&&(l=n.search(this.re.host_fuzzy_test),l>=0&&(this.__index__<0||l<this.__index__)&&(r=n.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy))!==null&&(o=r.index+r[1].length,(this.__index__<0||o<this.__index__)&&(this.__schema__="",this.__index__=o,this.__last_index__=r.index+r[0].length))),this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"]&&(c=n.indexOf("@"),c>=0&&(u=n.match(this.re.email_fuzzy))!==null&&(o=u.index+u[1].length,a=u.index+u[0].length,(this.__index__<0||o<this.__index__||o===this.__index__&&a>this.__last_index__)&&(this.__schema__="mailto:",this.__index__=o,this.__last_index__=a))),this.__index__>=0};Re.prototype.pretest=function(n){return this.re.pretest.test(n)};Re.prototype.testSchemaAt=function(n,t,r){return this.__compiled__[t.toLowerCase()]?this.__compiled__[t.toLowerCase()].validate(n,r,this):0};Re.prototype.match=function(n){const t=[];let r=0;this.__index__>=0&&this.__text_cache__===n&&(t.push(ps(this,r)),r=this.__last_index__);let u=r?n.slice(r):n;for(;this.test(u);)t.push(ps(this,r)),u=u.slice(this.__last_index__),r+=this.__last_index__;return t.length?t:null};Re.prototype.matchAtStart=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return null;const t=this.re.schema_at_start.exec(n);if(!t)return null;const r=this.testSchemaAt(n,t[2],t[0].length);return r?(this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+r,ps(this,0)):null};Re.prototype.tlds=function(n,t){return n=Array.isArray(n)?n:[n],t?(this.__tlds__=this.__tlds__.concat(n).sort().filter(function(r,u,i){return r!==i[u-1]}).reverse(),Xi(this),this):(this.__tlds__=n.slice(),this.__tlds_replaced__=!0,Xi(this),this)};Re.prototype.normalize=function(n){n.schema||(n.url="http://"+n.url),n.schema==="mailto:"&&!/^mailto:/i.test(n.url)&&(n.url="mailto:"+n.url)};Re.prototype.onCompile=function(){};const Zt=2147483647,un=36,Il=1,mu=26,c6=38,d6=700,Eh=72,Ah=128,Dh="-",f6=/^xn--/,p6=/[^\0-\x7F]/,h6=/[\x2E\u3002\uFF0E\uFF61]/g,m6={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},ca=un-Il,on=Math.floor,da=String.fromCharCode;function jn(e){throw new RangeError(m6[e])}function g6(e,n){const t=[];let r=e.length;for(;r--;)t[r]=n(e[r]);return t}function Ih(e,n){const t=e.split("@");let r="";t.length>1&&(r=t[0]+"@",e=t[1]),e=e.replace(h6,".");const u=e.split("."),i=g6(u,n).join(".");return r+i}function y6(e){const n=[];let t=0;const r=e.length;for(;t<r;){const u=e.charCodeAt(t++);if(u>=55296&&u<=56319&&t<r){const i=e.charCodeAt(t++);(i&64512)==56320?n.push(((u&1023)<<10)+(i&1023)+65536):(n.push(u),t--)}else n.push(u)}return n}const b6=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:un},Dd=function(e,n){return e+22+75*(e<26)-((n!=0)<<5)},Th=function(e,n,t){let r=0;for(e=t?on(e/d6):e>>1,e+=on(e/n);e>ca*mu>>1;r+=un)e=on(e/ca);return on(r+(ca+1)*e/(e+c6))},x6=function(e){const n=[],t=e.length;let r=0,u=Ah,i=Eh,o=e.lastIndexOf(Dh);o<0&&(o=0);for(let a=0;a<o;++a)e.charCodeAt(a)>=128&&jn("not-basic"),n.push(e.charCodeAt(a));for(let a=o>0?o+1:0;a<t;){const s=r;for(let c=1,d=un;;d+=un){a>=t&&jn("invalid-input");const p=b6(e.charCodeAt(a++));p>=un&&jn("invalid-input"),p>on((Zt-r)/c)&&jn("overflow"),r+=p*c;const m=d<=i?Il:d>=i+mu?mu:d-i;if(p<m)break;const b=un-m;c>on(Zt/b)&&jn("overflow"),c*=b}const l=n.length+1;i=Th(r-s,l,s==0),on(r/l)>Zt-u&&jn("overflow"),u+=on(r/l),r%=l,n.splice(r++,0,u)}return String.fromCodePoint(...n)},v6=function(e){const n=[];e=y6(e);const t=e.length;let r=Ah,u=0,i=Eh;for(const s of e)s<128&&n.push(da(s));const o=n.length;let a=o;for(o&&n.push(Dh);a<t;){let s=Zt;for(const c of e)c>=r&&c<s&&(s=c);const l=a+1;s-r>on((Zt-u)/l)&&jn("overflow"),u+=(s-r)*l,r=s;for(const c of e)if(c<r&&++u>Zt&&jn("overflow"),c===r){let d=u;for(let p=un;;p+=un){const m=p<=i?Il:p>=i+mu?mu:p-i;if(d<m)break;const b=d-m,x=un-m;n.push(da(Dd(m+b%x,0))),d=on(b/x)}n.push(da(Dd(d,0))),i=Th(u,l,a===o),u=0,++a}++u,++r}return n.join("")},k6=function(e){return Ih(e,function(n){return f6.test(n)?x6(n.slice(4).toLowerCase()):n})},w6=function(e){return Ih(e,function(n){return p6.test(n)?"xn--"+v6(n):n})},Fh={toASCII:w6,toUnicode:k6},_6={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},S6={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","fragments_join"]}}},C6={options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","fragments_join"]}}},E6={default:_6,zero:S6,commonmark:C6},A6=/^(vbscript|javascript|file|data):/,D6=/^data:image\/(gif|png|jpeg|webp);/;function I6(e){const n=e.trim().toLowerCase();return A6.test(n)?D6.test(n):!0}const Ph=["http:","https:","mailto:"];function T6(e){const n=_l(e,!0);if(n.hostname&&(!n.protocol||Ph.indexOf(n.protocol)>=0))try{n.hostname=Fh.toASCII(n.hostname)}catch{}return Tu(wl(n))}function F6(e){const n=_l(e,!0);if(n.hostname&&(!n.protocol||Ph.indexOf(n.protocol)>=0))try{n.hostname=Fh.toUnicode(n.hostname)}catch{}return cr(wl(n),cr.defaultChars+"%")}function Ue(e,n){if(!(this instanceof Ue))return new Ue(e,n);n||Cl(e)||(n=e||{},e="default"),this.inline=new Pu,this.block=new Co,this.core=new Al,this.renderer=new br,this.linkify=new Re,this.validateLink=I6,this.normalizeLink=T6,this.normalizeLinkText=F6,this.utils=Fv,this.helpers=_o({},Lv),this.options={},this.configure(e),n&&this.set(n)}Ue.prototype.set=function(e){return _o(this.options,e),this};Ue.prototype.configure=function(e){const n=this;if(Cl(e)){const t=e;if(e=E6[t],!e)throw new Error('Wrong `markdown-it` preset "'+t+'", check name')}if(!e)throw new Error("Wrong `markdown-it` preset, can't be empty");return e.options&&n.set(e.options),e.components&&Object.keys(e.components).forEach(function(t){e.components[t].rules&&n[t].ruler.enableOnly(e.components[t].rules),e.components[t].rules2&&n[t].ruler2.enableOnly(e.components[t].rules2)}),this};Ue.prototype.enable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(u){t=t.concat(this[u].ruler.enable(e,!0))},this),t=t.concat(this.inline.ruler2.enable(e,!0));const r=e.filter(function(u){return t.indexOf(u)<0});if(r.length&&!n)throw new Error("MarkdownIt. Failed to enable unknown rule(s): "+r);return this};Ue.prototype.disable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(u){t=t.concat(this[u].ruler.disable(e,!0))},this),t=t.concat(this.inline.ruler2.disable(e,!0));const r=e.filter(function(u){return t.indexOf(u)<0});if(r.length&&!n)throw new Error("MarkdownIt. Failed to disable unknown rule(s): "+r);return this};Ue.prototype.use=function(e){const n=[this].concat(Array.prototype.slice.call(arguments,1));return e.apply(e,n),this};Ue.prototype.parse=function(e,n){if(typeof e!="string")throw new Error("Input data should be a String");const t=new this.core.State(e,this,n);return this.core.process(t),t.tokens};Ue.prototype.render=function(e,n){return n=n||{},this.renderer.render(this.parse(e,n),this.options,n)};Ue.prototype.parseInline=function(e,n){const t=new this.core.State(e,this,n);return t.inlineMode=!0,this.core.process(t),t.tokens};Ue.prototype.renderInline=function(e,n){return n=n||{},this.renderer.render(this.parseInline(e,n),this.options,n)};const P6={"airgapped-supply-chain-trust":["/diagrams/airgapped-supply-chain-trust/0.svg","/diagrams/airgapped-supply-chain-trust/1.svg","/diagrams/airgapped-supply-chain-trust/2.svg","/diagrams/airgapped-supply-chain-trust/3.svg","/diagrams/airgapped-supply-chain-trust/4.svg","/diagrams/airgapped-supply-chain-trust/5.svg","/diagrams/airgapped-supply-chain-trust/6.svg"],"android-skill-router":["/diagrams/android-skill-router/0.svg"],"enqueue-retry-dedup":["/diagrams/enqueue-retry-dedup/0.svg","/diagrams/enqueue-retry-dedup/1.svg"],"go-fsync-data-loss":["/diagrams/go-fsync-data-loss/0.svg","/diagrams/go-fsync-data-loss/1.svg"],"interacitve-computing-environments":["/diagrams/interacitve-computing-environments/0.svg"],"three-ways-chaos-tests-lie":["/diagrams/three-ways-chaos-tests-lie/0.svg","/diagrams/three-ways-chaos-tests-lie/1.svg","/diagrams/three-ways-chaos-tests-lie/2.svg"]},R6=320,N6=new Set(["","text","txt","plain","plaintext"]);function L6(e){return typeof e=="string"?e.split("T")[0]:e instanceof Date?e.toISOString().split("T")[0]:String(e).split("T")[0]}function j6(e,n="Diagram"){const t=n.replace(/"/g,"&quot;"),r=e.replace(/"/g,"&quot;");return`<figure class="mermaid-figure" data-diagram-src="${r}" role="button" tabindex="0" aria-label="Expand diagram">
  <div class="mermaid-scroll">
    <img src="${r}" alt="${t}" class="mermaid-diagram" loading="lazy" draggable="false" />
  </div>
  <span class="mermaid-expand-hint">Click to expand</span>
</figure>`}function O6(e){return e.toLowerCase().replace(/<[^>]+>/g,"").replace(/[^a-z0-9\s-]/g,"").trim().replace(/\s+/g,"-").replace(/-+/g,"-")||"section"}function fa(e){return((e==null?void 0:e.children)??[]).filter(n=>n.type==="text"||n.type==="code_inline").map(n=>n.content).join("")}function M6(e){const n=(e==null?void 0:e.children)??[];return n.length<3?!1:n.filter(r=>r.type==="em_open").length===1&&n[0].type==="em_open"&&n[n.length-1].type==="em_close"}function B6(e=[],n=[]){let t=0;const r=new Ue({html:!0,breaks:!0,linkify:!0,typographer:!0});return r.core.ruler.push("post_structure",u=>{var s;const i=u.tokens,o=new Map;let a=!0;for(let l=0;l<i.length;l++){const c=i[l];if(c.type==="heading_open"&&(c.tag==="h2"||c.tag==="h3")){const d=fa(i[l+1]),p=O6(d),m=o.get(p)??0;o.set(p,m+1);const b=m?`${p}-${m+1}`:p;c.attrSet("id",b),c.tag==="h2"&&n.push({id:b,text:d})}if(c.type==="paragraph_open"&&c.level===0){const d=i[l+1];if(M6(d)){const p=/^figure:/i.test(fa(d).trim());c.attrJoin("class",p?"post-caption":"post-aside")}else a&&fa(d).length<=R6&&((s=i[l+3])==null?void 0:s.type)==="paragraph_open"&&c.attrJoin("class","post-lede")}c.level===0&&c.nesting!==-1&&c.type!=="inline"&&(a&&c.type==="heading_open"&&c.tag==="h1"||(a=!1))}}),r.renderer.rules.table_open=()=>`<div class="table-scroll"><table>
`,r.renderer.rules.table_close=()=>`</table></div>
`,r.renderer.rules.fence=(u,i)=>{const o=u[i],a=(o.info||"").trim().split(/\s+/)[0].toLowerCase();if(a==="mermaid"){const c=e[t++];return c?j6(c):`<div class="mermaid">
${r.utils.escapeHtml(o.content)}
</div>`}const s=N6.has(a)?"":r.utils.escapeHtml(a),l=a?` class="language-${r.utils.escapeHtml(a)}"`:"";return`<div class="code-block">
  <div class="code-block-bar"><span class="code-block-lang">${s}</span><button type="button" class="code-copy" aria-label="Copy code">Copy</button></div>
  <pre><code${l}>${r.utils.escapeHtml(o.content)}</code></pre>
</div>
`},r}function z6(e,n){const t=P6[n]??[],r=[];return{html:B6(t,r).render(e).replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i,""),headings:r}}function Rh(e,n){const{attributes:t,body:r}=qx(n),{html:u,headings:i}=z6(r,e);return{slug:e,title:t.title,date:L6(t.date),content:u,headings:i,description:t.description||r.slice(0,150)+"...",tag:t.tag,ogImage:t.ogImage,isNew:new Date(t.date)>new Date(Date.now()-7*24*60*60*1e3)}}async function Nh(){return Object.entries(Object.assign({"../content/blog/airgapped-supply-chain-trust.md":yp,"../content/blog/android-skill-router.md":bp,"../content/blog/blog-ssh-executor.md":xp,"../content/blog/enqueue-retry-dedup.md":vp,"../content/blog/fuss-t4-data-loss-bug.md":kp,"../content/blog/go-fsync-data-loss.md":wp,"../content/blog/interacitve-computing-environments.md":_p,"../content/blog/kriyanshii.md":Sp,"../content/blog/open-source-contributions.md":Cp,"../content/blog/partial-success.md":Ep,"../content/blog/three-ways-chaos-tests-lie.md":Ap,"../content/blog/year-in-review-2026.md":Dp})).map(([t,r])=>{if(typeof r!="string")return console.error("Unexpected content type for",t),null;const i=(t.split("/").pop()||"").replace(/\.md$/,"");try{return Rh(i,r)}catch(o){return console.error("Error processing",t,o),null}}).filter(t=>t!==null).sort((t,r)=>new Date(r.date).getTime()-new Date(t.date).getTime())}async function H6(e){const n=Object.assign({"../content/blog/airgapped-supply-chain-trust.md":yp,"../content/blog/android-skill-router.md":bp,"../content/blog/blog-ssh-executor.md":xp,"../content/blog/enqueue-retry-dedup.md":vp,"../content/blog/fuss-t4-data-loss-bug.md":kp,"../content/blog/go-fsync-data-loss.md":wp,"../content/blog/interacitve-computing-environments.md":_p,"../content/blog/kriyanshii.md":Sp,"../content/blog/open-source-contributions.md":Cp,"../content/blog/partial-success.md":Ep,"../content/blog/three-ways-chaos-tests-lie.md":Ap,"../content/blog/year-in-review-2026.md":Dp}),t=Object.keys(n).find(u=>u.endsWith(`/${e}.md`));if(!t)return null;const r=n[t];if(typeof r!="string")return null;try{return Rh(e,r)}catch(u){return console.error("Error processing",t,u),null}}const Id=[{href:cp,label:"GitHub",Icon:X2},{href:lp,label:"LinkedIn",Icon:ny},{href:hy,label:"X",Icon:ly}];function $6(){const[e,n]=w.useState(null);return w.useEffect(()=>{let t=!1;return(async()=>{try{const u=await Nh();if(t)return;n(u.find(i=>i.isNew)??null)}catch(u){console.error("Error loading latest blog post:",u)}})(),()=>{t=!0}},[]),f.jsxs("main",{className:`${dn} pb-24`,children:[f.jsx(At,{title:Dy,description:hp,canonical:`${mn}/`}),f.jsxs("header",{className:"hero-fade-in pb-20 pt-6 sm:pt-12",children:[f.jsxs("p",{className:"mb-6 inline-flex items-center gap-2 text-[13px] text-emerald-800 dark:text-emerald-300",children:[f.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to backend, Go and platform roles"]}),f.jsx("h1",{className:"font-serif text-6xl tracking-tight text-gray-900 dark:text-white sm:text-7xl",children:"Kriyanshi"}),f.jsx("p",{className:"mt-5 max-w-[30ch] font-serif text-[26px] leading-[1.25] text-gray-700 dark:text-gray-300 sm:text-[32px]",children:"I build backend and platform systems: workflow engines, job queues, and pipelines for weather-satellite data."}),f.jsx("p",{className:`mt-6 max-w-[60ch] ${rn}`,children:"Independent since August 2026. Before that, software engineer at Matrix Business, Cloudraft and ISRO's Space Applications Centre. Top contributor to Dagu, with merged work in Ray and Temporal."}),f.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-x-5 gap-y-3",children:[f.jsx("a",{href:ar,target:"_blank",rel:"noopener noreferrer",className:"rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300",children:"Resume"}),f.jsx("a",{href:`mailto:${bi}`,className:"rounded-md border border-gray-300 px-4 py-2 text-[13px] font-medium text-gray-800 transition-colors hover:border-gray-900 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-300",children:"Email me"}),f.jsx("div",{className:"flex items-center gap-4",children:Id.map(({href:t,label:r,Icon:u})=>f.jsx("a",{href:t,target:"_blank",rel:"noopener noreferrer","aria-label":r,className:"p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",children:f.jsx(u,{size:17})},t))})]})]}),e&&f.jsxs(Be,{to:`/blog/${e.slug}`,className:"group mb-24 block max-w-[62ch] border-l-2 border-blue-600 py-1 pl-5 dark:border-blue-400",children:[f.jsx("p",{className:"mb-1.5 text-xs text-blue-700 dark:text-blue-300",children:"New on the blog"}),f.jsx("p",{className:"font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300",children:e.title}),f.jsx("p",{className:`mt-1.5 line-clamp-2 ${rn}`,children:e.description})]}),f.jsxs("section",{className:"mb-24",children:[f.jsx(ei,{title:"Experience"}),f.jsx(By,{items:gy})]}),f.jsxs("section",{className:"mb-24",children:[f.jsx(ei,{title:"Open source",intro:f.jsxs(f.Fragment,{children:[f.jsx("a",{href:py,target:"_blank",rel:"noopener noreferrer",className:"text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300",children:"42 merged pull requests"})," ","as author, plus 4 co-authored with the Dagu maintainer, across workflow and distributed-systems projects."]}),action:f.jsx(Be,{to:"/opensource",className:vn,children:"All contributions"})}),f.jsx("ul",{className:"space-y-8",children:my.map(t=>f.jsxs("li",{className:or,children:[f.jsx("p",{className:lu,children:t.count}),f.jsxs("div",{className:"min-w-0",children:[f.jsx("h3",{className:Gi,children:f.jsx("a",{href:t.href,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:t.project})}),f.jsx("p",{className:`mt-1.5 max-w-[62ch] ${rn}`,children:t.detail})]})]},t.project))})]}),f.jsxs("section",{className:"mb-24",children:[f.jsx(ei,{title:"Projects",action:f.jsx(Be,{to:"/projects",className:vn,children:"All projects"})}),f.jsx(mp,{items:yy})]}),f.jsxs("section",{className:"mb-24",children:[f.jsx(ei,{title:"Talks",action:f.jsx(Be,{to:"/talks",className:vn,children:"All talks"})}),f.jsx("ul",{className:"space-y-8",children:dp.map(t=>f.jsxs("li",{className:or,children:[f.jsx("p",{className:lu,children:t.year}),f.jsxs("div",{className:"min-w-0",children:[f.jsx("h3",{className:Gi,children:f.jsx("a",{href:t.link,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:t.title})}),f.jsx("p",{className:`mt-1.5 ${rn}`,children:t.description})]})]},t.link))})]}),f.jsxs("section",{className:"border-t border-gray-200 pt-14 dark:border-gray-800",children:[f.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:"Get in touch"}),f.jsx("p",{className:`mt-2 max-w-[60ch] ${rn}`,children:"I'm looking for backend, Go and platform roles. Email is the fastest way to reach me."}),f.jsx("a",{href:`mailto:${bi}`,className:"mt-6 inline-block break-all font-serif text-2xl text-gray-900 underline decoration-gray-300 decoration-1 underline-offset-[6px] transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300 sm:text-[32px]",children:bi}),f.jsxs("div",{className:"mt-6 flex flex-wrap gap-x-5 gap-y-2",children:[f.jsx("a",{href:ar,target:"_blank",rel:"noopener noreferrer",className:vn,children:"Resume"}),Id.map(({href:t,label:r})=>f.jsx("a",{href:t,target:"_blank",rel:"noopener noreferrer",className:vn,children:r},t))]})]})]})}function Lh({className:e=""}){return f.jsxs("aside",{className:`border-t border-gray-100 pt-8 dark:border-gray-800 ${e}`.trim(),children:[f.jsxs("div",{className:"mb-3 flex flex-wrap items-center gap-2",children:[f.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",children:[f.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to work"]}),f.jsx("span",{className:"text-[12px] text-gray-500 dark:text-gray-500",children:"Backend, Go and platform roles"})]}),f.jsx("p",{className:"mb-4 max-w-xl text-[13px] leading-relaxed text-gray-600 dark:text-gray-400",children:hp}),f.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]",children:[f.jsxs("a",{href:ar,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:["Resume",f.jsx(su,{size:12})]}),f.jsx(Be,{to:"/",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"About"}),f.jsx("a",{href:`mailto:${bi}`,className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"Email"}),f.jsx("a",{href:lp,target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"LinkedIn"}),f.jsx("a",{href:"https://github.com/kriyanshii",target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"GitHub"})]})]})}function Ru({title:e,intro:n,children:t}){return f.jsxs("header",{className:"hero-fade-in mb-16 pt-6",children:[f.jsx("h1",{className:"font-serif text-5xl tracking-tight text-gray-900 dark:text-white",children:e}),n&&f.jsx("p",{className:"mt-4 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n}),t]})}function U6(){const[e,n]=w.useState([]),[t,r]=w.useState(new Set),u=a=>new Date(a).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});w.useEffect(()=>{const a=localStorage.getItem("visitedPosts");a&&r(new Set(JSON.parse(a)))},[]),w.useEffect(()=>{(async()=>{try{const s=await Nh();n(s)}catch(s){console.error("Error loading posts:",s)}})()},[]);const i=a=>{const s=new Set(t).add(a);r(s),localStorage.setItem("visitedPosts",JSON.stringify(Array.from(s)))},o=a=>{switch(a){case"Tech":return"text-blue-700 dark:text-blue-300";case"Life":return"text-emerald-700 dark:text-emerald-300";case"Other":return"text-purple-700 dark:text-purple-300"}};return f.jsxs("div",{className:`${dn} pb-24`,children:[f.jsx(At,{title:"Blog",description:"Thoughts and insights on software development, backend engineering, distributed systems, and interactive computing.",canonical:`${mn}/blog`,ogImage:Su}),f.jsx(Ru,{title:"Blog",intro:"Thoughts and insights on software development and backend engineering."}),f.jsx("ul",{className:"space-y-12",children:e.map(a=>{const s=t.has(a.slug);return f.jsx("li",{children:f.jsxs(Be,{to:`/blog/${a.slug}`,onClick:()=>i(a.slug),className:`group ${or}`,children:[f.jsxs("div",{className:lu,children:[f.jsx("time",{dateTime:a.date,children:u(a.date)}),f.jsx("p",{className:o(a.tag),children:a.tag})]}),f.jsxs("div",{className:"min-w-0",children:[f.jsxs("h2",{className:`font-serif text-[21px] leading-snug transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-300 ${s?"text-gray-500 dark:text-gray-400":"text-gray-900 dark:text-gray-100"}`,children:[a.title,a.isNew&&f.jsx("span",{className:"ml-3 align-middle font-sans text-xs text-blue-700 dark:text-blue-300",children:"New"})]}),f.jsx("p",{className:`mt-1.5 max-w-[62ch] ${rn}`,children:a.description})]})]})},a.slug)})}),f.jsx(Lh,{className:"mt-20"})]})}const De="#28251f",ri="#fff9e9";function Td({panda:e=!1}){const n=e?ri:"#aba394",t=f.jsxs("svg",{"aria-hidden":"true",className:e?"review-friend review-panda":"review-friend",width:"30",height:"29",viewBox:"0 0 160 154",stroke:De,strokeWidth:"2.8",strokeLinejoin:"round",strokeLinecap:"round",fill:n,children:[f.jsx("defs",{children:f.jsxs("filter",{x:"-40%",width:"180%",id:e?"panda-fur":"raccoon-fur",colorInterpolationFilters:"sRGB",children:[f.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:".58",numOctaves:"3",result:"grain"}),f.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"grain",scale:"1.7",xChannelSelector:"R",yChannelSelector:"G"}),f.jsx("feComposite",{in2:"grain",operator:"arithmetic",k1:"0",k2:"1",k3:".32",k4:"-.16",result:"shaded"}),f.jsx("feComposite",{in:"shaded",in2:"SourceGraphic",operator:"in"})]})}),f.jsx("ellipse",{cx:"79",cy:"147",rx:"38",ry:"3.5",fill:"#95846b",stroke:"none",opacity:".22"}),f.jsxs("g",{filter:e?"url(#panda-fur)":"url(#raccoon-fur)",children:[!e&&f.jsxs("g",{className:"striped-tail",children:[f.jsx("path",{d:"M58 131Q19 135 7 99C-2 60 31 75 38 96Q45 115 62 113Z"}),f.jsx("path",{fill:De,d:"M7 99Q13 82 29 83C15 69 0 73 7 99ZM15 114Q19 98 36 94L40 103Q25 107 24 122ZM34 127Q34 114 46 110L54 113Q44 118 45 130Z"})]}),f.jsx("path",{fill:e?De:n,d:"M89 75Q108 92 119 84Q127 77 131 85C135 97 115 106 99 102"}),f.jsx("path",{fill:De,d:"M118 85Q125 77 131 85Q134 92 124 96Q119 94 124 90Q116 92 118 85Z"}),f.jsx("path",{fill:e?De:n,d:"M57 67Q41 89 49 123L54 139Q70 145 75 132L87 131Q87 144 105 140L104 133Q119 107 98 67Z"}),f.jsx("path",{fill:ri,opacity:e?1:.55,stroke:"none",d:"M78 75C58 92 65 128 82 130C120 136 105 82 90 74Z"}),f.jsx("path",{fill:De,d:"M54 138Q73 135 76 146Q51 149 54 138ZM88 137Q106 131 111 143Q87 147 88 137Z"}),f.jsx("path",{fill:e?De:n,d:"M56 76Q36 98 58 111L67 108Q58 99 63 91"}),f.jsx("path",{fill:De,d:"M56 109Q65 103 68 110Q70 116 63 117Q57 117 56 109Z"}),f.jsxs("g",{className:"friend-head",children:[e?f.jsxs("g",{fill:De,children:[f.jsx("circle",{cx:"45",cy:"23",r:"16"}),f.jsx("circle",{cx:"111",cy:"17",r:"15"})]}):f.jsxs(f.Fragment,{children:[f.jsx("path",{d:"M40 43Q20 -4 60 19L90 16Q115 -15 113 33"}),f.jsx("path",{fill:De,d:"M42 29Q35 13 50 23ZM100 17Q108 4 106 21Z"})]}),f.jsx("path",{d:e?"M32 49C30 5 106 -7 121 37C143 84 27 96 32 49Z":"M25 59Q35 49 39 36C50 9 94 2 112 27Q121 39 133 41L130 46L133 48Q120 68 94 73Q61 83 28 63L32 61Z"}),!e&&f.jsx("path",{fill:ri,stroke:"none",d:"M28 59C48 55 50 22 78 29L87 47L92 45Q86 14 110 29L130 42L102 57L70 61Z"}),f.jsxs("g",{fill:De,stroke:"none",children:[e?f.jsxs(f.Fragment,{children:[f.jsx("ellipse",{cx:"66",cy:"45",rx:"14",ry:"17",transform:"rotate(32 66 45)"}),f.jsx("ellipse",{cx:"104",cy:"39",rx:"12",ry:"16",transform:"rotate(-23 104 39)"}),f.jsx("path",{stroke:"#eaa598",strokeWidth:"4",d:"M48 57l6 -1M111 51l5 -1"})]}):f.jsxs(f.Fragment,{children:[f.jsx("path",{d:"M40 60C58 54 60 26 79 34C101 49 70 80 40 60ZM130 44C114 43 103 20 94 34C87 48 116 68 130 44Z"}),f.jsx("path",{stroke:"#837a6d",strokeWidth:"1.6",d:"M65 24l-3 -3M75 23l-4 -5M82 20l-1 -4M86 27l2 -5M48 37l-4 4"})]}),f.jsx("ellipse",{cx:"91",cy:"60",rx:"15",ry:"11",fill:ri,transform:"rotate(-12 91 60)"}),f.jsx("ellipse",{cx:"95",cy:"54",rx:"5.7",ry:"4"}),f.jsx("path",{d:"M95 57Q94 69 85 63",fill:"none",stroke:De,strokeWidth:"2"}),f.jsxs("g",{className:"friend-eyes",children:[f.jsx("ellipse",{cx:"75",cy:"46",rx:"4.6",ry:"6.5",fill:"#0f0d0b"}),f.jsx("ellipse",{cx:"102",cy:"41",rx:"4.4",ry:"6",fill:"#0f0d0b"}),f.jsx("circle",{cx:"76",cy:"43",r:"1.9",fill:"white"}),f.jsx("circle",{cx:"103",cy:"38",r:"1.8",fill:"white"})]})]})]})]})]});return e?t:f.jsxs("span",{className:"review-start",children:[t,f.jsx(q6,{})]})}function q6(){const e=w.useRef(null);return w.useEffect(()=>{const n=e.current,t=n.parentElement,r=document.querySelector(".review-panda");if(!r)return;const u=window.matchMedia("(prefers-reduced-motion: reduce)"),i=l=>Math.max(0,Math.min(1,l)),o=l=>l*l*(3-2*l),a=()=>{const l=t.getBoundingClientRect(),c=r.getBoundingClientRect(),d=c.top-l.top,p=window.innerHeight,m=i(-l.top/d),b=o(i(window.scrollY/90)),x=o(i((window.scrollY-70)/125)),v=p*.25+Math.max(p*.5,p*.75-135)*m,g=u.matches?1:o(i((v-c.top)/100)),h=b*(1-g),y=-36*h+(c.left-l.left-18)*g,k=Math.min(d,Math.max(0,v-l.top))*h*x+d*g-21*Math.sin(Math.PI*b)*(1-g);n.style.transform=`translate3d(${y}px, ${k}px, 0) rotate(${-40*g}deg) scale(${1+.28*h})`},s=new ResizeObserver(a);return s.observe(document.body),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),u.addEventListener("change",a),a(),()=>{s.disconnect(),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),u.removeEventListener("change",a)}},[]),f.jsxs("svg",{ref:e,"aria-hidden":"true",className:"review-flower",width:"30",height:"29",viewBox:"0 0 160 154",stroke:De,strokeWidth:"2.2",strokeLinecap:"round",children:[f.jsx("path",{d:"M121 113L142 49"}),f.jsxs("g",{transform:"translate(142 49)",fill:"#f28d9f",children:[[0,72,144,216,288].map(n=>f.jsx("ellipse",{cy:"-8",rx:"4.6",ry:"8.4",transform:`rotate(${n+12})`},n)),f.jsx("circle",{r:"4",fill:"#edbd63",strokeWidth:"1.4"})]})]})}const W6=3;function G6(){const{slug:e}=Vg(),n=ep(),[t,r]=w.useState(null),[u,i]=w.useState(!0),[o,a]=w.useState(null),s=x=>new Date(x).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});w.useEffect(()=>{(async()=>{if(!e){n("/blog");return}try{const v=await H6(e);v?r(v):n("/blog")}catch(v){console.error("Error loading post:",v),n("/blog")}finally{i(!1)}})()},[e,n]),w.useEffect(()=>{if(!o)return;const x=g=>{g.key==="Escape"&&a(null)},v=document.body.style.overflow;return document.body.style.overflow="hidden",document.addEventListener("keydown",x),()=>{document.body.style.overflow=v,document.removeEventListener("keydown",x)}},[o]);const l=x=>{var g;const v=x.getAttribute("data-diagram-src")||((g=x.querySelector("img"))==null?void 0:g.getAttribute("src"));v&&a(v)},c=x=>{const v=document.createElement("textarea");v.value=x,v.setAttribute("readonly",""),v.style.position="fixed",v.style.opacity="0",document.body.appendChild(v),v.select();const g=document.execCommand("copy");return v.remove(),g},d=async x=>{var h,y;const v=(((y=(h=x.closest(".code-block"))==null?void 0:h.querySelector("pre"))==null?void 0:y.textContent)??"").replace(/\n$/,"");let g=!1;try{await navigator.clipboard.writeText(v),g=!0}catch{g=c(v)}x.textContent=g?"Copied":"Copy failed",window.setTimeout(()=>{x.textContent="Copy"},1600)},p=x=>{const v=x.target,g=v.closest(".code-copy");if(g){d(g);return}const h=v.closest(".mermaid-figure");h&&l(h)},m=x=>{if(x.key!=="Enter"&&x.key!==" ")return;const v=x.target,g=v.closest(".mermaid-figure");!g||v!==g||(x.preventDefault(),l(g))};if(u)return f.jsx("div",{className:`${dn} pb-16`,children:f.jsx("p",{className:"text-[15px] text-gray-500 dark:text-gray-400",children:"Loading..."})});if(!t)return null;const b=t.slug==="year-in-review-2026";return f.jsxs("div",{className:`${dn} pb-16`,children:[f.jsxs("div",{className:"max-w-2xl",children:[f.jsx(At,{title:t.title,description:t.description,canonical:Iy(t.slug),ogType:"article",ogImage:Ty(t.slug,t.ogImage),publishedTime:t.date,author:as,tag:t.tag}),f.jsxs("header",{className:"mb-12",children:[f.jsxs("div",{className:"mb-6 flex items-center justify-between gap-3",children:[f.jsxs("a",{href:ar,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 text-[11px] font-medium text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/60",children:[f.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to work",f.jsx(su,{size:11,className:"opacity-70"})]}),f.jsxs(Be,{to:"/blog",className:"inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 -mr-2.5 text-[13px] font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white dark:hover:bg-[#242424] hover:shadow-sm transition-all group",children:[f.jsx(Q2,{size:14,className:"transition-transform group-hover:-translate-x-0.5"}),"Blog"]})]}),f.jsx("h1",{className:"mb-5 font-serif text-4xl leading-[1.1] tracking-tight text-gray-900 dark:text-gray-100 sm:text-[46px]",children:t.title}),f.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-gray-500 dark:text-gray-400",children:[b&&f.jsx(Td,{}),f.jsx("time",{dateTime:t.date,children:s(t.date)}),f.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",children:t.tag})]}),t.headings.length>=W6&&f.jsxs("nav",{"aria-label":"In this post",className:"mt-9 border-l-2 border-gray-200 pl-5 dark:border-gray-800",children:[f.jsx("p",{className:"text-[12px] text-gray-500 dark:text-gray-500",children:"In this post"}),f.jsx("ol",{className:"mt-2 space-y-1.5",children:t.headings.map(x=>f.jsx("li",{children:f.jsx("a",{href:`#${x.id}`,className:"font-serif text-[17px] leading-snug text-gray-700 transition-colors hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300",children:x.text})},x.id))})]})]}),f.jsxs("article",{children:[f.jsx("div",{onClick:p,onKeyDown:m,className:"post-body",dangerouslySetInnerHTML:{__html:t.content}}),b&&f.jsx(Td,{panda:!0})]}),f.jsx(Lh,{className:"mt-14"})]}),o&&f.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-sm",onClick:()=>a(null),role:"dialog","aria-modal":"true","aria-label":"Expanded diagram",children:f.jsxs("div",{className:"flex max-h-[92vh] max-w-[96vw] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl dark:bg-[#161616]",onClick:x=>x.stopPropagation(),children:[f.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-4 py-2.5 text-[12px] font-medium text-gray-500 dark:border-gray-800 dark:text-gray-400 sm:px-5",children:[f.jsxs("span",{className:"flex items-center gap-1.5",children:[f.jsx(fy,{size:13}),"Expanded view · Esc to close"]}),f.jsx("button",{type:"button",onClick:()=>a(null),className:"-mr-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-all duration-150 hover:bg-gray-100 hover:text-gray-700 active:scale-[0.98] dark:text-gray-400 dark:hover:bg-[#2a2a2a] dark:hover:text-gray-200","aria-label":"Close expanded diagram",children:f.jsx(sp,{size:15})})]}),f.jsx("div",{className:"min-h-0 overflow-auto p-4 sm:p-6",children:f.jsx("img",{src:o,alt:"Expanded diagram",draggable:!1,className:"mx-auto block h-auto max-h-[calc(92vh-7rem)] w-auto max-w-full select-none object-contain"})})]})})]})}function V6(){return f.jsxs("div",{className:`${dn} pb-24`,children:[f.jsx(At,{title:"Projects",description:"Side projects, open-source work, and systems built from scratch — distributed systems, tools, and interactive computing.",canonical:`${mn}/projects`,ogImage:Su}),f.jsx(Ru,{title:"Projects",intro:"Things I've built."}),f.jsx(mp,{items:by}),f.jsx("p",{className:"mt-14",children:f.jsx("a",{href:cp,target:"_blank",rel:"noopener noreferrer",className:vn,children:"More on GitHub"})})]})}function Q6(){return f.jsxs("div",{className:`${dn} pb-24`,children:[f.jsx(At,{title:"Resume",description:"Resume of Kriyanshi — distributed systems, satellite data pipelines, JupyterHub platforms, and open-source contributions.",canonical:`${mn}/resume`,ogImage:Su}),f.jsx(Ru,{title:"Resume",intro:"Backend and infra engineer working on satellite data systems, interactive computing platforms, and open-source workflow tooling."}),f.jsxs("a",{href:ar,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300",children:["View resume (PDF)",f.jsx(J2,{size:14,"aria-hidden":"true"})]})]})}function Y6(){return f.jsxs("div",{className:`${dn} pb-24`,children:[f.jsx(At,{title:"Talks",description:"Conference talks on Dagu, workflow orchestration, and interactive computing for research teams.",canonical:`${mn}/talks`,ogImage:Su}),f.jsx(Ru,{title:"Talks",intro:"Conference talks on workflow orchestration and interactive computing for research teams."}),f.jsx("ul",{className:"space-y-12",children:dp.map(e=>f.jsxs("li",{className:or,children:[f.jsx("p",{className:lu,children:e.year}),f.jsxs("div",{className:"min-w-0",children:[f.jsx("h2",{className:Gi,children:e.title}),f.jsx("p",{className:`mt-1.5 ${rn}`,children:e.description}),f.jsx("a",{href:e.link,target:"_blank",rel:"noopener noreferrer",className:`mt-3 inline-block ${vn}`,children:e.linkLabel??"Watch the talk"})]})]},e.link))})]})}function K6(e,n,t="comma"){return n===0?null:t==="and"&&e===2?" and ":", "}function J6({prs:e,join:n}){const t=[];return e.forEach((r,u)=>{const i=K6(e.length,u,n);i&&t.push(i),t.push(f.jsx("a",{href:r.href,target:"_blank",rel:"noopener noreferrer",className:"text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-900 dark:hover:decoration-blue-400",children:r.label},r.href))}),f.jsx(f.Fragment,{children:t})}function Z6(){return f.jsxs("div",{className:`${dn} pb-24`,children:[f.jsx(At,{title:"Open Source",description:"Merged pull requests across Hatchet, Dragonfly, Temporal, Grafana k6, Dagu, Argo Workflows, and Ray.",canonical:`${mn}/opensource`,ogImage:Su}),f.jsx(Ru,{title:"Open source",intro:"Merged pull requests, newest first."}),f.jsx("div",{className:"space-y-20",children:xy.map(e=>f.jsxs("section",{children:[f.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:e.project}),f.jsx("p",{className:"mt-1 text-[13px] text-gray-500 dark:text-gray-500",children:e.summary}),e.bullets&&e.bullets.length>0&&f.jsx("ul",{className:"mt-6 space-y-4",children:e.bullets.map(n=>f.jsxs("li",{className:or,children:[f.jsxs("p",{className:"text-[13px] leading-relaxed",children:[f.jsx(J6,{prs:n.prs,join:n.join}),n.status==="open"&&f.jsx("span",{className:"ml-2 text-xs text-amber-700 dark:text-amber-300",children:"Open"})]}),f.jsx("p",{className:rn,children:n.text})]},n.prs.map(t=>t.href).join(" ")))}),e.links.length>0&&f.jsx("div",{className:"mt-6 flex flex-wrap gap-x-5 gap-y-2",children:e.links.map(n=>n.href.startsWith("/")?f.jsx(Be,{to:n.href,className:vn,children:n.label},n.href):f.jsx("a",{href:n.href,target:"_blank",rel:"noopener noreferrer",className:vn,children:n.label},n.href))})]},e.project))})]})}function X6(){return f.jsx(_y,{children:f.jsxs(P2,{children:[f.jsx(U2,{}),f.jsxs("div",{className:"relative min-h-screen bg-[#fafafa] dark:bg-[#1a1a1a] transition-colors duration-200",children:[f.jsx("div",{className:"fixed inset-x-0 top-0 h-16 bg-gradient-to-b from-[#fafafa] dark:from-[#1a1a1a] to-transparent transform -translate-y-full"}),f.jsx("div",{className:"fixed inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gray-100 dark:from-gray-800 to-transparent transform translate-y-full"}),f.jsx(wy,{}),f.jsx(Ey,{}),f.jsxs(s2,{children:[f.jsx(Rn,{path:"/",element:f.jsx($6,{})}),f.jsx(Rn,{path:"/blog",element:f.jsx(U6,{})}),f.jsx(Rn,{path:"/blog/:slug",element:f.jsx(G6,{})}),f.jsx(Rn,{path:"/projects",element:f.jsx(V6,{})}),f.jsx(Rn,{path:"/resume",element:f.jsx(Q6,{})}),f.jsx(Rn,{path:"/talks",element:f.jsx(Y6,{})}),f.jsx(Rn,{path:"/opensource",element:f.jsx(Z6,{})})]})]})]})})}qf(document.getElementById("root")).render(f.jsx(w.StrictMode,{children:f.jsx(X6,{})}));
//# sourceMappingURL=index-aSmm1HJZ.js.map
