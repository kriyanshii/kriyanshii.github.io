(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const i of u)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(u){const i={};return u.integrity&&(i.integrity=u.integrity),u.referrerPolicy&&(i.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?i.credentials="include":u.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(u){if(u.ep)return;u.ep=!0;const i=t(u);fetch(u.href,i)}})();function Ih(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Dd={exports:{}},Zi={},Fd={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mu=Symbol.for("react.element"),Ph=Symbol.for("react.portal"),Nh=Symbol.for("react.fragment"),Rh=Symbol.for("react.strict_mode"),Lh=Symbol.for("react.profiler"),jh=Symbol.for("react.provider"),Oh=Symbol.for("react.context"),Mh=Symbol.for("react.forward_ref"),Bh=Symbol.for("react.suspense"),zh=Symbol.for("react.memo"),Hh=Symbol.for("react.lazy"),Ds=Symbol.iterator;function $h(e){return e===null||typeof e!="object"?null:(e=Ds&&e[Ds]||e["@@iterator"],typeof e=="function"?e:null)}var Td={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Id=Object.assign,Pd={};function dr(e,n,t){this.props=e,this.context=n,this.refs=Pd,this.updater=t||Td}dr.prototype.isReactComponent={};dr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};dr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Nd(){}Nd.prototype=dr.prototype;function fl(e,n,t){this.props=e,this.context=n,this.refs=Pd,this.updater=t||Td}var pl=fl.prototype=new Nd;pl.constructor=fl;Id(pl,dr.prototype);pl.isPureReactComponent=!0;var Fs=Array.isArray,Rd=Object.prototype.hasOwnProperty,hl={current:null},Ld={key:!0,ref:!0,__self:!0,__source:!0};function jd(e,n,t){var r,u={},i=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(i=""+n.key),n)Rd.call(n,r)&&!Ld.hasOwnProperty(r)&&(u[r]=n[r]);var a=arguments.length-2;if(a===1)u.children=t;else if(1<a){for(var l=Array(a),s=0;s<a;s++)l[s]=arguments[s+2];u.children=l}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)u[r]===void 0&&(u[r]=a[r]);return{$$typeof:mu,type:e,key:i,ref:o,props:u,_owner:hl.current}}function Uh(e,n){return{$$typeof:mu,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function ml(e){return typeof e=="object"&&e!==null&&e.$$typeof===mu}function qh(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Ts=/\/+/g;function Ao(e,n){return typeof e=="object"&&e!==null&&e.key!=null?qh(""+e.key):n.toString(36)}function ti(e,n,t,r,u){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case mu:case Ph:o=!0}}if(o)return o=e,u=u(o),e=r===""?"."+Ao(o,0):r,Fs(u)?(t="",e!=null&&(t=e.replace(Ts,"$&/")+"/"),ti(u,n,t,"",function(s){return s})):u!=null&&(ml(u)&&(u=Uh(u,t+(!u.key||o&&o.key===u.key?"":(""+u.key).replace(Ts,"$&/")+"/")+e)),n.push(u)),1;if(o=0,r=r===""?".":r+":",Fs(e))for(var a=0;a<e.length;a++){i=e[a];var l=r+Ao(i,a);o+=ti(i,n,t,l,u)}else if(l=$h(e),typeof l=="function")for(e=l.call(e),a=0;!(i=e.next()).done;)i=i.value,l=r+Ao(i,a++),o+=ti(i,n,t,l,u);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function Lu(e,n,t){if(e==null)return e;var r=[],u=0;return ti(e,r,"","",function(i){return n.call(t,i,u++)}),r}function Wh(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var xe={current:null},ri={transition:null},Gh={ReactCurrentDispatcher:xe,ReactCurrentBatchConfig:ri,ReactCurrentOwner:hl};function Od(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:Lu,forEach:function(e,n,t){Lu(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Lu(e,function(){n++}),n},toArray:function(e){return Lu(e,function(n){return n})||[]},only:function(e){if(!ml(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=dr;L.Fragment=Nh;L.Profiler=Lh;L.PureComponent=fl;L.StrictMode=Rh;L.Suspense=Bh;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gh;L.act=Od;L.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Id({},e.props),u=e.key,i=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,o=hl.current),n.key!==void 0&&(u=""+n.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(l in n)Rd.call(n,l)&&!Ld.hasOwnProperty(l)&&(r[l]=n[l]===void 0&&a!==void 0?a[l]:n[l])}var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){a=Array(l);for(var s=0;s<l;s++)a[s]=arguments[s+2];r.children=a}return{$$typeof:mu,type:e.type,key:u,ref:i,props:r,_owner:o}};L.createContext=function(e){return e={$$typeof:Oh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:jh,_context:e},e.Consumer=e};L.createElement=jd;L.createFactory=function(e){var n=jd.bind(null,e);return n.type=e,n};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:Mh,render:e}};L.isValidElement=ml;L.lazy=function(e){return{$$typeof:Hh,_payload:{_status:-1,_result:e},_init:Wh}};L.memo=function(e,n){return{$$typeof:zh,type:e,compare:n===void 0?null:n}};L.startTransition=function(e){var n=ri.transition;ri.transition={};try{e()}finally{ri.transition=n}};L.unstable_act=Od;L.useCallback=function(e,n){return xe.current.useCallback(e,n)};L.useContext=function(e){return xe.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return xe.current.useDeferredValue(e)};L.useEffect=function(e,n){return xe.current.useEffect(e,n)};L.useId=function(){return xe.current.useId()};L.useImperativeHandle=function(e,n,t){return xe.current.useImperativeHandle(e,n,t)};L.useInsertionEffect=function(e,n){return xe.current.useInsertionEffect(e,n)};L.useLayoutEffect=function(e,n){return xe.current.useLayoutEffect(e,n)};L.useMemo=function(e,n){return xe.current.useMemo(e,n)};L.useReducer=function(e,n,t){return xe.current.useReducer(e,n,t)};L.useRef=function(e){return xe.current.useRef(e)};L.useState=function(e){return xe.current.useState(e)};L.useSyncExternalStore=function(e,n,t){return xe.current.useSyncExternalStore(e,n,t)};L.useTransition=function(){return xe.current.useTransition()};L.version="18.3.1";Fd.exports=L;var w=Fd.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vh=w,Qh=Symbol.for("react.element"),Yh=Symbol.for("react.fragment"),Kh=Object.prototype.hasOwnProperty,Jh=Vh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Zh={key:!0,ref:!0,__self:!0,__source:!0};function Md(e,n,t){var r,u={},i=null,o=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)Kh.call(n,r)&&!Zh.hasOwnProperty(r)&&(u[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)u[r]===void 0&&(u[r]=n[r]);return{$$typeof:Qh,type:e,key:i,ref:o,props:u,_owner:Jh.current}}Zi.Fragment=Yh;Zi.jsx=Md;Zi.jsxs=Md;Dd.exports=Zi;var x=Dd.exports,Bd={exports:{}},Ne={},zd={exports:{}},Hd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(F,N){var R=F.length;F.push(N);e:for(;0<R;){var Y=R-1>>>1,te=F[Y];if(0<u(te,N))F[Y]=N,F[R]=te,R=Y;else break e}}function t(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var N=F[0],R=F.pop();if(R!==N){F[0]=R;e:for(var Y=0,te=F.length,Nu=te>>>1;Y<Nu;){var at=2*(Y+1)-1,Eo=F[at],lt=at+1,Ru=F[lt];if(0>u(Eo,R))lt<te&&0>u(Ru,Eo)?(F[Y]=Ru,F[lt]=R,Y=lt):(F[Y]=Eo,F[at]=R,Y=at);else if(lt<te&&0>u(Ru,R))F[Y]=Ru,F[lt]=R,Y=lt;else break e}}return N}function u(F,N){var R=F.sortIndex-N.sortIndex;return R!==0?R:F.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var l=[],s=[],c=1,d=null,f=3,m=!1,p=!1,b=!1,v=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(F){for(var N=t(s);N!==null;){if(N.callback===null)r(s);else if(N.startTime<=F)r(s),N.sortIndex=N.expirationTime,n(l,N);else break;N=t(s)}}function k(F){if(b=!1,g(F),!p)if(t(l)!==null)p=!0,br(_);else{var N=t(s);N!==null&&Co(k,N.startTime-F)}}function _(F,N){p=!1,b&&(b=!1,y(A),A=-1),m=!0;var R=f;try{for(g(N),d=t(l);d!==null&&(!(d.expirationTime>N)||F&&!ne());){var Y=d.callback;if(typeof Y=="function"){d.callback=null,f=d.priorityLevel;var te=Y(d.expirationTime<=N);N=e.unstable_now(),typeof te=="function"?d.callback=te:d===t(l)&&r(l),g(N)}else r(l);d=t(l)}if(d!==null)var Nu=!0;else{var at=t(s);at!==null&&Co(k,at.startTime-N),Nu=!1}return Nu}finally{d=null,f=R,m=!1}}var S=!1,E=null,A=-1,P=5,I=-1;function ne(){return!(e.unstable_now()-I<P)}function it(){if(E!==null){var F=e.unstable_now();I=F;var N=!0;try{N=E(!0,F)}finally{N?ot():(S=!1,E=null)}}else S=!1}var ot;if(typeof h=="function")ot=function(){h(it)};else if(typeof MessageChannel<"u"){var xr=new MessageChannel,Tn=xr.port2;xr.port1.onmessage=it,ot=function(){Tn.postMessage(null)}}else ot=function(){v(it,0)};function br(F){E=F,S||(S=!0,ot())}function Co(F,N){A=v(function(){F(e.unstable_now())},N)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(F){F.callback=null},e.unstable_continueExecution=function(){p||m||(p=!0,br(_))},e.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<F?Math.floor(1e3/F):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return t(l)},e.unstable_next=function(F){switch(f){case 1:case 2:case 3:var N=3;break;default:N=f}var R=f;f=N;try{return F()}finally{f=R}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(F,N){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var R=f;f=F;try{return N()}finally{f=R}},e.unstable_scheduleCallback=function(F,N,R){var Y=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?Y+R:Y):R=Y,F){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=R+te,F={id:c++,callback:N,priorityLevel:F,startTime:R,expirationTime:te,sortIndex:-1},R>Y?(F.sortIndex=R,n(s,F),t(l)===null&&F===t(s)&&(b?(y(A),A=-1):b=!0,Co(k,R-Y))):(F.sortIndex=te,n(l,F),p||m||(p=!0,br(_))),F},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(F){var N=f;return function(){var R=f;f=N;try{return F.apply(this,arguments)}finally{f=R}}}})(Hd);zd.exports=Hd;var Xh=zd.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em=w,Ie=Xh;function C(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var $d=new Set,Ur={};function St(e,n){Zt(e,n),Zt(e+"Capture",n)}function Zt(e,n){for(Ur[e]=n,e=0;e<n.length;e++)$d.add(n[e])}var Cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),da=Object.prototype.hasOwnProperty,nm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Is={},Ps={};function tm(e){return da.call(Ps,e)?!0:da.call(Is,e)?!1:nm.test(e)?Ps[e]=!0:(Is[e]=!0,!1)}function rm(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function um(e,n,t,r){if(n===null||typeof n>"u"||rm(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function be(e,n,t,r,u,i,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=u,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=o}var ce={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ce[e]=new be(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ce[n]=new be(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ce[e]=new be(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ce[e]=new be(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ce[e]=new be(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ce[e]=new be(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ce[e]=new be(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ce[e]=new be(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ce[e]=new be(e,5,!1,e.toLowerCase(),null,!1,!1)});var gl=/[\-:]([a-z])/g;function yl(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(gl,yl);ce[n]=new be(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(gl,yl);ce[n]=new be(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(gl,yl);ce[n]=new be(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ce[e]=new be(e,1,!1,e.toLowerCase(),null,!1,!1)});ce.xlinkHref=new be("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ce[e]=new be(e,1,!1,e.toLowerCase(),null,!0,!0)});function xl(e,n,t,r){var u=ce.hasOwnProperty(n)?ce[n]:null;(u!==null?u.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(um(n,t,u,r)&&(t=null),r||u===null?tm(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):u.mustUseProperty?e[u.propertyName]=t===null?u.type===3?!1:"":t:(n=u.attributeName,r=u.attributeNamespace,t===null?e.removeAttribute(n):(u=u.type,t=u===3||u===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Fn=em.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ju=Symbol.for("react.element"),Tt=Symbol.for("react.portal"),It=Symbol.for("react.fragment"),bl=Symbol.for("react.strict_mode"),fa=Symbol.for("react.profiler"),Ud=Symbol.for("react.provider"),qd=Symbol.for("react.context"),vl=Symbol.for("react.forward_ref"),pa=Symbol.for("react.suspense"),ha=Symbol.for("react.suspense_list"),kl=Symbol.for("react.memo"),Nn=Symbol.for("react.lazy"),Wd=Symbol.for("react.offscreen"),Ns=Symbol.iterator;function vr(e){return e===null||typeof e!="object"?null:(e=Ns&&e[Ns]||e["@@iterator"],typeof e=="function"?e:null)}var G=Object.assign,Do;function Fr(e){if(Do===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Do=n&&n[1]||""}return`
`+Do+e}var Fo=!1;function To(e,n){if(!e||Fo)return"";Fo=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(s){var r=s}Reflect.construct(e,[],n)}else{try{n.call()}catch(s){r=s}e.call(n.prototype)}else{try{throw Error()}catch(s){r=s}e()}}catch(s){if(s&&r&&typeof s.stack=="string"){for(var u=s.stack.split(`
`),i=r.stack.split(`
`),o=u.length-1,a=i.length-1;1<=o&&0<=a&&u[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(u[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||u[o]!==i[a]){var l=`
`+u[o].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=o&&0<=a);break}}}finally{Fo=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Fr(e):""}function im(e){switch(e.tag){case 5:return Fr(e.type);case 16:return Fr("Lazy");case 13:return Fr("Suspense");case 19:return Fr("SuspenseList");case 0:case 2:case 15:return e=To(e.type,!1),e;case 11:return e=To(e.type.render,!1),e;case 1:return e=To(e.type,!0),e;default:return""}}function ma(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case It:return"Fragment";case Tt:return"Portal";case fa:return"Profiler";case bl:return"StrictMode";case pa:return"Suspense";case ha:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case qd:return(e.displayName||"Context")+".Consumer";case Ud:return(e._context.displayName||"Context")+".Provider";case vl:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case kl:return n=e.displayName||null,n!==null?n:ma(e.type)||"Memo";case Nn:n=e._payload,e=e._init;try{return ma(e(n))}catch{}}return null}function om(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ma(n);case 8:return n===bl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Jn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Gd(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function am(e){var n=Gd(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var u=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ou(e){e._valueTracker||(e._valueTracker=am(e))}function Vd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Gd(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function bi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ga(e,n){var t=n.checked;return G({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Rs(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Jn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Qd(e,n){n=n.checked,n!=null&&xl(e,"checked",n,!1)}function ya(e,n){Qd(e,n);var t=Jn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?xa(e,n.type,t):n.hasOwnProperty("defaultValue")&&xa(e,n.type,Jn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ls(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function xa(e,n,t){(n!=="number"||bi(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Tr=Array.isArray;function Wt(e,n,t,r){if(e=e.options,n){n={};for(var u=0;u<t.length;u++)n["$"+t[u]]=!0;for(t=0;t<e.length;t++)u=n.hasOwnProperty("$"+e[t].value),e[t].selected!==u&&(e[t].selected=u),u&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Jn(t),n=null,u=0;u<e.length;u++){if(e[u].value===t){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function ba(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(C(91));return G({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function js(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(C(92));if(Tr(t)){if(1<t.length)throw Error(C(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Jn(t)}}function Yd(e,n){var t=Jn(n.value),r=Jn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Os(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Kd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function va(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Kd(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Mu,Jd=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,u){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,u)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Mu=Mu||document.createElement("div"),Mu.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Mu.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function qr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Rr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},lm=["Webkit","ms","Moz","O"];Object.keys(Rr).forEach(function(e){lm.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Rr[n]=Rr[e]})});function Zd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Rr.hasOwnProperty(e)&&Rr[e]?(""+n).trim():n+"px"}function Xd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,u=Zd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,u):e[t]=u}}var sm=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ka(e,n){if(n){if(sm[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(C(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(C(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(C(61))}if(n.style!=null&&typeof n.style!="object")throw Error(C(62))}}function wa(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _a=null;function wl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sa=null,Gt=null,Vt=null;function Ms(e){if(e=xu(e)){if(typeof Sa!="function")throw Error(C(280));var n=e.stateNode;n&&(n=ro(n),Sa(e.stateNode,e.type,n))}}function e0(e){Gt?Vt?Vt.push(e):Vt=[e]:Gt=e}function n0(){if(Gt){var e=Gt,n=Vt;if(Vt=Gt=null,Ms(e),n)for(e=0;e<n.length;e++)Ms(n[e])}}function t0(e,n){return e(n)}function r0(){}var Io=!1;function u0(e,n,t){if(Io)return e(n,t);Io=!0;try{return t0(e,n,t)}finally{Io=!1,(Gt!==null||Vt!==null)&&(r0(),n0())}}function Wr(e,n){var t=e.stateNode;if(t===null)return null;var r=ro(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(C(231,n,typeof t));return t}var Ca=!1;if(Cn)try{var kr={};Object.defineProperty(kr,"passive",{get:function(){Ca=!0}}),window.addEventListener("test",kr,kr),window.removeEventListener("test",kr,kr)}catch{Ca=!1}function cm(e,n,t,r,u,i,o,a,l){var s=Array.prototype.slice.call(arguments,3);try{n.apply(t,s)}catch(c){this.onError(c)}}var Lr=!1,vi=null,ki=!1,Ea=null,dm={onError:function(e){Lr=!0,vi=e}};function fm(e,n,t,r,u,i,o,a,l){Lr=!1,vi=null,cm.apply(dm,arguments)}function pm(e,n,t,r,u,i,o,a,l){if(fm.apply(this,arguments),Lr){if(Lr){var s=vi;Lr=!1,vi=null}else throw Error(C(198));ki||(ki=!0,Ea=s)}}function Ct(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function i0(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Bs(e){if(Ct(e)!==e)throw Error(C(188))}function hm(e){var n=e.alternate;if(!n){if(n=Ct(e),n===null)throw Error(C(188));return n!==e?null:e}for(var t=e,r=n;;){var u=t.return;if(u===null)break;var i=u.alternate;if(i===null){if(r=u.return,r!==null){t=r;continue}break}if(u.child===i.child){for(i=u.child;i;){if(i===t)return Bs(u),e;if(i===r)return Bs(u),n;i=i.sibling}throw Error(C(188))}if(t.return!==r.return)t=u,r=i;else{for(var o=!1,a=u.child;a;){if(a===t){o=!0,t=u,r=i;break}if(a===r){o=!0,r=u,t=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===t){o=!0,t=i,r=u;break}if(a===r){o=!0,r=i,t=u;break}a=a.sibling}if(!o)throw Error(C(189))}}if(t.alternate!==r)throw Error(C(190))}if(t.tag!==3)throw Error(C(188));return t.stateNode.current===t?e:n}function o0(e){return e=hm(e),e!==null?a0(e):null}function a0(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=a0(e);if(n!==null)return n;e=e.sibling}return null}var l0=Ie.unstable_scheduleCallback,zs=Ie.unstable_cancelCallback,mm=Ie.unstable_shouldYield,gm=Ie.unstable_requestPaint,K=Ie.unstable_now,ym=Ie.unstable_getCurrentPriorityLevel,_l=Ie.unstable_ImmediatePriority,s0=Ie.unstable_UserBlockingPriority,wi=Ie.unstable_NormalPriority,xm=Ie.unstable_LowPriority,c0=Ie.unstable_IdlePriority,Xi=null,on=null;function bm(e){if(on&&typeof on.onCommitFiberRoot=="function")try{on.onCommitFiberRoot(Xi,e,void 0,(e.current.flags&128)===128)}catch{}}var Qe=Math.clz32?Math.clz32:wm,vm=Math.log,km=Math.LN2;function wm(e){return e>>>=0,e===0?32:31-(vm(e)/km|0)|0}var Bu=64,zu=4194304;function Ir(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function _i(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,u=e.suspendedLanes,i=e.pingedLanes,o=t&268435455;if(o!==0){var a=o&~u;a!==0?r=Ir(a):(i&=o,i!==0&&(r=Ir(i)))}else o=t&~u,o!==0?r=Ir(o):i!==0&&(r=Ir(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&u)&&(u=r&-r,i=n&-n,u>=i||u===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Qe(n),u=1<<t,r|=e[t],n&=~u;return r}function _m(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sm(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Qe(i),a=1<<o,l=u[o];l===-1?(!(a&t)||a&r)&&(u[o]=_m(a,n)):l<=n&&(e.expiredLanes|=a),i&=~a}}function Aa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function d0(){var e=Bu;return Bu<<=1,!(Bu&4194240)&&(Bu=64),e}function Po(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function gu(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Qe(n),e[n]=t}function Cm(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var u=31-Qe(t),i=1<<u;n[u]=0,r[u]=-1,e[u]=-1,t&=~i}}function Sl(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Qe(t),u=1<<r;u&n|e[r]&n&&(e[r]|=n),t&=~u}}var O=0;function f0(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var p0,Cl,h0,m0,g0,Da=!1,Hu=[],$n=null,Un=null,qn=null,Gr=new Map,Vr=new Map,jn=[],Em="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hs(e,n){switch(e){case"focusin":case"focusout":$n=null;break;case"dragenter":case"dragleave":Un=null;break;case"mouseover":case"mouseout":qn=null;break;case"pointerover":case"pointerout":Gr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vr.delete(n.pointerId)}}function wr(e,n,t,r,u,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[u]},n!==null&&(n=xu(n),n!==null&&Cl(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Am(e,n,t,r,u){switch(n){case"focusin":return $n=wr($n,e,n,t,r,u),!0;case"dragenter":return Un=wr(Un,e,n,t,r,u),!0;case"mouseover":return qn=wr(qn,e,n,t,r,u),!0;case"pointerover":var i=u.pointerId;return Gr.set(i,wr(Gr.get(i)||null,e,n,t,r,u)),!0;case"gotpointercapture":return i=u.pointerId,Vr.set(i,wr(Vr.get(i)||null,e,n,t,r,u)),!0}return!1}function y0(e){var n=dt(e.target);if(n!==null){var t=Ct(n);if(t!==null){if(n=t.tag,n===13){if(n=i0(t),n!==null){e.blockedOn=n,g0(e.priority,function(){h0(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ui(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Fa(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);_a=r,t.target.dispatchEvent(r),_a=null}else return n=xu(t),n!==null&&Cl(n),e.blockedOn=t,!1;n.shift()}return!0}function $s(e,n,t){ui(e)&&t.delete(n)}function Dm(){Da=!1,$n!==null&&ui($n)&&($n=null),Un!==null&&ui(Un)&&(Un=null),qn!==null&&ui(qn)&&(qn=null),Gr.forEach($s),Vr.forEach($s)}function _r(e,n){e.blockedOn===n&&(e.blockedOn=null,Da||(Da=!0,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,Dm)))}function Qr(e){function n(u){return _r(u,e)}if(0<Hu.length){_r(Hu[0],e);for(var t=1;t<Hu.length;t++){var r=Hu[t];r.blockedOn===e&&(r.blockedOn=null)}}for($n!==null&&_r($n,e),Un!==null&&_r(Un,e),qn!==null&&_r(qn,e),Gr.forEach(n),Vr.forEach(n),t=0;t<jn.length;t++)r=jn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<jn.length&&(t=jn[0],t.blockedOn===null);)y0(t),t.blockedOn===null&&jn.shift()}var Qt=Fn.ReactCurrentBatchConfig,Si=!0;function Fm(e,n,t,r){var u=O,i=Qt.transition;Qt.transition=null;try{O=1,El(e,n,t,r)}finally{O=u,Qt.transition=i}}function Tm(e,n,t,r){var u=O,i=Qt.transition;Qt.transition=null;try{O=4,El(e,n,t,r)}finally{O=u,Qt.transition=i}}function El(e,n,t,r){if(Si){var u=Fa(e,n,t,r);if(u===null)$o(e,n,r,Ci,t),Hs(e,r);else if(Am(u,e,n,t,r))r.stopPropagation();else if(Hs(e,r),n&4&&-1<Em.indexOf(e)){for(;u!==null;){var i=xu(u);if(i!==null&&p0(i),i=Fa(e,n,t,r),i===null&&$o(e,n,r,Ci,t),i===u)break;u=i}u!==null&&r.stopPropagation()}else $o(e,n,r,null,t)}}var Ci=null;function Fa(e,n,t,r){if(Ci=null,e=wl(r),e=dt(e),e!==null)if(n=Ct(e),n===null)e=null;else if(t=n.tag,t===13){if(e=i0(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ci=e,null}function x0(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ym()){case _l:return 1;case s0:return 4;case wi:case xm:return 16;case c0:return 536870912;default:return 16}default:return 16}}var Bn=null,Al=null,ii=null;function b0(){if(ii)return ii;var e,n=Al,t=n.length,r,u="value"in Bn?Bn.value:Bn.textContent,i=u.length;for(e=0;e<t&&n[e]===u[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===u[i-r];r++);return ii=u.slice(e,1<r?1-r:void 0)}function oi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function $u(){return!0}function Us(){return!1}function Re(e){function n(t,r,u,i,o){this._reactName=t,this._targetInst=u,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(t=e[a],this[a]=t?t(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?$u:Us,this.isPropagationStopped=Us,this}return G(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=$u)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=$u)},persist:function(){},isPersistent:$u}),n}var fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dl=Re(fr),yu=G({},fr,{view:0,detail:0}),Im=Re(yu),No,Ro,Sr,eo=G({},yu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sr&&(Sr&&e.type==="mousemove"?(No=e.screenX-Sr.screenX,Ro=e.screenY-Sr.screenY):Ro=No=0,Sr=e),No)},movementY:function(e){return"movementY"in e?e.movementY:Ro}}),qs=Re(eo),Pm=G({},eo,{dataTransfer:0}),Nm=Re(Pm),Rm=G({},yu,{relatedTarget:0}),Lo=Re(Rm),Lm=G({},fr,{animationName:0,elapsedTime:0,pseudoElement:0}),jm=Re(Lm),Om=G({},fr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Mm=Re(Om),Bm=G({},fr,{data:0}),Ws=Re(Bm),zm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$m={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Um(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=$m[e])?!!n[e]:!1}function Fl(){return Um}var qm=G({},yu,{key:function(e){if(e.key){var n=zm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=oi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Hm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fl,charCode:function(e){return e.type==="keypress"?oi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?oi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Wm=Re(qm),Gm=G({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gs=Re(Gm),Vm=G({},yu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fl}),Qm=Re(Vm),Ym=G({},fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Km=Re(Ym),Jm=G({},eo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Zm=Re(Jm),Xm=[9,13,27,32],Tl=Cn&&"CompositionEvent"in window,jr=null;Cn&&"documentMode"in document&&(jr=document.documentMode);var e1=Cn&&"TextEvent"in window&&!jr,v0=Cn&&(!Tl||jr&&8<jr&&11>=jr),Vs=" ",Qs=!1;function k0(e,n){switch(e){case"keyup":return Xm.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function w0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Pt=!1;function n1(e,n){switch(e){case"compositionend":return w0(n);case"keypress":return n.which!==32?null:(Qs=!0,Vs);case"textInput":return e=n.data,e===Vs&&Qs?null:e;default:return null}}function t1(e,n){if(Pt)return e==="compositionend"||!Tl&&k0(e,n)?(e=b0(),ii=Al=Bn=null,Pt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return v0&&n.locale!=="ko"?null:n.data;default:return null}}var r1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ys(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!r1[e.type]:n==="textarea"}function _0(e,n,t,r){e0(r),n=Ei(n,"onChange"),0<n.length&&(t=new Dl("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Or=null,Yr=null;function u1(e){R0(e,0)}function no(e){var n=Lt(e);if(Vd(n))return e}function i1(e,n){if(e==="change")return n}var S0=!1;if(Cn){var jo;if(Cn){var Oo="oninput"in document;if(!Oo){var Ks=document.createElement("div");Ks.setAttribute("oninput","return;"),Oo=typeof Ks.oninput=="function"}jo=Oo}else jo=!1;S0=jo&&(!document.documentMode||9<document.documentMode)}function Js(){Or&&(Or.detachEvent("onpropertychange",C0),Yr=Or=null)}function C0(e){if(e.propertyName==="value"&&no(Yr)){var n=[];_0(n,Yr,e,wl(e)),u0(u1,n)}}function o1(e,n,t){e==="focusin"?(Js(),Or=n,Yr=t,Or.attachEvent("onpropertychange",C0)):e==="focusout"&&Js()}function a1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return no(Yr)}function l1(e,n){if(e==="click")return no(n)}function s1(e,n){if(e==="input"||e==="change")return no(n)}function c1(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ke=typeof Object.is=="function"?Object.is:c1;function Kr(e,n){if(Ke(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var u=t[r];if(!da.call(n,u)||!Ke(e[u],n[u]))return!1}return!0}function Zs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xs(e,n){var t=Zs(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Zs(t)}}function E0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?E0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function A0(){for(var e=window,n=bi();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=bi(e.document)}return n}function Il(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function d1(e){var n=A0(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&E0(t.ownerDocument.documentElement,t)){if(r!==null&&Il(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var u=t.textContent.length,i=Math.min(r.start,u);r=r.end===void 0?i:Math.min(r.end,u),!e.extend&&i>r&&(u=r,r=i,i=u),u=Xs(t,i);var o=Xs(t,r);u&&o&&(e.rangeCount!==1||e.anchorNode!==u.node||e.anchorOffset!==u.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(u.node,u.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var f1=Cn&&"documentMode"in document&&11>=document.documentMode,Nt=null,Ta=null,Mr=null,Ia=!1;function ec(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ia||Nt==null||Nt!==bi(r)||(r=Nt,"selectionStart"in r&&Il(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mr&&Kr(Mr,r)||(Mr=r,r=Ei(Ta,"onSelect"),0<r.length&&(n=new Dl("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Nt)))}function Uu(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Rt={animationend:Uu("Animation","AnimationEnd"),animationiteration:Uu("Animation","AnimationIteration"),animationstart:Uu("Animation","AnimationStart"),transitionend:Uu("Transition","TransitionEnd")},Mo={},D0={};Cn&&(D0=document.createElement("div").style,"AnimationEvent"in window||(delete Rt.animationend.animation,delete Rt.animationiteration.animation,delete Rt.animationstart.animation),"TransitionEvent"in window||delete Rt.transitionend.transition);function to(e){if(Mo[e])return Mo[e];if(!Rt[e])return e;var n=Rt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in D0)return Mo[e]=n[t];return e}var F0=to("animationend"),T0=to("animationiteration"),I0=to("animationstart"),P0=to("transitionend"),N0=new Map,nc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tt(e,n){N0.set(e,n),St(n,[e])}for(var Bo=0;Bo<nc.length;Bo++){var zo=nc[Bo],p1=zo.toLowerCase(),h1=zo[0].toUpperCase()+zo.slice(1);tt(p1,"on"+h1)}tt(F0,"onAnimationEnd");tt(T0,"onAnimationIteration");tt(I0,"onAnimationStart");tt("dblclick","onDoubleClick");tt("focusin","onFocus");tt("focusout","onBlur");tt(P0,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);St("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));St("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));St("onBeforeInput",["compositionend","keypress","textInput","paste"]);St("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));St("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));St("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),m1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));function tc(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,pm(r,n,void 0,e),e.currentTarget=null}function R0(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],u=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var o=r.length-1;0<=o;o--){var a=r[o],l=a.instance,s=a.currentTarget;if(a=a.listener,l!==i&&u.isPropagationStopped())break e;tc(u,a,s),i=l}else for(o=0;o<r.length;o++){if(a=r[o],l=a.instance,s=a.currentTarget,a=a.listener,l!==i&&u.isPropagationStopped())break e;tc(u,a,s),i=l}}}if(ki)throw e=Ea,ki=!1,Ea=null,e}function z(e,n){var t=n[ja];t===void 0&&(t=n[ja]=new Set);var r=e+"__bubble";t.has(r)||(L0(n,e,2,!1),t.add(r))}function Ho(e,n,t){var r=0;n&&(r|=4),L0(t,e,r,n)}var qu="_reactListening"+Math.random().toString(36).slice(2);function Jr(e){if(!e[qu]){e[qu]=!0,$d.forEach(function(t){t!=="selectionchange"&&(m1.has(t)||Ho(t,!1,e),Ho(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[qu]||(n[qu]=!0,Ho("selectionchange",!1,n))}}function L0(e,n,t,r){switch(x0(n)){case 1:var u=Fm;break;case 4:u=Tm;break;default:u=El}t=u.bind(null,n,t,e),u=void 0,!Ca||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,t,{capture:!0,passive:u}):e.addEventListener(n,t,!0):u!==void 0?e.addEventListener(n,t,{passive:u}):e.addEventListener(n,t,!1)}function $o(e,n,t,r,u){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===u||a.nodeType===8&&a.parentNode===u)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===u||l.nodeType===8&&l.parentNode===u))return;o=o.return}for(;a!==null;){if(o=dt(a),o===null)return;if(l=o.tag,l===5||l===6){r=i=o;continue e}a=a.parentNode}}r=r.return}u0(function(){var s=i,c=wl(t),d=[];e:{var f=N0.get(e);if(f!==void 0){var m=Dl,p=e;switch(e){case"keypress":if(oi(t)===0)break e;case"keydown":case"keyup":m=Wm;break;case"focusin":p="focus",m=Lo;break;case"focusout":p="blur",m=Lo;break;case"beforeblur":case"afterblur":m=Lo;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=qs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Nm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Qm;break;case F0:case T0:case I0:m=jm;break;case P0:m=Km;break;case"scroll":m=Im;break;case"wheel":m=Zm;break;case"copy":case"cut":case"paste":m=Mm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Gs}var b=(n&4)!==0,v=!b&&e==="scroll",y=b?f!==null?f+"Capture":null:f;b=[];for(var h=s,g;h!==null;){g=h;var k=g.stateNode;if(g.tag===5&&k!==null&&(g=k,y!==null&&(k=Wr(h,y),k!=null&&b.push(Zr(h,k,g)))),v)break;h=h.return}0<b.length&&(f=new m(f,p,null,t,c),d.push({event:f,listeners:b}))}}if(!(n&7)){e:{if(f=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",f&&t!==_a&&(p=t.relatedTarget||t.fromElement)&&(dt(p)||p[En]))break e;if((m||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,m?(p=t.relatedTarget||t.toElement,m=s,p=p?dt(p):null,p!==null&&(v=Ct(p),p!==v||p.tag!==5&&p.tag!==6)&&(p=null)):(m=null,p=s),m!==p)){if(b=qs,k="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(b=Gs,k="onPointerLeave",y="onPointerEnter",h="pointer"),v=m==null?f:Lt(m),g=p==null?f:Lt(p),f=new b(k,h+"leave",m,t,c),f.target=v,f.relatedTarget=g,k=null,dt(c)===s&&(b=new b(y,h+"enter",p,t,c),b.target=g,b.relatedTarget=v,k=b),v=k,m&&p)n:{for(b=m,y=p,h=0,g=b;g;g=At(g))h++;for(g=0,k=y;k;k=At(k))g++;for(;0<h-g;)b=At(b),h--;for(;0<g-h;)y=At(y),g--;for(;h--;){if(b===y||y!==null&&b===y.alternate)break n;b=At(b),y=At(y)}b=null}else b=null;m!==null&&rc(d,f,m,b,!1),p!==null&&v!==null&&rc(d,v,p,b,!0)}}e:{if(f=s?Lt(s):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var _=i1;else if(Ys(f))if(S0)_=s1;else{_=a1;var S=o1}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(_=l1);if(_&&(_=_(e,s))){_0(d,_,t,c);break e}S&&S(e,f,s),e==="focusout"&&(S=f._wrapperState)&&S.controlled&&f.type==="number"&&xa(f,"number",f.value)}switch(S=s?Lt(s):window,e){case"focusin":(Ys(S)||S.contentEditable==="true")&&(Nt=S,Ta=s,Mr=null);break;case"focusout":Mr=Ta=Nt=null;break;case"mousedown":Ia=!0;break;case"contextmenu":case"mouseup":case"dragend":Ia=!1,ec(d,t,c);break;case"selectionchange":if(f1)break;case"keydown":case"keyup":ec(d,t,c)}var E;if(Tl)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else Pt?k0(e,t)&&(A="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(v0&&t.locale!=="ko"&&(Pt||A!=="onCompositionStart"?A==="onCompositionEnd"&&Pt&&(E=b0()):(Bn=c,Al="value"in Bn?Bn.value:Bn.textContent,Pt=!0)),S=Ei(s,A),0<S.length&&(A=new Ws(A,e,null,t,c),d.push({event:A,listeners:S}),E?A.data=E:(E=w0(t),E!==null&&(A.data=E)))),(E=e1?n1(e,t):t1(e,t))&&(s=Ei(s,"onBeforeInput"),0<s.length&&(c=new Ws("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:s}),c.data=E))}R0(d,n)})}function Zr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ei(e,n){for(var t=n+"Capture",r=[];e!==null;){var u=e,i=u.stateNode;u.tag===5&&i!==null&&(u=i,i=Wr(e,t),i!=null&&r.unshift(Zr(e,i,u)),i=Wr(e,n),i!=null&&r.push(Zr(e,i,u))),e=e.return}return r}function At(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function rc(e,n,t,r,u){for(var i=n._reactName,o=[];t!==null&&t!==r;){var a=t,l=a.alternate,s=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&s!==null&&(a=s,u?(l=Wr(t,i),l!=null&&o.unshift(Zr(t,l,a))):u||(l=Wr(t,i),l!=null&&o.push(Zr(t,l,a)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var g1=/\r\n?/g,y1=/\u0000|\uFFFD/g;function uc(e){return(typeof e=="string"?e:""+e).replace(g1,`
`).replace(y1,"")}function Wu(e,n,t){if(n=uc(n),uc(e)!==n&&t)throw Error(C(425))}function Ai(){}var Pa=null,Na=null;function Ra(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var La=typeof setTimeout=="function"?setTimeout:void 0,x1=typeof clearTimeout=="function"?clearTimeout:void 0,ic=typeof Promise=="function"?Promise:void 0,b1=typeof queueMicrotask=="function"?queueMicrotask:typeof ic<"u"?function(e){return ic.resolve(null).then(e).catch(v1)}:La;function v1(e){setTimeout(function(){throw e})}function Uo(e,n){var t=n,r=0;do{var u=t.nextSibling;if(e.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"){if(r===0){e.removeChild(u),Qr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=u}while(t);Qr(n)}function Wn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function oc(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var pr=Math.random().toString(36).slice(2),nn="__reactFiber$"+pr,Xr="__reactProps$"+pr,En="__reactContainer$"+pr,ja="__reactEvents$"+pr,k1="__reactListeners$"+pr,w1="__reactHandles$"+pr;function dt(e){var n=e[nn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[En]||t[nn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=oc(e);e!==null;){if(t=e[nn])return t;e=oc(e)}return n}e=t,t=e.parentNode}return null}function xu(e){return e=e[nn]||e[En],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Lt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(C(33))}function ro(e){return e[Xr]||null}var Oa=[],jt=-1;function rt(e){return{current:e}}function H(e){0>jt||(e.current=Oa[jt],Oa[jt]=null,jt--)}function M(e,n){jt++,Oa[jt]=e.current,e.current=n}var Zn={},he=rt(Zn),Se=rt(!1),xt=Zn;function Xt(e,n){var t=e.type.contextTypes;if(!t)return Zn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var u={},i;for(i in t)u[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=u),u}function Ce(e){return e=e.childContextTypes,e!=null}function Di(){H(Se),H(he)}function ac(e,n,t){if(he.current!==Zn)throw Error(C(168));M(he,n),M(Se,t)}function j0(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var u in r)if(!(u in n))throw Error(C(108,om(e)||"Unknown",u));return G({},t,r)}function Fi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Zn,xt=he.current,M(he,e),M(Se,Se.current),!0}function lc(e,n,t){var r=e.stateNode;if(!r)throw Error(C(169));t?(e=j0(e,n,xt),r.__reactInternalMemoizedMergedChildContext=e,H(Se),H(he),M(he,e)):H(Se),M(Se,t)}var xn=null,uo=!1,qo=!1;function O0(e){xn===null?xn=[e]:xn.push(e)}function _1(e){uo=!0,O0(e)}function ut(){if(!qo&&xn!==null){qo=!0;var e=0,n=O;try{var t=xn;for(O=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}xn=null,uo=!1}catch(u){throw xn!==null&&(xn=xn.slice(e+1)),l0(_l,ut),u}finally{O=n,qo=!1}}return null}var Ot=[],Mt=0,Ti=null,Ii=0,Le=[],je=0,bt=null,kn=1,wn="";function st(e,n){Ot[Mt++]=Ii,Ot[Mt++]=Ti,Ti=e,Ii=n}function M0(e,n,t){Le[je++]=kn,Le[je++]=wn,Le[je++]=bt,bt=e;var r=kn;e=wn;var u=32-Qe(r)-1;r&=~(1<<u),t+=1;var i=32-Qe(n)+u;if(30<i){var o=u-u%5;i=(r&(1<<o)-1).toString(32),r>>=o,u-=o,kn=1<<32-Qe(n)+u|t<<u|r,wn=i+e}else kn=1<<i|t<<u|r,wn=e}function Pl(e){e.return!==null&&(st(e,1),M0(e,1,0))}function Nl(e){for(;e===Ti;)Ti=Ot[--Mt],Ot[Mt]=null,Ii=Ot[--Mt],Ot[Mt]=null;for(;e===bt;)bt=Le[--je],Le[je]=null,wn=Le[--je],Le[je]=null,kn=Le[--je],Le[je]=null}var Te=null,Fe=null,$=!1,Ve=null;function B0(e,n){var t=Oe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function sc(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Te=e,Fe=Wn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Te=e,Fe=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=bt!==null?{id:kn,overflow:wn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Oe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Te=e,Fe=null,!0):!1;default:return!1}}function Ma(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ba(e){if($){var n=Fe;if(n){var t=n;if(!sc(e,n)){if(Ma(e))throw Error(C(418));n=Wn(t.nextSibling);var r=Te;n&&sc(e,n)?B0(r,t):(e.flags=e.flags&-4097|2,$=!1,Te=e)}}else{if(Ma(e))throw Error(C(418));e.flags=e.flags&-4097|2,$=!1,Te=e}}}function cc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Te=e}function Gu(e){if(e!==Te)return!1;if(!$)return cc(e),$=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Ra(e.type,e.memoizedProps)),n&&(n=Fe)){if(Ma(e))throw z0(),Error(C(418));for(;n;)B0(e,n),n=Wn(n.nextSibling)}if(cc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Fe=Wn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Fe=null}}else Fe=Te?Wn(e.stateNode.nextSibling):null;return!0}function z0(){for(var e=Fe;e;)e=Wn(e.nextSibling)}function er(){Fe=Te=null,$=!1}function Rl(e){Ve===null?Ve=[e]:Ve.push(e)}var S1=Fn.ReactCurrentBatchConfig;function Cr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(C(309));var r=t.stateNode}if(!r)throw Error(C(147,e));var u=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(o){var a=u.refs;o===null?delete a[i]:a[i]=o},n._stringRef=i,n)}if(typeof e!="string")throw Error(C(284));if(!t._owner)throw Error(C(290,e))}return e}function Vu(e,n){throw e=Object.prototype.toString.call(n),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function dc(e){var n=e._init;return n(e._payload)}function H0(e){function n(y,h){if(e){var g=y.deletions;g===null?(y.deletions=[h],y.flags|=16):g.push(h)}}function t(y,h){if(!e)return null;for(;h!==null;)n(y,h),h=h.sibling;return null}function r(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function u(y,h){return y=Yn(y,h),y.index=0,y.sibling=null,y}function i(y,h,g){return y.index=g,e?(g=y.alternate,g!==null?(g=g.index,g<h?(y.flags|=2,h):g):(y.flags|=2,h)):(y.flags|=1048576,h)}function o(y){return e&&y.alternate===null&&(y.flags|=2),y}function a(y,h,g,k){return h===null||h.tag!==6?(h=Jo(g,y.mode,k),h.return=y,h):(h=u(h,g),h.return=y,h)}function l(y,h,g,k){var _=g.type;return _===It?c(y,h,g.props.children,k,g.key):h!==null&&(h.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Nn&&dc(_)===h.type)?(k=u(h,g.props),k.ref=Cr(y,h,g),k.return=y,k):(k=pi(g.type,g.key,g.props,null,y.mode,k),k.ref=Cr(y,h,g),k.return=y,k)}function s(y,h,g,k){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=Zo(g,y.mode,k),h.return=y,h):(h=u(h,g.children||[]),h.return=y,h)}function c(y,h,g,k,_){return h===null||h.tag!==7?(h=gt(g,y.mode,k,_),h.return=y,h):(h=u(h,g),h.return=y,h)}function d(y,h,g){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Jo(""+h,y.mode,g),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ju:return g=pi(h.type,h.key,h.props,null,y.mode,g),g.ref=Cr(y,null,h),g.return=y,g;case Tt:return h=Zo(h,y.mode,g),h.return=y,h;case Nn:var k=h._init;return d(y,k(h._payload),g)}if(Tr(h)||vr(h))return h=gt(h,y.mode,g,null),h.return=y,h;Vu(y,h)}return null}function f(y,h,g,k){var _=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return _!==null?null:a(y,h,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ju:return g.key===_?l(y,h,g,k):null;case Tt:return g.key===_?s(y,h,g,k):null;case Nn:return _=g._init,f(y,h,_(g._payload),k)}if(Tr(g)||vr(g))return _!==null?null:c(y,h,g,k,null);Vu(y,g)}return null}function m(y,h,g,k,_){if(typeof k=="string"&&k!==""||typeof k=="number")return y=y.get(g)||null,a(h,y,""+k,_);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ju:return y=y.get(k.key===null?g:k.key)||null,l(h,y,k,_);case Tt:return y=y.get(k.key===null?g:k.key)||null,s(h,y,k,_);case Nn:var S=k._init;return m(y,h,g,S(k._payload),_)}if(Tr(k)||vr(k))return y=y.get(g)||null,c(h,y,k,_,null);Vu(h,k)}return null}function p(y,h,g,k){for(var _=null,S=null,E=h,A=h=0,P=null;E!==null&&A<g.length;A++){E.index>A?(P=E,E=null):P=E.sibling;var I=f(y,E,g[A],k);if(I===null){E===null&&(E=P);break}e&&E&&I.alternate===null&&n(y,E),h=i(I,h,A),S===null?_=I:S.sibling=I,S=I,E=P}if(A===g.length)return t(y,E),$&&st(y,A),_;if(E===null){for(;A<g.length;A++)E=d(y,g[A],k),E!==null&&(h=i(E,h,A),S===null?_=E:S.sibling=E,S=E);return $&&st(y,A),_}for(E=r(y,E);A<g.length;A++)P=m(E,y,A,g[A],k),P!==null&&(e&&P.alternate!==null&&E.delete(P.key===null?A:P.key),h=i(P,h,A),S===null?_=P:S.sibling=P,S=P);return e&&E.forEach(function(ne){return n(y,ne)}),$&&st(y,A),_}function b(y,h,g,k){var _=vr(g);if(typeof _!="function")throw Error(C(150));if(g=_.call(g),g==null)throw Error(C(151));for(var S=_=null,E=h,A=h=0,P=null,I=g.next();E!==null&&!I.done;A++,I=g.next()){E.index>A?(P=E,E=null):P=E.sibling;var ne=f(y,E,I.value,k);if(ne===null){E===null&&(E=P);break}e&&E&&ne.alternate===null&&n(y,E),h=i(ne,h,A),S===null?_=ne:S.sibling=ne,S=ne,E=P}if(I.done)return t(y,E),$&&st(y,A),_;if(E===null){for(;!I.done;A++,I=g.next())I=d(y,I.value,k),I!==null&&(h=i(I,h,A),S===null?_=I:S.sibling=I,S=I);return $&&st(y,A),_}for(E=r(y,E);!I.done;A++,I=g.next())I=m(E,y,A,I.value,k),I!==null&&(e&&I.alternate!==null&&E.delete(I.key===null?A:I.key),h=i(I,h,A),S===null?_=I:S.sibling=I,S=I);return e&&E.forEach(function(it){return n(y,it)}),$&&st(y,A),_}function v(y,h,g,k){if(typeof g=="object"&&g!==null&&g.type===It&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case ju:e:{for(var _=g.key,S=h;S!==null;){if(S.key===_){if(_=g.type,_===It){if(S.tag===7){t(y,S.sibling),h=u(S,g.props.children),h.return=y,y=h;break e}}else if(S.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Nn&&dc(_)===S.type){t(y,S.sibling),h=u(S,g.props),h.ref=Cr(y,S,g),h.return=y,y=h;break e}t(y,S);break}else n(y,S);S=S.sibling}g.type===It?(h=gt(g.props.children,y.mode,k,g.key),h.return=y,y=h):(k=pi(g.type,g.key,g.props,null,y.mode,k),k.ref=Cr(y,h,g),k.return=y,y=k)}return o(y);case Tt:e:{for(S=g.key;h!==null;){if(h.key===S)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){t(y,h.sibling),h=u(h,g.children||[]),h.return=y,y=h;break e}else{t(y,h);break}else n(y,h);h=h.sibling}h=Zo(g,y.mode,k),h.return=y,y=h}return o(y);case Nn:return S=g._init,v(y,h,S(g._payload),k)}if(Tr(g))return p(y,h,g,k);if(vr(g))return b(y,h,g,k);Vu(y,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,h!==null&&h.tag===6?(t(y,h.sibling),h=u(h,g),h.return=y,y=h):(t(y,h),h=Jo(g,y.mode,k),h.return=y,y=h),o(y)):t(y,h)}return v}var nr=H0(!0),$0=H0(!1),Pi=rt(null),Ni=null,Bt=null,Ll=null;function jl(){Ll=Bt=Ni=null}function Ol(e){var n=Pi.current;H(Pi),e._currentValue=n}function za(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Yt(e,n){Ni=e,Ll=Bt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(we=!0),e.firstContext=null)}function ze(e){var n=e._currentValue;if(Ll!==e)if(e={context:e,memoizedValue:n,next:null},Bt===null){if(Ni===null)throw Error(C(308));Bt=e,Ni.dependencies={lanes:0,firstContext:e}}else Bt=Bt.next=e;return n}var ft=null;function Ml(e){ft===null?ft=[e]:ft.push(e)}function U0(e,n,t,r){var u=n.interleaved;return u===null?(t.next=t,Ml(n)):(t.next=u.next,u.next=t),n.interleaved=t,An(e,r)}function An(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Rn=!1;function Bl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function q0(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function _n(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Gn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,j&2){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,An(e,t)}return u=r.interleaved,u===null?(n.next=n,Ml(r)):(n.next=u.next,u.next=n),r.interleaved=n,An(e,t)}function ai(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Sl(e,t)}}function fc(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var u=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?u=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?u=i=n:i=i.next=n}else u=i=n;t={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Ri(e,n,t,r){var u=e.updateQueue;Rn=!1;var i=u.firstBaseUpdate,o=u.lastBaseUpdate,a=u.shared.pending;if(a!==null){u.shared.pending=null;var l=a,s=l.next;l.next=null,o===null?i=s:o.next=s,o=l;var c=e.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=s:a.next=s,c.lastBaseUpdate=l))}if(i!==null){var d=u.baseState;o=0,c=s=l=null,a=i;do{var f=a.lane,m=a.eventTime;if((r&f)===f){c!==null&&(c=c.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var p=e,b=a;switch(f=n,m=t,b.tag){case 1:if(p=b.payload,typeof p=="function"){d=p.call(m,d,f);break e}d=p;break e;case 3:p.flags=p.flags&-65537|128;case 0:if(p=b.payload,f=typeof p=="function"?p.call(m,d,f):p,f==null)break e;d=G({},d,f);break e;case 2:Rn=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,f=u.effects,f===null?u.effects=[a]:f.push(a))}else m={eventTime:m,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(s=c=m,l=d):c=c.next=m,o|=f;if(a=a.next,a===null){if(a=u.shared.pending,a===null)break;f=a,a=f.next,f.next=null,u.lastBaseUpdate=f,u.shared.pending=null}}while(!0);if(c===null&&(l=d),u.baseState=l,u.firstBaseUpdate=s,u.lastBaseUpdate=c,n=u.shared.interleaved,n!==null){u=n;do o|=u.lane,u=u.next;while(u!==n)}else i===null&&(u.shared.lanes=0);kt|=o,e.lanes=o,e.memoizedState=d}}function pc(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],u=r.callback;if(u!==null){if(r.callback=null,r=t,typeof u!="function")throw Error(C(191,u));u.call(r)}}}var bu={},an=rt(bu),eu=rt(bu),nu=rt(bu);function pt(e){if(e===bu)throw Error(C(174));return e}function zl(e,n){switch(M(nu,n),M(eu,e),M(an,bu),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:va(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=va(n,e)}H(an),M(an,n)}function tr(){H(an),H(eu),H(nu)}function W0(e){pt(nu.current);var n=pt(an.current),t=va(n,e.type);n!==t&&(M(eu,e),M(an,t))}function Hl(e){eu.current===e&&(H(an),H(eu))}var U=rt(0);function Li(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Wo=[];function $l(){for(var e=0;e<Wo.length;e++)Wo[e]._workInProgressVersionPrimary=null;Wo.length=0}var li=Fn.ReactCurrentDispatcher,Go=Fn.ReactCurrentBatchConfig,vt=0,q=null,X=null,ue=null,ji=!1,Br=!1,tu=0,C1=0;function de(){throw Error(C(321))}function Ul(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ke(e[t],n[t]))return!1;return!0}function ql(e,n,t,r,u,i){if(vt=i,q=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,li.current=e===null||e.memoizedState===null?F1:T1,e=t(r,u),Br){i=0;do{if(Br=!1,tu=0,25<=i)throw Error(C(301));i+=1,ue=X=null,n.updateQueue=null,li.current=I1,e=t(r,u)}while(Br)}if(li.current=Oi,n=X!==null&&X.next!==null,vt=0,ue=X=q=null,ji=!1,n)throw Error(C(300));return e}function Wl(){var e=tu!==0;return tu=0,e}function en(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ue===null?q.memoizedState=ue=e:ue=ue.next=e,ue}function He(){if(X===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=X.next;var n=ue===null?q.memoizedState:ue.next;if(n!==null)ue=n,X=e;else{if(e===null)throw Error(C(310));X=e,e={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},ue===null?q.memoizedState=ue=e:ue=ue.next=e}return ue}function ru(e,n){return typeof n=="function"?n(e):n}function Vo(e){var n=He(),t=n.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var r=X,u=r.baseQueue,i=t.pending;if(i!==null){if(u!==null){var o=u.next;u.next=i.next,i.next=o}r.baseQueue=u=i,t.pending=null}if(u!==null){i=u.next,r=r.baseState;var a=o=null,l=null,s=i;do{var c=s.lane;if((vt&c)===c)l!==null&&(l=l.next={lane:0,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),r=s.hasEagerState?s.eagerState:e(r,s.action);else{var d={lane:c,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null};l===null?(a=l=d,o=r):l=l.next=d,q.lanes|=c,kt|=c}s=s.next}while(s!==null&&s!==i);l===null?o=r:l.next=a,Ke(r,n.memoizedState)||(we=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=l,t.lastRenderedState=r}if(e=t.interleaved,e!==null){u=e;do i=u.lane,q.lanes|=i,kt|=i,u=u.next;while(u!==e)}else u===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Qo(e){var n=He(),t=n.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var r=t.dispatch,u=t.pending,i=n.memoizedState;if(u!==null){t.pending=null;var o=u=u.next;do i=e(i,o.action),o=o.next;while(o!==u);Ke(i,n.memoizedState)||(we=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function G0(){}function V0(e,n){var t=q,r=He(),u=n(),i=!Ke(r.memoizedState,u);if(i&&(r.memoizedState=u,we=!0),r=r.queue,Gl(K0.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||ue!==null&&ue.memoizedState.tag&1){if(t.flags|=2048,uu(9,Y0.bind(null,t,r,u,n),void 0,null),oe===null)throw Error(C(349));vt&30||Q0(t,n,u)}return u}function Q0(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=q.updateQueue,n===null?(n={lastEffect:null,stores:null},q.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Y0(e,n,t,r){n.value=t,n.getSnapshot=r,J0(n)&&Z0(e)}function K0(e,n,t){return t(function(){J0(n)&&Z0(e)})}function J0(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ke(e,t)}catch{return!0}}function Z0(e){var n=An(e,1);n!==null&&Ye(n,e,1,-1)}function hc(e){var n=en();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ru,lastRenderedState:e},n.queue=e,e=e.dispatch=D1.bind(null,q,e),[n.memoizedState,e]}function uu(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=q.updateQueue,n===null?(n={lastEffect:null,stores:null},q.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function X0(){return He().memoizedState}function si(e,n,t,r){var u=en();q.flags|=e,u.memoizedState=uu(1|n,t,void 0,r===void 0?null:r)}function io(e,n,t,r){var u=He();r=r===void 0?null:r;var i=void 0;if(X!==null){var o=X.memoizedState;if(i=o.destroy,r!==null&&Ul(r,o.deps)){u.memoizedState=uu(n,t,i,r);return}}q.flags|=e,u.memoizedState=uu(1|n,t,i,r)}function mc(e,n){return si(8390656,8,e,n)}function Gl(e,n){return io(2048,8,e,n)}function ef(e,n){return io(4,2,e,n)}function nf(e,n){return io(4,4,e,n)}function tf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function rf(e,n,t){return t=t!=null?t.concat([e]):null,io(4,4,tf.bind(null,n,e),t)}function Vl(){}function uf(e,n){var t=He();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ul(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function of(e,n){var t=He();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ul(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function af(e,n,t){return vt&21?(Ke(t,n)||(t=d0(),q.lanes|=t,kt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,we=!0),e.memoizedState=t)}function E1(e,n){var t=O;O=t!==0&&4>t?t:4,e(!0);var r=Go.transition;Go.transition={};try{e(!1),n()}finally{O=t,Go.transition=r}}function lf(){return He().memoizedState}function A1(e,n,t){var r=Qn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},sf(e))cf(n,t);else if(t=U0(e,n,t,r),t!==null){var u=ye();Ye(t,e,r,u),df(t,n,r)}}function D1(e,n,t){var r=Qn(e),u={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(sf(e))cf(n,u);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,a=i(o,t);if(u.hasEagerState=!0,u.eagerState=a,Ke(a,o)){var l=n.interleaved;l===null?(u.next=u,Ml(n)):(u.next=l.next,l.next=u),n.interleaved=u;return}}catch{}finally{}t=U0(e,n,u,r),t!==null&&(u=ye(),Ye(t,e,r,u),df(t,n,r))}}function sf(e){var n=e.alternate;return e===q||n!==null&&n===q}function cf(e,n){Br=ji=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function df(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Sl(e,t)}}var Oi={readContext:ze,useCallback:de,useContext:de,useEffect:de,useImperativeHandle:de,useInsertionEffect:de,useLayoutEffect:de,useMemo:de,useReducer:de,useRef:de,useState:de,useDebugValue:de,useDeferredValue:de,useTransition:de,useMutableSource:de,useSyncExternalStore:de,useId:de,unstable_isNewReconciler:!1},F1={readContext:ze,useCallback:function(e,n){return en().memoizedState=[e,n===void 0?null:n],e},useContext:ze,useEffect:mc,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,si(4194308,4,tf.bind(null,n,e),t)},useLayoutEffect:function(e,n){return si(4194308,4,e,n)},useInsertionEffect:function(e,n){return si(4,2,e,n)},useMemo:function(e,n){var t=en();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=en();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=A1.bind(null,q,e),[r.memoizedState,e]},useRef:function(e){var n=en();return e={current:e},n.memoizedState=e},useState:hc,useDebugValue:Vl,useDeferredValue:function(e){return en().memoizedState=e},useTransition:function(){var e=hc(!1),n=e[0];return e=E1.bind(null,e[1]),en().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=q,u=en();if($){if(t===void 0)throw Error(C(407));t=t()}else{if(t=n(),oe===null)throw Error(C(349));vt&30||Q0(r,n,t)}u.memoizedState=t;var i={value:t,getSnapshot:n};return u.queue=i,mc(K0.bind(null,r,i,e),[e]),r.flags|=2048,uu(9,Y0.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=en(),n=oe.identifierPrefix;if($){var t=wn,r=kn;t=(r&~(1<<32-Qe(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=tu++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=C1++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},T1={readContext:ze,useCallback:uf,useContext:ze,useEffect:Gl,useImperativeHandle:rf,useInsertionEffect:ef,useLayoutEffect:nf,useMemo:of,useReducer:Vo,useRef:X0,useState:function(){return Vo(ru)},useDebugValue:Vl,useDeferredValue:function(e){var n=He();return af(n,X.memoizedState,e)},useTransition:function(){var e=Vo(ru)[0],n=He().memoizedState;return[e,n]},useMutableSource:G0,useSyncExternalStore:V0,useId:lf,unstable_isNewReconciler:!1},I1={readContext:ze,useCallback:uf,useContext:ze,useEffect:Gl,useImperativeHandle:rf,useInsertionEffect:ef,useLayoutEffect:nf,useMemo:of,useReducer:Qo,useRef:X0,useState:function(){return Qo(ru)},useDebugValue:Vl,useDeferredValue:function(e){var n=He();return X===null?n.memoizedState=e:af(n,X.memoizedState,e)},useTransition:function(){var e=Qo(ru)[0],n=He().memoizedState;return[e,n]},useMutableSource:G0,useSyncExternalStore:V0,useId:lf,unstable_isNewReconciler:!1};function We(e,n){if(e&&e.defaultProps){n=G({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Ha(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:G({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var oo={isMounted:function(e){return(e=e._reactInternals)?Ct(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ye(),u=Qn(e),i=_n(r,u);i.payload=n,t!=null&&(i.callback=t),n=Gn(e,i,u),n!==null&&(Ye(n,e,u,r),ai(n,e,u))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ye(),u=Qn(e),i=_n(r,u);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=Gn(e,i,u),n!==null&&(Ye(n,e,u,r),ai(n,e,u))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ye(),r=Qn(e),u=_n(t,r);u.tag=2,n!=null&&(u.callback=n),n=Gn(e,u,r),n!==null&&(Ye(n,e,r,t),ai(n,e,r))}};function gc(e,n,t,r,u,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):n.prototype&&n.prototype.isPureReactComponent?!Kr(t,r)||!Kr(u,i):!0}function ff(e,n,t){var r=!1,u=Zn,i=n.contextType;return typeof i=="object"&&i!==null?i=ze(i):(u=Ce(n)?xt:he.current,r=n.contextTypes,i=(r=r!=null)?Xt(e,u):Zn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=oo,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=u,e.__reactInternalMemoizedMaskedChildContext=i),n}function yc(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&oo.enqueueReplaceState(n,n.state,null)}function $a(e,n,t,r){var u=e.stateNode;u.props=t,u.state=e.memoizedState,u.refs={},Bl(e);var i=n.contextType;typeof i=="object"&&i!==null?u.context=ze(i):(i=Ce(n)?xt:he.current,u.context=Xt(e,i)),u.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Ha(e,n,i,t),u.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(n=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),n!==u.state&&oo.enqueueReplaceState(u,u.state,null),Ri(e,t,u,r),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308)}function rr(e,n){try{var t="",r=n;do t+=im(r),r=r.return;while(r);var u=t}catch(i){u=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:u,digest:null}}function Yo(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Ua(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var P1=typeof WeakMap=="function"?WeakMap:Map;function pf(e,n,t){t=_n(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Bi||(Bi=!0,Xa=r),Ua(e,n)},t}function hf(e,n,t){t=_n(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var u=n.value;t.payload=function(){return r(u)},t.callback=function(){Ua(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Ua(e,n),typeof r!="function"&&(Vn===null?Vn=new Set([this]):Vn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function xc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new P1;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(t)||(u.add(t),e=G1.bind(null,e,n,t),n.then(e,e))}function bc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function vc(e,n,t,r,u){return e.mode&1?(e.flags|=65536,e.lanes=u,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=_n(-1,1),n.tag=2,Gn(t,n,1))),t.lanes|=1),e)}var N1=Fn.ReactCurrentOwner,we=!1;function ge(e,n,t,r){n.child=e===null?$0(n,null,t,r):nr(n,e.child,t,r)}function kc(e,n,t,r,u){t=t.render;var i=n.ref;return Yt(n,u),r=ql(e,n,t,r,i,u),t=Wl(),e!==null&&!we?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~u,Dn(e,n,u)):($&&t&&Pl(n),n.flags|=1,ge(e,n,r,u),n.child)}function wc(e,n,t,r,u){if(e===null){var i=t.type;return typeof i=="function"&&!ns(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,mf(e,n,i,r,u)):(e=pi(t.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&u)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Kr,t(o,r)&&e.ref===n.ref)return Dn(e,n,u)}return n.flags|=1,e=Yn(i,r),e.ref=n.ref,e.return=n,n.child=e}function mf(e,n,t,r,u){if(e!==null){var i=e.memoizedProps;if(Kr(i,r)&&e.ref===n.ref)if(we=!1,n.pendingProps=r=i,(e.lanes&u)!==0)e.flags&131072&&(we=!0);else return n.lanes=e.lanes,Dn(e,n,u)}return qa(e,n,t,r,u)}function gf(e,n,t){var r=n.pendingProps,u=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},M(Ht,De),De|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,M(Ht,De),De|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,M(Ht,De),De|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,M(Ht,De),De|=r;return ge(e,n,u,t),n.child}function yf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function qa(e,n,t,r,u){var i=Ce(t)?xt:he.current;return i=Xt(n,i),Yt(n,u),t=ql(e,n,t,r,i,u),r=Wl(),e!==null&&!we?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~u,Dn(e,n,u)):($&&r&&Pl(n),n.flags|=1,ge(e,n,t,u),n.child)}function _c(e,n,t,r,u){if(Ce(t)){var i=!0;Fi(n)}else i=!1;if(Yt(n,u),n.stateNode===null)ci(e,n),ff(n,t,r),$a(n,t,r,u),r=!0;else if(e===null){var o=n.stateNode,a=n.memoizedProps;o.props=a;var l=o.context,s=t.contextType;typeof s=="object"&&s!==null?s=ze(s):(s=Ce(t)?xt:he.current,s=Xt(n,s));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||l!==s)&&yc(n,o,r,s),Rn=!1;var f=n.memoizedState;o.state=f,Ri(n,r,o,u),l=n.memoizedState,a!==r||f!==l||Se.current||Rn?(typeof c=="function"&&(Ha(n,t,c,r),l=n.memoizedState),(a=Rn||gc(n,t,a,r,f,l,s))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=l),o.props=r,o.state=l,o.context=s,r=a):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,q0(e,n),a=n.memoizedProps,s=n.type===n.elementType?a:We(n.type,a),o.props=s,d=n.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ze(l):(l=Ce(t)?xt:he.current,l=Xt(n,l));var m=t.getDerivedStateFromProps;(c=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&yc(n,o,r,l),Rn=!1,f=n.memoizedState,o.state=f,Ri(n,r,o,u);var p=n.memoizedState;a!==d||f!==p||Se.current||Rn?(typeof m=="function"&&(Ha(n,t,m,r),p=n.memoizedState),(s=Rn||gc(n,t,s,r,f,p,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,p,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,p,l)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=p),o.props=r,o.state=p,o.context=l,r=s):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),r=!1)}return Wa(e,n,t,r,i,u)}function Wa(e,n,t,r,u,i){yf(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return u&&lc(n,t,!1),Dn(e,n,i);r=n.stateNode,N1.current=n;var a=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=nr(n,e.child,null,i),n.child=nr(n,null,a,i)):ge(e,n,a,i),n.memoizedState=r.state,u&&lc(n,t,!0),n.child}function xf(e){var n=e.stateNode;n.pendingContext?ac(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ac(e,n.context,!1),zl(e,n.containerInfo)}function Sc(e,n,t,r,u){return er(),Rl(u),n.flags|=256,ge(e,n,t,r),n.child}var Ga={dehydrated:null,treeContext:null,retryLane:0};function Va(e){return{baseLanes:e,cachePool:null,transitions:null}}function bf(e,n,t){var r=n.pendingProps,u=U.current,i=!1,o=(n.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(u&2)!==0),a?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(u|=1),M(U,u&1),e===null)return Ba(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,i?(r=n.mode,i=n.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=so(o,r,0,null),e=gt(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=Va(t),n.memoizedState=Ga,e):Ql(n,o));if(u=e.memoizedState,u!==null&&(a=u.dehydrated,a!==null))return R1(e,n,o,r,a,u,t);if(i){i=r.fallback,o=n.mode,u=e.child,a=u.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&n.child!==u?(r=n.child,r.childLanes=0,r.pendingProps=l,n.deletions=null):(r=Yn(u,l),r.subtreeFlags=u.subtreeFlags&14680064),a!==null?i=Yn(a,i):(i=gt(i,o,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,o=e.child.memoizedState,o=o===null?Va(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~t,n.memoizedState=Ga,r}return i=e.child,e=i.sibling,r=Yn(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Ql(e,n){return n=so({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Qu(e,n,t,r){return r!==null&&Rl(r),nr(n,e.child,null,t),e=Ql(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function R1(e,n,t,r,u,i,o){if(t)return n.flags&256?(n.flags&=-257,r=Yo(Error(C(422))),Qu(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,u=n.mode,r=so({mode:"visible",children:r.children},u,0,null),i=gt(i,u,o,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&nr(n,e.child,null,o),n.child.memoizedState=Va(o),n.memoizedState=Ga,i);if(!(n.mode&1))return Qu(e,n,o,null);if(u.data==="$!"){if(r=u.nextSibling&&u.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(C(419)),r=Yo(i,r,void 0),Qu(e,n,o,r)}if(a=(o&e.childLanes)!==0,we||a){if(r=oe,r!==null){switch(o&-o){case 4:u=2;break;case 16:u=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:u=32;break;case 536870912:u=268435456;break;default:u=0}u=u&(r.suspendedLanes|o)?0:u,u!==0&&u!==i.retryLane&&(i.retryLane=u,An(e,u),Ye(r,e,u,-1))}return es(),r=Yo(Error(C(421))),Qu(e,n,o,r)}return u.data==="$?"?(n.flags|=128,n.child=e.child,n=V1.bind(null,e),u._reactRetry=n,null):(e=i.treeContext,Fe=Wn(u.nextSibling),Te=n,$=!0,Ve=null,e!==null&&(Le[je++]=kn,Le[je++]=wn,Le[je++]=bt,kn=e.id,wn=e.overflow,bt=n),n=Ql(n,r.children),n.flags|=4096,n)}function Cc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),za(e.return,n,t)}function Ko(e,n,t,r,u){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:u}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=u)}function vf(e,n,t){var r=n.pendingProps,u=r.revealOrder,i=r.tail;if(ge(e,n,r.children,t),r=U.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cc(e,t,n);else if(e.tag===19)Cc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(M(U,r),!(n.mode&1))n.memoizedState=null;else switch(u){case"forwards":for(t=n.child,u=null;t!==null;)e=t.alternate,e!==null&&Li(e)===null&&(u=t),t=t.sibling;t=u,t===null?(u=n.child,n.child=null):(u=t.sibling,t.sibling=null),Ko(n,!1,u,t,i);break;case"backwards":for(t=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Li(e)===null){n.child=u;break}e=u.sibling,u.sibling=t,t=u,u=e}Ko(n,!0,t,null,i);break;case"together":Ko(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ci(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Dn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),kt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(C(153));if(n.child!==null){for(e=n.child,t=Yn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Yn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function L1(e,n,t){switch(n.tag){case 3:xf(n),er();break;case 5:W0(n);break;case 1:Ce(n.type)&&Fi(n);break;case 4:zl(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,u=n.memoizedProps.value;M(Pi,r._currentValue),r._currentValue=u;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(M(U,U.current&1),n.flags|=128,null):t&n.child.childLanes?bf(e,n,t):(M(U,U.current&1),e=Dn(e,n,t),e!==null?e.sibling:null);M(U,U.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return vf(e,n,t);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),M(U,U.current),r)break;return null;case 22:case 23:return n.lanes=0,gf(e,n,t)}return Dn(e,n,t)}var kf,Qa,wf,_f;kf=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Qa=function(){};wf=function(e,n,t,r){var u=e.memoizedProps;if(u!==r){e=n.stateNode,pt(an.current);var i=null;switch(t){case"input":u=ga(e,u),r=ga(e,r),i=[];break;case"select":u=G({},u,{value:void 0}),r=G({},r,{value:void 0}),i=[];break;case"textarea":u=ba(e,u),r=ba(e,r),i=[];break;default:typeof u.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ai)}ka(t,r);var o;t=null;for(s in u)if(!r.hasOwnProperty(s)&&u.hasOwnProperty(s)&&u[s]!=null)if(s==="style"){var a=u[s];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else s!=="dangerouslySetInnerHTML"&&s!=="children"&&s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ur.hasOwnProperty(s)?i||(i=[]):(i=i||[]).push(s,null));for(s in r){var l=r[s];if(a=u!=null?u[s]:void 0,r.hasOwnProperty(s)&&l!==a&&(l!=null||a!=null))if(s==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(i||(i=[]),i.push(s,t)),t=l;else s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(i=i||[]).push(s,l)):s==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(s,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&(Ur.hasOwnProperty(s)?(l!=null&&s==="onScroll"&&z("scroll",e),i||a===l||(i=[])):(i=i||[]).push(s,l))}t&&(i=i||[]).push("style",t);var s=i;(n.updateQueue=s)&&(n.flags|=4)}};_f=function(e,n,t,r){t!==r&&(n.flags|=4)};function Er(e,n){if(!$)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function fe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var u=e.child;u!==null;)t|=u.lanes|u.childLanes,r|=u.subtreeFlags&14680064,r|=u.flags&14680064,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)t|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function j1(e,n,t){var r=n.pendingProps;switch(Nl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fe(n),null;case 1:return Ce(n.type)&&Di(),fe(n),null;case 3:return r=n.stateNode,tr(),H(Se),H(he),$l(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Gu(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Ve!==null&&(tl(Ve),Ve=null))),Qa(e,n),fe(n),null;case 5:Hl(n);var u=pt(nu.current);if(t=n.type,e!==null&&n.stateNode!=null)wf(e,n,t,r,u),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(C(166));return fe(n),null}if(e=pt(an.current),Gu(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[nn]=n,r[Xr]=i,e=(n.mode&1)!==0,t){case"dialog":z("cancel",r),z("close",r);break;case"iframe":case"object":case"embed":z("load",r);break;case"video":case"audio":for(u=0;u<Pr.length;u++)z(Pr[u],r);break;case"source":z("error",r);break;case"img":case"image":case"link":z("error",r),z("load",r);break;case"details":z("toggle",r);break;case"input":Rs(r,i),z("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},z("invalid",r);break;case"textarea":js(r,i),z("invalid",r)}ka(t,i),u=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Wu(r.textContent,a,e),u=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Wu(r.textContent,a,e),u=["children",""+a]):Ur.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&z("scroll",r)}switch(t){case"input":Ou(r),Ls(r,i,!0);break;case"textarea":Ou(r),Os(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Ai)}r=u,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=u.nodeType===9?u:u.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Kd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[nn]=n,e[Xr]=r,kf(e,n,!1,!1),n.stateNode=e;e:{switch(o=wa(t,r),t){case"dialog":z("cancel",e),z("close",e),u=r;break;case"iframe":case"object":case"embed":z("load",e),u=r;break;case"video":case"audio":for(u=0;u<Pr.length;u++)z(Pr[u],e);u=r;break;case"source":z("error",e),u=r;break;case"img":case"image":case"link":z("error",e),z("load",e),u=r;break;case"details":z("toggle",e),u=r;break;case"input":Rs(e,r),u=ga(e,r),z("invalid",e);break;case"option":u=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},u=G({},r,{value:void 0}),z("invalid",e);break;case"textarea":js(e,r),u=ba(e,r),z("invalid",e);break;default:u=r}ka(t,u),a=u;for(i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="style"?Xd(e,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Jd(e,l)):i==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&qr(e,l):typeof l=="number"&&qr(e,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Ur.hasOwnProperty(i)?l!=null&&i==="onScroll"&&z("scroll",e):l!=null&&xl(e,i,l,o))}switch(t){case"input":Ou(e),Ls(e,r,!1);break;case"textarea":Ou(e),Os(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Jn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Wt(e,!!r.multiple,i,!1):r.defaultValue!=null&&Wt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof u.onClick=="function"&&(e.onclick=Ai)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return fe(n),null;case 6:if(e&&n.stateNode!=null)_f(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(C(166));if(t=pt(nu.current),pt(an.current),Gu(n)){if(r=n.stateNode,t=n.memoizedProps,r[nn]=n,(i=r.nodeValue!==t)&&(e=Te,e!==null))switch(e.tag){case 3:Wu(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Wu(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[nn]=n,n.stateNode=r}return fe(n),null;case 13:if(H(U),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if($&&Fe!==null&&n.mode&1&&!(n.flags&128))z0(),er(),n.flags|=98560,i=!1;else if(i=Gu(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(C(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(C(317));i[nn]=n}else er(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;fe(n),i=!1}else Ve!==null&&(tl(Ve),Ve=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||U.current&1?ee===0&&(ee=3):es())),n.updateQueue!==null&&(n.flags|=4),fe(n),null);case 4:return tr(),Qa(e,n),e===null&&Jr(n.stateNode.containerInfo),fe(n),null;case 10:return Ol(n.type._context),fe(n),null;case 17:return Ce(n.type)&&Di(),fe(n),null;case 19:if(H(U),i=n.memoizedState,i===null)return fe(n),null;if(r=(n.flags&128)!==0,o=i.rendering,o===null)if(r)Er(i,!1);else{if(ee!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Li(e),o!==null){for(n.flags|=128,Er(i,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return M(U,U.current&1|2),n.child}e=e.sibling}i.tail!==null&&K()>ur&&(n.flags|=128,r=!0,Er(i,!1),n.lanes=4194304)}else{if(!r)if(e=Li(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Er(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!$)return fe(n),null}else 2*K()-i.renderingStartTime>ur&&t!==1073741824&&(n.flags|=128,r=!0,Er(i,!1),n.lanes=4194304);i.isBackwards?(o.sibling=n.child,n.child=o):(t=i.last,t!==null?t.sibling=o:n.child=o,i.last=o)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=K(),n.sibling=null,t=U.current,M(U,r?t&1|2:t&1),n):(fe(n),null);case 22:case 23:return Xl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?De&1073741824&&(fe(n),n.subtreeFlags&6&&(n.flags|=8192)):fe(n),null;case 24:return null;case 25:return null}throw Error(C(156,n.tag))}function O1(e,n){switch(Nl(n),n.tag){case 1:return Ce(n.type)&&Di(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return tr(),H(Se),H(he),$l(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Hl(n),null;case 13:if(H(U),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(C(340));er()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return H(U),null;case 4:return tr(),null;case 10:return Ol(n.type._context),null;case 22:case 23:return Xl(),null;case 24:return null;default:return null}}var Yu=!1,pe=!1,M1=typeof WeakSet=="function"?WeakSet:Set,D=null;function zt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){V(e,n,r)}else t.current=null}function Ya(e,n,t){try{t()}catch(r){V(e,n,r)}}var Ec=!1;function B1(e,n){if(Pa=Si,e=A0(),Il(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var u=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,s=0,c=0,d=e,f=null;n:for(;;){for(var m;d!==t||u!==0&&d.nodeType!==3||(a=o+u),d!==i||r!==0&&d.nodeType!==3||(l=o+r),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)f=d,d=m;for(;;){if(d===e)break n;if(f===t&&++s===u&&(a=o),f===i&&++c===r&&(l=o),(m=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=m}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Na={focusedElem:e,selectionRange:t},Si=!1,D=n;D!==null;)if(n=D,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,D=e;else for(;D!==null;){n=D;try{var p=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(p!==null){var b=p.memoizedProps,v=p.memoizedState,y=n.stateNode,h=y.getSnapshotBeforeUpdate(n.elementType===n.type?b:We(n.type,b),v);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var g=n.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(C(163))}}catch(k){V(n,n.return,k)}if(e=n.sibling,e!==null){e.return=n.return,D=e;break}D=n.return}return p=Ec,Ec=!1,p}function zr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var u=r=r.next;do{if((u.tag&e)===e){var i=u.destroy;u.destroy=void 0,i!==void 0&&Ya(n,t,i)}u=u.next}while(u!==r)}}function ao(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Ka(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Sf(e){var n=e.alternate;n!==null&&(e.alternate=null,Sf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[nn],delete n[Xr],delete n[ja],delete n[k1],delete n[w1])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Cf(e){return e.tag===5||e.tag===3||e.tag===4}function Ac(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Cf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ja(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ai));else if(r!==4&&(e=e.child,e!==null))for(Ja(e,n,t),e=e.sibling;e!==null;)Ja(e,n,t),e=e.sibling}function Za(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Za(e,n,t),e=e.sibling;e!==null;)Za(e,n,t),e=e.sibling}var le=null,Ge=!1;function In(e,n,t){for(t=t.child;t!==null;)Ef(e,n,t),t=t.sibling}function Ef(e,n,t){if(on&&typeof on.onCommitFiberUnmount=="function")try{on.onCommitFiberUnmount(Xi,t)}catch{}switch(t.tag){case 5:pe||zt(t,n);case 6:var r=le,u=Ge;le=null,In(e,n,t),le=r,Ge=u,le!==null&&(Ge?(e=le,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):le.removeChild(t.stateNode));break;case 18:le!==null&&(Ge?(e=le,t=t.stateNode,e.nodeType===8?Uo(e.parentNode,t):e.nodeType===1&&Uo(e,t),Qr(e)):Uo(le,t.stateNode));break;case 4:r=le,u=Ge,le=t.stateNode.containerInfo,Ge=!0,In(e,n,t),le=r,Ge=u;break;case 0:case 11:case 14:case 15:if(!pe&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){u=r=r.next;do{var i=u,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ya(t,n,o),u=u.next}while(u!==r)}In(e,n,t);break;case 1:if(!pe&&(zt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){V(t,n,a)}In(e,n,t);break;case 21:In(e,n,t);break;case 22:t.mode&1?(pe=(r=pe)||t.memoizedState!==null,In(e,n,t),pe=r):In(e,n,t);break;default:In(e,n,t)}}function Dc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new M1),n.forEach(function(r){var u=Q1.bind(null,e,r);t.has(r)||(t.add(r),r.then(u,u))})}}function qe(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var u=t[r];try{var i=e,o=n,a=o;e:for(;a!==null;){switch(a.tag){case 5:le=a.stateNode,Ge=!1;break e;case 3:le=a.stateNode.containerInfo,Ge=!0;break e;case 4:le=a.stateNode.containerInfo,Ge=!0;break e}a=a.return}if(le===null)throw Error(C(160));Ef(i,o,u),le=null,Ge=!1;var l=u.alternate;l!==null&&(l.return=null),u.return=null}catch(s){V(u,n,s)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Af(n,e),n=n.sibling}function Af(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(qe(n,e),Xe(e),r&4){try{zr(3,e,e.return),ao(3,e)}catch(b){V(e,e.return,b)}try{zr(5,e,e.return)}catch(b){V(e,e.return,b)}}break;case 1:qe(n,e),Xe(e),r&512&&t!==null&&zt(t,t.return);break;case 5:if(qe(n,e),Xe(e),r&512&&t!==null&&zt(t,t.return),e.flags&32){var u=e.stateNode;try{qr(u,"")}catch(b){V(e,e.return,b)}}if(r&4&&(u=e.stateNode,u!=null)){var i=e.memoizedProps,o=t!==null?t.memoizedProps:i,a=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&Qd(u,i),wa(a,o);var s=wa(a,i);for(o=0;o<l.length;o+=2){var c=l[o],d=l[o+1];c==="style"?Xd(u,d):c==="dangerouslySetInnerHTML"?Jd(u,d):c==="children"?qr(u,d):xl(u,c,d,s)}switch(a){case"input":ya(u,i);break;case"textarea":Yd(u,i);break;case"select":var f=u._wrapperState.wasMultiple;u._wrapperState.wasMultiple=!!i.multiple;var m=i.value;m!=null?Wt(u,!!i.multiple,m,!1):f!==!!i.multiple&&(i.defaultValue!=null?Wt(u,!!i.multiple,i.defaultValue,!0):Wt(u,!!i.multiple,i.multiple?[]:"",!1))}u[Xr]=i}catch(b){V(e,e.return,b)}}break;case 6:if(qe(n,e),Xe(e),r&4){if(e.stateNode===null)throw Error(C(162));u=e.stateNode,i=e.memoizedProps;try{u.nodeValue=i}catch(b){V(e,e.return,b)}}break;case 3:if(qe(n,e),Xe(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Qr(n.containerInfo)}catch(b){V(e,e.return,b)}break;case 4:qe(n,e),Xe(e);break;case 13:qe(n,e),Xe(e),u=e.child,u.flags&8192&&(i=u.memoizedState!==null,u.stateNode.isHidden=i,!i||u.alternate!==null&&u.alternate.memoizedState!==null||(Jl=K())),r&4&&Dc(e);break;case 22:if(c=t!==null&&t.memoizedState!==null,e.mode&1?(pe=(s=pe)||c,qe(n,e),pe=s):qe(n,e),Xe(e),r&8192){if(s=e.memoizedState!==null,(e.stateNode.isHidden=s)&&!c&&e.mode&1)for(D=e,c=e.child;c!==null;){for(d=D=c;D!==null;){switch(f=D,m=f.child,f.tag){case 0:case 11:case 14:case 15:zr(4,f,f.return);break;case 1:zt(f,f.return);var p=f.stateNode;if(typeof p.componentWillUnmount=="function"){r=f,t=f.return;try{n=r,p.props=n.memoizedProps,p.state=n.memoizedState,p.componentWillUnmount()}catch(b){V(r,t,b)}}break;case 5:zt(f,f.return);break;case 22:if(f.memoizedState!==null){Tc(d);continue}}m!==null?(m.return=f,D=m):Tc(d)}c=c.sibling}e:for(c=null,d=e;;){if(d.tag===5){if(c===null){c=d;try{u=d.stateNode,s?(i=u.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Zd("display",o))}catch(b){V(e,e.return,b)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=s?"":d.memoizedProps}catch(b){V(e,e.return,b)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:qe(n,e),Xe(e),r&4&&Dc(e);break;case 21:break;default:qe(n,e),Xe(e)}}function Xe(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Cf(t)){var r=t;break e}t=t.return}throw Error(C(160))}switch(r.tag){case 5:var u=r.stateNode;r.flags&32&&(qr(u,""),r.flags&=-33);var i=Ac(e);Za(e,i,u);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Ac(e);Ja(e,a,o);break;default:throw Error(C(161))}}catch(l){V(e,e.return,l)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function z1(e,n,t){D=e,Df(e)}function Df(e,n,t){for(var r=(e.mode&1)!==0;D!==null;){var u=D,i=u.child;if(u.tag===22&&r){var o=u.memoizedState!==null||Yu;if(!o){var a=u.alternate,l=a!==null&&a.memoizedState!==null||pe;a=Yu;var s=pe;if(Yu=o,(pe=l)&&!s)for(D=u;D!==null;)o=D,l=o.child,o.tag===22&&o.memoizedState!==null?Ic(u):l!==null?(l.return=o,D=l):Ic(u);for(;i!==null;)D=i,Df(i),i=i.sibling;D=u,Yu=a,pe=s}Fc(e)}else u.subtreeFlags&8772&&i!==null?(i.return=u,D=i):Fc(e)}}function Fc(e){for(;D!==null;){var n=D;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:pe||ao(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!pe)if(t===null)r.componentDidMount();else{var u=n.elementType===n.type?t.memoizedProps:We(n.type,t.memoizedProps);r.componentDidUpdate(u,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&pc(n,i,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}pc(n,o,t)}break;case 5:var a=n.stateNode;if(t===null&&n.flags&4){t=a;var l=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var s=n.alternate;if(s!==null){var c=s.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Qr(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(C(163))}pe||n.flags&512&&Ka(n)}catch(f){V(n,n.return,f)}}if(n===e){D=null;break}if(t=n.sibling,t!==null){t.return=n.return,D=t;break}D=n.return}}function Tc(e){for(;D!==null;){var n=D;if(n===e){D=null;break}var t=n.sibling;if(t!==null){t.return=n.return,D=t;break}D=n.return}}function Ic(e){for(;D!==null;){var n=D;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{ao(4,n)}catch(l){V(n,t,l)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var u=n.return;try{r.componentDidMount()}catch(l){V(n,u,l)}}var i=n.return;try{Ka(n)}catch(l){V(n,i,l)}break;case 5:var o=n.return;try{Ka(n)}catch(l){V(n,o,l)}}}catch(l){V(n,n.return,l)}if(n===e){D=null;break}var a=n.sibling;if(a!==null){a.return=n.return,D=a;break}D=n.return}}var H1=Math.ceil,Mi=Fn.ReactCurrentDispatcher,Yl=Fn.ReactCurrentOwner,Be=Fn.ReactCurrentBatchConfig,j=0,oe=null,J=null,se=0,De=0,Ht=rt(0),ee=0,iu=null,kt=0,lo=0,Kl=0,Hr=null,ke=null,Jl=0,ur=1/0,yn=null,Bi=!1,Xa=null,Vn=null,Ku=!1,zn=null,zi=0,$r=0,el=null,di=-1,fi=0;function ye(){return j&6?K():di!==-1?di:di=K()}function Qn(e){return e.mode&1?j&2&&se!==0?se&-se:S1.transition!==null?(fi===0&&(fi=d0()),fi):(e=O,e!==0||(e=window.event,e=e===void 0?16:x0(e.type)),e):1}function Ye(e,n,t,r){if(50<$r)throw $r=0,el=null,Error(C(185));gu(e,t,r),(!(j&2)||e!==oe)&&(e===oe&&(!(j&2)&&(lo|=t),ee===4&&On(e,se)),Ee(e,r),t===1&&j===0&&!(n.mode&1)&&(ur=K()+500,uo&&ut()))}function Ee(e,n){var t=e.callbackNode;Sm(e,n);var r=_i(e,e===oe?se:0);if(r===0)t!==null&&zs(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&zs(t),n===1)e.tag===0?_1(Pc.bind(null,e)):O0(Pc.bind(null,e)),b1(function(){!(j&6)&&ut()}),t=null;else{switch(f0(r)){case 1:t=_l;break;case 4:t=s0;break;case 16:t=wi;break;case 536870912:t=c0;break;default:t=wi}t=jf(t,Ff.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Ff(e,n){if(di=-1,fi=0,j&6)throw Error(C(327));var t=e.callbackNode;if(Kt()&&e.callbackNode!==t)return null;var r=_i(e,e===oe?se:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Hi(e,r);else{n=r;var u=j;j|=2;var i=If();(oe!==e||se!==n)&&(yn=null,ur=K()+500,mt(e,n));do try{q1();break}catch(a){Tf(e,a)}while(!0);jl(),Mi.current=i,j=u,J!==null?n=0:(oe=null,se=0,n=ee)}if(n!==0){if(n===2&&(u=Aa(e),u!==0&&(r=u,n=nl(e,u))),n===1)throw t=iu,mt(e,0),On(e,r),Ee(e,K()),t;if(n===6)On(e,r);else{if(u=e.current.alternate,!(r&30)&&!$1(u)&&(n=Hi(e,r),n===2&&(i=Aa(e),i!==0&&(r=i,n=nl(e,i))),n===1))throw t=iu,mt(e,0),On(e,r),Ee(e,K()),t;switch(e.finishedWork=u,e.finishedLanes=r,n){case 0:case 1:throw Error(C(345));case 2:ct(e,ke,yn);break;case 3:if(On(e,r),(r&130023424)===r&&(n=Jl+500-K(),10<n)){if(_i(e,0)!==0)break;if(u=e.suspendedLanes,(u&r)!==r){ye(),e.pingedLanes|=e.suspendedLanes&u;break}e.timeoutHandle=La(ct.bind(null,e,ke,yn),n);break}ct(e,ke,yn);break;case 4:if(On(e,r),(r&4194240)===r)break;for(n=e.eventTimes,u=-1;0<r;){var o=31-Qe(r);i=1<<o,o=n[o],o>u&&(u=o),r&=~i}if(r=u,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*H1(r/1960))-r,10<r){e.timeoutHandle=La(ct.bind(null,e,ke,yn),r);break}ct(e,ke,yn);break;case 5:ct(e,ke,yn);break;default:throw Error(C(329))}}}return Ee(e,K()),e.callbackNode===t?Ff.bind(null,e):null}function nl(e,n){var t=Hr;return e.current.memoizedState.isDehydrated&&(mt(e,n).flags|=256),e=Hi(e,n),e!==2&&(n=ke,ke=t,n!==null&&tl(n)),e}function tl(e){ke===null?ke=e:ke.push.apply(ke,e)}function $1(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var u=t[r],i=u.getSnapshot;u=u.value;try{if(!Ke(i(),u))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function On(e,n){for(n&=~Kl,n&=~lo,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Qe(n),r=1<<t;e[t]=-1,n&=~r}}function Pc(e){if(j&6)throw Error(C(327));Kt();var n=_i(e,0);if(!(n&1))return Ee(e,K()),null;var t=Hi(e,n);if(e.tag!==0&&t===2){var r=Aa(e);r!==0&&(n=r,t=nl(e,r))}if(t===1)throw t=iu,mt(e,0),On(e,n),Ee(e,K()),t;if(t===6)throw Error(C(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,ct(e,ke,yn),Ee(e,K()),null}function Zl(e,n){var t=j;j|=1;try{return e(n)}finally{j=t,j===0&&(ur=K()+500,uo&&ut())}}function wt(e){zn!==null&&zn.tag===0&&!(j&6)&&Kt();var n=j;j|=1;var t=Be.transition,r=O;try{if(Be.transition=null,O=1,e)return e()}finally{O=r,Be.transition=t,j=n,!(j&6)&&ut()}}function Xl(){De=Ht.current,H(Ht)}function mt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,x1(t)),J!==null)for(t=J.return;t!==null;){var r=t;switch(Nl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Di();break;case 3:tr(),H(Se),H(he),$l();break;case 5:Hl(r);break;case 4:tr();break;case 13:H(U);break;case 19:H(U);break;case 10:Ol(r.type._context);break;case 22:case 23:Xl()}t=t.return}if(oe=e,J=e=Yn(e.current,null),se=De=n,ee=0,iu=null,Kl=lo=kt=0,ke=Hr=null,ft!==null){for(n=0;n<ft.length;n++)if(t=ft[n],r=t.interleaved,r!==null){t.interleaved=null;var u=r.next,i=t.pending;if(i!==null){var o=i.next;i.next=u,r.next=o}t.pending=r}ft=null}return e}function Tf(e,n){do{var t=J;try{if(jl(),li.current=Oi,ji){for(var r=q.memoizedState;r!==null;){var u=r.queue;u!==null&&(u.pending=null),r=r.next}ji=!1}if(vt=0,ue=X=q=null,Br=!1,tu=0,Yl.current=null,t===null||t.return===null){ee=1,iu=n,J=null;break}e:{var i=e,o=t.return,a=t,l=n;if(n=se,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var s=l,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var m=bc(o);if(m!==null){m.flags&=-257,vc(m,o,a,i,n),m.mode&1&&xc(i,s,n),n=m,l=s;var p=n.updateQueue;if(p===null){var b=new Set;b.add(l),n.updateQueue=b}else p.add(l);break e}else{if(!(n&1)){xc(i,s,n),es();break e}l=Error(C(426))}}else if($&&a.mode&1){var v=bc(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),vc(v,o,a,i,n),Rl(rr(l,a));break e}}i=l=rr(l,a),ee!==4&&(ee=2),Hr===null?Hr=[i]:Hr.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var y=pf(i,l,n);fc(i,y);break e;case 1:a=l;var h=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof h.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Vn===null||!Vn.has(g)))){i.flags|=65536,n&=-n,i.lanes|=n;var k=hf(i,a,n);fc(i,k);break e}}i=i.return}while(i!==null)}Nf(t)}catch(_){n=_,J===t&&t!==null&&(J=t=t.return);continue}break}while(!0)}function If(){var e=Mi.current;return Mi.current=Oi,e===null?Oi:e}function es(){(ee===0||ee===3||ee===2)&&(ee=4),oe===null||!(kt&268435455)&&!(lo&268435455)||On(oe,se)}function Hi(e,n){var t=j;j|=2;var r=If();(oe!==e||se!==n)&&(yn=null,mt(e,n));do try{U1();break}catch(u){Tf(e,u)}while(!0);if(jl(),j=t,Mi.current=r,J!==null)throw Error(C(261));return oe=null,se=0,ee}function U1(){for(;J!==null;)Pf(J)}function q1(){for(;J!==null&&!mm();)Pf(J)}function Pf(e){var n=Lf(e.alternate,e,De);e.memoizedProps=e.pendingProps,n===null?Nf(e):J=n,Yl.current=null}function Nf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=O1(t,n),t!==null){t.flags&=32767,J=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ee=6,J=null;return}}else if(t=j1(t,n,De),t!==null){J=t;return}if(n=n.sibling,n!==null){J=n;return}J=n=e}while(n!==null);ee===0&&(ee=5)}function ct(e,n,t){var r=O,u=Be.transition;try{Be.transition=null,O=1,W1(e,n,t,r)}finally{Be.transition=u,O=r}return null}function W1(e,n,t,r){do Kt();while(zn!==null);if(j&6)throw Error(C(327));t=e.finishedWork;var u=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(C(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(Cm(e,i),e===oe&&(J=oe=null,se=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ku||(Ku=!0,jf(wi,function(){return Kt(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=Be.transition,Be.transition=null;var o=O;O=1;var a=j;j|=4,Yl.current=null,B1(e,t),Af(t,e),d1(Na),Si=!!Pa,Na=Pa=null,e.current=t,z1(t),gm(),j=a,O=o,Be.transition=i}else e.current=t;if(Ku&&(Ku=!1,zn=e,zi=u),i=e.pendingLanes,i===0&&(Vn=null),bm(t.stateNode),Ee(e,K()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)u=n[t],r(u.value,{componentStack:u.stack,digest:u.digest});if(Bi)throw Bi=!1,e=Xa,Xa=null,e;return zi&1&&e.tag!==0&&Kt(),i=e.pendingLanes,i&1?e===el?$r++:($r=0,el=e):$r=0,ut(),null}function Kt(){if(zn!==null){var e=f0(zi),n=Be.transition,t=O;try{if(Be.transition=null,O=16>e?16:e,zn===null)var r=!1;else{if(e=zn,zn=null,zi=0,j&6)throw Error(C(331));var u=j;for(j|=4,D=e.current;D!==null;){var i=D,o=i.child;if(D.flags&16){var a=i.deletions;if(a!==null){for(var l=0;l<a.length;l++){var s=a[l];for(D=s;D!==null;){var c=D;switch(c.tag){case 0:case 11:case 15:zr(8,c,i)}var d=c.child;if(d!==null)d.return=c,D=d;else for(;D!==null;){c=D;var f=c.sibling,m=c.return;if(Sf(c),c===s){D=null;break}if(f!==null){f.return=m,D=f;break}D=m}}}var p=i.alternate;if(p!==null){var b=p.child;if(b!==null){p.child=null;do{var v=b.sibling;b.sibling=null,b=v}while(b!==null)}}D=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,D=o;else e:for(;D!==null;){if(i=D,i.flags&2048)switch(i.tag){case 0:case 11:case 15:zr(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,D=y;break e}D=i.return}}var h=e.current;for(D=h;D!==null;){o=D;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,D=g;else e:for(o=h;D!==null;){if(a=D,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ao(9,a)}}catch(_){V(a,a.return,_)}if(a===o){D=null;break e}var k=a.sibling;if(k!==null){k.return=a.return,D=k;break e}D=a.return}}if(j=u,ut(),on&&typeof on.onPostCommitFiberRoot=="function")try{on.onPostCommitFiberRoot(Xi,e)}catch{}r=!0}return r}finally{O=t,Be.transition=n}}return!1}function Nc(e,n,t){n=rr(t,n),n=pf(e,n,1),e=Gn(e,n,1),n=ye(),e!==null&&(gu(e,1,n),Ee(e,n))}function V(e,n,t){if(e.tag===3)Nc(e,e,t);else for(;n!==null;){if(n.tag===3){Nc(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Vn===null||!Vn.has(r))){e=rr(t,e),e=hf(n,e,1),n=Gn(n,e,1),e=ye(),n!==null&&(gu(n,1,e),Ee(n,e));break}}n=n.return}}function G1(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ye(),e.pingedLanes|=e.suspendedLanes&t,oe===e&&(se&t)===t&&(ee===4||ee===3&&(se&130023424)===se&&500>K()-Jl?mt(e,0):Kl|=t),Ee(e,n)}function Rf(e,n){n===0&&(e.mode&1?(n=zu,zu<<=1,!(zu&130023424)&&(zu=4194304)):n=1);var t=ye();e=An(e,n),e!==null&&(gu(e,n,t),Ee(e,t))}function V1(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Rf(e,t)}function Q1(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(t=u.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(C(314))}r!==null&&r.delete(n),Rf(e,t)}var Lf;Lf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Se.current)we=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return we=!1,L1(e,n,t);we=!!(e.flags&131072)}else we=!1,$&&n.flags&1048576&&M0(n,Ii,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;ci(e,n),e=n.pendingProps;var u=Xt(n,he.current);Yt(n,t),u=ql(null,n,r,e,u,t);var i=Wl();return n.flags|=1,typeof u=="object"&&u!==null&&typeof u.render=="function"&&u.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Ce(r)?(i=!0,Fi(n)):i=!1,n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,Bl(n),u.updater=oo,n.stateNode=u,u._reactInternals=n,$a(n,r,e,t),n=Wa(null,n,r,!0,i,t)):(n.tag=0,$&&i&&Pl(n),ge(null,n,u,t),n=n.child),n;case 16:r=n.elementType;e:{switch(ci(e,n),e=n.pendingProps,u=r._init,r=u(r._payload),n.type=r,u=n.tag=K1(r),e=We(r,e),u){case 0:n=qa(null,n,r,e,t);break e;case 1:n=_c(null,n,r,e,t);break e;case 11:n=kc(null,n,r,e,t);break e;case 14:n=wc(null,n,r,We(r.type,e),t);break e}throw Error(C(306,r,""))}return n;case 0:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:We(r,u),qa(e,n,r,u,t);case 1:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:We(r,u),_c(e,n,r,u,t);case 3:e:{if(xf(n),e===null)throw Error(C(387));r=n.pendingProps,i=n.memoizedState,u=i.element,q0(e,n),Ri(n,r,null,t);var o=n.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){u=rr(Error(C(423)),n),n=Sc(e,n,r,t,u);break e}else if(r!==u){u=rr(Error(C(424)),n),n=Sc(e,n,r,t,u);break e}else for(Fe=Wn(n.stateNode.containerInfo.firstChild),Te=n,$=!0,Ve=null,t=$0(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(er(),r===u){n=Dn(e,n,t);break e}ge(e,n,r,t)}n=n.child}return n;case 5:return W0(n),e===null&&Ba(n),r=n.type,u=n.pendingProps,i=e!==null?e.memoizedProps:null,o=u.children,Ra(r,u)?o=null:i!==null&&Ra(r,i)&&(n.flags|=32),yf(e,n),ge(e,n,o,t),n.child;case 6:return e===null&&Ba(n),null;case 13:return bf(e,n,t);case 4:return zl(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=nr(n,null,r,t):ge(e,n,r,t),n.child;case 11:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:We(r,u),kc(e,n,r,u,t);case 7:return ge(e,n,n.pendingProps,t),n.child;case 8:return ge(e,n,n.pendingProps.children,t),n.child;case 12:return ge(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,u=n.pendingProps,i=n.memoizedProps,o=u.value,M(Pi,r._currentValue),r._currentValue=o,i!==null)if(Ke(i.value,o)){if(i.children===u.children&&!Se.current){n=Dn(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=_n(-1,t&-t),l.tag=2;var s=i.updateQueue;if(s!==null){s=s.shared;var c=s.pending;c===null?l.next=l:(l.next=c.next,c.next=l),s.pending=l}}i.lanes|=t,l=i.alternate,l!==null&&(l.lanes|=t),za(i.return,t,n),a.lanes|=t;break}l=l.next}}else if(i.tag===10)o=i.type===n.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(C(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),za(o,t,n),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===n){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}ge(e,n,u.children,t),n=n.child}return n;case 9:return u=n.type,r=n.pendingProps.children,Yt(n,t),u=ze(u),r=r(u),n.flags|=1,ge(e,n,r,t),n.child;case 14:return r=n.type,u=We(r,n.pendingProps),u=We(r.type,u),wc(e,n,r,u,t);case 15:return mf(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,u=n.pendingProps,u=n.elementType===r?u:We(r,u),ci(e,n),n.tag=1,Ce(r)?(e=!0,Fi(n)):e=!1,Yt(n,t),ff(n,r,u),$a(n,r,u,t),Wa(null,n,r,!0,e,t);case 19:return vf(e,n,t);case 22:return gf(e,n,t)}throw Error(C(156,n.tag))};function jf(e,n){return l0(e,n)}function Y1(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oe(e,n,t,r){return new Y1(e,n,t,r)}function ns(e){return e=e.prototype,!(!e||!e.isReactComponent)}function K1(e){if(typeof e=="function")return ns(e)?1:0;if(e!=null){if(e=e.$$typeof,e===vl)return 11;if(e===kl)return 14}return 2}function Yn(e,n){var t=e.alternate;return t===null?(t=Oe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function pi(e,n,t,r,u,i){var o=2;if(r=e,typeof e=="function")ns(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case It:return gt(t.children,u,i,n);case bl:o=8,u|=8;break;case fa:return e=Oe(12,t,n,u|2),e.elementType=fa,e.lanes=i,e;case pa:return e=Oe(13,t,n,u),e.elementType=pa,e.lanes=i,e;case ha:return e=Oe(19,t,n,u),e.elementType=ha,e.lanes=i,e;case Wd:return so(t,u,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ud:o=10;break e;case qd:o=9;break e;case vl:o=11;break e;case kl:o=14;break e;case Nn:o=16,r=null;break e}throw Error(C(130,e==null?e:typeof e,""))}return n=Oe(o,t,n,u),n.elementType=e,n.type=r,n.lanes=i,n}function gt(e,n,t,r){return e=Oe(7,e,r,n),e.lanes=t,e}function so(e,n,t,r){return e=Oe(22,e,r,n),e.elementType=Wd,e.lanes=t,e.stateNode={isHidden:!1},e}function Jo(e,n,t){return e=Oe(6,e,null,n),e.lanes=t,e}function Zo(e,n,t){return n=Oe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function J1(e,n,t,r,u){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Po(0),this.expirationTimes=Po(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Po(0),this.identifierPrefix=r,this.onRecoverableError=u,this.mutableSourceEagerHydrationData=null}function ts(e,n,t,r,u,i,o,a,l){return e=new J1(e,n,t,a,l),n===1?(n=1,i===!0&&(n|=8)):n=0,i=Oe(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bl(i),e}function Z1(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tt,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Of(e){if(!e)return Zn;e=e._reactInternals;e:{if(Ct(e)!==e||e.tag!==1)throw Error(C(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Ce(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(C(171))}if(e.tag===1){var t=e.type;if(Ce(t))return j0(e,t,n)}return n}function Mf(e,n,t,r,u,i,o,a,l){return e=ts(t,r,!0,e,u,i,o,a,l),e.context=Of(null),t=e.current,r=ye(),u=Qn(t),i=_n(r,u),i.callback=n??null,Gn(t,i,u),e.current.lanes=u,gu(e,u,r),Ee(e,r),e}function co(e,n,t,r){var u=n.current,i=ye(),o=Qn(u);return t=Of(t),n.context===null?n.context=t:n.pendingContext=t,n=_n(i,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Gn(u,n,o),e!==null&&(Ye(e,u,o,i),ai(e,u,o)),o}function $i(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Rc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function rs(e,n){Rc(e,n),(e=e.alternate)&&Rc(e,n)}function X1(){return null}var Bf=typeof reportError=="function"?reportError:function(e){console.error(e)};function us(e){this._internalRoot=e}fo.prototype.render=us.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(C(409));co(e,n,null,null)};fo.prototype.unmount=us.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;wt(function(){co(null,e,null,null)}),n[En]=null}};function fo(e){this._internalRoot=e}fo.prototype.unstable_scheduleHydration=function(e){if(e){var n=m0();e={blockedOn:null,target:e,priority:n};for(var t=0;t<jn.length&&n!==0&&n<jn[t].priority;t++);jn.splice(t,0,e),t===0&&y0(e)}};function is(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function po(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Lc(){}function eg(e,n,t,r,u){if(u){if(typeof r=="function"){var i=r;r=function(){var s=$i(o);i.call(s)}}var o=Mf(n,r,e,0,null,!1,!1,"",Lc);return e._reactRootContainer=o,e[En]=o.current,Jr(e.nodeType===8?e.parentNode:e),wt(),o}for(;u=e.lastChild;)e.removeChild(u);if(typeof r=="function"){var a=r;r=function(){var s=$i(l);a.call(s)}}var l=ts(e,0,!1,null,null,!1,!1,"",Lc);return e._reactRootContainer=l,e[En]=l.current,Jr(e.nodeType===8?e.parentNode:e),wt(function(){co(n,l,t,r)}),l}function ho(e,n,t,r,u){var i=t._reactRootContainer;if(i){var o=i;if(typeof u=="function"){var a=u;u=function(){var l=$i(o);a.call(l)}}co(n,o,e,u)}else o=eg(t,n,e,u,r);return $i(o)}p0=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Ir(n.pendingLanes);t!==0&&(Sl(n,t|1),Ee(n,K()),!(j&6)&&(ur=K()+500,ut()))}break;case 13:wt(function(){var r=An(e,1);if(r!==null){var u=ye();Ye(r,e,1,u)}}),rs(e,1)}};Cl=function(e){if(e.tag===13){var n=An(e,134217728);if(n!==null){var t=ye();Ye(n,e,134217728,t)}rs(e,134217728)}};h0=function(e){if(e.tag===13){var n=Qn(e),t=An(e,n);if(t!==null){var r=ye();Ye(t,e,n,r)}rs(e,n)}};m0=function(){return O};g0=function(e,n){var t=O;try{return O=e,n()}finally{O=t}};Sa=function(e,n,t){switch(n){case"input":if(ya(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var u=ro(r);if(!u)throw Error(C(90));Vd(r),ya(r,u)}}}break;case"textarea":Yd(e,t);break;case"select":n=t.value,n!=null&&Wt(e,!!t.multiple,n,!1)}};t0=Zl;r0=wt;var ng={usingClientEntryPoint:!1,Events:[xu,Lt,ro,e0,n0,Zl]},Ar={findFiberByHostInstance:dt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},tg={bundleType:Ar.bundleType,version:Ar.version,rendererPackageName:Ar.rendererPackageName,rendererConfig:Ar.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Fn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=o0(e),e===null?null:e.stateNode},findFiberByHostInstance:Ar.findFiberByHostInstance||X1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ju.isDisabled&&Ju.supportsFiber)try{Xi=Ju.inject(tg),on=Ju}catch{}}Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ng;Ne.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!is(n))throw Error(C(200));return Z1(e,n,null,t)};Ne.createRoot=function(e,n){if(!is(e))throw Error(C(299));var t=!1,r="",u=Bf;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=ts(e,1,!1,null,null,t,!1,r,u),e[En]=n.current,Jr(e.nodeType===8?e.parentNode:e),new us(n)};Ne.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=o0(n),e=e===null?null:e.stateNode,e};Ne.flushSync=function(e){return wt(e)};Ne.hydrate=function(e,n,t){if(!po(n))throw Error(C(200));return ho(null,e,n,!0,t)};Ne.hydrateRoot=function(e,n,t){if(!is(e))throw Error(C(405));var r=t!=null&&t.hydratedSources||null,u=!1,i="",o=Bf;if(t!=null&&(t.unstable_strictMode===!0&&(u=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=Mf(n,null,e,1,t??null,u,!1,i,o),e[En]=n.current,Jr(e),r)for(e=0;e<r.length;e++)t=r[e],u=t._getVersion,u=u(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,u]:n.mutableSourceEagerHydrationData.push(t,u);return new fo(n)};Ne.render=function(e,n,t){if(!po(n))throw Error(C(200));return ho(null,e,n,!1,t)};Ne.unmountComponentAtNode=function(e){if(!po(e))throw Error(C(40));return e._reactRootContainer?(wt(function(){ho(null,null,e,!1,function(){e._reactRootContainer=null,e[En]=null})}),!0):!1};Ne.unstable_batchedUpdates=Zl;Ne.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!po(t))throw Error(C(200));if(e==null||e._reactInternals===void 0)throw Error(C(38));return ho(e,n,t,!1,r)};Ne.version="18.3.1-next-f1338f8080-20240426";function zf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zf)}catch(e){console.error(e)}}zf(),Bd.exports=Ne;var rg=Bd.exports,Hf,jc=rg;Hf=jc.createRoot,jc.hydrateRoot;var os={};Object.defineProperty(os,"__esModule",{value:!0});os.parse=cg;os.serialize=dg;const ug=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,ig=/^[\u0021-\u003A\u003C-\u007E]*$/,og=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,ag=/^[\u0020-\u003A\u003D-\u007E]*$/,lg=Object.prototype.toString,sg=(()=>{const e=function(){};return e.prototype=Object.create(null),e})();function cg(e,n){const t=new sg,r=e.length;if(r<2)return t;const u=(n==null?void 0:n.decode)||fg;let i=0;do{const o=e.indexOf("=",i);if(o===-1)break;const a=e.indexOf(";",i),l=a===-1?r:a;if(o>l){i=e.lastIndexOf(";",o-1)+1;continue}const s=Oc(e,i,o),c=Mc(e,o,s),d=e.slice(s,c);if(t[d]===void 0){let f=Oc(e,o+1,l),m=Mc(e,l,f);const p=u(e.slice(f,m));t[d]=p}i=l+1}while(i<r);return t}function Oc(e,n,t){do{const r=e.charCodeAt(n);if(r!==32&&r!==9)return n}while(++n<t);return t}function Mc(e,n,t){for(;n>t;){const r=e.charCodeAt(--n);if(r!==32&&r!==9)return n+1}return t}function dg(e,n,t){const r=(t==null?void 0:t.encode)||encodeURIComponent;if(!ug.test(e))throw new TypeError(`argument name is invalid: ${e}`);const u=r(n);if(!ig.test(u))throw new TypeError(`argument val is invalid: ${n}`);let i=e+"="+u;if(!t)return i;if(t.maxAge!==void 0){if(!Number.isInteger(t.maxAge))throw new TypeError(`option maxAge is invalid: ${t.maxAge}`);i+="; Max-Age="+t.maxAge}if(t.domain){if(!og.test(t.domain))throw new TypeError(`option domain is invalid: ${t.domain}`);i+="; Domain="+t.domain}if(t.path){if(!ag.test(t.path))throw new TypeError(`option path is invalid: ${t.path}`);i+="; Path="+t.path}if(t.expires){if(!pg(t.expires)||!Number.isFinite(t.expires.valueOf()))throw new TypeError(`option expires is invalid: ${t.expires}`);i+="; Expires="+t.expires.toUTCString()}if(t.httpOnly&&(i+="; HttpOnly"),t.secure&&(i+="; Secure"),t.partitioned&&(i+="; Partitioned"),t.priority)switch(typeof t.priority=="string"?t.priority.toLowerCase():void 0){case"low":i+="; Priority=Low";break;case"medium":i+="; Priority=Medium";break;case"high":i+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${t.priority}`)}if(t.sameSite)switch(typeof t.sameSite=="string"?t.sameSite.toLowerCase():t.sameSite){case!0:case"strict":i+="; SameSite=Strict";break;case"lax":i+="; SameSite=Lax";break;case"none":i+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${t.sameSite}`)}return i}function fg(e){if(e.indexOf("%")===-1)return e;try{return decodeURIComponent(e)}catch{return e}}function pg(e){return lg.call(e)==="[object Date]"}/**
 * react-router v7.1.5
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Bc="popstate";function hg(e={}){function n(r,u){let{pathname:i,search:o,hash:a}=r.location;return rl("",{pathname:i,search:o,hash:a},u.state&&u.state.usr||null,u.state&&u.state.key||"default")}function t(r,u){return typeof u=="string"?u:ou(u)}return gg(n,t,null,e)}function W(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function sn(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function mg(){return Math.random().toString(36).substring(2,10)}function zc(e,n){return{usr:e.state,key:e.key,idx:n}}function rl(e,n,t=null,r){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof n=="string"?hr(n):n,state:t,key:n&&n.key||r||mg()}}function ou({pathname:e="/",search:n="",hash:t=""}){return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),t&&t!=="#"&&(e+=t.charAt(0)==="#"?t:"#"+t),e}function hr(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substring(t),e=e.substring(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substring(r),e=e.substring(0,r)),e&&(n.pathname=e)}return n}function gg(e,n,t,r={}){let{window:u=document.defaultView,v5Compat:i=!1}=r,o=u.history,a="POP",l=null,s=c();s==null&&(s=0,o.replaceState({...o.state,idx:s},""));function c(){return(o.state||{idx:null}).idx}function d(){a="POP";let v=c(),y=v==null?null:v-s;s=v,l&&l({action:a,location:b.location,delta:y})}function f(v,y){a="PUSH";let h=rl(b.location,v,y);s=c()+1;let g=zc(h,s),k=b.createHref(h);try{o.pushState(g,"",k)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;u.location.assign(k)}i&&l&&l({action:a,location:b.location,delta:1})}function m(v,y){a="REPLACE";let h=rl(b.location,v,y);s=c();let g=zc(h,s),k=b.createHref(h);o.replaceState(g,"",k),i&&l&&l({action:a,location:b.location,delta:0})}function p(v){let y=u.location.origin!=="null"?u.location.origin:u.location.href,h=typeof v=="string"?v:ou(v);return h=h.replace(/ $/,"%20"),W(y,`No window.location.(origin|href) available to create URL for href: ${h}`),new URL(h,y)}let b={get action(){return a},get location(){return e(u,o)},listen(v){if(l)throw new Error("A history only accepts one active listener");return u.addEventListener(Bc,d),l=v,()=>{u.removeEventListener(Bc,d),l=null}},createHref(v){return n(u,v)},createURL:p,encodeLocation(v){let y=p(v);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:f,replace:m,go(v){return o.go(v)}};return b}function $f(e,n,t="/"){return yg(e,n,t,!1)}function yg(e,n,t,r){let u=typeof n=="string"?hr(n):n,i=Xn(u.pathname||"/",t);if(i==null)return null;let o=Uf(e);xg(o);let a=null;for(let l=0;a==null&&l<o.length;++l){let s=Fg(i);a=Ag(o[l],s,r)}return a}function Uf(e,n=[],t=[],r=""){let u=(i,o,a)=>{let l={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(W(l.relativePath.startsWith(r),`Absolute route path "${l.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),l.relativePath=l.relativePath.slice(r.length));let s=Sn([r,l.relativePath]),c=t.concat(l);i.children&&i.children.length>0&&(W(i.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${s}".`),Uf(i.children,n,c,s)),!(i.path==null&&!i.index)&&n.push({path:s,score:Cg(s,i.index),routesMeta:c})};return e.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))u(i,o);else for(let l of qf(i.path))u(i,o,l)}),n}function qf(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,u=t.endsWith("?"),i=t.replace(/\?$/,"");if(r.length===0)return u?[i,""]:[i];let o=qf(r.join("/")),a=[];return a.push(...o.map(l=>l===""?i:[i,l].join("/"))),u&&a.push(...o),a.map(l=>e.startsWith("/")&&l===""?"/":l)}function xg(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:Eg(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}var bg=/^:[\w-]+$/,vg=3,kg=2,wg=1,_g=10,Sg=-2,Hc=e=>e==="*";function Cg(e,n){let t=e.split("/"),r=t.length;return t.some(Hc)&&(r+=Sg),n&&(r+=kg),t.filter(u=>!Hc(u)).reduce((u,i)=>u+(bg.test(i)?vg:i===""?wg:_g),r)}function Eg(e,n){return e.length===n.length&&e.slice(0,-1).every((r,u)=>r===n[u])?e[e.length-1]-n[n.length-1]:0}function Ag(e,n,t=!1){let{routesMeta:r}=e,u={},i="/",o=[];for(let a=0;a<r.length;++a){let l=r[a],s=a===r.length-1,c=i==="/"?n:n.slice(i.length)||"/",d=Ui({path:l.relativePath,caseSensitive:l.caseSensitive,end:s},c),f=l.route;if(!d&&s&&t&&!r[r.length-1].route.index&&(d=Ui({path:l.relativePath,caseSensitive:l.caseSensitive,end:!1},c)),!d)return null;Object.assign(u,d.params),o.push({params:u,pathname:Sn([i,d.pathname]),pathnameBase:Ng(Sn([i,d.pathnameBase])),route:f}),d.pathnameBase!=="/"&&(i=Sn([i,d.pathnameBase]))}return o}function Ui(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=Dg(e.path,e.caseSensitive,e.end),u=n.match(t);if(!u)return null;let i=u[0],o=i.replace(/(.)\/+$/,"$1"),a=u.slice(1);return{params:r.reduce((s,{paramName:c,isOptional:d},f)=>{if(c==="*"){let p=a[f]||"";o=i.slice(0,i.length-p.length).replace(/(.)\/+$/,"$1")}const m=a[f];return d&&!m?s[c]=void 0:s[c]=(m||"").replace(/%2F/g,"/"),s},{}),pathname:i,pathnameBase:o,pattern:e}}function Dg(e,n=!1,t=!0){sn(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let r=[],u="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,l)=>(r.push({paramName:a,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),u+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?u+="\\/*$":e!==""&&e!=="/"&&(u+="(?:(?=\\/|$))"),[new RegExp(u,n?void 0:"i"),r]}function Fg(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return sn(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${n}).`),e}}function Xn(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}function Tg(e,n="/"){let{pathname:t,search:r="",hash:u=""}=typeof e=="string"?hr(e):e;return{pathname:t?t.startsWith("/")?t:Ig(t,n):n,search:Rg(r),hash:Lg(u)}}function Ig(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(u=>{u===".."?t.length>1&&t.pop():u!=="."&&t.push(u)}),t.length>1?t.join("/"):"/"}function Xo(e,n,t,r){return`Cannot include a '${e}' character in a manually specified \`to.${n}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${t}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Pg(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function Wf(e){let n=Pg(e);return n.map((t,r)=>r===n.length-1?t.pathname:t.pathnameBase)}function Gf(e,n,t,r=!1){let u;typeof e=="string"?u=hr(e):(u={...e},W(!u.pathname||!u.pathname.includes("?"),Xo("?","pathname","search",u)),W(!u.pathname||!u.pathname.includes("#"),Xo("#","pathname","hash",u)),W(!u.search||!u.search.includes("#"),Xo("#","search","hash",u)));let i=e===""||u.pathname==="",o=i?"/":u.pathname,a;if(o==null)a=t;else{let d=n.length-1;if(!r&&o.startsWith("..")){let f=o.split("/");for(;f[0]==="..";)f.shift(),d-=1;u.pathname=f.join("/")}a=d>=0?n[d]:"/"}let l=Tg(u,a),s=o&&o!=="/"&&o.endsWith("/"),c=(i||o===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(s||c)&&(l.pathname+="/"),l}var Sn=e=>e.join("/").replace(/\/\/+/g,"/"),Ng=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Rg=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Lg=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function jg(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var Vf=["POST","PUT","PATCH","DELETE"];new Set(Vf);var Og=["GET",...Vf];new Set(Og);var mr=w.createContext(null);mr.displayName="DataRouter";var mo=w.createContext(null);mo.displayName="DataRouterState";var Qf=w.createContext({isTransitioning:!1});Qf.displayName="ViewTransition";var Mg=w.createContext(new Map);Mg.displayName="Fetchers";var Bg=w.createContext(null);Bg.displayName="Await";var dn=w.createContext(null);dn.displayName="Navigation";var vu=w.createContext(null);vu.displayName="Location";var fn=w.createContext({outlet:null,matches:[],isDataRoute:!1});fn.displayName="Route";var as=w.createContext(null);as.displayName="RouteError";function zg(e,{relative:n}={}){W(ku(),"useHref() may be used only in the context of a <Router> component.");let{basename:t,navigator:r}=w.useContext(dn),{hash:u,pathname:i,search:o}=wu(e,{relative:n}),a=i;return t!=="/"&&(a=i==="/"?t:Sn([t,i])),r.createHref({pathname:a,search:o,hash:u})}function ku(){return w.useContext(vu)!=null}function pn(){return W(ku(),"useLocation() may be used only in the context of a <Router> component."),w.useContext(vu).location}var Yf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Kf(e){w.useContext(dn).static||w.useLayoutEffect(e)}function Jf(){let{isDataRoute:e}=w.useContext(fn);return e?e2():Hg()}function Hg(){W(ku(),"useNavigate() may be used only in the context of a <Router> component.");let e=w.useContext(mr),{basename:n,navigator:t}=w.useContext(dn),{matches:r}=w.useContext(fn),{pathname:u}=pn(),i=JSON.stringify(Wf(r)),o=w.useRef(!1);return Kf(()=>{o.current=!0}),w.useCallback((l,s={})=>{if(sn(o.current,Yf),!o.current)return;if(typeof l=="number"){t.go(l);return}let c=Gf(l,JSON.parse(i),u,s.relative==="path");e==null&&n!=="/"&&(c.pathname=c.pathname==="/"?n:Sn([n,c.pathname])),(s.replace?t.replace:t.push)(c,s.state,s)},[n,t,i,u,e])}w.createContext(null);function $g(){let{matches:e}=w.useContext(fn),n=e[e.length-1];return n?n.params:{}}function wu(e,{relative:n}={}){let{matches:t}=w.useContext(fn),{pathname:r}=pn(),u=JSON.stringify(Wf(t));return w.useMemo(()=>Gf(e,JSON.parse(u),r,n==="path"),[e,u,r,n])}function Ug(e,n){return Zf(e,n)}function Zf(e,n,t,r){var h;W(ku(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u,static:i}=w.useContext(dn),{matches:o}=w.useContext(fn),a=o[o.length-1],l=a?a.params:{},s=a?a.pathname:"/",c=a?a.pathnameBase:"/",d=a&&a.route;{let g=d&&d.path||"";Xf(s,!d||g.endsWith("*")||g.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${g}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${g}"> to <Route path="${g==="/"?"*":`${g}/*`}">.`)}let f=pn(),m;if(n){let g=typeof n=="string"?hr(n):n;W(c==="/"||((h=g.pathname)==null?void 0:h.startsWith(c)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${g.pathname}" was given in the \`location\` prop.`),m=g}else m=f;let p=m.pathname||"/",b=p;if(c!=="/"){let g=c.replace(/^\//,"").split("/");b="/"+p.replace(/^\//,"").split("/").slice(g.length).join("/")}let v=!i&&t&&t.matches&&t.matches.length>0?t.matches:$f(e,{pathname:b});sn(d||v!=null,`No routes matched location "${m.pathname}${m.search}${m.hash}" `),sn(v==null||v[v.length-1].route.element!==void 0||v[v.length-1].route.Component!==void 0||v[v.length-1].route.lazy!==void 0,`Matched leaf route at location "${m.pathname}${m.search}${m.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let y=Qg(v&&v.map(g=>Object.assign({},g,{params:Object.assign({},l,g.params),pathname:Sn([c,u.encodeLocation?u.encodeLocation(g.pathname).pathname:g.pathname]),pathnameBase:g.pathnameBase==="/"?c:Sn([c,u.encodeLocation?u.encodeLocation(g.pathnameBase).pathname:g.pathnameBase])})),o,t,r);return n&&y?w.createElement(vu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...m},navigationType:"POP"}},y):y}function qg(){let e=Xg(),n=jg(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,r="rgba(200,200,200, 0.5)",u={padding:"0.5rem",backgroundColor:r},i={padding:"2px 4px",backgroundColor:r},o=null;return console.error("Error handled by React Router default ErrorBoundary:",e),o=w.createElement(w.Fragment,null,w.createElement("p",null,"💿 Hey developer 👋"),w.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",w.createElement("code",{style:i},"ErrorBoundary")," or"," ",w.createElement("code",{style:i},"errorElement")," prop on your route.")),w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},n),t?w.createElement("pre",{style:u},t):null,o)}var Wg=w.createElement(qg,null),Gg=class extends w.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?w.createElement(fn.Provider,{value:this.props.routeContext},w.createElement(as.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Vg({routeContext:e,match:n,children:t}){let r=w.useContext(mr);return r&&r.static&&r.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=n.route.id),w.createElement(fn.Provider,{value:e},t)}function Qg(e,n=[],t=null,r=null){if(e==null){if(!t)return null;if(t.errors)e=t.matches;else if(n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let u=e,i=t==null?void 0:t.errors;if(i!=null){let l=u.findIndex(s=>s.route.id&&(i==null?void 0:i[s.route.id])!==void 0);W(l>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(i).join(",")}`),u=u.slice(0,Math.min(u.length,l+1))}let o=!1,a=-1;if(t)for(let l=0;l<u.length;l++){let s=u[l];if((s.route.HydrateFallback||s.route.hydrateFallbackElement)&&(a=l),s.route.id){let{loaderData:c,errors:d}=t,f=s.route.loader&&!c.hasOwnProperty(s.route.id)&&(!d||d[s.route.id]===void 0);if(s.route.lazy||f){o=!0,a>=0?u=u.slice(0,a+1):u=[u[0]];break}}}return u.reduceRight((l,s,c)=>{let d,f=!1,m=null,p=null;t&&(d=i&&s.route.id?i[s.route.id]:void 0,m=s.route.errorElement||Wg,o&&(a<0&&c===0?(Xf("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),f=!0,p=null):a===c&&(f=!0,p=s.route.hydrateFallbackElement||null)));let b=n.concat(u.slice(0,c+1)),v=()=>{let y;return d?y=m:f?y=p:s.route.Component?y=w.createElement(s.route.Component,null):s.route.element?y=s.route.element:y=l,w.createElement(Vg,{match:s,routeContext:{outlet:l,matches:b,isDataRoute:t!=null},children:y})};return t&&(s.route.ErrorBoundary||s.route.errorElement||c===0)?w.createElement(Gg,{location:t.location,revalidation:t.revalidation,component:m,error:d,children:v(),routeContext:{outlet:null,matches:b,isDataRoute:!0}}):v()},null)}function ls(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Yg(e){let n=w.useContext(mr);return W(n,ls(e)),n}function Kg(e){let n=w.useContext(mo);return W(n,ls(e)),n}function Jg(e){let n=w.useContext(fn);return W(n,ls(e)),n}function ss(e){let n=Jg(e),t=n.matches[n.matches.length-1];return W(t.route.id,`${e} can only be used on routes that contain a unique "id"`),t.route.id}function Zg(){return ss("useRouteId")}function Xg(){var r;let e=w.useContext(as),n=Kg("useRouteError"),t=ss("useRouteError");return e!==void 0?e:(r=n.errors)==null?void 0:r[t]}function e2(){let{router:e}=Yg("useNavigate"),n=ss("useNavigate"),t=w.useRef(!1);return Kf(()=>{t.current=!0}),w.useCallback(async(u,i={})=>{sn(t.current,Yf),t.current&&(typeof u=="number"?e.navigate(u):await e.navigate(u,{fromRouteId:n,...i}))},[e,n])}var $c={};function Xf(e,n,t){!n&&!$c[e]&&($c[e]=!0,sn(!1,t))}w.memo(n2);function n2({routes:e,future:n,state:t}){return Zf(e,void 0,t,n)}function Pn(e){W(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function t2({basename:e="/",children:n=null,location:t,navigationType:r="POP",navigator:u,static:i=!1}){W(!ku(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let o=e.replace(/^\/*/,"/"),a=w.useMemo(()=>({basename:o,navigator:u,static:i,future:{}}),[o,u,i]);typeof t=="string"&&(t=hr(t));let{pathname:l="/",search:s="",hash:c="",state:d=null,key:f="default"}=t,m=w.useMemo(()=>{let p=Xn(l,o);return p==null?null:{location:{pathname:p,search:s,hash:c,state:d,key:f},navigationType:r}},[o,l,s,c,d,f,r]);return sn(m!=null,`<Router basename="${o}"> is not able to match the URL "${l}${s}${c}" because it does not start with the basename, so the <Router> won't render anything.`),m==null?null:w.createElement(dn.Provider,{value:a},w.createElement(vu.Provider,{children:n,value:m}))}function r2({children:e,location:n}){return Ug(ul(e),n)}function ul(e,n=[]){let t=[];return w.Children.forEach(e,(r,u)=>{if(!w.isValidElement(r))return;let i=[...n,u];if(r.type===w.Fragment){t.push.apply(t,ul(r.props.children,i));return}W(r.type===Pn,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),W(!r.props.index||!r.props.children,"An index route cannot have child routes.");let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=ul(r.props.children,i)),t.push(o)}),t}var hi="get",mi="application/x-www-form-urlencoded";function go(e){return e!=null&&typeof e.tagName=="string"}function u2(e){return go(e)&&e.tagName.toLowerCase()==="button"}function i2(e){return go(e)&&e.tagName.toLowerCase()==="form"}function o2(e){return go(e)&&e.tagName.toLowerCase()==="input"}function a2(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function l2(e,n){return e.button===0&&(!n||n==="_self")&&!a2(e)}var Zu=null;function s2(){if(Zu===null)try{new FormData(document.createElement("form"),0),Zu=!1}catch{Zu=!0}return Zu}var c2=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function ea(e){return e!=null&&!c2.has(e)?(sn(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${mi}"`),null):e}function d2(e,n){let t,r,u,i,o;if(i2(e)){let a=e.getAttribute("action");r=a?Xn(a,n):null,t=e.getAttribute("method")||hi,u=ea(e.getAttribute("enctype"))||mi,i=new FormData(e)}else if(u2(e)||o2(e)&&(e.type==="submit"||e.type==="image")){let a=e.form;if(a==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let l=e.getAttribute("formaction")||a.getAttribute("action");if(r=l?Xn(l,n):null,t=e.getAttribute("formmethod")||a.getAttribute("method")||hi,u=ea(e.getAttribute("formenctype"))||ea(a.getAttribute("enctype"))||mi,i=new FormData(a,e),!s2()){let{name:s,type:c,value:d}=e;if(c==="image"){let f=s?`${s}.`:"";i.append(`${f}x`,"0"),i.append(`${f}y`,"0")}else s&&i.append(s,d)}}else{if(go(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');t=hi,r=null,u=mi,o=e}return i&&u==="text/plain"&&(o=i,i=void 0),{action:r,method:t.toLowerCase(),encType:u,formData:i,body:o}}function cs(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}async function f2(e,n){if(e.id in n)return n[e.id];try{let t=await import(e.module);return n[e.id]=t,t}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function p2(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function h2(e,n,t){let r=await Promise.all(e.map(async u=>{let i=n.routes[u.route.id];if(i){let o=await f2(i,t);return o.links?o.links():[]}return[]}));return x2(r.flat(1).filter(p2).filter(u=>u.rel==="stylesheet"||u.rel==="preload").map(u=>u.rel==="stylesheet"?{...u,rel:"prefetch",as:"style"}:{...u,rel:"prefetch"}))}function Uc(e,n,t,r,u,i){let o=(l,s)=>t[s]?l.route.id!==t[s].route.id:!0,a=(l,s)=>{var c;return t[s].pathname!==l.pathname||((c=t[s].route.path)==null?void 0:c.endsWith("*"))&&t[s].params["*"]!==l.params["*"]};return i==="assets"?n.filter((l,s)=>o(l,s)||a(l,s)):i==="data"?n.filter((l,s)=>{var d;let c=r.routes[l.route.id];if(!c||!c.hasLoader)return!1;if(o(l,s)||a(l,s))return!0;if(l.route.shouldRevalidate){let f=l.route.shouldRevalidate({currentUrl:new URL(u.pathname+u.search+u.hash,window.origin),currentParams:((d=t[0])==null?void 0:d.params)||{},nextUrl:new URL(e,window.origin),nextParams:l.params,defaultShouldRevalidate:!0});if(typeof f=="boolean")return f}return!0}):[]}function m2(e,n){return g2(e.map(t=>{let r=n.routes[t.route.id];if(!r)return[];let u=[r.module];return r.imports&&(u=u.concat(r.imports)),u}).flat(1))}function g2(e){return[...new Set(e)]}function y2(e){let n={},t=Object.keys(e).sort();for(let r of t)n[r]=e[r];return n}function x2(e,n){let t=new Set;return new Set(n),e.reduce((r,u)=>{let i=JSON.stringify(y2(u));return t.has(i)||(t.add(i),r.push({key:i,link:u})),r},[])}function b2(e){let n=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return n.pathname==="/"?n.pathname="_root.data":n.pathname=`${n.pathname.replace(/\/$/,"")}.data`,n}function v2(){let e=w.useContext(mr);return cs(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function k2(){let e=w.useContext(mo);return cs(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var ds=w.createContext(void 0);ds.displayName="FrameworkContext";function ep(){let e=w.useContext(ds);return cs(e,"You must render this element inside a <HydratedRouter> element"),e}function w2(e,n){let t=w.useContext(ds),[r,u]=w.useState(!1),[i,o]=w.useState(!1),{onFocus:a,onBlur:l,onMouseEnter:s,onMouseLeave:c,onTouchStart:d}=n,f=w.useRef(null);w.useEffect(()=>{if(e==="render"&&o(!0),e==="viewport"){let b=y=>{y.forEach(h=>{o(h.isIntersecting)})},v=new IntersectionObserver(b,{threshold:.5});return f.current&&v.observe(f.current),()=>{v.disconnect()}}},[e]),w.useEffect(()=>{if(r){let b=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(b)}}},[r]);let m=()=>{u(!0)},p=()=>{u(!1),o(!1)};return t?e!=="intent"?[i,f,{}]:[i,f,{onFocus:Dr(a,m),onBlur:Dr(l,p),onMouseEnter:Dr(s,m),onMouseLeave:Dr(c,p),onTouchStart:Dr(d,m)}]:[!1,f,{}]}function Dr(e,n){return t=>{e&&e(t),t.defaultPrevented||n(t)}}function _2({page:e,...n}){let{router:t}=v2(),r=w.useMemo(()=>$f(t.routes,e,t.basename),[t.routes,e,t.basename]);return r?w.createElement(C2,{page:e,matches:r,...n}):null}function S2(e){let{manifest:n,routeModules:t}=ep(),[r,u]=w.useState([]);return w.useEffect(()=>{let i=!1;return h2(e,n,t).then(o=>{i||u(o)}),()=>{i=!0}},[e,n,t]),r}function C2({page:e,matches:n,...t}){let r=pn(),{manifest:u,routeModules:i}=ep(),{loaderData:o,matches:a}=k2(),l=w.useMemo(()=>Uc(e,n,a,u,r,"data"),[e,n,a,u,r]),s=w.useMemo(()=>Uc(e,n,a,u,r,"assets"),[e,n,a,u,r]),c=w.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let m=new Set,p=!1;if(n.forEach(v=>{var h;let y=u.routes[v.route.id];!y||!y.hasLoader||(!l.some(g=>g.route.id===v.route.id)&&v.route.id in o&&((h=i[v.route.id])!=null&&h.shouldRevalidate)||y.hasClientLoader?p=!0:m.add(v.route.id))}),m.size===0)return[];let b=b2(e);return p&&m.size>0&&b.searchParams.set("_routes",n.filter(v=>m.has(v.route.id)).map(v=>v.route.id).join(",")),[b.pathname+b.search]},[o,r,u,l,n,e,i]),d=w.useMemo(()=>m2(s,u),[s,u]),f=S2(s);return w.createElement(w.Fragment,null,c.map(m=>w.createElement("link",{key:m,rel:"prefetch",as:"fetch",href:m,...t})),d.map(m=>w.createElement("link",{key:m,rel:"modulepreload",href:m,...t})),f.map(({key:m,link:p})=>w.createElement("link",{key:m,...p})))}function E2(...e){return n=>{e.forEach(t=>{typeof t=="function"?t(n):t!=null&&(t.current=n)})}}var np=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{np&&(window.__reactRouterVersion="7.1.5")}catch{}function A2({basename:e,children:n,window:t}){let r=w.useRef();r.current==null&&(r.current=hg({window:t,v5Compat:!0}));let u=r.current,[i,o]=w.useState({action:u.action,location:u.location}),a=w.useCallback(l=>{w.startTransition(()=>o(l))},[o]);return w.useLayoutEffect(()=>u.listen(a),[u,a]),w.createElement(t2,{basename:e,children:n,location:i.location,navigationType:i.action,navigator:u})}var tp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Me=w.forwardRef(function({onClick:n,discover:t="render",prefetch:r="none",relative:u,reloadDocument:i,replace:o,state:a,target:l,to:s,preventScrollReset:c,viewTransition:d,...f},m){let{basename:p}=w.useContext(dn),b=typeof s=="string"&&tp.test(s),v,y=!1;if(typeof s=="string"&&b&&(v=s,np))try{let P=new URL(window.location.href),I=s.startsWith("//")?new URL(P.protocol+s):new URL(s),ne=Xn(I.pathname,p);I.origin===P.origin&&ne!=null?s=ne+I.search+I.hash:y=!0}catch{sn(!1,`<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let h=zg(s,{relative:u}),[g,k,_]=w2(r,f),S=I2(s,{replace:o,state:a,target:l,preventScrollReset:c,relative:u,viewTransition:d});function E(P){n&&n(P),P.defaultPrevented||S(P)}let A=w.createElement("a",{...f,..._,href:v||h,onClick:y||i?n:E,ref:E2(m,k),target:l,"data-discover":!b&&t==="render"?"true":void 0});return g&&!b?w.createElement(w.Fragment,null,A,w.createElement(_2,{page:h})):A});Me.displayName="Link";var D2=w.forwardRef(function({"aria-current":n="page",caseSensitive:t=!1,className:r="",end:u=!1,style:i,to:o,viewTransition:a,children:l,...s},c){let d=wu(o,{relative:s.relative}),f=pn(),m=w.useContext(mo),{navigator:p,basename:b}=w.useContext(dn),v=m!=null&&j2(d)&&a===!0,y=p.encodeLocation?p.encodeLocation(d).pathname:d.pathname,h=f.pathname,g=m&&m.navigation&&m.navigation.location?m.navigation.location.pathname:null;t||(h=h.toLowerCase(),g=g?g.toLowerCase():null,y=y.toLowerCase()),g&&b&&(g=Xn(g,b)||g);const k=y!=="/"&&y.endsWith("/")?y.length-1:y.length;let _=h===y||!u&&h.startsWith(y)&&h.charAt(k)==="/",S=g!=null&&(g===y||!u&&g.startsWith(y)&&g.charAt(y.length)==="/"),E={isActive:_,isPending:S,isTransitioning:v},A=_?n:void 0,P;typeof r=="function"?P=r(E):P=[r,_?"active":null,S?"pending":null,v?"transitioning":null].filter(Boolean).join(" ");let I=typeof i=="function"?i(E):i;return w.createElement(Me,{...s,"aria-current":A,className:P,ref:c,style:I,to:o,viewTransition:a},typeof l=="function"?l(E):l)});D2.displayName="NavLink";var F2=w.forwardRef(({discover:e="render",fetcherKey:n,navigate:t,reloadDocument:r,replace:u,state:i,method:o=hi,action:a,onSubmit:l,relative:s,preventScrollReset:c,viewTransition:d,...f},m)=>{let p=R2(),b=L2(a,{relative:s}),v=o.toLowerCase()==="get"?"get":"post",y=typeof a=="string"&&tp.test(a),h=g=>{if(l&&l(g),g.defaultPrevented)return;g.preventDefault();let k=g.nativeEvent.submitter,_=(k==null?void 0:k.getAttribute("formmethod"))||o;p(k||g.currentTarget,{fetcherKey:n,method:_,navigate:t,replace:u,state:i,relative:s,preventScrollReset:c,viewTransition:d})};return w.createElement("form",{ref:m,method:v,action:b,onSubmit:r?l:h,...f,"data-discover":!y&&e==="render"?"true":void 0})});F2.displayName="Form";function T2(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function rp(e){let n=w.useContext(mr);return W(n,T2(e)),n}function I2(e,{target:n,replace:t,state:r,preventScrollReset:u,relative:i,viewTransition:o}={}){let a=Jf(),l=pn(),s=wu(e,{relative:i});return w.useCallback(c=>{if(l2(c,n)){c.preventDefault();let d=t!==void 0?t:ou(l)===ou(s);a(e,{replace:d,state:r,preventScrollReset:u,relative:i,viewTransition:o})}},[l,a,s,t,r,n,e,u,i,o])}var P2=0,N2=()=>`__${String(++P2)}__`;function R2(){let{router:e}=rp("useSubmit"),{basename:n}=w.useContext(dn),t=Zg();return w.useCallback(async(r,u={})=>{let{action:i,method:o,encType:a,formData:l,body:s}=d2(r,n);if(u.navigate===!1){let c=u.fetcherKey||N2();await e.fetch(c,t,u.action||i,{preventScrollReset:u.preventScrollReset,formData:l,body:s,formMethod:u.method||o,formEncType:u.encType||a,flushSync:u.flushSync})}else await e.navigate(u.action||i,{preventScrollReset:u.preventScrollReset,formData:l,body:s,formMethod:u.method||o,formEncType:u.encType||a,replace:u.replace,state:u.state,fromRouteId:t,flushSync:u.flushSync,viewTransition:u.viewTransition})},[e,n,t])}function L2(e,{relative:n}={}){let{basename:t}=w.useContext(dn),r=w.useContext(fn);W(r,"useFormAction must be used inside a RouteContext");let[u]=r.matches.slice(-1),i={...wu(e||".",{relative:n})},o=pn();if(e==null){i.search=o.search;let a=new URLSearchParams(i.search),l=a.getAll("index");if(l.some(c=>c==="")){a.delete("index"),l.filter(d=>d).forEach(d=>a.append("index",d));let c=a.toString();i.search=c?`?${c}`:""}}return(!e||e===".")&&u.route.index&&(i.search=i.search?i.search.replace(/^\?/,"?index&"):"?index"),t!=="/"&&(i.pathname=i.pathname==="/"?t:Sn([t,i.pathname])),ou(i)}function j2(e,n={}){let t=w.useContext(Qf);W(t!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=rp("useViewTransitionState"),u=wu(e,{relative:n.relative});if(!t.isTransitioning)return!1;let i=Xn(t.currentLocation.pathname,r)||t.currentLocation.pathname,o=Xn(t.nextLocation.pathname,r)||t.nextLocation.pathname;return Ui(u.pathname,o)!=null||Ui(u.pathname,i)!=null}new TextEncoder;function O2(e,n=""){if(typeof window>"u"||!window.umami)return;const t=`${e}${n}`;window.umami.track(r=>({...r,url:t}))}function M2(){const e=pn(),n=w.useRef(!0);return w.useEffect(()=>{if(n.current){n.current=!1;return}O2(e.pathname,e.search)},[e.pathname,e.search]),null}/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B2=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),up=(...e)=>e.filter((n,t,r)=>!!n&&n.trim()!==""&&r.indexOf(n)===t).join(" ").trim();/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H2=w.forwardRef(({color:e="currentColor",size:n=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:u="",children:i,iconNode:o,...a},l)=>w.createElement("svg",{ref:l,...z2,width:n,height:n,stroke:e,strokeWidth:r?Number(t)*24/Number(n):t,className:up("lucide",u),...a},[...o.map(([s,c])=>w.createElement(s,c)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=(e,n)=>{const t=w.forwardRef(({className:r,...u},i)=>w.createElement(H2,{ref:i,iconNode:n,className:up(`lucide-${B2(e)}`,r),...u}));return t.displayName=`${e}`,t};/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $2=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],U2=Je("ArrowLeft",$2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q2=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],au=Je("ArrowUpRight",q2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],G2=Je("ExternalLink",W2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V2=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Q2=Je("Github",V2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y2=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],K2=Je("Linkedin",Y2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],Z2=Je("Moon",J2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X2=[["path",{d:"M13 7 9 3 5 7l4 4",key:"vyckw6"}],["path",{d:"m17 11 4 4-4 4-4-4",key:"rchckc"}],["path",{d:"m8 12 4 4 6-6-4-4Z",key:"1sshf7"}],["path",{d:"m16 8 3-3",key:"x428zp"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}]],ey=Je("Satellite",X2);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],ty=Je("Sun",ny);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],uy=Je("Twitter",ry);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ip=Je("X",iy);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],ay=Je("ZoomIn",oy),cn="max-w-3xl mx-auto px-6",ir="grid gap-y-1.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-8",lu="text-xs leading-6 text-gray-500 dark:text-gray-500 sm:pt-0.5",qi="font-serif text-[21px] leading-snug text-gray-900 dark:text-gray-100",tn="text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",bn="text-[13px] text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-400 dark:decoration-gray-600 dark:hover:text-blue-300 dark:hover:decoration-blue-400",or="https://drive.google.com/file/d/1jd2R2RyD9PpCPsIayLTL5Pi15gEE8YB6/view?usp=sharing",op="https://www.linkedin.com/in/kriyanshi-shah",gi="kriyanshishah06@gmail.com",ap="https://github.com/kriyanshii",ly="https://github.com/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged",sy="https://x.com/kriyanshii",cy=[{project:"Dagu",count:"33 merged PRs",detail:"29 as author and 4 co-authored. Production Helm chart, queue capacity controls, step-level timeouts and the ps, ls and rm CLI.",href:"https://github.com/dagucloud/dagu/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Ray",count:"4 merged PRs",detail:"Shipped in Ray 2.54.0: an actor-handle kill crash, dual task error handling and a Grafana metric.",href:"https://github.com/ray-project/ray/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Temporal",count:"4 merged PRs",detail:"worker-controller: Kubernetes ServiceAccount token auth, plus Helm chart values.schema.json generation and CI validation.",href:"https://github.com/temporalio/temporal-worker-controller/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{project:"Dragonfly",count:"1 merged PR",detail:"StatefulSet podManagementPolicy on dragonfly-operator.",href:"https://github.com/dragonflydb/dragonfly-operator/pull/607"},{project:"Hatchet",count:"1 merged PR",detail:"Go SDK: fixed a data race between durable eviction and wait completion.",href:"https://github.com/hatchet-dev/hatchet/pull/5627"}],dy=[{type:"job",title:"Independent Software Engineer",role:"Remote",date:"Aug 2026 — Present",description:"",isNew:!0,bulletPoints:["Open source: 42 merged PRs as author, plus 4 co-authored with the Dagu maintainer, across workflow and distributed-systems projects. [Full list](https://github.com/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged).","Dagu (top contributor, 29 merged as author and 4 co-authored): production-grade Helm chart; queueing with global capacity controls for thousands of concurrent DAGs, including a fix for queue capacity on retry; queue override/clear; enqueue-from-spec API; step-level timeouts; retry with downstream steps; ps/ls/rm CLI with history purge; status-based search/filtering with real-time updates.","Ray (4 merged PRs, shipped in Ray 2.54.0): fixed an actor-handle kill crash, dual task error handling, and a Grafana metric.","Temporal worker-controller (4 merged PRs): Kubernetes ServiceAccount token auth for the controller and workers, plus Helm chart values.schema.json validation and CI improvements.","Products: [Serene](https://sereneworkspace.xyz), a focus-desk web app with tasks, notes and Pro billing, built solo, with 66 users and no marketing; also Recite and Android Skill Router.",'Speaker: "[Escaping Cron Hell: Building and Contributing to Dagu](https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc)" at IndiaFOSS 2026.']},{type:"job",title:"Matrix Business",role:"Software Engineer",date:"Mar 2026 — Aug 2026",description:"Built and deployed a production self-service Background Verification (BGV) platform, owning backend architecture, customer onboarding, verification workflows, and production deployment from design to launch.",bulletPoints:["Led the engineering of a production self-service BGV platform, from backend architecture and APIs to deployment and production support.","Designed backend services powering authentication, customer onboarding, document verification, reporting, and payment workflows using FastAPI and PostgreSQL.","Designed a Backend-for-Frontend (BFF) layer that simplified communication between the portal, verification services, payment gateway, and storage systems.","Managed production deployments using Docker and Nginx, resolving authentication, routing, and reverse proxy issues in production environments."]},{type:"job",title:"Cloudraft",role:"Software Engineer",date:"Jan 2026 — Mar 2026",description:"Led the migration of n8n workflows from Docker to self-managed Kubernetes, designing production platform primitives for reliable workflow orchestration at scale.",link:"https://cloudraft.io",bulletPoints:["Led migration of n8n workflows from Docker to self-managed Kubernetes for production reliability and scale.","Designed Kubernetes namespaces, Deployments, StatefulSets, Services, Ingress, ConfigMaps, and Secrets for the platform.","Architected a self-managed cluster layout that separates workloads, configuration, and secrets for safer operations.","Delivered platform engineering improvements that make workflow orchestration easier to deploy, operate, and extend."]},{type:"job",title:"Space Applications Centre (ISRO)",role:"Software Engineer",date:"Sep 2023 — Dec 2025",description:"Worked on mission-critical software powering the processing of geostationary weather satellite data for the INSAT-3DS mission, building distributed systems used for continuous scientific data processing.",bulletPoints:["Architected and developed a distributed workflow orchestration platform using Go and React for automated INSAT-3DS satellite image processing.","Designed and implemented end-to-end processing pipelines and microservices to ingest, process, and distribute geospatial satellite data.","Built an interactive scientific computing platform using JupyterHub, custom JupyterLab extensions, and domain-specific Docker images for meteorological and oceanographic analysis.","Engineered containerized environments that enabled reliable deployments in air-gapped infrastructure while simplifying software distribution and maintenance.","Integrated geospatial processing libraries and scientific tooling into production workflows to automate satellite data processing.","Improved the reliability and maintainability of systems responsible for continuous satellite data processing and workflow execution."]}],fy=[{type:"project",title:"Serene",date:"",description:"A calm in-browser focus desk with a timer, tasks, notes, account sync and Pro billing, built solo from scratch. 66 users with no marketing.",link:"https://sereneworkspace.xyz"},{type:"project",title:"Dagu",date:"",description:"Top contributor to an open-source workflow engine (33 merged PRs, 29 as author), including a production Helm chart, queueing with global capacity controls, step-level timeouts and CLI tools.",link:"https://dagu.sh"},{type:"project",title:"MapReduce, MIT 6.5840",date:"",description:"A distributed MapReduce in Go with a coordinator and workers, built for MIT's distributed systems course, with fault tolerance.",link:"https://github.com/kriyanshii/mit-6.5840"},{type:"project",title:"VisionBoardIt",date:"",description:"Vision boards of photos, notes, and emojis for personal goal-setting.",link:"https://visionboardit.art"},{type:"project",title:"Recite",date:"",description:"A web app that helps students practise speeches, poems, and recitations with progress tracking.",link:"https://www.recite.online/"},{type:"project",title:"Android Skill Router",date:"",description:"Turns natural language into reusable Android automation skills with a fine-tuned on-device model.",link:"https://huggingface.co/spaces/build-small-hackathon/android-skill-router"}],py=[{type:"project",title:"Serene",date:"",description:"A calm in-browser focus desk with a timer, tasks, notes, account sync and Pro billing, built solo from scratch. 66 users with no marketing.",link:"https://sereneworkspace.xyz/"},{type:"project",title:"MapReduce, MIT 6.5840",date:"",description:"A distributed MapReduce in Go with a coordinator and workers, built for MIT's distributed systems course, with fault tolerance.",link:"https://github.com/kriyanshii/mit-6.5840"},{type:"project",title:"Android Skill Router",date:"",description:"Turns natural language into reusable Android automation skills with a fine-tuned on-device model.",link:"https://huggingface.co/spaces/build-small-hackathon/android-skill-router"},{type:"project",title:"Recite",date:"",description:"A web app that helps students practise speeches, poems, and recitations with progress tracking.",link:"https://www.recite.online/"},{type:"project",title:"Shell",date:"",description:"A minimalist Unix shell built from scratch in Go.",link:"https://github.com/kriyanshii/shell-go"},{type:"project",title:"Grep",date:"",description:"An implementation of the classic grep utility built from scratch in Go.",link:"https://github.com/kriyanshii/grep-go"},{type:"project",title:"VisionBoardIt",date:"",description:"Vision boards of photos, notes, and emojis for personal goal-setting.",link:"https://visionboardit.art/"},{type:"project",title:"Wordle",date:"",description:"A from-scratch Wordle implementation in TypeScript.",link:"https://github.com/kriyanshii/wordle"},{type:"project",title:"Bubble Burst",date:"",description:"A browser game where you pop bubbles as they appear on screen.",link:"https://github.com/kriyanshii/bubble-burst"},{type:"project",title:"Rock Paper Scissors",date:"",description:"A classic Rock-Paper-Scissors game in TypeScript.",link:"https://github.com/kriyanshii/rock-paper-scissors"}],lp=[{title:"Escaping Cron Hell: Building and Contributing to Dagu",description:"IndiaFOSS 2026, Cloud & DevOps, 27 Sep.",year:"2026",tag:"Conference Talk",link:"https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc",linkLabel:"Session"},{title:"Interactive Computing Environments for Open Science",description:"JupyterHub and Mercury for open science.",year:"2025",tag:"Conference Talk",link:"https://youtu.be/6o_XY5jBchY"}],hy=[{project:"Hatchet",summary:"hatchet-dev/hatchet.",bullets:[{status:"merged",prs:[{label:"#5627",href:"https://github.com/hatchet-dev/hatchet/pull/5627"}],text:"fix a race in Go SDK durable eviction by snapshotting wait state under the record lock (Dec 2026)"}],links:[]},{project:"Dragonfly",summary:"dragonflydb/dragonfly-operator.",bullets:[{status:"merged",prs:[{label:"#607",href:"https://github.com/dragonflydb/dragonfly-operator/pull/607"}],text:"allow setting StatefulSet podManagementPolicy (Oct 2026)"}],links:[]},{project:"Temporal",summary:"temporalio/helm-charts and temporalio/temporal-worker-controller.",bullets:[{status:"merged",prs:[{label:"worker-controller #706",href:"https://github.com/temporalio/temporal-worker-controller/pull/706"}],text:"authenticate with rotating Kubernetes ServiceAccount tokens instead of long-lived Secrets (Dec 2026)"},{status:"merged",prs:[{label:"helm-charts #976",href:"https://github.com/temporalio/helm-charts/pull/976"}],text:"allow --defaultdb on the schema job (Oct 2026)"},{status:"merged",prs:[{label:"worker-controller #565",href:"https://github.com/temporalio/temporal-worker-controller/pull/565"}],text:"generate values.schema.json from values.yaml (Oct 2026)"},{status:"merged",prs:[{label:"worker-controller #561",href:"https://github.com/temporalio/temporal-worker-controller/pull/561"}],text:"fail CI when values.yaml changes without a schema update (Sep 2026)"},{status:"merged",prs:[{label:"worker-controller #558",href:"https://github.com/temporalio/temporal-worker-controller/pull/558"}],text:"document extraEnv proxy usage and validate EnvVar shape (Aug 2026)"}],links:[]},{project:"Grafana k6",summary:"grafana/k6.",bullets:[{status:"merged",prs:[{label:"#6561",href:"https://github.com/grafana/k6/pull/6561"}],text:"include the searched path when a local file cannot be found (Oct 2026)"}],links:[]},{project:"Dagu",summary:"33 merged PRs on dagucloud/dagu, 29 as author and 4 co-authored with the maintainer.",bullets:[{status:"merged",prs:[{label:"#3157",href:"https://github.com/dagucloud/dagu/pull/3157"}],text:"local command notification channel (Oct 2026)"},{status:"merged",prs:[{label:"#3189",href:"https://github.com/dagucloud/dagu/pull/3189"}],text:"route loopback certificates through the cert proxy (Oct 2026)"},{status:"merged",prs:[{label:"#3190",href:"https://github.com/dagucloud/dagu/pull/3190"}],text:"dagu dry --format json (Oct 2026)"},{status:"merged",join:"and",prs:[{label:"#3058",href:"https://github.com/dagucloud/dagu/pull/3058"},{label:"#3059",href:"https://github.com/dagucloud/dagu/pull/3059"}],text:"xlsx protected workbooks and whole-number column formatting (Oct 2026)"},{status:"merged",prs:[{label:"#2582",href:"https://github.com/dagucloud/dagu/pull/2582"}],text:"retry a step with its downstream steps (Aug 2026)"},{status:"merged",prs:[{label:"#2454",href:"https://github.com/dagucloud/dagu/pull/2454"},{label:"#2455",href:"https://github.com/dagucloud/dagu/pull/2455"},{label:"#2456",href:"https://github.com/dagucloud/dagu/pull/2456"}],text:"ps, rm and ls CLI commands (Aug 2026)"},{status:"merged",prs:[{label:"#2173",href:"https://github.com/dagucloud/dagu/pull/2173"}],text:"UI fix for eval-backed default params (May 2026)"},{status:"merged",prs:[{label:"#1676",href:"https://github.com/dagucloud/dagu/pull/1676"}],text:"scheduler respects global queue capacity on retry (Feb 2026)"},{status:"merged",prs:[{label:"#1613",href:"https://github.com/dagucloud/dagu/pull/1613"}],text:"production-ready Helm chart for Kubernetes (Feb 2026)"},{status:"merged",prs:[{label:"#1457",href:"https://github.com/dagucloud/dagu/pull/1457"}],text:"process a queue-specified job, co-authored with the maintainer (Dec 2025)"},{status:"merged",prs:[{label:"#1381",href:"https://github.com/dagucloud/dagu/pull/1381"}],text:"allow rescheduling a DAG run, co-authored with the maintainer (Nov 2025)"},{status:"merged",prs:[{label:"#1378",href:"https://github.com/dagucloud/dagu/pull/1378"}],text:"add --from-run-id to the start command, co-authored with the maintainer (Nov 2025)"},{status:"merged",prs:[{label:"#940",href:"https://github.com/dagucloud/dagu/pull/940"}],text:"queue feature, co-authored with the maintainer (May 2025)"}],links:[{label:"Merged as author",href:"https://github.com/dagucloud/dagu/pulls?q=is%3Apr+author%3Akriyanshii+is%3Amerged"},{label:"IndiaFOSS 2026 talk",href:"https://fossunited.org/c/indiafoss/2026/cfp/8ne6l7qetc"}]},{project:"Argo Workflows",summary:"argoproj/argo-workflows.",bullets:[{status:"merged",prs:[{label:"#16850",href:"https://github.com/argoproj/argo-workflows/pull/16850"}],text:"move concurrency fixtures into testdata (Sep 2026)"}],links:[]},{project:"Ray",summary:"ray-project/ray.",bullets:[{status:"merged",prs:[{label:"#60481",href:"https://github.com/ray-project/ray/pull/60481"}],text:"fix a Grafana panel metric name (Jan 2026)"},{status:"merged",prs:[{label:"#60171",href:"https://github.com/ray-project/ray/pull/60171"}],text:"move datasource/datasink tests into a subfolder (Jan 2026)"},{status:"merged",prs:[{label:"#59425",href:"https://github.com/ray-project/ray/pull/59425"}],text:"fix crash when killing an actor handle from a previous session (Jan 2026)"},{status:"merged",prs:[{label:"#59507",href:"https://github.com/ray-project/ray/pull/59507"}],text:"handle dual task errors with read-only args (Jan 2026)"}],links:[]}],sp="home-announcement-isro-tweet-dismissed-session",my="https://x.com/kriyanshii/status/2116203185597804869";function gy(){try{return sessionStorage.getItem(sp)==="1"}catch{return!1}}const qc="inline-flex items-center gap-0.5 whitespace-nowrap text-blue-700 underline decoration-blue-300 underline-offset-[3px] transition-colors hover:text-blue-900 hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-500/50 dark:hover:text-blue-200 dark:hover:decoration-blue-300";function yy(){const{pathname:e}=pn(),[n,t]=w.useState(gy);if(e!=="/"||n)return null;const r=()=>{try{sessionStorage.setItem(sp,"1")}catch{}t(!0)};return x.jsx("div",{className:"border-b border-blue-100 bg-blue-50/80 dark:border-blue-900/40 dark:bg-blue-950/30",children:x.jsxs("div",{className:`${cn} flex items-start gap-3 py-2.5 text-[13px] leading-relaxed sm:items-center`,children:[x.jsx(ey,{size:15,strokeWidth:1.75,"aria-hidden":"true",className:"mt-[3px] shrink-0 text-blue-600 dark:text-blue-400 sm:mt-0"}),x.jsxs("div",{className:"flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-1",children:[x.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[x.jsx("span",{className:"font-bold text-gray-900 dark:text-gray-100",children:"2.4k people"})," visited in a day after"," ",x.jsxs("a",{href:my,target:"_blank",rel:"noopener noreferrer",className:qc,children:["my ISRO satellite tweet",x.jsx(au,{size:12,"aria-hidden":"true"})]})]}),x.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:qc,children:["Resume",x.jsx(au,{size:12,"aria-hidden":"true"})]})]}),x.jsx("button",{type:"button",onClick:r,"aria-label":"Dismiss announcement",className:"-mr-1.5 shrink-0 rounded p-1 text-gray-500 transition-colors hover:bg-blue-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-blue-900/40 dark:hover:text-gray-100",children:x.jsx(ip,{size:14})})]})})}const cp=w.createContext(void 0);function xy({children:e}){const[n,t]=w.useState(()=>localStorage.getItem("theme")||"light");w.useEffect(()=>{localStorage.setItem("theme",n),document.documentElement.classList.toggle("dark",n==="dark")},[n]);const r=()=>{t(u=>u==="light"?"dark":"light")};return x.jsx(cp.Provider,{value:{theme:n,toggleTheme:r},children:e})}function by(){const e=w.useContext(cp);if(e===void 0)throw new Error("useTheme must be used within a ThemeProvider");return e}const vy=[{to:"/",label:"Home",match:e=>e==="/"},{to:"/blog",label:"Blog",match:e=>e==="/blog"||e.startsWith("/blog/")},{to:"/projects",label:"Projects",match:e=>e==="/projects"},{to:"/resume",label:"Resume",match:e=>e==="/resume"},{to:"/talks",label:"Talks",match:e=>e==="/talks"},{to:"/opensource",label:"OSS",match:e=>e==="/opensource"}];function ky(){const e=pn(),{theme:n,toggleTheme:t}=by();return x.jsx("nav",{className:"py-8",children:x.jsx("div",{className:cn,children:x.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-x-6 gap-y-3",children:[x.jsx(Me,{to:"/",className:"font-serif text-xl text-gray-900 transition-colors hover:text-blue-700 dark:text-gray-100 dark:hover:text-blue-300",children:"kriyanshi"}),x.jsxs("div",{className:"flex flex-wrap items-center gap-x-5 gap-y-2",children:[vy.map(({to:r,label:u,match:i})=>{const o=i(e.pathname);return x.jsx(Me,{to:r,"aria-current":o?"page":void 0,className:`text-[13px] underline-offset-[6px] transition-colors ${o?"text-gray-900 underline decoration-blue-600 decoration-2 dark:text-gray-100 dark:decoration-blue-400":"text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"}`,children:u},r)}),x.jsx("button",{onClick:t,className:"p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100","aria-label":"Toggle theme",children:n==="dark"?x.jsx(ty,{size:16}):x.jsx(Z2,{size:16})})]})]})})})}const hn="https://kriyanshii.github.io",wy="Kriyanshi",_y="Independent software engineer building backend and platform systems.",il="Kriyanshi",dp="Independent software engineer building backend and platform systems. Previously at Matrix Business, Cloudraft and ISRO's Space Applications Centre (satellite data pipelines, JupyterHub platforms, workflow infrastructure). Open-source contributor to Dagu, Ray, Temporal and Dragonfly. Open to backend, Go and platform roles.",_u=`${hn}/og/blog-default.png`;function Nr(e){return e.startsWith("http")?e:`${hn}${e.startsWith("/")?e:`/${e}`}`}function Sy(e){return`${hn}/blog/${e}`}function Cy(e,n){return n?Nr(n):`${hn}/og/${e}.png`}function Ey(e){return`${e} | ${wy}`}function Ay(e){return{"@context":"https://schema.org","@type":"BlogPosting",headline:e.title,description:e.description,url:e.url,datePublished:e.datePublished,dateModified:e.dateModified??e.datePublished,image:e.image,author:{"@type":"Person","@id":`${Nr("/")}#person`,name:"Kriyanshi Shah",alternateName:il,url:Nr("/")},publisher:{"@type":"Person","@id":`${Nr("/")}#person`,name:"Kriyanshi Shah",alternateName:il,url:Nr("/")},...e.tag?{articleSection:e.tag}:{},mainEntityOfPage:{"@type":"WebPage","@id":e.url}}}function ve(e,n,t=!1){const r=t?`meta[property="${e}"]`:`meta[name="${e}"]`;let u=document.head.querySelector(r),i=!1;return u||(u=document.createElement("meta"),t?u.setAttribute("property",e):u.setAttribute("name",e),document.head.appendChild(u),i=!0),u.setAttribute("content",n),{element:u,created:i}}function Dy(e,n){let t=document.head.querySelector(`link[rel="${e}"]`),r=!1;return t||(t=document.createElement("link"),t.setAttribute("rel",e),document.head.appendChild(t),r=!0),t.setAttribute("href",n),{element:t,created:r}}function Fy(e,n){let t=document.head.querySelector(`script[data-seo-id="${e}"]`);return t||(t=document.createElement("script"),t.type="application/ld+json",t.setAttribute("data-seo-id",e),document.head.appendChild(t)),t.textContent=JSON.stringify(n),t}function Ty(e){const n=document.title;document.title=Ey(e.title);const t=[ve("description",e.description),Dy("canonical",e.canonical),ve("og:title",e.title,!0),ve("og:description",e.description,!0),ve("og:url",e.canonical,!0),ve("og:type",e.ogType??"website",!0),ve("og:locale","en_US",!0),ve("twitter:card",e.ogImage?"summary_large_image":"summary"),ve("twitter:title",e.title),ve("twitter:description",e.description)];e.ogImage&&t.push(ve("og:image",e.ogImage,!0),ve("twitter:image",e.ogImage)),e.publishedTime&&t.push(ve("article:published_time",e.publishedTime,!0)),e.author&&t.push(ve("article:author",e.author,!0)),e.tag&&t.push(ve("article:section",e.tag,!0));const u=e.ogType==="article"?Fy("page-seo-jsonld",Ay({title:e.title,description:e.description,url:e.canonical,datePublished:e.publishedTime??new Date().toISOString().split("T")[0],image:e.ogImage,tag:e.tag})):null;return()=>{document.title=n,t.forEach(({element:i,created:o})=>{o&&i.remove()}),u==null||u.remove()}}function Et(e){return w.useEffect(()=>Ty(e),[e.title,e.description,e.canonical,e.ogType,e.ogImage,e.publishedTime,e.author,e.tag]),null}function Iy(e){const n=new URL(e),t=n.pathname.replace(/\/$/,"");return`${n.hostname.replace(/^www\./,"")}${t}`}function fp({items:e}){return x.jsx("ul",{className:"grid gap-x-10 gap-y-10 sm:grid-cols-2",children:e.map(n=>x.jsx("li",{children:x.jsxs("a",{href:n.link,target:"_blank",rel:"noopener noreferrer",className:"group block border-t border-gray-200 pt-5 transition-colors hover:border-blue-600 dark:border-gray-800 dark:hover:border-blue-400",children:[x.jsxs("div",{className:"flex items-start justify-between gap-3",children:[x.jsx("h3",{className:"font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300",children:n.title}),x.jsx(au,{size:16,"aria-hidden":"true",className:"mt-1.5 shrink-0 text-gray-400 transition-colors group-hover:text-blue-700 dark:text-gray-600 dark:group-hover:text-blue-300"})]}),x.jsx("p",{className:"mt-2 text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n.description}),n.link&&x.jsx("p",{className:"mt-3 truncate text-xs text-gray-500 dark:text-gray-500",children:Iy(n.link)})]})},n.title))})}function Xu({title:e,intro:n,action:t}){return x.jsxs("div",{className:"mb-10",children:[x.jsxs("div",{className:"flex items-baseline justify-between gap-4",children:[x.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:e}),t]}),n&&x.jsx("p",{className:"mt-2 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n})]})}const na=3;function pp({href:e,children:n,className:t}){const r=e.startsWith("http");return x.jsx("a",{href:e,className:t,...r?{target:"_blank",rel:"noopener noreferrer"}:{},children:n})}function Py({text:e}){const n=[],t=/\[([^\]]+)\]\(([^)]+)\)/g;let r=0,u;for(;(u=t.exec(e))!==null;){u.index>r&&n.push(e.slice(r,u.index));const[,i,o]=u;n.push(x.jsx(pp,{href:o,className:"text-gray-800 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-200 dark:decoration-gray-600 dark:hover:text-blue-300",children:i},`${o}-${u.index}`)),r=u.index+u[0].length}return r===0?e:(r<e.length&&n.push(e.slice(r)),x.jsx(x.Fragment,{children:n}))}function Ny({item:e}){const[n,t]=w.useState(!1),r=w.useId(),u=e.bulletPoints??[],i=u.length-na>=2?u.length-na:0,o=n||i===0?u:u.slice(0,na);return x.jsxs("li",{className:ir,children:[x.jsxs("div",{className:lu,children:[x.jsx("p",{children:e.date}),e.isNew&&x.jsxs("p",{className:"mt-1 inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-300",children:[x.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400","aria-hidden":"true"}),"Current"]})]}),x.jsxs("div",{className:"min-w-0",children:[x.jsx("h3",{className:qi,children:e.link?x.jsx(pp,{href:e.link,className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:e.title}):e.title}),e.role&&x.jsx("p",{className:"mt-0.5 text-[13px] text-gray-500 dark:text-gray-500",children:e.role}),e.description&&x.jsx("p",{className:`mt-3 max-w-[62ch] ${tn}`,children:e.description}),o.length>0&&x.jsx("ul",{id:r,className:"mt-3 max-w-[62ch] space-y-2",children:o.map(a=>x.jsxs("li",{className:`flex gap-3 ${tn}`,children:[x.jsx("span",{className:"mt-[0.7em] h-px w-2.5 shrink-0 bg-gray-400 dark:bg-gray-600","aria-hidden":"true"}),x.jsx("span",{children:x.jsx(Py,{text:a})})]},a))}),i>0&&x.jsx("button",{type:"button",onClick:()=>t(a=>!a),"aria-expanded":n,"aria-controls":r,className:"mt-3 pl-[1.375rem] text-[13px] text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-400 dark:decoration-gray-600 dark:hover:text-blue-300",children:n?"Show less":`Show ${i} more`})]})]})}function Ry({items:e}){return x.jsx("ol",{className:"space-y-14",children:e.map(n=>x.jsx(Ny,{item:n},`${n.title}-${n.date}`))})}const hp=`---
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
`,xp=`---
title: Fuss found a data-loss bug in t4. The fix changed its TLA+ spec too.
date: 2026-12-14
tag: Tech
description: How Fuss caught t4 losing acknowledged writes and why the fix added a new invariant to its TLA+ leader-election model.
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
`,bp=`---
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
`,vp=`---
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
`,kp=`---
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
`,wp=`---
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
`,_p='---\ntitle: Three Ways Your Chaos Tests Lie to You in CI (And How to Catch Them)\ndate: 2026-12-12\ntag: Tech\ndescription: Building fuss to catch distributed-systems bugs in CI, and the three ways the harness itself faked green and red results on etcd, rqlite, hraftd, and nats-server.\n---\n\nI am building [fuss](https://github.com/kriyanshii/fuss), a fault injection and [Porcupine](https://github.com/anishathalye/porcupine) linearizability tool to debug distributed systems in Go. We have also tested it against etcd, rqlite, hraftd, and nats-server.\n\nI built it to run in CI and catch bugs in a distributed system before a new feature or version ships. While testing these four on fuss, we kept hitting three ways the harness itself faked green or red results.\n\n## 1. HTTP 200 with an error body looks like a successful write\n\nWe hit this first on [rqlite](https://rqlite.io/). rqlite is a lightweight, fault-tolerant database built on SQLite. The name is Raft + SQLite. Running fuss against `rqlited` v10.7.4 at `level=strong`, it returns **HTTP 200 OK** even when writes fail, with the error in two JSON paths:\n\n* **SQLite error** at `results.0.error` (for example, `no such table: missing`)\n* **Raft / node error** at top-level `error` (for example, `leadership lost while committing log`)\n\nOur first config only checked `results.0.error`, which is the failure of the first SQL statement in a batch. When a put lost leadership mid-commit, rqlite returned HTTP 200 with a top-level `error`. The harness missed it and recorded the write as `ok`, even though it did not commit. The next get returned the old value (`v1-29`), and Porcupine flagged 4 of 10 seeds as `NONLINEARIZABLE`. On another seed, a restarting node returned HTTP 200 with an empty `results` array, which got logged as an `ok` read of a missing key.\n\n```mermaid\nsequenceDiagram\n    participant W as Worker (http_kv)\n    participant N0 as rqlite Leader (isolated)\n    participant N1 as rqlite New Quorum\n    participant P as Porcupine\n\n    W->>N0: POST /db/execute (put k0 = v3-31)\n    Note over N0: Loses Raft quorum mid-commit\n    N0-->>W: HTTP 200 {"results":[],"error":"leadership lost..."}\n    Note over W: Only checked results.0.error -> logged as "ok"!\n    W->>N1: GET /db/query?level=strong (get k0)\n    N1-->>W: HTTP 200 (v1-29, actual latest value)\n    W->>P: Verify history\n    P-->>W: NONLINEARIZABLE (false positive)\n```\n\nTo fix it, we check both paths and map `"leadership lost"` to `info` instead of `ok` or `fail`. In Raft that entry might still commit under the next leader, so the client cannot call it either. Any other error at those paths, like `"not ready"`, is a `fail`.\n\n```yaml\nput:\n  error_from: [error, results.0.error]\n  info_on_error_contains: ["leadership lost"]\nget:\n  error_from: [error, results.0.error]\n```\n\n| `rqlited` v10.7.4 (`level=strong`) Run | Result | Porcupine | Acknowledged Ops |\n| :--- | :--- | :--- | :--- |\n| 10 seeds (`error_from: results.0.error`) | 6 `PASS`, 4 `NONLINEARIZABLE` | passed 6/10 | 3,613 |\n| 10 seeds (`error_from: [error, results.0.error]` + `info`) | 10 `PASS` | passed 10/10 | 3,650 |\n| 50-seed soak (same config) | 49 `PASS`, 1 `UNAVAILABLE` (seed 9) | passed 50/50 | 18,531 |\n\nOn the 50-seed soak, seed 9 missed post-recovery liveness (`eventually_available`). Linearizability held on all 50 seeds.\n\n## 2. A passing checker can mean the fault missed the traffic\n\nA 30-second schedule can kill a process or cut a network link, Porcupine can pass every seed, and CI goes green because the fault happened between requests. It can also fire on a no-op (`isolate_client` when there is no client proxy, or `partition_halves` on a single node), or only overlap traffic during `heal_all`. `heal_all` always runs while workers are still in flight, so counting it would make every run look covered.\n\n```mermaid\n%%{init: {"flowchart": {"wrappingWidth": 220, "htmlLabels": true, "padding": 6, "nodeSpacing": 24, "rankSpacing": 22, "diagramPadding": 4}}}%%\nflowchart TD\n    A[Trial runs under nemesis] --> B{Porcupine linearizable?}\n    B -- No --> F1["FAIL:<br/>NONLINEARIZABLE"]\n    B -- Yes --> C{Real fault overlapped<br/>an in-flight op?}\n    C -- "No (0 hits / no-ops only)" --> F2["FAIL: UNMET_SOMETIMES<br/>Catches vacuous CI"]\n    C -- "Yes (>= min_hits)" --> P[PASS]\n```\n\nWe hit the empty-window version of this in fuss\'s own `repkv` HTTP test. `quiet_period` was `450ms` while the client timeout was `500ms`. Under `go test` load, the recovery window logged zero `ok` calls, so healthy seeds came back `UNAVAILABLE`. Raising `quiet_period` to `2s`, past the timeout, gave in-flight workers time to finish and record `ok` calls before the liveness check ran.\n\nTo catch it, we track coverage as `SOMETIMES` properties across `-n` runs: `fault_during_inflight` (ignoring `heal_all` and no-ops), `info_ops_observed`, and `fault_action_fired` for specific actions like `isolate_node`. If any declared `SOMETIMES` property finishes with 0 hits across `-n` runs, fuss prints `UNMET_SOMETIMES` and exits 1. Porcupine checks whether the recorded history was linearizable. `SOMETIMES` checks that the fault actually hit real traffic.\n\n## 3. A blackhole that resumes the same socket is a different network\n\nA clean connection reset (`ModeReset`) gives the target an immediate `EOF` / `ECONNRESET`, and most distributed systems recover from that pretty fast. `ModeBlackhole` is different. It keeps the TCP socket open, drops the payload bytes, and makes the peer hang until its read deadline. The sender\'s `Write` still returns, because the proxy already read the chunk.\n\nOur first `Heal` left that open socket alive and started forwarding bytes again. Real TCP does not do that. TCP retransmits dropped segments. It never silently deletes bytes 1 to 10,000 and then delivers byte 10,001 on the same stream. Resuming a blackholed socket cut the middle out of a length-prefixed Raft or HTTP/2 frame, so the receiver tried to parse mid-frame garbage as the next message.\n\n```mermaid\nsequenceDiagram\n    participant A as etcd Node 0\n    participant P as fuss Proxy (ModeBlackhole)\n    participant B as etcd Node 2\n\n    rect rgb(255, 240, 240)\n    Note over A,B: Broken Heal: Resuming a dirty socket\n    A->>P: Frame 1 + Frame 2 (TCP stream)\n    Note over P: Blackhole discards Frame 1 & half of Frame 2\n    Note over P: Heal() resumes forwarding on SAME socket\n    P->>B: Second half of Frame 2 + Frame 3 (spliced!)\n    B-->>B: panic: raft.(*raftLog).maybeAppend index out of range\n    end\n\n    rect rgb(235, 250, 240)\n    Note over A,B: Fixed Heal: Closing dirty sockets\n    A->>P: Frame 1 (discarded during blackhole#59; socket marked dirty)\n    Note over P: Heal() closes dirty socket\n    P--xA: Close\n    P--xB: Close\n    A->>P: Dial fresh TCP connection\n    P->>B: Clean Raft stream resumes\n    end\n```\n\nOn `etcd` v3.7.4 (seed 1), both `etcd-serializable.yaml` and `etcd-linearizable.yaml` came back `UNKNOWN` (`nodes_not_ready`). Node 2 exited with status 2, and `target.log` had this crash:\n\n```text\npanic: index, 54, is out of range [1] in raft.(*raftLog).maybeAppend (from handleAppendEntries)\n```\n\nThe fix tracks whether an active connection dropped any bytes while in `ModeBlackhole`. When `Heal` leaves `ModeBlackhole`, we close every dirty connection so recovery has to open a fresh TCP stream. Idle sockets that never dropped bytes stay open. `TestBlackholeHealClosesDirtyConn` enforces this.\n\nAfter that fix, seed 1 ran with zero panics. `etcd-serializable.yaml` came back `NONLINEARIZABLE` (etcd\'s documented stale serializable range) and `etcd-linearizable.yaml` came back `PASS`.\n\n## Try it\n\nFull setup is in [docs/quickstart.md](https://github.com/kriyanshii/fuss/blob/v0.2.2/docs/quickstart.md) ([`v0.2.2` release](https://github.com/kriyanshii/fuss/releases/tag/v0.2.2)):\n\n```bash\ngo install github.com/kriyanshii/fuss@v0.2.2\n```\n\nFrom a clone of the repo, with the example binaries built, run a scenario and check `summary.txt` and `porcupine.html` inside the saved failure bundle:\n\n```bash\nfuss -target-config=examples/rqlite/rqlite-stress.yaml -n=10 -seed=1 -save-failed-bundle ./\n```\n';var fs={exports:{}},Q={},Su={},Ue={};function Sp(e){return typeof e>"u"||e===null}function Ly(e){return typeof e=="object"&&e!==null}function jy(e){return Array.isArray(e)?e:Sp(e)?[]:[e]}function Oy(e,n){var t,r,u,i;if(n)for(i=Object.keys(n),t=0,r=i.length;t<r;t+=1)u=i[t],e[u]=n[u];return e}function My(e,n){var t="",r;for(r=0;r<n;r+=1)t+=e;return t}function By(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}Ue.isNothing=Sp;Ue.isObject=Ly;Ue.toArray=jy;Ue.repeat=My;Ue.isNegativeZero=By;Ue.extend=Oy;function su(e,n){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=n,this.message=(this.reason||"(unknown reason)")+(this.mark?" "+this.mark.toString():""),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}su.prototype=Object.create(Error.prototype);su.prototype.constructor=su;su.prototype.toString=function(n){var t=this.name+": ";return t+=this.reason||"(unknown reason)",!n&&this.mark&&(t+=" "+this.mark.toString()),t};var Cu=su,Wc=Ue;function ps(e,n,t,r,u){this.name=e,this.buffer=n,this.position=t,this.line=r,this.column=u}ps.prototype.getSnippet=function(n,t){var r,u,i,o,a;if(!this.buffer)return null;for(n=n||4,t=t||75,r="",u=this.position;u>0&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(u-1))===-1;)if(u-=1,this.position-u>t/2-1){r=" ... ",u+=5;break}for(i="",o=this.position;o<this.buffer.length&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(o))===-1;)if(o+=1,o-this.position>t/2-1){i=" ... ",o-=5;break}return a=this.buffer.slice(u,o),Wc.repeat(" ",n)+r+a+i+`
`+Wc.repeat(" ",n+this.position-u+r.length)+"^"};ps.prototype.toString=function(n){var t,r="";return this.name&&(r+='in "'+this.name+'" '),r+="at line "+(this.line+1)+", column "+(this.column+1),n||(t=this.getSnippet(),t&&(r+=`:
`+t)),r};var zy=ps,Gc=Cu,Hy=["kind","resolve","construct","instanceOf","predicate","represent","defaultStyle","styleAliases"],$y=["scalar","sequence","mapping"];function Uy(e){var n={};return e!==null&&Object.keys(e).forEach(function(t){e[t].forEach(function(r){n[String(r)]=t})}),n}function qy(e,n){if(n=n||{},Object.keys(n).forEach(function(t){if(Hy.indexOf(t)===-1)throw new Gc('Unknown option "'+t+'" is met in definition of "'+e+'" YAML type.')}),this.tag=e,this.kind=n.kind||null,this.resolve=n.resolve||function(){return!0},this.construct=n.construct||function(t){return t},this.instanceOf=n.instanceOf||null,this.predicate=n.predicate||null,this.represent=n.represent||null,this.defaultStyle=n.defaultStyle||null,this.styleAliases=Uy(n.styleAliases||null),$y.indexOf(this.kind)===-1)throw new Gc('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var ae=qy,Vc=Ue,yi=Cu,Wy=ae;function ol(e,n,t){var r=[];return e.include.forEach(function(u){t=ol(u,n,t)}),e[n].forEach(function(u){t.forEach(function(i,o){i.tag===u.tag&&i.kind===u.kind&&r.push(o)}),t.push(u)}),t.filter(function(u,i){return r.indexOf(i)===-1})}function Gy(){var e={scalar:{},sequence:{},mapping:{},fallback:{}},n,t;function r(u){e[u.kind][u.tag]=e.fallback[u.tag]=u}for(n=0,t=arguments.length;n<t;n+=1)arguments[n].forEach(r);return e}function $t(e){this.include=e.include||[],this.implicit=e.implicit||[],this.explicit=e.explicit||[],this.implicit.forEach(function(n){if(n.loadKind&&n.loadKind!=="scalar")throw new yi("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.")}),this.compiledImplicit=ol(this,"implicit",[]),this.compiledExplicit=ol(this,"explicit",[]),this.compiledTypeMap=Gy(this.compiledImplicit,this.compiledExplicit)}$t.DEFAULT=null;$t.create=function(){var n,t;switch(arguments.length){case 1:n=$t.DEFAULT,t=arguments[0];break;case 2:n=arguments[0],t=arguments[1];break;default:throw new yi("Wrong number of arguments for Schema.create function")}if(n=Vc.toArray(n),t=Vc.toArray(t),!n.every(function(r){return r instanceof $t}))throw new yi("Specified list of super schemas (or a single Schema object) contains a non-Schema object.");if(!t.every(function(r){return r instanceof Wy}))throw new yi("Specified list of YAML types (or a single Type object) contains a non-Type object.");return new $t({include:n,explicit:t})};var gr=$t,Vy=ae,Qy=new Vy("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),Yy=ae,Ky=new Yy("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),Jy=ae,Zy=new Jy("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),Xy=gr,hs=new Xy({explicit:[Qy,Ky,Zy]}),ex=ae;function nx(e){if(e===null)return!0;var n=e.length;return n===1&&e==="~"||n===4&&(e==="null"||e==="Null"||e==="NULL")}function tx(){return null}function rx(e){return e===null}var ux=new ex("tag:yaml.org,2002:null",{kind:"scalar",resolve:nx,construct:tx,predicate:rx,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"}},defaultStyle:"lowercase"}),ix=ae;function ox(e){if(e===null)return!1;var n=e.length;return n===4&&(e==="true"||e==="True"||e==="TRUE")||n===5&&(e==="false"||e==="False"||e==="FALSE")}function ax(e){return e==="true"||e==="True"||e==="TRUE"}function lx(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var sx=new ix("tag:yaml.org,2002:bool",{kind:"scalar",resolve:ox,construct:ax,predicate:lx,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"}),cx=Ue,dx=ae;function fx(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function px(e){return 48<=e&&e<=55}function hx(e){return 48<=e&&e<=57}function mx(e){if(e===null)return!1;var n=e.length,t=0,r=!1,u;if(!n)return!1;if(u=e[t],(u==="-"||u==="+")&&(u=e[++t]),u==="0"){if(t+1===n)return!0;if(u=e[++t],u==="b"){for(t++;t<n;t++)if(u=e[t],u!=="_"){if(u!=="0"&&u!=="1")return!1;r=!0}return r&&u!=="_"}if(u==="x"){for(t++;t<n;t++)if(u=e[t],u!=="_"){if(!fx(e.charCodeAt(t)))return!1;r=!0}return r&&u!=="_"}for(;t<n;t++)if(u=e[t],u!=="_"){if(!px(e.charCodeAt(t)))return!1;r=!0}return r&&u!=="_"}if(u==="_")return!1;for(;t<n;t++)if(u=e[t],u!=="_"){if(u===":")break;if(!hx(e.charCodeAt(t)))return!1;r=!0}return!r||u==="_"?!1:u!==":"?!0:/^(:[0-5]?[0-9])+$/.test(e.slice(t))}function gx(e){var n=e,t=1,r,u,i=[];return n.indexOf("_")!==-1&&(n=n.replace(/_/g,"")),r=n[0],(r==="-"||r==="+")&&(r==="-"&&(t=-1),n=n.slice(1),r=n[0]),n==="0"?0:r==="0"?n[1]==="b"?t*parseInt(n.slice(2),2):n[1]==="x"?t*parseInt(n,16):t*parseInt(n,8):n.indexOf(":")!==-1?(n.split(":").forEach(function(o){i.unshift(parseInt(o,10))}),n=0,u=1,i.forEach(function(o){n+=o*u,u*=60}),t*n):t*parseInt(n,10)}function yx(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!cx.isNegativeZero(e)}var xx=new dx("tag:yaml.org,2002:int",{kind:"scalar",resolve:mx,construct:gx,predicate:yx,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0"+e.toString(8):"-0"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Cp=Ue,bx=ae,vx=new RegExp("^(?:[-+]?(?:0|[1-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function kx(e){return!(e===null||!vx.test(e)||e[e.length-1]==="_")}function wx(e){var n,t,r,u;return n=e.replace(/_/g,"").toLowerCase(),t=n[0]==="-"?-1:1,u=[],"+-".indexOf(n[0])>=0&&(n=n.slice(1)),n===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:n===".nan"?NaN:n.indexOf(":")>=0?(n.split(":").forEach(function(i){u.unshift(parseFloat(i,10))}),n=0,r=1,u.forEach(function(i){n+=i*r,r*=60}),t*n):t*parseFloat(n,10)}var _x=/^[-+]?[0-9]+e/;function Sx(e,n){var t;if(isNaN(e))switch(n){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(n){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(n){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Cp.isNegativeZero(e))return"-0.0";return t=e.toString(10),_x.test(t)?t.replace("e",".e"):t}function Cx(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||Cp.isNegativeZero(e))}var Ex=new bx("tag:yaml.org,2002:float",{kind:"scalar",resolve:kx,construct:wx,predicate:Cx,represent:Sx,defaultStyle:"lowercase"}),Ax=gr,Ep=new Ax({include:[hs],implicit:[ux,sx,xx,Ex]}),Dx=gr,Ap=new Dx({include:[Ep]}),Fx=ae,Dp=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Fp=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Tx(e){return e===null?!1:Dp.exec(e)!==null||Fp.exec(e)!==null}function Ix(e){var n,t,r,u,i,o,a,l=0,s=null,c,d,f;if(n=Dp.exec(e),n===null&&(n=Fp.exec(e)),n===null)throw new Error("Date resolve error");if(t=+n[1],r=+n[2]-1,u=+n[3],!n[4])return new Date(Date.UTC(t,r,u));if(i=+n[4],o=+n[5],a=+n[6],n[7]){for(l=n[7].slice(0,3);l.length<3;)l+="0";l=+l}return n[9]&&(c=+n[10],d=+(n[11]||0),s=(c*60+d)*6e4,n[9]==="-"&&(s=-s)),f=new Date(Date.UTC(t,r,u,i,o,a,l)),s&&f.setTime(f.getTime()-s),f}function Px(e){return e.toISOString()}var Nx=new Fx("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Tx,construct:Ix,instanceOf:Date,represent:Px}),Rx=ae;function Lx(e){return e==="<<"||e===null}var jx=new Rx("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Lx});function Tp(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ht;try{var Ox=Tp;ht=Ox("buffer").Buffer}catch{}var Mx=ae,ms=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Bx(e){if(e===null)return!1;var n,t,r=0,u=e.length,i=ms;for(t=0;t<u;t++)if(n=i.indexOf(e.charAt(t)),!(n>64)){if(n<0)return!1;r+=6}return r%8===0}function zx(e){var n,t,r=e.replace(/[\r\n=]/g,""),u=r.length,i=ms,o=0,a=[];for(n=0;n<u;n++)n%4===0&&n&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|i.indexOf(r.charAt(n));return t=u%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),ht?ht.from?ht.from(a):new ht(a):a}function Hx(e){var n="",t=0,r,u,i=e.length,o=ms;for(r=0;r<i;r++)r%3===0&&r&&(n+=o[t>>18&63],n+=o[t>>12&63],n+=o[t>>6&63],n+=o[t&63]),t=(t<<8)+e[r];return u=i%3,u===0?(n+=o[t>>18&63],n+=o[t>>12&63],n+=o[t>>6&63],n+=o[t&63]):u===2?(n+=o[t>>10&63],n+=o[t>>4&63],n+=o[t<<2&63],n+=o[64]):u===1&&(n+=o[t>>2&63],n+=o[t<<4&63],n+=o[64],n+=o[64]),n}function $x(e){return ht&&ht.isBuffer(e)}var Ux=new Mx("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Bx,construct:zx,predicate:$x,represent:Hx}),qx=ae,Wx=Object.prototype.hasOwnProperty,Gx=Object.prototype.toString;function Vx(e){if(e===null)return!0;var n=[],t,r,u,i,o,a=e;for(t=0,r=a.length;t<r;t+=1){if(u=a[t],o=!1,Gx.call(u)!=="[object Object]")return!1;for(i in u)if(Wx.call(u,i))if(!o)o=!0;else return!1;if(!o)return!1;if(n.indexOf(i)===-1)n.push(i);else return!1}return!0}function Qx(e){return e!==null?e:[]}var Yx=new qx("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Vx,construct:Qx}),Kx=ae,Jx=Object.prototype.toString;function Zx(e){if(e===null)return!0;var n,t,r,u,i,o=e;for(i=new Array(o.length),n=0,t=o.length;n<t;n+=1){if(r=o[n],Jx.call(r)!=="[object Object]"||(u=Object.keys(r),u.length!==1))return!1;i[n]=[u[0],r[u[0]]]}return!0}function Xx(e){if(e===null)return[];var n,t,r,u,i,o=e;for(i=new Array(o.length),n=0,t=o.length;n<t;n+=1)r=o[n],u=Object.keys(r),i[n]=[u[0],r[u[0]]];return i}var e3=new Kx("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:Zx,construct:Xx}),n3=ae,t3=Object.prototype.hasOwnProperty;function r3(e){if(e===null)return!0;var n,t=e;for(n in t)if(t3.call(t,n)&&t[n]!==null)return!1;return!0}function u3(e){return e!==null?e:{}}var i3=new n3("tag:yaml.org,2002:set",{kind:"mapping",resolve:r3,construct:u3}),o3=gr,Eu=new o3({include:[Ap],implicit:[Nx,jx],explicit:[Ux,Yx,e3,i3]}),a3=ae;function l3(){return!0}function s3(){}function c3(){return""}function d3(e){return typeof e>"u"}var f3=new a3("tag:yaml.org,2002:js/undefined",{kind:"scalar",resolve:l3,construct:s3,predicate:d3,represent:c3}),p3=ae;function h3(e){if(e===null||e.length===0)return!1;var n=e,t=/\/([gim]*)$/.exec(e),r="";return!(n[0]==="/"&&(t&&(r=t[1]),r.length>3||n[n.length-r.length-1]!=="/"))}function m3(e){var n=e,t=/\/([gim]*)$/.exec(e),r="";return n[0]==="/"&&(t&&(r=t[1]),n=n.slice(1,n.length-r.length-1)),new RegExp(n,r)}function g3(e){var n="/"+e.source+"/";return e.global&&(n+="g"),e.multiline&&(n+="m"),e.ignoreCase&&(n+="i"),n}function y3(e){return Object.prototype.toString.call(e)==="[object RegExp]"}var x3=new p3("tag:yaml.org,2002:js/regexp",{kind:"scalar",resolve:h3,construct:m3,predicate:y3,represent:g3}),Wi;try{var b3=Tp;Wi=b3("esprima")}catch{typeof window<"u"&&(Wi=window.esprima)}var v3=ae;function k3(e){if(e===null)return!1;try{var n="("+e+")",t=Wi.parse(n,{range:!0});return!(t.type!=="Program"||t.body.length!==1||t.body[0].type!=="ExpressionStatement"||t.body[0].expression.type!=="ArrowFunctionExpression"&&t.body[0].expression.type!=="FunctionExpression")}catch{return!1}}function w3(e){var n="("+e+")",t=Wi.parse(n,{range:!0}),r=[],u;if(t.type!=="Program"||t.body.length!==1||t.body[0].type!=="ExpressionStatement"||t.body[0].expression.type!=="ArrowFunctionExpression"&&t.body[0].expression.type!=="FunctionExpression")throw new Error("Failed to resolve function");return t.body[0].expression.params.forEach(function(i){r.push(i.name)}),u=t.body[0].expression.body.range,t.body[0].expression.body.type==="BlockStatement"?new Function(r,n.slice(u[0]+1,u[1]-1)):new Function(r,"return "+n.slice(u[0],u[1]))}function _3(e){return e.toString()}function S3(e){return Object.prototype.toString.call(e)==="[object Function]"}var C3=new v3("tag:yaml.org,2002:js/function",{kind:"scalar",resolve:k3,construct:w3,predicate:S3,represent:_3}),Qc=gr,yo=Qc.DEFAULT=new Qc({include:[Eu],explicit:[f3,x3,C3]}),vn=Ue,Ip=Cu,E3=zy,Pp=Eu,A3=yo,et=Object.prototype.hasOwnProperty,Gi=1,Np=2,Rp=3,Vi=4,ta=1,D3=2,Yc=3,F3=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,T3=/[\x85\u2028\u2029]/,I3=/[,\[\]\{\}]/,Lp=/^(?:!|!!|![a-z\-]+!)$/i,jp=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Kc(e){return Object.prototype.toString.call(e)}function ln(e){return e===10||e===13}function yt(e){return e===9||e===32}function _e(e){return e===9||e===32||e===10||e===13}function Ut(e){return e===44||e===91||e===93||e===123||e===125}function P3(e){var n;return 48<=e&&e<=57?e-48:(n=e|32,97<=n&&n<=102?n-97+10:-1)}function N3(e){return e===120?2:e===117?4:e===85?8:0}function R3(e){return 48<=e&&e<=57?e-48:-1}function Jc(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"":e===95?" ":e===76?"\u2028":e===80?"\u2029":""}function L3(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}var Op=new Array(256),Mp=new Array(256);for(var Dt=0;Dt<256;Dt++)Op[Dt]=Jc(Dt)?1:0,Mp[Dt]=Jc(Dt);function j3(e,n){this.input=e,this.filename=n.filename||null,this.schema=n.schema||A3,this.onWarning=n.onWarning||null,this.legacy=n.legacy||!1,this.json=n.json||!1,this.listener=n.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.documents=[]}function Bp(e,n){return new Ip(n,new E3(e.filename,e.input,e.position,e.line,e.position-e.lineStart))}function T(e,n){throw Bp(e,n)}function Qi(e,n){e.onWarning&&e.onWarning.call(null,Bp(e,n))}var Zc={YAML:function(n,t,r){var u,i,o;n.version!==null&&T(n,"duplication of %YAML directive"),r.length!==1&&T(n,"YAML directive accepts exactly one argument"),u=/^([0-9]+)\.([0-9]+)$/.exec(r[0]),u===null&&T(n,"ill-formed argument of the YAML directive"),i=parseInt(u[1],10),o=parseInt(u[2],10),i!==1&&T(n,"unacceptable YAML version of the document"),n.version=r[0],n.checkLineBreaks=o<2,o!==1&&o!==2&&Qi(n,"unsupported YAML version of the document")},TAG:function(n,t,r){var u,i;r.length!==2&&T(n,"TAG directive accepts exactly two arguments"),u=r[0],i=r[1],Lp.test(u)||T(n,"ill-formed tag handle (first argument) of the TAG directive"),et.call(n.tagMap,u)&&T(n,'there is a previously declared suffix for "'+u+'" tag handle'),jp.test(i)||T(n,"ill-formed tag prefix (second argument) of the TAG directive"),n.tagMap[u]=i}};function Kn(e,n,t,r){var u,i,o,a;if(n<t){if(a=e.input.slice(n,t),r)for(u=0,i=a.length;u<i;u+=1)o=a.charCodeAt(u),o===9||32<=o&&o<=1114111||T(e,"expected valid JSON character");else F3.test(a)&&T(e,"the stream contains non-printable characters");e.result+=a}}function Xc(e,n,t,r){var u,i,o,a;for(vn.isObject(t)||T(e,"cannot merge mappings; the provided source object is unacceptable"),u=Object.keys(t),o=0,a=u.length;o<a;o+=1)i=u[o],et.call(n,i)||(n[i]=t[i],r[i]=!0)}function qt(e,n,t,r,u,i,o,a){var l,s;if(Array.isArray(u))for(u=Array.prototype.slice.call(u),l=0,s=u.length;l<s;l+=1)Array.isArray(u[l])&&T(e,"nested arrays are not supported inside keys"),typeof u=="object"&&Kc(u[l])==="[object Object]"&&(u[l]="[object Object]");if(typeof u=="object"&&Kc(u)==="[object Object]"&&(u="[object Object]"),u=String(u),n===null&&(n={}),r==="tag:yaml.org,2002:merge")if(Array.isArray(i))for(l=0,s=i.length;l<s;l+=1)Xc(e,n,i[l],t);else Xc(e,n,i,t);else!e.json&&!et.call(t,u)&&et.call(n,u)&&(e.line=o||e.line,e.position=a||e.position,T(e,"duplicated mapping key")),n[u]=i,delete t[u];return n}function gs(e){var n;n=e.input.charCodeAt(e.position),n===10?e.position++:n===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):T(e,"a line break is expected"),e.line+=1,e.lineStart=e.position}function Z(e,n,t){for(var r=0,u=e.input.charCodeAt(e.position);u!==0;){for(;yt(u);)u=e.input.charCodeAt(++e.position);if(n&&u===35)do u=e.input.charCodeAt(++e.position);while(u!==10&&u!==13&&u!==0);if(ln(u))for(gs(e),u=e.input.charCodeAt(e.position),r++,e.lineIndent=0;u===32;)e.lineIndent++,u=e.input.charCodeAt(++e.position);else break}return t!==-1&&r!==0&&e.lineIndent<t&&Qi(e,"deficient indentation"),r}function xo(e){var n=e.position,t;return t=e.input.charCodeAt(n),!!((t===45||t===46)&&t===e.input.charCodeAt(n+1)&&t===e.input.charCodeAt(n+2)&&(n+=3,t=e.input.charCodeAt(n),t===0||_e(t)))}function ys(e,n){n===1?e.result+=" ":n>1&&(e.result+=vn.repeat(`
`,n-1))}function O3(e,n,t){var r,u,i,o,a,l,s,c,d=e.kind,f=e.result,m;if(m=e.input.charCodeAt(e.position),_e(m)||Ut(m)||m===35||m===38||m===42||m===33||m===124||m===62||m===39||m===34||m===37||m===64||m===96||(m===63||m===45)&&(u=e.input.charCodeAt(e.position+1),_e(u)||t&&Ut(u)))return!1;for(e.kind="scalar",e.result="",i=o=e.position,a=!1;m!==0;){if(m===58){if(u=e.input.charCodeAt(e.position+1),_e(u)||t&&Ut(u))break}else if(m===35){if(r=e.input.charCodeAt(e.position-1),_e(r))break}else{if(e.position===e.lineStart&&xo(e)||t&&Ut(m))break;if(ln(m))if(l=e.line,s=e.lineStart,c=e.lineIndent,Z(e,!1,-1),e.lineIndent>=n){a=!0,m=e.input.charCodeAt(e.position);continue}else{e.position=o,e.line=l,e.lineStart=s,e.lineIndent=c;break}}a&&(Kn(e,i,o,!1),ys(e,e.line-l),i=o=e.position,a=!1),yt(m)||(o=e.position+1),m=e.input.charCodeAt(++e.position)}return Kn(e,i,o,!1),e.result?!0:(e.kind=d,e.result=f,!1)}function M3(e,n){var t,r,u;if(t=e.input.charCodeAt(e.position),t!==39)return!1;for(e.kind="scalar",e.result="",e.position++,r=u=e.position;(t=e.input.charCodeAt(e.position))!==0;)if(t===39)if(Kn(e,r,e.position,!0),t=e.input.charCodeAt(++e.position),t===39)r=e.position,e.position++,u=e.position;else return!0;else ln(t)?(Kn(e,r,u,!0),ys(e,Z(e,!1,n)),r=u=e.position):e.position===e.lineStart&&xo(e)?T(e,"unexpected end of the document within a single quoted scalar"):(e.position++,u=e.position);T(e,"unexpected end of the stream within a single quoted scalar")}function B3(e,n){var t,r,u,i,o,a;if(a=e.input.charCodeAt(e.position),a!==34)return!1;for(e.kind="scalar",e.result="",e.position++,t=r=e.position;(a=e.input.charCodeAt(e.position))!==0;){if(a===34)return Kn(e,t,e.position,!0),e.position++,!0;if(a===92){if(Kn(e,t,e.position,!0),a=e.input.charCodeAt(++e.position),ln(a))Z(e,!1,n);else if(a<256&&Op[a])e.result+=Mp[a],e.position++;else if((o=N3(a))>0){for(u=o,i=0;u>0;u--)a=e.input.charCodeAt(++e.position),(o=P3(a))>=0?i=(i<<4)+o:T(e,"expected hexadecimal character");e.result+=L3(i),e.position++}else T(e,"unknown escape sequence");t=r=e.position}else ln(a)?(Kn(e,t,r,!0),ys(e,Z(e,!1,n)),t=r=e.position):e.position===e.lineStart&&xo(e)?T(e,"unexpected end of the document within a double quoted scalar"):(e.position++,r=e.position)}T(e,"unexpected end of the stream within a double quoted scalar")}function z3(e,n){var t=!0,r,u=e.tag,i,o=e.anchor,a,l,s,c,d,f={},m,p,b,v;if(v=e.input.charCodeAt(e.position),v===91)l=93,d=!1,i=[];else if(v===123)l=125,d=!0,i={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=i),v=e.input.charCodeAt(++e.position);v!==0;){if(Z(e,!0,n),v=e.input.charCodeAt(e.position),v===l)return e.position++,e.tag=u,e.anchor=o,e.kind=d?"mapping":"sequence",e.result=i,!0;t||T(e,"missed comma between flow collection entries"),p=m=b=null,s=c=!1,v===63&&(a=e.input.charCodeAt(e.position+1),_e(a)&&(s=c=!0,e.position++,Z(e,!0,n))),r=e.line,ar(e,n,Gi,!1,!0),p=e.tag,m=e.result,Z(e,!0,n),v=e.input.charCodeAt(e.position),(c||e.line===r)&&v===58&&(s=!0,v=e.input.charCodeAt(++e.position),Z(e,!0,n),ar(e,n,Gi,!1,!0),b=e.result),d?qt(e,i,f,p,m,b):s?i.push(qt(e,null,f,p,m,b)):i.push(m),Z(e,!0,n),v=e.input.charCodeAt(e.position),v===44?(t=!0,v=e.input.charCodeAt(++e.position)):t=!1}T(e,"unexpected end of the stream within a flow collection")}function H3(e,n){var t,r,u=ta,i=!1,o=!1,a=n,l=0,s=!1,c,d;if(d=e.input.charCodeAt(e.position),d===124)r=!1;else if(d===62)r=!0;else return!1;for(e.kind="scalar",e.result="";d!==0;)if(d=e.input.charCodeAt(++e.position),d===43||d===45)ta===u?u=d===43?Yc:D3:T(e,"repeat of a chomping mode identifier");else if((c=R3(d))>=0)c===0?T(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?T(e,"repeat of an indentation width identifier"):(a=n+c-1,o=!0);else break;if(yt(d)){do d=e.input.charCodeAt(++e.position);while(yt(d));if(d===35)do d=e.input.charCodeAt(++e.position);while(!ln(d)&&d!==0)}for(;d!==0;){for(gs(e),e.lineIndent=0,d=e.input.charCodeAt(e.position);(!o||e.lineIndent<a)&&d===32;)e.lineIndent++,d=e.input.charCodeAt(++e.position);if(!o&&e.lineIndent>a&&(a=e.lineIndent),ln(d)){l++;continue}if(e.lineIndent<a){u===Yc?e.result+=vn.repeat(`
`,i?1+l:l):u===ta&&i&&(e.result+=`
`);break}for(r?yt(d)?(s=!0,e.result+=vn.repeat(`
`,i?1+l:l)):s?(s=!1,e.result+=vn.repeat(`
`,l+1)):l===0?i&&(e.result+=" "):e.result+=vn.repeat(`
`,l):e.result+=vn.repeat(`
`,i?1+l:l),i=!0,o=!0,l=0,t=e.position;!ln(d)&&d!==0;)d=e.input.charCodeAt(++e.position);Kn(e,t,e.position,!1)}return!0}function ed(e,n){var t,r=e.tag,u=e.anchor,i=[],o,a=!1,l;for(e.anchor!==null&&(e.anchorMap[e.anchor]=i),l=e.input.charCodeAt(e.position);l!==0&&!(l!==45||(o=e.input.charCodeAt(e.position+1),!_e(o)));){if(a=!0,e.position++,Z(e,!0,-1)&&e.lineIndent<=n){i.push(null),l=e.input.charCodeAt(e.position);continue}if(t=e.line,ar(e,n,Rp,!1,!0),i.push(e.result),Z(e,!0,-1),l=e.input.charCodeAt(e.position),(e.line===t||e.lineIndent>n)&&l!==0)T(e,"bad indentation of a sequence entry");else if(e.lineIndent<n)break}return a?(e.tag=r,e.anchor=u,e.kind="sequence",e.result=i,!0):!1}function $3(e,n,t){var r,u,i,o,a=e.tag,l=e.anchor,s={},c={},d=null,f=null,m=null,p=!1,b=!1,v;for(e.anchor!==null&&(e.anchorMap[e.anchor]=s),v=e.input.charCodeAt(e.position);v!==0;){if(r=e.input.charCodeAt(e.position+1),i=e.line,o=e.position,(v===63||v===58)&&_e(r))v===63?(p&&(qt(e,s,c,d,f,null),d=f=m=null),b=!0,p=!0,u=!0):p?(p=!1,u=!0):T(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,v=r;else if(ar(e,t,Np,!1,!0))if(e.line===i){for(v=e.input.charCodeAt(e.position);yt(v);)v=e.input.charCodeAt(++e.position);if(v===58)v=e.input.charCodeAt(++e.position),_e(v)||T(e,"a whitespace character is expected after the key-value separator within a block mapping"),p&&(qt(e,s,c,d,f,null),d=f=m=null),b=!0,p=!1,u=!1,d=e.tag,f=e.result;else if(b)T(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=a,e.anchor=l,!0}else if(b)T(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=a,e.anchor=l,!0;else break;if((e.line===i||e.lineIndent>n)&&(ar(e,n,Vi,!0,u)&&(p?f=e.result:m=e.result),p||(qt(e,s,c,d,f,m,i,o),d=f=m=null),Z(e,!0,-1),v=e.input.charCodeAt(e.position)),e.lineIndent>n&&v!==0)T(e,"bad indentation of a mapping entry");else if(e.lineIndent<n)break}return p&&qt(e,s,c,d,f,null),b&&(e.tag=a,e.anchor=l,e.kind="mapping",e.result=s),b}function U3(e){var n,t=!1,r=!1,u,i,o;if(o=e.input.charCodeAt(e.position),o!==33)return!1;if(e.tag!==null&&T(e,"duplication of a tag property"),o=e.input.charCodeAt(++e.position),o===60?(t=!0,o=e.input.charCodeAt(++e.position)):o===33?(r=!0,u="!!",o=e.input.charCodeAt(++e.position)):u="!",n=e.position,t){do o=e.input.charCodeAt(++e.position);while(o!==0&&o!==62);e.position<e.length?(i=e.input.slice(n,e.position),o=e.input.charCodeAt(++e.position)):T(e,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!_e(o);)o===33&&(r?T(e,"tag suffix cannot contain exclamation marks"):(u=e.input.slice(n-1,e.position+1),Lp.test(u)||T(e,"named tag handle cannot contain such characters"),r=!0,n=e.position+1)),o=e.input.charCodeAt(++e.position);i=e.input.slice(n,e.position),I3.test(i)&&T(e,"tag suffix cannot contain flow indicator characters")}return i&&!jp.test(i)&&T(e,"tag name cannot contain such characters: "+i),t?e.tag=i:et.call(e.tagMap,u)?e.tag=e.tagMap[u]+i:u==="!"?e.tag="!"+i:u==="!!"?e.tag="tag:yaml.org,2002:"+i:T(e,'undeclared tag handle "'+u+'"'),!0}function q3(e){var n,t;if(t=e.input.charCodeAt(e.position),t!==38)return!1;for(e.anchor!==null&&T(e,"duplication of an anchor property"),t=e.input.charCodeAt(++e.position),n=e.position;t!==0&&!_e(t)&&!Ut(t);)t=e.input.charCodeAt(++e.position);return e.position===n&&T(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(n,e.position),!0}function W3(e){var n,t,r;if(r=e.input.charCodeAt(e.position),r!==42)return!1;for(r=e.input.charCodeAt(++e.position),n=e.position;r!==0&&!_e(r)&&!Ut(r);)r=e.input.charCodeAt(++e.position);return e.position===n&&T(e,"name of an alias node must contain at least one character"),t=e.input.slice(n,e.position),et.call(e.anchorMap,t)||T(e,'unidentified alias "'+t+'"'),e.result=e.anchorMap[t],Z(e,!0,-1),!0}function ar(e,n,t,r,u){var i,o,a,l=1,s=!1,c=!1,d,f,m,p,b;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,i=o=a=Vi===t||Rp===t,r&&Z(e,!0,-1)&&(s=!0,e.lineIndent>n?l=1:e.lineIndent===n?l=0:e.lineIndent<n&&(l=-1)),l===1)for(;U3(e)||q3(e);)Z(e,!0,-1)?(s=!0,a=i,e.lineIndent>n?l=1:e.lineIndent===n?l=0:e.lineIndent<n&&(l=-1)):a=!1;if(a&&(a=s||u),(l===1||Vi===t)&&(Gi===t||Np===t?p=n:p=n+1,b=e.position-e.lineStart,l===1?a&&(ed(e,b)||$3(e,b,p))||z3(e,p)?c=!0:(o&&H3(e,p)||M3(e,p)||B3(e,p)?c=!0:W3(e)?(c=!0,(e.tag!==null||e.anchor!==null)&&T(e,"alias node should not have any properties")):O3(e,p,Gi===t)&&(c=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):l===0&&(c=a&&ed(e,b))),e.tag!==null&&e.tag!=="!")if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&T(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),d=0,f=e.implicitTypes.length;d<f;d+=1)if(m=e.implicitTypes[d],m.resolve(e.result)){e.result=m.construct(e.result),e.tag=m.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else et.call(e.typeMap[e.kind||"fallback"],e.tag)?(m=e.typeMap[e.kind||"fallback"][e.tag],e.result!==null&&m.kind!==e.kind&&T(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+m.kind+'", not "'+e.kind+'"'),m.resolve(e.result)?(e.result=m.construct(e.result),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):T(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")):T(e,"unknown tag !<"+e.tag+">");return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||c}function G3(e){var n=e.position,t,r,u,i=!1,o;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap={},e.anchorMap={};(o=e.input.charCodeAt(e.position))!==0&&(Z(e,!0,-1),o=e.input.charCodeAt(e.position),!(e.lineIndent>0||o!==37));){for(i=!0,o=e.input.charCodeAt(++e.position),t=e.position;o!==0&&!_e(o);)o=e.input.charCodeAt(++e.position);for(r=e.input.slice(t,e.position),u=[],r.length<1&&T(e,"directive name must not be less than one character in length");o!==0;){for(;yt(o);)o=e.input.charCodeAt(++e.position);if(o===35){do o=e.input.charCodeAt(++e.position);while(o!==0&&!ln(o));break}if(ln(o))break;for(t=e.position;o!==0&&!_e(o);)o=e.input.charCodeAt(++e.position);u.push(e.input.slice(t,e.position))}o!==0&&gs(e),et.call(Zc,r)?Zc[r](e,r,u):Qi(e,'unknown document directive "'+r+'"')}if(Z(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,Z(e,!0,-1)):i&&T(e,"directives end mark is expected"),ar(e,e.lineIndent-1,Vi,!1,!0),Z(e,!0,-1),e.checkLineBreaks&&T3.test(e.input.slice(n,e.position))&&Qi(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&xo(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,Z(e,!0,-1));return}if(e.position<e.length-1)T(e,"end of the stream or a document separator is expected");else return}function zp(e,n){e=String(e),n=n||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var t=new j3(e,n),r=e.indexOf("\0");for(r!==-1&&(t.position=r,T(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)G3(t);return t.documents}function Hp(e,n,t){n!==null&&typeof n=="object"&&typeof t>"u"&&(t=n,n=null);var r=zp(e,t);if(typeof n!="function")return r;for(var u=0,i=r.length;u<i;u+=1)n(r[u])}function $p(e,n){var t=zp(e,n);if(t.length!==0){if(t.length===1)return t[0];throw new Ip("expected a single document in the stream, but found more")}}function V3(e,n,t){return typeof n=="object"&&n!==null&&typeof t>"u"&&(t=n,n=null),Hp(e,n,vn.extend({schema:Pp},t))}function Q3(e,n){return $p(e,vn.extend({schema:Pp},n))}Su.loadAll=Hp;Su.load=$p;Su.safeLoadAll=V3;Su.safeLoad=Q3;var xs={},Au=Ue,Du=Cu,Y3=yo,K3=Eu,Up=Object.prototype.toString,qp=Object.prototype.hasOwnProperty,J3=9,cu=10,Z3=13,X3=32,eb=33,nb=34,Wp=35,tb=37,rb=38,ub=39,ib=42,Gp=44,ob=45,Vp=58,ab=61,lb=62,sb=63,cb=64,Qp=91,Yp=93,db=96,Kp=123,fb=124,Jp=125,me={};me[0]="\\0";me[7]="\\a";me[8]="\\b";me[9]="\\t";me[10]="\\n";me[11]="\\v";me[12]="\\f";me[13]="\\r";me[27]="\\e";me[34]='\\"';me[92]="\\\\";me[133]="\\N";me[160]="\\_";me[8232]="\\L";me[8233]="\\P";var pb=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"];function hb(e,n){var t,r,u,i,o,a,l;if(n===null)return{};for(t={},r=Object.keys(n),u=0,i=r.length;u<i;u+=1)o=r[u],a=String(n[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),l=e.compiledTypeMap.fallback[o],l&&qp.call(l.styleAliases,a)&&(a=l.styleAliases[a]),t[o]=a;return t}function nd(e){var n,t,r;if(n=e.toString(16).toUpperCase(),e<=255)t="x",r=2;else if(e<=65535)t="u",r=4;else if(e<=4294967295)t="U",r=8;else throw new Du("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Au.repeat("0",r-n.length)+n}function mb(e){this.schema=e.schema||Y3,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=Au.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=hb(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function td(e,n){for(var t=Au.repeat(" ",n),r=0,u=-1,i="",o,a=e.length;r<a;)u=e.indexOf(`
`,r),u===-1?(o=e.slice(r),r=a):(o=e.slice(r,u+1),r=u+1),o.length&&o!==`
`&&(i+=t),i+=o;return i}function al(e,n){return`
`+Au.repeat(" ",e.indent*n)}function gb(e,n){var t,r,u;for(t=0,r=e.implicitTypes.length;t<r;t+=1)if(u=e.implicitTypes[t],u.resolve(n))return!0;return!1}function bs(e){return e===X3||e===J3}function lr(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==65279||65536<=e&&e<=1114111}function yb(e){return lr(e)&&!bs(e)&&e!==65279&&e!==Z3&&e!==cu}function rd(e,n){return lr(e)&&e!==65279&&e!==Gp&&e!==Qp&&e!==Yp&&e!==Kp&&e!==Jp&&e!==Vp&&(e!==Wp||n&&yb(n))}function xb(e){return lr(e)&&e!==65279&&!bs(e)&&e!==ob&&e!==sb&&e!==Vp&&e!==Gp&&e!==Qp&&e!==Yp&&e!==Kp&&e!==Jp&&e!==Wp&&e!==rb&&e!==ib&&e!==eb&&e!==fb&&e!==ab&&e!==lb&&e!==ub&&e!==nb&&e!==tb&&e!==cb&&e!==db}function Zp(e){var n=/^\n* /;return n.test(e)}var Xp=1,eh=2,nh=3,th=4,xi=5;function bb(e,n,t,r,u){var i,o,a,l=!1,s=!1,c=r!==-1,d=-1,f=xb(e.charCodeAt(0))&&!bs(e.charCodeAt(e.length-1));if(n)for(i=0;i<e.length;i++){if(o=e.charCodeAt(i),!lr(o))return xi;a=i>0?e.charCodeAt(i-1):null,f=f&&rd(o,a)}else{for(i=0;i<e.length;i++){if(o=e.charCodeAt(i),o===cu)l=!0,c&&(s=s||i-d-1>r&&e[d+1]!==" ",d=i);else if(!lr(o))return xi;a=i>0?e.charCodeAt(i-1):null,f=f&&rd(o,a)}s=s||c&&i-d-1>r&&e[d+1]!==" "}return!l&&!s?f&&!u(e)?Xp:eh:t>9&&Zp(e)?xi:s?th:nh}function vb(e,n,t,r){e.dump=function(){if(n.length===0)return"''";if(!e.noCompatMode&&pb.indexOf(n)!==-1)return"'"+n+"'";var u=e.indent*Math.max(1,t),i=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-u),o=r||e.flowLevel>-1&&t>=e.flowLevel;function a(l){return gb(e,l)}switch(bb(n,o,e.indent,i,a)){case Xp:return n;case eh:return"'"+n.replace(/'/g,"''")+"'";case nh:return"|"+ud(n,e.indent)+id(td(n,u));case th:return">"+ud(n,e.indent)+id(td(kb(n,i),u));case xi:return'"'+wb(n)+'"';default:throw new Du("impossible error: invalid scalar style")}}()}function ud(e,n){var t=Zp(e)?String(n):"",r=e[e.length-1]===`
`,u=r&&(e[e.length-2]===`
`||e===`
`),i=u?"+":r?"":"-";return t+i+`
`}function id(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function kb(e,n){for(var t=/(\n+)([^\n]*)/g,r=function(){var s=e.indexOf(`
`);return s=s!==-1?s:e.length,t.lastIndex=s,od(e.slice(0,s),n)}(),u=e[0]===`
`||e[0]===" ",i,o;o=t.exec(e);){var a=o[1],l=o[2];i=l[0]===" ",r+=a+(!u&&!i&&l!==""?`
`:"")+od(l,n),u=i}return r}function od(e,n){if(e===""||e[0]===" ")return e;for(var t=/ [^ ]/g,r,u=0,i,o=0,a=0,l="";r=t.exec(e);)a=r.index,a-u>n&&(i=o>u?o:a,l+=`
`+e.slice(u,i),u=i+1),o=a;return l+=`
`,e.length-u>n&&o>u?l+=e.slice(u,o)+`
`+e.slice(o+1):l+=e.slice(u),l.slice(1)}function wb(e){for(var n="",t,r,u,i=0;i<e.length;i++){if(t=e.charCodeAt(i),t>=55296&&t<=56319&&(r=e.charCodeAt(i+1),r>=56320&&r<=57343)){n+=nd((t-55296)*1024+r-56320+65536),i++;continue}u=me[t],n+=!u&&lr(t)?e[i]:u||nd(t)}return n}function _b(e,n,t){var r="",u=e.tag,i,o;for(i=0,o=t.length;i<o;i+=1)_t(e,n,t[i],!1,!1)&&(i!==0&&(r+=","+(e.condenseFlow?"":" ")),r+=e.dump);e.tag=u,e.dump="["+r+"]"}function Sb(e,n,t,r){var u="",i=e.tag,o,a;for(o=0,a=t.length;o<a;o+=1)_t(e,n+1,t[o],!0,!0)&&((!r||o!==0)&&(u+=al(e,n)),e.dump&&cu===e.dump.charCodeAt(0)?u+="-":u+="- ",u+=e.dump);e.tag=i,e.dump=u||"[]"}function Cb(e,n,t){var r="",u=e.tag,i=Object.keys(t),o,a,l,s,c;for(o=0,a=i.length;o<a;o+=1)c="",o!==0&&(c+=", "),e.condenseFlow&&(c+='"'),l=i[o],s=t[l],_t(e,n,l,!1,!1)&&(e.dump.length>1024&&(c+="? "),c+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),_t(e,n,s,!1,!1)&&(c+=e.dump,r+=c));e.tag=u,e.dump="{"+r+"}"}function Eb(e,n,t,r){var u="",i=e.tag,o=Object.keys(t),a,l,s,c,d,f;if(e.sortKeys===!0)o.sort();else if(typeof e.sortKeys=="function")o.sort(e.sortKeys);else if(e.sortKeys)throw new Du("sortKeys must be a boolean or a function");for(a=0,l=o.length;a<l;a+=1)f="",(!r||a!==0)&&(f+=al(e,n)),s=o[a],c=t[s],_t(e,n+1,s,!0,!0,!0)&&(d=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,d&&(e.dump&&cu===e.dump.charCodeAt(0)?f+="?":f+="? "),f+=e.dump,d&&(f+=al(e,n)),_t(e,n+1,c,!0,d)&&(e.dump&&cu===e.dump.charCodeAt(0)?f+=":":f+=": ",f+=e.dump,u+=f));e.tag=i,e.dump=u||"{}"}function ad(e,n,t){var r,u,i,o,a,l;for(u=t?e.explicitTypes:e.implicitTypes,i=0,o=u.length;i<o;i+=1)if(a=u[i],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof n=="object"&&n instanceof a.instanceOf)&&(!a.predicate||a.predicate(n))){if(e.tag=t?a.tag:"?",a.represent){if(l=e.styleMap[a.tag]||a.defaultStyle,Up.call(a.represent)==="[object Function]")r=a.represent(n,l);else if(qp.call(a.represent,l))r=a.represent[l](n,l);else throw new Du("!<"+a.tag+'> tag resolver accepts not "'+l+'" style');e.dump=r}return!0}return!1}function _t(e,n,t,r,u,i){e.tag=null,e.dump=t,ad(e,t,!1)||ad(e,t,!0);var o=Up.call(e.dump);r&&(r=e.flowLevel<0||e.flowLevel>n);var a=o==="[object Object]"||o==="[object Array]",l,s;if(a&&(l=e.duplicates.indexOf(t),s=l!==-1),(e.tag!==null&&e.tag!=="?"||s||e.indent!==2&&n>0)&&(u=!1),s&&e.usedDuplicates[l])e.dump="*ref_"+l;else{if(a&&s&&!e.usedDuplicates[l]&&(e.usedDuplicates[l]=!0),o==="[object Object]")r&&Object.keys(e.dump).length!==0?(Eb(e,n,e.dump,u),s&&(e.dump="&ref_"+l+e.dump)):(Cb(e,n,e.dump),s&&(e.dump="&ref_"+l+" "+e.dump));else if(o==="[object Array]"){var c=e.noArrayIndent&&n>0?n-1:n;r&&e.dump.length!==0?(Sb(e,c,e.dump,u),s&&(e.dump="&ref_"+l+e.dump)):(_b(e,c,e.dump),s&&(e.dump="&ref_"+l+" "+e.dump))}else if(o==="[object String]")e.tag!=="?"&&vb(e,e.dump,n,i);else{if(e.skipInvalid)return!1;throw new Du("unacceptable kind of an object to dump "+o)}e.tag!==null&&e.tag!=="?"&&(e.dump="!<"+e.tag+"> "+e.dump)}return!0}function Ab(e,n){var t=[],r=[],u,i;for(ll(e,t,r),u=0,i=r.length;u<i;u+=1)n.duplicates.push(t[r[u]]);n.usedDuplicates=new Array(i)}function ll(e,n,t){var r,u,i;if(e!==null&&typeof e=="object")if(u=n.indexOf(e),u!==-1)t.indexOf(u)===-1&&t.push(u);else if(n.push(e),Array.isArray(e))for(u=0,i=e.length;u<i;u+=1)ll(e[u],n,t);else for(r=Object.keys(e),u=0,i=r.length;u<i;u+=1)ll(e[r[u]],n,t)}function rh(e,n){n=n||{};var t=new mb(n);return t.noRefs||Ab(e,t),_t(t,0,e,!0,!0)?t.dump+`
`:""}function Db(e,n){return rh(e,Au.extend({schema:K3},n))}xs.dump=rh;xs.safeDump=Db;var bo=Su,uh=xs;function vo(e){return function(){throw new Error("Function "+e+" is deprecated and cannot be used.")}}Q.Type=ae;Q.Schema=gr;Q.FAILSAFE_SCHEMA=hs;Q.JSON_SCHEMA=Ep;Q.CORE_SCHEMA=Ap;Q.DEFAULT_SAFE_SCHEMA=Eu;Q.DEFAULT_FULL_SCHEMA=yo;Q.load=bo.load;Q.loadAll=bo.loadAll;Q.safeLoad=bo.safeLoad;Q.safeLoadAll=bo.safeLoadAll;Q.dump=uh.dump;Q.safeDump=uh.safeDump;Q.YAMLException=Cu;Q.MINIMAL_SCHEMA=hs;Q.SAFE_SCHEMA=Eu;Q.DEFAULT_SCHEMA=yo;Q.scan=vo("scan");Q.parse=vo("parse");Q.compose=vo("compose");Q.addConstructor=vo("addConstructor");var Fb=Q,Tb=Fb,ld=Tb,Ib="\\ufeff?",Pb=typeof process<"u"?process.platform:"",Nb="^("+Ib+"(= yaml =|---)$([\\s\\S]*?)^(?:\\2|\\.\\.\\.)\\s*$"+(Pb==="win32"?"\\r?":"")+"(?:\\n)?)",ih=new RegExp(Nb,"m");fs.exports=Rb;fs.exports.test=Ob;function Rb(e,n){e=e||"";var t={allowUnsafe:!1};n=n instanceof Object?{...t,...n}:t,n.allowUnsafe=!!n.allowUnsafe;var r=e.split(/(\r?\n)/);return r[0]&&/= yaml =|---/.test(r[0])?jb(e,n.allowUnsafe):{attributes:{},body:e,bodyBegin:1}}function Lb(e,n){for(var t=1,r=n.indexOf(`
`),u=e.index+e[0].length;r!==-1;){if(r>=u)return t;t++,r=n.indexOf(`
`,r+1)}return t}function jb(e,n){var t=ih.exec(e);if(!t)return{attributes:{},body:e,bodyBegin:1};var r=n?ld.load:ld.safeLoad,u=t[t.length-1].replace(/^\s+|\s+$/g,""),i=r(u)||{},o=e.replace(t[0],""),a=Lb(t,e);return{attributes:i,body:o,bodyBegin:a,frontmatter:u}}function Ob(e){return e=e||"",ih.test(e)}var Mb=fs.exports;const Bb=Ih(Mb),sd={};function zb(e){let n=sd[e];if(n)return n;n=sd[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);n.push(r)}for(let t=0;t<e.length;t++){const r=e.charCodeAt(t);n[r]="%"+("0"+r.toString(16).toUpperCase()).slice(-2)}return n}function sr(e,n){typeof n!="string"&&(n=sr.defaultChars);const t=zb(n);return e.replace(/(%[a-f0-9]{2})+/gi,function(r){let u="";for(let i=0,o=r.length;i<o;i+=3){const a=parseInt(r.slice(i+1,i+3),16);if(a<128){u+=t[a];continue}if((a&224)===192&&i+3<o){const l=parseInt(r.slice(i+4,i+6),16);if((l&192)===128){const s=a<<6&1984|l&63;s<128?u+="��":u+=String.fromCharCode(s),i+=3;continue}}if((a&240)===224&&i+6<o){const l=parseInt(r.slice(i+4,i+6),16),s=parseInt(r.slice(i+7,i+9),16);if((l&192)===128&&(s&192)===128){const c=a<<12&61440|l<<6&4032|s&63;c<2048||c>=55296&&c<=57343?u+="���":u+=String.fromCharCode(c),i+=6;continue}}if((a&248)===240&&i+9<o){const l=parseInt(r.slice(i+4,i+6),16),s=parseInt(r.slice(i+7,i+9),16),c=parseInt(r.slice(i+10,i+12),16);if((l&192)===128&&(s&192)===128&&(c&192)===128){let d=a<<18&1835008|l<<12&258048|s<<6&4032|c&63;d<65536||d>1114111?u+="����":(d-=65536,u+=String.fromCharCode(55296+(d>>10),56320+(d&1023))),i+=9;continue}}u+="�"}return u})}sr.defaultChars=";/?:@&=+$,#";sr.componentChars="";const cd={};function Hb(e){let n=cd[e];if(n)return n;n=cd[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);/^[0-9a-z]$/i.test(r)?n.push(r):n.push("%"+("0"+t.toString(16).toUpperCase()).slice(-2))}for(let t=0;t<e.length;t++)n[e.charCodeAt(t)]=e[t];return n}function Fu(e,n,t){typeof n!="string"&&(t=n,n=Fu.defaultChars),typeof t>"u"&&(t=!0);const r=Hb(n);let u="";for(let i=0,o=e.length;i<o;i++){const a=e.charCodeAt(i);if(t&&a===37&&i+2<o&&/^[0-9a-f]{2}$/i.test(e.slice(i+1,i+3))){u+=e.slice(i,i+3),i+=2;continue}if(a<128){u+=r[a];continue}if(a>=55296&&a<=57343){if(a>=55296&&a<=56319&&i+1<o){const l=e.charCodeAt(i+1);if(l>=56320&&l<=57343){u+=encodeURIComponent(e[i]+e[i+1]),i++;continue}}u+="%EF%BF%BD";continue}u+=encodeURIComponent(e[i])}return u}Fu.defaultChars=";/?:@&=+$,-_.!~*'()#";Fu.componentChars="-_.!~*'()";function vs(e){let n="";return n+=e.protocol||"",n+=e.slashes?"//":"",n+=e.auth?e.auth+"@":"",e.hostname&&e.hostname.indexOf(":")!==-1?n+="["+e.hostname+"]":n+=e.hostname||"",n+=e.port?":"+e.port:"",n+=e.pathname||"",n+=e.search||"",n+=e.hash||"",n}function Yi(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}const $b=/^([a-z0-9.+-]+:)/i,Ub=/:[0-9]*$/,qb=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,Wb=["<",">",'"',"`"," ","\r",`
`,"	"],Gb=["{","}","|","\\","^","`"].concat(Wb),Vb=["'"].concat(Gb),dd=["%","/","?",";","#"].concat(Vb),fd=["/","?","#"],Qb=255,pd=/^[+a-z0-9A-Z_-]{0,63}$/,Yb=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,hd={javascript:!0,"javascript:":!0},md={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function ks(e,n){if(e&&e instanceof Yi)return e;const t=new Yi;return t.parse(e,n),t}Yi.prototype.parse=function(e,n){let t,r,u,i=e;if(i=i.trim(),!n&&e.split("#").length===1){const s=qb.exec(i);if(s)return this.pathname=s[1],s[2]&&(this.search=s[2]),this}let o=$b.exec(i);if(o&&(o=o[0],t=o.toLowerCase(),this.protocol=o,i=i.substr(o.length)),(n||o||i.match(/^\/\/[^@\/]+@[^@\/]+/))&&(u=i.substr(0,2)==="//",u&&!(o&&hd[o])&&(i=i.substr(2),this.slashes=!0)),!hd[o]&&(u||o&&!md[o])){let s=-1;for(let p=0;p<fd.length;p++)r=i.indexOf(fd[p]),r!==-1&&(s===-1||r<s)&&(s=r);let c,d;s===-1?d=i.lastIndexOf("@"):d=i.lastIndexOf("@",s),d!==-1&&(c=i.slice(0,d),i=i.slice(d+1),this.auth=c),s=-1;for(let p=0;p<dd.length;p++)r=i.indexOf(dd[p]),r!==-1&&(s===-1||r<s)&&(s=r);s===-1&&(s=i.length),i[s-1]===":"&&s--;const f=i.slice(0,s);i=i.slice(s),this.parseHost(f),this.hostname=this.hostname||"";const m=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!m){const p=this.hostname.split(/\./);for(let b=0,v=p.length;b<v;b++){const y=p[b];if(y&&!y.match(pd)){let h="";for(let g=0,k=y.length;g<k;g++)y.charCodeAt(g)>127?h+="x":h+=y[g];if(!h.match(pd)){const g=p.slice(0,b),k=p.slice(b+1),_=y.match(Yb);_&&(g.push(_[1]),k.unshift(_[2])),k.length&&(i=k.join(".")+i),this.hostname=g.join(".");break}}}}this.hostname.length>Qb&&(this.hostname=""),m&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}const a=i.indexOf("#");a!==-1&&(this.hash=i.substr(a),i=i.slice(0,a));const l=i.indexOf("?");return l!==-1&&(this.search=i.substr(l),i=i.slice(0,l)),i&&(this.pathname=i),md[t]&&this.hostname&&!this.pathname&&(this.pathname=""),this};Yi.prototype.parseHost=function(e){let n=Ub.exec(e);n&&(n=n[0],n!==":"&&(this.port=n.substr(1)),e=e.substr(0,e.length-n.length)),e&&(this.hostname=e)};const Kb=Object.freeze(Object.defineProperty({__proto__:null,decode:sr,encode:Fu,format:vs,parse:ks},Symbol.toStringTag,{value:"Module"})),oh=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,ah=/[\0-\x1F\x7F-\x9F]/,Jb=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,ws=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,lh=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,sh=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,Zb=Object.freeze(Object.defineProperty({__proto__:null,Any:oh,Cc:ah,Cf:Jb,P:ws,S:lh,Z:sh},Symbol.toStringTag,{value:"Module"})),Xb=new Uint16Array('ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("").map(e=>e.charCodeAt(0))),ev=new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map(e=>e.charCodeAt(0)));var ra;const nv=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),tv=(ra=String.fromCodePoint)!==null&&ra!==void 0?ra:function(e){let n="";return e>65535&&(e-=65536,n+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),n+=String.fromCharCode(e),n};function rv(e){var n;return e>=55296&&e<=57343||e>1114111?65533:(n=nv.get(e))!==null&&n!==void 0?n:e}var ie;(function(e){e[e.NUM=35]="NUM",e[e.SEMI=59]="SEMI",e[e.EQUALS=61]="EQUALS",e[e.ZERO=48]="ZERO",e[e.NINE=57]="NINE",e[e.LOWER_A=97]="LOWER_A",e[e.LOWER_F=102]="LOWER_F",e[e.LOWER_X=120]="LOWER_X",e[e.LOWER_Z=122]="LOWER_Z",e[e.UPPER_A=65]="UPPER_A",e[e.UPPER_F=70]="UPPER_F",e[e.UPPER_Z=90]="UPPER_Z"})(ie||(ie={}));const uv=32;var Hn;(function(e){e[e.VALUE_LENGTH=49152]="VALUE_LENGTH",e[e.BRANCH_LENGTH=16256]="BRANCH_LENGTH",e[e.JUMP_TABLE=127]="JUMP_TABLE"})(Hn||(Hn={}));function sl(e){return e>=ie.ZERO&&e<=ie.NINE}function iv(e){return e>=ie.UPPER_A&&e<=ie.UPPER_F||e>=ie.LOWER_A&&e<=ie.LOWER_F}function ov(e){return e>=ie.UPPER_A&&e<=ie.UPPER_Z||e>=ie.LOWER_A&&e<=ie.LOWER_Z||sl(e)}function av(e){return e===ie.EQUALS||ov(e)}var re;(function(e){e[e.EntityStart=0]="EntityStart",e[e.NumericStart=1]="NumericStart",e[e.NumericDecimal=2]="NumericDecimal",e[e.NumericHex=3]="NumericHex",e[e.NamedEntity=4]="NamedEntity"})(re||(re={}));var Mn;(function(e){e[e.Legacy=0]="Legacy",e[e.Strict=1]="Strict",e[e.Attribute=2]="Attribute"})(Mn||(Mn={}));class lv{constructor(n,t,r){this.decodeTree=n,this.emitCodePoint=t,this.errors=r,this.state=re.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=Mn.Strict}startEntity(n){this.decodeMode=n,this.state=re.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(n,t){switch(this.state){case re.EntityStart:return n.charCodeAt(t)===ie.NUM?(this.state=re.NumericStart,this.consumed+=1,this.stateNumericStart(n,t+1)):(this.state=re.NamedEntity,this.stateNamedEntity(n,t));case re.NumericStart:return this.stateNumericStart(n,t);case re.NumericDecimal:return this.stateNumericDecimal(n,t);case re.NumericHex:return this.stateNumericHex(n,t);case re.NamedEntity:return this.stateNamedEntity(n,t)}}stateNumericStart(n,t){return t>=n.length?-1:(n.charCodeAt(t)|uv)===ie.LOWER_X?(this.state=re.NumericHex,this.consumed+=1,this.stateNumericHex(n,t+1)):(this.state=re.NumericDecimal,this.stateNumericDecimal(n,t))}addToNumericResult(n,t,r,u){if(t!==r){const i=r-t;this.result=this.result*Math.pow(u,i)+parseInt(n.substr(t,i),u),this.consumed+=i}}stateNumericHex(n,t){const r=t;for(;t<n.length;){const u=n.charCodeAt(t);if(sl(u)||iv(u))t+=1;else return this.addToNumericResult(n,r,t,16),this.emitNumericEntity(u,3)}return this.addToNumericResult(n,r,t,16),-1}stateNumericDecimal(n,t){const r=t;for(;t<n.length;){const u=n.charCodeAt(t);if(sl(u))t+=1;else return this.addToNumericResult(n,r,t,10),this.emitNumericEntity(u,2)}return this.addToNumericResult(n,r,t,10),-1}emitNumericEntity(n,t){var r;if(this.consumed<=t)return(r=this.errors)===null||r===void 0||r.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(n===ie.SEMI)this.consumed+=1;else if(this.decodeMode===Mn.Strict)return 0;return this.emitCodePoint(rv(this.result),this.consumed),this.errors&&(n!==ie.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(n,t){const{decodeTree:r}=this;let u=r[this.treeIndex],i=(u&Hn.VALUE_LENGTH)>>14;for(;t<n.length;t++,this.excess++){const o=n.charCodeAt(t);if(this.treeIndex=sv(r,u,this.treeIndex+Math.max(1,i),o),this.treeIndex<0)return this.result===0||this.decodeMode===Mn.Attribute&&(i===0||av(o))?0:this.emitNotTerminatedNamedEntity();if(u=r[this.treeIndex],i=(u&Hn.VALUE_LENGTH)>>14,i!==0){if(o===ie.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==Mn.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var n;const{result:t,decodeTree:r}=this,u=(r[t]&Hn.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,u,this.consumed),(n=this.errors)===null||n===void 0||n.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(n,t,r){const{decodeTree:u}=this;return this.emitCodePoint(t===1?u[n]&~Hn.VALUE_LENGTH:u[n+1],r),t===3&&this.emitCodePoint(u[n+2],r),r}end(){var n;switch(this.state){case re.NamedEntity:return this.result!==0&&(this.decodeMode!==Mn.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case re.NumericDecimal:return this.emitNumericEntity(0,2);case re.NumericHex:return this.emitNumericEntity(0,3);case re.NumericStart:return(n=this.errors)===null||n===void 0||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case re.EntityStart:return 0}}}function ch(e){let n="";const t=new lv(e,r=>n+=tv(r));return function(u,i){let o=0,a=0;for(;(a=u.indexOf("&",a))>=0;){n+=u.slice(o,a),t.startEntity(i);const s=t.write(u,a+1);if(s<0){o=a+t.end();break}o=a+s,a=s===0?o+1:o}const l=n+u.slice(o);return n="",l}}function sv(e,n,t,r){const u=(n&Hn.BRANCH_LENGTH)>>7,i=n&Hn.JUMP_TABLE;if(u===0)return i!==0&&r===i?t:-1;if(i){const l=r-i;return l<0||l>=u?-1:e[t+l]-1}let o=t,a=o+u-1;for(;o<=a;){const l=o+a>>>1,s=e[l];if(s<r)o=l+1;else if(s>r)a=l-1;else return e[l+u]}return-1}const cv=ch(Xb);ch(ev);function dh(e,n=Mn.Legacy){return cv(e,n)}function dv(e){return Object.prototype.toString.call(e)}function _s(e){return dv(e)==="[object String]"}const fv=Object.prototype.hasOwnProperty;function pv(e,n){return fv.call(e,n)}function ko(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){if(t){if(typeof t!="object")throw new TypeError(t+"must be object");Object.keys(t).forEach(function(r){e[r]=t[r]})}}),e}function fh(e,n,t){return[].concat(e.slice(0,n),t,e.slice(n+1))}function Ss(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)===65535||(e&65535)===65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function Ki(e){if(e>65535){e-=65536;const n=55296+(e>>10),t=56320+(e&1023);return String.fromCharCode(n,t)}return String.fromCharCode(e)}const ph=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,hv=/&([a-z#][a-z0-9]{1,31});/gi,mv=new RegExp(ph.source+"|"+hv.source,"gi"),gv=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function yv(e,n){if(n.charCodeAt(0)===35&&gv.test(n)){const r=n[1].toLowerCase()==="x"?parseInt(n.slice(2),16):parseInt(n.slice(1),10);return Ss(r)?Ki(r):e}const t=dh(e);return t!==e?t:e}function xv(e){return e.indexOf("\\")<0?e:e.replace(ph,"$1")}function cr(e){return e.indexOf("\\")<0&&e.indexOf("&")<0?e:e.replace(mv,function(n,t,r){return t||yv(n,r)})}const bv=/[&<>"]/,vv=/[&<>"]/g,kv={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function wv(e){return kv[e]}function nt(e){return bv.test(e)?e.replace(vv,wv):e}const _v=/[.?*+^$[\]\\(){}|-]/g;function Sv(e){return e.replace(_v,"\\$&")}function B(e){switch(e){case 9:case 32:return!0}return!1}function du(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function fu(e){return ws.test(e)||lh.test(e)}function pu(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function wo(e){return e=e.trim().replace(/\s+/g," "),"ẞ".toLowerCase()==="Ṿ"&&(e=e.replace(/ẞ/g,"ß")),e.toLowerCase().toUpperCase()}const Cv={mdurl:Kb,ucmicro:Zb},Ev=Object.freeze(Object.defineProperty({__proto__:null,arrayReplaceAt:fh,assign:ko,escapeHtml:nt,escapeRE:Sv,fromCodePoint:Ki,has:pv,isMdAsciiPunct:pu,isPunctChar:fu,isSpace:B,isString:_s,isValidEntityCode:Ss,isWhiteSpace:du,lib:Cv,normalizeReference:wo,unescapeAll:cr,unescapeMd:xv},Symbol.toStringTag,{value:"Module"}));function Av(e,n,t){let r,u,i,o;const a=e.posMax,l=e.pos;for(e.pos=n+1,r=1;e.pos<a;){if(i=e.src.charCodeAt(e.pos),i===93&&(r--,r===0)){u=!0;break}if(o=e.pos,e.md.inline.skipToken(e),i===91){if(o===e.pos-1)r++;else if(t)return e.pos=l,-1}}let s=-1;return u&&(s=e.pos),e.pos=l,s}function Dv(e,n,t){let r,u=n;const i={ok:!1,pos:0,str:""};if(e.charCodeAt(u)===60){for(u++;u<t;){if(r=e.charCodeAt(u),r===10||r===60)return i;if(r===62)return i.pos=u+1,i.str=cr(e.slice(n+1,u)),i.ok=!0,i;if(r===92&&u+1<t){u+=2;continue}u++}return i}let o=0;for(;u<t&&(r=e.charCodeAt(u),!(r===32||r<32||r===127));){if(r===92&&u+1<t){if(e.charCodeAt(u+1)===32)break;u+=2;continue}if(r===40&&(o++,o>32))return i;if(r===41){if(o===0)break;o--}u++}return n===u||o!==0||(i.str=cr(e.slice(n,u)),i.pos=u,i.ok=!0),i}function Fv(e,n,t,r){let u,i=n;const o={ok:!1,can_continue:!1,pos:0,str:"",marker:0};if(r)o.str=r.str,o.marker=r.marker;else{if(i>=t)return o;let a=e.charCodeAt(i);if(a!==34&&a!==39&&a!==40)return o;n++,i++,a===40&&(a=41),o.marker=a}for(;i<t;){if(u=e.charCodeAt(i),u===o.marker)return o.pos=i+1,o.str+=cr(e.slice(n,i)),o.ok=!0,o;if(u===40&&o.marker===41)return o;u===92&&i+1<t&&i++,i++}return o.can_continue=!0,o.str+=cr(e.slice(n,i)),o}const Tv=Object.freeze(Object.defineProperty({__proto__:null,parseLinkDestination:Dv,parseLinkLabel:Av,parseLinkTitle:Fv},Symbol.toStringTag,{value:"Module"})),mn={};mn.code_inline=function(e,n,t,r,u){const i=e[n];return"<code"+u.renderAttrs(i)+">"+nt(i.content)+"</code>"};mn.code_block=function(e,n,t,r,u){const i=e[n];return"<pre"+u.renderAttrs(i)+"><code>"+nt(e[n].content)+`</code></pre>
`};mn.fence=function(e,n,t,r,u){const i=e[n],o=i.info?cr(i.info).trim():"";let a="",l="";if(o){const c=o.split(/(\s+)/g);a=c[0],l=c.slice(2).join("")}let s;if(t.highlight?s=t.highlight(i.content,a,l)||nt(i.content):s=nt(i.content),s.indexOf("<pre")===0)return s+`
`;if(o){const c=i.attrIndex("class"),d=i.attrs?i.attrs.slice():[];c<0?d.push(["class",t.langPrefix+a]):(d[c]=d[c].slice(),d[c][1]+=" "+t.langPrefix+a);const f={attrs:d};return`<pre><code${u.renderAttrs(f)}>${s}</code></pre>
`}return`<pre><code${u.renderAttrs(i)}>${s}</code></pre>
`};mn.image=function(e,n,t,r,u){const i=e[n];return i.attrs[i.attrIndex("alt")][1]=u.renderInlineAsText(i.children,t,r),u.renderToken(e,n,t)};mn.hardbreak=function(e,n,t){return t.xhtmlOut?`<br />
`:`<br>
`};mn.softbreak=function(e,n,t){return t.breaks?t.xhtmlOut?`<br />
`:`<br>
`:`
`};mn.text=function(e,n){return nt(e[n].content)};mn.html_block=function(e,n){return e[n].content};mn.html_inline=function(e,n){return e[n].content};function yr(){this.rules=ko({},mn)}yr.prototype.renderAttrs=function(n){let t,r,u;if(!n.attrs)return"";for(u="",t=0,r=n.attrs.length;t<r;t++)u+=" "+nt(n.attrs[t][0])+'="'+nt(n.attrs[t][1])+'"';return u};yr.prototype.renderToken=function(n,t,r){const u=n[t];let i="";if(u.hidden)return"";u.block&&u.nesting!==-1&&t&&n[t-1].hidden&&(i+=`
`),i+=(u.nesting===-1?"</":"<")+u.tag,i+=this.renderAttrs(u),u.nesting===0&&r.xhtmlOut&&(i+=" /");let o=!1;if(u.block&&(o=!0,u.nesting===1&&t+1<n.length)){const a=n[t+1];(a.type==="inline"||a.hidden||a.nesting===-1&&a.tag===u.tag)&&(o=!1)}return i+=o?`>
`:">",i};yr.prototype.renderInline=function(e,n,t){let r="";const u=this.rules;for(let i=0,o=e.length;i<o;i++){const a=e[i].type;typeof u[a]<"u"?r+=u[a](e,i,n,t,this):r+=this.renderToken(e,i,n)}return r};yr.prototype.renderInlineAsText=function(e,n,t){let r="";for(let u=0,i=e.length;u<i;u++)switch(e[u].type){case"text":r+=e[u].content;break;case"image":r+=this.renderInlineAsText(e[u].children,n,t);break;case"html_inline":case"html_block":r+=e[u].content;break;case"softbreak":case"hardbreak":r+=`
`;break}return r};yr.prototype.render=function(e,n,t){let r="";const u=this.rules;for(let i=0,o=e.length;i<o;i++){const a=e[i].type;a==="inline"?r+=this.renderInline(e[i].children,n,t):typeof u[a]<"u"?r+=u[a](e,i,n,t,this):r+=this.renderToken(e,i,n,t)}return r};function Ae(){this.__rules__=[],this.__cache__=null}Ae.prototype.__find__=function(e){for(let n=0;n<this.__rules__.length;n++)if(this.__rules__[n].name===e)return n;return-1};Ae.prototype.__compile__=function(){const e=this,n=[""];e.__rules__.forEach(function(t){t.enabled&&t.alt.forEach(function(r){n.indexOf(r)<0&&n.push(r)})}),e.__cache__={},n.forEach(function(t){e.__cache__[t]=[],e.__rules__.forEach(function(r){r.enabled&&(t&&r.alt.indexOf(t)<0||e.__cache__[t].push(r.fn))})})};Ae.prototype.at=function(e,n,t){const r=this.__find__(e),u=t||{};if(r===-1)throw new Error("Parser rule not found: "+e);this.__rules__[r].fn=n,this.__rules__[r].alt=u.alt||[],this.__cache__=null};Ae.prototype.before=function(e,n,t,r){const u=this.__find__(e),i=r||{};if(u===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(u,0,{name:n,enabled:!0,fn:t,alt:i.alt||[]}),this.__cache__=null};Ae.prototype.after=function(e,n,t,r){const u=this.__find__(e),i=r||{};if(u===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(u+1,0,{name:n,enabled:!0,fn:t,alt:i.alt||[]}),this.__cache__=null};Ae.prototype.push=function(e,n,t){const r=t||{};this.__rules__.push({name:e,enabled:!0,fn:n,alt:r.alt||[]}),this.__cache__=null};Ae.prototype.enable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(r){const u=this.__find__(r);if(u<0){if(n)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[u].enabled=!0,t.push(r)},this),this.__cache__=null,t};Ae.prototype.enableOnly=function(e,n){Array.isArray(e)||(e=[e]),this.__rules__.forEach(function(t){t.enabled=!1}),this.enable(e,n)};Ae.prototype.disable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(r){const u=this.__find__(r);if(u<0){if(n)return;throw new Error("Rules manager: invalid rule name "+r)}this.__rules__[u].enabled=!1,t.push(r)},this),this.__cache__=null,t};Ae.prototype.getRules=function(e){return this.__cache__===null&&this.__compile__(),this.__cache__[e]||[]};function Ze(e,n,t){this.type=e,this.tag=n,this.attrs=null,this.map=null,this.nesting=t,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.meta=null,this.block=!1,this.hidden=!1}Ze.prototype.attrIndex=function(n){if(!this.attrs)return-1;const t=this.attrs;for(let r=0,u=t.length;r<u;r++)if(t[r][0]===n)return r;return-1};Ze.prototype.attrPush=function(n){this.attrs?this.attrs.push(n):this.attrs=[n]};Ze.prototype.attrSet=function(n,t){const r=this.attrIndex(n),u=[n,t];r<0?this.attrPush(u):this.attrs[r]=u};Ze.prototype.attrGet=function(n){const t=this.attrIndex(n);let r=null;return t>=0&&(r=this.attrs[t][1]),r};Ze.prototype.attrJoin=function(n,t){const r=this.attrIndex(n);r<0?this.attrPush([n,t]):this.attrs[r][1]=this.attrs[r][1]+" "+t};function hh(e,n,t){this.src=e,this.env=t,this.tokens=[],this.inlineMode=!1,this.md=n}hh.prototype.Token=Ze;const Iv=/\r\n?|\n/g,Pv=/\0/g;function Nv(e){let n;n=e.src.replace(Iv,`
`),n=n.replace(Pv,"�"),e.src=n}function Rv(e){let n;e.inlineMode?(n=new e.Token("inline","",0),n.content=e.src,n.map=[0,1],n.children=[],e.tokens.push(n)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function Lv(e){const n=e.tokens;for(let t=0,r=n.length;t<r;t++){const u=n[t];u.type==="inline"&&e.md.inline.parse(u.content,e.md,e.env,u.children)}}function jv(e){return/^<a[>\s]/i.test(e)}function Ov(e){return/^<\/a\s*>/i.test(e)}function Mv(e){const n=e.tokens;if(e.md.options.linkify)for(let t=0,r=n.length;t<r;t++){if(n[t].type!=="inline"||!e.md.linkify.pretest(n[t].content))continue;let u=n[t].children,i=0;for(let o=u.length-1;o>=0;o--){const a=u[o];if(a.type==="link_close"){for(o--;u[o].level!==a.level&&u[o].type!=="link_open";)o--;continue}if(a.type==="html_inline"&&(jv(a.content)&&i>0&&i--,Ov(a.content)&&i++),!(i>0)&&a.type==="text"&&e.md.linkify.test(a.content)){const l=a.content;let s=e.md.linkify.match(l);const c=[];let d=a.level,f=0;s.length>0&&s[0].index===0&&o>0&&u[o-1].type==="text_special"&&(s=s.slice(1));for(let m=0;m<s.length;m++){const p=s[m].url,b=e.md.normalizeLink(p);if(!e.md.validateLink(b))continue;let v=s[m].text;s[m].schema?s[m].schema==="mailto:"&&!/^mailto:/i.test(v)?v=e.md.normalizeLinkText("mailto:"+v).replace(/^mailto:/,""):v=e.md.normalizeLinkText(v):v=e.md.normalizeLinkText("http://"+v).replace(/^http:\/\//,"");const y=s[m].index;if(y>f){const _=new e.Token("text","",0);_.content=l.slice(f,y),_.level=d,c.push(_)}const h=new e.Token("link_open","a",1);h.attrs=[["href",b]],h.level=d++,h.markup="linkify",h.info="auto",c.push(h);const g=new e.Token("text","",0);g.content=v,g.level=d,c.push(g);const k=new e.Token("link_close","a",-1);k.level=--d,k.markup="linkify",k.info="auto",c.push(k),f=s[m].lastIndex}if(f<l.length){const m=new e.Token("text","",0);m.content=l.slice(f),m.level=d,c.push(m)}n[t].children=u=fh(u,o,c)}}}}const mh=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,Bv=/\((c|tm|r)\)/i,zv=/\((c|tm|r)\)/ig,Hv={c:"©",r:"®",tm:"™"};function $v(e,n){return Hv[n.toLowerCase()]}function Uv(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&(r.content=r.content.replace(zv,$v)),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function qv(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&mh.test(r.content)&&(r.content=r.content.replace(/\+-/g,"±").replace(/\.{2,}/g,"…").replace(/([?!])…/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---(?=[^-]|$)/mg,"$1—").replace(/(^|\s)--(?=\s|$)/mg,"$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg,"$1–")),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function Wv(e){let n;if(e.md.options.typographer)for(n=e.tokens.length-1;n>=0;n--)e.tokens[n].type==="inline"&&(Bv.test(e.tokens[n].content)&&Uv(e.tokens[n].children),mh.test(e.tokens[n].content)&&qv(e.tokens[n].children))}const Gv=/['"]/,gd=/['"]/g,yd="’";function ei(e,n,t){return e.slice(0,n)+t+e.slice(n+1)}function Vv(e,n){let t;const r=[];for(let u=0;u<e.length;u++){const i=e[u],o=e[u].level;for(t=r.length-1;t>=0&&!(r[t].level<=o);t--);if(r.length=t+1,i.type!=="text")continue;let a=i.content,l=0,s=a.length;e:for(;l<s;){gd.lastIndex=l;const c=gd.exec(a);if(!c)break;let d=!0,f=!0;l=c.index+1;const m=c[0]==="'";let p=32;if(c.index-1>=0)p=a.charCodeAt(c.index-1);else for(t=u-1;t>=0&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t--)if(e[t].content){p=e[t].content.charCodeAt(e[t].content.length-1);break}let b=32;if(l<s)b=a.charCodeAt(l);else for(t=u+1;t<e.length&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t++)if(e[t].content){b=e[t].content.charCodeAt(0);break}const v=pu(p)||fu(String.fromCharCode(p)),y=pu(b)||fu(String.fromCharCode(b)),h=du(p),g=du(b);if(g?d=!1:y&&(h||v||(d=!1)),h?f=!1:v&&(g||y||(f=!1)),b===34&&c[0]==='"'&&p>=48&&p<=57&&(f=d=!1),d&&f&&(d=v,f=y),!d&&!f){m&&(i.content=ei(i.content,c.index,yd));continue}if(f)for(t=r.length-1;t>=0;t--){let k=r[t];if(r[t].level<o)break;if(k.single===m&&r[t].level===o){k=r[t];let _,S;m?(_=n.md.options.quotes[2],S=n.md.options.quotes[3]):(_=n.md.options.quotes[0],S=n.md.options.quotes[1]),i.content=ei(i.content,c.index,S),e[k.token].content=ei(e[k.token].content,k.pos,_),l+=S.length-1,k.token===u&&(l+=_.length-1),a=i.content,s=a.length,r.length=t;continue e}}d?r.push({token:u,pos:c.index,single:m,level:o}):f&&m&&(i.content=ei(i.content,c.index,yd))}}}function Qv(e){if(e.md.options.typographer)for(let n=e.tokens.length-1;n>=0;n--)e.tokens[n].type!=="inline"||!Gv.test(e.tokens[n].content)||Vv(e.tokens[n].children,e)}function Yv(e){let n,t;const r=e.tokens,u=r.length;for(let i=0;i<u;i++){if(r[i].type!=="inline")continue;const o=r[i].children,a=o.length;for(n=0;n<a;n++)o[n].type==="text_special"&&(o[n].type="text");for(n=t=0;n<a;n++)o[n].type==="text"&&n+1<a&&o[n+1].type==="text"?o[n+1].content=o[n].content+o[n+1].content:(n!==t&&(o[t]=o[n]),t++);n!==t&&(o.length=t)}}const ua=[["normalize",Nv],["block",Rv],["inline",Lv],["linkify",Mv],["replacements",Wv],["smartquotes",Qv],["text_join",Yv]];function Cs(){this.ruler=new Ae;for(let e=0;e<ua.length;e++)this.ruler.push(ua[e][0],ua[e][1])}Cs.prototype.process=function(e){const n=this.ruler.getRules("");for(let t=0,r=n.length;t<r;t++)n[t](e)};Cs.prototype.State=hh;function gn(e,n,t,r){this.src=e,this.md=n,this.env=t,this.tokens=r,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType="root",this.level=0;const u=this.src;for(let i=0,o=0,a=0,l=0,s=u.length,c=!1;o<s;o++){const d=u.charCodeAt(o);if(!c)if(B(d)){a++,d===9?l+=4-l%4:l++;continue}else c=!0;(d===10||o===s-1)&&(d!==10&&o++,this.bMarks.push(i),this.eMarks.push(o),this.tShift.push(a),this.sCount.push(l),this.bsCount.push(0),c=!1,a=0,l=0,i=o+1)}this.bMarks.push(u.length),this.eMarks.push(u.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}gn.prototype.push=function(e,n,t){const r=new Ze(e,n,t);return r.block=!0,t<0&&this.level--,r.level=this.level,t>0&&this.level++,this.tokens.push(r),r};gn.prototype.isEmpty=function(n){return this.bMarks[n]+this.tShift[n]>=this.eMarks[n]};gn.prototype.skipEmptyLines=function(n){for(let t=this.lineMax;n<t&&!(this.bMarks[n]+this.tShift[n]<this.eMarks[n]);n++);return n};gn.prototype.skipSpaces=function(n){for(let t=this.src.length;n<t;n++){const r=this.src.charCodeAt(n);if(!B(r))break}return n};gn.prototype.skipSpacesBack=function(n,t){if(n<=t)return n;for(;n>t;)if(!B(this.src.charCodeAt(--n)))return n+1;return n};gn.prototype.skipChars=function(n,t){for(let r=this.src.length;n<r&&this.src.charCodeAt(n)===t;n++);return n};gn.prototype.skipCharsBack=function(n,t,r){if(n<=r)return n;for(;n>r;)if(t!==this.src.charCodeAt(--n))return n+1;return n};gn.prototype.getLines=function(n,t,r,u){if(n>=t)return"";const i=new Array(t-n);for(let o=0,a=n;a<t;a++,o++){let l=0;const s=this.bMarks[a];let c=s,d;for(a+1<t||u?d=this.eMarks[a]+1:d=this.eMarks[a];c<d&&l<r;){const f=this.src.charCodeAt(c);if(B(f))f===9?l+=4-(l+this.bsCount[a])%4:l++;else if(c-s<this.tShift[a])l++;else break;c++}l>r?i[o]=new Array(l-r+1).join(" ")+this.src.slice(c,d):i[o]=this.src.slice(c,d)}return i.join("")};gn.prototype.Token=Ze;const Kv=65536;function ia(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];return e.src.slice(t,r)}function xd(e){const n=[],t=e.length;let r=0,u=e.charCodeAt(r),i=!1,o=0,a="";for(;r<t;)u===124&&(i?(a+=e.substring(o,r-1),o=r):(n.push(a+e.substring(o,r)),a="",o=r+1)),i=u===92,r++,u=e.charCodeAt(r);return n.push(a+e.substring(o)),n}function Jv(e,n,t,r){if(n+2>t)return!1;let u=n+1;if(e.sCount[u]<e.blkIndent||e.sCount[u]-e.blkIndent>=4)return!1;let i=e.bMarks[u]+e.tShift[u];if(i>=e.eMarks[u])return!1;const o=e.src.charCodeAt(i++);if(o!==124&&o!==45&&o!==58||i>=e.eMarks[u])return!1;const a=e.src.charCodeAt(i++);if(a!==124&&a!==45&&a!==58&&!B(a)||o===45&&B(a))return!1;for(;i<e.eMarks[u];){const k=e.src.charCodeAt(i);if(k!==124&&k!==45&&k!==58&&!B(k))return!1;i++}let l=ia(e,n+1),s=l.split("|");const c=[];for(let k=0;k<s.length;k++){const _=s[k].trim();if(!_){if(k===0||k===s.length-1)continue;return!1}if(!/^:?-+:?$/.test(_))return!1;_.charCodeAt(_.length-1)===58?c.push(_.charCodeAt(0)===58?"center":"right"):_.charCodeAt(0)===58?c.push("left"):c.push("")}if(l=ia(e,n).trim(),l.indexOf("|")===-1||e.sCount[n]-e.blkIndent>=4)return!1;s=xd(l),s.length&&s[0]===""&&s.shift(),s.length&&s[s.length-1]===""&&s.pop();const d=s.length;if(d===0||d!==c.length)return!1;if(r)return!0;const f=e.parentType;e.parentType="table";const m=e.md.block.ruler.getRules("blockquote"),p=e.push("table_open","table",1),b=[n,0];p.map=b;const v=e.push("thead_open","thead",1);v.map=[n,n+1];const y=e.push("tr_open","tr",1);y.map=[n,n+1];for(let k=0;k<s.length;k++){const _=e.push("th_open","th",1);c[k]&&(_.attrs=[["style","text-align:"+c[k]]]);const S=e.push("inline","",0);S.content=s[k].trim(),S.children=[],e.push("th_close","th",-1)}e.push("tr_close","tr",-1),e.push("thead_close","thead",-1);let h,g=0;for(u=n+2;u<t&&!(e.sCount[u]<e.blkIndent);u++){let k=!1;for(let S=0,E=m.length;S<E;S++)if(m[S](e,u,t,!0)){k=!0;break}if(k||(l=ia(e,u).trim(),!l)||e.sCount[u]-e.blkIndent>=4||(s=xd(l),s.length&&s[0]===""&&s.shift(),s.length&&s[s.length-1]===""&&s.pop(),g+=d-s.length,g>Kv))break;if(u===n+2){const S=e.push("tbody_open","tbody",1);S.map=h=[n+2,0]}const _=e.push("tr_open","tr",1);_.map=[u,u+1];for(let S=0;S<d;S++){const E=e.push("td_open","td",1);c[S]&&(E.attrs=[["style","text-align:"+c[S]]]);const A=e.push("inline","",0);A.content=s[S]?s[S].trim():"",A.children=[],e.push("td_close","td",-1)}e.push("tr_close","tr",-1)}return h&&(e.push("tbody_close","tbody",-1),h[1]=u),e.push("table_close","table",-1),b[1]=u,e.parentType=f,e.line=u,!0}function Zv(e,n,t){if(e.sCount[n]-e.blkIndent<4)return!1;let r=n+1,u=r;for(;r<t;){if(e.isEmpty(r)){r++;continue}if(e.sCount[r]-e.blkIndent>=4){r++,u=r;continue}break}e.line=u;const i=e.push("code_block","code",0);return i.content=e.getLines(n,u,4+e.blkIndent,!1)+`
`,i.map=[n,e.line],!0}function Xv(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||u+3>i)return!1;const o=e.src.charCodeAt(u);if(o!==126&&o!==96)return!1;let a=u;u=e.skipChars(u,o);let l=u-a;if(l<3)return!1;const s=e.src.slice(a,u),c=e.src.slice(u,i);if(o===96&&c.indexOf(String.fromCharCode(o))>=0)return!1;if(r)return!0;let d=n,f=!1;for(;d++,!(d>=t||(u=a=e.bMarks[d]+e.tShift[d],i=e.eMarks[d],u<i&&e.sCount[d]<e.blkIndent));)if(e.src.charCodeAt(u)===o&&!(e.sCount[d]-e.blkIndent>=4)&&(u=e.skipChars(u,o),!(u-a<l)&&(u=e.skipSpaces(u),!(u<i)))){f=!0;break}l=e.sCount[n],e.line=d+(f?1:0);const m=e.push("fence","code",0);return m.info=c,m.content=e.getLines(n+1,d,l,!0),m.markup=s,m.map=[n,e.line],!0}function ek(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];const o=e.lineMax;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(u)!==62)return!1;if(r)return!0;const a=[],l=[],s=[],c=[],d=e.md.block.ruler.getRules("blockquote"),f=e.parentType;e.parentType="blockquote";let m=!1,p;for(p=n;p<t;p++){const g=e.sCount[p]<e.blkIndent;if(u=e.bMarks[p]+e.tShift[p],i=e.eMarks[p],u>=i)break;if(e.src.charCodeAt(u++)===62&&!g){let _=e.sCount[p]+1,S,E;e.src.charCodeAt(u)===32?(u++,_++,E=!1,S=!0):e.src.charCodeAt(u)===9?(S=!0,(e.bsCount[p]+_)%4===3?(u++,_++,E=!1):E=!0):S=!1;let A=_;for(a.push(e.bMarks[p]),e.bMarks[p]=u;u<i;){const P=e.src.charCodeAt(u);if(B(P))P===9?A+=4-(A+e.bsCount[p]+(E?1:0))%4:A++;else break;u++}m=u>=i,l.push(e.bsCount[p]),e.bsCount[p]=e.sCount[p]+1+(S?1:0),s.push(e.sCount[p]),e.sCount[p]=A-_,c.push(e.tShift[p]),e.tShift[p]=u-e.bMarks[p];continue}if(m)break;let k=!1;for(let _=0,S=d.length;_<S;_++)if(d[_](e,p,t,!0)){k=!0;break}if(k){e.lineMax=p,e.blkIndent!==0&&(a.push(e.bMarks[p]),l.push(e.bsCount[p]),c.push(e.tShift[p]),s.push(e.sCount[p]),e.sCount[p]-=e.blkIndent);break}a.push(e.bMarks[p]),l.push(e.bsCount[p]),c.push(e.tShift[p]),s.push(e.sCount[p]),e.sCount[p]=-1}const b=e.blkIndent;e.blkIndent=0;const v=e.push("blockquote_open","blockquote",1);v.markup=">";const y=[n,0];v.map=y,e.md.block.tokenize(e,n,p);const h=e.push("blockquote_close","blockquote",-1);h.markup=">",e.lineMax=o,e.parentType=f,y[1]=e.line;for(let g=0;g<c.length;g++)e.bMarks[g+n]=a[g],e.tShift[g+n]=c[g],e.sCount[g+n]=s[g],e.bsCount[g+n]=l[g];return e.blkIndent=b,!0}function nk(e,n,t,r){const u=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let i=e.bMarks[n]+e.tShift[n];const o=e.src.charCodeAt(i++);if(o!==42&&o!==45&&o!==95)return!1;let a=1;for(;i<u;){const s=e.src.charCodeAt(i++);if(s!==o&&!B(s))return!1;s===o&&a++}if(a<3)return!1;if(r)return!0;e.line=n+1;const l=e.push("hr","hr",0);return l.map=[n,e.line],l.markup=Array(a+1).join(String.fromCharCode(o)),!0}function bd(e,n){const t=e.eMarks[n];let r=e.bMarks[n]+e.tShift[n];const u=e.src.charCodeAt(r++);if(u!==42&&u!==45&&u!==43)return-1;if(r<t){const i=e.src.charCodeAt(r);if(!B(i))return-1}return r}function vd(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];let u=t;if(u+1>=r)return-1;let i=e.src.charCodeAt(u++);if(i<48||i>57)return-1;for(;;){if(u>=r)return-1;if(i=e.src.charCodeAt(u++),i>=48&&i<=57){if(u-t>=10)return-1;continue}if(i===41||i===46)break;return-1}return u<r&&(i=e.src.charCodeAt(u),!B(i))?-1:u}function tk(e,n){const t=e.level+2;for(let r=n+2,u=e.tokens.length-2;r<u;r++)e.tokens[r].level===t&&e.tokens[r].type==="paragraph_open"&&(e.tokens[r+2].hidden=!0,e.tokens[r].hidden=!0,r+=2)}function rk(e,n,t,r){let u,i,o,a,l=n,s=!0;if(e.sCount[l]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[l]-e.listIndent>=4&&e.sCount[l]<e.blkIndent)return!1;let c=!1;r&&e.parentType==="paragraph"&&e.sCount[l]>=e.blkIndent&&(c=!0);let d,f,m;if((m=vd(e,l))>=0){if(d=!0,o=e.bMarks[l]+e.tShift[l],f=Number(e.src.slice(o,m-1)),c&&f!==1)return!1}else if((m=bd(e,l))>=0)d=!1;else return!1;if(c&&e.skipSpaces(m)>=e.eMarks[l])return!1;if(r)return!0;const p=e.src.charCodeAt(m-1),b=e.tokens.length;d?(a=e.push("ordered_list_open","ol",1),f!==1&&(a.attrs=[["start",f]])):a=e.push("bullet_list_open","ul",1);const v=[l,0];a.map=v,a.markup=String.fromCharCode(p);let y=!1;const h=e.md.block.ruler.getRules("list"),g=e.parentType;for(e.parentType="list";l<t;){i=m,u=e.eMarks[l];const k=e.sCount[l]+m-(e.bMarks[l]+e.tShift[l]);let _=k;for(;i<u;){const Tn=e.src.charCodeAt(i);if(Tn===9)_+=4-(_+e.bsCount[l])%4;else if(Tn===32)_++;else break;i++}const S=i;let E;S>=u?E=1:E=_-k,E>4&&(E=1);const A=k+E;a=e.push("list_item_open","li",1),a.markup=String.fromCharCode(p);const P=[l,0];a.map=P,d&&(a.info=e.src.slice(o,m-1));const I=e.tight,ne=e.tShift[l],it=e.sCount[l],ot=e.listIndent;if(e.listIndent=e.blkIndent,e.blkIndent=A,e.tight=!0,e.tShift[l]=S-e.bMarks[l],e.sCount[l]=_,S>=u&&e.isEmpty(l+1)?e.line=Math.min(e.line+2,t):e.md.block.tokenize(e,l,t,!0),(!e.tight||y)&&(s=!1),y=e.line-l>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=ot,e.tShift[l]=ne,e.sCount[l]=it,e.tight=I,a=e.push("list_item_close","li",-1),a.markup=String.fromCharCode(p),l=e.line,P[1]=l,l>=t||e.sCount[l]<e.blkIndent||e.sCount[l]-e.blkIndent>=4)break;let xr=!1;for(let Tn=0,br=h.length;Tn<br;Tn++)if(h[Tn](e,l,t,!0)){xr=!0;break}if(xr)break;if(d){if(m=vd(e,l),m<0)break;o=e.bMarks[l]+e.tShift[l]}else if(m=bd(e,l),m<0)break;if(p!==e.src.charCodeAt(m-1))break}return d?a=e.push("ordered_list_close","ol",-1):a=e.push("bullet_list_close","ul",-1),a.markup=String.fromCharCode(p),v[1]=l,e.line=l,e.parentType=g,s&&tk(e,b),!0}function uk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n],o=n+1;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(u)!==91)return!1;function a(h){const g=e.lineMax;if(h>=g||e.isEmpty(h))return null;let k=!1;if(e.sCount[h]-e.blkIndent>3&&(k=!0),e.sCount[h]<0&&(k=!0),!k){const E=e.md.block.ruler.getRules("reference"),A=e.parentType;e.parentType="reference";let P=!1;for(let I=0,ne=E.length;I<ne;I++)if(E[I](e,h,g,!0)){P=!0;break}if(e.parentType=A,P)return null}const _=e.bMarks[h]+e.tShift[h],S=e.eMarks[h];return e.src.slice(_,S+1)}let l=e.src.slice(u,i+1);i=l.length;let s=-1;for(u=1;u<i;u++){const h=l.charCodeAt(u);if(h===91)return!1;if(h===93){s=u;break}else if(h===10){const g=a(o);g!==null&&(l+=g,i=l.length,o++)}else if(h===92&&(u++,u<i&&l.charCodeAt(u)===10)){const g=a(o);g!==null&&(l+=g,i=l.length,o++)}}if(s<0||l.charCodeAt(s+1)!==58)return!1;for(u=s+2;u<i;u++){const h=l.charCodeAt(u);if(h===10){const g=a(o);g!==null&&(l+=g,i=l.length,o++)}else if(!B(h))break}const c=e.md.helpers.parseLinkDestination(l,u,i);if(!c.ok)return!1;const d=e.md.normalizeLink(c.str);if(!e.md.validateLink(d))return!1;u=c.pos;const f=u,m=o,p=u;for(;u<i;u++){const h=l.charCodeAt(u);if(h===10){const g=a(o);g!==null&&(l+=g,i=l.length,o++)}else if(!B(h))break}let b=e.md.helpers.parseLinkTitle(l,u,i);for(;b.can_continue;){const h=a(o);if(h===null)break;l+=h,u=i,i=l.length,o++,b=e.md.helpers.parseLinkTitle(l,u,i,b)}let v;for(u<i&&p!==u&&b.ok?(v=b.str,u=b.pos):(v="",u=f,o=m);u<i;){const h=l.charCodeAt(u);if(!B(h))break;u++}if(u<i&&l.charCodeAt(u)!==10&&v)for(v="",u=f,o=m;u<i;){const h=l.charCodeAt(u);if(!B(h))break;u++}if(u<i&&l.charCodeAt(u)!==10)return!1;const y=wo(l.slice(1,s));return y?(r||(typeof e.env.references>"u"&&(e.env.references={}),typeof e.env.references[y]>"u"&&(e.env.references[y]={title:v,href:d}),e.line=o),!0):!1}const ik=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],ok="[a-zA-Z_:][a-zA-Z0-9:._-]*",ak="[^\"'=<>`\\x00-\\x20]+",lk="'[^']*'",sk='"[^"]*"',ck="(?:"+ak+"|"+lk+"|"+sk+")",dk="(?:\\s+"+ok+"(?:\\s*=\\s*"+ck+")?)",gh="<[A-Za-z][A-Za-z0-9\\-]*"+dk+"*\\s*\\/?>",yh="<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",fk="<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->",pk="<[?][\\s\\S]*?[?]>",hk="<![A-Za-z][^>]*>",mk="<!\\[CDATA\\[[\\s\\S]*?\\]\\]>",gk=new RegExp("^(?:"+gh+"|"+yh+"|"+fk+"|"+pk+"|"+hk+"|"+mk+")"),yk=new RegExp("^(?:"+gh+"|"+yh+")"),Ft=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp("^</?("+ik.join("|")+")(?=(\\s|/?>|$))","i"),/^$/,!0],[new RegExp(yk.source+"\\s*$"),/^$/,!1]];function xk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(u)!==60)return!1;let o=e.src.slice(u,i),a=0;for(;a<Ft.length&&!Ft[a][0].test(o);a++);if(a===Ft.length)return!1;if(r)return Ft[a][2];let l=n+1;if(!Ft[a][1].test(o)){for(;l<t&&!(e.sCount[l]<e.blkIndent);l++)if(u=e.bMarks[l]+e.tShift[l],i=e.eMarks[l],o=e.src.slice(u,i),Ft[a][1].test(o)){o.length!==0&&l++;break}}e.line=l;const s=e.push("html_block","",0);return s.map=[n,l],s.content=e.getLines(n,l,e.blkIndent,!0),!0}function bk(e,n,t,r){let u=e.bMarks[n]+e.tShift[n],i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let o=e.src.charCodeAt(u);if(o!==35||u>=i)return!1;let a=1;for(o=e.src.charCodeAt(++u);o===35&&u<i&&a<=6;)a++,o=e.src.charCodeAt(++u);if(a>6||u<i&&!B(o))return!1;if(r)return!0;i=e.skipSpacesBack(i,u);const l=e.skipCharsBack(i,35,u);l>u&&B(e.src.charCodeAt(l-1))&&(i=l),e.line=n+1;const s=e.push("heading_open","h"+String(a),1);s.markup="########".slice(0,a),s.map=[n,e.line];const c=e.push("inline","",0);c.content=e.src.slice(u,i).trim(),c.map=[n,e.line],c.children=[];const d=e.push("heading_close","h"+String(a),-1);return d.markup="########".slice(0,a),!0}function vk(e,n,t){const r=e.md.block.ruler.getRules("paragraph");if(e.sCount[n]-e.blkIndent>=4)return!1;const u=e.parentType;e.parentType="paragraph";let i=0,o,a=n+1;for(;a<t&&!e.isEmpty(a);a++){if(e.sCount[a]-e.blkIndent>3)continue;if(e.sCount[a]>=e.blkIndent){let m=e.bMarks[a]+e.tShift[a];const p=e.eMarks[a];if(m<p&&(o=e.src.charCodeAt(m),(o===45||o===61)&&(m=e.skipChars(m,o),m=e.skipSpaces(m),m>=p))){i=o===61?1:2;break}}if(e.sCount[a]<0)continue;let f=!1;for(let m=0,p=r.length;m<p;m++)if(r[m](e,a,t,!0)){f=!0;break}if(f)break}if(!i)return!1;const l=e.getLines(n,a,e.blkIndent,!1).trim();e.line=a+1;const s=e.push("heading_open","h"+String(i),1);s.markup=String.fromCharCode(o),s.map=[n,e.line];const c=e.push("inline","",0);c.content=l,c.map=[n,e.line-1],c.children=[];const d=e.push("heading_close","h"+String(i),-1);return d.markup=String.fromCharCode(o),e.parentType=u,!0}function kk(e,n,t){const r=e.md.block.ruler.getRules("paragraph"),u=e.parentType;let i=n+1;for(e.parentType="paragraph";i<t&&!e.isEmpty(i);i++){if(e.sCount[i]-e.blkIndent>3||e.sCount[i]<0)continue;let s=!1;for(let c=0,d=r.length;c<d;c++)if(r[c](e,i,t,!0)){s=!0;break}if(s)break}const o=e.getLines(n,i,e.blkIndent,!1).trim();e.line=i;const a=e.push("paragraph_open","p",1);a.map=[n,e.line];const l=e.push("inline","",0);return l.content=o,l.map=[n,e.line],l.children=[],e.push("paragraph_close","p",-1),e.parentType=u,!0}const ni=[["table",Jv,["paragraph","reference"]],["code",Zv],["fence",Xv,["paragraph","reference","blockquote","list"]],["blockquote",ek,["paragraph","reference","blockquote","list"]],["hr",nk,["paragraph","reference","blockquote","list"]],["list",rk,["paragraph","reference","blockquote"]],["reference",uk],["html_block",xk,["paragraph","reference","blockquote"]],["heading",bk,["paragraph","reference","blockquote"]],["lheading",vk],["paragraph",kk]];function _o(){this.ruler=new Ae;for(let e=0;e<ni.length;e++)this.ruler.push(ni[e][0],ni[e][1],{alt:(ni[e][2]||[]).slice()})}_o.prototype.tokenize=function(e,n,t){const r=this.ruler.getRules(""),u=r.length,i=e.md.options.maxNesting;let o=n,a=!1;for(;o<t&&(e.line=o=e.skipEmptyLines(o),!(o>=t||e.sCount[o]<e.blkIndent));){if(e.level>=i){e.line=t;break}const l=e.line;let s=!1;for(let c=0;c<u;c++)if(s=r[c](e,o,t,!1),s){if(l>=e.line)throw new Error("block rule didn't increment state.line");break}if(!s)throw new Error("none of the block rules matched");e.tight=!a,e.isEmpty(e.line-1)&&(a=!0),o=e.line,o<t&&e.isEmpty(o)&&(a=!0,o++,e.line=o)}};_o.prototype.parse=function(e,n,t,r){if(!e)return;const u=new this.State(e,n,t,r);this.tokenize(u,u.line,u.lineMax)};_o.prototype.State=gn;function Tu(e,n,t,r){this.src=e,this.env=t,this.md=n,this.tokens=r,this.tokens_meta=Array(r.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending="",this.pendingLevel=0,this.cache={},this.delimiters=[],this._prev_delimiters=[],this.backticks={},this.backticksScanned=!1,this.linkLevel=0}Tu.prototype.pushPending=function(){const e=new Ze("text","",0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending="",e};Tu.prototype.push=function(e,n,t){this.pending&&this.pushPending();const r=new Ze(e,n,t);let u=null;return t<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),r.level=this.level,t>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],u={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(r),this.tokens_meta.push(u),r};Tu.prototype.scanDelims=function(e,n){const t=this.posMax,r=this.src.charCodeAt(e),u=e>0?this.src.charCodeAt(e-1):32;let i=e;for(;i<t&&this.src.charCodeAt(i)===r;)i++;const o=i-e,a=i<t?this.src.charCodeAt(i):32,l=pu(u)||fu(String.fromCharCode(u)),s=pu(a)||fu(String.fromCharCode(a)),c=du(u),d=du(a),f=!d&&(!s||c||l),m=!c&&(!l||d||s);return{can_open:f&&(n||!m||l),can_close:m&&(n||!f||s),length:o}};Tu.prototype.Token=Ze;function wk(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function _k(e,n){let t=e.pos;for(;t<e.posMax&&!wk(e.src.charCodeAt(t));)t++;return t===e.pos?!1:(n||(e.pending+=e.src.slice(e.pos,t)),e.pos=t,!0)}const Sk=/(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;function Ck(e,n){if(!e.md.options.linkify||e.linkLevel>0)return!1;const t=e.pos,r=e.posMax;if(t+3>r||e.src.charCodeAt(t)!==58||e.src.charCodeAt(t+1)!==47||e.src.charCodeAt(t+2)!==47)return!1;const u=e.pending.match(Sk);if(!u)return!1;const i=u[1],o=e.md.linkify.matchAtStart(e.src.slice(t-i.length));if(!o)return!1;let a=o.url;if(a.length<=i.length)return!1;a=a.replace(/\*+$/,"");const l=e.md.normalizeLink(a);if(!e.md.validateLink(l))return!1;if(!n){e.pending=e.pending.slice(0,-i.length);const s=e.push("link_open","a",1);s.attrs=[["href",l]],s.markup="linkify",s.info="auto";const c=e.push("text","",0);c.content=e.md.normalizeLinkText(a);const d=e.push("link_close","a",-1);d.markup="linkify",d.info="auto"}return e.pos+=a.length-i.length,!0}function Ek(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==10)return!1;const r=e.pending.length-1,u=e.posMax;if(!n)if(r>=0&&e.pending.charCodeAt(r)===32)if(r>=1&&e.pending.charCodeAt(r-1)===32){let i=r-1;for(;i>=1&&e.pending.charCodeAt(i-1)===32;)i--;e.pending=e.pending.slice(0,i),e.push("hardbreak","br",0)}else e.pending=e.pending.slice(0,-1),e.push("softbreak","br",0);else e.push("softbreak","br",0);for(t++;t<u&&B(e.src.charCodeAt(t));)t++;return e.pos=t,!0}const Es=[];for(let e=0;e<256;e++)Es.push(0);"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e){Es[e.charCodeAt(0)]=1});function Ak(e,n){let t=e.pos;const r=e.posMax;if(e.src.charCodeAt(t)!==92||(t++,t>=r))return!1;let u=e.src.charCodeAt(t);if(u===10){for(n||e.push("hardbreak","br",0),t++;t<r&&(u=e.src.charCodeAt(t),!!B(u));)t++;return e.pos=t,!0}let i=e.src[t];if(u>=55296&&u<=56319&&t+1<r){const a=e.src.charCodeAt(t+1);a>=56320&&a<=57343&&(i+=e.src[t+1],t++)}const o="\\"+i;if(!n){const a=e.push("text_special","",0);u<256&&Es[u]!==0?a.content=i:a.content=o,a.markup=o,a.info="escape"}return e.pos=t+1,!0}function Dk(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==96)return!1;const u=t;t++;const i=e.posMax;for(;t<i&&e.src.charCodeAt(t)===96;)t++;const o=e.src.slice(u,t),a=o.length;if(e.backticksScanned&&(e.backticks[a]||0)<=u)return n||(e.pending+=o),e.pos+=a,!0;let l=t,s;for(;(s=e.src.indexOf("`",l))!==-1;){for(l=s+1;l<i&&e.src.charCodeAt(l)===96;)l++;const c=l-s;if(c===a){if(!n){const d=e.push("code_inline","code",0);d.markup=o,d.content=e.src.slice(t,s).replace(/\n/g," ").replace(/^ (.+) $/,"$1")}return e.pos=l,!0}e.backticks[c]=s}return e.backticksScanned=!0,n||(e.pending+=o),e.pos+=a,!0}function Fk(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==126)return!1;const u=e.scanDelims(e.pos,!0);let i=u.length;const o=String.fromCharCode(r);if(i<2)return!1;let a;i%2&&(a=e.push("text","",0),a.content=o,i--);for(let l=0;l<i;l+=2)a=e.push("text","",0),a.content=o+o,e.delimiters.push({marker:r,length:0,token:e.tokens.length-1,end:-1,open:u.can_open,close:u.can_close});return e.pos+=u.length,!0}function kd(e,n){let t;const r=[],u=n.length;for(let i=0;i<u;i++){const o=n[i];if(o.marker!==126||o.end===-1)continue;const a=n[o.end];t=e.tokens[o.token],t.type="s_open",t.tag="s",t.nesting=1,t.markup="~~",t.content="",t=e.tokens[a.token],t.type="s_close",t.tag="s",t.nesting=-1,t.markup="~~",t.content="",e.tokens[a.token-1].type==="text"&&e.tokens[a.token-1].content==="~"&&r.push(a.token-1)}for(;r.length;){const i=r.pop();let o=i+1;for(;o<e.tokens.length&&e.tokens[o].type==="s_close";)o++;o--,i!==o&&(t=e.tokens[o],e.tokens[o]=e.tokens[i],e.tokens[i]=t)}}function Tk(e){const n=e.tokens_meta,t=e.tokens_meta.length;kd(e,e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&kd(e,n[r].delimiters)}const xh={tokenize:Fk,postProcess:Tk};function Ik(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==95&&r!==42)return!1;const u=e.scanDelims(e.pos,r===42);for(let i=0;i<u.length;i++){const o=e.push("text","",0);o.content=String.fromCharCode(r),e.delimiters.push({marker:r,length:u.length,token:e.tokens.length-1,end:-1,open:u.can_open,close:u.can_close})}return e.pos+=u.length,!0}function wd(e,n){const t=n.length;for(let r=t-1;r>=0;r--){const u=n[r];if(u.marker!==95&&u.marker!==42||u.end===-1)continue;const i=n[u.end],o=r>0&&n[r-1].end===u.end+1&&n[r-1].marker===u.marker&&n[r-1].token===u.token-1&&n[u.end+1].token===i.token+1,a=String.fromCharCode(u.marker),l=e.tokens[u.token];l.type=o?"strong_open":"em_open",l.tag=o?"strong":"em",l.nesting=1,l.markup=o?a+a:a,l.content="";const s=e.tokens[i.token];s.type=o?"strong_close":"em_close",s.tag=o?"strong":"em",s.nesting=-1,s.markup=o?a+a:a,s.content="",o&&(e.tokens[n[r-1].token].content="",e.tokens[n[u.end+1].token].content="",r--)}}function Pk(e){const n=e.tokens_meta,t=e.tokens_meta.length;wd(e,e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&wd(e,n[r].delimiters)}const bh={tokenize:Ik,postProcess:Pk};function Nk(e,n){let t,r,u,i,o="",a="",l=e.pos,s=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;const c=e.pos,d=e.posMax,f=e.pos+1,m=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(m<0)return!1;let p=m+1;if(p<d&&e.src.charCodeAt(p)===40){for(s=!1,p++;p<d&&(t=e.src.charCodeAt(p),!(!B(t)&&t!==10));p++);if(p>=d)return!1;if(l=p,u=e.md.helpers.parseLinkDestination(e.src,p,e.posMax),u.ok){for(o=e.md.normalizeLink(u.str),e.md.validateLink(o)?p=u.pos:o="",l=p;p<d&&(t=e.src.charCodeAt(p),!(!B(t)&&t!==10));p++);if(u=e.md.helpers.parseLinkTitle(e.src,p,e.posMax),p<d&&l!==p&&u.ok)for(a=u.str,p=u.pos;p<d&&(t=e.src.charCodeAt(p),!(!B(t)&&t!==10));p++);}(p>=d||e.src.charCodeAt(p)!==41)&&(s=!0),p++}if(s){if(typeof e.env.references>"u")return!1;if(p<d&&e.src.charCodeAt(p)===91?(l=p+1,p=e.md.helpers.parseLinkLabel(e,p),p>=0?r=e.src.slice(l,p++):p=m+1):p=m+1,r||(r=e.src.slice(f,m)),i=e.env.references[wo(r)],!i)return e.pos=c,!1;o=i.href,a=i.title}if(!n){e.pos=f,e.posMax=m;const b=e.push("link_open","a",1),v=[["href",o]];b.attrs=v,a&&v.push(["title",a]),e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push("link_close","a",-1)}return e.pos=p,e.posMax=d,!0}function Rk(e,n){let t,r,u,i,o,a,l,s,c="";const d=e.pos,f=e.posMax;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;const m=e.pos+2,p=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(p<0)return!1;if(i=p+1,i<f&&e.src.charCodeAt(i)===40){for(i++;i<f&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);if(i>=f)return!1;for(s=i,a=e.md.helpers.parseLinkDestination(e.src,i,e.posMax),a.ok&&(c=e.md.normalizeLink(a.str),e.md.validateLink(c)?i=a.pos:c=""),s=i;i<f&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);if(a=e.md.helpers.parseLinkTitle(e.src,i,e.posMax),i<f&&s!==i&&a.ok)for(l=a.str,i=a.pos;i<f&&(t=e.src.charCodeAt(i),!(!B(t)&&t!==10));i++);else l="";if(i>=f||e.src.charCodeAt(i)!==41)return e.pos=d,!1;i++}else{if(typeof e.env.references>"u")return!1;if(i<f&&e.src.charCodeAt(i)===91?(s=i+1,i=e.md.helpers.parseLinkLabel(e,i),i>=0?u=e.src.slice(s,i++):i=p+1):i=p+1,u||(u=e.src.slice(m,p)),o=e.env.references[wo(u)],!o)return e.pos=d,!1;c=o.href,l=o.title}if(!n){r=e.src.slice(m,p);const b=[];e.md.inline.parse(r,e.md,e.env,b);const v=e.push("image","img",0),y=[["src",c],["alt",""]];v.attrs=y,v.children=b,v.content=r,l&&y.push(["title",l])}return e.pos=i,e.posMax=f,!0}const Lk=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,jk=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;function Ok(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==60)return!1;const r=e.pos,u=e.posMax;for(;;){if(++t>=u)return!1;const o=e.src.charCodeAt(t);if(o===60)return!1;if(o===62)break}const i=e.src.slice(r+1,t);if(jk.test(i)){const o=e.md.normalizeLink(i);if(!e.md.validateLink(o))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",o]],a.markup="autolink",a.info="auto";const l=e.push("text","",0);l.content=e.md.normalizeLinkText(i);const s=e.push("link_close","a",-1);s.markup="autolink",s.info="auto"}return e.pos+=i.length+2,!0}if(Lk.test(i)){const o=e.md.normalizeLink("mailto:"+i);if(!e.md.validateLink(o))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",o]],a.markup="autolink",a.info="auto";const l=e.push("text","",0);l.content=e.md.normalizeLinkText(i);const s=e.push("link_close","a",-1);s.markup="autolink",s.info="auto"}return e.pos+=i.length+2,!0}return!1}function Mk(e){return/^<a[>\s]/i.test(e)}function Bk(e){return/^<\/a\s*>/i.test(e)}function zk(e){const n=e|32;return n>=97&&n<=122}function Hk(e,n){if(!e.md.options.html)return!1;const t=e.posMax,r=e.pos;if(e.src.charCodeAt(r)!==60||r+2>=t)return!1;const u=e.src.charCodeAt(r+1);if(u!==33&&u!==63&&u!==47&&!zk(u))return!1;const i=e.src.slice(r).match(gk);if(!i)return!1;if(!n){const o=e.push("html_inline","",0);o.content=i[0],Mk(o.content)&&e.linkLevel++,Bk(o.content)&&e.linkLevel--}return e.pos+=i[0].length,!0}const $k=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,Uk=/^&([a-z][a-z0-9]{1,31});/i;function qk(e,n){const t=e.pos,r=e.posMax;if(e.src.charCodeAt(t)!==38||t+1>=r)return!1;if(e.src.charCodeAt(t+1)===35){const i=e.src.slice(t).match($k);if(i){if(!n){const o=i[1][0].toLowerCase()==="x"?parseInt(i[1].slice(1),16):parseInt(i[1],10),a=e.push("text_special","",0);a.content=Ss(o)?Ki(o):Ki(65533),a.markup=i[0],a.info="entity"}return e.pos+=i[0].length,!0}}else{const i=e.src.slice(t).match(Uk);if(i){const o=dh(i[0]);if(o!==i[0]){if(!n){const a=e.push("text_special","",0);a.content=o,a.markup=i[0],a.info="entity"}return e.pos+=i[0].length,!0}}}return!1}function _d(e){const n={},t=e.length;if(!t)return;let r=0,u=-2;const i=[];for(let o=0;o<t;o++){const a=e[o];if(i.push(0),(e[r].marker!==a.marker||u!==a.token-1)&&(r=o),u=a.token,a.length=a.length||0,!a.close)continue;n.hasOwnProperty(a.marker)||(n[a.marker]=[-1,-1,-1,-1,-1,-1]);const l=n[a.marker][(a.open?3:0)+a.length%3];let s=r-i[r]-1,c=s;for(;s>l;s-=i[s]+1){const d=e[s];if(d.marker===a.marker&&d.open&&d.end<0){let f=!1;if((d.close||a.open)&&(d.length+a.length)%3===0&&(d.length%3!==0||a.length%3!==0)&&(f=!0),!f){const m=s>0&&!e[s-1].open?i[s-1]+1:0;i[o]=o-s+m,i[s]=m,a.open=!1,d.end=o,d.close=!1,c=-1,u=-2;break}}}c!==-1&&(n[a.marker][(a.open?3:0)+(a.length||0)%3]=c)}}function Wk(e){const n=e.tokens_meta,t=e.tokens_meta.length;_d(e.delimiters);for(let r=0;r<t;r++)n[r]&&n[r].delimiters&&_d(n[r].delimiters)}function Gk(e){let n,t,r=0;const u=e.tokens,i=e.tokens.length;for(n=t=0;n<i;n++)u[n].nesting<0&&r--,u[n].level=r,u[n].nesting>0&&r++,u[n].type==="text"&&n+1<i&&u[n+1].type==="text"?u[n+1].content=u[n].content+u[n+1].content:(n!==t&&(u[t]=u[n]),t++);n!==t&&(u.length=t)}const oa=[["text",_k],["linkify",Ck],["newline",Ek],["escape",Ak],["backticks",Dk],["strikethrough",xh.tokenize],["emphasis",bh.tokenize],["link",Nk],["image",Rk],["autolink",Ok],["html_inline",Hk],["entity",qk]],aa=[["balance_pairs",Wk],["strikethrough",xh.postProcess],["emphasis",bh.postProcess],["fragments_join",Gk]];function Iu(){this.ruler=new Ae;for(let e=0;e<oa.length;e++)this.ruler.push(oa[e][0],oa[e][1]);this.ruler2=new Ae;for(let e=0;e<aa.length;e++)this.ruler2.push(aa[e][0],aa[e][1])}Iu.prototype.skipToken=function(e){const n=e.pos,t=this.ruler.getRules(""),r=t.length,u=e.md.options.maxNesting,i=e.cache;if(typeof i[n]<"u"){e.pos=i[n];return}let o=!1;if(e.level<u){for(let a=0;a<r;a++)if(e.level++,o=t[a](e,!0),e.level--,o){if(n>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}else e.pos=e.posMax;o||e.pos++,i[n]=e.pos};Iu.prototype.tokenize=function(e){const n=this.ruler.getRules(""),t=n.length,r=e.posMax,u=e.md.options.maxNesting;for(;e.pos<r;){const i=e.pos;let o=!1;if(e.level<u){for(let a=0;a<t;a++)if(o=n[a](e,!1),o){if(i>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}if(o){if(e.pos>=r)break;continue}e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()};Iu.prototype.parse=function(e,n,t,r){const u=new this.State(e,n,t,r);this.tokenize(u);const i=this.ruler2.getRules(""),o=i.length;for(let a=0;a<o;a++)i[a](u)};Iu.prototype.State=Tu;function Vk(e){const n={};e=e||{},n.src_Any=oh.source,n.src_Cc=ah.source,n.src_Z=sh.source,n.src_P=ws.source,n.src_ZPCc=[n.src_Z,n.src_P,n.src_Cc].join("|"),n.src_ZCc=[n.src_Z,n.src_Cc].join("|");const t="[><｜]";return n.src_pseudo_letter="(?:(?!"+t+"|"+n.src_ZPCc+")"+n.src_Any+")",n.src_ip4="(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)",n.src_auth="(?:(?:(?!"+n.src_ZCc+"|[@/\\[\\]()]).)+@)?",n.src_port="(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?",n.src_host_terminator="(?=$|"+t+"|"+n.src_ZPCc+")(?!"+(e["---"]?"-(?!--)|":"-|")+"_|:\\d|\\.-|\\.(?!$|"+n.src_ZPCc+"))",n.src_path="(?:[/?#](?:(?!"+n.src_ZCc+"|"+t+`|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!`+n.src_ZCc+"|\\]).)*\\]|\\((?:(?!"+n.src_ZCc+"|[)]).)*\\)|\\{(?:(?!"+n.src_ZCc+'|[}]).)*\\}|\\"(?:(?!'+n.src_ZCc+`|["]).)+\\"|\\'(?:(?!`+n.src_ZCc+"|[']).)+\\'|\\'(?="+n.src_pseudo_letter+"|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!"+n.src_ZCc+"|[.]|$)|"+(e["---"]?"\\-(?!--(?:[^-]|$))(?:-*)|":"\\-+|")+",(?!"+n.src_ZCc+"|$)|;(?!"+n.src_ZCc+"|$)|\\!+(?!"+n.src_ZCc+"|[!]|$)|\\?(?!"+n.src_ZCc+"|[?]|$))+|\\/)?",n.src_email_name='[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*',n.src_xn="xn--[a-z0-9\\-]{1,59}",n.src_domain_root="(?:"+n.src_xn+"|"+n.src_pseudo_letter+"{1,63})",n.src_domain="(?:"+n.src_xn+"|(?:"+n.src_pseudo_letter+")|(?:"+n.src_pseudo_letter+"(?:-|"+n.src_pseudo_letter+"){0,61}"+n.src_pseudo_letter+"))",n.src_host="(?:(?:(?:(?:"+n.src_domain+")\\.)*"+n.src_domain+"))",n.tpl_host_fuzzy="(?:"+n.src_ip4+"|(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%)))",n.tpl_host_no_ip_fuzzy="(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%))",n.src_host_strict=n.src_host+n.src_host_terminator,n.tpl_host_fuzzy_strict=n.tpl_host_fuzzy+n.src_host_terminator,n.src_host_port_strict=n.src_host+n.src_port+n.src_host_terminator,n.tpl_host_port_fuzzy_strict=n.tpl_host_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_port_no_ip_fuzzy_strict=n.tpl_host_no_ip_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_fuzzy_test="localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:"+n.src_ZPCc+"|>|$))",n.tpl_email_fuzzy="(^|"+t+'|"|\\(|'+n.src_ZCc+")("+n.src_email_name+"@"+n.tpl_host_fuzzy_strict+")",n.tpl_link_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_fuzzy_strict+n.src_path+")",n.tpl_link_no_ip_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_no_ip_fuzzy_strict+n.src_path+")",n}function cl(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){t&&Object.keys(t).forEach(function(r){e[r]=t[r]})}),e}function So(e){return Object.prototype.toString.call(e)}function Qk(e){return So(e)==="[object String]"}function Yk(e){return So(e)==="[object Object]"}function Kk(e){return So(e)==="[object RegExp]"}function Sd(e){return So(e)==="[object Function]"}function Jk(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}const vh={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1};function Zk(e){return Object.keys(e||{}).reduce(function(n,t){return n||vh.hasOwnProperty(t)},!1)}const Xk={"http:":{validate:function(e,n,t){const r=e.slice(n);return t.re.http||(t.re.http=new RegExp("^\\/\\/"+t.re.src_auth+t.re.src_host_port_strict+t.re.src_path,"i")),t.re.http.test(r)?r.match(t.re.http)[0].length:0}},"https:":"http:","ftp:":"http:","//":{validate:function(e,n,t){const r=e.slice(n);return t.re.no_http||(t.re.no_http=new RegExp("^"+t.re.src_auth+"(?:localhost|(?:(?:"+t.re.src_domain+")\\.)+"+t.re.src_domain_root+")"+t.re.src_port+t.re.src_host_terminator+t.re.src_path,"i")),t.re.no_http.test(r)?n>=3&&e[n-3]===":"||n>=3&&e[n-3]==="/"?0:r.match(t.re.no_http)[0].length:0}},"mailto:":{validate:function(e,n,t){const r=e.slice(n);return t.re.mailto||(t.re.mailto=new RegExp("^"+t.re.src_email_name+"@"+t.re.src_host_strict,"i")),t.re.mailto.test(r)?r.match(t.re.mailto)[0].length:0}}},e6="a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",n6="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");function t6(e){e.__index__=-1,e.__text_cache__=""}function r6(e){return function(n,t){const r=n.slice(t);return e.test(r)?r.match(e)[0].length:0}}function Cd(){return function(e,n){n.normalize(e)}}function Ji(e){const n=e.re=Vk(e.__opts__),t=e.__tlds__.slice();e.onCompile(),e.__tlds_replaced__||t.push(e6),t.push(n.src_xn),n.src_tlds=t.join("|");function r(a){return a.replace("%TLDS%",n.src_tlds)}n.email_fuzzy=RegExp(r(n.tpl_email_fuzzy),"i"),n.link_fuzzy=RegExp(r(n.tpl_link_fuzzy),"i"),n.link_no_ip_fuzzy=RegExp(r(n.tpl_link_no_ip_fuzzy),"i"),n.host_fuzzy_test=RegExp(r(n.tpl_host_fuzzy_test),"i");const u=[];e.__compiled__={};function i(a,l){throw new Error('(LinkifyIt) Invalid schema "'+a+'": '+l)}Object.keys(e.__schemas__).forEach(function(a){const l=e.__schemas__[a];if(l===null)return;const s={validate:null,link:null};if(e.__compiled__[a]=s,Yk(l)){Kk(l.validate)?s.validate=r6(l.validate):Sd(l.validate)?s.validate=l.validate:i(a,l),Sd(l.normalize)?s.normalize=l.normalize:l.normalize?i(a,l):s.normalize=Cd();return}if(Qk(l)){u.push(a);return}i(a,l)}),u.forEach(function(a){e.__compiled__[e.__schemas__[a]]&&(e.__compiled__[a].validate=e.__compiled__[e.__schemas__[a]].validate,e.__compiled__[a].normalize=e.__compiled__[e.__schemas__[a]].normalize)}),e.__compiled__[""]={validate:null,normalize:Cd()};const o=Object.keys(e.__compiled__).filter(function(a){return a.length>0&&e.__compiled__[a]}).map(Jk).join("|");e.re.schema_test=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+o+")","i"),e.re.schema_search=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+o+")","ig"),e.re.schema_at_start=RegExp("^"+e.re.schema_search.source,"i"),e.re.pretest=RegExp("("+e.re.schema_test.source+")|("+e.re.host_fuzzy_test.source+")|@","i"),t6(e)}function u6(e,n){const t=e.__index__,r=e.__last_index__,u=e.__text_cache__.slice(t,r);this.schema=e.__schema__.toLowerCase(),this.index=t+n,this.lastIndex=r+n,this.raw=u,this.text=u,this.url=u}function dl(e,n){const t=new u6(e,n);return e.__compiled__[t.schema].normalize(t,e),t}function Pe(e,n){if(!(this instanceof Pe))return new Pe(e,n);n||Zk(e)&&(n=e,e={}),this.__opts__=cl({},vh,n),this.__index__=-1,this.__last_index__=-1,this.__schema__="",this.__text_cache__="",this.__schemas__=cl({},Xk,e),this.__compiled__={},this.__tlds__=n6,this.__tlds_replaced__=!1,this.re={},Ji(this)}Pe.prototype.add=function(n,t){return this.__schemas__[n]=t,Ji(this),this};Pe.prototype.set=function(n){return this.__opts__=cl(this.__opts__,n),this};Pe.prototype.test=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return!1;let t,r,u,i,o,a,l,s,c;if(this.re.schema_test.test(n)){for(l=this.re.schema_search,l.lastIndex=0;(t=l.exec(n))!==null;)if(i=this.testSchemaAt(n,t[2],l.lastIndex),i){this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+i;break}}return this.__opts__.fuzzyLink&&this.__compiled__["http:"]&&(s=n.search(this.re.host_fuzzy_test),s>=0&&(this.__index__<0||s<this.__index__)&&(r=n.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy))!==null&&(o=r.index+r[1].length,(this.__index__<0||o<this.__index__)&&(this.__schema__="",this.__index__=o,this.__last_index__=r.index+r[0].length))),this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"]&&(c=n.indexOf("@"),c>=0&&(u=n.match(this.re.email_fuzzy))!==null&&(o=u.index+u[1].length,a=u.index+u[0].length,(this.__index__<0||o<this.__index__||o===this.__index__&&a>this.__last_index__)&&(this.__schema__="mailto:",this.__index__=o,this.__last_index__=a))),this.__index__>=0};Pe.prototype.pretest=function(n){return this.re.pretest.test(n)};Pe.prototype.testSchemaAt=function(n,t,r){return this.__compiled__[t.toLowerCase()]?this.__compiled__[t.toLowerCase()].validate(n,r,this):0};Pe.prototype.match=function(n){const t=[];let r=0;this.__index__>=0&&this.__text_cache__===n&&(t.push(dl(this,r)),r=this.__last_index__);let u=r?n.slice(r):n;for(;this.test(u);)t.push(dl(this,r)),u=u.slice(this.__last_index__),r+=this.__last_index__;return t.length?t:null};Pe.prototype.matchAtStart=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return null;const t=this.re.schema_at_start.exec(n);if(!t)return null;const r=this.testSchemaAt(n,t[2],t[0].length);return r?(this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+r,dl(this,0)):null};Pe.prototype.tlds=function(n,t){return n=Array.isArray(n)?n:[n],t?(this.__tlds__=this.__tlds__.concat(n).sort().filter(function(r,u,i){return r!==i[u-1]}).reverse(),Ji(this),this):(this.__tlds__=n.slice(),this.__tlds_replaced__=!0,Ji(this),this)};Pe.prototype.normalize=function(n){n.schema||(n.url="http://"+n.url),n.schema==="mailto:"&&!/^mailto:/i.test(n.url)&&(n.url="mailto:"+n.url)};Pe.prototype.onCompile=function(){};const Jt=2147483647,rn=36,As=1,hu=26,i6=38,o6=700,kh=72,wh=128,_h="-",a6=/^xn--/,l6=/[^\0-\x7F]/,s6=/[\x2E\u3002\uFF0E\uFF61]/g,c6={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},la=rn-As,un=Math.floor,sa=String.fromCharCode;function Ln(e){throw new RangeError(c6[e])}function d6(e,n){const t=[];let r=e.length;for(;r--;)t[r]=n(e[r]);return t}function Sh(e,n){const t=e.split("@");let r="";t.length>1&&(r=t[0]+"@",e=t[1]),e=e.replace(s6,".");const u=e.split("."),i=d6(u,n).join(".");return r+i}function f6(e){const n=[];let t=0;const r=e.length;for(;t<r;){const u=e.charCodeAt(t++);if(u>=55296&&u<=56319&&t<r){const i=e.charCodeAt(t++);(i&64512)==56320?n.push(((u&1023)<<10)+(i&1023)+65536):(n.push(u),t--)}else n.push(u)}return n}const p6=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:rn},Ed=function(e,n){return e+22+75*(e<26)-((n!=0)<<5)},Ch=function(e,n,t){let r=0;for(e=t?un(e/o6):e>>1,e+=un(e/n);e>la*hu>>1;r+=rn)e=un(e/la);return un(r+(la+1)*e/(e+i6))},h6=function(e){const n=[],t=e.length;let r=0,u=wh,i=kh,o=e.lastIndexOf(_h);o<0&&(o=0);for(let a=0;a<o;++a)e.charCodeAt(a)>=128&&Ln("not-basic"),n.push(e.charCodeAt(a));for(let a=o>0?o+1:0;a<t;){const l=r;for(let c=1,d=rn;;d+=rn){a>=t&&Ln("invalid-input");const f=p6(e.charCodeAt(a++));f>=rn&&Ln("invalid-input"),f>un((Jt-r)/c)&&Ln("overflow"),r+=f*c;const m=d<=i?As:d>=i+hu?hu:d-i;if(f<m)break;const p=rn-m;c>un(Jt/p)&&Ln("overflow"),c*=p}const s=n.length+1;i=Ch(r-l,s,l==0),un(r/s)>Jt-u&&Ln("overflow"),u+=un(r/s),r%=s,n.splice(r++,0,u)}return String.fromCodePoint(...n)},m6=function(e){const n=[];e=f6(e);const t=e.length;let r=wh,u=0,i=kh;for(const l of e)l<128&&n.push(sa(l));const o=n.length;let a=o;for(o&&n.push(_h);a<t;){let l=Jt;for(const c of e)c>=r&&c<l&&(l=c);const s=a+1;l-r>un((Jt-u)/s)&&Ln("overflow"),u+=(l-r)*s,r=l;for(const c of e)if(c<r&&++u>Jt&&Ln("overflow"),c===r){let d=u;for(let f=rn;;f+=rn){const m=f<=i?As:f>=i+hu?hu:f-i;if(d<m)break;const p=d-m,b=rn-m;n.push(sa(Ed(m+p%b,0))),d=un(p/b)}n.push(sa(Ed(d,0))),i=Ch(u,s,a===o),u=0,++a}++u,++r}return n.join("")},g6=function(e){return Sh(e,function(n){return a6.test(n)?h6(n.slice(4).toLowerCase()):n})},y6=function(e){return Sh(e,function(n){return l6.test(n)?"xn--"+m6(n):n})},Eh={toASCII:y6,toUnicode:g6},x6={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},b6={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","fragments_join"]}}},v6={options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","fragments_join"]}}},k6={default:x6,zero:b6,commonmark:v6},w6=/^(vbscript|javascript|file|data):/,_6=/^data:image\/(gif|png|jpeg|webp);/;function S6(e){const n=e.trim().toLowerCase();return w6.test(n)?_6.test(n):!0}const Ah=["http:","https:","mailto:"];function C6(e){const n=ks(e,!0);if(n.hostname&&(!n.protocol||Ah.indexOf(n.protocol)>=0))try{n.hostname=Eh.toASCII(n.hostname)}catch{}return Fu(vs(n))}function E6(e){const n=ks(e,!0);if(n.hostname&&(!n.protocol||Ah.indexOf(n.protocol)>=0))try{n.hostname=Eh.toUnicode(n.hostname)}catch{}return sr(vs(n),sr.defaultChars+"%")}function $e(e,n){if(!(this instanceof $e))return new $e(e,n);n||_s(e)||(n=e||{},e="default"),this.inline=new Iu,this.block=new _o,this.core=new Cs,this.renderer=new yr,this.linkify=new Pe,this.validateLink=S6,this.normalizeLink=C6,this.normalizeLinkText=E6,this.utils=Ev,this.helpers=ko({},Tv),this.options={},this.configure(e),n&&this.set(n)}$e.prototype.set=function(e){return ko(this.options,e),this};$e.prototype.configure=function(e){const n=this;if(_s(e)){const t=e;if(e=k6[t],!e)throw new Error('Wrong `markdown-it` preset "'+t+'", check name')}if(!e)throw new Error("Wrong `markdown-it` preset, can't be empty");return e.options&&n.set(e.options),e.components&&Object.keys(e.components).forEach(function(t){e.components[t].rules&&n[t].ruler.enableOnly(e.components[t].rules),e.components[t].rules2&&n[t].ruler2.enableOnly(e.components[t].rules2)}),this};$e.prototype.enable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(u){t=t.concat(this[u].ruler.enable(e,!0))},this),t=t.concat(this.inline.ruler2.enable(e,!0));const r=e.filter(function(u){return t.indexOf(u)<0});if(r.length&&!n)throw new Error("MarkdownIt. Failed to enable unknown rule(s): "+r);return this};$e.prototype.disable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(u){t=t.concat(this[u].ruler.disable(e,!0))},this),t=t.concat(this.inline.ruler2.disable(e,!0));const r=e.filter(function(u){return t.indexOf(u)<0});if(r.length&&!n)throw new Error("MarkdownIt. Failed to disable unknown rule(s): "+r);return this};$e.prototype.use=function(e){const n=[this].concat(Array.prototype.slice.call(arguments,1));return e.apply(e,n),this};$e.prototype.parse=function(e,n){if(typeof e!="string")throw new Error("Input data should be a String");const t=new this.core.State(e,this,n);return this.core.process(t),t.tokens};$e.prototype.render=function(e,n){return n=n||{},this.renderer.render(this.parse(e,n),this.options,n)};$e.prototype.parseInline=function(e,n){const t=new this.core.State(e,this,n);return t.inlineMode=!0,this.core.process(t),t.tokens};$e.prototype.renderInline=function(e,n){return n=n||{},this.renderer.render(this.parseInline(e,n),this.options,n)};const A6={"airgapped-supply-chain-trust":["/diagrams/airgapped-supply-chain-trust/0.svg","/diagrams/airgapped-supply-chain-trust/1.svg","/diagrams/airgapped-supply-chain-trust/2.svg","/diagrams/airgapped-supply-chain-trust/3.svg","/diagrams/airgapped-supply-chain-trust/4.svg","/diagrams/airgapped-supply-chain-trust/5.svg","/diagrams/airgapped-supply-chain-trust/6.svg"],"android-skill-router":["/diagrams/android-skill-router/0.svg"],"enqueue-retry-dedup":["/diagrams/enqueue-retry-dedup/0.svg","/diagrams/enqueue-retry-dedup/1.svg"],"interacitve-computing-environments":["/diagrams/interacitve-computing-environments/0.svg"],"three-ways-chaos-tests-lie":["/diagrams/three-ways-chaos-tests-lie/0.svg","/diagrams/three-ways-chaos-tests-lie/1.svg","/diagrams/three-ways-chaos-tests-lie/2.svg"]},D6=320,F6=new Set(["","text","txt","plain","plaintext"]);function T6(e){return typeof e=="string"?e.split("T")[0]:e instanceof Date?e.toISOString().split("T")[0]:String(e).split("T")[0]}function I6(e,n="Diagram"){const t=n.replace(/"/g,"&quot;"),r=e.replace(/"/g,"&quot;");return`<figure class="mermaid-figure" data-diagram-src="${r}" role="button" tabindex="0" aria-label="Expand diagram">
  <div class="mermaid-scroll">
    <img src="${r}" alt="${t}" class="mermaid-diagram" loading="lazy" draggable="false" />
  </div>
  <span class="mermaid-expand-hint">Click to expand</span>
</figure>`}function P6(e){return e.toLowerCase().replace(/<[^>]+>/g,"").replace(/[^a-z0-9\s-]/g,"").trim().replace(/\s+/g,"-").replace(/-+/g,"-")||"section"}function ca(e){return((e==null?void 0:e.children)??[]).filter(n=>n.type==="text"||n.type==="code_inline").map(n=>n.content).join("")}function N6(e){const n=(e==null?void 0:e.children)??[];return n.length<3?!1:n.filter(r=>r.type==="em_open").length===1&&n[0].type==="em_open"&&n[n.length-1].type==="em_close"}function R6(e=[],n=[]){let t=0;const r=new $e({html:!0,breaks:!0,linkify:!0,typographer:!0});return r.core.ruler.push("post_structure",u=>{var l;const i=u.tokens,o=new Map;let a=!0;for(let s=0;s<i.length;s++){const c=i[s];if(c.type==="heading_open"&&(c.tag==="h2"||c.tag==="h3")){const d=ca(i[s+1]),f=P6(d),m=o.get(f)??0;o.set(f,m+1);const p=m?`${f}-${m+1}`:f;c.attrSet("id",p),c.tag==="h2"&&n.push({id:p,text:d})}if(c.type==="paragraph_open"&&c.level===0){const d=i[s+1];if(N6(d)){const f=/^figure:/i.test(ca(d).trim());c.attrJoin("class",f?"post-caption":"post-aside")}else a&&ca(d).length<=D6&&((l=i[s+3])==null?void 0:l.type)==="paragraph_open"&&c.attrJoin("class","post-lede")}c.level===0&&c.nesting!==-1&&c.type!=="inline"&&(a&&c.type==="heading_open"&&c.tag==="h1"||(a=!1))}}),r.renderer.rules.table_open=()=>`<div class="table-scroll"><table>
`,r.renderer.rules.table_close=()=>`</table></div>
`,r.renderer.rules.fence=(u,i)=>{const o=u[i],a=(o.info||"").trim().split(/\s+/)[0].toLowerCase();if(a==="mermaid"){const c=e[t++];return c?I6(c):`<div class="mermaid">
${r.utils.escapeHtml(o.content)}
</div>`}const l=F6.has(a)?"":r.utils.escapeHtml(a),s=a?` class="language-${r.utils.escapeHtml(a)}"`:"";return`<div class="code-block">
  <div class="code-block-bar"><span class="code-block-lang">${l}</span><button type="button" class="code-copy" aria-label="Copy code">Copy</button></div>
  <pre><code${s}>${r.utils.escapeHtml(o.content)}</code></pre>
</div>
`},r}function L6(e,n){const t=A6[n]??[],r=[];return{html:R6(t,r).render(e).replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i,""),headings:r}}function Dh(e,n){const{attributes:t,body:r}=Bb(n),{html:u,headings:i}=L6(r,e);return{slug:e,title:t.title,date:T6(t.date),content:u,headings:i,description:t.description||r.slice(0,150)+"...",tag:t.tag,ogImage:t.ogImage,isNew:new Date(t.date)>new Date(Date.now()-7*24*60*60*1e3)}}async function Fh(){return Object.entries(Object.assign({"../content/blog/airgapped-supply-chain-trust.md":hp,"../content/blog/android-skill-router.md":mp,"../content/blog/blog-ssh-executor.md":gp,"../content/blog/enqueue-retry-dedup.md":yp,"../content/blog/fuss-t4-data-loss.md":xp,"../content/blog/interacitve-computing-environments.md":bp,"../content/blog/kriyanshii.md":vp,"../content/blog/open-source-contributions.md":kp,"../content/blog/partial-success.md":wp,"../content/blog/three-ways-chaos-tests-lie.md":_p})).map(([t,r])=>{if(typeof r!="string")return console.error("Unexpected content type for",t),null;const i=(t.split("/").pop()||"").replace(/\.md$/,"");try{return Dh(i,r)}catch(o){return console.error("Error processing",t,o),null}}).filter(t=>t!==null).sort((t,r)=>new Date(r.date).getTime()-new Date(t.date).getTime())}async function j6(e){const n=Object.assign({"../content/blog/airgapped-supply-chain-trust.md":hp,"../content/blog/android-skill-router.md":mp,"../content/blog/blog-ssh-executor.md":gp,"../content/blog/enqueue-retry-dedup.md":yp,"../content/blog/fuss-t4-data-loss.md":xp,"../content/blog/interacitve-computing-environments.md":bp,"../content/blog/kriyanshii.md":vp,"../content/blog/open-source-contributions.md":kp,"../content/blog/partial-success.md":wp,"../content/blog/three-ways-chaos-tests-lie.md":_p}),t=Object.keys(n).find(u=>u.endsWith(`/${e}.md`));if(!t)return null;const r=n[t];if(typeof r!="string")return null;try{return Dh(e,r)}catch(u){return console.error("Error processing",t,u),null}}const Ad=[{href:ap,label:"GitHub",Icon:Q2},{href:op,label:"LinkedIn",Icon:K2},{href:sy,label:"X",Icon:uy}];function O6(){const[e,n]=w.useState(null);return w.useEffect(()=>{let t=!1;return(async()=>{try{const u=await Fh();if(t)return;n(u.find(i=>i.isNew)??null)}catch(u){console.error("Error loading latest blog post:",u)}})(),()=>{t=!0}},[]),x.jsxs("main",{className:`${cn} pb-24`,children:[x.jsx(Et,{title:_y,description:dp,canonical:`${hn}/`}),x.jsxs("header",{className:"hero-fade-in pb-20 pt-6 sm:pt-12",children:[x.jsxs("p",{className:"mb-6 inline-flex items-center gap-2 text-[13px] text-emerald-800 dark:text-emerald-300",children:[x.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to backend, Go and platform roles"]}),x.jsx("h1",{className:"font-serif text-6xl tracking-tight text-gray-900 dark:text-white sm:text-7xl",children:"Kriyanshi"}),x.jsx("p",{className:"mt-5 max-w-[30ch] font-serif text-[26px] leading-[1.25] text-gray-700 dark:text-gray-300 sm:text-[32px]",children:"I build backend and platform systems: workflow engines, job queues, and pipelines for weather-satellite data."}),x.jsx("p",{className:`mt-6 max-w-[60ch] ${tn}`,children:"Independent since August 2026. Before that, software engineer at Matrix Business, Cloudraft and ISRO's Space Applications Centre. Top contributor to Dagu, with merged work in Ray and Temporal."}),x.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-x-5 gap-y-3",children:[x.jsx("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300",children:"Resume"}),x.jsx("a",{href:`mailto:${gi}`,className:"rounded-md border border-gray-300 px-4 py-2 text-[13px] font-medium text-gray-800 transition-colors hover:border-gray-900 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-300",children:"Email me"}),x.jsx("div",{className:"flex items-center gap-4",children:Ad.map(({href:t,label:r,Icon:u})=>x.jsx("a",{href:t,target:"_blank",rel:"noopener noreferrer","aria-label":r,className:"p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",children:x.jsx(u,{size:17})},t))})]})]}),e&&x.jsxs(Me,{to:`/blog/${e.slug}`,className:"group mb-24 block max-w-[62ch] border-l-2 border-blue-600 py-1 pl-5 dark:border-blue-400",children:[x.jsx("p",{className:"mb-1.5 text-xs text-blue-700 dark:text-blue-300",children:"New on the blog"}),x.jsx("p",{className:"font-serif text-[21px] leading-snug text-gray-900 transition-colors group-hover:text-blue-700 dark:text-gray-100 dark:group-hover:text-blue-300",children:e.title}),x.jsx("p",{className:`mt-1.5 line-clamp-2 ${tn}`,children:e.description})]}),x.jsxs("section",{className:"mb-24",children:[x.jsx(Xu,{title:"Experience"}),x.jsx(Ry,{items:dy})]}),x.jsxs("section",{className:"mb-24",children:[x.jsx(Xu,{title:"Open source",intro:x.jsxs(x.Fragment,{children:[x.jsx("a",{href:ly,target:"_blank",rel:"noopener noreferrer",className:"text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300",children:"42 merged pull requests"})," ","as author, plus 4 co-authored with the Dagu maintainer, across workflow and distributed-systems projects."]}),action:x.jsx(Me,{to:"/opensource",className:bn,children:"All contributions"})}),x.jsx("ul",{className:"space-y-8",children:cy.map(t=>x.jsxs("li",{className:ir,children:[x.jsx("p",{className:lu,children:t.count}),x.jsxs("div",{className:"min-w-0",children:[x.jsx("h3",{className:qi,children:x.jsx("a",{href:t.href,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:t.project})}),x.jsx("p",{className:`mt-1.5 max-w-[62ch] ${tn}`,children:t.detail})]})]},t.project))})]}),x.jsxs("section",{className:"mb-24",children:[x.jsx(Xu,{title:"Projects",action:x.jsx(Me,{to:"/projects",className:bn,children:"All projects"})}),x.jsx(fp,{items:fy})]}),x.jsxs("section",{className:"mb-24",children:[x.jsx(Xu,{title:"Talks",action:x.jsx(Me,{to:"/talks",className:bn,children:"All talks"})}),x.jsx("ul",{className:"space-y-8",children:lp.map(t=>x.jsxs("li",{className:ir,children:[x.jsx("p",{className:lu,children:t.year}),x.jsxs("div",{className:"min-w-0",children:[x.jsx("h3",{className:qi,children:x.jsx("a",{href:t.link,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-blue-700 dark:hover:text-blue-300",children:t.title})}),x.jsx("p",{className:`mt-1.5 ${tn}`,children:t.description})]})]},t.link))})]}),x.jsxs("section",{className:"border-t border-gray-200 pt-14 dark:border-gray-800",children:[x.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:"Get in touch"}),x.jsx("p",{className:`mt-2 max-w-[60ch] ${tn}`,children:"I'm looking for backend, Go and platform roles. Email is the fastest way to reach me."}),x.jsx("a",{href:`mailto:${gi}`,className:"mt-6 inline-block break-all font-serif text-2xl text-gray-900 underline decoration-gray-300 decoration-1 underline-offset-[6px] transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-gray-100 dark:decoration-gray-600 dark:hover:text-blue-300 sm:text-[32px]",children:gi}),x.jsxs("div",{className:"mt-6 flex flex-wrap gap-x-5 gap-y-2",children:[x.jsx("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:bn,children:"Resume"}),Ad.map(({href:t,label:r})=>x.jsx("a",{href:t,target:"_blank",rel:"noopener noreferrer",className:bn,children:r},t))]})]})]})}function Th({className:e=""}){return x.jsxs("aside",{className:`border-t border-gray-100 pt-8 dark:border-gray-800 ${e}`.trim(),children:[x.jsxs("div",{className:"mb-3 flex flex-wrap items-center gap-2",children:[x.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",children:[x.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to work"]}),x.jsx("span",{className:"text-[12px] text-gray-500 dark:text-gray-500",children:"Backend, Go and platform roles"})]}),x.jsx("p",{className:"mb-4 max-w-xl text-[13px] leading-relaxed text-gray-600 dark:text-gray-400",children:dp}),x.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]",children:[x.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:["Resume",x.jsx(au,{size:12})]}),x.jsx(Me,{to:"/",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"About"}),x.jsx("a",{href:`mailto:${gi}`,className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"Email"}),x.jsx("a",{href:op,target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"LinkedIn"}),x.jsx("a",{href:"https://github.com/kriyanshii",target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",children:"GitHub"})]})]})}function Pu({title:e,intro:n,children:t}){return x.jsxs("header",{className:"hero-fade-in mb-16 pt-6",children:[x.jsx("h1",{className:"font-serif text-5xl tracking-tight text-gray-900 dark:text-white",children:e}),n&&x.jsx("p",{className:"mt-4 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400",children:n}),t]})}function M6(){const[e,n]=w.useState([]),[t,r]=w.useState(new Set),u=a=>new Date(a).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});w.useEffect(()=>{const a=localStorage.getItem("visitedPosts");a&&r(new Set(JSON.parse(a)))},[]),w.useEffect(()=>{(async()=>{try{const l=await Fh();n(l)}catch(l){console.error("Error loading posts:",l)}})()},[]);const i=a=>{const l=new Set(t).add(a);r(l),localStorage.setItem("visitedPosts",JSON.stringify(Array.from(l)))},o=a=>{switch(a){case"Tech":return"text-blue-700 dark:text-blue-300";case"Life":return"text-emerald-700 dark:text-emerald-300";case"Other":return"text-purple-700 dark:text-purple-300"}};return x.jsxs("div",{className:`${cn} pb-24`,children:[x.jsx(Et,{title:"Blog",description:"Thoughts and insights on software development, backend engineering, distributed systems, and interactive computing.",canonical:`${hn}/blog`,ogImage:_u}),x.jsx(Pu,{title:"Blog",intro:"Thoughts and insights on software development and backend engineering."}),x.jsx("ul",{className:"space-y-12",children:e.map(a=>{const l=t.has(a.slug);return x.jsx("li",{children:x.jsxs(Me,{to:`/blog/${a.slug}`,onClick:()=>i(a.slug),className:`group ${ir}`,children:[x.jsxs("div",{className:lu,children:[x.jsx("time",{dateTime:a.date,children:u(a.date)}),x.jsx("p",{className:o(a.tag),children:a.tag})]}),x.jsxs("div",{className:"min-w-0",children:[x.jsxs("h2",{className:`font-serif text-[21px] leading-snug transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-300 ${l?"text-gray-500 dark:text-gray-400":"text-gray-900 dark:text-gray-100"}`,children:[a.title,a.isNew&&x.jsx("span",{className:"ml-3 align-middle font-sans text-xs text-blue-700 dark:text-blue-300",children:"New"})]}),x.jsx("p",{className:`mt-1.5 max-w-[62ch] ${tn}`,children:a.description})]})]})},a.slug)})}),x.jsx(Th,{className:"mt-20"})]})}const B6=3;function z6(){const{slug:e}=$g(),n=Jf(),[t,r]=w.useState(null),[u,i]=w.useState(!0),[o,a]=w.useState(null),l=p=>new Date(p).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});w.useEffect(()=>{(async()=>{if(!e){n("/blog");return}try{const b=await j6(e);b?r(b):n("/blog")}catch(b){console.error("Error loading post:",b),n("/blog")}finally{i(!1)}})()},[e,n]),w.useEffect(()=>{if(!o)return;const p=v=>{v.key==="Escape"&&a(null)},b=document.body.style.overflow;return document.body.style.overflow="hidden",document.addEventListener("keydown",p),()=>{document.body.style.overflow=b,document.removeEventListener("keydown",p)}},[o]);const s=p=>{var v;const b=p.getAttribute("data-diagram-src")||((v=p.querySelector("img"))==null?void 0:v.getAttribute("src"));b&&a(b)},c=p=>{const b=document.createElement("textarea");b.value=p,b.setAttribute("readonly",""),b.style.position="fixed",b.style.opacity="0",document.body.appendChild(b),b.select();const v=document.execCommand("copy");return b.remove(),v},d=async p=>{var y,h;const b=(((h=(y=p.closest(".code-block"))==null?void 0:y.querySelector("pre"))==null?void 0:h.textContent)??"").replace(/\n$/,"");let v=!1;try{await navigator.clipboard.writeText(b),v=!0}catch{v=c(b)}p.textContent=v?"Copied":"Copy failed",window.setTimeout(()=>{p.textContent="Copy"},1600)},f=p=>{const b=p.target,v=b.closest(".code-copy");if(v){d(v);return}const y=b.closest(".mermaid-figure");y&&s(y)},m=p=>{if(p.key!=="Enter"&&p.key!==" ")return;const b=p.target,v=b.closest(".mermaid-figure");!v||b!==v||(p.preventDefault(),s(v))};return u?x.jsx("div",{className:`${cn} pb-16`,children:x.jsx("p",{className:"text-[15px] text-gray-500 dark:text-gray-400",children:"Loading..."})}):t?x.jsxs("div",{className:`${cn} pb-16`,children:[x.jsxs("div",{className:"max-w-2xl",children:[x.jsx(Et,{title:t.title,description:t.description,canonical:Sy(t.slug),ogType:"article",ogImage:Cy(t.slug,t.ogImage),publishedTime:t.date,author:il,tag:t.tag}),x.jsxs("header",{className:"mb-12",children:[x.jsxs("div",{className:"mb-6 flex items-center justify-between gap-3",children:[x.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 text-[11px] font-medium text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/60",children:[x.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500","aria-hidden":"true"}),"Open to work",x.jsx(au,{size:11,className:"opacity-70"})]}),x.jsxs(Me,{to:"/blog",className:"inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 -mr-2.5 text-[13px] font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white dark:hover:bg-[#242424] hover:shadow-sm transition-all group",children:[x.jsx(U2,{size:14,className:"transition-transform group-hover:-translate-x-0.5"}),"Blog"]})]}),x.jsx("h1",{className:"mb-5 font-serif text-4xl leading-[1.1] tracking-tight text-gray-900 dark:text-gray-100 sm:text-[46px]",children:t.title}),x.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-gray-500 dark:text-gray-400",children:[x.jsx("time",{dateTime:t.date,children:l(t.date)}),x.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",children:t.tag})]}),t.headings.length>=B6&&x.jsxs("nav",{"aria-label":"In this post",className:"mt-9 border-l-2 border-gray-200 pl-5 dark:border-gray-800",children:[x.jsx("p",{className:"text-[12px] text-gray-500 dark:text-gray-500",children:"In this post"}),x.jsx("ol",{className:"mt-2 space-y-1.5",children:t.headings.map(p=>x.jsx("li",{children:x.jsx("a",{href:`#${p.id}`,className:"font-serif text-[17px] leading-snug text-gray-700 transition-colors hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300",children:p.text})},p.id))})]})]}),x.jsx("article",{children:x.jsx("div",{onClick:f,onKeyDown:m,className:"post-body",dangerouslySetInnerHTML:{__html:t.content}})}),x.jsx(Th,{className:"mt-14"})]}),o&&x.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-sm",onClick:()=>a(null),role:"dialog","aria-modal":"true","aria-label":"Expanded diagram",children:x.jsxs("div",{className:"flex max-h-[92vh] max-w-[96vw] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl dark:bg-[#161616]",onClick:p=>p.stopPropagation(),children:[x.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-4 py-2.5 text-[12px] font-medium text-gray-500 dark:border-gray-800 dark:text-gray-400 sm:px-5",children:[x.jsxs("span",{className:"flex items-center gap-1.5",children:[x.jsx(ay,{size:13}),"Expanded view · Esc to close"]}),x.jsx("button",{type:"button",onClick:()=>a(null),className:"-mr-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-all duration-150 hover:bg-gray-100 hover:text-gray-700 active:scale-[0.98] dark:text-gray-400 dark:hover:bg-[#2a2a2a] dark:hover:text-gray-200","aria-label":"Close expanded diagram",children:x.jsx(ip,{size:15})})]}),x.jsx("div",{className:"min-h-0 overflow-auto p-4 sm:p-6",children:x.jsx("img",{src:o,alt:"Expanded diagram",draggable:!1,className:"mx-auto block h-auto max-h-[calc(92vh-7rem)] w-auto max-w-full select-none object-contain"})})]})})]}):null}function H6(){return x.jsxs("div",{className:`${cn} pb-24`,children:[x.jsx(Et,{title:"Projects",description:"Side projects, open-source work, and systems built from scratch — distributed systems, tools, and interactive computing.",canonical:`${hn}/projects`,ogImage:_u}),x.jsx(Pu,{title:"Projects",intro:"Things I've built."}),x.jsx(fp,{items:py}),x.jsx("p",{className:"mt-14",children:x.jsx("a",{href:ap,target:"_blank",rel:"noopener noreferrer",className:bn,children:"More on GitHub"})})]})}function $6(){return x.jsxs("div",{className:`${cn} pb-24`,children:[x.jsx(Et,{title:"Resume",description:"Resume of Kriyanshi — distributed systems, satellite data pipelines, JupyterHub platforms, and open-source contributions.",canonical:`${hn}/resume`,ogImage:_u}),x.jsx(Pu,{title:"Resume",intro:"Backend and infra engineer working on satellite data systems, interactive computing platforms, and open-source workflow tooling."}),x.jsxs("a",{href:or,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-blue-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-blue-300",children:["View resume (PDF)",x.jsx(G2,{size:14,"aria-hidden":"true"})]})]})}function U6(){return x.jsxs("div",{className:`${cn} pb-24`,children:[x.jsx(Et,{title:"Talks",description:"Conference talks on Dagu, workflow orchestration, and interactive computing for research teams.",canonical:`${hn}/talks`,ogImage:_u}),x.jsx(Pu,{title:"Talks",intro:"Conference talks on workflow orchestration and interactive computing for research teams."}),x.jsx("ul",{className:"space-y-12",children:lp.map(e=>x.jsxs("li",{className:ir,children:[x.jsx("p",{className:lu,children:e.year}),x.jsxs("div",{className:"min-w-0",children:[x.jsx("h2",{className:qi,children:e.title}),x.jsx("p",{className:`mt-1.5 ${tn}`,children:e.description}),x.jsx("a",{href:e.link,target:"_blank",rel:"noopener noreferrer",className:`mt-3 inline-block ${bn}`,children:e.linkLabel??"Watch the talk"})]})]},e.link))})]})}function q6(e,n,t="comma"){return n===0?null:t==="and"&&e===2?" and ":", "}function W6({prs:e,join:n}){const t=[];return e.forEach((r,u)=>{const i=q6(e.length,u,n);i&&t.push(i),t.push(x.jsx("a",{href:r.href,target:"_blank",rel:"noopener noreferrer",className:"text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-900 dark:hover:decoration-blue-400",children:r.label},r.href))}),x.jsx(x.Fragment,{children:t})}function G6(){return x.jsxs("div",{className:`${cn} pb-24`,children:[x.jsx(Et,{title:"Open Source",description:"Merged pull requests across Hatchet, Dragonfly, Temporal, Grafana k6, Dagu, Argo Workflows, and Ray.",canonical:`${hn}/opensource`,ogImage:_u}),x.jsx(Pu,{title:"Open source",intro:"Merged pull requests, newest first."}),x.jsx("div",{className:"space-y-20",children:hy.map(e=>x.jsxs("section",{children:[x.jsx("h2",{className:"font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100",children:e.project}),x.jsx("p",{className:"mt-1 text-[13px] text-gray-500 dark:text-gray-500",children:e.summary}),e.bullets&&e.bullets.length>0&&x.jsx("ul",{className:"mt-6 space-y-4",children:e.bullets.map(n=>x.jsxs("li",{className:ir,children:[x.jsxs("p",{className:"text-[13px] leading-relaxed",children:[x.jsx(W6,{prs:n.prs,join:n.join}),n.status==="open"&&x.jsx("span",{className:"ml-2 text-xs text-amber-700 dark:text-amber-300",children:"Open"})]}),x.jsx("p",{className:tn,children:n.text})]},n.prs.map(t=>t.href).join(" ")))}),e.links.length>0&&x.jsx("div",{className:"mt-6 flex flex-wrap gap-x-5 gap-y-2",children:e.links.map(n=>n.href.startsWith("/")?x.jsx(Me,{to:n.href,className:bn,children:n.label},n.href):x.jsx("a",{href:n.href,target:"_blank",rel:"noopener noreferrer",className:bn,children:n.label},n.href))})]},e.project))})]})}function V6(){return x.jsx(xy,{children:x.jsxs(A2,{children:[x.jsx(M2,{}),x.jsxs("div",{className:"relative min-h-screen bg-[#fafafa] dark:bg-[#1a1a1a] transition-colors duration-200",children:[x.jsx("div",{className:"fixed inset-x-0 top-0 h-16 bg-gradient-to-b from-[#fafafa] dark:from-[#1a1a1a] to-transparent transform -translate-y-full"}),x.jsx("div",{className:"fixed inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gray-100 dark:from-gray-800 to-transparent transform translate-y-full"}),x.jsx(yy,{}),x.jsx(ky,{}),x.jsxs(r2,{children:[x.jsx(Pn,{path:"/",element:x.jsx(O6,{})}),x.jsx(Pn,{path:"/blog",element:x.jsx(M6,{})}),x.jsx(Pn,{path:"/blog/:slug",element:x.jsx(z6,{})}),x.jsx(Pn,{path:"/projects",element:x.jsx(H6,{})}),x.jsx(Pn,{path:"/resume",element:x.jsx($6,{})}),x.jsx(Pn,{path:"/talks",element:x.jsx(U6,{})}),x.jsx(Pn,{path:"/opensource",element:x.jsx(G6,{})})]})]})]})})}Hf(document.getElementById("root")).render(x.jsx(w.StrictMode,{children:x.jsx(V6,{})}));
//# sourceMappingURL=index-C0JSw6lt.js.map
