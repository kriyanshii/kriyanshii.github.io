(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const i of u)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(u){const i={};return u.integrity&&(i.integrity=u.integrity),u.referrerPolicy&&(i.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?i.credentials="include":u.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(u){if(u.ep)return;u.ep=!0;const i=t(u);fetch(u.href,i)}})();function Ph(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Dd={exports:{}},Zi={},Fd={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mu=Symbol.for("react.element"),Nh=Symbol.for("react.portal"),Rh=Symbol.for("react.fragment"),Lh=Symbol.for("react.strict_mode"),jh=Symbol.for("react.profiler"),Oh=Symbol.for("react.provider"),Mh=Symbol.for("react.context"),Bh=Symbol.for("react.forward_ref"),zh=Symbol.for("react.suspense"),Hh=Symbol.for("react.memo"),Uh=Symbol.for("react.lazy"),Dl=Symbol.iterator;function $h(e){return e===null||typeof e!="object"?null:(e=Dl&&e[Dl]||e["@@iterator"],typeof e=="function"?e:null)}var Td={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Id=Object.assign,Pd={};function dr(e,n,t){this.props=e,this.context=n,this.refs=Pd,this.updater=t||Td}dr.prototype.isReactComponent={};dr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};dr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Nd(){}Nd.prototype=dr.prototype;function fs(e,n,t){this.props=e,this.context=n,this.refs=Pd,this.updater=t||Td}var ps=fs.prototype=new Nd;ps.constructor=fs;Id(ps,dr.prototype);ps.isPureReactComponent=!0;var Fl=Array.isArray,Rd=Object.prototype.hasOwnProperty,hs={current:null},Ld={key:!0,ref:!0,__self:!0,__source:!0};function jd(e,n,t){var r,u={},i=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(i=""+n.key),n)Rd.call(n,r)&&!Ld.hasOwnProperty(r)&&(u[r]=n[r]);var a=arguments.length-2;if(a===1)u.children=t;else if(1<a){for(var s=Array(a),l=0;l<a;l++)s[l]=arguments[l+2];u.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)u[r]===void 0&&(u[r]=a[r]);return{$$typeof:mu,type:e,key:i,ref:o,props:u,_owner:hs.current}}function qh(e,n){return{$$typeof:mu,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function ms(e){return typeof e=="object"&&e!==null&&e.$$typeof===mu}function Gh(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Tl=/\/+/g;function Ao(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Gh(""+e.key):n.toString(36)}function ti(e,n,t,r,u){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case mu:case Nh:o=!0}}if(o)return o=e,u=u(o),e=r===""?"."+Ao(o,0):r,Fl(u)?(t="",e!=null&&(t=e.replace(Tl,"$&/")+"/"),ti(u,n,t,"",function(l){return l})):u!=null&&(ms(u)&&(u=qh(u,t+(!u.key||o&&o.key===u.key?"":(""+u.key).replace(Tl,"$&/")+"/")+e)),n.push(u)),1;if(o=0,r=r===""?".":r+":",Fl(e))for(var a=0;a<e.length;a++){i=e[a];var s=r+Ao(i,a);o+=ti(i,n,t,s,u)}else if(s=$h(e),typeof s=="function")for(e=s.call(e),a=0;!(i=e.next()).done;)i=i.value,s=r+Ao(i,a++),o+=ti(i,n,t,s,u);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function Lu(e,n,t){if(e==null)return e;var r=[],u=0;return ti(e,r,"","",function(i){return n.call(t,i,u++)}),r}function Wh(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var be={current:null},ri={transition:null},Vh={ReactCurrentDispatcher:be,ReactCurrentBatchConfig:ri,ReactCurrentOwner:hs};function Od(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:Lu,forEach:function(e,n,t){Lu(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Lu(e,function(){n++}),n},toArray:function(e){return Lu(e,function(n){return n})||[]},only:function(e){if(!ms(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=dr;L.Fragment=Rh;L.Profiler=jh;L.PureComponent=fs;L.StrictMode=Lh;L.Suspense=zh;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vh;L.act=Od;L.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Id({},e.props),u=e.key,i=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,o=hs.current),n.key!==void 0&&(u=""+n.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in n)Rd.call(n,s)&&!Ld.hasOwnProperty(s)&&(r[s]=n[s]===void 0&&a!==void 0?a[s]:n[s])}var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){a=Array(s);for(var l=0;l<s;l++)a[l]=arguments[l+2];r.children=a}return{$$typeof:mu,type:e.type,key:u,ref:i,props:r,_owner:o}};L.createContext=function(e){return e={$$typeof:Mh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Oh,_context:e},e.Consumer=e};L.createElement=jd;L.createFactory=function(e){var n=jd.bind(null,e);return n.type=e,n};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:Bh,render:e}};L.isValidElement=ms;L.lazy=function(e){return{$$typeof:Uh,_payload:{_status:-1,_result:e},_init:Wh}};L.memo=function(e,n){return{$$typeof:Hh,type:e,compare:n===void 0?null:n}};L.startTransition=function(e){var n=ri.transition;ri.transition={};try{e()}finally{ri.transition=n}};L.unstable_act=Od;L.useCallback=function(e,n){return be.current.useCallback(e,n)};L.useContext=function(e){return be.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return be.current.useDeferredValue(e)};L.useEffect=function(e,n){return be.current.useEffect(e,n)};L.useId=function(){return be.current.useId()};L.useImperativeHandle=function(e,n,t){return be.current.useImperativeHandle(e,n,t)};L.useInsertionEffect=function(e,n){return be.current.useInsertionEffect(e,n)};L.useLayoutEffect=function(e,n){return be.current.useLayoutEffect(e,n)};L.useMemo=function(e,n){return be.current.useMemo(e,n)};L.useReducer=function(e,n,t){return be.current.useReducer(e,n,t)};L.useRef=function(e){return be.current.useRef(e)};L.useState=function(e){return be.current.useState(e)};L.useSyncExternalStore=function(e,n,t){return be.current.useSyncExternalStore(e,n,t)};L.useTransition=function(){return be.current.useTransition()};L.version="18.3.1";Fd.exports=L;var w=Fd.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qh=w,Yh=Symbol.for("react.element"),Kh=Symbol.for("react.fragment"),Jh=Object.prototype.hasOwnProperty,Zh=Qh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Xh={key:!0,ref:!0,__self:!0,__source:!0};function Md(e,n,t){var r,u={},i=null,o=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)Jh.call(n,r)&&!Xh.hasOwnProperty(r)&&(u[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)u[r]===void 0&&(u[r]=n[r]);return{$$typeof:Yh,type:e,key:i,ref:o,props:u,_owner:Zh.current}}Zi.Fragment=Kh;Zi.jsx=Md;Zi.jsxs=Md;Dd.exports=Zi;var b=Dd.exports,Bd={exports:{}},Ne={},zd={exports:{}},Hd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(F,N){var R=F.length;F.push(N);e:for(;0<R;){var Y=R-1>>>1,te=F[Y];if(0<u(te,N))F[Y]=N,F[R]=te,R=Y;else break e}}function t(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var N=F[0],R=F.pop();if(R!==N){F[0]=R;e:for(var Y=0,te=F.length,Nu=te>>>1;Y<Nu;){var at=2*(Y+1)-1,Eo=F[at],st=at+1,Ru=F[st];if(0>u(Eo,R))st<te&&0>u(Ru,Eo)?(F[Y]=Ru,F[st]=R,Y=st):(F[Y]=Eo,F[at]=R,Y=at);else if(st<te&&0>u(Ru,R))F[Y]=Ru,F[st]=R,Y=st;else break e}}return N}function u(F,N){var R=F.sortIndex-N.sortIndex;return R!==0?R:F.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var s=[],l=[],c=1,d=null,f=3,m=!1,p=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(F){for(var N=t(l);N!==null;){if(N.callback===null)r(l);else if(N.startTime<=F)r(l),N.sortIndex=N.expirationTime,n(s,N);else break;N=t(l)}}function k(F){if(x=!1,g(F),!p)if(t(s)!==null)p=!0,xr(_);else{var N=t(l);N!==null&&Co(k,N.startTime-F)}}function _(F,N){p=!1,x&&(x=!1,y(A),A=-1),m=!0;var R=f;try{for(g(N),d=t(s);d!==null&&(!(d.expirationTime>N)||F&&!ne());){var Y=d.callback;if(typeof Y=="function"){d.callback=null,f=d.priorityLevel;var te=Y(d.expirationTime<=N);N=e.unstable_now(),typeof te=="function"?d.callback=te:d===t(s)&&r(s),g(N)}else r(s);d=t(s)}if(d!==null)var Nu=!0;else{var at=t(l);at!==null&&Co(k,at.startTime-N),Nu=!1}return Nu}finally{d=null,f=R,m=!1}}var S=!1,E=null,A=-1,P=5,I=-1;function ne(){return!(e.unstable_now()-I<P)}function it(){if(E!==null){var F=e.unstable_now();I=F;var N=!0;try{N=E(!0,F)}finally{N?ot():(S=!1,E=null)}}else S=!1}var ot;if(typeof h=="function")ot=function(){h(it)};else if(typeof MessageChannel<"u"){var br=new MessageChannel,Tn=br.port2;br.port1.onmessage=it,ot=function(){Tn.postMessage(null)}}else ot=function(){v(it,0)};function xr(F){E=F,S||(S=!0,ot())}function Co(F,N){A=v(function(){F(e.unstable_now())},N)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(F){F.callback=null},e.unstable_continueExecution=function(){p||m||(p=!0,xr(_))},e.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<F?Math.floor(1e3/F):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return t(s)},e.unstable_next=function(F){switch(f){case 1:case 2:case 3:var N=3;break;default:N=f}var R=f;f=N;try{return F()}finally{f=R}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(F,N){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var R=f;f=F;try{return N()}finally{f=R}},e.unstable_scheduleCallback=function(F,N,R){var Y=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?Y+R:Y):R=Y,F){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=R+te,F={id:c++,callback:N,priorityLevel:F,startTime:R,expirationTime:te,sortIndex:-1},R>Y?(F.sortIndex=R,n(l,F),t(s)===null&&F===t(l)&&(x?(y(A),A=-1):x=!0,Co(k,R-Y))):(F.sortIndex=te,n(s,F),p||m||(p=!0,xr(_))),F},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(F){var N=f;return function(){var R=f;f=N;try{return F.apply(this,arguments)}finally{f=R}}}})(Hd);zd.exports=Hd;var em=zd.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm=w,Ie=em;function C(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ud=new Set,$r={};function St(e,n){Zt(e,n),Zt(e+"Capture",n)}function Zt(e,n){for($r[e]=n,e=0;e<n.length;e++)Ud.add(n[e])}var Cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),da=Object.prototype.hasOwnProperty,tm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Il={},Pl={};function rm(e){return da.call(Pl,e)?!0:da.call(Il,e)?!1:tm.test(e)?Pl[e]=!0:(Il[e]=!0,!1)}function um(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function im(e,n,t,r){if(n===null||typeof n>"u"||um(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function xe(e,n,t,r,u,i,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=u,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=o}var ce={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ce[e]=new xe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ce[n]=new xe(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ce[e]=new xe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ce[e]=new xe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ce[e]=new xe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ce[e]=new xe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ce[e]=new xe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ce[e]=new xe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ce[e]=new xe(e,5,!1,e.toLowerCase(),null,!1,!1)});var gs=/[\-:]([a-z])/g;function ys(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(gs,ys);ce[n]=new xe(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(gs,ys);ce[n]=new xe(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(gs,ys);ce[n]=new xe(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ce[e]=new xe(e,1,!1,e.toLowerCase(),null,!1,!1)});ce.xlinkHref=new xe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ce[e]=new xe(e,1,!1,e.toLowerCase(),null,!0,!0)});function bs(e,n,t,r){var u=ce.hasOwnProperty(n)?ce[n]:null;(u!==null?u.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(im(n,t,u,r)&&(t=null),r||u===null?rm(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):u.mustUseProperty?e[u.propertyName]=t===null?u.type===3?!1:"":t:(n=u.attributeName,r=u.attributeNamespace,t===null?e.removeAttribute(n):(u=u.type,t=u===3||u===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Fn=nm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ju=Symbol.for("react.element"),Tt=Symbol.for("react.portal"),It=Symbol.for("react.fragment"),xs=Symbol.for("react.strict_mode"),fa=Symbol.for("react.profiler"),$d=Symbol.for("react.provider"),qd=Symbol.for("react.context"),vs=Symbol.for("react.forward_ref"),pa=Symbol.for("react.suspense"),ha=Symbol.for("react.suspense_list"),ks=Symbol.for("react.memo"),Nn=Symbol.for("react.lazy"),Gd=Symbol.for("react.offscreen"),Nl=Symbol.iterator;function vr(e){return e===null||typeof e!="object"?null:(e=Nl&&e[Nl]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,Do;function Fr(e){if(Do===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Do=n&&n[1]||""}return`
`+Do+e}var Fo=!1;function To(e,n){if(!e||Fo)return"";Fo=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(l){var r=l}Reflect.construct(e,[],n)}else{try{n.call()}catch(l){r=l}e.call(n.prototype)}else{try{throw Error()}catch(l){r=l}e()}}catch(l){if(l&&r&&typeof l.stack=="string"){for(var u=l.stack.split(`
`),i=r.stack.split(`
`),o=u.length-1,a=i.length-1;1<=o&&0<=a&&u[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(u[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||u[o]!==i[a]){var s=`
`+u[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=a);break}}}finally{Fo=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Fr(e):""}function om(e){switch(e.tag){case 5:return Fr(e.type);case 16:return Fr("Lazy");case 13:return Fr("Suspense");case 19:return Fr("SuspenseList");case 0:case 2:case 15:return e=To(e.type,!1),e;case 11:return e=To(e.type.render,!1),e;case 1:return e=To(e.type,!0),e;default:return""}}function ma(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case It:return"Fragment";case Tt:return"Portal";case fa:return"Profiler";case xs:return"StrictMode";case pa:return"Suspense";case ha:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case qd:return(e.displayName||"Context")+".Consumer";case $d:return(e._context.displayName||"Context")+".Provider";case vs:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ks:return n=e.displayName||null,n!==null?n:ma(e.type)||"Memo";case Nn:n=e._payload,e=e._init;try{return ma(e(n))}catch{}}return null}function am(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ma(n);case 8:return n===xs?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Jn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wd(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function sm(e){var n=Wd(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var u=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ou(e){e._valueTracker||(e._valueTracker=sm(e))}function Vd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Wd(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function xi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ga(e,n){var t=n.checked;return W({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Rl(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Jn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Qd(e,n){n=n.checked,n!=null&&bs(e,"checked",n,!1)}function ya(e,n){Qd(e,n);var t=Jn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?ba(e,n.type,t):n.hasOwnProperty("defaultValue")&&ba(e,n.type,Jn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ll(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function ba(e,n,t){(n!=="number"||xi(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Tr=Array.isArray;function Gt(e,n,t,r){if(e=e.options,n){n={};for(var u=0;u<t.length;u++)n["$"+t[u]]=!0;for(t=0;t<e.length;t++)u=n.hasOwnProperty("$"+e[t].value),e[t].selected!==u&&(e[t].selected=u),u&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Jn(t),n=null,u=0;u<e.length;u++){if(e[u].value===t){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function xa(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(C(91));return W({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function jl(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(C(92));if(Tr(t)){if(1<t.length)throw Error(C(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Jn(t)}}function Yd(e,n){var t=Jn(n.value),r=Jn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Ol(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Kd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function va(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Kd(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Mu,Jd=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,u){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,u)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Mu=Mu||document.createElement("div"),Mu.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Mu.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function qr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Rr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},lm=["Webkit","ms","Moz","O"];Object.keys(Rr).forEach(function(e){lm.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Rr[n]=Rr[e]})});function Zd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Rr.hasOwnProperty(e)&&Rr[e]?(""+n).trim():n+"px"}function Xd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,u=Zd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,u):e[t]=u}}var cm=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ka(e,n){if(n){if(cm[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(C(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(C(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(C(61))}if(n.style!=null&&typeof n.style!="object")throw Error(C(62))}}function wa(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _a=null;function ws(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sa=null,Wt=null,Vt=null;function Ml(e){if(e=bu(e)){if(typeof Sa!="function")throw Error(C(280));var n=e.stateNode;n&&(n=ro(n),Sa(e.stateNode,e.type,n))}}function e0(e){Wt?Vt?Vt.push(e):Vt=[e]:Wt=e}function n0(){if(Wt){var e=Wt,n=Vt;if(Vt=Wt=null,Ml(e),n)for(e=0;e<n.length;e++)Ml(n[e])}}function t0(e,n){return e(n)}function r0(){}var Io=!1;function u0(e,n,t){if(Io)return e(n,t);Io=!0;try{return t0(e,n,t)}finally{Io=!1,(Wt!==null||Vt!==null)&&(r0(),n0())}}function Gr(e,n){var t=e.stateNode;if(t===null)return null;var r=ro(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(C(231,n,typeof t));return t}var Ca=!1;if(Cn)try{var kr={};Object.defineProperty(kr,"passive",{get:function(){Ca=!0}}),window.addEventListener("test",kr,kr),window.removeEventListener("test",kr,kr)}catch{Ca=!1}function dm(e,n,t,r,u,i,o,a,s){var l=Array.prototype.slice.call(arguments,3);try{n.apply(t,l)}catch(c){this.onError(c)}}var Lr=!1,vi=null,ki=!1,Ea=null,fm={onError:function(e){Lr=!0,vi=e}};function pm(e,n,t,r,u,i,o,a,s){Lr=!1,vi=null,dm.apply(fm,arguments)}function hm(e,n,t,r,u,i,o,a,s){if(pm.apply(this,arguments),Lr){if(Lr){var l=vi;Lr=!1,vi=null}else throw Error(C(198));ki||(ki=!0,Ea=l)}}function Ct(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function i0(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Bl(e){if(Ct(e)!==e)throw Error(C(188))}function mm(e){var n=e.alternate;if(!n){if(n=Ct(e),n===null)throw Error(C(188));return n!==e?null:e}for(var t=e,r=n;;){var u=t.return;if(u===null)break;var i=u.alternate;if(i===null){if(r=u.return,r!==null){t=r;continue}break}if(u.child===i.child){for(i=u.child;i;){if(i===t)return Bl(u),e;if(i===r)return Bl(u),n;i=i.sibling}throw Error(C(188))}if(t.return!==r.return)t=u,r=i;else{for(var o=!1,a=u.child;a;){if(a===t){o=!0,t=u,r=i;break}if(a===r){o=!0,r=u,t=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===t){o=!0,t=i,r=u;break}if(a===r){o=!0,r=i,t=u;break}a=a.sibling}if(!o)throw Error(C(189))}}if(t.alternate!==r)throw Error(C(190))}if(t.tag!==3)throw Error(C(188));return t.stateNode.current===t?e:n}function o0(e){return e=mm(e),e!==null?a0(e):null}function a0(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=a0(e);if(n!==null)return n;e=e.sibling}return null}var s0=Ie.unstable_scheduleCallback,zl=Ie.unstable_cancelCallback,gm=Ie.unstable_shouldYield,ym=Ie.unstable_requestPaint,K=Ie.unstable_now,bm=Ie.unstable_getCurrentPriorityLevel,_s=Ie.unstable_ImmediatePriority,l0=Ie.unstable_UserBlockingPriority,wi=Ie.unstable_NormalPriority,xm=Ie.unstable_LowPriority,c0=Ie.unstable_IdlePriority,Xi=null,on=null;function vm(e){if(on&&typeof on.onCommitFiberRoot=="function")try{on.onCommitFiberRoot(Xi,e,void 0,(e.current.flags&128)===128)}catch{}}var Qe=Math.clz32?Math.clz32:_m,km=Math.log,wm=Math.LN2;function _m(e){return e>>>=0,e===0?32:31-(km(e)/wm|0)|0}var Bu=64,zu=4194304;function Ir(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function _i(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,u=e.suspendedLanes,i=e.pingedLanes,o=t&268435455;if(o!==0){var a=o&~u;a!==0?r=Ir(a):(i&=o,i!==0&&(r=Ir(i)))}else o=t&~u,o!==0?r=Ir(o):i!==0&&(r=Ir(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&u)&&(u=r&-r,i=n&-n,u>=i||u===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Qe(n),u=1<<t,r|=e[t],n&=~u;return r}function Sm(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cm(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Qe(i),a=1<<o,s=u[o];s===-1?(!(a&t)||a&r)&&(u[o]=Sm(a,n)):s<=n&&(e.expiredLanes|=a),i&=~a}}function Aa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function d0(){var e=Bu;return Bu<<=1,!(Bu&4194240)&&(Bu=64),e}function Po(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function gu(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Qe(n),e[n]=t}function Em(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var u=31-Qe(t),i=1<<u;n[u]=0,r[u]=-1,e[u]=-1,t&=~i}}function Ss(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Qe(t),u=1<<r;u&n|e[r]&n&&(e[r]|=n),t&=~u}}var O=0;function f0(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var p0,Cs,h0,m0,g0,Da=!1,Hu=[],Un=null,$n=null,qn=null,Wr=new Map,Vr=new Map,jn=[],Am="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hl(e,n){switch(e){case"focusin":case"focusout":Un=null;break;case"dragenter":case"dragleave":$n=null;break;case"mouseover":case"mouseout":qn=null;break;case"pointerover":case"pointerout":Wr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vr.delete(n.pointerId)}}function wr(e,n,t,r,u,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[u]},n!==null&&(n=bu(n),n!==null&&Cs(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Dm(e,n,t,r,u){switch(n){case"focusin":return Un=wr(Un,e,n,t,r,u),!0;case"dragenter":return $n=wr($n,e,n,t,r,u),!0;case"mouseover":return qn=wr(qn,e,n,t,r,u),!0;case"pointerover":var i=u.pointerId;return Wr.set(i,wr(Wr.get(i)||null,e,n,t,r,u)),!0;case"gotpointercapture":return i=u.pointerId,Vr.set(i,wr(Vr.get(i)||null,e,n,t,r,u)),!0}return!1}function y0(e){var n=dt(e.target);if(n!==null){var t=Ct(n);if(t!==null){if(n=t.tag,n===13){if(n=i0(t),n!==null){e.blockedOn=n,g0(e.priority,function(){h0(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ui(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Fa(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);_a=r,t.target.dispatchEvent(r),_a=null}else return n=bu(t),n!==null&&Cs(n),e.blockedOn=t,!1;n.shift()}return!0}function Ul(e,n,t){ui(e)&&t.delete(n)}function Fm(){Da=!1,Un!==null&&ui(Un)&&(Un=null),$n!==null&&ui($n)&&($n=null),qn!==null&&ui(qn)&&(qn=null),Wr.forEach(Ul),Vr.forEach(Ul)}function _r(e,n){e.blockedOn===n&&(e.blockedOn=null,Da||(Da=!0,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,Fm)))}function Qr(e){function n(u){return _r(u,e)}if(0<Hu.length){_r(Hu[0],e);for(var t=1;t<Hu.length;t++){var r=Hu[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Un!==null&&_r(Un,e),$n!==null&&_r($n,e),qn!==null&&_r(qn,e),Wr.forEach(n),Vr.forEach(n),t=0;t<jn.length;t++)r=jn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<jn.length&&(t=jn[0],t.blockedOn===null);)y0(t),t.blockedOn===null&&jn.shift()}var Qt=Fn.ReactCurrentBatchConfig,Si=!0;function Tm(e,n,t,r){var u=O,i=Qt.transition;Qt.transition=null;try{O=1,Es(e,n,t,r)}finally{O=u,Qt.transition=i}}function Im(e,n,t,r){var u=O,i=Qt.transition;Qt.transition=null;try{O=4,Es(e,n,t,r)}finally{O=u,Qt.transition=i}}function Es(e,n,t,r){if(Si){var u=Fa(e,n,t,r);if(u===null)Uo(e,n,r,Ci,t),Hl(e,r);else if(Dm(u,e,n,t,r))r.stopPropagation();else if(Hl(e,r),n&4&&-1<Am.indexOf(e)){for(;u!==null;){var i=bu(u);if(i!==null&&p0(i),i=Fa(e,n,t,r),i===null&&Uo(e,n,r,Ci,t),i===u)break;u=i}u!==null&&r.stopPropagation()}else Uo(e,n,r,null,t)}}var Ci=null;function Fa(e,n,t,r){if(Ci=null,e=ws(r),e=dt(e),e!==null)if(n=Ct(e),n===null)e=null;else if(t=n.tag,t===13){if(e=i0(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ci=e,null}function b0(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(bm()){case _s:return 1;case l0:return 4;case wi:case xm:return 16;case c0:return 536870912;default:return 16}default:return 16}}var Bn=null,As=null,ii=null;function x0(){if(ii)return ii;var e,n=As,t=n.length,r,u="value"in Bn?Bn.value:Bn.textContent,i=u.length;for(e=0;e<t&&n[e]===u[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===u[i-r];r++);return ii=u.slice(e,1<r?1-r:void 0)}function oi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Uu(){return!0}function $l(){return!1}function Re(e){function n(t,r,u,i,o){this._reactName=t,this._targetInst=u,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(t=e[a],this[a]=t?t(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Uu:$l,this.isPropagationStopped=$l,this}return W(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Uu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Uu)},persist:function(){},isPersistent:Uu}),n}var fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ds=Re(fr),yu=W({},fr,{view:0,detail:0}),Pm=Re(yu),No,Ro,Sr,eo=W({},yu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sr&&(Sr&&e.type==="mousemove"?(No=e.screenX-Sr.screenX,Ro=e.screenY-Sr.screenY):Ro=No=0,Sr=e),No)},movementY:function(e){return"movementY"in e?e.movementY:Ro}}),ql=Re(eo),Nm=W({},eo,{dataTransfer:0}),Rm=Re(Nm),Lm=W({},yu,{relatedTarget:0}),Lo=Re(Lm),jm=W({},fr,{animationName:0,elapsedTime:0,pseudoElement:0}),Om=Re(jm),Mm=W({},fr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Bm=Re(Mm),zm=W({},fr,{data:0}),Gl=Re(zm),Hm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Um={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$m={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=$m[e])?!!n[e]:!1}function Fs(){return qm}var Gm=W({},yu,{key:function(e){if(e.key){var n=Hm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=oi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Um[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fs,charCode:function(e){return e.type==="keypress"?oi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?oi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Wm=Re(Gm),Vm=W({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wl=Re(Vm),Qm=W({},yu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fs}),Ym=Re(Qm),Km=W({},fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jm=Re(Km),Zm=W({},eo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xm=Re(Zm),e1=[9,13,27,32],Ts=Cn&&"CompositionEvent"in window,jr=null;Cn&&"documentMode"in document&&(jr=document.documentMode);var n1=Cn&&"TextEvent"in window&&!jr,v0=Cn&&(!Ts||jr&&8<jr&&11>=jr),Vl=" ",Ql=!1;function k0(e,n){switch(e){case"keyup":return e1.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function w0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Pt=!1;function t1(e,n){switch(e){case"compositionend":return w0(n);case"keypress":return n.which!==32?null:(Ql=!0,Vl);case"textInput":return e=n.data,e===Vl&&Ql?null:e;default:return null}}function r1(e,n){if(Pt)return e==="compositionend"||!Ts&&k0(e,n)?(e=x0(),ii=As=Bn=null,Pt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return v0&&n.locale!=="ko"?null:n.data;default:return null}}var u1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!u1[e.type]:n==="textarea"}function _0(e,n,t,r){e0(r),n=Ei(n,"onChange"),0<n.length&&(t=new Ds("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Or=null,Yr=null;function i1(e){R0(e,0)}function no(e){var n=Lt(e);if(Vd(n))return e}function o1(e,n){if(e==="change")return n}var S0=!1;if(Cn){var jo;if(Cn){var Oo="oninput"in document;if(!Oo){var Kl=document.createElement("div");Kl.setAttribute("oninput","return;"),Oo=typeof Kl.oninput=="function"}jo=Oo}else jo=!1;S0=jo&&(!document.documentMode||9<document.documentMode)}function Jl(){Or&&(Or.detachEvent("onpropertychange",C0),Yr=Or=null)}function C0(e){if(e.propertyName==="value"&&no(Yr)){var n=[];_0(n,Yr,e,ws(e)),u0(i1,n)}}function a1(e,n,t){e==="focusin"?(Jl(),Or=n,Yr=t,Or.attachEvent("onpropertychange",C0)):e==="focusout"&&Jl()}function s1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return no(Yr)}function l1(e,n){if(e==="click")return no(n)}function c1(e,n){if(e==="input"||e==="change")return no(n)}function d1(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ke=typeof Object.is=="function"?Object.is:d1;function Kr(e,n){if(Ke(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var u=t[r];if(!da.call(n,u)||!Ke(e[u],n[u]))return!1}return!0}function Zl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xl(e,n){var t=Zl(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Zl(t)}}function E0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?E0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function A0(){for(var e=window,n=xi();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=xi(e.document)}return n}function Is(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function f1(e){var n=A0(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&E0(t.ownerDocument.documentElement,t)){if(r!==null&&Is(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var u=t.textContent.length,i=Math.min(r.start,u);r=r.end===void 0?i:Math.min(r.end,u),!e.extend&&i>r&&(u=r,r=i,i=u),u=Xl(t,i);var o=Xl(t,r);u&&o&&(e.rangeCount!==1||e.anchorNode!==u.node||e.anchorOffset!==u.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(u.node,u.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var p1=Cn&&"documentMode"in document&&11>=document.documentMode,Nt=null,Ta=null,Mr=null,Ia=!1;function ec(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ia||Nt==null||Nt!==xi(r)||(r=Nt,"selectionStart"in r&&Is(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mr&&Kr(Mr,r)||(Mr=r,r=Ei(Ta,"onSelect"),0<r.length&&(n=new Ds("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Nt)))}function $u(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Rt={animationend:$u("Animation","AnimationEnd"),animationiteration:$u("Animation","AnimationIteration"),animationstart:$u("Animation","AnimationStart"),transitionend:$u("Transition","TransitionEnd")},Mo={},D0={};Cn&&(D0=document.createElement("div").style,"AnimationEvent"in window||(delete Rt.animationend.animation,delete Rt.animationiteration.animation,delete Rt.animationstart.animation),"TransitionEvent"in window||delete Rt.transitionend.transition);function to(e){if(Mo[e])return Mo[e];if(!Rt[e])return e;var n=Rt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in D0)return Mo[e]=n[t];return e}var F0=to("animationend"),T0=to("animationiteration"),I0=to("animationstart"),P0=to("transitionend"),N0=new Map,nc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tt(e,n){N0.set(e,n),St(n,[e])}for(var Bo=0;Bo<nc.length;Bo++){var zo=nc[Bo],h1=zo.toLowerCase(),m1=zo[0].toUpperCase()+zo.slice(1);tt(h1,"on"+m1)}tt(F0,"onAnimationEnd");tt(T0,"onAnimationIteration");tt(I0,"onAnimationStart");tt("dblclick","onDoubleClick");tt("focusin","onFocus");tt("focusout","onBlur");tt(P0,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);St("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));St("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));St("onBeforeInput",["compositionend","keypress","textInput","paste"]);St("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));St("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));St("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),g1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));function tc(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,hm(r,n,void 0,e),e.currentTarget=null}function R0(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],u=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var o=r.length-1;0<=o;o--){var a=r[o],s=a.instance,l=a.currentTarget;if(a=a.listener,s!==i&&u.isPropagationStopped())break e;tc(u,a,l),i=s}else for(o=0;o<r.length;o++){if(a=r[o],s=a.instance,l=a.currentTarget,a=a.listener,s!==i&&u.isPropagationStopped())break e;tc(u,a,l),i=s}}}if(ki)throw e=Ea,ki=!1,Ea=null,e}function z(e,n){var t=n[ja];t===void 0&&(t=n[ja]=new Set);var r=e+"__bubble";t.has(r)||(L0(n,e,2,!1),t.add(r))}function Ho(e,n,t){var r=0;n&&(r|=4),L0(t,e,r,n)}var qu="_reactListening"+Math.random().toString(36).slice(2);function Jr(e){if(!e[qu]){e[qu]=!0,Ud.forEach(function(t){t!=="selectionchange"&&(g1.has(t)||Ho(t,!1,e),Ho(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[qu]||(n[qu]=!0,Ho("selectionchange",!1,n))}}function L0(e,n,t,r){switch(b0(n)){case 1:var u=Tm;break;case 4:u=Im;break;default:u=Es}t=u.bind(null,n,t,e),u=void 0,!Ca||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,t,{capture:!0,passive:u}):e.addEventListener(n,t,!0):u!==void 0?e.addEventListener(n,t,{passive:u}):e.addEventListener(n,t,!1)}function Uo(e,n,t,r,u){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===u||a.nodeType===8&&a.parentNode===u)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===u||s.nodeType===8&&s.parentNode===u))return;o=o.return}for(;a!==null;){if(o=dt(a),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}a=a.parentNode}}r=r.return}u0(function(){var l=i,c=ws(t),d=[];e:{var f=N0.get(e);if(f!==void 0){var m=Ds,p=e;switch(e){case"keypress":if(oi(t)===0)break e;case"keydown":case"keyup":m=Wm;break;case"focusin":p="focus",m=Lo;break;case"focusout":p="blur",m=Lo;break;case"beforeblur":case"afterblur":m=Lo;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=ql;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Rm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Ym;break;case F0:case T0:case I0:m=Om;break;case P0:m=Jm;break;case"scroll":m=Pm;break;case"wheel":m=Xm;break;case"copy":case"cut":case"paste":m=Bm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Wl}var x=(n&4)!==0,v=!x&&e==="scroll",y=x?f!==null?f+"Capture":null:f;x=[];for(var h=l,g;h!==null;){g=h;var k=g.stateNode;if(g.tag===5&&k!==null&&(g=k,y!==null&&(k=Gr(h,y),k!=null&&x.push(Zr(h,k,g)))),v)break;h=h.return}0<x.length&&(f=new m(f,p,null,t,c),d.push({event:f,listeners:x}))}}if(!(n&7)){e:{if(f=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",f&&t!==_a&&(p=t.relatedTarget||t.fromElement)&&(dt(p)||p[En]))break e;if((m||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,m?(p=t.relatedTarget||t.toElement,m=l,p=p?dt(p):null,p!==null&&(v=Ct(p),p!==v||p.tag!==5&&p.tag!==6)&&(p=null)):(m=null,p=l),m!==p)){if(x=ql,k="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(x=Wl,k="onPointerLeave",y="onPointerEnter",h="pointer"),v=m==null?f:Lt(m),g=p==null?f:Lt(p),f=new x(k,h+"leave",m,t,c),f.target=v,f.relatedTarget=g,k=null,dt(c)===l&&(x=new x(y,h+"enter",p,t,c),x.target=g,x.relatedTarget=v,k=x),v=k,m&&p)n:{for(x=m,y=p,h=0,g=x;g;g=At(g))h++;for(g=0,k=y;k;k=At(k))g++;for(;0<h-g;)x=At(x),h--;for(;0<g-h;)y=At(y),g--;for(;h--;){if(x===y||y!==null&&x===y.alternate)break n;x=At(x),y=At(y)}x=null}else x=null;m!==null&&rc(d,f,m,x,!1),p!==null&&v!==null&&rc(d,v,p,x,!0)}}e:{if(f=l?Lt(l):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var _=o1;else if(Yl(f))if(S0)_=c1;else{_=s1;var S=a1}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(_=l1);if(_&&(_=_(e,l))){_0(d,_,t,c);break e}S&&S(e,f,l),e==="focusout"&&(S=f._wrapperState)&&S.controlled&&f.type==="number"&&ba(f,"number",f.value)}switch(S=l?Lt(l):window,e){case"focusin":(Yl(S)||S.contentEditable==="true")&&(Nt=S,Ta=l,Mr=null);break;case"focusout":Mr=Ta=Nt=null;break;case"mousedown":Ia=!0;break;case"contextmenu":case"mouseup":case"dragend":Ia=!1,ec(d,t,c);break;case"selectionchange":if(p1)break;case"keydown":case"keyup":ec(d,t,c)}var E;if(Ts)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else Pt?k0(e,t)&&(A="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(v0&&t.locale!=="ko"&&(Pt||A!=="onCompositionStart"?A==="onCompositionEnd"&&Pt&&(E=x0()):(Bn=c,As="value"in Bn?Bn.value:Bn.textContent,Pt=!0)),S=Ei(l,A),0<S.length&&(A=new Gl(A,e,null,t,c),d.push({event:A,listeners:S}),E?A.data=E:(E=w0(t),E!==null&&(A.data=E)))),(E=n1?t1(e,t):r1(e,t))&&(l=Ei(l,"onBeforeInput"),0<l.length&&(c=new Gl("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:l}),c.data=E))}R0(d,n)})}function Zr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ei(e,n){for(var t=n+"Capture",r=[];e!==null;){var u=e,i=u.stateNode;u.tag===5&&i!==null&&(u=i,i=Gr(e,t),i!=null&&r.unshift(Zr(e,i,u)),i=Gr(e,n),i!=null&&r.push(Zr(e,i,u))),e=e.return}return r}function At(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function rc(e,n,t,r,u){for(var i=n._reactName,o=[];t!==null&&t!==r;){var a=t,s=a.alternate,l=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&l!==null&&(a=l,u?(s=Gr(t,i),s!=null&&o.unshift(Zr(t,s,a))):u||(s=Gr(t,i),s!=null&&o.push(Zr(t,s,a)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var y1=/\r\n?/g,b1=/\u0000|\uFFFD/g;function uc(e){return(typeof e=="string"?e:""+e).replace(y1,`
`).replace(b1,"")}function Gu(e,n,t){if(n=uc(n),uc(e)!==n&&t)throw Error(C(425))}function Ai(){}var Pa=null,Na=null;function Ra(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var La=typeof setTimeout=="function"?setTimeout:void 0,x1=typeof clearTimeout=="function"?clearTimeout:void 0,ic=typeof Promise=="function"?Promise:void 0,v1=typeof queueMicrotask=="function"?queueMicrotask:typeof ic<"u"?function(e){return ic.resolve(null).then(e).catch(k1)}:La;function k1(e){setTimeout(function(){throw e})}function $o(e,n){var t=n,r=0;do{var u=t.nextSibling;if(e.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"){if(r===0){e.removeChild(u),Qr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=u}while(t);Qr(n)}function Gn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function oc(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var pr=Math.random().toString(36).slice(2),nn="__reactFiber$"+pr,Xr="__reactProps$"+pr,En="__reactContainer$"+pr,ja="__reactEvents$"+pr,w1="__reactListeners$"+pr,_1="__reactHandles$"+pr;function dt(e){var n=e[nn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[En]||t[nn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=oc(e);e!==null;){if(t=e[nn])return t;e=oc(e)}return n}e=t,t=e.parentNode}return null}function bu(e){return e=e[nn]||e[En],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Lt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(C(33))}function ro(e){return e[Xr]||null}var Oa=[],jt=-1;function rt(e){return{current:e}}function H(e){0>jt||(e.current=Oa[jt],Oa[jt]=null,jt--)}function M(e,n){jt++,Oa[jt]=e.current,e.current=n}var Zn={},he=rt(Zn),Se=rt(!1),bt=Zn;function Xt(e,n){var t=e.type.contextTypes;if(!t)return Zn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var u={},i;for(i in t)u[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=u),u}function Ce(e){return e=e.childContextTypes,e!=null}function Di(){H(Se),H(he)}function ac(e,n,t){if(he.current!==Zn)throw Error(C(168));M(he,n),M(Se,t)}function j0(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var u in r)if(!(u in n))throw Error(C(108,am(e)||"Unknown",u));return W({},t,r)}function Fi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Zn,bt=he.current,M(he,e),M(Se,Se.current),!0}function sc(e,n,t){var r=e.stateNode;if(!r)throw Error(C(169));t?(e=j0(e,n,bt),r.__reactInternalMemoizedMergedChildContext=e,H(Se),H(he),M(he,e)):H(Se),M(Se,t)}var bn=null,uo=!1,qo=!1;function O0(e){bn===null?bn=[e]:bn.push(e)}function S1(e){uo=!0,O0(e)}function ut(){if(!qo&&bn!==null){qo=!0;var e=0,n=O;try{var t=bn;for(O=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}bn=null,uo=!1}catch(u){throw bn!==null&&(bn=bn.slice(e+1)),s0(_s,ut),u}finally{O=n,qo=!1}}return null}var Ot=[],Mt=0,Ti=null,Ii=0,Le=[],je=0,xt=null,kn=1,wn="";function lt(e,n){Ot[Mt++]=Ii,Ot[Mt++]=Ti,Ti=e,Ii=n}function M0(e,n,t){Le[je++]=kn,Le[je++]=wn,Le[je++]=xt,xt=e;var r=kn;e=wn;var u=32-Qe(r)-1;r&=~(1<<u),t+=1;var i=32-Qe(n)+u;if(30<i){var o=u-u%5;i=(r&(1<<o)-1).toString(32),r>>=o,u-=o,kn=1<<32-Qe(n)+u|t<<u|r,wn=i+e}else kn=1<<i|t<<u|r,wn=e}function Ps(e){e.return!==null&&(lt(e,1),M0(e,1,0))}function Ns(e){for(;e===Ti;)Ti=Ot[--Mt],Ot[Mt]=null,Ii=Ot[--Mt],Ot[Mt]=null;for(;e===xt;)xt=Le[--je],Le[je]=null,wn=Le[--je],Le[je]=null,kn=Le[--je],Le[je]=null}var Te=null,Fe=null,U=!1,Ve=null;function B0(e,n){var t=Oe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function lc(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Te=e,Fe=Gn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Te=e,Fe=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=xt!==null?{id:kn,overflow:wn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Oe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Te=e,Fe=null,!0):!1;default:return!1}}function Ma(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ba(e){if(U){var n=Fe;if(n){var t=n;if(!lc(e,n)){if(Ma(e))throw Error(C(418));n=Gn(t.nextSibling);var r=Te;n&&lc(e,n)?B0(r,t):(e.flags=e.flags&-4097|2,U=!1,Te=e)}}else{if(Ma(e))throw Error(C(418));e.flags=e.flags&-4097|2,U=!1,Te=e}}}function cc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Te=e}function Wu(e){if(e!==Te)return!1;if(!U)return cc(e),U=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Ra(e.type,e.memoizedProps)),n&&(n=Fe)){if(Ma(e))throw z0(),Error(C(418));for(;n;)B0(e,n),n=Gn(n.nextSibling)}if(cc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Fe=Gn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Fe=null}}else Fe=Te?Gn(e.stateNode.nextSibling):null;return!0}function z0(){for(var e=Fe;e;)e=Gn(e.nextSibling)}function er(){Fe=Te=null,U=!1}function Rs(e){Ve===null?Ve=[e]:Ve.push(e)}var C1=Fn.ReactCurrentBatchConfig;function Cr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(C(309));var r=t.stateNode}if(!r)throw Error(C(147,e));var u=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(o){var a=u.refs;o===null?delete a[i]:a[i]=o},n._stringRef=i,n)}if(typeof e!="string")throw Error(C(284));if(!t._owner)throw Error(C(290,e))}return e}function Vu(e,n){throw e=Object.prototype.toString.call(n),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function dc(e){var n=e._init;return n(e._payload)}function H0(e){function n(y,h){if(e){var g=y.deletions;g===null?(y.deletions=[h],y.flags|=16):g.push(h)}}function t(y,h){if(!e)return null;for(;h!==null;)n(y,h),h=h.sibling;return null}function r(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function u(y,h){return y=Yn(y,h),y.index=0,y.sibling=null,y}function i(y,h,g){return y.index=g,e?(g=y.alternate,g!==null?(g=g.index,g<h?(y.flags|=2,h):g):(y.flags|=2,h)):(y.flags|=1048576,h)}function o(y){return e&&y.alternate===null&&(y.flags|=2),y}function a(y,h,g,k){return h===null||h.tag!==6?(h=Jo(g,y.mode,k),h.return=y,h):(h=u(h,g),h.return=y,h)}function s(y,h,g,k){var _=g.type;return _===It?c(y,h,g.props.children,k,g.key):h!==null&&(h.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Nn&&dc(_)===h.type)?(k=u(h,g.props),k.ref=Cr(y,h,g),k.return=y,k):(k=pi(g.type,g.key,g.props,null,y.mode,k),k.ref=Cr(y,h,g),k.return=y,k)}function l(y,h,g,k){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=Zo(g,y.mode,k),h.return=y,h):(h=u(h,g.children||[]),h.return=y,h)}function c(y,h,g,k,_){return h===null||h.tag!==7?(h=gt(g,y.mode,k,_),h.return=y,h):(h=u(h,g),h.return=y,h)}function d(y,h,g){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Jo(""+h,y.mode,g),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ju:return g=pi(h.type,h.key,h.props,null,y.mode,g),g.ref=Cr(y,null,h),g.return=y,g;case Tt:return h=Zo(h,y.mode,g),h.return=y,h;case Nn:var k=h._init;return d(y,k(h._payload),g)}if(Tr(h)||vr(h))return h=gt(h,y.mode,g,null),h.return=y,h;Vu(y,h)}return null}function f(y,h,g,k){var _=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return _!==null?null:a(y,h,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ju:return g.key===_?s(y,h,g,k):null;case Tt:return g.key===_?l(y,h,g,k):null;case Nn:return _=g._init,f(y,h,_(g._payload),k)}if(Tr(g)||vr(g))return _!==null?null:c(y,h,g,k,null);Vu(y,g)}return null}function m(y,h,g,k,_){if(typeof k=="string"&&k!==""||typeof k=="number")return y=y.get(g)||null,a(h,y,""+k,_);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ju:return y=y.get(k.key===null?g:k.key)||null,s(h,y,k,_);case Tt:return y=y.get(k.key===null?g:k.key)||null,l(h,y,k,_);case Nn:var S=k._init;return m(y,h,g,S(k._payload),_)}if(Tr(k)||vr(k))return y=y.get(g)||null,c(h,y,k,_,null);Vu(h,k)}return null}function p(y,h,g,k){for(var _=null,S=null,E=h,A=h=0,P=null;E!==null&&A<g.length;A++){E.index>A?(P=E,E=null):P=E.sibling;var I=f(y,E,g[A],k);if(I===null){E===null&&(E=P);break}e&&E&&I.alternate===null&&n(y,E),h=i(I,h,A),S===null?_=I:S.sibling=I,S=I,E=P}if(A===g.length)return t(y,E),U&&lt(y,A),_;if(E===null){for(;A<g.length;A++)E=d(y,g[A],k),E!==null&&(h=i(E,h,A),S===null?_=E:S.sibling=E,S=E);return U&&lt(y,A),_}for(E=r(y,E);A<g.length;A++)P=m(E,y,A,g[A],k),P!==null&&(e&&P.alternate!==null&&E.delete(P.key===null?A:P.key),h=i(P,h,A),S===null?_=P:S.sibling=P,S=P);return e&&E.forEach(function(ne){return n(y,ne)}),U&&lt(y,A),_}function x(y,h,g,k){var _=vr(g);if(typeof _!="function")throw Error(C(150));if(g=_.call(g),g==null)throw Error(C(151));for(var S=_=null,E=h,A=h=0,P=null,I=g.next();E!==null&&!I.done;A++,I=g.next()){E.index>A?(P=E,E=null):P=E.sibling;var ne=f(y,E,I.value,k);if(ne===null){E===null&&(E=P);break}e&&E&&ne.alternate===null&&n(y,E),h=i(ne,h,A),S===null?_=ne:S.sibling=ne,S=ne,E=P}if(I.done)return t(y,E),U&&lt(y,A),_;if(E===null){for(;!I.done;A++,I=g.next())I=d(y,I.value,k),I!==null&&(h=i(I,h,A),S===null?_=I:S.sibling=I,S=I);return U&&lt(y,A),_}for(E=r(y,E);!I.done;A++,I=g.next())I=m(E,y,A,I.value,k),I!==null&&(e&&I.alternate!==null&&E.delete(I.key===null?A:I.key),h=i(I,h,A),S===null?_=I:S.sibling=I,S=I);return e&&E.forEach(function(it){return n(y,it)}),U&&lt(y,A),_}function v(y,h,g,k){if(typeof g=="object"&&g!==null&&g.type===It&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case ju:e:{for(var _=g.key,S=h;S!==null;){if(S.key===_){if(_=g.type,_===It){if(S.tag===7){t(y,S.sibling),h=u(S,g.props.children),h.return=y,y=h;break e}}else if(S.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Nn&&dc(_)===S.type){t(y,S.sibling),h=u(S,g.props),h.ref=Cr(y,S,g),h.return=y,y=h;break e}t(y,S);break}else n(y,S);S=S.sibling}g.type===It?(h=gt(g.props.children,y.mode,k,g.key),h.return=y,y=h):(k=pi(g.type,g.key,g.props,null,y.mode,k),k.ref=Cr(y,h,g),k.return=y,y=k)}return o(y);case Tt:e:{for(S=g.key;h!==null;){if(h.key===S)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){t(y,h.sibling),h=u(h,g.children||[]),h.return=y,y=h;break e}else{t(y,h);break}else n(y,h);h=h.sibling}h=Zo(g,y.mode,k),h.return=y,y=h}return o(y);case Nn:return S=g._init,v(y,h,S(g._payload),k)}if(Tr(g))return p(y,h,g,k);if(vr(g))return x(y,h,g,k);Vu(y,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,h!==null&&h.tag===6?(t(y,h.sibling),h=u(h,g),h.return=y,y=h):(t(y,h),h=Jo(g,y.mode,k),h.return=y,y=h),o(y)):t(y,h)}return v}var nr=H0(!0),U0=H0(!1),Pi=rt(null),Ni=null,Bt=null,Ls=null;function js(){Ls=Bt=Ni=null}function Os(e){var n=Pi.current;H(Pi),e._currentValue=n}function za(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Yt(e,n){Ni=e,Ls=Bt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(we=!0),e.firstContext=null)}function ze(e){var n=e._currentValue;if(Ls!==e)if(e={context:e,memoizedValue:n,next:null},Bt===null){if(Ni===null)throw Error(C(308));Bt=e,Ni.dependencies={lanes:0,firstContext:e}}else Bt=Bt.next=e;return n}var ft=null;function Ms(e){ft===null?ft=[e]:ft.push(e)}function $0(e,n,t,r){var u=n.interleaved;return u===null?(t.next=t,Ms(n)):(t.next=u.next,u.next=t),n.interleaved=t,An(e,r)}function An(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Rn=!1;function Bs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function q0(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function _n(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Wn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,j&2){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,An(e,t)}return u=r.interleaved,u===null?(n.next=n,Ms(r)):(n.next=u.next,u.next=n),r.interleaved=n,An(e,t)}function ai(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ss(e,t)}}function fc(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var u=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?u=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?u=i=n:i=i.next=n}else u=i=n;t={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Ri(e,n,t,r){var u=e.updateQueue;Rn=!1;var i=u.firstBaseUpdate,o=u.lastBaseUpdate,a=u.shared.pending;if(a!==null){u.shared.pending=null;var s=a,l=s.next;s.next=null,o===null?i=l:o.next=l,o=s;var c=e.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=l:a.next=l,c.lastBaseUpdate=s))}if(i!==null){var d=u.baseState;o=0,c=l=s=null,a=i;do{var f=a.lane,m=a.eventTime;if((r&f)===f){c!==null&&(c=c.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var p=e,x=a;switch(f=n,m=t,x.tag){case 1:if(p=x.payload,typeof p=="function"){d=p.call(m,d,f);break e}d=p;break e;case 3:p.flags=p.flags&-65537|128;case 0:if(p=x.payload,f=typeof p=="function"?p.call(m,d,f):p,f==null)break e;d=W({},d,f);break e;case 2:Rn=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,f=u.effects,f===null?u.effects=[a]:f.push(a))}else m={eventTime:m,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(l=c=m,s=d):c=c.next=m,o|=f;if(a=a.next,a===null){if(a=u.shared.pending,a===null)break;f=a,a=f.next,f.next=null,u.lastBaseUpdate=f,u.shared.pending=null}}while(!0);if(c===null&&(s=d),u.baseState=s,u.firstBaseUpdate=l,u.lastBaseUpdate=c,n=u.shared.interleaved,n!==null){u=n;do o|=u.lane,u=u.next;while(u!==n)}else i===null&&(u.shared.lanes=0);kt|=o,e.lanes=o,e.memoizedState=d}}function pc(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],u=r.callback;if(u!==null){if(r.callback=null,r=t,typeof u!="function")throw Error(C(191,u));u.call(r)}}}var xu={},an=rt(xu),eu=rt(xu),nu=rt(xu);function pt(e){if(e===xu)throw Error(C(174));return e}function zs(e,n){switch(M(nu,n),M(eu,e),M(an,xu),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:va(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=va(n,e)}H(an),M(an,n)}function tr(){H(an),H(eu),H(nu)}function G0(e){pt(nu.current);var n=pt(an.current),t=va(n,e.type);n!==t&&(M(eu,e),M(an,t))}function Hs(e){eu.current===e&&(H(an),H(eu))}var $=rt(0);function Li(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Go=[];function Us(){for(var e=0;e<Go.length;e++)Go[e]._workInProgressVersionPrimary=null;Go.length=0}var si=Fn.ReactCurrentDispatcher,Wo=Fn.ReactCurrentBatchConfig,vt=0,q=null,X=null,ue=null,ji=!1,Br=!1,tu=0,E1=0;function de(){throw Error(C(321))}function $s(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ke(e[t],n[t]))return!1;return!0}function qs(e,n,t,r,u,i){if(vt=i,q=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,si.current=e===null||e.memoizedState===null?T1:I1,e=t(r,u),Br){i=0;do{if(Br=!1,tu=0,25<=i)throw Error(C(301));i+=1,ue=X=null,n.updateQueue=null,si.current=P1,e=t(r,u)}while(Br)}if(si.current=Oi,n=X!==null&&X.next!==null,vt=0,ue=X=q=null,ji=!1,n)throw Error(C(300));return e}function Gs(){var e=tu!==0;return tu=0,e}function en(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ue===null?q.memoizedState=ue=e:ue=ue.next=e,ue}function He(){if(X===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=X.next;var n=ue===null?q.memoizedState:ue.next;if(n!==null)ue=n,X=e;else{if(e===null)throw Error(C(310));X=e,e={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},ue===null?q.memoizedState=ue=e:ue=ue.next=e}return ue}function ru(e,n){return typeof n=="function"?n(e):n}function Vo(e){var n=He(),t=n.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var r=X,u=r.baseQueue,i=t.pending;if(i!==null){if(u!==null){var o=u.next;u.next=i.next,i.next=o}r.baseQueue=u=i,t.pending=null}if(u!==null){i=u.next,r=r.baseState;var a=o=null,s=null,l=i;do{var c=l.lane;if((vt&c)===c)s!==null&&(s=s.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),r=l.hasEagerState?l.eagerState:e(r,l.action);else{var d={lane:c,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};s===null?(a=s=d,o=r):s=s.next=d,q.lanes|=c,kt|=c}l=l.next}while(l!==null&&l!==i);s===null?o=r:s.next=a,Ke(r,n.memoizedState)||(we=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=s,t.lastRenderedState=r}if(e=t.interleaved,e!==null){u=e;do i=u.lane,q.lanes|=i,kt|=i,u=u.next;while(u!==e)}else u===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Qo(e){var n=He(),t=n.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var r=t.dispatch,u=t.pending,i=n.memoizedState;if(u!==null){t.pending=null;var o=u=u.next;do i=e(i,o.action),o=o.next;while(o!==u);Ke(i,n.memoizedState)||(we=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function W0(){}function V0(e,n){var t=q,r=He(),u=n(),i=!Ke(r.memoizedState,u);if(i&&(r.memoizedState=u,we=!0),r=r.queue,Ws(K0.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||ue!==null&&ue.memoizedState.tag&1){if(t.flags|=2048,uu(9,Y0.bind(null,t,r,u,n),void 0,null),oe===null)throw Error(C(349));vt&30||Q0(t,n,u)}return u}function Q0(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=q.updateQueue,n===null?(n={lastEffect:null,stores:null},q.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Y0(e,n,t,r){n.value=t,n.getSnapshot=r,J0(n)&&Z0(e)}function K0(e,n,t){return t(function(){J0(n)&&Z0(e)})}function J0(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ke(e,t)}catch{return!0}}function Z0(e){var n=An(e,1);n!==null&&Ye(n,e,1,-1)}function hc(e){var n=en();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ru,lastRenderedState:e},n.queue=e,e=e.dispatch=F1.bind(null,q,e),[n.memoizedState,e]}function uu(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=q.updateQueue,n===null?(n={lastEffect:null,stores:null},q.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function X0(){return He().memoizedState}function li(e,n,t,r){var u=en();q.flags|=e,u.memoizedState=uu(1|n,t,void 0,r===void 0?null:r)}function io(e,n,t,r){var u=He();r=r===void 0?null:r;var i=void 0;if(X!==null){var o=X.memoizedState;if(i=o.destroy,r!==null&&$s(r,o.deps)){u.memoizedState=uu(n,t,i,r);return}}q.flags|=e,u.memoizedState=uu(1|n,t,i,r)}function mc(e,n){return li(8390656,8,e,n)}function Ws(e,n){return io(2048,8,e,n)}function ef(e,n){return io(4,2,e,n)}function nf(e,n){return io(4,4,e,n)}function tf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function rf(e,n,t){return t=t!=null?t.concat([e]):null,io(4,4,tf.bind(null,n,e),t)}function Vs(){}function uf(e,n){var t=He();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&$s(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function of(e,n){var t=He();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&$s(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function af(e,n,t){return vt&21?(Ke(t,n)||(t=d0(),q.lanes|=t,kt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,we=!0),e.memoizedState=t)}function A1(e,n){var t=O;O=t!==0&&4>t?t:4,e(!0);var r=Wo.transition;Wo.transition={};try{e(!1),n()}finally{O=t,Wo.transition=r}}function sf(){return He().memoizedState}function D1(e,n,t){var r=Qn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},lf(e))cf(n,t);else if(t=$0(e,n,t,r),t!==null){var u=ye();Ye(t,e,r,u),df(t,n,r)}}function F1(e,n,t){var r=Qn(e),u={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(lf(e))cf(n,u);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,a=i(o,t);if(u.hasEagerState=!0,u.eagerState=a,Ke(a,o)){var s=n.interleaved;s===null?(u.next=u,Ms(n)):(u.next=s.next,s.next=u),n.interleaved=u;return}}catch{}finally{}t=$0(e,n,u,r),t!==null&&(u=ye(),Ye(t,e,r,u),df(t,n,r))}}function lf(e){var n=e.alternate;return e===q||n!==null&&n===q}function cf(e,n){Br=ji=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function df(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ss(e,t)}}var Oi={readContext:ze,useCallback:de,useContext:de,useEffect:de,useImperativeHandle:de,useInsertionEffect:de,useLayoutEffect:de,useMemo:de,useReducer:de,useRef:de,useState:de,useDebugValue:de,useDeferredValue:de,useTransition:de,useMutableSource:de,useSyncExternalStore:de,useId:de,unstable_isNewReconciler:!1},T1={readContext:ze,useCallback:function(e,n){return en().memoizedState=[e,n===void 0?null:n],e},useContext:ze,useEffect:mc,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,li(4194308,4,tf.bind(null,n,e),t)},useLayoutEffect:function(e,n){return li(4194308,4,e,n)},useInsertionEffect:function(e,n){return li(4,2,e,n)},useMemo:function(e,n){var t=en();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=en();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=D1.bind(null,q,e),[r.memoizedState,e]},useRef:function(e){var n=en();return e={current:e},n.memoizedState=e},useState:hc,useDebugValue:Vs,useDeferredValue:function(e){return en().memoizedState=e},useTransition:function(){var e=hc(!1),n=e[0];return e=A1.bind(null,e[1]),en().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=q,u=en();if(U){if(t===void 0)throw Error(C(407));t=t()}else{if(t=n(),oe===null)throw Error(C(349));vt&30||Q0(r,n,t)}u.memoizedState=t;var i={value:t,getSnapshot:n};return u.queue=i,mc(K0.bind(null,r,i,e),[e]),r.flags|=2048,uu(9,Y0.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=en(),n=oe.identifierPrefix;if(U){var t=wn,r=kn;t=(r&~(1<<32-Qe(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=tu++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=E1++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},I1={readContext:ze,useCallback:uf,useContext:ze,useEffect:Ws,useImperativeHandle:rf,useInsertionEffect:ef,useLayoutEffect:nf,useMemo:of,useReducer:Vo,useRef:X0,useState:function(){return Vo(ru)},useDebugValue:Vs,useDeferredValue:function(e){var n=He();return af(n,X.memoizedState,e)},useTransition:function(){var e=Vo(ru)[0],n=He().memoizedState;return[e,n]},useMutableSource:W0,useSyncExternalStore:V0,useId:sf,unstable_isNewReconciler:!1},P1={readContext:ze,useCallback:uf,useContext:ze,useEffect:Ws,useImperativeHandle:rf,useInsertionEffect:ef,useLayoutEffect:nf,useMemo:of,useReducer:Qo,useRef:X0,useState:function(){return Qo(ru)},useDebugValue:Vs,useDeferredValue:function(e){var n=He();return X===null?n.memoizedState=e:af(n,X.memoizedState,e)},useTransition:function(){var e=Qo(ru)[0],n=He().memoizedState;return[e,n]},useMutableSource:W0,useSyncExternalStore:V0,useId:sf,unstable_isNewReconciler:!1};function Ge(e,n){if(e&&e.defaultProps){n=W({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Ha(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:W({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var oo={isMounted:function(e){return(e=e._reactInternals)?Ct(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ye(),u=Qn(e),i=_n(r,u);i.payload=n,t!=null&&(i.callback=t),n=Wn(e,i,u),n!==null&&(Ye(n,e,u,r),ai(n,e,u))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ye(),u=Qn(e),i=_n(r,u);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=Wn(e,i,u),n!==null&&(Ye(n,e,u,r),ai(n,e,u))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ye(),r=Qn(e),u=_n(t,r);u.tag=2,n!=null&&(u.callback=n),n=Wn(e,u,r),n!==null&&(Ye(n,e,r,t),ai(n,e,r))}};function gc(e,n,t,r,u,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):n.prototype&&n.prototype.isPureReactComponent?!Kr(t,r)||!Kr(u,i):!0}function ff(e,n,t){var r=!1,u=Zn,i=n.contextType;return typeof i=="object"&&i!==null?i=ze(i):(u=Ce(n)?bt:he.current,r=n.contextTypes,i=(r=r!=null)?Xt(e,u):Zn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=oo,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=u,e.__reactInternalMemoizedMaskedChildContext=i),n}function yc(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&oo.enqueueReplaceState(n,n.state,null)}function Ua(e,n,t,r){var u=e.stateNode;u.props=t,u.state=e.memoizedState,u.refs={},Bs(e);var i=n.contextType;typeof i=="object"&&i!==null?u.context=ze(i):(i=Ce(n)?bt:he.current,u.context=Xt(e,i)),u.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Ha(e,n,i,t),u.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(n=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),n!==u.state&&oo.enqueueReplaceState(u,u.state,null),Ri(e,t,u,r),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308)}function rr(e,n){try{var t="",r=n;do t+=om(r),r=r.return;while(r);var u=t}catch(i){u=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:u,digest:null}}function Yo(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function $a(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var N1=typeof WeakMap=="function"?WeakMap:Map;function pf(e,n,t){t=_n(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Bi||(Bi=!0,Xa=r),$a(e,n)},t}function hf(e,n,t){t=_n(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var u=n.value;t.payload=function(){return r(u)},t.callback=function(){$a(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){$a(e,n),typeof r!="function"&&(Vn===null?Vn=new Set([this]):Vn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function bc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new N1;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(t)||(u.add(t),e=V1.bind(null,e,n,t),n.then(e,e))}function xc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function vc(e,n,t,r,u){return e.mode&1?(e.flags|=65536,e.lanes=u,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=_n(-1,1),n.tag=2,Wn(t,n,1))),t.lanes|=1),e)}var R1=Fn.ReactCurrentOwner,we=!1;function ge(e,n,t,r){n.child=e===null?U0(n,null,t,r):nr(n,e.child,t,r)}function kc(e,n,t,r,u){t=t.render;var i=n.ref;return Yt(n,u),r=qs(e,n,t,r,i,u),t=Gs(),e!==null&&!we?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~u,Dn(e,n,u)):(U&&t&&Ps(n),n.flags|=1,ge(e,n,r,u),n.child)}function wc(e,n,t,r,u){if(e===null){var i=t.type;return typeof i=="function"&&!nl(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,mf(e,n,i,r,u)):(e=pi(t.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&u)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Kr,t(o,r)&&e.ref===n.ref)return Dn(e,n,u)}return n.flags|=1,e=Yn(i,r),e.ref=n.ref,e.return=n,n.child=e}function mf(e,n,t,r,u){if(e!==null){var i=e.memoizedProps;if(Kr(i,r)&&e.ref===n.ref)if(we=!1,n.pendingProps=r=i,(e.lanes&u)!==0)e.flags&131072&&(we=!0);else return n.lanes=e.lanes,Dn(e,n,u)}return qa(e,n,t,r,u)}function gf(e,n,t){var r=n.pendingProps,u=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},M(Ht,De),De|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,M(Ht,De),De|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,M(Ht,De),De|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,M(Ht,De),De|=r;return ge(e,n,u,t),n.child}function yf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function qa(e,n,t,r,u){var i=Ce(t)?bt:he.current;return i=Xt(n,i),Yt(n,u),t=qs(e,n,t,r,i,u),r=Gs(),e!==null&&!we?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~u,Dn(e,n,u)):(U&&r&&Ps(n),n.flags|=1,ge(e,n,t,u),n.child)}function _c(e,n,t,r,u){if(Ce(t)){var i=!0;Fi(n)}else i=!1;if(Yt(n,u),n.stateNode===null)ci(e,n),ff(n,t,r),Ua(n,t,r,u),r=!0;else if(e===null){var o=n.stateNode,a=n.memoizedProps;o.props=a;var s=o.context,l=t.contextType;typeof l=="object"&&l!==null?l=ze(l):(l=Ce(t)?bt:he.current,l=Xt(n,l));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||s!==l)&&yc(n,o,r,l),Rn=!1;var f=n.memoizedState;o.state=f,Ri(n,r,o,u),s=n.memoizedState,a!==r||f!==s||Se.current||Rn?(typeof c=="function"&&(Ha(n,t,c,r),s=n.memoizedState),(a=Rn||gc(n,t,a,r,f,s,l))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=s),o.props=r,o.state=s,o.context=l,r=a):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,q0(e,n),a=n.memoizedProps,l=n.type===n.elementType?a:Ge(n.type,a),o.props=l,d=n.pendingProps,f=o.context,s=t.contextType,typeof s=="object"&&s!==null?s=ze(s):(s=Ce(t)?bt:he.current,s=Xt(n,s));var m=t.getDerivedStateFromProps;(c=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==s)&&yc(n,o,r,s),Rn=!1,f=n.memoizedState,o.state=f,Ri(n,r,o,u);var p=n.memoizedState;a!==d||f!==p||Se.current||Rn?(typeof m=="function"&&(Ha(n,t,m,r),p=n.memoizedState),(l=Rn||gc(n,t,l,r,f,p,s)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,p,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,p,s)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=p),o.props=r,o.state=p,o.context=s,r=l):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),r=!1)}return Ga(e,n,t,r,i,u)}function Ga(e,n,t,r,u,i){yf(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return u&&sc(n,t,!1),Dn(e,n,i);r=n.stateNode,R1.current=n;var a=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=nr(n,e.child,null,i),n.child=nr(n,null,a,i)):ge(e,n,a,i),n.memoizedState=r.state,u&&sc(n,t,!0),n.child}function bf(e){var n=e.stateNode;n.pendingContext?ac(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ac(e,n.context,!1),zs(e,n.containerInfo)}function Sc(e,n,t,r,u){return er(),Rs(u),n.flags|=256,ge(e,n,t,r),n.child}var Wa={dehydrated:null,treeContext:null,retryLane:0};function Va(e){return{baseLanes:e,cachePool:null,transitions:null}}function xf(e,n,t){var r=n.pendingProps,u=$.current,i=!1,o=(n.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(u&2)!==0),a?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(u|=1),M($,u&1),e===null)return Ba(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,i?(r=n.mode,i=n.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=lo(o,r,0,null),e=gt(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=Va(t),n.memoizedState=Wa,e):Qs(n,o));if(u=e.memoizedState,u!==null&&(a=u.dehydrated,a!==null))return L1(e,n,o,r,a,u,t);if(i){i=r.fallback,o=n.mode,u=e.child,a=u.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&n.child!==u?(r=n.child,r.childLanes=0,r.pendingProps=s,n.deletions=null):(r=Yn(u,s),r.subtreeFlags=u.subtreeFlags&14680064),a!==null?i=Yn(a,i):(i=gt(i,o,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,o=e.child.memoizedState,o=o===null?Va(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~t,n.memoizedState=Wa,r}return i=e.child,e=i.sibling,r=Yn(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Qs(e,n){return n=lo({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Qu(e,n,t,r){return r!==null&&Rs(r),nr(n,e.child,null,t),e=Qs(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function L1(e,n,t,r,u,i,o){if(t)return n.flags&256?(n.flags&=-257,r=Yo(Error(C(422))),Qu(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,u=n.mode,r=lo({mode:"visible",children:r.children},u,0,null),i=gt(i,u,o,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&nr(n,e.child,null,o),n.child.memoizedState=Va(o),n.memoizedState=Wa,i);if(!(n.mode&1))return Qu(e,n,o,null);if(u.data==="$!"){if(r=u.nextSibling&&u.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(C(419)),r=Yo(i,r,void 0),Qu(e,n,o,r)}if(a=(o&e.childLanes)!==0,we||a){if(r=oe,r!==null){switch(o&-o){case 4:u=2;break;case 16:u=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:u=32;break;case 536870912:u=268435456;break;default:u=0}u=u&(r.suspendedLanes|o)?0:u,u!==0&&u!==i.retryLane&&(i.retryLane=u,An(e,u),Ye(r,e,u,-1))}return el(),r=Yo(Error(C(421))),Qu(e,n,o,r)}return u.data==="$?"?(n.flags|=128,n.child=e.child,n=Q1.bind(null,e),u._reactRetry=n,null):(e=i.treeContext,Fe=Gn(u.nextSibling),Te=n,U=!0,Ve=null,e!==null&&(Le[je++]=kn,Le[je++]=wn,Le[je++]=xt,kn=e.id,wn=e.overflow,xt=n),n=Qs(n,r.children),n.flags|=4096,n)}function Cc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),za(e.return,n,t)}function Ko(e,n,t,r,u){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:u}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=u)}function vf(e,n,t){var r=n.pendingProps,u=r.revealOrder,i=r.tail;if(ge(e,n,r.children,t),r=$.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cc(e,t,n);else if(e.tag===19)Cc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(M($,r),!(n.mode&1))n.memoizedState=null;else switch(u){case"forwards":for(t=n.child,u=null;t!==null;)e=t.alternate,e!==null&&Li(e)===null&&(u=t),t=t.sibling;t=u,t===null?(u=n.child,n.child=null):(u=t.sibling,t.sibling=null),Ko(n,!1,u,t,i);break;case"backwards":for(t=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Li(e)===null){n.child=u;break}e=u.sibling,u.sibling=t,t=u,u=e}Ko(n,!0,t,null,i);break;case"together":Ko(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ci(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Dn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),kt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(C(153));if(n.child!==null){for(e=n.child,t=Yn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Yn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function j1(e,n,t){switch(n.tag){case 3:bf(n),er();break;case 5:G0(n);break;case 1:Ce(n.type)&&Fi(n);break;case 4:zs(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,u=n.memoizedProps.value;M(Pi,r._currentValue),r._currentValue=u;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(M($,$.current&1),n.flags|=128,null):t&n.child.childLanes?xf(e,n,t):(M($,$.current&1),e=Dn(e,n,t),e!==null?e.sibling:null);M($,$.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return vf(e,n,t);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),M($,$.current),r)break;return null;case 22:case 23:return n.lanes=0,gf(e,n,t)}return Dn(e,n,t)}var kf,Qa,wf,_f;kf=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Qa=function(){};wf=function(e,n,t,r){var u=e.memoizedProps;if(u!==r){e=n.stateNode,pt(an.current);var i=null;switch(t){case"input":u=ga(e,u),r=ga(e,r),i=[];break;case"select":u=W({},u,{value:void 0}),r=W({},r,{value:void 0}),i=[];break;case"textarea":u=xa(e,u),r=xa(e,r),i=[];break;default:typeof u.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ai)}ka(t,r);var o;t=null;for(l in u)if(!r.hasOwnProperty(l)&&u.hasOwnProperty(l)&&u[l]!=null)if(l==="style"){var a=u[l];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&($r.hasOwnProperty(l)?i||(i=[]):(i=i||[]).push(l,null));for(l in r){var s=r[l];if(a=u!=null?u[l]:void 0,r.hasOwnProperty(l)&&s!==a&&(s!=null||a!=null))if(l==="style")if(a){for(o in a)!a.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in s)s.hasOwnProperty(o)&&a[o]!==s[o]&&(t||(t={}),t[o]=s[o])}else t||(i||(i=[]),i.push(l,t)),t=s;else l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(i=i||[]).push(l,s)):l==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(l,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&($r.hasOwnProperty(l)?(s!=null&&l==="onScroll"&&z("scroll",e),i||a===s||(i=[])):(i=i||[]).push(l,s))}t&&(i=i||[]).push("style",t);var l=i;(n.updateQueue=l)&&(n.flags|=4)}};_f=function(e,n,t,r){t!==r&&(n.flags|=4)};function Er(e,n){if(!U)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function fe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var u=e.child;u!==null;)t|=u.lanes|u.childLanes,r|=u.subtreeFlags&14680064,r|=u.flags&14680064,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)t|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function O1(e,n,t){var r=n.pendingProps;switch(Ns(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fe(n),null;case 1:return Ce(n.type)&&Di(),fe(n),null;case 3:return r=n.stateNode,tr(),H(Se),H(he),Us(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Wu(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Ve!==null&&(ts(Ve),Ve=null))),Qa(e,n),fe(n),null;case 5:Hs(n);var u=pt(nu.current);if(t=n.type,e!==null&&n.stateNode!=null)wf(e,n,t,r,u),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(C(166));return fe(n),null}if(e=pt(an.current),Wu(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[nn]=n,r[Xr]=i,e=(n.mode&1)!==0,t){case"dialog":z("cancel",r),z("close",r);break;case"iframe":case"object":case"embed":z("load",r);break;case"video":case"audio":for(u=0;u<Pr.length;u++)z(Pr[u],r);break;case"source":z("error",r);break;case"img":case"image":case"link":z("error",r),z("load",r);break;case"details":z("toggle",r);break;case"input":Rl(r,i),z("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},z("invalid",r);break;case"textarea":jl(r,i),z("invalid",r)}ka(t,i),u=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Gu(r.textContent,a,e),u=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Gu(r.textContent,a,e),u=["children",""+a]):$r.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&z("scroll",r)}switch(t){case"input":Ou(r),Ll(r,i,!0);break;case"textarea":Ou(r),Ol(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Ai)}r=u,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=u.nodeType===9?u:u.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Kd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[nn]=n,e[Xr]=r,kf(e,n,!1,!1),n.stateNode=e;e:{switch(o=wa(t,r),t){case"dialog":z("cancel",e),z("close",e),u=r;break;case"iframe":case"object":case"embed":z("load",e),u=r;break;case"video":case"audio":for(u=0;u<Pr.length;u++)z(Pr[u],e);u=r;break;case"source":z("error",e),u=r;break;case"img":case"image":case"link":z("error",e),z("load",e),u=r;break;case"details":z("toggle",e),u=r;break;case"input":Rl(e,r),u=ga(e,r),z("invalid",e);break;case"option":u=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},u=W({},r,{value:void 0}),z("invalid",e);break;case"textarea":jl(e,r),u=xa(e,r),z("invalid",e);break;default:u=r}ka(t,u),a=u;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="style"?Xd(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Jd(e,s)):i==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&qr(e,s):typeof s=="number"&&qr(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&($r.hasOwnProperty(i)?s!=null&&i==="onScroll"&&z("scroll",e):s!=null&&bs(e,i,s,o))}switch(t){case"input":Ou(e),Ll(e,r,!1);break;case"textarea":Ou(e),Ol(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Jn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Gt(e,!!r.multiple,i,!1):r.defaultValue!=null&&Gt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof u.onClick=="function"&&(e.onclick=Ai)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return fe(n),null;case 6:if(e&&n.stateNode!=null)_f(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(C(166));if(t=pt(nu.current),pt(an.current),Wu(n)){if(r=n.stateNode,t=n.memoizedProps,r[nn]=n,(i=r.nodeValue!==t)&&(e=Te,e!==null))switch(e.tag){case 3:Gu(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Gu(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[nn]=n,n.stateNode=r}return fe(n),null;case 13:if(H($),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(U&&Fe!==null&&n.mode&1&&!(n.flags&128))z0(),er(),n.flags|=98560,i=!1;else if(i=Wu(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(C(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(C(317));i[nn]=n}else er(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;fe(n),i=!1}else Ve!==null&&(ts(Ve),Ve=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||$.current&1?ee===0&&(ee=3):el())),n.updateQueue!==null&&(n.flags|=4),fe(n),null);case 4:return tr(),Qa(e,n),e===null&&Jr(n.stateNode.containerInfo),fe(n),null;case 10:return Os(n.type._context),fe(n),null;case 17:return Ce(n.type)&&Di(),fe(n),null;case 19:if(H($),i=n.memoizedState,i===null)return fe(n),null;if(r=(n.flags&128)!==0,o=i.rendering,o===null)if(r)Er(i,!1);else{if(ee!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Li(e),o!==null){for(n.flags|=128,Er(i,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return M($,$.current&1|2),n.child}e=e.sibling}i.tail!==null&&K()>ur&&(n.flags|=128,r=!0,Er(i,!1),n.lanes=4194304)}else{if(!r)if(e=Li(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Er(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!U)return fe(n),null}else 2*K()-i.renderingStartTime>ur&&t!==1073741824&&(n.flags|=128,r=!0,Er(i,!1),n.lanes=4194304);i.isBackwards?(o.sibling=n.child,n.child=o):(t=i.last,t!==null?t.sibling=o:n.child=o,i.last=o)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=K(),n.sibling=null,t=$.current,M($,r?t&1|2:t&1),n):(fe(n),null);case 22:case 23:return Xs(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?De&1073741824&&(fe(n),n.subtreeFlags&6&&(n.flags|=8192)):fe(n),null;case 24:return null;case 25:return null}throw Error(C(156,n.tag))}function M1(e,n){switch(Ns(n),n.tag){case 1:return Ce(n.type)&&Di(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return tr(),H(Se),H(he),Us(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Hs(n),null;case 13:if(H($),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(C(340));er()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return H($),null;case 4:return tr(),null;case 10:return Os(n.type._context),null;case 22:case 23:return Xs(),null;case 24:return null;default:return null}}var Yu=!1,pe=!1,B1=typeof WeakSet=="function"?WeakSet:Set,D=null;function zt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){V(e,n,r)}else t.current=null}function Ya(e,n,t){try{t()}catch(r){V(e,n,r)}}var Ec=!1;function z1(e,n){if(Pa=Si,e=A0(),Is(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var u=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,a=-1,s=-1,l=0,c=0,d=e,f=null;n:for(;;){for(var m;d!==t||u!==0&&d.nodeType!==3||(a=o+u),d!==i||r!==0&&d.nodeType!==3||(s=o+r),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)f=d,d=m;for(;;){if(d===e)break n;if(f===t&&++l===u&&(a=o),f===i&&++c===r&&(s=o),(m=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=m}t=a===-1||s===-1?null:{start:a,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(Na={focusedElem:e,selectionRange:t},Si=!1,D=n;D!==null;)if(n=D,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,D=e;else for(;D!==null;){n=D;try{var p=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(p!==null){var x=p.memoizedProps,v=p.memoizedState,y=n.stateNode,h=y.getSnapshotBeforeUpdate(n.elementType===n.type?x:Ge(n.type,x),v);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var g=n.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(C(163))}}catch(k){V(n,n.return,k)}if(e=n.sibling,e!==null){e.return=n.return,D=e;break}D=n.return}return p=Ec,Ec=!1,p}function zr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var u=r=r.next;do{if((u.tag&e)===e){var i=u.destroy;u.destroy=void 0,i!==void 0&&Ya(n,t,i)}u=u.next}while(u!==r)}}function ao(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Ka(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Sf(e){var n=e.alternate;n!==null&&(e.alternate=null,Sf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[nn],delete n[Xr],delete n[ja],delete n[w1],delete n[_1])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Cf(e){return e.tag===5||e.tag===3||e.tag===4}function Ac(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Cf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ja(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ai));else if(r!==4&&(e=e.child,e!==null))for(Ja(e,n,t),e=e.sibling;e!==null;)Ja(e,n,t),e=e.sibling}function Za(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Za(e,n,t),e=e.sibling;e!==null;)Za(e,n,t),e=e.sibling}var se=null,We=!1;function In(e,n,t){for(t=t.child;t!==null;)Ef(e,n,t),t=t.sibling}function Ef(e,n,t){if(on&&typeof on.onCommitFiberUnmount=="function")try{on.onCommitFiberUnmount(Xi,t)}catch{}switch(t.tag){case 5:pe||zt(t,n);case 6:var r=se,u=We;se=null,In(e,n,t),se=r,We=u,se!==null&&(We?(e=se,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):se.removeChild(t.stateNode));break;case 18:se!==null&&(We?(e=se,t=t.stateNode,e.nodeType===8?$o(e.parentNode,t):e.nodeType===1&&$o(e,t),Qr(e)):$o(se,t.stateNode));break;case 4:r=se,u=We,se=t.stateNode.containerInfo,We=!0,In(e,n,t),se=r,We=u;break;case 0:case 11:case 14:case 15:if(!pe&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){u=r=r.next;do{var i=u,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ya(t,n,o),u=u.next}while(u!==r)}In(e,n,t);break;case 1:if(!pe&&(zt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){V(t,n,a)}In(e,n,t);break;case 21:In(e,n,t);break;case 22:t.mode&1?(pe=(r=pe)||t.memoizedState!==null,In(e,n,t),pe=r):In(e,n,t);break;default:In(e,n,t)}}function Dc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new B1),n.forEach(function(r){var u=Y1.bind(null,e,r);t.has(r)||(t.add(r),r.then(u,u))})}}function qe(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var u=t[r];try{var i=e,o=n,a=o;e:for(;a!==null;){switch(a.tag){case 5:se=a.stateNode,We=!1;break e;case 3:se=a.stateNode.containerInfo,We=!0;break e;case 4:se=a.stateNode.containerInfo,We=!0;break e}a=a.return}if(se===null)throw Error(C(160));Ef(i,o,u),se=null,We=!1;var s=u.alternate;s!==null&&(s.return=null),u.return=null}catch(l){V(u,n,l)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Af(n,e),n=n.sibling}function Af(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(qe(n,e),Xe(e),r&4){try{zr(3,e,e.return),ao(3,e)}catch(x){V(e,e.return,x)}try{zr(5,e,e.return)}catch(x){V(e,e.return,x)}}break;case 1:qe(n,e),Xe(e),r&512&&t!==null&&zt(t,t.return);break;case 5:if(qe(n,e),Xe(e),r&512&&t!==null&&zt(t,t.return),e.flags&32){var u=e.stateNode;try{qr(u,"")}catch(x){V(e,e.return,x)}}if(r&4&&(u=e.stateNode,u!=null)){var i=e.memoizedProps,o=t!==null?t.memoizedProps:i,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&Qd(u,i),wa(a,o);var l=wa(a,i);for(o=0;o<s.length;o+=2){var c=s[o],d=s[o+1];c==="style"?Xd(u,d):c==="dangerouslySetInnerHTML"?Jd(u,d):c==="children"?qr(u,d):bs(u,c,d,l)}switch(a){case"input":ya(u,i);break;case"textarea":Yd(u,i);break;case"select":var f=u._wrapperState.wasMultiple;u._wrapperState.wasMultiple=!!i.multiple;var m=i.value;m!=null?Gt(u,!!i.multiple,m,!1):f!==!!i.multiple&&(i.defaultValue!=null?Gt(u,!!i.multiple,i.defaultValue,!0):Gt(u,!!i.multiple,i.multiple?[]:"",!1))}u[Xr]=i}catch(x){V(e,e.return,x)}}break;case 6:if(qe(n,e),Xe(e),r&4){if(e.stateNode===null)throw Error(C(162));u=e.stateNode,i=e.memoizedProps;try{u.nodeValue=i}catch(x){V(e,e.return,x)}}break;case 3:if(qe(n,e),Xe(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Qr(n.containerInfo)}catch(x){V(e,e.return,x)}break;case 4:qe(n,e),Xe(e);break;case 13:qe(n,e),Xe(e),u=e.child,u.flags&8192&&(i=u.memoizedState!==null,u.stateNode.isHidden=i,!i||u.alternate!==null&&u.alternate.memoizedState!==null||(Js=K())),r&4&&Dc(e);break;case 22:if(c=t!==null&&t.memoizedState!==null,e.mode&1?(pe=(l=pe)||c,qe(n,e),pe=l):qe(n,e),Xe(e),r&8192){if(l=e.memoizedState!==null,(e.stateNode.isHidden=l)&&!c&&e.mode&1)for(D=e,c=e.child;c!==null;){for(d=D=c;D!==null;){switch(f=D,m=f.child,f.tag){case 0:case 11:case 14:case 15:zr(4,f,f.return);break;case 1:zt(f,f.return);var p=f.stateNode;if(typeof p.componentWillUnmount=="function"){r=f,t=f.return;try{n=r,p.props=n.memoizedProps,p.state=n.memoizedState,p.componentWillUnmount()}catch(x){V(r,t,x)}}break;case 5:zt(f,f.return);break;case 22:if(f.memoizedState!==null){Tc(d);continue}}m!==null?(m.return=f,D=m):Tc(d)}c=c.sibling}e:for(c=null,d=e;;){if(d.tag===5){if(c===null){c=d;try{u=d.stateNode,l?(i=u.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=d.stateNode,s=d.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=Zd("display",o))}catch(x){V(e,e.return,x)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=l?"":d.memoizedProps}catch(x){V(e,e.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:qe(n,e),Xe(e),r&4&&Dc(e);break;case 21:break;default:qe(n,e),Xe(e)}}function Xe(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Cf(t)){var r=t;break e}t=t.return}throw Error(C(160))}switch(r.tag){case 5:var u=r.stateNode;r.flags&32&&(qr(u,""),r.flags&=-33);var i=Ac(e);Za(e,i,u);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Ac(e);Ja(e,a,o);break;default:throw Error(C(161))}}catch(s){V(e,e.return,s)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function H1(e,n,t){D=e,Df(e)}function Df(e,n,t){for(var r=(e.mode&1)!==0;D!==null;){var u=D,i=u.child;if(u.tag===22&&r){var o=u.memoizedState!==null||Yu;if(!o){var a=u.alternate,s=a!==null&&a.memoizedState!==null||pe;a=Yu;var l=pe;if(Yu=o,(pe=s)&&!l)for(D=u;D!==null;)o=D,s=o.child,o.tag===22&&o.memoizedState!==null?Ic(u):s!==null?(s.return=o,D=s):Ic(u);for(;i!==null;)D=i,Df(i),i=i.sibling;D=u,Yu=a,pe=l}Fc(e)}else u.subtreeFlags&8772&&i!==null?(i.return=u,D=i):Fc(e)}}function Fc(e){for(;D!==null;){var n=D;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:pe||ao(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!pe)if(t===null)r.componentDidMount();else{var u=n.elementType===n.type?t.memoizedProps:Ge(n.type,t.memoizedProps);r.componentDidUpdate(u,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&pc(n,i,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}pc(n,o,t)}break;case 5:var a=n.stateNode;if(t===null&&n.flags&4){t=a;var s=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var l=n.alternate;if(l!==null){var c=l.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Qr(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(C(163))}pe||n.flags&512&&Ka(n)}catch(f){V(n,n.return,f)}}if(n===e){D=null;break}if(t=n.sibling,t!==null){t.return=n.return,D=t;break}D=n.return}}function Tc(e){for(;D!==null;){var n=D;if(n===e){D=null;break}var t=n.sibling;if(t!==null){t.return=n.return,D=t;break}D=n.return}}function Ic(e){for(;D!==null;){var n=D;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{ao(4,n)}catch(s){V(n,t,s)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var u=n.return;try{r.componentDidMount()}catch(s){V(n,u,s)}}var i=n.return;try{Ka(n)}catch(s){V(n,i,s)}break;case 5:var o=n.return;try{Ka(n)}catch(s){V(n,o,s)}}}catch(s){V(n,n.return,s)}if(n===e){D=null;break}var a=n.sibling;if(a!==null){a.return=n.return,D=a;break}D=n.return}}var U1=Math.ceil,Mi=Fn.ReactCurrentDispatcher,Ys=Fn.ReactCurrentOwner,Be=Fn.ReactCurrentBatchConfig,j=0,oe=null,J=null,le=0,De=0,Ht=rt(0),ee=0,iu=null,kt=0,so=0,Ks=0,Hr=null,ke=null,Js=0,ur=1/0,yn=null,Bi=!1,Xa=null,Vn=null,Ku=!1,zn=null,zi=0,Ur=0,es=null,di=-1,fi=0;function ye(){return j&6?K():di!==-1?di:di=K()}function Qn(e){return e.mode&1?j&2&&le!==0?le&-le:C1.transition!==null?(fi===0&&(fi=d0()),fi):(e=O,e!==0||(e=window.event,e=e===void 0?16:b0(e.type)),e):1}function Ye(e,n,t,r){if(50<Ur)throw Ur=0,es=null,Error(C(185));gu(e,t,r),(!(j&2)||e!==oe)&&(e===oe&&(!(j&2)&&(so|=t),ee===4&&On(e,le)),Ee(e,r),t===1&&j===0&&!(n.mode&1)&&(ur=K()+500,uo&&ut()))}function Ee(e,n){var t=e.callbackNode;Cm(e,n);var r=_i(e,e===oe?le:0);if(r===0)t!==null&&zl(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&zl(t),n===1)e.tag===0?S1(Pc.bind(null,e)):O0(Pc.bind(null,e)),v1(function(){!(j&6)&&ut()}),t=null;else{switch(f0(r)){case 1:t=_s;break;case 4:t=l0;break;case 16:t=wi;break;case 536870912:t=c0;break;default:t=wi}t=jf(t,Ff.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Ff(e,n){if(di=-1,fi=0,j&6)throw Error(C(327));var t=e.callbackNode;if(Kt()&&e.callbackNode!==t)return null;var r=_i(e,e===oe?le:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Hi(e,r);else{n=r;var u=j;j|=2;var i=If();(oe!==e||le!==n)&&(yn=null,ur=K()+500,mt(e,n));do try{G1();break}catch(a){Tf(e,a)}while(!0);js(),Mi.current=i,j=u,J!==null?n=0:(oe=null,le=0,n=ee)}if(n!==0){if(n===2&&(u=Aa(e),u!==0&&(r=u,n=ns(e,u))),n===1)throw t=iu,mt(e,0),On(e,r),Ee(e,K()),t;if(n===6)On(e,r);else{if(u=e.current.alternate,!(r&30)&&!$1(u)&&(n=Hi(e,r),n===2&&(i=Aa(e),i!==0&&(r=i,n=ns(e,i))),n===1))throw t=iu,mt(e,0),On(e,r),Ee(e,K()),t;switch(e.finishedWork=u,e.finishedLanes=r,n){case 0:case 1:throw Error(C(345));case 2:ct(e,ke,yn);break;case 3:if(On(e,r),(r&130023424)===r&&(n=Js+500-K(),10<n)){if(_i(e,0)!==0)break;if(u=e.suspendedLanes,(u&r)!==r){ye(),e.pingedLanes|=e.suspendedLanes&u;break}e.timeoutHandle=La(ct.bind(null,e,ke,yn),n);break}ct(e,ke,yn);break;case 4:if(On(e,r),(r&4194240)===r)break;for(n=e.eventTimes,u=-1;0<r;){var o=31-Qe(r);i=1<<o,o=n[o],o>u&&(u=o),r&=~i}if(r=u,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*U1(r/1960))-r,10<r){e.timeoutHandle=La(ct.bind(null,e,ke,yn),r);break}ct(e,ke,yn);break;case 5:ct(e,ke,yn);break;default:throw Error(C(329))}}}return Ee(e,K()),e.callbackNode===t?Ff.bind(null,e):null}function ns(e,n){var t=Hr;return e.current.memoizedState.isDehydrated&&(mt(e,n).flags|=256),e=Hi(e,n),e!==2&&(n=ke,ke=t,n!==null&&ts(n)),e}function ts(e){ke===null?ke=e:ke.push.apply(ke,e)}function $1(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var u=t[r],i=u.getSnapshot;u=u.value;try{if(!Ke(i(),u))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function On(e,n){for(n&=~Ks,n&=~so,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Qe(n),r=1<<t;e[t]=-1,n&=~r}}function Pc(e){if(j&6)throw Error(C(327));Kt();var n=_i(e,0);if(!(n&1))return Ee(e,K()),null;var t=Hi(e,n);if(e.tag!==0&&t===2){var r=Aa(e);r!==0&&(n=r,t=ns(e,r))}if(t===1)throw t=iu,mt(e,0),On(e,n),Ee(e,K()),t;if(t===6)throw Error(C(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,ct(e,ke,yn),Ee(e,K()),null}function Zs(e,n){var t=j;j|=1;try{return e(n)}finally{j=t,j===0&&(ur=K()+500,uo&&ut())}}function wt(e){zn!==null&&zn.tag===0&&!(j&6)&&Kt();var n=j;j|=1;var t=Be.transition,r=O;try{if(Be.transition=null,O=1,e)return e()}finally{O=r,Be.transition=t,j=n,!(j&6)&&ut()}}function Xs(){De=Ht.current,H(Ht)}function mt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,x1(t)),J!==null)for(t=J.return;t!==null;){var r=t;switch(Ns(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Di();break;case 3:tr(),H(Se),H(he),Us();break;case 5:Hs(r);break;case 4:tr();break;case 13:H($);break;case 19:H($);break;case 10:Os(r.type._context);break;case 22:case 23:Xs()}t=t.return}if(oe=e,J=e=Yn(e.current,null),le=De=n,ee=0,iu=null,Ks=so=kt=0,ke=Hr=null,ft!==null){for(n=0;n<ft.length;n++)if(t=ft[n],r=t.interleaved,r!==null){t.interleaved=null;var u=r.next,i=t.pending;if(i!==null){var o=i.next;i.next=u,r.next=o}t.pending=r}ft=null}return e}function Tf(e,n){do{var t=J;try{if(js(),si.current=Oi,ji){for(var r=q.memoizedState;r!==null;){var u=r.queue;u!==null&&(u.pending=null),r=r.next}ji=!1}if(vt=0,ue=X=q=null,Br=!1,tu=0,Ys.current=null,t===null||t.return===null){ee=1,iu=n,J=null;break}e:{var i=e,o=t.return,a=t,s=n;if(n=le,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var l=s,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var m=xc(o);if(m!==null){m.flags&=-257,vc(m,o,a,i,n),m.mode&1&&bc(i,l,n),n=m,s=l;var p=n.updateQueue;if(p===null){var x=new Set;x.add(s),n.updateQueue=x}else p.add(s);break e}else{if(!(n&1)){bc(i,l,n),el();break e}s=Error(C(426))}}else if(U&&a.mode&1){var v=xc(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),vc(v,o,a,i,n),Rs(rr(s,a));break e}}i=s=rr(s,a),ee!==4&&(ee=2),Hr===null?Hr=[i]:Hr.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var y=pf(i,s,n);fc(i,y);break e;case 1:a=s;var h=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof h.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Vn===null||!Vn.has(g)))){i.flags|=65536,n&=-n,i.lanes|=n;var k=hf(i,a,n);fc(i,k);break e}}i=i.return}while(i!==null)}Nf(t)}catch(_){n=_,J===t&&t!==null&&(J=t=t.return);continue}break}while(!0)}function If(){var e=Mi.current;return Mi.current=Oi,e===null?Oi:e}function el(){(ee===0||ee===3||ee===2)&&(ee=4),oe===null||!(kt&268435455)&&!(so&268435455)||On(oe,le)}function Hi(e,n){var t=j;j|=2;var r=If();(oe!==e||le!==n)&&(yn=null,mt(e,n));do try{q1();break}catch(u){Tf(e,u)}while(!0);if(js(),j=t,Mi.current=r,J!==null)throw Error(C(261));return oe=null,le=0,ee}function q1(){for(;J!==null;)Pf(J)}function G1(){for(;J!==null&&!gm();)Pf(J)}function Pf(e){var n=Lf(e.alternate,e,De);e.memoizedProps=e.pendingProps,n===null?Nf(e):J=n,Ys.current=null}function Nf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=M1(t,n),t!==null){t.flags&=32767,J=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ee=6,J=null;return}}else if(t=O1(t,n,De),t!==null){J=t;return}if(n=n.sibling,n!==null){J=n;return}J=n=e}while(n!==null);ee===0&&(ee=5)}function ct(e,n,t){var r=O,u=Be.transition;try{Be.transition=null,O=1,W1(e,n,t,r)}finally{Be.transition=u,O=r}return null}function W1(e,n,t,r){do Kt();while(zn!==null);if(j&6)throw Error(C(327));t=e.finishedWork;var u=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(C(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(Em(e,i),e===oe&&(J=oe=null,le=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ku||(Ku=!0,jf(wi,function(){return Kt(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=Be.transition,Be.transition=null;var o=O;O=1;var a=j;j|=4,Ys.current=null,z1(e,t),Af(t,e),f1(Na),Si=!!Pa,Na=Pa=null,e.current=t,H1(t),ym(),j=a,O=o,Be.transition=i}else e.current=t;if(Ku&&(Ku=!1,zn=e,zi=u),i=e.pendingLanes,i===0&&(Vn=null),vm(t.stateNode),Ee(e,K()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)u=n[t],r(u.value,{componentStack:u.stack,digest:u.digest});if(Bi)throw Bi=!1,e=Xa,Xa=null,e;return zi&1&&e.tag!==0&&Kt(),i=e.pendingLanes,i&1?e===es?Ur++:(Ur=0,es=e):Ur=0,ut(),null}function Kt(){if(zn!==null){var e=f0(zi),n=Be.transition,t=O;try{if(Be.transition=null,O=16>e?16:e,zn===null)var r=!1;else{if(e=zn,zn=null,zi=0,j&6)throw Error(C(331));var u=j;for(j|=4,D=e.current;D!==null;){var i=D,o=i.child;if(D.flags&16){var a=i.deletions;if(a!==null){for(var s=0;s<a.length;s++){var l=a[s];for(D=l;D!==null;){var c=D;switch(c.tag){case 0:case 11:case 15:zr(8,c,i)}var d=c.child;if(d!==null)d.return=c,D=d;else for(;D!==null;){c=D;var f=c.sibling,m=c.return;if(Sf(c),c===l){D=null;break}if(f!==null){f.return=m,D=f;break}D=m}}}var p=i.alternate;if(p!==null){var x=p.child;if(x!==null){p.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}D=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,D=o;else e:for(;D!==null;){if(i=D,i.flags&2048)switch(i.tag){case 0:case 11:case 15:zr(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,D=y;break e}D=i.return}}var h=e.current;for(D=h;D!==null;){o=D;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,D=g;else e:for(o=h;D!==null;){if(a=D,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ao(9,a)}}catch(_){V(a,a.return,_)}if(a===o){D=null;break e}var k=a.sibling;if(k!==null){k.return=a.return,D=k;break e}D=a.return}}if(j=u,ut(),on&&typeof on.onPostCommitFiberRoot=="function")try{on.onPostCommitFiberRoot(Xi,e)}catch{}r=!0}return r}finally{O=t,Be.transition=n}}return!1}function Nc(e,n,t){n=rr(t,n),n=pf(e,n,1),e=Wn(e,n,1),n=ye(),e!==null&&(gu(e,1,n),Ee(e,n))}function V(e,n,t){if(e.tag===3)Nc(e,e,t);else for(;n!==null;){if(n.tag===3){Nc(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Vn===null||!Vn.has(r))){e=rr(t,e),e=hf(n,e,1),n=Wn(n,e,1),e=ye(),n!==null&&(gu(n,1,e),Ee(n,e));break}}n=n.return}}function V1(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ye(),e.pingedLanes|=e.suspendedLanes&t,oe===e&&(le&t)===t&&(ee===4||ee===3&&(le&130023424)===le&&500>K()-Js?mt(e,0):Ks|=t),Ee(e,n)}function Rf(e,n){n===0&&(e.mode&1?(n=zu,zu<<=1,!(zu&130023424)&&(zu=4194304)):n=1);var t=ye();e=An(e,n),e!==null&&(gu(e,n,t),Ee(e,t))}function Q1(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Rf(e,t)}function Y1(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(t=u.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(C(314))}r!==null&&r.delete(n),Rf(e,t)}var Lf;Lf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Se.current)we=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return we=!1,j1(e,n,t);we=!!(e.flags&131072)}else we=!1,U&&n.flags&1048576&&M0(n,Ii,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;ci(e,n),e=n.pendingProps;var u=Xt(n,he.current);Yt(n,t),u=qs(null,n,r,e,u,t);var i=Gs();return n.flags|=1,typeof u=="object"&&u!==null&&typeof u.render=="function"&&u.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Ce(r)?(i=!0,Fi(n)):i=!1,n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,Bs(n),u.updater=oo,n.stateNode=u,u._reactInternals=n,Ua(n,r,e,t),n=Ga(null,n,r,!0,i,t)):(n.tag=0,U&&i&&Ps(n),ge(null,n,u,t),n=n.child),n;case 16:r=n.elementType;e:{switch(ci(e,n),e=n.pendingProps,u=r._init,r=u(r._payload),n.type=r,u=n.tag=J1(r),e=Ge(r,e),u){case 0:n=qa(null,n,r,e,t);break e;case 1:n=_c(null,n,r,e,t);break e;case 11:n=kc(null,n,r,e,t);break e;case 14:n=wc(null,n,r,Ge(r.type,e),t);break e}throw Error(C(306,r,""))}return n;case 0:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),qa(e,n,r,u,t);case 1:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),_c(e,n,r,u,t);case 3:e:{if(bf(n),e===null)throw Error(C(387));r=n.pendingProps,i=n.memoizedState,u=i.element,q0(e,n),Ri(n,r,null,t);var o=n.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){u=rr(Error(C(423)),n),n=Sc(e,n,r,t,u);break e}else if(r!==u){u=rr(Error(C(424)),n),n=Sc(e,n,r,t,u);break e}else for(Fe=Gn(n.stateNode.containerInfo.firstChild),Te=n,U=!0,Ve=null,t=U0(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(er(),r===u){n=Dn(e,n,t);break e}ge(e,n,r,t)}n=n.child}return n;case 5:return G0(n),e===null&&Ba(n),r=n.type,u=n.pendingProps,i=e!==null?e.memoizedProps:null,o=u.children,Ra(r,u)?o=null:i!==null&&Ra(r,i)&&(n.flags|=32),yf(e,n),ge(e,n,o,t),n.child;case 6:return e===null&&Ba(n),null;case 13:return xf(e,n,t);case 4:return zs(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=nr(n,null,r,t):ge(e,n,r,t),n.child;case 11:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),kc(e,n,r,u,t);case 7:return ge(e,n,n.pendingProps,t),n.child;case 8:return ge(e,n,n.pendingProps.children,t),n.child;case 12:return ge(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,u=n.pendingProps,i=n.memoizedProps,o=u.value,M(Pi,r._currentValue),r._currentValue=o,i!==null)if(Ke(i.value,o)){if(i.children===u.children&&!Se.current){n=Dn(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=_n(-1,t&-t),s.tag=2;var l=i.updateQueue;if(l!==null){l=l.shared;var c=l.pending;c===null?s.next=s:(s.next=c.next,c.next=s),l.pending=s}}i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),za(i.return,t,n),a.lanes|=t;break}s=s.next}}else if(i.tag===10)o=i.type===n.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(C(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),za(o,t,n),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===n){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}ge(e,n,u.children,t),n=n.child}return n;case 9:return u=n.type,r=n.pendingProps.children,Yt(n,t),u=ze(u),r=r(u),n.flags|=1,ge(e,n,r,t),n.child;case 14:return r=n.type,u=Ge(r,n.pendingProps),u=Ge(r.type,u),wc(e,n,r,u,t);case 15:return mf(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:Ge(r,u),ci(e,n),n.tag=1,Ce(r)?(e=!0,Fi(n)):e=!1,Yt(n,t),ff(n,r,u),Ua(n,r,u,t),Ga(null,n,r,!0,e,t);case 19:return vf(e,n,t);case 22:return gf(e,n,t)}throw Error(C(156,n.tag))};function jf(e,n){return s0(e,n)}function K1(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oe(e,n,t,r){return new K1(e,n,t,r)}function nl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function J1(e){if(typeof e=="function")return nl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===vs)return 11;if(e===ks)return 14}return 2}function Yn(e,n){var t=e.alternate;return t===null?(t=Oe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function pi(e,n,t,r,u,i){var o=2;if(r=e,typeof e=="function")nl(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case It:return gt(t.children,u,i,n);case xs:o=8,u|=8;break;case fa:return e=Oe(12,t,n,u|2),e.elementType=fa,e.lanes=i,e;case pa:return e=Oe(13,t,n,u),e.elementType=pa,e.lanes=i,e;case ha:return e=Oe(19,t,n,u),e.elementType=ha,e.lanes=i,e;case Gd:return lo(t,u,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case $d:o=10;break e;case qd:o=9;break e;case vs:o=11;break e;case ks:o=14;break e;case Nn:o=16,r=null;break e}throw Error(C(130,e==null?e:typeof e,""))}return n=Oe(o,t,n,u),n.elementType=e,n.type=r,n.lanes=i,n}function gt(e,n,t,r){return e=Oe(7,e,r,n),e.lanes=t,e}function lo(e,n,t,r){return e=Oe(22,e,r,n),e.elementType=Gd,e.lanes=t,e.stateNode={isHidden:!1},e}function Jo(e,n,t){return e=Oe(6,e,null,n),e.lanes=t,e}function Zo(e,n,t){return n=Oe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Z1(e,n,t,r,u){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Po(0),this.expirationTimes=Po(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Po(0),this.identifierPrefix=r,this.onRecoverableError=u,this.mutableSourceEagerHydrationData=null}function tl(e,n,t,r,u,i,o,a,s){return e=new Z1(e,n,t,a,s),n===1?(n=1,i===!0&&(n|=8)):n=0,i=Oe(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bs(i),e}function X1(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tt,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Of(e){if(!e)return Zn;e=e._reactInternals;e:{if(Ct(e)!==e||e.tag!==1)throw Error(C(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Ce(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(C(171))}if(e.tag===1){var t=e.type;if(Ce(t))return j0(e,t,n)}return n}function Mf(e,n,t,r,u,i,o,a,s){return e=tl(t,r,!0,e,u,i,o,a,s),e.context=Of(null),t=e.current,r=ye(),u=Qn(t),i=_n(r,u),i.callback=n??null,Wn(t,i,u),e.current.lanes=u,gu(e,u,r),Ee(e,r),e}function co(e,n,t,r){var u=n.current,i=ye(),o=Qn(u);return t=Of(t),n.context===null?n.context=t:n.pendingContext=t,n=_n(i,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Wn(u,n,o),e!==null&&(Ye(e,u,o,i),ai(e,u,o)),o}function Ui(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Rc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function rl(e,n){Rc(e,n),(e=e.alternate)&&Rc(e,n)}function eg(){return null}var Bf=typeof reportError=="function"?reportError:function(e){console.error(e)};function ul(e){this._internalRoot=e}fo.prototype.render=ul.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(C(409));co(e,n,null,null)};fo.prototype.unmount=ul.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;wt(function(){co(null,e,null,null)}),n[En]=null}};function fo(e){this._internalRoot=e}fo.prototype.unstable_scheduleHydration=function(e){if(e){var n=m0();e={blockedOn:null,target:e,priority:n};for(var t=0;t<jn.length&&n!==0&&n<jn[t].priority;t++);jn.splice(t,0,e),t===0&&y0(e)}};function il(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function po(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Lc(){}function ng(e,n,t,r,u){if(u){if(typeof r=="function"){var i=r;r=function(){var l=Ui(o);i.call(l)}}var o=Mf(n,r,e,0,null,!1,!1,"",Lc);return e._reactRootContainer=o,e[En]=o.current,Jr(e.nodeType===8?e.parentNode:e),wt(),o}for(;u=e.lastChild;)e.removeChild(u);if(typeof r=="function"){var a=r;r=function(){var l=Ui(s);a.call(l)}}var s=tl(e,0,!1,null,null,!1,!1,"",Lc);return e._reactRootContainer=s,e[En]=s.current,Jr(e.nodeType===8?e.parentNode:e),wt(function(){co(n,s,t,r)}),s}function ho(e,n,t,r,u){var i=t._reactRootContainer;if(i){var o=i;if(typeof u=="function"){var a=u;u=function(){var s=Ui(o);a.call(s)}}co(n,o,e,u)}else o=ng(t,n,e,u,r);return Ui(o)}p0=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Ir(n.pendingLanes);t!==0&&(Ss(n,t|1),Ee(n,K()),!(j&6)&&(ur=K()+500,ut()))}break;case 13:wt(function(){var r=An(e,1);if(r!==null){var u=ye();Ye(r,e,1,u)}}),rl(e,1)}};Cs=function(e){if(e.tag===13){var n=An(e,134217728);if(n!==null){var t=ye();Ye(n,e,134217728,t)}rl(e,134217728)}};h0=function(e){if(e.tag===13){var n=Qn(e),t=An(e,n);if(t!==null){var r=ye();Ye(t,e,n,r)}rl(e,n)}};m0=function(){return O};g0=function(e,n){var t=O;try{return O=e,n()}finally{O=t}};Sa=function(e,n,t){switch(n){case"input":if(ya(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var u=ro(r);if(!u)throw Error(C(90));Vd(r),ya(r,u)}}}break;case"textarea":Yd(e,t);break;case"select":n=t.value,n!=null&&Gt(e,!!t.multiple,n,!1)}};t0=Zs;r0=wt;var tg={usingClientEntryPoint:!1,Events:[bu,Lt,ro,e0,n0,Zs]},Ar={findFiberByHostInstance:dt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},rg={bundleType:Ar.bundleType,version:Ar.version,rendererPackageName:Ar.rendererPackageName,rendererConfig:Ar.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Fn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=o0(e),e===null?null:e.stateNode},findFiberByHostInstance:Ar.findFiberByHostInstance||eg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ju.isDisabled&&Ju.supportsFiber)try{Xi=Ju.inject(rg),on=Ju}catch{}}Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tg;Ne.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!il(n))throw Error(C(200));return X1(e,n,null,t)};Ne.createRoot=function(e,n){if(!il(e))throw Error(C(299));var t=!1,r="",u=Bf;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=tl(e,1,!1,null,null,t,!1,r,u),e[En]=n.current,Jr(e.nodeType===8?e.parentNode:e),new ul(n)};Ne.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=o0(n),e=e===null?null:e.stateNode,e};Ne.flushSync=function(e){return wt(e)};Ne.hydrate=function(e,n,t){if(!po(n))throw Error(C(200));return ho(null,e,n,!0,t)};Ne.hydrateRoot=function(e,n,t){if(!il(e))throw Error(C(405));var r=t!=null&&t.hydratedSources||null,u=!1,i="",o=Bf;if(t!=null&&(t.unstable_strictMode===!0&&(u=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=Mf(n,null,e,1,t??null,u,!1,i,o),e[En]=n.current,Jr(e),r)for(e=0;e<r.length;e++)t=r[e],u=t._getVersion,u=u(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,u]:n.mutableSourceEagerHydrationData.push(t,u);return new fo(n)};Ne.render=function(e,n,t){if(!po(n))throw Error(C(200));return ho(null,e,n,!1,t)};Ne.unmountComponentAtNode=function(e){if(!po(e))throw Error(C(40));return e._reactRootContainer?(wt(function(){ho(null,null,e,!1,function(){e._reactRootContainer=null,e[En]=null})}),!0):!1};Ne.unstable_batchedUpdates=Zs;Ne.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!po(t))throw Error(C(200));if(e==null||e._reactInternals===void 0)throw Error(C(38));return ho(e,n,t,!1,r)};Ne.version="18.3.1-next-f1338f8080-20240426";function zf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zf)}catch(e){console.error(e)}}zf(),Bd.exports=Ne;var ug=Bd.exports,Hf,jc=ug;Hf=jc.createRoot,jc.hydrateRoot;var ol={};Object.defineProperty(ol,"__esModule",{value:!0});ol.parse=dg;ol.serialize=fg;const ig=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,og=/^[\u0021-\u003A\u003C-\u007E]*$/,ag=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,sg=/^[\u0020-\u003A\u003D-\u007E]*$/,lg=Object.prototype.toString,cg=(()=>{const e=function(){};return e.prototype=Object.create(null),e})();function dg(e,n){const t=new cg,r=e.length;if(r<2)return t;const u=(n==null?void 0:n.decode)||pg;let i=0;do{const o=e.indexOf("=",i);if(o===-1)break;const a=e.indexOf(";",i),s=a===-1?r:a;if(o>s){i=e.lastIndexOf(";",o-1)+1;continue}const l=Oc(e,i,o),c=Mc(e,o,l),d=e.slice(l,c);if(t[d]===void 0){let f=Oc(e,o+1,s),m=Mc(e,s,f);const p=u(e.slice(f,m));t[d]=p}i=s+1}while(i<r);return t}function Oc(e,n,t){do{const r=e.charCodeAt(n);if(r!==32&&r!==9)return n}while(++n<t);return t}function Mc(e,n,t){for(;n>t;){const r=e.charCodeAt(--n);if(r!==32&&r!==9)return n+1}return t}function fg(e,n,t){const r=(t==null?void 0:t.encode)||encodeURIComponent;if(!ig.test(e))throw new TypeError(`argument name is invalid: ${e}`);const u=r(n);if(!og.test(u))throw new TypeError(`argument val is invalid: ${n}`);let i=e+"="+u;if(!t)return i;if(t.maxAge!==void 0){if(!Number.isInteger(t.maxAge))throw new TypeError(`option maxAge is invalid: ${t.maxAge}`);i+="; Max-Age="+t.maxAge}if(t.domain){if(!ag.test(t.domain))throw new TypeError(`option domain is invalid: ${t.domain}`);i+="; Domain="+t.domain}if(t.path){if(!sg.test(t.path))throw new TypeError(`option path is invalid: ${t.path}`);i+="; Path="+t.path}if(t.expires){if(!hg(t.expires)||!Number.isFinite(t.expires.valueOf()))throw new TypeError(`option expires is invalid: ${t.expires}`);i+="; Expires="+t.expires.toUTCString()}if(t.httpOnly&&(i+="; HttpOnly"),t.secure&&(i+="; Secure"),t.partitioned&&(i+="; Partitioned"),t.priority)switch(typeof t.priority=="string"?t.priority.toLowerCase():void 0){case"low":i+="; Priority=Low";break;case"medium":i+="; Priority=Medium";break;case"high":i+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${t.priority}`)}if(t.sameSite)switch(typeof t.sameSite=="string"?t.sameSite.toLowerCase():t.sameSite){case!0:case"strict":i+="; SameSite=Strict";break;case"lax":i+="; SameSite=Lax";break;case"none":i+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${t.sameSite}`)}return i}function pg(e){if(e.indexOf("%")===-1)return e;try{return decodeURIComponent(e)}catch{return e}}function hg(e){return lg.call(e)==="[object Date]"}/**
 * react-router v7.1.5
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Bc="popstate";function mg(e={}){function n(r,u){let{pathname:i,search:o,hash:a}=r.location;return rs("",{pathname:i,search:o,hash:a},u.state&&u.state.usr||null,u.state&&u.state.key||"default")}function t(r,u){return typeof u=="string"?u:ou(u)}return yg(n,t,null,e)}function G(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function ln(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function gg(){return Math.random().toString(36).substring(2,10)}function zc(e,n){return{usr:e.state,key:e.key,idx:n}}function rs(e,n,t=null,r){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof n=="string"?hr(n):n,state:t,key:n&&n.key||r||gg()}}function ou({pathname:e="/",search:n="",hash:t=""}){return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),t&&t!=="#"&&(e+=t.charAt(0)==="#"?t:"#"+t),e}function hr(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substring(t),e=e.substring(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substring(r),e=e.substring(0,r)),e&&(n.pathname=e)}return n}function yg(e,n,t,r={}){let{window:u=document.defaultView,v5Compat:i=!1}=r,o=u.history,a="POP",s=null,l=c();l==null&&(l=0,o.replaceState({...o.state,idx:l},""));function c(){return(o.state||{idx:null}).idx}function d(){a="POP";let v=c(),y=v==null?null:v-l;l=v,s&&s({action:a,location:x.location,delta:y})}function f(v,y){a="PUSH";let h=rs(x.location,v,y);l=c()+1;let g=zc(h,l),k=x.createHref(h);try{o.pushState(g,"",k)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;u.location.assign(k)}i&&s&&s({action:a,location:x.location,delta:1})}function m(v,y){a="REPLACE";let h=rs(x.location,v,y);l=c();let g=zc(h,l),k=x.createHref(h);o.replaceState(g,"",k),i&&s&&s({action:a,location:x.location,delta:0})}function p(v){let y=u.location.origin!=="null"?u.location.origin:u.location.href,h=typeof v=="string"?v:ou(v);return h=h.replace(/ $/,"%20"),G(y,`No window.location.(origin|href) available to create URL for href: ${h}`),new URL(h,y)}let x={get action(){return a},get location(){return e(u,o)},listen(v){if(s)throw new Error("A history only accepts one active listener");return u.addEventListener(Bc,d),s=v,()=>{u.removeEventListener(Bc,d),s=null}},createHref(v){return n(u,v)},createURL:p,encodeLocation(v){let y=p(v);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:f,replace:m,go(v){return o.go(v)}};return x}function Uf(e,n,t="/"){return bg(e,n,t,!1)}function bg(e,n,t,r){let u=typeof n=="string"?hr(n):n,i=Xn(u.pathname||"/",t);if(i==null)return null;let o=$f(e);xg(o);let a=null;for(let s=0;a==null&&s<o.length;++s){let l=Tg(i);a=Dg(o[s],l,r)}return a}function $f(e,n=[],t=[],r=""){let u=(i,o,a)=>{let s={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};s.relativePath.startsWith("/")&&(G(s.relativePath.startsWith(r),`Absolute route path "${s.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),s.relativePath=s.relativePath.slice(r.length));let l=Sn([r,s.relativePath]),c=t.concat(s);i.children&&i.children.length>0&&(G(i.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),$f(i.children,n,c,l)),!(i.path==null&&!i.index)&&n.push({path:l,score:Eg(l,i.index),routesMeta:c})};return e.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))u(i,o);else for(let s of qf(i.path))u(i,o,s)}),n}function qf(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,u=t.endsWith("?"),i=t.replace(/\?$/,"");if(r.length===0)return u?[i,""]:[i];let o=qf(r.join("/")),a=[];return a.push(...o.map(s=>s===""?i:[i,s].join("/"))),u&&a.push(...o),a.map(s=>e.startsWith("/")&&s===""?"/":s)}function xg(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:Ag(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}var vg=/^:[\w-]+$/,kg=3,wg=2,_g=1,Sg=10,Cg=-2,Hc=e=>e==="*";function Eg(e,n){let t=e.split("/"),r=t.length;return t.some(Hc)&&(r+=Cg),n&&(r+=wg),t.filter(u=>!Hc(u)).reduce((u,i)=>u+(vg.test(i)?kg:i===""?_g:Sg),r)}function Ag(e,n){return e.length===n.length&&e.slice(0,-1).every((r,u)=>r===n[u])?e[e.length-1]-n[n.length-1]:0}function Dg(e,n,t=!1){let{routesMeta:r}=e,u={},i="/",o=[];for(let a=0;a<r.length;++a){let s=r[a],l=a===r.length-1,c=i==="/"?n:n.slice(i.length)||"/",d=$i({path:s.relativePath,caseSensitive:s.caseSensitive,end:l},c),f=s.route;if(!d&&l&&t&&!r[r.length-1].route.index&&(d=$i({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},c)),!d)return null;Object.assign(u,d.params),o.push({params:u,pathname:Sn([i,d.pathname]),pathnameBase:Rg(Sn([i,d.pathnameBase])),route:f}),d.pathnameBase!=="/"&&(i=Sn([i,d.pathnameBase]))}return o}function $i(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=Fg(e.path,e.caseSensitive,e.end),u=n.match(t);if(!u)return null;let i=u[0],o=i.replace(/(.)\/+$/,"$1"),a=u.slice(1);return{params:r.reduce((l,{paramName:c,isOptional:d},f)=>{if(c==="*"){let p=a[f]||"";o=i.slice(0,i.length-p.length).replace(/(.)\/+$/,"$1")}const m=a[f];return d&&!m?l[c]=void 0:l[c]=(m||"").replace(/%2F/g,"/"),l},{}),pathname:i,pathnameBase:o,pattern:e}}function Fg(e,n=!1,t=!0){ln(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let r=[],u="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,s)=>(r.push({paramName:a,isOptional:s!=null}),s?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),u+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?u+="\\/*$":e!==""&&e!=="/"&&(u+="(?:(?=\\/|$))"),[new RegExp(u,n?void 0:"i"),r]}function Tg(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return ln(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${n}).`),e}}function Xn(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}function Ig(e,n="/"){let{pathname:t,search:r="",hash:u=""}=typeof e=="string"?hr(e):e;return{pathname:t?t.startsWith("/")?t:Pg(t,n):n,search:Lg(r),hash:jg(u)}}function Pg(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(u=>{u===".."?t.length>1&&t.pop():u!=="."&&t.push(u)}),t.length>1?t.join("/"):"/"}function Xo(e,n,t,r){return`Cannot include a '${e}' character in a manually specified \`to.${n}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${t}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ng(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function Gf(e){let n=Ng(e);return n.map((t,r)=>r===n.length-1?t.pathname:t.pathnameBase)}function Wf(e,n,t,r=!1){let u;typeof e=="string"?u=hr(e):(u={...e},G(!u.pathname||!u.pathname.includes("?"),Xo("?","pathname","search",u)),G(!u.pathname||!u.pathname.includes("#"),Xo("#","pathname","hash",u)),G(!u.search||!u.search.includes("#"),Xo("#","search","hash",u)));let i=e===""||u.pathname==="",o=i?"/":u.pathname,a;if(o==null)a=t;else{let d=n.length-1;if(!r&&o.startsWith("..")){let f=o.split("/");for(;f[0]==="..";)f.shift(),d-=1;u.pathname=f.join("/")}a=d>=0?n[d]:"/"}let s=Ig(u,a),l=o&&o!=="/"&&o.endsWith("/"),c=(i||o===".")&&t.endsWith("/");return!s.pathname.endsWith("/")&&(l||c)&&(s.pathname+="/"),s}var Sn=e=>e.join("/").replace(/\/\/+/g,"/"),Rg=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Lg=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,jg=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Og(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var Vf=["POST","PUT","PATCH","DELETE"];new Set(Vf);var Mg=["GET",...Vf];new Set(Mg);var mr=w.createContext(null);mr.displayName="DataRouter";var mo=w.createContext(null);mo.displayName="DataRouterState";var Qf=w.createContext({isTransitioning:!1});Qf.displayName="ViewTransition";var Bg=w.createContext(new Map);Bg.displayName="Fetchers";var zg=w.createContext(null);zg.displayName="Await";var dn=w.createContext(null);dn.displayName="Navigation";var vu=w.createContext(null);vu.displayName="Location";var fn=w.createContext({outlet:null,matches:[],isDataRoute:!1});fn.displayName="Route";var al=w.createContext(null);al.displayName="RouteError";function Hg(e,{relative:n}={}){G(ku(),"useHref() may be used only in the context of a <Router> component.");let{basename:t,navigator:r}=w.useContext(dn),{hash:u,pathname:i,search:o}=wu(e,{relative:n}),a=i;return t!=="/"&&(a=i==="/"?t:Sn([t,i])),r.createHref({pathname:a,search:o,hash:u})}function ku(){return w.useContext(vu)!=null}function pn(){return G(ku(),"useLocation() may be used only in the context of a <Router> component."),w.useContext(vu).location}var Yf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Kf(e){w.useContext(dn).static||w.useLayoutEffect(e)}function Jf(){let{isDataRoute:e}=w.useContext(fn);return e?n2():Ug()}function Ug(){G(ku(),"useNavigate() may be used only in the context of a <Router> component.");let e=w.useContext(mr),{basename:n,navigator:t}=w.useContext(dn),{matches:r}=w.useContext(fn),{pathname:u}=pn(),i=JSON.stringify(Gf(r)),o=w.useRef(!1);return Kf(()=>{o.current=!0}),w.useCallback((s,l={})=>{if(ln(o.current,Yf),!o.current)return;if(typeof s=="number"){t.go(s);return}let c=Wf(s,JSON.parse(i),u,l.relative==="path");e==null&&n!=="/"&&(c.pathname=c.pathname==="/"?n:Sn([n,c.pathname])),(l.replace?t.replace:t.push)(c,l.state,l)},[n,t,i,u,e])}w.createContext(null);function $g(){let{matches:e}=w.useContext(fn),n=e[e.length-1];return n?n.params:{}}function wu(e,{relative:n}={}){let{matches:t}=w.useContext(fn),{pathname:r}=pn(),u=JSON.stringify(Gf(t));return w.useMemo(()=>Wf(e,JSON.parse(u),r,n==="path"),[e,u,r,n])}function qg(e,n){return Zf(e,n)}function Zf(e,n,t,r){var h;G(ku(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u,static:i}=w.useContext(dn),{matches:o}=w.useContext(fn),a=o[o.length-1],s=a?a.params:{},l=a?a.pathname:"/",c=a?a.pathnameBase:"/",d=a&&a.route;{let g=d&&d.path||"";Xf(l,!d||g.endsWith("*")||g.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${l}" (under <Route path="${g}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${g}"> to <Route path="${g==="/"?"*":`${g}/*`}">.`)}let f=pn(),m;if(n){let g=typeof n=="string"?hr(n):n;G(c==="/"||((h=g.pathname)==null?void 0:h.startsWith(c)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${g.pathname}" was given in the \`location\` prop.`),m=g}else m=f;let p=m.pathname||"/",x=p;if(c!=="/"){let g=c.replace(/^\//,"").split("/");x="/"+p.replace(/^\//,"").split("/").slice(g.length).join("/")}let v=!i&&t&&t.matches&&t.matches.length>0?t.matches:Uf(e,{pathname:x});ln(d||v!=null,`No routes matched location "${m.pathname}${m.search}${m.hash}" `),ln(v==null||v[v.length-1].route.element!==void 0||v[v.length-1].route.Component!==void 0||v[v.length-1].route.lazy!==void 0,`Matched leaf route at location "${m.pathname}${m.search}${m.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let y=Yg(v&&v.map(g=>Object.assign({},g,{params:Object.assign({},s,g.params),pathname:Sn([c,u.encodeLocation?u.encodeLocation(g.pathname).pathname:g.pathname]),pathnameBase:g.pathnameBase==="/"?c:Sn([c,u.encodeLocation?u.encodeLocation(g.pathnameBase).pathname:g.pathnameBase])})),o,t,r);return n&&y?w.createElement(vu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...m},navigationType:"POP"}},y):y}function Gg(){let e=e2(),n=Og(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,r="rgba(200,200,200, 0.5)",u={padding:"0.5rem",backgroundColor:r},i={padding:"2px 4px",backgroundColor:r},o=null;return console.error("Error handled by React Router default ErrorBoundary:",e),o=w.createElement(w.Fragment,null,w.createElement("p",null,"💿 Hey developer 👋"),w.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",w.createElement("code",{style:i},"ErrorBoundary")," or"," ",w.createElement("code",{style:i},"errorElement")," prop on your route.")),w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},n),t?w.createElement("pre",{style:u},t):null,o)}var Wg=w.createElement(Gg,null),Vg=class extends w.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?w.createElement(fn.Provider,{value:this.props.routeContext},w.createElement(al.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Qg({routeContext:e,match:n,children:t}){let r=w.useContext(mr);return r&&r.static&&r.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=n.route.id),w.createElement(fn.Provider,{value:e},t)}function Yg(e,n=[],t=null,r=null){if(e==null){if(!t)return null;if(t.errors)e=t.matches;else if(n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let u=e,i=t==null?void 0:t.errors;if(i!=null){let s=u.findIndex(l=>l.route.id&&(i==null?void 0:i[l.route.id])!==void 0);G(s>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(i).join(",")}`),u=u.slice(0,Math.min(u.length,s+1))}let o=!1,a=-1;if(t)for(let s=0;s<u.length;s++){let l=u[s];if((l.route.HydrateFallback||l.route.hydrateFallbackElement)&&(a=s),l.route.id){let{loaderData:c,errors:d}=t,f=l.route.loader&&!c.hasOwnProperty(l.route.id)&&(!d||d[l.route.id]===void 0);if(l.route.lazy||f){o=!0,a>=0?u=u.slice(0,a+1):u=[u[0]];break}}}return u.reduceRight((s,l,c)=>{let d,f=!1,m=null,p=null;t&&(d=i&&l.route.id?i[l.route.id]:void 0,m=l.route.errorElement||Wg,o&&(a<0&&c===0?(Xf("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),f=!0,p=null):a===c&&(f=!0,p=l.route.hydrateFallbackElement||null)));let x=n.concat(u.slice(0,c+1)),v=()=>{let y;return d?y=m:f?y=p:l.route.Component?y=w.createElement(l.route.Component,null):l.route.element?y=l.route.element:y=s,w.createElement(Qg,{match:l,routeContext:{outlet:s,matches:x,isDataRoute:t!=null},children:y})};return t&&(l.route.ErrorBoundary||l.route.errorElement||c===0)?w.createElement(Vg,{location:t.location,revalidation:t.revalidation,component:m,error:d,children:v(),routeContext:{outlet:null,matches:x,isDataRoute:!0}}):v()},null)}function sl(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Kg(e){let n=w.useContext(mr);return G(n,sl(e)),n}function Jg(e){let n=w.useContext(mo);return G(n,sl(e)),n}function Zg(e){let n=w.useContext(fn);return G(n,sl(e)),n}function ll(e){let n=Zg(e),t=n.matches[n.matches.length-1];return G(t.route.id,`${e} can only be used on routes that contain a unique "id"`),t.route.id}function Xg(){return ll("useRouteId")}function e2(){var r;let e=w.useContext(al),n=Jg("useRouteError"),t=ll("useRouteError");return e!==void 0?e:(r=n.errors)==null?void 0:r[t]}function n2(){let{router:e}=Kg("useNavigate"),n=ll("useNavigate"),t=w.useRef(!1);return Kf(()=>{t.current=!0}),w.useCallback(async(u,i={})=>{ln(t.current,Yf),t.current&&(typeof u=="number"?e.navigate(u):await e.navigate(u,{fromRouteId:n,...i}))},[e,n])}var Uc={};function Xf(e,n,t){!n&&!Uc[e]&&(Uc[e]=!0,ln(!1,t))}w.memo(t2);function t2({routes:e,future:n,state:t}){return Zf(e,void 0,t,n)}function Pn(e){G(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function r2({basename:e="/",children:n=null,location:t,navigationType:r="POP",navigator:u,static:i=!1}){G(!ku(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let o=e.replace(/^\/*/,"/"),a=w.useMemo(()=>({basename:o,navigator:u,static:i,future:{}}),[o,u,i]);typeof t=="string"&&(t=hr(t));let{pathname:s="/",search:l="",hash:c="",state:d=null,key:f="default"}=t,m=w.useMemo(()=>{let p=Xn(s,o);return p==null?null:{location:{pathname:p,search:l,hash:c,state:d,key:f},navigationType:r}},[o,s,l,c,d,f,r]);return ln(m!=null,`<Router basename="${o}"> is not able to match the URL "${s}${l}${c}" because it does not start with the basename, so the <Router> won't render anything.`),m==null?null:w.createElement(dn.Provider,{value:a},w.createElement(vu.Provider,{children:n,value:m}))}function u2({children:e,location:n}){return qg(us(e),n)}function us(e,n=[]){let t=[];return w.Children.forEach(e,(r,u)=>{if(!w.isValidElement(r))return;let i=[...n,u];if(r.type===w.Fragment){t.push.apply(t,us(r.props.children,i));return}G(r.type===Pn,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),G(!r.props.index||!r.props.children,"An index route cannot have child routes.");let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=us(r.props.children,i)),t.push(o)}),t}var hi="get",mi="application/x-www-form-urlencoded";function go(e){return e!=null&&typeof e.tagName=="string"}function i2(e){return go(e)&&e.tagName.toLowerCase()==="button"}function o2(e){return go(e)&&e.tagName.toLowerCase()==="form"}function a2(e){return go(e)&&e.tagName.toLowerCase()==="input"}function s2(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function l2(e,n){return e.button===0&&(!n||n==="_self")&&!s2(e)}var Zu=null;function c2(){if(Zu===null)try{new FormData(document.createElement("form"),0),Zu=!1}catch{Zu=!0}return Zu}var d2=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function ea(e){return e!=null&&!d2.has(e)?(ln(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${mi}"`),null):e}function f2(e,n){let t,r,u,i,o;if(o2(e)){let a=e.getAttribute("action");r=a?Xn(a,n):null,t=e.getAttribute("method")||hi,u=ea(e.getAttribute("enctype"))||mi,i=new FormData(e)}else if(i2(e)||a2(e)&&(e.type==="submit"||e.type==="image")){let a=e.form;if(a==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let s=e.getAttribute("formaction")||a.getAttribute("action");if(r=s?Xn(s,n):null,t=e.getAttribute("formmethod")||a.getAttribute("method")||hi,u=ea(e.getAttribute("formenctype"))||ea(a.getAttribute("enctype"))||mi,i=new FormData(a,e),!c2()){let{name:l,type:c,value:d}=e;if(c==="image"){let f=l?`${l}.`:"";i.append(`${f}x`,"0"),i.append(`${f}y`,"0")}else l&&i.append(l,d)}}else{if(go(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');t=hi,r=null,u=mi,o=e}return i&&u==="text/plain"&&(o=i,i=void 0),{action:r,method:t.toLowerCase(),encType:u,formData:i,body:o}}function cl(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}async function p2(e,n){if(e.id in n)return n[e.id];try{let t=await import(e.module);return n[e.id]=t,t}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function h2(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function m2(e,n,t){let r=await Promise.all(e.map(async u=>{let i=n.routes[u.route.id];if(i){let o=await p2(i,t);return o.links?o.links():[]}return[]}));return x2(r.flat(1).filter(h2).filter(u=>u.rel==="stylesheet"||u.rel==="preload").map(u=>u.rel==="stylesheet"?{...u,rel:"prefetch",as:"style"}:{...u,rel:"prefetch"}))}function $c(e,n,t,r,u,i){let o=(s,l)=>t[l]?s.route.id!==t[l].route.id:!0,a=(s,l)=>{var c;return t[l].pathname!==s.pathname||((c=t[l].route.path)==null?void 0:c.endsWith("*"))&&t[l].params["*"]!==s.params["*"]};return i==="assets"?n.filter((s,l)=>o(s,l)||a(s,l)):i==="data"?n.filter((s,l)=>{var d;let c=r.routes[s.route.id];if(!c||!c.hasLoader)return!1;if(o(s,l)||a(s,l))return!0;if(s.route.shouldRevalidate){let f=s.route.shouldRevalidate({currentUrl:new URL(u.pathname+u.search+u.hash,window.origin),currentParams:((d=t[0])==null?void 0:d.params)||{},nextUrl:new URL(e,window.origin),nextParams:s.params,defaultShouldRevalidate:!0});if(typeof f=="boolean")return f}return!0}):[]}function g2(e,n){return y2(e.map(t=>{let r=n.routes[t.route.id];if(!r)return[];let u=[r.module];return r.imports&&(u=u.concat(r.imports)),u}).flat(1))}function y2(e){return[...new Set(e)]}function b2(e){let n={},t=Object.keys(e).sort();for(let r of t)n[r]=e[r];return n}function x2(e,n){let t=new Set;return new Set(n),e.reduce((r,u)=>{let i=JSON.stringify(b2(u));return t.has(i)||(t.add(i),r.push({key:i,link:u})),r},[])}function v2(e){let n=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return n.pathname==="/"?n.pathname="_root.data":n.pathname=`${n.pathname.replace(/\/$/,"")}.data`,n}function k2(){let e=w.useContext(mr);return cl(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function w2(){let e=w.useContext(mo);return cl(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var dl=w.createContext(void 0);dl.displayName="FrameworkContext";function ep(){let e=w.useContext(dl);return cl(e,"You must render this element inside a <HydratedRouter> element"),e}function _2(e,n){let t=w.useContext(dl),[r,u]=w.useState(!1),[i,o]=w.useState(!1),{onFocus:a,onBlur:s,onMouseEnter:l,onMouseLeave:c,onTouchStart:d}=n,f=w.useRef(null);w.useEffect(()=>{if(e==="render"&&o(!0),e==="viewport"){let x=y=>{y.forEach(h=>{o(h.isIntersecting)})},v=new IntersectionObserver(x,{threshold:.5});return f.current&&v.observe(f.current),()=>{v.disconnect()}}},[e]),w.useEffect(()=>{if(r){let x=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(x)}}},[r]);let m=()=>{u(!0)},p=()=>{u(!1),o(!1)};return t?e!=="intent"?[i,f,{}]:[i,f,{onFocus:Dr(a,m),onBlur:Dr(s,p),onMouseEnter:Dr(l,m),onMouseLeave:Dr(c,p),onTouchStart:Dr(d,m)}]:[!1,f,{}]}function Dr(e,n){return t=>{e&&e(t),t.defaultPrevented||n(t)}}function S2({page:e,...n}){let{router:t}=k2(),r=w.useMemo(()=>Uf(t.routes,e,t.basename),[t.routes,e,t.basename]);return r?w.createElement(E2,{page:e,matches:r,...n}):null}function C2(e){let{manifest:n,routeModules:t}=ep(),[r,u]=w.useState([]);return w.useEffect(()=>{let i=!1;return m2(e,n,t).then(o=>{i||u(o)}),()=>{i=!0}},[e,n,t]),r}function E2({page:e,matches:n,...t}){let r=pn(),{manifest:u,routeModules:i}=ep(),{loaderData:o,matches:a}=w2(),s=w.useMemo(()=>$c(e,n,a,u,r,"data"),[e,n,a,u,r]),l=w.useMemo(()=>$c(e,n,a,u,r,"assets"),[e,n,a,u,r]),c=w.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let m=new Set,p=!1;if(n.forEach(v=>{var h;let y=u.routes[v.route.id];!y||!y.hasLoader||(!s.some(g=>g.route.id===v.route.id)&&v.route.id in o&&((h=i[v.route.id])!=null&&h.shouldRevalidate)||y.hasClientLoader?p=!0:m.add(v.route.id))}),m.size===0)return[];let x=v2(e);return p&&m.size>0&&x.searchParams.set("_routes",n.filter(v=>m.has(v.route.id)).map(v=>v.route.id).join(",")),[x.pathname+x.search]},[o,r,u,s,n,e,i]),d=w.useMemo(()=>g2(l,u),[l,u]),f=C2(l);return w.createElement(w.Fragment,null,c.map(m=>w.createElement("link",{key:m,rel:"prefetch",as:"fetch",href:m,...t})),d.map(m=>w.createElement("link",{key:m,rel:"modulepreload",href:m,...t})),f.map(({key:m,link:p})=>w.createElement("link",{key:m,...p})))}function A2(...e){return n=>{e.forEach(t=>{typeof t=="function"?t(n):t!=null&&(t.current=n)})}}var np=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{np&&(window.__reactRouterVersion="7.1.5")}catch{}function D2({basename:e,children:n,window:t}){let r=w.useRef();r.current==null&&(r.current=mg({window:t,v5Compat:!0}));let u=r.current,[i,o]=w.useState({action:u.action,location:u.location}),a=w.useCallback(s=>{w.startTransition(()=>o(s))},[o]);return w.useLayoutEffect(()=>u.listen(a),[u,a]),w.createElement(r2,{basename:e,children:n,location:i.location,navigationType:i.action,navigator:u})}var tp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Me=w.forwardRef(function({onClick:n,discover:t="render",prefetch:r="none",relative:u,reloadDocument:i,replace:o,state:a,target:s,to:l,preventScrollReset:c,viewTransition:d,...f},m){let{basename:p}=w.useContext(dn),x=typeof l=="string"&&tp.test(l),v,y=!1;if(typeof l=="string"&&x&&(v=l,np))try{let P=new URL(window.location.href),I=l.startsWith("//")?new URL(P.protocol+l):new URL(l),ne=Xn(I.pathname,p);I.origin===P.origin&&ne!=null?l=ne+I.search+I.hash:y=!0}catch{ln(!1,`<Link to="${l}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let h=Hg(l,{relative:u}),[g,k,_]=_2(r,f),S=P2(l,{replace:o,state:a,target:s,preventScrollReset:c,relative:u,viewTransition:d});function E(P){n&&n(P),P.defaultPrevented||S(P)}let A=w.createElement("a",{...f,..._,href:v||h,onClick:y||i?n:E,ref:A2(m,k),target:s,"data-discover":!x&&t==="render"?"true":void 0});return g&&!x?w.createElement(w.Fragment,null,A,w.createElement(S2,{page:h})):A});Me.displayName="Link";var F2=w.forwardRef(function({"aria-current":n="page",caseSensitive:t=!1,className:r="",end:u=!1,style:i,to:o,viewTransition:a,children:s,...l},c){let d=wu(o,{relative:l.relative}),f=pn(),m=w.useContext(mo),{navigator:p,basename:x}=w.useContext(dn),v=m!=null&&O2(d)&&a===!0,y=p.encodeLocation?p.encodeLocation(d).pathname:d.pathname,h=f.pathname,g=m&&m.navigation&&m.navigation.location?m.navigation.location.pathname:null;t||(h=h.toLowerCase(),g=g?g.toLowerCase():null,y=y.toLowerCase()),g&&x&&(g=Xn(g,x)||g);const k=y!=="/"&&y.endsWith("/")?y.length-1:y.length;let _=h===y||!u&&h.startsWith(y)&&h.charAt(k)==="/",S=g!=null&&(g===y||!u&&g.startsWith(y)&&g.charAt(y.length)==="/"),E={isActive:_,isPending:S,isTransitioning:v},A=_?n:void 0,P;typeof r=="function"?P=r(E):P=[r,_?"active":null,S?"pending":null,v?"transitioning":null].filter(Boolean).join(" ");let I=typeof i=="function"?i(E):i;return w.createElement(Me,{...l,"aria-current":A,className:P,ref:c,style:I,to:o,viewTransition:a},typeof s=="function"?s(E):s)});F2.displayName="NavLink";var T2=w.forwardRef(({discover:e="render",fetcherKey:n,navigate:t,reloadDocument:r,replace:u,state:i,method:o=hi,action:a,onSubmit:s,relative:l,preventScrollReset:c,viewTransition:d,...f},m)=>{let p=L2(),x=j2(a,{relative:l}),v=o.toLowerCase()==="get"?"get":"post",y=typeof a=="string"&&tp.test(a),h=g=>{if(s&&s(g),g.defaultPrevented)return;g.preventDefault();let k=g.nativeEvent.submitter,_=(k==null?void 0:k.getAttribute("formmethod"))||o;p(k||g.currentTarget,{fetcherKey:n,method:_,navigate:t,replace:u,state:i,relative:l,preventScrollReset:c,viewTransition:d})};return w.createElement("form",{ref:m,method:v,action:x,onSubmit:r?s:h,...f,"data-discover":!y&&e==="render"?"true":void 0})});T2.displayName="Form";function I2(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function rp(e){let n=w.useContext(mr);return G(n,I2(e)),n}function P2(e,{target:n,replace:t,state:r,preventScrollReset:u,relative:i,viewTransition:o}={}){let a=Jf(),s=pn(),l=wu(e,{relative:i});return w.useCallback(c=>{if(l2(c,n)){c.preventDefault();let d=t!==void 0?t:ou(s)===ou(l);a(e,{replace:d,state:r,preventScrollReset:u,relative:i,viewTransition:o})}},[s,a,l,t,r,n,e,u,i,o])}var N2=0,R2=()=>`__${String(++N2)}__`;function L2(){let{router:e}=rp("useSubmit"),{basename:n}=w.useContext(dn),t=Xg();return w.useCallback(async(r,u={})=>{let{action:i,method:o,encType:a,formData:s,body:l}=f2(r,n);if(u.navigate===!1){let c=u.fetcherKey||R2();await e.fetch(c,t,u.action||i,{preventScrollReset:u.preventScrollReset,formData:s,body:l,formMethod:u.method||o,formEncType:u.encType||a,flushSync:u.flushSync})}else await e.navigate(u.action||i,{preventScrollReset:u.preventScrollReset,formData:s,body:l,formMethod:u.method||o,formEncType:u.encType||a,replace:u.replace,state:u.state,fromRouteId:t,flushSync:u.flushSync,viewTransition:u.viewTransition})},[e,n,t])}function j2(e,{relative:n}={}){let{basename:t}=w.useContext(dn),r=w.useContext(fn);G(r,"useFormAction must be used inside a RouteContext");let[u]=r.matches.slice(-1),i={...wu(e||".",{relative:n})},o=pn();if(e==null){i.search=o.search;let a=new URLSearchParams(i.search),s=a.getAll("index");if(s.some(c=>c==="")){a.delete("index"),s.filter(d=>d).forEach(d=>a.append("index",d));let c=a.toString();i.search=c?`?${c}`:""}}return(!e||e===".")&&u.route.index&&(i.search=i.search?i.search.replace(/^\?/,"?index&"):"?index"),t!=="/"&&(i.pathname=i.pathname==="/"?t:Sn([t,i.pathname])),ou(i)}function O2(e,n={}){let t=w.useContext(Qf);G(t!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=rp("useViewTransitionState"),u=wu(e,{relative:n.relative});if(!t.isTransitioning)return!1;let i=Xn(t.currentLocation.pathname,r)||t.currentLocation.pathname,o=Xn(t.nextLocation.pathname,r)||t.nextLocation.pathname;return $i(u.pathname,o)!=null||$i(u.pathname,i)!=null}new TextEncoder;function M2(e,n=""){if(typeof window>"u"||!window.umami)return;const t=`${e}${n}`;window.umami.track(r=>({...r,url:t}))}function B2(){const e=pn(),n=w.useRef(!0);return w.useEffect(()=>{if(n.current){n.current=!1;return}M2(e.pathname,e.search)},[e.pathname,e.search]),null}/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z2=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),up=(...e)=>e.filter((n,t,r)=>!!n&&n.trim()!==""&&r.indexOf(n)===t).join(" ").trim();/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var H2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U2=w.forwardRef(({color:e="currentColor",size:n=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:u="",children:i,iconNode:o,...a},s)=>w.createElement("svg",{ref:s,...H2,width:n,height:n,stroke:e,strokeWidth:r?Number(t)*24/Number(n):t,className:up("lucide",u),...a},[...o.map(([l,c])=>w.createElement(l,c)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=(e,n)=>{const t=w.forwardRef(({className:r,...u},i)=>w.createElement(U2,{ref:i,iconNode:n,className:up(`lucide-${z2(e)}`,r),...u}));return t.displayName=`${e}`,t};/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $2=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],q2=Je("ArrowLeft",$2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],au=Je("ArrowUpRight",G2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],V2=Je("ExternalLink",W2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q2=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Y2=Je("Github",Q2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],J2=Je("Linkedin",K2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z2=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],X2=Je("Moon",Z2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"M13 7 9 3 5 7l4 4",key:"vyckw6"}],["path",{d:"m17 11 4 4-4 4-4-4",key:"rchckc"}],["path",{d:"m8 12 4 4 6-6-4-4Z",key:"1sshf7"}],["path",{d:"m16 8 3-3",key:"x428zp"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}]],ny=Je("Satellite",ey);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],ry=Je("Sun",ty);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],iy=Je("Twitter",uy);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ip=Je("X",oy);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],sy=Je("ZoomIn",ay),cn="max-w-3xl mx-auto px-6",ir="grid gap-y-1.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-8",su="text-xs leading-6 text-gray-500 dark:text-gray-500 sm:pt-0.5",qi="font-serif text-[21px] leading-snug text-gray-900 dark:text-gray-100",tn="text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",xn="text-[13px] text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-400 dark:decoration-gray-600 dark:hover:text-blue-300 dark:hover:decoration-blue-400",or="https://drive.google.com/file/d/1jd2R2RyD9PpCPsIayLTL5Pi15gEE8YB6/view?usp=sharing",op="https://www.linkedin.com/in/kriyanshi-shah",gi="kriyanshishah06@gmail.com",ap="https://github.com/kriyanshii",ly="https://github.com/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged",cy="https://x.com/kriyanshii",dy=[{project:"Dagu",count:"33 merged PRs",detail:"29 as author and 4 co-authored. Production Helm chart, queue capacity controls, step-level timeouts and the ps, ls and rm CLI.",href:"https://github.com/dagucloud/dagu/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Ray",count:"4 merged PRs",detail:"Shipped in Ray 2.54.0: an actor-handle kill crash, dual task error handling and a Grafana metric.",href:"https://github.com/ray-project/ray/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Temporal",count:"4 merged PRs",detail:"worker-controller: Kubernetes ServiceAccount token auth, plus Helm chart values.schema.json generation and CI validation.",href:"https://github.com/temporalio/temporal-worker-controller/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Dragonfly",count:"1 merged PR",detail:"StatefulSet podManagementPolicy on dragonfly-operator.",href:"https://github.com/dragonflydb/dragonfly-operator/pull/607"},{project:"Hatchet",count:"1 merged PR",detail:"Go SDK: fixed a data race between durable eviction and wait completion.",href:"https://github.com/hatchet-dev/hatchet/pull/5627"}],fy=[{type:"job",title:"Independent Software Engineer",role:"Remote",date:"Aug 2026 — Present",description:"",isNew:!0,bulletPoints:["Open source: 42 merged PRs as author, plus 4 co-authored with the Dagu maintainer, across workflow and distributed-systems projects. [Full list](https://github.com/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged).","Dagu (top contributor, 29 merged as author and 4 co-authored): production-grade Helm chart; queueing with global capacity controls for thousands of concurrent DAGs, including a fix for queue capacity on retry; queue override/clear; enqueue-from-spec API; step-level timeouts; retry with downstream steps; ps/ls/rm CLI with history purge; status-based search/filtering with real-time updates.","Ray (4 merged PRs, shipped in Ray 2.54.0): fixed an actor-handle kill crash, dual task error handling, and a Grafana metric.","Temporal worker-controller (4 merged PRs): Kubernetes ServiceAccount token auth for the controller and workers, plus Helm chart values.schema.json validation and CI improvements.","Products: [Serene](https://sereneworkspace.xyz), a focus-desk web app with tasks, notes and Pro billing, built solo, with 66 users and no marketing; also Recite and Android Skill Router.",'Speaker: "[Escaping Cron Hell: Building and Contributing to Dagu](https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc)" at IndiaFOSS 2026.']},{type:"job",title:"Matrix Business",role:"Software Engineer",date:"Mar 2026 — Aug 2026",description:"Built and deployed a production self-service Background Verification (BGV) platform, owning backend architecture, customer onboarding, verification workflows, and production deployment from design to launch.",bulletPoints:["Led the engineering of a production self-service BGV platform, from backend architecture and APIs to deployment and production support.","Designed backend services powering authentication, customer onboarding, document verification, reporting, and payment workflows using FastAPI and PostgreSQL.","Designed a Backend-for-Frontend (BFF) layer that simplified communication between the portal, verification services, payment gateway, and storage systems.","Managed production deployments using Docker and Nginx, resolving authentication, routing, and reverse proxy issues in production environments."]},{type:"job",title:"Cloudraft",role:"Software Engineer",date:"Jan 2026 — Mar 2026",description:"Led the migration of n8n workflows from Docker to self-managed Kubernetes, designing production platform primitives for reliable workflow orchestration at scale.",link:"https://cloudraft.io",bulletPoints:["Led migration of n8n workflows from Docker to self-managed Kubernetes for production reliability and scale.","Designed Kubernetes namespaces, Deployments, StatefulSets, Services, Ingress, ConfigMaps, and Secrets for the platform.","Architected a self-managed cluster layout that separates workloads, configuration, and secrets for safer operations.","Delivered platform engineering improvements that make workflow orchestration easier to deploy, operate, and extend."]},{type:"job",title:"Space Applications Centre (ISRO)",role:"Software Engineer",date:"Sep 2023 — Dec 2025",description:"Worked on mission-critical software powering the processing of geostationary weather satellite data for the INSAT-3DS mission, building distributed systems used for continuous scientific data processing.",bulletPoints:["Architected and developed a distributed workflow orchestration platform using Go and React for automated INSAT-3DS satellite image processing.","Designed and implemented end-to-end processing pipelines and microservices to ingest, process, and distribute geospatial satellite data.","Built an interactive scientific computing platform using JupyterHub, custom JupyterLab extensions, and domain-specific Docker images for meteorological and oceanographic analysis.","Engineered containerized environments that enabled reliable deployments in air-gapped infrastructure while simplifying software distribution and maintenance.","Integrated geospatial processing libraries and scientific tooling into production workflows to automate satellite data processing.","Improved the reliability and maintainability of systems responsible for continuous satellite data processing and workflow execution."]}],py=[{type:"project",title:"Serene",date:"",description:"A calm in-browser focus desk with a timer, tasks, notes, account sync and Pro billing, built solo from scratch. 66 users with no marketing.",link:"https://sereneworkspace.xyz"},{type:"project",title:"Dagu",date:"",description:"Top contributor to an open-source workflow engine (33 merged PRs, 29 as author), including a production Helm chart, queueing with global capacity controls, step-level timeouts and CLI tools.",link:"https://dagu.sh"},{type:"project",title:"MapReduce, MIT 6.5840",date:"",description:"A distributed MapReduce in Go with a coordinator and workers, built for MIT's distributed systems course, with fault tolerance.",link:"https://github.com/kriyanshii/mit-6.5840"},{type:"project",title:"VisionBoardIt",date:"",description:"Vision boards of photos, notes, and emojis for personal goal-setting.",link:"https://visionboardit.art"},{type:"project",title:"Recite",date:"",description:"A web app that helps students practise speeches, poems, and recitations with progress tracking.",link:"https://www.recite.online/"},{type:"project",title:"Android Skill Router",date:"",description:"Turns natural language into reusable Android automation skills with a fine-tuned on-device model.",link:"https://huggingface.co/spaces/build-small-hackathon/android-skill-router"}],hy=[{type:"project",title:"Serene",date:"",description:"A calm in-browser focus desk with a timer, tasks, notes, account sync and Pro billing, built solo from scratch. 66 users with no marketing.",link:"https://sereneworkspace.xyz/"},{type:"project",title:"MapReduce, MIT 6.5840",date:"",description:"A distributed MapReduce in Go with a coordinator and workers, built for MIT's distributed systems course, with fault tolerance.",link:"https://github.com/kriyanshii/mit-6.5840"},{type:"project",title:"Android Skill Router",date:"",description:"Turns natural language into reusable Android automation skills with a fine-tuned on-device model.",link:"https://huggingface.co/spaces/build-small-hackathon/android-skill-router"},{type:"project",title:"Recite",date:"",description:"A web app that helps students practise speeches, poems, and recitations with progress tracking.",link:"https://www.recite.online/"},{type:"project",title:"Shell",date:"",description:"A minimalist Unix shell built from scratch in Go.",link:"https://github.com/kriyanshii/shell-go"},{type:"project",title:"Grep",date:"",description:"An implementation of the classic grep utility built from scratch in Go.",link:"https://github.com/kriyanshii/grep-go"},{type:"project",title:"VisionBoardIt",date:"",description:"Vision boards of photos, notes, and emojis for personal goal-setting.",link:"https://visionboardit.art/"},{type:"project",title:"Wordle",date:"",description:"A from-scratch Wordle implementation in TypeScript.",link:"https://github.com/kriyanshii/wordle"},{type:"project",title:"Bubble Burst",date:"",description:"A browser game where you pop bubbles as they appear on screen.",link:"https://github.com/kriyanshii/bubble-burst"},{type:"project",title:"Rock Paper Scissors",date:"",description:"A classic Rock-Paper-Scissors game in TypeScript.",link:"https://github.com/kriyanshii/rock-paper-scissors"}],sp=[{title:"Escaping Cron Hell: Building and Contributing to Dagu",description:"IndiaFOSS 2026, Cloud & DevOps, 27 Sep.",year:"2026",tag:"Conference Talk",link:"https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc",linkLabel:"Session"},{title:"Interactive Computing Environments for Open Science",description:"JupyterHub and Mercury for open science.",year:"2025",tag:"Conference Talk",link:"https://youtu.be/6o_XY5jBchY"}],my=[{project:"Hatchet",summary:"hatchet-dev/hatchet.",bullets:[{status:"merged",prs:[{label:"#5627",href:"https://github.com/hatchet-dev/hatchet/pull/5627"}],text:"fix a race in Go SDK durable eviction by snapshotting wait state under the record lock (Dec 2026)"}],links:[]},{project:"Dragonfly",summary:"dragonflydb/dragonfly-operator.",bullets:[{status:"merged",prs:[{label:"#607",href:"https://github.com/dragonflydb/dragonfly-operator/pull/607"}],text:"allow setting StatefulSet podManagementPolicy (Oct 2026)"}],links:[]},{project:"Temporal",summary:"temporalio/helm-charts and temporalio/temporal-worker-controller.",bullets:[{status:"merged",prs:[{label:"worker-controller #706",href:"https://github.com/temporalio/temporal-worker-controller/pull/706"}],text:"authenticate with rotating Kubernetes ServiceAccount tokens instead of long-lived Secrets (Dec 2026)"},{status:"merged",prs:[{label:"helm-charts #976",href:"https://github.com/temporalio/helm-charts/pull/976"}],text:"allow --defaultdb on the schema job (Oct 2026)"},{status:"merged",prs:[{label:"worker-controller #565",href:"https://github.com/temporalio/temporal-worker-controller/pull/565"}],text:"generate values.schema.json from values.yaml (Oct 2026)"},{status:"merged",prs:[{label:"worker-controller #561",href:"https://github.com/temporalio/temporal-worker-controller/pull/561"}],text:"fail CI when values.yaml changes without a schema update (Sep 2026)"},{status:"merged",prs:[{label:"worker-controller #558",href:"https://github.com/temporalio/temporal-worker-controller/pull/558"}],text:"document extraEnv proxy usage and validate EnvVar shape (Aug 2026)"}],links:[]},{project:"Grafana k6",summary:"grafana/k6.",bullets:[{status:"merged",prs:[{label:"#6561",href:"https://github.com/grafana/k6/pull/6561"}],text:"include the searched path when a local file cannot be found (Oct 2026)"}],links:[]},{project:"Dagu",summary:"33 merged PRs on dagucloud/dagu, 29 as author and 4 co-authored with the maintainer.",bullets:[{status:"merged",prs:[{label:"#3157",href:"https://github.com/dagucloud/dagu/pull/3157"}],text:"local command notification channel (Oct 2026)"},{status:"merged",prs:[{label:"#3189",href:"https://github.com/dagucloud/dagu/pull/3189"}],text:"route loopback certificates through the cert proxy (Oct 2026)"},{status:"merged",prs:[{label:"#3190",href:"https://github.com/dagucloud/dagu/pull/3190"}],text:"dagu dry --format json (Oct 2026)"},{status:"merged",join:"and",prs:[{label:"#3058",href:"https://github.com/dagucloud/dagu/pull/3058"},{label:"#3059",href:"https://github.com/dagucloud/dagu/pull/3059"}],text:"xlsx protected workbooks and whole-number column formatting (Oct 2026)"},{status:"merged",prs:[{label:"#2582",href:"https://github.com/dagucloud/dagu/pull/2582"}],text:"retry a step with its downstream steps (Aug 2026)"},{status:"merged",prs:[{label:"#2454",href:"https://github.com/dagucloud/dagu/pull/2454"},{label:"#2455",href:"https://github.com/dagucloud/dagu/pull/2455"},{label:"#2456",href:"https://github.com/dagucloud/dagu/pull/2456"}],text:"ps, rm and ls CLI commands (Aug 2026)"},{status:"merged",prs:[{label:"#2173",href:"https://github.com/dagucloud/dagu/pull/2173"}],text:"UI fix for eval-backed default params (May 2026)"},{status:"merged",prs:[{label:"#1676",href:"https://github.com/dagucloud/dagu/pull/1676"}],text:"scheduler respects global queue capacity on retry (Feb 2026)"},{status:"merged",prs:[{label:"#1613",href:"https://github.com/dagucloud/dagu/pull/1613"}],text:"production-ready Helm chart for Kubernetes (Feb 2026)"},{status:"merged",prs:[{label:"#1457",href:"https://github.com/dagucloud/dagu/pull/1457"}],text:"process a queue-specified job, co-authored with the maintainer (Dec 2025)"},{status:"merged",prs:[{label:"#1381",href:"https://github.com/dagucloud/dagu/pull/1381"}],text:"allow rescheduling a DAG run, co-authored with the maintainer (Nov 2025)"},{status:"merged",prs:[{label:"#1378",href:"https://github.com/dagucloud/dagu/pull/1378"}],text:"add --from-run-id to the start command, co-authored with the maintainer (Nov 2025)"},{status:"merged",prs:[{label:"#940",href:"https://github.com/dagucloud/dagu/pull/940"}],text:"queue feature, co-authored with the maintainer (May 2025)"}],links:[{label:"Merged as author",href:"https://github.com/dagucloud/dagu/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{label:"IndiaFOSS 2026 talk",href:"https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc"}]},{project:"Argo Workflows",summary:"argoproj/argo-workflows.",bullets:[{status:"merged",prs:[{label:"#16850",href:"https://github.com/argoproj/argo-workflows/pull/16850"}],text:"move concurrency fixtures into testdata (Sep 2026)"}],links:[]},{project:"Ray",summary:"ray-project/ray.",bullets:[{status:"merged",prs:[{label:"#60481",href:"https://github.com/ray-project/ray/pull/60481"}],text:"fix a Grafana panel metric name (Jan 2026)"},{status:"merged",prs:[{label:"#60171",href:"https://github.com/ray-project/ray/pull/60171"}],text:"move datasource/datasink tests into a subfolder (Jan 2026)"},{status:"merged",prs:[{label:"#59425",href:"https://github.com/ray-project/ray/pull/59425"}],text:"fix crash when killing an actor handle from a previous session (Jan 2026)"},{status:"merged",prs:[{label:"#59507",href:"https://github.com/ray-project/ray/pull/59507"}],text:"handle dual task errors with read-only args (Jan 2026)"}],links:[]}],lp="home-announcement-isro-tweet-dismissed-session",gy="https://x.com/kriyanshii/status/2116203185597804869";function yy(){try{return sessionStorage.getItem(lp)==="1"}catch{return!1}}const qc="inline-flex items-center gap-0.5 whitespace-nowrap text-blue-700 underline decoration-blue-300 underline-offset-[3px] transition-colors hover:text-blue-900 hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-500/50 dark:hover:text-blue-200 dark:hover:decoration-blue-300";function by(){const{pathname:e}=pn(),[n,t]=w.useState(yy);if(e!=="/"||n)return null;const r=()=>{try{sessionStorage.setItem(lp,"1")}catch{}t(!0)};return b.jsx("div",{className:"border-b border-blue-100 bg-blue-50/80 dark:border-blue-900/40 dark:bg-blue-950/30",children:b.jsxs("div",{className:`${cn} flex items-start gap-3 py-2.5 text-[13px] leading-relaxed sm:items-center`,children:[b.jsx(ny,{size:15,strokeWidth:1.75,"aria-hidden":"true",className:"mt-[3px] shrink-0 text-blue-600 dark:text-blue-400 sm:mt-0"}),b.jsxs("div",{className:"flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-1",children:[b.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[b.jsx("span",{className:"font-bold text-gray-900 dark:text-gray-100",children:"2.4k people"})," visited in a day after"," ",b.jsxs("a",{href:gy,target:"_blank",rel:"noopener noreferrer",className:qc,children:["my ISRO satellite tweet",b.jsx(au,{size:12,"aria-hidden":"true"})]})]}),b.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:qc,children:["Resume",b.jsx(au,{size:12,"aria-hidden":"true"})]})]}),b.jsx("button",{type:"button",onClick:r,"aria-label":"Dismiss announcement",className:"-mr-1.5 shrink-0 rounded p-1 text-gray-500 transition-colors hover:bg-blue-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-blue-900/40 dark:hover:text-gray-100",children:b.jsx(ip,{size:14})})]})})}const cp=w.createContext(void 0);function xy({children:e}){const[n,t]=w.useState(()=>localStorage.getItem("theme")||"light");w.useEffect(()=>{localStorage.setItem("theme",n),document.documentElement.classList.toggle("dark",n==="dark")},[n]);const r=()=>{t(u=>u==="light"?"dark":"light")};return b.jsx(cp.Provider,{value:{theme:n,toggleTheme:r},children:e})}function vy(){const e=w.useContext(cp);if(e===void 0)throw new Error("useTheme must be used within a ThemeProvider");return e}const ky=[{to:"/",label:"Home",match:e=>e==="/"},{to:"/blog",label:"Blog",match:e=>e==="/blog"||e.startsWith("/blog/")},{to:"/projects",label:"Projects",match:e=>e==="/projects"},{to:"/resume",label:"Resume",match:e=>e==="/resume"},{to:"/talks",label:"Talks",match:e=>e==="/talks"},{to:"/opensource",label:"OSS",match:e=>e==="/opensource"}];function wy(){const e=pn(),{theme:n,toggleTheme:t}=vy();return b.jsx("nav",{className:"py-8",children:b.jsx("div",{className:cn,children:b.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-x-6 gap-y-3",children:[b.jsx(Me,{to:"/",className:"font-serif text-xl text-gray-900 transition-colors hover:text-blue-700 dark:text-gray-100 dark:hover:text-blue-300",children:"kriyanshi"}),b.jsxs("div",{className:"flex flex-wrap items-center gap-x-5 gap-y-2",children:[ky.map(({to:r,label:u,match:i})=>{const o=i(e.pathname);return b.jsx(Me,{to:r,"aria-current":o?"page":void 0,className:`text-[13px] underline-offset-[6px] transition-colors ${o?"text-gray-900 underline decoration-blue-600 decoration-2 dark:text-gray-100 dark:decoration-blue-400":"text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"}`,children:u},r)}),b.jsx("button",{onClick:t,className:"p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100","aria-label":"Toggle theme",children:n==="dark"?b.jsx(ry,{size:16}):b.jsx(X2,{size:16})})]})]})})})}const hn="https://kriyanshii.github.io",_y="Kriyanshi",Sy="Independent software engineer building backend and platform systems.",is="Kriyanshi",dp="Independent software engineer building backend and platform systems. Previously at Matrix Business, Cloudraft and ISRO's Space Applications Centre (satellite data pipelines, JupyterHub platforms, workflow infrastructure). Open-source contributor to Dagu, Ray, Temporal and Dragonfly. Open to backend, Go and platform roles.",_u=`${hn}/og/blog-default.png`;function Nr(e){return e.startsWith("http")?e:`${hn}${e.startsWith("/")?e:`/${e}`}`}function Cy(e){return`${hn}/blog/${e}`}function Ey(e,n){return n?Nr(n):`${hn}/og/${e}.png`}function Ay(e){return`${e} | ${_y}`}function Dy(e){return{"@context":"https://schema.org","@type":"BlogPosting",headline:e.title,description:e.description,url:e.url,datePublished:e.datePublished,dateModified:e.dateModified??e.datePublished,image:e.image,author:{"@type":"Person","@id":`${Nr("/")}#person`,name:"Kriyanshi Shah",alternateName:is,url:Nr("/")},publisher:{"@type":"Person","@id":`${Nr("/")}#person`,name:"Kriyanshi Shah",alternateName:is,url:Nr("/")},...e.tag?{articleSection:e.tag}:{},mainEntityOfPage:{"@type":"WebPage","@id":e.url}}}function ve(e,n,t=!1){const r=t?`meta[property="${e}"]`:`meta[name="${e}"]`;let u=document.head.querySelector(r),i=!1;return u||(u=document.createElement("meta"),t?u.setAttribute("property",e):u.setAttribute("name",e),document.head.appendChild(u),i=!0),u.setAttribute("content",n),{element:u,created:i}}function Fy(e,n){let t=document.head.querySelector(`link[rel="${e}"]`),r=!1;return t||(t=document.createElement("link"),t.setAttribute("rel",e),document.head.appendChild(t),r=!0),t.setAttribute("href",n),{element:t,created:r}}function Ty(e,n){let t=document.head.querySelector(`script[data-seo-id="${e}"]`);return t||(t=document.createElement("script"),t.type="application/ld+json",t.setAttribute("data-seo-id",e),document.head.appendChild(t)),t.textContent=JSON.stringify(n),t}function Iy(e){const n=document.title;document.title=Ay(e.title);const t=[ve("description",e.description),Fy("canonical",e.canonical),ve("og:title",e.title,!0),ve("og:description",e.description,!0),ve("og:url",e.canonical,!0),ve("og:type",e.ogType??"website",!0),ve("og:locale","en_US",!0),ve("twitter:card",e.ogImage?"summary_large_image":"summary"),ve("twitter:title",e.title),ve("twitter:description",e.description)];e.ogImage&&t.push(ve("og:image",e.ogImage,!0),ve("twitter:image",e.ogImage)),e.publishedTime&&t.push(ve("article:published_time",e.publishedTime,!0)),e.author&&t.push(ve("article:author",e.author,!0)),e.tag&&t.push(ve("article:section",e.tag,!0));const u=e.ogType==="article"?Ty("page-seo-jsonld",Dy({title:e.title,description:e.description,url:e.canonical,datePublished:e.publishedTime??new Date().toISOString().split("T")[0],image:e.ogImage,tag:e.tag})):null;return()=>{document.title=n,t.forEach(({element:i,created:o})=>{o&&i.remove()}),u==null||u.remove()}}function Et(e){return w.useEffect(()=>Iy(e),[e.title,e.description,e.canonical,e.ogType,e.ogImage,e.publishedTime,e.author,e.tag]),null}function Py(e){const n=new URL(e),t=n.pathname.replace(/\/$/,"");return`${n.hostname.replace(/^www\./,"")}${t}`}function fp({items:e}){return b.jsx("ul",{className:"grid gap-x-10 gap-y-10 sm:grid-cols-2",children:e.map(n=>b.jsx("li",{children:b.jsxs("a",{href:n.link,target:"_blank",rel:"noopener noreferrer",className:"group block border-t border-gray-200 pt-5 transition-colors hover:border-blue-600 dark:border-gray-800 dark:hover:border-blue-400",children:[b.jsxs("div",{className:"flex items-start justify-between gap-3",children:[b.jsx("h3",{className:"font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300",children:n.title}),b.jsx(au,{size:16,"aria-hidden":"true",className:"mt-1.5 shrink-0 text-gray-400 transition-colors group-hover:text-blue-700 dark:text-gray-600 dark:group-hover:text-blue-300"})]}),b.jsx("p",{className:"mt-2 text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n.description}),n.link&&b.jsx("p",{className:"mt-3 truncate text-xs text-gray-500 dark:text-gray-500",children:Py(n.link)})]})},n.title))})}function Xu({title:e,intro:n,action:t}){return b.jsxs("div",{className:"mb-10",children:[b.jsxs("div",{className:"flex items-baseline justify-between gap-4",children:[b.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:e}),t]}),n&&b.jsx("p",{className:"mt-2 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n})]})}const na=3;function pp({href:e,children:n,className:t}){const r=e.startsWith("http");return b.jsx("a",{href:e,className:t,...r?{target:"_blank",rel:"noopener noreferrer"}:{},children:n})}function Ny({text:e}){const n=[],t=/\[([^\]]+)\]\(([^)]+)\)/g;let r=0,u;for(;(u=t.exec(e))!==null;){u.index>r&&n.push(e.slice(r,u.index));const[,i,o]=u;n.push(b.jsx(pp,{href:o,className:"text-gray-800 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-200 dark:decoration-gray-600 dark:hover:text-blue-300",children:i},`${o}-${u.index}`)),r=u.index+u[0].length}return r===0?e:(r<e.length&&n.push(e.slice(r)),b.jsx(b.Fragment,{children:n}))}function Ry({item:e}){const[n,t]=w.useState(!1),r=w.useId(),u=e.bulletPoints??[],i=u.length-na>=2?u.length-na:0,o=n||i===0?u:u.slice(0,na);return b.jsxs("li",{className:ir,children:[b.jsxs("div",{className:su,children:[b.jsx("p",{children:e.date}),e.isNew&&b.jsxs("p",{className:"mt-1 inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-300",children:[b.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400","aria-hidden":"true"}),"Current"]})]}),b.jsxs("div",{className:"min-w-0",children:[b.jsx("h3",{className:qi,children:e.link?b.jsx(pp,{href:e.link,className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:e.title}):e.title}),e.role&&b.jsx("p",{className:"mt-0.5 text-[13px] text-gray-500 dark:text-gray-500",children:e.role}),e.description&&b.jsx("p",{className:`mt-3 max-w-[62ch] ${tn}`,children:e.description}),o.length>0&&b.jsx("ul",{id:r,className:"mt-3 max-w-[62ch] space-y-2",children:o.map(a=>b.jsxs("li",{className:`flex gap-3 ${tn}`,children:[b.jsx("span",{className:"mt-[0.7em] h-px w-2.5 shrink-0 bg-gray-400 dark:bg-gray-600","aria-hidden":"true"}),b.jsx("span",{children:b.jsx(Ny,{text:a})})]},a))}),i>0&&b.jsx("button",{type:"button",onClick:()=>t(a=>!a),"aria-expanded":n,"aria-controls":r,className:"mt-3 pl-[1.375rem] text-[13px] text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-400 dark:decoration-gray-600 dark:hover:text-blue-300",children:n?"Show less":`Show ${i} more`})]})]})}function Ly({items:e}){return b.jsx("ol",{className:"space-y-14",children:e.map(n=>b.jsx(Ry,{item:n},`${n.title}-${n.date}`))})}const hp=`---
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
`,mp=`---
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
`,gp=`---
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

`,yp=`---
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
`,bp=`---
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
`,xp=`---
title: Your Go server called fsync, returned 200 OK, and still lost the write
date: 2026-12-21
tag: Tech
description: "How Fuss exposed missing parent directory syncs in VaultS3, Dagu, IceFireDB, and OpenBao, and where to call fsync in Go."
---

I got a \`200 OK\` back from VaultS3, simulated a power cut, then asked for the same object. I got a \`404\`. The number that made me stop was \`dropped_bytes=0\`. The server had done the things I’d look for in a Go code review, including calling \`f.Sync()\` and syncing the directory after a rename. It had also called \`os.MkdirAll\` a few lines earlier. That’s where the trail led. I found the same gap in four Go servers using [Fuss](https://github.com/kriyanshii/fuss). As of December 21, three have upstream fixes.

## What did the server actually sync?

Think of a notebook with a table of contents. You can finish writing a page and still forget to put it in the index. On Linux, a directory is an index that maps names to files and other directories. Syncing a file flushes its contents and metadata, but the [Linux fsync manual](https://man7.org/linux/man-pages/man2/fsync.2.html) gives the entry in its parent directory a separate guarantee. To make that entry durable, sync the parent.

Now suppose a customer uploads the first object under a new prefix. The bucket already exists. Your server calls \`os.MkdirAll\` to create two folders.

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

*Figure: If the bucket loses the name \`dir1\`, the entire path below it becomes unreachable.*

VaultS3 synced only the file and its immediate parent. That also explains why a test that overwrites the same file in an old directory can pass for years.

A hard VM reset or a power failure can expose this gap. If a Kubernetes node dies, you might first notice it when a StatefulSet pod mounts the volume on another node. An orderly reschedule alone doesn’t simulate power loss.

## How I cut the power without rebooting anything

Killing a server with \`SIGKILL\` leaves the kernel alive. It can happily flush the server’s pending writes after the process is gone.

Fuss is a single Go binary that runs the unmodified server with its data directory on [crashfs](https://github.com/kriyanshii/fuss/blob/main/internal/crashfs/README.md), a user-space FUSE filesystem. On Linux with access to \`/dev/fuse\` and \`fusermount3\`, I can run it without root or a VM.

By default, crashfs tracks pending file changes and directory operations separately. On \`power_cut\`, Fuss stops the server, rolls back changes that haven’t been made durable, then restarts it. The counters \`dropped_files\` and \`dropped_dir_ops\` tell me what rolled back. Reading back the acknowledged writes tells me what the customer lost.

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

*Figure: Fuss simulates a power cut between the successful upload and the read.*

I ran [three VaultS3 scenarios](https://github.com/kriyanshii/fuss/tree/main/examples/vaults3) to isolate the failure.

| What I put on crashfs | Directory operations dropped | What survived the cut |
| --- | ---: | --- |
| Metadata only | 2 | The object files survived. The index was empty. |
| Object data only | 45 | The index still listed 11 objects. A GET returned \`404 NoSuchKey\`. |
| Both | 47 | The pre-cut keys were gone from both places. |

> **0 bytes dropped. 47 directory operations rolled back.** With both metadata and object data on crashfs, the acknowledged objects were gone.

All three runs dropped zero bytes. After the VaultS3 fix, I replayed each scenario’s saved failure 10 times, then ran five fresh power cuts per scenario. Across the three scenarios, **all 30 replays and all 15 fresh cuts passed**. Every fresh cut recorded \`dropped_dir_ops=0\`.

Dagu shows why I also check what came back. Its fix synced the directories for runs, attempts, and queues, plus the entry for the initial \`status.jsonl\`. Even though crashfs still rolled back hundreds of directory operations per cut, I could look up every acknowledged run ID after restart.

For servers that don’t speak key-value, \`check.kind: invariants\` lets me say what must *always* hold and what I need to see *sometimes*. If I require a fault to land during a write and it never does, Fuss reports \`UNMET_SOMETIMES\`. I can also model different node types with \`topology.roles\`, opt into \`torn_writes\`, and inspect a failure bundle through \`triage.json\` or the human-readable \`fuss explain\` report.

## Four servers, four ways to lose a name

![GitHub activity showing closed issues for Dagu, VaultS3, t4, and IceFireDB and an open issue for OpenBao](/images/fuss-github-issues.png)

*Figure: Of the four reports in this article, Dagu, VaultS3, and IceFireDB had upstream fixes by December 21. OpenBao’s issue was still open.*

Here’s what each server did after restart. The [test results](https://github.com/kriyanshii/fuss/blob/main/docs/benchmarks.md) include the versions and scenarios.

| Server and report | What went missing | Upstream status on December 21 |
| --- | --- | --- |
| [IceFireDB #1082](https://github.com/IceFireDB/IceFireDB/issues/1082) | New Raft storage entries disappeared. Reads contradicted acknowledged writes. | [PR #1083](https://github.com/IceFireDB/IceFireDB/pull/1083) merged December 14. All 10 replays passed. |
| [Dagu #5168](https://github.com/dagucloud/dagu/issues/5168) | In one run, Dagu accepted 55 workflow runs and lost 27. | [PR #5172](https://github.com/dagucloud/dagu/pull/5172) merged December 18. No acknowledged runs went missing in the warm or cold replays. |
| [VaultS3 #66](https://github.com/Kodiqa-Solutions/VaultS3/issues/66) | New entries for \`vaults3.db\` and nested object directories disappeared. | Fixed in [v5.0.18](https://github.com/Kodiqa-Solutions/VaultS3/releases/tag/v5.0.18) on December 20. All three scenarios passed 10 replays and five fresh cuts each. |
| [OpenBao #4690](https://github.com/openbao/openbao/issues/4690) | After a successful \`bao operator init\`, the cluster came back reporting \`initialized: false\`. | [PR #4696](https://github.com/openbao/openbao/pull/4696) open. My local patch passed the power-cut matrix. |

OpenBao lost five directory operations per node and zero files according to crashfs. Missing parent syncs during Raft bootstrap and snapshot directory creation were enough to make an initialized cluster look brand new.

## The ten-line Go helper and where to call it

Here’s the Linux helper. It uses only the standard library’s \`os\` package.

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

The part I’d spend time on in review is where it gets called. For the upload above, start from a bucket that’s already durable.

1. Create \`dir1\`, then call \`syncDir(bucket)\`. Create \`dir2\`, then call \`syncDir(dir1)\`. If you use \`os.MkdirAll\`, account for every new component it might have created.
2. Create a temporary file **inside \`dir2\`**. Write the contents, call \`f.Sync()\`, then \`f.Close()\`.
3. Call \`os.Rename(tmp, dst)\`, then \`syncDir(dir2)\`. Only now return \`200 OK\`.

Check every error. If the last sync fails, the file may already be visible. You still can’t promise it will survive a crash. If you support Windows, give directory syncing a platform-specific implementation and test the guarantee there.

## One thing to check on Monday

Run \`git grep -nE 'os\\.(MkdirAll|Rename)\\(' -- '*.go'\` and pick a storage path that ends in a success response.

Follow the **first write into an empty directory tree**. For every new name, find the line that syncs its parent before the client hears back.

To try it with [Fuss](https://github.com/kriyanshii/fuss), start with the [VaultS3 setup instructions](https://github.com/kriyanshii/fuss/tree/main/examples/vaults3) and [power-cut YAML](https://github.com/kriyanshii/fuss/blob/main/examples/vaults3/vaults3-powercut.yaml). Swap in your server’s startup command, write operation, and recovery check. Then ask for the very first object back.
`,vp=`---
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
`,kp=`---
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
`,wp=`---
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
`,_p=`---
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
`,Sp='---\ntitle: Three Ways Your Chaos Tests Lie to You in CI (And How to Catch Them)\ndate: 2026-12-12\ntag: Tech\ndescription: Building fuss to catch distributed-systems bugs in CI, and the three ways the harness itself faked green and red results on etcd, rqlite, hraftd, and nats-server.\n---\n\nI am building [fuss](https://github.com/kriyanshii/fuss), a fault injection and [Porcupine](https://github.com/anishathalye/porcupine) linearizability tool to debug distributed systems in Go. We have also tested it against etcd, rqlite, hraftd, and nats-server.\n\nI built it to run in CI and catch bugs in a distributed system before a new feature or version ships. While testing these four on fuss, we kept hitting three ways the harness itself faked green or red results.\n\n## 1. HTTP 200 with an error body looks like a successful write\n\nWe hit this first on [rqlite](https://rqlite.io/). rqlite is a lightweight, fault-tolerant database built on SQLite. The name is Raft + SQLite. Running fuss against `rqlited` v10.7.4 at `level=strong`, it returns **HTTP 200 OK** even when writes fail, with the error in two JSON paths:\n\n* **SQLite error** at `results.0.error` (for example, `no such table: missing`)\n* **Raft / node error** at top-level `error` (for example, `leadership lost while committing log`)\n\nOur first config only checked `results.0.error`, which is the failure of the first SQL statement in a batch. When a put lost leadership mid-commit, rqlite returned HTTP 200 with a top-level `error`. The harness missed it and recorded the write as `ok`, even though it did not commit. The next get returned the old value (`v1-29`), and Porcupine flagged 4 of 10 seeds as `NONLINEARIZABLE`. On another seed, a restarting node returned HTTP 200 with an empty `results` array, which got logged as an `ok` read of a missing key.\n\n```mermaid\nsequenceDiagram\n    participant W as Worker (http_kv)\n    participant N0 as rqlite Leader (isolated)\n    participant N1 as rqlite New Quorum\n    participant P as Porcupine\n\n    W->>N0: POST /db/execute (put k0 = v3-31)\n    Note over N0: Loses Raft quorum mid-commit\n    N0-->>W: HTTP 200 {"results":[],"error":"leadership lost..."}\n    Note over W: Only checked results.0.error -> logged as "ok"!\n    W->>N1: GET /db/query?level=strong (get k0)\n    N1-->>W: HTTP 200 (v1-29, actual latest value)\n    W->>P: Verify history\n    P-->>W: NONLINEARIZABLE (false positive)\n```\n\nTo fix it, we check both paths and map `"leadership lost"` to `info` instead of `ok` or `fail`. In Raft that entry might still commit under the next leader, so the client cannot call it either. Any other error at those paths, like `"not ready"`, is a `fail`.\n\n```yaml\nput:\n  error_from: [error, results.0.error]\n  info_on_error_contains: ["leadership lost"]\nget:\n  error_from: [error, results.0.error]\n```\n\n| `rqlited` v10.7.4 (`level=strong`) Run | Result | Porcupine | Acknowledged Ops |\n| :--- | :--- | :--- | :--- |\n| 10 seeds (`error_from: results.0.error`) | 6 `PASS`, 4 `NONLINEARIZABLE` | passed 6/10 | 3,613 |\n| 10 seeds (`error_from: [error, results.0.error]` + `info`) | 10 `PASS` | passed 10/10 | 3,650 |\n| 50-seed soak (same config) | 49 `PASS`, 1 `UNAVAILABLE` (seed 9) | passed 50/50 | 18,531 |\n\nOn the 50-seed soak, seed 9 missed post-recovery liveness (`eventually_available`). Linearizability held on all 50 seeds.\n\n## 2. A passing checker can mean the fault missed the traffic\n\nA 30-second schedule can kill a process or cut a network link, Porcupine can pass every seed, and CI goes green because the fault happened between requests. It can also fire on a no-op (`isolate_client` when there is no client proxy, or `partition_halves` on a single node), or only overlap traffic during `heal_all`. `heal_all` always runs while workers are still in flight, so counting it would make every run look covered.\n\n```mermaid\n%%{init: {"flowchart": {"wrappingWidth": 220, "htmlLabels": true, "padding": 6, "nodeSpacing": 24, "rankSpacing": 22, "diagramPadding": 4}}}%%\nflowchart TD\n    A[Trial runs under nemesis] --> B{Porcupine linearizable?}\n    B -- No --> F1["FAIL:<br/>NONLINEARIZABLE"]\n    B -- Yes --> C{Real fault overlapped<br/>an in-flight op?}\n    C -- "No (0 hits / no-ops only)" --> F2["FAIL: UNMET_SOMETIMES<br/>Catches vacuous CI"]\n    C -- "Yes (>= min_hits)" --> P[PASS]\n```\n\nWe hit the empty-window version of this in fuss\'s own `repkv` HTTP test. `quiet_period` was `450ms` while the client timeout was `500ms`. Under `go test` load, the recovery window logged zero `ok` calls, so healthy seeds came back `UNAVAILABLE`. Raising `quiet_period` to `2s`, past the timeout, gave in-flight workers time to finish and record `ok` calls before the liveness check ran.\n\nTo catch it, we track coverage as `SOMETIMES` properties across `-n` runs: `fault_during_inflight` (ignoring `heal_all` and no-ops), `info_ops_observed`, and `fault_action_fired` for specific actions like `isolate_node`. If any declared `SOMETIMES` property finishes with 0 hits across `-n` runs, fuss prints `UNMET_SOMETIMES` and exits 1. Porcupine checks whether the recorded history was linearizable. `SOMETIMES` checks that the fault actually hit real traffic.\n\n## 3. A blackhole that resumes the same socket is a different network\n\nA clean connection reset (`ModeReset`) gives the target an immediate `EOF` / `ECONNRESET`, and most distributed systems recover from that pretty fast. `ModeBlackhole` is different. It keeps the TCP socket open, drops the payload bytes, and makes the peer hang until its read deadline. The sender\'s `Write` still returns, because the proxy already read the chunk.\n\nOur first `Heal` left that open socket alive and started forwarding bytes again. Real TCP does not do that. TCP retransmits dropped segments. It never silently deletes bytes 1 to 10,000 and then delivers byte 10,001 on the same stream. Resuming a blackholed socket cut the middle out of a length-prefixed Raft or HTTP/2 frame, so the receiver tried to parse mid-frame garbage as the next message.\n\n```mermaid\nsequenceDiagram\n    participant A as etcd Node 0\n    participant P as fuss Proxy (ModeBlackhole)\n    participant B as etcd Node 2\n\n    rect rgb(255, 240, 240)\n    Note over A,B: Broken Heal: Resuming a dirty socket\n    A->>P: Frame 1 + Frame 2 (TCP stream)\n    Note over P: Blackhole discards Frame 1 & half of Frame 2\n    Note over P: Heal() resumes forwarding on SAME socket\n    P->>B: Second half of Frame 2 + Frame 3 (spliced!)\n    B-->>B: panic: raft.(*raftLog).maybeAppend index out of range\n    end\n\n    rect rgb(235, 250, 240)\n    Note over A,B: Fixed Heal: Closing dirty sockets\n    A->>P: Frame 1 (discarded during blackhole#59; socket marked dirty)\n    Note over P: Heal() closes dirty socket\n    P--xA: Close\n    P--xB: Close\n    A->>P: Dial fresh TCP connection\n    P->>B: Clean Raft stream resumes\n    end\n```\n\nOn `etcd` v3.7.4 (seed 1), both `etcd-serializable.yaml` and `etcd-linearizable.yaml` came back `UNKNOWN` (`nodes_not_ready`). Node 2 exited with status 2, and `target.log` had this crash:\n\n```text\npanic: index, 54, is out of range [1] in raft.(*raftLog).maybeAppend (from handleAppendEntries)\n```\n\nThe fix tracks whether an active connection dropped any bytes while in `ModeBlackhole`. When `Heal` leaves `ModeBlackhole`, we close every dirty connection so recovery has to open a fresh TCP stream. Idle sockets that never dropped bytes stay open. `TestBlackholeHealClosesDirtyConn` enforces this.\n\nAfter that fix, seed 1 ran with zero panics. `etcd-serializable.yaml` came back `NONLINEARIZABLE` (etcd\'s documented stale serializable range) and `etcd-linearizable.yaml` came back `PASS`.\n\n## Try it\n\nFull setup is in [docs/quickstart.md](https://github.com/kriyanshii/fuss/blob/v0.2.2/docs/quickstart.md) ([`v0.2.2` release](https://github.com/kriyanshii/fuss/releases/tag/v0.2.2)):\n\n```bash\ngo install github.com/kriyanshii/fuss@v0.2.2\n```\n\nFrom a clone of the repo, with the example binaries built, run a scenario and check `summary.txt` and `porcupine.html` inside the saved failure bundle:\n\n```bash\nfuss -target-config=examples/rqlite/rqlite-stress.yaml -n=10 -seed=1 -save-failed-bundle ./\n```\n';var fl={exports:{}},Q={},Su={},$e={};function Cp(e){return typeof e>"u"||e===null}function jy(e){return typeof e=="object"&&e!==null}function Oy(e){return Array.isArray(e)?e:Cp(e)?[]:[e]}function My(e,n){var t,r,u,i;if(n)for(i=Object.keys(n),t=0,r=i.length;t<r;t+=1)u=i[t],e[u]=n[u];return e}function By(e,n){var t="",r;for(r=0;r<n;r+=1)t+=e;return t}function zy(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}$e.isNothing=Cp;$e.isObject=jy;$e.toArray=Oy;$e.repeat=By;$e.isNegativeZero=zy;$e.extend=My;function lu(e,n){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=n,this.message=(this.reason||"(unknown reason)")+(this.mark?" "+this.mark.toString():""),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}lu.prototype=Object.create(Error.prototype);lu.prototype.constructor=lu;lu.prototype.toString=function(n){var t=this.name+": ";return t+=this.reason||"(unknown reason)",!n&&this.mark&&(t+=" "+this.mark.toString()),t};var Cu=lu,Gc=$e;function pl(e,n,t,r,u){this.name=e,this.buffer=n,this.position=t,this.line=r,this.column=u}pl.prototype.getSnippet=function(n,t){var r,u,i,o,a;if(!this.buffer)return null;for(n=n||4,t=t||75,r="",u=this.position;u>0&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(u-1))===-1;)if(u-=1,this.position-u>t/2-1){r=" ... ",u+=5;break}for(i="",o=this.position;o<this.buffer.length&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(o))===-1;)if(o+=1,o-this.position>t/2-1){i=" ... ",o-=5;break}return a=this.buffer.slice(u,o),Gc.repeat(" ",n)+r+a+i+`
`+Gc.repeat(" ",n+this.position-u+r.length)+"^"};pl.prototype.toString=function(n){var t,r="";return this.name&&(r+='in "'+this.name+'" '),r+="at line "+(this.line+1)+", column "+(this.column+1),n||(t=this.getSnippet(),t&&(r+=`:
`+t)),r};var Hy=pl,Wc=Cu,Uy=["kind","resolve","construct","instanceOf","predicate","represent","defaultStyle","styleAliases"],$y=["scalar","sequence","mapping"];function qy(e){var n={};return e!==null&&Object.keys(e).forEach(function(t){e[t].forEach(function(r){n[String(r)]=t})}),n}function Gy(e,n){if(n=n||{},Object.keys(n).forEach(function(t){if(Uy.indexOf(t)===-1)throw new Wc('Unknown option "'+t+'" is met in definition of "'+e+'" YAML type.')}),this.tag=e,this.kind=n.kind||null,this.resolve=n.resolve||function(){return!0},this.construct=n.construct||function(t){return t},this.instanceOf=n.instanceOf||null,this.predicate=n.predicate||null,this.represent=n.represent||null,this.defaultStyle=n.defaultStyle||null,this.styleAliases=qy(n.styleAliases||null),$y.indexOf(this.kind)===-1)throw new Wc('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var ae=Gy,Vc=$e,yi=Cu,Wy=ae;function os(e,n,t){var r=[];return e.include.forEach(function(u){t=os(u,n,t)}),e[n].forEach(function(u){t.forEach(function(i,o){i.tag===u.tag&&i.kind===u.kind&&r.push(o)}),t.push(u)}),t.filter(function(u,i){return r.indexOf(i)===-1})}function Vy(){var e={scalar:{},sequence:{},mapping:{},fallback:{}},n,t;function r(u){e[u.kind][u.tag]=e.fallback[u.tag]=u}for(n=0,t=arguments.length;n<t;n+=1)arguments[n].forEach(r);return e}function Ut(e){this.include=e.include||[],this.implicit=e.implicit||[],this.explicit=e.explicit||[],this.implicit.forEach(function(n){if(n.loadKind&&n.loadKind!=="scalar")throw new yi("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.")}),this.compiledImplicit=os(this,"implicit",[]),this.compiledExplicit=os(this,"explicit",[]),this.compiledTypeMap=Vy(this.compiledImplicit,this.compiledExplicit)}Ut.DEFAULT=null;Ut.create=function(){var n,t;switch(arguments.length){case 1:n=Ut.DEFAULT,t=arguments[0];break;case 2:n=arguments[0],t=arguments[1];break;default:throw new yi("Wrong number of arguments for Schema.create function")}if(n=Vc.toArray(n),t=Vc.toArray(t),!n.every(function(r){return r instanceof Ut}))throw new yi("Specified list of super schemas (or a single Schema object) contains a non-Schema object.");if(!t.every(function(r){return r instanceof Wy}))throw new yi("Specified list of YAML types (or a single Type object) contains a non-Type object.");return new Ut({include:n,explicit:t})};var gr=Ut,Qy=ae,Yy=new Qy("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),Ky=ae,Jy=new Ky("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),Zy=ae,Xy=new Zy("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),eb=gr,hl=new eb({explicit:[Yy,Jy,Xy]}),nb=ae;function tb(e){if(e===null)return!0;var n=e.length;return n===1&&e==="~"||n===4&&(e==="null"||e==="Null"||e==="NULL")}function rb(){return null}function ub(e){return e===null}var ib=new nb("tag:yaml.org,2002:null",{kind:"scalar",resolve:tb,construct:rb,predicate:ub,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"}},defaultStyle:"lowercase"}),ob=ae;function ab(e){if(e===null)return!1;var n=e.length;return n===4&&(e==="true"||e==="True"||e==="TRUE")||n===5&&(e==="false"||e==="False"||e==="FALSE")}function sb(e){return e==="true"||e==="True"||e==="TRUE"}function lb(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var cb=new ob("tag:yaml.org,2002:bool",{kind:"scalar",resolve:ab,construct:sb,predicate:lb,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"}),db=$e,fb=ae;function pb(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function hb(e){return 48<=e&&e<=55}function mb(e){return 48<=e&&e<=57}function gb(e){if(e===null)return!1;var n=e.length,t=0,r=!1,u;if(!n)return!1;if(u=e[t],(u==="-"||u==="+")&&(u=e[++t]),u==="0"){if(t+1===n)return!0;if(u=e[++t],u==="b"){for(t++;t<n;t++)if(u=e[t],u!=="_"){if(u!=="0"&&u!=="1")return!1;r=!0}return r&&u!=="_"}if(u==="x"){for(t++;t<n;t++)if(u=e[t],u!=="_"){if(!pb(e.charCodeAt(t)))return!1;r=!0}return r&&u!=="_"}for(;t<n;t++)if(u=e[t],u!=="_"){if(!hb(e.charCodeAt(t)))return!1;r=!0}return r&&u!=="_"}if(u==="_")return!1;for(;t<n;t++)if(u=e[t],u!=="_"){if(u===":")break;if(!mb(e.charCodeAt(t)))return!1;r=!0}return!r||u==="_"?!1:u!==":"?!0:/^(:[0-5]?[0-9])+$/.test(e.slice(t))}function yb(e){var n=e,t=1,r,u,i=[];return n.indexOf("_")!==-1&&(n=n.replace(/_/g,"")),r=n[0],(r==="-"||r==="+")&&(r==="-"&&(t=-1),n=n.slice(1),r=n[0]),n==="0"?0:r==="0"?n[1]==="b"?t*parseInt(n.slice(2),2):n[1]==="x"?t*parseInt(n,16):t*parseInt(n,8):n.indexOf(":")!==-1?(n.split(":").forEach(function(o){i.unshift(parseInt(o,10))}),n=0,u=1,i.forEach(function(o){n+=o*u,u*=60}),t*n):t*parseInt(n,10)}function bb(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!db.isNegativeZero(e)}var xb=new fb("tag:yaml.org,2002:int",{kind:"scalar",resolve:gb,construct:yb,predicate:bb,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0"+e.toString(8):"-0"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Ep=$e,vb=ae,kb=new RegExp("^(?:[-+]?(?:0|[1-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function wb(e){return!(e===null||!kb.test(e)||e[e.length-1]==="_")}function _b(e){var n,t,r,u;return n=e.replace(/_/g,"").toLowerCase(),t=n[0]==="-"?-1:1,u=[],"+-".indexOf(n[0])>=0&&(n=n.slice(1)),n===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:n===".nan"?NaN:n.indexOf(":")>=0?(n.split(":").forEach(function(i){u.unshift(parseFloat(i,10))}),n=0,r=1,u.forEach(function(i){n+=i*r,r*=60}),t*n):t*parseFloat(n,10)}var Sb=/^[-+]?[0-9]+e/;function Cb(e,n){var t;if(isNaN(e))switch(n){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(n){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(n){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Ep.isNegativeZero(e))return"-0.0";return t=e.toString(10),Sb.test(t)?t.replace("e",".e"):t}function Eb(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||Ep.isNegativeZero(e))}var Ab=new vb("tag:yaml.org,2002:float",{kind:"scalar",resolve:wb,construct:_b,predicate:Eb,represent:Cb,defaultStyle:"lowercase"}),Db=gr,Ap=new Db({include:[hl],implicit:[ib,cb,xb,Ab]}),Fb=gr,Dp=new Fb({include:[Ap]}),Tb=ae,Fp=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Tp=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Ib(e){return e===null?!1:Fp.exec(e)!==null||Tp.exec(e)!==null}function Pb(e){var n,t,r,u,i,o,a,s=0,l=null,c,d,f;if(n=Fp.exec(e),n===null&&(n=Tp.exec(e)),n===null)throw new Error("Date resolve error");if(t=+n[1],r=+n[2]-1,u=+n[3],!n[4])return new Date(Date.UTC(t,r,u));if(i=+n[4],o=+n[5],a=+n[6],n[7]){for(s=n[7].slice(0,3);s.length<3;)s+="0";s=+s}return n[9]&&(c=+n[10],d=+(n[11]||0),l=(c*60+d)*6e4,n[9]==="-"&&(l=-l)),f=new Date(Date.UTC(t,r,u,i,o,a,s)),l&&f.setTime(f.getTime()-l),f}function Nb(e){return e.toISOString()}var Rb=new Tb("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Ib,construct:Pb,instanceOf:Date,represent:Nb}),Lb=ae;function jb(e){return e==="<<"||e===null}var Ob=new Lb("tag:yaml.org,2002:merge",{kind:"scalar",resolve:jb});function Ip(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ht;try{var Mb=Ip;ht=Mb("buffer").Buffer}catch{}var Bb=ae,ml=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function zb(e){if(e===null)return!1;var n,t,r=0,u=e.length,i=ml;for(t=0;t<u;t++)if(n=i.indexOf(e.charAt(t)),!(n>64)){if(n<0)return!1;r+=6}return r%8===0}function Hb(e){var n,t,r=e.replace(/[\r\n=]/g,""),u=r.length,i=ml,o=0,a=[];for(n=0;n<u;n++)n%4===0&&n&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|i.indexOf(r.charAt(n));return t=u%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),ht?ht.from?ht.from(a):new ht(a):a}function Ub(e){var n="",t=0,r,u,i=e.length,o=ml;for(r=0;r<i;r++)r%3===0&&r&&(n+=o[t>>18&63],n+=o[t>>12&63],n+=o[t>>6&63],n+=o[t&63]),t=(t<<8)+e[r];return u=i%3,u===0?(n+=o[t>>18&63],n+=o[t>>12&63],n+=o[t>>6&63],n+=o[t&63]):u===2?(n+=o[t>>10&63],n+=o[t>>4&63],n+=o[t<<2&63],n+=o[64]):u===1&&(n+=o[t>>2&63],n+=o[t<<4&63],n+=o[64],n+=o[64]),n}function $b(e){return ht&&ht.isBuffer(e)}var qb=new Bb("tag:yaml.org,2002:binary",{kind:"scalar",resolve:zb,construct:Hb,predicate:$b,represent:Ub}),Gb=ae,Wb=Object.prototype.hasOwnProperty,Vb=Object.prototype.toString;function Qb(e){if(e===null)return!0;var n=[],t,r,u,i,o,a=e;for(t=0,r=a.length;t<r;t+=1){if(u=a[t],o=!1,Vb.call(u)!=="[object Object]")return!1;for(i in u)if(Wb.call(u,i))if(!o)o=!0;else return!1;if(!o)return!1;if(n.indexOf(i)===-1)n.push(i);else return!1}return!0}function Yb(e){return e!==null?e:[]}var Kb=new Gb("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Qb,construct:Yb}),Jb=ae,Zb=Object.prototype.toString;function Xb(e){if(e===null)return!0;var n,t,r,u,i,o=e;for(i=new Array(o.length),n=0,t=o.length;n<t;n+=1){if(r=o[n],Zb.call(r)!=="[object Object]"||(u=Object.keys(r),u.length!==1))return!1;i[n]=[u[0],r[u[0]]]}return!0}function ex(e){if(e===null)return[];var n,t,r,u,i,o=e;for(i=new Array(o.length),n=0,t=o.length;n<t;n+=1)r=o[n],u=Object.keys(r),i[n]=[u[0],r[u[0]]];return i}var nx=new Jb("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:Xb,construct:ex}),tx=ae,rx=Object.prototype.hasOwnProperty;function ux(e){if(e===null)return!0;var n,t=e;for(n in t)if(rx.call(t,n)&&t[n]!==null)return!1;return!0}function ix(e){return e!==null?e:{}}var ox=new tx("tag:yaml.org,2002:set",{kind:"mapping",resolve:ux,construct:ix}),ax=gr,Eu=new ax({include:[Dp],implicit:[Rb,Ob],explicit:[qb,Kb,nx,ox]}),sx=ae;function lx(){return!0}function cx(){}function dx(){return""}function fx(e){return typeof e>"u"}var px=new sx("tag:yaml.org,2002:js/undefined",{kind:"scalar",resolve:lx,construct:cx,predicate:fx,represent:dx}),hx=ae;function mx(e){if(e===null||e.length===0)return!1;var n=e,t=/\/([gim]*)$/.exec(e),r="";return!(n[0]==="/"&&(t&&(r=t[1]),r.length>3||n[n.length-r.length-1]!=="/"))}function gx(e){var n=e,t=/\/([gim]*)$/.exec(e),r="";return n[0]==="/"&&(t&&(r=t[1]),n=n.slice(1,n.length-r.length-1)),new RegExp(n,r)}function yx(e){var n="/"+e.source+"/";return e.global&&(n+="g"),e.multiline&&(n+="m"),e.ignoreCase&&(n+="i"),n}function bx(e){return Object.prototype.toString.call(e)==="[object RegExp]"}var xx=new hx("tag:yaml.org,2002:js/regexp",{kind:"scalar",resolve:mx,construct:gx,predicate:bx,represent:yx}),Gi;try{var vx=Ip;Gi=vx("esprima")}catch{typeof window<"u"&&(Gi=window.esprima)}var kx=ae;function wx(e){if(e===null)return!1;try{var n="("+e+")",t=Gi.parse(n,{range:!0});return!(t.type!=="Program"||t.body.length!==1||t.body[0].type!=="ExpressionStatement"||t.body[0].expression.type!=="ArrowFunctionExpression"&&t.body[0].expression.type!=="FunctionExpression")}catch{return!1}}function _x(e){var n="("+e+")",t=Gi.parse(n,{range:!0}),r=[],u;if(t.type!=="Program"||t.body.length!==1||t.body[0].type!=="ExpressionStatement"||t.body[0].expression.type!=="ArrowFunctionExpression"&&t.body[0].expression.type!=="FunctionExpression")throw new Error("Failed to resolve function");return t.body[0].expression.params.forEach(function(i){r.push(i.name)}),u=t.body[0].expression.body.range,t.body[0].expression.body.type==="BlockStatement"?new Function(r,n.slice(u[0]+1,u[1]-1)):new Function(r,"return "+n.slice(u[0],u[1]))}function Sx(e){return e.toString()}function Cx(e){return Object.prototype.toString.call(e)==="[object Function]"}var Ex=new kx("tag:yaml.org,2002:js/function",{kind:"scalar",resolve:wx,construct:_x,predicate:Cx,represent:Sx}),Qc=gr,yo=Qc.DEFAULT=new Qc({include:[Eu],explicit:[px,xx,Ex]}),vn=$e,Pp=Cu,Ax=Hy,Np=Eu,Dx=yo,et=Object.prototype.hasOwnProperty,Wi=1,Rp=2,Lp=3,Vi=4,ta=1,Fx=2,Yc=3,Tx=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,Ix=/[\x85\u2028\u2029]/,Px=/[,\[\]\{\}]/,jp=/^(?:!|!!|![a-z\-]+!)$/i,Op=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Kc(e){return Object.prototype.toString.call(e)}function sn(e){return e===10||e===13}function yt(e){return e===9||e===32}function _e(e){return e===9||e===32||e===10||e===13}function $t(e){return e===44||e===91||e===93||e===123||e===125}function Nx(e){var n;return 48<=e&&e<=57?e-48:(n=e|32,97<=n&&n<=102?n-97+10:-1)}function Rx(e){return e===120?2:e===117?4:e===85?8:0}function Lx(e){return 48<=e&&e<=57?e-48:-1}function Jc(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"":e===95?" ":e===76?"\u2028":e===80?"\u2029":""}function jx(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}var Mp=new Array(256),Bp=new Array(256);for(var Dt=0;Dt<256;Dt++)Mp[Dt]=Jc(Dt)?1:0,Bp[Dt]=Jc(Dt);function Ox(e,n){this.input=e,this.filename=n.filename||null,this.schema=n.schema||Dx,this.onWarning=n.onWarning||null,this.legacy=n.legacy||!1,this.json=n.json||!1,this.listener=n.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.documents=[]}function zp(e,n){return new Pp(n,new Ax(e.filename,e.input,e.position,e.line,e.position-e.lineStart))}function T(e,n){throw zp(e,n)}function Qi(e,n){e.onWarning&&e.onWarning.call(null,zp(e,n))}var Zc={YAML:function(n,t,r){var u,i,o;n.version!==null&&T(n,"duplication of %YAML directive"),r.length!==1&&T(n,"YAML directive accepts exactly one argument"),u=/^([0-9]+)\.([0-9]+)$/.exec(r[0]),u===null&&T(n,"ill-formed argument of the YAML directive"),i=parseInt(u[1],10),o=parseInt(u[2],10),i!==1&&T(n,"unacceptable YAML version of the document"),n.version=r[0],n.checkLineBreaks=o<2,o!==1&&o!==2&&Qi(n,"unsupported YAML version of the document")},TAG:function(n,t,r){var u,i;r.length!==2&&T(n,"TAG directive accepts exactly two arguments"),u=r[0],i=r[1],jp.test(u)||T(n,"ill-formed tag handle (first argument) of the TAG directive"),et.call(n.tagMap,u)&&T(n,'there is a previously declared suffix for "'+u+'" tag handle'),Op.test(i)||T(n,"ill-formed tag prefix (second argument) of the TAG directive"),n.tagMap[u]=i}};function Kn(e,n,t,r){var u,i,o,a;if(n<t){if(a=e.input.slice(n,t),r)for(u=0,i=a.length;u<i;u+=1)o=a.charCodeAt(u),o===9||32<=o&&o<=1114111||T(e,"expected valid JSON character");else Tx.test(a)&&T(e,"the stream contains non-printable characters");e.result+=a}}function Xc(e,n,t,r){var u,i,o,a;for(vn.isObject(t)||T(e,"cannot merge mappings; the provided source object is unacceptable"),u=Object.keys(t),o=0,a=u.length;o<a;o+=1)i=u[o],et.call(n,i)||(n[i]=t[i],r[i]=!0)}function qt(e,n,t,r,u,i,o,a){var s,l;if(Array.isArray(u))for(u=Array.prototype.slice.call(u),s=0,l=u.length;s<l;s+=1)Array.isArray(u[s])&&T(e,"nested arrays are not supported inside keys"),typeof u=="object"&&Kc(u[s])==="[object Object]"&&(u[s]="[object Object]");if(typeof u=="object"&&Kc(u)==="[object Object]"&&(u="[object Object]"),u=String(u),n===null&&(n={}),r==="tag:yaml.org,2002:merge")if(Array.isArray(i))for(s=0,l=i.length;s<l;s+=1)Xc(e,n,i[s],t);else Xc(e,n,i,t);else!e.json&&!et.call(t,u)&&et.call(n,u)&&(e.line=o||e.line,e.position=a||e.position,T(e,"duplicated mapping key")),n[u]=i,delete t[u];return n}function gl(e){var n;n=e.input.charCodeAt(e.position),n===10?e.position++:n===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):T(e,"a line break is expected"),e.line+=1,e.lineStart=e.position}function Z(e,n,t){for(var r=0,u=e.input.charCodeAt(e.position);u!==0;){for(;yt(u);)u=e.input.charCodeAt(++e.position);if(n&&u===35)do u=e.input.charCodeAt(++e.position);while(u!==10&&u!==13&&u!==0);if(sn(u))for(gl(e),u=e.input.charCodeAt(e.position),r++,e.lineIndent=0;u===32;)e.lineIndent++,u=e.input.charCodeAt(++e.position);else break}return t!==-1&&r!==0&&e.lineIndent<t&&Qi(e,"deficient indentation"),r}function bo(e){var n=e.position,t;return t=e.input.charCodeAt(n),!!((t===45||t===46)&&t===e.input.charCodeAt(n+1)&&t===e.input.charCodeAt(n+2)&&(n+=3,t=e.input.charCodeAt(n),t===0||_e(t)))}function yl(e,n){n===1?e.result+=" ":n>1&&(e.result+=vn.repeat(`
`,n-1))}function Mx(e,n,t){var r,u,i,o,a,s,l,c,d=e.kind,f=e.result,m;if(m=e.input.charCodeAt(e.position),_e(m)||$t(m)||m===35||m===38||m===42||m===33||m===124||m===62||m===39||m===34||m===37||m===64||m===96||(m===63||m===45)&&(u=e.input.charCodeAt(e.position+1),_e(u)||t&&$t(u)))return!1;for(e.kind="scalar",e.result="",i=o=e.position,a=!1;m!==0;){if(m===58){if(u=e.input.charCodeAt(e.position+1),_e(u)||t&&$t(u))break}else if(m===35){if(r=e.input.charCodeAt(e.position-1),_e(r))break}else{if(e.position===e.lineStart&&bo(e)||t&&$t(m))break;if(sn(m))if(s=e.line,l=e.lineStart,c=e.lineIndent,Z(e,!1,-1),e.lineIndent>=n){a=!0,m=e.input.charCodeAt(e.position);continue}else{e.position=o,e.line=s,e.lineStart=l,e.lineIndent=c;break}}a&&(Kn(e,i,o,!1),yl(e,e.line-s),i=o=e.position,a=!1),yt(m)||(o=e.position+1),m=e.input.charCodeAt(++e.position)}return Kn(e,i,o,!1),e.result?!0:(e.kind=d,e.result=f,!1)}function Bx(e,n){var t,r,u;if(t=e.input.charCodeAt(e.position),t!==39)return!1;for(e.kind="scalar",e.result="",e.position++,r=u=e.position;(t=e.input.charCodeAt(e.position))!==0;)if(t===39)if(Kn(e,r,e.position,!0),t=e.input.charCodeAt(++e.position),t===39)r=e.position,e.position++,u=e.position;else return!0;else sn(t)?(Kn(e,r,u,!0),yl(e,Z(e,!1,n)),r=u=e.position):e.position===e.lineStart&&bo(e)?T(e,"unexpected end of the document within a single quoted scalar"):(e.position++,u=e.position);T(e,"unexpected end of the stream within a single quoted scalar")}function zx(e,n){var t,r,u,i,o,a;if(a=e.input.charCodeAt(e.position),a!==34)return!1;for(e.kind="scalar",e.result="",e.position++,t=r=e.position;(a=e.input.charCodeAt(e.position))!==0;){if(a===34)return Kn(e,t,e.position,!0),e.position++,!0;if(a===92){if(Kn(e,t,e.position,!0),a=e.input.charCodeAt(++e.position),sn(a))Z(e,!1,n);else if(a<256&&Mp[a])e.result+=Bp[a],e.position++;else if((o=Rx(a))>0){for(u=o,i=0;u>0;u--)a=e.input.charCodeAt(++e.position),(o=Nx(a))>=0?i=(i<<4)+o:T(e,"expected hexadecimal character");e.result+=jx(i),e.position++}else T(e,"unknown escape sequence");t=r=e.position}else sn(a)?(Kn(e,t,r,!0),yl(e,Z(e,!1,n)),t=r=e.position):e.position===e.lineStart&&bo(e)?T(e,"unexpected end of the document within a double quoted scalar"):(e.position++,r=e.position)}T(e,"unexpected end of the stream within a double quoted scalar")}function Hx(e,n){var t=!0,r,u=e.tag,i,o=e.anchor,a,s,l,c,d,f={},m,p,x,v;if(v=e.input.charCodeAt(e.position),v===91)s=93,d=!1,i=[];else if(v===123)s=125,d=!0,i={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=i),v=e.input.charCodeAt(++e.position);v!==0;){if(Z(e,!0,n),v=e.input.charCodeAt(e.position),v===s)return e.position++,e.tag=u,e.anchor=o,e.kind=d?"mapping":"sequence",e.result=i,!0;t||T(e,"missed comma between flow collection entries"),p=m=x=null,l=c=!1,v===63&&(a=e.input.charCodeAt(e.position+1),_e(a)&&(l=c=!0,e.position++,Z(e,!0,n))),r=e.line,ar(e,n,Wi,!1,!0),p=e.tag,m=e.result,Z(e,!0,n),v=e.input.charCodeAt(e.position),(c||e.line===r)&&v===58&&(l=!0,v=e.input.charCodeAt(++e.position),Z(e,!0,n),ar(e,n,Wi,!1,!0),x=e.result),d?qt(e,i,f,p,m,x):l?i.push(qt(e,null,f,p,m,x)):i.push(m),Z(e,!0,n),v=e.input.charCodeAt(e.position),v===44?(t=!0,v=e.input.charCodeAt(++e.position)):t=!1}T(e,"unexpected end of the stream within a flow collection")}function Ux(e,n){var t,r,u=ta,i=!1,o=!1,a=n,s=0,l=!1,c,d;if(d=e.input.charCodeAt(e.position),d===124)r=!1;else if(d===62)r=!0;else return!1;for(e.kind="scalar",e.result="";d!==0;)if(d=e.input.charCodeAt(++e.position),d===43||d===45)ta===u?u=d===43?Yc:Fx:T(e,"repeat of a chomping mode identifier");else if((c=Lx(d))>=0)c===0?T(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?T(e,"repeat of an indentation width identifier"):(a=n+c-1,o=!0);else break;if(yt(d)){do d=e.input.charCodeAt(++e.position);while(yt(d));if(d===35)do d=e.input.charCodeAt(++e.position);while(!sn(d)&&d!==0)}for(;d!==0;){for(gl(e),e.lineIndent=0,d=e.input.charCodeAt(e.position);(!o||e.lineIndent<a)&&d===32;)e.lineIndent++,d=e.input.charCodeAt(++e.position);if(!o&&e.lineIndent>a&&(a=e.lineIndent),sn(d)){s++;continue}if(e.lineIndent<a){u===Yc?e.result+=vn.repeat(`
`,i?1+s:s):u===ta&&i&&(e.result+=`
`);break}for(r?yt(d)?(l=!0,e.result+=vn.repeat(`
`,i?1+s:s)):l?(l=!1,e.result+=vn.repeat(`
`,s+1)):s===0?i&&(e.result+=" "):e.result+=vn.repeat(`
`,s):e.result+=vn.repeat(`
`,i?1+s:s),i=!0,o=!0,s=0,t=e.position;!sn(d)&&d!==0;)d=e.input.charCodeAt(++e.position);Kn(e,t,e.position,!1)}return!0}function ed(e,n){var t,r=e.tag,u=e.anchor,i=[],o,a=!1,s;for(e.anchor!==null&&(e.anchorMap[e.anchor]=i),s=e.input.charCodeAt(e.position);s!==0&&!(s!==45||(o=e.input.charCodeAt(e.position+1),!_e(o)));){if(a=!0,e.position++,Z(e,!0,-1)&&e.lineIndent<=n){i.push(null),s=e.input.charCodeAt(e.position);continue}if(t=e.line,ar(e,n,Lp,!1,!0),i.push(e.result),Z(e,!0,-1),s=e.input.charCodeAt(e.position),(e.line===t||e.lineIndent>n)&&s!==0)T(e,"bad indentation of a sequence entry");else if(e.lineIndent<n)break}return a?(e.tag=r,e.anchor=u,e.kind="sequence",e.result=i,!0):!1}function $x(e,n,t){var r,u,i,o,a=e.tag,s=e.anchor,l={},c={},d=null,f=null,m=null,p=!1,x=!1,v;for(e.anchor!==null&&(e.anchorMap[e.anchor]=l),v=e.input.charCodeAt(e.position);v!==0;){if(r=e.input.charCodeAt(e.position+1),i=e.line,o=e.position,(v===63||v===58)&&_e(r))v===63?(p&&(qt(e,l,c,d,f,null),d=f=m=null),x=!0,p=!0,u=!0):p?(p=!1,u=!0):T(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,v=r;else if(ar(e,t,Rp,!1,!0))if(e.line===i){for(v=e.input.charCodeAt(e.position);yt(v);)v=e.input.charCodeAt(++e.position);if(v===58)v=e.input.charCodeAt(++e.position),_e(v)||T(e,"a whitespace character is expected after the key-value separator within a block mapping"),p&&(qt(e,l,c,d,f,null),d=f=m=null),x=!0,p=!1,u=!1,d=e.tag,f=e.result;else if(x)T(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=a,e.anchor=s,!0}else if(x)T(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=a,e.anchor=s,!0;else break;if((e.line===i||e.lineIndent>n)&&(ar(e,n,Vi,!0,u)&&(p?f=e.result:m=e.result),p||(qt(e,l,c,d,f,m,i,o),d=f=m=null),Z(e,!0,-1),v=e.input.charCodeAt(e.position)),e.lineIndent>n&&v!==0)T(e,"bad indentation of a mapping entry");else if(e.lineIndent<n)break}return p&&qt(e,l,c,d,f,null),x&&(e.tag=a,e.anchor=s,e.kind="mapping",e.result=l),x}function qx(e){var n,t=!1,r=!1,u,i,o;if(o=e.input.charCodeAt(e.position),o!==33)return!1;if(e.tag!==null&&T(e,"duplication of a tag property"),o=e.input.charCodeAt(++e.position),o===60?(t=!0,o=e.input.charCodeAt(++e.position)):o===33?(r=!0,u="!!",o=e.input.charCodeAt(++e.position)):u="!",n=e.position,t){do o=e.input.charCodeAt(++e.position);while(o!==0&&o!==62);e.position<e.length?(i=e.input.slice(n,e.position),o=e.input.charCodeAt(++e.position)):T(e,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!_e(o);)o===33&&(r?T(e,"tag suffix cannot contain exclamation marks"):(u=e.input.slice(n-1,e.position+1),jp.test(u)||T(e,"named tag handle cannot contain such characters"),r=!0,n=e.position+1)),o=e.input.charCodeAt(++e.position);i=e.input.slice(n,e.position),Px.test(i)&&T(e,"tag suffix cannot contain flow indicator characters")}return i&&!Op.test(i)&&T(e,"tag name cannot contain such characters: "+i),t?e.tag=i:et.call(e.tagMap,u)?e.tag=e.tagMap[u]+i:u==="!"?e.tag="!"+i:u==="!!"?e.tag="tag:yaml.org,2002:"+i:T(e,'undeclared tag handle "'+u+'"'),!0}function Gx(e){var n,t;if(t=e.input.charCodeAt(e.position),t!==38)return!1;for(e.anchor!==null&&T(e,"duplication of an anchor property"),t=e.input.charCodeAt(++e.position),n=e.position;t!==0&&!_e(t)&&!$t(t);)t=e.input.charCodeAt(++e.position);return e.position===n&&T(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(n,e.position),!0}function Wx(e){var n,t,r;if(r=e.input.charCodeAt(e.position),r!==42)return!1;for(r=e.input.charCodeAt(++e.position),n=e.position;r!==0&&!_e(r)&&!$t(r);)r=e.input.charCodeAt(++e.position);return e.position===n&&T(e,"name of an alias node must contain at least one character"),t=e.input.slice(n,e.position),et.call(e.anchorMap,t)||T(e,'unidentified alias "'+t+'"'),e.result=e.anchorMap[t],Z(e,!0,-1),!0}function ar(e,n,t,r,u){var i,o,a,s=1,l=!1,c=!1,d,f,m,p,x;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,i=o=a=Vi===t||Lp===t,r&&Z(e,!0,-1)&&(l=!0,e.lineIndent>n?s=1:e.lineIndent===n?s=0:e.lineIndent<n&&(s=-1)),s===1)for(;qx(e)||Gx(e);)Z(e,!0,-1)?(l=!0,a=i,e.lineIndent>n?s=1:e.lineIndent===n?s=0:e.lineIndent<n&&(s=-1)):a=!1;if(a&&(a=l||u),(s===1||Vi===t)&&(Wi===t||Rp===t?p=n:p=n+1,x=e.position-e.lineStart,s===1?a&&(ed(e,x)||$x(e,x,p))||Hx(e,p)?c=!0:(o&&Ux(e,p)||Bx(e,p)||zx(e,p)?c=!0:Wx(e)?(c=!0,(e.tag!==null||e.anchor!==null)&&T(e,"alias node should not have any properties")):Mx(e,p,Wi===t)&&(c=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):s===0&&(c=a&&ed(e,x))),e.tag!==null&&e.tag!=="!")if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&T(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),d=0,f=e.implicitTypes.length;d<f;d+=1)if(m=e.implicitTypes[d],m.resolve(e.result)){e.result=m.construct(e.result),e.tag=m.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else et.call(e.typeMap[e.kind||"fallback"],e.tag)?(m=e.typeMap[e.kind||"fallback"][e.tag],e.result!==null&&m.kind!==e.kind&&T(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+m.kind+'", not "'+e.kind+'"'),m.resolve(e.result)?(e.result=m.construct(e.result),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):T(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")):T(e,"unknown tag !<"+e.tag+">");return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||c}function Vx(e){var n=e.position,t,r,u,i=!1,o;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap={},e.anchorMap={};(o=e.input.charCodeAt(e.position))!==0&&(Z(e,!0,-1),o=e.input.charCodeAt(e.position),!(e.lineIndent>0||o!==37));){for(i=!0,o=e.input.charCodeAt(++e.position),t=e.position;o!==0&&!_e(o);)o=e.input.charCodeAt(++e.position);for(r=e.input.slice(t,e.position),u=[],r.length<1&&T(e,"directive name must not be less than one character in length");o!==0;){for(;yt(o);)o=e.input.charCodeAt(++e.position);if(o===35){do o=e.input.charCodeAt(++e.position);while(o!==0&&!sn(o));break}if(sn(o))break;for(t=e.position;o!==0&&!_e(o);)o=e.input.charCodeAt(++e.position);u.push(e.input.slice(t,e.position))}o!==0&&gl(e),et.call(Zc,r)?Zc[r](e,r,u):Qi(e,'unknown document directive "'+r+'"')}if(Z(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,Z(e,!0,-1)):i&&T(e,"directives end mark is expected"),ar(e,e.lineIndent-1,Vi,!1,!0),Z(e,!0,-1),e.checkLineBreaks&&Ix.test(e.input.slice(n,e.position))&&Qi(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&bo(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,Z(e,!0,-1));return}if(e.position<e.length-1)T(e,"end of the stream or a document separator is expected");else return}function Hp(e,n){e=String(e),n=n||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var t=new Ox(e,n),r=e.indexOf("\0");for(r!==-1&&(t.position=r,T(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)Vx(t);return t.documents}function Up(e,n,t){n!==null&&typeof n=="object"&&typeof t>"u"&&(t=n,n=null);var r=Hp(e,t);if(typeof n!="function")return r;for(var u=0,i=r.length;u<i;u+=1)n(r[u])}function $p(e,n){var t=Hp(e,n);if(t.length!==0){if(t.length===1)return t[0];throw new Pp("expected a single document in the stream, but found more")}}function Qx(e,n,t){return typeof n=="object"&&n!==null&&typeof t>"u"&&(t=n,n=null),Up(e,n,vn.extend({schema:Np},t))}function Yx(e,n){return $p(e,vn.extend({schema:Np},n))}Su.loadAll=Up;Su.load=$p;Su.safeLoadAll=Qx;Su.safeLoad=Yx;var bl={},Au=$e,Du=Cu,Kx=yo,Jx=Eu,qp=Object.prototype.toString,Gp=Object.prototype.hasOwnProperty,Zx=9,cu=10,Xx=13,e3=32,n3=33,t3=34,Wp=35,r3=37,u3=38,i3=39,o3=42,Vp=44,a3=45,Qp=58,s3=61,l3=62,c3=63,d3=64,Yp=91,Kp=93,f3=96,Jp=123,p3=124,Zp=125,me={};me[0]="\\0";me[7]="\\a";me[8]="\\b";me[9]="\\t";me[10]="\\n";me[11]="\\v";me[12]="\\f";me[13]="\\r";me[27]="\\e";me[34]='\\"';me[92]="\\\\";me[133]="\\N";me[160]="\\_";me[8232]="\\L";me[8233]="\\P";var h3=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"];function m3(e,n){var t,r,u,i,o,a,s;if(n===null)return{};for(t={},r=Object.keys(n),u=0,i=r.length;u<i;u+=1)o=r[u],a=String(n[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),s=e.compiledTypeMap.fallback[o],s&&Gp.call(s.styleAliases,a)&&(a=s.styleAliases[a]),t[o]=a;return t}function nd(e){var n,t,r;if(n=e.toString(16).toUpperCase(),e<=255)t="x",r=2;else if(e<=65535)t="u",r=4;else if(e<=4294967295)t="U",r=8;else throw new Du("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Au.repeat("0",r-n.length)+n}function g3(e){this.schema=e.schema||Kx,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=Au.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=m3(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function td(e,n){for(var t=Au.repeat(" ",n),r=0,u=-1,i="",o,a=e.length;r<a;)u=e.indexOf(`
`,r),u===-1?(o=e.slice(r),r=a):(o=e.slice(r,u+1),r=u+1),o.length&&o!==`
`&&(i+=t),i+=o;return i}function as(e,n){return`
`+Au.repeat(" ",e.indent*n)}function y3(e,n){var t,r,u;for(t=0,r=e.implicitTypes.length;t<r;t+=1)if(u=e.implicitTypes[t],u.resolve(n))return!0;return!1}function xl(e){return e===e3||e===Zx}function sr(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==65279||65536<=e&&e<=1114111}function b3(e){return sr(e)&&!xl(e)&&e!==65279&&e!==Xx&&e!==cu}function rd(e,n){return sr(e)&&e!==65279&&e!==Vp&&e!==Yp&&e!==Kp&&e!==Jp&&e!==Zp&&e!==Qp&&(e!==Wp||n&&b3(n))}function x3(e){return sr(e)&&e!==65279&&!xl(e)&&e!==a3&&e!==c3&&e!==Qp&&e!==Vp&&e!==Yp&&e!==Kp&&e!==Jp&&e!==Zp&&e!==Wp&&e!==u3&&e!==o3&&e!==n3&&e!==p3&&e!==s3&&e!==l3&&e!==i3&&e!==t3&&e!==r3&&e!==d3&&e!==f3}function Xp(e){var n=/^\n* /;return n.test(e)}var eh=1,nh=2,th=3,rh=4,bi=5;function v3(e,n,t,r,u){var i,o,a,s=!1,l=!1,c=r!==-1,d=-1,f=x3(e.charCodeAt(0))&&!xl(e.charCodeAt(e.length-1));if(n)for(i=0;i<e.length;i++){if(o=e.charCodeAt(i),!sr(o))return bi;a=i>0?e.charCodeAt(i-1):null,f=f&&rd(o,a)}else{for(i=0;i<e.length;i++){if(o=e.charCodeAt(i),o===cu)s=!0,c&&(l=l||i-d-1>r&&e[d+1]!==" ",d=i);else if(!sr(o))return bi;a=i>0?e.charCodeAt(i-1):null,f=f&&rd(o,a)}l=l||c&&i-d-1>r&&e[d+1]!==" "}return!s&&!l?f&&!u(e)?eh:nh:t>9&&Xp(e)?bi:l?rh:th}function k3(e,n,t,r){e.dump=function(){if(n.length===0)return"''";if(!e.noCompatMode&&h3.indexOf(n)!==-1)return"'"+n+"'";var u=e.indent*Math.max(1,t),i=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-u),o=r||e.flowLevel>-1&&t>=e.flowLevel;function a(s){return y3(e,s)}switch(v3(n,o,e.indent,i,a)){case eh:return n;case nh:return"'"+n.replace(/'/g,"''")+"'";case th:return"|"+ud(n,e.indent)+id(td(n,u));case rh:return">"+ud(n,e.indent)+id(td(w3(n,i),u));case bi:return'"'+_3(n)+'"';default:throw new Du("impossible error: invalid scalar style")}}()}function ud(e,n){var t=Xp(e)?String(n):"",r=e[e.length-1]===`
`,u=r&&(e[e.length-2]===`
`||e===`
`),i=u?"+":r?"":"-";return t+i+`
`}function id(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function w3(e,n){for(var t=/(\n+)([^\n]*)/g,r=function(){var l=e.indexOf(`
`);return l=l!==-1?l:e.length,t.lastIndex=l,od(e.slice(0,l),n)}(),u=e[0]===`
`||e[0]===" ",i,o;o=t.exec(e);){var a=o[1],s=o[2];i=s[0]===" ",r+=a+(!u&&!i&&s!==""?`
`:"")+od(s,n),u=i}return r}function od(e,n){if(e===""||e[0]===" ")return e;for(var t=/ [^ ]/g,r,u=0,i,o=0,a=0,s="";r=t.exec(e);)a=r.index,a-u>n&&(i=o>u?o:a,s+=`
`+e.slice(u,i),u=i+1),o=a;return s+=`
`,e.length-u>n&&o>u?s+=e.slice(u,o)+`
`+e.slice(o+1):s+=e.slice(u),s.slice(1)}function _3(e){for(var n="",t,r,u,i=0;i<e.length;i++){if(t=e.charCodeAt(i),t>=55296&&t<=56319&&(r=e.charCodeAt(i+1),r>=56320&&r<=57343)){n+=nd((t-55296)*1024+r-56320+65536),i++;continue}u=me[t],n+=!u&&sr(t)?e[i]:u||nd(t)}return n}function S3(e,n,t){var r="",u=e.tag,i,o;for(i=0,o=t.length;i<o;i+=1)_t(e,n,t[i],!1,!1)&&(i!==0&&(r+=","+(e.condenseFlow?"":" ")),r+=e.dump);e.tag=u,e.dump="["+r+"]"}function C3(e,n,t,r){var u="",i=e.tag,o,a;for(o=0,a=t.length;o<a;o+=1)_t(e,n+1,t[o],!0,!0)&&((!r||o!==0)&&(u+=as(e,n)),e.dump&&cu===e.dump.charCodeAt(0)?u+="-":u+="- ",u+=e.dump);e.tag=i,e.dump=u||"[]"}function E3(e,n,t){var r="",u=e.tag,i=Object.keys(t),o,a,s,l,c;for(o=0,a=i.length;o<a;o+=1)c="",o!==0&&(c+=", "),e.condenseFlow&&(c+='"'),s=i[o],l=t[s],_t(e,n,s,!1,!1)&&(e.dump.length>1024&&(c+="? "),c+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),_t(e,n,l,!1,!1)&&(c+=e.dump,r+=c));e.tag=u,e.dump="{"+r+"}"}function A3(e,n,t,r){var u="",i=e.tag,o=Object.keys(t),a,s,l,c,d,f;if(e.sortKeys===!0)o.sort();else if(typeof e.sortKeys=="function")o.sort(e.sortKeys);else if(e.sortKeys)throw new Du("sortKeys must be a boolean or a function");for(a=0,s=o.length;a<s;a+=1)f="",(!r||a!==0)&&(f+=as(e,n)),l=o[a],c=t[l],_t(e,n+1,l,!0,!0,!0)&&(d=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,d&&(e.dump&&cu===e.dump.charCodeAt(0)?f+="?":f+="? "),f+=e.dump,d&&(f+=as(e,n)),_t(e,n+1,c,!0,d)&&(e.dump&&cu===e.dump.charCodeAt(0)?f+=":":f+=": ",f+=e.dump,u+=f));e.tag=i,e.dump=u||"{}"}function ad(e,n,t){var r,u,i,o,a,s;for(u=t?e.explicitTypes:e.implicitTypes,i=0,o=u.length;i<o;i+=1)if(a=u[i],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof n=="object"&&n instanceof a.instanceOf)&&(!a.predicate||a.predicate(n))){if(e.tag=t?a.tag:"?",a.represent){if(s=e.styleMap[a.tag]||a.defaultStyle,qp.call(a.represent)==="[object Function]")r=a.represent(n,s);else if(Gp.call(a.represent,s))r=a.represent[s](n,s);else throw new Du("!<"+a.tag+'> tag resolver accepts not "'+s+'" style');e.dump=r}return!0}return!1}function _t(e,n,t,r,u,i){e.tag=null,e.dump=t,ad(e,t,!1)||ad(e,t,!0);var o=qp.call(e.dump);r&&(r=e.flowLevel<0||e.flowLevel>n);var a=o==="[object Object]"||o==="[object Array]",s,l;if(a&&(s=e.duplicates.indexOf(t),l=s!==-1),(e.tag!==null&&e.tag!=="?"||l||e.indent!==2&&n>0)&&(u=!1),l&&e.usedDuplicates[s])e.dump="*ref_"+s;else{if(a&&l&&!e.usedDuplicates[s]&&(e.usedDuplicates[s]=!0),o==="[object Object]")r&&Object.keys(e.dump).length!==0?(A3(e,n,e.dump,u),l&&(e.dump="&ref_"+s+e.dump)):(E3(e,n,e.dump),l&&(e.dump="&ref_"+s+" "+e.dump));else if(o==="[object Array]"){var c=e.noArrayIndent&&n>0?n-1:n;r&&e.dump.length!==0?(C3(e,c,e.dump,u),l&&(e.dump="&ref_"+s+e.dump)):(S3(e,c,e.dump),l&&(e.dump="&ref_"+s+" "+e.dump))}else if(o==="[object String]")e.tag!=="?"&&k3(e,e.dump,n,i);else{if(e.skipInvalid)return!1;throw new Du("unacceptable kind of an object to dump "+o)}e.tag!==null&&e.tag!=="?"&&(e.dump="!<"+e.tag+"> "+e.dump)}return!0}function D3(e,n){var t=[],r=[],u,i;for(ss(e,t,r),u=0,i=r.length;u<i;u+=1)n.duplicates.push(t[r[u]]);n.usedDuplicates=new Array(i)}function ss(e,n,t){var r,u,i;if(e!==null&&typeof e=="object")if(u=n.indexOf(e),u!==-1)t.indexOf(u)===-1&&t.push(u);else if(n.push(e),Array.isArray(e))for(u=0,i=e.length;u<i;u+=1)ss(e[u],n,t);else for(r=Object.keys(e),u=0,i=r.length;u<i;u+=1)ss(e[r[u]],n,t)}function uh(e,n){n=n||{};var t=new g3(n);return t.noRefs||D3(e,t),_t(t,0,e,!0,!0)?t.dump+`
`:""}function F3(e,n){return uh(e,Au.extend({schema:Jx},n))}bl.dump=uh;bl.safeDump=F3;var xo=Su,ih=bl;function vo(e){return function(){throw new Error("Function "+e+" is deprecated and cannot be used.")}}Q.Type=ae;Q.Schema=gr;Q.FAILSAFE_SCHEMA=hl;Q.JSON_SCHEMA=Ap;Q.CORE_SCHEMA=Dp;Q.DEFAULT_SAFE_SCHEMA=Eu;Q.DEFAULT_FULL_SCHEMA=yo;Q.load=xo.load;Q.loadAll=xo.loadAll;Q.safeLoad=xo.safeLoad;Q.safeLoadAll=xo.safeLoadAll;Q.dump=ih.dump;Q.safeDump=ih.safeDump;Q.YAMLException=Cu;Q.MINIMAL_SCHEMA=hl;Q.SAFE_SCHEMA=Eu;Q.DEFAULT_SCHEMA=yo;Q.scan=vo("scan");Q.parse=vo("parse");Q.compose=vo("compose");Q.addConstructor=vo("addConstructor");var T3=Q,I3=T3,sd=I3,P3="\\ufeff?",N3=typeof process<"u"?process.platform:"",R3="^("+P3+"(= yaml =|---)$([\\s\\S]*?)^(?:\\2|\\.\\.\\.)\\s*$"+(N3==="win32"?"\\r?":"")+"(?:\\n)?)",oh=new RegExp(R3,"m");fl.exports=L3;fl.exports.test=M3;function L3(e,n){e=e||"";var t={allowUnsafe:!1};n=n instanceof Object?{...t,...n}:t,n.allowUnsafe=!!n.allowUnsafe;var r=e.split(/(\r?\n)/);return r[0]&&/= yaml =|---/.test(r[0])?O3(e,n.allowUnsafe):{attributes:{},body:e,bodyBegin:1}}function j3(e,n){for(var t=1,r=n.indexOf(`
`),u=e.index+e[0].length;r!==-1;){if(r>=u)return t;t++,r=n.indexOf(`
`,r+1)}return t}function O3(e,n){var t=oh.exec(e);if(!t)return{attributes:{},body:e,bodyBegin:1};var r=n?sd.load:sd.safeLoad,u=t[t.length-1].replace(/^\s+|\s+$/g,""),i=r(u)||{},o=e.replace(t[0],""),a=j3(t,e);return{attributes:i,body:o,bodyBegin:a,frontmatter:u}}function M3(e){return e=e||"",oh.test(e)}var B3=fl.exports;const z3=Ph(B3),ld={};function H3(e){let n=ld[e];if(n)return n;n=ld[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);n.push(r)}for(let t=0;t<e.length;t++){const r=e.charCodeAt(t);n[r]="%"+("0"+r.toString(16).toUpperCase()).slice(-2)}return n}function lr(e,n){typeof n!="string"&&(n=lr.defaultChars);const t=H3(n);return e.replace(/(%[a-f0-9]{2})+/gi,function(r){let u="";for(let i=0,o=r.length;i<o;i+=3){const a=parseInt(r.slice(i+1,i+3),16);if(a<128){u+=t[a];continue}if((a&224)===192&&i+3<o){const s=parseInt(r.slice(i+4,i+6),16);if((s&192)===128){const l=a<<6&1984|s&63;l<128?u+="��":u+=String.fromCharCode(l),i+=3;continue}}if((a&240)===224&&i+6<o){const s=parseInt(r.slice(i+4,i+6),16),l=parseInt(r.slice(i+7,i+9),16);if((s&192)===128&&(l&192)===128){const c=a<<12&61440|s<<6&4032|l&63;c<2048||c>=55296&&c<=57343?u+="���":u+=String.fromCharCode(c),i+=6;continue}}if((a&248)===240&&i+9<o){const s=parseInt(r.slice(i+4,i+6),16),l=parseInt(r.slice(i+7,i+9),16),c=parseInt(r.slice(i+10,i+12),16);if((s&192)===128&&(l&192)===128&&(c&192)===128){let d=a<<18&1835008|s<<12&258048|l<<6&4032|c&63;d<65536||d>1114111?u+="����":(d-=65536,u+=String.fromCharCode(55296+(d>>10),56320+(d&1023))),i+=9;continue}}u+="�"}return u})}lr.defaultChars=";/?:@&=+$,#";lr.componentChars="";const cd={};function U3(e){let n=cd[e];if(n)return n;n=cd[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);/^[0-9a-z]$/i.test(r)?n.push(r):n.push("%"+("0"+t.toString(16).toUpperCase()).slice(-2))}for(let t=0;t<e.length;t++)n[e.charCodeAt(t)]=e[t];return n}function Fu(e,n,t){typeof n!="string"&&(t=n,n=Fu.defaultChars),typeof t>"u"&&(t=!0);const r=U3(n);let u="";for(let i=0,o=e.length;i<o;i++){const a=e.charCodeAt(i);if(t&&a===37&&i+2<o&&/^[0-9a-f]{2}$/i.test(e.slice(i+1,i+3))){u+=e.slice(i,i+3),i+=2;continue}if(a<128){u+=r[a];continue}if(a>=55296&&a<=57343){if(a>=55296&&a<=56319&&i+1<o){const s=e.charCodeAt(i+1);if(s>=56320&&s<=57343){u+=encodeURIComponent(e[i]+e[i+1]),i++;continue}}u+="%EF%BF%BD";continue}u+=encodeURIComponent(e[i])}return u}Fu.defaultChars=";/?:@&=+$,-_.!~*'()#";Fu.componentChars="-_.!~*'()";function vl(e){let n="";return n+=e.protocol||"",n+=e.slashes?"//":"",n+=e.auth?e.auth+"@":"",e.hostname&&e.hostname.indexOf(":")!==-1?n+="["+e.hostname+"]":n+=e.hostname||"",n+=e.port?":"+e.port:"",n+=e.pathname||"",n+=e.search||"",n+=e.hash||"",n}function Yi(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}const $3=/^([a-z0-9.+-]+:)/i,q3=/:[0-9]*$/,G3=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,W3=["<",">",'"',"`"," ","\r",`
`,"	"],V3=["{","}","|","\\","^","`"].concat(W3),Q3=["'"].concat(V3),dd=["%","/","?",";","#"].concat(Q3),fd=["/","?","#"],Y3=255,pd=/^[+a-z0-9A-Z_-]{0,63}$/,K3=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,hd={javascript:!0,"javascript:":!0},md={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function kl(e,n){if(e&&e instanceof Yi)return e;const t=new Yi;return t.parse(e,n),t}Yi.prototype.parse=function(e,n){let t,r,u,i=e;if(i=i.trim(),!n&&e.split("#").length===1){const l=G3.exec(i);if(l)return this.pathname=l[1],l[2]&&(this.search=l[2]),this}let o=$3.exec(i);if(o&&(o=o[0],t=o.toLowerCase(),this.protocol=o,i=i.substr(o.length)),(n||o||i.match(/^\/\/[^@\/]+@[^@\/]+/))&&(u=i.substr(0,2)==="//",u&&!(o&&hd[o])&&(i=i.substr(2),this.slashes=!0)),!hd[o]&&(u||o&&!md[o])){let l=-1;for(let p=0;p<fd.length;p++)r=i.indexOf(fd[p]),r!==-1&&(l===-1||r<l)&&(l=r);let c,d;l===-1?d=i.lastIndexOf("@"):d=i.lastIndexOf("@",l),d!==-1&&(c=i.slice(0,d),i=i.slice(d+1),this.auth=c),l=-1;for(let p=0;p<dd.length;p++)r=i.indexOf(dd[p]),r!==-1&&(l===-1||r<l)&&(l=r);l===-1&&(l=i.length),i[l-1]===":"&&l--;const f=i.slice(0,l);i=i.slice(l),this.parseHost(f),this.hostname=this.hostname||"";const m=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!m){const p=this.hostname.split(/\./);for(let x=0,v=p.length;x<v;x++){const y=p[x];if(y&&!y.match(pd)){let h="";for(let g=0,k=y.length;g<k;g++)y.charCodeAt(g)>127?h+="x":h+=y[g];if(!h.match(pd)){const g=p.slice(0,x),k=p.slice(x+1),_=y.match(K3);_&&(g.push(_[1]),k.unshift(_[2])),k.length&&(i=k.join(".")+i),this.hostname=g.join(".");break}}}}this.hostname.length>Y3&&(this.hostname=""),m&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}const a=i.indexOf("#");a!==-1&&(this.hash=i.substr(a),i=i.slice(0,a));const s=i.indexOf("?");return s!==-1&&(this.search=i.substr(s),i=i.slice(0,s)),i&&(this.pathname=i),md[t]&&this.hostname&&!this.pathname&&(this.pathname=""),this};Yi.prototype.parseHost=function(e){let n=q3.exec(e);n&&(n=n[0],n!==":"&&(this.port=n.substr(1)),e=e.substr(0,e.length-n.length)),e&&(this.hostname=e)};const J3=Object.freeze(Object.defineProperty({__proto__:null,decode:lr,encode:Fu,format:vl,parse:kl},Symbol.toStringTag,{value:"Module"})),ah=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,sh=/[\0-\x1F\x7F-\x9F]/,Z3=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,wl=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,lh=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,ch=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,X3=Object.freeze(Object.defineProperty({__proto__:null,Any:ah,Cc:sh,Cf:Z3,P:wl,S:lh,Z:ch},Symbol.toStringTag,{value:"Module"})),ev=new Uint16Array('ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("").map(e=>e.charCodeAt(0))),nv=new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map(e=>e.charCodeAt(0)));var ra;const tv=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),rv=(ra=String.fromCodePoint)!==null&&ra!==void 0?ra:function(e){let n="";return e>65535&&(e-=65536,n+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),n+=String.fromCharCode(e),n};function uv(e){var n;return e>=55296&&e<=57343||e>1114111?65533:(n=tv.get(e))!==null&&n!==void 0?n:e}var ie;(function(e){e[e.NUM=35]="NUM",e[e.SEMI=59]="SEMI",e[e.EQUALS=61]="EQUALS",e[e.ZERO=48]="ZERO",e[e.NINE=57]="NINE",e[e.LOWER_A=97]="LOWER_A",e[e.LOWER_F=102]="LOWER_F",e[e.LOWER_X=120]="LOWER_X",e[e.LOWER_Z=122]="LOWER_Z",e[e.UPPER_A=65]="UPPER_A",e[e.UPPER_F=70]="UPPER_F",e[e.UPPER_Z=90]="UPPER_Z"})(ie||(ie={}));const iv=32;var Hn;(function(e){e[e.VALUE_LENGTH=49152]="VALUE_LENGTH",e[e.BRANCH_LENGTH=16256]="BRANCH_LENGTH",e[e.JUMP_TABLE=127]="JUMP_TABLE"})(Hn||(Hn={}));function ls(e){return e>=ie.ZERO&&e<=ie.NINE}function ov(e){return e>=ie.UPPER_A&&e<=ie.UPPER_F||e>=ie.LOWER_A&&e<=ie.LOWER_F}function av(e){return e>=ie.UPPER_A&&e<=ie.UPPER_Z||e>=ie.LOWER_A&&e<=ie.LOWER_Z||ls(e)}function sv(e){return e===ie.EQUALS||av(e)}var re;(function(e){e[e.EntityStart=0]="EntityStart",e[e.NumericStart=1]="NumericStart",e[e.NumericDecimal=2]="NumericDecimal",e[e.NumericHex=3]="NumericHex",e[e.NamedEntity=4]="NamedEntity"})(re||(re={}));var Mn;(function(e){e[e.Legacy=0]="Legacy",e[e.Strict=1]="Strict",e[e.Attribute=2]="Attribute"})(Mn||(Mn={}));class lv{constructor(n,t,r){this.decodeTree=n,this.emitCodePoint=t,this.errors=r,this.state=re.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=Mn.Strict}startEntity(n){this.decodeMode=n,this.state=re.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(n,t){switch(this.state){case re.EntityStart:return n.charCodeAt(t)===ie.NUM?(this.state=re.NumericStart,this.consumed+=1,this.stateNumericStart(n,t+1)):(this.state=re.NamedEntity,this.stateNamedEntity(n,t));case re.NumericStart:return this.stateNumericStart(n,t);case re.NumericDecimal:return this.stateNumericDecimal(n,t);case re.NumericHex:return this.stateNumericHex(n,t);case re.NamedEntity:return this.stateNamedEntity(n,t)}}stateNumericStart(n,t){return t>=n.length?-1:(n.charCodeAt(t)|iv)===ie.LOWER_X?(this.state=re.NumericHex,this.consumed+=1,this.stateNumericHex(n,t+1)):(this.state=re.NumericDecimal,this.stateNumericDecimal(n,t))}addToNumericResult(n,t,r,u){if(t!==r){const i=r-t;this.result=this.result*Math.pow(u,i)+parseInt(n.substr(t,i),u),this.consumed+=i}}stateNumericHex(n,t){const r=t;for(;t<n.length;){const u=n.charCodeAt(t);if(ls(u)||ov(u))t+=1;else return this.addToNumericResult(n,r,t,16),this.emitNumericEntity(u,3)}return this.addToNumericResult(n,r,t,16),-1}stateNumericDecimal(n,t){const r=t;for(;t<n.length;){const u=n.charCodeAt(t);if(ls(u))t+=1;else return this.addToNumericResult(n,r,t,10),this.emitNumericEntity(u,2)}return this.addToNumericResult(n,r,t,10),-1}emitNumericEntity(n,t){var r;if(this.consumed<=t)return(r=this.errors)===null||r===void 0||r.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(n===ie.SEMI)this.consumed+=1;else if(this.decodeMode===Mn.Strict)return 0;return this.emitCodePoint(uv(this.result),this.consumed),this.errors&&(n!==ie.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(n,t){const{decodeTree:r}=this;let u=r[this.treeIndex],i=(u&Hn.VALUE_LENGTH)>>14;for(;t<n.length;t++,this.excess++){const o=n.charCodeAt(t);if(this.treeIndex=cv(r,u,this.treeIndex+Math.max(1,i),o),this.treeIndex<0)return this.result===0||this.decodeMode===Mn.Attribute&&(i===0||sv(o))?0:this.emitNotTerminatedNamedEntity();if(u=r[this.treeIndex],i=(u&Hn.VALUE_LENGTH)>>14,i!==0){if(o===ie.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==Mn.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var n;const{result:t,decodeTree:r}=this,u=(r[t]&Hn.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,u,this.consumed),(n=this.errors)===null||n===void 0||n.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(n,t,r){const{decodeTree:u}=this;return this.emitCodePoint(t===1?u[n]&~Hn.VALUE_LENGTH:u[n+1],r),t===3&&this.emitCodePoint(u[n+2],r),r}end(){var n;switch(this.state){case re.NamedEntity:return this.result!==0&&(this.decodeMode!==Mn.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case re.NumericDecimal:return this.emitNumericEntity(0,2);case re.NumericHex:return this.emitNumericEntity(0,3);case re.NumericStart:return(n=this.errors)===null||n===void 0||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case re.EntityStart:return 0}}}function dh(e){let n="";const t=new lv(e,r=>n+=rv(r));return function(u,i){let o=0,a=0;for(;(a=u.indexOf("&",a))>=0;){n+=u.slice(o,a),t.startEntity(i);const l=t.write(u,a+1);if(l<0){o=a+t.end();break}o=a+l,a=l===0?o+1:o}const s=n+u.slice(o);return n="",s}}function cv(e,n,t,r){const u=(n&Hn.BRANCH_LENGTH)>>7,i=n&Hn.JUMP_TABLE;if(u===0)return i!==0&&r===i?t:-1;if(i){const s=r-i;return s<0||s>=u?-1:e[t+s]-1}let o=t,a=o+u-1;for(;o<=a;){const s=o+a>>>1,l=e[s];if(l<r)o=s+1;else if(l>r)a=s-1;else return e[s+u]}return-1}const dv=dh(ev);dh(nv);function fh(e,n=Mn.Legacy){return dv(e,n)}function fv(e){return Object.prototype.toString.call(e)}function _l(e){return fv(e)==="[object String]"}const pv=Object.prototype.hasOwnProperty;function hv(e,n){return pv.call(e,n)}function ko(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){if(t){if(typeof t!="object")throw new TypeError(t+"must be object");Object.keys(t).forEach(function(r){e[r]=t[r]})}}),e}function ph(e,n,t){return[].concat(e.slice(0,n),t,e.slice(n+1))}function Sl(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)===65535||(e&65535)===65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function Ki(e){if(e>65535){e-=65536;const n=55296+(e>>10),t=56320+(e&1023);return String.fromCharCode(n,t)}return String.fromCharCode(e)}const hh=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,mv=/&([a-z#][a-z0-9]{1,31});/gi,gv=new RegExp(hh.source+"|"+mv.source,"gi"),yv=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function bv(e,n){if(n.charCodeAt(0)===35&&yv.test(n)){const r=n[1].toLowerCase()==="x"?parseInt(n.slice(2),16):parseInt(n.slice(1),10);return Sl(r)?Ki(r):e}const t=fh(e);return t!==e?t:e}function xv(e){return e.indexOf("\\")<0?e:e.replace(hh,"$1")}function cr(e){return e.indexOf("\\")<0&&e.indexOf("&")<0?e:e.replace(gv,function(n,t,r){return t||bv(n,r)})}const vv=/[&<>"]/,kv=/[&<>"]/g,wv={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function _v(e){return wv[e]}function nt(e){return vv.test(e)?e.replace(kv,_v):e}const Sv=/[.?*+^$[\]\\(){}|-]/g;function Cv(e){return e.replace(Sv,"\\$&")}function B(e){switch(e){case 9:case 32:return!0}return!1}function du(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function fu(e){return wl.test(e)||lh.test(e)}function pu(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function wo(e){return e=e.trim().replace(/\s+/g," "),"ẞ".toLowerCase()==="Ṿ"&&(e=e.replace(/ẞ/g,"ß")),e.toLowerCase().toUpperCase()}const Ev={mdurl:J3,ucmicro:X3},Av=Object.freeze(Object.defineProperty({__proto__:null,arrayReplaceAt:ph,assign:ko,escapeHtml:nt,escapeRE:Cv,fromCodePoint:Ki,has:hv,isMdAsciiPunct:pu,isPunctChar:fu,isSpace:B,isString:_l,isValidEntityCode:Sl,isWhiteSpace:du,lib:Ev,normalizeReference:wo,unescapeAll:cr,unescapeMd:xv},Symbol.toStringTag,{value:"Module"}));function Dv(e,n,t){let r,u,i,o;const a=e.posMax,s=e.pos;for(e.pos=n+1,r=1;e.pos<a;){if(i=e.src.charCodeAt(e.pos),i===93&&(r--,r===0)){u=!0;break}if(o=e.pos,e.md.inline.skipToken(e),i===91){if(o===e.pos-1)r++;else if(t)return e.pos=s,-1}}let l=-1;return u&&(l=e.pos),e.pos=s,l}function Fv(e,n,t){let r,u=n;const i={ok:!1,pos:0,str:""};if(e.charCodeAt(u)===60){for(u++;u<t;){if(r=e.charCodeAt(u),r===10||r===60)return i;if(r===62)return i.pos=u+1,i.str=cr(e.slice(n+1,u)),i.ok=!0,i;if(r===92&&u+1<t){u+=2;continue}u++}return i}let o=0;for(;u<t&&(r=e.charCodeAt(u),!(r===32||r<32||r===127));){if(r===92&&u+1<t){if(e.charCodeAt(u+1)===32)break;u+=2;continue}if(r===40&&(o++,o>32))return i;if(r===41){if(o===0)break;o--}u++}return n===u||o!==0||(i.str=cr(e.slice(n,u)),i.pos=u,i.ok=!0),i}function Tv(e,n,t,r){let u,i=n;const o={ok:!1,can_continue:!1,pos:0,str:"",marker:0};if(r)o.str=r.str,o.marker=r.marker;else{if(i>=t)return o;let a=e.charCodeAt(i);if(a!==34&&a!==39&&a!==40)return o;n++,i++,a===40&&(a=41),o.marker=a}for(;i<t;){if(u=e.charCodeAt(i),u===o.marker)return o.pos=i+1,o.str+=cr(e.slice(n,i)),o.ok=!0,o;if(u===40&&o.marker===41)return o;u===92&&i+1<t&&i++,i++}return o.can_continue=!0,o.str+=cr(e.slice(n,i)),o}const Iv=Object.freeze(Object.defineProperty({__proto__:null,parseLinkDestination:Fv,parseLinkLabel:Dv,parseLinkTitle:Tv},Symbol.toStringTag,{value:"Module"})),mn={};mn.code_inline=function(e,n,t,r,u){const i=e[n];return"<code"+u.renderAttrs(i)+">"+nt(i.content)+"</code>"};mn.code_block=function(e,n,t,r,u){const i=e[n];return"<pre"+u.renderAttrs(i)+"><code>"+nt(e[n].content)+`</code></pre>
`};mn.fence=function(e,n,t,r,u){const i=e[n],o=i.info?cr(i.info).trim():"";let a="",s="";if(o){const c=o.split(/(\s+)/g);a=c[0],s=c.slice(2).join("")}let l;if(t.highlight?l=t.highlight(i.content,a,s)||nt(i.content):l=nt(i.content),l.indexOf("<pre")===0)return l+`
`;if(o){const c=i.attrIndex("class"),d=i.attrs?i.attrs.slice():[];c<0?d.push(["class",t.langPrefix+a]):(d[c]=d[c].slice(),d[c][1]+=" "+t.langPrefix+a);const f={attrs:d};return`<pre><code${u.renderAttrs(f)}>${l}</code></pre>
`}return`<pre><code${u.renderAttrs(i)}>${l}</code></pre>
`};mn.image=function(e,n,t,r,u){const i=e[n];return i.attrs[i.attrIndex("alt")][1]=u.renderInlineAsText(i.children,t,r),u.renderToken(e,n,t)};mn.hardbreak=function(e,n,t){return t.xhtmlOut?`<br />
`:`<br>
`};mn.softbreak=function(e,n,t){return t.breaks?t.xhtmlOut?`<br />
`:`<br>
`:`
`};mn.text=function(e,n){return nt(e[n].content)};mn.html_block=function(e,n){return e[n].content};mn.html_inline=function(e,n){return e[n].content};function yr(){this.rules=ko({},mn)}yr.prototype.renderAttrs=function(n){let t,r,u;if(!n.attrs)return"";for(u="",t=0,r=n.attrs.length;t<r;t++)u+=" "+nt(n.attrs[t][0])+'="'+nt(n.attrs[t][1])+'"';return u};yr.prototype.renderToken=function(n,t,r){const u=n[t];let i="";if(u.hidden)return"";u.block&&u.nesting!==-1&&t&&n[t-1].hidden&&(i+=`
`),i+=(u.nesting===-1?"</":"<")+u.tag,i+=this.renderAttrs(u),u.nesting===0&&r.xhtmlOut&&(i+=" /");let o=!1;if(u.block&&(o=!0,u.nesting===1&&t+1<n.length)){const a=n[t+1];(a.type==="inline"||a.hidden||a.nesting===-1&&a.tag===u.tag)&&(o=!1)}return i+=o?`>
`:">",i};yr.prototype.renderInline=function(e,n,t){let r="";const u=this.rules;for(let i=0,o=e.length;i<o;i++){const a=e[i].type;typeof u[a]<"u"?r+=u[a](e,i,n,t,this):r+=this.renderToken(e,i,n)}return r};yr.prototype.renderInlineAsText=function(e,n,t){let r="";for(let u=0,i=e.length;u<i;u++)switch(e[u].type){case"text":r+=e[u].content;break;case"image":r+=this.renderInlineAsText(e[u].children,n,t);break;case"html_inline":case"html_block":r+=e[u].content;break;case"softbreak":case"hardbreak":r+=`
`;break}return r};yr.prototype.render=function(e,n,t){let r="";const u=this.rules;for(let i=0,o=e.length;i<o;i++){const a=e[i].type;a==="inline"?r+=this.renderInline(e[i].children,n,t):typeof u[a]<"u"?r+=u[a](e,i,n,t,this):r+=this.renderToken(e,i,n,t)}return r};function Ae(){this.__rules__=[],this.__cache__=null}Ae.prototype.__find__=function(e){for(let n=0;n<this.__rules__.length;n++)if(this.__rules__[n].name===e)return n;return-1};Ae.prototype.__compile__=function(){const e=this,n=[""];e.__rules__.forEach(function(t){t.enabled&&t.alt.forEach(function(r){n.indexOf(r)<0&&n.push(r)})}),e.__cache__={},n.forEach(function(t){e.__cache__[t]=[],e.__rules__.forEach(function(r){r.enabled&&(t&&r.alt.indexOf(t)<0||e.__cache__[t].push(r.fn))})})};Ae.prototype.at=function(e,n,t){const r=this.__find__(e),u=t||{};if(r===-1)throw new Error("Parser rule not found: "+e);this.__rules__[r].fn=n,this.__rules__[r].alt=u.alt||[],this.__cache__=null};Ae.prototype.before=function(e,n,t,r){const u=this.__find__(e),i=r||{};if(u===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(u,0,{name:n,enabled:!0,fn:t,alt:i.alt||[]}),this.__cache__=null};Ae.prototype.after=function(e,n,t,r){const u=this.__find__(e),i=r||{};if(u===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(u+1,0,{name:n,enabled:!0,fn:t,alt:i.alt||[]}),this.__cache__=null};Ae.prototype.push=function(e,n,t){const r=t||{};this.__rules__.push({name:e,enabled:!0,fn:n,alt:r.alt||[]}),this.__cache__=null};Ae.prototype.enable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(r){const u=this.__find__(r);if(u<0){if(n)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[u].enabled=!0,t.push(r)},this),this.__cache__=null,t};Ae.prototype.enableOnly=function(e,n){Array.isArray(e)||(e=[e]),this.__rules__.forEach(function(t){t.enabled=!1}),this.enable(e,n)};Ae.prototype.disable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(r){const u=this.__find__(r);if(u<0){if(n)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[u].enabled=!1,t.push(r)},this),this.__cache__=null,t};Ae.prototype.getRules=function(e){return this.__cache__===null&&this.__compile__(),this.__cache__[e]||[]};function Ze(e,n,t){this.type=e,this.tag=n,this.attrs=null,this.map=null,this.nesting=t,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.meta=null,this.block=!1,this.hidden=!1}Ze.prototype.attrIndex=function(n){if(!this.attrs)return-1;const t=this.attrs;for(let r=0,u=t.length;r<u;r++)if(t[r][0]===n)return r;return-1};Ze.prototype.attrPush=function(n){this.attrs?this.attrs.push(n):this.attrs=[n]};Ze.prototype.attrSet=function(n,t){const r=this.attrIndex(n),u=[n,t];r<0?this.attrPush(u):this.attrs[r]=u};Ze.prototype.attrGet=function(n){const t=this.attrIndex(n);let r=null;return t>=0&&(r=this.attrs[t][1]),r};Ze.prototype.attrJoin=function(n,t){const r=this.attrIndex(n);r<0?this.attrPush([n,t]):this.attrs[r][1]=this.attrs[r][1]+" "+t};function mh(e,n,t){this.src=e,this.env=t,this.tokens=[],this.inlineMode=!1,this.md=n}mh.prototype.Token=Ze;const Pv=/\r\n?|\n/g,Nv=/\0/g;function Rv(e){let n;n=e.src.replace(Pv,`
`),n=n.replace(Nv,"�"),e.src=n}function Lv(e){let n;e.inlineMode?(n=new e.Token("inline","",0),n.content=e.src,n.map=[0,1],n.children=[],e.tokens.push(n)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function jv(e){const n=e.tokens;for(let t=0,r=n.length;t<r;t++){const u=n[t];u.type==="inline"&&e.md.inline.parse(u.content,e.md,e.env,u.children)}}function Ov(e){return/^<a[>\s]/i.test(e)}function Mv(e){return/^<\/a\s*>/i.test(e)}function Bv(e){const n=e.tokens;if(e.md.options.linkify)for(let t=0,r=n.length;t<r;t++){if(n[t].type!=="inline"||!e.md.linkify.pretest(n[t].content))continue;let u=n[t].children,i=0;for(let o=u.length-1;o>=0;o--){const a=u[o];if(a.type==="link_close"){for(o--;u[o].level!==a.level&&u[o].type!=="link_open";)o--;continue}if(a.type==="html_inline"&&(Ov(a.content)&&i>0&&i--,Mv(a.content)&&i++),!(i>0)&&a.type==="text"&&e.md.linkify.test(a.content)){const s=a.content;let l=e.md.linkify.match(s);const c=[];let d=a.level,f=0;l.length>0&&l[0].index===0&&o>0&&u[o-1].type==="text_special"&&(l=l.slice(1));for(let m=0;m<l.length;m++){const p=l[m].url,x=e.md.normalizeLink(p);if(!e.md.validateLink(x))continue;let v=l[m].text;l[m].schema?l[m].schema==="mailto:"&&!/^mailto:/i.test(v)?v=e.md.normalizeLinkText("mailto:"+v).replace(/^mailto:/,""):v=e.md.normalizeLinkText(v):v=e.md.normalizeLinkText("http://"+v).replace(/^http:\/\//,"");const y=l[m].index;if(y>f){const _=new e.Token("text","",0);_.content=s.slice(f,y),_.level=d,c.push(_)}const h=new e.Token("link_open","a",1);h.attrs=[["href",x]],h.level=d++,h.markup="linkify",h.info="auto",c.push(h);const g=new e.Token("text","",0);g.content=v,g.level=d,c.push(g);const k=new e.Token("link_close","a",-1);k.level=--d,k.markup="linkify",k.info="auto",c.push(k),f=l[m].lastIndex}if(f<s.length){const m=new e.Token("text","",0);m.content=s.slice(f),m.level=d,c.push(m)}n[t].children=u=ph(u,o,c)}}}}const gh=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,zv=/\((c|tm|r)\)/i,Hv=/\((c|tm|r)\)/ig,Uv={c:"©",r:"®",tm:"™"};function $v(e,n){return Uv[n.toLowerCase()]}function qv(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&(r.content=r.content.replace(Hv,$v)),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function Gv(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&gh.test(r.content)&&(r.content=r.content.replace(/\+-/g,"±").replace(/\.{2,}/g,"…").replace(/([?!])…/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---(?=[^-]|$)/mg,"$1—").replace(/(^|\s)--(?=\s|$)/mg,"$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg,"$1–")),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function Wv(e){let n;if(e.md.options.typographer)for(n=e.tokens.length-1;n>=0;n--)e.tokens[n].type==="inline"&&(zv.test(e.tokens[n].content)&&qv(e.tokens[n].children),gh.test(e.tokens[n].content)&&Gv(e.tokens[n].children))}const Vv=/['"]/,gd=/['"]/g,yd="’";function ei(e,n,t){return e.slice(0,n)+t+e.slice(n+1)}function Qv(e,n){let t;const r=[];for(let u=0;u<e.length;u++){const i=e[u],o=e[u].level;for(t=r.length-1;t>=0&&!(r[t].level<=o);t--);if(r.length=t+1,i.type!=="text")continue;let a=i.content,s=0,l=a.length;e:for(;s<l;){gd.lastIndex=s;const c=gd.exec(a);if(!c)break;let d=!0,f=!0;s=c.index+1;const m=c[0]==="'";let p=32;if(c.index-1>=0)p=a.charCodeAt(c.index-1);else for(t=u-1;t>=0&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t--)if(e[t].content){p=e[t].content.charCodeAt(e[t].content.length-1);break}let x=32;if(s<l)x=a.charCodeAt(s);else for(t=u+1;t<e.length&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t++)if(e[t].content){x=e[t].content.charCodeAt(0);break}const v=pu(p)||fu(String.fromCharCode(p)),y=pu(x)||fu(String.fromCharCode(x)),h=du(p),g=du(x);if(g?d=!1:y&&(h||v||(d=!1)),h?f=!1:v&&(g||y||(f=!1)),x===34&&c[0]==='"'&&p>=48&&p<=57&&(f=d=!1),d&&f&&(d=v,f=y),!d&&!f){m&&(i.content=ei(i.content,c.index,yd));continue}if(f)for(t=r.length-1;t>=0;t--){let k=r[t];if(r[t].level<o)break;if(k.single===m&&r[t].level===o){k=r[t];let _,S;m?(_=n.md.options.quotes[2],S=n.md.options.quotes[3]):(_=n.md.options.quotes[0],S=n.md.options.quotes[1]),i.content=ei(i.content,c.index,S),e[k.token].content=ei(e[k.token].content,k.pos,_),s+=S.length-1,k.token===u&&(s+=_.length-1),a=i.content,l=a.length,r.length=t;continue e}}d?r.push({token:u,pos:c.index,single:m,level:o}):f&&m&&(i.content=ei(i.content,c.index,yd))}}}function Yv(e){if(e.md.options.typographer)for(let n=e.tokens.length-1;n>=0;n--)e.tokens[n].type!=="inline"||!Vv.test(e.tokens[n].content)||Qv(e.tokens[n].children,e)}function Kv(e){let n,t;const r=e.tokens,u=r.length;for(let i=0;i<u;i++){if(r[i].type!=="inline")continue;const o=r[i].children,a=o.length;for(n=0;n<a;n++)o[n].type==="text_special"&&(o[n].type="text");for(n=t=0;n<a;n++)o[n].type==="text"&&n+1<a&&o[n+1].type==="text"?o[n+1].content=o[n].content+o[n+1].content:(n!==t&&(o[t]=o[n]),t++);n!==t&&(o.length=t)}}const ua=[["normalize",Rv],["block",Lv],["inline",jv],["linkify",Bv],["replacements",Wv],["smartquotes",Yv],["text_join",Kv]];function Cl(){this.ruler=new Ae;for(let e=0;e<ua.length;e++)this.ruler.push(ua[e][0],ua[e][1])}Cl.prototype.process=function(e){const n=this.ruler.getRules("");for(let t=0,r=n.length;t<r;t++)n[t](e)};Cl.prototype.State=mh;function gn(e,n,t,r){this.src=e,this.md=n,this.env=t,this.tokens=r,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType="root",this.level=0;const u=this.src;for(let i=0,o=0,a=0,s=0,l=u.length,c=!1;o<l;o++){const d=u.charCodeAt(o);if(!c)if(B(d)){a++,d===9?s+=4-s%4:s++;continue}else c=!0;(d===10||o===l-1)&&(d!==10&&o++,this.bMarks.push(i),this.eMarks.push(o),this.tShift.push(a),this.sCount.push(s),this.bsCount.push(0),c=!1,a=0,s=0,i=o+1)}this.bMarks.push(u.length),this.eMarks.push(u.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}gn.prototype.push=function(e,n,t){const r=new Ze(e,n,t);return r.block=!0,t<0&&this.level--,r.level=this.level,t>0&&this.level++,this.tokens.push(r),r};gn.prototype.isEmpty=function(n){return this.bMarks[n]+this.tShift[n]>=this.eMarks[n]};gn.prototype.skipEmptyLines=function(n){for(let t=this.lineMax;n<t&&!(this.bMarks[n]+this.tShift[n]<this.eMarks[n]);n++);return n};gn.prototype.skipSpaces=function(n){for(let t=this.src.length;n<t;n++){const r=this.src.charCodeAt(n);if(!B(r))break}return n};gn.prototype.skipSpacesBack=function(n,t){if(n<=t)return n;for(;n>t;)if(!B(this.src.charCodeAt(--n)))return n+1;return n};gn.prototype.skipChars=function(n,t){for(let r=this.src.length;n<r&&this.src.charCodeAt(n)===t;n++);return n};gn.prototype.skipCharsBack=function(n,t,r){if(n<=r)return n;for(;n>r;)if(t!==this.src.charCodeAt(--n))return n+1;return n};gn.prototype.getLines=function(n,t,r,u){if(n>=t)return"";const i=new Array(t-n);for(let o=0,a=n;a<t;a++,o++){let s=0;const l=this.bMarks[a];let c=l,d;for(a+1<t||u?d=this.eMarks[a]+1:d=this.eMarks[a];c<d&&s<r;){const f=this.src.charCodeAt(c);if(B(f))f===9?s+=4-(s+this.bsCount[a])%4:s++;else if(c-l<this.tShift[a])s++;else break;c++}s>r?i[o]=new Array(s-r+1).join(" ")+this.src.slice(c,d):i[o]=this.src.slice(c,d)}return i.join("")};gn.prototype.Token=Ze;const Jv=65536;function ia(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];return e.src.slice(t,r)}function bd(e){const n=[],t=e.length;let r=0,u=e.charCodeAt(r),i=!1,o=0,a="";for(;r<t;)u===124&&(i?(a+=e.substring(o,r-1),o=r):(n.push(a+e.substring(o,r)),a="",o=r+1)),i=u===92,r++,u=e.charCodeAt(r);return n.push(a+e.substring(o)),n}function Zv(e,n,t,r){if(n+2>t)return!1;let u=n+1;if(e.sCount[u]<e.blkIndent||e.sCount[u]-e.blkIndent>=4)return!1;let i=e.bMarks[u]+e.tShift[u];if(i>=e.eMarks[u])return!1;const o=e.src.charCodeAt(i++);if(o!==124&&o!==45&&o!==58||i>=e.eMarks[u])return!1;const a=e.src.charCodeAt(i++);if(a!==124&&a!==45&&a!==58&&!B(a)||o===45&&B(a))return!1;for(;i<e.eMarks[u];){const k=e.src.charCodeAt(i);if(k!==124&&k!==45&&k!==58&&!B(k))return!1;i++}let s=ia(e,n+1),l=s.split("|");const c=[];for(let k=0;k<l.length;k++){const _=l[k].trim();if(!_){if(k===0||k===l.length-1)continue;return!1}if(!/^:?-+:?$/.test(_))return!1;_.charCodeAt(_.length-1)===58?c.push(_.charCodeAt(0)===58?"center":"right"):_.charCodeAt(0)===58?c.push("left"):c.push("")}if(s=ia(e,n).trim(),s.indexOf("|")===-1||e.sCount[n]-e.blkIndent>=4)return!1;l=bd(s),l.length&&l[0]===""&&l.shift(),l.length&&l[l.length-1]===""&&l.pop();const d=l.length;if(d===0||d!==c.length)return!1;if(r)return!0;const f=e.parentType;e.parentType="table";const m=e.md.block.ruler.getRules("blockquote"),p=e.push("table_open","table",1),x=[n,0];p.map=x;const v=e.push("thead_open","thead",1);v.map=[n,n+1];const y=e.push("tr_open","tr",1);y.map=[n,n+1];for(let k=0;k<l.length;k++){const _=e.push("th_open","th",1);c[k]&&(_.attrs=[["style","text-align:"+c[k]]]);const S=e.push("inline","",0);S.content=l[k].trim(),S.children=[],e.push("th_close","th",-1)}e.push("tr_close","tr",-1),e.push("thead_close","thead",-1);let h,g=0;for(u=n+2;u<t&&!(e.sCount[u]<e.blkIndent);u++){let k=!1;for(let S=0,E=m.length;S<E;S++)if(m[S](e,u,t,!0)){k=!0;break}if(k||(s=ia(e,u).trim(),!s)||e.sCount[u]-e.blkIndent>=4||(l=bd(s),l.length&&l[0]===""&&l.shift(),l.length&&l[l.length-1]===""&&l.pop(),g+=d-l.length,g>Jv))break;if(u===n+2){const S=e.push("tbody_open","tbody",1);S.map=h=[n+2,0]}const _=e.push("tr_open","tr",1);_.map=[u,u+1];for(let S=0;S<d;S++){const E=e.push("td_open","td",1);c[S]&&(E.attrs=[["style","text-align:"+c[S]]]);const A=e.push("inline","",0);A.content=l[S]?l[S].trim():"",A.children=[],e.push("td_close","td",-1)}e.push("tr_close","tr",-1)}return h&&(e.push("tbody_close","tbody",-1),h[1]=u),e.push("table_close","table",-1),x[1]=u,e.parentType=f,e.line=u,!0}function Xv(e,n,t){if(e.sCount[n]-e.blkIndent<4)return!1;let r=n+1,u=r;for(;r<t;){if(e.isEmpty(r)){r++;continue}if(e.sCount[r]-e.blkIndent>=4){r++,u=r;continue}break}e.line=u;const i=e.push("code_block","code",0);return i.content=e.getLines(n,u,4+e.blkIndent,!1)+`
`,i.map=[n,e.line],!0}function ek(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||u+3>i)return!1;const o=e.src.charCodeAt(u);if(o!==126&&o!==96)return!1;let a=u;u=e.skipChars(u,o);let s=u-a;if(s<3)return!1;const l=e.src.slice(a,u),c=e.src.slice(u,i);if(o===96&&c.indexOf(String.fromCharCode(o))>=0)return!1;if(r)return!0;let d=n,f=!1;for(;d++,!(d>=t||(u=a=e.bMarks[d]+e.tShift[d],i=e.eMarks[d],u<i&&e.sCount[d]<e.blkIndent));)if(e.src.charCodeAt(u)===o&&!(e.sCount[d]-e.blkIndent>=4)&&(u=e.skipChars(u,o),!(u-a<s)&&(u=e.skipSpaces(u),!(u<i)))){f=!0;break}s=e.sCount[n],e.line=d+(f?1:0);const m=e.push("fence","code",0);return m.info=c,m.content=e.getLines(n+1,d,s,!0),m.markup=l,m.map=[n,e.line],!0}function nk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];const o=e.lineMax;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(u)!==62)return!1;if(r)return!0;const a=[],s=[],l=[],c=[],d=e.md.block.ruler.getRules("blockquote"),f=e.parentType;e.parentType="blockquote";let m=!1,p;for(p=n;p<t;p++){const g=e.sCount[p]<e.blkIndent;if(u=e.bMarks[p]+e.tShift[p],i=e.eMarks[p],u>=i)break;if(e.src.charCodeAt(u++)===62&&!g){let _=e.sCount[p]+1,S,E;e.src.charCodeAt(u)===32?(u++,_++,E=!1,S=!0):e.src.charCodeAt(u)===9?(S=!0,(e.bsCount[p]+_)%4===3?(u++,_++,E=!1):E=!0):S=!1;let A=_;for(a.push(e.bMarks[p]),e.bMarks[p]=u;u<i;){const P=e.src.charCodeAt(u);if(B(P))P===9?A+=4-(A+e.bsCount[p]+(E?1:0))%4:A++;else break;u++}m=u>=i,s.push(e.bsCount[p]),e.bsCount[p]=e.sCount[p]+1+(S?1:0),l.push(e.sCount[p]),e.sCount[p]=A-_,c.push(e.tShift[p]),e.tShift[p]=u-e.bMarks[p];continue}if(m)break;let k=!1;for(let _=0,S=d.length;_<S;_++)if(d[_](e,p,t,!0)){k=!0;break}if(k){e.lineMax=p,e.blkIndent!==0&&(a.push(e.bMarks[p]),s.push(e.bsCount[p]),c.push(e.tShift[p]),l.push(e.sCount[p]),e.sCount[p]-=e.blkIndent);break}a.push(e.bMarks[p]),s.push(e.bsCount[p]),c.push(e.tShift[p]),l.push(e.sCount[p]),e.sCount[p]=-1}const x=e.blkIndent;e.blkIndent=0;const v=e.push("blockquote_open","blockquote",1);v.markup=">";const y=[n,0];v.map=y,e.md.block.tokenize(e,n,p);const h=e.push("blockquote_close","blockquote",-1);h.markup=">",e.lineMax=o,e.parentType=f,y[1]=e.line;for(let g=0;g<c.length;g++)e.bMarks[g+n]=a[g],e.tShift[g+n]=c[g],e.sCount[g+n]=l[g],e.bsCount[g+n]=s[g];return e.blkIndent=x,!0}function tk(e,n,t,r){const u=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let i=e.bMarks[n]+e.tShift[n];const o=e.src.charCodeAt(i++);if(o!==42&&o!==45&&o!==95)return!1;let a=1;for(;i<u;){const l=e.src.charCodeAt(i++);if(l!==o&&!B(l))return!1;l===o&&a++}if(a<3)return!1;if(r)return!0;e.line=n+1;const s=e.push("hr","hr",0);return s.map=[n,e.line],s.markup=Array(a+1).join(String.fromCharCode(o)),!0}function xd(e,n){const t=e.eMarks[n];let r=e.bMarks[n]+e.tShift[n];const u=e.src.charCodeAt(r++);if(u!==42&&u!==45&&u!==43)return-1;if(r<t){const i=e.src.charCodeAt(r);if(!B(i))return-1}return r}function vd(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];let u=t;if(u+1>=r)return-1;let i=e.src.charCodeAt(u++);if(i<48||i>57)return-1;for(;;){if(u>=r)return-1;if(i=e.src.charCodeAt(u++),i>=48&&i<=57){if(u-t>=10)return-1;continue}if(i===41||i===46)break;return-1}return u<r&&(i=e.src.charCodeAt(u),!B(i))?-1:u}function rk(e,n){const t=e.level+2;for(let r=n+2,u=e.tokens.length-2;r<u;r++)e.tokens[r].level===t&&e.tokens[r].type==="paragraph_open"&&(e.tokens[r+2].hidden=!0,e.tokens[r].hidden=!0,r+=2)}function uk(e,n,t,r){let u,i,o,a,s=n,l=!0;if(e.sCount[s]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[s]-e.listIndent>=4&&e.sCount[s]<e.blkIndent)return!1;let c=!1;r&&e.parentType==="paragraph"&&e.sCount[s]>=e.blkIndent&&(c=!0);let d,f,m;if((m=vd(e,s))>=0){if(d=!0,o=e.bMarks[s]+e.tShift[s],f=Number(e.src.slice(o,m-1)),c&&f!==1)return!1}else if((m=xd(e,s))>=0)d=!1;else return!1;if(c&&e.skipSpaces(m)>=e.eMarks[s])return!1;if(r)return!0;const p=e.src.charCodeAt(m-1),x=e.tokens.length;d?(a=e.push("ordered_list_open","ol",1),f!==1&&(a.attrs=[["start",f]])):a=e.push("bullet_list_open","ul",1);const v=[s,0];a.map=v,a.markup=String.fromCharCode(p);let y=!1;const h=e.md.block.ruler.getRules("list"),g=e.parentType;for(e.parentType="list";s<t;){i=m,u=e.eMarks[s];const k=e.sCount[s]+m-(e.bMarks[s]+e.tShift[s]);let _=k;for(;i<u;){const Tn=e.src.charCodeAt(i);if(Tn===9)_+=4-(_+e.bsCount[s])%4;else if(Tn===32)_++;else break;i++}const S=i;let E;S>=u?E=1:E=_-k,E>4&&(E=1);const A=k+E;a=e.push("list_item_open","li",1),a.markup=String.fromCharCode(p);const P=[s,0];a.map=P,d&&(a.info=e.src.slice(o,m-1));const I=e.tight,ne=e.tShift[s],it=e.sCount[s],ot=e.listIndent;if(e.listIndent=e.blkIndent,e.blkIndent=A,e.tight=!0,e.tShift[s]=S-e.bMarks[s],e.sCount[s]=_,S>=u&&e.isEmpty(s+1)?e.line=Math.min(e.line+2,t):e.md.block.tokenize(e,s,t,!0),(!e.tight||y)&&(l=!1),y=e.line-s>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=ot,e.tShift[s]=ne,e.sCount[s]=it,e.tight=I,a=e.push("list_item_close","li",-1),a.markup=String.fromCharCode(p),s=e.line,P[1]=s,s>=t||e.sCount[s]<e.blkIndent||e.sCount[s]-e.blkIndent>=4)break;let br=!1;for(let Tn=0,xr=h.length;Tn<xr;Tn++)if(h[Tn](e,s,t,!0)){br=!0;break}if(br)break;if(d){if(m=vd(e,s),m<0)break;o=e.bMarks[s]+e.tShift[s]}else if(m=xd(e,s),m<0)break;if(p!==e.src.charCodeAt(m-1))break}return d?a=e.push("ordered_list_close","ol",-1):a=e.push("bullet_list_close","ul",-1),a.markup=String.fromCharCode(p),v[1]=s,e.line=s,e.parentType=g,l&&rk(e,x),!0}function ik(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n],o=n+1;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(u)!==91)return!1;function a(h){const g=e.lineMax;if(h>=g||e.isEmpty(h))return null;let k=!1;if(e.sCount[h]-e.blkIndent>3&&(k=!0),e.sCount[h]<0&&(k=!0),!k){const E=e.md.block.ruler.getRules("reference"),A=e.parentType;e.parentType="reference";let P=!1;for(let I=0,ne=E.length;I<ne;I++)if(E[I](e,h,g,!0)){P=!0;break}if(e.parentType=A,P)return null}const _=e.bMarks[h]+e.tShift[h],S=e.eMarks[h];return e.src.slice(_,S+1)}let s=e.src.slice(u,i+1);i=s.length;let l=-1;for(u=1;u<i;u++){const h=s.charCodeAt(u);if(h===91)return!1;if(h===93){l=u;break}else if(h===10){const g=a(o);g!==null&&(s+=g,i=s.length,o++)}else if(h===92&&(u++,u<i&&s.charCodeAt(u)===10)){const g=a(o);g!==null&&(s+=g,i=s.length,o++)}}if(l<0||s.charCodeAt(l+1)!==58)return!1;for(u=l+2;u<i;u++){const h=s.charCodeAt(u);if(h===10){const g=a(o);g!==null&&(s+=g,i=s.length,o++)}else if(!B(h))break}const c=e.md.helpers.parseLinkDestination(s,u,i);if(!c.ok)return!1;const d=e.md.normalizeLink(c.str);if(!e.md.validateLink(d))return!1;u=c.pos;const f=u,m=o,p=u;for(;u<i;u++){const h=s.charCodeAt(u);if(h===10){const g=a(o);g!==null&&(s+=g,i=s.length,o++)}else if(!B(h))break}let x=e.md.helpers.parseLinkTitle(s,u,i);for(;x.can_continue;){const h=a(o);if(h===null)break;s+=h,u=i,i=s.length,o++,x=e.md.helpers.parseLinkTitle(s,u,i,x)}let v;for(u<i&&p!==u&&x.ok?(v=x.str,u=x.pos):(v="",u=f,o=m);u<i;){const h=s.charCodeAt(u);if(!B(h))break;u++}if(u<i&&s.charCodeAt(u)!==10&&v)for(v="",u=f,o=m;u<i;){const h=s.charCodeAt(u);if(!B(h))break;u++}if(u<i&&s.charCodeAt(u)!==10)return!1;const y=wo(s.slice(1,l));return y?(r||(typeof e.env.references>"u"&&(e.env.references={}),typeof e.env.references[y]>"u"&&(e.env.references[y]={title:v,href:d}),e.line=o),!0):!1}const ok=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],ak="[a-zA-Z_:][a-zA-Z0-9:._-]*",sk="[^\"'=<>`\\x00-\\x20]+",lk="'[^']*'",ck='"[^"]*"',dk="(?:"+sk+"|"+lk+"|"+ck+")",fk="(?:\\s+"+ak+"(?:\\s*=\\s*"+dk+")?)",yh="<[A-Za-z][A-Za-z0-9\\-]*"+fk+"*\\s*\\/?>",bh="<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",pk="<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->",hk="<[?][\\s\\S]*?[?]>",mk="<![A-Za-z][^>]*>",gk="<!\\[CDATA\\[[\\s\\S]*?\\]\\]>",yk=new RegExp("^(?:"+yh+"|"+bh+"|"+pk+"|"+hk+"|"+mk+"|"+gk+")"),bk=new RegExp("^(?:"+yh+"|"+bh+")"),Ft=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp("^</?("+ok.join("|")+")(?=(\\s|/?>|$))","i"),/^$/,!0],[new RegExp(bk.source+"\\s*$"),/^$/,!1]];function xk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(u)!==60)return!1;let o=e.src.slice(u,i),a=0;for(;a<Ft.length&&!Ft[a][0].test(o);a++);if(a===Ft.length)return!1;if(r)return Ft[a][2];let s=n+1;if(!Ft[a][1].test(o)){for(;s<t&&!(e.sCount[s]<e.blkIndent);s++)if(u=e.bMarks[s]+e.tShift[s],i=e.eMarks[s],o=e.src.slice(u,i),Ft[a][1].test(o)){o.length!==0&&s++;break}}e.line=s;const l=e.push("html_block","",0);return l.map=[n,s],l.content=e.getLines(n,s,e.blkIndent,!0),!0}function vk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let o=e.src.charCodeAt(u);if(o!==35||u>=i)return!1;let a=1;for(o=e.src.charCodeAt(++u);o===35&&u<i&&a<=6;)a++,o=e.src.charCodeAt(++u);if(a>6||u<i&&!B(o))return!1;if(r)return!0;i=e.skipSpacesBack(i,u);const s=e.skipCharsBack(i,35,u);s>u&&B(e.src.charCodeAt(s-1))&&(i=s),e.line=n+1;const l=e.push("heading_open","h"+String(a),1);l.markup="########".slice(0,a),l.map=[n,e.line];const c=e.push("inline","",0);c.content=e.src.slice(u,i).trim(),c.map=[n,e.line],c.children=[];const d=e.push("heading_close","h"+String(a),-1);return d.markup="########".slice(0,a),!0}function kk(e,n,t){const r=e.md.block.ruler.getRules("paragraph");if(e.sCount[n]-e.blkIndent>=4)return!1;const u=e.parentType;e.parentType="paragraph";let i=0,o,a=n+1;for(;a<t&&!e.isEmpty(a);a++){if(e.sCount[a]-e.blkIndent>3)continue;if(e.sCount[a]>=e.blkIndent){let m=e.bMarks[a]+e.tShift[a];const p=e.eMarks[a];if(m<p&&(o=e.src.charCodeAt(m),(o===45||o===61)&&(m=e.skipChars(m,o),m=e.skipSpaces(m),m>=p))){i=o===61?1:2;break}}if(e.sCount[a]<0)continue;let f=!1;for(let m=0,p=r.length;m<p;m++)if(r[m](e,a,t,!0)){f=!0;break}if(f)break}if(!i)return!1;const s=e.getLines(n,a,e.blkIndent,!1).trim();e.line=a+1;const l=e.push("heading_open","h"+String(i),1);l.markup=String.fromCharCode(o),l.map=[n,e.line];const c=e.push("inline","",0);c.content=s,c.map=[n,e.line-1],c.children=[];const d=e.push("heading_close","h"+String(i),-1);return d.markup=String.fromCharCode(o),e.parentType=u,!0}function wk(e,n,t){const r=e.md.block.ruler.getRules("paragraph"),u=e.parentType;let i=n+1;for(e.parentType="paragraph";i<t&&!e.isEmpty(i);i++){if(e.sCount[i]-e.blkIndent>3||e.sCount[i]<0)continue;let l=!1;for(let c=0,d=r.length;c<d;c++)if(r[c](e,i,t,!0)){l=!0;break}if(l)break}const o=e.getLines(n,i,e.blkIndent,!1).trim();e.line=i;const a=e.push("paragraph_open","p",1);a.map=[n,e.line];const s=e.push("inline","",0);return s.content=o,s.map=[n,e.line],s.children=[],e.push("paragraph_close","p",-1),e.parentType=u,!0}const ni=[["table",Zv,["paragraph","reference"]],["code",Xv],["fence",ek,["paragraph","reference","blockquote","list"]],["blockquote",nk,["paragraph","reference","blockquote","list"]],["hr",tk,["paragraph","reference","blockquote","list"]],["list",uk,["paragraph","reference","blockquote"]],["reference",ik],["html_block",xk,["paragraph","reference","blockquote"]],["heading",vk,["paragraph","reference","blockquote"]],["lheading",kk],["paragraph",wk]];function _o(){this.ruler=new Ae;for(let e=0;e<ni.length;e++)this.ruler.push(ni[e][0],ni[e][1],{alt:(ni[e][2]||[]).slice()})}_o.prototype.tokenize=function(e,n,t){const r=this.ruler.getRules(""),u=r.length,i=e.md.options.maxNesting;let o=n,a=!1;for(;o<t&&(e.line=o=e.skipEmptyLines(o),!(o>=t||e.sCount[o]<e.blkIndent));){if(e.level>=i){e.line=t;break}const s=e.line;let l=!1;for(let c=0;c<u;c++)if(l=r[c](e,o,t,!1),l){if(s>=e.line)throw new Error("block rule didn't increment state.line");break}if(!l)throw new Error("none of the block rules matched");e.tight=!a,e.isEmpty(e.line-1)&&(a=!0),o=e.line,o<t&&e.isEmpty(o)&&(a=!0,o++,e.line=o)}};_o.prototype.parse=function(e,n,t,r){if(!e)return;const u=new this.State(e,n,t,r);this.tokenize(u,u.line,u.lineMax)};_o.prototype.State=gn;function Tu(e,n,t,r){this.src=e,this.env=t,this.md=n,this.tokens=r,this.tokens_meta=Array(r.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending="",this.pendingLevel=0,this.cache={},this.delimiters=[],this._prev_delimiters=[],this.backticks={},this.backticksScanned=!1,this.linkLevel=0}Tu.prototype.pushPending=function(){const e=new Ze("text","",0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending="",e};Tu.prototype.push=function(e,n,t){this.pending&&this.pushPending();const r=new Ze(e,n,t);let u=null;return t<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),r.level=this.level,t>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],u={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(r),this.tokens_meta.push(u),r};Tu.prototype.scanDelims=function(e,n){const t=this.posMax,r=this.src.charCodeAt(e),u=e>0?this.src.charCodeAt(e-1):32;let i=e;for(;i<t&&this.src.charCodeAt(i)===r;)i++;const o=i-e,a=i<t?this.src.charCodeAt(i):32,s=pu(u)||fu(String.fromCharCode(u)),l=pu(a)||fu(String.fromCharCode(a)),c=du(u),d=du(a),f=!d&&(!l||c||s),m=!c&&(!s||d||l);return{can_open:f&&(n||!m||s),can_close:m&&(n||!f||l),length:o}};Tu.prototype.Token=Ze;function _k(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function Sk(e,n){let t=e.pos;for(;t<e.posMax&&!_k(e.src.charCodeAt(t));)t++;return t===e.pos?!1:(n||(e.pending+=e.src.slice(e.pos,t)),e.pos=t,!0)}const Ck=/(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;function Ek(e,n){if(!e.md.options.linkify||e.linkLevel>0)return!1;const t=e.pos,r=e.posMax;if(t+3>r||e.src.charCodeAt(t)!==58||e.src.charCodeAt(t+1)!==47||e.src.charCodeAt(t+2)!==47)return!1;const u=e.pending.match(Ck);if(!u)return!1;const i=u[1],o=e.md.linkify.matchAtStart(e.src.slice(t-i.length));if(!o)return!1;let a=o.url;if(a.length<=i.length)return!1;a=a.replace(/\*+$/,"");const s=e.md.normalizeLink(a);if(!e.md.validateLink(s))return!1;if(!n){e.pending=e.pending.slice(0,-i.length);const l=e.push("link_open","a",1);l.attrs=[["href",s]],l.markup="linkify",l.info="auto";const c=e.push("text","",0);c.content=e.md.normalizeLinkText(a);const d=e.push("link_close","a",-1);d.markup="linkify",d.info="auto"}return e.pos+=a.length-i.length,!0}function Ak(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==10)return!1;const r=e.pending.length-1,u=e.posMax;if(!n)if(r>=0&&e.pending.charCodeAt(r)===32)if(r>=1&&e.pending.charCodeAt(r-1)===32){let i=r-1;for(;i>=1&&e.pending.charCodeAt(i-1)===32;)i--;e.pending=e.pending.slice(0,i),e.push("hardbreak","br",0)}else e.pending=e.pending.slice(0,-1),e.push("softbreak","br",0);else e.push("softbreak","br",0);for(t++;t<u&&B(e.src.charCodeAt(t));)t++;return e.pos=t,!0}const El=[];for(let e=0;e<256;e++)El.push(0);"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e){El[e.charCodeAt(0)]=1});function Dk(e,n){let t=e.pos;const r=e.posMax;if(e.src.charCodeAt(t)!==92||(t++,t>=r))return!1;let u=e.src.charCodeAt(t);if(u===10){for(n||e.push("hardbreak","br",0),t++;t<r&&(u=e.src.charCodeAt(t),!!B(u));)t++;return e.pos=t,!0}let i=e.src[t];if(u>=55296&&u<=56319&&t+1<r){const a=e.src.charCodeAt(t+1);a>=56320&&a<=57343&&(i+=e.src[t+1],t++)}const o="\\"+i;if(!n){const a=e.push("text_special","",0);u<256&&El[u]!==0?a.content=i:a.content=o,a.markup=o,a.info="escape"}return e.pos=t+1,!0}function Fk(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==96)return!1;const u=t;t++;const i=e.posMax;for(;t<i&&e.src.charCodeAt(t)===96;)t++;const o=e.src.slice(u,t),a=o.length;if(e.backticksScanned&&(e.backticks[a]||0)<=u)return n||(e.pending+=o),e.pos+=a,!0;let s=t,l;for(;(l=e.src.indexOf("`",s))!==-1;){for(s=l+1;s<i&&e.src.charCodeAt(s)===96;)s++;const c=s-l;if(c===a){if(!n){const d=e.push("code_inline","code",0);d.markup=o,d.content=e.src.slice(t,l).replace(/\n/g," ").replace(/^ (.+) $/,"$1")}return e.pos=s,!0}e.backticks[c]=l}return e.backticksScanned=!0,n||(e.pending+=o),e.pos+=a,!0}function Tk(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==126)return!1;const u=e.scanDelims(e.pos,!0);let i=u.length;const o=String.fromCharCode(r);if(i<2)return!1;let a;i%2&&(a=e.push("text","",0),a.content=o,i--);for(let s=0;s<i;s+=2)a=e.push("text","",0),a.content=o+o,e.delimiters.push({marker:r,length:0,token:e.tokens.length-1,end:-1,open:u.can_open,close:u.can_close});return e.pos+=u.length,!0}function kd(e,n){let t;const r=[],u=n.length;for(let i=0;i<u;i++){const o=n[i];if(o.marker!==126||o.end===-1)continue;const a=n[o.end];t=e.tokens[o.token],t.type="s_open",t.tag="s",t.nesting=1,t.markup="~~",t.content="",t=e.tokens[a.token],t.type="s_close",t.tag="s",t.nesting=-1,t.markup="~~",t.content="",e.tokens[a.token-1].type==="text"&&e.tokens[a.token-1].content==="~"&&r.push(a.token-1)}for(;r.length;){const i=r.pop();let o=i+1;for(;o<e.tokens.length&&e.tokens[o].type==="s_close";)o++;o--,i!==o&&(t=e.tokens[o],e.tokens[o]=e.tokens[i],e.tokens[i]=t)}}function Ik(e){const n=e.tokens_meta,t=e.tokens_meta.length;kd(e,e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&kd(e,n[r].delimiters)}const xh={tokenize:Tk,postProcess:Ik};function Pk(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==95&&r!==42)return!1;const u=e.scanDelims(e.pos,r===42);for(let i=0;i<u.length;i++){const o=e.push("text","",0);o.content=String.fromCharCode(r),e.delimiters.push({marker:r,length:u.length,token:e.tokens.length-1,end:-1,open:u.can_open,close:u.can_close})}return e.pos+=u.length,!0}function wd(e,n){const t=n.length;for(let r=t-1;r>=0;r--){const u=n[r];if(u.marker!==95&&u.marker!==42||u.end===-1)continue;const i=n[u.end],o=r>0&&n[r-1].end===u.end+1&&n[r-1].marker===u.marker&&n[r-1].token===u.token-1&&n[u.end+1].token===i.token+1,a=String.fromCharCode(u.marker),s=e.tokens[u.token];s.type=o?"strong_open":"em_open",s.tag=o?"strong":"em",s.nesting=1,s.markup=o?a+a:a,s.content="";const l=e.tokens[i.token];l.type=o?"strong_close":"em_close",l.tag=o?"strong":"em",l.nesting=-1,l.markup=o?a+a:a,l.content="",o&&(e.tokens[n[r-1].token].content="",e.tokens[n[u.end+1].token].content="",r--)}}function Nk(e){const n=e.tokens_meta,t=e.tokens_meta.length;wd(e,e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&wd(e,n[r].delimiters)}const vh={tokenize:Pk,postProcess:Nk};function Rk(e,n){let t,r,u,i,o="",a="",s=e.pos,l=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;const c=e.pos,d=e.posMax,f=e.pos+1,m=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(m<0)return!1;let p=m+1;if(p<d&&e.src.charCodeAt(p)===40){for(l=!1,p++;p<d&&(t=e.src.charCodeAt(p),!(!B(t)&&t!==10));p++);if(p>=d)return!1;if(s=p,u=e.md.helpers.parseLinkDestination(e.src,p,e.posMax),u.ok){for(o=e.md.normalizeLink(u.str),e.md.validateLink(o)?p=u.pos:o="",s=p;p<d&&(t=e.src.charCodeAt(p),!(!B(t)&&t!==10));p++);if(u=e.md.helpers.parseLinkTitle(e.src,p,e.posMax),p<d&&s!==p&&u.ok)for(a=u.str,p=u.pos;p<d&&(t=e.src.charCodeAt(p),!(!B(t)&&t!==10));p++);}(p>=d||e.src.charCodeAt(p)!==41)&&(l=!0),p++}if(l){if(typeof e.env.references>"u")return!1;if(p<d&&e.src.charCodeAt(p)===91?(s=p+1,p=e.md.helpers.parseLinkLabel(e,p),p>=0?r=e.src.slice(s,p++):p=m+1):p=m+1,r||(r=e.src.slice(f,m)),i=e.env.references[wo(r)],!i)return e.pos=c,!1;o=i.href,a=i.title}if(!n){e.pos=f,e.posMax=m;const x=e.push("link_open","a",1),v=[["href",o]];x.attrs=v,a&&v.push(["title",a]),e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push("link_close","a",-1)}return e.pos=p,e.posMax=d,!0}function Lk(e,n){let t,r,u,i,o,a,s,l,c="";const d=e.pos,f=e.posMax;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;const m=e.pos+2,p=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(p<0)return!1;if(i=p+1,i<f&&e.src.charCodeAt(i)===40){for(i++;i<f&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);if(i>=f)return!1;for(l=i,a=e.md.helpers.parseLinkDestination(e.src,i,e.posMax),a.ok&&(c=e.md.normalizeLink(a.str),e.md.validateLink(c)?i=a.pos:c=""),l=i;i<f&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);if(a=e.md.helpers.parseLinkTitle(e.src,i,e.posMax),i<f&&l!==i&&a.ok)for(s=a.str,i=a.pos;i<f&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);else s="";if(i>=f||e.src.charCodeAt(i)!==41)return e.pos=d,!1;i++}else{if(typeof e.env.references>"u")return!1;if(i<f&&e.src.charCodeAt(i)===91?(l=i+1,i=e.md.helpers.parseLinkLabel(e,i),i>=0?u=e.src.slice(l,i++):i=p+1):i=p+1,u||(u=e.src.slice(m,p)),o=e.env.references[wo(u)],!o)return e.pos=d,!1;c=o.href,s=o.title}if(!n){r=e.src.slice(m,p);const x=[];e.md.inline.parse(r,e.md,e.env,x);const v=e.push("image","img",0),y=[["src",c],["alt",""]];v.attrs=y,v.children=x,v.content=r,s&&y.push(["title",s])}return e.pos=i,e.posMax=f,!0}const jk=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,Ok=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;function Mk(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==60)return!1;const r=e.pos,u=e.posMax;for(;;){if(++t>=u)return!1;const o=e.src.charCodeAt(t);if(o===60)return!1;if(o===62)break}const i=e.src.slice(r+1,t);if(Ok.test(i)){const o=e.md.normalizeLink(i);if(!e.md.validateLink(o))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",o]],a.markup="autolink",a.info="auto";const s=e.push("text","",0);s.content=e.md.normalizeLinkText(i);const l=e.push("link_close","a",-1);l.markup="autolink",l.info="auto"}return e.pos+=i.length+2,!0}if(jk.test(i)){const o=e.md.normalizeLink("mailto:"+i);if(!e.md.validateLink(o))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",o]],a.markup="autolink",a.info="auto";const s=e.push("text","",0);s.content=e.md.normalizeLinkText(i);const l=e.push("link_close","a",-1);l.markup="autolink",l.info="auto"}return e.pos+=i.length+2,!0}return!1}function Bk(e){return/^<a[>\s]/i.test(e)}function zk(e){return/^<\/a\s*>/i.test(e)}function Hk(e){const n=e|32;return n>=97&&n<=122}function Uk(e,n){if(!e.md.options.html)return!1;const t=e.posMax,r=e.pos;if(e.src.charCodeAt(r)!==60||r+2>=t)return!1;const u=e.src.charCodeAt(r+1);if(u!==33&&u!==63&&u!==47&&!Hk(u))return!1;const i=e.src.slice(r).match(yk);if(!i)return!1;if(!n){const o=e.push("html_inline","",0);o.content=i[0],Bk(o.content)&&e.linkLevel++,zk(o.content)&&e.linkLevel--}return e.pos+=i[0].length,!0}const $k=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,qk=/^&([a-z][a-z0-9]{1,31});/i;function Gk(e,n){const t=e.pos,r=e.posMax;if(e.src.charCodeAt(t)!==38||t+1>=r)return!1;if(e.src.charCodeAt(t+1)===35){const i=e.src.slice(t).match($k);if(i){if(!n){const o=i[1][0].toLowerCase()==="x"?parseInt(i[1].slice(1),16):parseInt(i[1],10),a=e.push("text_special","",0);a.content=Sl(o)?Ki(o):Ki(65533),a.markup=i[0],a.info="entity"}return e.pos+=i[0].length,!0}}else{const i=e.src.slice(t).match(qk);if(i){const o=fh(i[0]);if(o!==i[0]){if(!n){const a=e.push("text_special","",0);a.content=o,a.markup=i[0],a.info="entity"}return e.pos+=i[0].length,!0}}}return!1}function _d(e){const n={},t=e.length;if(!t)return;let r=0,u=-2;const i=[];for(let o=0;o<t;o++){const a=e[o];if(i.push(0),(e[r].marker!==a.marker||u!==a.token-1)&&(r=o),u=a.token,a.length=a.length||0,!a.close)continue;n.hasOwnProperty(a.marker)||(n[a.marker]=[-1,-1,-1,-1,-1,-1]);const s=n[a.marker][(a.open?3:0)+a.length%3];let l=r-i[r]-1,c=l;for(;l>s;l-=i[l]+1){const d=e[l];if(d.marker===a.marker&&d.open&&d.end<0){let f=!1;if((d.close||a.open)&&(d.length+a.length)%3===0&&(d.length%3!==0||a.length%3!==0)&&(f=!0),!f){const m=l>0&&!e[l-1].open?i[l-1]+1:0;i[o]=o-l+m,i[l]=m,a.open=!1,d.end=o,d.close=!1,c=-1,u=-2;break}}}c!==-1&&(n[a.marker][(a.open?3:0)+(a.length||0)%3]=c)}}function Wk(e){const n=e.tokens_meta,t=e.tokens_meta.length;_d(e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&_d(n[r].delimiters)}function Vk(e){let n,t,r=0;const u=e.tokens,i=e.tokens.length;for(n=t=0;n<i;n++)u[n].nesting<0&&r--,u[n].level=r,u[n].nesting>0&&r++,u[n].type==="text"&&n+1<i&&u[n+1].type==="text"?u[n+1].content=u[n].content+u[n+1].content:(n!==t&&(u[t]=u[n]),t++);n!==t&&(u.length=t)}const oa=[["text",Sk],["linkify",Ek],["newline",Ak],["escape",Dk],["backticks",Fk],["strikethrough",xh.tokenize],["emphasis",vh.tokenize],["link",Rk],["image",Lk],["autolink",Mk],["html_inline",Uk],["entity",Gk]],aa=[["balance_pairs",Wk],["strikethrough",xh.postProcess],["emphasis",vh.postProcess],["fragments_join",Vk]];function Iu(){this.ruler=new Ae;for(let e=0;e<oa.length;e++)this.ruler.push(oa[e][0],oa[e][1]);this.ruler2=new Ae;for(let e=0;e<aa.length;e++)this.ruler2.push(aa[e][0],aa[e][1])}Iu.prototype.skipToken=function(e){const n=e.pos,t=this.ruler.getRules(""),r=t.length,u=e.md.options.maxNesting,i=e.cache;if(typeof i[n]<"u"){e.pos=i[n];return}let o=!1;if(e.level<u){for(let a=0;a<r;a++)if(e.level++,o=t[a](e,!0),e.level--,o){if(n>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}else e.pos=e.posMax;o||e.pos++,i[n]=e.pos};Iu.prototype.tokenize=function(e){const n=this.ruler.getRules(""),t=n.length,r=e.posMax,u=e.md.options.maxNesting;for(;e.pos<r;){const i=e.pos;let o=!1;if(e.level<u){for(let a=0;a<t;a++)if(o=n[a](e,!1),o){if(i>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}if(o){if(e.pos>=r)break;continue}e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()};Iu.prototype.parse=function(e,n,t,r){const u=new this.State(e,n,t,r);this.tokenize(u);const i=this.ruler2.getRules(""),o=i.length;for(let a=0;a<o;a++)i[a](u)};Iu.prototype.State=Tu;function Qk(e){const n={};e=e||{},n.src_Any=ah.source,n.src_Cc=sh.source,n.src_Z=ch.source,n.src_P=wl.source,n.src_ZPCc=[n.src_Z,n.src_P,n.src_Cc].join("|"),n.src_ZCc=[n.src_Z,n.src_Cc].join("|");const t="[><｜]";return n.src_pseudo_letter="(?:(?!"+t+"|"+n.src_ZPCc+")"+n.src_Any+")",n.src_ip4="(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)",n.src_auth="(?:(?:(?!"+n.src_ZCc+"|[@/\\[\\]()]).)+@)?",n.src_port="(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?",n.src_host_terminator="(?=$|"+t+"|"+n.src_ZPCc+")(?!"+(e["---"]?"-(?!--)|":"-|")+"_|:\\d|\\.-|\\.(?!$|"+n.src_ZPCc+"))",n.src_path="(?:[/?#](?:(?!"+n.src_ZCc+"|"+t+`|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!`+n.src_ZCc+"|\\]).)*\\]|\\((?:(?!"+n.src_ZCc+"|[)]).)*\\)|\\{(?:(?!"+n.src_ZCc+'|[}]).)*\\}|\\"(?:(?!'+n.src_ZCc+`|["]).)+\\"|\\'(?:(?!`+n.src_ZCc+"|[']).)+\\'|\\'(?="+n.src_pseudo_letter+"|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!"+n.src_ZCc+"|[.]|$)|"+(e["---"]?"\\-(?!--(?:[^-]|$))(?:-*)|":"\\-+|")+",(?!"+n.src_ZCc+"|$)|;(?!"+n.src_ZCc+"|$)|\\!+(?!"+n.src_ZCc+"|[!]|$)|\\?(?!"+n.src_ZCc+"|[?]|$))+|\\/)?",n.src_email_name='[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*',n.src_xn="xn--[a-z0-9\\-]{1,59}",n.src_domain_root="(?:"+n.src_xn+"|"+n.src_pseudo_letter+"{1,63})",n.src_domain="(?:"+n.src_xn+"|(?:"+n.src_pseudo_letter+")|(?:"+n.src_pseudo_letter+"(?:-|"+n.src_pseudo_letter+"){0,61}"+n.src_pseudo_letter+"))",n.src_host="(?:(?:(?:(?:"+n.src_domain+")\\.)*"+n.src_domain+"))",n.tpl_host_fuzzy="(?:"+n.src_ip4+"|(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%)))",n.tpl_host_no_ip_fuzzy="(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%))",n.src_host_strict=n.src_host+n.src_host_terminator,n.tpl_host_fuzzy_strict=n.tpl_host_fuzzy+n.src_host_terminator,n.src_host_port_strict=n.src_host+n.src_port+n.src_host_terminator,n.tpl_host_port_fuzzy_strict=n.tpl_host_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_port_no_ip_fuzzy_strict=n.tpl_host_no_ip_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_fuzzy_test="localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:"+n.src_ZPCc+"|>|$))",n.tpl_email_fuzzy="(^|"+t+'|"|\\(|'+n.src_ZCc+")("+n.src_email_name+"@"+n.tpl_host_fuzzy_strict+")",n.tpl_link_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_fuzzy_strict+n.src_path+")",n.tpl_link_no_ip_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_no_ip_fuzzy_strict+n.src_path+")",n}function cs(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){t&&Object.keys(t).forEach(function(r){e[r]=t[r]})}),e}function So(e){return Object.prototype.toString.call(e)}function Yk(e){return So(e)==="[object String]"}function Kk(e){return So(e)==="[object Object]"}function Jk(e){return So(e)==="[object RegExp]"}function Sd(e){return So(e)==="[object Function]"}function Zk(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}const kh={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1};function Xk(e){return Object.keys(e||{}).reduce(function(n,t){return n||kh.hasOwnProperty(t)},!1)}const e6={"http:":{validate:function(e,n,t){const r=e.slice(n);return t.re.http||(t.re.http=new RegExp("^\\/\\/"+t.re.src_auth+t.re.src_host_port_strict+t.re.src_path,"i")),t.re.http.test(r)?r.match(t.re.http)[0].length:0}},"https:":"http:","ftp:":"http:","//":{validate:function(e,n,t){const r=e.slice(n);return t.re.no_http||(t.re.no_http=new RegExp("^"+t.re.src_auth+"(?:localhost|(?:(?:"+t.re.src_domain+")\\.)+"+t.re.src_domain_root+")"+t.re.src_port+t.re.src_host_terminator+t.re.src_path,"i")),t.re.no_http.test(r)?n>=3&&e[n-3]===":"||n>=3&&e[n-3]==="/"?0:r.match(t.re.no_http)[0].length:0}},"mailto:":{validate:function(e,n,t){const r=e.slice(n);return t.re.mailto||(t.re.mailto=new RegExp("^"+t.re.src_email_name+"@"+t.re.src_host_strict,"i")),t.re.mailto.test(r)?r.match(t.re.mailto)[0].length:0}}},n6="a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",t6="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");function r6(e){e.__index__=-1,e.__text_cache__=""}function u6(e){return function(n,t){const r=n.slice(t);return e.test(r)?r.match(e)[0].length:0}}function Cd(){return function(e,n){n.normalize(e)}}function Ji(e){const n=e.re=Qk(e.__opts__),t=e.__tlds__.slice();e.onCompile(),e.__tlds_replaced__||t.push(n6),t.push(n.src_xn),n.src_tlds=t.join("|");function r(a){return a.replace("%TLDS%",n.src_tlds)}n.email_fuzzy=RegExp(r(n.tpl_email_fuzzy),"i"),n.link_fuzzy=RegExp(r(n.tpl_link_fuzzy),"i"),n.link_no_ip_fuzzy=RegExp(r(n.tpl_link_no_ip_fuzzy),"i"),n.host_fuzzy_test=RegExp(r(n.tpl_host_fuzzy_test),"i");const u=[];e.__compiled__={};function i(a,s){throw new Error('(LinkifyIt) Invalid schema "'+a+'": '+s)}Object.keys(e.__schemas__).forEach(function(a){const s=e.__schemas__[a];if(s===null)return;const l={validate:null,link:null};if(e.__compiled__[a]=l,Kk(s)){Jk(s.validate)?l.validate=u6(s.validate):Sd(s.validate)?l.validate=s.validate:i(a,s),Sd(s.normalize)?l.normalize=s.normalize:s.normalize?i(a,s):l.normalize=Cd();return}if(Yk(s)){u.push(a);return}i(a,s)}),u.forEach(function(a){e.__compiled__[e.__schemas__[a]]&&(e.__compiled__[a].validate=e.__compiled__[e.__schemas__[a]].validate,e.__compiled__[a].normalize=e.__compiled__[e.__schemas__[a]].normalize)}),e.__compiled__[""]={validate:null,normalize:Cd()};const o=Object.keys(e.__compiled__).filter(function(a){return a.length>0&&e.__compiled__[a]}).map(Zk).join("|");e.re.schema_test=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+o+")","i"),e.re.schema_search=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+o+")","ig"),e.re.schema_at_start=RegExp("^"+e.re.schema_search.source,"i"),e.re.pretest=RegExp("("+e.re.schema_test.source+")|("+e.re.host_fuzzy_test.source+")|@","i"),r6(e)}function i6(e,n){const t=e.__index__,r=e.__last_index__,u=e.__text_cache__.slice(t,r);this.schema=e.__schema__.toLowerCase(),this.index=t+n,this.lastIndex=r+n,this.raw=u,this.text=u,this.url=u}function ds(e,n){const t=new i6(e,n);return e.__compiled__[t.schema].normalize(t,e),t}function Pe(e,n){if(!(this instanceof Pe))return new Pe(e,n);n||Xk(e)&&(n=e,e={}),this.__opts__=cs({},kh,n),this.__index__=-1,this.__last_index__=-1,this.__schema__="",this.__text_cache__="",this.__schemas__=cs({},e6,e),this.__compiled__={},this.__tlds__=t6,this.__tlds_replaced__=!1,this.re={},Ji(this)}Pe.prototype.add=function(n,t){return this.__schemas__[n]=t,Ji(this),this};Pe.prototype.set=function(n){return this.__opts__=cs(this.__opts__,n),this};Pe.prototype.test=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return!1;let t,r,u,i,o,a,s,l,c;if(this.re.schema_test.test(n)){for(s=this.re.schema_search,s.lastIndex=0;(t=s.exec(n))!==null;)if(i=this.testSchemaAt(n,t[2],s.lastIndex),i){this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+i;break}}return this.__opts__.fuzzyLink&&this.__compiled__["http:"]&&(l=n.search(this.re.host_fuzzy_test),l>=0&&(this.__index__<0||l<this.__index__)&&(r=n.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy))!==null&&(o=r.index+r[1].length,(this.__index__<0||o<this.__index__)&&(this.__schema__="",this.__index__=o,this.__last_index__=r.index+r[0].length))),this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"]&&(c=n.indexOf("@"),c>=0&&(u=n.match(this.re.email_fuzzy))!==null&&(o=u.index+u[1].length,a=u.index+u[0].length,(this.__index__<0||o<this.__index__||o===this.__index__&&a>this.__last_index__)&&(this.__schema__="mailto:",this.__index__=o,this.__last_index__=a))),this.__index__>=0};Pe.prototype.pretest=function(n){return this.re.pretest.test(n)};Pe.prototype.testSchemaAt=function(n,t,r){return this.__compiled__[t.toLowerCase()]?this.__compiled__[t.toLowerCase()].validate(n,r,this):0};Pe.prototype.match=function(n){const t=[];let r=0;this.__index__>=0&&this.__text_cache__===n&&(t.push(ds(this,r)),r=this.__last_index__);let u=r?n.slice(r):n;for(;this.test(u);)t.push(ds(this,r)),u=u.slice(this.__last_index__),r+=this.__last_index__;return t.length?t:null};Pe.prototype.matchAtStart=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return null;const t=this.re.schema_at_start.exec(n);if(!t)return null;const r=this.testSchemaAt(n,t[2],t[0].length);return r?(this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+r,ds(this,0)):null};Pe.prototype.tlds=function(n,t){return n=Array.isArray(n)?n:[n],t?(this.__tlds__=this.__tlds__.concat(n).sort().filter(function(r,u,i){return r!==i[u-1]}).reverse(),Ji(this),this):(this.__tlds__=n.slice(),this.__tlds_replaced__=!0,Ji(this),this)};Pe.prototype.normalize=function(n){n.schema||(n.url="http://"+n.url),n.schema==="mailto:"&&!/^mailto:/i.test(n.url)&&(n.url="mailto:"+n.url)};Pe.prototype.onCompile=function(){};const Jt=2147483647,rn=36,Al=1,hu=26,o6=38,a6=700,wh=72,_h=128,Sh="-",s6=/^xn--/,l6=/[^\0-\x7F]/,c6=/[\x2E\u3002\uFF0E\uFF61]/g,d6={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},sa=rn-Al,un=Math.floor,la=String.fromCharCode;function Ln(e){throw new RangeError(d6[e])}function f6(e,n){const t=[];let r=e.length;for(;r--;)t[r]=n(e[r]);return t}function Ch(e,n){const t=e.split("@");let r="";t.length>1&&(r=t[0]+"@",e=t[1]),e=e.replace(c6,".");const u=e.split("."),i=f6(u,n).join(".");return r+i}function p6(e){const n=[];let t=0;const r=e.length;for(;t<r;){const u=e.charCodeAt(t++);if(u>=55296&&u<=56319&&t<r){const i=e.charCodeAt(t++);(i&64512)==56320?n.push(((u&1023)<<10)+(i&1023)+65536):(n.push(u),t--)}else n.push(u)}return n}const h6=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:rn},Ed=function(e,n){return e+22+75*(e<26)-((n!=0)<<5)},Eh=function(e,n,t){let r=0;for(e=t?un(e/a6):e>>1,e+=un(e/n);e>sa*hu>>1;r+=rn)e=un(e/sa);return un(r+(sa+1)*e/(e+o6))},m6=function(e){const n=[],t=e.length;let r=0,u=_h,i=wh,o=e.lastIndexOf(Sh);o<0&&(o=0);for(let a=0;a<o;++a)e.charCodeAt(a)>=128&&Ln("not-basic"),n.push(e.charCodeAt(a));for(let a=o>0?o+1:0;a<t;){const s=r;for(let c=1,d=rn;;d+=rn){a>=t&&Ln("invalid-input");const f=h6(e.charCodeAt(a++));f>=rn&&Ln("invalid-input"),f>un((Jt-r)/c)&&Ln("overflow"),r+=f*c;const m=d<=i?Al:d>=i+hu?hu:d-i;if(f<m)break;const p=rn-m;c>un(Jt/p)&&Ln("overflow"),c*=p}const l=n.length+1;i=Eh(r-s,l,s==0),un(r/l)>Jt-u&&Ln("overflow"),u+=un(r/l),r%=l,n.splice(r++,0,u)}return String.fromCodePoint(...n)},g6=function(e){const n=[];e=p6(e);const t=e.length;let r=_h,u=0,i=wh;for(const s of e)s<128&&n.push(la(s));const o=n.length;let a=o;for(o&&n.push(Sh);a<t;){let s=Jt;for(const c of e)c>=r&&c<s&&(s=c);const l=a+1;s-r>un((Jt-u)/l)&&Ln("overflow"),u+=(s-r)*l,r=s;for(const c of e)if(c<r&&++u>Jt&&Ln("overflow"),c===r){let d=u;for(let f=rn;;f+=rn){const m=f<=i?Al:f>=i+hu?hu:f-i;if(d<m)break;const p=d-m,x=rn-m;n.push(la(Ed(m+p%x,0))),d=un(p/x)}n.push(la(Ed(d,0))),i=Eh(u,l,a===o),u=0,++a}++u,++r}return n.join("")},y6=function(e){return Ch(e,function(n){return s6.test(n)?m6(n.slice(4).toLowerCase()):n})},b6=function(e){return Ch(e,function(n){return l6.test(n)?"xn--"+g6(n):n})},Ah={toASCII:b6,toUnicode:y6},x6={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},v6={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","fragments_join"]}}},k6={options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","fragments_join"]}}},w6={default:x6,zero:v6,commonmark:k6},_6=/^(vbscript|javascript|file|data):/,S6=/^data:image\/(gif|png|jpeg|webp);/;function C6(e){const n=e.trim().toLowerCase();return _6.test(n)?S6.test(n):!0}const Dh=["http:","https:","mailto:"];function E6(e){const n=kl(e,!0);if(n.hostname&&(!n.protocol||Dh.indexOf(n.protocol)>=0))try{n.hostname=Ah.toASCII(n.hostname)}catch{}return Fu(vl(n))}function A6(e){const n=kl(e,!0);if(n.hostname&&(!n.protocol||Dh.indexOf(n.protocol)>=0))try{n.hostname=Ah.toUnicode(n.hostname)}catch{}return lr(vl(n),lr.defaultChars+"%")}function Ue(e,n){if(!(this instanceof Ue))return new Ue(e,n);n||_l(e)||(n=e||{},e="default"),this.inline=new Iu,this.block=new _o,this.core=new Cl,this.renderer=new yr,this.linkify=new Pe,this.validateLink=C6,this.normalizeLink=E6,this.normalizeLinkText=A6,this.utils=Av,this.helpers=ko({},Iv),this.options={},this.configure(e),n&&this.set(n)}Ue.prototype.set=function(e){return ko(this.options,e),this};Ue.prototype.configure=function(e){const n=this;if(_l(e)){const t=e;if(e=w6[t],!e)throw new Error('Wrong `markdown-it` preset "'+t+'", check name')}if(!e)throw new Error("Wrong `markdown-it` preset, can't be empty");return e.options&&n.set(e.options),e.components&&Object.keys(e.components).forEach(function(t){e.components[t].rules&&n[t].ruler.enableOnly(e.components[t].rules),e.components[t].rules2&&n[t].ruler2.enableOnly(e.components[t].rules2)}),this};Ue.prototype.enable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(u){t=t.concat(this[u].ruler.enable(e,!0))},this),t=t.concat(this.inline.ruler2.enable(e,!0));const r=e.filter(function(u){return t.indexOf(u)<0});if(r.length&&!n)throw new Error("MarkdownIt. Failed to enable unknown rule(s): "+r);return this};Ue.prototype.disable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(u){t=t.concat(this[u].ruler.disable(e,!0))},this),t=t.concat(this.inline.ruler2.disable(e,!0));const r=e.filter(function(u){return t.indexOf(u)<0});if(r.length&&!n)throw new Error("MarkdownIt. Failed to disable unknown rule(s): "+r);return this};Ue.prototype.use=function(e){const n=[this].concat(Array.prototype.slice.call(arguments,1));return e.apply(e,n),this};Ue.prototype.parse=function(e,n){if(typeof e!="string")throw new Error("Input data should be a String");const t=new this.core.State(e,this,n);return this.core.process(t),t.tokens};Ue.prototype.render=function(e,n){return n=n||{},this.renderer.render(this.parse(e,n),this.options,n)};Ue.prototype.parseInline=function(e,n){const t=new this.core.State(e,this,n);return t.inlineMode=!0,this.core.process(t),t.tokens};Ue.prototype.renderInline=function(e,n){return n=n||{},this.renderer.render(this.parseInline(e,n),this.options,n)};const D6={"airgapped-supply-chain-trust":["/diagrams/airgapped-supply-chain-trust/0.svg","/diagrams/airgapped-supply-chain-trust/1.svg","/diagrams/airgapped-supply-chain-trust/2.svg","/diagrams/airgapped-supply-chain-trust/3.svg","/diagrams/airgapped-supply-chain-trust/4.svg","/diagrams/airgapped-supply-chain-trust/5.svg","/diagrams/airgapped-supply-chain-trust/6.svg"],"android-skill-router":["/diagrams/android-skill-router/0.svg"],"enqueue-retry-dedup":["/diagrams/enqueue-retry-dedup/0.svg","/diagrams/enqueue-retry-dedup/1.svg"],"go-fsync-data-loss":["/diagrams/go-fsync-data-loss/0.svg","/diagrams/go-fsync-data-loss/1.svg"],"interacitve-computing-environments":["/diagrams/interacitve-computing-environments/0.svg"],"three-ways-chaos-tests-lie":["/diagrams/three-ways-chaos-tests-lie/0.svg","/diagrams/three-ways-chaos-tests-lie/1.svg","/diagrams/three-ways-chaos-tests-lie/2.svg"]},F6=320,T6=new Set(["","text","txt","plain","plaintext"]);function I6(e){return typeof e=="string"?e.split("T")[0]:e instanceof Date?e.toISOString().split("T")[0]:String(e).split("T")[0]}function P6(e,n="Diagram"){const t=n.replace(/"/g,"&quot;"),r=e.replace(/"/g,"&quot;");return`<figure class="mermaid-figure" data-diagram-src="${r}" role="button" tabindex="0" aria-label="Expand diagram">
  <div class="mermaid-scroll">
    <img src="${r}" alt="${t}" class="mermaid-diagram" loading="lazy" draggable="false" />
  </div>
  <span class="mermaid-expand-hint">Click to expand</span>
</figure>`}function N6(e){return e.toLowerCase().replace(/<[^>]+>/g,"").replace(/[^a-z0-9\s-]/g,"").trim().replace(/\s+/g,"-").replace(/-+/g,"-")||"section"}function ca(e){return((e==null?void 0:e.children)??[]).filter(n=>n.type==="text"||n.type==="code_inline").map(n=>n.content).join("")}function R6(e){const n=(e==null?void 0:e.children)??[];return n.length<3?!1:n.filter(r=>r.type==="em_open").length===1&&n[0].type==="em_open"&&n[n.length-1].type==="em_close"}function L6(e=[],n=[]){let t=0;const r=new Ue({html:!0,breaks:!0,linkify:!0,typographer:!0});return r.core.ruler.push("post_structure",u=>{var s;const i=u.tokens,o=new Map;let a=!0;for(let l=0;l<i.length;l++){const c=i[l];if(c.type==="heading_open"&&(c.tag==="h2"||c.tag==="h3")){const d=ca(i[l+1]),f=N6(d),m=o.get(f)??0;o.set(f,m+1);const p=m?`${f}-${m+1}`:f;c.attrSet("id",p),c.tag==="h2"&&n.push({id:p,text:d})}if(c.type==="paragraph_open"&&c.level===0){const d=i[l+1];if(R6(d)){const f=/^figure:/i.test(ca(d).trim());c.attrJoin("class",f?"post-caption":"post-aside")}else a&&ca(d).length<=F6&&((s=i[l+3])==null?void 0:s.type)==="paragraph_open"&&c.attrJoin("class","post-lede")}c.level===0&&c.nesting!==-1&&c.type!=="inline"&&(a&&c.type==="heading_open"&&c.tag==="h1"||(a=!1))}}),r.renderer.rules.table_open=()=>`<div class="table-scroll"><table>
`,r.renderer.rules.table_close=()=>`</table></div>
`,r.renderer.rules.fence=(u,i)=>{const o=u[i],a=(o.info||"").trim().split(/\s+/)[0].toLowerCase();if(a==="mermaid"){const c=e[t++];return c?P6(c):`<div class="mermaid">
${r.utils.escapeHtml(o.content)}
</div>`}const s=T6.has(a)?"":r.utils.escapeHtml(a),l=a?` class="language-${r.utils.escapeHtml(a)}"`:"";return`<div class="code-block">
  <div class="code-block-bar"><span class="code-block-lang">${s}</span><button type="button" class="code-copy" aria-label="Copy code">Copy</button></div>
  <pre><code${l}>${r.utils.escapeHtml(o.content)}</code></pre>
</div>
`},r}function j6(e,n){const t=D6[n]??[],r=[];return{html:L6(t,r).render(e).replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i,""),headings:r}}function Fh(e,n){const{attributes:t,body:r}=z3(n),{html:u,headings:i}=j6(r,e);return{slug:e,title:t.title,date:I6(t.date),content:u,headings:i,description:t.description||r.slice(0,150)+"...",tag:t.tag,ogImage:t.ogImage,isNew:new Date(t.date)>new Date(Date.now()-7*24*60*60*1e3)}}async function Th(){return Object.entries(Object.assign({"../content/blog/airgapped-supply-chain-trust.md":hp,"../content/blog/android-skill-router.md":mp,"../content/blog/blog-ssh-executor.md":gp,"../content/blog/enqueue-retry-dedup.md":yp,"../content/blog/fuss-t4-data-loss-bug.md":bp,"../content/blog/go-fsync-data-loss.md":xp,"../content/blog/interacitve-computing-environments.md":vp,"../content/blog/kriyanshii.md":kp,"../content/blog/open-source-contributions.md":wp,"../content/blog/partial-success.md":_p,"../content/blog/three-ways-chaos-tests-lie.md":Sp})).map(([t,r])=>{if(typeof r!="string")return console.error("Unexpected content type for",t),null;const i=(t.split("/").pop()||"").replace(/\.md$/,"");try{return Fh(i,r)}catch(o){return console.error("Error processing",t,o),null}}).filter(t=>t!==null).sort((t,r)=>new Date(r.date).getTime()-new Date(t.date).getTime())}async function O6(e){const n=Object.assign({"../content/blog/airgapped-supply-chain-trust.md":hp,"../content/blog/android-skill-router.md":mp,"../content/blog/blog-ssh-executor.md":gp,"../content/blog/enqueue-retry-dedup.md":yp,"../content/blog/fuss-t4-data-loss-bug.md":bp,"../content/blog/go-fsync-data-loss.md":xp,"../content/blog/interacitve-computing-environments.md":vp,"../content/blog/kriyanshii.md":kp,"../content/blog/open-source-contributions.md":wp,"../content/blog/partial-success.md":_p,"../content/blog/three-ways-chaos-tests-lie.md":Sp}),t=Object.keys(n).find(u=>u.endsWith(`/${e}.md`));if(!t)return null;const r=n[t];if(typeof r!="string")return null;try{return Fh(e,r)}catch(u){return console.error("Error processing",t,u),null}}const Ad=[{href:ap,label:"GitHub",Icon:Y2},{href:op,label:"LinkedIn",Icon:J2},{href:cy,label:"X",Icon:iy}];function M6(){const[e,n]=w.useState(null);return w.useEffect(()=>{let t=!1;return(async()=>{try{const u=await Th();if(t)return;n(u.find(i=>i.isNew)??null)}catch(u){console.error("Error loading latest blog post:",u)}})(),()=>{t=!0}},[]),b.jsxs("main",{className:`${cn} pb-24`,children:[b.jsx(Et,{title:Sy,description:dp,canonical:`${hn}/`}),b.jsxs("header",{className:"hero-fade-in pb-20 pt-6 sm:pt-12",children:[b.jsxs("p",{className:"mb-6 inline-flex items-center gap-2 text-[13px] text-emerald-800 dark:text-emerald-300",children:[b.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to backend, Go and platform roles"]}),b.jsx("h1",{className:"font-serif text-6xl tracking-tight text-gray-900 dark:text-white sm:text-7xl",children:"Kriyanshi"}),b.jsx("p",{className:"mt-5 max-w-[30ch] font-serif text-[26px] leading-[1.25] text-gray-700 dark:text-gray-300 sm:text-[32px]",children:"I build backend and platform systems: workflow engines, job queues, and pipelines for weather-satellite data."}),b.jsx("p",{className:`mt-6 max-w-[60ch] ${tn}`,children:"Independent since August 2026. Before that, software engineer at Matrix Business, Cloudraft and ISRO's Space Applications Centre. Top contributor to Dagu, with merged work in Ray and Temporal."}),b.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-x-5 gap-y-3",children:[b.jsx("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300",children:"Resume"}),b.jsx("a",{href:`mailto:${gi}`,className:"rounded-md border border-gray-300 px-4 py-2 text-[13px] font-medium text-gray-800 transition-colors hover:border-gray-900 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-300",children:"Email me"}),b.jsx("div",{className:"flex items-center gap-4",children:Ad.map(({href:t,label:r,Icon:u})=>b.jsx("a",{href:t,target:"_blank",rel:"noopener noreferrer","aria-label":r,className:"p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",children:b.jsx(u,{size:17})},t))})]})]}),e&&b.jsxs(Me,{to:`/blog/${e.slug}`,className:"group mb-24 block max-w-[62ch] border-l-2 border-blue-600 py-1 pl-5 dark:border-blue-400",children:[b.jsx("p",{className:"mb-1.5 text-xs text-blue-700 dark:text-blue-300",children:"New on the blog"}),b.jsx("p",{className:"font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300",children:e.title}),b.jsx("p",{className:`mt-1.5 line-clamp-2 ${tn}`,children:e.description})]}),b.jsxs("section",{className:"mb-24",children:[b.jsx(Xu,{title:"Experience"}),b.jsx(Ly,{items:fy})]}),b.jsxs("section",{className:"mb-24",children:[b.jsx(Xu,{title:"Open source",intro:b.jsxs(b.Fragment,{children:[b.jsx("a",{href:ly,target:"_blank",rel:"noopener noreferrer",className:"text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300",children:"42 merged pull requests"})," ","as author, plus 4 co-authored with the Dagu maintainer, across workflow and distributed-systems projects."]}),action:b.jsx(Me,{to:"/opensource",className:xn,children:"All contributions"})}),b.jsx("ul",{className:"space-y-8",children:dy.map(t=>b.jsxs("li",{className:ir,children:[b.jsx("p",{className:su,children:t.count}),b.jsxs("div",{className:"min-w-0",children:[b.jsx("h3",{className:qi,children:b.jsx("a",{href:t.href,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:t.project})}),b.jsx("p",{className:`mt-1.5 max-w-[62ch] ${tn}`,children:t.detail})]})]},t.project))})]}),b.jsxs("section",{className:"mb-24",children:[b.jsx(Xu,{title:"Projects",action:b.jsx(Me,{to:"/projects",className:xn,children:"All projects"})}),b.jsx(fp,{items:py})]}),b.jsxs("section",{className:"mb-24",children:[b.jsx(Xu,{title:"Talks",action:b.jsx(Me,{to:"/talks",className:xn,children:"All talks"})}),b.jsx("ul",{className:"space-y-8",children:sp.map(t=>b.jsxs("li",{className:ir,children:[b.jsx("p",{className:su,children:t.year}),b.jsxs("div",{className:"min-w-0",children:[b.jsx("h3",{className:qi,children:b.jsx("a",{href:t.link,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:t.title})}),b.jsx("p",{className:`mt-1.5 ${tn}`,children:t.description})]})]},t.link))})]}),b.jsxs("section",{className:"border-t border-gray-200 pt-14 dark:border-gray-800",children:[b.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:"Get in touch"}),b.jsx("p",{className:`mt-2 max-w-[60ch] ${tn}`,children:"I'm looking for backend, Go and platform roles. Email is the fastest way to reach me."}),b.jsx("a",{href:`mailto:${gi}`,className:"mt-6 inline-block break-all font-serif text-2xl text-gray-900 underline decoration-gray-300 decoration-1 underline-offset-[6px] transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300 sm:text-[32px]",children:gi}),b.jsxs("div",{className:"mt-6 flex flex-wrap gap-x-5 gap-y-2",children:[b.jsx("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:xn,children:"Resume"}),Ad.map(({href:t,label:r})=>b.jsx("a",{href:t,target:"_blank",rel:"noopener noreferrer",className:xn,children:r},t))]})]})]})}function Ih({className:e=""}){return b.jsxs("aside",{className:`border-t border-gray-100 pt-8 dark:border-gray-800 ${e}`.trim(),children:[b.jsxs("div",{className:"mb-3 flex flex-wrap items-center gap-2",children:[b.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",children:[b.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to work"]}),b.jsx("span",{className:"text-[12px] text-gray-500 dark:text-gray-500",children:"Backend, Go and platform roles"})]}),b.jsx("p",{className:"mb-4 max-w-xl text-[13px] leading-relaxed text-gray-600 dark:text-gray-400",children:dp}),b.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]",children:[b.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:["Resume",b.jsx(au,{size:12})]}),b.jsx(Me,{to:"/",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"About"}),b.jsx("a",{href:`mailto:${gi}`,className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"Email"}),b.jsx("a",{href:op,target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"LinkedIn"}),b.jsx("a",{href:"https://github.com/kriyanshii",target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"GitHub"})]})]})}function Pu({title:e,intro:n,children:t}){return b.jsxs("header",{className:"hero-fade-in mb-16 pt-6",children:[b.jsx("h1",{className:"font-serif text-5xl tracking-tight text-gray-900 dark:text-white",children:e}),n&&b.jsx("p",{className:"mt-4 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n}),t]})}function B6(){const[e,n]=w.useState([]),[t,r]=w.useState(new Set),u=a=>new Date(a).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});w.useEffect(()=>{const a=localStorage.getItem("visitedPosts");a&&r(new Set(JSON.parse(a)))},[]),w.useEffect(()=>{(async()=>{try{const s=await Th();n(s)}catch(s){console.error("Error loading posts:",s)}})()},[]);const i=a=>{const s=new Set(t).add(a);r(s),localStorage.setItem("visitedPosts",JSON.stringify(Array.from(s)))},o=a=>{switch(a){case"Tech":return"text-blue-700 dark:text-blue-300";case"Life":return"text-emerald-700 dark:text-emerald-300";case"Other":return"text-purple-700 dark:text-purple-300"}};return b.jsxs("div",{className:`${cn} pb-24`,children:[b.jsx(Et,{title:"Blog",description:"Thoughts and insights on software development, backend engineering, distributed systems, and interactive computing.",canonical:`${hn}/blog`,ogImage:_u}),b.jsx(Pu,{title:"Blog",intro:"Thoughts and insights on software development and backend engineering."}),b.jsx("ul",{className:"space-y-12",children:e.map(a=>{const s=t.has(a.slug);return b.jsx("li",{children:b.jsxs(Me,{to:`/blog/${a.slug}`,onClick:()=>i(a.slug),className:`group ${ir}`,children:[b.jsxs("div",{className:su,children:[b.jsx("time",{dateTime:a.date,children:u(a.date)}),b.jsx("p",{className:o(a.tag),children:a.tag})]}),b.jsxs("div",{className:"min-w-0",children:[b.jsxs("h2",{className:`font-serif text-[21px] leading-snug transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-300 ${s?"text-gray-500 dark:text-gray-400":"text-gray-900 dark:text-gray-100"}`,children:[a.title,a.isNew&&b.jsx("span",{className:"ml-3 align-middle font-sans text-xs text-blue-700 dark:text-blue-300",children:"New"})]}),b.jsx("p",{className:`mt-1.5 max-w-[62ch] ${tn}`,children:a.description})]})]})},a.slug)})}),b.jsx(Ih,{className:"mt-20"})]})}const z6=3;function H6(){const{slug:e}=$g(),n=Jf(),[t,r]=w.useState(null),[u,i]=w.useState(!0),[o,a]=w.useState(null),s=p=>new Date(p).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});w.useEffect(()=>{(async()=>{if(!e){n("/blog");return}try{const x=await O6(e);x?r(x):n("/blog")}catch(x){console.error("Error loading post:",x),n("/blog")}finally{i(!1)}})()},[e,n]),w.useEffect(()=>{if(!o)return;const p=v=>{v.key==="Escape"&&a(null)},x=document.body.style.overflow;return document.body.style.overflow="hidden",document.addEventListener("keydown",p),()=>{document.body.style.overflow=x,document.removeEventListener("keydown",p)}},[o]);const l=p=>{var v;const x=p.getAttribute("data-diagram-src")||((v=p.querySelector("img"))==null?void 0:v.getAttribute("src"));x&&a(x)},c=p=>{const x=document.createElement("textarea");x.value=p,x.setAttribute("readonly",""),x.style.position="fixed",x.style.opacity="0",document.body.appendChild(x),x.select();const v=document.execCommand("copy");return x.remove(),v},d=async p=>{var y,h;const x=(((h=(y=p.closest(".code-block"))==null?void 0:y.querySelector("pre"))==null?void 0:h.textContent)??"").replace(/\n$/,"");let v=!1;try{await navigator.clipboard.writeText(x),v=!0}catch{v=c(x)}p.textContent=v?"Copied":"Copy failed",window.setTimeout(()=>{p.textContent="Copy"},1600)},f=p=>{const x=p.target,v=x.closest(".code-copy");if(v){d(v);return}const y=x.closest(".mermaid-figure");y&&l(y)},m=p=>{if(p.key!=="Enter"&&p.key!==" ")return;const x=p.target,v=x.closest(".mermaid-figure");!v||x!==v||(p.preventDefault(),l(v))};return u?b.jsx("div",{className:`${cn} pb-16`,children:b.jsx("p",{className:"text-[15px] text-gray-500 dark:text-gray-400",children:"Loading..."})}):t?b.jsxs("div",{className:`${cn} pb-16`,children:[b.jsxs("div",{className:"max-w-2xl",children:[b.jsx(Et,{title:t.title,description:t.description,canonical:Cy(t.slug),ogType:"article",ogImage:Ey(t.slug,t.ogImage),publishedTime:t.date,author:is,tag:t.tag}),b.jsxs("header",{className:"mb-12",children:[b.jsxs("div",{className:"mb-6 flex items-center justify-between gap-3",children:[b.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 text-[11px] font-medium text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/60",children:[b.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to work",b.jsx(au,{size:11,className:"opacity-70"})]}),b.jsxs(Me,{to:"/blog",className:"inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 -mr-2.5 text-[13px] font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white dark:hover:bg-[#242424] hover:shadow-sm transition-all group",children:[b.jsx(q2,{size:14,className:"transition-transform group-hover:-translate-x-0.5"}),"Blog"]})]}),b.jsx("h1",{className:"mb-5 font-serif text-4xl leading-[1.1] tracking-tight text-gray-900 dark:text-gray-100 sm:text-[46px]",children:t.title}),b.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-gray-500 dark:text-gray-400",children:[b.jsx("time",{dateTime:t.date,children:s(t.date)}),b.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",children:t.tag})]}),t.headings.length>=z6&&b.jsxs("nav",{"aria-label":"In this post",className:"mt-9 border-l-2 border-gray-200 pl-5 dark:border-gray-800",children:[b.jsx("p",{className:"text-[12px] text-gray-500 dark:text-gray-500",children:"In this post"}),b.jsx("ol",{className:"mt-2 space-y-1.5",children:t.headings.map(p=>b.jsx("li",{children:b.jsx("a",{href:`#${p.id}`,className:"font-serif text-[17px] leading-snug text-gray-700 transition-colors hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300",children:p.text})},p.id))})]})]}),b.jsx("article",{children:b.jsx("div",{onClick:f,onKeyDown:m,className:"post-body",dangerouslySetInnerHTML:{__html:t.content}})}),b.jsx(Ih,{className:"mt-14"})]}),o&&b.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-sm",onClick:()=>a(null),role:"dialog","aria-modal":"true","aria-label":"Expanded diagram",children:b.jsxs("div",{className:"flex max-h-[92vh] max-w-[96vw] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl dark:bg-[#161616]",onClick:p=>p.stopPropagation(),children:[b.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-4 py-2.5 text-[12px] font-medium text-gray-500 dark:border-gray-800 dark:text-gray-400 sm:px-5",children:[b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx(sy,{size:13}),"Expanded view · Esc to close"]}),b.jsx("button",{type:"button",onClick:()=>a(null),className:"-mr-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-all duration-150 hover:bg-gray-100 hover:text-gray-700 active:scale-[0.98] dark:text-gray-400 dark:hover:bg-[#2a2a2a] dark:hover:text-gray-200","aria-label":"Close expanded diagram",children:b.jsx(ip,{size:15})})]}),b.jsx("div",{className:"min-h-0 overflow-auto p-4 sm:p-6",children:b.jsx("img",{src:o,alt:"Expanded diagram",draggable:!1,className:"mx-auto block h-auto max-h-[calc(92vh-7rem)] w-auto max-w-full select-none object-contain"})})]})})]}):null}function U6(){return b.jsxs("div",{className:`${cn} pb-24`,children:[b.jsx(Et,{title:"Projects",description:"Side projects, open-source work, and systems built from scratch — distributed systems, tools, and interactive computing.",canonical:`${hn}/projects`,ogImage:_u}),b.jsx(Pu,{title:"Projects",intro:"Things I've built."}),b.jsx(fp,{items:hy}),b.jsx("p",{className:"mt-14",children:b.jsx("a",{href:ap,target:"_blank",rel:"noopener noreferrer",className:xn,children:"More on GitHub"})})]})}function $6(){return b.jsxs("div",{className:`${cn} pb-24`,children:[b.jsx(Et,{title:"Resume",description:"Resume of Kriyanshi — distributed systems, satellite data pipelines, JupyterHub platforms, and open-source contributions.",canonical:`${hn}/resume`,ogImage:_u}),b.jsx(Pu,{title:"Resume",intro:"Backend and infra engineer working on satellite data systems, interactive computing platforms, and open-source workflow tooling."}),b.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300",children:["View resume (PDF)",b.jsx(V2,{size:14,"aria-hidden":"true"})]})]})}function q6(){return b.jsxs("div",{className:`${cn} pb-24`,children:[b.jsx(Et,{title:"Talks",description:"Conference talks on Dagu, workflow orchestration, and interactive computing for research teams.",canonical:`${hn}/talks`,ogImage:_u}),b.jsx(Pu,{title:"Talks",intro:"Conference talks on workflow orchestration and interactive computing for research teams."}),b.jsx("ul",{className:"space-y-12",children:sp.map(e=>b.jsxs("li",{className:ir,children:[b.jsx("p",{className:su,children:e.year}),b.jsxs("div",{className:"min-w-0",children:[b.jsx("h2",{className:qi,children:e.title}),b.jsx("p",{className:`mt-1.5 ${tn}`,children:e.description}),b.jsx("a",{href:e.link,target:"_blank",rel:"noopener noreferrer",className:`mt-3 inline-block ${xn}`,children:e.linkLabel??"Watch the talk"})]})]},e.link))})]})}function G6(e,n,t="comma"){return n===0?null:t==="and"&&e===2?" and ":", "}function W6({prs:e,join:n}){const t=[];return e.forEach((r,u)=>{const i=G6(e.length,u,n);i&&t.push(i),t.push(b.jsx("a",{href:r.href,target:"_blank",rel:"noopener noreferrer",className:"text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-900 dark:hover:decoration-blue-400",children:r.label},r.href))}),b.jsx(b.Fragment,{children:t})}function V6(){return b.jsxs("div",{className:`${cn} pb-24`,children:[b.jsx(Et,{title:"Open Source",description:"Merged pull requests across Hatchet, Dragonfly, Temporal, Grafana k6, Dagu, Argo Workflows, and Ray.",canonical:`${hn}/opensource`,ogImage:_u}),b.jsx(Pu,{title:"Open source",intro:"Merged pull requests, newest first."}),b.jsx("div",{className:"space-y-20",children:my.map(e=>b.jsxs("section",{children:[b.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:e.project}),b.jsx("p",{className:"mt-1 text-[13px] text-gray-500 dark:text-gray-500",children:e.summary}),e.bullets&&e.bullets.length>0&&b.jsx("ul",{className:"mt-6 space-y-4",children:e.bullets.map(n=>b.jsxs("li",{className:ir,children:[b.jsxs("p",{className:"text-[13px] leading-relaxed",children:[b.jsx(W6,{prs:n.prs,join:n.join}),n.status==="open"&&b.jsx("span",{className:"ml-2 text-xs text-amber-700 dark:text-amber-300",children:"Open"})]}),b.jsx("p",{className:tn,children:n.text})]},n.prs.map(t=>t.href).join(" ")))}),e.links.length>0&&b.jsx("div",{className:"mt-6 flex flex-wrap gap-x-5 gap-y-2",children:e.links.map(n=>n.href.startsWith("/")?b.jsx(Me,{to:n.href,className:xn,children:n.label},n.href):b.jsx("a",{href:n.href,target:"_blank",rel:"noopener noreferrer",className:xn,children:n.label},n.href))})]},e.project))})]})}function Q6(){return b.jsx(xy,{children:b.jsxs(D2,{children:[b.jsx(B2,{}),b.jsxs("div",{className:"relative min-h-screen bg-[#fafafa] dark:bg-[#1a1a1a] transition-colors duration-200",children:[b.jsx("div",{className:"fixed inset-x-0 top-0 h-16 bg-gradient-to-b from-[#fafafa] dark:from-[#1a1a1a] to-transparent transform -translate-y-full"}),b.jsx("div",{className:"fixed inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gray-100 dark:from-gray-800 to-transparent transform translate-y-full"}),b.jsx(by,{}),b.jsx(wy,{}),b.jsxs(u2,{children:[b.jsx(Pn,{path:"/",element:b.jsx(M6,{})}),b.jsx(Pn,{path:"/blog",element:b.jsx(B6,{})}),b.jsx(Pn,{path:"/blog/:slug",element:b.jsx(H6,{})}),b.jsx(Pn,{path:"/projects",element:b.jsx(U6,{})}),b.jsx(Pn,{path:"/resume",element:b.jsx($6,{})}),b.jsx(Pn,{path:"/talks",element:b.jsx(q6,{})}),b.jsx(Pn,{path:"/opensource",element:b.jsx(V6,{})})]})]})]})})}Hf(document.getElementById("root")).render(b.jsx(w.StrictMode,{children:b.jsx(Q6,{})}));
//# sourceMappingURL=index-5FV5FxlD.js.map
