import{e as bf,D as cE}from"./production-telemetry.js";import{j as Bd}from"./storage-9tFrHJq3.js";import{r as uE}from"./production-receiver-core.js";import{l as fE,s as ed}from"./pairing-BnKI844y.js";import"./cast-w5ohPkEM.js";function dE(t,a){for(var s=0;s<a.length;s++){const r=a[s];if(typeof r!="string"&&!Array.isArray(r)){for(const l in r)if(l!=="default"&&!(l in t)){const u=Object.getOwnPropertyDescriptor(r,l);u&&Object.defineProperty(t,l,u.get?u:{enumerable:!0,get:()=>r[l]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}function hE(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var wf={exports:{}},dr={};var Cy;function mE(){if(Cy)return dr;Cy=1;var t=Symbol.for("react.transitional.element"),a=Symbol.for("react.fragment");function s(r,l,u){var f=null;if(u!==void 0&&(f=""+u),l.key!==void 0&&(f=""+l.key),"key"in l){u={};for(var p in l)p!=="key"&&(u[p]=l[p])}else u=l;return l=u.ref,{$$typeof:t,type:r,key:f,ref:l!==void 0?l:null,props:u}}return dr.Fragment=a,dr.jsx=s,dr.jsxs=s,dr}var Dy;function pE(){return Dy||(Dy=1,wf.exports=mE()),wf.exports}var h=pE(),Sf={exports:{}},hr={},Ef={exports:{}},Tf={};var Ry;function gE(){return Ry||(Ry=1,(function(t){function a(L,F){var $=L.length;L.push(F);e:for(;0<$;){var ce=$-1>>>1,A=L[ce];if(0<l(A,F))L[ce]=F,L[$]=A,$=ce;else break e}}function s(L){return L.length===0?null:L[0]}function r(L){if(L.length===0)return null;var F=L[0],$=L.pop();if($!==F){L[0]=$;e:for(var ce=0,A=L.length,G=A>>>1;ce<G;){var J=2*(ce+1)-1,W=L[J],re=J+1,de=L[re];if(0>l(W,$))re<A&&0>l(de,W)?(L[ce]=de,L[re]=$,ce=re):(L[ce]=W,L[J]=$,ce=J);else if(re<A&&0>l(de,$))L[ce]=de,L[re]=$,ce=re;else break e}}return F}function l(L,F){var $=L.sortIndex-F.sortIndex;return $!==0?$:L.id-F.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;t.unstable_now=function(){return u.now()}}else{var f=Date,p=f.now();t.unstable_now=function(){return f.now()-p}}var g=[],m=[],y=1,v=null,b=3,E=!1,S=!1,N=!1,M=!1,R=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function U(L){for(var F=s(m);F!==null;){if(F.callback===null)r(m);else if(F.startTime<=L)r(m),F.sortIndex=F.expirationTime,a(g,F);else break;F=s(m)}}function H(L){if(N=!1,U(L),!S)if(s(g)!==null)S=!0,Z||(Z=!0,ee());else{var F=s(m);F!==null&&fe(H,F.startTime-L)}}var Z=!1,K=-1,V=5,I=-1;function Q(){return M?!0:!(t.unstable_now()-I<V)}function te(){if(M=!1,Z){var L=t.unstable_now();I=L;var F=!0;try{e:{S=!1,N&&(N=!1,_(K),K=-1),E=!0;var $=b;try{t:{for(U(L),v=s(g);v!==null&&!(v.expirationTime>L&&Q());){var ce=v.callback;if(typeof ce=="function"){v.callback=null,b=v.priorityLevel;var A=ce(v.expirationTime<=L);if(L=t.unstable_now(),typeof A=="function"){v.callback=A,U(L),F=!0;break t}v===s(g)&&r(g),U(L)}else r(g);v=s(g)}if(v!==null)F=!0;else{var G=s(m);G!==null&&fe(H,G.startTime-L),F=!1}}break e}finally{v=null,b=$,E=!1}F=void 0}}finally{F?ee():Z=!1}}}var ee;if(typeof C=="function")ee=function(){C(te)};else if(typeof MessageChannel<"u"){var ye=new MessageChannel,he=ye.port2;ye.port1.onmessage=te,ee=function(){he.postMessage(null)}}else ee=function(){R(te,0)};function fe(L,F){K=R(function(){L(t.unstable_now())},F)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return b},t.unstable_next=function(L){switch(b){case 1:case 2:case 3:var F=3;break;default:F=b}var $=b;b=F;try{return L()}finally{b=$}},t.unstable_requestPaint=function(){M=!0},t.unstable_runWithPriority=function(L,F){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var $=b;b=L;try{return F()}finally{b=$}},t.unstable_scheduleCallback=function(L,F,$){var ce=t.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?ce+$:ce):$=ce,L){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=$+A,L={id:y++,callback:F,priorityLevel:L,startTime:$,expirationTime:A,sortIndex:-1},$>ce?(L.sortIndex=$,a(m,L),s(g)===null&&L===s(m)&&(N?(_(K),K=-1):N=!0,fe(H,$-ce))):(L.sortIndex=A,a(g,L),S||E||(S=!0,Z||(Z=!0,ee()))),L},t.unstable_shouldYield=Q,t.unstable_wrapCallback=function(L){var F=b;return function(){var $=b;b=F;try{return L.apply(this,arguments)}finally{b=$}}}})(Tf)),Tf}var ky;function yE(){return ky||(ky=1,Ef.exports=gE()),Ef.exports}var Af={exports:{}},be={};var Oy;function vE(){if(Oy)return be;Oy=1;var t=Symbol.for("react.transitional.element"),a=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),f=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),v=Symbol.iterator;function b(A){return A===null||typeof A!="object"?null:(A=v&&A[v]||A["@@iterator"],typeof A=="function"?A:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,N={};function M(A,G,J){this.props=A,this.context=G,this.refs=N,this.updater=J||E}M.prototype.isReactComponent={},M.prototype.setState=function(A,G){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,G,"setState")},M.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function R(){}R.prototype=M.prototype;function _(A,G,J){this.props=A,this.context=G,this.refs=N,this.updater=J||E}var C=_.prototype=new R;C.constructor=_,S(C,M.prototype),C.isPureReactComponent=!0;var U=Array.isArray,H={H:null,A:null,T:null,S:null,V:null},Z=Object.prototype.hasOwnProperty;function K(A,G,J,W,re,de){return J=de.ref,{$$typeof:t,type:A,key:G,ref:J!==void 0?J:null,props:de}}function V(A,G){return K(A.type,G,void 0,void 0,void 0,A.props)}function I(A){return typeof A=="object"&&A!==null&&A.$$typeof===t}function Q(A){var G={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(J){return G[J]})}var te=/\/+/g;function ee(A,G){return typeof A=="object"&&A!==null&&A.key!=null?Q(""+A.key):G.toString(36)}function ye(){}function he(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(ye,ye):(A.status="pending",A.then(function(G){A.status==="pending"&&(A.status="fulfilled",A.value=G)},function(G){A.status==="pending"&&(A.status="rejected",A.reason=G)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function fe(A,G,J,W,re){var de=typeof A;(de==="undefined"||de==="boolean")&&(A=null);var ie=!1;if(A===null)ie=!0;else switch(de){case"bigint":case"string":case"number":ie=!0;break;case"object":switch(A.$$typeof){case t:case a:ie=!0;break;case y:return ie=A._init,fe(ie(A._payload),G,J,W,re)}}if(ie)return re=re(A),ie=W===""?"."+ee(A,0):W,U(re)?(J="",ie!=null&&(J=ie.replace(te,"$&/")+"/"),fe(re,G,J,"",function(Re){return Re})):re!=null&&(I(re)&&(re=V(re,J+(re.key==null||A&&A.key===re.key?"":(""+re.key).replace(te,"$&/")+"/")+ie)),G.push(re)),1;ie=0;var Ge=W===""?".":W+":";if(U(A))for(var je=0;je<A.length;je++)W=A[je],de=Ge+ee(W,je),ie+=fe(W,G,J,de,re);else if(je=b(A),typeof je=="function")for(A=je.call(A),je=0;!(W=A.next()).done;)W=W.value,de=Ge+ee(W,je++),ie+=fe(W,G,J,de,re);else if(de==="object"){if(typeof A.then=="function")return fe(he(A),G,J,W,re);throw G=String(A),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.")}return ie}function L(A,G,J){if(A==null)return A;var W=[],re=0;return fe(A,W,"","",function(de){return G.call(J,de,re++)}),W}function F(A){if(A._status===-1){var G=A._result;G=G(),G.then(function(J){(A._status===0||A._status===-1)&&(A._status=1,A._result=J)},function(J){(A._status===0||A._status===-1)&&(A._status=2,A._result=J)}),A._status===-1&&(A._status=0,A._result=G)}if(A._status===1)return A._result.default;throw A._result}var $=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var G=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(G))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)};function ce(){}return be.Children={map:L,forEach:function(A,G,J){L(A,function(){G.apply(this,arguments)},J)},count:function(A){var G=0;return L(A,function(){G++}),G},toArray:function(A){return L(A,function(G){return G})||[]},only:function(A){if(!I(A))throw Error("React.Children.only expected to receive a single React element child.");return A}},be.Component=M,be.Fragment=s,be.Profiler=l,be.PureComponent=_,be.StrictMode=r,be.Suspense=g,be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,be.__COMPILER_RUNTIME={__proto__:null,c:function(A){return H.H.useMemoCache(A)}},be.cache=function(A){return function(){return A.apply(null,arguments)}},be.cloneElement=function(A,G,J){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var W=S({},A.props),re=A.key,de=void 0;if(G!=null)for(ie in G.ref!==void 0&&(de=void 0),G.key!==void 0&&(re=""+G.key),G)!Z.call(G,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&G.ref===void 0||(W[ie]=G[ie]);var ie=arguments.length-2;if(ie===1)W.children=J;else if(1<ie){for(var Ge=Array(ie),je=0;je<ie;je++)Ge[je]=arguments[je+2];W.children=Ge}return K(A.type,re,void 0,void 0,de,W)},be.createContext=function(A){return A={$$typeof:f,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:u,_context:A},A},be.createElement=function(A,G,J){var W,re={},de=null;if(G!=null)for(W in G.key!==void 0&&(de=""+G.key),G)Z.call(G,W)&&W!=="key"&&W!=="__self"&&W!=="__source"&&(re[W]=G[W]);var ie=arguments.length-2;if(ie===1)re.children=J;else if(1<ie){for(var Ge=Array(ie),je=0;je<ie;je++)Ge[je]=arguments[je+2];re.children=Ge}if(A&&A.defaultProps)for(W in ie=A.defaultProps,ie)re[W]===void 0&&(re[W]=ie[W]);return K(A,de,void 0,void 0,null,re)},be.createRef=function(){return{current:null}},be.forwardRef=function(A){return{$$typeof:p,render:A}},be.isValidElement=I,be.lazy=function(A){return{$$typeof:y,_payload:{_status:-1,_result:A},_init:F}},be.memo=function(A,G){return{$$typeof:m,type:A,compare:G===void 0?null:G}},be.startTransition=function(A){var G=H.T,J={};H.T=J;try{var W=A(),re=H.S;re!==null&&re(J,W),typeof W=="object"&&W!==null&&typeof W.then=="function"&&W.then(ce,$)}catch(de){$(de)}finally{H.T=G}},be.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},be.use=function(A){return H.H.use(A)},be.useActionState=function(A,G,J){return H.H.useActionState(A,G,J)},be.useCallback=function(A,G){return H.H.useCallback(A,G)},be.useContext=function(A){return H.H.useContext(A)},be.useDebugValue=function(){},be.useDeferredValue=function(A,G){return H.H.useDeferredValue(A,G)},be.useEffect=function(A,G,J){var W=H.H;if(typeof J=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return W.useEffect(A,G)},be.useId=function(){return H.H.useId()},be.useImperativeHandle=function(A,G,J){return H.H.useImperativeHandle(A,G,J)},be.useInsertionEffect=function(A,G){return H.H.useInsertionEffect(A,G)},be.useLayoutEffect=function(A,G){return H.H.useLayoutEffect(A,G)},be.useMemo=function(A,G){return H.H.useMemo(A,G)},be.useOptimistic=function(A,G){return H.H.useOptimistic(A,G)},be.useReducer=function(A,G,J){return H.H.useReducer(A,G,J)},be.useRef=function(A){return H.H.useRef(A)},be.useState=function(A){return H.H.useState(A)},be.useSyncExternalStore=function(A,G,J){return H.H.useSyncExternalStore(A,G,J)},be.useTransition=function(){return H.H.useTransition()},be.version="19.1.4",be}var _y;function Kl(){return _y||(_y=1,Af.exports=vE()),Af.exports}var Nf={exports:{}},wt={};var zy;function xE(){if(zy)return wt;zy=1;var t=Kl();function a(g){var m="https://react.dev/errors/"+g;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+g+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var r={d:{f:s,r:function(){throw Error(a(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(g,m,y){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:g,containerInfo:m,implementation:y}}var f=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(g,m){if(g==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,wt.createPortal=function(g,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(a(299));return u(g,m,null,y)},wt.flushSync=function(g){var m=f.T,y=r.p;try{if(f.T=null,r.p=2,g)return g()}finally{f.T=m,r.p=y,r.d.f()}},wt.preconnect=function(g,m){typeof g=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(g,m))},wt.prefetchDNS=function(g){typeof g=="string"&&r.d.D(g)},wt.preinit=function(g,m){if(typeof g=="string"&&m&&typeof m.as=="string"){var y=m.as,v=p(y,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(g,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:b,fetchPriority:E}):y==="script"&&r.d.X(g,{crossOrigin:v,integrity:b,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},wt.preinitModule=function(g,m){if(typeof g=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=p(m.as,m.crossOrigin);r.d.M(g,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(g)},wt.preload=function(g,m){if(typeof g=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,v=p(y,m.crossOrigin);r.d.L(g,y,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},wt.preloadModule=function(g,m){if(typeof g=="string")if(m){var y=p(m.as,m.crossOrigin);r.d.m(g,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(g)},wt.requestFormReset=function(g){r.d.r(g)},wt.unstable_batchedUpdates=function(g,m){return g(m)},wt.useFormState=function(g,m,y){return f.H.useFormState(g,m,y)},wt.useFormStatus=function(){return f.H.useHostTransitionStatus()},wt.version="19.1.4",wt}var Vy;function K0(){if(Vy)return Nf.exports;Vy=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(a){console.error(a)}}return t(),Nf.exports=xE(),Nf.exports}var Ly;function bE(){if(Ly)return hr;Ly=1;var t=yE(),a=Kl(),s=K0();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var n=e,i=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(i=n.return),e=n.return;while(e)}return n.tag===3?i:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(r(188))}function g(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(r(188));return n!==e?null:e}for(var i=e,o=n;;){var c=i.return;if(c===null)break;var d=c.alternate;if(d===null){if(o=c.return,o!==null){i=o;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===i)return p(c),e;if(d===o)return p(c),n;d=d.sibling}throw Error(r(188))}if(i.return!==o.return)i=c,o=d;else{for(var x=!1,w=c.child;w;){if(w===i){x=!0,i=c,o=d;break}if(w===o){x=!0,o=c,i=d;break}w=w.sibling}if(!x){for(w=d.child;w;){if(w===i){x=!0,i=d,o=c;break}if(w===o){x=!0,o=d,i=c;break}w=w.sibling}if(!x)throw Error(r(189))}}if(i.alternate!==o)throw Error(r(190))}if(i.tag!==3)throw Error(r(188));return i.stateNode.current===i?e:n}function m(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=m(e),n!==null)return n;e=e.sibling}return null}var y=Object.assign,v=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),N=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),_=Symbol.for("react.consumer"),C=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),K=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),Q=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function ee(e){return e===null||typeof e!="object"?null:(e=te&&e[te]||e["@@iterator"],typeof e=="function"?e:null)}var ye=Symbol.for("react.client.reference");function he(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ye?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case S:return"Fragment";case M:return"Profiler";case N:return"StrictMode";case H:return"Suspense";case Z:return"SuspenseList";case I:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case C:return(e.displayName||"Context")+".Provider";case _:return(e._context.displayName||"Context")+".Consumer";case U:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case K:return n=e.displayName||null,n!==null?n:he(e.type)||"Memo";case V:n=e._payload,e=e._init;try{return he(e(n))}catch{}}return null}var fe=Array.isArray,L=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$={pending:!1,data:null,method:null,action:null},ce=[],A=-1;function G(e){return{current:e}}function J(e){0>A||(e.current=ce[A],ce[A]=null,A--)}function W(e,n){A++,ce[A]=e.current,e.current=n}var re=G(null),de=G(null),ie=G(null),Ge=G(null);function je(e,n){switch(W(ie,n),W(de,e),W(re,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?ay(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=ay(n),e=iy(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}J(re),W(re,e)}function Re(){J(re),J(de),J(ie)}function An(e){e.memoizedState!==null&&W(Ge,e);var n=re.current,i=iy(n,e.type);n!==i&&(W(de,e),W(re,i))}function Gt(e){de.current===e&&(J(re),J(de)),Ge.current===e&&(J(Ge),or._currentValue=$)}var ht=Object.prototype.hasOwnProperty,fn=t.unstable_scheduleCallback,tn=t.unstable_cancelCallback,oc=t.unstable_shouldYield,Lr=t.unstable_requestPaint,vt=t.unstable_now,q2=t.unstable_getCurrentPriorityLevel,Lh=t.unstable_ImmediatePriority,Bh=t.unstable_UserBlockingPriority,Br=t.unstable_NormalPriority,Y2=t.unstable_LowPriority,Uh=t.unstable_IdlePriority,X2=t.log,F2=t.unstable_setDisableYieldValue,ps=null,Rt=null;function Qn(e){if(typeof X2=="function"&&F2(e),Rt&&typeof Rt.setStrictMode=="function")try{Rt.setStrictMode(ps,e)}catch{}}var kt=Math.clz32?Math.clz32:Z2,K2=Math.log,Q2=Math.LN2;function Z2(e){return e>>>=0,e===0?32:31-(K2(e)/Q2|0)|0}var Ur=256,Pr=4194304;function Da(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Hr(e,n,i){var o=e.pendingLanes;if(o===0)return 0;var c=0,d=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var w=o&134217727;return w!==0?(o=w&~d,o!==0?c=Da(o):(x&=w,x!==0?c=Da(x):i||(i=w&~e,i!==0&&(c=Da(i))))):(w=o&~d,w!==0?c=Da(w):x!==0?c=Da(x):i||(i=o&~e,i!==0&&(c=Da(i)))),c===0?0:n!==0&&n!==c&&(n&d)===0&&(d=c&-c,i=n&-n,d>=i||d===32&&(i&4194048)!==0)?n:c}function gs(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function I2(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ph(){var e=Ur;return Ur<<=1,(Ur&4194048)===0&&(Ur=256),e}function Hh(){var e=Pr;return Pr<<=1,(Pr&62914560)===0&&(Pr=4194304),e}function lc(e){for(var n=[],i=0;31>i;i++)n.push(e);return n}function ys(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function $2(e,n,i,o,c,d){var x=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var w=e.entanglements,j=e.expirationTimes,z=e.hiddenUpdates;for(i=x&~i;0<i;){var q=31-kt(i),X=1<<q;w[q]=0,j[q]=-1;var B=z[q];if(B!==null)for(z[q]=null,q=0;q<B.length;q++){var P=B[q];P!==null&&(P.lane&=-536870913)}i&=~X}o!==0&&Gh(e,o,0),d!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=d&~(x&~n))}function Gh(e,n,i){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-kt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|i&4194090}function qh(e,n){var i=e.entangledLanes|=n;for(e=e.entanglements;i;){var o=31-kt(i),c=1<<o;c&n|e[o]&n&&(e[o]|=n),i&=~c}}function cc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function uc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Yh(){var e=F.p;return e!==0?e:(e=window.event,e===void 0?32:Ey(e.type))}function W2(e,n){var i=F.p;try{return F.p=e,n()}finally{F.p=i}}var Zn=Math.random().toString(36).slice(2),xt="__reactFiber$"+Zn,At="__reactProps$"+Zn,ri="__reactContainer$"+Zn,fc="__reactEvents$"+Zn,J2="__reactListeners$"+Zn,ew="__reactHandles$"+Zn,Xh="__reactResources$"+Zn,vs="__reactMarker$"+Zn;function dc(e){delete e[xt],delete e[At],delete e[fc],delete e[J2],delete e[ew]}function oi(e){var n=e[xt];if(n)return n;for(var i=e.parentNode;i;){if(n=i[ri]||i[xt]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(e=ly(e);e!==null;){if(i=e[xt])return i;e=ly(e)}return n}e=i,i=e.parentNode}return null}function li(e){if(e=e[xt]||e[ri]){var n=e.tag;if(n===5||n===6||n===13||n===26||n===27||n===3)return e}return null}function xs(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function ci(e){var n=e[Xh];return n||(n=e[Xh]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ot(e){e[vs]=!0}var Fh=new Set,Kh={};function Ra(e,n){ui(e,n),ui(e+"Capture",n)}function ui(e,n){for(Kh[e]=n,e=0;e<n.length;e++)Fh.add(n[e])}var tw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qh={},Zh={};function nw(e){return ht.call(Zh,e)?!0:ht.call(Qh,e)?!1:tw.test(e)?Zh[e]=!0:(Qh[e]=!0,!1)}function Gr(e,n,i){if(nw(n))if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+i)}}function qr(e,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+i)}}function Nn(e,n,i,o){if(o===null)e.removeAttribute(i);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(n,i,""+o)}}var hc,Ih;function fi(e){if(hc===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);hc=n&&n[1]||"",Ih=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hc+e+Ih}var mc=!1;function pc(e,n){if(!e||mc)return"";mc=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var X=function(){throw Error()};if(Object.defineProperty(X.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(X,[])}catch(P){var B=P}Reflect.construct(e,[],X)}else{try{X.call()}catch(P){B=P}e.call(X.prototype)}}else{try{throw Error()}catch(P){B=P}(X=e())&&typeof X.catch=="function"&&X.catch(function(){})}}catch(P){if(P&&B&&typeof P.stack=="string")return[P.stack,B.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),x=d[0],w=d[1];if(x&&w){var j=x.split(`
`),z=w.split(`
`);for(c=o=0;o<j.length&&!j[o].includes("DetermineComponentFrameRoot");)o++;for(;c<z.length&&!z[c].includes("DetermineComponentFrameRoot");)c++;if(o===j.length||c===z.length)for(o=j.length-1,c=z.length-1;1<=o&&0<=c&&j[o]!==z[c];)c--;for(;1<=o&&0<=c;o--,c--)if(j[o]!==z[c]){if(o!==1||c!==1)do if(o--,c--,0>c||j[o]!==z[c]){var q=`
`+j[o].replace(" at new "," at ");return e.displayName&&q.includes("<anonymous>")&&(q=q.replace("<anonymous>",e.displayName)),q}while(1<=o&&0<=c);break}}}finally{mc=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?fi(i):""}function aw(e){switch(e.tag){case 26:case 27:case 5:return fi(e.type);case 16:return fi("Lazy");case 13:return fi("Suspense");case 19:return fi("SuspenseList");case 0:case 15:return pc(e.type,!1);case 11:return pc(e.type.render,!1);case 1:return pc(e.type,!0);case 31:return fi("Activity");default:return""}}function $h(e){try{var n="";do n+=aw(e),e=e.return;while(e);return n}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}function qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wh(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function iw(e){var n=Wh(e)?"checked":"value",i=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),o=""+e[n];if(!e.hasOwnProperty(n)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var c=i.get,d=i.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){o=""+x,d.call(this,x)}}),Object.defineProperty(e,n,{enumerable:i.enumerable}),{getValue:function(){return o},setValue:function(x){o=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Yr(e){e._valueTracker||(e._valueTracker=iw(e))}function Jh(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var i=n.getValue(),o="";return e&&(o=Wh(e)?e.checked?"true":"false":e.value),e=o,e!==i?(n.setValue(e),!0):!1}function Xr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var sw=/[\n"\\]/g;function Yt(e){return e.replace(sw,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function gc(e,n,i,o,c,d,x,w){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+qt(n)):e.value!==""+qt(n)&&(e.value=""+qt(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?yc(e,x,qt(n)):i!=null?yc(e,x,qt(i)):o!=null&&e.removeAttribute("value"),c==null&&d!=null&&(e.defaultChecked=!!d),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+qt(w):e.removeAttribute("name")}function em(e,n,i,o,c,d,x,w){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),n!=null||i!=null){if(!(d!=="submit"&&d!=="reset"||n!=null))return;i=i!=null?""+qt(i):"",n=n!=null?""+qt(n):i,w||n===e.value||(e.value=n),e.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=w?e.checked:!!o,e.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x)}function yc(e,n,i){n==="number"&&Xr(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function di(e,n,i,o){if(e=e.options,n){n={};for(var c=0;c<i.length;c++)n["$"+i[c]]=!0;for(i=0;i<e.length;i++)c=n.hasOwnProperty("$"+e[i].value),e[i].selected!==c&&(e[i].selected=c),c&&o&&(e[i].defaultSelected=!0)}else{for(i=""+qt(i),n=null,c=0;c<e.length;c++){if(e[c].value===i){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function tm(e,n,i){if(n!=null&&(n=""+qt(n),n!==e.value&&(e.value=n),i==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=i!=null?""+qt(i):""}function nm(e,n,i,o){if(n==null){if(o!=null){if(i!=null)throw Error(r(92));if(fe(o)){if(1<o.length)throw Error(r(93));o=o[0]}i=o}i==null&&(i=""),n=i}i=qt(n),e.defaultValue=i,o=e.textContent,o===i&&o!==""&&o!==null&&(e.value=o)}function hi(e,n){if(n){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=n;return}}e.textContent=n}var rw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function am(e,n,i){var o=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,i):typeof i!="number"||i===0||rw.has(n)?n==="float"?e.cssFloat=i:e[n]=(""+i).trim():e[n]=i+"px"}function im(e,n,i){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,i!=null){for(var o in i)!i.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var c in n)o=n[c],n.hasOwnProperty(c)&&i[c]!==o&&am(e,c,o)}else for(var d in n)n.hasOwnProperty(d)&&am(e,d,n[d])}function vc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ow=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fr(e){return lw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var xc=null;function bc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mi=null,pi=null;function sm(e){var n=li(e);if(n&&(e=n.stateNode)){var i=e[At]||null;e:switch(e=n.stateNode,n.type){case"input":if(gc(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+Yt(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var o=i[n];if(o!==e&&o.form===e.form){var c=o[At]||null;if(!c)throw Error(r(90));gc(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<i.length;n++)o=i[n],o.form===e.form&&Jh(o)}break e;case"textarea":tm(e,i.value,i.defaultValue);break e;case"select":n=i.value,n!=null&&di(e,!!i.multiple,n,!1)}}}var wc=!1;function rm(e,n,i){if(wc)return e(n,i);wc=!0;try{var o=e(n);return o}finally{if(wc=!1,(mi!==null||pi!==null)&&(ko(),mi&&(n=mi,e=pi,pi=mi=null,sm(n),e)))for(n=0;n<e.length;n++)sm(e[n])}}function bs(e,n){var i=e.stateNode;if(i===null)return null;var o=i[At]||null;if(o===null)return null;i=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(r(231,n,typeof i));return i}var Mn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sc=!1;if(Mn)try{var ws={};Object.defineProperty(ws,"passive",{get:function(){Sc=!0}}),window.addEventListener("test",ws,ws),window.removeEventListener("test",ws,ws)}catch{Sc=!1}var In=null,Ec=null,Kr=null;function om(){if(Kr)return Kr;var e,n=Ec,i=n.length,o,c="value"in In?In.value:In.textContent,d=c.length;for(e=0;e<i&&n[e]===c[e];e++);var x=i-e;for(o=1;o<=x&&n[i-o]===c[d-o];o++);return Kr=c.slice(e,1<o?1-o:void 0)}function Qr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Zr(){return!0}function lm(){return!1}function Nt(e){function n(i,o,c,d,x){this._reactName=i,this._targetInst=c,this.type=o,this.nativeEvent=d,this.target=x,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(i=e[w],this[w]=i?i(d):d[w]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Zr:lm,this.isPropagationStopped=lm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Zr)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Zr)},persist:function(){},isPersistent:Zr}),n}var ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ir=Nt(ka),Ss=y({},ka,{view:0,detail:0}),cw=Nt(Ss),Tc,Ac,Es,$r=y({},Ss,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Es&&(Es&&e.type==="mousemove"?(Tc=e.screenX-Es.screenX,Ac=e.screenY-Es.screenY):Ac=Tc=0,Es=e),Tc)},movementY:function(e){return"movementY"in e?e.movementY:Ac}}),cm=Nt($r),uw=y({},$r,{dataTransfer:0}),fw=Nt(uw),dw=y({},Ss,{relatedTarget:0}),Nc=Nt(dw),hw=y({},ka,{animationName:0,elapsedTime:0,pseudoElement:0}),mw=Nt(hw),pw=y({},ka,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gw=Nt(pw),yw=y({},ka,{data:0}),um=Nt(yw),vw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ww(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=bw[e])?!!n[e]:!1}function Mc(){return ww}var Sw=y({},Ss,{key:function(e){if(e.key){var n=vw[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Qr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?xw[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mc,charCode:function(e){return e.type==="keypress"?Qr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Qr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ew=Nt(Sw),Tw=y({},$r,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fm=Nt(Tw),Aw=y({},Ss,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mc}),Nw=Nt(Aw),Mw=y({},ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),jw=Nt(Mw),Cw=y({},$r,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Dw=Nt(Cw),Rw=y({},ka,{newState:0,oldState:0}),kw=Nt(Rw),Ow=[9,13,27,32],jc=Mn&&"CompositionEvent"in window,Ts=null;Mn&&"documentMode"in document&&(Ts=document.documentMode);var _w=Mn&&"TextEvent"in window&&!Ts,dm=Mn&&(!jc||Ts&&8<Ts&&11>=Ts),hm=" ",mm=!1;function pm(e,n){switch(e){case"keyup":return Ow.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gi=!1;function zw(e,n){switch(e){case"compositionend":return gm(n);case"keypress":return n.which!==32?null:(mm=!0,hm);case"textInput":return e=n.data,e===hm&&mm?null:e;default:return null}}function Vw(e,n){if(gi)return e==="compositionend"||!jc&&pm(e,n)?(e=om(),Kr=Ec=In=null,gi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return dm&&n.locale!=="ko"?null:n.data;default:return null}}var Lw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ym(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Lw[e.type]:n==="textarea"}function vm(e,n,i,o){mi?pi?pi.push(o):pi=[o]:mi=o,n=Bo(n,"onChange"),0<n.length&&(i=new Ir("onChange","change",null,i,o),e.push({event:i,listeners:n}))}var As=null,Ns=null;function Bw(e){Wg(e,0)}function Wr(e){var n=xs(e);if(Jh(n))return e}function xm(e,n){if(e==="change")return n}var bm=!1;if(Mn){var Cc;if(Mn){var Dc="oninput"in document;if(!Dc){var wm=document.createElement("div");wm.setAttribute("oninput","return;"),Dc=typeof wm.oninput=="function"}Cc=Dc}else Cc=!1;bm=Cc&&(!document.documentMode||9<document.documentMode)}function Sm(){As&&(As.detachEvent("onpropertychange",Em),Ns=As=null)}function Em(e){if(e.propertyName==="value"&&Wr(Ns)){var n=[];vm(n,Ns,e,bc(e)),rm(Bw,n)}}function Uw(e,n,i){e==="focusin"?(Sm(),As=n,Ns=i,As.attachEvent("onpropertychange",Em)):e==="focusout"&&Sm()}function Pw(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Wr(Ns)}function Hw(e,n){if(e==="click")return Wr(n)}function Gw(e,n){if(e==="input"||e==="change")return Wr(n)}function qw(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ot=typeof Object.is=="function"?Object.is:qw;function Ms(e,n){if(Ot(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var i=Object.keys(e),o=Object.keys(n);if(i.length!==o.length)return!1;for(o=0;o<i.length;o++){var c=i[o];if(!ht.call(n,c)||!Ot(e[c],n[c]))return!1}return!0}function Tm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Am(e,n){var i=Tm(e);e=0;for(var o;i;){if(i.nodeType===3){if(o=e+i.textContent.length,e<=n&&o>=n)return{node:i,offset:n-e};e=o}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Tm(i)}}function Nm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Nm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Mm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Xr(e.document);n instanceof e.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)e=n.contentWindow;else break;n=Xr(e.document)}return n}function Rc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Yw=Mn&&"documentMode"in document&&11>=document.documentMode,yi=null,kc=null,js=null,Oc=!1;function jm(e,n,i){var o=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Oc||yi==null||yi!==Xr(o)||(o=yi,"selectionStart"in o&&Rc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),js&&Ms(js,o)||(js=o,o=Bo(kc,"onSelect"),0<o.length&&(n=new Ir("onSelect","select",null,n,i),e.push({event:n,listeners:o}),n.target=yi)))}function Oa(e,n){var i={};return i[e.toLowerCase()]=n.toLowerCase(),i["Webkit"+e]="webkit"+n,i["Moz"+e]="moz"+n,i}var vi={animationend:Oa("Animation","AnimationEnd"),animationiteration:Oa("Animation","AnimationIteration"),animationstart:Oa("Animation","AnimationStart"),transitionrun:Oa("Transition","TransitionRun"),transitionstart:Oa("Transition","TransitionStart"),transitioncancel:Oa("Transition","TransitionCancel"),transitionend:Oa("Transition","TransitionEnd")},_c={},Cm={};Mn&&(Cm=document.createElement("div").style,"AnimationEvent"in window||(delete vi.animationend.animation,delete vi.animationiteration.animation,delete vi.animationstart.animation),"TransitionEvent"in window||delete vi.transitionend.transition);function _a(e){if(_c[e])return _c[e];if(!vi[e])return e;var n=vi[e],i;for(i in n)if(n.hasOwnProperty(i)&&i in Cm)return _c[e]=n[i];return e}var Dm=_a("animationend"),Rm=_a("animationiteration"),km=_a("animationstart"),Xw=_a("transitionrun"),Fw=_a("transitionstart"),Kw=_a("transitioncancel"),Om=_a("transitionend"),_m=new Map,zc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zc.push("scrollEnd");function nn(e,n){_m.set(e,n),Ra(n,[e])}var zm=new WeakMap;function Xt(e,n){if(typeof e=="object"&&e!==null){var i=zm.get(e);return i!==void 0?i:(n={value:e,source:n,stack:$h(n)},zm.set(e,n),n)}return{value:e,source:n,stack:$h(n)}}var Ft=[],xi=0,Vc=0;function Jr(){for(var e=xi,n=Vc=xi=0;n<e;){var i=Ft[n];Ft[n++]=null;var o=Ft[n];Ft[n++]=null;var c=Ft[n];Ft[n++]=null;var d=Ft[n];if(Ft[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}d!==0&&Vm(i,c,d)}}function eo(e,n,i,o){Ft[xi++]=e,Ft[xi++]=n,Ft[xi++]=i,Ft[xi++]=o,Vc|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Lc(e,n,i,o){return eo(e,n,i,o),to(e)}function bi(e,n){return eo(e,null,null,n),to(e)}function Vm(e,n,i){e.lanes|=i;var o=e.alternate;o!==null&&(o.lanes|=i);for(var c=!1,d=e.return;d!==null;)d.childLanes|=i,o=d.alternate,o!==null&&(o.childLanes|=i),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(c=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,c&&n!==null&&(c=31-kt(i),e=d.hiddenUpdates,o=e[c],o===null?e[c]=[n]:o.push(n),n.lane=i|536870912),d):null}function to(e){if(50<Js)throw Js=0,qu=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var wi={};function Qw(e,n,i,o){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _t(e,n,i,o){return new Qw(e,n,i,o)}function Bc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function jn(e,n){var i=e.alternate;return i===null?(i=_t(e.tag,n,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=n,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,n=e.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function Lm(e,n){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,n=i.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function no(e,n,i,o,c,d){var x=0;if(o=e,typeof e=="function")Bc(e)&&(x=1);else if(typeof e=="string")x=IS(e,i,re.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case I:return e=_t(31,i,n,c),e.elementType=I,e.lanes=d,e;case S:return za(i.children,c,d,n);case N:x=8,c|=24;break;case M:return e=_t(12,i,n,c|2),e.elementType=M,e.lanes=d,e;case H:return e=_t(13,i,n,c),e.elementType=H,e.lanes=d,e;case Z:return e=_t(19,i,n,c),e.elementType=Z,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case R:case C:x=10;break e;case _:x=9;break e;case U:x=11;break e;case K:x=14;break e;case V:x=16,o=null;break e}x=29,i=Error(r(130,e===null?"null":typeof e,"")),o=null}return n=_t(x,i,n,c),n.elementType=e,n.type=o,n.lanes=d,n}function za(e,n,i,o){return e=_t(7,e,o,n),e.lanes=i,e}function Uc(e,n,i){return e=_t(6,e,null,n),e.lanes=i,e}function Pc(e,n,i){return n=_t(4,e.children!==null?e.children:[],e.key,n),n.lanes=i,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Si=[],Ei=0,ao=null,io=0,Kt=[],Qt=0,Va=null,Cn=1,Dn="";function La(e,n){Si[Ei++]=io,Si[Ei++]=ao,ao=e,io=n}function Bm(e,n,i){Kt[Qt++]=Cn,Kt[Qt++]=Dn,Kt[Qt++]=Va,Va=e;var o=Cn;e=Dn;var c=32-kt(o)-1;o&=~(1<<c),i+=1;var d=32-kt(n)+c;if(30<d){var x=c-c%5;d=(o&(1<<x)-1).toString(32),o>>=x,c-=x,Cn=1<<32-kt(n)+c|i<<c|o,Dn=d+e}else Cn=1<<d|i<<c|o,Dn=e}function Hc(e){e.return!==null&&(La(e,1),Bm(e,1,0))}function Gc(e){for(;e===ao;)ao=Si[--Ei],Si[Ei]=null,io=Si[--Ei],Si[Ei]=null;for(;e===Va;)Va=Kt[--Qt],Kt[Qt]=null,Dn=Kt[--Qt],Kt[Qt]=null,Cn=Kt[--Qt],Kt[Qt]=null}var St=null,Ye=null,De=!1,Ba=null,dn=!1,qc=Error(r(519));function Ua(e){var n=Error(r(418,""));throw Rs(Xt(n,e)),qc}function Um(e){var n=e.stateNode,i=e.type,o=e.memoizedProps;switch(n[xt]=e,n[At]=o,i){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(i=0;i<tr.length;i++)Ae(tr[i],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),em(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0),Yr(n);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),nm(n,o.value,o.defaultValue,o.children),Yr(n)}i=o.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||o.suppressHydrationWarning===!0||ny(n.textContent,i)?(o.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),o.onScroll!=null&&Ae("scroll",n),o.onScrollEnd!=null&&Ae("scrollend",n),o.onClick!=null&&(n.onclick=Uo),n=!0):n=!1,n||Ua(e)}function Pm(e){for(St=e.return;St;)switch(St.tag){case 5:case 13:dn=!1;return;case 27:case 3:dn=!0;return;default:St=St.return}}function Cs(e){if(e!==St)return!1;if(!De)return Pm(e),De=!0,!1;var n=e.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||rf(e.type,e.memoizedProps)),i=!i),i&&Ye&&Ua(e),Pm(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8)if(i=e.data,i==="/$"){if(n===0){Ye=sn(e.nextSibling);break e}n--}else i!=="$"&&i!=="$!"&&i!=="$?"||n++;e=e.nextSibling}Ye=null}}else n===27?(n=Ye,da(e.type)?(e=uf,uf=null,Ye=e):Ye=n):Ye=St?sn(e.stateNode.nextSibling):null;return!0}function Ds(){Ye=St=null,De=!1}function Hm(){var e=Ba;return e!==null&&(Ct===null?Ct=e:Ct.push.apply(Ct,e),Ba=null),e}function Rs(e){Ba===null?Ba=[e]:Ba.push(e)}var Yc=G(null),Pa=null,Rn=null;function $n(e,n,i){W(Yc,n._currentValue),n._currentValue=i}function kn(e){e._currentValue=Yc.current,J(Yc)}function Xc(e,n,i){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===i)break;e=e.return}}function Fc(e,n,i,o){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var d=c.dependencies;if(d!==null){var x=c.child;d=d.firstContext;e:for(;d!==null;){var w=d;d=c;for(var j=0;j<n.length;j++)if(w.context===n[j]){d.lanes|=i,w=d.alternate,w!==null&&(w.lanes|=i),Xc(d.return,i,e),o||(x=null);break e}d=w.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=i,d=x.alternate,d!==null&&(d.lanes|=i),Xc(x,i,e),x=null}else x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function ks(e,n,i,o){e=null;for(var c=n,d=!1;c!==null;){if(!d){if((c.flags&524288)!==0)d=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var w=c.type;Ot(c.pendingProps.value,x.value)||(e!==null?e.push(w):e=[w])}}else if(c===Ge.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(or):e=[or])}c=c.return}e!==null&&Fc(n,e,i,o),n.flags|=262144}function so(e){for(e=e.firstContext;e!==null;){if(!Ot(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ha(e){Pa=e,Rn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function bt(e){return Gm(Pa,e)}function ro(e,n){return Pa===null&&Ha(e),Gm(e,n)}function Gm(e,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},Rn===null){if(e===null)throw Error(r(308));Rn=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Rn=Rn.next=n;return i}var Zw=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(i,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(i){return i()})}},Iw=t.unstable_scheduleCallback,$w=t.unstable_NormalPriority,nt={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kc(){return{controller:new Zw,data:new Map,refCount:0}}function Os(e){e.refCount--,e.refCount===0&&Iw($w,function(){e.controller.abort()})}var _s=null,Qc=0,Ti=0,Ai=null;function Ww(e,n){if(_s===null){var i=_s=[];Qc=0,Ti=Iu(),Ai={status:"pending",value:void 0,then:function(o){i.push(o)}}}return Qc++,n.then(qm,qm),n}function qm(){if(--Qc===0&&_s!==null){Ai!==null&&(Ai.status="fulfilled");var e=_s;_s=null,Ti=0,Ai=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Jw(e,n){var i=[],o={status:"pending",value:null,reason:null,then:function(c){i.push(c)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<i.length;c++)(0,i[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<i.length;c++)(0,i[c])(void 0)}),o}var Ym=L.S;L.S=function(e,n){typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ww(e,n),Ym!==null&&Ym(e,n)};var Ga=G(null);function Zc(){var e=Ga.current;return e!==null?e:Pe.pooledCache}function oo(e,n){n===null?W(Ga,Ga.current):W(Ga,n.pool)}function Xm(){var e=Zc();return e===null?null:{parent:nt._currentValue,pool:e}}var zs=Error(r(460)),Fm=Error(r(474)),lo=Error(r(542)),Ic={then:function(){}};function Km(e){return e=e.status,e==="fulfilled"||e==="rejected"}function co(){}function Qm(e,n,i){switch(i=e[i],i===void 0?e.push(n):i!==n&&(n.then(co,co),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Im(e),e;default:if(typeof n.status=="string")n.then(co,co);else{if(e=Pe,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Im(e),e}throw Vs=n,zs}}var Vs=null;function Zm(){if(Vs===null)throw Error(r(459));var e=Vs;return Vs=null,e}function Im(e){if(e===zs||e===lo)throw Error(r(483))}var Wn=!1;function $c(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Jn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ea(e,n,i){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ke&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=to(e),Vm(e,null,i),n}return eo(e,o,n,i),to(e)}function Ls(e,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,i|=o,n.lanes=i,qh(e,i)}}function Jc(e,n){var i=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,i===o)){var c=null,d=null;if(i=i.firstBaseUpdate,i!==null){do{var x={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};d===null?c=d=x:d=d.next=x,i=i.next}while(i!==null);d===null?c=d=n:d=d.next=n}else c=d=n;i={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=n:e.next=n,i.lastBaseUpdate=n}var eu=!1;function Bs(){if(eu){var e=Ai;if(e!==null)throw e}}function Us(e,n,i,o){eu=!1;var c=e.updateQueue;Wn=!1;var d=c.firstBaseUpdate,x=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var j=w,z=j.next;j.next=null,x===null?d=z:x.next=z,x=j;var q=e.alternate;q!==null&&(q=q.updateQueue,w=q.lastBaseUpdate,w!==x&&(w===null?q.firstBaseUpdate=z:w.next=z,q.lastBaseUpdate=j))}if(d!==null){var X=c.baseState;x=0,q=z=j=null,w=d;do{var B=w.lane&-536870913,P=B!==w.lane;if(P?(Me&B)===B:(o&B)===B){B!==0&&B===Ti&&(eu=!0),q!==null&&(q=q.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var ve=e,me=w;B=n;var Ve=i;switch(me.tag){case 1:if(ve=me.payload,typeof ve=="function"){X=ve.call(Ve,X,B);break e}X=ve;break e;case 3:ve.flags=ve.flags&-65537|128;case 0:if(ve=me.payload,B=typeof ve=="function"?ve.call(Ve,X,B):ve,B==null)break e;X=y({},X,B);break e;case 2:Wn=!0}}B=w.callback,B!==null&&(e.flags|=64,P&&(e.flags|=8192),P=c.callbacks,P===null?c.callbacks=[B]:P.push(B))}else P={lane:B,tag:w.tag,payload:w.payload,callback:w.callback,next:null},q===null?(z=q=P,j=X):q=q.next=P,x|=B;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;P=w,w=P.next,P.next=null,c.lastBaseUpdate=P,c.shared.pending=null}}while(!0);q===null&&(j=X),c.baseState=j,c.firstBaseUpdate=z,c.lastBaseUpdate=q,d===null&&(c.shared.lanes=0),la|=x,e.lanes=x,e.memoizedState=X}}function $m(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Wm(e,n){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)$m(i[e],n)}var Ni=G(null),uo=G(0);function Jm(e,n){e=Un,W(uo,e),W(Ni,n),Un=e|n.baseLanes}function tu(){W(uo,Un),W(Ni,Ni.current)}function nu(){Un=uo.current,J(Ni),J(uo)}var ta=0,we=null,_e=null,Ie=null,fo=!1,Mi=!1,qa=!1,ho=0,Ps=0,ji=null,eS=0;function Qe(){throw Error(r(321))}function au(e,n){if(n===null)return!1;for(var i=0;i<n.length&&i<e.length;i++)if(!Ot(e[i],n[i]))return!1;return!0}function iu(e,n,i,o,c,d){return ta=d,we=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,L.H=e===null||e.memoizedState===null?Vp:Lp,qa=!1,d=i(o,c),qa=!1,Mi&&(d=tp(n,i,o,c)),ep(e),d}function ep(e){L.H=xo;var n=_e!==null&&_e.next!==null;if(ta=0,Ie=_e=we=null,fo=!1,Ps=0,ji=null,n)throw Error(r(300));e===null||lt||(e=e.dependencies,e!==null&&so(e)&&(lt=!0))}function tp(e,n,i,o){we=e;var c=0;do{if(Mi&&(ji=null),Ps=0,Mi=!1,25<=c)throw Error(r(301));if(c+=1,Ie=_e=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}L.H=oS,d=n(i,o)}while(Mi);return d}function tS(){var e=L.H,n=e.useState()[0];return n=typeof n.then=="function"?Hs(n):n,e=e.useState()[0],(_e!==null?_e.memoizedState:null)!==e&&(we.flags|=1024),n}function su(){var e=ho!==0;return ho=0,e}function ru(e,n,i){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i}function ou(e){if(fo){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}fo=!1}ta=0,Ie=_e=we=null,Mi=!1,Ps=ho=0,ji=null}function Mt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ie===null?we.memoizedState=Ie=e:Ie=Ie.next=e,Ie}function $e(){if(_e===null){var e=we.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var n=Ie===null?we.memoizedState:Ie.next;if(n!==null)Ie=n,_e=e;else{if(e===null)throw we.alternate===null?Error(r(467)):Error(r(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},Ie===null?we.memoizedState=Ie=e:Ie=Ie.next=e}return Ie}function lu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Hs(e){var n=Ps;return Ps+=1,ji===null&&(ji=[]),e=Qm(ji,e,n),n=we,(Ie===null?n.memoizedState:Ie.next)===null&&(n=n.alternate,L.H=n===null||n.memoizedState===null?Vp:Lp),e}function mo(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Hs(e);if(e.$$typeof===C)return bt(e)}throw Error(r(438,String(e)))}function cu(e){var n=null,i=we.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var o=we.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=lu(),we.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(e),o=0;o<e;o++)i[o]=Q;return n.index++,i}function On(e,n){return typeof n=="function"?n(e):n}function po(e){var n=$e();return uu(n,_e,e)}function uu(e,n,i){var o=e.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=i;var c=e.baseQueue,d=o.pending;if(d!==null){if(c!==null){var x=c.next;c.next=d.next,d.next=x}n.baseQueue=c=d,o.pending=null}if(d=e.baseState,c===null)e.memoizedState=d;else{n=c.next;var w=x=null,j=null,z=n,q=!1;do{var X=z.lane&-536870913;if(X!==z.lane?(Me&X)===X:(ta&X)===X){var B=z.revertLane;if(B===0)j!==null&&(j=j.next={lane:0,revertLane:0,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),X===Ti&&(q=!0);else if((ta&B)===B){z=z.next,B===Ti&&(q=!0);continue}else X={lane:0,revertLane:z.revertLane,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},j===null?(w=j=X,x=d):j=j.next=X,we.lanes|=B,la|=B;X=z.action,qa&&i(d,X),d=z.hasEagerState?z.eagerState:i(d,X)}else B={lane:X,revertLane:z.revertLane,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},j===null?(w=j=B,x=d):j=j.next=B,we.lanes|=X,la|=X;z=z.next}while(z!==null&&z!==n);if(j===null?x=d:j.next=w,!Ot(d,e.memoizedState)&&(lt=!0,q&&(i=Ai,i!==null)))throw i;e.memoizedState=d,e.baseState=x,e.baseQueue=j,o.lastRenderedState=d}return c===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function fu(e){var n=$e(),i=n.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=e;var o=i.dispatch,c=i.pending,d=n.memoizedState;if(c!==null){i.pending=null;var x=c=c.next;do d=e(d,x.action),x=x.next;while(x!==c);Ot(d,n.memoizedState)||(lt=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),i.lastRenderedState=d}return[d,o]}function np(e,n,i){var o=we,c=$e(),d=De;if(d){if(i===void 0)throw Error(r(407));i=i()}else i=n();var x=!Ot((_e||c).memoizedState,i);x&&(c.memoizedState=i,lt=!0),c=c.queue;var w=sp.bind(null,o,c,e);if(Gs(2048,8,w,[e]),c.getSnapshot!==n||x||Ie!==null&&Ie.memoizedState.tag&1){if(o.flags|=2048,Ci(9,go(),ip.bind(null,o,c,i,n),null),Pe===null)throw Error(r(349));d||(ta&124)!==0||ap(o,n,i)}return i}function ap(e,n,i){e.flags|=16384,e={getSnapshot:n,value:i},n=we.updateQueue,n===null?(n=lu(),we.updateQueue=n,n.stores=[e]):(i=n.stores,i===null?n.stores=[e]:i.push(e))}function ip(e,n,i,o){n.value=i,n.getSnapshot=o,rp(n)&&op(e)}function sp(e,n,i){return i(function(){rp(n)&&op(e)})}function rp(e){var n=e.getSnapshot;e=e.value;try{var i=n();return!Ot(e,i)}catch{return!0}}function op(e){var n=bi(e,2);n!==null&&Ut(n,e,2)}function du(e){var n=Mt();if(typeof e=="function"){var i=e;if(e=i(),qa){Qn(!0);try{i()}finally{Qn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:On,lastRenderedState:e},n}function lp(e,n,i,o){return e.baseState=i,uu(e,_e,typeof o=="function"?o:On)}function nS(e,n,i,o,c){if(vo(e))throw Error(r(485));if(e=n.action,e!==null){var d={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){d.listeners.push(x)}};L.T!==null?i(!0):d.isTransition=!1,o(d),i=n.pending,i===null?(d.next=n.pending=d,cp(n,d)):(d.next=i.next,n.pending=i.next=d)}}function cp(e,n){var i=n.action,o=n.payload,c=e.state;if(n.isTransition){var d=L.T,x={};L.T=x;try{var w=i(c,o),j=L.S;j!==null&&j(x,w),up(e,n,w)}catch(z){hu(e,n,z)}finally{L.T=d}}else try{d=i(c,o),up(e,n,d)}catch(z){hu(e,n,z)}}function up(e,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(o){fp(e,n,o)},function(o){return hu(e,n,o)}):fp(e,n,i)}function fp(e,n,i){n.status="fulfilled",n.value=i,dp(n),e.state=i,n=e.pending,n!==null&&(i=n.next,i===n?e.pending=null:(i=i.next,n.next=i,cp(e,i)))}function hu(e,n,i){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=i,dp(n),n=n.next;while(n!==o)}e.action=null}function dp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function hp(e,n){return n}function mp(e,n){if(De){var i=Pe.formState;if(i!==null){e:{var o=we;if(De){if(Ye){t:{for(var c=Ye,d=dn;c.nodeType!==8;){if(!d){c=null;break t}if(c=sn(c.nextSibling),c===null){c=null;break t}}d=c.data,c=d==="F!"||d==="F"?c:null}if(c){Ye=sn(c.nextSibling),o=c.data==="F!";break e}}Ua(o)}o=!1}o&&(n=i[0])}}return i=Mt(),i.memoizedState=i.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hp,lastRenderedState:n},i.queue=o,i=Op.bind(null,we,o),o.dispatch=i,o=du(!1),d=vu.bind(null,we,!1,o.queue),o=Mt(),c={state:n,dispatch:null,action:e,pending:null},o.queue=c,i=nS.bind(null,we,c,d,i),c.dispatch=i,o.memoizedState=e,[n,i,!1]}function pp(e){var n=$e();return gp(n,_e,e)}function gp(e,n,i){if(n=uu(e,n,hp)[0],e=po(On)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Hs(n)}catch(x){throw x===zs?lo:x}else o=n;n=$e();var c=n.queue,d=c.dispatch;return i!==n.memoizedState&&(we.flags|=2048,Ci(9,go(),aS.bind(null,c,i),null)),[o,d,e]}function aS(e,n){e.action=n}function yp(e){var n=$e(),i=_e;if(i!==null)return gp(n,i,e);$e(),n=n.memoizedState,i=$e();var o=i.queue.dispatch;return i.memoizedState=e,[n,o,!1]}function Ci(e,n,i,o){return e={tag:e,create:i,deps:o,inst:n,next:null},n=we.updateQueue,n===null&&(n=lu(),we.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=e.next=e:(o=i.next,i.next=e,e.next=o,n.lastEffect=e),e}function go(){return{destroy:void 0,resource:void 0}}function vp(){return $e().memoizedState}function yo(e,n,i,o){var c=Mt();o=o===void 0?null:o,we.flags|=e,c.memoizedState=Ci(1|n,go(),i,o)}function Gs(e,n,i,o){var c=$e();o=o===void 0?null:o;var d=c.memoizedState.inst;_e!==null&&o!==null&&au(o,_e.memoizedState.deps)?c.memoizedState=Ci(n,d,i,o):(we.flags|=e,c.memoizedState=Ci(1|n,d,i,o))}function xp(e,n){yo(8390656,8,e,n)}function bp(e,n){Gs(2048,8,e,n)}function wp(e,n){return Gs(4,2,e,n)}function Sp(e,n){return Gs(4,4,e,n)}function Ep(e,n){if(typeof n=="function"){e=e();var i=n(e);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Tp(e,n,i){i=i!=null?i.concat([e]):null,Gs(4,4,Ep.bind(null,n,e),i)}function mu(){}function Ap(e,n){var i=$e();n=n===void 0?null:n;var o=i.memoizedState;return n!==null&&au(n,o[1])?o[0]:(i.memoizedState=[e,n],e)}function Np(e,n){var i=$e();n=n===void 0?null:n;var o=i.memoizedState;if(n!==null&&au(n,o[1]))return o[0];if(o=e(),qa){Qn(!0);try{e()}finally{Qn(!1)}}return i.memoizedState=[o,n],o}function pu(e,n,i){return i===void 0||(ta&1073741824)!==0?e.memoizedState=n:(e.memoizedState=i,e=Cg(),we.lanes|=e,la|=e,i)}function Mp(e,n,i,o){return Ot(i,n)?i:Ni.current!==null?(e=pu(e,i,o),Ot(e,n)||(lt=!0),e):(ta&42)===0?(lt=!0,e.memoizedState=i):(e=Cg(),we.lanes|=e,la|=e,n)}function jp(e,n,i,o,c){var d=F.p;F.p=d!==0&&8>d?d:8;var x=L.T,w={};L.T=w,vu(e,!1,n,i);try{var j=c(),z=L.S;if(z!==null&&z(w,j),j!==null&&typeof j=="object"&&typeof j.then=="function"){var q=Jw(j,o);qs(e,n,q,Bt(e))}else qs(e,n,o,Bt(e))}catch(X){qs(e,n,{then:function(){},status:"rejected",reason:X},Bt())}finally{F.p=d,L.T=x}}function iS(){}function gu(e,n,i,o){if(e.tag!==5)throw Error(r(476));var c=Cp(e).queue;jp(e,c,n,$,i===null?iS:function(){return Dp(e),i(o)})}function Cp(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:$,baseState:$,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:On,lastRenderedState:$},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:On,lastRenderedState:i},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Dp(e){var n=Cp(e).next.queue;qs(e,n,{},Bt())}function yu(){return bt(or)}function Rp(){return $e().memoizedState}function kp(){return $e().memoizedState}function sS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var i=Bt();e=Jn(i);var o=ea(n,e,i);o!==null&&(Ut(o,n,i),Ls(o,n,i)),n={cache:Kc()},e.payload=n;return}n=n.return}}function rS(e,n,i){var o=Bt();i={lane:o,revertLane:0,action:i,hasEagerState:!1,eagerState:null,next:null},vo(e)?_p(n,i):(i=Lc(e,n,i,o),i!==null&&(Ut(i,e,o),zp(i,n,o)))}function Op(e,n,i){var o=Bt();qs(e,n,i,o)}function qs(e,n,i,o){var c={lane:o,revertLane:0,action:i,hasEagerState:!1,eagerState:null,next:null};if(vo(e))_p(n,c);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var x=n.lastRenderedState,w=d(x,i);if(c.hasEagerState=!0,c.eagerState=w,Ot(w,x))return eo(e,n,c,0),Pe===null&&Jr(),!1}catch{}if(i=Lc(e,n,c,o),i!==null)return Ut(i,e,o),zp(i,n,o),!0}return!1}function vu(e,n,i,o){if(o={lane:2,revertLane:Iu(),action:o,hasEagerState:!1,eagerState:null,next:null},vo(e)){if(n)throw Error(r(479))}else n=Lc(e,i,o,2),n!==null&&Ut(n,e,2)}function vo(e){var n=e.alternate;return e===we||n!==null&&n===we}function _p(e,n){Mi=fo=!0;var i=e.pending;i===null?n.next=n:(n.next=i.next,i.next=n),e.pending=n}function zp(e,n,i){if((i&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,i|=o,n.lanes=i,qh(e,i)}}var xo={readContext:bt,use:mo,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe},Vp={readContext:bt,use:mo,useCallback:function(e,n){return Mt().memoizedState=[e,n===void 0?null:n],e},useContext:bt,useEffect:xp,useImperativeHandle:function(e,n,i){i=i!=null?i.concat([e]):null,yo(4194308,4,Ep.bind(null,n,e),i)},useLayoutEffect:function(e,n){return yo(4194308,4,e,n)},useInsertionEffect:function(e,n){yo(4,2,e,n)},useMemo:function(e,n){var i=Mt();n=n===void 0?null:n;var o=e();if(qa){Qn(!0);try{e()}finally{Qn(!1)}}return i.memoizedState=[o,n],o},useReducer:function(e,n,i){var o=Mt();if(i!==void 0){var c=i(n);if(qa){Qn(!0);try{i(n)}finally{Qn(!1)}}}else c=n;return o.memoizedState=o.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},o.queue=e,e=e.dispatch=rS.bind(null,we,e),[o.memoizedState,e]},useRef:function(e){var n=Mt();return e={current:e},n.memoizedState=e},useState:function(e){e=du(e);var n=e.queue,i=Op.bind(null,we,n);return n.dispatch=i,[e.memoizedState,i]},useDebugValue:mu,useDeferredValue:function(e,n){var i=Mt();return pu(i,e,n)},useTransition:function(){var e=du(!1);return e=jp.bind(null,we,e.queue,!0,!1),Mt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,i){var o=we,c=Mt();if(De){if(i===void 0)throw Error(r(407));i=i()}else{if(i=n(),Pe===null)throw Error(r(349));(Me&124)!==0||ap(o,n,i)}c.memoizedState=i;var d={value:i,getSnapshot:n};return c.queue=d,xp(sp.bind(null,o,d,e),[e]),o.flags|=2048,Ci(9,go(),ip.bind(null,o,d,i,n),null),i},useId:function(){var e=Mt(),n=Pe.identifierPrefix;if(De){var i=Dn,o=Cn;i=(o&~(1<<32-kt(o)-1)).toString(32)+i,n="«"+n+"R"+i,i=ho++,0<i&&(n+="H"+i.toString(32)),n+="»"}else i=eS++,n="«"+n+"r"+i.toString(32)+"»";return e.memoizedState=n},useHostTransitionStatus:yu,useFormState:mp,useActionState:mp,useOptimistic:function(e){var n=Mt();n.memoizedState=n.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=vu.bind(null,we,!0,i),i.dispatch=n,[e,n]},useMemoCache:cu,useCacheRefresh:function(){return Mt().memoizedState=sS.bind(null,we)}},Lp={readContext:bt,use:mo,useCallback:Ap,useContext:bt,useEffect:bp,useImperativeHandle:Tp,useInsertionEffect:wp,useLayoutEffect:Sp,useMemo:Np,useReducer:po,useRef:vp,useState:function(){return po(On)},useDebugValue:mu,useDeferredValue:function(e,n){var i=$e();return Mp(i,_e.memoizedState,e,n)},useTransition:function(){var e=po(On)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:Hs(e),n]},useSyncExternalStore:np,useId:Rp,useHostTransitionStatus:yu,useFormState:pp,useActionState:pp,useOptimistic:function(e,n){var i=$e();return lp(i,_e,e,n)},useMemoCache:cu,useCacheRefresh:kp},oS={readContext:bt,use:mo,useCallback:Ap,useContext:bt,useEffect:bp,useImperativeHandle:Tp,useInsertionEffect:wp,useLayoutEffect:Sp,useMemo:Np,useReducer:fu,useRef:vp,useState:function(){return fu(On)},useDebugValue:mu,useDeferredValue:function(e,n){var i=$e();return _e===null?pu(i,e,n):Mp(i,_e.memoizedState,e,n)},useTransition:function(){var e=fu(On)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:Hs(e),n]},useSyncExternalStore:np,useId:Rp,useHostTransitionStatus:yu,useFormState:yp,useActionState:yp,useOptimistic:function(e,n){var i=$e();return _e!==null?lp(i,_e,e,n):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:cu,useCacheRefresh:kp},Di=null,Ys=0;function bo(e){var n=Ys;return Ys+=1,Di===null&&(Di=[]),Qm(Di,e,n)}function Xs(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function wo(e,n){throw n.$$typeof===v?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Bp(e){var n=e._init;return n(e._payload)}function Up(e){function n(k,D){if(e){var O=k.deletions;O===null?(k.deletions=[D],k.flags|=16):O.push(D)}}function i(k,D){if(!e)return null;for(;D!==null;)n(k,D),D=D.sibling;return null}function o(k){for(var D=new Map;k!==null;)k.key!==null?D.set(k.key,k):D.set(k.index,k),k=k.sibling;return D}function c(k,D){return k=jn(k,D),k.index=0,k.sibling=null,k}function d(k,D,O){return k.index=O,e?(O=k.alternate,O!==null?(O=O.index,O<D?(k.flags|=67108866,D):O):(k.flags|=67108866,D)):(k.flags|=1048576,D)}function x(k){return e&&k.alternate===null&&(k.flags|=67108866),k}function w(k,D,O,Y){return D===null||D.tag!==6?(D=Uc(O,k.mode,Y),D.return=k,D):(D=c(D,O),D.return=k,D)}function j(k,D,O,Y){var oe=O.type;return oe===S?q(k,D,O.props.children,Y,O.key):D!==null&&(D.elementType===oe||typeof oe=="object"&&oe!==null&&oe.$$typeof===V&&Bp(oe)===D.type)?(D=c(D,O.props),Xs(D,O),D.return=k,D):(D=no(O.type,O.key,O.props,null,k.mode,Y),Xs(D,O),D.return=k,D)}function z(k,D,O,Y){return D===null||D.tag!==4||D.stateNode.containerInfo!==O.containerInfo||D.stateNode.implementation!==O.implementation?(D=Pc(O,k.mode,Y),D.return=k,D):(D=c(D,O.children||[]),D.return=k,D)}function q(k,D,O,Y,oe){return D===null||D.tag!==7?(D=za(O,k.mode,Y,oe),D.return=k,D):(D=c(D,O),D.return=k,D)}function X(k,D,O){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return D=Uc(""+D,k.mode,O),D.return=k,D;if(typeof D=="object"&&D!==null){switch(D.$$typeof){case b:return O=no(D.type,D.key,D.props,null,k.mode,O),Xs(O,D),O.return=k,O;case E:return D=Pc(D,k.mode,O),D.return=k,D;case V:var Y=D._init;return D=Y(D._payload),X(k,D,O)}if(fe(D)||ee(D))return D=za(D,k.mode,O,null),D.return=k,D;if(typeof D.then=="function")return X(k,bo(D),O);if(D.$$typeof===C)return X(k,ro(k,D),O);wo(k,D)}return null}function B(k,D,O,Y){var oe=D!==null?D.key:null;if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return oe!==null?null:w(k,D,""+O,Y);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case b:return O.key===oe?j(k,D,O,Y):null;case E:return O.key===oe?z(k,D,O,Y):null;case V:return oe=O._init,O=oe(O._payload),B(k,D,O,Y)}if(fe(O)||ee(O))return oe!==null?null:q(k,D,O,Y,null);if(typeof O.then=="function")return B(k,D,bo(O),Y);if(O.$$typeof===C)return B(k,D,ro(k,O),Y);wo(k,O)}return null}function P(k,D,O,Y,oe){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return k=k.get(O)||null,w(D,k,""+Y,oe);if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case b:return k=k.get(Y.key===null?O:Y.key)||null,j(D,k,Y,oe);case E:return k=k.get(Y.key===null?O:Y.key)||null,z(D,k,Y,oe);case V:var Ee=Y._init;return Y=Ee(Y._payload),P(k,D,O,Y,oe)}if(fe(Y)||ee(Y))return k=k.get(O)||null,q(D,k,Y,oe,null);if(typeof Y.then=="function")return P(k,D,O,bo(Y),oe);if(Y.$$typeof===C)return P(k,D,O,ro(D,Y),oe);wo(D,Y)}return null}function ve(k,D,O,Y){for(var oe=null,Ee=null,ue=D,pe=D=0,ut=null;ue!==null&&pe<O.length;pe++){ue.index>pe?(ut=ue,ue=null):ut=ue.sibling;var Ce=B(k,ue,O[pe],Y);if(Ce===null){ue===null&&(ue=ut);break}e&&ue&&Ce.alternate===null&&n(k,ue),D=d(Ce,D,pe),Ee===null?oe=Ce:Ee.sibling=Ce,Ee=Ce,ue=ut}if(pe===O.length)return i(k,ue),De&&La(k,pe),oe;if(ue===null){for(;pe<O.length;pe++)ue=X(k,O[pe],Y),ue!==null&&(D=d(ue,D,pe),Ee===null?oe=ue:Ee.sibling=ue,Ee=ue);return De&&La(k,pe),oe}for(ue=o(ue);pe<O.length;pe++)ut=P(ue,k,pe,O[pe],Y),ut!==null&&(e&&ut.alternate!==null&&ue.delete(ut.key===null?pe:ut.key),D=d(ut,D,pe),Ee===null?oe=ut:Ee.sibling=ut,Ee=ut);return e&&ue.forEach(function(ya){return n(k,ya)}),De&&La(k,pe),oe}function me(k,D,O,Y){if(O==null)throw Error(r(151));for(var oe=null,Ee=null,ue=D,pe=D=0,ut=null,Ce=O.next();ue!==null&&!Ce.done;pe++,Ce=O.next()){ue.index>pe?(ut=ue,ue=null):ut=ue.sibling;var ya=B(k,ue,Ce.value,Y);if(ya===null){ue===null&&(ue=ut);break}e&&ue&&ya.alternate===null&&n(k,ue),D=d(ya,D,pe),Ee===null?oe=ya:Ee.sibling=ya,Ee=ya,ue=ut}if(Ce.done)return i(k,ue),De&&La(k,pe),oe;if(ue===null){for(;!Ce.done;pe++,Ce=O.next())Ce=X(k,Ce.value,Y),Ce!==null&&(D=d(Ce,D,pe),Ee===null?oe=Ce:Ee.sibling=Ce,Ee=Ce);return De&&La(k,pe),oe}for(ue=o(ue);!Ce.done;pe++,Ce=O.next())Ce=P(ue,k,pe,Ce.value,Y),Ce!==null&&(e&&Ce.alternate!==null&&ue.delete(Ce.key===null?pe:Ce.key),D=d(Ce,D,pe),Ee===null?oe=Ce:Ee.sibling=Ce,Ee=Ce);return e&&ue.forEach(function(lE){return n(k,lE)}),De&&La(k,pe),oe}function Ve(k,D,O,Y){if(typeof O=="object"&&O!==null&&O.type===S&&O.key===null&&(O=O.props.children),typeof O=="object"&&O!==null){switch(O.$$typeof){case b:e:{for(var oe=O.key;D!==null;){if(D.key===oe){if(oe=O.type,oe===S){if(D.tag===7){i(k,D.sibling),Y=c(D,O.props.children),Y.return=k,k=Y;break e}}else if(D.elementType===oe||typeof oe=="object"&&oe!==null&&oe.$$typeof===V&&Bp(oe)===D.type){i(k,D.sibling),Y=c(D,O.props),Xs(Y,O),Y.return=k,k=Y;break e}i(k,D);break}else n(k,D);D=D.sibling}O.type===S?(Y=za(O.props.children,k.mode,Y,O.key),Y.return=k,k=Y):(Y=no(O.type,O.key,O.props,null,k.mode,Y),Xs(Y,O),Y.return=k,k=Y)}return x(k);case E:e:{for(oe=O.key;D!==null;){if(D.key===oe)if(D.tag===4&&D.stateNode.containerInfo===O.containerInfo&&D.stateNode.implementation===O.implementation){i(k,D.sibling),Y=c(D,O.children||[]),Y.return=k,k=Y;break e}else{i(k,D);break}else n(k,D);D=D.sibling}Y=Pc(O,k.mode,Y),Y.return=k,k=Y}return x(k);case V:return oe=O._init,O=oe(O._payload),Ve(k,D,O,Y)}if(fe(O))return ve(k,D,O,Y);if(ee(O)){if(oe=ee(O),typeof oe!="function")throw Error(r(150));return O=oe.call(O),me(k,D,O,Y)}if(typeof O.then=="function")return Ve(k,D,bo(O),Y);if(O.$$typeof===C)return Ve(k,D,ro(k,O),Y);wo(k,O)}return typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint"?(O=""+O,D!==null&&D.tag===6?(i(k,D.sibling),Y=c(D,O),Y.return=k,k=Y):(i(k,D),Y=Uc(O,k.mode,Y),Y.return=k,k=Y),x(k)):i(k,D)}return function(k,D,O,Y){try{Ys=0;var oe=Ve(k,D,O,Y);return Di=null,oe}catch(ue){if(ue===zs||ue===lo)throw ue;var Ee=_t(29,ue,null,k.mode);return Ee.lanes=Y,Ee.return=k,Ee}}}var Ri=Up(!0),Pp=Up(!1),Zt=G(null),hn=null;function na(e){var n=e.alternate;W(at,at.current&1),W(Zt,e),hn===null&&(n===null||Ni.current!==null||n.memoizedState!==null)&&(hn=e)}function Hp(e){if(e.tag===22){if(W(at,at.current),W(Zt,e),hn===null){var n=e.alternate;n!==null&&n.memoizedState!==null&&(hn=e)}}else aa()}function aa(){W(at,at.current),W(Zt,Zt.current)}function _n(e){J(Zt),hn===e&&(hn=null),J(at)}var at=G(0);function So(e){for(var n=e;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||i.data==="$?"||cf(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}function xu(e,n,i,o){n=e.memoizedState,i=i(o,n),i=i==null?n:y({},n,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var bu={enqueueSetState:function(e,n,i){e=e._reactInternals;var o=Bt(),c=Jn(o);c.payload=n,i!=null&&(c.callback=i),n=ea(e,c,o),n!==null&&(Ut(n,e,o),Ls(n,e,o))},enqueueReplaceState:function(e,n,i){e=e._reactInternals;var o=Bt(),c=Jn(o);c.tag=1,c.payload=n,i!=null&&(c.callback=i),n=ea(e,c,o),n!==null&&(Ut(n,e,o),Ls(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var i=Bt(),o=Jn(i);o.tag=2,n!=null&&(o.callback=n),n=ea(e,o,i),n!==null&&(Ut(n,e,i),Ls(n,e,i))}};function Gp(e,n,i,o,c,d,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,d,x):n.prototype&&n.prototype.isPureReactComponent?!Ms(i,o)||!Ms(c,d):!0}function qp(e,n,i,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,o),n.state!==e&&bu.enqueueReplaceState(n,n.state,null)}function Ya(e,n){var i=n;if("ref"in n){i={};for(var o in n)o!=="ref"&&(i[o]=n[o])}if(e=e.defaultProps){i===n&&(i=y({},i));for(var c in e)i[c]===void 0&&(i[c]=e[c])}return i}var Eo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Yp(e){Eo(e)}function Xp(e){console.error(e)}function Fp(e){Eo(e)}function To(e,n){try{var i=e.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Kp(e,n,i){try{var o=e.onCaughtError;o(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function wu(e,n,i){return i=Jn(i),i.tag=3,i.payload={element:null},i.callback=function(){To(e,n)},i}function Qp(e){return e=Jn(e),e.tag=3,e}function Zp(e,n,i,o){var c=i.type.getDerivedStateFromError;if(typeof c=="function"){var d=o.value;e.payload=function(){return c(d)},e.callback=function(){Kp(n,i,o)}}var x=i.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){Kp(n,i,o),typeof c!="function"&&(ca===null?ca=new Set([this]):ca.add(this));var w=o.stack;this.componentDidCatch(o.value,{componentStack:w!==null?w:""})})}function lS(e,n,i,o,c){if(i.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=i.alternate,n!==null&&ks(n,i,c,!0),i=Zt.current,i!==null){switch(i.tag){case 13:return hn===null?Xu():i.alternate===null&&Xe===0&&(Xe=3),i.flags&=-257,i.flags|=65536,i.lanes=c,o===Ic?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([o]):n.add(o),Ku(e,o,c)),!1;case 22:return i.flags|=65536,o===Ic?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([o]):i.add(o)),Ku(e,o,c)),!1}throw Error(r(435,i.tag))}return Ku(e,o,c),Xu(),!1}if(De)return n=Zt.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==qc&&(e=Error(r(422),{cause:o}),Rs(Xt(e,i)))):(o!==qc&&(n=Error(r(423),{cause:o}),Rs(Xt(n,i))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,o=Xt(o,i),c=wu(e.stateNode,o,c),Jc(e,c),Xe!==4&&(Xe=2)),!1;var d=Error(r(520),{cause:o});if(d=Xt(d,i),Ws===null?Ws=[d]:Ws.push(d),Xe!==4&&(Xe=2),n===null)return!0;o=Xt(o,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,e=c&-c,i.lanes|=e,e=wu(i.stateNode,o,e),Jc(i,e),!1;case 1:if(n=i.type,d=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(ca===null||!ca.has(d))))return i.flags|=65536,c&=-c,i.lanes|=c,c=Qp(c),Zp(c,e,i,o),Jc(i,c),!1}i=i.return}while(i!==null);return!1}var Ip=Error(r(461)),lt=!1;function mt(e,n,i,o){n.child=e===null?Pp(n,null,i,o):Ri(n,e.child,i,o)}function $p(e,n,i,o,c){i=i.render;var d=n.ref;if("ref"in o){var x={};for(var w in o)w!=="ref"&&(x[w]=o[w])}else x=o;return Ha(n),o=iu(e,n,i,x,d,c),w=su(),e!==null&&!lt?(ru(e,n,c),zn(e,n,c)):(De&&w&&Hc(n),n.flags|=1,mt(e,n,o,c),n.child)}function Wp(e,n,i,o,c){if(e===null){var d=i.type;return typeof d=="function"&&!Bc(d)&&d.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=d,Jp(e,n,d,o,c)):(e=no(i.type,null,o,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(d=e.child,!Cu(e,c)){var x=d.memoizedProps;if(i=i.compare,i=i!==null?i:Ms,i(x,o)&&e.ref===n.ref)return zn(e,n,c)}return n.flags|=1,e=jn(d,o),e.ref=n.ref,e.return=n,n.child=e}function Jp(e,n,i,o,c){if(e!==null){var d=e.memoizedProps;if(Ms(d,o)&&e.ref===n.ref)if(lt=!1,n.pendingProps=o=d,Cu(e,c))(e.flags&131072)!==0&&(lt=!0);else return n.lanes=e.lanes,zn(e,n,c)}return Su(e,n,i,o,c)}function eg(e,n,i){var o=n.pendingProps,c=o.children,d=e!==null?e.memoizedState:null;if(o.mode==="hidden"){if((n.flags&128)!==0){if(o=d!==null?d.baseLanes|i:i,e!==null){for(c=n.child=e.child,d=0;c!==null;)d=d|c.lanes|c.childLanes,c=c.sibling;n.childLanes=d&~o}else n.childLanes=0,n.child=null;return tg(e,n,o,i)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&oo(n,d!==null?d.cachePool:null),d!==null?Jm(n,d):tu(),Hp(n);else return n.lanes=n.childLanes=536870912,tg(e,n,d!==null?d.baseLanes|i:i,i)}else d!==null?(oo(n,d.cachePool),Jm(n,d),aa(),n.memoizedState=null):(e!==null&&oo(n,null),tu(),aa());return mt(e,n,c,i),n.child}function tg(e,n,i,o){var c=Zc();return c=c===null?null:{parent:nt._currentValue,pool:c},n.memoizedState={baseLanes:i,cachePool:c},e!==null&&oo(n,null),tu(),Hp(n),e!==null&&ks(e,n,o,!0),null}function Ao(e,n){var i=n.ref;if(i===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(r(284));(e===null||e.ref!==i)&&(n.flags|=4194816)}}function Su(e,n,i,o,c){return Ha(n),i=iu(e,n,i,o,void 0,c),o=su(),e!==null&&!lt?(ru(e,n,c),zn(e,n,c)):(De&&o&&Hc(n),n.flags|=1,mt(e,n,i,c),n.child)}function ng(e,n,i,o,c,d){return Ha(n),n.updateQueue=null,i=tp(n,o,i,c),ep(e),o=su(),e!==null&&!lt?(ru(e,n,d),zn(e,n,d)):(De&&o&&Hc(n),n.flags|=1,mt(e,n,i,d),n.child)}function ag(e,n,i,o,c){if(Ha(n),n.stateNode===null){var d=wi,x=i.contextType;typeof x=="object"&&x!==null&&(d=bt(x)),d=new i(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=bu,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},$c(n),x=i.contextType,d.context=typeof x=="object"&&x!==null?bt(x):wi,d.state=n.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(xu(n,i,x,o),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(x=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),x!==d.state&&bu.enqueueReplaceState(d,d.state,null),Us(n,o,d,c),Bs(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){d=n.stateNode;var w=n.memoizedProps,j=Ya(i,w);d.props=j;var z=d.context,q=i.contextType;x=wi,typeof q=="object"&&q!==null&&(x=bt(q));var X=i.getDerivedStateFromProps;q=typeof X=="function"||typeof d.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,q||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(w||z!==x)&&qp(n,d,o,x),Wn=!1;var B=n.memoizedState;d.state=B,Us(n,o,d,c),Bs(),z=n.memoizedState,w||B!==z||Wn?(typeof X=="function"&&(xu(n,i,X,o),z=n.memoizedState),(j=Wn||Gp(n,i,j,o,B,z,x))?(q||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=z),d.props=o,d.state=z,d.context=x,o=j):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Wc(e,n),x=n.memoizedProps,q=Ya(i,x),d.props=q,X=n.pendingProps,B=d.context,z=i.contextType,j=wi,typeof z=="object"&&z!==null&&(j=bt(z)),w=i.getDerivedStateFromProps,(z=typeof w=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(x!==X||B!==j)&&qp(n,d,o,j),Wn=!1,B=n.memoizedState,d.state=B,Us(n,o,d,c),Bs();var P=n.memoizedState;x!==X||B!==P||Wn||e!==null&&e.dependencies!==null&&so(e.dependencies)?(typeof w=="function"&&(xu(n,i,w,o),P=n.memoizedState),(q=Wn||Gp(n,i,q,o,B,P,j)||e!==null&&e.dependencies!==null&&so(e.dependencies))?(z||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,P,j),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,P,j)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||x===e.memoizedProps&&B===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&B===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=P),d.props=o,d.state=P,d.context=j,o=q):(typeof d.componentDidUpdate!="function"||x===e.memoizedProps&&B===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&B===e.memoizedState||(n.flags|=1024),o=!1)}return d=o,Ao(e,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,i=o&&typeof i.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,e!==null&&o?(n.child=Ri(n,e.child,null,c),n.child=Ri(n,null,i,c)):mt(e,n,i,c),n.memoizedState=d.state,e=n.child):e=zn(e,n,c),e}function ig(e,n,i,o){return Ds(),n.flags|=256,mt(e,n,i,o),n.child}var Eu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Tu(e){return{baseLanes:e,cachePool:Xm()}}function Au(e,n,i){return e=e!==null?e.childLanes&~i:0,n&&(e|=It),e}function sg(e,n,i){var o=n.pendingProps,c=!1,d=(n.flags&128)!==0,x;if((x=d)||(x=e!==null&&e.memoizedState===null?!1:(at.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(De){if(c?na(n):aa(),De){var w=Ye,j;if(j=w){e:{for(j=w,w=dn;j.nodeType!==8;){if(!w){w=null;break e}if(j=sn(j.nextSibling),j===null){w=null;break e}}w=j}w!==null?(n.memoizedState={dehydrated:w,treeContext:Va!==null?{id:Cn,overflow:Dn}:null,retryLane:536870912,hydrationErrors:null},j=_t(18,null,null,0),j.stateNode=w,j.return=n,n.child=j,St=n,Ye=null,j=!0):j=!1}j||Ua(n)}if(w=n.memoizedState,w!==null&&(w=w.dehydrated,w!==null))return cf(w)?n.lanes=32:n.lanes=536870912,null;_n(n)}return w=o.children,o=o.fallback,c?(aa(),c=n.mode,w=No({mode:"hidden",children:w},c),o=za(o,c,i,null),w.return=n,o.return=n,w.sibling=o,n.child=w,c=n.child,c.memoizedState=Tu(i),c.childLanes=Au(e,x,i),n.memoizedState=Eu,o):(na(n),Nu(n,w))}if(j=e.memoizedState,j!==null&&(w=j.dehydrated,w!==null)){if(d)n.flags&256?(na(n),n.flags&=-257,n=Mu(e,n,i)):n.memoizedState!==null?(aa(),n.child=e.child,n.flags|=128,n=null):(aa(),c=o.fallback,w=n.mode,o=No({mode:"visible",children:o.children},w),c=za(c,w,i,null),c.flags|=2,o.return=n,c.return=n,o.sibling=c,n.child=o,Ri(n,e.child,null,i),o=n.child,o.memoizedState=Tu(i),o.childLanes=Au(e,x,i),n.memoizedState=Eu,n=c);else if(na(n),cf(w)){if(x=w.nextSibling&&w.nextSibling.dataset,x)var z=x.dgst;x=z,o=Error(r(419)),o.stack="",o.digest=x,Rs({value:o,source:null,stack:null}),n=Mu(e,n,i)}else if(lt||ks(e,n,i,!1),x=(i&e.childLanes)!==0,lt||x){if(x=Pe,x!==null&&(o=i&-i,o=(o&42)!==0?1:cc(o),o=(o&(x.suspendedLanes|i))!==0?0:o,o!==0&&o!==j.retryLane))throw j.retryLane=o,bi(e,o),Ut(x,e,o),Ip;w.data==="$?"||Xu(),n=Mu(e,n,i)}else w.data==="$?"?(n.flags|=192,n.child=e.child,n=null):(e=j.treeContext,Ye=sn(w.nextSibling),St=n,De=!0,Ba=null,dn=!1,e!==null&&(Kt[Qt++]=Cn,Kt[Qt++]=Dn,Kt[Qt++]=Va,Cn=e.id,Dn=e.overflow,Va=n),n=Nu(n,o.children),n.flags|=4096);return n}return c?(aa(),c=o.fallback,w=n.mode,j=e.child,z=j.sibling,o=jn(j,{mode:"hidden",children:o.children}),o.subtreeFlags=j.subtreeFlags&65011712,z!==null?c=jn(z,c):(c=za(c,w,i,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,o=c,c=n.child,w=e.child.memoizedState,w===null?w=Tu(i):(j=w.cachePool,j!==null?(z=nt._currentValue,j=j.parent!==z?{parent:z,pool:z}:j):j=Xm(),w={baseLanes:w.baseLanes|i,cachePool:j}),c.memoizedState=w,c.childLanes=Au(e,x,i),n.memoizedState=Eu,o):(na(n),i=e.child,e=i.sibling,i=jn(i,{mode:"visible",children:o.children}),i.return=n,i.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=i,n.memoizedState=null,i)}function Nu(e,n){return n=No({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function No(e,n){return e=_t(22,e,null,n),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Mu(e,n,i){return Ri(n,e.child,null,i),e=Nu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function rg(e,n,i){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Xc(e.return,n,i)}function ju(e,n,i,o,c){var d=e.memoizedState;d===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:i,tailMode:c}:(d.isBackwards=n,d.rendering=null,d.renderingStartTime=0,d.last=o,d.tail=i,d.tailMode=c)}function og(e,n,i){var o=n.pendingProps,c=o.revealOrder,d=o.tail;if(mt(e,n,o.children,i),o=at.current,(o&2)!==0)o=o&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rg(e,i,n);else if(e.tag===19)rg(e,i,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}switch(W(at,o),c){case"forwards":for(i=n.child,c=null;i!==null;)e=i.alternate,e!==null&&So(e)===null&&(c=i),i=i.sibling;i=c,i===null?(c=n.child,n.child=null):(c=i.sibling,i.sibling=null),ju(n,!1,c,i,d);break;case"backwards":for(i=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&So(e)===null){n.child=c;break}e=c.sibling,c.sibling=i,i=c,c=e}ju(n,!0,i,null,d);break;case"together":ju(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function zn(e,n,i){if(e!==null&&(n.dependencies=e.dependencies),la|=n.lanes,(i&n.childLanes)===0)if(e!==null){if(ks(e,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,i=jn(e,e.pendingProps),n.child=i,i.return=n;e.sibling!==null;)e=e.sibling,i=i.sibling=jn(e,e.pendingProps),i.return=n;i.sibling=null}return n.child}function Cu(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&so(e)))}function cS(e,n,i){switch(n.tag){case 3:je(n,n.stateNode.containerInfo),$n(n,nt,e.memoizedState.cache),Ds();break;case 27:case 5:An(n);break;case 4:je(n,n.stateNode.containerInfo);break;case 10:$n(n,n.type,n.memoizedProps.value);break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(na(n),n.flags|=128,null):(i&n.child.childLanes)!==0?sg(e,n,i):(na(n),e=zn(e,n,i),e!==null?e.sibling:null);na(n);break;case 19:var c=(e.flags&128)!==0;if(o=(i&n.childLanes)!==0,o||(ks(e,n,i,!1),o=(i&n.childLanes)!==0),c){if(o)return og(e,n,i);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),W(at,at.current),o)break;return null;case 22:case 23:return n.lanes=0,eg(e,n,i);case 24:$n(n,nt,e.memoizedState.cache)}return zn(e,n,i)}function lg(e,n,i){if(e!==null)if(e.memoizedProps!==n.pendingProps)lt=!0;else{if(!Cu(e,i)&&(n.flags&128)===0)return lt=!1,cS(e,n,i);lt=(e.flags&131072)!==0}else lt=!1,De&&(n.flags&1048576)!==0&&Bm(n,io,n.index);switch(n.lanes=0,n.tag){case 16:e:{e=n.pendingProps;var o=n.elementType,c=o._init;if(o=c(o._payload),n.type=o,typeof o=="function")Bc(o)?(e=Ya(o,e),n.tag=1,n=ag(null,n,o,e,i)):(n.tag=0,n=Su(null,n,o,e,i));else{if(o!=null){if(c=o.$$typeof,c===U){n.tag=11,n=$p(null,n,o,e,i);break e}else if(c===K){n.tag=14,n=Wp(null,n,o,e,i);break e}}throw n=he(o)||o,Error(r(306,n,""))}}return n;case 0:return Su(e,n,n.type,n.pendingProps,i);case 1:return o=n.type,c=Ya(o,n.pendingProps),ag(e,n,o,c,i);case 3:e:{if(je(n,n.stateNode.containerInfo),e===null)throw Error(r(387));o=n.pendingProps;var d=n.memoizedState;c=d.element,Wc(e,n),Us(n,o,null,i);var x=n.memoizedState;if(o=x.cache,$n(n,nt,o),o!==d.cache&&Fc(n,[nt],i,!0),Bs(),o=x.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=ig(e,n,o,i);break e}else if(o!==c){c=Xt(Error(r(424)),n),Rs(c),n=ig(e,n,o,i);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ye=sn(e.firstChild),St=n,De=!0,Ba=null,dn=!0,i=Pp(n,null,o,i),n.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(Ds(),o===c){n=zn(e,n,i);break e}mt(e,n,o,i)}n=n.child}return n;case 26:return Ao(e,n),e===null?(i=dy(n.type,null,n.pendingProps,null))?n.memoizedState=i:De||(i=n.type,e=n.pendingProps,o=Po(ie.current).createElement(i),o[xt]=n,o[At]=e,gt(o,i,e),ot(o),n.stateNode=o):n.memoizedState=dy(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return An(n),e===null&&De&&(o=n.stateNode=cy(n.type,n.pendingProps,ie.current),St=n,dn=!0,c=Ye,da(n.type)?(uf=c,Ye=sn(o.firstChild)):Ye=c),mt(e,n,n.pendingProps.children,i),Ao(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&De&&((c=o=Ye)&&(o=LS(o,n.type,n.pendingProps,dn),o!==null?(n.stateNode=o,St=n,Ye=sn(o.firstChild),dn=!1,c=!0):c=!1),c||Ua(n)),An(n),c=n.type,d=n.pendingProps,x=e!==null?e.memoizedProps:null,o=d.children,rf(c,d)?o=null:x!==null&&rf(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=iu(e,n,tS,null,null,i),or._currentValue=c),Ao(e,n),mt(e,n,o,i),n.child;case 6:return e===null&&De&&((e=i=Ye)&&(i=BS(i,n.pendingProps,dn),i!==null?(n.stateNode=i,St=n,Ye=null,e=!0):e=!1),e||Ua(n)),null;case 13:return sg(e,n,i);case 4:return je(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Ri(n,null,o,i):mt(e,n,o,i),n.child;case 11:return $p(e,n,n.type,n.pendingProps,i);case 7:return mt(e,n,n.pendingProps,i),n.child;case 8:return mt(e,n,n.pendingProps.children,i),n.child;case 12:return mt(e,n,n.pendingProps.children,i),n.child;case 10:return o=n.pendingProps,$n(n,n.type,o.value),mt(e,n,o.children,i),n.child;case 9:return c=n.type._context,o=n.pendingProps.children,Ha(n),c=bt(c),o=o(c),n.flags|=1,mt(e,n,o,i),n.child;case 14:return Wp(e,n,n.type,n.pendingProps,i);case 15:return Jp(e,n,n.type,n.pendingProps,i);case 19:return og(e,n,i);case 31:return o=n.pendingProps,i=n.mode,o={mode:o.mode,children:o.children},e===null?(i=No(o,i),i.ref=n.ref,n.child=i,i.return=n,n=i):(i=jn(e.child,o),i.ref=n.ref,n.child=i,i.return=n,n=i),n;case 22:return eg(e,n,i);case 24:return Ha(n),o=bt(nt),e===null?(c=Zc(),c===null&&(c=Pe,d=Kc(),c.pooledCache=d,d.refCount++,d!==null&&(c.pooledCacheLanes|=i),c=d),n.memoizedState={parent:o,cache:c},$c(n),$n(n,nt,c)):((e.lanes&i)!==0&&(Wc(e,n),Us(n,null,null,i),Bs()),c=e.memoizedState,d=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),$n(n,nt,o)):(o=d.cache,$n(n,nt,o),o!==c.cache&&Fc(n,[nt],i,!0))),mt(e,n,n.pendingProps.children,i),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Vn(e){e.flags|=4}function cg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!yy(n)){if(n=Zt.current,n!==null&&((Me&4194048)===Me?hn!==null:(Me&62914560)!==Me&&(Me&536870912)===0||n!==hn))throw Vs=Ic,Fm;e.flags|=8192}}function Mo(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Hh():536870912,e.lanes|=n,zi|=n)}function Fs(e,n){if(!De)switch(e.tailMode){case"hidden":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,i=0,o=0;if(n)for(var c=e.child;c!==null;)i|=c.lanes|c.childLanes,o|=c.subtreeFlags&65011712,o|=c.flags&65011712,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)i|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=i,n}function uS(e,n,i){var o=n.pendingProps;switch(Gc(n),n.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return i=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),kn(nt),Re(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Cs(n)?Vn(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Hm())),qe(n),null;case 26:return i=n.memoizedState,e===null?(Vn(n),i!==null?(qe(n),cg(n,i)):(qe(n),n.flags&=-16777217)):i?i!==e.memoizedState?(Vn(n),qe(n),cg(n,i)):(qe(n),n.flags&=-16777217):(e.memoizedProps!==o&&Vn(n),qe(n),n.flags&=-16777217),null;case 27:Gt(n),i=ie.current;var c=n.type;if(e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Vn(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return qe(n),null}e=re.current,Cs(n)?Um(n):(e=cy(c,o,i),n.stateNode=e,Vn(n))}return qe(n),null;case 5:if(Gt(n),i=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Vn(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return qe(n),null}if(e=re.current,Cs(n))Um(n);else{switch(c=Po(ie.current),e){case 1:e=c.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:e=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":e=c.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":e=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":e=c.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof o.is=="string"?c.createElement("select",{is:o.is}):c.createElement("select"),o.multiple?e.multiple=!0:o.size&&(e.size=o.size);break;default:e=typeof o.is=="string"?c.createElement(i,{is:o.is}):c.createElement(i)}}e[xt]=n,e[At]=o;e:for(c=n.child;c!==null;){if(c.tag===5||c.tag===6)e.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===n)break e;for(;c.sibling===null;){if(c.return===null||c.return===n)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}n.stateNode=e;e:switch(gt(e,i,o),i){case"button":case"input":case"select":case"textarea":e=!!o.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Vn(n)}}return qe(n),n.flags&=-16777217,null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Vn(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(e=ie.current,Cs(n)){if(e=n.stateNode,i=n.memoizedProps,o=null,c=St,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}e[xt]=n,e=!!(e.nodeValue===i||o!==null&&o.suppressHydrationWarning===!0||ny(e.nodeValue,i)),e||Ua(n)}else e=Po(e).createTextNode(o),e[xt]=n,n.stateNode=e}return qe(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Cs(n),o!==null&&o.dehydrated!==null){if(e===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[xt]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),c=!1}else c=Hm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(_n(n),n):(_n(n),null)}if(_n(n),(n.flags&128)!==0)return n.lanes=i,n;if(i=o!==null,e=e!==null&&e.memoizedState!==null,i){o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool);var d=null;o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==c&&(o.flags|=2048)}return i!==e&&i&&(n.child.flags|=8192),Mo(n,n.updateQueue),qe(n),null;case 4:return Re(),e===null&&ef(n.stateNode.containerInfo),qe(n),null;case 10:return kn(n.type),qe(n),null;case 19:if(J(at),c=n.memoizedState,c===null)return qe(n),null;if(o=(n.flags&128)!==0,d=c.rendering,d===null)if(o)Fs(c,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(d=So(e),d!==null){for(n.flags|=128,Fs(c,!1),e=d.updateQueue,n.updateQueue=e,Mo(n,e),n.subtreeFlags=0,e=i,i=n.child;i!==null;)Lm(i,e),i=i.sibling;return W(at,at.current&1|2),n.child}e=e.sibling}c.tail!==null&&vt()>Do&&(n.flags|=128,o=!0,Fs(c,!1),n.lanes=4194304)}else{if(!o)if(e=So(d),e!==null){if(n.flags|=128,o=!0,e=e.updateQueue,n.updateQueue=e,Mo(n,e),Fs(c,!0),c.tail===null&&c.tailMode==="hidden"&&!d.alternate&&!De)return qe(n),null}else 2*vt()-c.renderingStartTime>Do&&i!==536870912&&(n.flags|=128,o=!0,Fs(c,!1),n.lanes=4194304);c.isBackwards?(d.sibling=n.child,n.child=d):(e=c.last,e!==null?e.sibling=d:n.child=d,c.last=d)}return c.tail!==null?(n=c.tail,c.rendering=n,c.tail=n.sibling,c.renderingStartTime=vt(),n.sibling=null,e=at.current,W(at,o?e&1|2:e&1),n):(qe(n),null);case 22:case 23:return _n(n),nu(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(i&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),i=n.updateQueue,i!==null&&Mo(n,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==i&&(n.flags|=2048),e!==null&&J(Ga),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),kn(nt),qe(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function fS(e,n){switch(Gc(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return kn(nt),Re(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Gt(n),null;case 13:if(_n(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return J(at),null;case 4:return Re(),null;case 10:return kn(n.type),null;case 22:case 23:return _n(n),nu(),e!==null&&J(Ga),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return kn(nt),null;case 25:return null;default:return null}}function ug(e,n){switch(Gc(n),n.tag){case 3:kn(nt),Re();break;case 26:case 27:case 5:Gt(n);break;case 4:Re();break;case 13:_n(n);break;case 19:J(at);break;case 10:kn(n.type);break;case 22:case 23:_n(n),nu(),e!==null&&J(Ga);break;case 24:kn(nt)}}function Ks(e,n){try{var i=n.updateQueue,o=i!==null?i.lastEffect:null;if(o!==null){var c=o.next;i=c;do{if((i.tag&e)===e){o=void 0;var d=i.create,x=i.inst;o=d(),x.destroy=o}i=i.next}while(i!==c)}}catch(w){Be(n,n.return,w)}}function ia(e,n,i){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var d=c.next;o=d;do{if((o.tag&e)===e){var x=o.inst,w=x.destroy;if(w!==void 0){x.destroy=void 0,c=n;var j=i,z=w;try{z()}catch(q){Be(c,j,q)}}}o=o.next}while(o!==d)}}catch(q){Be(n,n.return,q)}}function fg(e){var n=e.updateQueue;if(n!==null){var i=e.stateNode;try{Wm(n,i)}catch(o){Be(e,e.return,o)}}}function dg(e,n,i){i.props=Ya(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(o){Be(e,n,o)}}function Qs(e,n){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof i=="function"?e.refCleanup=i(o):i.current=o}}catch(c){Be(e,n,c)}}function mn(e,n){var i=e.ref,o=e.refCleanup;if(i!==null)if(typeof o=="function")try{o()}catch(c){Be(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(c){Be(e,n,c)}else i.current=null}function hg(e){var n=e.type,i=e.memoizedProps,o=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&o.focus();break e;case"img":i.src?o.src=i.src:i.srcSet&&(o.srcset=i.srcSet)}}catch(c){Be(e,e.return,c)}}function Du(e,n,i){try{var o=e.stateNode;kS(o,e.type,i,n),o[At]=n}catch(c){Be(e,e.return,c)}}function mg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&da(e.type)||e.tag===4}function Ru(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||mg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&da(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ku(e,n,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(e),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=Uo));else if(o!==4&&(o===27&&da(e.type)&&(i=e.stateNode,n=null),e=e.child,e!==null))for(ku(e,n,i),e=e.sibling;e!==null;)ku(e,n,i),e=e.sibling}function jo(e,n,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?i.insertBefore(e,n):i.appendChild(e);else if(o!==4&&(o===27&&da(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(jo(e,n,i),e=e.sibling;e!==null;)jo(e,n,i),e=e.sibling}function pg(e){var n=e.stateNode,i=e.memoizedProps;try{for(var o=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);gt(n,o,i),n[xt]=e,n[At]=i}catch(d){Be(e,e.return,d)}}var Ln=!1,Ze=!1,Ou=!1,gg=typeof WeakSet=="function"?WeakSet:Set,ct=null;function dS(e,n){if(e=e.containerInfo,af=Fo,e=Mm(e),Rc(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var o=i.getSelection&&i.getSelection();if(o&&o.rangeCount!==0){i=o.anchorNode;var c=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{i.nodeType,d.nodeType}catch{i=null;break e}var x=0,w=-1,j=-1,z=0,q=0,X=e,B=null;t:for(;;){for(var P;X!==i||c!==0&&X.nodeType!==3||(w=x+c),X!==d||o!==0&&X.nodeType!==3||(j=x+o),X.nodeType===3&&(x+=X.nodeValue.length),(P=X.firstChild)!==null;)B=X,X=P;for(;;){if(X===e)break t;if(B===i&&++z===c&&(w=x),B===d&&++q===o&&(j=x),(P=X.nextSibling)!==null)break;X=B,B=X.parentNode}X=P}i=w===-1||j===-1?null:{start:w,end:j}}else i=null}i=i||{start:0,end:0}}else i=null;for(sf={focusedElem:e,selectionRange:i},Fo=!1,ct=n;ct!==null;)if(n=ct,e=n.child,(n.subtreeFlags&1024)!==0&&e!==null)e.return=n,ct=e;else for(;ct!==null;){switch(n=ct,d=n.alternate,e=n.flags,n.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,i=n,c=d.memoizedProps,d=d.memoizedState,o=i.stateNode;try{var ve=Ya(i.type,c,i.elementType===i.type);e=o.getSnapshotBeforeUpdate(ve,d),o.__reactInternalSnapshotBeforeUpdate=e}catch(me){Be(i,i.return,me)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,i=e.nodeType,i===9)lf(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":lf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,ct=e;break}ct=n.return}}function yg(e,n,i){var o=i.flags;switch(i.tag){case 0:case 11:case 15:sa(e,i),o&4&&Ks(5,i);break;case 1:if(sa(e,i),o&4)if(e=i.stateNode,n===null)try{e.componentDidMount()}catch(x){Be(i,i.return,x)}else{var c=Ya(i.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Be(i,i.return,x)}}o&64&&fg(i),o&512&&Qs(i,i.return);break;case 3:if(sa(e,i),o&64&&(e=i.updateQueue,e!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{Wm(e,n)}catch(x){Be(i,i.return,x)}}break;case 27:n===null&&o&4&&pg(i);case 26:case 5:sa(e,i),n===null&&o&4&&hg(i),o&512&&Qs(i,i.return);break;case 12:sa(e,i);break;case 13:sa(e,i),o&4&&bg(e,i),o&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=wS.bind(null,i),US(e,i))));break;case 22:if(o=i.memoizedState!==null||Ln,!o){n=n!==null&&n.memoizedState!==null||Ze,c=Ln;var d=Ze;Ln=o,(Ze=n)&&!d?ra(e,i,(i.subtreeFlags&8772)!==0):sa(e,i),Ln=c,Ze=d}break;case 30:break;default:sa(e,i)}}function vg(e){var n=e.alternate;n!==null&&(e.alternate=null,vg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&dc(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var He=null,jt=!1;function Bn(e,n,i){for(i=i.child;i!==null;)xg(e,n,i),i=i.sibling}function xg(e,n,i){if(Rt&&typeof Rt.onCommitFiberUnmount=="function")try{Rt.onCommitFiberUnmount(ps,i)}catch{}switch(i.tag){case 26:Ze||mn(i,n),Bn(e,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ze||mn(i,n);var o=He,c=jt;da(i.type)&&(He=i.stateNode,jt=!1),Bn(e,n,i),ar(i.stateNode),He=o,jt=c;break;case 5:Ze||mn(i,n);case 6:if(o=He,c=jt,He=null,Bn(e,n,i),He=o,jt=c,He!==null)if(jt)try{(He.nodeType===9?He.body:He.nodeName==="HTML"?He.ownerDocument.body:He).removeChild(i.stateNode)}catch(d){Be(i,n,d)}else try{He.removeChild(i.stateNode)}catch(d){Be(i,n,d)}break;case 18:He!==null&&(jt?(e=He,oy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),fr(e)):oy(He,i.stateNode));break;case 4:o=He,c=jt,He=i.stateNode.containerInfo,jt=!0,Bn(e,n,i),He=o,jt=c;break;case 0:case 11:case 14:case 15:Ze||ia(2,i,n),Ze||ia(4,i,n),Bn(e,n,i);break;case 1:Ze||(mn(i,n),o=i.stateNode,typeof o.componentWillUnmount=="function"&&dg(i,n,o)),Bn(e,n,i);break;case 21:Bn(e,n,i);break;case 22:Ze=(o=Ze)||i.memoizedState!==null,Bn(e,n,i),Ze=o;break;default:Bn(e,n,i)}}function bg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{fr(e)}catch(i){Be(n,n.return,i)}}function hS(e){switch(e.tag){case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new gg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new gg),n;default:throw Error(r(435,e.tag))}}function _u(e,n){var i=hS(e);n.forEach(function(o){var c=SS.bind(null,e,o);i.has(o)||(i.add(o),o.then(c,c))})}function zt(e,n){var i=n.deletions;if(i!==null)for(var o=0;o<i.length;o++){var c=i[o],d=e,x=n,w=x;e:for(;w!==null;){switch(w.tag){case 27:if(da(w.type)){He=w.stateNode,jt=!1;break e}break;case 5:He=w.stateNode,jt=!1;break e;case 3:case 4:He=w.stateNode.containerInfo,jt=!0;break e}w=w.return}if(He===null)throw Error(r(160));xg(d,x,c),He=null,jt=!1,d=c.alternate,d!==null&&(d.return=null),c.return=null}if(n.subtreeFlags&13878)for(n=n.child;n!==null;)wg(n,e),n=n.sibling}var an=null;function wg(e,n){var i=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:zt(n,e),Vt(e),o&4&&(ia(3,e,e.return),Ks(3,e),ia(5,e,e.return));break;case 1:zt(n,e),Vt(e),o&512&&(Ze||i===null||mn(i,i.return)),o&64&&Ln&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?o:i.concat(o))));break;case 26:var c=an;if(zt(n,e),Vt(e),o&512&&(Ze||i===null||mn(i,i.return)),o&4){var d=i!==null?i.memoizedState:null;if(o=e.memoizedState,i===null)if(o===null)if(e.stateNode===null){e:{o=e.type,i=e.memoizedProps,c=c.ownerDocument||c;t:switch(o){case"title":d=c.getElementsByTagName("title")[0],(!d||d[vs]||d[xt]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=c.createElement(o),c.head.insertBefore(d,c.querySelector("head > title"))),gt(d,o,i),d[xt]=e,ot(d),o=d;break e;case"link":var x=py("link","href",c).get(o+(i.href||""));if(x){for(var w=0;w<x.length;w++)if(d=x[w],d.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&d.getAttribute("rel")===(i.rel==null?null:i.rel)&&d.getAttribute("title")===(i.title==null?null:i.title)&&d.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){x.splice(w,1);break t}}d=c.createElement(o),gt(d,o,i),c.head.appendChild(d);break;case"meta":if(x=py("meta","content",c).get(o+(i.content||""))){for(w=0;w<x.length;w++)if(d=x[w],d.getAttribute("content")===(i.content==null?null:""+i.content)&&d.getAttribute("name")===(i.name==null?null:i.name)&&d.getAttribute("property")===(i.property==null?null:i.property)&&d.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&d.getAttribute("charset")===(i.charSet==null?null:i.charSet)){x.splice(w,1);break t}}d=c.createElement(o),gt(d,o,i),c.head.appendChild(d);break;default:throw Error(r(468,o))}d[xt]=e,ot(d),o=d}e.stateNode=o}else gy(c,e.type,e.stateNode);else e.stateNode=my(c,o,e.memoizedProps);else d!==o?(d===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):d.count--,o===null?gy(c,e.type,e.stateNode):my(c,o,e.memoizedProps)):o===null&&e.stateNode!==null&&Du(e,e.memoizedProps,i.memoizedProps)}break;case 27:zt(n,e),Vt(e),o&512&&(Ze||i===null||mn(i,i.return)),i!==null&&o&4&&Du(e,e.memoizedProps,i.memoizedProps);break;case 5:if(zt(n,e),Vt(e),o&512&&(Ze||i===null||mn(i,i.return)),e.flags&32){c=e.stateNode;try{hi(c,"")}catch(P){Be(e,e.return,P)}}o&4&&e.stateNode!=null&&(c=e.memoizedProps,Du(e,c,i!==null?i.memoizedProps:c)),o&1024&&(Ou=!0);break;case 6:if(zt(n,e),Vt(e),o&4){if(e.stateNode===null)throw Error(r(162));o=e.memoizedProps,i=e.stateNode;try{i.nodeValue=o}catch(P){Be(e,e.return,P)}}break;case 3:if(qo=null,c=an,an=Ho(n.containerInfo),zt(n,e),an=c,Vt(e),o&4&&i!==null&&i.memoizedState.isDehydrated)try{fr(n.containerInfo)}catch(P){Be(e,e.return,P)}Ou&&(Ou=!1,Sg(e));break;case 4:o=an,an=Ho(e.stateNode.containerInfo),zt(n,e),Vt(e),an=o;break;case 12:zt(n,e),Vt(e);break;case 13:zt(n,e),Vt(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Pu=vt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_u(e,o)));break;case 22:c=e.memoizedState!==null;var j=i!==null&&i.memoizedState!==null,z=Ln,q=Ze;if(Ln=z||c,Ze=q||j,zt(n,e),Ze=q,Ln=z,Vt(e),o&8192)e:for(n=e.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(i===null||j||Ln||Ze||Xa(e)),i=null,n=e;;){if(n.tag===5||n.tag===26){if(i===null){j=i=n;try{if(d=j.stateNode,c)x=d.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{w=j.stateNode;var X=j.memoizedProps.style,B=X!=null&&X.hasOwnProperty("display")?X.display:null;w.style.display=B==null||typeof B=="boolean"?"":(""+B).trim()}}catch(P){Be(j,j.return,P)}}}else if(n.tag===6){if(i===null){j=n;try{j.stateNode.nodeValue=c?"":j.memoizedProps}catch(P){Be(j,j.return,P)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;i===n&&(i=null),n=n.return}i===n&&(i=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(i=o.retryQueue,i!==null&&(o.retryQueue=null,_u(e,i))));break;case 19:zt(n,e),Vt(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_u(e,o)));break;case 30:break;case 21:break;default:zt(n,e),Vt(e)}}function Vt(e){var n=e.flags;if(n&2){try{for(var i,o=e.return;o!==null;){if(mg(o)){i=o;break}o=o.return}if(i==null)throw Error(r(160));switch(i.tag){case 27:var c=i.stateNode,d=Ru(e);jo(e,d,c);break;case 5:var x=i.stateNode;i.flags&32&&(hi(x,""),i.flags&=-33);var w=Ru(e);jo(e,w,x);break;case 3:case 4:var j=i.stateNode.containerInfo,z=Ru(e);ku(e,z,j);break;default:throw Error(r(161))}}catch(q){Be(e,e.return,q)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Sg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Sg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function sa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)yg(e,n.alternate,n),n=n.sibling}function Xa(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:ia(4,n,n.return),Xa(n);break;case 1:mn(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&dg(n,n.return,i),Xa(n);break;case 27:ar(n.stateNode);case 26:case 5:mn(n,n.return),Xa(n);break;case 22:n.memoizedState===null&&Xa(n);break;case 30:Xa(n);break;default:Xa(n)}e=e.sibling}}function ra(e,n,i){for(i=i&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,c=e,d=n,x=d.flags;switch(d.tag){case 0:case 11:case 15:ra(c,d,i),Ks(4,d);break;case 1:if(ra(c,d,i),o=d,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(z){Be(o,o.return,z)}if(o=d,c=o.updateQueue,c!==null){var w=o.stateNode;try{var j=c.shared.hiddenCallbacks;if(j!==null)for(c.shared.hiddenCallbacks=null,c=0;c<j.length;c++)$m(j[c],w)}catch(z){Be(o,o.return,z)}}i&&x&64&&fg(d),Qs(d,d.return);break;case 27:pg(d);case 26:case 5:ra(c,d,i),i&&o===null&&x&4&&hg(d),Qs(d,d.return);break;case 12:ra(c,d,i);break;case 13:ra(c,d,i),i&&x&4&&bg(c,d);break;case 22:d.memoizedState===null&&ra(c,d,i),Qs(d,d.return);break;case 30:break;default:ra(c,d,i)}n=n.sibling}}function zu(e,n){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&Os(i))}function Vu(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Os(e))}function pn(e,n,i,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Eg(e,n,i,o),n=n.sibling}function Eg(e,n,i,o){var c=n.flags;switch(n.tag){case 0:case 11:case 15:pn(e,n,i,o),c&2048&&Ks(9,n);break;case 1:pn(e,n,i,o);break;case 3:pn(e,n,i,o),c&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Os(e)));break;case 12:if(c&2048){pn(e,n,i,o),e=n.stateNode;try{var d=n.memoizedProps,x=d.id,w=d.onPostCommit;typeof w=="function"&&w(x,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(j){Be(n,n.return,j)}}else pn(e,n,i,o);break;case 13:pn(e,n,i,o);break;case 23:break;case 22:d=n.stateNode,x=n.alternate,n.memoizedState!==null?d._visibility&2?pn(e,n,i,o):Zs(e,n):d._visibility&2?pn(e,n,i,o):(d._visibility|=2,ki(e,n,i,o,(n.subtreeFlags&10256)!==0)),c&2048&&zu(x,n);break;case 24:pn(e,n,i,o),c&2048&&Vu(n.alternate,n);break;default:pn(e,n,i,o)}}function ki(e,n,i,o,c){for(c=c&&(n.subtreeFlags&10256)!==0,n=n.child;n!==null;){var d=e,x=n,w=i,j=o,z=x.flags;switch(x.tag){case 0:case 11:case 15:ki(d,x,w,j,c),Ks(8,x);break;case 23:break;case 22:var q=x.stateNode;x.memoizedState!==null?q._visibility&2?ki(d,x,w,j,c):Zs(d,x):(q._visibility|=2,ki(d,x,w,j,c)),c&&z&2048&&zu(x.alternate,x);break;case 24:ki(d,x,w,j,c),c&&z&2048&&Vu(x.alternate,x);break;default:ki(d,x,w,j,c)}n=n.sibling}}function Zs(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=e,o=n,c=o.flags;switch(o.tag){case 22:Zs(i,o),c&2048&&zu(o.alternate,o);break;case 24:Zs(i,o),c&2048&&Vu(o.alternate,o);break;default:Zs(i,o)}n=n.sibling}}var Is=8192;function Oi(e){if(e.subtreeFlags&Is)for(e=e.child;e!==null;)Tg(e),e=e.sibling}function Tg(e){switch(e.tag){case 26:Oi(e),e.flags&Is&&e.memoizedState!==null&&WS(an,e.memoizedState,e.memoizedProps);break;case 5:Oi(e);break;case 3:case 4:var n=an;an=Ho(e.stateNode.containerInfo),Oi(e),an=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Is,Is=16777216,Oi(e),Is=n):Oi(e));break;default:Oi(e)}}function Ag(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function $s(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var o=n[i];ct=o,Mg(o,e)}Ag(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ng(e),e=e.sibling}function Ng(e){switch(e.tag){case 0:case 11:case 15:$s(e),e.flags&2048&&ia(9,e,e.return);break;case 3:$s(e);break;case 12:$s(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Co(e)):$s(e);break;default:$s(e)}}function Co(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var o=n[i];ct=o,Mg(o,e)}Ag(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ia(8,n,n.return),Co(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,Co(n));break;default:Co(n)}e=e.sibling}}function Mg(e,n){for(;ct!==null;){var i=ct;switch(i.tag){case 0:case 11:case 15:ia(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var o=i.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Os(i.memoizedState.cache)}if(o=i.child,o!==null)o.return=i,ct=o;else e:for(i=e;ct!==null;){o=ct;var c=o.sibling,d=o.return;if(vg(o),o===i){ct=null;break e}if(c!==null){c.return=d,ct=c;break e}ct=d}}}var mS={getCacheForType:function(e){var n=bt(nt),i=n.data.get(e);return i===void 0&&(i=e(),n.data.set(e,i)),i}},pS=typeof WeakMap=="function"?WeakMap:Map,ke=0,Pe=null,Te=null,Me=0,Oe=0,Lt=null,oa=!1,_i=!1,Lu=!1,Un=0,Xe=0,la=0,Fa=0,Bu=0,It=0,zi=0,Ws=null,Ct=null,Uu=!1,Pu=0,Do=1/0,Ro=null,ca=null,pt=0,ua=null,Vi=null,Li=0,Hu=0,Gu=null,jg=null,Js=0,qu=null;function Bt(){if((ke&2)!==0&&Me!==0)return Me&-Me;if(L.T!==null){var e=Ti;return e!==0?e:Iu()}return Yh()}function Cg(){It===0&&(It=(Me&536870912)===0||De?Ph():536870912);var e=Zt.current;return e!==null&&(e.flags|=32),It}function Ut(e,n,i){(e===Pe&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)&&(Bi(e,0),fa(e,Me,It,!1)),ys(e,i),((ke&2)===0||e!==Pe)&&(e===Pe&&((ke&2)===0&&(Fa|=i),Xe===4&&fa(e,Me,It,!1)),gn(e))}function Dg(e,n,i){if((ke&6)!==0)throw Error(r(327));var o=!i&&(n&124)===0&&(n&e.expiredLanes)===0||gs(e,n),c=o?vS(e,n):Fu(e,n,!0),d=o;do{if(c===0){_i&&!o&&fa(e,n,0,!1);break}else{if(i=e.current.alternate,d&&!gS(i)){c=Fu(e,n,!1),d=!1;continue}if(c===2){if(d=n,e.errorRecoveryDisabledLanes&d)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var w=e;c=Ws;var j=w.current.memoizedState.isDehydrated;if(j&&(Bi(w,x).flags|=256),x=Fu(w,x,!1),x!==2){if(Lu&&!j){w.errorRecoveryDisabledLanes|=d,Fa|=d,c=4;break e}d=Ct,Ct=c,d!==null&&(Ct===null?Ct=d:Ct.push.apply(Ct,d))}c=x}if(d=!1,c!==2)continue}}if(c===1){Bi(e,0),fa(e,n,0,!0);break}e:{switch(o=e,d=c,d){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:fa(o,n,It,!oa);break e;case 2:Ct=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Pu+300-vt(),10<c)){if(fa(o,n,It,!oa),Hr(o,0,!0)!==0)break e;o.timeoutHandle=sy(Rg.bind(null,o,i,Ct,Ro,Uu,n,It,Fa,zi,oa,d,2,-0,0),c);break e}Rg(o,i,Ct,Ro,Uu,n,It,Fa,zi,oa,d,0,-0,0)}}break}while(!0);gn(e)}function Rg(e,n,i,o,c,d,x,w,j,z,q,X,B,P){if(e.timeoutHandle=-1,X=n.subtreeFlags,(X&8192||(X&16785408)===16785408)&&(rr={stylesheets:null,count:0,unsuspend:$S},Tg(n),X=JS(),X!==null)){e.cancelPendingCommit=X(Bg.bind(null,e,n,d,i,o,c,x,w,j,q,1,B,P)),fa(e,d,x,!z);return}Bg(e,n,d,i,o,c,x,w,j)}function gS(e){for(var n=e;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var o=0;o<i.length;o++){var c=i[o],d=c.getSnapshot;c=c.value;try{if(!Ot(d(),c))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fa(e,n,i,o){n&=~Bu,n&=~Fa,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var c=n;0<c;){var d=31-kt(c),x=1<<d;o[d]=-1,c&=~x}i!==0&&Gh(e,i,n)}function ko(){return(ke&6)===0?(er(0),!1):!0}function Yu(){if(Te!==null){if(Oe===0)var e=Te.return;else e=Te,Rn=Pa=null,ou(e),Di=null,Ys=0,e=Te;for(;e!==null;)ug(e.alternate,e),e=e.return;Te=null}}function Bi(e,n){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,_S(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),Yu(),Pe=e,Te=i=jn(e.current,null),Me=n,Oe=0,Lt=null,oa=!1,_i=gs(e,n),Lu=!1,zi=It=Bu=Fa=la=Xe=0,Ct=Ws=null,Uu=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var c=31-kt(o),d=1<<c;n|=e[c],o&=~d}return Un=n,Jr(),i}function kg(e,n){we=null,L.H=xo,n===zs||n===lo?(n=Zm(),Oe=3):n===Fm?(n=Zm(),Oe=4):Oe=n===Ip?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Lt=n,Te===null&&(Xe=1,To(e,Xt(n,e.current)))}function Og(){var e=L.H;return L.H=xo,e===null?xo:e}function _g(){var e=L.A;return L.A=mS,e}function Xu(){Xe=4,oa||(Me&4194048)!==Me&&Zt.current!==null||(_i=!0),(la&134217727)===0&&(Fa&134217727)===0||Pe===null||fa(Pe,Me,It,!1)}function Fu(e,n,i){var o=ke;ke|=2;var c=Og(),d=_g();(Pe!==e||Me!==n)&&(Ro=null,Bi(e,n)),n=!1;var x=Xe;e:do try{if(Oe!==0&&Te!==null){var w=Te,j=Lt;switch(Oe){case 8:Yu(),x=6;break e;case 3:case 2:case 9:case 6:Zt.current===null&&(n=!0);var z=Oe;if(Oe=0,Lt=null,Ui(e,w,j,z),i&&_i){x=0;break e}break;default:z=Oe,Oe=0,Lt=null,Ui(e,w,j,z)}}yS(),x=Xe;break}catch(q){kg(e,q)}while(!0);return n&&e.shellSuspendCounter++,Rn=Pa=null,ke=o,L.H=c,L.A=d,Te===null&&(Pe=null,Me=0,Jr()),x}function yS(){for(;Te!==null;)zg(Te)}function vS(e,n){var i=ke;ke|=2;var o=Og(),c=_g();Pe!==e||Me!==n?(Ro=null,Do=vt()+500,Bi(e,n)):_i=gs(e,n);e:do try{if(Oe!==0&&Te!==null){n=Te;var d=Lt;t:switch(Oe){case 1:Oe=0,Lt=null,Ui(e,n,d,1);break;case 2:case 9:if(Km(d)){Oe=0,Lt=null,Vg(n);break}n=function(){Oe!==2&&Oe!==9||Pe!==e||(Oe=7),gn(e)},d.then(n,n);break e;case 3:Oe=7;break e;case 4:Oe=5;break e;case 7:Km(d)?(Oe=0,Lt=null,Vg(n)):(Oe=0,Lt=null,Ui(e,n,d,7));break;case 5:var x=null;switch(Te.tag){case 26:x=Te.memoizedState;case 5:case 27:var w=Te;if(!x||yy(x)){Oe=0,Lt=null;var j=w.sibling;if(j!==null)Te=j;else{var z=w.return;z!==null?(Te=z,Oo(z)):Te=null}break t}}Oe=0,Lt=null,Ui(e,n,d,5);break;case 6:Oe=0,Lt=null,Ui(e,n,d,6);break;case 8:Yu(),Xe=6;break e;default:throw Error(r(462))}}xS();break}catch(q){kg(e,q)}while(!0);return Rn=Pa=null,L.H=o,L.A=c,ke=i,Te!==null?0:(Pe=null,Me=0,Jr(),Xe)}function xS(){for(;Te!==null&&!oc();)zg(Te)}function zg(e){var n=lg(e.alternate,e,Un);e.memoizedProps=e.pendingProps,n===null?Oo(e):Te=n}function Vg(e){var n=e,i=n.alternate;switch(n.tag){case 15:case 0:n=ng(i,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=ng(i,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:ou(n);default:ug(i,n),n=Te=Lm(n,Un),n=lg(i,n,Un)}e.memoizedProps=e.pendingProps,n===null?Oo(e):Te=n}function Ui(e,n,i,o){Rn=Pa=null,ou(n),Di=null,Ys=0;var c=n.return;try{if(lS(e,c,n,i,Me)){Xe=1,To(e,Xt(i,e.current)),Te=null;return}}catch(d){if(c!==null)throw Te=c,d;Xe=1,To(e,Xt(i,e.current)),Te=null;return}n.flags&32768?(De||o===1?e=!0:_i||(Me&536870912)!==0?e=!1:(oa=e=!0,(o===2||o===9||o===3||o===6)&&(o=Zt.current,o!==null&&o.tag===13&&(o.flags|=16384))),Lg(n,e)):Oo(n)}function Oo(e){var n=e;do{if((n.flags&32768)!==0){Lg(n,oa);return}e=n.return;var i=uS(n.alternate,n,Un);if(i!==null){Te=i;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=e}while(n!==null);Xe===0&&(Xe=5)}function Lg(e,n){do{var i=fS(e.alternate,e);if(i!==null){i.flags&=32767,Te=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(e=e.sibling,e!==null)){Te=e;return}Te=e=i}while(e!==null);Xe=6,Te=null}function Bg(e,n,i,o,c,d,x,w,j){e.cancelPendingCommit=null;do _o();while(pt!==0);if((ke&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(d=n.lanes|n.childLanes,d|=Vc,$2(e,i,d,x,w,j),e===Pe&&(Te=Pe=null,Me=0),Vi=n,ua=e,Li=i,Hu=d,Gu=c,jg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ES(Br,function(){return qg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=L.T,L.T=null,c=F.p,F.p=2,x=ke,ke|=4;try{dS(e,n,i)}finally{ke=x,F.p=c,L.T=o}}pt=1,Ug(),Pg(),Hg()}}function Ug(){if(pt===1){pt=0;var e=ua,n=Vi,i=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||i){i=L.T,L.T=null;var o=F.p;F.p=2;var c=ke;ke|=4;try{wg(n,e);var d=sf,x=Mm(e.containerInfo),w=d.focusedElem,j=d.selectionRange;if(x!==w&&w&&w.ownerDocument&&Nm(w.ownerDocument.documentElement,w)){if(j!==null&&Rc(w)){var z=j.start,q=j.end;if(q===void 0&&(q=z),"selectionStart"in w)w.selectionStart=z,w.selectionEnd=Math.min(q,w.value.length);else{var X=w.ownerDocument||document,B=X&&X.defaultView||window;if(B.getSelection){var P=B.getSelection(),ve=w.textContent.length,me=Math.min(j.start,ve),Ve=j.end===void 0?me:Math.min(j.end,ve);!P.extend&&me>Ve&&(x=Ve,Ve=me,me=x);var k=Am(w,me),D=Am(w,Ve);if(k&&D&&(P.rangeCount!==1||P.anchorNode!==k.node||P.anchorOffset!==k.offset||P.focusNode!==D.node||P.focusOffset!==D.offset)){var O=X.createRange();O.setStart(k.node,k.offset),P.removeAllRanges(),me>Ve?(P.addRange(O),P.extend(D.node,D.offset)):(O.setEnd(D.node,D.offset),P.addRange(O))}}}}for(X=[],P=w;P=P.parentNode;)P.nodeType===1&&X.push({element:P,left:P.scrollLeft,top:P.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<X.length;w++){var Y=X[w];Y.element.scrollLeft=Y.left,Y.element.scrollTop=Y.top}}Fo=!!af,sf=af=null}finally{ke=c,F.p=o,L.T=i}}e.current=n,pt=2}}function Pg(){if(pt===2){pt=0;var e=ua,n=Vi,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=L.T,L.T=null;var o=F.p;F.p=2;var c=ke;ke|=4;try{yg(e,n.alternate,n)}finally{ke=c,F.p=o,L.T=i}}pt=3}}function Hg(){if(pt===4||pt===3){pt=0,Lr();var e=ua,n=Vi,i=Li,o=jg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?pt=5:(pt=0,Vi=ua=null,Gg(e,e.pendingLanes));var c=e.pendingLanes;if(c===0&&(ca=null),uc(i),n=n.stateNode,Rt&&typeof Rt.onCommitFiberRoot=="function")try{Rt.onCommitFiberRoot(ps,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=L.T,c=F.p,F.p=2,L.T=null;try{for(var d=e.onRecoverableError,x=0;x<o.length;x++){var w=o[x];d(w.value,{componentStack:w.stack})}}finally{L.T=n,F.p=c}}(Li&3)!==0&&_o(),gn(e),c=e.pendingLanes,(i&4194090)!==0&&(c&42)!==0?e===qu?Js++:(Js=0,qu=e):Js=0,er(0)}}function Gg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Os(n)))}function _o(e){return Ug(),Pg(),Hg(),qg()}function qg(){if(pt!==5)return!1;var e=ua,n=Hu;Hu=0;var i=uc(Li),o=L.T,c=F.p;try{F.p=32>i?32:i,L.T=null,i=Gu,Gu=null;var d=ua,x=Li;if(pt=0,Vi=ua=null,Li=0,(ke&6)!==0)throw Error(r(331));var w=ke;if(ke|=4,Ng(d.current),Eg(d,d.current,x,i),ke=w,er(0,!1),Rt&&typeof Rt.onPostCommitFiberRoot=="function")try{Rt.onPostCommitFiberRoot(ps,d)}catch{}return!0}finally{F.p=c,L.T=o,Gg(e,n)}}function Yg(e,n,i){n=Xt(i,n),n=wu(e.stateNode,n,2),e=ea(e,n,2),e!==null&&(ys(e,2),gn(e))}function Be(e,n,i){if(e.tag===3)Yg(e,e,i);else for(;n!==null;){if(n.tag===3){Yg(n,e,i);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ca===null||!ca.has(o))){e=Xt(i,e),i=Qp(2),o=ea(n,i,2),o!==null&&(Zp(i,o,n,e),ys(o,2),gn(o));break}}n=n.return}}function Ku(e,n,i){var o=e.pingCache;if(o===null){o=e.pingCache=new pS;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(i)||(Lu=!0,c.add(i),e=bS.bind(null,e,n,i),n.then(e,e))}function bS(e,n,i){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Pe===e&&(Me&i)===i&&(Xe===4||Xe===3&&(Me&62914560)===Me&&300>vt()-Pu?(ke&2)===0&&Bi(e,0):Bu|=i,zi===Me&&(zi=0)),gn(e)}function Xg(e,n){n===0&&(n=Hh()),e=bi(e,n),e!==null&&(ys(e,n),gn(e))}function wS(e){var n=e.memoizedState,i=0;n!==null&&(i=n.retryLane),Xg(e,i)}function SS(e,n){var i=0;switch(e.tag){case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(i=c.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),Xg(e,i)}function ES(e,n){return fn(e,n)}var zo=null,Pi=null,Qu=!1,Vo=!1,Zu=!1,Ka=0;function gn(e){e!==Pi&&e.next===null&&(Pi===null?zo=Pi=e:Pi=Pi.next=e),Vo=!0,Qu||(Qu=!0,AS())}function er(e,n){if(!Zu&&Vo){Zu=!0;do for(var i=!1,o=zo;o!==null;){if(e!==0){var c=o.pendingLanes;if(c===0)var d=0;else{var x=o.suspendedLanes,w=o.pingedLanes;d=(1<<31-kt(42|e)+1)-1,d&=c&~(x&~w),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(i=!0,Zg(o,d))}else d=Me,d=Hr(o,o===Pe?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||gs(o,d)||(i=!0,Zg(o,d));o=o.next}while(i);Zu=!1}}function TS(){Fg()}function Fg(){Vo=Qu=!1;var e=0;Ka!==0&&(OS()&&(e=Ka),Ka=0);for(var n=vt(),i=null,o=zo;o!==null;){var c=o.next,d=Kg(o,n);d===0?(o.next=null,i===null?zo=c:i.next=c,c===null&&(Pi=i)):(i=o,(e!==0||(d&3)!==0)&&(Vo=!0)),o=c}er(e)}function Kg(e,n){for(var i=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var x=31-kt(d),w=1<<x,j=c[x];j===-1?((w&i)===0||(w&o)!==0)&&(c[x]=I2(w,n)):j<=n&&(e.expiredLanes|=w),d&=~w}if(n=Pe,i=Me,i=Hr(e,e===n?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,i===0||e===n&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&tn(o),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||gs(e,i)){if(n=i&-i,n===e.callbackPriority)return n;switch(o!==null&&tn(o),uc(i)){case 2:case 8:i=Bh;break;case 32:i=Br;break;case 268435456:i=Uh;break;default:i=Br}return o=Qg.bind(null,e),i=fn(i,o),e.callbackPriority=n,e.callbackNode=i,n}return o!==null&&o!==null&&tn(o),e.callbackPriority=2,e.callbackNode=null,2}function Qg(e,n){if(pt!==0&&pt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(_o()&&e.callbackNode!==i)return null;var o=Me;return o=Hr(e,e===Pe?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Dg(e,o,n),Kg(e,vt()),e.callbackNode!=null&&e.callbackNode===i?Qg.bind(null,e):null)}function Zg(e,n){if(_o())return null;Dg(e,n,!0)}function AS(){zS(function(){(ke&6)!==0?fn(Lh,TS):Fg()})}function Iu(){return Ka===0&&(Ka=Ph()),Ka}function Ig(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Fr(""+e)}function $g(e,n){var i=n.ownerDocument.createElement("input");return i.name=n.name,i.value=n.value,e.id&&i.setAttribute("form",e.id),n.parentNode.insertBefore(i,n),e=new FormData(e),i.parentNode.removeChild(i),e}function NS(e,n,i,o,c){if(n==="submit"&&i&&i.stateNode===c){var d=Ig((c[At]||null).action),x=o.submitter;x&&(n=(n=x[At]||null)?Ig(n.formAction):x.getAttribute("formAction"),n!==null&&(d=n,x=null));var w=new Ir("action","action",null,o,c);e.push({event:w,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ka!==0){var j=x?$g(c,x):new FormData(c);gu(i,{pending:!0,data:j,method:c.method,action:d},null,j)}}else typeof d=="function"&&(w.preventDefault(),j=x?$g(c,x):new FormData(c),gu(i,{pending:!0,data:j,method:c.method,action:d},d,j))},currentTarget:c}]})}}for(var $u=0;$u<zc.length;$u++){var Wu=zc[$u],MS=Wu.toLowerCase(),jS=Wu[0].toUpperCase()+Wu.slice(1);nn(MS,"on"+jS)}nn(Dm,"onAnimationEnd"),nn(Rm,"onAnimationIteration"),nn(km,"onAnimationStart"),nn("dblclick","onDoubleClick"),nn("focusin","onFocus"),nn("focusout","onBlur"),nn(Xw,"onTransitionRun"),nn(Fw,"onTransitionStart"),nn(Kw,"onTransitionCancel"),nn(Om,"onTransitionEnd"),ui("onMouseEnter",["mouseout","mouseover"]),ui("onMouseLeave",["mouseout","mouseover"]),ui("onPointerEnter",["pointerout","pointerover"]),ui("onPointerLeave",["pointerout","pointerover"]),Ra("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ra("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ra("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ra("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),CS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tr));function Wg(e,n){n=(n&4)!==0;for(var i=0;i<e.length;i++){var o=e[i],c=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var x=o.length-1;0<=x;x--){var w=o[x],j=w.instance,z=w.currentTarget;if(w=w.listener,j!==d&&c.isPropagationStopped())break e;d=w,c.currentTarget=z;try{d(c)}catch(q){Eo(q)}c.currentTarget=null,d=j}else for(x=0;x<o.length;x++){if(w=o[x],j=w.instance,z=w.currentTarget,w=w.listener,j!==d&&c.isPropagationStopped())break e;d=w,c.currentTarget=z;try{d(c)}catch(q){Eo(q)}c.currentTarget=null,d=j}}}}function Ae(e,n){var i=n[fc];i===void 0&&(i=n[fc]=new Set);var o=e+"__bubble";i.has(o)||(Jg(n,e,2,!1),i.add(o))}function Ju(e,n,i){var o=0;n&&(o|=4),Jg(i,e,o,n)}var Lo="_reactListening"+Math.random().toString(36).slice(2);function ef(e){if(!e[Lo]){e[Lo]=!0,Fh.forEach(function(i){i!=="selectionchange"&&(CS.has(i)||Ju(i,!1,e),Ju(i,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Lo]||(n[Lo]=!0,Ju("selectionchange",!1,n))}}function Jg(e,n,i,o){switch(Ey(n)){case 2:var c=nE;break;case 8:c=aE;break;default:c=pf}i=c.bind(null,n,i,e),c=void 0,!Sc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(n,i,{capture:!0,passive:c}):e.addEventListener(n,i,!0):c!==void 0?e.addEventListener(n,i,{passive:c}):e.addEventListener(n,i,!1)}function tf(e,n,i,o,c){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var w=o.stateNode.containerInfo;if(w===c)break;if(x===4)for(x=o.return;x!==null;){var j=x.tag;if((j===3||j===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;w!==null;){if(x=oi(w),x===null)return;if(j=x.tag,j===5||j===6||j===26||j===27){o=d=x;continue e}w=w.parentNode}}o=o.return}rm(function(){var z=d,q=bc(i),X=[];e:{var B=_m.get(e);if(B!==void 0){var P=Ir,ve=e;switch(e){case"keypress":if(Qr(i)===0)break e;case"keydown":case"keyup":P=Ew;break;case"focusin":ve="focus",P=Nc;break;case"focusout":ve="blur",P=Nc;break;case"beforeblur":case"afterblur":P=Nc;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":P=cm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":P=fw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":P=Nw;break;case Dm:case Rm:case km:P=mw;break;case Om:P=jw;break;case"scroll":case"scrollend":P=cw;break;case"wheel":P=Dw;break;case"copy":case"cut":case"paste":P=gw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":P=fm;break;case"toggle":case"beforetoggle":P=kw}var me=(n&4)!==0,Ve=!me&&(e==="scroll"||e==="scrollend"),k=me?B!==null?B+"Capture":null:B;me=[];for(var D=z,O;D!==null;){var Y=D;if(O=Y.stateNode,Y=Y.tag,Y!==5&&Y!==26&&Y!==27||O===null||k===null||(Y=bs(D,k),Y!=null&&me.push(nr(D,Y,O))),Ve)break;D=D.return}0<me.length&&(B=new P(B,ve,null,i,q),X.push({event:B,listeners:me}))}}if((n&7)===0){e:{if(B=e==="mouseover"||e==="pointerover",P=e==="mouseout"||e==="pointerout",B&&i!==xc&&(ve=i.relatedTarget||i.fromElement)&&(oi(ve)||ve[ri]))break e;if((P||B)&&(B=q.window===q?q:(B=q.ownerDocument)?B.defaultView||B.parentWindow:window,P?(ve=i.relatedTarget||i.toElement,P=z,ve=ve?oi(ve):null,ve!==null&&(Ve=u(ve),me=ve.tag,ve!==Ve||me!==5&&me!==27&&me!==6)&&(ve=null)):(P=null,ve=z),P!==ve)){if(me=cm,Y="onMouseLeave",k="onMouseEnter",D="mouse",(e==="pointerout"||e==="pointerover")&&(me=fm,Y="onPointerLeave",k="onPointerEnter",D="pointer"),Ve=P==null?B:xs(P),O=ve==null?B:xs(ve),B=new me(Y,D+"leave",P,i,q),B.target=Ve,B.relatedTarget=O,Y=null,oi(q)===z&&(me=new me(k,D+"enter",ve,i,q),me.target=O,me.relatedTarget=Ve,Y=me),Ve=Y,P&&ve)t:{for(me=P,k=ve,D=0,O=me;O;O=Hi(O))D++;for(O=0,Y=k;Y;Y=Hi(Y))O++;for(;0<D-O;)me=Hi(me),D--;for(;0<O-D;)k=Hi(k),O--;for(;D--;){if(me===k||k!==null&&me===k.alternate)break t;me=Hi(me),k=Hi(k)}me=null}else me=null;P!==null&&ey(X,B,P,me,!1),ve!==null&&Ve!==null&&ey(X,Ve,ve,me,!0)}}e:{if(B=z?xs(z):window,P=B.nodeName&&B.nodeName.toLowerCase(),P==="select"||P==="input"&&B.type==="file")var oe=xm;else if(ym(B))if(bm)oe=Gw;else{oe=Pw;var Ee=Uw}else P=B.nodeName,!P||P.toLowerCase()!=="input"||B.type!=="checkbox"&&B.type!=="radio"?z&&vc(z.elementType)&&(oe=xm):oe=Hw;if(oe&&(oe=oe(e,z))){vm(X,oe,i,q);break e}Ee&&Ee(e,B,z),e==="focusout"&&z&&B.type==="number"&&z.memoizedProps.value!=null&&yc(B,"number",B.value)}switch(Ee=z?xs(z):window,e){case"focusin":(ym(Ee)||Ee.contentEditable==="true")&&(yi=Ee,kc=z,js=null);break;case"focusout":js=kc=yi=null;break;case"mousedown":Oc=!0;break;case"contextmenu":case"mouseup":case"dragend":Oc=!1,jm(X,i,q);break;case"selectionchange":if(Yw)break;case"keydown":case"keyup":jm(X,i,q)}var ue;if(jc)e:{switch(e){case"compositionstart":var pe="onCompositionStart";break e;case"compositionend":pe="onCompositionEnd";break e;case"compositionupdate":pe="onCompositionUpdate";break e}pe=void 0}else gi?pm(e,i)&&(pe="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(pe="onCompositionStart");pe&&(dm&&i.locale!=="ko"&&(gi||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&gi&&(ue=om()):(In=q,Ec="value"in In?In.value:In.textContent,gi=!0)),Ee=Bo(z,pe),0<Ee.length&&(pe=new um(pe,e,null,i,q),X.push({event:pe,listeners:Ee}),ue?pe.data=ue:(ue=gm(i),ue!==null&&(pe.data=ue)))),(ue=_w?zw(e,i):Vw(e,i))&&(pe=Bo(z,"onBeforeInput"),0<pe.length&&(Ee=new um("onBeforeInput","beforeinput",null,i,q),X.push({event:Ee,listeners:pe}),Ee.data=ue)),NS(X,e,z,i,q)}Wg(X,n)})}function nr(e,n,i){return{instance:e,listener:n,currentTarget:i}}function Bo(e,n){for(var i=n+"Capture",o=[];e!==null;){var c=e,d=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||d===null||(c=bs(e,i),c!=null&&o.unshift(nr(e,c,d)),c=bs(e,n),c!=null&&o.push(nr(e,c,d))),e.tag===3)return o;e=e.return}return[]}function Hi(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ey(e,n,i,o,c){for(var d=n._reactName,x=[];i!==null&&i!==o;){var w=i,j=w.alternate,z=w.stateNode;if(w=w.tag,j!==null&&j===o)break;w!==5&&w!==26&&w!==27||z===null||(j=z,c?(z=bs(i,d),z!=null&&x.unshift(nr(i,z,j))):c||(z=bs(i,d),z!=null&&x.push(nr(i,z,j)))),i=i.return}x.length!==0&&e.push({event:n,listeners:x})}var DS=/\r\n?/g,RS=/\u0000|\uFFFD/g;function ty(e){return(typeof e=="string"?e:""+e).replace(DS,`
`).replace(RS,"")}function ny(e,n){return n=ty(n),ty(e)===n}function Uo(){}function ze(e,n,i,o,c,d){switch(i){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||hi(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&hi(e,""+o);break;case"className":qr(e,"class",o);break;case"tabIndex":qr(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":qr(e,i,o);break;case"style":im(e,o,d);break;case"data":if(n!=="object"){qr(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||i!=="href")){e.removeAttribute(i);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(i);break}o=Fr(""+o),e.setAttribute(i,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(i==="formAction"?(n!=="input"&&ze(e,n,"name",c.name,c,null),ze(e,n,"formEncType",c.formEncType,c,null),ze(e,n,"formMethod",c.formMethod,c,null),ze(e,n,"formTarget",c.formTarget,c,null)):(ze(e,n,"encType",c.encType,c,null),ze(e,n,"method",c.method,c,null),ze(e,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(i);break}o=Fr(""+o),e.setAttribute(i,o);break;case"onClick":o!=null&&(e.onclick=Uo);break;case"onScroll":o!=null&&Ae("scroll",e);break;case"onScrollEnd":o!=null&&Ae("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(i=o.__html,i!=null){if(c.children!=null)throw Error(r(60));e.innerHTML=i}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}i=Fr(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(i,""+o):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":o===!0?e.setAttribute(i,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(i,o):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(i,o):e.removeAttribute(i);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(i):e.setAttribute(i,o);break;case"popover":Ae("beforetoggle",e),Ae("toggle",e),Gr(e,"popover",o);break;case"xlinkActuate":Nn(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Nn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Nn(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Nn(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Nn(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Nn(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Nn(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Nn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Nn(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Gr(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=ow.get(i)||i,Gr(e,i,o))}}function nf(e,n,i,o,c,d){switch(i){case"style":im(e,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(i=o.__html,i!=null){if(c.children!=null)throw Error(r(60));e.innerHTML=i}}break;case"children":typeof o=="string"?hi(e,o):(typeof o=="number"||typeof o=="bigint")&&hi(e,""+o);break;case"onScroll":o!=null&&Ae("scroll",e);break;case"onScrollEnd":o!=null&&Ae("scrollend",e);break;case"onClick":o!=null&&(e.onclick=Uo);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Kh.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(c=i.endsWith("Capture"),n=i.slice(2,c?i.length-7:void 0),d=e[At]||null,d=d!=null?d[i]:null,typeof d=="function"&&e.removeEventListener(n,d,c),typeof o=="function")){typeof d!="function"&&d!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(n,o,c);break e}i in e?e[i]=o:o===!0?e.setAttribute(i,""):Gr(e,i,o)}}}function gt(e,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",e),Ae("load",e);var o=!1,c=!1,d;for(d in i)if(i.hasOwnProperty(d)){var x=i[d];if(x!=null)switch(d){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(e,n,d,x,i,null)}}c&&ze(e,n,"srcSet",i.srcSet,i,null),o&&ze(e,n,"src",i.src,i,null);return;case"input":Ae("invalid",e);var w=d=x=c=null,j=null,z=null;for(o in i)if(i.hasOwnProperty(o)){var q=i[o];if(q!=null)switch(o){case"name":c=q;break;case"type":x=q;break;case"checked":j=q;break;case"defaultChecked":z=q;break;case"value":d=q;break;case"defaultValue":w=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,n));break;default:ze(e,n,o,q,i,null)}}em(e,d,w,j,z,x,c,!1),Yr(e);return;case"select":Ae("invalid",e),o=x=d=null;for(c in i)if(i.hasOwnProperty(c)&&(w=i[c],w!=null))switch(c){case"value":d=w;break;case"defaultValue":x=w;break;case"multiple":o=w;default:ze(e,n,c,w,i,null)}n=d,i=x,e.multiple=!!o,n!=null?di(e,!!o,n,!1):i!=null&&di(e,!!o,i,!0);return;case"textarea":Ae("invalid",e),d=c=o=null;for(x in i)if(i.hasOwnProperty(x)&&(w=i[x],w!=null))switch(x){case"value":o=w;break;case"defaultValue":c=w;break;case"children":d=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(r(91));break;default:ze(e,n,x,w,i,null)}nm(e,o,c,d),Yr(e);return;case"option":for(j in i)i.hasOwnProperty(j)&&(o=i[j],o!=null)&&(j==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":ze(e,n,j,o,i,null));return;case"dialog":Ae("beforetoggle",e),Ae("toggle",e),Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":Ae("load",e);break;case"video":case"audio":for(o=0;o<tr.length;o++)Ae(tr[o],e);break;case"image":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"embed":case"source":case"link":Ae("error",e),Ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(z in i)if(i.hasOwnProperty(z)&&(o=i[z],o!=null))switch(z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(e,n,z,o,i,null)}return;default:if(vc(n)){for(q in i)i.hasOwnProperty(q)&&(o=i[q],o!==void 0&&nf(e,n,q,o,i,void 0));return}}for(w in i)i.hasOwnProperty(w)&&(o=i[w],o!=null&&ze(e,n,w,o,i,null))}function kS(e,n,i,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,d=null,x=null,w=null,j=null,z=null,q=null;for(P in i){var X=i[P];if(i.hasOwnProperty(P)&&X!=null)switch(P){case"checked":break;case"value":break;case"defaultValue":j=X;default:o.hasOwnProperty(P)||ze(e,n,P,null,o,X)}}for(var B in o){var P=o[B];if(X=i[B],o.hasOwnProperty(B)&&(P!=null||X!=null))switch(B){case"type":d=P;break;case"name":c=P;break;case"checked":z=P;break;case"defaultChecked":q=P;break;case"value":x=P;break;case"defaultValue":w=P;break;case"children":case"dangerouslySetInnerHTML":if(P!=null)throw Error(r(137,n));break;default:P!==X&&ze(e,n,B,P,o,X)}}gc(e,x,w,j,z,q,d,c);return;case"select":P=x=w=B=null;for(d in i)if(j=i[d],i.hasOwnProperty(d)&&j!=null)switch(d){case"value":break;case"multiple":P=j;default:o.hasOwnProperty(d)||ze(e,n,d,null,o,j)}for(c in o)if(d=o[c],j=i[c],o.hasOwnProperty(c)&&(d!=null||j!=null))switch(c){case"value":B=d;break;case"defaultValue":w=d;break;case"multiple":x=d;default:d!==j&&ze(e,n,c,d,o,j)}n=w,i=x,o=P,B!=null?di(e,!!i,B,!1):!!o!=!!i&&(n!=null?di(e,!!i,n,!0):di(e,!!i,i?[]:"",!1));return;case"textarea":P=B=null;for(w in i)if(c=i[w],i.hasOwnProperty(w)&&c!=null&&!o.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:ze(e,n,w,null,o,c)}for(x in o)if(c=o[x],d=i[x],o.hasOwnProperty(x)&&(c!=null||d!=null))switch(x){case"value":B=c;break;case"defaultValue":P=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==d&&ze(e,n,x,c,o,d)}tm(e,B,P);return;case"option":for(var ve in i)B=i[ve],i.hasOwnProperty(ve)&&B!=null&&!o.hasOwnProperty(ve)&&(ve==="selected"?e.selected=!1:ze(e,n,ve,null,o,B));for(j in o)B=o[j],P=i[j],o.hasOwnProperty(j)&&B!==P&&(B!=null||P!=null)&&(j==="selected"?e.selected=B&&typeof B!="function"&&typeof B!="symbol":ze(e,n,j,B,o,P));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var me in i)B=i[me],i.hasOwnProperty(me)&&B!=null&&!o.hasOwnProperty(me)&&ze(e,n,me,null,o,B);for(z in o)if(B=o[z],P=i[z],o.hasOwnProperty(z)&&B!==P&&(B!=null||P!=null))switch(z){case"children":case"dangerouslySetInnerHTML":if(B!=null)throw Error(r(137,n));break;default:ze(e,n,z,B,o,P)}return;default:if(vc(n)){for(var Ve in i)B=i[Ve],i.hasOwnProperty(Ve)&&B!==void 0&&!o.hasOwnProperty(Ve)&&nf(e,n,Ve,void 0,o,B);for(q in o)B=o[q],P=i[q],!o.hasOwnProperty(q)||B===P||B===void 0&&P===void 0||nf(e,n,q,B,o,P);return}}for(var k in i)B=i[k],i.hasOwnProperty(k)&&B!=null&&!o.hasOwnProperty(k)&&ze(e,n,k,null,o,B);for(X in o)B=o[X],P=i[X],!o.hasOwnProperty(X)||B===P||B==null&&P==null||ze(e,n,X,B,o,P)}var af=null,sf=null;function Po(e){return e.nodeType===9?e:e.ownerDocument}function ay(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function iy(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function rf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var of=null;function OS(){var e=window.event;return e&&e.type==="popstate"?e===of?!1:(of=e,!0):(of=null,!1)}var sy=typeof setTimeout=="function"?setTimeout:void 0,_S=typeof clearTimeout=="function"?clearTimeout:void 0,ry=typeof Promise=="function"?Promise:void 0,zS=typeof queueMicrotask=="function"?queueMicrotask:typeof ry<"u"?function(e){return ry.resolve(null).then(e).catch(VS)}:sy;function VS(e){setTimeout(function(){throw e})}function da(e){return e==="head"}function oy(e,n){var i=n,o=0,c=0;do{var d=i.nextSibling;if(e.removeChild(i),d&&d.nodeType===8)if(i=d.data,i==="/$"){if(0<o&&8>o){i=o;var x=e.ownerDocument;if(i&1&&ar(x.documentElement),i&2&&ar(x.body),i&4)for(i=x.head,ar(i),x=i.firstChild;x;){var w=x.nextSibling,j=x.nodeName;x[vs]||j==="SCRIPT"||j==="STYLE"||j==="LINK"&&x.rel.toLowerCase()==="stylesheet"||i.removeChild(x),x=w}}if(c===0){e.removeChild(d),fr(n);return}c--}else i==="$"||i==="$?"||i==="$!"?c++:o=i.charCodeAt(0)-48;else o=0;i=d}while(i);fr(n)}function lf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":lf(i),dc(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function LS(e,n,i,o){for(;e.nodeType===1;){var c=i;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[vs])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var d=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=sn(e.nextSibling),e===null)break}return null}function BS(e,n,i){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=sn(e.nextSibling),e===null))return null;return e}function cf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function US(e,n){var i=e.ownerDocument;if(e.data!=="$?"||i.readyState==="complete")n();else{var o=function(){n(),i.removeEventListener("DOMContentLoaded",o)};i.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function sn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="F!"||n==="F")break;if(n==="/$")return null}}return e}var uf=null;function ly(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"){if(n===0)return e;n--}else i==="/$"&&n++}e=e.previousSibling}return null}function cy(e,n,i){switch(n=Po(i),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function ar(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);dc(e)}var $t=new Map,uy=new Set;function Ho(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Pn=F.d;F.d={f:PS,r:HS,D:GS,C:qS,L:YS,m:XS,X:KS,S:FS,M:QS};function PS(){var e=Pn.f(),n=ko();return e||n}function HS(e){var n=li(e);n!==null&&n.tag===5&&n.type==="form"?Dp(n):Pn.r(e)}var Gi=typeof document>"u"?null:document;function fy(e,n,i){var o=Gi;if(o&&typeof n=="string"&&n){var c=Yt(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof i=="string"&&(c+='[crossorigin="'+i+'"]'),uy.has(c)||(uy.add(c),e={rel:e,crossOrigin:i,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),gt(n,"link",e),ot(n),o.head.appendChild(n)))}}function GS(e){Pn.D(e),fy("dns-prefetch",e,null)}function qS(e,n){Pn.C(e,n),fy("preconnect",e,n)}function YS(e,n,i){Pn.L(e,n,i);var o=Gi;if(o&&e&&n){var c='link[rel="preload"][as="'+Yt(n)+'"]';n==="image"&&i&&i.imageSrcSet?(c+='[imagesrcset="'+Yt(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(c+='[imagesizes="'+Yt(i.imageSizes)+'"]')):c+='[href="'+Yt(e)+'"]';var d=c;switch(n){case"style":d=qi(e);break;case"script":d=Yi(e)}$t.has(d)||(e=y({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:e,as:n},i),$t.set(d,e),o.querySelector(c)!==null||n==="style"&&o.querySelector(ir(d))||n==="script"&&o.querySelector(sr(d))||(n=o.createElement("link"),gt(n,"link",e),ot(n),o.head.appendChild(n)))}}function XS(e,n){Pn.m(e,n);var i=Gi;if(i&&e){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Yt(o)+'"][href="'+Yt(e)+'"]',d=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Yi(e)}if(!$t.has(d)&&(e=y({rel:"modulepreload",href:e},n),$t.set(d,e),i.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(sr(d)))return}o=i.createElement("link"),gt(o,"link",e),ot(o),i.head.appendChild(o)}}}function FS(e,n,i){Pn.S(e,n,i);var o=Gi;if(o&&e){var c=ci(o).hoistableStyles,d=qi(e);n=n||"default";var x=c.get(d);if(!x){var w={loading:0,preload:null};if(x=o.querySelector(ir(d)))w.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},i),(i=$t.get(d))&&ff(e,i);var j=x=o.createElement("link");ot(j),gt(j,"link",e),j._p=new Promise(function(z,q){j.onload=z,j.onerror=q}),j.addEventListener("load",function(){w.loading|=1}),j.addEventListener("error",function(){w.loading|=2}),w.loading|=4,Go(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:w},c.set(d,x)}}}function KS(e,n){Pn.X(e,n);var i=Gi;if(i&&e){var o=ci(i).hoistableScripts,c=Yi(e),d=o.get(c);d||(d=i.querySelector(sr(c)),d||(e=y({src:e,async:!0},n),(n=$t.get(c))&&df(e,n),d=i.createElement("script"),ot(d),gt(d,"link",e),i.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function QS(e,n){Pn.M(e,n);var i=Gi;if(i&&e){var o=ci(i).hoistableScripts,c=Yi(e),d=o.get(c);d||(d=i.querySelector(sr(c)),d||(e=y({src:e,async:!0,type:"module"},n),(n=$t.get(c))&&df(e,n),d=i.createElement("script"),ot(d),gt(d,"link",e),i.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function dy(e,n,i,o){var c=(c=ie.current)?Ho(c):null;if(!c)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(n=qi(i.href),i=ci(c).hoistableStyles,o=i.get(n),o||(o={type:"style",instance:null,count:0,state:null},i.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=qi(i.href);var d=ci(c).hoistableStyles,x=d.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,x),(d=c.querySelector(ir(e)))&&!d._p&&(x.instance=d,x.state.loading=5),$t.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},$t.set(e,i),d||ZS(c,e,i,x.state))),n&&o===null)throw Error(r(528,""));return x}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Yi(i),i=ci(c).hoistableScripts,o=i.get(n),o||(o={type:"script",instance:null,count:0,state:null},i.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function qi(e){return'href="'+Yt(e)+'"'}function ir(e){return'link[rel="stylesheet"]['+e+"]"}function hy(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function ZS(e,n,i,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),gt(n,"link",i),ot(n),e.head.appendChild(n))}function Yi(e){return'[src="'+Yt(e)+'"]'}function sr(e){return"script[async]"+e}function my(e,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Yt(i.href)+'"]');if(o)return n.instance=o,ot(o),o;var c=y({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),ot(o),gt(o,"style",c),Go(o,i.precedence,e),n.instance=o;case"stylesheet":c=qi(i.href);var d=e.querySelector(ir(c));if(d)return n.state.loading|=4,n.instance=d,ot(d),d;o=hy(i),(c=$t.get(c))&&ff(o,c),d=(e.ownerDocument||e).createElement("link"),ot(d);var x=d;return x._p=new Promise(function(w,j){x.onload=w,x.onerror=j}),gt(d,"link",o),n.state.loading|=4,Go(d,i.precedence,e),n.instance=d;case"script":return d=Yi(i.src),(c=e.querySelector(sr(d)))?(n.instance=c,ot(c),c):(o=i,(c=$t.get(d))&&(o=y({},i),df(o,c)),e=e.ownerDocument||e,c=e.createElement("script"),ot(c),gt(c,"link",o),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Go(o,i.precedence,e));return n.instance}function Go(e,n,i){for(var o=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,d=c,x=0;x<o.length;x++){var w=o[x];if(w.dataset.precedence===n)d=w;else if(d!==c)break}d?d.parentNode.insertBefore(e,d.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(e,n.firstChild))}function ff(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function df(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var qo=null;function py(e,n,i){if(qo===null){var o=new Map,c=qo=new Map;c.set(i,o)}else c=qo,o=c.get(i),o||(o=new Map,c.set(i,o));if(o.has(e))return o;for(o.set(e,null),i=i.getElementsByTagName(e),c=0;c<i.length;c++){var d=i[c];if(!(d[vs]||d[xt]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var x=d.getAttribute(n)||"";x=e+x;var w=o.get(x);w?w.push(d):o.set(x,[d])}}return o}function gy(e,n,i){e=e.ownerDocument||e,e.head.insertBefore(i,n==="title"?e.querySelector("head > title"):null)}function IS(e,n,i){if(i===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function yy(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var rr=null;function $S(){}function WS(e,n,i){if(rr===null)throw Error(r(475));var o=rr;if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var c=qi(i.href),d=e.querySelector(ir(c));if(d){e=d._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(o.count++,o=Yo.bind(o),e.then(o,o)),n.state.loading|=4,n.instance=d,ot(d);return}d=e.ownerDocument||e,i=hy(i),(c=$t.get(c))&&ff(i,c),d=d.createElement("link"),ot(d);var x=d;x._p=new Promise(function(w,j){x.onload=w,x.onerror=j}),gt(d,"link",i),n.instance=d}o.stylesheets===null&&(o.stylesheets=new Map),o.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(o.count++,n=Yo.bind(o),e.addEventListener("load",n),e.addEventListener("error",n))}}function JS(){if(rr===null)throw Error(r(475));var e=rr;return e.stylesheets&&e.count===0&&hf(e,e.stylesheets),0<e.count?function(n){var i=setTimeout(function(){if(e.stylesheets&&hf(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i)}}:null}function Yo(){if(this.count--,this.count===0){if(this.stylesheets)hf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Xo=null;function hf(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Xo=new Map,n.forEach(eE,e),Xo=null,Yo.call(e))}function eE(e,n){if(!(n.state.loading&4)){var i=Xo.get(e);if(i)var o=i.get(null);else{i=new Map,Xo.set(e,i);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<c.length;d++){var x=c[d];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(i.set(x.dataset.precedence,x),o=x)}o&&i.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),d=i.get(x)||o,d===o&&i.set(null,c),i.set(x,c),this.count++,o=Yo.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),d?d.parentNode.insertBefore(c,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var or={$$typeof:C,Provider:null,Consumer:null,_currentValue:$,_currentValue2:$,_threadCount:0};function tE(e,n,i,o,c,d,x,w){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lc(0),this.hiddenUpdates=lc(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=d,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=w,this.incompleteTransitions=new Map}function vy(e,n,i,o,c,d,x,w,j,z,q,X){return e=new tE(e,n,i,x,w,j,z,X),n=1,d===!0&&(n|=24),d=_t(3,null,null,n),e.current=d,d.stateNode=e,n=Kc(),n.refCount++,e.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:i,cache:n},$c(d),e}function xy(e){return e?(e=wi,e):wi}function by(e,n,i,o,c,d){c=xy(c),o.context===null?o.context=c:o.pendingContext=c,o=Jn(n),o.payload={element:i},d=d===void 0?null:d,d!==null&&(o.callback=d),i=ea(e,o,n),i!==null&&(Ut(i,e,n),Ls(i,e,n))}function wy(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<n?i:n}}function mf(e,n){wy(e,n),(e=e.alternate)&&wy(e,n)}function Sy(e){if(e.tag===13){var n=bi(e,67108864);n!==null&&Ut(n,e,67108864),mf(e,67108864)}}var Fo=!0;function nE(e,n,i,o){var c=L.T;L.T=null;var d=F.p;try{F.p=2,pf(e,n,i,o)}finally{F.p=d,L.T=c}}function aE(e,n,i,o){var c=L.T;L.T=null;var d=F.p;try{F.p=8,pf(e,n,i,o)}finally{F.p=d,L.T=c}}function pf(e,n,i,o){if(Fo){var c=gf(o);if(c===null)tf(e,n,o,Ko,i),Ty(e,o);else if(sE(c,e,n,i,o))o.stopPropagation();else if(Ty(e,o),n&4&&-1<iE.indexOf(e)){for(;c!==null;){var d=li(c);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var x=Da(d.pendingLanes);if(x!==0){var w=d;for(w.pendingLanes|=2,w.entangledLanes|=2;x;){var j=1<<31-kt(x);w.entanglements[1]|=j,x&=~j}gn(d),(ke&6)===0&&(Do=vt()+500,er(0))}}break;case 13:w=bi(d,2),w!==null&&Ut(w,d,2),ko(),mf(d,2)}if(d=gf(o),d===null&&tf(e,n,o,Ko,i),d===c)break;c=d}c!==null&&o.stopPropagation()}else tf(e,n,o,null,i)}}function gf(e){return e=bc(e),yf(e)}var Ko=null;function yf(e){if(Ko=null,e=oi(e),e!==null){var n=u(e);if(n===null)e=null;else{var i=n.tag;if(i===13){if(e=f(n),e!==null)return e;e=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ko=e,null}function Ey(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q2()){case Lh:return 2;case Bh:return 8;case Br:case Y2:return 32;case Uh:return 268435456;default:return 32}default:return 32}}var vf=!1,ha=null,ma=null,pa=null,lr=new Map,cr=new Map,ga=[],iE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ty(e,n){switch(e){case"focusin":case"focusout":ha=null;break;case"dragenter":case"dragleave":ma=null;break;case"mouseover":case"mouseout":pa=null;break;case"pointerover":case"pointerout":lr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cr.delete(n.pointerId)}}function ur(e,n,i,o,c,d){return e===null||e.nativeEvent!==d?(e={blockedOn:n,domEventName:i,eventSystemFlags:o,nativeEvent:d,targetContainers:[c]},n!==null&&(n=li(n),n!==null&&Sy(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function sE(e,n,i,o,c){switch(n){case"focusin":return ha=ur(ha,e,n,i,o,c),!0;case"dragenter":return ma=ur(ma,e,n,i,o,c),!0;case"mouseover":return pa=ur(pa,e,n,i,o,c),!0;case"pointerover":var d=c.pointerId;return lr.set(d,ur(lr.get(d)||null,e,n,i,o,c)),!0;case"gotpointercapture":return d=c.pointerId,cr.set(d,ur(cr.get(d)||null,e,n,i,o,c)),!0}return!1}function Ay(e){var n=oi(e.target);if(n!==null){var i=u(n);if(i!==null){if(n=i.tag,n===13){if(n=f(i),n!==null){e.blockedOn=n,W2(e.priority,function(){if(i.tag===13){var o=Bt();o=cc(o);var c=bi(i,o);c!==null&&Ut(c,i,o),mf(i,o)}});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Qo(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var i=gf(e.nativeEvent);if(i===null){i=e.nativeEvent;var o=new i.constructor(i.type,i);xc=o,i.target.dispatchEvent(o),xc=null}else return n=li(i),n!==null&&Sy(n),e.blockedOn=i,!1;n.shift()}return!0}function Ny(e,n,i){Qo(e)&&i.delete(n)}function rE(){vf=!1,ha!==null&&Qo(ha)&&(ha=null),ma!==null&&Qo(ma)&&(ma=null),pa!==null&&Qo(pa)&&(pa=null),lr.forEach(Ny),cr.forEach(Ny)}function Zo(e,n){e.blockedOn===n&&(e.blockedOn=null,vf||(vf=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,rE)))}var Io=null;function My(e){Io!==e&&(Io=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Io===e&&(Io=null);for(var n=0;n<e.length;n+=3){var i=e[n],o=e[n+1],c=e[n+2];if(typeof o!="function"){if(yf(o||i)===null)continue;break}var d=li(i);d!==null&&(e.splice(n,3),n-=3,gu(d,{pending:!0,data:c,method:i.method,action:o},o,c))}}))}function fr(e){function n(j){return Zo(j,e)}ha!==null&&Zo(ha,e),ma!==null&&Zo(ma,e),pa!==null&&Zo(pa,e),lr.forEach(n),cr.forEach(n);for(var i=0;i<ga.length;i++){var o=ga[i];o.blockedOn===e&&(o.blockedOn=null)}for(;0<ga.length&&(i=ga[0],i.blockedOn===null);)Ay(i),i.blockedOn===null&&ga.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(o=0;o<i.length;o+=3){var c=i[o],d=i[o+1],x=c[At]||null;if(typeof d=="function")x||My(i);else if(x){var w=null;if(d&&d.hasAttribute("formAction")){if(c=d,x=d[At]||null)w=x.formAction;else if(yf(c)!==null)continue}else w=x.action;typeof w=="function"?i[o+1]=w:(i.splice(o,3),o-=3),My(i)}}}function xf(e){this._internalRoot=e}$o.prototype.render=xf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var i=n.current,o=Bt();by(i,o,e,n,null,null)},$o.prototype.unmount=xf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;by(e.current,2,null,e,null,null),ko(),n[ri]=null}};function $o(e){this._internalRoot=e}$o.prototype.unstable_scheduleHydration=function(e){if(e){var n=Yh();e={blockedOn:null,target:e,priority:n};for(var i=0;i<ga.length&&n!==0&&n<ga[i].priority;i++);ga.splice(i,0,e),i===0&&Ay(e)}};var jy=a.version;if(jy!=="19.1.4")throw Error(r(527,jy,"19.1.4"));F.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=g(n),e=e!==null?m(e):null,e=e===null?null:e.stateNode,e};var oE={bundleType:0,version:"19.1.4",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.1.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wo.isDisabled&&Wo.supportsFiber)try{ps=Wo.inject(oE),Rt=Wo}catch{}}return hr.createRoot=function(e,n){if(!l(e))throw Error(r(299));var i=!1,o="",c=Yp,d=Xp,x=Fp,w=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(w=n.unstable_transitionCallbacks)),n=vy(e,1,!1,null,null,i,o,c,d,x,w,null),e[ri]=n.current,ef(e),new xf(n)},hr.hydrateRoot=function(e,n,i){if(!l(e))throw Error(r(299));var o=!1,c="",d=Yp,x=Xp,w=Fp,j=null,z=null;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(d=i.onUncaughtError),i.onCaughtError!==void 0&&(x=i.onCaughtError),i.onRecoverableError!==void 0&&(w=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(j=i.unstable_transitionCallbacks),i.formState!==void 0&&(z=i.formState)),n=vy(e,1,!0,n,i??null,o,c,d,x,w,j,z),n.context=xy(null),i=n.current,o=Bt(),o=cc(o),c=Jn(o),c.callback=null,ea(i,c,o),i=o,n.current.lanes=i,ys(n,i),gn(n),e[ri]=n.current,ef(e),new $o(n)},hr.version="19.1.4",hr}var By;function wE(){if(By)return Sf.exports;By=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(a){console.error(a)}}return t(),Sf.exports=bE(),Sf.exports}var SE=wE(),T=Kl();const Je=hE(T),Ud=dE({__proto__:null,default:Je},[T]);function EE(t,a){if(t instanceof RegExp)return{keys:!1,pattern:t};var s,r,l,u,f=[],p="",g=t.split("/");for(g[0]||g.shift();l=g.shift();)s=l[0],s==="*"?(f.push(s),p+=l[1]==="?"?"(?:/(.*))?":"/(.*)"):s===":"?(r=l.indexOf("?",1),u=l.indexOf(".",1),f.push(l.substring(1,~r?r:~u?u:l.length)),p+=~r&&!~u?"(?:/([^/]+?))?":"/([^/]+?)",~u&&(p+=(~r?"?":"")+"\\"+l.substring(u))):p+="/"+l;return{keys:f,pattern:new RegExp("^"+p+(a?"(?=$|/)":"/?$"),"i")}}var Mf={exports:{}},jf={};var Uy;function TE(){if(Uy)return jf;Uy=1;var t=Kl();function a(v,b){return v===b&&(v!==0||1/v===1/b)||v!==v&&b!==b}var s=typeof Object.is=="function"?Object.is:a,r=t.useState,l=t.useEffect,u=t.useLayoutEffect,f=t.useDebugValue;function p(v,b){var E=b(),S=r({inst:{value:E,getSnapshot:b}}),N=S[0].inst,M=S[1];return u(function(){N.value=E,N.getSnapshot=b,g(N)&&M({inst:N})},[v,E,b]),l(function(){return g(N)&&M({inst:N}),v(function(){g(N)&&M({inst:N})})},[v]),f(E),E}function g(v){var b=v.getSnapshot;v=v.value;try{var E=b();return!s(v,E)}catch{return!0}}function m(v,b){return b()}var y=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?m:p;return jf.useSyncExternalStore=t.useSyncExternalStore!==void 0?t.useSyncExternalStore:y,jf}var Py;function AE(){return Py||(Py=1,Mf.exports=TE()),Mf.exports}var NE=AE();const ME=Ud.useInsertionEffect,jE=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",CE=jE?T.useLayoutEffect:T.useEffect,DE=ME||CE,Q0=t=>{const a=T.useRef([t,(...s)=>a[0](...s)]).current;return DE(()=>{a[0]=t}),a[1]},Hy=["popstate","pushState","replaceState","hashchange"];let yr=[];const Gy=()=>yr.forEach(t=>t()),RE=t=>(yr.push(t)===1&&Hy.forEach(a=>addEventListener(a,Gy)),()=>{yr=yr.filter(a=>a!==t),yr.length||Hy.forEach(a=>removeEventListener(a,Gy))}),Z0=(t,a)=>NE.useSyncExternalStore(RE,t,a),qy=()=>location.search,kE=({ssrSearch:t}={})=>Z0(qy,t!=null?()=>t:qy),Yy=()=>location.pathname,OE=({ssrPath:t}={})=>Z0(Yy,t!=null?()=>t:Yy),_E=(t,{replace:a=!1,state:s=null}={})=>history[a?"replaceState":"pushState"](s,"",t),zE=t=>[OE(t),_E],Xy=Symbol.for("wouter_v3");if(typeof history<"u"&&typeof window[Xy]>"u"){for(const t of["pushState","replaceState"]){const a=history[t];history[t]=function(){const s=a.apply(this,arguments),r=new Event(t);return r.arguments=arguments,dispatchEvent(r),s}}Object.defineProperty(window,Xy,{value:!0})}const I0=(t="")=>t==="/"?"":t,VE=(t,a)=>t[0]==="~"?t.slice(1):I0(a)+t,LE=(t,a)=>(t=Fy(I0(t)),a=Fy(a),!t||(a.toLowerCase()+"/").startsWith(t.toLowerCase()+"/")?a.slice(t.length)||"/":"~"+a),Fy=t=>{try{return t.includes("%")?decodeURI(t):t}catch{return t}},BE={hook:zE,searchHook:kE,parser:EE,base:"",ssrPath:void 0,ssrSearch:void 0,ssrContext:void 0,hrefs:t=>t,aroundNav:(t,a,s)=>t(a,s)},UE=T.createContext(BE),PE=()=>T.useContext(UE),HE={};T.createContext(HE);const GE=t=>{const[a,s]=t.hook(t);return[LE(t.base,a),Q0((r,l)=>t.aroundNav(s,VE(r,t.base),l))]};T.forwardRef((t,a)=>{const s=PE(),[r,l]=GE(s),{to:u="",href:f=u,onClick:p,asChild:g,children:m,className:y,replace:v,state:b,transition:E,...S}=t;return S.onClick=Q0(N=>{N.ctrlKey||N.metaKey||N.altKey||N.shiftKey||N.button!==0||(p?.(N),N.defaultPrevented||(N.preventDefault(),l(f,t)))}),S.href=s.hrefs(f[0]==="~"?f.slice(1):s.base+f,s),y!==void 0&&(S.className=y?.call?y(r===f):y),a&&(S.ref=a),g&&T.isValidElement(m)?T.cloneElement(m,S):T.createElement("a",S,m)});const Pd=T.createContext({});function Ql(t){const a=T.useRef(null);return a.current===null&&(a.current=t()),a.current}const qE=typeof window<"u",Hd=qE?T.useLayoutEffect:T.useEffect,Zl=T.createContext(null);function Gd(t,a){t.indexOf(a)===-1&&t.push(a)}function is(t,a){const s=t.indexOf(a);s>-1&&t.splice(s,1)}const Tn=(t,a,s)=>s>a?a:s<t?t:s;let Il=()=>{};const Sa={},$0=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),W0=t=>typeof t=="object"&&t!==null,J0=t=>/^0[^.\s]+$/u.test(t);function ex(t){let a;return()=>(a===void 0&&(a=t()),a)}const en=t=>t,kr=(...t)=>t.reduce((a,s)=>r=>s(a(r))),ss=(t,a,s)=>{const r=a-t;return r?(s-t)/r:1};class qd{constructor(){this.subscriptions=[]}add(a){return Gd(this.subscriptions,a),()=>is(this.subscriptions,a)}notify(a,s,r){const l=this.subscriptions.length;if(l)if(l===1)this.subscriptions[0](a,s,r);else for(let u=0;u<l;u++){const f=this.subscriptions[u];f&&f(a,s,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Dt=t=>t*1e3,Jt=t=>t/1e3,tx=(t,a)=>a?t*(1e3/a):0,YE=(t,a,s)=>{const r=a-t;return((s-t)%r+r)%r+t},nx=(t,a,s)=>(((1-3*s+3*a)*t+(3*s-6*a))*t+3*a)*t,XE=1e-7,FE=12;function KE(t,a,s,r,l){let u,f,p=0;do f=a+(s-a)/2,u=nx(f,r,l)-t,u>0?s=f:a=f;while(Math.abs(u)>XE&&++p<FE);return f}function Or(t,a,s,r){if(t===a&&s===r)return en;const l=u=>KE(u,0,1,t,s);return u=>u===0||u===1?u:nx(l(u),a,r)}const ax=t=>a=>a<=.5?t(2*a)/2:(2-t(2*(1-a)))/2,Yd=t=>a=>1-t(1-a),ix=Or(.33,1.53,.69,.99),Xd=Yd(ix),sx=ax(Xd),rx=t=>t>=1?1:(t*=2)<1?.5*Xd(t):.5*(2-Math.pow(2,-10*(t-1))),Fd=t=>1-Math.sin(Math.acos(t)),ox=Yd(Fd),lx=ax(Fd),QE=Or(.42,0,1,1),ZE=Or(0,0,.58,1),cx=Or(.42,0,.58,1),ux=t=>Array.isArray(t)&&typeof t[0]!="number";function fx(t,a){return ux(t)?t[YE(0,t.length,a)]:t}const dx=t=>Array.isArray(t)&&typeof t[0]=="number",IE={linear:en,easeIn:QE,easeInOut:cx,easeOut:ZE,circIn:Fd,circInOut:lx,circOut:ox,backIn:Xd,backInOut:sx,backOut:ix,anticipate:rx},$E=t=>typeof t=="string",Ky=t=>{if(dx(t)){Il(t.length===4);const[a,s,r,l]=t;return Or(a,s,r,l)}else if($E(t))return IE[t];return t},Jo=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function WE(t){let a=new Set,s=new Set,r=!1,l=!1;const u=new WeakSet;let f={delta:0,timestamp:0,isProcessing:!1};function p(m){u.has(m)&&(g.schedule(m),t()),m(f)}const g={schedule:(m,y=!1,v=!1)=>{const E=v&&r?a:s;return y&&u.add(m),E.add(m),m},cancel:m=>{s.delete(m),u.delete(m)},process:m=>{if(f=m,r){l=!0;return}r=!0;const y=a;a=s,s=y,a.forEach(p),a.clear(),r=!1,l&&(l=!1,g.process(m))}};return g}const JE=40;function hx(t,a){let s=!1,r=!0;const l={delta:0,timestamp:0,isProcessing:!1},u=()=>s=!0,f=Jo.reduce((C,U)=>(C[U]=WE(u),C),{}),{setup:p,read:g,resolveKeyframes:m,preUpdate:y,update:v,preRender:b,render:E,postRender:S}=f,N=()=>{const C=Sa.useManualTiming,U=C?l.timestamp:performance.now();s=!1,C||(l.delta=r?1e3/60:Math.max(Math.min(U-l.timestamp,JE),1)),l.timestamp=U,l.isProcessing=!0,p.process(l),g.process(l),m.process(l),y.process(l),v.process(l),b.process(l),E.process(l),S.process(l),l.isProcessing=!1,s&&a&&(r=!1,t(N))},M=()=>{s=!0,r=!0,l.isProcessing||t(N)};return{schedule:Jo.reduce((C,U)=>{const H=f[U];return C[U]=(Z,K=!1,V=!1)=>(s||M(),H.schedule(Z,K,V)),C},{}),cancel:C=>{for(let U=0;U<Jo.length;U++)f[Jo[U]].cancel(C)},state:l,steps:f}}const{schedule:Ue,cancel:Ea,state:yt,steps:Cf}=hx(typeof requestAnimationFrame<"u"?requestAnimationFrame:en,!0);let yl;function eT(){yl=void 0}const Et={now:()=>(yl===void 0&&Et.set(yt.isProcessing||Sa.useManualTiming?yt.timestamp:performance.now()),yl),set:t=>{yl=t,queueMicrotask(eT)}},mx=t=>a=>typeof a=="string"&&a.startsWith(t),px=mx("--"),tT=mx("var(--"),Kd=t=>tT(t)?nT.test(t.split("/*")[0].trim()):!1,nT=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Qy(t){return typeof t!="string"?!1:t.split("/*")[0].includes("var(--")}const us={test:t=>typeof t=="number",parse:parseFloat,transform:t=>t},Ar={...us,transform:t=>Tn(0,1,t)},el={...us,default:1},br=t=>Math.round(t*1e5)/1e5,Qd=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function aT(t){return t==null}const iT=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Zd=(t,a)=>s=>!!(typeof s=="string"&&iT.test(s)&&s.startsWith(t)||a&&!aT(s)&&Object.prototype.hasOwnProperty.call(s,a)),gx=(t,a,s)=>r=>{if(typeof r!="string")return r;const[l,u,f,p]=r.match(Qd);return{[t]:parseFloat(l),[a]:parseFloat(u),[s]:parseFloat(f),alpha:p!==void 0?parseFloat(p):1}},sT=t=>Tn(0,255,t),Df={...us,transform:t=>Math.round(sT(t))},Wa={test:Zd("rgb","red"),parse:gx("red","green","blue"),transform:({red:t,green:a,blue:s,alpha:r=1})=>"rgba("+Df.transform(t)+", "+Df.transform(a)+", "+Df.transform(s)+", "+br(Ar.transform(r))+")"};function rT(t){let a="",s="",r="",l="";return t.length>5?(a=t.substring(1,3),s=t.substring(3,5),r=t.substring(5,7),l=t.substring(7,9)):(a=t.substring(1,2),s=t.substring(2,3),r=t.substring(3,4),l=t.substring(4,5),a+=a,s+=s,r+=r,l+=l),{red:parseInt(a,16),green:parseInt(s,16),blue:parseInt(r,16),alpha:l?parseInt(l,16)/255:1}}const td={test:Zd("#"),parse:rT,transform:Wa.transform},_r=t=>({test:a=>typeof a=="string"&&a.endsWith(t)&&a.split(" ").length===1,parse:parseFloat,transform:a=>`${a}${t}`}),Gn=_r("deg"),wn=_r("%"),le=_r("px"),oT=_r("vh"),lT=_r("vw"),Zy={...wn,parse:t=>wn.parse(t)/100,transform:t=>wn.transform(t*100)},Wi={test:Zd("hsl","hue"),parse:gx("hue","saturation","lightness"),transform:({hue:t,saturation:a,lightness:s,alpha:r=1})=>"hsla("+Math.round(t)+", "+wn.transform(br(a))+", "+wn.transform(br(s))+", "+br(Ar.transform(r))+")"},et={test:t=>Wa.test(t)||td.test(t)||Wi.test(t),parse:t=>Wa.test(t)?Wa.parse(t):Wi.test(t)?Wi.parse(t):td.parse(t),transform:t=>typeof t=="string"?t:t.hasOwnProperty("red")?Wa.transform(t):Wi.transform(t),getAnimatableNone:t=>{const a=et.parse(t);return a.alpha=0,et.transform(a)}},cT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function uT(t){return isNaN(t)&&typeof t=="string"&&(t.match(Qd)?.length||0)+(t.match(cT)?.length||0)>0}const yx="number",vx="color",fT="var",dT="var(",Iy="${}",hT=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function rs(t){const a=t.toString(),s=[],r={color:[],number:[],var:[]},l=[];let u=0;const p=a.replace(hT,g=>(et.test(g)?(r.color.push(u),l.push(vx),s.push(et.parse(g))):g.startsWith(dT)?(r.var.push(u),l.push(fT),s.push(g)):(r.number.push(u),l.push(yx),s.push(parseFloat(g))),++u,Iy)).split(Iy);return{values:s,split:p,indexes:r,types:l}}function mT(t){return rs(t).values}function xx({split:t,types:a}){const s=t.length;return r=>{let l="";for(let u=0;u<s;u++)if(l+=t[u],r[u]!==void 0){const f=a[u];f===yx?l+=br(r[u]):f===vx?l+=et.transform(r[u]):l+=r[u]}return l}}function pT(t){return xx(rs(t))}const gT=t=>typeof t=="number"?0:et.test(t)?et.getAnimatableNone(t):t,yT=(t,a)=>typeof t=="number"?a?.trim().endsWith("/")?t:0:gT(t);function vT(t){const a=rs(t);return xx(a)(a.values.map((r,l)=>yT(r,a.split[l])))}const cn={test:uT,parse:mT,createTransformer:pT,getAnimatableNone:vT};function Rf(t,a,s){return s<0&&(s+=1),s>1&&(s-=1),s<1/6?t+(a-t)*6*s:s<1/2?a:s<2/3?t+(a-t)*(2/3-s)*6:t}function xT({hue:t,saturation:a,lightness:s,alpha:r}){t/=360,a/=100,s/=100;let l=0,u=0,f=0;if(!a)l=u=f=s;else{const p=s<.5?s*(1+a):s+a-s*a,g=2*s-p;l=Rf(g,p,t+1/3),u=Rf(g,p,t),f=Rf(g,p,t-1/3)}return{red:Math.round(l*255),green:Math.round(u*255),blue:Math.round(f*255),alpha:r}}function Rl(t,a){return s=>s>0?a:t}const Le=(t,a,s)=>t+(a-t)*s,kf=(t,a,s)=>{const r=t*t,l=s*(a*a-r)+r;return l<0?0:Math.sqrt(l)},bT=[td,Wa,Wi],wT=t=>bT.find(a=>a.test(t));function $y(t){const a=wT(t);if(!a)return!1;let s=a.parse(t);return a===Wi&&(s=xT(s)),s}const Wy=(t,a)=>{const s=$y(t),r=$y(a);if(!s||!r)return Rl(t,a);const l={...s};return u=>(l.red=kf(s.red,r.red,u),l.green=kf(s.green,r.green,u),l.blue=kf(s.blue,r.blue,u),l.alpha=Le(s.alpha,r.alpha,u),Wa.transform(l))},nd=new Set(["none","hidden"]);function ST(t,a){return nd.has(t)?s=>s<=0?t:a:s=>s>=1?a:t}function ET(t,a){return s=>Le(t,a,s)}function Id(t){return typeof t=="number"?ET:typeof t=="string"?Kd(t)?Rl:et.test(t)?Wy:NT:Array.isArray(t)?bx:typeof t=="object"?et.test(t)?Wy:TT:Rl}function bx(t,a){const s=[...t],r=s.length,l=t.map((u,f)=>Id(u)(u,a[f]));return u=>{for(let f=0;f<r;f++)s[f]=l[f](u);return s}}function TT(t,a){const s={...t,...a},r={};for(const l in s)t[l]!==void 0&&a[l]!==void 0&&(r[l]=Id(t[l])(t[l],a[l]));return l=>{for(const u in r)s[u]=r[u](l);return s}}function AT(t,a){const s=[],r={color:0,var:0,number:0};for(let l=0;l<a.values.length;l++){const u=a.types[l],f=t.indexes[u][r[u]],p=t.values[f]??0;s[l]=p,r[u]++}return s}const NT=(t,a)=>{const s=cn.createTransformer(a),r=rs(t),l=rs(a);return r.indexes.var.length===l.indexes.var.length&&r.indexes.color.length===l.indexes.color.length&&r.indexes.number.length>=l.indexes.number.length?nd.has(t)&&!l.values.length||nd.has(a)&&!r.values.length?ST(t,a):kr(bx(AT(r,l),l.values),s):Rl(t,a)};function wx(t,a,s){return typeof t=="number"&&typeof a=="number"&&typeof s=="number"?Le(t,a,s):Id(t)(t,a)}const MT=t=>{const a=({timestamp:s})=>t(s);return{start:(s=!0)=>Ue.update(a,s),stop:()=>Ea(a),now:()=>yt.isProcessing?yt.timestamp:Et.now()}},Sx=(t,a,s=10)=>{let r="";const l=Math.max(Math.round(a/s),2);for(let u=0;u<l;u++)r+=Math.round(t(u/(l-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`},kl=2e4;function $d(t){let a=0;const s=50;let r=t.next(a);for(;!r.done&&a<kl;)a+=s,r=t.next(a);return a>=kl?1/0:a}function Ex(t,a=100,s){const r=s({...t,keyframes:[0,a]}),l=Math.min($d(r),kl);return{type:"keyframes",ease:u=>r.next(l*u).value/a,duration:Jt(l)}}const Ke={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function ad(t,a){return t*Math.sqrt(1-a*a)}const jT=12;function CT(t,a,s){let r=s;for(let l=1;l<jT;l++)r=r-t(r)/a(r);return r}const Of=.001;function DT({duration:t=Ke.duration,bounce:a=Ke.bounce,velocity:s=Ke.velocity,mass:r=Ke.mass}){let l,u,f=1-a;f=Tn(Ke.minDamping,Ke.maxDamping,f),t=Tn(Ke.minDuration,Ke.maxDuration,Jt(t)),f<1?(l=m=>{const y=m*f,v=y*t,b=y-s,E=ad(m,f),S=Math.exp(-v);return Of-b/E*S},u=m=>{const v=m*f*t,b=v*s+s,E=Math.pow(f,2)*Math.pow(m,2)*t,S=Math.exp(-v),N=ad(Math.pow(m,2),f);return(-l(m)+Of>0?-1:1)*((b-E)*S)/N}):(l=m=>{const y=Math.exp(-m*t),v=(m-s)*t+1;return-Of+y*v},u=m=>{const y=Math.exp(-m*t),v=(s-m)*(t*t);return y*v});const p=5/t,g=CT(l,u,p);if(t=Dt(t),isNaN(g))return{stiffness:Ke.stiffness,damping:Ke.damping,duration:t};{const m=Math.pow(g,2)*r;return{stiffness:m,damping:f*2*Math.sqrt(r*m),duration:t}}}const RT=["duration","bounce"],kT=["stiffness","damping","mass"];function Jy(t,a){return a.some(s=>t[s]!==void 0)}function OT(t){let a={velocity:Ke.velocity,stiffness:Ke.stiffness,damping:Ke.damping,mass:Ke.mass,isResolvedFromDuration:!1,...t};if(!Jy(t,kT)&&Jy(t,RT))if(a.velocity=0,t.visualDuration){const s=t.visualDuration,r=2*Math.PI/(s*1.2),l=r*r,u=2*Tn(.05,1,1-(t.bounce||0))*Math.sqrt(l);a={...a,mass:Ke.mass,stiffness:l,damping:u}}else{const s=DT({...t,velocity:0});a={...a,...s,mass:Ke.mass},a.isResolvedFromDuration=!0}return a}function Nr(t=Ke.visualDuration,a=Ke.bounce){const s=typeof t!="object"?{visualDuration:t,keyframes:[0,1],bounce:a}:t;let{restSpeed:r,restDelta:l}=s;const u=s.keyframes[0],f=s.keyframes[s.keyframes.length-1],p={done:!1,value:u},{stiffness:g,damping:m,mass:y,duration:v,velocity:b,isResolvedFromDuration:E}=OT({...s,velocity:-Jt(s.velocity||0)}),S=b||0,N=m/(2*Math.sqrt(g*y)),M=f-u,R=Jt(Math.sqrt(g/y)),_=Math.abs(M)<5;r||(r=_?Ke.restSpeed.granular:Ke.restSpeed.default),l||(l=_?Ke.restDelta.granular:Ke.restDelta.default);let C,U,H,Z,K,V;if(N<1)H=ad(R,N),Z=(S+N*R*M)/H,C=Q=>{const te=Math.exp(-N*R*Q);return f-te*(Z*Math.sin(H*Q)+M*Math.cos(H*Q))},K=N*R*Z+M*H,V=N*R*M-Z*H,U=Q=>Math.exp(-N*R*Q)*(K*Math.sin(H*Q)+V*Math.cos(H*Q));else if(N===1){C=te=>f-Math.exp(-R*te)*(M+(S+R*M)*te);const Q=S+R*M;U=te=>Math.exp(-R*te)*(R*Q*te-S)}else{const Q=R*Math.sqrt(N*N-1);C=he=>{const fe=Math.exp(-N*R*he),L=Math.min(Q*he,300);return f-fe*((S+N*R*M)*Math.sinh(L)+Q*M*Math.cosh(L))/Q};const te=(S+N*R*M)/Q,ee=N*R*te-M*Q,ye=N*R*M-te*Q;U=he=>{const fe=Math.exp(-N*R*he),L=Math.min(Q*he,300);return fe*(ee*Math.sinh(L)+ye*Math.cosh(L))}}const I={calculatedDuration:E&&v||null,velocity:Q=>Dt(U(Q)),next:Q=>{if(!E&&N<1){const ee=Math.exp(-N*R*Q),ye=Math.sin(H*Q),he=Math.cos(H*Q),fe=f-ee*(Z*ye+M*he),L=Dt(ee*(K*ye+V*he));return p.done=Math.abs(L)<=r&&Math.abs(f-fe)<=l,p.value=p.done?f:fe,p}const te=C(Q);if(E)p.done=Q>=v;else{const ee=Dt(U(Q));p.done=Math.abs(ee)<=r&&Math.abs(f-te)<=l}return p.value=p.done?f:te,p},toString:()=>{const Q=Math.min($d(I),kl),te=Sx(ee=>I.next(Q*ee).value,Q,30);return Q+"ms "+te},toTransition:()=>{}};return I}Nr.applyToOptions=t=>{const a=Ex(t,100,Nr);return t.ease=a.ease,t.duration=Dt(a.duration),t.type="keyframes",t};const _T=5;function Tx(t,a,s){const r=Math.max(a-_T,0);return tx(s-t(r),a-r)}function id({keyframes:t,velocity:a=0,power:s=.8,timeConstant:r=325,bounceDamping:l=10,bounceStiffness:u=500,modifyTarget:f,min:p,max:g,restDelta:m=.5,restSpeed:y}){const v=t[0],b={done:!1,value:v},E=V=>p!==void 0&&V<p||g!==void 0&&V>g,S=V=>p===void 0?g:g===void 0||Math.abs(p-V)<Math.abs(g-V)?p:g;let N=s*a;const M=v+N,R=f===void 0?M:f(M);R!==M&&(N=R-v);const _=V=>-N*Math.exp(-V/r),C=V=>R+_(V),U=V=>{const I=_(V),Q=C(V);b.done=Math.abs(I)<=m,b.value=b.done?R:Q};let H,Z;const K=V=>{E(b.value)&&(H=V,Z=Nr({keyframes:[b.value,S(b.value)],velocity:Tx(C,V,b.value),damping:l,stiffness:u,restDelta:m,restSpeed:y}))};return K(0),{calculatedDuration:null,next:V=>{let I=!1;return!Z&&H===void 0&&(I=!0,U(V),K(V)),H!==void 0&&V>=H?Z.next(V-H):(!I&&U(V),b)}}}function zT(t,a,s){const r=[],l=s||Sa.mix||wx,u=t.length-1;for(let f=0;f<u;f++){let p=l(t[f],t[f+1]);if(a){const g=Array.isArray(a)?a[f]||en:a;p=kr(g,p)}r.push(p)}return r}function VT(t,a,{clamp:s=!0,ease:r,mixer:l}={}){const u=t.length;if(Il(u===a.length),u===1)return()=>a[0];if(u===2&&a[0]===a[1])return()=>a[1];const f=t[0]===t[1];t[0]>t[u-1]&&(t=[...t].reverse(),a=[...a].reverse());const p=zT(a,r,l),g=p.length,m=y=>{if(f&&y<t[0])return a[0];let v=0;if(g>1)for(;v<t.length-2&&!(y<t[v+1]);v++);const b=ss(t[v],t[v+1],y);return p[v](b)};return s?y=>m(Tn(t[0],t[u-1],y)):m}function Ax(t,a){const s=t[t.length-1];for(let r=1;r<=a;r++){const l=ss(0,a,r);t.push(Le(s,1,l))}}function Nx(t){const a=[0];return Ax(a,t.length-1),a}function LT(t,a){return t.map(s=>s*a)}function BT(t,a){return t.map(()=>a||cx).splice(0,t.length-1)}function wr({duration:t=300,keyframes:a,times:s,ease:r="easeInOut"}){const l=ux(r)?r.map(Ky):Ky(r),u={done:!1,value:a[0]},f=LT(s&&s.length===a.length?s:Nx(a),t),p=VT(f,a,{ease:Array.isArray(l)?l:BT(a,l)});return{calculatedDuration:t,next:g=>(u.value=p(g),u.done=g>=t,u)}}const UT=t=>t!==null;function $l(t,{repeat:a,repeatType:s="loop"},r,l=1){const u=t.filter(UT),p=l<0||a&&s!=="loop"&&a%2===1?0:u.length-1;return!p||r===void 0?u[p]:r}const PT={decay:id,inertia:id,tween:wr,keyframes:wr,spring:Nr};function Mx(t){typeof t.type=="string"&&(t.type=PT[t.type])}class Wd{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(a=>{this.resolve=a})}notifyFinished(){this.resolve()}then(a,s){return this.finished.then(a,s)}}const HT=t=>t/100;class Ol extends Wd{constructor(a){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{const{motionValue:s}=this.options;s&&s.updatedAt!==Et.now()&&this.tick(Et.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=a,this.initAnimation(),this.play(),a.autoplay===!1&&this.pause()}initAnimation(){const{options:a}=this;Mx(a);const{type:s=wr,repeat:r=0,repeatDelay:l=0,repeatType:u,velocity:f=0}=a;let{keyframes:p}=a;const g=s||wr;g!==wr&&typeof p[0]!="number"&&(this.mixKeyframes=kr(HT,wx(p[0],p[1])),p=[0,100]);const m=g({...a,keyframes:p});u==="mirror"&&(this.mirroredGenerator=g({...a,keyframes:[...p].reverse(),velocity:-f})),m.calculatedDuration===null&&(m.calculatedDuration=$d(m));const{calculatedDuration:y}=m;this.calculatedDuration=y,this.resolvedDuration=y+l,this.totalDuration=this.resolvedDuration*(r+1)-l,this.generator=m}updateTime(a){const s=Math.round(a-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=s}tick(a,s=!1){const{generator:r,totalDuration:l,mixKeyframes:u,mirroredGenerator:f,resolvedDuration:p,calculatedDuration:g}=this;if(this.startTime===null)return r.next(0);const{delay:m=0,keyframes:y,repeat:v,repeatType:b,repeatDelay:E,type:S,onUpdate:N,finalKeyframe:M}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,a):this.speed<0&&(this.startTime=Math.min(a-l/this.speed,this.startTime)),s?this.currentTime=a:this.updateTime(a);const R=this.currentTime-m*(this.playbackSpeed>=0?1:-1),_=this.playbackSpeed>=0?R<0:R>l;this.currentTime=Math.max(R,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=l);let C=this.currentTime,U=r;if(v){const V=Math.min(this.currentTime,l)/p;let I=Math.floor(V),Q=V%1;!Q&&V>=1&&(Q=1),Q===1&&I--,I=Math.min(I,v+1),I%2&&(b==="reverse"?(Q=1-Q,E&&(Q-=E/p)):b==="mirror"&&(U=f)),C=Tn(0,1,Q)*p}let H;_?(this.delayState.value=y[0],H=this.delayState):H=U.next(C),u&&!_&&(H.value=u(H.value));let{done:Z}=H;!_&&g!==null&&(Z=this.playbackSpeed>=0?this.currentTime>=l:this.currentTime<=0);const K=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&Z);return K&&S!==id&&(H.value=$l(y,this.options,M,this.speed)),N&&N(H.value),K&&this.finish(),H}then(a,s){return this.finished.then(a,s)}get duration(){return Jt(this.calculatedDuration)}get iterationDuration(){const{delay:a=0}=this.options||{};return this.duration+Jt(a)}get time(){return Jt(this.currentTime)}set time(a){a=Dt(a),this.currentTime=a,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=a:this.driver&&(this.startTime=this.driver.now()-a/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=a,this.tick(a))}getGeneratorVelocity(){const a=this.currentTime;if(a<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(a);const s=this.generator.next(a).value;return Tx(r=>this.generator.next(r).value,a,s)}get speed(){return this.playbackSpeed}set speed(a){const s=this.playbackSpeed!==a;s&&this.driver&&this.updateTime(Et.now()),this.playbackSpeed=a,s&&this.driver&&(this.time=Jt(this.currentTime))}play(){if(this.isStopped)return;const{driver:a=MT,startTime:s}=this.options;this.driver||(this.driver=a(l=>this.tick(l))),this.options.onPlay?.();const r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=s??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Et.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(a){return this.startTime=0,this.tick(a,!0)}attachTimeline(a){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),a.observe(this)}}function GT(t){for(let a=1;a<t.length;a++)t[a]??(t[a]=t[a-1])}const Ja=t=>t*180/Math.PI,sd=t=>{const a=Ja(Math.atan2(t[1],t[0]));return rd(a)},qT={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:t=>(Math.abs(t[0])+Math.abs(t[3]))/2,rotate:sd,rotateZ:sd,skewX:t=>Ja(Math.atan(t[1])),skewY:t=>Ja(Math.atan(t[2])),skew:t=>(Math.abs(t[1])+Math.abs(t[2]))/2},rd=t=>(t=t%360,t<0&&(t+=360),t),ev=sd,tv=t=>Math.sqrt(t[0]*t[0]+t[1]*t[1]),nv=t=>Math.sqrt(t[4]*t[4]+t[5]*t[5]),YT={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:tv,scaleY:nv,scale:t=>(tv(t)+nv(t))/2,rotateX:t=>rd(Ja(Math.atan2(t[6],t[5]))),rotateY:t=>rd(Ja(Math.atan2(-t[2],t[0]))),rotateZ:ev,rotate:ev,skewX:t=>Ja(Math.atan(t[4])),skewY:t=>Ja(Math.atan(t[1])),skew:t=>(Math.abs(t[1])+Math.abs(t[4]))/2};function od(t){return t.includes("scale")?1:0}function ld(t,a){if(!t||t==="none")return od(a);const s=t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let r,l;if(s)r=YT,l=s;else{const p=t.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=qT,l=p}if(!l)return od(a);const u=r[a],f=l[1].split(",").map(FT);return typeof u=="function"?u(f):f[u]}const XT=(t,a)=>{const{transform:s="none"}=getComputedStyle(t);return ld(s,a)};function FT(t){return parseFloat(t.trim())}const fs=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],ds=new Set([...fs,"pathRotation"]),av=t=>t===us||t===le,KT=new Set(["x","y","z"]),QT=fs.filter(t=>!KT.has(t));function ZT(t){const a=[];return QT.forEach(s=>{const r=t.getValue(s);r!==void 0&&(a.push([s,r.get()]),r.set(s.startsWith("scale")?1:0))}),a}const ba={width:({x:t},{paddingLeft:a="0",paddingRight:s="0",boxSizing:r})=>{const l=t.max-t.min;return r==="border-box"?l:l-parseFloat(a)-parseFloat(s)},height:({y:t},{paddingTop:a="0",paddingBottom:s="0",boxSizing:r})=>{const l=t.max-t.min;return r==="border-box"?l:l-parseFloat(a)-parseFloat(s)},top:(t,{top:a})=>parseFloat(a),left:(t,{left:a})=>parseFloat(a),bottom:({y:t},{top:a})=>parseFloat(a)+(t.max-t.min),right:({x:t},{left:a})=>parseFloat(a)+(t.max-t.min),x:(t,{transform:a})=>ld(a,"x"),y:(t,{transform:a})=>ld(a,"y")};ba.translateX=ba.x;ba.translateY=ba.y;const ei=new Set;let cd=!1,ud=!1,fd=!1;function jx(){if(ud){const t=Array.from(ei).filter(r=>r.needsMeasurement),a=new Set(t.map(r=>r.element)),s=new Map;a.forEach(r=>{const l=ZT(r);l.length&&(s.set(r,l),r.render())}),t.forEach(r=>r.measureInitialState()),a.forEach(r=>{r.render();const l=s.get(r);l&&l.forEach(([u,f])=>{r.getValue(u)?.set(f)})}),t.forEach(r=>r.measureEndState()),t.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}ud=!1,cd=!1,ei.forEach(t=>t.complete(fd)),ei.clear()}function Cx(){ei.forEach(t=>{t.readKeyframes(),t.needsMeasurement&&(ud=!0)})}function IT(){fd=!0,Cx(),jx(),fd=!1}class Jd{constructor(a,s,r,l,u,f=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...a],this.onComplete=s,this.name=r,this.motionValue=l,this.element=u,this.isAsync=f}scheduleResolve(){this.state="scheduled",this.isAsync?(ei.add(this),cd||(cd=!0,Ue.read(Cx),Ue.resolveKeyframes(jx))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:a,name:s,element:r,motionValue:l}=this;if(a[0]===null){const u=l?.get(),f=a[a.length-1];if(u!==void 0)a[0]=u;else if(r&&s){const p=r.readValue(s,f);p!=null&&(a[0]=p)}a[0]===void 0&&(a[0]=f),l&&u===void 0&&l.set(a[0])}GT(a)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(a=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,a),ei.delete(this)}cancel(){this.state==="scheduled"&&(ei.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const $T=t=>t.startsWith("--");function Dx(t,a,s){$T(a)?t.style.setProperty(a,s):t.style[a]=s}const WT={};function Rx(t,a){const s=ex(t);return()=>WT[a]??s()}const JT=Rx(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),kx=Rx(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),vr=([t,a,s,r])=>`cubic-bezier(${t}, ${a}, ${s}, ${r})`,iv={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:vr([0,.65,.55,1]),circOut:vr([.55,0,1,.45]),backIn:vr([.31,.01,.66,-.59]),backOut:vr([.33,1.53,.69,.99])};function Ox(t,a){if(t)return typeof t=="function"?kx()?Sx(t,a):"ease-out":dx(t)?vr(t):Array.isArray(t)?t.map(s=>Ox(s,a)||iv.easeOut):iv[t]}function eA(t,a,s,{delay:r=0,duration:l=300,repeat:u=0,repeatType:f="loop",ease:p="easeOut",times:g}={},m=void 0){const y={[a]:s};g&&(y.offset=g);const v=Ox(p,l);Array.isArray(v)&&(y.easing=v);const b={delay:r,duration:l,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:u+1,direction:f==="reverse"?"alternate":"normal"};return m&&(b.pseudoElement=m),t.animate(y,b)}function eh(t){return typeof t=="function"&&"applyToOptions"in t}function tA({type:t,...a}){return eh(t)&&kx()?t.applyToOptions(a):(a.duration??(a.duration=300),a.ease??(a.ease="easeOut"),a)}class _x extends Wd{constructor(a){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!a)return;const{element:s,name:r,keyframes:l,pseudoElement:u,allowFlatten:f=!1,finalKeyframe:p,onComplete:g}=a;this.isPseudoElement=!!u,this.allowFlatten=f,this.options=a,Il(typeof a.type!="string");const m=tA(a);this.animation=eA(s,r,l,m,u),m.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!u){const y=$l(l,this.options,p,this.speed);this.updateMotionValue&&this.updateMotionValue(y),Dx(s,r,y),this.animation.cancel()}g?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:a}=this;a==="idle"||a==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){const a=this.options?.element;!this.isPseudoElement&&a?.isConnected&&this.animation.commitStyles?.()}get duration(){const a=this.animation.effect?.getComputedTiming?.().duration||0;return Jt(Number(a))}get iterationDuration(){const{delay:a=0}=this.options||{};return this.duration+Jt(a)}get time(){return Jt(Number(this.animation.currentTime)||0)}set time(a){const s=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Dt(a),s&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(a){a<0&&(this.finishedTime=null),this.animation.playbackRate=a}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(a){this.manualStartTime=this.animation.startTime=a}attachTimeline({timeline:a,rangeStart:s,rangeEnd:r,observe:l}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,a&&JT()?(this.animation.timeline=a,s&&(this.animation.rangeStart=s),r&&(this.animation.rangeEnd=r),en):l(this)}}const zx={anticipate:rx,backInOut:sx,circInOut:lx};function nA(t){return t in zx}function aA(t){typeof t.ease=="string"&&nA(t.ease)&&(t.ease=zx[t.ease])}const _f=10;class iA extends _x{constructor(a){aA(a),Mx(a),super(a),a.startTime!==void 0&&a.autoplay!==!1&&(this.startTime=a.startTime),this.options=a}updateMotionValue(a){const{motionValue:s,onUpdate:r,onComplete:l,element:u,...f}=this.options;if(!s)return;if(a!==void 0){s.set(a);return}const p=new Ol({...f,autoplay:!1}),g=Math.max(_f,Et.now()-this.startTime),m=Tn(0,_f,g-_f),y=p.sample(g).value,{name:v}=this.options;u&&v&&Dx(u,v,y),s.setWithVelocity(p.sample(Math.max(0,g-m)).value,y,m),p.stop()}}const sv=(t,a)=>a==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(cn.test(t)||t==="0")&&!t.startsWith("url("));function sA(t){const a=t[0];if(t.length===1)return!0;for(let s=0;s<t.length;s++)if(t[s]!==a)return!0}function rA(t,a,s,r){const l=t[0];if(l===null)return!1;if(a==="display"||a==="visibility")return!0;const u=t[t.length-1],f=sv(l,a),p=sv(u,a);return!f||!p?!1:sA(t)||(s==="spring"||eh(s))&&r}function dd(t){t.duration=0,t.type="keyframes"}const Vx=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),oA=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function lA(t){for(let a=0;a<t.length;a++)if(typeof t[a]=="string"&&oA.test(t[a]))return!0;return!1}const cA=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),uA=ex(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function fA(t){const{motionValue:a,name:s,repeatDelay:r,repeatType:l,damping:u,type:f,keyframes:p}=t,g=a?.owner?.current;if(!(g instanceof HTMLElement)&&!(g instanceof SVGElement))return!1;const{onUpdate:m,transformTemplate:y}=a.owner.getProps();return uA()&&s&&(Vx.has(s)||cA.has(s)&&lA(p))&&(s!=="transform"||!y)&&!m&&!r&&l!=="mirror"&&u!==0&&f!=="inertia"}const dA=40;class hA extends Wd{constructor({autoplay:a=!0,delay:s=0,type:r="keyframes",repeat:l=0,repeatDelay:u=0,repeatType:f="loop",keyframes:p,name:g,motionValue:m,element:y,...v}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=Et.now();const b={autoplay:a,delay:s,type:r,repeat:l,repeatDelay:u,repeatType:f,name:g,motionValue:m,element:y,...v},E=y?.KeyframeResolver||Jd;this.keyframeResolver=new E(p,(S,N,M)=>this.onKeyframesResolved(S,N,b,!M),g,m,y),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(a,s,r,l){this.keyframeResolver=void 0;const{name:u,type:f,velocity:p,delay:g,isHandoff:m,onUpdate:y}=r;this.resolvedAt=Et.now();let v=!0;rA(a,u,f,p)||(v=!1,(Sa.instantAnimations||!g)&&y?.($l(a,r,s)),a[0]=a[a.length-1],dd(r),r.repeat=0);const E={startTime:l?this.resolvedAt?this.resolvedAt-this.createdAt>dA?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:s,...r,keyframes:a},S=v&&!m&&fA(E),N=E.motionValue?.owner?.current;let M;if(S)try{M=new iA({...E,element:N})}catch{M=new Ol(E)}else M=new Ol(E);M.finished.then(()=>{this.notifyFinished()}).catch(en),this.pendingTimeline&&(this.stopTimeline=M.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=M}get finished(){return this._animation?this.animation.finished:this._finished}then(a,s){return this.finished.finally(a).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),IT()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(a){this.animation.time=a}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(a){this.animation.speed=a}get startTime(){return this.animation.startTime}attachTimeline(a){return this._animation?this.stopTimeline=this.animation.attachTimeline(a):this.pendingTimeline=a,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}}class mA{constructor(a){this.stop=()=>this.runAll("stop"),this.animations=a.filter(Boolean)}get finished(){return Promise.all(this.animations.map(a=>a.finished))}getAll(a){return this.animations[0][a]}setAll(a,s){for(let r=0;r<this.animations.length;r++)this.animations[r][a]=s}attachTimeline(a){const s=this.animations.map(r=>r.attachTimeline(a));return()=>{s.forEach((r,l)=>{r&&r(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(a){this.setAll("time",a)}get speed(){return this.getAll("speed")}set speed(a){this.setAll("speed",a)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return rv(this.animations,"duration")}get iterationDuration(){return rv(this.animations,"iterationDuration")}runAll(a){this.animations.forEach(s=>s[a]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function rv(t,a){let s=0;for(let r=0;r<t.length;r++){const l=t[r][a];l!==null&&l>s&&(s=l)}return s}class pA extends mA{then(a,s){return this.finished.finally(a).then(()=>{})}}function Lx(t,a,s,r=0,l=1){const u=Array.from(t).sort((m,y)=>m.sortNodePosition(y)).indexOf(a),f=t.size,p=(f-1)*r;return typeof s=="function"?s(u,f):l===1?u*r:p-u*r}const ov=30,gA=t=>!isNaN(parseFloat(t));class yA{constructor(a,s={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{const l=Et.now();if(this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(a),this.owner=s.owner}setCurrent(a){this.current=a,this.updatedAt=Et.now(),this.canTrackVelocity===null&&a!==void 0&&(this.canTrackVelocity=gA(this.current))}setPrevFrameValue(a=this.current){this.prevFrameValue=a,this.prevUpdatedAt=this.updatedAt}onChange(a){return this.on("change",a)}on(a,s){this.events[a]||(this.events[a]=new qd);const r=this.events[a].add(s);return a==="change"?()=>{r(),Ue.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const a in this.events)this.events[a].clear()}attach(a,s){this.passiveEffect=a,this.stopPassiveEffect=s}set(a){this.passiveEffect?this.passiveEffect(a,this.updateAndNotify):this.updateAndNotify(a)}setWithVelocity(a,s,r){this.set(s),this.prev=void 0,this.prevFrameValue=a,this.prevUpdatedAt=this.updatedAt-r}jump(a,s=!0){this.updateAndNotify(a),this.prev=a,this.prevUpdatedAt=this.prevFrameValue=void 0,s&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(a){this.dependents||(this.dependents=new Set),this.dependents.add(a)}removeDependent(a){this.dependents&&this.dependents.delete(a)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const a=Et.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||a-this.updatedAt>ov)return 0;const s=Math.min(this.updatedAt-this.prevUpdatedAt,ov);return tx(parseFloat(this.current)-parseFloat(this.prevFrameValue),s)}start(a){return this.stop(),new Promise(s=>{this.hasAnimated=!0,this.animation=a(s),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ta(t,a){return new yA(t,a)}function Bx(t,a){if(t?.inherit&&a){const{inherit:s,...r}=t;return{...a,...r}}return t}function th(t,a){const s=t?.[a]??t?.default??t;return s!==t?Bx(s,t):s}const vA={type:"spring",stiffness:500,damping:25,restSpeed:10},xA=t=>({type:"spring",stiffness:550,damping:t===0?2*Math.sqrt(550):30,restSpeed:10}),bA={type:"keyframes",duration:.8},wA={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},SA=(t,{keyframes:a})=>a.length>2?bA:ds.has(t)?t.startsWith("scale")?xA(a[1]):vA:wA,EA=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function TA(t){for(const a in t)if(!EA.has(a))return!0;return!1}const nh=(t,a,s,r={},l,u)=>f=>{const p=th(r,t)||{},g=p.delay||r.delay||0;let{elapsed:m=0}=r;m=m-Dt(g);const y={keyframes:Array.isArray(s)?s:[null,s],ease:"easeOut",velocity:a.getVelocity(),...p,delay:-m,onUpdate:b=>{a.set(b),p.onUpdate&&p.onUpdate(b)},onComplete:()=>{f(),p.onComplete&&p.onComplete()},name:t,motionValue:a,element:u?void 0:l};TA(p)||Object.assign(y,SA(t,y)),y.duration&&(y.duration=Dt(y.duration)),y.repeatDelay&&(y.repeatDelay=Dt(y.repeatDelay)),y.from!==void 0&&(y.keyframes[0]=y.from);let v=!1;if((y.type===!1||y.duration===0&&!y.repeatDelay)&&(dd(y),y.delay===0&&(v=!0)),(Sa.instantAnimations||Sa.skipAnimations||l?.shouldSkipAnimations||p.skipAnimations)&&(v=!0,dd(y),y.delay=0),y.allowFlatten=!p.type&&!p.ease,v&&!u&&a.get()!==void 0){const b=$l(y.keyframes,p);if(b!==void 0){Ue.update(()=>{y.onUpdate(b),y.onComplete()});return}}return p.isSync?new Ol(y):new hA(y)},AA=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function NA(t){const a=AA.exec(t);if(!a)return[,];const[,s,r,l]=a;return[`--${s??r}`,l]}function Ux(t,a,s=1){const[r,l]=NA(t);if(!r)return;const u=window.getComputedStyle(a).getPropertyValue(r);if(u){const f=u.trim();return $0(f)?parseFloat(f):f}return Kd(l)?Ux(l,a,s+1):l}function lv(t){const a=[{},{}];return t?.values.forEach((s,r)=>{a[0][r]=s.get(),a[1][r]=s.getVelocity()}),a}function ah(t,a,s,r){if(typeof a=="function"){const[l,u]=lv(r);a=a(s!==void 0?s:t.custom,l,u)}if(typeof a=="string"&&(a=t.variants&&t.variants[a]),typeof a=="function"){const[l,u]=lv(r);a=a(s!==void 0?s:t.custom,l,u)}return a}function ti(t,a,s){const r=t.getProps();return ah(r,a,s!==void 0?s:r.custom,t)}const Px=new Set(["width","height","top","left","right","bottom",...fs]),hd=t=>Array.isArray(t);function MA(t,a,s){t.hasValue(a)?t.getValue(a).set(s):t.addValue(a,Ta(s))}function jA(t){return hd(t)?t[t.length-1]||0:t}function CA(t,a){const s=ti(t,a);let{transitionEnd:r={},transition:l={},...u}=s||{};u={...u,...r};for(const f in u){const p=jA(u[f]);MA(t,f,p)}}const rt=t=>!!(t&&t.getVelocity);function DA(t){return!!(rt(t)&&t.add)}function md(t,a){const s=t.getValue("willChange");if(DA(s))return s.add(a);if(!s&&Sa.WillChange){const r=new Sa.WillChange("auto");t.addValue("willChange",r),r.add(a)}}function ih(t){return t.replace(/([A-Z])/g,a=>`-${a.toLowerCase()}`)}const RA="framerAppearId",Hx="data-"+ih(RA);function Gx(t){return t.props[Hx]}function kA({protectedKeys:t,needsAnimating:a},s){const r=t.hasOwnProperty(s)&&a[s]!==!0;return a[s]=!1,r}function sh(t,a,{delay:s=0,transitionOverride:r,type:l}={}){let{transition:u,transitionEnd:f,...p}=a;const g=t.getDefaultTransition();u=u?Bx(u,g):g;const m=u?.reduceMotion,y=u?.skipAnimations;r&&(u=r);const v=[],b=l&&t.animationState&&t.animationState.getState()[l],E=u?.path;E&&E.animateVisualElement(t,p,u,s,v);for(const S in p){const N=t.getValue(S,t.latestValues[S]??null),M=p[S];if(M===void 0||b&&kA(b,S))continue;const R={delay:s,...th(u||{},S)};y&&(R.skipAnimations=!0);const _=N.get();if(_!==void 0&&!N.isAnimating()&&!Array.isArray(M)&&M===_&&!R.velocity){Ue.update(()=>N.set(M));continue}let C=!1;if(window.MotionHandoffAnimation){const Z=Gx(t);if(Z){const K=window.MotionHandoffAnimation(Z,S,Ue);K!==null&&(R.startTime=K,C=!0)}}md(t,S);const U=m??t.shouldReduceMotion;N.start(nh(S,N,M,U&&Px.has(S)?{type:!1}:R,t,C));const H=N.animation;H&&v.push(H)}if(f){const S=()=>Ue.update(()=>{f&&CA(t,f)});v.length?Promise.all(v).then(S):S()}return v}function pd(t,a,s={}){const r=ti(t,a,s.type==="exit"?t.presenceContext?.custom:void 0);let{transition:l=t.getDefaultTransition()||{}}=r||{};s.transitionOverride&&(l=s.transitionOverride);const u=r?()=>Promise.all(sh(t,r,s)):()=>Promise.resolve(),f=t.variantChildren&&t.variantChildren.size?(g=0)=>{const{delayChildren:m=0,staggerChildren:y,staggerDirection:v}=l;return OA(t,a,g,m,y,v,s)}:()=>Promise.resolve(),{when:p}=l;if(p){const[g,m]=p==="beforeChildren"?[u,f]:[f,u];return g().then(()=>m())}else return Promise.all([u(),f(s.delay)])}function OA(t,a,s=0,r=0,l=0,u=1,f){const p=[];for(const g of t.variantChildren)g.notify("AnimationStart",a),p.push(pd(g,a,{...f,delay:s+(typeof r=="function"?0:r)+Lx(t.variantChildren,g,r,l,u)}).then(()=>g.notify("AnimationComplete",a)));return Promise.all(p)}function _A(t,a,s={}){t.notify("AnimationStart",a);let r;if(Array.isArray(a)){const l=a.map(u=>pd(t,u,s));r=Promise.all(l)}else if(typeof a=="string")r=pd(t,a,s);else{const l=typeof a=="function"?ti(t,a,s.custom):a;r=Promise.all(sh(t,l,s))}return r.then(()=>{t.notify("AnimationComplete",a)})}const zA={test:t=>t==="auto",parse:t=>t},qx=t=>a=>a.test(t),Yx=[us,le,wn,Gn,lT,oT,zA],cv=t=>Yx.find(qx(t));function VA(t){return typeof t=="number"?t===0:t!==null?t==="none"||t==="0"||J0(t):!0}const LA=new Set(["brightness","contrast","saturate","opacity"]);function BA(t){const[a,s]=t.slice(0,-1).split("(");if(a==="drop-shadow")return t;const[r]=s.match(Qd)||[];if(!r)return t;const l=s.replace(r,"");let u=LA.has(a)?1:0;return r!==s&&(u*=100),a+"("+u+l+")"}const UA=/\b([a-z-]*)\(.*?\)/gu,gd={...cn,getAnimatableNone:t=>{const a=t.match(UA);return a?a.map(BA).join(" "):t}},yd={...cn,getAnimatableNone:t=>{const a=cn.parse(t);return cn.createTransformer(t)(a.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}},uv={...us,transform:Math.round},PA={rotate:Gn,pathRotation:Gn,rotateX:Gn,rotateY:Gn,rotateZ:Gn,scale:el,scaleX:el,scaleY:el,scaleZ:el,skew:Gn,skewX:Gn,skewY:Gn,distance:le,translateX:le,translateY:le,translateZ:le,x:le,y:le,z:le,perspective:le,transformPerspective:le,opacity:Ar,originX:Zy,originY:Zy,originZ:le},_l={borderWidth:le,borderTopWidth:le,borderRightWidth:le,borderBottomWidth:le,borderLeftWidth:le,borderRadius:le,borderTopLeftRadius:le,borderTopRightRadius:le,borderBottomRightRadius:le,borderBottomLeftRadius:le,width:le,maxWidth:le,height:le,maxHeight:le,top:le,right:le,bottom:le,left:le,inset:le,insetBlock:le,insetBlockStart:le,insetBlockEnd:le,insetInline:le,insetInlineStart:le,insetInlineEnd:le,padding:le,paddingTop:le,paddingRight:le,paddingBottom:le,paddingLeft:le,paddingBlock:le,paddingBlockStart:le,paddingBlockEnd:le,paddingInline:le,paddingInlineStart:le,paddingInlineEnd:le,margin:le,marginTop:le,marginRight:le,marginBottom:le,marginLeft:le,marginBlock:le,marginBlockStart:le,marginBlockEnd:le,marginInline:le,marginInlineStart:le,marginInlineEnd:le,fontSize:le,backgroundPositionX:le,backgroundPositionY:le,...PA,zIndex:uv,fillOpacity:Ar,strokeOpacity:Ar,numOctaves:uv},HA={..._l,color:et,backgroundColor:et,outlineColor:et,fill:et,stroke:et,borderColor:et,borderTopColor:et,borderRightColor:et,borderBottomColor:et,borderLeftColor:et,filter:gd,WebkitFilter:gd,mask:yd,WebkitMask:yd},Xx=t=>HA[t],GA=new Set([gd,yd]);function Fx(t,a){let s=Xx(t);return GA.has(s)||(s=cn),s.getAnimatableNone?s.getAnimatableNone(a):void 0}const qA=new Set(["auto","none","0"]);function YA(t,a,s){let r=0,l;for(;r<t.length&&!l;){const u=t[r];typeof u=="string"&&!qA.has(u)&&rs(u).values.length&&(l=t[r]),r++}if(l&&s)for(const u of a)t[u]=Fx(s,l)}class XA extends Jd{constructor(a,s,r,l,u){super(a,s,r,l,u,!0)}readKeyframes(){const{unresolvedKeyframes:a,element:s,name:r}=this;if(!s||!s.current)return;super.readKeyframes();for(let y=0;y<a.length;y++){let v=a[y];if(typeof v=="string"&&(v=v.trim(),Kd(v))){const b=Ux(v,s.current);b!==void 0&&(a[y]=b),y===a.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!Px.has(r)||a.length!==2)return;const[l,u]=a,f=cv(l),p=cv(u),g=Qy(l),m=Qy(u);if(g!==m&&ba[r]){this.needsMeasurement=!0;return}if(f!==p)if(av(f)&&av(p))for(let y=0;y<a.length;y++){const v=a[y];typeof v=="string"&&(a[y]=parseFloat(v))}else ba[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:a,name:s}=this,r=[];for(let l=0;l<a.length;l++)(a[l]===null||VA(a[l]))&&r.push(l);r.length&&YA(a,r,s)}measureInitialState(){const{element:a,unresolvedKeyframes:s,name:r}=this;if(!a||!a.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ba[r](a.measureViewportBox(),window.getComputedStyle(a.current)),s[0]=this.measuredOrigin;const l=s[s.length-1];l!==void 0&&a.getValue(r,l).jump(l,!1)}measureEndState(){const{element:a,name:s,unresolvedKeyframes:r}=this;if(!a||!a.current)return;const l=a.getValue(s);l&&l.jump(this.measuredOrigin,!1);const u=r.length-1,f=r[u];r[u]=ba[s](a.measureViewportBox(),window.getComputedStyle(a.current)),f!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=f),this.removedTransforms?.length&&this.removedTransforms.forEach(([p,g])=>{a.getValue(p).set(g)}),this.resolveNoneKeyframes()}}const rh=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function oh(t,a,s){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let r=document;a&&(r=a.current);const l=s?.[t]??r.querySelectorAll(t);return l?Array.from(l):[]}return Array.from(t).filter(r=>r!=null)}const vd=(t,a)=>a&&typeof t=="number"?a.transform(t):t;function vl(t){return W0(t)&&"offsetHeight"in t&&!("ownerSVGElement"in t)}const{schedule:lh}=hx(queueMicrotask,!1),on={x:!1,y:!1};function Kx(){return on.x||on.y}function FA(t){return t==="x"||t==="y"?on[t]?null:(on[t]=!0,()=>{on[t]=!1}):on.x||on.y?null:(on.x=on.y=!0,()=>{on.x=on.y=!1})}function Qx(t,a){const s=oh(t),r=new AbortController,l={passive:!0,...a,signal:r.signal};return[s,l,()=>r.abort()]}function KA(t){return!(t.pointerType==="touch"||Kx())}function QA(t,a,s={}){const[r,l,u]=Qx(t,s);return r.forEach(f=>{let p=!1,g=!1,m;const y=()=>{f.removeEventListener("pointerleave",S)},v=M=>{m&&(m(M),m=void 0),y()},b=M=>{p=!1,window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),g&&(g=!1,v(M))},E=()=>{p=!0,window.addEventListener("pointerup",b,l),window.addEventListener("pointercancel",b,l)},S=M=>{if(M.pointerType!=="touch"){if(p){g=!0;return}v(M)}},N=M=>{if(!KA(M))return;g=!1;const R=a(f,M);typeof R=="function"&&(m=R,f.addEventListener("pointerleave",S,l))};f.addEventListener("pointerenter",N,l),f.addEventListener("pointerdown",E,l)}),u}const Zx=(t,a)=>a?t===a?!0:Zx(t,a.parentElement):!1,ch=t=>t.pointerType==="mouse"?typeof t.button!="number"||t.button<=0:t.isPrimary!==!1,ZA=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function IA(t){return ZA.has(t.tagName)||t.isContentEditable===!0}const $A=new Set(["INPUT","SELECT","TEXTAREA"]);function WA(t){return $A.has(t.tagName)||t.isContentEditable===!0}const xl=new WeakSet;function fv(t){return a=>{a.key==="Enter"&&t(a)}}function zf(t,a){t.dispatchEvent(new PointerEvent("pointer"+a,{isPrimary:!0,bubbles:!0}))}const JA=(t,a)=>{const s=t.currentTarget;if(!s)return;const r=fv(()=>{if(xl.has(s))return;zf(s,"down");const l=fv(()=>{zf(s,"up")}),u=()=>zf(s,"cancel");s.addEventListener("keyup",l,a),s.addEventListener("blur",u,a)});s.addEventListener("keydown",r,a),s.addEventListener("blur",()=>s.removeEventListener("keydown",r),a)};function dv(t){return ch(t)&&!Kx()}const hv=new WeakSet;function eN(t,a,s={}){const[r,l,u]=Qx(t,s),f=p=>{const g=p.currentTarget;if(!dv(p)||hv.has(p))return;xl.add(g),s.stopPropagation&&hv.add(p);const m=a(g,p),y={...l,capture:!0},v=(S,N)=>{window.removeEventListener("pointerup",b,y),window.removeEventListener("pointercancel",E,y),xl.has(g)&&xl.delete(g),dv(S)&&typeof m=="function"&&m(S,{success:N})},b=S=>{v(S,g===window||g===document||s.useGlobalTarget||Zx(g,S.target))},E=S=>{v(S,!1)};window.addEventListener("pointerup",b,y),window.addEventListener("pointercancel",E,y)};return r.forEach(p=>{(s.useGlobalTarget?window:p).addEventListener("pointerdown",f,l),vl(p)&&(p.addEventListener("focus",m=>JA(m,l)),!IA(p)&&!p.hasAttribute("tabindex")&&(p.tabIndex=0))}),u}function Wl(t){return W0(t)&&"ownerSVGElement"in t}const bl=new WeakMap;let wl;const Ix=(t,a,s)=>(r,l)=>l&&l[0]?l[0][t+"Size"]:Wl(r)&&"getBBox"in r?r.getBBox()[a]:r[s],tN=Ix("inline","width","offsetWidth"),nN=Ix("block","height","offsetHeight");function aN({target:t,borderBoxSize:a}){bl.get(t)?.forEach(s=>{s(t,{get width(){return tN(t,a)},get height(){return nN(t,a)}})})}function iN(t){t.forEach(aN)}function sN(){typeof ResizeObserver>"u"||(wl=new ResizeObserver(iN))}function rN(t,a){wl||sN();const s=oh(t);return s.forEach(r=>{let l=bl.get(r);l||(l=new Set,bl.set(r,l)),l.add(a),wl?.observe(r)}),()=>{s.forEach(r=>{const l=bl.get(r);l?.delete(a),l?.size||wl?.unobserve(r)})}}const Sl=new Set;let Ji;function oN(){Ji=()=>{const t={get width(){return window.innerWidth},get height(){return window.innerHeight}};Sl.forEach(a=>a(t))},window.addEventListener("resize",Ji)}function lN(t){return Sl.add(t),Ji||oN(),()=>{Sl.delete(t),!Sl.size&&typeof Ji=="function"&&(window.removeEventListener("resize",Ji),Ji=void 0)}}function mv(t,a){return typeof t=="function"?lN(t):rN(t,a)}function $x(t){return Wl(t)&&t.tagName==="svg"}const cN=[...Yx,et,cn],uN=t=>cN.find(qx(t)),pv=()=>({translate:0,scale:1,origin:0,originPoint:0}),es=()=>({x:pv(),y:pv()}),gv=()=>({min:0,max:0}),We=()=>({x:gv(),y:gv()}),Mr=new WeakMap;function Jl(t){return t!==null&&typeof t=="object"&&typeof t.start=="function"}function jr(t){return typeof t=="string"||Array.isArray(t)}const uh=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],fh=["initial",...uh];function ec(t){return Jl(t.animate)||fh.some(a=>jr(t[a]))}function Wx(t){return!!(ec(t)||t.variants)}function fN(t,a,s){for(const r in a){const l=a[r],u=s[r];if(rt(l))t.addValue(r,l);else if(rt(u))t.addValue(r,Ta(l,{owner:t}));else if(u!==l)if(t.hasValue(r)){const f=t.getValue(r);f.liveStyle===!0?f.jump(l):f.hasAnimated||f.set(l)}else{const f=t.getStaticValue(r);t.addValue(r,Ta(f!==void 0?f:l,{owner:t}))}}for(const r in s)a[r]===void 0&&t.removeValue(r);return a}const zl={current:null},dh={current:!1},dN=typeof window<"u";function Jx(){if(dh.current=!0,!!dN)if(window.matchMedia){const t=window.matchMedia("(prefers-reduced-motion)"),a=()=>zl.current=t.matches;t.addEventListener("change",a),a()}else zl.current=!1}const yv=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Vl={};function eb(t){Vl=t}function hN(){return Vl}class tb{scrapeMotionValuesFromProps(a,s,r){return{}}constructor({parent:a,props:s,presenceContext:r,reducedMotionConfig:l,skipAnimations:u,blockInitialAnimation:f,visualState:p},g={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Jd,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const E=Et.now();this.renderScheduledAt<E&&(this.renderScheduledAt=E,Ue.render(this.render,!1,!0))};const{latestValues:m,renderState:y}=p;this.latestValues=m,this.baseTarget={...m},this.initialValues=s.initial?{...m}:{},this.renderState=y,this.parent=a,this.props=s,this.presenceContext=r,this.depth=a?a.depth+1:0,this.reducedMotionConfig=l,this.skipAnimationsConfig=u,this.options=g,this.blockInitialAnimation=!!f,this.isControllingVariants=ec(s),this.isVariantNode=Wx(s),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(a&&a.current);const{willChange:v,...b}=this.scrapeMotionValuesFromProps(s,{},this);for(const E in b){const S=b[E];m[E]!==void 0&&rt(S)&&S.set(m[E])}}mount(a){if(this.hasBeenMounted)for(const s in this.initialValues)this.values.get(s)?.jump(this.initialValues[s]),this.latestValues[s]=this.initialValues[s];this.current=a,Mr.set(a,this),this.projection&&!this.projection.instance&&this.projection.mount(a),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((s,r)=>this.bindToMotionValue(r,s)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(dh.current||Jx(),this.shouldReduceMotion=zl.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),Ea(this.notifyUpdate),Ea(this.render),this.valueSubscriptions.forEach(a=>a()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(const a in this.events)this.events[a].clear();for(const a in this.features){const s=this.features[a];s&&(s.unmount(),s.isMounted=!1)}this.current=null}addChild(a){this.children.add(a),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(a)}removeChild(a){this.children.delete(a),this.enteringChildren&&this.enteringChildren.delete(a)}bindToMotionValue(a,s){if(this.valueSubscriptions.has(a)&&this.valueSubscriptions.get(a)(),s.accelerate&&Vx.has(a)&&this.current instanceof HTMLElement){const{factory:f,keyframes:p,times:g,ease:m,duration:y}=s.accelerate,v=new _x({element:this.current,name:a,keyframes:p,times:g,ease:m,duration:Dt(y)}),b=f(v);this.valueSubscriptions.set(a,()=>{b(),v.cancel()});return}const r=ds.has(a);r&&this.onBindTransform&&this.onBindTransform();const l=s.on("change",f=>{this.latestValues[a]=f,this.props.onUpdate&&Ue.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let u;typeof window<"u"&&window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,a,s)),this.valueSubscriptions.set(a,()=>{l(),u&&u()})}sortNodePosition(a){return!this.current||!this.sortInstanceNodePosition||this.type!==a.type?0:this.sortInstanceNodePosition(this.current,a.current)}updateFeatures(){let a="animation";for(a in Vl){const s=Vl[a];if(!s)continue;const{isEnabled:r,Feature:l}=s;if(!this.features[a]&&l&&r(this.props)&&(this.features[a]=new l(this)),this.features[a]){const u=this.features[a];u.isMounted?u.update():(u.mount(),u.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):We()}getStaticValue(a){return this.latestValues[a]}setStaticValue(a,s){this.latestValues[a]=s}update(a,s){(a.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=a,this.prevPresenceContext=this.presenceContext,this.presenceContext=s;for(let r=0;r<yv.length;r++){const l=yv[r];this.propEventSubscriptions[l]&&(this.propEventSubscriptions[l](),delete this.propEventSubscriptions[l]);const u="on"+l,f=a[u];f&&(this.propEventSubscriptions[l]=this.on(l,f))}this.prevMotionValues=fN(this,this.scrapeMotionValuesFromProps(a,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(a){return this.props.variants?this.props.variants[a]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(a){const s=this.getClosestVariantNode();if(s)return s.variantChildren&&s.variantChildren.add(a),()=>s.variantChildren.delete(a)}addValue(a,s){const r=this.values.get(a);s!==r&&(r&&this.removeValue(a),this.bindToMotionValue(a,s),this.values.set(a,s),this.latestValues[a]=s.get())}removeValue(a){this.values.delete(a);const s=this.valueSubscriptions.get(a);s&&(s(),this.valueSubscriptions.delete(a)),delete this.latestValues[a],this.removeValueFromRenderState(a,this.renderState)}hasValue(a){return this.values.has(a)}getValue(a,s){if(this.props.values&&this.props.values[a])return this.props.values[a];let r=this.values.get(a);return r===void 0&&s!==void 0&&(r=Ta(s===null?void 0:s,{owner:this}),this.addValue(a,r)),r}readValue(a,s){let r=this.latestValues[a]!==void 0||!this.current?this.latestValues[a]:this.getBaseTargetFromProps(this.props,a)??this.readValueFromInstance(this.current,a,this.options);return r!=null&&(typeof r=="string"&&($0(r)||J0(r))?r=parseFloat(r):!uN(r)&&cn.test(s)&&(r=Fx(a,s)),this.setBaseTarget(a,rt(r)?r.get():r)),rt(r)?r.get():r}setBaseTarget(a,s){this.baseTarget[a]=s}getBaseTarget(a){const{initial:s}=this.props;let r;if(typeof s=="string"||typeof s=="object"){const u=ah(this.props,s,this.presenceContext?.custom);u&&(r=u[a])}if(s&&r!==void 0)return r;const l=this.getBaseTargetFromProps(this.props,a);return l!==void 0&&!rt(l)?l:this.initialValues[a]!==void 0&&r===void 0?void 0:this.baseTarget[a]}on(a,s){return this.events[a]||(this.events[a]=new qd),this.events[a].add(s)}notify(a,...s){this.events[a]&&this.events[a].notify(...s)}scheduleRenderMicrotask(){lh.render(this.render)}}class nb extends tb{constructor(){super(...arguments),this.KeyframeResolver=XA}sortInstanceNodePosition(a,s){return a.compareDocumentPosition(s)&2?1:-1}getBaseTargetFromProps(a,s){const r=a.style;return r?r[s]:void 0}removeValueFromRenderState(a,{vars:s,style:r}){delete s[a],delete r[a]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:a}=this.props;rt(a)&&(this.childSubscription=a.on("change",s=>{this.current&&(this.current.textContent=`${s}`)}))}}class Aa{constructor(a){this.isMounted=!1,this.node=a}update(){}}function ab({top:t,left:a,right:s,bottom:r}){return{x:{min:a,max:s},y:{min:t,max:r}}}function mN({x:t,y:a}){return{top:a.min,right:t.max,bottom:a.max,left:t.min}}function pN(t,a){if(!a)return t;const s=a({x:t.left,y:t.top}),r=a({x:t.right,y:t.bottom});return{top:s.y,left:s.x,bottom:r.y,right:r.x}}function Vf(t){return t===void 0||t===1}function xd({scale:t,scaleX:a,scaleY:s}){return!Vf(t)||!Vf(a)||!Vf(s)}function Ia(t){return xd(t)||ib(t)||t.z||t.rotate||t.rotateX||t.rotateY||t.skewX||t.skewY}function ib(t){return vv(t.x)||vv(t.y)}function vv(t){return t&&t!=="0%"}function Ll(t,a,s){const r=t-s,l=a*r;return s+l}function xv(t,a,s,r,l){return l!==void 0&&(t=Ll(t,l,r)),Ll(t,s,r)+a}function bd(t,a=0,s=1,r,l){t.min=xv(t.min,a,s,r,l),t.max=xv(t.max,a,s,r,l)}function sb(t,{x:a,y:s}){bd(t.x,a.translate,a.scale,a.originPoint),bd(t.y,s.translate,s.scale,s.originPoint)}const bv=.999999999999,wv=1.0000000000001;function gN(t,a,s,r=!1){const l=s.length;if(!l)return;a.x=a.y=1;let u,f;for(let p=0;p<l;p++){u=s[p],f=u.projectionDelta;const{visualElement:g}=u.options;g&&g.props.style&&g.props.style.display==="contents"||(r&&u.options.layoutScroll&&u.scroll&&u!==u.root&&(xn(t.x,-u.scroll.offset.x),xn(t.y,-u.scroll.offset.y)),f&&(a.x*=f.x.scale,a.y*=f.y.scale,sb(t,f)),r&&Ia(u.latestValues)&&El(t,u.latestValues,u.layout?.layoutBox))}a.x<wv&&a.x>bv&&(a.x=1),a.y<wv&&a.y>bv&&(a.y=1)}function xn(t,a){t.min+=a,t.max+=a}function Sv(t,a,s,r,l=.5){const u=Le(t.min,t.max,l);bd(t,a,s,u,r)}function Ev(t,a){return typeof t=="string"?parseFloat(t)/100*(a.max-a.min):t}function El(t,a,s){const r=s??t;Sv(t.x,Ev(a.x,r.x),a.scaleX,a.scale,a.originX),Sv(t.y,Ev(a.y,r.y),a.scaleY,a.scale,a.originY)}function rb(t,a){return ab(pN(t.getBoundingClientRect(),a))}function yN(t,a,s){const r=rb(t,s),{scroll:l}=a;return l&&(xn(r.x,l.offset.x),xn(r.y,l.offset.y)),r}const vN={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},xN=fs.length;function bN(t,a,s){let r="",l=!0;for(let f=0;f<xN;f++){const p=fs[f],g=t[p];if(g===void 0)continue;let m=!0;if(typeof g=="number")m=g===(p.startsWith("scale")?1:0);else{const y=parseFloat(g);m=p.startsWith("scale")?y===1:y===0}if(!m||s){const y=vd(g,_l[p]);if(!m){l=!1;const v=vN[p]||p;r+=`${v}(${y}) `}s&&(a[p]=y)}}const u=t.pathRotation;return u&&(l=!1,r+=`rotate(${vd(u,_l.pathRotation)}) `),r=r.trim(),s?r=s(a,l?"":r):l&&(r="none"),r}function hh(t,a,s){const{style:r,vars:l,transformOrigin:u}=t;let f=!1,p=!1;for(const g in a){const m=a[g];if(ds.has(g)){f=!0;continue}else if(px(g)){l[g]=m;continue}else{const y=vd(m,_l[g]);g.startsWith("origin")?(p=!0,u[g]=y):r[g]=y}}if(a.transform||(f||s?r.transform=bN(a,t.transform,s):r.transform&&(r.transform="none")),p){const{originX:g="50%",originY:m="50%",originZ:y=0}=u;r.transformOrigin=`${g} ${m} ${y}`}}function ob(t,{style:a,vars:s},r,l){const u=t.style;let f;for(f in a)u[f]=a[f];l?.applyProjectionStyles(u,r);for(f in s)u.setProperty(f,s[f])}function Tv(t,a){return a.max===a.min?0:t/(a.max-a.min)*100}const mr={correct:(t,a)=>{if(!a.target)return t;if(typeof t=="string")if(le.test(t))t=parseFloat(t);else return t;const s=Tv(t,a.target.x),r=Tv(t,a.target.y);return`${s}% ${r}%`}},wN={correct:(t,{treeScale:a,projectionDelta:s})=>{const r=t,l=cn.parse(t);if(l.length>5)return r;const u=cn.createTransformer(t),f=typeof l[0]!="number"?1:0,p=s.x.scale*a.x,g=s.y.scale*a.y;l[0+f]/=p,l[1+f]/=g;const m=Le(p,g,.5);return typeof l[2+f]=="number"&&(l[2+f]/=m),typeof l[3+f]=="number"&&(l[3+f]/=m),u(l)}},wd={borderRadius:{...mr,applyTo:[...rh]},borderTopLeftRadius:mr,borderTopRightRadius:mr,borderBottomLeftRadius:mr,borderBottomRightRadius:mr,boxShadow:wN};function lb(t,{layout:a,layoutId:s}){return ds.has(t)||t.startsWith("origin")||(a||s!==void 0)&&(!!wd[t]||t==="opacity")}function mh(t,a,s){const r=t.style,l=a?.style,u={};if(!r)return u;for(const f in r)(rt(r[f])||l&&rt(l[f])||lb(f,t)||s?.getValue(f)?.liveStyle!==void 0)&&(u[f]=r[f]);return u}function SN(t){return window.getComputedStyle(t)}class cb extends nb{constructor(){super(...arguments),this.type="html",this.renderInstance=ob}mount(a){Il(!!a.style),super.mount(a)}readValueFromInstance(a,s){if(ds.has(s))return this.projection?.isProjecting?od(s):XT(a,s);{const r=SN(a),l=(px(s)?r.getPropertyValue(s):r[s])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(a,{transformPagePoint:s}){return rb(a,s)}build(a,s,r){hh(a,s,r.transformTemplate)}scrapeMotionValuesFromProps(a,s,r){return mh(a,s,r)}}function EN(t,a){return t in a}class TN extends tb{constructor(){super(...arguments),this.type="object"}readValueFromInstance(a,s){if(EN(s,a)){const r=a[s];if(typeof r=="string"||typeof r=="number")return r}}getBaseTargetFromProps(){}removeValueFromRenderState(a,s){delete s.output[a]}measureInstanceViewportBox(){return We()}build(a,s){Object.assign(a.output,s)}renderInstance(a,{output:s}){Object.assign(a,s)}sortInstanceNodePosition(){return 0}}const AN={offset:"stroke-dashoffset",array:"stroke-dasharray"},NN={offset:"strokeDashoffset",array:"strokeDasharray"};function MN(t,a,s=1,r=0,l=!0){t.pathLength=1;const u=l?AN:NN;t[u.offset]=`${-r}`,t[u.array]=`${a} ${s}`}const jN=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function ub(t,{attrX:a,attrY:s,attrScale:r,pathLength:l,pathSpacing:u=1,pathOffset:f=0,...p},g,m,y){if(hh(t,p,m),g){t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox);return}t.attrs=t.style,t.style={};const{attrs:v,style:b}=t;v.transform&&(b.transform=v.transform,delete v.transform),(b.transform||v.transformOrigin)&&(b.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),b.transform&&(b.transformBox=y?.transformBox??"fill-box",delete v.transformBox);for(const E of jN)v[E]!==void 0&&(b[E]=v[E],delete v[E]);a!==void 0&&(v.x=a),s!==void 0&&(v.y=s),r!==void 0&&(v.scale=r),l!==void 0&&MN(v,l,u,f,!1)}const fb=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),db=t=>typeof t=="string"&&t.toLowerCase()==="svg";function CN(t,a,s,r){ob(t,a,void 0,r);for(const l in a.attrs)t.setAttribute(fb.has(l)?l:ih(l),a.attrs[l])}function hb(t,a,s){const r=mh(t,a,s);for(const l in t)if(rt(t[l])||rt(a[l])){const u=fs.indexOf(l)!==-1?"attr"+l.charAt(0).toUpperCase()+l.substring(1):l;r[u]=t[l]}return r}class mb extends nb{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=We}getBaseTargetFromProps(a,s){return a[s]}readValueFromInstance(a,s){if(ds.has(s)){const r=Xx(s);return r&&r.default||0}return s=fb.has(s)?s:ih(s),a.getAttribute(s)}scrapeMotionValuesFromProps(a,s,r){return hb(a,s,r)}build(a,s,r){ub(a,s,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(a,s,r,l){CN(a,s,r,l)}mount(a){this.isSVGTag=db(a.tagName),super.mount(a)}}const DN=fh.length;function pb(t){if(!t)return;if(!t.isControllingVariants){const s=t.parent?pb(t.parent)||{}:{};return t.props.initial!==void 0&&(s.initial=t.props.initial),s}const a={};for(let s=0;s<DN;s++){const r=fh[s],l=t.props[r];(jr(l)||l===!1)&&(a[r]=l)}return a}function gb(t,a){if(!Array.isArray(a))return!1;const s=a.length;if(s!==t.length)return!1;for(let r=0;r<s;r++)if(a[r]!==t[r])return!1;return!0}const RN=[...uh].reverse(),kN=uh.length;function ON(t){return a=>Promise.all(a.map(({animation:s,options:r})=>_A(t,s,r)))}function _N(t){let a=ON(t),s=Av(),r=!0,l=!1;const u=m=>(y,v)=>{const b=ti(t,v,m==="exit"?t.presenceContext?.custom:void 0);if(b){const{transition:E,transitionEnd:S,...N}=b;y={...y,...N,...S}}return y};function f(m){a=m(t)}function p(m){const{props:y}=t,v=pb(t.parent)||{},b=[],E=new Set;let S={},N=1/0;for(let R=0;R<kN;R++){const _=RN[R],C=s[_],U=y[_]!==void 0?y[_]:v[_],H=jr(U),Z=_===m?C.isActive:null;Z===!1&&(N=R);let K=U===v[_]&&U!==y[_]&&H;if(K&&(r||l)&&t.manuallyAnimateOnMount&&(K=!1),C.protectedKeys={...S},!C.isActive&&Z===null||!U&&!C.prevProp||Jl(U)||typeof U=="boolean")continue;if(_==="exit"&&C.isActive&&Z!==!0){C.prevResolvedValues&&(S={...S,...C.prevResolvedValues});continue}const V=zN(C.prevProp,U);let I=V||_===m&&C.isActive&&!K&&H||R>N&&H,Q=!1;const te=Array.isArray(U)?U:[U];let ee=te.reduce(u(_),{});Z===!1&&(ee={});const{prevResolvedValues:ye={}}=C,he={...ye,...ee},fe=$=>{I=!0,E.has($)&&(Q=!0,E.delete($)),C.needsAnimating[$]=!0;const ce=t.getValue($);ce&&(ce.liveStyle=!1)};for(const $ in he){const ce=ee[$],A=ye[$];if(S.hasOwnProperty($))continue;let G=!1;hd(ce)&&hd(A)?G=!gb(ce,A)||V:G=ce!==A,G?ce!=null?fe($):E.add($):ce!==void 0&&E.has($)?fe($):C.protectedKeys[$]=!0}C.prevProp=U,C.prevResolvedValues=ee,C.isActive&&(S={...S,...ee}),(r||l)&&t.blockInitialAnimation&&(I=!1);const L=K&&V;I&&(!L||Q)&&b.push(...te.map($=>{const ce={type:_};if(typeof $=="string"&&(r||l)&&!L&&t.manuallyAnimateOnMount&&t.parent){const{parent:A}=t,G=ti(A,$);if(A.enteringChildren&&G){const{delayChildren:J}=G.transition||{};ce.delay=Lx(A.enteringChildren,t,J)}}return{animation:$,options:ce}}))}if(E.size){const R={};if(typeof y.initial!="boolean"){const _=ti(t,Array.isArray(y.initial)?y.initial[0]:y.initial);_&&_.transition&&(R.transition=_.transition)}E.forEach(_=>{const C=t.getBaseTarget(_),U=t.getValue(_);U&&(U.liveStyle=!0),R[_]=C??null}),b.push({animation:R})}let M=!!b.length;return r&&(y.initial===!1||y.initial===y.animate)&&!t.manuallyAnimateOnMount&&(M=!1),r=!1,l=!1,M?a(b):Promise.resolve()}function g(m,y){if(s[m].isActive===y)return Promise.resolve();t.variantChildren?.forEach(b=>b.animationState?.setActive(m,y)),s[m].isActive=y;const v=p(m);for(const b in s)s[b].protectedKeys={};return v}return{animateChanges:p,setActive:g,setAnimateFunction:f,getState:()=>s,reset:()=>{s=Av(),l=!0}}}function zN(t,a){return typeof a=="string"?a!==t:Array.isArray(a)?!gb(a,t):!1}function Qa(t=!1){return{isActive:t,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Av(){return{animate:Qa(!0),whileInView:Qa(),whileHover:Qa(),whileTap:Qa(),whileDrag:Qa(),whileFocus:Qa(),exit:Qa()}}function Sd(t,a){t.min=a.min,t.max=a.max}function rn(t,a){Sd(t.x,a.x),Sd(t.y,a.y)}function Nv(t,a){t.translate=a.translate,t.scale=a.scale,t.originPoint=a.originPoint,t.origin=a.origin}const yb=1e-4,VN=1-yb,LN=1+yb,vb=.01,BN=0-vb,UN=0+vb;function Tt(t){return t.max-t.min}function PN(t,a,s){return Math.abs(t-a)<=s}function Mv(t,a,s,r=.5){t.origin=r,t.originPoint=Le(a.min,a.max,t.origin),t.scale=Tt(s)/Tt(a),t.translate=Le(s.min,s.max,t.origin)-t.originPoint,(t.scale>=VN&&t.scale<=LN||isNaN(t.scale))&&(t.scale=1),(t.translate>=BN&&t.translate<=UN||isNaN(t.translate))&&(t.translate=0)}function Sr(t,a,s,r){Mv(t.x,a.x,s.x,r?r.originX:void 0),Mv(t.y,a.y,s.y,r?r.originY:void 0)}function jv(t,a,s,r=0){const l=r?Le(s.min,s.max,r):s.min;t.min=l+a.min,t.max=t.min+Tt(a)}function HN(t,a,s,r){jv(t.x,a.x,s.x,r?.x),jv(t.y,a.y,s.y,r?.y)}function Cv(t,a,s,r=0){const l=r?Le(s.min,s.max,r):s.min;t.min=a.min-l,t.max=t.min+Tt(a)}function Bl(t,a,s,r){Cv(t.x,a.x,s.x,r?.x),Cv(t.y,a.y,s.y,r?.y)}function Dv(t,a,s,r,l){return t-=a,t=Ll(t,1/s,r),l!==void 0&&(t=Ll(t,1/l,r)),t}function GN(t,a=0,s=1,r=.5,l,u=t,f=t){if(wn.test(a)&&(a=parseFloat(a),a=Le(f.min,f.max,a/100)-f.min),typeof a!="number")return;let p=Le(u.min,u.max,r);t===u&&(p-=a),t.min=Dv(t.min,a,s,p,l),t.max=Dv(t.max,a,s,p,l)}function Rv(t,a,[s,r,l],u,f){GN(t,a[s],a[r],a[l],a.scale,u,f)}const qN=["x","scaleX","originX"],YN=["y","scaleY","originY"];function kv(t,a,s,r){Rv(t.x,a,qN,s?s.x:void 0,r?r.x:void 0),Rv(t.y,a,YN,s?s.y:void 0,r?r.y:void 0)}function Ov(t){return t.translate===0&&t.scale===1}function xb(t){return Ov(t.x)&&Ov(t.y)}function _v(t,a){return t.min===a.min&&t.max===a.max}function XN(t,a){return _v(t.x,a.x)&&_v(t.y,a.y)}function zv(t,a){return Math.round(t.min)===Math.round(a.min)&&Math.round(t.max)===Math.round(a.max)}function bb(t,a){return zv(t.x,a.x)&&zv(t.y,a.y)}function Vv(t){return Tt(t.x)/Tt(t.y)}function Lv(t,a){return t.translate===a.translate&&t.scale===a.scale&&t.originPoint===a.originPoint}function vn(t){return[t("x"),t("y")]}function FN(t,a,s){let r="";const l=t.x.translate/a.x,u=t.y.translate/a.y,f=s?.z||0;if((l||u||f)&&(r=`translate3d(${l}px, ${u}px, ${f}px) `),(a.x!==1||a.y!==1)&&(r+=`scale(${1/a.x}, ${1/a.y}) `),s){const{transformPerspective:m,rotate:y,pathRotation:v,rotateX:b,rotateY:E,skewX:S,skewY:N}=s;m&&(r=`perspective(${m}px) ${r}`),y&&(r+=`rotate(${y}deg) `),v&&(r+=`rotate(${v}deg) `),b&&(r+=`rotateX(${b}deg) `),E&&(r+=`rotateY(${E}deg) `),S&&(r+=`skewX(${S}deg) `),N&&(r+=`skewY(${N}deg) `)}const p=t.x.scale*a.x,g=t.y.scale*a.y;return(p!==1||g!==1)&&(r+=`scale(${p}, ${g})`),r||"none"}const KN=rh.length,Bv=t=>typeof t=="string"?parseFloat(t):t,Uv=t=>typeof t=="number"||le.test(t);function QN(t,a,s,r,l,u){l?(t.opacity=Le(0,s.opacity??1,ZN(r)),t.opacityExit=Le(a.opacity??1,0,IN(r))):u&&(t.opacity=Le(a.opacity??1,s.opacity??1,r));for(let f=0;f<KN;f++){const p=rh[f];let g=Pv(a,p),m=Pv(s,p);if(g===void 0&&m===void 0)continue;g||(g=0),m||(m=0),g===0||m===0||Uv(g)===Uv(m)?(t[p]=Math.max(Le(Bv(g),Bv(m),r),0),(wn.test(m)||wn.test(g))&&(t[p]+="%")):t[p]=m}(a.rotate||s.rotate)&&(t.rotate=Le(a.rotate||0,s.rotate||0,r))}function Pv(t,a){return t[a]!==void 0?t[a]:t.borderRadius}const ZN=wb(0,.5,ox),IN=wb(.5,.95,en);function wb(t,a,s){return r=>r<t?0:r>a?1:s(ss(t,a,r))}function Sb(t,a,s){const r=rt(t)?t:Ta(t);return r.start(nh("",r,a,s)),r.animation}function Cr(t,a,s,r={passive:!0}){return t.addEventListener(a,s,r),()=>t.removeEventListener(a,s,r)}const $N=(t,a)=>t.depth-a.depth;class WN{constructor(){this.children=[],this.isDirty=!1}add(a){Gd(this.children,a),this.isDirty=!0}remove(a){is(this.children,a),this.isDirty=!0}forEach(a){this.isDirty&&this.children.sort($N),this.isDirty=!1,this.children.forEach(a)}}function JN(t,a){const s=Et.now(),r=({timestamp:l})=>{const u=l-s;u>=a&&(Ea(r),t(u-a))};return Ue.setup(r,!0),()=>Ea(r)}function Tl(t){return rt(t)?t.get():t}class e3{constructor(){this.members=[]}add(a){Gd(this.members,a);for(let s=this.members.length-1;s>=0;s--){const r=this.members[s];if(r===a||r===this.lead||r===this.prevLead)continue;const l=r.instance;(!l||l.isConnected===!1)&&!r.snapshot&&(is(this.members,r),r.unmount())}a.scheduleRender()}remove(a){if(is(this.members,a),a===this.prevLead&&(this.prevLead=void 0),a===this.lead){const s=this.members[this.members.length-1];s&&this.promote(s)}}relegate(a){for(let s=this.members.indexOf(a)-1;s>=0;s--){const r=this.members[s];if(r.isPresent!==!1&&r.instance?.isConnected!==!1)return this.promote(r),!0}return!1}promote(a,s){const r=this.lead;if(a!==r&&(this.prevLead=r,this.lead=a,a.show(),r)){r.updateSnapshot(),a.scheduleRender();const{layoutDependency:l}=r.options,{layoutDependency:u}=a.options;(l===void 0||l!==u)&&(a.resumeFrom=r,s&&(r.preserveOpacity=!0),r.snapshot&&(a.snapshot=r.snapshot,a.snapshot.latestValues=r.animationValues||r.latestValues),a.root?.isUpdating&&(a.isLayoutDirty=!0)),a.options.crossfade===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(a=>{a.options.onExitComplete?.(),a.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(a=>a.instance&&a.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}}const Al={hasAnimatedSinceResize:!0,hasEverUpdated:!1},Lf=["","X","Y","Z"],t3=1e3;let n3=0;function Bf(t,a,s,r){const{latestValues:l}=a;l[t]&&(s[t]=l[t],a.setStaticValue(t,0),r&&(r[t]=0))}function Eb(t){if(t.hasCheckedOptimisedAppear=!0,t.root===t)return;const{visualElement:a}=t.options;if(!a)return;const s=Gx(a);if(window.MotionHasOptimisedAnimation(s,"transform")){const{layout:l,layoutId:u}=t.options;window.MotionCancelOptimisedAnimation(s,"transform",Ue,!(l||u))}const{parent:r}=t;r&&!r.hasCheckedOptimisedAppear&&Eb(r)}function Tb({attachResizeListener:t,defaultParent:a,measureScroll:s,checkIsScrollRoot:r,resetTransform:l}){return class{constructor(f={},p=a?.()){this.id=n3++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(s3),this.nodes.forEach(f3),this.nodes.forEach(d3),this.nodes.forEach(r3)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=f,this.root=p?p.root||p:this,this.path=p?[...p.path,p]:[],this.parent=p,this.depth=p?p.depth+1:0;for(let g=0;g<this.path.length;g++)this.path[g].shouldResetTransform=!0;this.root===this&&(this.nodes=new WN)}addEventListener(f,p){return this.eventHandlers.has(f)||this.eventHandlers.set(f,new qd),this.eventHandlers.get(f).add(p)}notifyListeners(f,...p){const g=this.eventHandlers.get(f);g&&g.notify(...p)}hasListeners(f){return this.eventHandlers.has(f)}mount(f){if(this.instance)return;this.isSVG=Wl(f)&&!$x(f),this.instance=f;const{layoutId:p,layout:g,visualElement:m}=this.options;if(m&&!m.current&&m.mount(f),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(g||p)&&(this.isLayoutDirty=!0),t){let y,v=0;const b=()=>this.root.updateBlockedByResize=!1;Ue.read(()=>{v=window.innerWidth}),t(f,()=>{const E=window.innerWidth;E!==v&&(v=E,this.root.updateBlockedByResize=!0,y&&y(),y=JN(b,250),Al.hasAnimatedSinceResize&&(Al.hasAnimatedSinceResize=!1,this.nodes.forEach(qv)))})}p&&this.root.registerSharedNode(p,this),this.options.animate!==!1&&m&&(p||g)&&this.addEventListener("didUpdate",({delta:y,hasLayoutChanged:v,hasRelativeLayoutChanged:b,layout:E})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const S=this.options.transition||m.getDefaultTransition()||y3,{onLayoutAnimationStart:N,onLayoutAnimationComplete:M}=m.getProps(),R=!this.targetLayout||!bb(this.targetLayout,E),_=!v&&b;if(this.options.layoutRoot||this.resumeFrom||_||v&&(R||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const C={...th(S,"layout"),onPlay:N,onComplete:M};(m.shouldReduceMotion||this.options.layoutRoot)&&(C.delay=0,C.type=!1),this.startAnimation(C),this.setAnimationOrigin(y,_,C.path)}else v||qv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=E})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const f=this.getStack();f&&f.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Ea(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(h3),this.animationId++)}getTransformTemplate(){const{visualElement:f}=this.options;return f&&f.getProps().transformTemplate}willUpdate(f=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Eb(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let y=0;y<this.path.length;y++){const v=this.path[y];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:p,layout:g}=this.options;if(p===void 0&&!g)return;const m=this.getTransformTemplate();this.prevTransformTemplateValue=m?m(this.latestValues,""):void 0,this.updateSnapshot(),f&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const g=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),g&&this.nodes.forEach(l3),this.nodes.forEach(Hv);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Gv);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(c3),this.nodes.forEach(u3),this.nodes.forEach(a3),this.nodes.forEach(i3)):this.nodes.forEach(Gv),this.clearAllSnapshots();const p=Et.now();yt.delta=Tn(0,1e3/60,p-yt.timestamp),yt.timestamp=p,yt.isProcessing=!0,Cf.update.process(yt),Cf.preRender.process(yt),Cf.render.process(yt),yt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,lh.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(o3),this.sharedNodes.forEach(m3)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Ue.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Ue.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Tt(this.snapshot.measuredBox.x)&&!Tt(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let g=0;g<this.path.length;g++)this.path[g].updateScroll();const f=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=We()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:p}=this.options;p&&p.notify("LayoutMeasure",this.layout.layoutBox,f?f.layoutBox:void 0)}updateScroll(f="measure"){let p=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===f&&(p=!1),p&&this.instance){const g=r(this.instance);this.scroll={animationId:this.root.animationId,phase:f,isRoot:g,offset:s(this.instance),wasRoot:this.scroll?this.scroll.isRoot:g}}}resetTransform(){if(!l)return;const f=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,p=this.projectionDelta&&!xb(this.projectionDelta),g=this.getTransformTemplate(),m=g?g(this.latestValues,""):void 0,y=m!==this.prevTransformTemplateValue;f&&this.instance&&(p||Ia(this.latestValues)||y)&&(l(this.instance,m),this.shouldResetTransform=!1,this.scheduleRender())}measure(f=!0){const p=this.measurePageBox();let g=this.removeElementScroll(p);return f&&(g=this.removeTransform(g)),v3(g),{animationId:this.root.animationId,measuredBox:p,layoutBox:g,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:f}=this.options;if(!f)return We();const p=f.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(x3))){const{scroll:m}=this.root;m&&(xn(p.x,m.offset.x),xn(p.y,m.offset.y))}return p}removeElementScroll(f){const p=We();if(rn(p,f),this.scroll?.wasRoot)return p;for(let g=0;g<this.path.length;g++){const m=this.path[g],{scroll:y,options:v}=m;m!==this.root&&y&&v.layoutScroll&&(y.wasRoot&&rn(p,f),xn(p.x,y.offset.x),xn(p.y,y.offset.y))}return p}applyTransform(f,p=!1,g){const m=g||We();rn(m,f);for(let y=0;y<this.path.length;y++){const v=this.path[y];!p&&v.options.layoutScroll&&v.scroll&&v!==v.root&&(xn(m.x,-v.scroll.offset.x),xn(m.y,-v.scroll.offset.y)),Ia(v.latestValues)&&El(m,v.latestValues,v.layout?.layoutBox)}return Ia(this.latestValues)&&El(m,this.latestValues,this.layout?.layoutBox),m}removeTransform(f){const p=We();rn(p,f);for(let g=0;g<this.path.length;g++){const m=this.path[g];if(!Ia(m.latestValues))continue;let y;m.instance&&(xd(m.latestValues)&&m.updateSnapshot(),y=We(),rn(y,m.measurePageBox())),kv(p,m.latestValues,m.snapshot?.layoutBox,y)}return Ia(this.latestValues)&&kv(p,this.latestValues),p}setTargetDelta(f){this.targetDelta=f,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(f){this.options={...this.options,...f,crossfade:f.crossfade!==void 0?f.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==yt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(f=!1){const p=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=p.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=p.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=p.isSharedProjectionDirty);const g=!!this.resumingFrom||this!==p;if(!(f||g&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:y,layoutId:v}=this.options;if(!this.layout||!(y||v))return;this.resolvedRelativeTargetAt=yt.timestamp;const b=this.getClosestProjectingParent();b&&this.linkedParentVersion!==b.layoutVersion&&!b.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&b&&b.layout?this.createRelativeTarget(b,this.layout.layoutBox,b.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=We(),this.targetWithTransforms=We()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),HN(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):rn(this.target,this.layout.layoutBox),sb(this.target,this.targetDelta)):rn(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&b&&!!b.resumingFrom==!!this.resumingFrom&&!b.options.layoutScroll&&b.target&&this.animationProgress!==1?this.createRelativeTarget(b,this.target,b.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||xd(this.parent.latestValues)||ib(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(f,p,g){this.relativeParent=f,this.linkedParentVersion=f.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=We(),this.relativeTargetOrigin=We(),Bl(this.relativeTargetOrigin,p,g,this.options.layoutAnchor||void 0),rn(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){const f=this.getLead(),p=!!this.resumingFrom||this!==f;let g=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(g=!1),p&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(g=!1),this.resolvedRelativeTargetAt===yt.timestamp&&(g=!1),g)return;const{layout:m,layoutId:y}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||y))return;rn(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,b=this.treeScale.y;gN(this.layoutCorrected,this.treeScale,this.path,p),f.layout&&!f.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(f.target=f.layout.layoutBox,f.targetWithTransforms=We());const{target:E}=f;if(!E){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Nv(this.prevProjectionDelta.x,this.projectionDelta.x),Nv(this.prevProjectionDelta.y,this.projectionDelta.y)),Sr(this.projectionDelta,this.layoutCorrected,E,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==b||!Lv(this.projectionDelta.x,this.prevProjectionDelta.x)||!Lv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",E))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(f=!0){if(this.options.visualElement?.scheduleRender(),f){const p=this.getStack();p&&p.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=es(),this.projectionDelta=es(),this.projectionDeltaWithTransform=es()}setAnimationOrigin(f,p=!1,g){const m=this.snapshot,y=m?m.latestValues:{},v={...this.latestValues},b=es();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!p;const E=We(),S=m?m.source:void 0,N=this.layout?this.layout.source:void 0,M=S!==N,R=this.getStack(),_=!R||R.members.length<=1,C=!!(M&&!_&&this.options.crossfade===!0&&!this.path.some(g3));this.animationProgress=0;let U;const H=g?.interpolateProjection(f);this.mixTargetDelta=Z=>{const K=Z/1e3,V=H?.(K);V?(b.x.translate=V.x,b.x.scale=Le(f.x.scale,1,K),b.x.origin=f.x.origin,b.x.originPoint=f.x.originPoint,b.y.translate=V.y,b.y.scale=Le(f.y.scale,1,K),b.y.origin=f.y.origin,b.y.originPoint=f.y.originPoint):(Yv(b.x,f.x,K),Yv(b.y,f.y,K)),this.setTargetDelta(b),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Bl(E,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),p3(this.relativeTarget,this.relativeTargetOrigin,E,K),U&&XN(this.relativeTarget,U)&&(this.isProjectionDirty=!1),U||(U=We()),rn(U,this.relativeTarget)),M&&(this.animationValues=v,QN(v,y,this.latestValues,K,C,_)),V&&V.rotate!==void 0&&(this.animationValues||(this.animationValues=v),this.animationValues.pathRotation=V.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=K},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(f){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(Ea(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Ue.update(()=>{Al.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Ta(0)),this.motionValue.jump(0,!1),this.currentAnimation=Sb(this.motionValue,[0,1e3],{...f,velocity:0,isSync:!0,onUpdate:p=>{this.mixTargetDelta(p),f.onUpdate&&f.onUpdate(p)},onComplete:()=>{f.onComplete&&f.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const f=this.getStack();f&&f.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(t3),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const f=this.getLead();let{targetWithTransforms:p,target:g,layout:m,latestValues:y}=f;if(!(!p||!g||!m)){if(this!==f&&this.layout&&m&&Ab(this.options.animationType,this.layout.layoutBox,m.layoutBox)){g=this.target||We();const v=Tt(this.layout.layoutBox.x);g.x.min=f.target.x.min,g.x.max=g.x.min+v;const b=Tt(this.layout.layoutBox.y);g.y.min=f.target.y.min,g.y.max=g.y.min+b}rn(p,g),El(p,y),Sr(this.projectionDeltaWithTransform,this.layoutCorrected,p,y)}}registerSharedNode(f,p){this.sharedNodes.has(f)||this.sharedNodes.set(f,new e3),this.sharedNodes.get(f).add(p);const m=p.options.initialPromotionConfig;p.promote({transition:m?m.transition:void 0,preserveFollowOpacity:m&&m.shouldPreserveFollowOpacity?m.shouldPreserveFollowOpacity(p):void 0})}isLead(){const f=this.getStack();return f?f.lead===this:!0}getLead(){const{layoutId:f}=this.options;return f?this.getStack()?.lead||this:this}getPrevLead(){const{layoutId:f}=this.options;return f?this.getStack()?.prevLead:void 0}getStack(){const{layoutId:f}=this.options;if(f)return this.root.sharedNodes.get(f)}promote({needsReset:f,transition:p,preserveFollowOpacity:g}={}){const m=this.getStack();m&&m.promote(this,g),f&&(this.projectionDelta=void 0,this.needsReset=!0),p&&this.setOptions({transition:p})}relegate(){const f=this.getStack();return f?f.relegate(this):!1}resetSkewAndRotation(){const{visualElement:f}=this.options;if(!f)return;let p=!1;const{latestValues:g}=f;if((g.z||g.rotate||g.rotateX||g.rotateY||g.rotateZ||g.skewX||g.skewY)&&(p=!0),!p)return;const m={};g.z&&Bf("z",f,m,this.animationValues);for(let y=0;y<Lf.length;y++)Bf(`rotate${Lf[y]}`,f,m,this.animationValues),Bf(`skew${Lf[y]}`,f,m,this.animationValues);f.render();for(const y in m)f.setStaticValue(y,m[y]),this.animationValues&&(this.animationValues[y]=m[y]);f.scheduleRender()}applyProjectionStyles(f,p){if(!this.instance||this.isSVG)return;if(!this.isVisible){f.visibility="hidden";return}const g=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,f.visibility="",f.opacity="",f.pointerEvents=Tl(p?.pointerEvents)||"",f.transform=g?g(this.latestValues,""):"none";return}const m=this.getLead();if(!this.projectionDelta||!this.layout||!m.target){this.options.layoutId&&(f.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,f.pointerEvents=Tl(p?.pointerEvents)||""),this.hasProjected&&!Ia(this.latestValues)&&(f.transform=g?g({},""):"none",this.hasProjected=!1);return}f.visibility="";const y=m.animationValues||m.latestValues;this.applyTransformsToTarget();let v=FN(this.projectionDeltaWithTransform,this.treeScale,y);g&&(v=g(y,v)),f.transform=v;const{x:b,y:E}=this.projectionDelta;f.transformOrigin=`${b.origin*100}% ${E.origin*100}% 0`,m.animationValues?f.opacity=m===this?y.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:y.opacityExit:f.opacity=m===this?y.opacity!==void 0?y.opacity:"":y.opacityExit!==void 0?y.opacityExit:0;for(const S in wd){if(y[S]===void 0)continue;const{correct:N,applyTo:M,isCSSVariable:R}=wd[S],_=v==="none"?y[S]:N(y[S],m);if(M){const C=M.length;for(let U=0;U<C;U++)f[M[U]]=_}else R?this.options.visualElement.renderState.vars[S]=_:f[S]=_}this.options.layoutId&&(f.pointerEvents=m===this?Tl(p?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(f=>f.currentAnimation?.stop()),this.root.nodes.forEach(Hv),this.root.sharedNodes.clear()}}}function a3(t){t.updateLayout()}function i3(t){const a=t.resumeFrom?.snapshot||t.snapshot;if(t.isLead()&&t.layout&&a&&t.hasListeners("didUpdate")){const{layoutBox:s,measuredBox:r}=t.layout,{animationType:l}=t.options,u=a.source!==t.layout.source;if(l==="size")vn(y=>{const v=u?a.measuredBox[y]:a.layoutBox[y],b=Tt(v);v.min=s[y].min,v.max=v.min+b});else if(l==="x"||l==="y"){const y=l==="x"?"y":"x";Sd(u?a.measuredBox[y]:a.layoutBox[y],s[y])}else Ab(l,a.layoutBox,s)&&vn(y=>{const v=u?a.measuredBox[y]:a.layoutBox[y],b=Tt(s[y]);v.max=v.min+b,t.relativeTarget&&!t.currentAnimation&&(t.isProjectionDirty=!0,t.relativeTarget[y].max=t.relativeTarget[y].min+b)});const f=es();Sr(f,s,a.layoutBox);const p=es();u?Sr(p,t.applyTransform(r,!0),a.measuredBox):Sr(p,s,a.layoutBox);const g=!xb(f);let m=!1;if(!t.resumeFrom){const y=t.getClosestProjectingParent();if(y&&!y.resumeFrom){const{snapshot:v,layout:b}=y;if(v&&b){const E=t.options.layoutAnchor||void 0,S=We();Bl(S,a.layoutBox,v.layoutBox,E);const N=We();Bl(N,s,b.layoutBox,E),bb(S,N)||(m=!0),y.options.layoutRoot&&(t.relativeTarget=N,t.relativeTargetOrigin=S,t.relativeParent=y)}}}t.notifyListeners("didUpdate",{layout:s,snapshot:a,delta:p,layoutDelta:f,hasLayoutChanged:g,hasRelativeLayoutChanged:m})}else if(t.isLead()){const{onExitComplete:s}=t.options;s&&s()}t.options.transition=void 0}function s3(t){t.parent&&(t.isProjecting()||(t.isProjectionDirty=t.parent.isProjectionDirty),t.isSharedProjectionDirty||(t.isSharedProjectionDirty=!!(t.isProjectionDirty||t.parent.isProjectionDirty||t.parent.isSharedProjectionDirty)),t.isTransformDirty||(t.isTransformDirty=t.parent.isTransformDirty))}function r3(t){t.isProjectionDirty=t.isSharedProjectionDirty=t.isTransformDirty=!1}function o3(t){t.clearSnapshot()}function Hv(t){t.clearMeasurements()}function l3(t){t.isLayoutDirty=!0,t.updateLayout()}function Gv(t){t.isLayoutDirty=!1}function c3(t){t.isAnimationBlocked&&t.layout&&!t.isLayoutDirty&&(t.snapshot=t.layout,t.isLayoutDirty=!0)}function u3(t){const{visualElement:a}=t.options;a&&a.getProps().onBeforeLayoutMeasure&&a.notify("BeforeLayoutMeasure"),t.resetTransform()}function qv(t){t.finishAnimation(),t.targetDelta=t.relativeTarget=t.target=void 0,t.isProjectionDirty=!0}function f3(t){t.resolveTargetDelta()}function d3(t){t.calcProjection()}function h3(t){t.resetSkewAndRotation()}function m3(t){t.removeLeadSnapshot()}function Yv(t,a,s){t.translate=Le(a.translate,0,s),t.scale=Le(a.scale,1,s),t.origin=a.origin,t.originPoint=a.originPoint}function Xv(t,a,s,r){t.min=Le(a.min,s.min,r),t.max=Le(a.max,s.max,r)}function p3(t,a,s,r){Xv(t.x,a.x,s.x,r),Xv(t.y,a.y,s.y,r)}function g3(t){return t.animationValues&&t.animationValues.opacityExit!==void 0}const y3={duration:.45,ease:[.4,0,.1,1]},Fv=t=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(t),Kv=Fv("applewebkit/")&&!Fv("chrome/")?Math.round:en;function Qv(t){t.min=Kv(t.min),t.max=Kv(t.max)}function v3(t){Qv(t.x),Qv(t.y)}function Ab(t,a,s){return t==="position"||t==="preserve-aspect"&&!PN(Vv(a),Vv(s),.2)}function x3(t){return t!==t.root&&t.scroll?.wasRoot}const b3=Tb({attachResizeListener:(t,a)=>Cr(t,"resize",a),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),Uf={current:void 0},Nb=Tb({measureScroll:t=>({x:t.scrollLeft,y:t.scrollTop}),defaultParent:()=>{if(!Uf.current){const t=new b3({});t.mount(window),t.setOptions({layoutScroll:!0}),Uf.current=t}return Uf.current},resetTransform:(t,a)=>{t.style.transform=a!==void 0?a:"none"},checkIsScrollRoot:t=>window.getComputedStyle(t).position==="fixed"}),tc=T.createContext({transformPagePoint:t=>t,isStatic:!1,reducedMotion:"never"});function Zv(t,a){if(typeof t=="function")return t(a);t!=null&&(t.current=a)}function w3(...t){return a=>{let s=!1;const r=t.map(l=>{const u=Zv(l,a);return!s&&typeof u=="function"&&(s=!0),u});if(s)return()=>{for(let l=0;l<r.length;l++){const u=r[l];typeof u=="function"?u():Zv(t[l],null)}}}}function S3(...t){return T.useCallback(w3(...t),t)}class E3 extends T.Component{getSnapshotBeforeUpdate(a){const s=this.props.childRef.current;if(vl(s)&&a.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const r=s.offsetParent,l=vl(r)&&r.offsetWidth||0,u=vl(r)&&r.offsetHeight||0,f=getComputedStyle(s),p=this.props.sizeRef.current;p.height=parseFloat(f.height),p.width=parseFloat(f.width),p.top=s.offsetTop,p.left=s.offsetLeft,p.right=l-p.width-p.left,p.bottom=u-p.height-p.top,p.direction=f.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function T3({children:t,isPresent:a,anchorX:s,anchorY:r,root:l,pop:u}){const f=T.useId(),p=T.useRef(null),g=T.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:m}=T.useContext(tc),y=u!==!1?t.props?.ref??t?.ref:void 0,v=S3(p,y);return T.useInsertionEffect(()=>{const{width:b,height:E,top:S,left:N,right:M,bottom:R,direction:_}=g.current;if(a||u===!1||!p.current||!b||!E)return;const C=_==="rtl",U=s==="left"?C?`right: ${M}`:`left: ${N}`:C?`left: ${N}`:`right: ${M}`,H=r==="bottom"?`bottom: ${R}`:`top: ${S}`;p.current.dataset.motionPopId=f;const Z=document.createElement("style");m&&(Z.nonce=m);const K=l??document.head;return K.appendChild(Z),Z.sheet&&Z.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${b}px !important;
            height: ${E}px !important;
            ${U}px !important;
            ${H}px !important;
          }
        `),()=>{p.current?.removeAttribute("data-motion-pop-id"),K.contains(Z)&&K.removeChild(Z)}},[a]),h.jsx(E3,{isPresent:a,childRef:p,sizeRef:g,pop:u,children:u===!1?t:T.cloneElement(t,{ref:v})})}const A3=({children:t,initial:a,isPresent:s,onExitComplete:r,custom:l,presenceAffectsLayout:u,mode:f,anchorX:p,anchorY:g,root:m})=>{const y=Ql(N3),v=T.useId(),b=T.useRef(s),E=T.useRef(r);Hd(()=>{b.current=s,E.current=r});let S=!0,N=T.useMemo(()=>(S=!1,{id:v,initial:a,isPresent:s,custom:l,onExitComplete:M=>{y.set(M,!0);for(const R of y.values())if(!R)return;r&&r()},register:M=>(y.set(M,!1),()=>{y.delete(M),!b.current&&!y.size&&E.current?.()})}),[s,y,r]);return u&&S&&(N={...N}),T.useMemo(()=>{y.forEach((M,R)=>y.set(R,!1))},[s]),T.useEffect(()=>{!s&&!y.size&&r&&r()},[s]),t=h.jsx(T3,{pop:f==="popLayout",isPresent:s,anchorX:p,anchorY:g,root:m,children:t}),h.jsx(Zl.Provider,{value:N,children:t})};function N3(){return new Map}function Mb(t=!0){const a=T.useContext(Zl);if(a===null)return[!0,null];const{isPresent:s,onExitComplete:r,register:l}=a,u=T.useId();T.useEffect(()=>{if(t)return l(u)},[t]);const f=T.useCallback(()=>t&&r&&r(u),[u,r,t]);return!s&&r?[!1,f]:[!0]}const tl=t=>t.key||"";function Iv(t){const a=[];return T.Children.forEach(t,s=>{T.isValidElement(s)&&a.push(s)}),a}const Yn=({children:t,custom:a,initial:s=!0,onExitComplete:r,presenceAffectsLayout:l=!0,mode:u="sync",propagate:f=!1,anchorX:p="left",anchorY:g="top",root:m})=>{const[y,v]=Mb(f),b=T.useMemo(()=>Iv(t),[t]),E=f&&!y?[]:b.map(tl),S=T.useRef(!0),N=T.useRef(b),M=Ql(()=>new Map),R=T.useRef(new Set),[_,C]=T.useState(b),[U,H]=T.useState(b);Hd(()=>{S.current=!1,N.current=b;for(let V=0;V<U.length;V++){const I=tl(U[V]);E.includes(I)?(M.delete(I),R.current.delete(I)):M.get(I)!==!0&&M.set(I,!1)}},[U,E.length,E.join("-")]);const Z=[];if(b!==_){let V=[...b];for(let I=0;I<U.length;I++){const Q=U[I],te=tl(Q);E.includes(te)||(V.splice(I,0,Q),Z.push(Q))}return u==="wait"&&Z.length&&(V=Z),H(Iv(V)),C(b),null}const{forceRender:K}=T.useContext(Pd);return h.jsx(h.Fragment,{children:U.map(V=>{const I=tl(V),Q=f&&!y?!1:b===U||E.includes(I),te=()=>{if(R.current.has(I))return;if(M.has(I))R.current.add(I),M.set(I,!0);else return;let ee=!0;M.forEach(ye=>{ye||(ee=!1)}),ee&&(K?.(),H(N.current),f&&v?.(),r&&r())};return h.jsx(A3,{isPresent:Q,initial:!S.current||s?void 0:!1,custom:a,presenceAffectsLayout:l,mode:u,root:m,onExitComplete:Q?void 0:te,anchorX:p,anchorY:g,children:V},I)})})},jb=T.createContext({strict:!1}),$v={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Wv=!1;function M3(){if(Wv)return;const t={};for(const a in $v)t[a]={isEnabled:s=>$v[a].some(r=>!!s[r])};eb(t),Wv=!0}function Cb(){return M3(),hN()}function j3(t){const a=Cb();for(const s in t)a[s]={...a[s],...t[s]};eb(a)}const C3=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Ul(t){return t.startsWith("while")||t.startsWith("drag")&&t!=="draggable"||t.startsWith("layout")||t.startsWith("onTap")||t.startsWith("onPan")||t.startsWith("onLayout")||C3.has(t)}let Db=t=>!Ul(t);function D3(t){typeof t=="function"&&(Db=a=>a.startsWith("on")?!Ul(a):t(a))}try{D3(require("@emotion/is-prop-valid").default)}catch{}function R3(t,a,s){const r={};for(const l in t)l==="values"&&typeof t.values=="object"||rt(t[l])||(Db(l)||s===!0&&Ul(l)||!a&&!Ul(l)||t.draggable&&l.startsWith("onDrag"))&&(r[l]=t[l]);return r}const nc=T.createContext({});function k3(t,a){if(ec(t)){const{initial:s,animate:r}=t;return{initial:s===!1||jr(s)?s:void 0,animate:jr(r)?r:void 0}}return t.inherit!==!1?a:{}}function O3(t){const{initial:a,animate:s}=k3(t,T.useContext(nc));return T.useMemo(()=>({initial:a,animate:s}),[Jv(a),Jv(s)])}function Jv(t){return Array.isArray(t)?t.join(" "):t}const ph=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Rb(t,a,s){for(const r in a)!rt(a[r])&&!lb(r,s)&&(t[r]=a[r])}function _3({transformTemplate:t},a){return T.useMemo(()=>{const s=ph();return hh(s,a,t),Object.assign({},s.vars,s.style)},[a])}function z3(t,a){const s=t.style||{},r={};return Rb(r,s,t),Object.assign(r,_3(t,a)),r}function V3(t,a){const s={},r=z3(t,a);return t.drag&&t.dragListener!==!1&&(s.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=t.drag===!0?"none":`pan-${t.drag==="x"?"y":"x"}`),t.tabIndex===void 0&&(t.onTap||t.onTapStart||t.whileTap)&&(s.tabIndex=0),s.style=r,s}const kb=()=>({...ph(),attrs:{}});function L3(t,a,s,r){const l=T.useMemo(()=>{const u=kb();return ub(u,a,db(r),t.transformTemplate,t.style),{...u.attrs,style:{...u.style}}},[a]);if(t.style){const u={};Rb(u,t.style,t),l.style={...u,...l.style}}return l}const B3=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function gh(t){return typeof t!="string"||t.includes("-")?!1:!!(B3.indexOf(t)>-1||/[A-Z]/u.test(t))}function U3(t,a,s,{latestValues:r},l,u=!1,f){const g=(f??gh(t)?L3:V3)(a,r,l,t),m=R3(a,typeof t=="string",u),y=t!==T.Fragment?{...m,...g,ref:s}:{},{children:v}=a,b=T.useMemo(()=>rt(v)?v.get():v,[v]);return T.createElement(t,{...y,children:b})}function P3({scrapeMotionValuesFromProps:t,createRenderState:a},s,r,l){return{latestValues:H3(s,r,l,t),renderState:a()}}function H3(t,a,s,r){const l={},u=r(t,{});for(const b in u)l[b]=Tl(u[b]);let{initial:f,animate:p}=t;const g=ec(t),m=Wx(t);a&&m&&!g&&t.inherit!==!1&&(f===void 0&&(f=a.initial),p===void 0&&(p=a.animate));let y=s?s.initial===!1:!1;y=y||f===!1;const v=y?p:f;if(v&&typeof v!="boolean"&&!Jl(v)){const b=Array.isArray(v)?v:[v];for(let E=0;E<b.length;E++){const S=ah(t,b[E]);if(S){const{transitionEnd:N,transition:M,...R}=S;for(const _ in R){let C=R[_];if(Array.isArray(C)){const U=y?C.length-1:0;C=C[U]}C!==null&&(l[_]=C)}for(const _ in N)l[_]=N[_]}}}return l}const Ob=t=>(a,s)=>{const r=T.useContext(nc),l=T.useContext(Zl),u=()=>P3(t,a,r,l);return s?u():Ql(u)},G3=Ob({scrapeMotionValuesFromProps:mh,createRenderState:ph}),q3=Ob({scrapeMotionValuesFromProps:hb,createRenderState:kb}),Y3=Symbol.for("motionComponentSymbol");function X3(t,a,s){const r=T.useRef(s);T.useInsertionEffect(()=>{r.current=s});const l=T.useRef(null);return T.useCallback(u=>{u&&t.onMount?.(u),a&&(u?a.mount(u):a.unmount());const f=r.current;if(typeof f=="function")if(u){const p=f(u);typeof p=="function"&&(l.current=p)}else l.current?(l.current(),l.current=null):f(u);else f&&(f.current=u)},[a])}const _b=T.createContext({});function Ii(t){return t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"current")}function F3(t,a,s,r,l,u){const{visualElement:f}=T.useContext(nc),p=T.useContext(jb),g=T.useContext(Zl),m=T.useContext(tc),y=m.reducedMotion,v=m.skipAnimations,b=T.useRef(null),E=T.useRef(!1);r=r||p.renderer,!b.current&&r&&(b.current=r(t,{visualState:a,parent:f,props:s,presenceContext:g,blockInitialAnimation:g?g.initial===!1:!1,reducedMotionConfig:y,skipAnimations:v,isSVG:u}),E.current&&b.current&&(b.current.manuallyAnimateOnMount=!0));const S=b.current,N=T.useContext(_b);S&&!S.projection&&l&&(S.type==="html"||S.type==="svg")&&K3(b.current,s,l,N);const M=T.useRef(!1);T.useInsertionEffect(()=>{S&&M.current&&S.update(s,g)});const R=s[Hx],_=T.useRef(!!R&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(R)&&window.MotionHasOptimisedAnimation?.(R));return Hd(()=>{E.current=!0,S&&(M.current=!0,window.MotionIsMounted=!0,S.updateFeatures(),S.scheduleRenderMicrotask(),_.current&&S.animationState&&S.animationState.animateChanges())}),T.useEffect(()=>{S&&(!_.current&&S.animationState&&S.animationState.animateChanges(),_.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(R)}),_.current=!1),S.enteringChildren=void 0)}),S}function K3(t,a,s,r){const{layoutId:l,layout:u,drag:f,dragConstraints:p,layoutScroll:g,layoutRoot:m,layoutAnchor:y,layoutCrossfade:v}=a;t.projection=new s(t.latestValues,a["data-framer-portal-id"]?void 0:zb(t.parent)),t.projection.setOptions({layoutId:l,layout:u,alwaysMeasureLayout:!!f||p&&Ii(p),visualElement:t,animationType:typeof u=="string"?u:"both",initialPromotionConfig:r,crossfade:v,layoutScroll:g,layoutRoot:m,layoutAnchor:y})}function zb(t){if(t)return t.options.allowProjection!==!1?t.projection:zb(t.parent)}function Pf(t,{forwardMotionProps:a=!1,type:s}={},r,l){r&&j3(r);const u=s?s==="svg":gh(t),f=u?q3:G3;function p(m,y){let v;const b={...T.useContext(tc),...m,layoutId:Q3(m)},{isStatic:E}=b,S=O3(m),N=f(m,E);if(!E&&typeof window<"u"){Z3();const M=I3(b);v=M.MeasureLayout,S.visualElement=F3(t,N,b,l,M.ProjectionNode,u)}return h.jsxs(nc.Provider,{value:S,children:[v&&S.visualElement?h.jsx(v,{visualElement:S.visualElement,...b}):null,U3(t,m,X3(N,S.visualElement,y),N,E,a,u)]})}p.displayName=`motion.${typeof t=="string"?t:`create(${t.displayName??t.name??""})`}`;const g=T.forwardRef(p);return g[Y3]=t,g}function Q3({layoutId:t}){const a=T.useContext(Pd).id;return a&&t!==void 0?a+"-"+t:t}function Z3(t,a){T.useContext(jb).strict}function I3(t){const a=Cb(),{drag:s,layout:r}=a;if(!s&&!r)return{};const l={...s,...r};return{MeasureLayout:s?.isEnabled(t)||r?.isEnabled(t)?l.MeasureLayout:void 0,ProjectionNode:l.ProjectionNode}}function $3(t,a){if(typeof Proxy>"u")return Pf;const s=new Map,r=(u,f)=>Pf(u,f,t,a),l=(u,f)=>r(u,f);return new Proxy(l,{get:(u,f)=>f==="create"?r:(s.has(f)||s.set(f,Pf(f,void 0,t,a)),s.get(f))})}const W3=(t,a)=>a.isSVG??gh(t)?new mb(a):new cb(a,{allowProjection:t!==T.Fragment});class J3 extends Aa{constructor(a){super(a),a.animationState||(a.animationState=_N(a))}updateAnimationControlsSubscription(){const{animate:a}=this.node.getProps();Jl(a)&&(this.unmountControls=a.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:a}=this.node.getProps(),{animate:s}=this.node.prevProps||{};a!==s&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}let eM=0;class tM extends Aa{constructor(){super(...arguments),this.id=eM++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;const{isPresent:a,onExitComplete:s}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||a===r)return;if(a&&r===!1){if(this.isExitComplete){const{initial:u,custom:f}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const p=ti(this.node,u,f);if(p){const{transition:g,transitionEnd:m,...y}=p;for(const v in y)this.node.getValue(v)?.jump(y[v])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const l=this.node.animationState.setActive("exit",!a);s&&!a&&l.then(()=>{this.isExitComplete=!0,s(this.id)})}mount(){const{register:a,onExitComplete:s}=this.node.presenceContext||{};s&&s(this.id),a&&(this.unmount=a(this.id))}unmount(){}}const nM={animation:{Feature:J3},exit:{Feature:tM}};function zr(t){return{point:{x:t.pageX,y:t.pageY}}}const aM=t=>a=>ch(a)&&t(a,zr(a));function Er(t,a,s,r){return Cr(t,a,aM(s),r)}const Vb=({current:t})=>t?t.ownerDocument.defaultView:null,e0=(t,a)=>Math.abs(t-a);function iM(t,a){const s=e0(t.x,a.x),r=e0(t.y,a.y);return Math.sqrt(s**2+r**2)}const t0=new Set(["auto","scroll"]);class Lb{constructor(a,s,{transformPagePoint:r,contextWindow:l=window,dragSnapToOrigin:u=!1,distanceThreshold:f=3,element:p}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=S=>{this.handleScroll(S.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=nl(this.lastRawMoveEventInfo,this.transformPagePoint));const S=Hf(this.lastMoveEventInfo,this.history),N=this.startEvent!==null,M=iM(S.offset,{x:0,y:0})>=this.distanceThreshold;if(!N&&!M)return;const{point:R}=S,{timestamp:_}=yt;this.history.push({...R,timestamp:_});const{onStart:C,onMove:U}=this.handlers;N||(C&&C(this.lastMoveEvent,S),this.startEvent=this.lastMoveEvent),U&&U(this.lastMoveEvent,S)},this.handlePointerMove=(S,N)=>{this.lastMoveEvent=S,this.lastRawMoveEventInfo=N,this.lastMoveEventInfo=nl(N,this.transformPagePoint),Ue.update(this.updatePoint,!0)},this.handlePointerUp=(S,N)=>{this.end();const{onEnd:M,onSessionEnd:R,resumeAnimation:_}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&_&&_(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const C=Hf(S.type==="pointercancel"?this.lastMoveEventInfo:nl(N,this.transformPagePoint),this.history);this.startEvent&&M&&M(S,C),R&&R(S,C)},!ch(a))return;this.dragSnapToOrigin=u,this.handlers=s,this.transformPagePoint=r,this.distanceThreshold=f,this.contextWindow=l||window;const g=zr(a),m=nl(g,this.transformPagePoint),{point:y}=m,{timestamp:v}=yt;this.history=[{...y,timestamp:v}];const{onSessionStart:b}=s;b&&b(a,Hf(m,this.history));const E={passive:!0,capture:!0};this.removeListeners=kr(Er(this.contextWindow,"pointermove",this.handlePointerMove,E),Er(this.contextWindow,"pointerup",this.handlePointerUp,E),Er(this.contextWindow,"pointercancel",this.handlePointerUp,E)),p&&this.startScrollTracking(p)}startScrollTracking(a){let s=a.parentElement;for(;s;){const r=getComputedStyle(s);(t0.has(r.overflowX)||t0.has(r.overflowY))&&this.scrollPositions.set(s,{x:s.scrollLeft,y:s.scrollTop}),s=s.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(a){const s=this.scrollPositions.get(a);if(!s)return;const r=a===window,l=r?{x:window.scrollX,y:window.scrollY}:{x:a.scrollLeft,y:a.scrollTop},u={x:l.x-s.x,y:l.y-s.y};u.x===0&&u.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=u.x,this.lastMoveEventInfo.point.y+=u.y):this.history.length>0&&(this.history[0].x-=u.x,this.history[0].y-=u.y),this.scrollPositions.set(a,l),Ue.update(this.updatePoint,!0))}updateHandlers(a){this.handlers=a}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Ea(this.updatePoint)}}function nl(t,a){return a?{point:a(t.point)}:t}function n0(t,a){return{x:t.x-a.x,y:t.y-a.y}}function Hf({point:t},a){return{point:t,delta:n0(t,Bb(a)),offset:n0(t,sM(a)),velocity:rM(a,.1)}}function sM(t){return t[0]}function Bb(t){return t[t.length-1]}function rM(t,a){if(t.length<2)return{x:0,y:0};let s=t.length-1,r=null;const l=Bb(t);for(;s>=0&&(r=t[s],!(l.timestamp-r.timestamp>Dt(a)));)s--;if(!r)return{x:0,y:0};r===t[0]&&t.length>2&&l.timestamp-r.timestamp>Dt(a)*2&&(r=t[1]);const u=Jt(l.timestamp-r.timestamp);if(u===0)return{x:0,y:0};const f={x:(l.x-r.x)/u,y:(l.y-r.y)/u};return f.x===1/0&&(f.x=0),f.y===1/0&&(f.y=0),f}function oM(t,{min:a,max:s},r){return a!==void 0&&t<a?t=r?Le(a,t,r.min):Math.max(t,a):s!==void 0&&t>s&&(t=r?Le(s,t,r.max):Math.min(t,s)),t}function a0(t,a,s){return{min:a!==void 0?t.min+a:void 0,max:s!==void 0?t.max+s-(t.max-t.min):void 0}}function lM(t,{top:a,left:s,bottom:r,right:l}){return{x:a0(t.x,s,l),y:a0(t.y,a,r)}}function i0(t,a){let s=a.min-t.min,r=a.max-t.max;return a.max-a.min<t.max-t.min&&([s,r]=[r,s]),{min:s,max:r}}function cM(t,a){return{x:i0(t.x,a.x),y:i0(t.y,a.y)}}function uM(t,a){let s=.5;const r=Tt(t),l=Tt(a);return l>r?s=ss(a.min,a.max-r,t.min):r>l&&(s=ss(t.min,t.max-l,a.min)),Tn(0,1,s)}function fM(t,a){const s={};return a.min!==void 0&&(s.min=a.min-t.min),a.max!==void 0&&(s.max=a.max-t.min),s}const Ed=.35;function dM(t=Ed){return t===!1?t=0:t===!0&&(t=Ed),{x:s0(t,"left","right"),y:s0(t,"top","bottom")}}function s0(t,a,s){return{min:r0(t,a),max:r0(t,s)}}function r0(t,a){return typeof t=="number"?t:t[a]||0}const hM=new WeakMap;class mM{constructor(a){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=We(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=a}start(a,{snapToCursor:s=!1,distanceThreshold:r}={}){const{presenceContext:l}=this.visualElement;if(l&&l.isPresent===!1)return;const u=v=>{s&&this.snapToCursor(zr(v).point),this.stopAnimation()},f=(v,b)=>{const{drag:E,dragPropagation:S,onDragStart:N}=this.getProps();if(E&&!S&&(this.openDragLock&&this.openDragLock(),this.openDragLock=FA(E),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=b,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),vn(R=>{let _=this.getAxisMotionValue(R).get()||0;if(wn.test(_)){const{projection:C}=this.visualElement;if(C&&C.layout){const U=C.layout.layoutBox[R];U&&(_=Tt(U)*(parseFloat(_)/100))}}this.originPoint[R]=_}),N&&Ue.update(()=>N(v,b),!1,!0),md(this.visualElement,"transform");const{animationState:M}=this.visualElement;M&&M.setActive("whileDrag",!0)},p=(v,b)=>{this.latestPointerEvent=v,this.latestPanInfo=b;const{dragPropagation:E,dragDirectionLock:S,onDirectionLock:N,onDrag:M}=this.getProps();if(!E&&!this.openDragLock)return;const{offset:R}=b;if(S&&this.currentDirection===null){this.currentDirection=gM(R),this.currentDirection!==null&&N&&N(this.currentDirection);return}this.updateAxis("x",b.point,R),this.updateAxis("y",b.point,R),this.visualElement.render(),M&&Ue.update(()=>M(v,b),!1,!0)},g=(v,b)=>{this.latestPointerEvent=v,this.latestPanInfo=b,this.stop(v,b),this.latestPointerEvent=null,this.latestPanInfo=null},m=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:y}=this.getProps();this.panSession=new Lb(a,{onSessionStart:u,onStart:f,onMove:p,onSessionEnd:g,resumeAnimation:m},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:y,distanceThreshold:r,contextWindow:Vb(this.visualElement),element:this.visualElement.current})}stop(a,s){const r=a||this.latestPointerEvent,l=s||this.latestPanInfo,u=this.isDragging;if(this.cancel(),!u||!l||!r)return;const{velocity:f}=l;this.startAnimation(f);const{onDragEnd:p}=this.getProps();p&&Ue.postRender(()=>p(r,l))}cancel(){this.isDragging=!1;const{projection:a,animationState:s}=this.visualElement;a&&(a.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),s&&s.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(a,s,r){const{drag:l}=this.getProps();if(!r||!al(a,l,this.currentDirection))return;const u=this.getAxisMotionValue(a);let f=this.originPoint[a]+r[a];this.constraints&&this.constraints[a]&&(f=oM(f,this.constraints[a],this.elastic[a])),u.set(f)}resolveConstraints(){const{dragConstraints:a,dragElastic:s}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,l=this.constraints;a&&Ii(a)?this.constraints||(this.constraints=this.resolveRefConstraints()):a&&r?this.constraints=lM(r.layoutBox,a):this.constraints=!1,this.elastic=dM(s),l!==this.constraints&&!Ii(a)&&r&&this.constraints&&!this.hasMutatedConstraints&&vn(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=fM(r.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:a,onMeasureDragConstraints:s}=this.getProps();if(!a||!Ii(a))return!1;const r=a.current,{projection:l}=this.visualElement;if(!l||!l.layout)return!1;l.root&&(l.root.scroll=void 0,l.root.updateScroll());const u=yN(r,l.root,this.visualElement.getTransformPagePoint());let f=cM(l.layout.layoutBox,u);if(s){const p=s(mN(f));this.hasMutatedConstraints=!!p,p&&(f=ab(p))}return f}startAnimation(a){const{drag:s,dragMomentum:r,dragElastic:l,dragTransition:u,dragSnapToOrigin:f,onDragTransitionEnd:p}=this.getProps(),g=this.constraints||{},m=vn(y=>{if(!al(y,s,this.currentDirection))return;let v=g&&g[y]||{};(f===!0||f===y)&&(v={min:0,max:0});const b=l?200:1e6,E=l?40:1e7,S={type:"inertia",velocity:r?a[y]:0,bounceStiffness:b,bounceDamping:E,timeConstant:750,restDelta:1,restSpeed:10,...u,...v};return this.startAxisValueAnimation(y,S)});return Promise.all(m).then(p)}startAxisValueAnimation(a,s){const r=this.getAxisMotionValue(a);return md(this.visualElement,a),r.start(nh(a,r,0,s,this.visualElement,!1))}stopAnimation(){vn(a=>this.getAxisMotionValue(a).stop())}getAxisMotionValue(a){const s=`_drag${a.toUpperCase()}`,l=this.visualElement.getProps()[s];return l||this.visualElement.getValue(a,this.visualElement.latestValues[a]??0)}snapToCursor(a){vn(s=>{const{drag:r}=this.getProps();if(!al(s,r,this.currentDirection))return;const{projection:l}=this.visualElement,u=this.getAxisMotionValue(s);if(l&&l.layout){const{min:f,max:p}=l.layout.layoutBox[s],g=u.get()||0;u.set(a[s]-Le(f,p,.5)+g)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:a,dragConstraints:s}=this.getProps(),{projection:r}=this.visualElement;if(!Ii(s)||!r||!this.constraints)return;this.stopAnimation();const l={x:0,y:0};vn(f=>{const p=this.getAxisMotionValue(f);if(p&&this.constraints!==!1){const g=p.get();l[f]=uM({min:g,max:g},this.constraints[f])}});const{transformTemplate:u}=this.visualElement.getProps();this.visualElement.current.style.transform=u?u({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),vn(f=>{if(!al(f,a,null))return;const p=this.getAxisMotionValue(f),{min:g,max:m}=this.constraints[f];p.set(Le(g,m,l[f]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;hM.set(this.visualElement,this);const a=this.visualElement.current,s=Er(a,"pointerdown",m=>{const{drag:y,dragListener:v=!0}=this.getProps(),b=m.target,E=b!==a&&WA(b);y&&v&&!E&&this.start(m)});let r;const l=()=>{const{dragConstraints:m}=this.getProps();Ii(m)&&m.current&&(this.constraints=this.resolveRefConstraints(),r||(r=pM(a,m.current,()=>this.scalePositionWithinConstraints())))},{projection:u}=this.visualElement,f=u.addEventListener("measure",l);u&&!u.layout&&(u.root&&u.root.updateScroll(),u.updateLayout()),Ue.read(l);const p=Cr(window,"resize",()=>this.scalePositionWithinConstraints()),g=u.addEventListener("didUpdate",(({delta:m,hasLayoutChanged:y})=>{this.isDragging&&y&&(vn(v=>{const b=this.getAxisMotionValue(v);b&&(this.originPoint[v]+=m[v].translate,b.set(b.get()+m[v].translate))}),this.visualElement.render())}));return()=>{p(),s(),f(),g&&g(),r&&r()}}getProps(){const a=this.visualElement.getProps(),{drag:s=!1,dragDirectionLock:r=!1,dragPropagation:l=!1,dragConstraints:u=!1,dragElastic:f=Ed,dragMomentum:p=!0}=a;return{...a,drag:s,dragDirectionLock:r,dragPropagation:l,dragConstraints:u,dragElastic:f,dragMomentum:p}}}function o0(t){let a=!0;return()=>{if(a){a=!1;return}t()}}function pM(t,a,s){const r=mv(t,o0(s)),l=mv(a,o0(s));return()=>{r(),l()}}function al(t,a,s){return(a===!0||a===t)&&(s===null||s===t)}function gM(t,a=10){let s=null;return Math.abs(t.y)>a?s="y":Math.abs(t.x)>a&&(s="x"),s}class yM extends Aa{constructor(a){super(a),this.removeGroupControls=en,this.removeListeners=en,this.controls=new mM(a)}mount(){const{dragControls:a}=this.node.getProps();a&&(this.removeGroupControls=a.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||en}update(){const{dragControls:a}=this.node.getProps(),{dragControls:s}=this.node.prevProps||{};a!==s&&(this.removeGroupControls(),a&&(this.removeGroupControls=a.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const Gf=t=>(a,s)=>{t&&Ue.update(()=>t(a,s),!1,!0)};class vM extends Aa{constructor(){super(...arguments),this.removePointerDownListener=en}onPointerDown(a){this.session=new Lb(a,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Vb(this.node)})}createPanHandlers(){const{onPanSessionStart:a,onPanStart:s,onPan:r,onPanEnd:l}=this.node.getProps();return{onSessionStart:Gf(a),onStart:Gf(s),onMove:Gf(r),onEnd:(u,f)=>{delete this.session,l&&Ue.postRender(()=>l(u,f))}}}mount(){this.removePointerDownListener=Er(this.node.current,"pointerdown",a=>this.onPointerDown(a))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let qf=!1;class xM extends T.Component{componentDidMount(){const{visualElement:a,layoutGroup:s,switchLayoutGroup:r,layoutId:l}=this.props,{projection:u}=a;u&&(s.group&&s.group.add(u),r&&r.register&&l&&r.register(u),qf&&u.root.didUpdate(),u.addEventListener("animationComplete",()=>{this.safeToRemove()}),u.setOptions({...u.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Al.hasEverUpdated=!0}getSnapshotBeforeUpdate(a){const{layoutDependency:s,visualElement:r,drag:l,isPresent:u}=this.props,{projection:f}=r;return f&&(f.isPresent=u,a.layoutDependency!==s&&f.setOptions({...f.options,layoutDependency:s}),qf=!0,l||a.layoutDependency!==s||s===void 0||a.isPresent!==u?f.willUpdate():this.safeToRemove(),a.isPresent!==u&&(u?f.promote():f.relegate()||Ue.postRender(()=>{const p=f.getStack();(!p||!p.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:a,layoutAnchor:s}=this.props,{projection:r}=a;r&&(r.options.layoutAnchor=s,r.root.didUpdate(),lh.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:a,layoutGroup:s,switchLayoutGroup:r}=this.props,{projection:l}=a;qf=!0,l&&(l.scheduleCheckAfterUnmount(),s&&s.group&&s.group.remove(l),r&&r.deregister&&r.deregister(l))}safeToRemove(){const{safeToRemove:a}=this.props;a&&a()}render(){return null}}function Ub(t){const[a,s]=Mb(),r=T.useContext(Pd);return h.jsx(xM,{...t,layoutGroup:r,switchLayoutGroup:T.useContext(_b),isPresent:a,safeToRemove:s})}const bM={pan:{Feature:vM},drag:{Feature:yM,ProjectionNode:Nb,MeasureLayout:Ub}};function l0(t,a,s){const{props:r}=t;t.animationState&&r.whileHover&&t.animationState.setActive("whileHover",s==="Start");const l="onHover"+s,u=r[l];u&&Ue.postRender(()=>u(a,zr(a)))}class wM extends Aa{mount(){const{current:a}=this.node;a&&(this.unmount=QA(a,(s,r)=>(l0(this.node,r,"Start"),l=>l0(this.node,l,"End"))))}unmount(){}}class SM extends Aa{constructor(){super(...arguments),this.isActive=!1}onFocus(){let a=!1;try{a=this.node.current.matches(":focus-visible")}catch{a=!0}!a||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=kr(Cr(this.node.current,"focus",()=>this.onFocus()),Cr(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function c0(t,a,s){const{props:r}=t;if(t.current instanceof HTMLButtonElement&&t.current.disabled)return;t.animationState&&r.whileTap&&t.animationState.setActive("whileTap",s==="Start");const l="onTap"+(s==="End"?"":s),u=r[l];u&&Ue.postRender(()=>u(a,zr(a)))}class EM extends Aa{mount(){const{current:a}=this.node;if(!a)return;const{globalTapTarget:s,propagate:r}=this.node.props;this.unmount=eN(a,(l,u)=>(c0(this.node,u,"Start"),(f,{success:p})=>c0(this.node,f,p?"End":"Cancel")),{useGlobalTarget:s,stopPropagation:r?.tap===!1})}unmount(){}}const Td=new WeakMap,Yf=new WeakMap,TM=t=>{const a=Td.get(t.target);a&&a(t)},AM=t=>{t.forEach(TM)};function NM({root:t,...a}){const s=t||document;Yf.has(s)||Yf.set(s,{});const r=Yf.get(s),l=JSON.stringify(a);return r[l]||(r[l]=new IntersectionObserver(AM,{root:t,...a})),r[l]}function MM(t,a,s){const r=NM(a);return Td.set(t,s),r.observe(t),()=>{Td.delete(t),r.unobserve(t)}}const jM={some:0,all:1};class CM extends Aa{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();const{viewport:a={}}=this.node.getProps(),{root:s,margin:r,amount:l="some",once:u}=a,f={root:s?s.current:void 0,rootMargin:r,threshold:typeof l=="number"?l:jM[l]},p=g=>{const{isIntersecting:m}=g;if(this.isInView===m||(this.isInView=m,u&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:y,onViewportLeave:v}=this.node.getProps(),b=m?y:v;b&&b(g)};this.stopObserver=MM(this.node.current,f,p)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:a,prevProps:s}=this.node;["amount","margin","root"].some(DM(a,s))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}}function DM({viewport:t={}},{viewport:a={}}={}){return s=>t[s]!==a[s]}const RM={inView:{Feature:CM},tap:{Feature:EM},focus:{Feature:SM},hover:{Feature:wM}},kM={layout:{ProjectionNode:Nb,MeasureLayout:Ub}},OM={...nM,...RM,...bM,...kM},xe=$3(OM,W3);function _M(t,a,s){T.useInsertionEffect(()=>t.on(a,s),[t,a,s])}function zM(t){const a=Ql(()=>Ta(t)),{isStatic:s}=T.useContext(tc);if(s){const[,r]=T.useState(t);T.useEffect(()=>a.on("change",r),[])}return a}function VM(){!dh.current&&Jx();const[t]=T.useState(zl.current);return t}function yh(t){return typeof t=="object"&&!Array.isArray(t)}function Pb(t,a,s,r){return t==null?[]:typeof t=="string"&&yh(a)?oh(t,s,r):t instanceof NodeList?Array.from(t):Array.isArray(t)?t.filter(l=>l!=null):[t]}function LM(t,a,s){return t*(a+1)+s*a}function u0(t,a,s,r){return typeof a=="number"?a:a.startsWith("-")||a.startsWith("+")?Math.max(0,t+parseFloat(a)):a==="<"?s:a.startsWith("<")?Math.max(0,s+parseFloat(a.slice(1))):r.get(a)??t}function BM(t,a,s){for(let r=0;r<t.length;r++){const l=t[r];l.at>a&&l.at<s&&(is(t,l),r--)}}function UM(t,a,s,r,l,u){BM(t,l,u);for(let f=0;f<a.length;f++)t.push({value:a[f],at:Le(l,u,r[f]),easing:fx(s,f)})}function PM(t,a,s=0){const r=a+1+a*s;for(let l=0;l<t.length;l++)t[l]=t[l]/r}function HM(t,a){return t.at===a.at?t.value===null?1:a.value===null?-1:0:t.at-a.at}const GM="easeInOut",qM=20;function YM(t,{defaultTransition:a={},...s}={},r,l){const u=a.duration||.3,f=new Map,p=new Map,g={},m=new Map;let y=0,v=0,b=0;for(let E=0;E<t.length;E++){const S=t[E];if(typeof S=="string"){m.set(S,v);continue}else if(!Array.isArray(S)){m.set(S.name,u0(v,S.at,y,m));continue}let[N,M,R={}]=S;R.at!==void 0&&(v=u0(v,R.at,y,m));let _=0;const C=(U,H,Z,K=0,V=0)=>{const I=XM(U),{delay:Q=0,times:te=Nx(I),type:ee=a.type||"keyframes",repeat:ye,repeatType:he,repeatDelay:fe=0,...L}=H;let{ease:F=a.ease||"easeOut",duration:$}=H;const ce=typeof Q=="function"?Q(K,V):Q,A=I.length,G=eh(ee)?ee:l?.[ee||"keyframes"];if(A<=2&&G){let de=100;if(A===2&&QM(I)){const je=I[1]-I[0];de=Math.abs(je)}const ie={...a,...L};$!==void 0&&(ie.duration=Dt($));const Ge=Ex(ie,de,G);F=Ge.ease,$=Ge.duration}$??($=u);const J=v+ce;te.length===1&&te[0]===0&&(te[1]=1);const W=te.length-I.length;if(W>0&&Ax(te,W),I.length===1&&I.unshift(null),ye&&ye<qM){const de=$>0?fe/$:0;$=LM($,ye,fe);const ie=[...I],Ge=[...te];F=Array.isArray(F)?[...F]:[F];const je=[...F],Re=he==="reverse"||he==="mirror";let An=ie,Gt=je;Re&&(An=[...ie].reverse(),he==="reverse"&&(Gt=[...je].reverse().map(ht=>typeof ht=="function"?Yd(ht):ht)));for(let ht=0;ht<ye;ht++){const fn=Re&&ht%2===0,tn=fn?An:ie,oc=fn?Gt:je,Lr=(ht+1)*(1+de);de>0&&(I.push(I[I.length-1]),te.push(Lr),F.push("linear")),I.push(...tn);for(let vt=0;vt<tn.length;vt++)te.push(Ge[vt]+Lr),F.push(vt===0?"linear":fx(oc,vt-1))}PM(te,ye,de)}const re=J+$;UM(Z,I,F,te,J,re),_=Math.max(ce+$,_),b=Math.max(re,b)};if(rt(N)){const U=f0(N,p);C(M,R,d0("default",U))}else{const U=Pb(N,M,r,g),H=U.length;for(let Z=0;Z<H;Z++){M=M,R=R;const K=U[Z],V=f0(K,p);for(const I in M)C(M[I],FM(R,I),d0(I,V),Z,H)}}y=v,v+=_}return p.forEach((E,S)=>{for(const N in E){const M=E[N];M.sort(HM);const R=[],_=[],C=[];for(let K=0;K<M.length;K++){const{at:V,value:I,easing:Q}=M[K];R.push(I),_.push(ss(0,b,V)),C.push(Q||"easeOut")}_[0]!==0&&(_.unshift(0),R.unshift(R[0]),C.unshift(GM)),_[_.length-1]!==1&&(_.push(1),R.push(null)),f.has(S)||f.set(S,{keyframes:{},transition:{}});const U=f.get(S);U.keyframes[N]=R;const{type:H,...Z}=a;U.transition[N]={...Z,duration:b,ease:C,times:_,...s}}}),f}function f0(t,a){return!a.has(t)&&a.set(t,{}),a.get(t)}function d0(t,a){return a[t]||(a[t]=[]),a[t]}function XM(t){return Array.isArray(t)?t:[t]}function FM(t,a){return t&&t[a]?{...t,...t[a]}:{...t}}const KM=t=>typeof t=="number",QM=t=>t.every(KM);function ZM(t){const a={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},s=Wl(t)&&!$x(t)?new mb(a):new cb(a);s.mount(t),Mr.set(t,s)}function IM(t){const a={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},s=new TN(a);s.mount(t),Mr.set(t,s)}function $M(t,a){return rt(t)||typeof t=="number"||typeof t=="string"&&!yh(a)}function Hb(t,a,s,r){const l=[];if($M(t,a))l.push(Sb(t,yh(a)&&a.default||a,s&&(s.default||s)));else{if(t==null)return l;const u=Pb(t,a,r),f=u.length;for(let p=0;p<f;p++){const g=u[p],m=g instanceof Element?ZM:IM;Mr.has(g)||m(g);const y=Mr.get(g),v={...s};"delay"in v&&typeof v.delay=="function"&&(v.delay=v.delay(p,f)),l.push(...sh(y,{...a,transition:v},{}))}}return l}function WM(t,a,s){const r=[],l=t.map(f=>{if(Array.isArray(f)&&typeof f[0]=="function"){const p=f[0],g=Ta(0);return g.on("change",p),f.length===1?[g,[0,1]]:f.length===2?[g,[0,1],f[1]]:[g,f[1],f[2]]}return f});return YM(l,a,s,{spring:Nr}).forEach(({keyframes:f,transition:p},g)=>{r.push(...Hb(g,f,p))}),r}function JM(t){return Array.isArray(t)&&t.some(Array.isArray)}function ej(t={}){const{scope:a,reduceMotion:s,skipAnimations:r}=t;function l(u,f,p){let g=[],m;const y={};if(s!==void 0&&(y.reduceMotion=s),r!==void 0&&(y.skipAnimations=r),JM(u)){const{onComplete:b,...E}=f||{};typeof b=="function"&&(m=b),g=WM(u,{...y,...E},a)}else{const{onComplete:b,...E}=p||{};typeof b=="function"&&(m=b),g=Hb(u,f,{...y,...E},a)}const v=new pA(g);return m&&v.finished.then(m),a&&(a.animations.push(v),v.finished.then(()=>{is(a.animations,v)})),v}return l}const h0=ej();const tj=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),nj=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,s,r)=>r?r.toUpperCase():s.toLowerCase()),m0=t=>{const a=nj(t);return a.charAt(0).toUpperCase()+a.slice(1)},Gb=(...t)=>t.filter((a,s,r)=>!!a&&a.trim()!==""&&r.indexOf(a)===s).join(" ").trim(),aj=t=>{for(const a in t)if(a.startsWith("aria-")||a==="role"||a==="title")return!0};var ij={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const sj=T.forwardRef(({color:t="currentColor",size:a=24,strokeWidth:s=2,absoluteStrokeWidth:r,className:l="",children:u,iconNode:f,...p},g)=>T.createElement("svg",{ref:g,...ij,width:a,height:a,stroke:t,strokeWidth:r?Number(s)*24/Number(a):s,className:Gb("lucide",l),...!u&&!aj(p)&&{"aria-hidden":"true"},...p},[...f.map(([m,y])=>T.createElement(m,y)),...Array.isArray(u)?u:[u]]));const dt=(t,a)=>{const s=T.forwardRef(({className:r,...l},u)=>T.createElement(sj,{ref:u,iconNode:a,className:Gb(`lucide-${tj(m0(t))}`,`lucide-${t}`,r),...l}));return s.displayName=m0(t),s};const rj=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],oj=dt("eye-off",rj);const lj=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],cj=dt("flame",lj);const uj=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],fj=dt("heart",uj);const dj=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],hj=dt("loader-circle",dj);const mj=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],qb=dt("lock-keyhole",mj);const pj=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],gj=dt("maximize",pj);const yj=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Yb=dt("pause",yj);const vj=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],xj=dt("rotate-cw",vj);const bj=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],wj=dt("shield-check",bj);const Sj=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Ej=dt("sparkles",Sj);const Tj=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Aj=dt("triangle-alert",Tj);const Nj=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],ac=dt("trophy",Nj);const Mj=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Xb=dt("users",Mj);const jj=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Cj=dt("user",jj);const Dj=[["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}],["path",{d:"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z",key:"1ezoue"}],["path",{d:"M22 19H2",key:"nuriw5"}]],Fb=dt("vote",Dj);const Rj=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],kj=dt("wifi-off",Rj);const Oj=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],vh=dt("x",Oj);const _j=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],p0=dt("zap",_j);function zj({code:t,role:a,token:s,enabled:r=!0,onDiagnostic:l,socketBaseUrl:u}){const[f,p]=T.useState(null),[g,m]=T.useState("connecting"),[y,v]=T.useState(null),[b,E]=T.useState(0),[S,N]=T.useState(0),M=T.useRef(null),R=T.useRef(new Map),_=T.useRef(0),[C,U]=T.useState(0);T.useEffect(()=>{if(!r||!t||a!=="board"&&!s)return;let ee=!1,ye;const he=R.current,fe=()=>{if(ee)return;const $=u?new URL(u):window.location,ce=$.protocol==="https:"?"wss:":"ws:",A=ce+"//"+$.host+"/api/family-showdown/ws?code="+encodeURIComponent(t)+"&role="+a;m(_.current===0?"connecting":"reconnecting");try{l?.("websocket-connecting",{attempt:_.current+1,endpoint:`${ce}//${$.host}`})}catch{}let G;try{G=new WebSocket(A,s?["family-showdown","session."+s]:["family-showdown"])}catch(J){try{l?.("websocket-constructor-failed",{message:J instanceof Error?J.message:String(J)})}catch{}L();return}M.current=G,G.onopen=()=>{if(!ee){try{l?.("websocket-open",{protocol:G.protocol||"none"})}catch{}m("open")}},G.onmessage=J=>{let W;try{W=JSON.parse(J.data)}catch{try{l?.("websocket-invalid-message",{bytes:typeof J.data=="string"?J.data.length:0})}catch{}return}try{l?.("websocket-message",{type:W.type||"unknown",bytes:typeof J.data=="string"?J.data.length:0})}catch{}if(W.type==="state"&&W.state)_.current=0,N(W.state.serverNow-Date.now()),p(W.state),v(null);else if(W.type==="ack"&&W.requestId)F(W.requestId);else if(W.type==="error"){const re=W.message||"The server rejected that action.";W.requestId&&he.has(W.requestId)?F(W.requestId,new Error(re)):v(re)}},G.onclose=J=>{if(!ee){M.current=null;try{l?.("websocket-close",{code:J.code,reason:J.reason||"",wasClean:J.wasClean})}catch{}if(he.forEach((W,re)=>F(re,new Error("Connection dropped before the server confirmed. Try again."))),J.code>=4e3&&J.code<5e3){m("fatal"),v(J.reason||"This room rejected the connection. The code may be wrong, the room may have ended, or your session expired.");return}L()}},G.onerror=()=>{try{l?.("websocket-error",{readyState:G.readyState})}catch{}}},L=()=>{if(ee)return;_.current+=1,m("reconnecting");const $=Math.min(15e3,500*2**Math.min(_.current,5))+Math.random()*400;try{l?.("websocket-retry-scheduled",{attempt:_.current,delayMs:Math.round($)})}catch{}ye=window.setTimeout(fe,$)},F=($,ce)=>{const A=he.get($);A&&(window.clearTimeout(A.timer),he.delete($),E(he.size),ce?A.reject(ce):A.resolve())};return fe(),()=>{ee=!0,ye&&window.clearTimeout(ye),he.forEach(($,ce)=>F(ce,new Error("The room connection changed."))),M.current?.close(),M.current=null}},[t,a,s,r,C,l,u]);const H=T.useCallback(ee=>new Promise((ye,he)=>{const fe=M.current;if(!fe||fe.readyState!==WebSocket.OPEN){he(new Error("Not connected yet. Waiting to reconnect to the room."));return}const L=crypto.randomUUID(),F=window.setTimeout(()=>{R.current.delete(L)&&(E(R.current.size),he(new Error("The server did not confirm in time. Check the board before retrying.")))},9e3);R.current.set(L,{resolve:ye,reject:he,timer:F}),E(R.current.size),fe.send(JSON.stringify({...ee,requestId:L}))}),[]),Z=T.useCallback((ee,ye={})=>H({type:"command",action:ee,payload:ye}),[H]),K=T.useCallback(()=>H({type:"buzz"}),[H]),V=T.useCallback(ee=>H({type:"player-team",teamId:ee}),[H]),I=T.useCallback((ee,ye,he={})=>H({type:"night-input",kind:ee,turnKey:ye,payload:he}),[H]),Q=T.useCallback(()=>{_.current=0,U(ee=>ee+1)},[]),te=T.useCallback(()=>v(null),[]);return{state:f,status:g,lastError:y,dismissError:te,pendingCount:b,offset:S,command:Z,buzz:K,setTeam:V,submit:I,retry:Q}}function Vj(t,a){if(!t)return 0;const s=t.timer;return!s.running||t.paused||!s.deadline?Math.max(0,s.remainingSeconds):Math.max(0,(s.deadline-(Date.now()+a))/1e3)}function Lj(t,a){const[,s]=T.useState(0),r=!!t?.timer.running&&!t?.paused;return T.useEffect(()=>{if(!r)return;const l=window.setInterval(()=>s(u=>u+1),200);return()=>window.clearInterval(l)},[r]),{seconds:Vj(t,a),running:r}}
window.__FGN_WHEEL_SPIN_SOUND_URL__="data:audio/mpeg;base64,SUQzBAAAAAABeFRFTkMAAAAZAAADWk9PTSBIYW5keSBSZWNvcmRlciBING4AVERSQwAAAAwAAAMyMDE1LTEyLTE2AFRTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQBUWFhYAAAAGwAAA3RpbWVfcmVmZXJlbmNlADI3Nzk2NjYzODkAVFhYWAAAAEYAAANjb2RpbmdfaGlzdG9yeQBBPVBDTSxGPTk2MDAwLFc9MjQsTT1zdGVyZW8sVD1aT09NIEhhbmR5IFJlY29yZGVyIEg0bgBUREVOAAAAHQAAAzIwMjYtMTItMTdUMDg6MDI6MzMuMDAwMDAwWgAAAAAAAAAAAAAA//uQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAFrAAJSSAADBggLDhASFRcaHB8iJCcqLC8xNDY4Oz5AQ0ZIS01QUlVXWlxfYWRnaWxvcXR2eHt9gIOFiIuNkJKVl5qcn6GkpqmsrrG0tri7vcDCxcjKzdDS1dfa3N7h5Obp6+7x8/b4+/0AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAWrAAAAAAACUkilSdjSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//uQxAAAFSltHrTEgAM1MOl/NPAACAAAjqyoCAHCY5P3ve9/mbwhlznOc4Zc0aMnR7PVCAUCgUEiBvf7XRk6NAgQICAUAgGCQnRkYrFZOjRo0CCEPUFEArFZOjRtro0YoFAoFAoFCBi1GIf/zRggCAYFAoFBIxaBjPUECBAKydGjbnP+GfznOc4QhDP6gjRtznOc5oECBAghlzQIIQz+5oGDgnD+sHwfBAEAxEgIOlwQDGDhzwfB9/rBAEAQBBWZ6iNyZiYhVa2/SUSGwWgebyEDm23A49Z0001Qx3KVg1uGQEAGmSeiAFRqINQWIeJwkwIKSVRmYwF5LYqdKKNdjjsbBsy2JKO1zTTE22fRt2VKnisEGJM51ZHFS1lgMjI2YgI+BP96pWWDZuiwNV8Sr9QPKRdwc5g0gR93rCv7b0WxGQ1QoKqN9E3uPqbM8TG8TQ6TelawLwDnQ9CyFqvDYhjgXBWani13EvBzT19Nakt9V1Dpu8a9rxMPIjzUPh8CM////8QAAMcEAAGFiHqqqZiZmZd4/9ulrkbUoCSZvjgw//uSxAqAGNFvb/m8ABrRO6aTspABpxU+rwgA0U1pMKL3IdUGER01k81ouSwWIpmKxvIu8UGnOmArUjrJlvNybm8TZsrt94KSQwIhhba65TewXSuHI6eOYz9etGLbVt0sWoY1GKud2HcL1fCvjjLd0NDep39hOVWllNW9W/Hmsuaq4x3VX56Yuazq1stx3CGv/WP/h3lLIHCjsazl24Znq8zhveOP/zeP/////r/hESjczjVpKexcwxzxp6COyym7S2atKLCwsGW1sEC66eUHtZdulbm2Nk05LmUR537Nq675mySmSJyhJ/ZPaByiEgiSAtSdMIZFCBskFCgkLEBKbCxOVG2yFAuyRis0ubFxLG4Rng+2JWm2SQiIHtVaarl6NLTinLP6kw1HKOrJGnLIoOZ1JTjTCO6KLSLbHtz2cytJQ6FyAsBkMy9vkl6nFVnI27Yes2t2f/9+qr1vj8r+FxnqX90si7r//nf6D7Kfz+X3G2iziPz0OTzT9QGIRREAAAAAPQsMoSEgCwjEy08NpUM2kNO+kcfSKQmMRRRVYdMtOv/7ksQTgBi55zfVpgALRLGrvzTwAsTA0zHFixIcxbQGiAhoVnEM/l6WjChmX2j8yBogj4djzAWBcOknawwhPjAmISGkgRXTVQTfFUc2cLFUXddnmKUtAucYtDS1rzhw03SPqbW70dYmb62ltA1Vi3QxUcaX1mJZtXp+k36BbV2zFaUzIso3vP3gei7VlG/vfa23Wcr25e/7k1g7/68cW/PTfba5nfu9PfFC/kzr24Mgz8P3AIhl2dkdUZ1VDkbSaDRZLRFpkHD5CBSKpZNaWMOFMOLUg2BKowYMhAtNRxwcoE2HWLOhxyJhuIWrSSEpCHkNVxwL7WgKvy3EPZYBkwIM0R7RUraNQwlivbXjgcFFirNLRigN8sdgiRYr2ZS7ewt3zfcsG0RWVTmKxYMjNuPEu73u+7ptvjYljvz/c7XowrLdBmQymt734Vd26ccKKvfYGSIhbHbbLiz1ifM80K/+L3xTOM1xnSreRNskT4pEj3vTqbSti1trEBrQc//93/xVy/XYEhmZiIVWdVNEbEaaZSSclKUPCPZbF6m6FSVddqr/+5LEDoAYFZdT+aYAA0ezKn808ADm7DwZr7UC/TAFqjNOFKMGJmXrmXUMlXPrQ+hsiDZHwNywVj2fHI4O2z8uEsd5pAPClS6htOJTBPRajebjqgZCgH1D5qzMR4/HA7jD6iN6j+Ws263U9K0x8/Mw3b6FibTOR1Mv6bTJEKrs16ZtSTuLflfTnKespzx5vpqWheRpsOTkku8hQoZ36UqbrF7I3mlrCdGa6lgihduj5/Z8M17P9EUsUABFXUVEq7saKmUk221EokToOEanhGZ9bdpMVcqXYQEGjzaiMS2wgLiMW6GOPUMs3jhIYqC5oabp1JYcZNT5aDGWFBEVDGWAzzEZbVXl2X1jcXBLl4fu4CkqcrYxxG2y06jsMSyeVTzzO3bCtTqyHuay4ljXtJViULI3vrOdHmJrUar0hbpSsODHzqfe8PNKp8+fxIstH8zdi96/GfHzKybtq1IkSW0C+aLUSJiErnrDfd9av4EDWpsW089q0m1uvi21Bkq7rBoq/9Oh3d+ci6DZuiEt3qmuiXd3Zq1G42yUCiiljpNb41bk//uSxAuAGHlvYfmXgAMdsqr/MPAAOBKgpwqAoYXIT2JgnSRoYe18NWWBIoWPqPCud8dUIe5ruyVNtSs5iHFJteZFyvSKhXnqnPFtFP3PrDoss+0ItGVrNBgpSz17Af5qxp9vhmSr3LtsRVM0aP9Qcf5k1O5qRkXlht9t1iRoVWL/fz/iyMX0LdMbOp1oyEcqIUaJqM9gzT51mL/r48X9XpVD7R8aZ8ap9bxe2nvxaBHIAAu0c8KMuvdFOgn6BJ/X/7wE6eqqXh4iFNdc3JbJJJbRsuDdaRAdCREEYWyhu7Sxgo0B/UO6tsC4plVD8N07F3MLFDXGFSrheKljL8hOJD/c9tq6Z4SNfQUmrIzlhahzwm1uSkN7dTQ4WczTXhQ4Wt6tO5Oc0SsD4Zr2hOMsLF5cxosGWJGlY5nGebF63b6RL0gQq08Zqi+2Ib6FtPye23+oUz10sSwo0Zqs5UmjvbZw+mxLdkdtlH0aldQocNW97lTbcW6LFmeyT7hRIb53qv1DEU3//2231W1rf7bbZK41EkQACAQAes3pceQnGHIlyP/7ksQMABjBa125l4ATJjZpMzbAAEArto/wwwa2PBS5aDWHdbSSFGwlugnYkDyHu6IEqVUri4nwaVSNjCAFqeW4rNdXxHiGKDLO3wDthYi97mCnzSckRCU7Mo5Hesvod4UDUCJGePNbeR41Vz//8emdv7RNXu2sq84qJJ2WN43jHzBms8mfqO1HCHZ2rDqLqkmppcU68TZfmvMls1r9vc+IsP9z4xXev/+9TqgdxrRGhd8WOkv/0fQCwTMxjYBAXyXnrgTZbbXU20qr66hbgyih4DlcyaeJRRBA1iMTLtOM0d3HrpF1Q2Gp4JvpAbvls8XLkpYKhXTFJCOFhmPLS4yJ6S7yqpXhOYmSwuopcXrzXEVvJtXGFEZuasnBpWjTx+xNYbXrzccTSFbkJflTqM/LxNaLr3NLEx4UqI7WZtrzTU87WYdlcN4My+3+/3LDdoZfdiYnH7LubcdeQ06HF3O93HoltrvXradx4mpmKis0jxhdaHpmc/6MzMzPzVyRcaM9ZuQRdCfyyZ1inoUiGHZEREVVNEORxqIshkMkbHog77b/+5LECoAYoZFh+ZYAEwS2KXcwwACeWaE1QdGpSaVLWYEib3W45WPU8LpJ0XBSJYchkF+Hq1MZm7YGj8zfTFk9s0hiUzRD9nyQ7p84v9Qs6zBYEsR33ztkpnyyr1PtrdOfMBALAjk8/zNrq0q58Fon/3Yjs/A4TDwt2cetO8dM1q/N/+OlWprzasRHHCedmY6HhdEERUxtaWVrVtzZ/u6ZnfnOJAkHhPfu500p05Zg5WtVWtLpaUV//5A+XD4Y/4dErTxGIiR9//9XGk3JG02CQUUxPUsMI5MLmtxRRd5lXNYYgpnL08LSgypSeJ4inY6NGBfhKSZasaPqjXaVPkS9RGXnp4jNSVR+JD5aZ2aNjmEgkE9Rkn1FE666S6m+rLPFrIYSb93/51/nJZipu87sXicjm3TzKG9SOlY5f1lFYmzAw+7lT9VKastPZSkV5x6+/sr2o7yXFx/LcNqu2j7JjgjtFTZ6dzZzYVtaKdtsz19+2prTNptmrp5zPMHXKmN32aCQhoWqZG0kvtcjctcSiLIaDRCV2iLdpAn6y4fCA0ce//uSxA2AFuGNYbmHgBNwQem3NvAAxeTCkgp5nHF1Oo5D+T6uj1nhRWumT/i1cstUXfS52nVEesjxmYW1wfObXiaJOkc1ibvPnV7fEfByOEZWYzqXFt619UpeG2syMcEPUGK5zuuIF/reKfH8JrotTUWnFRw9VxnOKY9ax6Tb1/rWYCgUbDGmtKzs7Bv2xvX+s6/+KRP9f71//vwV21PVS5KBWMYNBYI/////EAJijSGOAH33//kqblpDAIAAIKFre+Jb9obC55jzEGepqoOroflXaJrSkVIEHIui7nkhCfR6mQ/umV9RJOLCXmIjXkSVwWI1mZpZW9IWYFlSKKOolP2SOiSGtlZoXib+G99FmiaxDZT+fSwPjfznG/8b/e2UuTpdIEuST/+KPTCfQM79bWa3CpfjmfwUNgZRJaIs4VbS1df6vbdJd/5x0VbsFnFafVbmJRRr/4tnVI9o1bbr9fOY0SlMazrW7T/W84NGaFutsfEXWYMGDXH////1iPv/5/xv/7/3/////32iFBAIZnZVZkVVVLZo5E2GzIh8vkUT/P/7ksQKgBjRl135p4ATAyzsfzTwApqXgg0kmgMZ6tdMEerp7pMNli6SDUpSwj+XigcltkbEobz0kyPS5QD+dK18uIiufHDCZ3ilfqtombHLLBqVvP9DR2bXmeBdvgbzZaN9ppm2KSSRIs0WLePu8eItl8QhOHQ4Vrqu3F7eJ9Yz4Ldq1Ka9KKCCzurvt7xPdoxXES29Y+2as8qfVer+t/Eb/LqLJnd4G9W19u6trnrGfXGsZ1Rzc3+2Nnjoe5RM37/////+/vIRdnhldnZ3VUtzcSABSLTG8fSj/49yvCgN22MP0qokmWwexEdUb2TA+QLaNPkQkvbKHKpxcQBgvY+QjKiFvLsO9gPeOsriy5gVgux6ENMht0oqpA7TsQtlUT43RjLKEnNd7PrGYfc8ZjwzuTZfVcuTl+N/O7f///UsSLCbYKGpj/H/k+v//a/8UNQbypU0ZO+IiVTeV9jH9W2Nn////747lQxncsqQtywJsuVCroTFu2I0LRuHXVKPBsVC6K1p6YeqAAhoZmVnVWRUu12sqSSTbF8uKkeVPk8lmyP/+5LEDQAZcZNJ+bYAAxOwLHc08AJK1QKAyQBCom1dtE02Du8wYEiwHY/iUcD2KiWtI4pEEzWForAoaFAc1gQCQbiOqYSBMYEovFASkY7NlaxULg5PFlPBGbntDAwZXBIRA+Lp6fUaYddPH2KZTb4cGZstXuUarjRgSUOCjcL0DBS3mKVzYEzpm8249HOYex6oee+lXee+vu3XrHF7yy/MUijncz2rvfvU73Vlnn4axV6tbtRx/jj9pYieGTnU5P9Mr1u/V1aklt//v7dZNbGmiQCkkhslZGq1kofTq6oLSqpo0xJ+IIMAHbA/bXiCP5TMIJDlOQ/1MhatVxCTeLeeaPOtIqbT/zzvyCWWzQCAKJOI9YP5zfKSZLqhRuTm/yrl2XF0wp2tdYt7lzJWca+Qcy2Hw063MTb///ir+OpznQshCgUGLQoL2LIrld/8f4/OPfeU0wMETDAnFenVMjrQtmXWExPv8/5Wb2VBL2fEf6v6bgaj7VyZbK7rCgxfB1Cg68GCxP9X3+FTPRUEbbbba2JqOSSStNSWQJGpUnH5D4J1//uSxAsAGPWRS7mXgALesCy/MsAC9YFSvd94Hddt1Hoja+X6UKFG92hGLmAnUMsxKtwfKB0+2xJyft6zD2rlw9cHV4SqgPY0WK22YdMrA+pAoxuDxqaoMJq+bv5oU24FsanxuC5xK273UtY2ZYyrUEX0kp3z15azzyQ2VTMzC1xcY+N8kcCqec4WYMCWGYSbeLNHkesHbCX2LqZuUzfGR0BV1fvYE8s0/hwYNGyN5/TWs1mxCzjUbXilD5g6gJS1V/o/mv/fWZDDsrNCqyqyra7G0kQyIiLyTomxZKONwMLBpnlzEN3xgTCZbdg14egVIq5Xo8hmPRqhkcJjopusDkvMyuFyGerC3AtynHiUch8FSDSSV6LlETFGg8FQKgfXIB1i7/7qUo5SV6/TtfEIe16tdWxfTscpvp4G048IY6kcmTPbLU/m/Vzbt/a0loSDsmkcmJEOOms5admZ7draLsZff5/9f/pRmEW4eQVskL7x8iZ12qoe3//o38m751UAwFEgHBAxmKAUjQMwUhKiy6YZypIa1OQLIJbKI2qTLWcek//7ksQRgNWd3zyd1YAKjinoOcMyOcs5I6XW82cQ0GY9GtGp62JGx5RSHNNXI3Z2JlaTVdRh086Fq4f9zPKNTMcRFxdtYqttRRak5tG5udVJpJJsEoHRcbJrWkWnLcrSqzbVRti1ti+KyUGQSxuJxUqxtI8jyHk14n4+Hfe72ta3ma9x675r/nvtxsdZx/8/3EPqfbW5yh78z/szKFNaGgUIiGBCB4YJhgEU1ht2W9h6Vvq7UM6hE5jf1clkh+XNcLVM5VosaTQtcUjuV6m/D4+W8ZjKshVQQc+s7Z/3zvblABAnayZUXbEDz9uX2NfWVXlhDEspONxySDIsL3opl3z9DeL7RYhPykrPw4IhXHc4ccMPTvOY3Ksr7RZKHHPZLcetnQP3PDgVrffBPAfOI7r44+BN/vt5/v4jP87lj5KmXzyKAoJJJB+AdmBAoGCxDAGhcBBuA6CTUdWA2+d+Py+X36RojbKPGmmCTdpJG5k3kTcW1FY7b5ZdoWKjGdJUo9FUeUlGFsw24yy784FcSfbO5T6utdq+eC5kiIoCpMEWKXj/+5LEL4AVca06lcSAArUzK/cwwAIohME0nJxwq0QuXJVNOkKMUmAGExCKaIoIpqsyldER9iaJtVmCSIVSzx2V+/KNXFONS2Ob8/rf63fGP2WbW+KrOGaKH27Fx6J6IlHpUAe623W2yWyWutRlsSopLonD5NTg0VOqlf2WBwnhljiQBB0H1KY8BIQzDjQayuoJLYZHacuRQV6ChUPS8hNLnWmT+q/U5Xe5xPZhpi0Ji9dVf/QhAEQtwO3z5dtMzLlInD8zV1M1e0pezT2T+cvnL25ynGb8iWfr+7d+b/mXi3KfP7k0cbfMDBy8zlJ7vmZnZmdmUOtfctvf9azTjwnvze8r7+wscf3////5Dg+iIw3Jzau6madn++tbhAScYKSOD8vSgj27IIpco9EHtpnVTUUQdZugf0XGKTBrjkidCBCty0IGEJxzRCMiIpBRFyPIuSBwmiLFUiyCQ7DyyELpOkqRpaOG6aRaOj0UifFklsiRbPmR0uqYzKqL0DEcJBTI2MlKSZabopu61OiomiZNZw6OT1ev9eWyOP1GKTl5ZdRR//uSxEmAFhlfYfmYAALHMip/NPAAQUly6jUp283y0VSualJKZEWNjJ0jE1UKuZ/+W/iUAB4dmdWWXSFT+aVxJlJXMfEcK5l4jSXm6O2nU/77w9DzqRifdS0bqiep6KexnCMFuM0oD+P5vjj1EqbC8rTMomBbZlTVDm9FKtycCWMK4Xo9WXK4TxekMkZYsCZj23XUEJkfv4VsPIFJdbXfp9z97F8KaP9X3nMm808P63jH3jWs2rJrX3uuM7e3rmuMf/334senxr3xr5xf5tv4vvePiHZ/Vy1aBjW959d33ff+6amgShAXdoZ3ZmVlRJK3EkgES0ClnCsnlNOsBWqsItZsUqUubd228UBeQbhbVgSC5ZDtNEV89H6QC9VCSVSGHrc/1KpoTMyrTUpou9MG57RW6I3q1uV+KsbPZj3LRh3RTYbtXpO7OSqMT9s6mYoT6DrOv//l+hFHjxTqvFre1s+D////yDmYlKR4jqGo3JKQpa4zr+LXXx///G10fdD3jI/gNxfEop4TxcPWnoBCSFHv/zP/cABMzLyiohmRHVJHJP/7ksRegBYVXWf5h4ATTDMpfzbwAHInNcLunSeYsk9DOIPuCQAUjgEvcpa11eaaiPiNqnLyrkKcTJUTs4SvQ1dxdvV03H3NGaGayJhaZUQhJpOC0i3ssCZCTyNFPKxFMzadU0ZmYmgv0DcCA+w/qtos57RY8veKpaY39cxle2ud8wmWM3YnUzi4xILZLNRvzDjOV4VrssvXNG+3vXqBU4kc/Fm1vCvmkcocWfTj7wMwKrpdx5MNlYqucHPdtTVj7+NZ2+gev2yMT+rIwOLJHtBtDxJfWoI0//T//NUTOKd4dYhndmbeyVMNFJNsnR8nF6UedEbawgwehs7kiRnS3YYmfQx2Q5UkT8/DdQSKQ49VCdCGQ1BMMJd5RzSs0b4T/B7LU6tcTlO45tGhbMuXzFHbjwgU3id7iHPB1JrXeQ47Pv6ldMTdHgf//9V2q8QyZjhPKb8K9NNzH////k6G1Vx7x/utMM71mfSyRcQ8Y9v//8fzP38dk1d/O8Z6UeantX5riCxCQHQZnukE/7e12SRyOySRttuSQoyeNvbRXQtF8lP/+5LEYwAVwW91+ZeQEyiyqzc08AJwqHFgpeFCkvIzguC2qkX2JRuGzjiL6pm10eKtXydGsvFihm83vlQc9DNJsb6LUq6Y1hsjN0SlFAcCGIxbYlBKxLn5X4Dco1Yh7jnb6zaolejn0WfUk8fGnzlDbIdbYzBpArlIR81gZzHszQpvrcTW3sHCeYWyz6X4MNwy+iOMW0fcRTRatcZ56WbZj9ZPV7LLHe3rBP1ycKx4Tt61q6bSxqKuX2N4d+M/1Braut7tMDX0KiIpmHdlZ1ZWVbY24y0GTGSfPkbejQcpY8adoRctC+b/RFr0bhmE7bFhwVCH0evVcV6qQhXM2V24ZjMy401PGRrcHv3Chq+OzzY0roK5r/v61mPPXdcx72ffc26f3Vh+OD/LP8WtmuP/nGvfOoTI50u4eBnWK1ri0LdNa+vjWvCiXUCsiR7v2TsMGsJ9G+Ymt/6+8fH9P80js9omKs5oKiI8ZIm8wSSgaIrO/////s6Ux///LY63J2v1lmxcBfxrusWB97bJcOmKhMwdZ09sJLcsbLlIOsxdywoJ//uSxG0AFfF9afmHgBN7vWjzMvAAkNNkQxWTVYjkRqdSr065nFXNzK4QFCqWJ8iWJD6SzYkc40zUrW2Er7yajuF6V87jHxvxNOTMrtMO6TbhyRorx5U/Gh/aHPJaRFMTdrWIkll3FeMKHv6qxkewKIp9Hnfx/EItsfUvSPN9XWNZP9Xu1PHiz2Uri/hp1U296ajSsy1j7n962rAtfV5N/qOCt2lVDi3WngxYF7fM2vnGIWbwM/63b/////4e6/x/ir3UX/I0tj6jVRIGZnZoeFZlVdrbLHEq1W08/I56UL9uLZ16x7cpg5ubz2X/vIhwT7CUBKNPHbInFdHSbeqYkeqcf3VqtjSsZdFcwti01OR4t99qhzRLuNNCiucSfFoE+mS0c6HjPC1mBSN9UxqbcSkGFBgsCH++rWjYxin/xrW/B+XqqcVCt0gz6q11zXF/vO/S+M7n0xMrvb9WMTC3Icy6xeuvb49P/77+tf////vquUVlYqxb3ltmWAIhuXmYzuqKztd5HJSmk0oAvHGg0RvcNdOBjFQqMLi9F0MGZhILi//7ksRsABYtmWv5h4ATz70pvzjwAATEAeGgyHBUt2DgyNBOo4mVLByqxxjnrtEJkvDxYUkhJEmzCeFyNY2kgVXT7gX9DizXdT1hpNpXQwXI4S4JxPl8Z1DWidQou0LEmtWiuCRWW6C1mS1sydVByqRnlzHntFhT70xNx8FEa0KDWzdfDtZg7tm8eQ9dMT9TG7OuWWFGVrIc0fwdxLS0KJ1i9r01HzRwdYLcJ6UhfoMGFizDaLWDFtLXGLeXWNf/Hi7meajXiY9taraCrYv3mtP84+f81////+fTf///ntX9R7oVAH++3ussltkjtVZbMiKQ3SMn0pPdMAVf0CB3cbmuIFA1pw056QTC0yhyGn0yFQpkSWcjaljxTItD9tbJttkXqXUGOplKpoDNAmMpYb2NPKBQGhJa9IMCWeFaO8ywH4sM7O4T53uC1woCkjP5XD3vO8YIkzxuXanesh5uqa+Pdq8dWPJo8DSHq9nnv8Z1Wj7X95/bePrFGSJ0MZNzKdzOhxl94es0z9///NdWzCzjGYev6M5kRNPzwN/h4AH1nTf/+5LEX4AXTYVduaeAGvytKv828ABzNXMPFtkpLAIAbhOF+Th/kYdxI4BA66F0kAGhqAAIwIDrN0c1nQO4Pw6zLQtaC1GQGEaBoEuhHEfqKYoR6ptNKuYlSEJ1ibCxF1ZDBtVueq77gXbVCkDmXbMpmyA+o9istIWfuFLNi/RP+vr6/+K/MbS+fzmuol1Nn1/3Cpv//2h17w5T9jKVQH6hLYfpcYUbP//X41vr///O+oWNYivstzCmnLENqYabvrEtEVSsDhqT1nC0OiYn/u6FAAmpt2t2d1VV1vu+kZSUsEwtOlb3uhHS2DgcEAmCS74QBkjxYAGDAS36tjU3kA1gKp9Ix6XxrQonuFyij1c2A5lAybTj6sqFrJzxX0BSOanZ6JNn0iVVHYERHcU5itVxd3ur1QsSss/yywrYfMesOoHzlnnkev1e/3je40fKdVbf7Xk3V5a98aiRKvNXrmtaYzlhn1j2vi29Y809PNmPHkZIE14nzfFvbWN++5IunkNqjbzjd808KHZ5WaJLR4NgC/prAAzNypqJuZd52+2icJRF//uSxGkAGGGNTfnHgANqLur/NPAARH21kjJYkYbbDgULLJLGWksURiIEWzFJC3FCh6DXQ5INAYocgdM6oKZXnoeTiXyIh6eVyOgolJIpPk0RaFoQkz8jLmExFudImWcl6aYhDBVj0Q2E3y4xq0tFpEny4MBoHsEgVD7NH3fJ731/rSFMjWHAQkhZRoofkGLJh9Balcc2P8X03eojgdEFk0wH5FNNMkLTpblFGsxa7JGl1X///eOlhY2l+jFYcCPThkI40HA5FQrasr3dsSq2L6MRaFSX3Gp/ckh8UPLIwanVBN321utkkskktjbbcjE0WwPOfkItQKh8oEJOgUuNiuEJ4eAJ6iwdMJ7AaGMASpf2KCTgXVThkww0RkQkINdcm6cbIfhPldHjm2wp+EoBXxAS2pg+FAuoCkXaeWWpndI5AMM6vyoWTFL3VihbWxkY2+rNK9dPEuxs7PAfVYcwINpJ8PJH871y887I4Ybdyw72tLZxncEk5w3B58SFRNEY48SFqLjL1lfbtaNjWuxRKMmoEGrVPV3SDEq+jOSZQ5Sqdv/7ksRggBn9i1O5p4AbVbJr/zLwAuhT1zuDnxbRn0PFNRXy0qZQzw7szMqsaaSNxJAohJBNRfEMsqh6EhLcDoa7mGCEQuyzgsokY2VBZnaOKAHgHQGC8PhrFGPYxDrMtyUp0xCNDcpVRML92uHEIwVaIJee5uk1Sxfj6dqRnRLPeHCQhsVikuYRf9qeLZ9T1q8gs5x4yyPF9EQuwYt//h/jUCJekrPqNmE27h3Vn//g+8LakUDJSI4MarUchHCxIaiV0nbnSfz5Xbr/X/y5q4RM+u/8UiZ3fnKrXFnhvIbexML9ZfWd67FPmtaxdZiho7//lGizF7wZ+lVEf/b26S22SSW2uSSSQ+kCA4ShroVyDvY8po1RmbQWanIpqUUlVCGOwmOD8woAyYngYBBg6MYjeNFRJEo0BBECSFjxZdIcPa25DF0HWlgZFYIyixACazpFWTCEJZmFly03TKPc0ZJRkCwbSl6L8jKyFBVVlqOM8xWHDwjAaIpFqaCjWomwSPRdyoMRHVMMgMSHQYbRnZ0xlpVV0iqAsZE90pc36wTT1KH/+5LEVAAoXZlHucyAE2szK7808AKUtXbhAi2FB4lX1NOtH00slUncdN7WbO8kS2sOoSoW4ciqOC4y0Wjr8QdUHXetJfbws/WicqAKyXwuRnDXXDYw68Xum8mq98iINOyDWDUDUXPdkSSUKZ3D8TL+r2Z85zlQDJ1VnFT6ksAQPDkod6XNYb1wb7X39dFmsRh6BIDfRkLNXbtRaftxiBYVejUOi9GmsOs9TrV1p/v+KAIQ7szO7Kxoh1xtNFoNCIk1nEnkeUaOB0ESLmHBDwAv3HEVLSpH8bV3nICuAwpxVqJDE+nCmig3HcdYSrFBjIlDDuqpbQ2Y8kY1MLmo3cdkeGCdg+YqG6q/gO9MjPHerLHeNOrfi7XCmUEu75vPEuz2xvPg6tm8+s53GIIXBUFjgTXgIZXtz3KlhavmXfrakOJvQdYZ5DzjT6jEwG4PwXMhaeQ40tMMCvh5cbvd1fUm7/3pTfQsligiR6RI8DU97/DbHXr4jbfbxBgzYjf/9LgGfdq+oNqPRGdg2gDE46CgBwIOpiQGYcBsqUCgZ6WWwbIn//uSxAuAU+HzQX3UAAqxO+dR1Ir4nid93rkC35yg7CgvUjXHMRKXWMyxQtrFberaZiZSTpgWGyIppXQ2uOa7iG3qePh5rf6ZuefqJhmqThZmGzTjNWOQSg1FiQaiqyaNNmGH3HPf9wDoMOPFRUVr3iRUVDkVQ5mX61qe/rnqW+Ta+/5qv6hg6Fg+O//qJqeYnX/bKD5uP28Y6D76cQlAmiAcECKMgovUmANlMPQG0nKejk2+kgn4zCq2EvsSrdWnzr43eY57lFJlO7FRhC2wlS5P0j2rqQhGdI49L2xFTEbdL/JXbdYlc9XrzalP/YLoyAiDCpPJAusGCYkKmyjJOUDBBYBwLbQowTKCcYME6xJREgI9tUsSLtElOXFamIxQSECZO0QKwQJxI+gt8Nbj4xzpVCbTo6dLtRbfql3ttrrZk/UjjpsmL3vqC4EAADjI8ODS5KhiXL/OzH3Mo7O5h5IBgCW9UtpF0ST1j+yr7TF9d69MKSwcIct1aOkKiyiFHHSHuS1rbtddarAfLrw1v1qdFjzyVa7MGd2ZWl2TmKtHvv/7ksQsABWhYTcVtgAK7K/q9zOAA7BMX4JQlPvLkZWEomrLratPHK05OXHkqxXscC4lE46Mnq1k+OrcdQP4sPrYdKr17LPWd6L77WsX4uf5M5jjWX+vZFzb7PZY+j9wg7+zHzbxmHP1+Iogf/zW3yROpRuNMhkNkHR5EUeQuXkDEgjAyD1YhZEahLqoD43ktReLsQAyhpDdnxcYbmkbAkWq0ELgTKCY3upc+/A0Vpb7T1SO5RZyqfpblFdof53LCUWPhyel9SWvFP5WuUzuRSQSvLK3Xv75NZZ1K2Eos9uxex3uc5hYt28v5/63ll9upYsc/8+543LHMJRjlYw7zf7x/Hn455/lzt+pyWXbcswxw3h3+83+vwu0uOWv7rW9//z9OkZT1TM5iImZh3d2Zv/do422xICf/pHtmR33xE1SrEVIlGkKuBFVK9MRCcWRbgpUAPUpi4nQPWdiFHu9yWTow0ebpXMKrfKdvP5zVyHjgPscR0LmKiU8aRy1XMyrpiErXqbhx19CXKFX6u/rmErWo0T8Nf+3xb//P/Vz5MqVwor/+5LEPgAWOWVt+ZeAGr6y6b80wAAb2zqu96heD//r3/V6mVZ1KVqRSPOVOqGVxrXVfjMa3/////NJxQ5tlcX2I7zWKeBvMHSDyWgALuYd2d2dlVbrdrdJJJbiPPJxfV0fpUqcpICMMDgYu8sI1GJvC57gyYG48n6UCxbaDkjhUSjZYMSWV1jhaLzhWOSebq0JCKKw/Uk5p9Nxm/RlspxMsMVs99FcV1DMJdd5qnu22YMpV/Yo6sq6qus1XnTlexM5PumEaaY3oKVayGY661zSxqNe5S39W32mVHnjFd++dX6W223r0zSaOwtLPpT53M+Zvd9a3m7ftra7aiM5eHiHeGZ3VfbZI20WlECjWY37omKygOGjQ2up/JE/jwtjacHKZEpUQoD7YSUtBxq98hbUkULHCcB5qZTGYeDSrbofHoLgknjG0YZs2T0eaF1dEu2KBXucPND9fQK/WL/xU/GJQXBQQ7MT6DDVuNf/9VsbnEzHviu8wGtxgSVXf//+Pl1bLrGGBWODGo37dCg1w2sqdhPq19v/uF+5qx59Q9+G/pEp//uQxFOAFhlta/mHgBtNuufzNPAAHhsVYMX4hVJWbKUkkckKSIuqcVBVCYSZpqiCQJ+hSULlrpjccf5H9XLUH/aSnHecOoVIhqJaqH6xI10kHdlCeSDbzAJqqHOFRlqvwH0arOnWGmoa71tfY2xnlcYqpbpmxnmwysjREb5nmsZ3PHgWlxZ5OzxKOo9IDWyxFRZ/IzW8ttxYLnK8zWk8Z5hvkZnu/qkU4WXU/tJa2JFVjxpqX1mHM4wYfvBl3f6+sWq1Qvfe4cW17feoXzmHH3DvSJmP/84t33r/rGe9+Kf7v/////qcwXkzagkvy2Tao5VVNDmXl3Z3Z3ZllzbSTYaLZHmLJTjiLecTsEJZcpH1NdJkUQa8oC+zjP7EVreatTuanCOaYlHqYI4nnSpN3yZQafVRylM+UOsZ3FUt2eZdKA5+oI+74h11NiCzwbYxmC+g4xvUG2c6u8nZN/4t94v6apf1s/fZdJ9zY59//GdZ8tqx9/cfHxRXxokaisVyGQzIU/e4tWlcPn0+qfXxn6///MtPsygdys8V/Ho8iYgQ//uSxFcAFhF9a/mXgBOyNip3NYACSrqiRtrdbY4nI425Ik25HCdrdE7F8i89HihhRKmZgxg6JJRBEUU1fYuErCFgjnqUMAaqnW9cYdlsUrvQZEWgxuWSCx9JKpDWa9VbjEH3ruhNQNVuTv2aWKSOXQ69PYtRXaGMS/7+rtytQ503KCQOXA0/KZqhiFJOzdSM2Ldixdu2rlvGh5Km60rk9/ePMa2VrvL1a/Ypt0z1KmgGpWh6ehoDJir/RudlVfWWFlB6UWH/ldy7KaPKTJwsRst3l0BU+D+tq+sVhp+WnTMRhedq5+Furj9nO9z7tmXWbuFqLSqpZmreXbn/d5////9r/+gkXXXaWuOSNxuIsFkxIrx0np5WT4feZ/ICiDuwPTRzNd7uFMeBfNi01Ky4ks1OpEYl1pqc2OpOo2HiPhsXVMmpk049iRPl8kFmDHWUhSVWPcusPM+UVukkkmz7Iaq00mLj++h33ySH8dglhLiYEoU07I1ajZt/qQy0YQvl8TwuiYhzg4AuIp0LK33fUghQQt/gsA3RKhODxMJ5dJx43P/7ksRPABUpl2O5hoAT4EHpvzbwAKBfnf////2xRojkCEbuozKiFZ3NnNbiWAAA5DygV7w8khQ+O+ZSFGBmpgg0ZELhYLBxoVRJJg2BDVXDEQx8LGMGUGmfoMk5mAyiwqc/VMhZumgRlVi+E3O4/myItDPILM3q6DOZjO/w1LSKhPWyUkZ2i8IymYNG8xaOeIFla5OCvvzqjSvT2r979cZtX1tiqKNJXQTlEiL0YPzeXxYVq/7p/X9iQo9bOUFTPgYQ3kFn2/t5Thi/f/+64R1uLMT1SnYfp+xYDOkDpgQsSMSdVMXd4ldRqwryRaxMavErrd8a+cbhazC3iuIWI9sYtWA+////+rOX/x//b/+3r/////mLVurVAAZ2iWdHdmMkttylLQjHwKStYiy9GpOTMnlHALoxhibLmnyBkjaumuHZM4EqANdx7Ds/JEQGiCVm3pYhnG9QltzvlscMLDniGH68rpD2lbMYkIax5q0WGDh4d2ms/vVlZWm3fO2lDQkKGr2zoln5TZyrFqwB4PY/gTEeMtrIqdtdlvQgT0+v0v//+5LERIAXzYtP+aYAAt2srr808AK2V5U4PLmi/DCLxDLdDthYs6O8ZyutAvVLGqOu2f6c6lLy4rMHDxl9eBB3///f/SUQfeuBIozPMzc1E1Dw7v/9tIG22JIEsKIIc6JBEuZuGHh4C9dkFHwdDMIFaUj6Aia/zIWZUSK6PIfB5jifmUlXxfFOJgfqKN1SQTeUCQOVHshnHOLApAoVVY/dnNOqWud+Z5/Ftqbr1WIppjs284fb8K2VM1sTGfvzX/wf//+pXFEKlPOZfsRf4WNWgxbf4+P/1AxqhctTHOpT8P05t2xmLX536/////9PnEdZ9KmCpKt1cR9WlouYtnsanFkgeX3+RFpFRtqNIApNo2tTUkA3JA488DX4IAIxEWGB5OQOHwIJGOBQCN0JICBTGiMGgIAFJcAJRMQ1BbSEAVYrExGYEacGdCh6gbpKQtQcK+eQEs4LQ/i3skqhOkZhCz8N0kAtjcRpeN8QkupCkPboiUNQ3JCFJRWIoahNGLMVVE2UJfC3HQ3JpCW9vULE4TuJuF8ZIUGIfx+nUKUHETQ0//uSxFAAJeovN7m3gAOBMC2/NYADpsofRwcxbzRUrfR6hcDBfYPZFwm8PGqMhww3imdIYXJlaJ3apEiOpKiHLzJAWWaIwCe3ZDFEfL2uU8VhzHc6c1UhdIcAyScDzRXP0nMFslaJKrC4fqdmcmx5Rzf/+t3vlXn25tMW8vG+fbhNA1A////+tK2mdVt8xn3lbn2axf////PGvL41PXbfNHr60xFVVqamYmah3lm+2trESaUbH3VkTl5AOk/ZshYkGMIXEnxnSaZqiRYDAJMXYX+qFvi+CgyoEiS4qrFymgkenYMzjLdgNAigCuLMW3EGc1btyL3pHDC1LqtkMKbPDBj/TcP268DRRt78tgdw5XWSSbE5NmGd0125XftYkCV3IUwWpz5S7L7Q9Fv////U3WHdd/7VhYixHEtZPU/vJTqeiP71rP/7qVw/2Nxu/D8bn3fa3Mw9GqXVbL3SlMt3Z5///489k7kSDbuSykh+X9wpLGftKf2Ou7rlvOYt/9XWWNy0JxUkbba7ZtNOSxy3EtNyQHveCy5eNHydZSsEYpG4pP/7ksQOgBnx10m5lgADGrFtNzLwAiPQqs41A1VZJdSFF0wKqnGXl79lBdEYRjtEXVD8QHQpRM0YYLJJXmxkaIj9UWoj+o9qC+PzHN+liYbIJulXceJI/XWQj9g1ydsqMbOtqaNPLnztaVnizOWrsKHT44zuN05Ek7Sl6P71yWhkYPrsPLxOsMgdXwFu8WbemiWZejXH4+bX6Za9K86WhI51jFt4lnbNOeXONMcdb3TnUy0qcnpnpl7ZmZmZmZmZmZl6i1xVv/6t5//vttttLpo81WGzWQxOGDe2FkSLiKt0ZKoe2VqbSWDuM277O21JDWO1HURaOhYZRSzfc0swIR2WhLEenY8KWLDvG3eALOLmU6gRD3opUv4SkjM7e/cDTLmtpxWZhq5mV0K7Pvd5FQ8tAVhOy5oW+gsr3G3tM0jx3usaVDWq1Oh6rdsiv9oUHD6r17r/X/vr6Pp/dw+njA8R64bU9P/TUJy1ncCN7/WNY3j/aoV7O/VGX6GIY4UeRGfbDa9d/MI0V//////1qgDbLbbYnHGoUpIAQC5CKpPhnTP/+5LECYAYLblJuaYAAw4za/8y8AIja0jRGHwStSUMtb54YFhDZncGp4bFQzHg5NRzYHiMso2ikmLxVMy4VmztMmcuiN4G86LNSoS5av5aXvMXXWLc5245j+1R4wytbWvraXhhzbe5SmKGIIzgnFl7LWvsjy6x9JmbRNwnIiuL3HraBlmUn7XpniXn58efP84/qeArvnJO1I0VX7Ny5zC5M97D7Nq9s3dXqau13n2Hq1mf1qZmazPzkwxAM593TEv7fIXkRKquywzsqqh6ux1pstCNEXtknAvE4u36a0/MDOVATvsXeNma5nsEZWLJFNk0L0fXiD9XR4FuNByP2KxagRMQlOzxznWXBROapVS+x5nw4M8d6d6sckjePtttJqIh6P0dbduNmeBZgzf4pTqxyPxUFsLBDxquNYhapE3v4vEtV0xs6ffKgesuaFz0xb1zeHbGr7p/TWN9Yzf5urHC8CubzeuKYtT/0//pf7rf/Ga9Rngr7ofHpAVlYkNziz/////wf/g/I1h4hnmWZmRVtrTSYAAKSKHNYOc3j0JUCYcx//uSxA2AGJ1jXfmqABM5syl/MvAAMmDbIZAUYxIIjaSptBqvFXkosREgNMNAsPD2hDxMgxqCIEN0riMSHi4hCQWUKoaI4iiSI6B8G5Ci+Jsc8qDiFmm44xbSuw1SkLlHJK47GJQdYxohUZkmSdW3eZMa2OGJVHUgTRlX0bovUpIyLxeMSKjkmZFRWv5i39WQImieSMi8ovECNkTFvy7ofyeeO0cAsR9RwixqXWKRPLU6ikbgVpd0soOoR4set9CEDRcs7zDOzqf+qnzSLYtqkkLheuLC3+UNMYZYxY1JCcdHARCtFdlcT7FzTogBRE8HYTsmrbAMchBuqpoEfI9PouOLC7j63i56dWKGEdLjPCOU6mRUvkymF51FmbaR5s03GnXCgmjTS1dvVbXbDBq6cpqVhw8yMmvi8V7GnX9+JS0fNLYtXcseBDixncDESFuo/Zdt2Js01eAm322eHvO/Nr3o2QIlt3xAzCxuSsJxf3gRIL/esZlvjwUo5QGKI4QodrMcaBJ9SIqz/s//+5VkS7qpiZiXeHb7fXWxiN2APbuePP/7ksQKABiVd3X5p4AbFzFpvzTAAKrRE7vtFM6BRTTCcBZAADkIJU6mLWaMBTbCkL9Isk/OgOV6mGaxY2BgJAQkf6IaVG23VjezolTGoLGpXC0rn8MzJqY6jUDnLmWMtkKNBccuNu+eazlAsxcBxKk68Qn1oMFlpqPEo19PwpjIPcva7VR0esK23ucwv///+ljQMg9g1B4D0J0scWz3UKsBXQozZiNb//f8PX0hkGOnHB+W9ycJi/qtRyQlMzPvmDmDrG3oKABLzEzDuyoiJLbdbm3JdqJmrQ2nsCaKlRBLkPMqwWCJHoFuYjURAVvJfh2XRSWWRPUFho3Rjtd7Tg4EgnviQfoh8fXuSmXnKUkniEtRn8RNXozQpEly2qzsxucWUkgTz6aVcodPKjn45rSGjnL4r6vtabPJyo0qvLv7S0w/B6G7/NtH9E0bHwMhoUYoWXmq57IES2uXwInNfZPwPY4nYd+FKsVLGIUnfYrr2WnKHsLlHrvOwvc7O/0RsKvPlfUJ0//iVgV9CiRJHLrLbG5E0mSACAiSlawT1Xihbkv/+5LECwAYHYNZuZeAEy8z6Hc0wABYa8T9vdI6KFN7F3hVwLmhh0l43phFrR5pownx+CGoguyQhuEUckznGcoja90Y8RWGW4qtdmnXwcSvJH86gZJYiGKVQzvc7xi0SHajJhky2OlfHeIfmRm3WtdbprdKUowyKdSqZrULNB+c/2xu0Snmviet/ttbGNSq5kiQ4UZkg1zmtPt7nGon1//v//Xft6jftcfMOFqHJK9taSes6LtPN//oE5vlCglH+hAA20dsTbTiccZTSRKbgbGd0Svy8Dc2zrDwy19O9Exw2BKaz0seu+AOH5fJbScRCCqMRHLQZEsmEM0pqwhkhUDYzGLxs8fuKE/KVj5gcnggrEM9sgLUicwJV3CnEy3qyvQI67Hk06kTtGvWx0rDj7PKkpeHxFD582kgWsHVqLsxiKsSQ+rkD0yAM3TKTWa20oE1ilIk+s0ktOY0NBaObHa1lp55mnVo4uQ2jqPLpr1v1mFzdTmbeycbs2jmiEeZadAob+XE9u0XOt/9i10ldt2y2yWSSSKEsBkQp2r64OCZFKtp//uSxAsAFVmZX7mVgBOFN6l/NvAAk1HNbklFm3Bet6FOMCuQLk8sSHtpJNDTHabk4+o8wH3HeUHCGeaRBxxkgcwJhpkdZITOOlN1NQLDRrFR4MabW++p+GMrpUgik3On04iNiE1x8VU2ezhYXlaZqTriu+bqcvjlxxldWIIloE0nHWvOGqXfU/xc8dbJu///8RxTJhAAlE0fyeOzKjVRxv////8plDMHHHyIqWZqYl3ZXRbs3HGCSkkw0dk4aCUwLPHdCgstRoTZ2atZQjBQkWWCBtFwUASDj/CRBGpU0dBgukgkzlh/iAF9PYTISIlaKXzmakdlsQ9SG+OQgBzmEqi+otKuZ1OaHGChL5mZbQYD6DFjQ87fWVqnRrFBunaQXDFKybza2N+sySkkOVijNuMyVgVfVf/1xakPfTpnIdlxarWJtDTrEfuoclvy4s+Gf+u/+r42HE3R6XXypVKhMKkmX26RPbwJNe2afddUs+3NR98euMarVhi5/1q2omfBjYhHfnab0pez/hsASWuORqRtyNtoIpEJEpZ4V6cJ0cHxbv/7ksQLgBYtl1O5lgASyCvuPzLwAy4r5oZJaNfnIBo2bxQT1pwLxdSTorNUuVCWWrn4ybsPyk5fUGg4L0bNqHBsy0TA4MKk8c4IWo9s0v/tyx6jJA7nEFe6tb7/ZT70fYcLDMfRbHl+ts715vaPUSU2XpnC8Phnev02Kdcjr2T8zM7Mj4v8tr/MzOOxIpltnp+azkzbr7s9NMmZnJDxZV9xhZzcbcfP/////TOUXF0oiVNVMzEQ8OzffbQBttuQE6l4bR4Ng3wxBGkgVUyTUDIk112pjSFHAQBEmB6FgR8YXMLtfPsnieQx+XRCmwm9FfDTdHOG1aXzuFdUSQSb9so8PdSvpLveXMZCFrxvJRJnS5Pq5vFiQr3akeW1+jVN///////t67Op6q3JPnR/fPrS+Pj/+TeBiqRytuE9anamaWKNj//suvnX//8+OaLkjYjKzN7arHz1ijtzXXcK02ieagIolsZ2d3Y0RNt5ZSk5DayM2LA+SQAsmcJAmFA4FDFcjfJlIVt5I4Jgc3nFvRCE6MAZJ8mk+i4Y2LTxVXo4xNv/+5LEIAAWTYNN+ZeACrqsbj8y8AP0Pamp5ZOvnyFvIGWpIvrKZkgv4jcpoc25NZmgvrPHjZnecVh6hxn1LemKa1H3veo/z4+K/O6z97e0PNqWf71PA1JnVq5KSrfHfeFEriAn8eJSl9598b1A1ukWLXGMWhYxE8lsWxmudQq7k3vETUDd1eMszO7u8RDwzM7bbSyNktuIB4MKZvLiK+ec96odc2Jy2Vwe60NRd0Xh6G6QVny1ARjr0hqa027Vs8TVDiXDAr2Bk02q9zlWz3bYKtg6WYMsKMo1eztyojQ8RpWGO2q1x+n8zYqEvad6xKrqZRN///9YlKObAyObA4fP8Kez6H////ky0QjJ6au2KBC7D1I5hboadhTofSzbF17f5cM9kamTM17w38eJ9/wszRoQM2C9kltsrkRKS+aqSG/Dzman6mrGYBymzssXTQgKHWOJ/qHRVfK+UTFKYpG1cizjjoWiXzkxsCFN8q5ReYznHR0FmSTtQv3TCuFJOplezKxxgPrLaJo2Q5YbZBclYzxYe3NdPqwXkO8BgxjdqXYv//uSxDYAGzWzQZmXgAK9Mm03MPACXcD6vTLxzizLpmh438Zg4hTwX72E+hSvmR4tVxiNRuE/x4WIM3k8cjTne1IUuo30SmXHu2xoD6JSBI9XD7T9S7y4q/N2F2nqvY+3jA3v37lF/u8jMXt65ef739/xtw6IvL2Giwq4SHk/SmxVCEST7Xbe6222StRpoRCNI/zwtqRwt84Q4LfzSc9S/OTr6uTHnlUNKGHCSzdDSKsXLciW+CzNVnjgr4y7eP3sPF8xXD594G7xIusS3iz0vePDZ9etcZx70+/Hgq9Vqj0r7ZhRm3/0p7/q+e7eh87+8f//MH2hSU1vH+JPdyORGKOejAoJXCV7Be2fW/hf3+Na1/n/P+nOPA0oHUNwidWMnpqskeaE+3C3BtGPN//8//8rgEkkjcjaSXafGFvUyYsGHy4PCi6KOpfC26NchTtO+78Yd9cWDq5aHk5SKiuZFq6xUTDc4QysdlsnF9tW/tWMJNO+P/W1ZtCXYW2lSF+r65LHvzFerqS7c3iW68sp0N626nc1rLq34YsrW8OM1+13k//7ksQ4ABmR60WZlgACskTrPzCgAblYbAsWjl9a00vAFU+zV9ikvPABU9mjK3fmo6u8wHUKW6jGHCrGs/3noXHrVa+x5QSaVrNFio7cvZi/K5mnW++T0LuVXX7u/7zMzMzM9K7J/K/Ou8wyj6HUwOppIgKqlkZVd1ZmfWaPJQiAWArD1NnIpHm1xvIpG3+ZVhLLlSkhweFjXG5ILTjA4hOYUjIlJjS5IeSERo1EMLDoUMJDDjDji5zFBybcwwyzowix6TkgU4qG2Ma3vsQjcRAkBmFOtXzmWp5/ap4qBTA0A3ig8/O6IX+32jwlArhcgNiHIzlFcVkZVX9Oeeartq/PiEHjSQVxu89j5zf////////58gJDFfcww8hJxMdTPcu8nKmYh3fXyUltwhJMfGoeJp6fIpKeMMCzGg9RwKhIJAUwyEIfyUBw8z1lZkiciHFwJwsrlMmiljAMk6DyUytHMyMbYxLJilDFOtSN8IeptKJMws+FAbYDg5H8fpPUJvmBEj6lvts3GxTEsXVo5o/1+f/q+fnT6MnjleIdOon9aeH/+5LEQgAZvblT+beAAriwKj8y8AA3PsQqW/+sVizK5RNsKU5f4LadOf9+v8L+lK/Pr6VzMmR+1Uyily9YYz62a5g0+db+/61x7e3xjWc4+//XD7Ft/H9swe9yR/b00iBUzS6TUs7qrfbZ2BsJDREZeZNN0nbkySDX4lB99yi/kqdF1ZZPMRAz8LAnT/YVasKw3oBopAtz1D6P6vFxO9Virq9WcvkZqC1M0JgZb7YnmIOn0eNJZif9wcMRIkPxLa9M4xTEfef83jxL7zS8mMazrOK6zApS+NavfcV/v/Pz8Rtf4x9bvqme50velKY1fd3LcODNmN/m1N+Dqu67x/vf+7+PCJCcCB+7////6ZJvvZ9rbbJI3EgSEikR96QiYUIHz7r8Q48krSLdZfUUbegt6LIGhgJo6hzQTR6KqaFIZNkh8fVY+E2mGjR+wQiIZl8lJksDyRph5+EviCGg1iSxdPR7echZRR3umKpeHoVlyctmWWzMzMy/HEqRPFoul6a9taz7MzMzMzIRATEAkCWdnZwvWm7Bk808lqzA+tnpmZma//uSxEqAFgFrY7mWABN2Nih3MvAAzJhCr41EuAyWv0y+y7e0tRslj1a/0idnsT+VQH+3/urjjkslthKSctJFtkSshDcLKNCFqVZQK4zuKLrpHjUKC16BtoxMFs0THT9Tmgp2WjxC3JcItCJ07FOGc5lwsStJ6p67ccZmpqyAYFSPwvGIlWE/n1pUrnMBdqlziQFRCSEz5za6WVizpaUcekZvgqpkV/1Bo3dXR7ZvnFY0Fqlniz5hv3ONRrfSRo9c0OZzutPtv30X4aIsfumJltZXQk8rVRCocsF5Aze3rEtJY0IUC5fXTdnU8O73MQv6KZFCrWKIz96tM9oTZn2+d/H+YpSQ+L69Qqn93J71VmqIqIp3dmZm9ubjcRZEYDwckgWnA7CZLVGcImi8LJps3rnWd5uLsO2Q4E8cA6ykVSBjrFykMMCJFZBEg5EyyanDMdxZHQbFwmS+ZoDuMjdZFEy2UTRSBdIgTBBC+MgMus4Zk4TqFJFSrppuT5wnDZ0ThqRYx+ukggRMmDxkXDzG5MFgpzc3KurR5UL7ppumcNCcYv/7ksRKABYtc2/5mAAbsLcoNzTwAGS4nqUbGbl3/Vl9PQRNyurflJkkCHDmk0TRfNERJI121szbkaTackBKSkg+BnjJi2zjV51mHN2LwIEkGC4iQyVrZmvlu3PYytUWwgQZjinlep0c6akW0o6qlOasVaTzUsE4bEjVxZ11I27cYjE2KtnYFGbiHMzUzysjhM15gp6Hi89VLVDY0SCpWed+wK9/HtGliQlfBeyVzCPRVTZnzPGoootszw6wcLmlrp6ArYs0GIGpPF4u/Ix7Ys4EKy+hz/OY8tTJaIi6ujUbtGvV5ihq5VPH7c0pmlz/RzI9mVm5WasjxZORqVB/SVgvM3id/fy7x8X1+zfEKOKs86GRUeMaNFQR+trCtiqVZ2iHh3mIeGd1+vrtVgrGZDksQW3FgPG2dg7oPLBzIn5ext1xum5Vp+Msjb5LHUnzwgj9IKoke26P9Rx0MQs6w60/GkWpI0VYUjjs/2dJv1ajHzjt8ssLulY5kIQhEe9dae2jZ/+b7xAQx4ws/+M1zjOd/X3SnViscDTVbx3ZUf/2v/7/+5LEQYAWQX9v+ZeAG74+KL868ACW16fWt6yP9ELDPanpELmzwo39s23b4lpHq+l1/vWMU3HzfyPNKyJ4lNX8b7KminVZhphnZUNCMk61G4AAATDgUBAMHQRc14zzDBL0qA4gakc01TQmBMtehQiok6slPcbZ7EzVhYpzCL+X1PpxBKN4nG9PpRdSo8uSHobBUjcr04ombqak1LGgjV2zPKl+RqmbXTFqTEXS+r32WNzZYT54oVawywYMLUjFOuJKwp6dmjRXylYFtFW3nxoLdvP/1atcQxIRAWWCoXVJxNax4FvF1jVj7Zt27z61nrE/YSZFiW4uM1o2z3veDaFHjWmxrWPr77htXToa5PbwrRPFzXVETE/+L1xn5bVTXWP////q27f/H+438s37jyXHDCyRxWl/fHtJG25FI5E0WQ0Qy9pCLBQudb6fVEtx01xqLIlxWUbpheN4eyUTszMzpakUn0z1KRCdrbD7qinwxYvQek8+fQOOXeu6Ob7exgDwjBuUOidltbcydvZDKJio65q3Oqndf930CIOigIACB8PK//uSxDcAE/2PX7mFgBKLvmo7noABk+HX7Ls+7///vBMGwmG5uuOwdhMXQjbxHP//PH1Vf/5MHWTz6Z95w0Yf/////EAJ6dILkvLM6JLAADoXTOT9HiAqEnyCaUQhSSWbs0JPknIHq8mzjog6hgxh8pJMmr2tyqrDLxdkm2MXlIZrm7b+OYjnaI4iuVn/YWFmKFhZapRUkVFVkkFIQisszlB9Pc86khyDUcUDYWFsoWFjihYIg6FRUOQFQWg1FRUVFig+dahjlWGja/79a2Va6VVVr+Gv+LKcGpqrH+q///8ft/zbfJIr8gppAkVrQIDBFyu85jKcW7XnHh5/GmSaCZXI8YKTAFpvgoVpRIs3nBVH08aWSE7bnmOa8ZNqTPjmo7O1wU3EjsJnJ3soornSVygqFWkIiNDZCLYfRICeUV0igoMpr6JAwCDoKPMFDmahuqQkZpV3J8d1dqDpyiQeMUtR7XyaOc4WjTyNa/K30+Yn2hRC3FdtdDGCBFCf40Ue1SXISVUBHCwqIRKAA4fUVjTzfkoyCYDRDTkQcnj0Qllwyv/7ksRcABNlXz6NmS/Cu7Uo+aYkYMgKwVdBN1BcSmoytEVghS3oXVPY5ko5uVOOyj/dwhN3i141fqX/utgnCeVkXLTQpGkSR9VQmkiEIkMgk9EjFKRGETKJNyJVhESqxWnqGCJN6EiTWLoDZKrk61VhtEyoHxQbIHsrRmgI1F0l0BIPBk0SkVynayNRt2syrGlVl4Sir9jD+W9WrSBZv/xYlkQyEjICC1YAABOOGAgUYCAReCUsTa/GYjBbiRSgcSQSKOxqh6+ezAkWZWGL8bfWLWA+iZWpSzqNTAk3W0Ur4NOm6WpHMV2Ngj+9GOdu3OTMyto/S09fvpXq06dY+/zq6zNIGZtSDMaqy7XqevPddyvu0hr1Ht+1a5Et7T73crOV+u5rV9YrS9uaiISiUCmW2Kj3riGpQdJKaqZyzYK350jDoUsIOu2st1kkskbaKJREZJs+lB5XD2WxChhLAmotffSNQ9ANQ/1qTps9EJkSis9CYuqOrWBpiNdHZgwX90aEWLrC/YtZRvnKvor35DN2TxdbOt80zu+kr1hmQSEgTuT/+5LEfYATyV03FcYAArMwbHcwwALWrVOvSm/Pmrw6JGaK19pnLW+rLk7eZ/J3pgKatGcHiEen6sw79mZn6zLnTT6Xmf/pmS+HY9GgiD2blsqFiPKUO5yrQiads//5d/LlEP+j6gAaqqiqhWRVVLdLNanJJdSdDaCNtoWywoHBlMBJaX0LyrFAwlHZA94UWk9DfK0+DkS0Q5XrI0uTgrHBxZDpUzbGVagbIaPap2VrdSv29wV8KOqbOlErHrizYeXpqI1vqNjO/y3u3bCqW6NEXW2PUrNZ+5tc93BkiQPCzH0vR3K2vjG2bVnOsRjn2wx3NRLqDuz6zs0pNKVx3muY2U4/u8fyqhWRGNnV6gYMsTyFlS6y69MfuUfLi8vS8fMe0GmKKxn3LWetKbxiT/+E/U6M/9W7/+ojO6t5mndYZFTfTTE1CgVorZkiLlBPsmeeILXWLGK9ZyoapnwcTyL6YXnA49EXswk6nNqvSVc/ESjXbFyLTcouJEATu+nH2rSAcI3YDgjCscjJFcZbUMR76KWSIQaMe7pMrstYpjPlZpKU//uSxJ6AGmGfTfmngAKvMqt/MJAATPPYmjIM3Etr0l7bnP/5c9wsjINnM+SjwWFORjGt9S///mjzd+7n3/eKg0RpGBWFCw2fS6AM////+ZBM0Oc8Tgm1gxzczLqZiYd32+2TYBbiUMo9ax1hwMNrvct4QFgBQDdGwABpXIBQgAEBV680ZjgH8vHsNg6+T86SQo9xEKUnSYh6OV0wYBxl9T450FAanzXIQvcSvcZGGSK8ZVUjjlP5VXfPmo/lVNFnxtifLznViuf24Ua+8S43jNc0w+lwwuDAxkp3iv9m77+q//f6rJslYkdOwjqLAW06aKHNP/o75vmNS0PW8tk+z9jRk94TdZXNe2WsK3/t81tv7t/6QaZxCpi2r6+d2ywGl8YVd9btbv9ZCUVNTV1jvEtGuydJqdQ7hOVPEVfSM7U+5qDUsTlnQw1rMDvrB79HWXNUogkJxoxxfKdUu0u4xEJSD/LBGhthykGH4oG+8DwryOD19uI2vGuBi+482qS2fZ38RdVrekTW6U1PV7G16Xns8iU9v/mSuvvGaUf+PbLhH//7ksSlgBo1n1H5l4ACpbGrPzLwADTWvqT0zjsOtUpEx/fH356bvvubY4OD/5vr2x841q3/vjNd3zTf//cnN5eruIyXjWVpqamKiIiHdv/tpK0G3IA3VFQx9Th4+XCwcIBJmjQp/VxJ3pXuMpi2PAX4ZSOhq18X0qTINCh4q1VMNBg5X2Uva8ywm76okIkg7WZ04yXb2+eEpFJKohvmmd8ZWyRGCfN64vJDlhp5gZ3HWde3+c6r7ZtBywvGdsmjfefa2Kwf///+rki2Uft0RLJ0vqGWYt+tbWV2/6///xfzLNJOwGtINbanIdY9NbrjfgohVKgBltldsckkkcccbabko2NweCpUMJ0VQVeYYyXYcUpIHap3SBczFS4x0QC8KUdZeRNmJbcUSqkUbhhMJvHeI6c4throk9HQh5/tKdQD84Fw/MFyQTacTYylyTyFulQjOhS/ovZfm+jxRqd6wsiyqU3Y4ZGbzyzKieDGLtPEVD5UxGIvrdELDMxyMrcnm6RWNjC7XFobdAnvPFYoM0DE8gaTyG9ypKN8q7YRaEJerO3/+5DEroAV3Wd1+aeAG5yzKbcy8ALWJVw8dI9iynH7pR9Wl6a12xost2YbyAwLk/Xy33rRXKdYIkBJlSEhURPTWO46DKO2A3Kw/Fa11ehEJ4ZoV4ZmVES2VuJEhENEm5kIuROlBPpGPyIwKjPYjKJEu9NSHZAsHwfRFHmEpCUZBWlNuw/+rK+KTUvMRX8/aWJ4CQP4+IA5XrBVo8PFKpUhr2EMmHtmYK81nsVw/jp8ttVs/Mzszs06Jv35lc2tLqJBOn1kzM1rmWjWd09Vf6OhUTlhl6p6sRj0n2ZnsmZmZUP0+nVvMzPSOgNSAviPywenXMEiUNWf//q4uRFTn6wAYd2dmVFVUI7bvWBazfgTpGqKeDaVZhioSrpAkquWSZg8jYnDTXUvYEZhCjuKGCoFJDN4+0YxIE9IqiUcInzxGrnS0hincIWU7BOWLddPnkJCHBOPJHzKn2N/O31Vj2RjXbSyKBFzyLmTCOzDvFiRVbpz2wLECKr4cz5SwFdd+w1mrHfqVfU7+HbapONsQ5UP2J/LasLcQ494pM36iNkB+uH/+5LEqYAWGXNp+ZYAE7S3qHs28ACedhdxXFPoW2o9waVBOYZw7iUVzNl/HmxvEN1LAw+142d3+vMwtTkfsBUQnCWzZiae3ca63uD/RyzjO4W3/ChIqQFiJN39c6NMhVQjKJZmZmd3ZFSSSKINBkRkocoh8iQlCPA5UOPAy5ZhxH5dukprL6xhTOTxfTxPyRoemS+GdBT6LL5eC5synOhEJ9D294+hVcWWFGnUl7sKHQGVu3eLiFvTMyRWWHd9Dmi+LmudSX+6eJDj/7rnULNP61/szwnBOOD9/HxSExu2FshyX1bOLZ/1mt8UiZ9K7j4mcoMGl8RZNM2L6/zjf+vjHVCggubPG1T79/fq2itfRrQ+G0X////+hGokEg+SJvdubkzES7vv5bZgESyoUcNIc8FzQDBYPEAobANjzUCtgxxzBTiOlxjo6BlRQEDH5mIuDro8LsCxmBobEgHZQXFALlZAl+0xLlI1MprSVzwrTL+PC7LVn1tyhgTdGDI/OAqsy6JMro3Dcq2/tlLZaz3Ok166+zvfGp+vYgaArOUlgNnM//uSxKEAF6WLZ/mXgBQ7PSl/N4AAO0L+qHWaG92YtfGdTMcwisR+nTRuRGh/Let1cstV7nPxs45X5Td0nNA2cBMOcbVHQxiT37OesseTNap2ipbHO4btRmWWKBD5jzSbjvT302eOP/vcBRrG7S8xz/8sfxmqealff7SXu5WM89/Wj1NrX8xy1Pa/VnG9c//////x+/+//9f96U/uZsXRbe13120sckkjkKQbDYGzY0ARbQnuxdeiRxKIROssQHM4VsGnF8BwI80yo4FcaImwVY71eCyOl4hboUktqrTKHLRK1ex8vZdCtUDWwHqzw+w+EyIlBxGNBukRDjL2ojMwTW2xnOpkaSxWxpNzUhP/jc7rMW8PcRyVk3rCz4VYMX59qajeVwY3NC5JnkS9r7zuBqkaD2+jNuBmLuD6aj7np48CIqIb+2fGjaza2v8a3SeeSuMUx/neY7PiJEcN/////70dA1TN3h2ZWdlZEWStIlAEgIofpIlFa+mIj8HFUOWWp1NhgQGH08VVXZToh6jOw62hDg/jmLuZYtqyQcmJf1onZP/7ksSBgBiJhVe5l4ATJS/r/zTwA/zLLitIawK1yJaMBUvUSfCHpUzbxGqA6YWE8z7U6KjixEFZTpbZbKavxLnH8kFeZz+Yzx/zm+d5ta1cYYWVJKZbhvlOrP9b3WmcfFvnwvZhYHJPP2CMqj9UpkwYuv//Pa33///rfDmMomRQrCMdMqsjxXz+euW2JC/t97+c/5bTYRT//6ua1kwirVUzDb29yHlmZlbb/7/uSW/4XoiIwPlNSgdGzfE29UM0QDEDwxVFA0icfMBgOZ6EAqJNANTVxQz8LM8AWciUiMYFooQaNAWuyZBZkS7S4azRw7TQw6/SZ4keSuO7C10BCeyE1RQOE7Dfr5tK2PxFWXq2q7LfsPVWYMNaWglq7DLXADnM5Zc8l9HprKVsaf9sCEx3ou+Sz2XUk0+kbh90Hla/QJWzK12xK7rzTlwY6qdbRX8lEBUDTXoZ66LW41em32gJ6n1XIxBe99Wpm8w06u3eJSYaGyZ91yVWy4QXQyyfXJCrBdZgr+9ls1Az8UcQaShNfwtKwBZjOoGcPBq1pqb02VH/+5LEgQAn4bc/+bwAA3Eu7D81gAJU7FAVTyVIFhrLXFYaxWFz0elbN36L/q9YwmO8kAwU+3YThbdW1lqVc3zeP/uxzG+I0fLtNrzJD5UZI74EIziIdnd4ZWRE0jbSSIZLJHmXAWHvi6rBhJgwxbMWOAYQCiQCIqgomVzy8V/shd1SAOimmx5jy/YhHnHg+GlbINj8ssv45DL7NE+3KywjLZdEIEmnFXXE4nhx4aeY7P1qSWZwxHVPv63eQSrG3UnLXbdJYnJXbl0Si7+sxfx+v13H8cZ+USz925flhKpdJodl7+VXGZJ/Mtfj/K0guQ5rO3LJXL5fcYpchuvZ7PQdP2JFvHDeOO+WMcbEUxtxu/hq9br5819LVrzHbmMajNrdzMeNFxeDf//ybdMVYlURCqiZd4hURFW3XZykpyXYbl29O/AYULv75iENNOAzBCMFA4CEzFgwEjQCUEFDGhZGAkDy5jOR0ZeASDRr8dOvLm2YHgwShSTe9gsDQc09ZDiN0UwhrN1GHKmfjsLdZTtlMCQK4rI3YUwfVyoW+iXjNkcF//uSxDmAJJG/Qfm8AAMEMuy3MvACjvC+y+X5LfsB5C15Smi7KIC+dkt6i5e5PRv5NFYxTzj7ZSmNPDNv4vKD5ju9ZZ0sHymzjS4YW4dgWlzfJl0agl3Y/u8nW/EbRKnJ11qK3TSBVSU2J7JRWGL9iJTrcftPhEFpR9mbDXdk8MyNnTnNa5g0pua8oeXW3CAl5MwjkDQG7F69EYcpYhDUoiU088shEKkt+CNb1rv/rescNVq09rVbyy7CDhcsDBX6IBhVAwOCBJbfW66223axuFsJlVIrZ8oz8nH67rQ3damkG6LzP9A0IaxLEg8X3qlYHKO/o+lY5EkoYF4Mx+L9npRjcUc61JpTsNFxGbUKUKKPOFm81f/u0SJfSlNJQmiptY+q/f/3fGlOhxojsOQry4//Wd1tvX/xTX6lUijLaJsTUM0fQ/Lbz//fH//19fFInFgY2tcrp6W0lR7mCuKRH0WBXFZ7Zxqn98aiZvun+976gUkRva7rhTKfE7qO+O////+l2KBYyYVJf/67VyySSNxtgApJMDvqcPT8BYKlIA4KQv/7ksQNABkRuVe5p4ATJTHpfzOAAJHmEGkyqGBCCXELAkEaKi7CQEtCSivNTDJIx5c51Af6pN0mJpwDpMdD780WmhxK4uyPs0oa1QldEPw5lVVaa6ncqGrMeHMquxuOJm2HFbYJdmaC+zuHD3CvrdtYrTPzux/KWqe9s/+lv//8W/c3sWVWwJWEol9lZd5zXOaEFms5U+//g6pKKYmUM6dstIFmuDeXGIeHs2f/8//+JCvFiRca+8Z1T/y///4+/4PT+REjemV1qXdUZEsahrJQTDiKR4FBwUZDoOSBYRVcAFNyYE2mDawE28eXYPFhE63aWq5btDDsTMxa7KmkxClfaXS2zuVxSb3jQXI1S3s7u7cxjS0Vemu8v/y7hLaK19+pSZ2N8/WVr6X89ZVuf9v/l9/H9awxwq1eY1td5rtr8O4Tkb5GLOs+Y4a/OzFd6v6z3nyxZnsq1aMWMLvZ69G4vMbv3sc8Ndy1jl3/r4VbeFr6/cN87ruGsN97navWweEB5v//7v6DPP1AgBFjOWZndWZ2VDSyNttoogpIW6pqh1D/+5LECoAY1WVh+aeAExOy6Pc0wACdJyEmITwiGMacx4pDDzWU0VMV1rfcD9WT6WXEpGIhxPBbJ29IynOQtIEvmWd9RNyngvzlJWO14qVy0bTbZeNiDViTp1wnFSsWJ8xKblvikI7rEEMhC5s2zCjVYcW9bQrMMY5y/k4HraUazY3B+N5pn/5+6U8RLLJkj/OQvxupA3mGFvFs1xaDi2dfPz8vt+ytW3iOSkjUvzyvnUXGc3YSQUApgi9MUVwuzmgOKhL62+1oJ///t0lSckciUSYKlpSJvBMWXk+lk6yqMuMgsYASoawx823V2XjYmI5XDqSIOiCYh+w8qSj4P9w95GuDdDbO4Si8dFU9Jo4l4e4isvHZxpgt3QzqF1669xotWPFvnB/K7VLjXLqV6+5SLHZwwdZZO7mLlTr8++WvamwMueuYJcVvrvtfVsWwzf61pk4qz55PWtr/EihSulxW+Y1ow966tXBOPj7Vyup0fLnXK950Ty0uiSH6HfkLHI2K64XMr/4qSar/+aUAHHhViHh2ZETWVGEgBgMAm5aJu4EW//uSxAsAGAoPV/mFgAMzs+k/MvAAeF+UAzRnrnICmoVlehx1RrNSSsTy4kok0zVQOEUxRs/lQJi6iR+1bPrZ4wNzheTF5Vur2Sm9iRFEGQxynOR/fMqLH7TJ5ooVggTJq3tJ89yfusqPggEQP4HCUbh4mknXbtx5Y+9jM4+YYXsHSDsdhOOj+bjZDocqa7zhid1or4uJ7qsyNFjctJ7O2Wx7YSSNj0X/zX//////////8w6vuuJlB89///8kn1KEBaGiFd2VGVElqlcqbSdtE/dDYMjD8JcyZrYjDAoi/WsS5bRcEvy/LF23Z1qNcv06oLyqk8DpH2YpuqdbvCLesq93HQl+uYaeV0FuURkrufDajosTKleuO5KL8a0ZxgPYismg71iHK9xR5V74UWzFl5SNJbcKeSJFh7g6jQ66Zp57xNQYseBAf4Ycw4PgvTrd2jXxeFaN4TPNDtncaDWCwuUaeEdNpDl8St559w9ohtTr2jc1yy5ktrEy/HiyK21HJ7/a9fm0B/dd+np0Ko3vrb9rrLNrY4zEIjWhsNgexRD7Z//7ksQKgBXllWW5hgATbzcqvzbwAFnzwIZO43CVz8tfyHJE/wXk9+6Q3TxxOkovFQpFN6yhpIPBYRK7p3EOJr1941okLFiUskkXestS+xfRxZkvCAUzVr8vN96emlIn91JWsZ5XL02962vN9m/bPesXO++yf23/n55iaRXosp1Jm8lcvMs2ivR+rXUdzdtm5+TM07f+nTszMzJEPFhME5Efon6QVfP/////bwikEw3EPubu5N5VVETf7tJiC3JKA0yGTXilWoyoOV+Y+MmAhxhBqJHJEcg0tMDFAwpFhcaCVIp3EK0D4E+AmjzQkM4t5bkaaJKG58JCnRjkpLAhhOzPR4NISJwgOT+x33TqhV1JIiPdxnjNBUSledxe21AwqIUae7Ewo2yelSVvr51jD2274t4q63GXLU5Ce//FrY+f/jF8fb0krdlhWayphdp2OzX1n7gvYeKw9ZtvW31KMCKMonymNJPQlE+hRpc1zeXHk3b4+tf71A3eHXHz/r6+Xuf//jG8+TZF32cjEiWVqJmWhoI1rtrtTbbFqIxL4PFiw8z/+5LEC4AV6YtP+ZYAAr8sbb8y8AJB7KmLDpIcM0dfipUzHeZ2rALEAuSw9JBRRJBWrMz0el4LC1lQ7zEL1ROVnjC88S3PJ/PfOla2HXW2pPsoyrdd+kcL78+tPfbhm+90OzN8WGER/a96039d/PrOudCf1fv+q3z/axdSv1dej5+Cfmdt91dnMnspNX9hx46vjv1rOZNYv2Bzbz01yZ7WIlEL0YJny//////wGlVWFZ4h3d4Z3bXSRsNBItsjEsDbktB2MWYSEEt03PQtbUFsNaFmj4nDQOWOuzrYHpzggm8qYkNXHUmUOKXB+luUkFOsa8rCwTqA/3NmxSJM5ML1Dtw1fIzQZ4cSa9rZp96nhKBTq1D1ZnHtCvB///9lOq5m9zqdakx4P76DBe////881JLreZmdQRnC0HGN1xZjxb////H6Ft7lBmcJ2xvhRmTdN7rCBoGhEIWq9X/pQDttltrSabkbkiKSdtO8J/igujGztEA77KYpADIiXbYWIK1RReCwZRIxgPk92A/leoYLS3uSVjJxJPE6SovqZVDeWBEK//uSxCKAHG2fQ7mXgAK9r6v/MMAAC79dSxXJxQ+AllArqsS5V7ClV0n22WJtFZs7eMigY29nSURoZ5aRa0Yo8N1HYNrEs7zd215ZkkkbfI1ZiRntVLiSSafE7k2VXa+yP8SVAbXT+eFNWTUrkP7eUPU07jRzu2EJeuKkiuLeyrhxjOTGhp40bZ10cr9nQttrBhw4cLUGk53oqM1uMsCV73tnNk3l8y1Dppfp7p1ghZ6P2oLqaVM3d1MU7vC+3J0CAQCEoHXho/CN1hpTxM/pnBh6Ck1ngeh3JokKUYtroMFoEX4jt5axW0njwiJ7Q1WWWXgepPesX0Ztif0nbSb9RyJuuuR229/uy8szKvt26Ztu1rP0zrzvtvVcJbD5UWbWtoVsMR0vvdfe7bzjDiY9QdXxrykhrDt1dMzWvGVrbO/elHLzOT0rGHM/6wsbE/u60dcSJCav//A4fAiKrQH+R+dItSBbLbJW4Uk4k3GSQVJQ9mv0itUoZXnl9QO2B0E/WzKOMTYzVl7OCkVieTRgsikwqEKht+0eqV9+9kOQ5FU1Lv/7ksQfgBv1uUW5p4ACw7JsfzDAApUrvwlctYhsMWvj2YlOrHzmzvFFqNAdOGGqrU2srgifuMzOHiQtqZaYq2eUiWrvOaVjPl26TLi2atuDLDaoUTGt4zW0HbdBxmuMxAjMHOYUS+LVbBAn1KPY+a/EExIMz5+P1wdK9ig2O1VMKGzv2XO4FqQIrHGZluHIrXyTZF02yOcajxaZcQmfUFqxXHz9ZrryvzbPAR2qt818w5qs8CVpkUQzszKrsqqlssVhiDIkIPlXUJ4/eSHRXDBlB0Z3YfuAYixSBJocy0UlpMkKSmE4YGJbMBQcQj0eo1p8SKLDA+K/vLIVcLeJ/O3D85Lzy1LF/ffKu17X3IzyceZmZvRZRWcO3rGsgp01y+zVivb78FHJ+N2OE6RMOv17JmadfJ35mZ6//Jo2T22z9fSCC9LV6Y5mcmdm81j+l/f28dq/rkWOPHlNfoxEf////+UQi+HFh1vb3bypeJVmt0uboCJbLN8MEkQztpTjBR+S6DEBkGLpCEMSeTSaEwEUAB4KLACGiNYWxDi0eIpPvpn/+5LEHYAZhZ9V+beAAr8v6Ts0wAA2ukciGc+GGPWGXtUvcNp1pZvTTiqFJJ1NaqjiX2f8KDDcW9mhUc5bVQ85GxkVdI0sVTZbm/OdZ1XxGN/O2Kxw1V7nTFCZnf/z9f1vvw37mrHlFEnlLXn6wuO259Wv/x8Y36RIkfc7I8dP7n89dsSJVOoUZiZXLeLf//f//1/86x733SmbTfOfhiPEix2WUDX1gARCqy0zoikRAgygAsA8bSC3yXlJS+mOlSSA21WS/sCrjaW4jLYgdALOxiBseB40zO+BcfAI0bSD2fJTwhyhDy++SrPtrNRXh7W73OlzzR8YrZtamZZuk0ulaVHUJy73/09MuPOKIV7NVtmUUB89Pzmzbm7Vur74fr61qExc6sPLqTT8mfycl/aOSfsRKHo09dtMza32meyc2WN+fnt6XHA4AzZk+mn3//r/00bIRD5FWYnHeZiHZ2f7WS0RCMWAadtCUMud3IQFNyUavsHUkgNNKV/YNmbAT4jQKRrWFEepSoc1vmuPCiotSLaYrnDXJlSsMJR4KU/7MkXq//uSxCYAFkVrc/mXgBs3M+j3MPAAVrcH0TKsjH+Za5XVYU8tq5x/XxW1ENqJPxQUgzUzFjf//8yi+nkNcviwWiXZP4OdQsb/////V9oaFC4IxGM79Ip7Nc5wxY3qWL/////zxWC4GmSNRHQrnHagrS1YKmessFli5DGukLbbbZxSNONsWpIpCRBEJ0IjoOe9zNFurRky/ku2uNvH6rpQGOBHl+KV4pWK1YTiuHzbDcWEzYbMn5lexQ3y2zYYbMzY+hK5tgWu+V64c9s0KA/eyXgRb5gVZJYzp9EfRnCBJAhVhuDnd48xEh0jRpXviv396VzibUjuC+ePqs8OeBS1ragxtVnxPC3aHNmsF9efVX9ok+NbgPm5XNrZSNtggszfBbp2tQvlXaJisS8aJem3BsyzvYUTGI2qferagrVOhC8j/52ITv/npROx/X6+W61uSRtpNBkxEJfaEElyIaWoy7kDKp5xZ+liMBb5x35l6oROW5HN7qPFJ+hKej7bWlsYYk8OWLjvdVj6hQnqrso6dVaiqB7rVMQmNQp44Kb21wWKJ//7ksQsgBZJh2W5l4AThLYovzTwAP903TXgxnB0zv86pS1oNMwKZ+9dWq6KNQ60M3GOjFrY3atfj/Uvh7mmu7pqvw7VifTqq1u2a1rWS9YE+K6pq3/3ivRjJJMo15UUzHzjUT1t9Viin///9D/lTQoiGh3hjMyIk2UiECinJRudDAvXTYD386XdZusCrEs4vgme4BcwIIKLowqcgr8ZAW0E5sK2TwmpQtqgbFycsCLhnYqbc4yhYI7G52apXCsTC+7ZGtW3hRo73TDnEeu/nb6SRPKVW6+P91+cW+NZgwYDK9cGFHYk3aeDhcM+MWms42hPo7dEfQpc2UJfXOE3wm+j2L8FyeQG/GdRHz6ipdw1NKwHap4LDRrVs7HfNml82bcWByZ8t1I0lYzYwxXJSOnz14rosW1nH+bOP8btBmcCr2fPMQgRsc93rCV8ssJCiiVXNLda5JJHWqyyGi2S/ZUOjx45XivzFhlsGCqmU006Yth+TqvKfUB0QIUVPqXwGfUfM1Z2cv6Qi5e6nxZo8azRSZnUEWE6jz61S8C3b21JIxX/+5LEKQAVnZNfuPeAE2O26j808AAX1Rt08pr3zjV7+WFEWE/J70v/H3n01TX3m97v4r/cSRQarv/+tqX9Pv/0+snwfqP3tWMSpVb9WTat6//H//9sY+caeZ//+tXvdOLCvVKrpJUP/////5A+8CQjEN15nblU8SzvbpK1AEU2oZtLPkNAeIG2Bq0mUXETMmQt4bMmCmAgEodwKUQNCg8RDRxgIAN3s5LEySo9ULbFoyCqLcW1oLieiEppDVUaSPMVduBqD05LuqpojZiNFY3OVkGiuhvQ4UOWvr3ipg7vWGvqlTHNHJ786x7WzX43X/KlhT6TKpN76zetW3EmPnWaxPt0LlfxYWtqFSssJlpu2/pym1nGd/77ybL2PENJTC3GUxNaGyO2v/Vf8ax//6/6u9+a/Gr5rXNP27eN//4rXwg4Iv9qnqOfrjIpqsl5qpd0ZvLbdnImxrGBTZXa2UkkT0okrteaga1Tp1OA3Je7Xko0obwOlIB4Eh+OxakDBIV7LWKlQUGNVp0NKNgnrC5Ri2r24ULIUJCvmtS/c7crylbf//uSxCyAFcWXUfmGAALPLW3/MvAD4zyYH6vU+tqxY05O45WPt9pqu/baz72OPrMrZxZRZuIvmHd3Ov33mZvNJmuDosUV/u/orsY3J6/FNb/bJ07ZY9d20r9qTstLOpBvqX8/Zfd/////9DIUQ8Q0xMMzs22stYZDQiASS/C7+Q5xFxlamqtEiaC5j6vSmhBE0CvGmzjyFjCrDLH8SeSZ+zyxjSDMCnRTaij7W55KpZFEsZ06m1Iiiem8+jSQIt3A/TqA+KZ5Cg9ir7YhQ86RiMjJ8XETM67Y+bZe///9jXDaeqqquTTFv+s/Ncbg////8V83kasq8612pDTLajrPfCfZ/gbz/////ySTMccyD3JOX9FIxYV8CNL/r2jZi27/v/bY2mm5HJGmwlZAGsstD2WJHDHoYPVVxCALS6LtKiQgagSASYjfLsL0dobqrLYlnAwVa2tzLZdtEZBbfKm55rU55Nrk+iK9ibFM5tdYigVjkooDWnGRocnCE7o7WHBpWmVeV8aHBq5RHrzTC8q5Wg2tBj07biHOpXGPAlnpBhwGNv/7ksRCABwln0O5t4ACyq7tNzDwAlXDczQ2OJO3trEzu65zneKaL9E17QXs241zJmn8ed/AxSqHQ4DO3qGiPXcaM96qZ3bk9gODm6mc1ze2YUGs8A/3sWAzTO6O5veNiJ9yJuhhbjX1qNxhKWT9u+OsCNtu920sttdskcaSCQrTHW/THY8RWbbcPuLZd6YlFJIHahion9e7dHxAgs60vKhtevpsRzoTClSz6Nnxmq1MJhxPMvJc80th7v+anftCXVBuOF6Rn1f778TESlKSzPCd4zS3zB1imt0/02rpFmShTgqNHP/8btjeaU1r/X1rJOz+SqMhqM/0guTRQeK/Fs5rj/FaYn3S/iYxbeBwIhMracqzv1I9cZ2QQiMiWW6z//lHfR+tqtlttsTaaSRTkgKJblP3BwxdnI3GF1L4ZwkfBCd6wjYWAyxqjZXSAg8CJDPCOTy4ZEgaT2iY8eXDiwam5NTOvrZJRUXktMuj+i0+oXWnrlYyhheXFKyx6z1HF+U9DPGX8OVF/giRMPVVtrJ2vsHOwn0Ldu23SzHG7akUdIn/+5LEPoAbHfNFuZYAAsQya3ce8AJzh8hLvrSpUKtI9S1tb6LDI4ln0tUNxc+TbtUJK/Gvgdf74z7XT1iSwbp47U+0DEfFZ2BQuX0eouYhW2d3znZmdmZemfi2szMzMzMzeC0zPf/dTZduj1pHHk3rLFLbW2yyONxuRsFgslpI+YN6KcFwmCwAzg1BAjRL8uU4rW4WVQQ2KAIehbbVwesDe7hIx4xbcXbOq9mAnHq4VkDElH0OBurTEiIxn7yDavup37LfTVKomaK/3m/xT//3/rJZ9HWFHXNrz+NWTWNXv/+xtRloE7EYxzx4f38euYWfr61/neqbV64ZVRl/BbHrCt7xWmMf4/+9fd7/GtfP//6cZF3Oj58615uGf////o9CVEEcuaq4elVENbbLQCCQCkz8NoBCSOI1UvmfJIfLeMsIdkiWA4+gJWu45gCZiCofwcybjKQFQS0mZYUeUB4wHKiFg2hzM9FyZapalIcCGKJYXa8O9KIWZr5Rsstcq04tKUmJ1o5wYVMn1Yr5m3ago3Qu3RotTd/9P8737fffQXjD//uSxEAAGxW3SfmngALDMGn/MvAAEQ59KX3HxXxazvdU3bOdV0rcKac/S40mQphXELVvn0xSu5N09v5LU2TpFk+V6mOrbFGe7ewbWrBlzbFtZ1revjybx75396tj/dl3j//7x85ggIt9Q//9X1CATTTDS7w8QaZJlVNgsiplJF4fQnSdWcUxfttGRsil6qTktakbjPepzcZlQu3CgprMwpJmMQTeI9UCpdS0b2d6n323sOSV1GaLMUztsfRoWKw7udKPaQmy1IubfvHmYe7Wg7iwMwvus9ncsPvKPNXgv7SXrvLx7idnjz1f4j+8P1tr5tApbF8Qn9NRs/WPnf/piJh3du15c+/vrX1uBPBzNjNN43n6iYluHx3//////TVVSYh5mHiHd2bXW6QRCN2MXRnR9jErU9F55HUZM+DaQ77LW2huXKAyF0oXiLLgwHy3EwYF1VWxnAp1UcrbBbYyOgR6Ieq9M+4UHsL7cFriXirlVtsD2asxoMFlco0WuW+EyLBO11FraFbMX///nEoR/oapnk0jh8wfr31C////6Hk7av/7ksRBgBYdcXP5l4ATPbMqdzLwAlcdDImEaTtJqav+fjFtXe////5/Po8SFqQeZKEoaD1ncPeseLO3Q8vcWfRgayQS2ut2rcbUkbbkbbbtpFDfO4V+hMSiDikvBAiMiylqRdKOhcNuKdbkkMQQEoMwekusiVV+08xoQb5/SGo5NaM2ooMBUPuyOj2S7XmIwvqJJmWYSriydSslnlX+4NLwIrirs2Z8td6wYLezPGN2/krAb9Tao+htTW2LLPD3Z5p/fc8vne2ko5aur2yWuLsVyfM0VXu3+oOYkqE3cmfdM4knnYvRxUq7UUE9U8yHA+ZVuRYXMNXnWuIClOpdrmr/WGRdMJ/nVd2hF38SIyOlfK+VREiXh2ZmZlVU1diiTQaNQF1ZMGc3iJy2XwbiBgxYF/GDhiN1T7wRBmhVIBaIaCSyyN33gXeadfhRnMKGOipaXS0vvY/eVH5PTGB0Hlc3WNdqwzTZMxIDNF8wxZu5uPnDktwUEgrk+tXWty9KTO/sy2wWFZwsgMFkzaaz9r3+Z+lO2ZJicd4fXpTcRB+Hxb3/+5LER4AWKXln+ZYAE3S26P8w8ABt2uu8zjB43DeZzJ7d/V6lfSM4PIDztvj4i1Flf///R//FjVYmZmHdnZjVLbJGqUwlLROsHgpbShbyFq+Yba+6IGYW2cFry6S1z+FsECWFIiuI5cmSxrhOoelS9nan5EMS7UxyHknrOKsetCuXafYrKtcQGVmev0jpD0UzN7DCgq124si8ookKA7tJ4UWO5p3ff709zFjvp3K8XEZcbhRV+rDJLI/izZngvrsM/eqb2O5VWtvOZFvem+l/8y1Q2Pu8Jv1NS0R/G7VWBiy6WjmrM3NVYEdz7S4K1W+JDfRFRG8j15mJErCfp3D2949YOXH4/xi1nLPgin7PdR9Jbq2qkdutvt1ts1kjjTRaEhI0NAPg2KOE5jdpRPUkLQggGQw3LKkXLGaquYFajmQMRNxrsTU5sbHBjxlM3bgty4mhRF3eTTclKSxlZmOwRLwNQdWj63LnL+Iu0LcXPXi7+sfO6YzejxwUbIb7N/r/6r/6fGM71uTLI3qtxjv75tr7+qbzrP/zv69FZNHZMUjK//uSxEaAFkmLYbmHgBK3quz/MvACRUPlB7V3f/eL/4/9ZK+b0r8f6sqGBwvpjc4hMuPP////9LvD5dVSJd4Z3h3dmW7SWSINJIgvGkyfZMuD4pETMl+As6k9DQsE19uTARQBW9rIuImq8dJJhFFCTMqjfQJICEIVFQkgQb5+PjgLEhzO4J6O0xGRXNySJiiYRzHNTHXKiiLadniZhRqVw6h7u1RoTcu1bDKpDs2tT3kx8/Ve9xldO2x6h2f////r+nx92NElSqfQp4KhJ02wIVa//9xvnP///ntz+kv8Qo0jNbMUFrP/9VUQCrWbWZaVd1S7OXauIpSQPzoyMqeKS+tMTCWake+cRMUBsIdqqxzswVp4l9KNYWTiQ1MuTI/ZT0UJvC7kMbE4hLfWBLePViiN0rye8CG8U8lZIEHyQfvWv72gw48SadshPsQ/h5EvSLf4iRfD1ndrYtF3i8r6PT7b6UrB3mHul7ZrreaXefPzb0pbx/8ZvnP1J5rVlmg21Fxn1g5za16RdXx6fVsap3ucR3PGvjdfPVFWZmJmZqZl3f/7ksRcgBYJmU35l4ACza1wPzDyAvf7bWySMWMfvaJrdJreBEod5O1+VyaBnxdmWNcxBiiTrMBWQlyAejlN5giYwh7kxIQjX1nu4FH3Ms03c5+fcj2BDrG8FGFvFvZy4MMGO2ssLFa4tXDm+QxwFzLmS/GI8XXXP//zWKc5xgLAsBYB569rZYnyqncZf//XPqTghBwHWz0Qu79cnPB732tl69hPv////+ScNQEgJI2U2dFKQHkSeiumlg5exVJrUiIomYiZd1NTIkkSnKUgXJQkCX6Cp97TWQp3WoszJhdEkCAavRUFaKpQxieU0DsfgLQAsDQsF8vJyFh6EYmjwfrHU9y0cqTIQjVvVCESE4TAfPC0JJeO0SyDoVZ4S49Mkp0uidVXe8txH8dLIbUFVi4ysuYXsk7WrZRHAeI1LU+kqiWvoidVhm9XKpjKZmrd2KkW9P3rZHTzN5ayPSav7dSaVucAeBsfk9yCI8Qoun8HFSY6tu3ssbMeUE5s4afvM5rerafPQusLGwqdX6F/Wq2bbbbayySuVPJQCE0oSdHyfLL/+5DEcQAZ6Z9J+bYAArix7PcwkAJymtNAy1GiNNljXn+i8Jf5+HwFapc6NxNkIjtJNIZdMVvYw36OGyJEK0BwyrOe7QVSFQiInKbar8nPtz0nBIVJU5y2MsR3zbhc5WZRFRSQ+cM+vycIZBRie++dRIjtLT3P/KXfL4u3k9Rz5OjEYlLIcNaiRRItag61PlXXyWajns/8+//8DXAgNH7JGUMhGdPf//4fL/qqsBpR4dVDO7q7qZZWdma3SZyAoklMasU4DggBJkjOHVdUICgqChBoQAAFFSybmCwGWzeAKCA9A3SLHP526CeqHw45uoWc7KcBdF2toQSd6bCsQ85k6XlRRElRhiopFp6OfKcTa4Jik2VkXW4F3u4z9zcJy/OPhPtZazReW3JGfQtajYtneMm7BtEpGcc1hz3r3KTOdRdQNv8KFStrczSyqWKy7gRvjGf3dPveL//4p9NY6VbBVMLb7e9f4s3tES1re+d6/1Xc2Y39Nbpv/Hrmn+PW3i/wrf//////wUzqnlv6r89QSbt/dtrJJZG3IUwmJETVvk7/+5LEeAAb3ddN+beAAqywq7cwwAIKMijaYExIhCmGWZbohZUR3CFP6u4HiadUA0BIZh0Oh8LyePokHBIghLbQlMND4XCT8aAyDA4TIoX3Y1dUq7rrHC3+27errB4/VeuX/S22W+tUbSs/TlB2rmfndpu0pP7CzR19hw837/TOn/mc3p+9Ztb6dNKUmZnr/HSA9Yz6z1o7bNKefodnYOmcz8maqTvHxAGIfHf////vVXx3mImZZ3Zn38kQCTSTbG8W+HgZcfjDTB1870ElIHc+JAQFMhYyKLTH6L+DeMsQIYAGVJos2C43MR6i3yLUqcbi/sRosZ6RERBSpttHZzSUSiYiZKA5lOnyaqNJHapENV1Vw5Rm7GIV/f+E/itrgrv//////25XJlSrDZVIJ//6+82/9bbxL8yQaQaQ4NHI5mOFG/+fmbX////3rlgQlOKtLQJnzr5ibtvDdesGo3qePUydpiYl0MkUzkhaACakktPWzfo54q4dUDOBYePFVDWFkhoIXqhY8Kg2Iv4u86wrzJNBbaMq9z3105HOjEgLUp2M//uSxHmAFjlpbfmXgBNasuk/NPAA7TWTzGu36SsxptIqp83s0BcVYrOJ3+7lSOyU02n6rXk1IcfbZij9/HZKe0HVoLK9+9+uqRIu/ZkXE+IsFqb4WXTqfFIEN9K5wYrQjFA6gSMajOyAxIlzYZ6aboz9GxDxZsYhx3TbBa3bSpXTirXHTyF3/zt+nW97NBg18K28SsENrcGOC8w52gR5Yl4Mt5hKf0+//f0KQNtu3+0kj0caaSIRLRI35K1+TO7uFwG8jYc52ea5O01CiIgMR2EdBPCQw07eCBGsqlYVpUzNG1NFj5eKScvlIwHdLC41Wlt2VGYZAcJZJOqtUap9OnrddkxNh0LAliJk1gteuUmaTeesvob4eHRfCuZnazloaTSZmZmdNDiFFHQ/OIoYD711v5lbHNe+crndMzM/KhRBVQkdKpHPLq1gVUDVwKo///1mlp//tIRiIh3aGREZWkrkloKTduOpA5UA2ONAtWnDAgZ0nGQkJ2gYBLfIJlCYstFu6pPggBGCpLoq1ahskqGNZcYS+3nCT84zPYcK8wD2tP/7ksR7gBV5d2W5hgATsDdo/zbwAAMVQwVa5PUUh8yafc9UlBV6NXko/mXM7Afu2XTGrVdpXNeoDDAbIk0N5BiLu8BjcmZ/A9m5ihOSuc1zn7lfOeX8Leo+fntTEXViSK8rnzUvkNf6Tl0/Ff103EvdwYNXrjmJR6uI2UUX4xmo5Q5Vl+o06b3hty4aXrJFeKhnb4s+GJyvlvgyrpEzLrR8O4EPEJi9o3//+s5/xmMS8tRtTX+2BP9sntbbbkkarKQSDaUK4UH8it7PE5EAykbjRKOD52ES6WBsByi8YCdDkM2PoJMaKWoxeoyaX2HuS52d0EDpoaJFM4yZkgkavdJTOm5mPclzEl1OqpBq1O9bl83Lg8zIlP1LbbZBSnMFojjHOQFqQqbrXv+pqy/aggbpGg9ze7X1N/qWpCtaat6i0wPFxElyMX3TMCUKaH//////////5oIgCRCqt3DvExDvEO+3ksARDbkoHJPaTWodDLWBnTB1DSPhyQa/VUl/MTzvvYpoSodBeSZjyY0U2tynPBRHgyog30UXwJ9DSXLvMZT/+5LEdgAUfh9huYaAGr2wLf808AKLLdOynu7acN1o8VPK93O2xYbahsCPivvbWq7v9Qa5opUNYf///////4LE5QmxRJ7///H/////ULbSXVGFDTlZYtvn1+NsX/z//+9/kRZ0K69YLErn0Fle+u22J//8Y+//LBmnwMemqgjtdvfm5a7K4tIm0lJA8eBDBSQtBzizQqGVgEp6DtRUTzDILJ4GWCbpGMgWplO8wVXRlgoB+XVAIaf5OFGcb43ULN873JkP9Vp1Wr06pcmec5H6vLGu4rHGZnU8jYzMj9KJ9miOn0LSuhbVUPba+nWGODuIzxGZvw+xbUFss5KldNcr5kVl2NiiwdOb1jjp+dibGyzjrfhRT7ZoD3Mdxc4Dk6aH8yUhz6ezW7NCuhynVT6FCjwN4guc0+mvqZWOt7niP7yPfhqOeHGXLNRh3jUsWsi+XKyB1vtZoC3+2lVCr3qzvEs8tEs8o0fdzR0EFBKA+a00rMQoMWVWGCQaCVYnawZCqGSvJAz3j8hDrZz/V6AJi/Luni5rLZO3owzHFvrRDaKF//uSxJKAHDWZRbmXgALJq/A/NPRCvhokXErSCj/UjUc6mg609tB2/a3M4HBslULY9i2zr/Mdt2yKuK55xtugxYP/z8V/79/Hp/b2zqFWuP///+xp9zQiC5zQ47JK9zhtULcwssSHN/////3NXz7ZKaV7PHePKRO+Mwko8Jan/p6cuH/qJU/231SKJiIIIAAJLUAZbA4LZGLnzAjzRhDUZDEKi5QJAhYIWiDAMDABfmCA2CYG6YLQjJxJHcOzIelBMXEg6Ets7ClhQUxhWjxKPzwjKjpBj5WqZWmK1fCk2NpYqZJLVEOY53Wm1L7tfOoUiRfBM1lq3c7d84PdMc7FzsWMXtRu0Ed18Z2i506gXGQ9igqvvPV/VqReAlY0ylvT2WIlVvNCkRj9w9TMHRJjdayx0p9u2LnMirbY8Sh+W7r3FNrc2sWrM+Sr1Zn/nPmtaLZvMzMzMzPZMzfe3v7eP3Qv/tmFA8KJn+7X//62XSxSKoNixETHCmnErA9ZLoNykEc/b0xpmUzKVh8SokBIlZKu1EUQaDObJOY9nr7D1QO6sf/7ksSPABxt80G5tgACtLKtNzLwAq7u+hTu91hyQGFz05acY/762f7wKskPGJ3F7j/7x77+8WeRPZ5Hk3rMssCkCSv1eO5yODhW9fJi0uawPjVPj+vzlzis+L7bKvL1tiSHT7rmngbz96j1xfFM/wMa1fFNfer37+G2RXr6vziFBkV/////8VoQGqq4qYp2VEWSty2pNJOYn06G1EgDcsVVTGhxdNGoYLruVTBIdENDgNAS24zEJN84AjihQoYKJgl/XkeXE8Yhun5BRxzuE7M5sD98oVw9OliVDGpUs4KVQrKoWVAhJvR4yy3tCYeM0kB0yu9wmxYfaVTUwxkiwRXJc51rGI0FihLqeeI2qFFZrhldO081wfuFvvYvjwVa8YnbC1NxYl9liQsKVgh7gJ2HWNu+dY+H+/kuri3SPayXvvGPaNJGgxYzFS24271w3vn+ppYc0G0k0LU3wnrWJF1kDv5L93/6QAMh6q6mGd0Ztt/f5GJTqh+3pPDaJ2PAgQWLTefdn8dbqwIRgQ0nwvoEGgmHUSRCaIJeWD8PqCigK7T/+5LEjQAb6aFN+aeAArGwqj8ywAB5ASR3SOrxIRE0mqhCgZdswbwqlx5i3jFSvPo1ZVtdL7JwhOuMNXrrB/ZuFz7ceOOZVDRr6ZXqVqu2Z7J/devTXNu5fInWdYv0xfa03vtmmlmWNH1mU680c5Y1MG0Z+9bNsV3rzl7Tu0n7/V/9fXikD3UiJ3iHdnd2ZlTSyRsElEtApb5SHo0m+qwvSxJxWtAsa61oLsYws6dUKvT9R8LoWAnA+2Y3lUnlWq3NSkLJwfjKZapSUW8BOK5Qnehdr+Mp3COu4D2+xuK1CWaaJtm1nEXN8+WVEOjRRxoYgstmLcn///td4tOn7+qH5r/4Mlq///4/NFRRYrmybhNbbGxXXrX5xmv///9fyELothCC9HRMqLwLavnGNsLjB1C57/5/kHhEyQZbbXG224k0m4ySCm4L4EmgO8yOYFpi7rUxGHQzS9LgMmVqjCRAYEYa1JEKshbGtRy9GWZTIrp5lcQNHQ0aNk1FSoGBmM9JH9FSLXZyesERrR6mZmVnSbjCesG4r5qcluieYUs8gPbQ//uSxI2AFlVtZ/mHgBOUs+f3NPAAGS+qU0xrKkjsajhvY0SjUrIlm562SuWbbrBrCrp3NjEF7AmZIjbEf3r57bNJ9iDBdOt3+1ncJx1JAlhViqpWMSeZF9RItQtsSkLLRakRwmV2ZpVxhnl+r4uZCIwd59PI8rdEeRsPL+jWCUsBAG4cr7Jhwmax/5alY84oDkFuf/bbf7Wy2VyIxBkRl17TROgtjmr8ZoW3dduK1LjOJhsb7usWUhdKzqGIR6E5QJZaTiksFxtlckqpVlxSdo2DpRnJixEudaOpdTsXyqu03X3rHLajmWezryvfpGSCwbExRM1xms3ykwU16bOUV3fm5/NrTOVs1OOUmfmfkRDzXOm6+l362tMzMs137sRXp/zPTMyYFtpRCZ+TCufnlzSCR4FQaEwNf//+8n+e5KVISd2iGdmVVEkaqJTYBCe2NiFoAmlLjtOaaHQQGo0/YCDEgmuIMJoq3r8L2Boi/HKT8dpbTlSZCFYlS4xDycFMckNrU0NvRSlMhZRxdVTFcUTNlyxGmPVCWZcoQwo0uqejPv/7ksSIABXJdWe5hgAT37eofzLwAJXvvGviu7b3qS6mjq2PCgM+IWnGHFe+vtBZGSjabC1FzFpeNdugb3TPgs0P2XUGKxWzFiAqpOrsMbh30GoLU0cUTri4s9Y7cM95HLsW1VsrmaUduP5dj1D0oQX0xGdIlgRcVwSzgUS+nFeo2hmRRul1uq08dcRNohsTiirJG2udYzqnhVmri0XMzvjXCxNaDP5hmIyVFipWaFVFdlRmhFb2bag1GIWErZVTNkY0ikrtYhzcKimdLRyyG35Q3kv95/K5FK81Gs/YXve0r73fJjwcQtMnMHNW1QvudmdHnGf/LZkVfHgTx3RiRMz2zszM0pPXfXh4sc/ezPrab/PfWmccOsD+lEcxEcnz1qfMy5W+z95+/1c0GBmsBBF4SB4Zkk3lfk7u5mdMz0/M1/e3rTOyTCkTHBLecJAiKCe/j/////xAND78+gENr///dtrJHK2ySAACkjpGlSsF6qPRrAAhCJCBUHRw5AyMhOHkEwcgJh8mC1/I5BYHaUxZKpe8Oprl70egIJOgxFFEpwL/+5LEewAWMZdV+YYAA7o26vc3gALyZEhzUk2OSIywAziVr6k0Vk1C68ajLPZHVfOmfyHnGgBpSDz7OgylHlsjOotMVeQxfypqa13OXULktZdqRa3n2xvmH/+t/yllNXUadqbf2AP/f9xu44//////rCrCvzVd2PVZa7Ny1Kr/5Zf/03/Vxxy7r+0uPyuAo+5Udf1yVpSuMR5/o1VoN1oan7vLWtVrPMfz/+b/8db1/7/HL7WOtZf/73j9YDAb6zQJdnRVVmNBE66222CQASQOWXnOqaw/KeGMDJQc0v4sHOqWKWzr2zkuD50IiYWgLgeAYsbNUawwEkre9SBCX2qXUp0oOkhk2lu0qqO5wparAubeT+2rWx14/hgxml6LWaZtImbs5XavbVztt8zMs0t17Wm9n8t9Nj3Vu99Fz8++eE4AePLxCpJc2CQqVYCo0UhMgPNiZoHFTYVC5dwpOMe3/1/X+nS50WKl4Z4hnhmXfS1wNBtOMwpEWX/wKKpwEkKkn0UUkHyZgxFvIzQ2xYzJmPFmVhrqVojMzWfCBXDiu2V3//uSxHGAFNkPR/mGAALFLm8/MvICI8njQqU2q1Kr1Of66OtsjvvjO5J4ce7A4RrvmNXZ37bgxeyRP7x4vYYjDR7///3SfZy8Hecb+FN/WtW7L5r////5JD/QuRk0rIu3bA1vEOhN81cKbPx///8/sijV879/veIm4mv5m2zA9fbpG1CB1Qqd//PoIFlktlTTbTadbhKBUkOFBSIBHrpqJFhVUzkjliMVEYApBIFqyZaVTgPDFM06GcfrOrmVyUsJXE9U7aeOFeXNMoapCuOtlXCOP0/ENa0adXjt6nhxJnl2WOlmGBnGmJytHTrxHQFM2M0CEiXrgysmLQHOjE1w1TCtAiVx5Jqw1wu/Dlzp9h4rdNjjPHjv6IRdXK7Ncb0QpsxrbXBhYvU+otUGu2+mZ7WS0kQ4nifT7I5QppGKKjZYbCrWtCWPOWOMp2WRRZfeqIVz6Vnf7rmOqYN2zNlzF2xhsGViwV8qAh1S6AfM+ntSOVSRDESyqzKyqqJY7FEWQ0IiTj0Te6nn65l2vuycqLMiHfg1/ZyI1xINpiQQIxqeH//7ksSMAB0lo0G5t4ACmrIsvzCwAtGSMkN5xQ1HggjM4Xrlx50Gqp8mKrSbtYxFh9Yqe9aKlRClzM0VQRXJysbo3+ys42/5lpMb91Z6przST8U+tVE6481juptkSyJYhRxnuqDRJsuMjeYebS6lm3ud8T1FHK7ZVfs/RhpocLyxtsPOd///p/0YswUNJiIKqVV3d3ZUVZcnSUAgCnBNs+Qmf4JUrosBCoBIsKjDMnmjPc1tO/rd0sCXl2J+NUfJ7t8AupzG41syVbjAVp0KIcJbYxbR3RzTYVgvSKbFWczLeapdVY9ujYS8+VqdmhTSzvoje/fvXblvM13rih2rbx8Y/vjH1CcmvGVzVxV2vBvq+Mxdaz4V7Yjp2FJKcznKwoGeFuNSS8H9yjY3mPqNquV69WdTOZzKaVWVYYjg+hQsNcC+9btl5CiwMekN2zteYVKd7RrxBe6lTuv/9yNzk+7aEDXyD4crVAXrV0OUxJWyWNtpxKNtJoogoJkp3pQVtVYNaKDEv2kpXu2vN+obb+LSF4jlgsKw6foSh9WikkSzMhb/+5LEioAcEbdJ+aeAArsw6fcy8AOMUIdcZxwtw3doGWhcIWilNEfKOE1QnJijRG3MR7ApqSLSPK59pjQrblizxsRIjHqNE3e2Ik1IFs3h3pnD/P38bvmSaejzXnrHx9a3bH1WrZncDeMahTWZ4Hj/VJrz6zC9KYxnO72tn2XD6LGtq8e+ourYf2pWJQ96o+p0aYmIh3eIZWW2yRttNtNgo826vL5oDkDWID11RJHxNxu6qSXMAF24dHs2uMMcENUDzhqdeZEdBSUBDk05tDkccZ1lbopi8QVY2zICdmZ7vG2lE4fxnq5BRZGx+nY2rwrZ/xqPNBbC///+1f/j/oarCDl5VZyKQ/yCYtvHxn/6rv/3qfaFsDA7VByFGpiDGTFfXxZihPla4Qsf//+2utLcN+0IfZyZM/MCFWdhi5hbe5LRUkbXbZyORtttpuEopSQ1BnkK5HFGyIuWA0L0nFhk72lLuWLDyKcBluCYIhJLIAI8H64ECW+IR6tK4IFhaVjEdCQTTA8HIKIlRDifHA3OVkNDdN6Y0PoHopSEheWGHc4p//uSxIkAFlFta/mHgBNzumg3MsAAPtrGoPSazHrFzldLF4T5o9XHEwMsR2gV5zVL9DGs1Ih0arzLRbX4rfgv0IGT11rUJc9BV8G8wD2eLqundfqdnh66Xo0hkmfg9xacRH+lIkqStGxd+s5BRYP44oBkdULKw+gYraXL3yZv+TM/ufmb8zMzMzMK04hbO/UZb121bv3932lsj0dajTSZEJIiy5NjgLjAkkU2ZNfBiXkfN/5I2VYd4zAVCxeIJeoZ4YoJZQyadtuxu1fEv262uQUaGoSmbywumdI1srG23VamUh8EgUIR5DrBlXN37P3vdw8oeKPtM2xda9707MnT+1SQgL1rxMSntOwumTrtdmfmWd+hbODx/6CWuMDcw1bWZmru1rt/pS3fszMzJ5H1zxzmFnZ39NZutaXLsGv///IX/Zr//fJMCC0AC0aUPDQSLpCTJwgzBz6q9V266qbkruf16Iw7LDkAyMCuhFUsII93jLVJSGI+JXkh8Ix0hG6EVi8TljBKrm6wdoj1M2eDyTVHv+3l13na/Fma286xp7RZ/f/7ksSHgBXtiWO5hgATacHn5zbAAbBBf1v2pjCR9tV8A1llhNGrt1Kxtf8xvMpv18+OVEFmnRyec6sx5OaBV+E7jTavp1B+XQQ5EeqTFNS+3gihy94bIR3MXa8yzy7mIPghyFFabNOWtceUV7TvQ5Nd2lK3mZmZmZbx+vUs3M16Zy2zSZmZmZnqtfuO5IxFmUltdJbtrZHI2rHGWhISaS2TkXybXBZsVUrfePt5KWexaO0MGp1pFMCySjugSKB3CJoMBEN0gTrpuqT2Hs/KPU2v64om4iKHDMn912On8nnZ9slk8mVrb81vMmjDfuH4iOtkQ4im8/tV97Xm+UxvLc2+YGB4+dk+3z80pzN6MfPz+bd+SYJB4f3lITDwd1/OL8s5MzM0nJYpkwV9qbfs7L7mSwYOGa99ZQz/////DDy8EDKss1UzMxERLvH/29ubDksAtl2JrKMi2bIQCHURDEEquE8U0k3yYoxBW95ALYaBjvi9LkJKaTYuTJQwTQnZNjvcVWbLe2K2dF7WTWO4N4uCsV0JHn0zQ21rcHnP1Pos3Df/+5LEiQAWPZNfuZYAEsUsbn808AJixVa+gxrQmOzU5TeFZSm8XJd//1rr43v41aNtuQ5pZ5r///MHWf////G3bD599K+r2Dqv+vdkv8b//+GvfIS/JgbJPkKTtsWsrld4OJYpIzSqBVtsttjbbjabjjbSUbH5ZcE0wo2A1dDBifDXzGCAVgKFJoUh0B62jTKL2D7UhoHXBFzLEaQ64iBLetmGZT3RdTm6gXjXUhYi8nO6aUUW9tRsNWpJWGWnJ1LCjyR5nCKqEMOBEx3FlkVDmpGR8wuCvhsMupYd395GuaajW4w4z9GpJSRy7LCjjubbMoG5Ix1fpvY2eU6VdHT8fThqLvbsfS1aJChYxL35ov6P6vt3xqIomdvY4xfUazOCFLp2ioONJZQoYq1M1UaLq5kjY3akZTqNtgNhiv4msR7v40flsl6FZXh4eIiXd3d9bLbIkEk2EqOLrnBpflsnSsvlB0tUkivJJLG4JDIoyBKkcOIfhngQYswnx1D7JMm5Fw2wQSJockiZBR4KROlY+QwXIQUWQTqj5qiXV1TkwIoe//uSxJ2AHBGbS7mXgBKzLO8/MQIDmaZkZEXIMimqzMblYmDQvitx3pKnVsSlT9TGaYzBBGLjJoonVl1EyRV/yIDrHey5ByfcZsi5iamVkkki9/6ORMmyfPoLTKi0zRpoxNTQ3e8XFmpH/6+mIYaVYL8NJoWUXUjOrC3eTGSink+nRe1YR7WvvMpKDSnVhlrpxS6kQ1WpA6zxY2V8ukNVpwtCQd1fIa5w1NLNI5UdUzAu5ZW7v3Ca6totTum3Hlfvp49rQHz7FY8D7rW0G2N4nriLNDcm1ggM7bu7jBiRqqeJCbGZhbeumVXwrPN29YoYTNFbYks24PemJWE4R2Z9JAgwjigboe50qGjYro8S7cwNvVL9j6zSst7WnzakkiJX1E88OtYlLbtCzm0TWLSWtWm/6wdU////+cvfjG8fPr7yTUp/////W0BKhgau15VFXa222yyTSuOEshkNEjXtjQ2xZu+/j8rqjc2j3UfVodxnVUvwIbIYk0sqjpIduGQ1PswwPPHqjQUV2GkbAygOXSlZNBItGEQHyLTYGfk/UHZuWP/7ksSdABziDz85t4AKvrDrtzLAAvl8Dg6WLU/t9v09MvwU33IPPiDszNNZrzkL5/HT5m604RWM36OMuxd3XrRuv9e95vbnNKxyxCrWMnzbzuz/9TJmZmZk/r9HKz8zM/Mkhk+Ts+OBM+Rb////5T4jXUVczKzMmWZ1drdZkmAQU5QWSixqxyLI0EThXOtoQkBEFMsEJm5eslGmSJNxNKNKETFgsctW5peGymitaHp6F1qZxncVubeWyxlD8PIqZymfN7PWLsAPqvCNS7K9LYC1ndiL3PtGqNrMSppTO639aJ1rFzDkzqmuylwfx5Z5jM73vXfy/TtXL7o1ZbEt4a/LLXav7xyy3r+Vp76WGYd5VlP0v613ms8LXcf/v67qpzv++K6YzNRbKv9L9LvWV6vWnu3b2W9cw3rtzcks3JVvl3H88N7/UaZZvq+Vc72foEweHd2pol3ZV2uz1EYbGrYnoNdk8mL0KvVdK8pc6D1NdoWQVQJ5nQuKvnBEMM/FeklhFth3qdR0vRXqJ/ZVKK92t7EnQ9D2aHRbc4ysbGT5arT/+5LEmAAbuZ9N+awAArow6f8w8AB4kCdziwe8gXZJsQs3ljV1WJAvnH/8TESsmPNFf6z95pnUS8KJikPfj7/9fFze9prQt5+t69fj++6ePe8fNYsKJnec7rqu8+saea3v9efW/pn3vxLkUO//////elVmaJqpiXiHdmff22QRCQSAD+bJjbDPcEqVBZpnS2Vrj2rFYdgWG3tH8KrbtcsRDikVEF7EjtEzCkFyzybrCtFV0Euiyn1QTuRDrwpfBi5oo1YkbpdGVtZt3vHtv/syULmXMVwd/zjddf///jFGEeJWEPTicbDg/t//7f///8W8MMlBQH1HEYCRgmA1Qkr2LrDFGta8Wn/////IeX4KxPnafZkKZYu4Q48si1kRYGv/o9xMA/f771NkpxyRyIoFW0n3WNaHlAD4SmInUk+yFlReRpoOCDm0gtoukaB1m4IWqzpWWZ42oZCczmZVnMy5alAstzCdckiRULm9ZTJVx8s0dFZUznBO1qmUrA+PRQvnM7Y0eMzqZOLTczxYjZZywwxHTi91iymc2N+5NW4tW2iS//uSxJgAFjlde/mXkBOgNeg3MPAAfNPviSz6FphmznWGNT0c3+J74k1z9e23u+Y9u5re7J9wd5pEh2YX9IiKO9WMSWq2RNQ3KHLHqZi6T6HPoENrbnOsRkY2dJH6xKRnfu26I6xLHcsW3vP3f+HEzz3yz1CK5Yhd9brBELLcZbJ/v7db9s7J6o1EGjUQfN7hr8nWtabAxNqKKD9vbA0Wa7DsqrSPHssz6LSChKcTC6P5Qy9PRtEjnh5VWYr68+9U3aAyYvG22Q36JRjHNEYkZENBl/hPtZ/3Su6bgqNnRJ1mXrEZtfQa6ze+s1zmLDjvIlNQIn9fb+kH///N97xKr9x/pgQxkYkMgxM29t6V1cNc+Z9R7419f42qLPImHkRnf3AcLLYEwKQX///7v7fqVUiZd2eHeFMkjiTkQKJUuOwWJgpks6a4LBDxIOFxUaCsnLcDABAmhFTsOTvg4viGJBEoSTNHHJGTBcEccJbpEQaqfQp9AjSumRPwEOlSLcn4717XqNvbHmXV3TS5xa0gerx8zQolGbDJDfPUUkZ2pkgRYf/7ksSRgBYBcWm5h4ATmbrpPzTwALjWV8yqF24bs/zViMGLfPbcarFtSskd7aC+eUYo8LXba1IStvYtH3zqBhLs3ruLaZ9TKxPhKQVywyphjY252po8Txb1lZ2GLdnlmxaHWzU9YHNWqRakXpYb682LY1vH+s71n/WJL1/////8LZPLMK9FHRJKsdt9utksjkjikTZaEZL/wo7intEzaJOaINLfRW2OKrMYirwNlkg+DiVmjYmWHuOyP0xVEgvpS0ylLZZWvkuJpl+Bi3UQo0wdmMB3H1a2tY5b1F1ffMzNt/FtsQpWVbzNacxowUGZmf7uTtm3bdN72ms9FnecKH4HIIdtavvt/SfmZt2TNjA848252Jb687h5fd+lZreb7n0tWZi2vzMzmj/EvfYck8E5QAf////E5d2eamJmIh3dWbb22StBJuA0QqlJrrfngFJsiIE19LYDNCYEvFY8gFAKaRfJAEbgGKAvACJA4CAEJCIRslXDNgPEGA2BfLQ45pOOyxwPJbk05LhSdEo6HstK3wLGLdjl7Dr8/5rZ0rVIyoD/+5LEjIAV6YtbuZYAEsasbf80wAKy/mnr1Su2y872wwrS8bDnQoimZnP2dWzMzMzMk9DItYiktdEIquZuTOTK3Z+ZmZmVVpHIxPcaSupVrEDbO1pRcFWAqVPEf9Uk7bXWyRxJuNuOJEJWwnSyRAPGQ645iZ7hF+Q4A1pYqV6Q7Y0rU4F3pMnhMTiTivMqIaxkmFK4l1Y0SaaiOrUiuUK+qmJWMjastaniMuc6ZGVPb79iY0ezZX3zioFDqft7XGwzrLuZyvEd4jvoEmLsEGkWaBuIuVdrStcoEaEn70nkcYWmyFfVO71NqPTMbvTwg9jwqXCHLEeIKFtSwGWSFJGXbAyR3FCEupWdUxFbEevHKCrGWzYoKO2VyY5pNuK9tlbVJNCinA8bpcP4ryBG0KPeDEmaCBr1GwBRRR+LtohzSqKzOzvMu7o7LtLG20w2G0RlkJECcB2c4AtXb0Hw7QRafiT8zJrp0RJjbftxZoJjKS27OLREZbEpaXssRwmiy3nkOlC3imSOKyalzelfR45KdOMUPyeX///ed67+z6CpN/UH//uSxKKAHFWbQbmngAK7re3/MPACG6b/j/d/0wiyUEoIOTxFQVf/j5rj51ims7tq8fI3yiRqGoWhhfjNP4SYeOPj//1/j3+/////+fZpGIq5F9V7eDAGaFgMloiO//+v3KXr///6BUYEABs39F5gdBNoTqTHZDAb5MTgBnzxQ03rBGqQAfzOojCLGnn6hbR8KdFsSvVbOlGbDEdB1WisCmZaMKtenMpcqLW30GjtUJ1dQm+DrDnR++c9MbGsIyNJi9mFll39brvGK5pjMezpiVS/paeqd7JAhxVOvsUa02GaDKuEVGJ6s6c2h/ljAMi9b8t/EtpjCUt/3p7BewdUQcJ++E6UdXniMMWud3tD01ssWtZ/t7am4tFSebiwLM2mJ6oY0sV7eI1BIldumf/pVfoqBmE+////+ILC91rG/mPFz4kTWJf////jUHV643bEH2z5ZUnrZLrtLEpHG5C0GhGVYKNVt8rJB7hNyhiOxqX0+4IzfuVgCEISEAMk8B4qSzBrC4PhNecMTrnK7oTXP2fh80bsdL7NzDNbSa+H3xkwb//7kMSgAB5CKT05h4AKmrHr9zCwAgJx/RHfPbn+5t1X3Tz47B2HHOmm805kvj77JA7CYeJA+Drg5cL/D85/3/FW/hA4bm9oEgmDrP6zHvZu//bFRMN2/99ZLD2P4+Jk80OUgoc/////nwICAEAaZUp4mImZdnZn22tbCIQDbPgeb8m6zhE1sjyYzBOFqlXKgGABBGtVja3mBhZoZoahKgAIQmFLCfRjlHRaBtFwtCbR9DnEmSJeL5NF8UILESo+iDClh2jnpF4dx0soFIuJlgMihisC5FKinDqjpLRgdKpiUaZ48ioixPGRFhzq+l/mJwWcMqRFNIok79v/yNIqQE2NCDJMfI0cP///jMlkbxistE0ovLMj+PESrudd/+SJGe11ujbjclbtiKTUrOgBoqC5h5SkxsRdhHVWEQMoCPBzp4tqhc/q5J2pTXOsy1Q0sKwwHO1LlPGM5Keg/Dia7I0tMwT9fr0WKr3yuhPpXCZmbWdwLfOrmRuUlGJOzQT43t/Ir3rK4w3sOG4skaI+a7MOICtzEvDljR25dvpc++mOVP/7ksSZgBYJWW35qIATiTGodzbwADMObg8qsZT7usZwpBgXh1somyqcZFxJFmjMrC4Tqea0D6wxPodW4/2+V3BYYC7iPo2MxllnYtwXJfeMrJSsusNzKvquGr/CiAs0ccGgaIx7wEHG+eP1oFkoc/+mDp1pOkMph4eHZ3ZmRPZW2QiGS0ich5NMzKDN8MCgo2rsMFQ8uFaaAx1n4YZDpPVQuXh/pyQ5kIcnhM4aiwXc9SULC8rlfrcB9qFDwnDkapW1mOzWpax3ScZVG/Z5YCdRF5JG68uKePAiKya9sRoO3sT///1Y46jxSSJ2GZTJ6dvjMbh////1RDjqu1Mv9o9giuoWo1XuIyeh5r///r+ZQQ3N/vEfGvTVO0MravTTx8TzY7NxuF8wR/2/1slsbkklrTbckhQ5vnYDs2HksWMA0BgIxwkeQGaDGGFBiFgAQmBxBjYsHL6DbfkFDwJIqoROW5NYNM8A6xdzFEVYllxLk1HWlFfAbmdkPpwZj9qjUQ+X2aSqHiyEsfqdSKdzWWaNBnO9nJQbChQuDIwNx5KyqqX/+5LEloAWVXNr+aeAG32x6rc08ANsBQYZ2B8wxk2oGOkLHbXpdvC+Nq2DBV7LCrFY8xIaTYop+ocz5eQMxEKNqE5befUloa61CUEViYI+d0RJ0rNCRM0BnNHc+KVgK6DhVqiKuY7VAi0jTRKRWBnb29blcKM1o9hpuolZrrbbbW5HIm00Gi2RtV5mmaQ30487zF2H2ddyliTS7aFzbGFynT6samZgjunifdKs9kIVO3r/UNtVdo94kaN5YcOO8vdzh0lh7p7zamd1jtp1ucdq99ZrrHz6UgaZD8VpL0NJuhHvXdcUv9f7vv/caJtwkeMycQiFX7/+vq///9/XGlMZGWS/Tjg/gx74/x/v///7f5tSt8///PeO9P4u3jMrJq33Hf/////xOA6VI8yamoqZiGZrvbSoASCkQltYIleI9StGEBBAhYVSpuLLVb10wu+teGDJelhOOAxE/dqBIJEuSUXcUfLK2w9H4/mdriS7czG89xPPDrBzK2P3A0SAp8W00YsKJGrJe8loOdwoTNLa8HP//+vv11msJDvCjsTo3v8V//uSxJQAFfGXYbmXgBLELKr/NPAA+4c1s/GPmXXVhTK62mKFGT07DCxX//vf65///jb7LBWJ08tMT17ChWg+u/C2p6DG39R7g1F57/6aEAinpZd3ZVM01sruybkttPiDlwPlXiuTsu8heJKFLXKYAXHAQ5lEwrEDQAApHfLoImDwHAYkQljqVARIsRPG8ZYcsWkQ9wD8TsEEdVxog0hb0fB5RPD485KqA/HKh9Q/YPybWeUuOQcvwtwsmTg5Sdnic8dMzyn8/Kg4Qzn4mU61g8KVX0eFV9IvJqcS4zCDTpCXgxzRxR1XN62P5sxUji5oqHkESto9oVrxtGJoW2zRp5xxutC20Pzr0SyiZ3bt4r6WTAsNpqK7usKFzFflf/6/+kk6tlW4iIiJiJd3f2xyNIipRs/TIOHk50oLxegxjWnOU8rX3Co2mNxadDB/vkuIVRVq1XtgpaMFoXDHM/U6HvzuMkfB1LB4u0OT7e1sFLVo7ba/eYffyRPAthXNclq03m+4keBEVbYyZhPo7Eqv//8+/+n8dn3E9twYrFl83//////7ksSqABqxmUf5pgACtq3ufzLwA8uiGTHRXcFPs5L1GtsOoOt5rCpev///rj7Z5/NnbJEu8pqJpcVd3liQ9sImLr5dVVT/ft9223K7/xVryNuRG5YlaJu222UEVrZE1TMSEKAWFwTL4fMpD0MQskTS0qxNKWG+gKaWMlmxuUsyi65YXjxlXCsbYu2qMxeNbbYtuMKM4sumZbY3B9SrDKzZzExDiSwmLFoG40KDSDesB69kuwz7yklVBzWi5xKtRmzx2yrVh04zPpXtcY+BjN1cYp9azVKy5u40eQd1057V8FcHU5zRq6k3LSBfEZdKK8eLptti+Y9t5jKyNSn1qktqaxi0Lef8+TMb9qhV3/////v69vr1zmmvCBIEPkbAg0XiFTR4eZd5mXdWb7aPNQmIeEiJ0iRsaTajdx9YtMZRmvemJc6hukPcviVGJsXjA3MjZIun5opBlzBEeAmY4FMeVTUgi5a7mhMUy2d2XQueJxYOMlT/WyC79VA4i5aSB3XstSPTQ8lSkJgFoCZhxjBjsJVbfWg7LTQ0GeqXSkUBhCT/+5LEroAbse9FmZeAArpE678w0AFDnjlG8lC+bNWgnqobvToVUPs0lElpnTdM0JMprpopf////////7KLjN92TNFjlgmlWlNTRYAACEuaiirElc70/GXvlj0xW+/MVuTkCh0IFHR6kXRbR8kGncVU1nWrZMkHVquzXsUdDCxzN8V/3+qqqrf8r/lC17B0DYGxrB0LC0hyAKABBcPBqHoquwsq1DeUdAdADAAgAQAYFx0UzWSHIegARFgOQag1BqHoqtSSDU03VViVXVaVihZmb1/6+Za/vhmqGDoFQjW3///9///zHtFbFCwdHdTQn5DALjSQAN8GGONFuURGylYGXUboyCMQK+kVklS/oGZ5VOWOJWuWZ2HB+HUujCrnH01j39ZYtdnaXQYjFnjhSdcVPpx5y0zUerTmOdZ02PS11vg+aVEOHZO8wKDIiHR4OGG0jrPMpUN3jsNB2VUJn2rGix402OpNOUES9wmXfum+7g0USlkn5jYxCK2N4Z8/UbuWM+6qVq4dVTJ50cP/qPv+7uN0ylcK4fNHP8FdkkdIqmh3//uSxK8AVZH1Td2EAAqwu2cSsrABiGiGZd9JW4UEi41pZgOhcDOfGgC7TZA5NK4xDFfrElDH4RSjziradeuEQnBiIQoHSuRKGMwc0cb52G05PoMJmswNbaP99mV46SUSrPSlVYWwvFHksjtO+2b03SNqBEo2HIqN4g1+m34tb2xfEQ61G53fx7YfZsxQYM3////OhCGRRtUTeIDxk1nMKNBxa8m////8fuDyadC56TP94ea33FPIapqJarDNPbwZaQTttXpXJC5YlJIkklLSe8qFzOrFbCPKpUpVblVkS4yxGClHrb8g0LYZqT4czmo+k08hEUtME0TyOIC8TNwqGotRPHQORsrXi6yP9jhBWHnl2MtLtoho10PNbc49g4RW1NpzClObfnq42caQtvKKpgKlxIveZhlkliRjussLOWwcU4lTtVkVjFFX6wx0Om7iVFy2B5+1+cPazgnnpIgNDZQhwwuL7XeGxbQx6PIHVrq53Vi8kh0jjhw+ivV3Mrkyzs9MzM9MwGv1LycSPq3Lptrdq47ZY4UyGTEhYUCjV6MedP/7ksTJABYhd3X5l5AbLzbotzDAAC7FHDttyo3OZ0kNtde81SQOvHUSzY8NhqVjwPoglyyaOD2tTR7H+jdA496bzRIkmp9NEqaTqVR3n5P8mhUIY5NjX+Gc/2/3ICGPwJwaAN/38Mt/zff7CedM2LJGjPmK7j+uKt/vYPhPWNAS0nJHCQN79KIplx1X+6v+//rNhBHThPHZkhOEjI3F/////h/rFCb4d5yqzJl4dkRrfJiUCiCizjxIeJjLwRqZuI6hEKADvJ9FAC+MFJckoAnzDiF65DuOoIUPW7PtXHYvOKjUcrekmg/0s9atIuLRiQ1Wue1WuY0Jre6dQnB8/XlInkOVsd1rNXHWmZvZ5s47chS5ezQf/n/f+v/7WXL6M3QXBRV/g/wd1/1v0ru6fWWJudqXSmHkYS1r//Ou45+Na/+NMe/yUltVrW0M1m5XUj1zB+LZ+8//OP//a3+8Y/1i/r4k/9f82v8QocGLF////+vCf2KeFP/qARlVYzVmdWRElbkhLZKLbDOqMjOhAZk+WKsTgRphT+uQ7sHyd6rDg5D/+5LE0QAU0ZVluYWAE0o66n828ACeF+OMxlpvOeIuGqAmz8dq1/hXuW2BhVzbX7kfR8XgRWaSXEa/g7xCqyTx4+rPJavYDN/qHrcbW9/Xz/it489NwH0T0tSWkeNqse+tZzndcyUtu2PT3iX+cZze9GyHiBSlcxaxqz5xqNTevXeN+9NfGfbN8018/5pBieNi31ByaC317P/6v3fqVVqJd4mIl3dm1tkaDIZEQAe8CC/V0hAipUeC471scDEhYCWJjvY7yoXjB1AQzILU7nJlQkhp3HarmdCXN4caEwX6rX0JVqhXbIrIUGI19t929x7fdhswOERDz/mgTsN4tPbdtx6PJkPUe/hmfQYuP///rdFW2RICsifG4W66fb////5OzLnUDx5hXwlwdD6S39q1ZaRv///7fyotyiKhvc2ROKhRqPdtWz623m0uuFYlffVxyJJJpJJJgkFSQ5HUYQbPSkcicZjklxwFbAZskBRczRgu0CpgcTAiB7WlJsTUuexRVpzKlqw20KLPw0a5SrYf17oea24sXYEwKJ141SQVA66o//uSxNsAFiGPS/mXgAK/Li3/MvADy0iH37ls7CZL7x1ajSrNvkM0UKgCNQ7C6STw5YpZp7K8RlshiOo129Yyi83VpaSpfxrzkE0j/bbJjHdcyh195VQzMc7Zq16tHL6Cd+JUFnDGibGLZcnCOU91voxyllQcqpWeL6HtLSX4qLMm5fDr6v7Km5v7VnHcgt6lXuzA8RrxGM9hyB4Ce6Vajcktx+JPs/EXhfz0s3AsCTjNXsjcquX6DuHdV8bOEW1+MgyrZ///////ll3dX89ZUWrP3cL1Pe///UssWYhXqFHSW0el1sjisURaDAYEIGibH4SYOznDbGH7eell3bLmRqSzS6EdAOAmqFhjExGpPFCV9dXMZEnm18HKjmYiSmvJwSFsFcTyhR1+nXbfcz/TuMrpp2z/8YVcM419dPD8+NY6Uv9/zq3vLndf5daZaiN1x6M69fbfPP019u8zKjHF68Iw2HeM4KqUpDvrv0rfdt/Y39KafrFlJbvTrzMzOS/eGmNLf58MN//6P/xYFS49RtYuRkId25qnmpl2dZM5UmAQU//7ksTxACQJ9zm5nAAKyjJr9zDAApT1HGLD8GLlJSLAIwoQChgCLgbEasQgPAQcCAxIunSkKISbQNQgpYTwAakoTg/SxEaF6k2EyFyOI6C/AvyUnSynYX9ncTBYYpGY95MPD2gKpdL6RZ2kpLIl/AnTkSsSqvT0vspUa4IaYC1T1krWT/Ueu9eK9j5UMSETHf3TNcag617/UGmFIGE+L6cL7TkcEf2Zdz43mQ56Zj304avboiPnCeLk/YoKKRQapCtndfG8QGaLEh6hxYsdCc2768DOcWjMOZ2a1H+erZLW3intGraVpX+eZO1r+oQGKp3i8lWdFTW23VNCkVwJkvA7nAWwyU1qSRUCx2KujBMPOvDKcooUWMAcBY6IIB8xSJ2alQtkSHGbF8npsTxRSMiYPkcYIkcXHTRUgmyZLsfQQKSZeMWNzpWY2TLxsXkC6VDE1MEpcWkmgggnemkbnGUias7UDR1LRTQSQTpIGhw0QamkuaJmKA10DdSdaDKm1zfWggeTbSOoKZkmU6KSKlKWhQXZFJPSUcRSSNj1PAnqQyj/+5LEzgAc6bdN+aeAAsgxKj8zEAGIdldmdlVDskSRBAICIH8W9JzZ0WJvuuBkwYSghaSQBq1Qw3Fp8hhocqEFzJyZbUZJAjEcVKvLDyiIR61teqqdb+qKBWqNkaY7diKmYsklaKhvQ48CDn9XMWarDTOv/EZ1IZCb3rUrj6xcf//9Y2xoal1eoVtk/zi+pHye///x+JoXBUEvZ2NDUvMyqtt321lrjesW/////6EOnOh+HIjFZTVM+kDF2V9WuMbraMeb/cGAQpGIWNP/Br56dUwdmhmZTVVRFtslkkkkltN0hEwZsVIGJC56+jc+IcVNyTBw0xwEHXDOiDNpwNrCSRrAYNMW1PkIQHBjMNsniMPrD0T1MGpZPNMkwpIMcyicJecGSF2r0pjccoJVEsoZeJ1IFoIi8kA36SGrcguS+7cqytuzCpBFt17WFqU1pVUob12tO27FvV29vlLT3sNVoe7K7vJZFp2XRWGq8rrbxrW6GrMNio7F2pnnlKtzsrmLs+/MRx3OcmX3zqQHZu2aXO58cgyWuQ2K1bnIEjUsjdmd//uSxMeAF7l1Y/mXgBPJMyr/NYACongZU+kk7jTzsal1JLsMJbGHjeB/IMjcv7jTyy/9eg/tIwZ2RVd3h1VU1maiMQiFZMUIaadovKEu7SdSqCv2GoDWbez6XVqGWAqDTZDmRNR/nAaTWSVMsL9wnYrzRGRfc6Q4L5yjt8sB/PZ+r4TNEixIGZ4r+l7x9s+I2YTNbGM3pXN9P38dgeRPnEb5XvSjyma30dbPdPmmq+8iVrTVn2I18YzW+N018qRDHA/1XhRx7nQyWgzPW6e3g/2q1Vpne6emPmjIz32r2f2pq9/e8bMtKvtlgRPC///90P/w9xKsRLAG22tkkjcbjkciTJLcA4895mYU7pEU0oADDFhAxEeMYG0DhI5LfGIBIiDBIIS2MJFw1IUIRaQI5FH1Iki/O1EPkgqtO1lDn2n0iStAF8MZRJk+TBQttXCwunjmww2XuLGcqdJ8+VKlXD4fUNid5YjscXzlHY043wkORz9aULCplhTVvIp547grmY3mpVoxDmZQ4pqd8xesB5Mumplb22O3Ha4MS+dN4vJslv/7ksS2ABgxiWf5p4AT8D0p9zbwAn1o+M59pS4s+7W+fbfcn3MNNjFOBzYZ4Kh60OGC8hwSfvYkkWtm1vYjytfLoz5Fie6idohiU6k28n+M7//+a1x27GN5/////+P/8f2nkv/qtsoAWaxySyNu2SKQthItkefaLsZl8cFzgEj/y9gCB9dpNAwyo4AcHIkpyywM8SBkDM2LZULCR4vHqthcWD40hcFJYLY7n50EBsUS0erDKyWJk7geebpY3o83rd71eusbS47rNnIHW52aKYzw/es1MRS/6Nvv6vY12kL7/X36RV7dvkudzMWQ0pNb1lyHsWc57B5Ctggrz/QdPXnMmYO+L9+35N5jj5+5A4bu///pMziZZ3dndmVWtscSCKSTQH15cAmoyewT8gAQQjghgvgJ1B0LL4aVa76g5e9FJpAKdDTfH+TAD4zNxejRek+fIenEAqVtySC5NcyzyQo8XNDCZnqfj9jetbLV0zKIcwhoFtR9hU2G2NvxJs79HquXJ6l0U+M11nUL///qBUk8GkdMijYDT3hi9ty+D/7bx9//+5LEnYAVgYVVuYYAExutbL8y8AJXFIQtBRas6MIWh6gUzkua1zWqsb2XP//+L48J8T9EH8JopVCxu3KJDVrPWErt5o+Yd/9HUqpv1QAYmImFdEZFVttdvunU39hMkIWnJAm/xsoPp9BUHBQHmBQ+YGDBgARonGAhA0UFAMoCIKGQXAgzDmCUg0xcVzVSlsEKJQqE4RSiFrOYuJgi7BGUUuRMhPUmXxWB+ngcqARosJUD+N0kR0PDNdpI33x0luQ6VwNIbx1sKhSRAR1qmrsOFC0MVuE5YgJznYYqebXA3SwGSdRfjfhN+10psjus91Rvb6UdqmMiVdCT60/N1rV8rtzh5ePXIDcyODyZ8+21QWZWkt0YyaZ2CC+lgFicF41zLO4ZiIRo/28uigZkMbO/cThYEccx6IpDXavvhy3tFjdFoMo2zxVa5QpWd/GjreazatjOfqWJU078ih5sGUJPfe/WBntSmf/9rdbXXrKzGGQyYiJKLQPoO6RSLyiAcWTuKE5gQjDX+XasROyBVopW7EmkNYWZdIbDX3Z6JpRwmyDg//uSxKqAIx2xQfnHgANHMqv3NPACzmRkbF5Oq2VCH7HPkfA/IaGD4waKpVzVaSNGbXagQtjW3AlcZtUqG5xrM+5r7LGYkScWwDIeHw+fZgsMT4peL77f+5cDoiUUiohXVu2FxooldrO/n2j5roMM61Xm8d5nyaO54z2iwWJmU07DX6w8xqlNf6znNNUYEMcLwGRRv7xPN11uEwsuH1oMVhZ///4IO+AsGkTyEiu4uLZ6VnRVk0ltwJTluAZdsia5bYPKLfIHiIMGGg2YaBZgoTrUMFhow8CRYCl3TBILBQlRgaY1iGVNi1cOSFb8sd5vn8QnN2apKld2lKGrsMmU0mewhwLjKXBfVs8ek3H+mVSxKHm9gdsS+WCwy7ucGvJUvT07NShyXKh/CWSpz3Dc9qNNlKKz8wudp8ql61S4wr6tyd1OrIdqD9Wq3fqO1OUv6w3yaeuW5MmhTo0laN/ZCxX7lTca8DW+yvCVIrM2nKWWximjEYq10Kae276DKtqfjxrMyrwRD7sNfhqrQP8o612BaVhs7ZpXbkTXq2NJD72Pu//7ksR7gCP1uUP5zAADBLKrNzDwAoLYoo/tWW26i4ZVhFf07Vrf8rdz1f7uU3hB9p0XUgSUub6RDFjJVizIJ8duu12bttkkjbSZbRFXIpTfHqYJ6g7zIHEznWaOA3GlJgNoaKsC8TgeZl0nWIaRNBfIWG+MZviq/OPNeAjySF6gqJS4b0GjkZFZEIZh+sjHAq8eZqxQXr2az83U2xpscGH0WtnsGsWWWLD3EYFA/dQmTOZ9vIUvp91rSHJiWVn6WVj9cKiHjX/3/GxrxL31jd3kvRqFvImKKCKzxZ8N1NW+tb9N6+ZN/Euc43/b47x5Ffv4/mj0kmjgT////+jRvmVZmnh6iJh2Z/tJY4kki2AlDSpazQc6gRla0VkOeApikH6Z4whwmaVDkLFwX6euDWXIDlZm4Kwua68YjOmTSyvMRqL5Rl14JuL7i0ogeWxGdh2ajViU9lc/KKtA68SjeOFNn/bdTPPC3AksibuNdcaEZZf+W9Z/3PX/SzXySNyimlct/9Zbx13H////X+4LxRObiErpqWMTM1rP94/v7+X/////+5LEUYAXGVlx+awAHEM2J/c5gAD//P+Jz0Ro69a7MxCvKqWoBgokV1jJkbf2fZtJJONtqJJJ205OQRYiG+wGqwa+bJEHggYqgfQDBRtHWDgCn2MghRpBEhKZCnbCxozR28fRhbO7tqOw7LXrgZm1JOQuD5RXZS787H16ySmtxNlvw66uMUlkiwj8/FpTDk5IZqnm60Xn70Qjcx21m2zvP07T9XpTUsY46p4cmY2+kqnMMsqGHY7BVqT01Nbq1ad2a2c1X+mpJVLa0ep6CD3Yyy1JEz56klExOyC1T/K09IzYgi9Dk6/Evi829dn4cj7An/azA9STO1D8qicbqxmCpDGH9azL5dldlMicaenb1p1XgZatqCKbKOVKa3SVonrmP95fywzzpQ4Bwwd9DxwPngNEod+fCC1wo5aaQziJmHZ4d3Zl31rrcQaFaI0fjTa8LL+J/IWA0A6oABM1oEblbHSts8aOaMATJiQh2yylo2XQ96uVXAiyMxwVfwaMNtSagvTnXCChJ6Ot8l2a7m9HhzphYSD3WdVhRt19LZve9PXa//uSxDMAFa11cfmngBPetik/NvAAshZ+cW9/901ExSdgqoIb+t1f/j+uLeJrf//x+qF9VzN7OqIb9jc7QrfH/r/h5Ezv1////ZFt4yR/umY9X7wdCYSVlf////2gAzFRURDGzmiuW26cJpT/h3dbN1AYWBy5s4jCJeFQIuiYYRBxCMACHJxASBmEATWzdXgZqpWTkTceg9i5PGEsLWwrx/ZeM87MuDkiINCW5jcU6jZ19ujqZdS+CqEWoECaCtV0FTu1epWFsjvW5va1GsyrkyVDBmvivmhQXr1YV0PGb58E+JL7hUxh8r5PT7lpAgtMBFlteQZYlbgISFQsR593xjIaLfFcW6izArtsD0xSqsNULqtnEXw35imNwxAwS8F1Kg7Fek1w3JFTQFYm1CYy02sSuM2Cu1RWE9bsKlDKO4fsxT237/PmhIse++tQq2/8NLRTmiVbZJZZbHLJG4ymYhGil1sjFbLnbSq20pSUcTPhT0ZvFS0cVFPpjUeM0NmckisD9T7gzsTNGgwokkA0keqFe3Wa7MUsONKnFRd0ywndMv/7ksQnABZJk1u5h4ASvSttfzTwA+d7f4zvvI7xiVm72tnO8avE1TXpq6sVio//17Y1bHi0xq3TiGODHCcGOei02VlvrK+ZFc61j0+/f9WTXZL3fx8M97v7s+6/Wb/V/m/8eHbef/f5whafUc7P9a+4mb/////Pp+XZUqIl3d3ZnZnu8tbjQSDgNUCZKRicihh5iVJkRC1ysS+DkoVhAdDWRuMzsHiOskCFPIVy7Z2S3WDQXSIFQWpqLg8kuyCyGKPSSnHe2RDhBTjifyIXSkSx7OK5hIRCxJBe0o3Qq4+NwdrDDmwuts1t81zbf+NRkUJ+tEiLm2row/6/X+M////+chMBdl4S1YSm05fGc43/um/////+nlCuG6SNE1ekGnilQ0gFQQcl2gELmIh4emZlRNttrtJHJ/zdAHtE9rei4GjBoYSHBhtohhgq8UUSUCDQIJBwcX3B8lMXkxhGi5GCXOIrSwP0KPxu1BVKhTKlUbdRjo5n+2HG/bmFsLjFbXTk1q2O2quOsIyG9V7ifrK4HgpZH7/KoeucCeBG1em9zZf/+5LEPIAbWZtJ+aeAAr2wbb8w8AK0zuJdJYnfxIKqwq5sd5FtAao9WuIx5dOOEzCreJJFg+hy3njNbu0Z/V6ts2M6k0pdXcGG8BegLarZYjLAYHJW1q903PmR7ePCvBs2ZbYDUulpjXLO1x3rP5+xTxsq8Oq/oM0l2l0iGd1Vl1uabLQaMaHk2kgNJ04kCy9TVYnSweiuBFrD40WwjZ4p5ANzMsMbt23IdSjn4lcuz9V12Nji5n38TWYJn6k80lVNWDaWJPEy2PKVxnOq6/+4993dM5+J49T7+N5xb3vnWfrFHN0o07GrFbIv8G3/zWmvun+d77KtFgXTC5uCvVieSkOslfvG9a+4mtUx////2d+rIrpjnvI4RMRPf4lxFxF//9b/V/VVZdttttlpBuvGFB/PkIcD0wg8Bo05UUmtwiHnkDFrFgh93GlobBkKJPHYSCsexkOwPZMAIG8InQHQvNDAtIdxw9csSBONx0mw7ji7XIPasalx0eCeccNqI6kzXMCpo3HdInK1qtZL9yR461G6P1bTVpAFZPWaw42WImLo//uSxD2AGyoPQ5mFgArBsuu3MsACdbpzC0x2j60d1paoDZUXMmLuUshS+ncrMRQJohj9kEOoelVSEHpE3XXHU96xsYlZ6V2ON3uMv8aCUeh7I4lHuakEJ3zFxx6p11t///2kmf3fti2tj///50l/tdfkahpaWy222yOx2KQxpsSE4wY0Rlz4ktahKPMJdR4ZKqCC37rtMslIqiPd4hiGdmKklKBeXNLgbMsF5g//DdFp2U2YFaDaFlP3uHeqXLsuxQYxtu9YkUE//yP6UydtaKekwPHAbn7/37MYXNT0t1m8P0PMcJCkn1oT9vTNmdy2/Hn32e1ziYscP7+sMHDP3kyNiZm3Wz65j85PZ1b93bu0J5m+sc5Y5c8pR8/////4gd4YQjeop2dmWpsgAAHKVqYEj65MqaVBTxtrLZe9EBVo/AltCSfrNW8apHFSNl61iKu+95rM1r2X7s+a171tF15ZXRsLvmce9nrftbPWxc9tZZW0XWsuOjJ2vZ7K2qUyfMXanKmz0z5VLNHiqIqGBFYZKjkx6Zta1v2tZlpd9rE1bf/7ksQ/AFXBe1P9hgACcjvnUrSwAY6MjI+OjIyXVmVq3stabfWq1bWbWuytWrXegqDQdksrERFYLREHdsSjYh50FQCdkga0yCAYOucsyJJ6qrocbE28ggpsEslkrwf+flxWXjqNlujRM4w42nrnzw/NGonE6ZRiFHHz7c9KT9jSlNG4ppqso9G2tpx6IqJ23cOudzOVpnjeyHRfsefuG8tROSx7Vjry6upk7b4ddTs/eap0QQmKx1eyN7j8Z18cx1b6l0/7f5bu+ar546n74ffzP/P/t5d//+pG32tCFFLTvypVWol3ioiIZXb7aSxZiI5odMgUFowKHCyoWHMxhO6FsoXxSv+90pUYdAdBPjMewoi5cIzxhd0rCgs26qcW0l7tWpLV4TyNS7WvNF1BZidXYNUapol71bJWWNiDJGhYpe0R/aJlvZmNZVVfnX9a3jTefVb2hwocq8hDxhQv///G4MT+mNa+KagtjhSkN7CVFGO2a//+e248+L2vTW7x87+YDNFj4iXiq+0+cncqCsRZK2u22tjSUtbiaBRS1xyRLfn/+5LEYAAV1XV1+ZeAG4g2KPc08ACYGO+a5GvZF1OhHrJoFVC94VpI+peqaJs6FadJuxi3REYp1poeLeZDZNqAwuSBmY4bPdiP/NmtRJl6fuHcKLKrIStb8umBqdSQHOPpqeOLS/hNrLVmZoVo2ZdzfGs4tXWfDjYyXaEob0rF79jdSW9cR8NseCXVSH9JZ/VXgHCRyuqPIdbXmEfUD+TcOFPnwyBT8+GQlSCMFKFCehlJFLF7XTo7s5YG9whsUDS4gQpotn8JDfqC+gQ7KF0rnzdvr8THpj4zEWcLfJnaoh7Piu0jXUMnhmZnZmZlU9ZZLU4IxYAH6eHm2/vrnGrlkRCKG1ga7K1dUKtjTCkhFXiqeFgChaH4XqScEBmyVEI7MwPjFq5p3kVVY5JETVn2ocWE8lqVJw089aH133VlUD4vCjNZe/E3RsdV7UKc1+52fz80m9LbN9p77V2nO8mRPnlbwM6s77+IK2kW1nOzl2S/jmUlZW55D3KY/WTbm6R7lWayxSd3fmafd9wTnHn//////lIYQZnMQ7wru6srLbm4//uSxF4AFhV/YfmGABKiqmz/MPACkwAACSnRfVLaR6yXIL3ayKFSpQ7qTb19mnv63ZpsrzmjVJwa67hbVtZHz0zyWqsyR6DbVSJQhaN1vUWrjtmQlgs4RDuL6TRPtjWoWBcrL+I1x4r/MFyYZc609bsxHm/fOpbVxvON5gxYMNliRYL7/51j/P//x/8Kp6+rNV7EbWX11/v++v////j+RlRsLtsCDScOWnsU6/612NOiWhUoySSSRpEAlFJtklJSQXIRJIp38MjgoMQnNaX7LWLjQqVsSUvftcjHz3T6QcTdUDA0tqnU7Gu5cM8QnUBj1dwYVy1vbIdLWrtdL1IckRkjsDBIoo0Z4wwG9wUr5yc5plVM3fblCfPYVH0Vhg4cMYcLOOM2nX9RVEuKV80S0NOupqw8xY+WHSlYWB+ncRa2CWqDueojFJFpHEmh0iOlnEO9laXFh0WLKvNJdK505LuPKoYb2055ebMGmtbhOWIFkwnzLSr1Ux8adR9Uxb+DrWN23qrrWMbz8///////6//3fX82P2Vh0cDS5llV3hWVnf/7kMR3gB0p80G5l4ACkjBufx7wA9nZ3T6avMtGIVoAhCxB/FYJANp4hrgwGEpouojyfvKqRGqGSrdAZVLGfwNPWdnqkB4HQ4QnuMyzsbx4r4TyMb/g+8GTO91w5otLqBbOSsGbNvm/pXWqQGTLIu1H/a2Nwfnd///LGVh5qRUSVf/2zq27Wp/r//e8yudFe/3Dj0Z7VrXNdf5zr71r/H///6gYjocKVfxIcelNU1qBGhcOlUF9//nY60ZYk42AQEUjZiSIiLd3sOSESRj4OKQyy1GwSFpDSppbA0qGuDoYmZiMR1Px0EGTggjgTVwrOxEI5T8daMra1JByX0EwHN14dVsEcZtdllKJPLYEb0ZjWi949WXTLzYxLqaX72htFiEv7o4+rTjlS8v4apz71Wl5xidhr/r0S8gE4+bs1sIFoHez6dDNkTt40tW3b0WH0WLSVCTWVr1XbYq3P9fCpsm//mp5W/MmLWbN3tu1W091N+f36Y1H2Mu/i6ZmZmZmfi3p9nsmOdn/YssPWYHCp0pf7a/bbaza2O0yCMSJY9hEqv/7ksR2gBtp6UW5pgACxLDr9zDwA6qXgJYlVPrFUNZOlbDTcFitIgslJfD3uLdBY1UP4mCkhI4hbUTw81G/aUYgJFLRNRdoptcj/QEZVaVyo1Y61G5Srl5iI7lbqU1u937PCzisTNY+Ye6VjwqRIcedgcPWIz7hPYO54lXKTLyJiJe7nTzX+54f9Kw5ry2v5pv/f7xq99/eKRL5bnO+NYxn7x9eDLJH3iuff6/xtyeXhxwBHOrSf//f/7W3WyRoIpNNAnaDh1Iuc05zn8VrUWXupYv9u662Xuo89kmh4vDpkOktyCHodmk6tmsMeSNVatgNdns1dKorDGQ4eNVU+Zma/1erszCrSCnN6qSTb2972r4N0nHKU5jYKc0f/vG6///83VlHC5MLQnScCZ/1rS38H//Fr/DcSMvjItMlISTSKsKJRN1t4taM56z///675ezmJ+QhCUFDfIlyjvI76aoBU+13/X7wkwf/v7vbLbbJJZG2i7KcZs1YnOyEaoQIDkxcsxA0HGUVl/J3IcUIVjtJZ8aygMouJfScqGEfyr5lZPj/+5LEdoAWVV9ruZeAE5My6Lc08ABjKlVluoOpmeSlSxaUCrQon51NSy7ICq0LZJHqExKq9GIUdR1aqxKZnZaNSnctMb2nX4yqZ3rY8bbzMvxLDWFmBIrVDaKqWEy2HcFjfzth+P4+YEW7em2luYUvBhPo8f4NJ9C9bV+MxGSJTbK3ON5a9nZWddsxivJjikY4sB6wfbu47c9viYZYs8Flg+JZDTCZE9V6vzzw3PcA5AKBUYLtT+Xpwah1P1WVuZU0SYhnWYl3ZmX+VusRCI1gOksg+mQA9TghIUNkSCFYd34XE1iROMwCghXZyYCfhKmtEwXFDB8K5xP9veR4zgo1tmXa4T08rhukhL1AdA9ZK4Seniwp5L5z/djc1YrHy7VMlm37rvFNREPQ9zPwyIv9rZrX/O/W/3DZ/fDw61G5+0Ktr7YmaJWl//8Zwo37Oya+IERnvCUOs2+PLI+tWFesbP9s//7tAmv+hjJrL+4IBUqRhr/////+mgBG7jIhphVYzSzFOWktN28jUt6d4u60DQeRBhZCAjoRGRBDAxfkSBFt//uSxHEAFyl3a/mXgBP6tuk/NYAAQCKaYIBK3XaB13eXauJkEBP+1p2IPzaFAbowRGpFY+O1rjqzsWvvq5VC6c585T2L8afZ/X6lrguTjW7jnhZlXJXWvVNXZTczrVrLpQ9S2K9JvdF3CxT1stWMrVx8X9hqFY8u3bNl4O0tnt2vS1KCK0Dc5idwjss+eRmltiJ15dU5d7SqAuras09TKxXq+xKkpoaVtpYg0qtD0XgKAYZabDuFyLQRF7lJGLFfv4ye/hTWoafSLSh74o4svqv/Ep2zf12x3/5h3D/y+qAk/LYpcXQz91CX0iDvJLrbJZLY2o0kEi2zwAnQing05TLDgBAkRMZlbMHs6ZD8XLXIBiUC2F9SRmaYiYqBVNqAe7cZz2CerRVNrioo6fdNjg+YkJZkZDUaiOejYm7QqPcQI2m1lteJPLrN4+qu2OX7iUlvHru9M5hx9bxWSuF3E+seFEk/g3/+KRLx4172+M9lziX5z9/MfG2eBEpv33qPj3xPJTV7+uv/PrLlK93rFtX+PND+G7Go256wAjSIh3Z4dv/7ksRbgBYRjVW5l4AbCq7s/zLwAmZVW2uRpEglNBlPv9WDyIdDiEhUrkA78sHL2pzuI7bzwwKEQMDCALUIOsbjQpa0LcitHmhZP2NUXepNAQJI1DnMuRVt2WFQmTAtqRrfMjtOODA9wiyS3Q5RYg0tSyFrk8ycJ4WA64Oa4gyMX/z9es+VQkyXo0lZx+CwqZVbgOz9///x+dD9/nbxyTjIrIr6BbNfBmR0a0HXxv/tGeS9Oo94uHWjLfMjGr9s+2uquV0GsGVWvf4P/+fP//rK1UF/fvrY243K05WkipbTdJWiA6wjWdECBiSIQcdC4YRIQoFEQYuYHAjCAlRIDQcODVj+ElXISQeJfBcztUjAaDs8VhRF0ZkqdBenh6oeJOtp96lUJWIJ7q412pTqU7kISBzJhItb1Mq1wju302rqZOMygUUFhhN7SrEUhbGoHFQMqpnWX1YzW9htSsYpTYjF+UuIS8r0o+P+iEzrTxomcVakmKrvd9vYcABXPhXfGYcTDa/DMdwGNPtSPhRHqIC0ltjND5RLlSqDDDDfRibLhXP/+5LEaAAieh8/uaeACvyyLL8w8AKRTibscsrCrUKZ4KpP6E1R2K1S9wV2nHi+zwnF4+f4p861n4pmkm8evz////85p/vFPJ909aaxn////4zn6+Mfv+0ukQzZ3REhml2VV0dirDIZEZGbO6UtfhIenbkiwqJtm0cbOEVp25cJ6UracbEbghQ5AN7EmFQU7wW9OreoDixN8JDTDJkzq5+4t+48m7SedkeqqFuSeSWJBdsjJPpct0WWmab1meDR/71tE3b6raX7xfMtPalY7PJEiXpO9bHSiZVbAf4/9/r238f53SbcSJmNFjtrFFVrcp5aRry7xTGM/Hx/fO6Xp70pEzeP4Grapt5FcnDICCv////rAnCQOkA2A1iKh0NPxAAXg5i6JYwHaIIIkTLUBfVIfaEJ9DDrYuTO7VOlCzzJlUdQrKqcrTd/LW+qcae/c5zomaprWt4/n//ltcO/lrWtqW8thyRsanYlvniommpbNapqa21x50OtFzTU1HaTWwk35aiPICw6ikdo7Sadpzj1Q6/iPj/c51fta2uL3f////Mo//uSxEUAE7X1Tdz1gAJMp2gysNAAmo2j6dr///4v//7/5/6aanXEcOgfWxFEAECCrhqaeNprS5GkRiH3Ya5Hofbvbpeyc8SaDoOmXZom6adlMZl1IuGy1orQrZ0mRY8zIXSPrQZaSNa2rRa71pXtbW9lLdBq11JpppmCCBgowSd0Ziiggp00GQMDAwQa6DMiy03QUggaKHaFiaUzrhMLFQ2eJwsNQGQK0yFhoiFlsYDt5I9/+ukpQYVNMFJmWoeHWHZndFW6RuJIBANARPCJCbo+haAjD2gp8ZaumC6KEhh4FCFQcXsuyCTrgB0Rgsp2tp0S3VZnBrOagHofnBF53h/oTLiGnZVyp4+lO2spbi+hr7g0ww3OhhZzQQxqgkpVPzN41YVnDSvZ0MQxWX6t1p6ifi2/az9/c0ydo8hB0LFu3PaxINXv+P8f+BnsZb0LZKagaviFBmhZrTMXX///z+/eNkRzkiKN/vECl/Ab2BtUzNvUk54THv/+/9nwaSkN9LZc3Ckk004yUQpGaiLAj9UlY9fHG3LJA4owACQeQKMUjv/7ksRzABhNcWf5p4AUAbzntzLwADDUwNBSeF6jR0H4IcSCRBl/SZbE8okUnk8V7TDYlYZTkhw9CignW3OmFRz3ukWVe2un6TSKkvBsyobXaPbW6E2KZWu30BmZobk1RjgYUJfsyfiSuDy7jHdxrtaihmAdimXc8Fja7uCuWHGkdXriJOiU0tmliErYbO8mbltp72SDNXUUusasZmgLmbtsdpVVW0Lw9jCYVlDlDDalMwQqPkqLek1KwObUqpWGC2xnbyEX1R2pW76NaDaHWDuCdsXe8fWZNaxK44tn////53verfOYOXhZIC9BS2sAFSZGIjh3VWd1VWREltjiTQZLiBT8nAT0+Jk1S4Kzmkg0MtFDmUJzh9xI2VJ4GckyQMfUcTWWAl6FQWuLbwYDzcM8HsPM/8sq/EjwDnc0Y+UmtvYuaZx6a7xgcULZVH/jXrX//WNPEQThxH4skvx/bW9U8TO/v7pSa/Ue3kkqj995p8+mc0//+8fXMU05yXm4jI/u3vqb+//r///1mf2pu1L///oQzKhXoRBZ+wOECseJ////+5LEWAAXJZdj+ZeAEsArLX808AP/8uPNEEIEBIozJNU8O7vDwrNtpK3EQ024eAiw41cFaRGfok8xYyaoqFgxiFBZp61OpbEF3tABdFsYlTtXG6FKOWCkk+5ha06u101nyXUcSmSbCZaphTxmNxHZBiV6KXDU+cMvnh1KrUefNa42/+8e9F0jjSP5RQ/iNXf+fvX9vKfv7dB5u////4////5/MrabouKE+EqVKoa/5//fY//z//Er3UFlsilcroLDNiewVwb5z8v5RhT7idUhB4d2ZERVZDSSSORtpNW0z2gOImuTtWIuaWYkGRfC4UumpqXuXTgrwHGwwCkSJEqTYL+bSHPipP1fTaAPAxWWGmTcb36EHRVEqpSIZpSKJVsjK4MSuSB+M8JRp57Cckyubpx63x3OkNkcsNbNHhxFbHYpmueXvMN28zs6jeQb3vLHqqmpWuFoUC0Nfrt5SWd2yvMsDFmJHe3yrDjVGU+3Nj5keOENgh4xJVwe404IlYjHK0nMiFwrm9sV7YpkPeyxFSpVy4LS4rDjRHC2Fe/O1Vq8//uSxGmAHX2XQ/mngALHLq2/MwAC8J2c3FE3sj5lbKRdbmtFZhf+lAb/3ZU/0Ih1MuzwzS7MqWSNwlgolpBD7ZzCCkYQ75miGaaARg8su+XShEMz0ecaAxOwtJGjlHCuKEB6OMZgZAukWI0h5eKqzxfImXiWRJg3LhcQTY6TpfWiR6kFsXaSKRPqcyKZPJGyZw2RUixac4omyLoy4Xz5VfajXVN0LHDS6Bki7IE3RVupzE0Tc3VWmyZmT5OGyS0TEyJ+eZJKvRLi5XUgzuzoXuhKxkizGzGSJugZnCdURXoI2WW2OKpolNJOEopWUOyiMa0l0yXiXRKkSKsSTLUQuVTY4vxSxn7UmBOAzZx3zbVuEQjVeVUsOtblElkb9R58X8hmiquvM1OyyGr0PUkq5qdmJqbu2IajMrgCNXrlNBeFPbm4lTZXsKk12mpKkS7S1N0292Z2MzVLBG6epN1KObhupJKv16lqtAOfd45ZS6gsdn2HWqXfZi9BBfd1J7OlysVJRqqKopbFS53DPmekeXl+cgiGYMjcYcGGXJgGAU2JQ//7ksRhAB9RuUG5jAACt7MsdzDwApMswrR+ktU8u/dPNT1iCaWHpTS1op2zk7U9nA0slkm3lNZ/z88f+i1nyo/50OE1oWkQN+wPZZFh5M/a62Xb2W2WSMRmMSIapiE9oJF0v2hwbmwxqLIZp5V1w3mr0nE1rrJtLtOK5KbVqjMQReBMr4sbMXq8sKskYG6sCklqXalG5uTyA5QrxdQ92ja3h0q4jO4J/WP9z/W97vvfpSIz33auJb3fbg43q+fum+wRMq+emaZlgfetQkKxfN7xN/6g/oYyXiZuyaxPTPxn/73vHzm2sfeZ761vGM0zEeQ9zsDhir94wMkalRS5qqlmiSwAAAbTcei0LZIniwk6JAcS4Vp0Soc/V5wseJhhqjg5BUQKjdWcQDQ9GWULM2vNMHx0xDNAscSSSdQqITMzfyqrXXBQsLMzQtQzNerMzN/yqqpsQUbRINQ9DkGoemkgCgFFQBQAoNTa8kOQ9rYpVVVJFQAoq1+0MzKv1F8s1//CqSKmhIGhEDTf4lAQNHouCu6o9T4a1YNARmpFA7jMISL/+5LEUwBTrXNZ/PQAAm8w55K00ABAxRYOB5eo3CpK1J2Yff+O2X2kBQJpDNSWLqBmozRd1HakDQko8SwgUFl5zJJ06bMpd2UYKRl5NTnWUeSotUqi6l3tQSsqigp2qWp1JJKNDrIHmN0UXNUFGaKRuZnki8aorUumiy7upTsgsYgWRufd1715u1PR2oru6NJ9K9SiYbJG0QUUzFx+V4d1qDp0pYMAsrUqbm/u83m0t1sbaZJRCSAZsnfujHk6Zk5cdqEPNwX6/r0s7hmOOGQGgKWAPhYcimJBQkdKG0axgkJ8EgiRt6iZFRQkNBjSiBUsowNM2I5E7uq0gLGVlYsdZymTmjJ201iSEFNVJUqkinDsX26glfeJOKFw3/7pEs0mKDFz2xPJAYmSBeS70CWCuPl4+P/h/reff8/v/+Um2FGG5w9t79WQrIiywVHLO//9/cX/qpVtttjkqTbaTbYBCTcOPTCZsO+KAgdP2Y1Gmz0i4kfwsAve0lc62E937ZwTY9xikI6Gohl0f56IWyEqL27Lmuk3CYTbZ0QjDqcYK+oK//uSxHyAFXmDbbmUkBPAxCh3NvAAxXbCoX1L2cs0U7Xt8z4xHZ3GWN9scr60VQMska0sSWFFfzPIddtvfe27QWpdH+qI3pmXvpdZvS2N0SUayZrJCj5rIGOyXfM73blNElDGS8GsVv8DdOJ7rKSu0OT51BhRYjMLDXEseOtTYo11fU0cUbEd4fqTZZ7PbR3tZGHMauIU3x4f3It/wne8W////+6wdY/z9e2/n39/////r/Ov//mLLRAaiYiWWZZ0d/9a/Q4GxqCPciWtmUL6XIjCbS4IKryHVM1RdD8DMblzAAQFURRKFOgrjYgIBWOJzXIgtqwkhWFU8oSHWGpY0nLDIUIcFwSGnUOlnJTGJDDycw88xlNW5xplnviLH7p1Yx2NuXqxpoiAuBYiuLZJY9NtB8lFe9pZ5oL4hxuYeSHlxECIUfKrtqxumq0bRmRVckIx+eTkBhIZMzG/////////5l5/n48Z86slVcxNVUzTu//28okbYkBEiBxDV1kvNEwxO4whM5Oc6hSoUgplKUtFmBhDoBbj0izinClnkFSfuv/7ksR1ABYmJ1f5hQAKxayuvzDwAkLMs3SbiRsK7UZdY92Nyoy4OIwU4ih/XfQcTvLyS5OFeNklBoqhqspXHUa8tY7NfdmJyzIh/zj6yy///9HYJi3oadhfcKeua5rSSeD///j9jQJfkUb6GK2srFBrb237fW9/////9xV68pmpLoT4r+eJLvPgsumQqXUla2W2NxtOJMpkoFEpMwnxolF5yDpnXiNXgMc0ggdcDjFY1vhAq1VaEH2vFaGAABzvR1C2TrkqBDBZzXVhOSCqBWXa2w+GQ6wzioNFFlxUrM4LikFgRZ1L8V8hN19baVWkmxXPYS0qG1DlSwny4MrdEb4jbZja52RcNsl6y2tH94b6JComYSsfTT2inWvtzqWj+A+a5U7I4QOoodo707mCKp1uE4mm5I9QPU0/ru8k7DWZPNVnBncX2NxGeLCiqH4njXYH8VpVk1d4nxGgG5M8Uq21vpHGkeDVqivRXIGf9+nT/8t2IqQ7u6szOzIiWPRVmIRCNEhUnOYeMJnP2RjJ0LCypOFrbQXgUvX0+0AMAxIBoIn/+5LEigAcpZlJuZeAEvGwrP8ywAJPFIM0Adm1SkX/FWqcSLeVXDo6PrLVpyTzt8wHC17ydPevUPyoKgAAsIxIXNHRlXr3lt3VZ4mESoBBNA3OfZpdbq9/RdSqKNYVAoqaJz/egrXNnKUxZPZ3V4wBA1A4BxEdx3PIZs1MzM9NqOd+/+9PbMyFZQXvpABA8LZ2fxfNMJyZHzQEErpX///R/t6VAG22ybTaKbGvrFqCfkHHsCN0P4BSJMKQLrBUYuBJcwoARjUJyOil5YBoIx8mSWInyPNVXjvViFniXh6hpwCmmSoTmIGTRDZ1OUTGpVYZStXlKwquRofKFHJ5NodK1OKHR3qlmiPGyOxP22JEdL8JHQWaDmO7dOMJdK6aHDYrOK++RqqZjdLYEJRZfE7EeR2VuEGjNjku4MNxThxE1gPssSufNsWg/mJ7lwa2Rkq4aJwystVVZZq+YJnNYjIZGKdyVePK2yR1BE3WKumdjcWVU4eWq9pLAanNsdNl3r2LbL61ppYyhZ/qCpouW1ijVtrdn3////3hPXt93ieCjc7r//uSxH+AIa4jPZmngArHsis3MPAD/7/////H1j6pL6Yj1lHpLaWz3e6OWyRSJsJiRBcbBiFEPrtbwUSpwpanNEnUZU3R+XCdeaDrHUdmUMPQQ8MkIywnUzCvh6L29Zm5U6iQ3T5lVrihcXCodRZoLEd80RqVk0Tbp5E1Nhq3D1jyOEWPSG6ru1M33WWJmnpH1f0mre2F+DHvNikkGkSF773TN8RNf0xr7xrdb/F9bpXXcN0pncfV79nziBPFzvf+df2n3MqL23S95Na8SPTVoftWPHRllUNIlWZodndmVba22wiES0gWpDpNbJibiB1g0MWVgQJsDys5lLxQTRMQGIRIdlK62LxeG1O5TdgksxO2IFQwTebu88NO9Ks4CguQYs7WhBb2vn1+JRJHiv3qSh5FIda03rXYlncl0Syxy/f/9DRV6SxI4PrZd/nJb////8nfio2SAYg5D4Kd48y/VrvN////7/0eU9n5hmq+jwOWsSKMn7Gcf/WWVPrf6////130fIFZvFGjtDa48TdYGgKA30ps8O1bPKt7Vpo+tjNH9P/7ksRmABoBb2P5nIAUcTNn/zWAACViP5YAGaiohmZnZETbSz7S1ufc6gVNlFseDAKNGQUWN4DMclM+GEBxPAdFGMSDQ18gSGBiNGpDULAZKshCQkKoskiQnLAHHYKwmVtyrOutlqrhKZqUp+LTgOG4NVRd2ClXqKOO7baM5bPCoeZk/zVdSaki03TxmNOK38mpFqxrGJ/Mw6yuHYhuxJsH2d2ep21kr8y2Iuw+sqnIdg+Zybo6rr6quVLH8mn2WVDb93Ju0zOHWvwNAkejEAVInD8/q8gzIovLLP34xlI7CX0aqSedm6StL3ciq/LOm2cBrFC3FUc5uPQM3JVFsTkvFHWtZQ8v1Y8llcqjmasUxO3ndWW5jnqqO+wfOXQ4/z+wLE3l0VurDtD/XFKmmCpr8nVW+hVVN4d4d3WYdlXa6PV1iI1k6gXcGiZKwyQNyThL2vajMo/F3yZm1JkkaZDQwS78imVgkSVAzCUaI3KCW/fqmb+Fy7rry6/BUxVt7p8pRR/L4vJ5h9L7rS6B8+4XLFJzGVy9gk5TULowdKamqev/+5LENgAbkZdp+ZwAFB+36L81gADR29YTjrvvLnXoJyNSm9VuO9V/v/V7O6wfx/JY1ty3Xfd35///HlNnWlXf3r/z1lh7lrvgezL+08btuQ/j6zsNSmYhqZpYrlvHDDdfusu9zy//gSnv2Nczwu24cjFjDCrlczyx19Xn/Vy///7v5b5KpFOXd5qYdFVVaylNyhIly44F1GcjxBjo9YREoEhASSCApMuTtSWkRZNZaKIjChQgZgKEy5liy2GMlpXPkE2+MKaDIoebOlW0N3MopLn7ZVE22fxurlQc+MCzTY5fQzEqpaWmpY6/uv3VntVcMsfrYz2Eam5B2212W6xsS69zPLnbEsyqyrLlb7rKYzEqnb9N8Es+l0p/+a+lpKmDPlfUV92blrQClAGWVjLvf/FMyM7twzNW8PrTSecEVYmvFavVbZuW1XFgG+zaYxtS1kMmnaDcooLUWirUZiT00OOpBsYmnJn8ZyVTEbp68azusxou4a7j3HK5cj0uudofkWvFnndn1G2SolmxyiAKlXdpZlVlRbru9XEKhpCuLyAr//uSxAoAGKWZS/mHgAMSr2//NPICkIO73kL4EKS9bQXrSAdaDGav+/DZg9kpScNZO1wNyMto7Iv1Oq10/nhRks+lSCjU0JxspM2hucXfiJ9dI+9l1R414VR0lhZ5lPTvNqCDiG+vuLDjw/Pd1hzq+pDbWO//jVXcWDvOIGZNeut7cGOzvx16BElhvrKcti5ZK7ram6UbdbZIMfNqZhz3jup3r4/XT+0XERup4H1EnZH3xXfvjURzcpZ6VhbriJTc+//////1rD1k1NRVRVPEf+/zZwJiakZ6XmpLFAQSJxURFwccJUpMFWBYiDgjlNOa0qorErBHwaiEFgVw0B5irJwSU4j+dMx1hG0LQg3UUxJ2U/WpkM0hZoLtHM2I0M7NQL5keJA5SXnavLbdlPH6qbYxPH2yQ53jJguEGFe3vJ//n9LHAozBQaGQlIPyuvVhVtoSe////6qIQ4KxkyhDfZRwIOGLOsWtLX/////86DIXy9rF8KQyIqwxx2NnUU6mc7xrfG324OYLf6pBW22ORKNqORxypot20+R6II2gYW2bvP/7ksQLgBhRs0e5lgADGDEsfzDwAk24rmfFNBlKz11qwMZf6DBEwIC0epjFQtX6tW6cOq0A4OC1qOxmv6JSlYKyZihxSHphYSI2rc48tUZij0kS5QtXQVo32zbqy+1Ra1PQHc52Rs3bWVhs08hScs/k6xBHVXrP7WveCNeOichNfFW4HqxuQ/Y4r61ARV5YmVpokp08sjQWrORFtCKyCcJ4IWXGGL8f3N3Dt+12VDN6eume+Z7LTLsut+R2TcXZ/oNEh2dlZ1dmVV2tjrNJZFZVpiyPs65DeCXjgR1y4jNWIgAQgJPwGyBrJwocpRYy8o9Vn8cSCPFtUBV0ST9qcFM+c2BFHyTdiS2GSzk5tLCo12qUUwrTA9nbKSxNrhUaYIisbGyAuHHFoF83xn4pAea+pIMjW41hbfViR5q6h7Z5IlNdDZj0Uzcf80O28Ztn/335Il94prdJ3ieUsjiz6YbRmZ/WesWzjJ7V8DH2sKCHPun+d536Zer7JPCi3aQA6P////mveQo1CpqYh4mXhWW2ptJgoAp0fIh04kIUNWV1FXn/+5LEDYAZGaFR+ZeAArkxKX80wAFUZLrMnX6zsLGq2W1prqJInixKNCIakNyjAhavJ8TlHrx/Q061E5VBrr7M5vnCGyqE5USrHynYmNllupWW0JXYswtczEkl3h7R7aN252xQn7DJWNFrbN//j5fYP6LCjVvBzW2NxHVs6p6ZtvXhRm1PKqtpTJa4ua1xfWsOVs/418/LhroapV5mpb1e1tuv9KaxXFde+P/nUaPuF/rHxrHv8n6962lFnfUR6ZL+e6AAKp5WFVmdUM7LrdK24lJRMTJB6biUdJwwRhuRgyKD7JIPVA0d6XsYEoYRRwGs8GT5MLRWH4y5YJR+emh0fpi00doR6caPTZd0yjSroWSSy5apcjPuy5KIDUdDx185pEdy5Azleiu/HSeZvAtLH7Pbs3rtZ6Nd+SwsWPzBaOCns1Yr8/cXrLt/+3yfzZX/djf6jMXLXX/pRud6aT+NMQ12sde3aV+uwu0gStSHh0FlWqqZiZmYl3f/WSoRBpRsNAwebgBLR9zkokFAoBBAUaOE0ww4JXTASJYpCQlSnDnO//uSxBiAFr1jc/mngBvMvSf3NPAAcOc6GovpuIokZ6D1KkhqsR+NKRdpxyaXcJ/BXJxqc/0PMlkeOnmWSVPb3R4o530jFAhR9+vxaIh5zmWdB0P/muYUJ9///2dOPTTjs7h8/MVu3Wsn////7Yhjgh7PhXoe5mgoIkaW7ZP8azGt/n/+/6EKNXuagYIj+/v/e8V7MelCijXfGgGSSRyJMlRwppQFEqSD9lgxlgi3jlCGJhYCkxEHMXUhYlqvpZmCZMaF+nDSPpDmE/GZIl8OFXlvLkzsqeETctF9VEInquKVuhNSvQs5XKCdkduP1Rr6qVlVxChqajuCwvXrnBY3zxrWXtmKFAfZfR6QrSXjv5HJrqvYhXnjHc8tE1GxjM/ZK334kXCneuK5p4s+6ZUJtvJc1jy5hRWFVViNuHs7btctkNig5LyrpokGCuVnKhcJWxGq04oKkZIMF7Eam+SaIzp5bVirguNY0kZsj6Vl8OPzT2xjvtbg+nv////8eN8a+dbrMPcw764wqwR1GCI6qnmYipWHaftq6liIhsh6lGgNkf/7ksQKgBdmJ1v5hoALSKrtfzeAAw9dvpK6zDX3RUiWU3DkQYBMF06SihMxMyMP5omtIky+bmJKmdAcDMDrBSEC+0vqME3O0jcvnCWJ6VFOmgy001JmJEGANtbtr0Jot0B3DACfiYhax81rRNkGanT03n2KY4DRI/Jers+u2zOmgg0bDc0MEVEkOQcY6CNnn9T7alzZNTnLLre0pDeJYUDwl4wZWOc3QLizz/////////9TJop1N00TeWO7tUzVVMzEQzPv9tJUQ5JKcGJERecCMlxhs7umegJhQYYAGDQQlMyADHQBBCENMRDiISMADRQqgAiYX8YZBTaUsQYCxZ2XOUXdtcq9552pa2RocxFKAiFGX1eCtNs4f7GHZA/WUbeWboFXMzi67GWvrdhlrtJAMVo7mVq9Oc05M5QuLDPNb5llv7nau8ed1apvps5c3X/////5/////+6amskpddmbzxSezYh7PuWetOj3+46/f8+GrXujZrwFAUi3WhUM5V8kVHBtnW/2i/y6JHcqASZ4RFZkRFRDlkkbaQRLaOcSwUj/+5LECgAWVYdH+ZeAAruuLTcwwALQSUlK1ZjQDhuwoImlBERu0slgZdI0lpDUU3IpebVLdveRm88ywQGhcryJgyKlRs8Zglj2fUZ30LMLczd3caLes0e00Z9dx3PNXW923D+4GLxMb1rvbxcarL7Vhxc/Wvmr2SB/vP1TWKXlzLS/QmLXV/Wu96contnHvExmbObxdWgZtXy2l1nFH2dvsY+6/11qS0fy3JFCLWq0/+3//0STf3bfba2WSNNpEIhoJgSJJKwHsirMsFM4HchuEioXUi7vv8aOjAC7iYou3cJxEUvG+oRnhdBcaiwc0NFCOKJyqy8ViDyV2yX4ziJFd5CXFAmpK0e/N+ixRCZvuLjNDCkODjptM7k0pF9O+jHwoZwZ4TCXMzXp3IVF8pSXMpTSCXl7dqrTgzVllq1q9Mz1ZfV0ve3TM0mZkfhGIMFy8aHqtQDgfF01FXf//ZxX/v6aaH++8tlqTSabkgBBTcOCAESDkDBIE24De1D9OVIloJcJC5u6aqdy/VLS4RfjgJHK30UVFVGP2EfqOdOC6PH3//uQxB+AHNoPRbm3gALDsCu3MvACOB3Hquo8B6oW/EfcSdlVuIUV29fJ6O9cYqlw7Uzlqj6kV3eO1McVXSJ1mVeW2FAVlcPGSDeBjetbgPUOfe2NbtCxrO8UnaoUGxmqF7q1vhMuG67gxfisr75pp5l79XQ2XDYukzFkfuE8JumWJpqx3LMCN4DnM3Vg6tbbbHgPXck0G8WG9s+xBOnX980xLA/vjeP////8Y9sf3vvsut////////EZXfQkpa6723XRzSRqRxhoRgeovkdOAcrpx0yo012KKEttTQS1UCHJ7H8yH/E7yMpldDSKqKUV5MQ12rX1WyDPmGeEU47P+4x3+LRNTMhzoW3wI7y/pJbdq3fx8M982tumt5zvULVd3hx3BPueNZrd+xxb51jd80k7zN3Bjc2fdN+33r2je+fne//rfiQ47+1HkS7pX1i7xJHh0tf1zvWq2+dev//x3NXznO7////9r8CAA4CFdmmZmZiZmZZn+9tkiQSTYD4LJRwO7wO7SBAQmKWcHgiR6so0Fham1lXDHyTvESdZMIpA//uSxBmAFdVhc/mngBO9s+i3NvAAw0C+BTFCC/Ik/yMo0nxgx5Ms8ydiI1UqU5la5F5hRX0qmfNzBDYVU/Q5C15VQXsbX/k3rPvlVuDWssvvmvlg/Nf/2GLQ/XBPdig//Nfj6////6ncW67M2xlKhBusms1zWv8/1////T80rnM3v26WFWbFf84YQVJZb/0/ayP9v9ba43LHJbU3LtsLR6JAG43kIx+MQMk0YAGxtbKcKP7dVbi3CXDtEEThClyW9hVTKmVwnjEUDCkFM5q5WQ04hTgn3GHMczAzsi6fvFCnF2cj1xcFdHP5verqz9nhNUO7xtUyWrLqKsw30kOFp3uPuGxal0wOL7173a+nW+JBV8RdSuErWz6jwHj3a6P6Gcq5RC25sM66Ab1xdVR2FRuD2kcKAn2wosxFQ8WGImoCKlEcXIfm2lRq1lbLLTEWNbZLQZVC0xYbxvtEgKZtYJCUmglFfFaWez9bpFb3io/huQiGwEgt8AcVfDZP5i/rA0V3aHiYV3Z22ttrTQaMiVq4RO4P3xYBGoehiLyRzXdp5//7ksQRABTZgXX5h5ATebJqtzTwAl/Mwdw1TQVCJvSquf3Ypn6IV1G9PzqxegJNDrPFO5wHsDG7VU717BwnbzuUX1unGTX8i8XFcsTN7RPvWfd/HpTW80tmrDT/f1ff19K9Xx2SJTG7V/r8//5+PGxvL+Pm+83uyRIOn2ZrV1qsGu6Y9P///rzQE4qGd/Hpq9P9ZZbMwLCYrlSFtd9trLJHI3JKk0knA8XaKIfAfLh0zgNM0zaxiCUqtwhEqbj2cwZhe48ESRbgDwuRqFwJ+PQnYLYfbMcAviwnEQQ6DiSw6UwV6lfLq0NVMqkanjc5sy4fPNbXRdjWVh+5aW+PFt8zM0aLVibT6hthn0fx4ztqjwmhyPR6fZwJ+0GilgmAnGlf+feRiP7F7x7TbeIes1QxnNFSunK8Ar1RfGqVrTPWYc//+sWou4W1k+FGnITlmE+jVgZ/zZPTZg7zAr4O84PFdNSrXUJ3K1wbsxwFQ6/QEltT8t71P/QqAAhHiHWFpmhT/9rsaabLjJ34WJzTxOdIyBVmrw3GQPKo066KbzsGgVX/+5LEFIAWQYdN+ZeAArAt778wwgOtJSGUdcBcAa4RtJMh7nk+Q0gZmnhpZV5wXcFI6w5sG5oTHOrbHQaCrU0q6u3aki0nbm2az+0Suv9QLXizxvjO4WsU+8TaznWY24rXTV9eFesbE29eLtggTYr7S51u8CNXV4e4mfjVcxL5np6YtvNntd618/X1r9s8SfFNa//99Xb3lKzosIOX7kZomYqnmIiFd99NnAmC24AE6iVXxKTycGmxUDg8vCTCHksJbjipNW4RDgPTc4eFJ8DrqIrHB2mqBwiO3EhQczabpT8thQ68Ujp0JZnK29OZqzBwsxAyTSdLmKzn8cCAPgjpiwumsByenMzMzMiWfvrTs/NCuW71Hld62rRWmZmZmZox1qTM3MDBgtLpZq1Haa2mZmZmsyBgK4FBmf3OzN/r3pSZKpimfpWA7UKt7Xaa5xtyuJuVEIpyM5VAKxEW95cPh8SLNMQYJBaPbkq1qbkAC2r8Q6xH2mi/jKOp3OeDOdizFxVXqiR85OlFBjHa12ViYViyiXciKw5ME6SxuVSMVI3Y//uSxCwAGu3ZR7m3gAK/smx3MPACtY+4y5b3OTfYYz+PuDSCxM8rbCZsPGSKyQ59wM16YTDlN8eF4WPu8O7q8A6/FVM1K6zjbG7tLCrTWcxa2iXzJetquN7O1YyMbjDhv52PHj73eO2rba3Zw3XvBiVleyph5tgeY+b4vu9/l9jf3n5zT6xv//////HmxgUqlVv1/Ukt/LttbHLJG0img2I0VpswRRM7xa5ATbK0NEYBOzleba40JkP85zfUbE3Kt/AXXrtfgRI+oEBWXNOKdbnF148S+7R9tSolUByX9n775xiuvEhMDI7UmbZ1XVv/9/siILhEG4jVHfPzR9J/8U1fe/uZ+/iQHjtgUFcX3nGcY/fb9seuIt8oXak+vmHHzvcGatsb9da3/v7x82/+tf/siFtygdvLnRM/muXf/////416KlQ6qpiJmHeGd9vbmA3JI2DJMfNC7qgXDHvLzGYix8whTDbEu1UKZMGT0gthQjTBvBknHHPcujx6dwxiNspsoFjc0aklGiDwPRTrlWFyOtvcYL9owrI0ZtOBjV7eKP/7ksQugBYxWW35l4ATdjJotzLwAFhTpwxnuGXHhZbcwYjdhiQ6EzMX//////+Ml9TyijMZLS2/417y+H9Yr6vfwZw4Znr6ZWvReuSJjwp7ZpmiChbvjP//YM9O5ktBVtW5Dmb+CDS6HqQW222uckr1skljSbdsA8BQIUZK0B6pflLtJgRhrDpIyFSLvNXbsSAsPP5cG6TJELESIsmkuXkRnaW9KHPVDTsW4cRDWqMxo1R2YUPb4CVfH/Ze0oVKkMyx2WMxIY1MkZihKxlniLFbsVrWzVQrt6/ansCSOr26HWPBg+OyWcvDnkg4V0aNq0GlFc9k0gYra0Qp26inRvknp9Viv0VAgK2SamZ/g/VbGcEYn2dWN7Gu1ZdvgPokZZeWUb1blb26C7zSFI8b4LtsgKdjg7YHYLn7KGOKkxn0d+/9MmlVSTVWmVd5l3ZmZdbI20yGVEhEHIytSBwO7TIzQkQjNNSJUweBejltzlUvGMhopIX6dT4m5+j/XDMrGF6pm5RuRXqNSmmtQ26WZnTa3ErHY2d+/jQsUY91u52f7U7/+5LELYAWOXFx+ZeQG824KX83gACjpOwRZfWuv/uHvGnja5qdmZMY3nNa3pjdd7hw8f7YFRGVkT+2df6st6vTE31j9bpE+rzQ48sdWwa4x4UZZtnuc2XkH+msa3f0n1eb0w800JxDYwV5zsTMnh4dnd2dVZLNbpaCm5tg9E6dcCyYFejrq7IgUQA4cIlgEZiX/MCBnKV3XSFWkwZXbT1qwt4JfSxx+X4iN97IAgl65iVv48daPyGnv2rblUj3zm5zCrMxt2rVI02Xan6aI01Jl3O/Vh+zlG4xnGspi9HrOF+/bwzn+UFHVxr51ak1ytk3Wkz3Vyzzu0tXmuVftzc1XwTScaxKZbNTMoEju5fsUWX28sOpoSWrXv9pKb9WFt0WL+oMtmfWtqW1dw1YkuHJVbiNX79DZl0q5d7dxvyB2L1reeXLl7Gd5d73ePP/9/d7//j3nab/SdvkpGd/+wZVAAaYRWeYd4VXm1qtLYhFbHusKAUCRC4CdVTb4sgmeHBjBDIdjUxIbT1CpSRgJBWP60WGlnQ9BqJQOnaA7MlwzfJ6//uSxCEAFaGVTfmmAArHri//MvICQcCAuhWVxcoucZGeQIw7qjtRrXk7rjzr915+oX0arDPQ97McVaT9/5pzZZ/ptOffrxnTcDPW7rv9eUkUMWdRDEK1I57pmZW56h+nUiUc9Fd2kVl8EuZn/SurFlaX3unutk97bFGMmzG0yDFGaYl5mKmJl5fbyiQNhNOgJBpCbCTBjt4DAkirhPeqm96RTAmUqGxCGQV54kgLkSF4IW5DILpFbohfqk4WQG83G5RKVX1aG67GcbxHmdmDqDEzPXGGReZG9Wu9wo0b///9QNkVVnWnC//6zmsH///p1acDQRI/0Wpli3xjddfH////V5+OBOFaZatc+xvoPfQmbf8WDX////f6o3DZ4MaIwTR3lLzXmg1g+E+8J8HVHv8gSG1222tsrlktbjcct1FxkPhSCu4HW3PJAa6UhGblUI1pkiCJtXxSlnjmOOzmvwUPPlTrSLfRHZ/KRqOWZiQ0pocM5jmcbQFHhuj5hw4eFlviMkZP7hv8R25LRWOA8WEnPM9njWfRIT7MkbO5aRKXbv/7ksQ4ABvlt0e5p4ACqzDs/zCwApWTN7xHjg9YIczk6heLaHCdPIjIrFW3P25iV0ZiXoddwQXrfAc46SeI57RiDLarV7GmH8j6UnC7onGhlYJ37bJrNXmper0e82rbLpO3exFLDcGWBdWTPHkd5I9pGrBpjyW/9f97vdrM/+dwN+npzRkbxCszsrMqImsrdapERjRRuDyhU+RWg9bb9iEZfQKLNQaaM0ETgW2IipGLkicSlCTR8SHSaQ+cVpxGdI7wxNzkmh43XdLjz1WPMi+mHy9OObZygSgTB1lqTaqza2f1S7YQJiY8lSLnMhHc74/z/bLNCYblA7kT8Xa6HuVieT/O+OsfiakQw6JOnjiBY+6mo/+u7ZVx/fd/4I5NJ+Qg7wyFgTBJ3////qOfMQGGN0U1EEAAJHNTVuqMLh2UxNvuO5CX3p7suhy2qVlDzsvRXq3e1p2yo2cu3vhqnUw5Z18TaJqdbcQkbHjY86Itrfh3qGznX+1E1qEjY988JDuBCASJqA3E52015NR0rONrJIIIeh3HuHPJJNspJp07Tjb/+5LEOYBWVfNJ3YWACoC+pxK2gAEdzdznZsqgcckO4dxOPOdCQ3B6G4PQeh3GzYNjY87lrr/h1/8X////u/RHSdr7d+34c7/65bX/+1rTVEcFFGigETqJIPgNjDBJEAFEiFigcNsJpGPvq70APFDcWfioUWHx7D0NYSOfdkKLhgl8Gku42HkrjgdSbDBgh5RTpan5bcHHK1xxJaFxtpxVTUukPSLqLCls6cU4glCAUIlupaEDqSXIq2lmiGunlySM4IjhwwruXIVQalHQNhHqWe4HRdPHdX09xvfxHHUc93qtt1N3d//M9/ws5V3MfG0HW4Hi7SIYh2Zpd2dXVNXY0iiWC0ilFkfjsob1U4QwhOCol1GVzbeztJL3tNwW8tydIWz3Y9JAvhK5I2Y6NiQn5vo5ziMcaszLCYLKuLiAi/nXg+1axollciUuomutLZxn33rN/hrVzo5VEyfNcf4vvETeqX82IatjS5q5/+26229pXMaJd/fMN+7i7hQbf/OIsK2LZ/tmuJofzf3+9/78NSv1XDbKPH8DF6YzjHlDR4RF//uSxFaAFkmDa/mHgBNFMyq3NPACv//vxgDINt1ttckkkslkiTSUkI+sHlHiTi+iRI3DQ4LgSYIXNKxiMoVCp1o4JYrcFxYCzF62GRadTsy5yyuTUJIfKfaF2nCwukwnEg2M7MbrxTuTSnWRjTh4nQaj09GFMwptP3TKkoTtjLcXIsTUq8QThcX7pZdx89tu3OELdYESDCcmrXg1021zi+sQ5pJ76gOoSdvKnsxYEeT7JzPb18m827kzeXdK19rxb6b5DqcnGNJi8Jdl5r8OSvU9IUjfasOd+w4msyu21fgP6aheF9PbOvS7/pUAbW226WuSSSKMxloxkr5onD5RHSjy71BkRmUsOblF3jf932tuKUqhoCKwQ2DR/TNtC+QX0OmoasmyxtkS7XLJDmbZtxqacn3YEvLXcWM+atU1HxeH2SuoVq71b//FJt7bHCqv3h5WE8pDi7i2pAgUhQd0pdz/rt5alJJ7eNH36a8e31rVPVjVc+NKCmjrY7QqRK5zq9701nxqarjVrze2d/x4kCJDh3UYPp/////9Cs0xMzERM//7ksRbABXtiVu5h4ASvCuuvzMAAjLs//srYTDbjAuT0XVhhTWiWBGkUeGvsia8+6UjlqWtNkQnsvDSJsXKRwJ4/hwyZGWF2LKKI8kiOWOAUcmjcrFYjxlicGiOeI8JgmR0E6VyycHovFMnSaNTU6OgmUCAoLZ9evMjEiRFR0konWipdv7JqLyCbIEH0UVJKcmf+LjGCPZNHzEzNCSKRRNCLG3RmrJW/P5DDUkyfMzA4QUey0TJYN0y4phKdQqAff7yWStuRyR2Nty2w7KtlAZrvA8vYR/U3bDOCRhS2BV4OEgLlJb5Mxi5KKIfyxFSSfONhSEitP062NWPlaWrirj0TlT1PdyblEyuLOn09ukGDdaUDc9vBgPo6NYtMjbSGz1k8VtxiryG20kYYs8NWXkitfiUYIbtT7V1YOH88TaveRIFsw4W99+20ZHCNEfjoTsNfSzCsw6ReQdkgvnSQlclTMjB9R2WaM7pCgMysjZjQHzDHgq58uWGWztQxXrDaHfFc7m3LA9tZtEv/B/x9axpxQu/9alG/+xF516kNJeZp3f/+5LEcgAb0bFFuaeAArAxrn8wwAN3h2dfrtLFYK1YiO+RQryk/S3FK+0MF72iI4Mta4/NPAwyRHDJfCjC28qJ4Txh8Vfe1ghn17wD8OK5DPX7ynx1ef1XOVKk7DNL0MyooUPwxHZ75Nn7/N9/jtWT4KYy4dUVd+5XZ/Y7r305/GcOn85M5fNSfv3mfvt/CtcedsvHB40YD4IRV9YugXP5szM53TM9PTJYRsOLHOUHb9196U61YdrXYispWhM6q7zbvIiEZZNLZMACUlAdXzxz4ZbGwtvTDhUSABGFKFmLjAEEhAALkCAAkEgYIGQhJdBMSChqBTAchYWc/UIJqnlM4GS5otK0TqDQlpShPSdRX5PbbJ9V62xcq6aO0O1eZSiXR0rCpux1XcCBqDtWQapkXrOnkWpG61FbLuOxMrntyq9rrMJifnNAJV87+MwXG/xrf9foeRBXBtQ2uJSG5sw4z/8WUdN1iN8TX/YM2YV4bznuaDRVRoKh9LY8GLq2/f4n3/FvuLbv4+c7pm2rSH85Yxmv37fEh8W+Wv3KG/lQT9bZ//uSxHMAHFG3Tfm3gALBLiq3MPADbI43JJI22kmlGyLXCm9KTqyCKnACYLqOUyhr7NH+SumGkBzpobSrW0MTr5kePq3Q1uXl0o3BmionBeUYS2zccyegYfKREKKC9UbYh+38eDWPCq3JthhSQcPMvNYruve33qt9UzLNuSExva59r0xbG8Y394pG8fwsVvDozXixa/Dxd7tuuPS+J32ZoTzFYE2vBr7pzuoLyI5RsSva03ee8mq0jw9h2KMycvFGQcpTSpiIZ2Z2ZVTRxNoIBAMgf/l5M3fDGqcgjMs0HFsAGBH5XOyuGWAy2JkIOVpNYKYrqQGhaleOPEtESEhMOCuWFsEayhLfJhcWrYaF7Mzv6xXP1oN//lzK2a161nzyr5YpNqrT3GWJmZmZP7UJANCwSAaFje23nLTLszMzMzJIcfiOy2iK5bNDs5Oeq7m1ir2WmZmZ+ZLZXEt91/zgwcjWOXpux0ZrMs9j2kf/8o79XgquogS7+WNtxpyptqAFKSU1jo2RmT4Qy0JVKHLTsLHL8ISxEAzYAg+zoN8yhx5PJv/7ksRwABZRd2n5lgAT1cUoNzLwANldm+e6TeqFuQhVHu9JqdSRnW3EvhmRD3eLWUwwv0VHjHtIrFc2MzG5be4jYebZlTqI+fOFVI4qrMK0fdJ3j3eGaF2a7Cx2tWaVtUKtbsf51JAlje0KbUDcSx5Oo+YrCwuIHxOxJnOtViLjRc2p+lTlUNYPc2MmDPCuriDLyQcrVTjxgQnb2CeK7bWTL3DNPjZtruzOxmiiTmQuA9QlljS+Ahkn7Dr/Vv8uW8ad51j////5tbfz8/EF1/SP//////v0////z/C3MRh3ZXd4hVZFkuikSIZDCEgZEUbJFj4Owfakl78YSvU09TkEgwJh8AMMFwoFg9CdSxp6FT0iu7ioMCBzCY4808nerk5ogyzGu5EZVHNJzBABeCHJ3U9rqp7KafPF4N5cL8mNn0RdGMsZPJ4DA1FsVxGAsBrH4tzmq57Gq/e9UeVcWAkAAALAa0MAUCkui/00mf/wbw+EWOgSAMCEFsLsbiLcxDP////////+o/JyRvH4tk48EQSOAMy3VRDxMRDuzf+3QRD/+5LEYoAW/itV+YUACsSq7b808AIJKSHiJycTOusCuEHEisasAJYZcOY8Yn61tNVCUnTeqk+P4FokyOOsTskwmSsTj7aEoY+McSY/z9lSrGmWhSK4xhbjjWlIpShUCkV7ErIcNWq5THshUjbmFChV3W9XUKd7BgvW1QsH////+P8VwxML17aMxf////////qVQq1ifq3FlNWv/xb/51////7f6N5BxIKtcYKxGYlcKA8k6bhw6x+piSApeqiYiWh2Zf/td9G45dRMxfkIZZEUKjNjARcRhaBrgGAjY0TGPCCGpKHq5MCA1DAIxc0OFkA1RVD7J8bZcS8FsByqtdlwEbSCeOccRb1IRtKKs1laqUcSY9h0rJ/ngcljdQiGhCKScrE0SNbplTiVf3SCmVb9OQ2KJRStOIZfMP4BlqCNGQEhlqxkht8S8JdwXs0etXz21GRtxSFaC1yyv4rY+Rz59RwHy8Zm2GrYkKuYb/fYGl0rIzJHw3Sx36worPW6FVreK9uzTvDqSTixV1pmWHN1ikyJYHC98MUJgXLtzft8DP////uSxHSAHtG5Rfm3gAMBsC1/MPAC/r7OW/Wd7v+Up/TrUQVVqoZ3mGd2Vm2ljsLYjNiVLkCuVRLtINJAIgj6PbXFU5PDETZJCXJExC5DjNdxufyzAH4haS3GUsqrzGNMxEWxxIBRK5OXjzqxNoYwNpvwdwI0OHaa192Y2IuBrqyDLp7/rV+z+WGmVWdDMuVr//5g3z9fO8csbZNEPxCDcN0sf9s6t/mb6peJ/jejgfvz5ONnVKHz2SdsbzWuN6tbby9L6rn419fYMc3THiKcnaPxKzxfdQa7czCY8InxF////9gQCXmJZVVTQiKNqORkoBOMbH0hyRbqG/ANRBxUwgQuwDghd4xYwGCgwyXXMOSLflQItitEAIoXsFECZD6IKfxAnA9zkM1FtiePVSPzpPkf0ZQiPoaSo4zSMd4g0KZVrJnqlrdnqpUenmcoE5CRTpnU+VPTNkqkE+omgnRpOJmPW1mXbD6RHTXA1Fkaj+ckkaKlJTFmbKqeQqo7NWaI2x+h0rgW1O3XKpbWWGY51d9G88zyJMfkaqseJyLBUzFApP/7ksRfgCKCIz35p4AKwjGqNzLwAlrRDsIa4plEtqtUt325IDkYachndZ0mFA+3F1OxPycp525pGKz4y3RnsCNLuebFayzYyuL6tG+Wv////+j32pA1/AZf8f4z////7a3bPr8bhOdsisNE26NySRtyxtpspFENoBxwcNp0YeNmkeu1WBTcGgIpOU/LpwM7DhFI4GOvhlEudowuiNY3NLopvakrEis6EUbDDOBubwv185ToqqT8ioS+fZs/pSG2NVvWHlSsz7b9rj+9t+mIGZGu18UzibOob/d8YlvHpExLvdq+NHq5+k2KR493+KX+8zt2s3v/r/VfeP49PfdKaxpXRZYudXvb4/y6pEeSbzilvn/uEkvxe8PzwfpmV3dmeIl3dlW3RuNohEtIB33NP2lJh4Ryc9CQ9JgRSungQDK3tzc162SuMgc0gWALJF2LuW6rySNkcdlzTlyRqBFeIC3mgCCJE7c1JrFPK3DoO0eMbv3m6OTIo3A1h3GQJtpxtuyynj1d2bmVb9f32twSzyUp0p1poZXb2VNQynf8/+9k+Eb/+5LEQ4AaRW9l+awAFGy9Z781gADeN5+Sx6EwMcaX8bNe9Ev///9/6wDXXni+NR+oQxOCY1Vhq1/P39TPH8f///9/7ePxKH4jcXfyCn4p6WX1J/DDUNVrtnmrR4reS/WIFLwys7uzKRnJHJbU2ErqRS5GArrQycKVjzEFRCAMybJm4iOoSQcuGTyQQ4CX6VQZZFgxlREVUV2NBXWxF7IET2jLR4bkzgM+jMXmlK5h9cXRp06JREIrDruv5FXbaPuvIZiRMrg2WX56acF4aaGLMOTDmMvhqvGINiVBenZJDjyy6fmPzjdDWzeGxTQZhcu8j+DUYfhmmnpY/kP4M8e+SS6ZvS54IAi773KueOGVzC4ntUnZ7CMxmQ15iw/M7cpc38qdzv12VUtqIw261E1SIOpahn6d88aeHWxP4y5kTInih+memd1DU/SyV5WWyyml7+RjUh5D8Js01LzmO8d/3mtZd+rjznP/////+f/9x1z8OXurABT1cJDK6s3/rtbdZbJHmmiwGBEQVwpcGwhZXaXTjWhmqz6JiUOy2TwWzuGF//uSxBMAFsGZX7mGABOTOun/NPAApPUVLQXwmxILZk6cJEReaTK0dRALRPKYAj85W9IWT11OmPHH1BbeL2Wtd5Ze7zDSsBkSFO9NJmaXv9KN35Y4T65fsn257On5md95bBQzPGlpct8/Mz2zP9e8z2/8gsBUtHx4doyyRycc32JyJ+uTOfnS+/Mz8z33yZlcfHZ+3+cZscrcrH////5w0rGihoYfZo28zdybiIdnu8vbgAALlPgSkQl5hg9VwiGGDZg62YY+HAjEjQdcZAWDQMOomGCBCMiAUBCxaXZeQvk8OUyxwjTRi7NYyFk3jFMNnmI0j0GkEef53G43PFc9cHJbbmTbZIz1NhXn9RijqJ2wxXre3MZyqtX2z1MxMJy43JH9t6tTX//w1L6Eop8b2N/+9q///5zrpEkT9SzSsMwhp001W2P94PKBvGNZ/xlU5wpQtJSJmszKxSq2FCtGe2lUz7WYNqVq9iS1o9j63GkraDqNimfzp1//8Ypv1trGP////8Rn996/qkTZE5c5u3ZJJLGUgQSRC6/gPqlo1vCBkf/7ksQMABZVR0W5l4ADDzAsvzLwAtiqisFOlNO7HKeONJdNrPIgzOjVJousMfD9CSdC3i6KVFKaWbuPcV2SJUwommHu2JmfNqdn04tsSji4xvI6col4kGDFZVI9pPF1vCivG3u0KHjO5rTSfW7Vlva9Ye5YkDeLazDjRHcurfV4W946vt8Ulpr4g0vvX1iTXtXVYsCa9S0FjRQUJZ0sUIg2dWTSLIp3KPEfmdX/+tlCIbxMO7q0M7KvcrbKRCARQ1FSgM+mFs9KPqlLspqghYzSC+7c06GkudDYuiJSjOZiPCuISyHQrUPExJcJuXd2cLWWYmKfNuVcQVe1rRfnqi1CiRVJGtVuftifMtnm04MKuV7c7ie1t7/18yRNW+d0Y95/+6wGSIyZ2/hucZhqvpRacUPLZ/8/4/T75UMmdx3kR0/ZUObazM7NV6ra4zjG858LG9s+Na3941TO74Zn0Z1Ft9T1zXHtiDBAQ5mj//cC3u/z1Vf//1VqlqwBazzilGDjkWSnJAMnmWdN9LGYNBa9FHlZ+wBy0MUScc3qflW3z9j/+5LEFwAb8iNBOaeACsiy6r8w8ABdaxLRTvVM9YI0ZtZ38RUq1hfzMsK8NzhMdL3i2hN0Cd1S29Yu1MWW2I34xWrqLWJr1tWlbzwoU33FgxIa6c6fG74rdvga/pNJia9bMtp9bhhWoTF0rVqTETMIkzzETDLEntuyog1ZWpIoTRhUNnsm2SkOaJA1/5KyQt5iZvWM1vIFKvocl40ONbVVbE+93rXUPfXP+M/////eYP+t/G7xt+HPj1/////xvPx/nOYuul8jMWdoVqd3Z0Z/d5dA2GxageeFlb4Uu/rdnaaJLKGef2L0kltSkWRSMEVWQk64P2y7m1mRekSDmOx5mUBxsEFX1rPLPC9oLu8dWRYN4lLb3P951O/V8N/H82N73nGq/f3/vv2Nz1/jO9+26/O9X3tXq+PFV7nqW9q/5+vf7rm+qe/+uq1IqGBk9EWca+h+8Z+c6///x/PnP1XH/z/lbhq+Oz2ib+733Hf////58Bz9wIAAgohoiYh2iIeGdttbWw0Ek2D/mdwlpUJEz5POl+6aaQAMNGhsxoVZi0nN//uSxBSAFkFfa/mXgBOjtue3NPAAQDkC4OazCHIc4uCmIQizvQwe5hKgcaIJSpCDre22ayX7WacOAwMC2W2Ztmgx1IwGmXM9VY4MTm9hsr3cbUPGJpHKWAT74jfOrf//9CcGYJivkoVKnT39rbxjef///+XY+z9OY0W4/ZjsVrhbefb/U+Lf///4rzqL71U1OUut2ruTT6wNCwNav+pM3//W6NlJtlNOEhIpsTvPOZ+ILAzpAKahYQFQxZoxAUGjoeDgbrosJnF/SioJ8qxvCUQoTAuayf2X5ssy4RSTbnhuGy/Yy3KWNK5JN+i3q+9esyojyqhSuDbFVWquatXldjaYb57qhomhpDF6scNSrMZ5Fs4uZ1Mje8jUgVbUOfw7ekePI+rhuiankZZHk7Uu2+dhZbRpNKdYu6jRVl9EpHvElVDLZgV+qvYun6wzyxW11G3WbNbUqwsqxVptrMPVcN8KOqmRyo6lnpncSXx723Anpjf9ffN4IuS9BoDwswGUOR9TmS5jN9rrvtrtrtdXY6jEYRWQeI5ClcCpjSNU8UoqWf/7ksQNgBXxgWe5lgATjbQpPzTwAKZMwdlr2RZ3Y2TDupbCi7ySI8EBadQrG15NPnwb5GXiusOYFEoj1xceIkPI/ql1qiydfpA4r+Bg+dJ1J6L+7ZoscMzN+cv0FjqbUpfPixXS5YYcX3+rKV/vmjeXfzfi+m3YWOH9uYMHDN/lUNlzLVm7Lovpfq/XZmZnlh+Zq3G31nTMze7zrgMhoJkFI////+a6p1T3VJyZuYV2ZoVds3nISiEkzfPhZYfA2LBQeMkw8DL2GVBlAkyxJG0iBjyEHBwwEXOXGYYpImsTaQS44FDHRB7nM0LZ/i4ByFYileGrREp7j+V5flghagFpLujWRIK+GplPDWHcZPmSkIemyT205pZXxjlf7fYzCQo/dvnucuMeWsr2uYNsnKrXFWuTMic7tEtdtgPqW9r2e02OZPltXKNj1ZjAO06YOPnG8W+u+zvPxvSi1qII8Lkh0J/Zi3X+JqND1FprWM/+usb7+JWmrbzff+KW7bNQWc4iCzPec35Gz2nvitoiC1WGVmZmQ0W7aORtpE2Ia8ihSZT/+5LECoAWNXtJ+ZeACrmsrb8w8AOial4SKByzCmhxdliw8AtAg2q87Mo1ShR2M58v1WTpWl7YXr5tWGW5QqCSCiTcduTRHgQp4KNV8OFBYF0xuo7m82pIT5tjR5t7i4u/hajwYsCXd/LuH5L5fRJs0vqzD9Wf03R74zHXU3zd/iHmaupLV3ny0re2r3xj2trfvnG8T6z/HWVdAeV+rZvm8e8eRzpfVP6b9rQAOzTe3W/SssRLtEw0M7K3tjbbaSSaADjIg2ChYHJRuQkA7jFSbSMjX8oFoECd4mZ2GEVyHVNRSrc6MyT1bXoZMGV+k3OK3VGU4KhjZzQK9HtzeqoK/8VexL1j7Ve8aYmLT+/x8b0zv1WoDkVElW+Crm6XOLazXD9/AUkXeNXxmI9ZaUX1/+39v2FkeavijOr2dDFAhaSw91CbauEsesHGN//dujFez7xT0pr33SjLCbo2KIBqINrtsjKZR/bvVC/Pod+F44F6qQvakml69T00TM5cyV55a8wWjgOYkWJcZdYodOqMMXxANWkRNXnC9IJWXcHVmzy4//uQxCEAGsIjQZmWAArIMCy/MvACesUF0vYbJ+w9WLX3awMv9AyVWdsxiIyp86UjlFSkDi9iC/2Zxq+tQwvTL7csY9Bv61T7L2zqN1Te0LogIN6uvbm5lfoV49UrbNrBVbzlaOrZ0nYW3W2vSL3jlRpxMeJ2JplbO0dgcpGy7nzvvbQtTB87bfUTNbZ9ZmZmZmcne3PmazD01emcmZmZmZ6a9MznZ6rbD0RFZ2VkeIZkRdpqtVGZBaQcRCQ6WDgOvKoPyYa7SmLBYvA0OyN72+vzKQ0N8fSsV5/rpQPYcyt7JvUseFNYkCEKi7x85OLYqWbx8UcHicVWMXa4b/3iaj6yxubJE3m7+ttYeQaRaf95Mh7PvPzrdda1/7/e85vfbxWMjPHpTesa+q5zZ3q2bUmjwPZnfx6Zu8eRGd/eBa0v+afHzvPzPreM51v4x+zsjw4HwxPv/////5QEl3i2dlnQACfDOQRrktMnCCL0rmZxPUyXOI5vDg7BUMsaaYaU0h9zAsaMHyy1XPBMFOSOr/6UQV1Up1qGVVZpXZSRVG1W//uSxCMAVbXdUdz0AAJIO+eSsLAAF4tYZmXyhZrkVOhg6AWD6a8kGgfZQAwAIFwggAQWgKhwEVwLByK4ggKiL2NFjpNgOgVAJgKnMxQszMUKiq1Yqqq2q8/ba1amryqwczMy1szXr/kjDr//4v5qamlVmYWGiU7twaPCIOAVKVJAQ5ARliL+YjCLzhwt93LlUre5+qaG9mZSWtUs+5issbUmtG6JQ9rTdy9MZDWPatNNk19xyXRL4s2PRR6K17rn2VXXHXX3Dah9zUzWx9K3nZOltucsfdd2i2JNTnEadw6bun7SUBMYlzeb4qK4Y917Ir983/fW7+43cRvvvq/9sPbF/z8f/Xd/8XnEdLn8xW3tdN//9rdJYqxCIBACWOhiuiImNE+mloKCU3jPeyQS/lKfzCYaQg7P1UObsmCmYkMbnzdATB1n3CPxyC+VlnNG6Wfh5h49ibi7+dab4sszuYy54NGZ9iDf51atL/6ZNY+Pn7hatSnpGtCve6sQxUKOPeDVtfM3gRo80ut5tfOfu+Ikfffv49Mtyqztuhayukiqaf/7ksRJgBY1g2W494ASwDuo757wATf+1b4/+d+7JE1/////3uodQcHtI///5T/3bQVET1lb7a1NgQgBSlwSp1vGMlh+m0ezarzpbKomCsPXC/tjMu5Mz/2xLSmV9xzbNs4tXNJJ6Z/zB+u+r/aS3397x//XOPi1t//+tdY/ziNbf8F69tPrWrQmKfCKLEon0KM3q18+zBZYL1693lhVrLFxZ9qNv51CHydLFG9a1i1rhiOqNXUGtbXiwa1+a2zjdv9//4tbG9/4zWvtjOvlOrOq6/3/92x//9f1t/Cva3IS2ratQgO42SAD3M4kCkHAXZTMtZ27E9F3Irv5WlMhJpHQhFzjThix0+ampYcGxFw+2PELE8qlcsdLikwYrnTZdLaa9HpOnzRLUop0j7Zppw2tH/crMW1udncgw1QL/mlTqSCL7ebGBqWmzrlx2H8Wu5FjkqakwwYay4lA6MEac86yHoomqDPvd/MIbG/391H9XfL2xf/L/fTXx9T/f9tm+GN6iVLmv/5VQq/n1EKHVmZWZnVkSStsEgAAEAHgLdOY+Dr/+5LEXwAU8fM6lYWACr2s7L8y8AJFwIGVEkOhs1yYeyhdGFPTL22qX7liFVdE8VJCH06rLcRg3C8J80nagcWpseTv5WpWRadzRURPKJtQ3W8RGeO13NayikrJPLXXzf3vu0sj6DVi/1/rOs7VkTskTUGK2rllVsWDr/P+P833SP9UpSjyCh12pyltZSt0P//f/tvDhR5Ep/f++/+wx3cHKS3Knf/KOBD/5MFR7iNgf/7/bWuSVuWSNMlNw6ABao1tuiUGFI1NCQmPKiu5YJAKwTLEEUGTmCkRf3L5Y6k8TpgQ9LKU30+XZSRcvz1LlBYU9IqmJTLV4uGZxcnkGBd5RxgR9ssrPCk+IrxSWhVhUu0PodI7hluc2uJjMKFHsw6g1miIawIq+MwH7+j59qeNI6bIdXjc3R3mq59sk5l+c+mPeAqoeINIcOL99Z3GhHwQaeBmM56ti3xWOpFc5WhR65vTN/12xrOIkXETPhSfHxhm3v/H+nJ4L2e8MFmxINMuO/8rIoZu7wzREMzoq222WuMNmxk4jzh5E+NsX1MWUtIV//uSxHoAGt2xR7mngALBsiy/MvADjacnCjarBSPJCHndj9BznYDuDeR11EpZ4jUTpetJEncnuo8EwJcfVYs7dvUjbqSk3cdQvExC3EiP61ajkioY4b3HzvGMVzG+q3VCnVZ/lzc86rFvExjfxr0+Jbx7+PjW4GsfP/+N4/z9/d/qu3jzTJW+4ER5EexNWxn681MX37xpc+2K///4fqhTqtD2favc6P3llWZIioiZmYiWZ/vrYwk0g2AW1gYxQFcSwl9nEO1kzAEgHRKYTD2vwQqZCaLwCybgwTbIagUS57TQ9xTgTIaZvqctHJIuVoR7IBGPEsh5utIjl3TXFb5Fa3oYyGmJwBPmSZYmsQ9lrES2YWa28FfJKbxdTkINv//WP///p8zH9PHUTtW//79a5//zmBbvFeytrqNCsvuSdhRt///31/////0IQlSoqBl9BXW/bdt9ifXEUYmpJJI4iyTEyk3CSCSkcKsoNZksD0dEgqBgNtlyMkbrCV5qxxZ1WBjgIkJDWCSPJlC0Oa1YlSHJLX1HlPAwdk0emIyw8MByff/7ksR8gBYtZXH5p4ATbD0n9zDAAE3PVpTYTGRePU3pj2UhW66iI4sR8PqOLL2fRIUKU8brFr1ViN99W4y4WKHYhRKNcuvcP0pww9iFATMdZU9MVMpMQ9RJjlxquTriTmkjbuQ1ufWk8hTmLrL6ZDyzkUzry2q0+rO2Ps+bcmWP2OI8f+nxV6s6c5lnZyed6sEdr9MzMzMzM/lcpM9kY9gad7KUQm0NMYpUSGdWZ1aFZlO6VKkMhkxIVTiTXuE9pMgGe2me5vG9jeoXWg5jZpofHfnQsBvqJRXjqOCX2IulC2XT6tvGlfV1b5hw7ZVaPLfGZXbJBkt8Qd7+r13iSHAgsW763T01St3+9ZtWTUav+7/NJ/E1u/+r3zWFaj+zi7+/r///7p9/d8aplCkm+pl5JtrhuGPS2q5zv6//j7p9Z3un1/+qldt091CYDrebiTj//////vQHNJEyiAAImFMMWFjN59nxmY3Lrz7tepeSvFUqcdtk0w7NnYa3pI2X2qrO0j7rt25f4t2STU1ekSicePOPOck/ltN/bMek5zriWt//+5LEfIAVxZVn+YeAEqC+aK+wsAGpa1rTU6anke4fWNpsCUOtA8pqkmx2sG4AIHRO2cHvSPGxs1zkjx5IzYy2t7iTW19vDjY9uPOStxsehJz5OnWtvhzfbXf/tqNprB51/xfXXtr/+vbDvr9rTXG91PrqAIM0IiAAAAA+SVS0GCWlQ0mnAzWXBjD9SXJnMufd/YojZEJOgXpDlm5IpqkS6N/PlSpUhbnUVe02tsL1ZJtAhZrOk1jdTu7nmT3K+17lmxn+5X5OWz+r7SGVs42gewmcTYNJbJsgKPbPJ7spOxJjzvbRqV0r8fUKYrW419V6u3KfZapTymru0lNpUJgYiuWpw+jgJbh1sgQEuiRDpswpqUQqh2dnh2ZnVdbk2kgGDEhqGfFwJ5QjhjAqkRXZcyClhTkMMSPi0WS67BoE+TrW8lZoqhNxrtZhUCualOnU80KebWYsOsB6wOle/XpoUjCwYbqtTTDpSXdpozVGg5xvW8Vj+Pd4/b1JnOdeuYVP9YpSms41ZkY3rnE/t/bOdWeU1v/V96d0z8fUd5asH4/x//uSxJeAFAFxOdWkgAK9sC1/MvACby11fdc73vFM//fnbptxomIUS+r43219BBVSjw////21AhqpVmiIiGVV1zlbpKbl2HtWKHUA0vCRxzTBSsGAhjZiAkkOBAYAJymCATKgCCl6EEBlCWTBMFrIAV0OGvscApciBKnKT5bs8OCaCn3kjBEaD6sTbpQvDF0xmuppSihTUfmQwVALnMohbT7UERN6HKljlT8BRWXO04EsfmX8jUmmIhKWCx2rYq3cblyZjUjqzcxJqaBn2lrkvYi4rXDPKWgl81qAo3a3T09DWkEbgXS8qrsxvGNR+2AZKii0gfeN257leImBcXlbnxjlBTUr6RJAc17NQ0RDUAWtL18tNdGmqQW+UERGKuEVQxB24vBsndprshypeyl9Xpps7bWX0i8djleG41G5bS4YS/Xcvudu1o1l8ey5lU///////HLWv3/f+z/3LGvv+goOfFj5YNhpE21x2y2ySSWKRpEoNo+BaglZmNS6DgFClAhkJr5cONw6vdeVI5BYSmKRzQSbBkk9JKL80VyxIxC0Nf/7ksS2ACY590H5vAAC7bAqNzLwA/DgYD0Y2VsVRkDJO9SZXUeyhcZYy2nWdC5GJHqIhbinzsVUlWS7PSyso7he+cx72gvJurIcGJJVjc8V+YkaHGi9mpE1bM1MVvH7brT/NM3x/jO4udbf/dK6iWvH8OPH/npreGGC7hwabmrWPrWtaVsazc/gy5xAtnW3TdbQUyngAaqFS4h2eYmHd1W21uuIFkNI5psuEARLyLOfIKXw1IULBIYY8MDQAKCl/4PwTMR4O0ke0uHdRaBxhoaOYwxVVkLZ+uFeGimxBjaPHpV1N0weuWRzdiefhci7Iraht4H4rSK9k/TwMyLqI+PwwmLSqNRqtP97jrLqScBs3LQF6i4ktq5T+F27HdY5Y2au5ZH6NK9LRJB/mCO3llurerf+v/+ay3z0017AIhdY0MBVF9IoKCJnFxKuM1Vh2VVdSehiv/////h/vY+7961GLDK2X1oIir/yGX3H93S4XZTljr8stb1cA34Pv1wfef9an9ZUp7zSNQFAlUFYAZo1sEAMGTjQ1Fgmc+MBEUgQETD/+5LEhYAduX9j+awAFR3F5jM5gACQYMLhQBBowAIVhTAgQGgkAh0XRCwJe8AiYe4UvY43thdL4vXm2Je8VZijzAEbdVPyIKxvKzB5Gvtdb5w19MHd1lLWZ2RwigjU5EZJFnRpGkvfGoRHLFJEZmUTT11Y1Q0MhmYYg+QuVdtyx4YKdeHJuNVasHyt26Cz152ByyHY27nak+4N+HXqZvGcpU5kalcEuM/UGVasQlkklz+RRAekhIoMmmtP1CvhjEcJKOx9rsPLKbpLHViyerw5vOsBPReu+sF0blSCWQikqbd9tp23LYYeqIR29DzhwBDUHuA+8SjMjlEDzFPqMX9P/bsTTW5NOfybvTmUCymYdJ5rM5e//////n6Obs45U1+t3URll9ozzW7Uv//////1OVc8sfucwoMIb3D1q1nNVVVYh3VlZmZkRLZK222IjIjzL01gdyYkaQoHETNpAETBzUALAsBNETAQcGGHyT4Axosu0t2pG26PCgLZGSI4sNb5PilBglmRt8ZPUlrUorcfp2FcQh9J+CK8+4sZfqBXEo5R//uSxDEAHymZV/msABNfuyp3MyACHWCTtNWtV6XCMdcebp6eWNLLVo1pEQLhlnhu1Yz+x+drCRPukOzdcheB1f+7q/ft2L8rl9DG6eRVJFuxUfhe/ds7Z2483ft6hjOtSvtWs491fr/OUl2n9kqx5+HL0ojTXKsEs7+IZ27meV3LDVfXezkbsc/C1q3lZuY2dQfKJZLFrz9+vlYjcbt3Zf////44MCdZ+sCA+9Fa6W63yRuSJIAgAAAAfwkJGBeCechxNRBLK64qu39Uqbo7DkLHC/wfEKTGUDoR4AkADdAM6LUOWKAIiUCEDbQ5wEkEBCGEFHCSxPFImycHELKDl0hQQpMXYsggZPF4miGnC4OSTJBBCxRLxdJo6aOzKOtRQWWEjIvCzl2+tfcipoITCtRQIXRHKImQGtdaJk6/WtanJtxZo6hQQuYmSqMqPwgsyKrvk8VkfrzV4uYPxGQGaROOp3XRVRMVGVf/qXV/6JkQcqrRLq1o00VkyXVJmP/zHyX/DKog/7356TOSWy2RpJJOUX4vk5M+H+tTcEHHqrs4Z//7ksQOgBj9mUW5lgADITKtfzLwApaGhIS7q4gwNbQVimqIAcGic4Ekei2eLw6JJWOx5UpC0CajxyBqboVScmaulKpwVEp4burzgnlg7P6uF1GV07iZKtOITNe68uSPSuXWzMOapYInIbY3aFV4grJ5Io5/e5TGwqVWWmMfuRVYbnLGS9TPtr7vVocUjcR9jV5fYj0xE496tzivUrbZfjHtw9b2/s7mxzUeDw7UmpyS1/rnnGuahU9tTs+Ku//Z3IqTEPDu7xMKy/32ZmExCxEykKE6JGJW2lcIdS3ysSH7fUEMO8wBicKujkefi5RqkNhuNAlxug3T+G83x4u3BnXU0E70BBVy88fqVarox3FXQ9QT1X15XK2fNkMYVWcDI80X1Z0+vIr7sECamJWchCgvvMXXgsN73gfNYl4n0z73rGt4fN0aFWql3u/xj3jzaZGBkQt/HzuIhc8a2K6t/uuN5gU1C1/r5x/Ad00XBUVZIcdQKyJuArm189x8yzZ9YIN/////Na8S1QKEJSQSEAAAAfY0UcoRBGNdnQqIJ5sDio7/+5LEDIDWLgtB3PWACsY+ptK0kAFFOraso1S3JHWyePzni7VH6C3K6mzVzzzHJnUTWJlFs053xGfk7uh1sv/mHduSNkWs+2tOtu0SbrISbWTWuuMwadHc66aPIeTaqG0haSJx5svbU8KnnOhrQxBMNgc6jm/NtRWpEmmrW9w522WpOPGxsbOuJlrP7/qaa13GiTSkEU637/+uHX/210oqkpzt7r6lZds37r5VbKAQ6UQDs0zRh1Bkg40/EshyZciGHff6H4ZlkD0DIqe9BbSdpTU/RIAPEZ0hEAoiKWlY6nWESkZFFllUtOrL9iVVmO1Py3uqHuaPbnX1/jdzhBtRu5vjiMhJhQxUUbNMnLQlBRex1NRpU1CDCE9y0kOJxqIoICQQZhcEcRTxRjqVdHU7Xj7qMNyGra1TKfjt3e3nb6X+evX/qV7c5f3O/X///je147lZc8q727iks2k/O2ZTN1d4d2d2ZkTSRtEkBgwk5iAouJJa8EJvhgMLAoHqO4GAgqiqoqJAKaEiEpuOA8NAWZNCwJ8VwCqF2Tkp0LCOmGUh//uSxCGAHcF7XfnHgBMVNim3NPAA/DBZELEDXxnHuTpTkpbVoOeUYMAzDmL3HO4slqAb6BVUNUEzLGfRf3FEEhP5vLC8hRolYu2ND4xJz8QhiXJyGUdxrK3wYtfXW9ea/qn1HV9MrY00WY3v8Yzj+wLcYBeA6FYhA/xyBkK5uN4ylDa0sLp3SthqnXz7dDo1tJEXNHkrE3S53iZ2Je+0ZDe6Us0Bhr0Sitwo0G0W0OgEJFP935ZR0VmDgVFCXyvtIP/3/+1qbjrudpTSn3KR2BWvnCM3ZdhSDcGuNSZFGIHp43JoALellTEOR6w9mc46tg5etTA/ft6+7vBN59KrXUKOoZG7GZ1Grt2n2vaxNfyQYTJCgPGFXLiHC3F9Y38SFH1GmtaJEm1CtiFqkkupfTe95lxi2fm9IWJKx5b4zvI6YNfTNPXOEKtZiZ9Ro1LbZL7fLGmVxlYXNRqqKjWaAtPXOCzyxVW2udXCNvckRxa4K1GbIt1XHmko6xjP///xGW5357oqAAiLU3x2x2RV+tsjDgjFgKd8I9eUf9yIAaa8pv/7ksQOABk9mVH5jAADIS4svzbwAtBNxaLbst0g1AM1SHcJmWCplywPTROfeG5SdjNi3K+VLFd3JdjN5VMI1Kq+GdixIMpXG+X8L/4dvWNVcLem5v3Yqf2zv+c+x3XN95LJmX26nMtd/ufPv9y1Y3hrCk7zOQU+dShh+vl/MM71y3zVjDu8MMc7+eUw1y9nNxeKSiKVKmOu9wuYZ29dx/8OW+73vvOYY5frtiH43bzy5Yp+959jD5H///zAPgQZB80H0KixDRDu7u7szW2SJMlIhIj4k0MOaswjPvgkJiYADVQr4YG3QFA6n1D35TGLsOk80uQVcCnC3CeuI6B5n8MQdY4wA2BoEhem2DqhFzIsyHNvMhnVpdG4v0B8XZcMfco8EtihOqKPVGVzM3uUPWvjGWFuNE+FIfbh5L53X+m8/fbn+ZWBLvkNXH9c/5xvPz/814JoTcgjiT8tjQQYuZyqFrZfaN8XYM/////P72HCxCjN6LLhHhMc1Y2IMXWfmDSEWt+7ARHrYe/PVQTJJJJI2Ukkmk2UgVJBcFkPfp0HLnn/+5LECwAYRZ9DuaYAAxUxrT8y8gJVQYkufjWYw8tJGJtnbzQ+gPrB9Kh6V6YWSsiaPTg/9gQvhTE8qLzHLxrorreh1cnUThUte9lsSSAqxxa3Fy9bPHD0LLdaTTVz11bbkV9rWKbJYWtpQ4go++tY2qhbNqGUtOZb48Bak0Z+OKnYY11P9232GUw7T5hkNnY0IzHk1kS4anbrz65Wd8VVssmSqF2GPl61wzYiWMk3FuZLIsReZFxc+n0Oss/+WFLkmiI7vLNDqzIy7WZuJMNBsi5cUGr/H0rS+OMOV8vmPL5MRdJNNCA3aBWisOQn4trMh5osXhopwZsxDAiwTDHicL+W6QUCFmQxISu1fMnG1tanel85H8TT17WE3nacS+fsOBVmYlzfDyZWRK3nitcR1EtCfskzO33vuHvXh+lLqNnVascI+/jEsDUOBR5eWHHw9xXDPeOzx9XvRXv31XKMwP84j/Gsemt6vr13/WPm94mNU+9/f8KDm8slbRBzRX////4WT7mKAoMlQzIkAAAB5JNlA0UStg6gnIYqvPKZdMUN//uSxA2AVknzRd2VgAJvvqcitIAAiF2kyW081JA2fLJZEHjr7hmasliXftq2On5UPXTnOSdcct27Wx7o3JHuHOhJzrkkjtHaeVa2oSSJRqs6+Wo0kThuPWrUEokjaOk4SicYgggPSciO0dJq116pqarOcH0OTbUTrWwkbHUTU7TmtbbWomp2nObH7kknIt0j1uv/h3y30TUklrfc7/7v7/2tdLUXfP/we4KqBoHuoAAvcPOnXVje+w8UXe6TPnKHVfm3IHKfQHAfDwMm0McSEK1ihkuoNihEMPDpZh5pjGHmdjEPPKrZF84ekcFJn0k9O3elj6hF+DLqXo9ZkhIpkKUabUvL54cjkGO1IQYU6mGCwNCB1eyh2biCiPpLqnuL/DpVqQqQnDdLM09J93fz1xxP98SN1r69LfjqV1n+J9kqudZHVKIEhlVWR3dmV2WGdlW2NtEoEgFE1wHXBa6JRZzhc9K1n6dTDYOdqTxm5SvxHIGlEPYFcW0OsQ5ESNKWUKVZUssyOC4V7OhyfQlW73ie1080KtK4exojV641N2dgZP/7ksQsgBbVgWX5l4AUEMVntzbwATTYYGMQnz6/1v3pr5pu12P/X+4MSndXvm+r+GuZOyz0x4O9WhX1fESJm+6aiXu1N8GHAfZht7zP/zX+ua7v//9f//9uo00bnsezLaBNi0DMKNeWPP//8QeEDK/zv2ID73b/W1ppNJqNFAFFAs8Fgk5oGWaN3itAkTt4+iBg6HgwBbsn+IQcucXOWiHMoAxFQFaiBcwq1CHCL6EYiHG+HFESRoqwxbshd1yaKnVB+pVyV6tkc3KIqnr5S5bK6VLi5Ma83bosKxjamqPFncpmyLNHZoMOdkT0dmtPHYmWdWqiEfqcZDKR6zBw5NcqYM1nhOtwlI+onNQ2ysGD3sCqfOKHrca8C2nJghRfuA8nki2s+fqd+pW6arW/YLVVEW0CA3vneM+mazwcVvFVt8QswZ4sHvs43Fbj/g194evYvV/Z1usL////20c2Mfes7qsbzBdRvL/////nWvv4/xB1WC9smQBuo7rrnG/JImQkCQ0CjIg4W7HtIxGEv0nQlUzaA8GB25BSLfa0HwjMD+X/+5LEFYAWCY1HubYAAsOsqz8ywABzJIPowJStOwdOl8+BojOkZe95om4gvHp+HjyiJchDzBddQ4WLa3eo77ietnnKqY7UrX+Zn/v/0o7iw8hP9q3a97vWrZbXOhg79bft0J3WmQzev3+b/D0szPb/R05Y75y0aICOlm3Hep3zmz+2pf/vbst1qTLix/mOvHRvbyP/9DUW/0a6wAKvIeqZ2ZlZeo0SCQAAiCbyyUi8K4tr/l7esrdBH6ca7UvvMypaQDx1Rd05VL1pyw0ctLC+g2xUnfVnjKJ6E4V5NrN2/v4mNCsKzsqa17PT82rWW4TAzhZSTvTNdm20p8jIqqhzLRYGJsYVdOZ5prcmZn+hmS8ak8ZlijZwOYSk7D6HXZ3rPszMzMzLPyWRIA5C2JZwda533XwRZDSdwmZ/gABmS7C5p5856j2ro/f0KiR//9vtbbbbJba5HJbSMN6RjM+UQtoykOAoiZMPLaehppEMg0BYgY8UBwaYEDhHS+gB4NoEuSIH4DiXZQHOOQWeOGAW0RUxQximDaOpTE7MYhCRQkwB//uSxCsAHxWZU7m3gBLYMut3MMAC3p5GnIeRushdYJlWeFvOlJNbMdyOXEzcrcTP1IabKTy7cW14ZR1J9Ot+1ExXSb6I4vIz5XKuCyP6NbxDUHBgQEyhzkchgHVMxQ1ZDQxQE/Q7LjSNB8PwjSOqZMp1OHCwRmO7w9VSpHrduzFlWq5sjm8iFErUGlReofDfofNqI4uKcVVTpVSlYmeLGjabcnrUhBxmM4uJ4LU7O6pGgXdP////QAJNv7ttZHJK1GWg0GyUt6Ts8fD1u0YnsQwDjP82FZK/H8UrJR6KzMDogCCObwHBFHkawYE4x7zjw5PrMDgMF7x/VDZ2kUVhIKkRLJ0HLzDYsplVF3DgqgzCB+uTtKVnMk41fMr7xt3n++t34P7fsspFXE76wpHkL48BR9tyD9+8uvMVpecntkaA8bZzjBk/qvvkTnX3afNpmafX92/zszMy/0DmdzR5q0zfXn/////Pu1HAGbEFBEl5eGMlRAA+lxIFiLSnGi0LaQ7T7OPYgZ+og/kOvicLicbO7Pv5Vq4dDllNS3fDodxfP//7ksQaAFVBq0vdlYACgzum4rSAAP1Dr91znjY2Sbt/ltRbr/a2PlFqJqau3Oc5I2NjVE1a3aampseI7cqG4PQEQD0CEQIfgdE42PKpHnOc5yRs1xsbJWiQqizWtRaiat6jVHaanWpGxsbOc5zv3Oc5zuHQ6Wta79u2f+FTrk/+HQaBqIiy4KnVA04vOUAHhNmuAkwOFL8gBYSq/zL3blj8RSzBMmnhKDUadTh+FaSqHWLqNEMTjAuEgl6QWlK7bJose4yOiRrDzrVDKjGaw91FQQta7+fdjO1i1rUhLihruL4qKixAsKDRGVgaCxQaIkaWowQ1MgiuEe4S35GLonIu75A8pZohJOaJV470Sr6SXuT1ruOlmmjetrqa++X3v4i/59aGHlZdpU26VSMXaGZnZ2ZmVbboq5EYRWiI/SPeRMfrpIrVWzpWFy4s4EWiTKZ8pDsUCvuystVQtEvZUZJIwoWx1byUIyDBTSPvViw8o2ufPxhoaSdcp6t9tO4KjVpO2ljTEXw1b9eV/fbPHUDuKzsp1wN1gp1TE+Hqo81p/Hz/+5LEOwAZPZNn+YeAFFJD5/848AHW76JM8YUedBbCwVrjEKzVZTRJo9/6YiOoZ5qxkjw46nOtzgx4L3WavcXe+s8eWtLTY396/w5Ob+OoImq32/niKN+ywE786+XsWsUJnf/8v//K/yoCLvMQsM6IhoTdKblIQCThtsEVSkBSEFfuXkoeIhMYHEK1DJQBMNBtKIRAFBUwkCi6iSxMS7D1CvAMQjhb0GGmxHyrBMzeMpDS6DulZhZx1HNOex3YOwnSUQhMMMsFLuydrKdspXA9kc8fKlmblfJA8VjbenbPoieeNK+zPpqx2GZQyn8qVmmTehWY252ki9CkFy1vdpOb7qLncjDCiOLlDFeFiUW8Q4U4BUfTU9rFvjN2EhqhxCbFrF3rWpBc6Qi9D6D+OPTKrHDdmJjgwpIGFSzMrKsM0LxX0GPXTCtn+znQzv4tnBOwpm6diEOntf43nLLrd4ucK7////5h1m/rCtjDv+taVg////++4NP/rGZTPxKKAEbkcjsjbjcSbSQRCSKPc8NhukVKqqZny55Awumf9li5HVi8//uSxBIAFq2FTbmngBOCra9/N4QCcXaeK9mL0ijrPgelbKyNOprubOn3PCQXlAvGkP9CEnGT7ar1c44Wn8dsytOTkvnQoUOkbH8W2q7j9xzbFK5zHvHhRctzjDpiDfcSuYUbx64gRN4gVhRJK6pne9bvi9fTNM5q4fdv/nWdVpveL/PgXjx6bf7vmFT43SfftHrNGv85+9fXzp/qs4mBIUBcTf///arvN5GVFU80rx/5dLUkkHIc6KT5Q5WwUzURlJ4ZeJkg6uYWPQw4BSWnqIwsZDi4iCgG2DWJzMibVxDE4zli7kR2aTHVc6MXRUYY0yu9MVt2V9Q5LHeLcMnS1XhbynajRN1/t02DR0f1Bx5C86uFeipauWu5dySvhGLDJ5qiXGFXGl3YjX/j/99PtnDOBIcnYgjnA8Y/9f+9Wsv///9f4gAAkJqAYaKbB1KC0BcQSfGqtLZ+tTb1f/H///////SsLlo/tPcR/JZADOIpKmsOIsdd8t7Vy3y7kWa1zfw9KGdMEIQ5JJJE43E0nI4Sk3GwoxTUap4dDrDo9GV6Q//7ksQNgBl12UW5h4ADGDBrdzLwAg9sO35VAjtQIeWl27TkGC4y4Yu3s8kdkfrqRcKp8/Z1FHiybivH8mWzLLWakDT+DTUJ7Cd4xXzxoT3UO2tvJoOvPF3XGMQPuJLj2j7lsxRta1bwlzJbcsZ9bFotVMq3zXLNGfC1qLtmMqZWz0fjsVbcn4zL7u8bRcWzjAYmasOHFy/q4Rd03EjTwbPKX+b01vbni2oeaV8XXzvEC8//+/a/+Pn4////9fC2rBbHfu6Iu27vtrtZZLbZJI202IyEYURFpIQeDTrqaWlquwACBgK7X1YAputlUt1IOBW2P5RnA8fNLYdBlvJm5QYUzxQwD+Qs0V9iVFZoh3tr6O5HAlFk4GO25IU0zyG+8tVeqVw/VKri3npi97atmFBj7mY1WdDWpK6hb1f7xelJP8xLIO0RXx37QzvK+u5sd9Cvh3i0WTMGX2zEhs5kMnVigiGmq8b1mPeLrObZrrVMXzvH/+N532cyFZEBAM2lz/////SIAGHzkgJwJReZi4ZVRuyAAAbradxPi7KI31CfaBP/+5DECwBV8a1T/PSAArc753qekAAh6nVycqxdwJU1tm0kmyvk6lnl9jJZLYs7FSPqWUj6qsGos3BCyCJlIibFLlUKGUryW+454xZjLykiRERMRIUKFChQoUKpECQJBpFK8LBUAoEwWa2MVRCAEAIAQMhkldHrNFQRAyGUMlkTSJFq0s6yJq829VrVY3FWUtr//1L/////ylLf/GOfy3+lps5+CrtQNQVdEoyIssHACDEzEAAAAegOsP0y0Utneq0VJtuOWAim1WH+JU1pJso2ruWJ+JokRoUQkOrJsRi0pueVMQYqqVnUpo0ppRRGSMkChGQKqLlC6RY6HlThCWEIaEwcHyQnIEal7GbFwfjaNJ5hdibFtuCpAQolUTKBeR2DdOu4bBNE7XfI9EZXFNvlHNlU5+C60bS8P9uf2op7/9+1/LZf//PDNuP/9bW///5/v///9f50tvfIu3qVae2lt/u0kssjpLIYEJB18aFu9Ef9Ouh7FMG3TyaBK3qZE2Rlc6fsAD+MYMkLhDMronYXiAMIM8/tpU/cZc4jY5Icf6n/+5LEIgAcqi9duZeAE0S66b8y8AAc1SnrNzn7wGM7TSR70TVtxqFJLDUjCh8VzRyuICdxJb1xeVv1N8PIjAoJocKyhRTOXXPvjNsV6ogMmHkS9Ik8iRbnvZoDPHrnEO8aL99/fDPijya6gqpW5PNTM3yq1wRKprJFgYxu2/vH/Z3CHu9/f//37VBPpilhOe3c2K7vb////////////////f///9KelNf////7ebxb/43LrEtfiUjGqqYh4h3ZVbatxFkoFJwjOk4TNbFy54UBmkFGBLmsJbpfs7QAM1QwEYZguE6WFAk8Vr5DlxFTxvtRynU2qKMzI2DFQwkrKeClbz4PBRPUa1I/yOeXiqgn1mx1R42YGI8eHE3PhmlRr6E7TuP/rGL+usZxmRPTRoZ6wGP1pS+nlotM/OO3a3lCW6z7dWE5X7LWPX+TFXzljH+/JfslNIab0eu6Nr1WxbRoMrLvEWmcbtb338b9P973m9PTNM677X/xmv/+frvv/////L+aX+/9SgAO22d4ZaZmRN/drr00lLCnKDw+6fKM58Od//uSxA0AGCWJSfmXgAtAMev3MPACCiBpggsogTL+wA1JdSpmQWiEjiOM7D1jmOLYXAnDIwlzYZCgB8MMWGom+dEKx4tLlrcWGU6mp28jGm8V1FIxyu30HS3c02VyfHcq1EfRx6nkh61AxWmcZhs7+WNeDqysqspOM8H2jY1t3j4lm89sZzrLyeBvf/nu6fW3rD7NMWneUtumt42/pmJqa7PO6gZ1utP66cXseSsaBv31NnGs3ZLwo7i9s+Km9t9frt7ZbWmkUQSCiVvyCfURNedSZlaNztKrqaKiayrt9ZQ10nJWNi6O9Sk4QhEo0yTKJ0OMmTWUx0KYpACx+zKo/9vXzU9OjBdydiPp9OrVWZ+OCj/DIyQ55VMpUNf7pDcITnvUBk21qt8cqHFvN4TE9v30aus6v0IiavAZHzVDOmEyOkkocets0zCfRL7Z96pWOzyF3VrS3O1eoi+l0QwypM/fr/F+4kT//////kNIKTxvjNsCOf76klZ4cLP/znELZu7//U0YpsSP/Lf1Vaztrrto2UnKnG4iQTJTamVCCuXVO//7ksQKgBiRsUe5lgAC3rHqNzLwAwLOCGavE6Cjs+smHFtOu2rCSEThUXBLKwixkhsXnjDCmE4Nrnx4br3dXP/JSdeUNo6rSdAYuL1XIm3kePwuvtNoTKS+IbKlZWtJ1Y/bJv0/rtawrEVYCwgnWTb7LBqutn7be0bnqi1fZrMkctSzFM7Djo+m9KSz+5tFc400YpCtZbBA0nSZBR9NC05M92a783OTc+x5eref7jr2YZ0q9M5M7MaCSTvwjlwAgX/h3olSRLZJbZJErZI2y0Uw0hcWfPwCBx8mjUybEDTX2eJm654qy5icALnNk+CVPUClTMQxwop10hR4qZhN87IMVQKaJBNdPvX6mWEQaI/Hq+r1M3LailXB5oiF3ysVz6zchCw8hQ3KNBmlnk38V1Fft9NeBnbhn4ft8J/uG+xqa9vvMaPT01ul4ThjW8arW7BHrelL7gxJIt85vvf+9Xh7dxcQMV9t4vumoEbWq6pXH+/8fSw/1Preom+rqjMneHZ3dnZlVrdJGkiUAyB7JChMhbHpHFQK+Xyj+DkSXyVb/wX/+5LEEoAaKW9j+aeAEy6zKjc08AJce2ZLAJISixdXZwCHFwUxDDCTsWNEAFDChcETc6ls+CSo88mUv8dNELcFL35UsZ4HuplYnD+GSPMrzwbT2JyXVhdsFoVWJnY0PTpLyjSDhZtccMLLX/WPvv043nuYRJDkVoYeKwbZmbqyf5/9tYFxCVnIgzcLAJoLOeQ1yESUruDj5ZXuv///42OLeEpK4yI0OjcaCMzZWRs2y46+awrmQVEv+Q4x1aPqf+r6SDLbLZJI03G23IU03JBOzSlFHIfC3FkSAvIu5HlwVupuMqvLVTxFzUbQX5acy9nW3QE44lxV6JQ1zbrP07uXLi3QM0V0ZyUOYsGPi0s91KxRIcBviPtRnGSDCtBxnuswNRYDK+Z7Xc415Iz2PAfWtum9pGbOveFLqLGfYh5hsO2LT+7dAvJvLWIy31ixXyFOT2deFjP6PSsVq1PDfoZDo8bYjJDiSyMSSQ1kP6GctnJ+3OELNatTi2vduPQ1yU7haNqsOPHztUfR/3fTTe2292tuk2tjkbZbEiHlvhpCya4P//uSxAqAGHWPX7mngBMUsGx/NvACWQY2sG9TS0bk1JY0CyhA9S7h6RFXavV+2k/qzNsplCHl+MhuhM0zmjE48OeeNIer9PKF4oFehkyGNS1ezqtb2izV7xuJwdBe959cvI+9au8i5jXQ+z98XAyNUv94xmNau7Z9ftzkZBcx6zjOhk1vWfalNV+fn4rneN/oeo47yn0/joYoNQb0tWsud/ObbvPS1J96vb/P2MQK800e4MbO8VkQEHHP////E/Lh8EHAgypMTDw8S7MqrbpIkCQSEmC0xoZngC3xlYC0IwwBASA/xbwSgDSw1bimicasI0HCEFHKexQbDuKM5C/Hg7fliesrknhMTvQhxOhDkpDO1kV8yOcuVTE9c4qWmPY9VS4J5XFgJ+okJYcstYttWrSBfeYCutFT2/r+3///7DFkjoarTualfj+vzuaX///P6uJEXJOqVCWxVGxBe4zj1xb3pj////H66kEZVN4rFAVcVhrF97ZxjOf81///gvaLOsZqPajxGR+pZEkkkjaaJubraq/OWsKBx3wLjFcW5TsWVv/7ksQMgBkdvUOZpgADE7JtPzLyAvb2MM1iLWY1LbTUxaeiWEgnl4yHgkarOS6Xzs/CQwhfO40RgiJ/O8mRN6iK1EXrC4jMlUaKJtxQeNWyjsC/nHYYYE7W/M0a+nvwu3ij+1atWeMCOaTRu2rz6I8rZMjtTITF0urIrJcQhTEfW1/OvLZKixI1j2RwrB1vUzdZSr2lO3Tvx1hnXnnJmvy3SuU0yhYRxHbS9bXN3ocmdmczsxVba5HzfQepYJF7P3hqBZ0iJo8wrurwjMiptXG0kg0IkPLSAojkI2PIRVou6Eds7FgXWZyyusw9fi6CVRjRTpDUIiKpnw/ft/a07ESM9kXH01NzlEYFQaS+OJnhTJ9PvraVh2WgZnhZzh5RkzDXm+K4sO/v2tX33rDzVoLE3sUNW/X+P4WWSWPDV8dngRJawGWE7ao+tXp62hajZ3Z5pUbpjW5WeA/mZYD/EGj2ExQVZDuxZi6vnetUs5wKRNb9/f/9bWkGqWG7yCwbxO4//////lUiNyECaGh1VDRAAgFpZyz5esWGXaXXDkmdF37/+5LEDAAVRgtJ3YQACmu+Z1KwgAGd4YGjeqMVOoQ6qxr1FA1u2GOSvMXNR1HSrrHz/qzA2FjjmYqaa/pZ9TV6r+muVFRU46ymKDoFQCw5ChY4rGEiwdMPOH35QAwAYFwNjmZoKFgbB8cUxS1Eqah5J8Mzc0MEEAUFpsC17U1kjnFa9bhmZmqpJS5pW/muauosYdtdf+s///K3yHNSq1DNrU//EMws0wmKrRYLSBXSCRURfNd9hy24OG2BxXEfmFOnasEmg3JLpy1GnlD2kRBYeeNguRjjoLon7tLhRcfP0y5KQqSVXzdM3G93fPKRbTyt1f3JGIsRNswcDIOE4Ez2EbKkaQTzTWYUU6I0EPdsOsyjZFdahqIEiGi8vdvuijX9raZqll+Iqv/v0n6r524//+6mr4uZnuxLXH3rlDHqrFrajX8vm13sj0dRQBAQDIPACsk0nEiO9ZcWoXOhTBGdh53jDEFWAFIlCpEAnbX5N12YgDOe7KhsJkYJnB2dJxrZ6w4+dJR0nz9ZFerGBOWi0jtq+pjw0hkdkSRkN65crtW9//uSxDAAGZWNXbmngBQpxSg/NvABar/TxP6NjazsbY4WhRswYuMZvf6mzpYZ1Yg5levsSEYzRhisNnrVHzHj/Wr43SOc7SZbc4M8DSEK+ZaYYLLXNGaSeA/hRImcbp9fWu7S7xvZY0RWLtbsrMxX9dWtuuIT5///voXJgk44f+d88QnERERKMiKqJZXJJQCAk2RjrHgi4pDtgF5F2g4PkYOH3uKCYFCwJFS3phQKgKLbHWhwxdlcTFPnMWM9lWnWUn57BMHYeaJYI5MELTjYXhiOoh49R7qBcODSS56qkFZXqlUjmJ4qjLRJ/EiRmTaeH4bjAzp2AqELShzXVLnIuGZye1yuNPH8FOVyyxo2mUn7xa1JDpDioa513az2NhEIc2iPMEBm016eE9f2rBjQ8eLVXtN2OqleQYtbQX+m4wlO9q2RmdVN9kOffTI5Vi1yqGRhiwlTCvVqc4s0L7uqrQa2iwMwo8/rm1vBcJK+bfg/////OVdnevT/5+d6t9/////eYuvrf9vb5zBmTFkbktccTkjabRJRKSLWxgeg9ix/Lf/7ksQLABW9fU+5h4AbGi5ufzTyAol+2TtKfV24Ehbxy13nNFgS4VQxCyFgUq+8KByLhCnYDOD+ZkxWdajo4xDSgLiPVZZzlU7axNrKhitTqkYk5FjvaKh+/aZHu6SQolPO+tSHSA3v8/MaWWsWNuP/Svi3t8YtXWIdLb+cXxmLJFhxKfPi5tWTe973mN8/XruuJvv799f6xvWtZ941JKVnpj/FbW1mEiVg3kk2rJVw8w8S8Q0Pt5a2EkXEweUVcCLcmIh/TDGxp4YAEbE7Ba1ncLjpruq5jykSFwUraDcVBAT3HSQVQ4P5PDIMUEAWwdCGnsK8S1+hp0IktiAhl/OSjGwN0r+E+mPzSgJQqEWq2VcPzdeF+fMT7cH9nY1GCcJwZD5tVr2FuX///mWn0LWITIQs64/rCewp7J5Dv//6+xc2eOyU1u92R4bzJaD6SvVi+G9l1TOs6Y9+Izv49IERRz0v/EpLCht3+ZFFPwVFf//D6gB999tY3LG42ymAQU2yls1cpxucH9rSwSEm2yYcEDwdwnVhKRrJlAChOUsCXZH/+5LEFwAb3Z9BuaeAAsWw6rcw8ALey+IWu1Uq05OzjGMQqF4RQ3hIi8HKf7EdDFOuKoW1tkaEr89QOSmsfjE/VLOsq5n0r4DmzMDGzP3F9eE1Xlvp/iBasaeAxT5ra0C9V8zlUqf6NkaVqkf69IUSzC1wVhCo2MS7gn47raIwQYNYeFK8t4k+9+rIpsUy4szM10Ty5ZZGJqgzztzfA+MPYCb3P72zuFZ95dP75rW9f9RRgiYEBhQ+S+IoVPD1qPin32SjFSpJ9skmklbjkcUhSCYbQv6dI7XibeIEqxNQdrqd5MF+o/Sw1DjPYqiB4II6WpLtq88gvydGshllQ9pSE25fHbOxVrBme1oxw3mG9lYH8CHa+truJGndMu521nn1NCapoM1olbRWWFi+4mWf3+K6zq0aNrVMa1v03j5tEfv7x9a+Pi9c9uhyPaZgwP8Ku8fOKTbpT5hZjxNT33W96Y+L6v96+s0pn5UES2IkMefIf/////vqVEd3Z3iGdnVV1sbbZAQDQD+sEAUJFiYqzBdKxlL1ptPbeYdxpDBWtnmS//uSxBUAF/llZ/mXgBNnsum3MvAC0uw3pUIOI3Ar1Sp49i7G4nCwFzQx+uniELcVsYFcLAT8v6KVsi9DXTLV3FVx0FsDPPQtxVx10zMNt7ktullwbyZUhRF/PSPbPhWa85+fv2vRXoh6dJjkE/znULOZP//8b5AiMmujy+LktppI06VrOM51/31v////X9OnShZc2FseHkOBje2iVjwly8nWIQS//7lNu/+wIy22OWSORttuRlJNuQrM8LFuuE4QOi+4wMCAxYBXSeR9JiZUlO3AuElJj9WSTE1Kst8ZdHMdJfj/QhlV3wijRPNYPJ/CVTxXn4rG7d3ikXMZ6rldDWT2ZlXAjocoIScd5fuMbd6QLMyqXo6nb5kQ/Vk8LbdAhzOvvF6wpD+vGx4cCFEXaw149p38aKr1ZdapfW8vAPzdEbITvEKRSxQ6FbMhcWeI4b0rDzmzEiKr3bpYWHUXMkXb584KE3H0qrUL2jM1TvmJWJZrjQWZuZXlI9YP0Mp/+dWr/1UlW6KW2SxyNxONJBANEe7RokXyOHV2scoIMaAlI//7ksQOgBceL1u5hQASyiyu/zTwQpOWV5+4dBDIyAqLZg8KEgqseIADoB5UnIx0glXAvC8AbCnHqqznMeXHzlCUeHD80sRlTmq5PEGDYAYAAAJgvo57DcxrXqx48IRbAqCIFjqtnZ56MaTzR+5gBcAuFOAwDRVmRkvqef/xEAsCEBvBbCnBoFhiMncs91U7ZkdLHf/k5UfuYZEQIgkKDwkJz/////////+Y1vtY95OTnujY8w81FU8ur/fT6eKsqsHWAVBZzpq2BgIxkRJd9v1ITywz5tujY3SdIQO8h5J12hgsqHGSlD+K9aJarjlVyKYk8h6siJM+G101eEpS8x2co0cu9NSplseK4OIvrey2xvyzNc9VS9onVNs/orW88ByjR4tp8VuxX29e60rVYyTKW3x849Mfe9+jbrTFCTylQl7jCJXCqrr/H/hb////9f8oYcSu7WywVbEgxXu80U0aqXVqIgmZmJiHZlVFu1stjccu2NsUYqcgmswML9V2JHSYUgAAAJWESGMujCHNOuHBTichG0mRCmyliFnCsnhPQ4D/+5LEHwAc7Z9H+aeAArmwbT8e8AKUp850YbiiU6oUSEHuwQE81QUCd7Kula9sjFqRvivmZsVD7xk+xOL+rnPO2erXOuGGM+mxWDSGy5gX2xyZ892xXJ5oVcPVcRmzCuxmy4RTnhYgRdOsvIj/VrBqn80i9AbtMsZuJK3wVzFsxMrI8ZyTKViQCEpqAqH0zNdzhuKpccG826rE3DVlZpnW5bHgSxZesjOuHC790xw4LvfgubXFUN+R93/4q97SJmkQ8qru7szIm00lKgLJqRkdQxFGlBDytLgSEkok5hot8ulIiWFPHMqSSm0i4dG3TVARC5iuKvj5cI+1ed8KO3w4Tb76fv39oXhsEWFP9/VIemSi7YRXC/sL3EPFM4x///fFnj+0y6p87hZrbW/9f0zuFapyrpPu1SxYz/re/nXj+mv8fWvHYocrxjjVfszrNdfH+rf71/90/x9f7/146HKBwBMShAiCrP////KfpgSXiWRUMYABARhfhlFGOVQIUTxPmGe7lEN6ymT6HNMyyTS96x4qNTLbTZtSjA85zdz2Q3hZ//uSxBqAE8mrSdz1gAJ5tWcSsoAA9XFw50VLaiIc51e518t5iWtrc1rYtznOmZpzncM5301qMkkE0tpS2lJsmampqSTU62USSd4ua+fkeRpgwVNYPHktyI2gSj6ak0649uSJx6Lmoi6/7/7//+OL5hx4qXv2t9kkSVg0+SDSgaykkQfsZMsRHobKCKwPEzByuag2XwzBr7tgkgqMEQtVLGkoczxQ44QQnDwxyGUew2RjyNfmouSyO6jbOjMKU1a9ety1Y6LtojurnVhzSpZAuKjhRltrKGOHhp9h/J9vbSMYiBkDIiIsY5+PuRouIQ4WY9kU4WFKYeRMW7lDLuzBzrcc88+0RX/PrH8NK0cBBU8htd+0SgrPrKqa1RVFRVeIh3iYd3Zm2sscUZjFiKEtjYVtCqETsAq/fRqULfSQqelsnZQXBKB8i3FWWG05xtiHryRgtd0Lfu10QRsswwDpUs2oTPOhjKq6JmK3uo8H5zelGdWSNyggwqJ5RYzr/++2c/ydlzOcW8f/lq9taDndLTX3bDyWMwL7mrUfn5gwrZ+YNP/7ksRCgBfRg2/5l4AUCkQo/zTwAcaxnv8TWoX9z5C3Nku5shoH5uvzWv9sfEGHjH3rH//5JHjyqg1Ehq9nlV7O4x7QXG1QVS09//q//pMji7qZeJVlIzktmJiUBUuOGXaaRjr5GTe8KES0gCEAg+BUBnwzJwKIIQAqJIjCghoi1k5JOQ0vMdHk+VjC2QT1qvk6P1Unap0TR+e6usrEgdkjFDcXFTn7eGrVMuiDHMnydoqAyxKs7K5rhlP5tc32XqE0YWVm+d7reaeyv1LI+eSsCEq5PoenbyYs4MTWpbYYrOa23NTpiYGFnesM2M4EJTsLD6z3X8I41Vmvlrak+Tpd4V7sfSvYJUOZmmWMrVLaCzoQrYVaQnk7JLhqguGHBgRNHA6nyWXnrnI+fRZVzrOMZxjVK7zrPi/////fib//+LS6z//j/////Fv///WNeHoAaa2XK3Npp5lEgAgIkhFLQ/MIGuTojG12lf2bYjLXGcaOtfjJA2cWCE6e1N19ZUL5yyscFzbnDLM6eRVa23UkGXTHaJWTLMsV7Ar3KrjZghz/+5LEKIAV1YtFuYeAAxYva/c08AI60g7rTVMU17Xx77zTGd6xu9b6/xTwNb390h7lkzHzvWY+M5m1nWN1pHu/3j/2zv6x70prE2YUR56Yva9fquaWpnG6an3Pj6396x8ZrE1bNp0mm0L3HLv/EP/TyW56Z/22tt1skkbSJABIRIYsnQ8bCSYpxHoWCBQVTT7THMcaeXM1vNonimcpKrl8nCXow+kJnZIaqdMxRm2pDnO1IO0e2TtjBO+PprYz9eK5s3jL+0zI8RyjLcT14q95pveIjA4YZ7Mj1uL6bhfUU/+I27Zi3+s3+oce8j9tkrWKd3/+rY+0e2TMkDXz4bOLMSYydzp2OoTUXLprZdf/4d/x1ezx38fckS80OPf20/ntjSmX8ZiwvGUxAUCvW/d/oKjqmuYwl8sqANm21scqSTibchKKVsCNY9ot8JMcgBtMOgkmAoiAEdMAgiDC5qN7E3SpEuxyF6RyRHoVBunQ7aDJajSTh1JpJHUrEwiHkJNp1ddmjKyG05P9gfK1rW4rkhDCnYUGVQrphUTxznh4W0Ja//uSxDSAIVohP7nHgALAL+m/NMAAb94jrs6MVzeo2OWCyVw2qlTtak1dOxcUdqNwN2I3xJFM+RMa8dres7t4rGdOqw1m9qq90boHgueK2VTQ1WWE4Iub0HC1WSNBtomTntyOiQuUaKbxiXNpaEOblypWWEkVYnTAQxnMg5rKGC4MzcpWeBGh5iK55fcCl59s2sZ3q8B+xRcSy/MT////5yy5tn2xvqnd9fWt/////6x8f6rmFHWoABYaHVndmc0b6WOxJhsVgnEeNoeB3XT4vw26w66IVHF7tLcaJXiw2ThxBgkOjNHUvPRQFwpwxxY/Sq1cIL6GjZWFOPH6n1ZfVFxVbVtV7nrXay5dI5efctG9atttFlVyzTN4/Xr67e9pnrUmYJ99naUk8ph4d2X17Fm5Q5ynRP37qufngPXHkwq3SWjJ5+z2Pxf9bv+/bfme6vVtaC18rtyeHAeBABgQo3////6MplISSIl3hmeFZTSSNtJEgAEhGDxor4+JauBCSrwcbZoFB4UEsZTCeFSxk4OFoMuB/rKtP0nIVCgZqMSoXP/7ksQdgBYpV2X5p4AUAUPnczTwAcdQIAegyF6WSJhka4tGTvkRHZn0VTbz6RprqtnVyGPoj563wte1t1frlLE4SR4Ys2xZKPmLXrW1rQnCHDgKiyoW9b+YuLSPv///+dCvZ8scZ/Aga3akv3XPfb+f///X+E+kzeSG9Q+0LQlPkQmsGr/+IEH/X+RKO22trTiSvaqZGbDXiGxmRazicc2cxBYs+YMkHGhAXXgikrMjYX1dZSkWohqGIEf6pelM25P5GlvU5gEjUpdU2Yp0JI0jkRZMtvlltVCY0wsVco8xNPDcZ1uG4wqzoayvE89UDCqn2oCeguChfRkTLp3CjWgQ5VRaHK2TywdsJ/m+yyKl5BYGBSp2O8hZlV0XsDyO/T0XyYmwMZReI1tbkwyt054NcygdNLpipAYFtpjRIO9wmp9iGudKGJXOWuGkID5xgKaOqnznjM2MqzMe8J5NEese3GLpYtiSmIMKE73mJnVf////97k+qY1je8QbZtq+v////7719Z+qRiUTCiI5mXeXeXV2Zb7c5FGWRah5doaFwMP/+5LECwAXCilZ+YWACoA1ar+wgAD6zHZkeKo8b0p5dhqTmrC1EvJZ8gXJHt4/paqTHGxjKpOHZRxkRDmJOVJhxiqbaY6nuo++Y2LUOs3j5tvsjOQw3JhpIIZOa9r+biXU+9+ys6T2EodBLHyGTVW3+Pe++rv2YOyABME42DoH8P4OzEz564bNXM/w5nV3bZnnx0EgpJ5wkHJHsnmg7Dh93//////////////////1DOv/fDHm58AGsq8mYZbagAABrTSmdrfXYyltazNXuhMgp3Rf2chinYIqsfdnsU1vfAwFOcc+4eqK/EwehA++akVpY8oWZmv69a/4Zma//4ZpUWFmFjmZhYVD0VFRUVFRUVZg6OaSRUOQ6BsDYWBsLNaiwsHQCwLgbB81wzX40SA2FRU1dmZllVhtVZmZri4VRUVNqPhmKv//+//ZzTTsRA0/YrktDleHagIIUAAesxoDl23nac0yrOKVy+vZnHwlM5dfsmnz0y9I0RWYdtyBwlE9AnkhR5IiapE7GeYyfpJU+o569QZqSnKzLadWZ19w043P//uSxCUAFcnzNpWVgArisW1/MvACTXvVfTlzjM3OysczJ5x1cQ5g8jt3KnUSsnytSNon0Ec9kxQ9Uw3gsk1AJNDQlHrOsfatOc+Ulj/FPlx6ahkMl9v9FkJG1y1lR9xXHyaltT02prn4645qI3ZAlsP5u6myS6TR5JVWJl3d3iHZWTfbPRxCEVoJSoyialIBKJEKGS7LSUUVGJl2V0Qx1X0NqPuQlbeZ6LJCwp5CVOhT3bx/uEeKXbJIsl2u8eeddqpiamR0qjxfIfik3jxGVoiNkaC4XeKONBpZrjtj+Pe7+997hQ4j6DMof94/vTTz63rbPH9fd9mBqemc/O/T0pTFNUpqn7ylI8XW5q+XOvilPjeN4zjH+qUpH+8336a/evnmG6WSCEBGE2f///+Ub6YtA4ebdUMhSAAyDUHBDFtiKI0SWvToThrKROsamQssLSx1NV4tdh77hNknppRfv5WmodG1rW1Do5O6iT3Obt+4+drZ/59rZg2dCRsevaamrzU1Ra3h2VA6H51w5KDY2NpY42Nmt3NpqRtPDoiR3PJxqf/7ksQ4AFTp80fc9YACvb6mkrKAAaotqDY2JJJHSO0do7TVrXOcbXe1ruWtnc5vwev/29VDnN3GxUXX3M9f88X9fPNKrf/+1a/cCodACEgIB7dGwM0tOiS07wR53aZxoDYI6MikcpiIFg1QgssSCpI6BAQUIJEguHhYhEQgQYyHJVEzrVB480G72xxAk3PIktGjH1Vuuz3DlSmiVJdmjDQ/HMWMEMopxKNPpJRxCD8gNDg1jJLSqaWFRhJY4st0pxcpho5wEZJPRjikxi2QMIphPUo55+O7fobWtY+7bmfm6n4t/WYZXGx1cs1eyfCp64giKv12tDBb1yzQem3/9/9brq9HWmykUw2QfuCs5+xCXIaLahwkCaT8MQA/SiVDElSmUjPvVoCvPdBw91jLyGI2Mciyz71ChVwuG2mN6lXX9YLleutQcMkBrUay54ktb599fetskQ/2xmby2fG9ev3/un1+l2uMXxlZ0vVgzr23X+2/9Z+/vfPg2R/hz0c0YTslAvjwxGz/8brWu/r4+////5EklLtSpVeJmeksdnBkqAj/+5LEUwAV3XlnuPeAElQ759OysAA6p6///v//O9Ife0xJE1AKAq2cZi12OQh2GhSt9XJj0ESt2qE2N176g3hQzq9sKrHXqUbI1UHnsOo1C5s1pqSW9HuYXtSWzvW//l27ff8/bruPprHRuiGbpi6Rseg7Drc7g2LjrL0WxM/dcVNcwQQBQegES2HOSt3vZbuL9jrv218bf237eOP+LdEbeHk10Xv+u47+f/+JKTY8jXJ7UwNCwAAFVhoR4sBqjYPALtxaflUTl9+nkcpgZuJxhBtEEGkbZS4MMMpDdk4mH6gcG08zlFGVac1lEee6Xm23hIKBIbRuUJIVaNBlzI0c0kkZOj+IIMTYdU2bx6cdt8CiDDrMiYlPyUcjirNKrjJu62rtvpSwomsknGWr54KpVIovA9GUxP1IQXSyd6lsNyflToJirR19p84MFz9NCyxNoqNWpaWO3qIqrZEvEzES7szfeSRCIMmRg4jMWtvi3LrGIGBPVZo0WdZ3Bb1xOSqHkgbiNYNNjH8xjHJQK8xH6ncQVfIde4cJiMqBZ2yQWNsY//uSxHeAFM2BNpWEgAK/r24/MvACFek/4r141K9udRrsCGRK7mhQC6vmLPrjOdyRMvFAsW9XsJ9n///2iUT6vZ2RgdWg0g4tXwf///+zwol/3+9M8eE++vmFGjZ1nX//9f76h7tT3hx3jJExR/Z0qmJWwMvcQpVbCnUHelXyff/XaxptOSNtlIFW03XRfR2iasB8gTPQSSU1Y0XrFRzkGEBCEalG1gxgFEIN89U8gxOyTM5UPHI6jMUJqZaled5yqknbCerwly6YT2fvGliQ0v0Z8nUWcyL0jE6TOiLTjAPpiohrO9R8RXtU2bMDEfzQzK+BBnh1fwJZUrJZupGcoy6klM5VSwdwIMLNk7Z/GvAjR295CXlXXO4OW4RtXaaoGH9r2bzJTdWGZrjsb29jNxMW0sB0qst1WAuLC4rs0ILIxMaCVQ5GZ4rX6eZmTG5poJC7J08jqZndUw1qBXJ7W7KKPj/6/e4Wb/Ekm04Pg0R+VaVpOFEoixLO7qquqqq6yV2psxiRGwLaEpYUEkwoDGMNKhwVLR7mWuqBKCDoBa5Di//7ksSSgB8tsz25p4ACnK/r/zLAA4XgOKzEgBwOwFjNMaEg2VrDZ/0Nod2RWdPHZOHNhI62hICU7ZyF9jn4+rOL9WKFrkS8tq3Ns9il2O16FeNFaatvvrOnOrmUnZnZmmZem/ZZ2be/2btWmwWtufNOp82xXMzv/Sb59ebpSc7urM9MxY5f+9iZyePHMP1PIPV1aqiHeHh3dmbXSRoJIkpA0adVQ3omNnBSPMAmgkgMQJCBQECoajyNOBzGtPK54Yo4yxl6GOgzsExUjG4noqA1RsqgOItrJgwSbIpKoehr4fIc5xnAXJdsbVeCtO4SyuT/YSYj+EyP+d+9P3dqVziLZUWUKqIMoTT3611jP///ZmhmRBpsD5hMDOLYurW6z7//Xt+chb042Nr5PP0Mes1tVxb/uUb////zb6pVK8sRJry0vCgySQ4WJ2L3kf8v/FvlQAJqIh1ZpeEM7dtbKW27rjkgY0RyoUC4VgvQZgYaUYtszQcwgASchQODmbBwIAYKMY9B2j0LxqATghxjgMbOuwLS6GsaZoo4uzGiYkQ6VYb/+5DEiIAYKWNn+aeAFD67J/808AC6nWzoOVuIQsFsblezqhGHCnz9IKXBmQs/aoWo2gylO34PJYfP21lq9lWkmm2SWMuXzaf6vXbK/VjNCtqJArDO1xo1TwFuK3oTHpV1VUUrP25yLsmVS5vGNECNl+WHzIdyle0ixgol9QGUpVIoVFFUCIElZIynLcU8ovCsoolalD6YWdPOLE4QWRsSaUgunWoL27YfocpiEkZXSuLhCbVtUtjY9z3L7x933R5/iusZ/////73VKwVFBCIvqaKWmdY0OHd3eId3Z2ba7PVVmMWkaf9H188NUrDzLOYGX4UYVyxmWzq+GEPqPhCBjHChhMlKeCXMZUOcI1j/bGYNE7XNVEymSaNIGmVE9aXJzWoK7w9jsD+Go4W3B7DkaVqNVmVtGpUMkzHPKxzMdHC+KRKRPH3irzUO9fjGLbpEvHf2pSt2OzA+Px1uAyZ1vOc48n8+Y7/H1eM54VbxkUb/bGz4Z55ommvcWb3/tn6rPbUeffpf5tjsjPAmvEAAMhj////9xrKBFw8zCqi6gAP/+5LEZgAYbYVl+aeAEqu1qfuwgADeT6LRuKaIrceqAIhKnTbA5L+NdocZg4WE5nIqTqJYXnpWOiWep2N+JWuO5UYLM3zLFCwscvF/W0rX//szkioqKs0ipK/wzFCwdA2OtmZhYOgbB8HQcg1BSAqABAVBqDUGos1yoqDUBUBUGwsLHZJoCIAEFzmrSqSbKjGckVFRVmb6nVmZmv/2a7a+GZmZmZfQBYIjgaO/YyVGPLAyGmtUCoaqAjKQABLQCCBYCMsql8iYjAUNxKTQw8diNvxeDk/lJOKPsYPXGmCEeWLOYHZQmFxpJY+op7nsh2RmlKHSIsRCHuPkdUPdS72jaK6w0r9bjHRRhg+Z6EpMiC5Q6DyFLMFhAMGQcHI8OizbouJeZPHzjCgJKcNHyKRTmDOlZ4ieCIWWjfR5niuX79p3l0Vf9hCBsLXP/UysxbKg+q01oQjtMHOy9UN4/sk3+v/320ut0lRgMBpQmj0Xstj9E811fKIywS2lXojORDEkJqlcn+aZ5LsYiFkUDGKdwFoUQchlHi7TKEKqGZS45PA4//uSxHUAFMXfNpWUAAuvQev3MvADBfmBM7uuDkb8G+jFKgna+Xcd7OdLikpz6foetvGfZ3Ig0ifnK5+mOwvJ/fdFer8Y01W0xG9JTU9c7bGdnf7Z39777VGHdO4HEk1Mi3VZ4uIDZG25WgMmlRLHfv9qOOSJJi2k9Q02IDMZVjKiXnhUg5d/V7PZtdnj/dP/7/7wXY6Dudp6WLnFvCjyLX/////////////////////+v/////XxyTdvBu97AYZWIiAAAAA8Q1kTBIsodDTjqWTTzRd1YNcSGp2xRIKCOdEuaqkpU2sjxwfohYqUy1NtznCPfJIchyHrXEFHD2iyoJFVX454Gm1MNs83DFCyqKqni1ubrNAKgKgKnCCgti1/AfBzIi4gh7OU6hyKjudmZ2cNFCCDUVD0RVlmqBBFSRU2vNVZ1Xi7X/lr1rn/+V++RUAUGpq6221/z2s9TrfAhD/zdyOxEqcTAdJgoE8AYwodSx5zAA2gMpkDW36b+lyf+ne6kkYfjGFJOokrRnqhoqSD40SiYTKZJVMKJLJBtbD6LP/7ksRygNVl4T/dpAAKgDum0rSAAXTdoXAw+R/DGS39a6dy6xNkUvbDWrm8OggNjw8HoYW5pgEBFo25oGh6o+MFxijESiRcsUMzxYbURBsQo0hS6U8tBieZfVVz1p919f1T8XLpMf3tK18/11Hd/d/PflLr8oAjqQc34Kop/2a6zWWSRNJkEAgIlnM8wOTlwpofcEOAsQd9Hx13QdsRxS5LesvMgR2OMQ8Ioi4EoA4MyyttBYEPHKGgims01SPQhg2T0F6w9tYluzMThnQ4EYs22okHjLIyUwy0G4XgYjG+UvTjK6iQcUVaolfq1HD8FcEfT1u9isU7aq80fz6vbBNmEf5O1Ur00iHGsGKrap1uYmN5AiTU+obmzwz/N41B+G+hZbUEIYQQqXJWH9XL37U0Wqv/xS99/0xr8jzeDkbT9ONgblZNSmmNzgvXmG5+9qy0hM28yf///////6/////+obPAjRY/1fErnGZGODAY/////uVo3/n/+38KyU2aYpmdVU1UiNKBJuEoEt0+cfHg09fIBS6dUDgpdCoAZ4WEA0n/+5LEkwAgKidTuYeAHRZF5z83gADQaCbGcEhkIKoECQIlAA4aMBFi4AYMqDasy9uDMWKKbN3RPZE7MMsOSUXymm4kPK5VNTvbImSOwyl/2iQU2Ktad1mD+L8Wq0pz2x0kibyBHicigZi9ifTK3dwiDXZVctvI5TNo+6USdW29ULhqvDMy+802GVw1A+VI+i0oxFKFPWDI1KIcf38nicmRu7fnK1iDJdDDxv0oCyVnVuLy6Xx1LVltiLQ9EcozGaSs5bnW7eUQoMpj4GZjPV18SGOswx1p/YEf19ZRhMSWQS9oMXp78tprj72HVoNzD6siXc2z8vu79umbFZhp+rkDa66Ea5+GWq70slpe09yls9//////1k89juf1+fhIt73yxew//////z3z/y/LKrQ2Me0OeNnGCCbrElkiAri5AAADhXQQBXhyUUFVVW6vJ5EdlSAABdJXbvQQ/JuGSPlXgwGEuhbjiN03x6wVShL0N4Yp4nRQsSWYUhlTx2V9h8ei29vBMBHVUaPL6qGRRN7uPdsju2Oe8R6hzMxuoTW3x3KZ//uSxDYAHsovN5mHgAOIrmw/NYACviqCJBfQXsC0dnpHgSKx/htfuM+qK1g28iTOaaivXGIuIqvi3XGHGFFexJVdSjLC35mNphZhNXZVizNI3dtjTYcLqrevSmt4+FGyLGK3pJLbP9prK6A+l1SE8rqJ943rVr29bejh6bj6pr////xMWtjNsa3iucY1Cn1////7b1rOsVrnEbeYEampEQ5iIhoh4eGNNLGmSwUAyQkYyUPe2wzB0xB4AizDgk1wIER5BJ9lQjaGTAI4sIF2l5X7BQC17xCJosMSeiFILCGiKYGK7aV6pm8oH23Uh5dNHeg+URVibd6svf6Sy+8/cmeGORuSNIbSX3ZVNQ03Vr0Q/+7q8l7uMoaYwd237x/PGVQFLv/+Y/pncqrq8hu/L2BvP/4Xea3UlH/reOO8YlQSCNzufX8fycZw7lJLbv/9WzDta1um7///2tZOIuujpJfK5fhXv6w5huP00NW943NXr+aCAlciHdlHg//X2MsX8rUAW2221OEpuJyOAot20nIyYTWPaP9aKHp3kzD9ExJn7f/7ksQQABoF6Ue5p4ADH7DpfzTwAGHRmoQ5pd0p0czZVkCity3womlclsebetJ+1m7atrLPd9iz95LDUuobjqFiasfMSzk8ZJ4G96mcYMBrpKxP4l/8S1zaBjNtXgt+N53CxbNX/xndoupI99qmTOMYflYrasz9trSkGQl8CkKNA7zF7L1IrNBRLI0XVubMSkUuMMcSRUuTnSaEyRJlFe2YCLZ4bbBjWktvFcZ+GLf/xvFH3/pnef/////vX///iz9n3cbJAAbkO0VWPDqrba13OQtCxFIGQDbV5R9BRIZmBCISjBABowqNkbxNUd8wQVQ1RmsXpclwDTNAnCoLudygVhSMSajJ/B+IQZGD3DgSLKrE61NiUbEbF3HfqdUqyBp9Acnsito8Zma7yZngR958N5NeN2c5mFXZpElf2u/1ekHxaR5qYhXe43DiRq2ePN+PSJCjetsao1+la5va0+H19IRLfeIkTW3OJHljvX+telKeut5huEkKsla7995rdX/U1zgLJc37////+6g1Z6uImpmJlYbf22wMhtSQnE0Ri+P/+5LECoAYwW97+ZwQExTEJ5c2sAH02neV0mchAHSgKEWaWpJpA6kEgrr6vpRzz+OG5KR75wlpD+wM6EfcOD5xpqfjkw5WlNLYvUl6D12YzVm5JKlumv/dcFo0CqcQ1qrlTdq9/f75OMRbteRFVfLLOr+8quP////yuVTLcW+ZZAUHLv////1ld//////StY+ppDzkR9iK/0wGHPDLojZq4ZZZX8v/////+f7V08lNHbgRrFFOyuffyUv3ZffHdzLHmX2X6+sf5n8AcS/XvB4a9xvQBEoXLpZamoenX3+ihiIGqTUDOFi80YTUxuJDx1kAZHFzdcvG8klD1kx5YcJbj0scm5Bh06bEIrVw01NDxxp2C+TZiSVtuIjZcTLkUah75aR3lcnIPSaLt4JTj7b3njq6Raui21mAOx3HjRAqp0prCMfobKLHTEHCSc1WH0GxfKJemixJr4VedZaR9RyrWlhUfOHXap6ukWKIGA/L3u5miyKZHs///9ntrrhH0WdT//+ya56n7PPjgSozSId3aHiVZlW2VqJRBsSAs/UeW2A6//uSxAsAGNGBYfmcABLtLG0/NvAC2hABlpaCJGJiCizyMJjSj7KIEecRlgSHAh4VQAoAM6etp+I4tKeYEtGQzc9FIs6l1QJkra3716i+aib90FqrFL05L7uNS5TUlfPWG5Zny3nR9z3zDCpzHt+p8s3fzsbv25/u9fzOthbt//eZ4Zczzzz5K7e8/z/8P/v3/7ezt8z7/dZ4ZUnJZvtPb7L7fMs97sZYZ/l/f3SW605J928bfd6x1ztPbLvP//////h8u8H2ZYmZh5h4eFdtdJG2SSSkDgxZoRwZDJzYwSwz4SAEBCabNVclp1DBIPTyU2ogepNyRl/PobyuDVCOmmymKSEjQ70+3klfosYABmq1AbZFMpQmouFll1WdgRDUvNyrhqJFvS7R6N6+469dv8UxTUZkdwJz41rdsahfGMYx4uoR+q1iTNo/+bZrW8H//+2+cx/qFhZVc92nqs29Zxb473H////t+c1TucnKI5WatRY0/ziDkFZJT//7DyqvoiBtc7rm2UUkU22SilZDei6UBkpGPWrD9rdRYWo3eBmmRv/7ksQQgBnlsUW5p4ADD8VrtzDQAqHo89ycI/h6i9HfZlfsrV3NpjzQmdTysSt8FX0Y7diZVM7lVzK/27eaUssloe1c9gNd3uqzu4Tx+/v3zM+i4b4v8aWHHziLEYKe0uYMWV8lW32iPI87bWT5l1i8aznPStXz6FtU5ev3mZJaW25SSxrQ6PokLLZXEyvZI8bL6LGiT0ux2hMTBj0i3huMHGd9WMunFzjvo7nfUud6zaNf5xXG/OWPg5+c6ob/XvgGpiSuu110sTlkcbhJKQbI/PES96JVhwokX9Yez2RsiuQzpm7XByCXGJCEbMjMkmWSI/Grm6Bug5IubJEIlRlkMxL6y4anCmcOGRJlMwJAf0lIoKY8xDSLkYcbA5YmYiRhz6alpNNDxozOyZJjDjzKxhzf+i/u7qiNksHMAkxBAnApjCFBSLuy0fuh1XsSA9FiYCWDwHOkXBg3WYzjHl629NPW6ev45BvHAOQc6RoZD0KBgSjIN/////////6CCdn0FpnjM3YFp2hkh0chIAAInWljxVvbN1xqOkm6vJV2tUz/+5LEDYBVygtT/YWACqI+pxK2sAHSPDcufeVnnU3Y1k7Xbocw865ZV6LHOde2v/aobHrlremtbTa9rW8ta11/LWta5zpa3c5FrUTVrTVGySOkdpNNW1koEoCYPQeh3DuD0HoPI6SbSTnS25NTU6iamq1IjtNTqJq2pSPFJNOtb/w5I2c5vDuW/7nf//DnO/+HXtb81P///7XOcl3+5zkknX8zUta01aNArDYIBwYSJDCR9OnI/lti78xmGpRSQbKeVrRsUoFurN6KZ9qSA9D0lb1DhxYsQlU+uw9cQ9Cl7imsZEouWq0INYZEHL98bHLXENfVRHTqbK8QmgxRfXSLT+X28YkKsdecUhY4anmmyk1nYOOXZLX1ZmVVbs+50rzwTGMYfPO71GM7c51vhkdcfEO+vZy7bxXMQ6un02ab1G76fDkrdClZ32buTWsW0FUKRDh3hmdmZmZU+uqqMQhFZAYecE12hqNISATA7wBhJdxe5XJfEujL5HDQsZ8LiCMYu57NaOJ4+UkjYVKbbE+4m+3ODMX9aHorleOQ50O7QsHa//uSxCiAGt2bYfmngBKmu+k7sLABhx0HbQvpgscQyVeooqyckNRuTDHSSaR7Yw2pO4Z1NuPq7Pq8jUn0Q3K9DNW3bMaS7hmRkcLPIr/1fQVC+Y4aoUeaRd7iPcfG6Zj71vW9RO8VrMolSztbc2sLVaRhbtYpHxbMSNbasZL6pV+71Hj4/7C9ozz1gNy7jdziTR/////49WsuDlAHDu5shmoAAE3k6m4OyjjAttxIsu+ljs9KePxIZ15LYXxaiJxtuViYPyfcxsr/8RNVtbXdut6PpDu+HX8xFud+5xse+muc6+ot1Q50HkiUHo6yIcqsidpEuUNjY2LiSbAeAKASBGJzySOk8jTjY2PXyamp2jYbg2PKkk1JI7TVrL3G1tmutqJJOtbW6HHr7mXX1ct/h37Wtdew2PX/X9//f/+2keKCnXv4ugCURCQgIAAAONsDQMBZY9UUh90n+feHIW+VPKnbt9IDgaH0j0LaqFA+0OGhyI9qFket7U9u1MKlHpDD9CGY9btJabueY+ohDIhG77SWqbSrl6HjkRRIKq1IaOExVP/7ksQugBMFRzvVlAALNjLsvzDwAilFDRowaxJJaP0RzEDHLLGlUeMlpprtFsrZMzTgUEF/t5LcQQ0TcDxzdeBLu/n/r+vo6vX5dVPF4AQtIpvEszu8Ozqy7Wx5FoQnJJD2VUp8u3RqldluRUIjmCHuLLK9Glkusy3+DqAcgskmoToeOaeMMsA9o7E4wRZSEIeqlQX0gsjPaeExKbTLCZ3j5CDkrEldVj4y9T8ZkSasX0ZIuzpfQp4UWLC28rHOiKz4gstG1U1+PfOPvKgeUiSRIx+Kj1e1xDfOSl35949vr4VjymNd/H94cc52WNVsexnz2JS7yHR7LmC/xbGKR73nia0rHDNKUpz+iw4D2OpVcbrJqdt7f///J//UsJUDNpQkgcYKhLMhpY09QxiMw9RYxWemYfp3tPR3V0hCrz6MXKJsdo6tZjTnNqmtiHc13SRsxrkS0m1NcQkbd29ntqWt90OdDnGx5zWmrWmssNjV0S1tGo2ngSQytxu0bR2uWHceBCJz1TVyJ2piEiVqOtU1HaRruvnc5y1bt16Lj1uu5Ov/+5LEQgBU8d1AnZWAAmcwJzq0gAB55RlrTtduPW3i9v97m8FQ7ja/6477//7tzacbDomK2o1lwWBZIyJBEABI3ZkBpcdP2XrkpGvu9FpS+7cpNZe194ND4WVVQWFB2dDiVaPGi41FJE0vNjT9e8p5KGNWIKs+NHrdQ/Rd5Ky0R/F2OScmEWOLkYg9SWbmtDhAD4GoIl5ThIcTajxxDZt0OMlOys8stJQ2IhLuUt0rP5nz1t4S6l4U6uB1UewJrQH3NgKHUXtVpvWOBpiVi5oig4XVVFmHZ3mId2Zl2tisMIaNaDzWcbJMCQRBhy12e7dx+YGjMWWLHHMJs8RNH6bePUPTqMlbsrpKMdmJsO5QHA/Tybjed7aeOn3NkanFqhOcDx4FP6q801enFBnD5ixC8LMdyid4XQXAhBTGgSy38Kr2ufTP1BnrvFHisiIeo2f+vrB3a02df+n+NDgNBUK9Xs50MkTbY9j19vayug/V9fFcX1jX19Kg640S96Gmo57x/fc8fD2DMxQTpI6e///9P0gbDa4g+HGmsFomdRl9Fr1r//uSxGeAF9WLafmHgBLAvqgTstAAEOuC/8Ud53JVaJUki6P9JZohNHPMozKzWaqNVmCT3akk9a0qy7UlSuZGzqWiitFSSSNTrZqT60loosiizrpGTmKzVkVpGReJIlkloiejIc1NTpgZGQ7h7JEkkoydtFFbUmrWYk0SUFiSI5iSLyRsxiXS6mYjlLpdLqDmykUNzLTS61vRRRRNW1fZV72TRb+y2ZT/UbIqNnLyn9psfkV4iQPlamQccDmGhiDrJ0yVY2TRW098gdSSww/MzhOjQqaH0i4g0Oc8wbA8aoeM5rmHWXIq8rarS1T3ZtNEOo4f5asYWxGvMfMK9UxksqT8PlnEvEoIJ0nl4esLCKFRYaSMehFPJYTZcJ0yPjYTHpu6SlQfZCTKDDBrzCLC81pUtGys111fKdXEfNpP+O3uZvv9m/jmUh5VuJs6uq+Teysqu00f/LL9tbXa222SQyGiRhk5E2+xT1drpaKpGRqoy+ftOTZvSRjVLgi9QjgjjvHyVCgw2KVsOSxbClLm4NjdWWaH5O5pR2f5uazaLE1vFP/7ksR2gBPt8ziVtAAK6bBsdzDwAsaZFEXCZxV67fMSuxvP/p+wOUx1ruMrPnWfL/97/1+8Y04fyVOs4Trc7eF7WxPBea1EvferT6MtqcJzkVBoItbhofrNq+FC3NqNu/pfPz/r/9mc1fH9HjMrMx5NY1JEnyBgq6e///bgSGPlf6UL76MsHEiZgaJMOIpOe0pnbt1XWgGLOi1+niU98LoH1rs8u1eDsG2xr3vOcMh9S5t0xtOdNqtbpHW06adKPDodPcc7eHNuHHnbapE6jDdZrnvajQ7TrUkh1EqjWC6YPO4dsXm5NTp1sxfd5sGQnJI6kjzL90QbDuPHnOr2t/2td3e7//b/+35/c6nQbOmbbNfzy2Pls/Hz8RXOdRunqs8WBuYygEHCMzpFBri9HhfhcbXr0CzcBvTH5TJapociArUMKKcYJ3xpB4oPOyRISbci4utS9bMQZN0qJSkFTJA2bU5Hh+bTvVp90PW9kmx0UEmSKDiV0QUmix5aCCWIAxxhIoQKVFRZd2faXZYj1I/QRhKYcPQgVOqRELMhB9zNRV3/+5LEkABT/fM+nZWACoa+py6ygAFHV1papTdV6daLG3X/Exa/9pt1/z13/xP3OydQVfILpcm1VXmZiIiZh3dl+2kjaRZFaKzJCiRYOYBPBDoXVGRG/o3ussofJ1V8NOTbOrUYrDHLcUytsukycq9BVimpHdlO4OTIwyXzTF21mnirUT1ng4hMlY7nDfyKlRxsx55/ql/m+6WxiLGklcLYnznFtY17x56ai2Y3apUyKfuH+a/2/3Lhn/3jTPvWLPs4xumI/////x9x2PFH8dzprWdx6MDQ/Z4dJIWc/W4V6woWxQORkCBOCAmRoFqtZo02hljXadwKrzsBqdkGai4+7aCRCUXKg5FEJQU2UPgSHRrImFR1Fh0HyyyC88mFUaSakDxowe6qSKm8rVxDCzQULOpKqvNS7jXgtJNoMA3izmALJpsCwfSacIQfD7FjiahrtLteGfNB4RgEQhEUx4dT5KGmtYtcLMyK61N+3Mzxwz1H/z/UTw5gfFNEd7d3//9T9zP9/5sozohDqg/+4AA/4LShU4eJfsP12VONE4PpZa/l//uSxLWAFYWDcfmXgBqdPmeTtoAAuGH3rFwmVI6lSb+r0vC0SSETLMJHUpS3a2p2zbf8vCHg37lOfllSzI1s96ew8qzMy9uc5tkChJDEK1Gl5Q0VLRbbp1tMtqXJClGEmGVthWdRhJA7SdGm22dyjiTeSXhKz6CXFFINj03u3JMklkVBxyTamMIuOCNLWpTZJ3twkx0amA6DNJh3d4hnd3ZvtZIkiES0ihjfFsF4bizhpAQ8GEYKXrTfVpTAIWyFcyl4XpBwJ04TdQZwA/HI9CwCwsqJbDaT5CE8bxyAilIfTIHU3VOdBjMeFtLgW0vw9TOZZPlA/iIYF4WBGP0NUhrkJa26LbGW6NRSOJlgMCEp+Nk6ZqoacuPXX+YjYrJEMmJ2o4+ZH5zT4bpC7f///9Roeq1AwacGN/NdZml3Be4u4NZ0vrf//w66nIQsZUE14cfdNbVkSh6nQwvtYrCn72LuDmDBm/+df//H///////+/v/////wT34t8tUBOImpl3d1ZDR2RyzFNKSw34jfYyoQX4eUKjxCFhsHKoUAgUaiNP/7ksTSABNRZzkVtIADi7rsvzTwAmZgDl8HHZjAGBn8QD5jhsNgTQh4HFMw3PTyZ05TaF9o1K0eYAcJN5cUNp7wQpCFuDJFyMSa7EFpMrd1K5pEQS+gZzqeboooy/rbN2X/I8mxucyS3IKV2KarDdO6bN1nO86UMvJCqdxphu1WHGUU8MvRB8aaBHYzKb7WsEl4k3XGUyGRs5gWMttS0L1wPEn8hKckDziIKnFWPSiUx6JtRSbrT2Ehu1PyoFKWnPe27OIhnOPpLm7OMr+B08KLlDDL7O3L7EQpWXXpyGEZ2VNybA0RoLsyuHspxxY9Lm4vSolIHYl/aevbop6X3abVSy4VbfNY548i/fq7y+Y//////1Vf2k3zt/9Z2Py5nne7//////zmHc9d1/7s6wGiR3VyzQ7xNOrfay3BIpCxIm0YR/acdkRGwsdXSX8DhSKaPiXMkbPKW8V2cxSLslY1HBTuiGj/J6Sonh2G2d7gFVtsUDeyG+o2PRun4pWJOJ+qfcpGeztDEycmXkFzko/ljTOCfZrWynJL3kp3B+3rz13/+5LE2YAoLiM7+bwACyyw6T808AA8c/Eh3c8U1K1WvDrSB9SPcUguF5Kx9zaiP5LZznHzt7mHfNq33Gks4zxokNxfx2NiVDJBR7mxw4FJrxP5M1nmjRGx5d/qW2fvdVWz0i1jghIJq/V/99X/ZvUQDLdoR4SXaCLXUAAAA4IV8yi02cjDQeZtCZsICQJgi6Cq8mdLYd9Bxr7Uh0NxwoEWbYM2cdRMAQZIUVTBYOw1/FF5WmmrcsR43WcCnqsJeyVrXh2vHmWVYRDUbprkxM09Cwxr74Poq9R6HX/XSqWXv7GaXmOfWaQMWkLaBybV2SUVOmrBy8S1qmOtdyq7xoGGMsZtFZ9y5VDDpTyeqlSCzzv8l6BC9W5nHuq9aeOVc10UK1hXaTASLLzJcl310DJBdFTWVR+o2WEIVuCgBgl/pdfq4bzZY/O3QRrXfKGtt0iqwhchmkQawwSNxdprMWgUzgzkamm4wK/r800AsN5Vx5vH7lN2tIvwy7SrDwuEWt08b1Qxu5anpNeqUn/////8JlLeSO527djLg5u9QXZTKY0///uSxJmAKMorRdmsgA0FRGd/NYAB0Df/////5cj2X83v+SmQ/luruYBGZqqmHZmZDSS2zSlMt20PzOee01RAdM/INTAKSBAwQ7NfXMwXMwbM2VM61BoYKgzNCACAOGOsHhrzBQ06k5l9JCt2TcnW+VYsREhJJbKt6D9yZZoxpjqxGAwZLYeYw0pkaxYg/rB5HXlksbosRnVKwJkzrOy8bJGjcWq7TSX+gLbd3+a8nPNODDkudt+pTKX9gixCnFgW66Lu3JdJ5XFZeoa/NFXoZyNz3JBR09JFJdMwqXvg5FFQyzsM2ccbCS724OLOuu/MnjkjpF3T+ULltI+8N8nvVtlc+wp7Wx4tMZC8L/SFrbN1iUTwwDBCirdGhtHjUVoXJVDQLp23F3WvPGuaLQJE+3Irahl+oepIIwpaephlr85bahvv9zuZZ///////hXy53C5nlM5Vsa377j//////vKt//vnN7nfHOmVVKamndoiIiYb7XXYWBQWgfVxAyTBCEHlGOqYstL7Iyg4OiMnAmrMPkq2IOVXd9tmstXUyvyxZLP/7ksQcABzxmUv5rAADJavsfzWAAm3dZ22kNqNkhAVNpkTWAa+/8jtMvbO/c7yPv1KYZr13/xZRT00I5yX01SWyqkjnJdT3dw5SxizZz3bl9SvqW0karWqb8KSw/9vtazNWOXr1FLc7l3VJTUt7e795+KksllJjTa5nlqv893P7VLf1ev1cLWM8/lh+6CKPu1+finK1+/3KkllLnSRvV/C3ZxoqWvet2Jiv+dJ9fj8Ric3T29Y58/C3l////6xAXKID8ME1RJd5d6iGZ1Vba00kSSQST8G2gjWzIWM2AEFGoZIDeR0G0AzZTdp62EynBFCHL5pCEDaigc+7mOi7eUpjjQ4EbAxN0KJ0o1IrMRdZ3qkkbLF/ZllSXY08fXayyiMsjb/ybsD4b3zKrhzvP+WSmBnEex16fDfLla3M/+P5f9PHt08OR2WxZ1N483ym3yVf/////HAa3Wiz6R9/X+lD+8u3pTjjrWcNWv/////8f+U42t52cqaKW7VJb7cwEroseOkvpoUATW9Jg18qQDiIiIeHZnRE2u230sTl2PAEcUn/+5LECgAXSZlN+aYAAzuyKrcy8AKgWQfwhBf6LMpgJIVtWZwCs9pr8w+eD4WgrABQkA4bSQqy+STsxJgi2dLUDR02TuPj48XDlPjqtfsnuz5PKyGfRtLVpD85jPFpwfSvgZ11i50aYfrqtrGp9N7kHvzDyxNZl5/HYIGK21m66m4mc978ramCNam0talZqcV6e7XunS3TYbL72y9mIlpEjhou1Oj5hdWkJkltDVdXK2aqd/MxwR1s6f/6iVrY7XJbbJI22y0Wg2QjnIIM4D4byLijajTGFZa8plNPNMAZcnD1dxjfaXI4pS4KxUwytZEW4iZIo3yBj9YGUsJKHCrG7Vjg3KKFDmNBDGRbG49pW7/UaBfDyZGUmip99/i7ZaLmPbebViKNXrafUceDV+13xSBCpne4eI2O9Z3hgCEHAJogFHLEleWi1vAiz7jz6vil/E0X8l7mZe45YHqrRjfSuKY1asZ/Lem/Fzenvv6tnH3lRrs63NjZ8Ier7RAOX////9YfB98Tl4YP1UQ6mZiHd3ZVZLc3EmQSAkgXEug97MFF//uSxAuAGRVjYfmngBMcNik/NPAAmiMlJNgEMqGMYAQMFqIKNgYiRNFqgIKjW4ivE0HS3krBZitZ0yTp25HcfpdC+l2SIhSpFYlbHUlZ3tjfeCvKljqoULN4+SxJ5DXsBDmdFG9NiNvEzdKxMbNW+zmVSmVTR9a3fPrmrVRm0wstYKdWYZkmZ///nX/z64z+ZKIQsfRxlx3BQmLjG8//+3////+v2NPuTxSrp8fqsnUqxCgwKwXo0AEiZ2pXN0lAqMrkhUS/URg8REO8QyoiJZpLJG4nLscAPbOwUe4a28V7FFhlcKBNJd1IRFNZrBlD1WXMkB3MhrqTTPHXcr+8p+nnMqnNW6hWVhyVVsW0Vto2RdPZ8tUFRQZFcwwYLzF8apbDqfT6aa1O4NdKR221oNJpZY2N6ktWSJI3vqYvLeTb68CbeN2itrBiDB1GxLGVdPNdzhx6Ukca95aFdx80aWLpd6eQIsB93lZHU2b+6RjaZo0dyo4waRrbWsuo0Rbwz2dxrPo3zr//X/jf/2pFb+2y2SxyyOKJIlENojxYV7xLDv/7kMQKABbpmV25h4ASkL5p+56AALM5YhJR0LnKLQ9Ln4gNl9R/hnezyxGHb6N18Y7M46mxuHmK2q9gYIL5gvG1Dh9TxkTc5zO+4vrqN/W1HCxfDgVas1i9IWsY/9/5m9aZFg005/9/43jePT33/pC0MOM004ZZpx8fVb/fzr/7vr/Gv5nygXli7HCmXKr96ZtF+N/X/9N196ffv/ve1YvjjjPSdrbgc7kr3N5aX////3g+TxYBgwUGMiohoZLyAAAJHrAQT8GoIloupyFSjki3znUvQUYJhHxc5B3RB0360zWOaEVVQqYq1jJ/59b5rKFmYkcqqq7frXxfF8qSKiosLHNqppLNKqKhyDUGotZvKkioch0LB8LCwsHQNgVA1FaFRUVFRUPW1VVX29VVahTUFg+aVnhhY5mZtmKOZm11WP/1la1/kkVHar///7ezMyqqD5/5VSVdiIGgaRUCJAEgGniBhwSEOUrZGofcVwoasTs5HZfK/tBIoxAnmTqk9IsZoqXIRwhxdU0QtZBWsytxDKOMwbVg3Lwkq3PU2rp+T//7ksQiABZB9TSVpIAMG8XpPzDwAGe15p+0/OGX8hPz/pM5BAvTFqUmkhSbbwnim5o1TZHBy0HTKQJrXXW2ryezRkxY3KnYUla5tKSaZW8fpPPEc/KtrahBNfyqlvFVWOeOQ/vyytzUyFDW7vzwrI7Vs7vtm8SoFib1vvd3Fp21UM6QAQmKiVZ2Vmhj3lIiBAYEALb2DODNOfgslbiwSmSR43KaW4XqEDPf413qjOKje1aQ+Y1jvJUXpBjgLkf8YvpjOKrojRxOMkKJAUZzMNjHY2NiTiaJ08jP6M89Ic7gqNUP0oiZmTjdJ3uIl6KxTrajZ4DXIXUmBLRckMtim4l9wYCFtygOhOIQjE+qxyEqB9gXSFA9QxTpJs9rW0Ok0fEKW5fzjH+1UcXN5hWCxARQFIA+LNDwzRzAHY/kIbWGSEu2WuN33f+8RklvNH8Oel8TROaKZRislFwUaRKJodI5Qqlj//////////////+///nPzv/6/3////58mm8tBtaK7+GeZz08a3wLb22JwAAAABEGbs2lzf50DSHZbyCHwZb/+5LEDABUMd9FvYQAApg8JtKygAFGn+gCG7RYjiwsWtOhdSYez0zQP4FB93PNQ0M22MFmGW0ioqhRxRzTXbR/sMZoZru5lagWFq4YWFtaopu5xUGrEguDpqVVtSgeBsLCwsLCqjDmbVfJobIchMCowkVJqrYWFRWlNWvJFRUVr2ZVVTZqO+aO2ZuGa/5b1eL4/////1VoYQhGPUxfSRA1sKIAmylWoa5ysbrpuui9KeruuM5VW3P0sVH2H448WPOOEcQrE6GqKjhODYSCOg4Gx5J1urLaz1bZ6K844RbGxmIS71UfKawhETVVpNxzEVI0e4jQMVDhq0SQIIVCtHrKic1SSC6LY4+Sy5nyWFyyCaEwsItveMiz5NIqEkXH5SVP1N3aU9NrKRb9S9xU/1URD18df8z+vFTUXeIR09BpNjUhl5V6NCh4d3ZnRmREusbsLIhESA4E8HKxBIuXmgiCuUL0gyyo0ej5EiwCWrDExldlkmZpOCaUeqWmoV4KTdpdDtO1UhypKI2vB3JYxmJNJeF17UPU9t+oopJYRWx/39Ze//uSxC6AHbWbW/mcABK9u+fTtLAA7zT86lB9PbnX/YnWWvL5PYmkFnCzp+Vaa1S8vyVt38beKc1qmtfcodZ77vmNq3UpKR+7fYw7Egms5rUuq2b7MdauWq1a7urh7sNYfi/n13JZuWUjjQPIdbq1ZbS4V90FXKg+vzDW+8/O9GLFin7YpIxY+pYl+T2zs/CYq06O3Jt3aBxo3Kpd///+CH8t5KLA0CtNTCDpmyoIUOZNDVp2GcUrmRiMyd1XXpbMmH8llxSq1h7Ta9FN9omr9x88dljGRJrV3W9eTWnZw8x542JSilNhA4tb37Xvcogg5M3NDjVU0327ZW2zO89fSCSjF4aBMTicXHRtHSUgdAegCiWnDuHcanI4c98tlWDxsSgCgIhptzuM9B06anTU7UvceJxsvti//fxHM57f1131/taqHkmt5/i7uI+a/+Pg8bPXEpMKXQAAOQiIAjMBBdU8vZY4DAJFCJZKGwJdOVfpomgKomENiOm2iYq+B1DhKal7Sa7CxpJTZo0ZMifAs9HfpaBHFDUViY+hUNbt2yhpVP/7ksQmgBYpqTUVxIALODJs/zDwAjmNESJpYiIiZq2Ys/rY+UFSWTB6MVFn6suYR1c1LbILdBqDNykmfz/FZKHEKcVbfFpNVOZJA00uuaSzEcG/OWV3ZNLzhFiM93dhsKqHlVw+f1ibnWPoD2OuLt/coVo/V6L49wVEyeJdmVmZmdVtljrTaaEiSy6T64RX43awpOYR9MWXHdqYlb1wGzR1UyM0BWQldEKxmW2dmMlxPxUIgy1iCfy5Q1QwoMkCNEkorF3AV0t4W8YiYjx0+ew/FUwsMOE+kjRIca8aBOo3BqeE8Rig+MMWH1t4p6fWNLTY6QgR8WNGPSd51aEzWXBlKKJm2t0vjUTjoPck6xlViwJMl6pVdn27PrQo1a1zf0z9////nIQ8uh4MFX5BCwZShPx/o004uG1lYn1oT6NaMd///5R35WoK+uSEHraGVBJNQ2pBvXhgZcj6zsqeFtofpY7DhcbmpOeia1c3J2XKRDi5kmx5bYWuc50y3k6rTT1nWKmpbUe+p9S+/i3fw7dbZa1vU01u+JnmkW82lA9AHE7/+5LELQDTUd8+naWAAou+ZtKyYAGEj9JHZa1Gm23YkvD21xJ5zbEYh7Ha377f7nf91s73f9/f275Ri4454/90OBKH4dxs6bv/e73f3t+ODycDACg24GNtkgAX40kwUExVH+BajQX6e6NP1InuoaCVOwvQGKJ2ggDrR2QfDKPTV6kH6ejseraVmLNVpLotHkrJNjeyFlF7NfmflP/FStBpr/mXOVLdPVIO3aCw5aYKWHhXhFreCsSg/BRB6QNYZe3A4sfKAM4GVJ0EmPyelJDITQ2dffMZUtn/7/dfXm2961M5y9x8/759aa8+tf/MutfM1t+MSG5q83VVOZiIaHZ2dlX2ySJMlAxIFOLY2BvtQ6MBmDgIesAttUytC+kz2APrWSCKFZkRpHYaIB8Hy4hkAUDmI4tgMALLThpPbTsunTjCdqKItsMQoQKzSffxs6KohIJed10k1xz//X+r2zvr7TWs7X4V92HHJlcyxRNVa/MzaZtnzRhZSZ9hzrqXnT1XSrzq2C1ctvZLW1oTKzkz9J3KOSdr+V3fpk0ZaqzBVkVZ//uSxFSAFgl/a/mmABOuxOf3NsABoFXf/5T/+ko7bba5yklNktyAEAJs4IKriYLZDvRoatL3L/ZeiZDBWApriQEXQTECwEIANRe2XQDaM3BBEteCbQ/kgRh/aOgvI7pw1CySVpDKqGyuPblUeEzhwWizGSYnTOx2sfo5AvLsvnCeM+PFkdymvdXPFlYulcc8+l+OlNiGofvmtmtorYWXmlMqnWaVYozlBvr4eqbMrZQl0UCwdu3cdz5tMWvvqW6nVmmctZLAyljcaLz6959+zBOexk+v1GU3/HF3RtL5WrXZt/y9Ui0l7prWZmZmZmG4+/Ne3px/MrTKZMzMzMz2R7lJn/x7dhV2Mxm5h5doVzZFtuTsiaSEbGzLNjkDIoYoLkoKhaY0SqECB0UEwXgi8ETCvQ1MQ3LQgE1AOEwsLalC6MRhHHRlcVoFh0fksqRmLLxyOLvlxEg68kUoRp4JmFZepBZ1pFBkWXp0UG1iy/NYt2cz3q9l+mkFdxinRQQy3FrnXpMtOWfx3Povpa3X346x3pTZza1tbe+krt2k3v8zu//7ksRNABYJf0n5pgADAy9vPzOCArRuBjHrX+lqzW1HwEGjbijnfr/t//pWHmqiZmqeZZ331+cibTbgJs5cCypARV0ogMEQL7F3FhnUSlTTVWf+CU7wGFpqp1qKNsxi2MiZMxmH3Jftscil9JU49ETmLs/H679778ov53Y04HOUmsrkokMXs33libKX0lUXs7sYXL/91g/7/xfWVNrHsFfvn/+WH5u5Dli3r6WrGb1uimLdL/5f+Wu+/k5hDljtTGncSWVpl/aWZjEplNnc7vn/v/3j/zlyMWMMOfn3m87G4zLqO7f3veGt2f3ZKW29mtSSa/auWFqFpMsPOZkgKhJMMvLYDpUIQquKo0MJMqC49Yg6IbmIsIUBHRAOdULxNlNMWaVblvGC3jzbDDN1+fDGnhATyRrCfhhDmVqGnGhx/HTk3XpLGZEw2NsfsqLdVgp52rnuXSvgLLDHeP0Uc67Riva1Uu4uVbZWwaTw4yUh6KNvTtW1gesM5ulziuDY6uf6URT2Cfhxq68Rcu4bjusJqlZm5gZkvqKz2bFJMx5s1OH/+5LEWwAhWic5maeACsKwKb8y8AANqVx3Jakra3UYXkdCsvoWi/S0am6SI+zFTtIMSNrGYTRAbc7mnj0XEOCjJsz2e5zBOGu96jZ1////62ewdW3a/w52xPiNSN////94fW391t/T+C7JDLMl2Z2imRlL7anYNBtyoFlwkMipVi2ywAju5iwyQbDWcrzhTxs1fhNQEhFQ8tpKmUUC5mTzMplZCO1Wq5qcHJ9DbWbaQWmdkRDBu8rE4sWnrnFeN0JXQMyQ+xxNSVkhfT+HnDzN3rXJEmjag2fx5o+4D/UWksODfFfHvfGp7aiV3aWSPi/xj41XzWvrV5aVraNqZ1er+BLEz8axXfv9fefPZ47gRaZtb234HtHomZM1U0ZoZmd2dmdVksSJCAQDKE4ysFAJ5hAvKxRXrrOcpkOBM7WglwpsmcoGh3htoaYTQZpyBbKXLxJWcf5pMQLgG1oqBINokbfS/GGSQqesUkxK3DoH/3LptvtRajsvPF2lvO6kvrXbMA1ub3zuufqknKZ/Hc1udlWNNTf////QOxKZY0zJyJTF//uSxEOAHDFvX/mcABRzQWd/NPAB8dR6z3O/dvf+u/+/+HUi4u2Nk9I3BQBWCCkxIZsSmtPVsbEuq0Wv/f/+st+jg7SwjaZQxFJfG79SpY39qpS7r2aWrgoPEhMFRKISycQGQwOg+JwOU+I2cwVakQGYV3VVVEQyO6SOSksFOQ8RJtDGjWKGmZLpNQBRaMUMGRIyERkMIEBgUBFxZ4YwE0EdAhoA9ZQbwSY+XQjxcBSjSOwyS+qM8BGj9P8uq7dELMErEMN1UG6XNXDEoMYuxjIg5FAbR+n4SmCkoSgfo43LE1htcDZ0Lzs4UWn06tJgw4sRfRL905IfDXByp6l38WaPtGCKKs0txp4Erooob1hY0iyqNKl/VyQU66ZqO29pYyQpvDmxq1g2xR1g+09udWKCjAwu29Sp/rpWq1dIbNJLI/2eEWWCzJVBKJiVFo7grYrTNHgM2WBnRcJQszzDp/1Sz3sfmMUxmK+bVdvsUPGHf////lw143uBTepHHfbvPWv////nlH1LXXIk1UlJa3ZbKnI424ykESkQHTsUIgIxYf/7ksQKgBjlgUu5l4ATFS9tvzDwAqqwiwjOFBR4sChKHMjZVDS9H7COLZByQg4RPR6huD/aTbQ8Ig01c3oRuAplIWscmwCwG8UCviq1EG7R5NIpjqanNLoUzNzgpES7iIB/q1rv1MXyjVRwbYSvT94F09SJvxPSjUoMyR5a1tjECHhstd5MzP1YyRGTWqRNRHvxBxIyLer5v8woc8GFrb++ocfL1Rz0hwLRNRva1Nax9Zy3X1jXl+fTdLObPgwk+6O+n////oSqtU1ERERMQzPtrbGGm2owbCWz0HERlZsgnOxAud9z4Fh5etO5GCqwYrGHAJoOgvJKW8MQCM2EaIRFO1Fsdx6HCW6jVT5rCkXZdkLqbkBZaz2Ta4aH9lftRKtcHgPWKxRR7G9DXmKesZ8+1DXZlE0J4Lun4PV0ZTMy5///7npdng3s8SMhGZL/F83UvxjVc6vVPJRC60hn+XxUEcaaJXM8tU7uZLJ5jxb//+m+dhNhwQV9mQhVIY6rGZIWkN+LZrWSNS26+CpAb//+e2JuNxu2FNJSUHmdQI40EED/+5LECoAXSZlHuYYAA0sw6T8y8ADvPy/TUkvGpsrDgs7UzbRMpyRDFZS8DoGysYDsIJsVEzzbBSH9+xyO1i8XSPp8jW0PcrHa9a2lDOEOK5sZrW6uT8aVmj0V6IC2JYhzAms0/Ldn6+uimtItqFz7FdnZsui60yut6eC8J7WkzW69zoGn4uhutIVXIfzp3W9puPXT1X19yzpp1LVZnV7F8rSZyb8sSmGRxY2502uvh7hqYu+d557U//tASx3hoeHmHZ211rsMgjFoLgW0FaQIIshGgaPEygJ82nvGzJnEZcxm5cFKFcnibvhdhXxIRdRqouKWiJVZCk3BRpO0Sh5LwMBJlG8hRFfOulI54dM8jGzpZTUgvE7iLGgv3jLKxx4hkXrGVkWSBjWI7vOnfUdtRI7yG/ziLmV3FhuoLfje7z2rPHkiQ29Vvo+c3lrFUTBNuuYesQYL2WqXdM7PiZWSs6PXcd8/qywKPq5rrF4USMpqNbjWFFmvSBnSPc5o8exmLBj/s//f+8P1MwAThll5iIiIiIZn/1tkjSaMQKfCIQXY//uSxAqAGMldbfmXgBMQMyl3MvAAh0Hi3B4BW96YeDhpIkw4agq5KaGCUnwOBBrZvDfJqDlPcyQWLKhSFwhMC5wmoY7ktrgmqXWV5oczwOteJ0KthM9sVUSaKaCRN4zy4sMBhLkxSbewYeJIz47FIhBdUKdRm5ytbNvi3+8wmuRKI48GVNhwe1u9mgTwf//5N5HILudhxJQyyHktEuQosLkroMjNBz3Fhr6///3/J8JkQNTM6eOCCdeIaYaJlO0KtWNNKPf6Yhtttbtq5ZLJbK3JLbgd54HUipXhZdV1YDnnGe6GIdp3jZvD0raqXJXs7e2Nr1rg6Y3J6zQMuOZ2l81qJ+9lxHboL27rGolZbJ6r6DnTCx5ne6hVa48aR7t9JK9gZvFjZ3Cnlli5zbW/JedCnGD8X3Wy+yxNWvDa+1xmRXHU+tLHtOZCX3LM3PvWkpQ+8dhZKtTfEfopyrJC283H1d/CgoREeXrDzaXdo231WHEHMRTxn7PHlf2c7QsxFYKmun/ner/+imopbXb/e22S2uKRNlsSEfNvk+EDFeEXXf/7ksQLgBkJjVe5l4ATHi3tPzTwAiRJlgVAXmkAr9d7spoo1CUh9g7TldgL4810NxjeEvJyZjUhZ1gSJdl5WFzWtqaG5qxxVDi0HqpYDxGJlKKBWF/U8XGoWYj9kfMM+p4l+7p48Dtlo2buMBqhsu3lOoHrPiHrW7agOq/7zl/aZjniKRUP1HHvWlqaviC0Z+JX72eSvvi8eBEm3Rwvud5SJCkrChanj6xetZpYkZliYjx93w+pXwXOjysePgAE3/////81epFOKqIiYh4hlbXWRNlFItAbMTwetnhahsQCk3Ra+HTjBBw5ShOUvUiFg7jshAVhuByj1gpDjYBmp0gAc4RkTmMbqFiwibL6oNBNKkkS5a1eYyBUZlEzYdWgpFsbmB6uicFmpAW5BmGEu4sGXHg6p8a3ArerBusXX3C/t//FYoaiRLZFclZmta1epJmU3//+P0AI2XguKeUJy0QZPj9Ypm7Kti2tEl1////v8uAmI7j3iHedkZHult7GkgW7br5rWK5//9RIWf+iAG2222szatrltqbbllIyuBWukAP/+5LECgAXZZdJuaYAAyIxavcy8AKs9cNS15X9bApJkl+0zBdEINzAWHLTJnUgnXyvHFAwkEZp4lmSSUhw6qPjhiJCgK11CyMqKj9QlPtqyq7Xmu04d5jFv/U6fhyzj9pXvoXdepzMwx3PyHXbfH7b5VPYob0XRYqfcqirzFmJEQ/s4srLGOwp43DhpPRmYoTDaolrDz11sKNGeNv21hdHWD47P396t9ukcq20iVr27uY2cE1b50Bz/yu69abttuu0lltmkcibLQjI1JRnYa1IiIamOmrUTpdxsUVeFerju4qupmeCyJiyH+xOasUK+wV22unzE46H6ShE4IaAaDRH2Uza2J9dyVeRZWUp0KCvD+WcMunPLnC8WB5nzhtGN+29zzafHe1mibzdzYHA4DfOPO7ah5mbGTeer4U+bc625UE4WVWr2ekbL7e8P6wfrN9Wg/ed68dgZHCH2SWOq4Dmo81VUaBAd3vr7tev1bH99b/+EYoILOz2iPDInT/////0hgEwPWZqmJmKiZd3ZvtrWw2kg2x+A6hlCMCEy+GgZIDq//uSxA6AGeFnbfmsABL/Nij3MsAATEBCEZqrwSCBh6UoQsTWqbwBVb6tUU7aU3FmClEzdXc7ty2ofPjQJFBcifGRWqGNZLhhphi1IlHJVXgZrUxTSutmoOnshmvRsLTKsei05Wxr4Yb79bUjlsRg56uf//jW////+POEnu2ymLVGsuNT1fhnmNLHr9X/1/97/0TZ39cmUQ3qMwVSPdNd/LLL8cbnf//////9yetdfaHpqP2orfpcu6t4QU/W6oTg9qXv/qkv6ATtttdnJHLI3K6Sk3JClrAJihIP32kpLWBMSibvvywZu7qK6X4qJYkHxbOm5PUyKWTtoTjEOVprCZryyhoOGS3jFg9XJW+hokaOGD1K09SB1HuRWhigZ89jWw2UXVzrl4cglbPIqT3WsvHm7+X2+quZrrcyUrqnW2XZ1/7rhJ5YiwvQNrtq8sccPkdH7ReULeUztYvu48m2rVJ73+WQzFZ2KzO5tT9Wv5hfyjplu05OLsnp+Zl15q77rpF4t+2noUjpfLtrZXJK4pAmEg2Ae1gNZwgWz0xEoKbnk//7ksQNgBepjVW5l4AS+Sxr9zTwAsiJsgTCdG+6Klh7nAaJcxfgzlhdJs22xSt5oqh6eioYF2pcXOZhJ9M8eRm1Oby+3CeLTMsG/vMSDNZyXChiw95q/jzya9W9s8PEKBHr5tPJY6vtE/39QYLya+KrTNHpW2GCIqG+Or4zJJiudan17V1jVMbvrH8iscFh/iIxs6rbIjd4zpwgy4x/97habp8/e/8Y3i8R5Xeb7j4ADv/////GgeNb7//7bya2tsgAAgIg64yEmzD7Fl2bHlRPC6yExWtA1RRdi5U8qAZwEII6UyhFiYT/HuYq7O8jYQwYpvuy6uStWmGMwkhEBfsZwl/JGc8FGTpUttE7HhLSGFWZhxnMq1pJnSoYN9NuMUzBuhJzaNJd///////sV2VOzN0VFKf+3//z///n+AS88RJTkP9tZS/F+S0kbGPbNYuv////bXJyiUyhizRTQCmRrcuVYoWLGIxYKLc//Q5XAACKp9SVoOt020kccrickibSTbJNu2N7g8DAbddaig6RvXQXoxZVaC2yT67FGJnHRpf/+5LEFgAbtZ9BuYeAAqQn6v8y8AJTeTNUkf5fkMaYL1WnWdSWRxxQXAncVGvFQqUOcW3ciuosrl9bbGvTNkrnGhyskRvjeMjH7zM7hGfq9mtOwPHKM4uUfEZ737/N3z6NBbmlzvWO+pk7GNutRnlQ5jYWh2yxZnHcBxusKl8ywG6SMxYlUqoo4Kq9X+KzxdUTarg2ZIbdFYptv4clId4z5i227bYMkbE0KiOd3tA+9vYjZNCi/M006IS4jV5Vebueb/UpHUhhALMkKrKyKpmVjjTaSCQSAQHClccIlaIwxVMUxWmuHTnCuXTdCnZBGhMCSG+4j1gHykYV5pOSAhDUfvgTZcl0/xC0x9cH+yMlYTkn5meakF3I4WvC1qsPe90wyQ51fCrbcm87/rqW/iKBfMuVyVnp6TVzqLT4vfONZs81q8dVwIm6VrrUf6+q/Vc2znH1M/3f/41M/KnzdaLCSl15sMBEDgwcR/////+USkU3iYiXeWZ1Zbs3EQUUkkBrW8eQ0MkZOUcT7R5i7d1M0RYbcJMdHUHwKQg4tiFAVwBO//uSxBkAFjlTZ/mXgBNXs+h3MvAAhBIT9dsLb0Y0qgW0lWFxMQlD4MaE5MtFAolY4sJ5IaMF3NAZUar148XKVTRYVJX26Q5tZy1vk6kGVDlf///r///vrsk0q8+QZqVrJa1INW7///G8DVQxzV1IdtrJfV59LiWsH4ntmtv//9b7moqPW2VsZVE9BEAgyJUoZHf//FqV/89ZqmyWoUgCCknJDqpYEB5LxxAzizWBrmUMQEomyFZlVpbLkeTsJupDIQlMq1NqNdKV6/pVyQti6iURlMV408JzniLpghWbHze8gv1c+Y4NHBblYGZRKrEe1HOzy+YjyIo761jx4TFG9aatL74tvDed0zhjDPuJl28vncesdvWU81tKpkfZv2BnfQ31IL2G98iKnshkSzEwau2PZa0Woz1Vs7YysUD3xCkfYo8gs0eFBTskf/ERlhTqZXMcWKyRGT7z/FFhbIKPlvQm9gVUMv9HzhZNISeId6molWRG+9jcBQJEch6MD57wvay6cthx03iXLA0Up8SUiaI4sFtKHC8cCT5m6048lYU37v/7ksQbgBWZmU/5hgACtqwuPzTwA2WfBw0XvGll7J27E+3ChkpTCXIrZ6t34K/mOHqPziLJylJtSa1/fuf5xodxzTM7Kfk9SHv2avsRHjZ+O6GO/fPzOb8/OTkzPzMnxYMz/V5HJnVjY5xZz1p6Ga/s5tad0zNt/5lQoon0/9o8fXxuLO/////6jCGVJmZiJiJiHZ/tbJAkGk2AGLrEXvAal8LxtcLqrCMUXOhqpNa78OS4BLQwCtSSLdgT4Xx/JyKvqPahPwfI6EG+hK9uZVWxvTyNxxTbY/s2L8byzvYqnRYuAubEcqqRM02f861izU2LSGl9TjNuFvH3X///yR9RlSljmQ1Xf/O4MK3////4aQ+TmL8hqeRSvQhDWZ7Jn2/xPb4///+v2ONNSWfCiVM9cX/g7J9Zl0oA7TTa5tpJNuOygBp2wDcVKPX+ILG4smg4y2FRrLgp5lntZcVpsjAoUzFQZNrYiwcrjKFJCkiLNye+SWrr1s8hlaizdWIXX4yvGS60hd49XDYvX5mNLzbzhydrXXG/TmLWxrosXMGJ3D3/+5LENIAZ5bFDubYAAr+v678y8AM/dY2VaKpvCzW8D6WdyWuk5gKofNuH3eeAfWHuVQnm8q8NUyO5VWMqufgKZzc/L54JT3j2Tnjk/LX+yVXlK1NBpu0Ze5tGpRnCGXZYP/Zq5Vq8zMzWf6dWh4Pg+/2NvKitv6W3vxEJFLqzIzuzMqrLZHbGw2ZERT3xMLpNvwPMMdIuUkU1hlSjjUFxsheuBEUxibkjE2DuOxJJw2XJXkIQaKRCqUUquY4T9fPyC54xHq/htDXPAUSoYGdkkjQnmp9R8ZlpJ2O8f6s2R5twvmtH1ZbucCJBZ2TNPPTG76xrFbWi3x/nerx9/VIut7pWNTOtZzb4+sd5D38aiXpul3P082923bd90hbg7rfWr5vv48Sk5+j0e2ZqmoiJiZeHZ//rdA2IlYxNacGwoOEjpA1oKCrRW4QhKzLWajLGvsxssA315SXSo4BukCfNzt6/iH+PsyULYZYUGOqmfbBD2XErnkZtcmLUWDGdHIfw0RciXLmsKzbX69b26IRD5GkJJUdfxb+DX///x9Qi/Hak//uSxDuAFk1jdfmXgBtTPmg3NMAAkOZXP/GtvceD////y9nClznJAiRJSRPVCMevzmuP7Qt////1/aFwlXz5vQ9Ep5wa3jOzNcG8zDeLgX+lOW2uStNJuNxtwkgltm9KQKGAFIgNI11pSJ0ELuWmoAtl0H7h553XJo8h82hHQlPD9i0+Unp0sH04MB6Jw6uLV5VfMSvZDwdmj2A6J6mOr1RPrCltdlCe5cJFSs+hO+mssSMwRQY1Z6kEcSyy082dgdPzlpmvY3KNY9znHhzbX3D53+qzSlRdaK+2jg/5U1qn61rSsdM4Kn5Zte1XNtaXPpqXonqNNOQubXP320zsxtwKf2P7x/Us7OZs9O/Nn/6szMzMzOdPz0zOZ+zA3YGvlqFTAQTVIxu6WHeJeXVF2+rtLgcFpG3cDKAhAtrOlQBBDaQTl20Bj3Yw47y6VChNjJJBLx2QqnYuAWCJyViuVz1JDFGmkyaNbGbLxhEjLjjzBsemK9SdraPp2P5Iw9F8WRHlJm1oPX7fqR/s7MttRZOT1rL/df5e8uv2t4sijcHz3P/7ksQ+ABYtg0/5lgACti0uPzLwA8tOQU++dWXHIIeetRuqkt9f3DyFW+3CvhxnK5ud1/ltHb9m8z/V7Pfu/igw+Yb////8D37iioszERMO0O7su20sYaDSkZFTTlDN8jMtO6gqhwaK0qTs5cmmchWKUEbZFLG05FvRZ8QUNwstrMsnEWFyjqdYjw/XbFSAyHPHgOsrm9FX3FV3AyFSUu632+xnX3b27yKq3JWE78kb+sH///s8hpnObhPyeopt/g51vP3////0NUijV6SZVDs0FIlc6rmuP8yRv///8a48x9oWhZ1zw2uFmNM/vEYlawvXsUkK0T+EBG22zrjUSkjZrBKTbdG6twW+xU8gO2Kg0owsNDAiAhZyWC0YqUA2zg4wEh/ZDE8RhcOoeE8DZgOh8EgNhrhK5bLgMnnCwNCkqHYs0exITIZKDdokHRMEk4E5eoM2i4PRaYgtVMtHc5Pka6jCwsHGRKF65af86uPDhmNuy33kBYWXa239bKZ7+HJ4UUZfg4sJP+JfUzolAyrUNvrn341hKLCJSavLnPYXCkr/+5LEVQAc1Z8/uaYAAsAy67cy8AJmgklQni1CLSuViyOC9ohUSim/EeY7rGVo0xgRnY/KFbLpOUOHzaEX50yDrrRGgob9bSyoRpOnvTsaxxRbatu2+22clstkhbLYkYdxPCckgGmZx0G+YHfayzRuTSnqbmplGgvGwjUBDV5mOQzDnO1KnCkHrEyvIKmgqHT97vCu2xWcXycc5Ifkrd9Iwp5zth6qmGWaSBmOxXf2gWfPo3tPnX08+saiQNazBpr1cJol77vFjYzrVHP+PDj538fV61g43r2ze2LXm3q9Nb3f3vZxjRJaSwt+vzbHZWFnlrrW//veobW/nyz0vulM7j1VVnh3aYd3dmXXVxMJBJNsnpeKxTo3jbwUj7SRv1vtZaQ5cdkUvPAXQlzCsR6GiSNRKBnVLlRjKEUcBGDjHlKpIEsAyIzGnVFEfPnzG8jt0eigUyNJPI61aNfP+q/P3I6V79se+Rmq9et3///cJHh+Q2yE1qTeGLdrZ1j////nUoY6qRkfXfMyGPX1q4hfLLBrbX//77XUa5nZ1y5Xhwpm//uSxFAAFclvbfmHgBONt+g3NvAAFzeSVtjWd+uYp1Ai2soaO9/vtlxbjksahJBUkF1RfoG2egcsi7DQwVLUg4NQRbZqkYgQXMvRlhOD+NZAj3XSRSKlORyhLSbUUdFKCjAtKFWJOzCnBvRUOOOMu4q7guCNjqeNP5luOg8tycOZXNkNiXTuBdaqvwpoERi3CZJr0u/gQozhZX3vEfOocKfeH/7JTeIOcZxlqe3rBxSu/uZDFmHCouc5tHo3urKp9qe0skBsbcKxHzIyIi1Sv2eMSr+3OAnUivKxPSwTpm1ArRmdQHztpf0mZbSvcMML5eW+9/7tal/6Uk9JJj4TEM0L/X0OFFIiKXeqjLuXmnb//3USJwagnByK4PG1ORJqbxyfs2vBQV+HGWk2QfahYhxBUF5X4qf2pnqsZ1IRmIEjT75Vn1iOk2e7BPDeTwHGDdrY1uA7cayxaWjs1mOHuWdwrdkefGNbvGtt7V96f4peHu2bV37T29rVp9VtHtm8fbnAm1neP861951EiYvCxbVI8LUPfZImVAyZh21LJBj5m//7kMRNgBY9gVP5l4ACxK3ufzLwA3jOMU8081YW/8elsaeUSGNH////8/uSqrVzcQ8REzDP7pbIG2k4wTecEvPGvcBASCsQsSCgl5PYRWGhDNK/k147EaXRxOU+j/OFRDuR6DZ0SPUpBerw+IZ2vnzUlbHMrGRNJxK3jWwuL3Zcvo8FjgeC5ML1lfWtu9N+OxGg/LyZbFnyPm6eD///9sc7JHnor2fG6wnz6t1L/j+1N5R7ZNrepocR84azi3+LQ9Yt8//+FXpNOoXMrJ3Skes7G+cGyJvFvv+0IqxCQqqERAIwDH3VzwWoQo9QYY47MPyVh7E1mtaelrLfNcb1xVMJhS6AIQ4R4TnHjJVTncPUxOVlayPmyyggKZctd1Dk6Yb5hitkN42KtjY0lDg4esLA1ypvM0SFeKp6sV4cJ8ytD1vftr+PeDNV11QnmV+8B9HE/hLiOn7v7UrAo8UryVOueDJMl3DkgPFaAOTJf3fRZm6a6eEsrJlfH24q/zQC4qe3W3O160hWZaIdWyvbsKuKxMM2I7lOsZmhQZlt9XLPCf/7ksRiAB8yJTUZt4AKujCrfzTwAvQ8x9NcLwjK1CpncNifKp5fceqnXP////3FguNJoFJJX9mHdpHuIX/////i+Pe1/iLSJECgwjRlZWaGZVZFSySKRtlsSEOI9Ya8x0xq3mI9WAnkpWdvW6yokInOdUKCA+CCsZfnkU85n7BIsoE5G+ksXTE4s7ApGRqVDBGjRHlLYgSKyWK1RpP6vnsGF7xJrv/H+cQYVLZ8N7m8trxpsK9Xx6T1titN1+v67zjdKRIavj3h3tiuJ8fDnfG82tvHziXT9/u/7/dGd/rM+b+lbOcW2661e+oVb4zjUKbFo938fBwEKDRKmIeHd4d1VtbHGkSCQkmHerbOMm8GUrxYcgGXcs5sCNr+v1IkCicIk/FEcU4fY8FzhD2JlNeSGjFOzrtsTjlAMhCF5qJ+r1YSOFqV8idMDdOwP2RONT1Ry2pJSDnESdkyyLpMoM005F9o0GDBr//f+PJqC5yR3jytdesHOmL////qBvabueFpsc5o18Qc1rBrJv////5/ataxCg6nVk0Vn9oGMRmQVEz/+5LEVIAWEWNr+ZeAE+6+p7c08AAVJTvK5f/+gIbWS21uAppFMlAopyQBJ6U4oiHyYxZMCAZcJCSzsLYLCUspfYZoIRJtBVgJysFEhBwIQX5vVsVRIs5Decn9HM5T5jqVdK8x0JVR/FiUTg0nLCs2Q0zNHw2pg/psqhXvqy1jM0z5tY4ObtbChrRNSmd0rjT7wZXz6O22mX22TdWujVTEznG7K3qNQwLpx+njm3lWXgq8BuWmRxUrFPHu4uIuLa7UkzdZGbc12F0plW6PVQs6MZ1p8/JgbwK5lNJla1EoO3riPI9UJoqRhZVc4orUdYgNd7rieIwHzDtZ39/Gc2tWlqy0rX////4rX5+Pv4nru/i/4RcNk1HF1WzJdJZbI29I2kykEgmCjU0JvhsHMzfCVUkCq3rYpnGdKch9/zjZEuzzIeoiDpVFOnBQnckFxGbI2Z1dO+WW92h53qUWFXrNFdDixIa2kFxbx8P5szxMRK43ijzXxrWd/P1VmtWmX9n7++abri2821nwMV1i1PfN38OemcRPXf8SLffpqL80h43u//uSxESAFWmBU7mHgBKvru4/MyADmombx6Us8/+/u33qlv/WJTOYk3pJbFMbpAoUc5H/////5dUWoenioiIh2fbSSQNBENgi0kBWVZI6chkAuXB8DM9oEB6Fzw060WVglY0BAUzJAvFkRcnSwQ8mzcZkg7FoWYOobiRSMiDESIELmJgvGhkLPPHieNybQm8vOUC6RcvlA6cNkUXqbnSiUhzB4TPpLNTIyLxNfyqblwkSHkYbEEGb6VH/8qDNk4QcgBOEwbrJ6kiitFSqP/8upHTQ4apm5EDMpqZjOcJ5JSVbZ7KqAhiJeZd3VVJEu1usjkTdtIozgakvkUfEtTyjgwCJrpLhw2rlgSJySqRhMFCfmsYCPHgdjcZCtb0UhyIsiEWfuoSsgIWwIhzVL448qp4sMaEK1go+T2XSP6Syn0Morcxl2nstzCgk6kHCA2xupG5blbGM/GN6pbz6thlbd33eVVxmRjgOdLM7XBVzg9kjwHj/bIn4k0sBtu75k53AgLNMWbXsaTwHzI1Rsz9UNu2BTpFNzMbVGaFI6LdZxYle5v/7ksRfAB05sUP5t4ACuTBp/zLAAKiQ/Iz/c8q5aNxP3PbG3xWdWu5WlntRo/g6/98fcVJJ5/y2oVIvao99lU8kAGtq7hnaYZ2Xd7V4phsOAjB2Lg3xKmBoPL2qZpvFwGKL+Igw41UCn2/EVG8eE8sgyKpWNycdjmifODMTKMQGREla+xiyMs1qgXPR87fxZLKpFl5Ycq/aE85YTG5m16fTLusZjs3s5Q4c6ZmZm8eW2e+84WHJLEP6/9In2LU7tt9fas9W3/nwmb4/udWPj9Jk3+7+bm7M/ObB0535mfSfcPHNOBc+H0/////m+cOIVWq6mYmIh4d328kbCSSDYOYC6ehto/Fm+L6GIWYlYiCFhwGQY4iY1ZtF/SkG+GI2E4S8ULwkh+oplWCFJ2VsMhLw48zCW1zTp+qGHac43FkYZ3FXNiNhMbNDgHAc6GwoWYDNjNtaxj0gsUrdlf9fj2r///3uZU7CZFlntj5/hNU9f//7fp8/IycNPw4Crw0wdQsRoOdV9f////+qXjbAalS5w1Z54G7YgrpVe0awqCbFIG3/+5LEWYAWIWtt+ZeAG2Q9KDcy8AC20tbkbcjcbZJJLjMqGRG+NLgaLZdTjaJhu++q83wLzDQ5fCA6INFsZXnGvuSnWW5X7PAyzeRKlViRaVy/YXXnuts7548V5/aYHsfUFiuwUbH0STWI1os7Ep7Kj2gbmeQH0SDiWK8iesHE8m82vWPAX3r3Wq/5q9iwIu7brHrh9HhXfRID9gnpvblPZ7ivjbZ72tNbv4WLq5/DdwYMk7LFq6xB02x1Y+Vjk/wzRFvEbV4jt3DlpPS19z3Y4+9xt/efr4fY8H/f/////1/j5/zWJE4NfuRl6SVtY5nNI45I4mykEg2SbdhEvyu+CAAs6yRJ9KZYR8JXKIw8DLAyxZXJ6h6XJ4GrNdQO7KQyDk2tuW0LSp3qZdLEN4uX80jAv1ZnTJmSBJHzWE8vWHrqxxf5lnc1XGp42731n0i69dUgUcVfv+u9Wmi13v7zi+4sfERWPImY/1aBuvzulq4zXU29az9w7RNfe9eK/xFZ7bW/fWL41W1MwpqYzv6x8a1ePJp5TzDw4AVWu4iIiZiH//uSxFsAFdGLU7mHgBrFrK3/MvADd311tkDbaEYK+dCY9OcoUjDzwNMZTZjhsKZI1lTh1ngd6LoQTo+TdIIX5bKwdZc4zxQLSdSwt7YyOdUNYDtPaDS6kooE9BePozuG4xMqlQMKFBqG5aYosrBjdoWY2vWFDdE9Oxm+df6hf//9kfJNQuTihL7drfG7NU9v8f++upTmRba/kUTLDXZoZe1+a+us6/////55o98wotbRitu78JXw82gxdAoM/VcQBoqHmndjRUT223bFxtyU9Q4UE5NnFt6OG8h0dTcAronoesvU2UzFpaQmI6EeMMZ5gFQyqFcMjNK5UExYVC1jcSbCiG464tigOw3TeOpcI1heZPZYckLWjlezMajbYSyqVDEakMVszSlrsqlU796c09ICrfNaVYJ21XNzZpFesXVaF1r8v596ZFZFtElnjschLkCknyOg6dP368kossR+upqPaPYtY0dULd31YGpHuG5dQFzFVyvjbfSsVbQWpgvCbYkKFbbay+HZU1RkBgco0aA2t+2ZtjqAiDYwTXf3t0Vfzv/7ksRxgBzVmUP5l4ACt7FqNzDwAzcTl0kmSSTWWSNuOVOFIEhMk/rQ2ejDbZvAqNurBpIymCVoLiZq1+HD1JOqhGyUnQr4JwNVjRQ9SMDArGF+p6yOCn1hRt0sFfXzuiwFC7hUhszi93hNtkNoOVaUJfMP3OA3s9N2pHrDxDbqWc5q+lNS3puuaa8Fwxvd/qlNS0+s71Ezv5zvW6a/tama/P+6eeWPeBEmtEm3ealdUtS2cb+L3jxdsb2vrm1M738/VP51X7VWWYiHiHd2d2XbSRwNppRgarwDy6o9FOGGQoS0xrt9NRJlOGNSBer8g1AoUs67URMy5mgq8oc8ZELYStgue3JCkPvLR/HjzIUhuHji/UyvVszC9YGAyyUIViC3NsWDr2xXX1uafK9B3n7xGhf//9Qv0PSZ/K1J3khTttYta5p///j8gw6SnV0i7HyaR7olq6utX/NW69fr//+v6EZYlg54R0KwnaknY2Bmmx4NIMXBU1LQIk8QzM7OiIaJZJbbUkCrYHd4OIyVCBhFVVBGkhBIYBYElCiVNMFWLFn/+5LEbYAWPWtr+ZeAG5MyqD808AAAJJixk2QouhPT4YEkTmMfqlXc6tRS6b1NdXQXI4URZDXsONlOP5DkiRZNtb9TruEdTyCdbMr21hhoYnTohv6RH7pkc5HJmeztb+RYuyOMFtdI3UzHZa2h2ZtYzCpBhxoNtQGfFmq8XUam82pY0sUzZvtuLWKjJsXmgR4t9daiQmtPKxAojuVVU/kYXiMT6KZWdML7ivSw4EZyhQnzCdLjtijqeVvjTscYzDZg4gi9jjnh2xSxRAQ/WsvoWkRIVWVWdmZVU5JapG4GxIgeXFjCAl4+rCkpTbQtMel0LW46q53KXg6RBXBE4bjSQwmDgSSuenZWHvFpwTKigVGBi2dsuHSl3WDyzb/rrF9I+ro8mOUzrSEsbc5/cpWX3rtx/0E3+rid5YTD+k3i7e+2XvQ4VJ11f28z09t+v+dTZYnM6tZszq2L7Vfv9Ka+/RE45V1Y1DMD/5kwze996X8zZt+n+bOUi9xRcp/////+mHeqmHiniHhmb7y2SNxoRgy1SyERmhnw1cVuCFBBBULH//uSxGiAFhGTWfmWABLFLO4/MPACl3pfrzhiG6syEOL+zK1UsZ/IadkRdMCfNJEKwwjpUUBgRy3SeZ8yivrSGLW4bnmVa2zQU7K2uBlx67XMzbWvrXHtMpVMu8tzHquse3//+upV1lPKlVsvavrHtv+T5/+a5wLcJKXo4jIOdaPFPHMk4MLNfnOmvH/////5oRFWyIWnGtEoplbVYo9uFswdQXCWNml9/45I4k2403ImwVZDpK4cAVV5gj5IgsDUuW0gmLB8BIG8Q4pqJgItzQ6mI50IFiZC2OmNzRUI7XRyv0aWJRRkkxu1OeCtw6STuG4fX7aoXi7jzLmA1n8oZsPokKPpmT0KI43jTva6Uy4gxaRb9lev2ttZIr2d/qFAgxLwY7e1K+WEz+WV/EPyReYaYhMU27/eycx8aisUfG5LpeeZbq4aj6YJUpGetrmrFiC8fbbGDpJ6xRNPDr1lWyLmLAevbZonEJf5f1W2yrJWFd8x6w15+M///4+olIH////3h8FlpCp5IIhP6NDHLQUIxqpZ3lGhnRE22odDQSDYB//7ksR+AB1p1z+5p4ACrrApvzDAABIQC+vyTlyV2qUgE0dRNxpS155o0wyIitaTOLJiYEkuljFogCSrTjwsXpbprMHp0tLzMS9XAw7RIJfLx3yCi5Y+tvA7T3Jq3G/k7v/bbwYv/rOTf18fV62zD85O9e306dOy2O9uPGz/adOb/Vts/fo5mjV58qFilXx3pOrso5tYq/3T8zOxXmdnppOb9CwiXh5KwfEH////3FAjaZq5eZiqeZaI382dCYLCgCSKx/QucKSPaZ5ILUMYAt4gnaWjfLm6NdVXpQOZbx6kCVDIhgSiMhpLkgeieP9OC6EjUjXdOTvFeT9WK8+DIkLmwSYiG69liy4Y3bQdyqbE6xuOqY/rau5YN3kCEdecfGLQf//+qlC3dHGJW6g//rjFoX////UCbVDQh7BAW1AysW9Ytb43G9f////+pW14/gx6QIONRpnsYJsIih6z/cGARZbbLUm2a4m3GkiC2wdVmQ46r4jBtSUFSSaY+boqtX45jEXVQKlh3OKhJkhCka10/jLtrVMGRbN1WMK5jyKE/Xr/+5LEeQAWEV15+ZeQE6HB5/c08ADgyMcdgYD5P60eLGWocBCrNx+z3xEWY7qWDhcKx+r6R6ViVaqPp219Ebdx4eI9GCLbFrYb7tbA40YGW0GC6rDZIrjBhwZ5GSaV64MV7qB2rN0tLq9K9db7zy+bUNcQWWO0vXKlFPV7JmArodsysMCA8V1Lf+1dKV+3brt5Fe2npPhxcI8qgjV+vjW4vvn5zb////1+d/H+/jeM6n3XX////xuets4MNBAaiIdleZmHVftpLRGEg2G5VAx/B9VGjEzWkT5TAnEM39Z1DDaWSwuWOA1KozHc7BAuoFox7XhYIZwhoTVC6Zl4+ElfQ/bZvCmWLVbaJ1tcVz9t1jIKZlmHX1dHdpS3RRUX0mG9Jyig7f9bSXl20m/5kMF7PPKHxLXKDy83r+3/Js5Tm8/ttakyYBIHl7yrKhYRH9X7Zb/6f3p60/mWz5n5md+h47mUf////clx+kLAgTZmuZmIqYh4hn/+tkrYbUgAf2a76MfCg9g5sPI1pzpTtCVdBbUX3nb4owgRRFiiuRoD7PJj//uSxHMAFjF/TfmGAALKrW5/MvADU1nh6qo5AGQ9WedPOT5sYDibTJWlIWxQ6aoSoO1ug1hPoieVKqXbnF2yob91r/reYrcwyoxL+Se3+Pjfx8ocwpxCGZfUN4dexWtCpG3////0JJssl9PNWLDSrThXsZratIVoUlv///8/rt2mmezJfW6ttocNs22us5i5hfFFVTAYiHd4hVZjM7LJJom21bQOOjGUryIeYoUaVxF2i9ylTBUgGcjzy+kkHbHKSsz1SfqGnwbUc6zRap4rj0yfTkpVw8tonfiolhdN6egtJpT0fxoSFs7isRX0i9BgK1occ2eIhUO37JhSUgOEJkSahgRFRWdwUDJCUio1BaokFWKWBJtsxAb4kDcs0KLFYZT+dKGsqy8ZdIpxONyb9PGRcPNx4x+yw1lizqJmeRRxrszUjWWeI9Y7OdaM9ZV23MMeOrZNPs5gakbYEZpVUN8/zDg6eTzzfsOtb+tfE/Gn0ehLLdcl8X7nGkEXh2ZVVVRERdY5EikWg4T8efFsbI8XiAzhgaJtaYyByFfw27EVV//7ksSHABzhs0P5l4ACyi/q/zDwAhgfqBO5DWaqqZjyWKNqnRjUulA+W0WdGrj9PJVTHmhaoIUynHBPl0xty2w5mruE1sW2LDyZZ3tOLhURXK1atsKNXH///pnceGz4+tbnrFrn/Pp7Rp4nj/E2/4N80nibzmufqudWtW/ea96fWIkTc2qbpj5+v84swR6WgZpvWMz3zaJMfcY/////+/m1VTmZh4mIiIeH39lbDQSDYF/ek5vCJTiwSRQoGpgKAJbzKzGxQOyiTlCUgix+lMhJCypbUNGKaLiMJkji4oN4ux8CbnOd6ko+akMqrEnz3V0x6trGqMs1lOtIwvFoMGrFT7lrSFnwnVlEmUV8fOdPf//+xN6EKR3Eb46vzpurr4y2////9gZdp5whsLE1olufM28//EbMX/////r71SZlgVrvG83xExZ7iDNCyK2AJWpU6yyV80sKLWdMEyw8QAzPCAYYeNVFVFPB1q7RnPVVXgsOjKlHJGr5WCwkH1GOh0vo4t8CQ+D/6m0ZVVIMpjnZk4l3kV9HiIUplTislV95Hfz/+5LEgIAVpW1v+ZeAG7pFJ3M28AF52eNFcr9mVzYwud4zHNd5dSxd03j0i1caxKMnxiCwyGCwwo80s0ekjbCvCuyve+pOvQ4zF4TgzoN5WmYtZm6PDUzlHYFO8hXjRFLeK/hPkZaXLY8iPcSxq6w5q+rOyRNKmJ4z7F2Jt2zM0aeBK5Pp6S7zCU8TO7bpD1/iTGcvP////XePX2rjEHH/gZ1/////86/x8Z+dU1LUciVt5rLdrW7ZI3G0UhGifPk7ch8EndRaQ0lHI8yUUkEy0wu8oGx9E7eGapkkN4rycCYIo5JnioGEQQW0l6TWoW3kL2cJVXJDhsTVaKysqrV6viLaszBnnYpnuYFIsjg6V/s/8+NUiRaaifDa0vFyXO+JMx4VpYkT/49sVlfw4/36Z9ca3qkPe9Zp8W+Puslr3/z6UpE8DSg1FharV9qHvU+/Lvdb3z/X68SRdR29jmdqqHiIiYd1VddJGgyGk2DoM0VdV7FGTfD1BpigLZM1DnGG7M9Vygy9NwVI/R+ClHeX1FD9Ms700mHS2qLIfHliJ6WI//uSxHkAFcF9VbmHgBq9Le2/MvAD1H7FbVLtEI5ks+ccqiSM3vX8ejgdaptJmBHfNv+8f3hsCvQ0/kM1mtcvYH///ddDHagrpvcv8Vxv3e////9iQhC4sDSiLwN8+T+YYNs/OPu28Wz//9a6MdK+0kFnlnpd/ifwoX3CnxBm7CqqSHv281abbjibThKATkE0UCnhWr+PaGuAYLASji1l0hACnewvw84IAqGpxaCA2IoYoRRPIjpDIDCIJkMOSSDIThxPwPlWE+UVFCPjFGfK07ys+Rmj7Bq67GtWxRokpexxcrQ1q5Krq/A2jRlaGJfBZxcu1Wzh03awTLStONuNMJ3cmKenR42Tks7XJu0B5A+cr3XxmJTyxDarDTj8/NW3j04YQmYVEBw8fWs8ftj2sHh9tDMVNWHr/ZwjH60kPrehP0O9a/Jj07M/OXza9M9MzMzMz2TWdmZrufstlz34rkkEWEjSOJuNxN2RpNIkkhJAsHOhjq2NL8iypgwrV0i35g1v7KAppjy6UrGttqiSSoQ5XRlS1RFWql2orSKQmZTLEf/7ksSQgBw98T+5pgACvbGpdzTwA6DOwkqJIMVXIIfawv3WVQm3ykraq/Oy6g7eXZrxYj/z6lu1w3mI3taem4lJb1b9TYpe9tQr0tvyXze/xqW2dv8UtvFvnGqa/1W3+aZx9U+M3j/WsYrGxPFiw7fF/vG9Qe8nzW+L/H7I3sWr4mi9SPBqkv/u3+91klkaaCARDJEyqd4p8abn1kuQpepJoC94RD7bw1Fn0JQTgmCuWn6TJUWGEzL6qUKvTBfydt0Z5BjWa67vndGC0NHMiYhxZvHmaFehb9gboDmnX0PeP/9LDPQ4z8dUxr9ri///+HHeNR0UVism//1Chbav//8fBPCWRUMTigLoeBlk0P9UnU+rCjW66fRvX///P5ez/TbI+iXiRNMavj68HwYNrPsvkhotZ/f//f3/6UlbbbY0iio2iiWCSVJA0BDQK6OYeAYiS0J6adJiGxEBau2pdplyBsAnES0hRvLh8pXBTsKiVmU/ZcXWVa0HlFfpxQVjMqsUT5Gn4rW2RSUjKnOFAyNJ1szE5ba8teW2HSa0NXNzuHT/+5LEjgAWoW9nuZeAE+K+57c08AC96YhV3ujjWHS73d5JNRNpd1S0KjXZ62szNAo30d4cVI2zmVPAhxZHwBNeJOrbuPpRvGKyxT9nV2XNzduZemRvohzxwhOokVQNytPJco528VhzvFNDYIzFCel5YWFiQxvWEPQiSM1TsbSzv3Fju/ZZsUta2IKzXeLYxT////10rf8+l9av9Qq/EvqEQnqIHguOfSQ5NXo9HHJI3G2iSikikCTA+h5RrW9BjIos4jcX5YW/CczcI7LVCFBRycZ24T0GaTpTlyL66YbISKWvKJYXTZGVpOzhXbO/bmZTJ4uyFr0i4eN2C30nowMr9tkw9gXVKsUTg5OGqWhw328Q3CV9PaR7l5NaLqN7Yo8nxj5vr5k3rFJt6xH+r7x/TzfzxY0fEHcXFvvcX3xe8bf1euLTbxqm8ZzWJm9oG9b1ENJmhQi1qfRKzVcVMxEvDqzf6WyRkIhoD42Bh4xIBarApoV5KEL+yeJwMXdBJVub1tRe0CXmZmdC2Eo2FNqF4rb+JpkZIi/EZ5MwZMnGizzT//uSxH2AFk1xT7mXgBqrKq8/NPICIdzDJCgzfz2lZE+c6FmQyN8GC8z613/83yo1g5EZvxYWK2//9uabO/ez5g2ZP82tvP/////Vjaqy4IZEePHhlqOsHWKwbWjZ//////R6gVkSdgia+ngYLnTwjOvF3f/3lAwqC0exbQnVMgLHhq4kMpt0Xja06rrPxH4DgCP5+cJBOlNes7Kz1ajs8xSQSaJEKLsSprmTXLLUSSinPck6Idtdbm1/xcRzdce5remNj4hylPReyEmxuYO556zx4vqbeqyKfFuPdxDq/cTgPDPiz0z125x5K6dbb6q/jrj4/dfx8Tt6+4+2FR4lO2888/Mc7P56Y862v++jjriG52WtRWlAyKKBB2xmZkDEQaxCFvvKnYd125FG3xn4bir/2hgqHhx5qi6kA9JAdHjOaJBqDQrssevELrXEjHkvQeg7HPpd8PKKsRRD0sE1Sk0zds4uxo54iMTnXXBBxEBsYSKWKOjCtDhWAHxkGQI4gDuRSCRHCdHHiOLWazoyzAsPUXZ1lx0XKWlLFFeqOdaSpv/7ksSVANPKCzydpYAKpb+mkraAAVDmJUciP8bxpr/1/XcftujUiqtR1zd7PUVj2lQshWVLqah5mYiIZvt7W2yGg0RPiQibGJRhmITRGIFyQghQxe6Joc1B6dDyyQfZ/mQca0eqqclZPKhZ3qlAFtCHngpj8VJzOC4rFo5xHqndpzSGKhmkxlyT1BfnITRWMiOWymOmeDqWFGg2+r7f71nLpi6uf7//9Z2CIhk0dwf7tZrsw0bcT////+VX7c6XzvxlYp1Y0oc3sEFic0U3/////+ZkzHj796apr/uMzLCOChzfuhBOlUsg/DE3BkLAkNFLn6qNbi23EnoAe2mqRLR8bziT1CgnTFL3mj2Fzz6QJRmtbkqpz7Sc0see3XTrNWXDoPKHobc2/zsTcP5uW3TembvujrUYddtlcrOHjx6BuNyEhKHE5MwD0Zn3PpNxu+L0pvbKJQXDuPpLINQhltc42calhJO1fbZaat2uPT9xbavb1H9//uprSBByanfms71d8cXHNR0sSdv/DtxKNu1Xb2Xo3gNS0CAbCSa0kBgD2qH/+5LEt4AWNWVx+ZeAGsFBJ1O0sACTb5vRCaJusNOnDcqtXokHwdCU8X5GHig6KFqODouJODsacU5ULTvVXyUlcXA4iFNdMcswPa5l7pR900zGzjIe70se90Ixxp8GkwUJRZJD44TBcIAnUPRxYe5lmHlDJSiGx1n+WIjlnssKjwe9CFsNYRC8km5HCyvjWp49a4vX16vv++LvWv47//uLfU24lLHPV/612NRqs1x+ylbbbbLZY5G0USSAA0EN4T1hVxIhloCKeamQhdskJ8pibfT9DtUknxIJyHC/dgNC39hEAm8xzd47d2rD9tSXMflpV0Dn3q5UG7BkptL19yZynfz7wkFcSScPm1m08mmZf2/301NwGDkclwXCSBuZXbu0tDMzSZmZmaHhLJJboZoWmpPXV3KrWYns+qqs3n5maf3SIBOKbxaUME4KE8JxVAOxq0REj//pGHG0CQOFG/I1AkSZIB3ooYiAIot6u2y0l9n/oHUppRDsB2IlSmqA7jNY1VizijtqxoO8fqhpKK1mndzpNnI9qZqdNTVU1JJNYmgI//uSxM0AFOn9NpWkAArAr2v3HsACI8i+qVWM3KGxs500yYShJ1UqsarN3TcrItuElDyTnsJx6y4EoDRqZEloeQQSULQMpE4nJnHtQprNQ6U264LC8loFJOebMcxNaXVB6al9z6kL76hWu7Pdw/IL0nQtLnNncbLeRA25aj89dPb7f37OJQLnfut26TW+oNvKhoKAcFJIABphUHyJnTOG6v/LHDjMphxlMPRqLv88YecxKUixCiw6VXYVmRkf+STtjo3PdPnnGJtyqI1pTrLdrjz7iusFphqrssnqdSGDXGaQXd75v1Yq2Q+XyxZKsJiJtDEpc6/UeyYFRbQKl/Gh3GhcWTSheieL8DB2tt1jssRE+g2fM0BqxfMqPwV+zqC+1VftZr1Wqq/pebuv7RbzjjRy12X52i5m0/R209e3z+tTXK9tK9b/3bbP9lMaZtS2f07n174eEP6qKX9ttstrjtbZiCAQEQJnbHj9DpYLbRmNF1jsrZO8LywG4UCLmOF2pkOUzpybIx9I9eO3ZDu7+TkIWXONtXzTbVK73EPQ5VycZf/7ksTngNel9zidtYALID/mIrjAAQPI8JdXxinh60c5b3JQFsb5VEro0l2emn/0oELT8ZjJWWO0F6nW5mt/feb5+GSJRzw8UafVdoSuhMSulNFU63/jVNf8lioiR87+KP35+s+HvbmFx1V7Eh2pj73nFsfdUeZDWzoZF2Tg6JtQ46siVtmF9QoKdigqd//+QwwH1g/60HsTBW0kC/aymDfgDsG7K9em8666HXfhvJqXRerJqkZeSjc1tUug+97nmsUvwyOzcthyZxlHnbTkR25I8fciqoTj1MbCyKLVTu2o21y17Wtay6dcNY/ddQbGhs5NM6w2JypJARLVEToJoIpKKA2ahJJLUDVHSSdbIqnIMLh3BsbNOtu7bNd3Lh3E62xEOc065sStUtmt8pLnW1wtN+1tRVpG2eddfE8XdRUO9tctZNVTZ+ahJ00367hK6gKA0AAf4oBG5EvUBRmhyOQK3aQOi/bwvI/+D/P2s0SHyyYNnh+fg3UL1p04IQ8k8sC+JItdgWtvxcuPYqoa2DKQK0xkuW2fWKjWtYMTQ2r+Ps3/+5LE6wAZ3Y9buYeAEtLBJ5OysABrlX4N9q+OVemZtuNHC1PRfQ7SHDiJdy4xQEi0uFpetLaqp8lqcxq6vpGiemX0W6ssvYOFDRLR7vIn44PrVfXj2Ff1vrEzAxmx9zZw1KdddD1pllTtG4ctW29eszm2/aa5mzsz8yx95+fanb9XaTGiPjRL6nCSLDM0RDu8y8y7su90WaqFZrRVPNXOAHsFQRZAQZWxEVHlraZzLGAKhkjClg3EeQ+iSDoHKG8S6MBUC5CDiLE5Qh/ovLzn+rFQfyQQbCr9QYF2XbKoU48lqxsErK9hP4tI8CIhEHUrEwvYvgR40fetucCIyQ526RyYVKsPvvw6w27L1/H88T6hMntSA/ZGFXQbwrZiPN7xrnA/eTb+od3N4hLA/lgZg0nbpfHkj23/v7/+NUp632509M7v9ZZJmWdsXTHm8wdZ/////1JaUgB5VYZhKAAABLUQ2SbbpTM+BQGuM7daVxlh7T3Zh6hXJhPHlsUl34UKHjDfEjw96rBpGrXeLT11nerfEbFv8/MXddYYoVXsK82L//uQxO+AGSXlMJWmAAsusmz/NPACb9rWta3l186rjf+MQo1YvfK5iZaY1tiV0ZiVpfSS6bYv3FYi/GkdUeCnXHUqtQ1Q6vBe6zWsX7bSSq3fg0tbOYu7QYuXtcW+/vWfiFWFa18bq9t9Zr9Ze/+uv/b/OlczY3///9/5rr1194rXVa+1re3zpW1rW9pb11JGwoBGUgQDgQl+gUPqvSiWI3QOBoPfh9c3Cbo/0QlkrFI6vPlECDjZ4wPrtEKAneRUimfakeVWUW8KrK7M3Fa2t6kBPqBjIFIrxhtbluuLOzj4J7W5CVI3oFDtynQqfI0Nl2DZIhFJMJQs8m1nAYWakiSptVQSG8QuhvUSQKEiFM39juV2V9XMkW84wjpQqtrbaDGnrQ73LU5NNi9hDZMzhPaycqq41dV4RvfsadeS1tO7khjbexz3/hFKVQQKudGKt9Vt//ffb22zWyLVtiIWEf+pwx+RB83ucBkQsEg9AqLTIHmImRYpW5OMnJik1JoxiOjiPAG+Yi+kynJYP8qGNa5BkKSjmdBpHAhh4SMqGSM+//uSxOsAWM4LQ92HgAr/QSZStpAA4zuyCUp1BDww4qv1K98rqHHYe/cTnOtKP12rXzC2RGZ1eDt1Dkjl/VyMP4jhY8emdeNArjLlLed/Bf6vsy0gWA41wqNOMSTd9baZ6RVfHpe98/4W6qNTqOzm3s6fV+Zpe8m9MWkgvZdLESVwtu9K2mxSJzLOCnzfc+t4iXm////8oD5/KCdxQMClzUMzqtTAABMANIOohocLGrh6i5sKfMpsWIzCzq83Hgd5gbOrtKHnduYPaU7ILt12+L32u9ra5ROmrGt7h1xX1F1LW/7nRDp63S1rUjZzuJNTqpJHaHkdJ2kTsqgQgih5Jp2muNiceummpqlaJqampJHaO02d1ojaAaOleEiUO4nGxsbUkmda1Fte5xs53Hy1rZa3c526//mv/lE1yUbA03XKjfPbAMercIiKAhLCABwwgYQKAIwEhBYzjzbS8m5ulEZLLH5fiMNvKGlYPERwWDx9G2qXMn5kZD0cGVFAteZd+qylFzx8javZUxQ4MHqM6sgOkrLUPOxZM7M/72RXt19jfv/7ksTuABr1l1u5l4ASsDWpu56wAJXYcpZ5iNJ7UTS2i8qjytk88nMFaJSLG1p4b0Xro6uPW5CPGn63v8TDlvMDtwye5bHVcXiVpgnKFz6CG7ad9j429cY7q13uanN6t47/7rc7zszNtTetcbmvd+d0wb9L0v3U2k5Xmd2Z+9q734009era30pO7XS7baV6yxSJoMiMgM7KQlA1c5g8iBJhs5IgqAMGFhAdUrbIYcIasOyhC5+2UQ9HFWr0fxOdQdAk6Qw5KsxFGVVJS68glj3rHZZbYe39dK13GQqKN86ratNmaZ33zbeH2vyBZzoRyagSfi83E7+FZy7TuMn+U436CU3qWlxxlcYsxWvDE5xhkhefDDcRlcQhEqoY3P2rGVLTU/yyhl7LHxae2kBwvO/TZbucvw9TTN/LDPW9YWa+dJKLEOTb9xSJv3G5p0nFpo0//N0GFmzfr286zwUmP3MO5YX9Y4YvwwSc7GIcsfzuefy9n////QBCjgQAZ8Hy4P0gDaipi3hmZ1aKEoAAAAAA6Ap4uDkjlRvcNRF0RI1YKun/+5LE8oAZVgswlbYAA+Qy6fc1gAK666G6tyjbQAsA1oZVi9cok7wazTClLTKOLO4KNaGzZ07TEoKsOO4D6SKKXnGaP9abrynOzEt1JVK3Qam5U9YltXd3DlJjzmeok7M1JYqzzWVy1/bX///rawr+sgCgUNSQgIGzVRaNWrUSu02d3Hmv5/dY2mupWq2vqXFbo7Oac0MAp0pobP45duxWCpXrLeu//I1h6OrBlLGJuk/NWtXqZRqejUusOjMSqZ13PHW///yxx5/Od/////ebO38lNnO59X8LWVWPQzLZj//////m4jzX4///lvn7/X///////uxn0VmIQ1TMRDIrEab63bWNty3HKxpQbnNmAsBGwg8CGAJwGTy9IKHqhlykBkIy4hAxwACYFDCC5aVCI0CGkETlbWsyRVNmDEEJcFrVLxbR+aNDr6tUYA1Z53RTWUgvaGWoruSpcNwHWDBJdLdaGQlYaw1TtnDoLiXA097XgXI2Gw4cDKqtYljhWHUpXOnHYhLPWXVIfeFocXfmUOFA73zVSBZPF4HZHTMygRsc//uSxNcAIJYRS/mcAAUSvqc/N4AAViTkQ7FYDcORtnoK9MvN5WtPasFYadQS3dl/oYnHGLgLcXbAtR9q1BnGI1ClOJqYswY/szIqRmLpOg2IKBcEcC2FrDPZTKH+jV6D3egKyVQJ2rCtPacyKLzdSWTsGPs7sbboNFf5KJQ+gWgrqAHLqNxuQ25vLku/C7zfe50v5d5l9b//////WVrm/y5rdf//LXbvy5kcFUwMHnMVADkabZCAAIAAN0idsB3ECuobxFBMDY6PDggBEWJgMWgBgDhyGmSLaVYtWGmIsvbemfeJx9pE85r8P9KHxeGQ+1t+9SxlblLEh1+Xsem9elleXU87ZitIyiGIjLPjM3S2puV0dHarydw5fA8NzsGQJN5U1SvqT2KSA4W7crYZMmc6maY0bmqWXyatio7Az91qV2mdSp9qeUoRhC5KA0PY/bIAsBQS/SwxL5PWo4GcVhkRlMThyNSztqUZRuTgJa1zeVKpS1GsBnMaXnBpwUOfomtyatI9TP3rVHcu662J6pPGqSr3DdW5lzYLGmI4K912Of/7ksR4gCayLzF5zAAEwMRo/zOAAZG2cRSvK5PLL1un7Zyxyubv879zV2xS51f/////8vt3LNyrlhezpt/vlT9f/////znKGL2Ibh9lkOYdbuydhixMWWTtsADKqFZ3hEUyGWMIAAAAAAJ/kwltVB7+RqKhUdHYMMAKhlho5MZbssNImgKGqTdaG3siUQZS/cMQdciMYkbhsriz8xV0b8ZqQzH6VpsPuGuduzc4eh2OtPlEbh2llLQI4mWk04zKaKajU3f5dp5TOWd1myJbriQqL4CQ8Y8vaMy2zM/3fNZZslfRgYlVa7HE+HKLoRJ3n2aNFn2tSlU2OValq4TN+WhiDCULALOEByYXGnIIEkCE7tvw+j0K6jstgJq6qjNqSP1v/f61RZLDLeWbceZvH4eJzX7kb+Q3DsWm4NZzDL6xWVYRa1nIcvpcbv913fe5f+/+xbg1v6edt4TMvnoZoHKYa1+FUsW//////lO4Cn//v/KZVds3K1D2rDP/////+OMxr////7WstNJF2222RyNtx1mJJAEWM35SUkU55AOfcNT/+5LEDAAZUa9FuaYAAxgwaf8w8ADDrX2IvC1Zw3unakxGDEIwZlY9PvI9UylgniSbDwQGVBOs80HI+WLBwZlQ31M2hVdQDh6NQ8nQztOwnqeFSt05bghvHt81MzD07W1/zY7+hn0NK3OUktbdhtZdiNmN91tRN51pd9r5abDzFSutLJrun6uzd0BEcvbZlCq5EhHzhMjhXrz0wv2HPnEL5TuyqZtV9VGfOKJ1ehR0u7e9KTLPTMzMwiAPnvoL0xU6r+Wqeo3cllbHtnV3iGaVT2tNNoAARM5Sjz5rMMFBYoFEXqehxgKkFMXM+jBKN53KOUtzMYwiINQbpLDdFfbj0bnB4xEloaSmKwyGVVHYknJXRWFWH6q1mVimdGkpIFcI5XN8GZecGJPuV4TenILI+taB4WWxl05wNQ6K7LyIyZgTztunkeR5Gx7xtMjDjFfi/x76a2am7R8x4MOsFsXcBhtauO+k8fcKsSHuPllgxb4vChPXb3Xti3eav7RcZz//ePiY6CCE3ev/jx2mmodYmIh5h5l4ZvbpIxEmlkDpgUeA//uSxAoAGFF3b/m3gBsTNmh3NMAATPhlqYOAMF5oXjQSkMw6LrwSGfxiLKYgCvHGMwwD9XgEsFQJGsCoZoyKfl6Sw+QlDSdKnanaIQUIviZhmYS2G9aoJ87kj5ex4oriElxOTwFFmHB17bx6K8uZcxiD0RawZotp8///+E8ZDkaNpwtjRbMGsWlLQf//rHyLmTtHqCl1IhDAllOppH28Z+Y717f///0rzmFwLm6RpdESYhoOjTNNpXCRra/zq0F7W0a0UhSSSJNtpGJlFJEoEts6QuHSLxNG4Q07VHCzcd5XGhdhmkGytzh5P1BgEa5aTx2ERQTgbxGaaIeIy44IxiuLpLlQcOWHIsLmfOUSdjEqZfqxnYjyCJdB0rutNIWLe97rt8yCi+2fB/xfDHBEddWa291ivN45R6FdjvGM1zd+Ae0X2pNbPVbEr2pdrXuZ8m3n5UXlvlFHjhO1R+O51B9I0l3OLWVsjqpSTmXV5rsLe9jMz0zOyp2Gy3yzHRQLT571p6wO4NqqRO13dsqZSkckaIAJBROYhmx1B0oD0cxFJv/7ksQMgBbBg0O5lgADai9sPzTwAuKaTGlbH5QQRWij0GuWBAjFkQFhsPgZJ06ZQTPH4usuwK0M4Pn/TUNbpzsrqTtWiRnNocSEVZ50eynWDyyufaHxpcOJX2Jhyrb+QwM3u7st+wxSftabtWzWnm/pX6X1ul7VyO21itSnH7d62d35yUUPL//9fnI/mZpvVvO9290735WczmaR785RnAUJoIByJdym/1u3hREPlPjuJxVEN3iHaWZ2ZlTSVtpIBgQkHtYSdwFIRIr4kHWMVQrVxIADQINGpLuKv+TMWBABAS+nEQdyCPjIIecIMVcMJRNxMkmXdJrs5VRAP3C4jIe9fFgHM9TqrU7qZeh7ajvQtXlzLhIq4yFoTtDa23vFY7in5w6104SNrIoj+UbR8xd7z77eNSGTTn4cEk9YTa2XZmv//5z8iuEsgNKgViONBwIQqU64sz5rbIr5zYr2tnf+MxNcTMVAt5xnQwMhlvlAj2R+lI8HbhqDq0FiyxQ5nrc3qLf9P1l3N2tCgVoLy11kAkLxBoIvBCguNN2XYf1urlT/+5LECoCRId9BfaUAAqK8JtK2sAG6SupOwXEJKRuLYtFVQiKMhpIkqQkpk4sREbo6scrj6p01lRaOqM57obchJV2e16Vmuu6mVdVU2px0qe19UUiOOOVh66Hm5rFUVjn+pCpgrAPAtli2c6Hs6URtUrmdknJTmsaVboqPT1ZRVb7f//fJn/buFwU42AAJuAhIRwETTZzXjEgXKxCM0kCuRLtxHI3Ni5SiwwTUHcUvWnNGmJo63GomPK3dIpPIU+mnrulqDlolVNtvQUYfMbPf0w3a8+fXm0HktM+/SpB5ucUXZahoclzTqLTsSocUPHD7dCWrvpu5OlSrftieX0+wRk9Z26UdkwdOspmxZfNmx7rffMPO3MxNcPfz3eebv+f699Vx/19c9cw49vZt5OpX7UURLe1JnIdlZmT0YlAAAAEABdJ8HNZ4HaHPAR0zUgalBmUFITGpp2Foruk6Td0cHWzFCXJjE+jHm7Q9XExS8x6oSZKrkJmGoJw9ipxWKJQLhATP0POwxiGYo26altWH4axfE5HgoYjDgP98kVliZqz3//uSxDgAJDInS/mngArJQScTsrAA0rjraXN4nmFBGOuEMrI5sLCrXsSHdCIlVRFuP8hg3xFxyCoG0MsWuC9P1haC7G8lhuzqRY7yiUT7PVXibgSQI4EMFiLeAaj/AHCvHhInRZmwnSqbmZHvqKN+h7m533efES+aUN5oQg+DuOVNqsehDyzUSgUitYm5CpMM2XtYLm6kw++v///9X+r7p/////1Gsl8dOo9LwIjWyM56qZQJVnQj////7xBgW3rPhVca5YYUYB2UwAHcqYi5a1JuBnGdN42IXKkdkVrCB8JEoudQWg4mtRKtiZ2TezpweNxmaqKIqVR52dtCjYlOVNCVsk6de952Foc6LtksPO6RqItlq091+2DC2bzx5207DIiWGyiR8wJxc65k8elNjoYbWu50VJ2YRA6Kg9D61G6uD0J8HTpSdr86rT6tv026a9jDZzjq3ClXX31y5QEohq5//2zTuJqLt3aRKNa+fh7ymeTzntayUb0CqooAAFSPpnWhc/76TLOXehM9AM5Ariw9SzZYeStiqhy2WsrVUtZYa//7ksQUgBR1qTaVhYAL77FsfzOAArJfbO3u6dLWc9nDI9csPpOq2XuMJNLltzMzS89rXDmxVtuKXVilrNFHVZtoINLT8sK6QTNrPrQowlIy9hqRFTqbFLMj6u5oaks6bvUOuk+kefbFGoberatdS17H1dWc5ZNf2399UyXRMOP/i5/v5/eFdOMeug0JM0QN0aLEvEvEO8M7vdd3a5BILUnNeAVrZgNYngFkIwbMBztKUoBlNh4Y5CwtYupky72up+zbD3eUCoYNFgGWIVE9D3NZtT7uuPE1Cy4kCMSY3ZhjG7lSP5DDuUati86tePu9yBLteX52GtIvPuiACRIDK0FO01q7Vv7wlkU/bXFzIDEh07xQyuca2vxuOVOZ6/tTeHFlplKtFQoXJ8JHg4bj/zLeNWtayzt4UkYsU9BSd2XXQlBgAUhacWLPpVKtCwTiGrS1a0av7x3ruoXjnb3b7e7rWsdgwAgQnK3RNl+FhEI2RwtBdnbrwPDH1qtNVjMtqjCx09//0+Q//FxExQG5JIUE6jpLNkgXV3feVxHdeeNQHFn/+5LECwDULfU8nZQACptAZqK2gADolVK8Y4NiUQw4LKERQfETQahhQmarEKwsNlqJ+RWf/lIuxgwoPrSGeyhbu4Sqj+aql/7qVpmf/Yr30JNNFWAcHwTB9L9EB0CoLK44OQ5FmJSZWllOxSyzMW4m6lJi7YWFmjmmhmeJ3r+4KFVWVqlWeauJ5aJi66nv/r+pla+/xACI75nqGOVj+DdgwPaQHIEZrgkgERZczbE4YZ02B+pFDUGbiv3BYBAWFxUywzg1B+x5AiO54hnjbEoQnl1dJSTVaEENAxzzIqlqTKbcZkTax8NN/XVD6mFj9TBruordGHkyYVIw8xxGEIYQhA2g4OgUR8aEhYxayyzjBwhIupogOyNMsYNO6JOkhlcpJ6beJufiefunjx/NpPxH9f3xPz93MJvEwIQnuKi7fkOaq/mSmNSqRVZ4ZlVVdlVE1dZaMRiEaA1shCcU4ybcrLelp67V1p4lnn1a67NRx486UKfjJ+RXKwT8v7Gj0VMfhutzC7lrHjsKtcIz5QM6w1Q37tC3z+LaRn288SsHV2Bk//uSxC0AGOmbYfmXgBKqu6eTsoAAo8zZ817r/9Y1aj9/HeKxkrm28Poe65hQJsZ7PAZFY4Py4KyJPMmVdBUsezb4eKQJvfGdJxDHDLHHUc9zQNCE1wbajQp4L6Pq+c/VP8//HOBC496q+P4FMa7+71mWYuXk9makWtKwv////6/NZICtpNoHWmDQkclnN2l1SSQ/ajnIClMuuONCg8EEGpvZ4htjtRpA+qmYoYLjmLWlD0VHF0iTSCxyzWcDwRHWhYqLW0dU9LQ7NlZpfvolZkVFdUuQ5E4gg1Dw61JNwGh4HYqNVhZCnEgAIPnDkBEOmGCx0SinNEXdhEDwTA2OKi75/W48WJNFVqI++VVa5Frpl67vVZ+L2cQhPSqrR+vz/f1/qDrrFih5UalYLQMy0kQD+xnBaKaomzKwNwdeCG2qQe8MFxmEwFBDjgwKOHAnD4+WNJPHB5VDlFTRUwTO9wddcj3KY8YLxKwg8Xi1SLM6SJiebaJKqjVppp4TlHi1uaedoNyRuDcTCMYKEELA6qMgvRzhdnH8+7jYqaGB6kDpuv/7ksQ6gBQB3zaVpAACqzLrtzCwAmLdh4hkvCOkJI9e76fq4/u4+ruf5p4qpdueYj//+6u+OF6Gy8MFIBO3shtt61ySSyyyRtKEslkRIJdIAU+EAszZmEtNdt/ZZO2JTMSt8rI/mBOaO1w7x3nTIqPGrCSav4gfU3Ang7AeDvMFdsFT2Qt3rHuOpqtjDj6IoqEUBkoiWy5zf33DHpEkqNpK/c26zkM9kM35SmO8P5BGpXBPYeh9V9118f92wuEAT3bCwnkhAd7ahrqqv9vLz7qqb+q/wwJBPNzhqQ9qImqkrH/////v4WFRQHEF9OJxEAYCAYsXXC2s7GmxT81KPbZ6e0de0Wcin+iW5ZP00mas5Ncr8uxdZg+u7Xa/0z3Y1+rTHFzy5cZLe/8tOTOW+drNZmbNPTOzOTtUpiST7WWVterW0Ln1qtMVv80EwHhKMjo6WrVrtesZGTrR0fLlx0rhRtHT3zWq1cusuOjI+XPYdHx8utauzNaz2f89O9NrW3ZmZmtbfP0aPb4KrO9YbKu1G2uYoKAJhgQA+Aw5hAwIpOn/+5LEW4BVVatDfYYAApisZpK0kAFm8ZiL45y51Xtuv3Ty2q9IGkYMiX6UqTyE8m0gtYQilMWm0KCRYVLrGUJi5IH0tGGtWksmy1skeESDMTnco/I1HxIJpRyUVrRWlGmNnJKE5qzTQpy+QX4k1rF5U0oyixeu5E1f8YnrqCaeuWArBVBjYSUpnHq0rCmXwja6XjE2GUF7pf+uDT8nruN1ekbtu0LKj3sfbnNX76dpQziHZmh3d3NTtkqsMYjEhA7r3g4yjGsepxK5S8hpMl3H3lL32n4xDyhRumAMwsAcRymefKeMMdhdmLcW+myLWtoav3+yRWCHi/u5s8dvZvLnGfhwnvCeUhKysCud/WIucRL7f7x4eHl8e39LazemvmfGqa3D3TDzV9xN51Evj71j++5/8a37uacZGd/t/HeR3n9cZ1/9/5/v6fN/v/f/yyRnlN/wHmgwDn/////0IJlL49PMOcQIAAAIAGqJUJo8nxgjtWTlZTuP9I4VMYu4flB7HY8PbpVqrctWK5SWr+VVf//4Zli1hhYWFiVXnWvVVVa///uSxHmAFfWPY/mXgBJttWo/noAA/6VV1Uk1ahlVVVVUVFha9mKFg6BSAKC0VB0FoemitqKioqKioqKtJJqqhYcj1DkGoNRVV/+5NVYYpmZmb/bhrn22ZmX4tv/1Fjn3YKsYnkfERYKnXAqCrACDNTEgAAAAC15iJgKNRlXbU4m3GGG6Oa4MilS1Ju/HlzxNJkKPWfZoZveUpLwWoIqveumm1sIxfFelDrt1zR19Oa9HNZb8RHNxTe5muWtW4fvcxaaXZBxz7Wg69jmU507GquPtT5OsOQ58O37mOlIHSJ465j1uGnH0m2976Y+b6a+eXcfXMRF338zNxfzF3/9cdw6fbs/t18Xx3X+qx9HVADJJHLJI3HHGoy0EQmWRdHi3kWcFKHSnkTmGyxVk4yuLr/elUqwB8k9LuNlqViqOZXPGcTM98ubAzJKA5PEiwBbGRp26llZoTMpbq9HT3XmWDRYrF2+bYq5f6aznONGN1D9ZmZNRL0xAzvUKZ+z9WaeV2xpOaBeam6ag1j4rc60PnQxdpdgbVvEF9e+mvbg93resXv/7ksSagBQp8znVlYALQDMp9zDwAvnFt4hj7GO3qN2DfMuxzkHvVwz6f4x/vOYMTEOkutY1XGcQh5oYu1Xv3gKyZ4rIjPJ////7iAPlz4fGBhV4Pbx4qZu6mIbXJMlAAAAATGJMHAEpWhjiDiY2Mi1BoLSgVNAT1ugvtayX4m8T2MyNQgAjgDkgqgU8WsPYHYK3EB0SdAXoNPHJHcK1IMdNhxDNHCZHUK3IsILESLBUNx8nSvKKiAHSyNEXKRiBdp6kk2Scvk1JgnSHDNVmqSTrrtrIsRYiwnkR6mLmD4RLEUUa0XNNu61sGQQtiFlxFTAPSKAlIMJCMTRAyNkjZ0p2jpddJUawrUdJSQTQQNydMj61E8opJLU9VV9qv/5isjjV2MkUkpSM0nNUVIf/Jlv56s6/5H3rEAh2Z0NUARISoFqBAtF9KTGEPeBEYDqRBIhoZNERhMnCQVLNgggmAQMAgEYhDA4EDEQaEYtL6KOrKFEJuGIgQtW1Qx/Ja7ium7vk8MMEp2FQqlQZbo/690MaGmYbK4dYNDVM8DcoosZrc3f/+5LEqAAcoetR+akABRbFZfs5gACwm2zWYLcDrwwS6zpw3MTTDWsT7+Us04cfbeNylp0sdeU0r8yzknfyliTqU0MvBFafKrBE9AbS5ZTU1uOvDQ02LdWd5SGs1h3YFfVlrsSu1L5PqGupqxXF/KB7abs3LqqxoIh5/bryw1ZvPtZbSHYpLXRcCpamou/LpPpDlulr0TMnHic00OvBlqLbiU/TPo6T4tTi22Vv3PXrc7UqXMZXSRGGMOXYrbnLc7FrFuDYbnLdz/////+gpYzTap7lD2tec2Z5S2/vZ//////8tT/eYZY4YU3eZUkvpVIAe+psxwpGlQAAAA1QAeU3AgbiPzkKMGBRoqfwiIwcbCQyJAxIGPU04ICHFXA097oyng1BYJf8qVQSIfCkfdoSw9amnoEbFDbfRZ5Z2RUj6QDHLsPT0MyBudPXhyXy+epbNadryuXRK3ykmpdL5XOwxvKay5T1NXse4Y7fytenWWvc2lTDGnp+5QU5uFfKntU2fagQxYNf6cTXUrwdPCnqRCG8pRXg264dLGprG1lMQ7T4//uSxFkAI8ItNZm8AAQqvem7NZACy2NZgokgmlNF8M0aSv5AYJQYPSSikpqa/upWq4Z9zpvu1dZb7ruvsd/4YXpE7Vi/LJZyLwPhnP65rtytlZy/C/W/v7z3n//////3XcM+dyz5rHPetYb///////duxjbqWcLeUupc4fmocfinIzlVdEczVEMz/mAAAAI6D5mqIojHjJMfPM1PJmIAbAFeqgMAGN+vS0Xiyt2z6RKkrdM5+UC0aOhUFQNdtfySaw0VX2+6cm3sU1WqzGMUbWZU0JkknZmsNBvH3dZh12HoZxpLzvS2PQHDUtmsH1y3PS6mtbp90sqirwt0Wnutn+PLv67//trbFHmQicFKhX1mm/5mOy23XsxH9by3+PeJdjwiY6OamDiqYq6WDTBTkgmQZNxWLFdXZygl338df/cI/r27tPcSH6Gaq85UmN0linpojLJdds65/OZZa/f6/X//////62/9TlqxS2sPl8YwmqWW2Jf//////vUO2f/nf/djX1ga/Iv1Nht9QNttribZLjrcbhSRdtFCvOLaplbW/v/7ksQLABkJs0O5hgADAjBovzLwAOMFbq/ubyqxOAxFlrvQyvJh8ODRgRgeWCczYEYcOzUy5ps2xIJDbQ9Kjvlj3u0oVx5jPDozjqwuWUxsx2iGa8jRZJw9DZxcxe1J6KVFF2ssNT7zNmoXXHoKswIa2tOgU3jM+XNSgwXVOqzMjfntVnv0kv8dFV/qPnjZsdRHBWjNU3E1L7az7xNsMlNxg9bijrA0xFBERFunLZ+zTegZPnel6ZmZ2ZR+wn+jaNFLvqW3uGrJEpnVWllhFNUlmrjQJJMbN0RT5tkucfrpEuJJiQcAIKKAKWMtpF1xyur4hYthyHegzlEZHA+Je5MbMhlnrS3xzrUika08uHFTv3BSNUNiTri/b/Bc5mdVNTHLCvFT8CEz3n3hkfSZgNuYTnF7dmmvmL+4Ovi26Y9baiV+KT2zl7iaPFj6x7Q5Ilt63qBHtrN8XxXW8ZiQ3/h4eVjw+zvIsFxnvatd+/j6areE5Ygbz7UriFePwAUMGrPv//7vzv5Nh2mqiZqZh4hm//krEQhVYMdCjwvBHkBoAa3/+5LEDQAZkW9v+awAEnY+ZxOwgAHQUDSPAiUtcMAgsISHd4wwCFLcaAoCACKLruiaTSwruIuRJv4bfxwXpVKudjzB4Jj8CSSlq0l3UGyl/HYxYjDsyuqWyqB71uzfXI+UKgTHKVVLFr8e83zOddtY7UGjo546uW4lPYf///+yxu7rsk5G2mUMX5+VN8zjVoP/////2X49a+/8+6CpF0QpWz90veZfytj+8cf///+eiJAzXJxy3Li97VjPPPPOlqwzZzx5q1GCICxxpAI0jlUErmMnpqjA2ZO27bvdmnvpI5KChohByp0owqMzDrPDoXGDBcAxJl/BdD/JsXZSJQ5DpoYcxTMcVm/KfL1Hxdjvn+khZkqymtVUaTrOW5AnMURUOHjhgsDYRjsqbpY2R+juw+HiEJwdBXTM0pLNDNN/G/SpL7S1X1C3H/9xE98/9DB6/7dxcf/8farASiKv3HSySpk3laoCusgAH5Nt2El73F6lMHlZmp5nbeO3RQDA9/CMignPOoQUPIcgw4GoNExYaBEWU8pTsfjSEGGjli5Nkfei//uSxB6AEzlPNpWkAAw8RGl/NPABDVuIeiWh3VJiqWybOWZKre7io2rND54poPu2yJJJGXah0IegsaU00Ul1nKKDFrWLlIKJE6K0XFFULUcTCFsZueSTuehbZoccBfSx/L993/lP/vosOodJwFOrvTdUBCqq2d1h1dUTuIoAIAAAAm5yIBlp8Fc55CxmIOVpyEolK0kCMRoGOLGdUyG0njKhwz0yxGh0EkzlN8R5mNZOOi+BDHidP4vLmwK9OL+C2M7CtHccqHpGZgM28RvZ0Pjsj8+S5IdPFhyMUWLdnkiFwWGeEchlFmcwuI0NtR1K6DNOqMMjJePAbzLVp2EvczEVcwwzCkdp18zNauwilOo56MFHasojE+CcAXGghU8ERY9wmAZo9A+ZYudUrox46tc1XA8S9963f/eiKIULmhD1UI9XHyrnzydigvZXsXx22Erodp7V+vrOd/eNU16ZvfO/////nCLfZgR4W5cOGdqlucqvv/////Nf//G8QfxoLQI5UmgAR8IgZ2HIBpVDrqvTLY437/vS9diXQBIbrzx05f/7ksQQgJOp4T19tYACsT8mkrawAJ6CfxylHotJR48YXPn3PZtROmrI2xCjbqlpW5rO3FrtdHNfultX3Dv6+HZ5zaNXW87NVSrstRo6lalMJx5y8Jw1tNqXXwieXgpAVDAfjBtIrVasymitrdRfui6lrt3/DYd3buK4t3tn+HJGzo//+f//+4ggj1pqLB1hxOQBUDJBB3qMZIQEwGWtmZS0qGY7L2kM4uPi6cCwJGUUFUzxssVGiA7Th+Hpn3Fii7C5SDhqfNHRSLs+2u7ejTIadbB5vbrq04qdp5zzxupJ9z9kxaF1vcs6DMq1lXpHbega0ugokhR9qB5ya6URDc/bJu3qIqxRAg5KJg+g9tm5zhQ1cdmZPTpFvG+l3uiTtc1c/3MTD6/6Z3H9/9RUfEun9m5kXXx8ych8pZwa5QIZVVRFVVdUQq5WmkwCAyFYMwci8wlZs72DcDHQEcS3SXqPzIajfMlT2G4fqwAXiykmISnzyEfL4EYHsGAFeTMly+2i6gHYGc6DuK16pTfKVwUplmml4i5HeY5Ji55ELVzCQcT/+5LEMgAibi9R+ZeAEqM/qC+3AADcxlGB/YSDoMf63BSJYxCXygu7iPZMNp0CuGKP8G4fq2/fCki3CPDiTfb9r0t021RG93EfFsLAtPM3aIUkq6nJCXmmNU+/83uLeLmhbfaISATBCD0HADmFdhnMkiXM0AHM5SMzOyUmzvWMfGfRCB8DgWMqdVpw0FQ5wJnmi3MKufdiV1Edi7FGvN//////////////73vE/vuj9/vXpHpE/////gP9/OP65pLmLTGoQGsrgABA9wSCwizSWoPXXKnoZmKLOik/Z1+qNE67LSWXnQQqMEED5iTRWRMTVBk3SNUUaVJ2WiiipZg61rQ1IopLpLfZJJJSVTsp0kF1oopOk6N0ms62ZFFEyWeWtIyc4Roxo0WJovF4yZS0jIvJJOjRmzmIxoYVIqOcXlLRbSRrLpMmqKN6KKKLUkaT0UdVjHo96L1aqhziDGySX9er/WxRNWq/ZTqLtKoAoQkgQAfMG4JJxjIBCQAWSy9325beN6ocwcuvBEXnHEEoORUPaNs2BYQRA7KkZBoQUHAu//uQxBoAFKX9N3XEAAQIRep3NPACKCkCdpSqrlss49xhW8M6XsRmmXFEQtjDB3cLvUXMvB10+g92t4Gj6gYkKOc0kZiCIA0SQQMLJIqXsZRb0zEvZ4oJQmiJL7aujSLk19r2UXnpLS/i4jqvqnr2nqv4RLuYv7//rn73jjmo664quJkq5gmCd99rtbbXq7FIWQyIgUkOC+nhTwsAU5Dg4iHjLuDwIWhIMpKvCho6AzHE6hcyfAQVSaJfnRDSzN8MEvmSHkKbzRJ2aT8vlzTcAzjkPgvxYVKS5JnUXkiDLHoTws6fZ4iKNS6XR0JxTTcbiOUR9FKbG3t6ZxtDGVcTJFVuGWNgcWV8h+4kF7m2IW3kGOtsl38CItsqSMw3x6FIdeYu47FJeHuXHzf+SJFjMiMsaQ6B/ljHwvkFHMX0V0v0PTdRSYffN6Sy00oFRD3TM8fV4+L3wk21QM/U75XMLt4/gbgf/////////////////////e//////q7ZNfF/rxnCd82xnKBNVAFhHZlYiRAA7hMyAFauSuoGgFcteCIw6//uSxAwAVRX7Sd2kAAJuu+cStLAATtwzQROVS8XNExh7ihMsdc8PYy7MJD4pB/lNOo1prmpXvrYWbZmpb6ua/laX/aOVU0VFmtmZmuCmKOYQgbB8sHKTVLkgChCQLCzhyHJRIqOKFgbA2DoVD0VDk0VUAwsStetUtxdFHNcsLMULNPLMLCws16t/dar8XszMqyMBs6///8tf/Mr9tTX//KXJNzqg6B04mWDoJ2FsqKwKAdh23LhDz4wuGHQnIdl8RNZJJuSxQG8yem+D7yYSj9LwYDqM05dbrLmaF3pX9Kbn3RpMPt77RXq7d1LHTDLlk8r399s2tQiXH3XNtmWHIN2PMbRXqkVqMmqzTGMNK2XcJPRciWpsptXNJ+m2bdW9+6LvjOzfM7ofF39u3/PDmfN93/EV///2y/rhqxj0TxcHVTEoiWZnZVRVRLZI7TGGhIBdt+iZvQnFFTWHUHIoGhHKUATHnVOqrA7fZAdiyMkd812VBplkYWZ7ZMIBbORD2SIjMqQ4DoePGOWi+2ObuIrdyQHMYFo1Nx8+RxpNZGNMCP/7ksQwABf1i1v5l4AS/qwsfzTwAor1e7fxM5hazuFWSrzbzV1YrHC994ly1xoX9Pu9Jcq9/u7GznQ8ifWIWJKVxr58L4+M/fhv9v4+37/avV9d73q263zjdd/2vikuN/Nbf4c3lPExqO/////+D75wokEAAirDxEw7s7uzLJW40CASUkNcoSTt3FOCPa4WcSIUKKAicpMZEgo0AEQYyYMvwhWTcjSKFmLc7V5JgaQkowBwmSX8pAdp0DdExJCaEx/LuKTSEeyFKdDkVq0aKwx5nOdSqVyL0zNHpDcqwvDpDgsUamienSpmIlf+/i2f//++ZjeL6ysJ+1Uvr8Z//////5ytx1N64fUfG8nXUL5rXH/1v////GudTKbqpbUlDfK68Ol95rAHiWLoyLvsVoEosJSTFQApiJeHZWRDM3I5HIik5bDpwfhp4NFQW7xUxgeBJGIwAWDjAwRBOFggdCxUKZqDSsEBQApBvq8hQo02EiEeEiE0LeVyALgT1G6MRDS+mCQo8B3neYDHOpSUqpzUB3MZeD9SadinKoVKpUY5J6H/+5LENoAj4e89+beAAuMw6b8w8AA/X0MbWVYTguh3K84IqOjt8ZsV8iMQiV42vIMzfGPOdcIyJG3uCzotRGXl8mWLKRSqPM2M8YFuRDUkeasb36cT7A4xVcPlUsCPOdEwGZ4rVQV62xNz2Q/y5LbYli2qdELR0D4laleOljaEOQ9uXbCxjiS54PlWhMRlQENQo17ATDHOF+abi4HmqIG7PoLZNuFG36+vzV5XLZaBS/////z/v43nPk18wg6BPUJ2nypM+XaPABqqeXp3qEZn+11txSRUjUOxVlzDtSILtZKhORsCgnFcCOsrYA27wg3FQhUcuBODXNwV0qycnswL1FccKy3J5wQL0yy8xWF+/YdODCh7J3k6sesrXFXn7zN3zn93j+RsZFBrdYOfuNje8QZc3z39GXOt6zS8mb4ru2tQof+Ijx7CtmFHtSzzeN0jZrm//xrGPveX8D/GabY863bGZ95/3vF5bxYObZp/rO73hvt6kAi3if6Xf///6KlmaImmeYh3dmbSWSINJtxMfrjYum0MXKacIyU5GmvoMgoI//uSxBEAGZFhafmXgBrEwCbTtoAAgSQUWs6fO9D4MkpzqFjHAR1SOFnPEyGw5zVULMSw8KqxwYGxEVhRD6LuP9GK2RXRrQqbzV8oxCDxJeRw+z2RSbmxufb59vKPJGHO1BhmEFZBy9ewXsn///VR0QxcFaq0SS+0GjFjbbdWn7/86+f4RfA6DHL4sIsuarJWeajDpgKU5S45Uo9L9Ottt6pG+o1sJwm6IVDc6fpMha2zrhCHJkZemyn8UEuE/3vRF0WCAeOfExIChISBmW8eRaUkjc5r401+G7cZc8LDz3Hj6sP7B0yBKIAemCUTh9CFjTBd1s0aI2rGjlHsKkh6SYQUznnsNUfXRJs3apL1iy6o0D7FpKJIHlQ4tBQ2iRx7ajQeChgqDUwF4MhUUOJFcVOUYwh2UiYxpOkQ3DwHgI3EZLSRW1WUz+tNstPo9TEw+nV18RNG5qOvxRx19O9fUNMbf/E0Tk1Ot8XJURVWKs1SAlMKaAfHAwJMFAZYq1vIcZM5dIwluk3QwNCpfsHwiODgOssBI0TEkOKlODg5RKcHI//7ksQYgBP1lziVtAAMKL7q9zOAAo1xYtB8rUCBHC5Czal6CFjuh8KrW9c6zaE1EwqRoTzU/basw9BOHallm0UoDxiDZgPqgTkoLWTMTEiljoesUgXQflnpExxCyLXNzMzK28czEp1vzUVEJf1FrRIxvT1uJn+73Vkl9asZ/sE4I/3P6Sd/bvra7JZK2kiQUUgNd8K0dC1Vl1QCAayA8OBkwRAwtui+ZtpLPUu1LF1lYJU9b1pmw4heqNvKKljqu3mbFcpWaKjmohtwnqfe29c648vTPUwZutOBnDcWUuxE2FK8a4yiah5NYHEYfK2CQXCmmOEym5hjbwvRvNibbpiIA1K0xFA5TLeUMdlsppPw5u3n+o3Bym8dXe+CYSNICXvcprfKalNAM5nz9/lzPXCyqwTuu3lEFLmax5NpN1hzgxnve3eSjC1bt8zt8+/zvdfn7LkanlghrVFGFeFy41RPO1yp2rulq97lWtb7//////////////////////z/3lh//hvWXO87LPlupF5aAsKSCBz1RighQGXqJCbFIwqBWv3/+5LECgDV2gk6naWAAqoupvqwkAENlt4xRxOVyI4qTTU133R95geNpH02owVNzU+bnZt96swfa5rHsg5vPyo1F56oRPJTEObzTodut1zz9VTbilWdrEkqPGCRskTnG0AlPmFic4nkGVg5UJRsbXMox3UsprWtQPGBPebHt9S5vdNaanWw3ayW05zpY92dRmnJW+Pni56qYnbJrnfj/39xTjbhtf+xeuPnvvrc69srNAINCERAAJwPCInKWodQUdr0rcTOFYPy98AxHfGg25FEQCgwNIxWv4JwHVE2nkUSFB2U4wVV7LS/qVwUeUWa6bKNNptuCnSjUffphTKZQSq3zm9PV8YajOHaOMIEJEeTWaV5YpTaaJZVRcxiq7KZHWoGKROhi+5aCGHM2/JmD2J5ikjM8ykpUrOe2+kToM6EBAET73868KLc3nTI61Le+9g3faNnoVmWkZCp6ndXeId3d2ZmZtrY41GLFojcAQEQPEsCFp5hUBiIEmQIxCZhhxI0JSwFggsTbhE0RBuBTBay6gRhbnNgFOVqOOsaI+kLOo3h//uSxCOAHv2XYfmngBK0QWgTsLAA1nUS9Pqx+Qc3Ag4Zp4nIoSc0L44xD7eF2KMtjEh1aqlquyZaFytmWzQZjhL84GlGgvU6xK5yeRlZoyKzsZ/NbiiUopsUasOMsCI1P7RD/LHAXlSj4Mk7a2KNXLk/GNZ08pLaR/iIFerjgWIcRQF3WxN0eTQTY8UmvSwVaekNVHTdhOWViU0V/XUjbJVkJe5aQuF0cTiKXBhVb9/I5KvDExwi7G+62rVJM/////2fCTQGBNK5ATdMhCutWNlWq8AubLH9gOHcovjKXyLzrSuX0axJ9E2dbXlDV2I0xzd2k50L7jrWxeke5WWNWOXqtS5+qlzrqH02t0/y1vdOhJ7l4k+k5Edo2k08VA6HU5xKG4PRNoB6BCBKCKO06empRNTrNzW0o5xUGI6R3HnOv/tFY839runOtscJGx53Hxbeqnn9zv3fFkk79f8/7Wxd9Rcbapv3Nbpe2UXNhVuidpMCxMpEBArcYsAYAkM2FvW7KUtSp4EfyCodyjzhvKDQRxDkJRgfnGiNoHptuWaLC//7ksQXgBNVeTl1lAAMC0Wp9zTwApQsJjnqyU2l3NZZfGpSrci5UHzQ5ykJ6ddOq1r3tOuXl6G6IKSsDRgoqKIC2UI9DZs4SF5ByZTS9XaL3rH2owANVzEu6VXCjKmOCYeu6mpGJbMdchGY0jUZ27v1/Pdb/r7/KUe95c66P8M4pIvtJZZbJZLJFIWw0GydJOUNTJ8w4OYQFAwNfGsCqCmBNGFDjzVF97HNZQlqnaiEWA6m8KUbQD7Nh4EqGIXcyDaNM5E+lWYmJYx1C7BBg0Hp/xlUyQGEN4T8Z6Ht6NWCosu1YsnOwMsJRta88b0dIW850+zq+HDtBet9njfJGYny3HUDJVD0L3eq6Up1OcXUOMxx4zS4KSjG8YGQhbnEBVixucdmireOxxNQsKxSRJ8dXq+N8sxBC8EvVd48eMo6SUfRfWK9cMTW1F2zxKU3D+WHNPq2GRqOhwfv9qBk0xnOq4m/////////////////////////////SmqUpff1j6zdkooUn5qIVVlqBABFCYo8DUIPDO0xlQcZO6NSnPJRqiH/+5LEDwATsatT/PQAApcrpxK28ABiIPmUokm5x1kvImJFhUweJ1NCo4pweE5Q9ZOiV+GFlpV2ZmVVX//19v4aItZX1VVrJFhYGwNgbALA2BcdWQHQNgbB8HQsohCMzNqrMwsLCxzXDMLCwNg+ADHaoLA2FrVFgW1VfVVgprVW9SRVa//qGKVVr/lvaTf//WCtpUNBoClxggHFJNALCpMIF9HfksNQBHnulb9ug12dkvYjXPFyrrXcNUc5IThWSHpk3fTqfG480WLBs+ct/GsY8CTVaQ9/d8/5xnO6338+24+cU+d7+4GKbvG1X+PJrG9R3z5/T2XECNuLqBEtG3fFt5gW967zr43bHwvk1mYYnhRtxaWkhaeRrfFtz8+Kg+SZeLkBE4Lv4mQVM9UNj1VrCi5MAqCrTpGDQyoAVSJx1opuagQABA7IKFgk7oDU8dIaEwYmGYOCqscxbCcDtojK9VgKoE6rjqYwc8yz2LrqZM6rSWaPReooFir2ujD0Okp1jPMprVgeIvJD0KooPuP+/FmMyp33bqTcRnYfi1vkguz0//uSxDOAIe4rN5m8AAtCrW6/NvICR5hK68/MT/K81eyu6u0WWfyqUT/bPPsR+fuxGvbd6xejjs38Y7FdxrN+aaHplg7H45JWXwxhUt/qktZVKON01NrUtufNYYSSWUL4ORRW55l8MOpYk0ZjMPRuxQYyu/R87yzl9uZqds97jzPnzOqSau91a/d3ti3Y1+d78P7lhzlaznlyxh3f/////+7P4fv9a3zDWON67+v/////95497rmsea5f/VjlCu9ZkRLzMTLu//1stbbQkZwQjJjRAiTg6EY+ZeFmfCRkAE45iJEYuComCxG4Tc4ymsBRUp1qMthwC6jjFkThWuztMYS6EBwAKALSCaakVx7yxYpzA2BaAEdgVzFqyIVi+wzxFgDOEPQsTMMOWOnWG28Vtn+NAJQhCbJw0ZhOdqxFdXEa33kdZyD0A10QDcAl0shGexMLLXMXX/xv/4JONxZuNwYhpi5uQxI29WzWvzXD7/////nAOhnuThY2pDorWGozgmVS5Rr6V7qoDCJf/+gBZqEgGS+dTSsCnLXqaFxKy59JJ//7ksQKANQlrTidlAACeitm+rKQAHTdRrFeSz7ECIHQdwMYWD4OTRSMGpoclCxI6Q/cw5ShGsew+xAfJZCT2oVMg87gopZhn0uJrqRiub8L/vRc1KIIgvfljR5OKFHGHkPINWKY7ioXS5V3+/qKkQQWDAErsXEwhCpKpYe5R0KlrKzt3ax/M8cy18TdfWjd60LB8PCp2AuLYseDrZIKsCB2tQBCGQGJAfs5oJo/jzwQC4EDOIv+Uyd4XqmsX6dx5aPlESNiLDSFuGol3KFQvpZyqjOSRagizLo5NZ55kPfexsO5S/ik6u89zg3CUdtf+W7/TEUCdL02Roz6ToJsG2kK5ExtPZbQ5tpO2eZJ01GmEHmslsESaqRK+CShAzGfcxKFxhFvQCHAwDui+xjgOGShgEjri4foFd1g+jIi1k0XVXHv9/trZZNJGiSSSQiSMs+Zvxr/DSOBQYKWaKiG5A4kYMIPBBIajYXvQMEAgIgiAHgfohQURdRamgviiPg3S/k9JYe5ej6YC6BoFGW8qh0HHUmhNSanuJGM5jFvZyxnweD/+5LEMIAiQiNVuaeAGm8759OygAE7z/Y4p6LD1SMZ6CGIaZJfmG0NurEpd/t/Hf5O02xbD2ISU/YTpptmOWJrqybNNXRKcOULg9U4dR+o6zEaSQVyubdGjh/pxv38LRx3BXg3C/gzSLNBBEiLgXRD4UODKrVDLFcmxm6vZ7Q4/f+mK7+S1NOAhZ+oWtqdNzMD12/plcqllaoylvNqFaWsH//X///+Nen/////puHmufnGoseJAb7x67////9fC3//7efHZgUDWRVIFfbkKCsEUWuvA+bO6row3Wm3YcyGKE8SMFBpln36KpZwqDVxcOVUobnVRk71daMKutLLKuvd9rrHdwbysf10pNTTHZKjmayhg02VxpktqIxxzMPDoaOXFgbXtLPw1z3+aHICIEBKCsPVWx0qupsqMuL47VSaiVlVn1vhtomLSGj/5U0Wv//+O9a159ykEqC5bgtR3QX9hWkBVIkACAJZg3FKxNcgR8GDv/GXSmZ+W6eKHIgMhFUqTNUGVPatJNoSNCeYLMnn6ndyVMNFOxLFWVm0rpXEk7ff//uSxCAAFdX7NpWEgAQlxer/NPACZdSubf/hLdgw3JVdXZ/wnDYzMEi7UGabP0d9pmW1FCE63Xmmxik7bYmnDSBKKO14e9eoQuEpkiYpEzqPq0rDcyO1WyaQXc4Mf9P3n3Nqr2fus9QzP63b8fu/fVb/5y2OVdKNzQ5Lxn6vwj87M6pSGcRDKrMysiqmssdRZDIiJ9UakDyjFwGtJEwU0AIy5czxwZbmpPgQo3JWNIJfy0X6Bam6fh6BVhom4uDTUQ9JzrRfm4XquQ1zTA/3JyVxzF3MAKChJbF2TNkE0UZe4kAg7IfBO72Od23wp4wjhcEup1cpRazIRbRAjMzpWtM0dnvdQmn4zccZwkpTCnmrCfucGBAmnpRXv48RvZ9M6gXT1nwwm97aq/+5/h45KyO6vtC15CN4Lkf7yDaFMzIlOozTPPWBB1EpjWd2wqDHTjJAViwq7RHD0j0S5vPYrLHmVqXVrGyO1cqf///////////////////v+nv/////4+X9vj4zTO8QpYEktgJqZXRCFUAAOYk8Waqwo4y1bTT7Lf/7ksQKgFM530fdhYAKqrwm0rSwAXIJjViYdmRQqnMEDI/M2irMOfB9h01UhI9zMm0LuadrPs72qmrWT/7pbP7v/uJ21ue521rW/xdaJ1xtUVBsuiamriUPxs69jpVJpJJrYlrruq4d9TTosA4dzTU1Oshzvv3Odu7v793uuWtn7+pmv90ft2tp7P////v//lqP9v/FgYmOZBQKkGAAPhzYBhGAZ/EXH3GZ53YFjrAqWJTUXlhKQRu2nVjpawvT5LkyKseXNki8+1rTI4bGyEG1uOlDrcmVF8oIWxebfcsPsmW3EXbnp8XClVBzfBvnEU5RHk4oskw0mps0JTmVxKFS2ql9VW6YYc3p2nJ4igZYTTqD7cyF2y+6rcvfVc3ue2djbdWcpvL+pmJXqLdUsQtv1f8XfTqme691KHaW9bwRfQ0fZMolaWOS1yVuSJxotBEJJdMLWEbOejNnNYw5zW22SoLTM/dByPk7NBYi8GQQI8G6YpUuojNDCHOK4giHKB6YjohoucriwHzpQFjDLayUIwihATQio6ECwQ8+T4W5GkX/+5LELoAgyi9NuYiAEo21qj+wgACgwgWyig6LlY3Jo0NDEY8PkBtgCEhhMgiZcPJFxIzY+zE+cJwoEkM+MmDYgiBaKhWL5PFwpGpqouqSTZFRw8MuQciYxggw+M4HyCz0lmJ5FlmJmXDYlnMDRbudTL6w0AOID3DQ8Vw6AN8MBUiCuydJl0aKtNM+i6Sz54/ajcN7C0oPALGMYJ5DGY55aDLYNzAxIWRcYsz/////////ZnQJ8vuqgkumnPF9yStm5R0NRsAAAeg3jaRdtIPhblQPIoizqOSmF2rVstBc4cSptOo7WRk5Jya7qK32tcSsWtYqq2tCxa6/ENbMzMqqKiqrXqoqKiq8KKqTRR3JTNKioKQag1Zha5FRUGoAoAwAZhYeKg1BqDUOhYGxxINQaiociwszcwAiAqLHMLMzXFSq1DfDMzcX6kh6bW1tfK1qrMzcqtesMd/DjvET/xKCoK0BUNMAHIgNRCoJQE9s87EtsSR+YcwvRCUO8+Pb555Kw1JaWBaPWWsDT19mDWLHn1WPnwYOL6xajW9rT2tTUm6O//uSxCAAFkndNpWXgAQCxOf/M0ABq69os2K/P1eF93+5/4d653LFo0TXrCxFg605ZlrWLjbbnwoVpcvoNPmj6PqsXH1A39/cfVMqYK5mnpjFvBf/X+85+b4vvXpjGcWtqms6pmfcHX1m/3rN/n7xC8J9bXz/7///e6/eda+s6hJNYNFpxjR7QAJmJdodJRTQrXI2kkCQSAEC9wMDY+fSWARGBjS2z2AEkoTGSxESv5chVIXMAukDZBN4kw0hBgCAQeANSDoiAuHwJC4R1qFxFEVY4iDkWF+PBoRAxEBBrENJEtkGI4oDXHoWYeYdbkBKJBVuQcgw+DUnTpkMkmbjvJQyJ4xLxeNy0tMyl8+YGiRQIIYEAJwvk0iThdcmzMuGqB4vni0yZSFkE6T5aI0d4sZkaMYZ80LqZFZrQPG5maFlMsl9ZJkwYGhmWh4HWMmIBlhFndSk0kEjR0kjJJqCSKK0j7HnRciBBDErpuggibuZ3spNnX/6r/9qqtX62b/6lab1M67TR+ZGaruZmZp6qIj/3+Sthty0vLIC8D5B1LenJf/7ksQNABldb3n5l5ASczwnE7aAAWc5AhLbqFTHSLnoTEu2Dw0vsIAA3kHPYIkxT0DUF4JUnw5hNjfSYjBdwBIcxzHghCKydKmORdCwNYkRDYTMdTmmI7XXSOViw2l7VpJ2aItJNJS7fQ299PHW14sDMoC/1zXGasPx9/9fT7Azk4YDMVBLP8V9sYff///8tgjg8HMlB4DjThKEKZoPhQVa9zXfr////T9EsbCuEgPQxsh7pct7TRziQYLjC+H0JXPMAqvqMAOWFgg9IHMYHE+SgAdCq5D2NJf93WowZi9TsT8MpiGQJhdTWHtBwuME5OIkiZRRhNTe0lHiqH/YgxIqKy/Vso+Vmci77W+Fb1a965bsb2t7wekI7FPDjhsjs2B8jRa0ijlOini7hMppkqA6A0PcqKsmkpudrtEhtGldqgmJva5lRa6SIpojqr2ZVZrj+ua+p45n8uehX5j3FzvNJqUDFlIACcqIAdEQeFWRtPlT8Tbk0kAS+gelpsgpXFh58h6ZkBYP1MUYLmh6PkTEDxVVJKz9aIUl+2F0FEkggqX/+5LEH4AUYds0lbQADD5EaX808AEOuTVKu1r2Ot5MGzMzVn6wMKKKOSk1Ea7gwQE1HEsHI/IUYzG2Nky5PRRhJAsKU1EG72gCwdD0uqerZvOaEvtrtGudlp4t6oniYvWuNbdr77jlJqK+6+PqOF/QlnCdhAAOP+CnMD6qeGdpZWVmzbJAAAABAO0Gh0WczxtDVMYMQaxEWQCgQuaNCo8nS9zIWuusciFHehASs71YZp5MCEM0y4QMF06doSUa4RBrp1uPXb9gRJ1w2FOMRIXrC1Weq+ErHB/HXDS5IA1TmvCjtmIOrv46sVk1HqNYsuic6tuuurqbiP0PVaGIZETROi1LeQ1LiHElLfjLLBgytrqC6T7OOCasqfVYuCgA1wlAt4LkegfghMY4RunSdL1rX1CxYqzZrEcIESGr51BE97+JywnWZT9Xk4P+ZQvEo5VYa4SKtqw6ti09o2vXfp///6Z3h5reNf///+A+gOEXF821pwZFwdbI1VT/////rp7TH/3bEGwTQMUCAtsEBt5zFjRip3keZ4p+lrSB+5FD0Bw1//uSxAyA1lH/Np2VgAqhO+aStJABANpBSFSQTTZRM40xRWK1DI3qzI1QKXHlc2ZEy0myz13dnkq1EGsWTk6i40uXdS5NracxsRxLaby23cOu+LpEkvaifVJZKs3OEo8VGA7i48bs6UMzY+48k6GulrUR2gZHaCM6o02S1jVkZQunwePw7rfboXltNabOpV1xdNj72Ruvs1q/i6/76c5/ff7yCGpKOuLqTlfZtCbNoDwIhAHPVHFNrtFh5cdhzAGv5vvQPO/sYhm5TQ+IxSq5V5ojsWUWROeSk7oFaai0XT70q2LsnOkpXj9i7rtbJDfZgnHy3aa/+b/W/+6tOtqdPi/G5sJQUtUuqlmikTm9Xl2SqNy5ecoLNoHGmGLh1HS/YaTFpt1OMFVEEcThsY3kIs3/O/KNX17+uqp/1vhme8/y57m3/lf/f/795n33lyRT29xtl3J98SIpl2ZVVkRVU5HWozGGTGQGvYsWWl5gAPmjMAGCZ1wZB7GhaK9iIYsAUCVsXoLCXU6joEfMZsTyvoStGAazG+ck8cR4C6mK2FvcVf/7ksQlgB9dl1X5p4ASrzwne7aAAMpVt2+fztppljclWTzAdSvRUaEhhkMKPZlQtslBxk7c08X4hSeT1aTYVEBgOMJAPBPgaA/GuzcqoaeNJbi0zaWWBHnBuCdhBzoJ+LGT0TNHsWW6K+y9YTdzbGHmoElHN+jGBUCZrdCCFwZBbBMEWvuKHFiP1ihoarl9mw4z4iY/3NvzQwQB1D8gl8LBkWCCo0ZH9Z1Y1R3ySaT9hR4sHSlbm//5/o1HPUI2WqBYRFgKAJCGAEAAAAB4AcJEywqfTctMgd2PTchdKrFaXm5CAUk40SqS5B5QyBKPkOSB9Co4WUTjJUbiQ5qgjXw6D6mgVJYPhYWkpjZUVHLG2xB09DR02pJpKmrc1mmyiKMH9GscLUW1uNNEEnGlCUGpoeqaTd5KNMy6xaDADA2EIWuZowoWmzhaCmKop07Og2Wm6VG2i4uq+Zj4rlb4KJr//5X+R1/822DwjM8YM8s8YgHGyAAc+FxmQSDgOCAwq1y0615uswOioIKdbOMZQrJCHHh0LiqRYoEpCHmKaJhYeU7/+5LEGIATWd02lcQABAhFqT808ADkyL9Dr7UbQw+XlqgmklykVN+rX9aKd+lS6mlZbi7oehlTV1Y2DzbGjxVGHDjxriwN3hquomYQUSqyoqix9msORXgmoWLHDJpeZsYPPn6p1p/af5rp61W5fiYri4//05r9J+f9ShC7gr50ACqpnaGdVZXba/LM2CIaEF4XyHyM4A3EhGBpgQBhBQgBK0FANWF/0i1ywU5KhDpLEcZpRTubF0r9KYmSkUqRT2dIaXAw0ShI5w5xMFElI6GuLaiGCdci3scIn5lKRUxU7VVo9acIj9bQwsRCIItCHxsQW6DRuvPR5hkmfK4nEFtSAxFbqlm9u0udTwouWtgtVmjn+oyWMJlqU5gTma7Z67u3QZeztkXN94rdzeAcgCAeDLtkEzKIBEDmAcKtWOw1xJHpfV7a7JEmtHj5gQP6/SEm1PEeNr4kA4HqoiPzIg////////////////////////////7xmO4X3imqPIlnmn8eBImGY0MeQAA5CsSGiRBKBMBXT/Rh0XAi9hrkel9PnX1D//uSxBCAVT2rR92kAAKitiaStLABsQidlaVXFYQatXajBzPKSOOdo9n1X2WzjlgWFhYPhVf/jlVVeGj1/hhZVUk1VUkWDoWFhY5rVijxUVVBYFQKQAowosGoem1ff8ryHINQag1D0QgbhyGRUVD02Ga4YoWFrJUkoOgbA2D4WFhYWXYoWFjmv2vZmZYZmi/61KD4GgqjqfFB9lXim5AOxRQAA54OQqVlUCAS6dSRrydeN9Hmi0mbg5UjjiJoJjzECoE42MyaZKsJcnjo7UGnS0uLjGEUzhCaudq0nXD4liEPYmw3dcvhrzzmxUnN8Q7mKnhCKuUJk35iqPpOdEOYePd65tEF5JWdLnI226qrbxCx5W0gIkQTuVU12L02ThsaQ1qzGpWetkRbHcz/s/hnc3brYp87vqF98q2Kt+79/GinNvc0S3+6AAmZZ2RVhlVVkWq1UgTDgAxB5zZh0zg1soWtYmNN1DjxigYCgF6liJVL3LAWUkaJ0QZcptmLgDfH2c5eStG+bSlXQt52HWhpN0MYENIUckJ4qU9Kk1SnXDaHKP/7ksQtgB9WJ0P5p4ALZTsqfzTwAFSzRH6pTKcVyrtAXCNnfueHBUuRO03EaWGsVbxEeytEG7lRQRUecGFReRXNmoUFs3GiYizYou6xmDSxLeOuDg1GgxaZhPWSFu8TDLiDSeFnYNB8XBkkVB4j1o9kYW2BuFGjapbNa1pjECFaJDkxWJifO3yPOOmtR6OG6MkO9///n////7/+f/////95////+///////91judPun+bz0bHmQzNxOVNxMqy3ZOIMAAAAEa55itLCw6HTNGXC7zbvCni6zxN0bxIVE8BzGGQ8m6FjeLcPSdxels9kQNtRsDKzHK7VTKlaTN7ozRdFOW1phqFAMErjLNRXP9rtDIqFVw9mxWD3149WGKzqAtpYnD4/8HWP6YxdXZy9w7OoyAv/a3zWDRS///5rwZISQoz1TydMFDCXluJavT2zX/R01xumf/+5U6eVyfun2yVrant5nN9F+YL2uvmuP85////////3pTvpI7yl6V3Ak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96yvM48eWPmLl6qLGlOzKNmz5Taaquo54rn/757//m+K4nWIMzUx2++TwFL0FQAHdndneGd2ZdrGIQgGA0DlYFpidByA5GEGohQOsWDgIryjAoCL+tcd6BFU03A6juVhMgVIg6HmAjRIxKDiDvC4JGasc6kPL+KscR4nkWzrKGq6RDEkLMCYBaMaMF2BBHkPgZWF2tv3GkTJdCcP9JlXHUX1yVUfUlM+eqjfxxwLL9iq3uLChqdg7mjX3Jnmmaa2ixXyTg3FadaHKIdwEiAGQjgR0NSgWSCpHK2lexx3CoSBOWgk7McFOBDFLJWdZwwB9CeigBzJN0BeLud3mvmklL/Fdb+VHFXDw0yFoW2JxkmU6reSlSJ0p1IT1gclMm3VYBvH69/////////3////53mt7/1/8+Gr3ND2ff////g2OWNLFcYtp90s2rJhMjTaAEtslskqbvvXWB/OtjumO5iiLg79Jv/7ksQLABkNv0eZxgADES9rtzTwAmvgnrEFY11NIh54WpJ+yqWAVknBUJITCKAOSzA+V1VFi5LEZdCcIZ0hiHuvCMrWsmIlURHaH2wlVipeOMQpN5gROlevt5C3j+2XRzTPm3a7Y/rS+PJWkE8Qrmk/NNrdCu3z9Ir230KN5tyNm4SwnO7S1up5tlfmevvSaacmIlG5AHGvOqMahtnVKfRVhgbvmLqT9lMbaFV+Vzs7zu/679rlpm29heXWVZ9daLyxwj6f40TECy62t2PSaPR2OwVisFJ+8BQDp1eLKUDNAkHhisStyKBihRFqB0iH2jCaF6BUivQrgWBQoUEJAkQ4MZ5fxbMJsGGY41BnwYNII4zkEuq1gNUQUkQ+i75+f2VFoUyM5nD4UBXHAXEnWMfH7IlIcRwY9IknpuFvV6APv//Py5Q46Po7xMqDqOVTF+RZyMibTn////RjYrIjmvRJYycuyvoLC1McNwcnz3/////naq3Px4Wlrbyl4CslhPocCkeJFfQXsjfeJTdE1HCyDeEOJcxkpFuE2HEtkpE1MlH/+5LECwPUxSzSHPYACAAANIAAAARD1IATBU+IIHR1QhCJp6t7F3srUokk1wrCUfJRJjOT2h0ZPacrlz37XsegMj65yYutGXNPaytdxdWtZy37XVq2i5c8yt9l3rLrbW1vnazlsXPeytri7rW+ta5avTMzO9q13rLiosFyCooU//aCkoLCRHApIJ//+KaFNiwXIKinf/GgrEVCRHApIJ//1FFBRUWqTEFNRTQuMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq";
var FGNAudio = (function(exports, react, jsxRuntime) {
  "use strict";
  const MAX_CONCURRENT_SOURCES = 16;
  class AudioSources {
    muted = true;
    entries = /* @__PURE__ */ new Set();
    get activeCount() {
      return this.entries.size;
    }
    track(source, onCleanup) {
      if (this.muted) {
        if (onCleanup) {
          try {
            onCleanup();
          } catch {
          }
        }
        return false;
      }
      if (this.entries.size >= MAX_CONCURRENT_SOURCES) {
        const oldest = this.entries.values().next().value;
        if (oldest) this.release(oldest, true);
      }
      let cleaned = false;
      const entry = {
        source,
        cleanup: () => {
          if (cleaned) return;
          cleaned = true;
          this.entries.delete(entry);
          try {
            source.disconnect();
          } catch {
          }
          if (onCleanup) {
            try {
              onCleanup();
            } catch {
            }
          }
        }
      };
      this.entries.add(entry);
      source.addEventListener("ended", entry.cleanup, { once: true });
      return true;
    }
    setMuted(muted) {
      this.muted = muted;
      if (!muted) return;
      for (const entry of Array.from(this.entries)) {
        this.release(entry, true);
      }
      this.entries.clear();
    }
    release(entry, stop) {
      if (stop) {
        try {
          entry.source.stop();
        } catch {
        }
      }
      entry.cleanup();
    }
  }
  let ctx = null;
  let output = null;
  const sources = new AudioSources();
  let muteGeneration = 0;
  function setAudioMuted(muted) {
    if (muted) muteGeneration++;
    sources.setMuted(muted);
  }
  function normalizeBaseUrl(baseUrl) {
    const trimmed = baseUrl.trim();
    if (!trimmed) return "/";
    return trimmed.endsWith("/") ? trimmed : `${trimmed}/`;
  }
  let audioBaseUrl = normalizeBaseUrl("https://playfgn.com/");
  const audioUrl = (file) => `${audioBaseUrl}audio/${file}`;
  const effectFiles = {
    buzzer: "showdown-buzzer.mp3",
    wrongAnswer: "showdown-wrong-answer.mp3",
    correctAnswer: "showdown-correct-answer.mp3"
  };
  const showdownEffectFiles = {
    buzzer: "showdown-effects/buzz-in.mp3",
    wrongAnswer: "showdown-effects/wrong-answer.mp3",
    correctAnswer: "showdown-effects/correct-answer.mp3"
  };
  const correctAnswerRevealFile = "correct-answer-reveal.mp3";
  const triviaBuzzerFile = "trivia-buzzer.mp3";
  const triviaCorrectAnswerRevealFile = "trivia-correct-answer-reveal.mp3";
  const triviaWrongAnswerFile = "trivia-wrong-answer.mp3";
  const triviaDailyDoubleFile = "trivia-daily-double.mp3";
  const effectBuffers = /* @__PURE__ */ new Map();
  const effectLoads = /* @__PURE__ */ new Map();
  const showdownEffectBuffers = /* @__PURE__ */ new Map();
  const showdownEffectLoads = /* @__PURE__ */ new Map();
  let correctAnswerRevealBuffer = null;
  let correctAnswerRevealLoad = null;
  let triviaBuzzerBuffer = null;
  let triviaBuzzerLoad = null;
  let triviaCorrectAnswerRevealBuffer = null;
  let triviaCorrectAnswerRevealLoad = null;
  let triviaWrongAnswerBuffer = null;
  let triviaWrongAnswerLoad = null;
  let triviaDailyDoubleBuffer = null;
  let triviaDailyDoubleLoad = null;
  function ac() {
    if (typeof window === "undefined") return null;
    if (!ctx || ctx.state === "closed") {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try {
        ctx = new C({ latencyHint: "playback" });
      } catch {
        try {
          ctx = new C();
        } catch {
          return null;
        }
      }
      output = ctx.createGain();
      output.gain.value = 0.65;
      output.connect(ctx.destination);
    }
    return ctx;
  }
  const wheelSpinBuffers = /* @__PURE__ */ new Map();
  const WHEEL_SPIN_GAIN = 0.55;
  function loadWheelSpinBuffer(url, context) {
    const existing = wheelSpinBuffers.get(url);
    if (existing) return existing;
    const load = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`Wheel spin sound HTTP ${response.status}`);
      return response.arrayBuffer();
    }).then((bytes) => context.decodeAudioData(bytes)).catch((error) => {
      wheelSpinBuffers.delete(url);
      console.warn("Wheel spin sound unavailable", error);
      return null;
    });
    wheelSpinBuffers.set(url, load);
    return load;
  }
  function createWheelSpinSoundController(url) {
    let source = null;
    let gain = null;
    let generation = 0;
    let loading = false;
    let slowingDuration = null;
    let slowDownApplied = false;
    const applySlowDown = (durationSeconds) => {
      if (!source || !gain || slowDownApplied) return;
      slowDownApplied = true;
      const now = source.context.currentTime;
      const duration = Math.max(0.05, durationSeconds);
      const end = now + duration;
      source.playbackRate.cancelScheduledValues(now);
      source.playbackRate.setValueAtTime(source.playbackRate.value, now);
      source.playbackRate.exponentialRampToValueAtTime(0.35, end);
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      const fadeStart = Math.max(now, end - 0.06);
      gain.gain.setValueAtTime(WHEEL_SPIN_GAIN, fadeStart);
      gain.gain.linearRampToValueAtTime(0, end);
      try {
        source.stop(end + 0.03);
      } catch {
      }
    };
    return {
      start() {
        if (source || loading || sources.muted) return;
        const context = ac();
        if (!context) return;
        const request = ++generation;
        loading = true;
        void loadWheelSpinBuffer(url, context).then((buffer) => {
          if (!buffer || request !== generation || sources.muted || context.state === "closed") return;
          const nextSource = context.createBufferSource();
          const nextGain = context.createGain();
          nextSource.buffer = buffer;
          nextSource.loop = true;
          nextSource.playbackRate.setValueAtTime(1.15, context.currentTime);
          nextGain.gain.setValueAtTime(0, context.currentTime);
          nextGain.gain.linearRampToValueAtTime(WHEEL_SPIN_GAIN, context.currentTime + 0.08);
          nextSource.connect(nextGain).connect(output ?? context.destination);
          const tracked = sources.track(nextSource, () => {
            nextGain.disconnect();
            if (source === nextSource) {
              source = null;
              gain = null;
              slowingDuration = null;
              slowDownApplied = false;
            }
          });
          if (!tracked) return;
          source = nextSource;
          gain = nextGain;
          nextSource.start(context.currentTime);
          if (slowingDuration !== null) applySlowDown(slowingDuration);
        }).finally(() => {
          if (request === generation) loading = false;
        });
      },
      slowDown(durationSeconds = 3.8) {
        if (slowingDuration !== null) return;
        slowingDuration = durationSeconds;
        applySlowDown(durationSeconds);
      },
      stop() {
        generation++;
        loading = false;
        slowingDuration = null;
        slowDownApplied = false;
        const activeSource = source;
        const activeGain = gain;
        source = null;
        gain = null;
        if (!activeSource || !activeGain) return;
        const now = activeSource.context.currentTime;
        const end = now + 0.08;
        activeGain.gain.cancelScheduledValues(now);
        activeGain.gain.setValueAtTime(activeGain.gain.value, now);
        activeGain.gain.linearRampToValueAtTime(0, end);
        try {
          activeSource.stop(end + 0.03);
        } catch {
        }
      }
    };
  }
  async function unlockAudio({ confirmationTone = true } = {}) {
    const generation = muteGeneration;
    const c = ac();
    if (!c) return false;
    if (c.state === "suspended") {
      await Promise.race([
        c.resume().catch(() => void 0),
        new Promise((resolve) => window.setTimeout(resolve, 250))
      ]);
    }
    if (generation !== muteGeneration || c.state !== "running") return false;
    setAudioMuted(false);
    if (confirmationTone) tone(660, 0, 0.08, "sine", 0.08);
    void Promise.all([
      ...Object.keys(effectFiles).map(loadEffect),
      ...Object.keys(showdownEffectFiles).map(loadShowdownEffect),
      loadCorrectAnswerRevealEffect(),
      loadTriviaBuzzerEffect(),
      loadTriviaCorrectAnswerRevealEffect(),
      loadTriviaWrongAnswerEffect(),
      loadTriviaDailyDoubleEffect()
    ]);
    return c.state === "running";
  }
  function audioReady() {
    return !!ctx && ctx.state === "running" && !sources.muted;
  }
  function loadEffect(name) {
    return loadEffectFrom(name, effectFiles, effectBuffers, effectLoads);
  }
  function loadShowdownEffect(name) {
    return loadEffectFrom(name, showdownEffectFiles, showdownEffectBuffers, showdownEffectLoads);
  }
  function loadCorrectAnswerRevealEffect() {
    if (correctAnswerRevealLoad) return correctAnswerRevealLoad;
    const c = ac();
    if (!c) return Promise.resolve();
    correctAnswerRevealLoad = fetch(audioUrl(correctAnswerRevealFile)).then((response) => {
      if (!response.ok) throw new Error("Unable to load correct-answer reveal sound");
      return response.arrayBuffer();
    }).then((data) => c.decodeAudioData(data)).then((buffer) => {
      correctAnswerRevealBuffer = buffer;
    }).catch(() => {
      correctAnswerRevealLoad = null;
    });
    return correctAnswerRevealLoad;
  }
  function loadTriviaCorrectAnswerRevealEffect() {
    if (triviaCorrectAnswerRevealLoad) return triviaCorrectAnswerRevealLoad;
    const c = ac();
    if (!c) return Promise.resolve();
    triviaCorrectAnswerRevealLoad = fetch(audioUrl(triviaCorrectAnswerRevealFile)).then((response) => {
      if (!response.ok) throw new Error("Unable to load Trivia Challenge correct-answer reveal sound");
      return response.arrayBuffer();
    }).then((data) => c.decodeAudioData(data)).then((buffer) => {
      triviaCorrectAnswerRevealBuffer = buffer;
    }).catch(() => {
      triviaCorrectAnswerRevealLoad = null;
    });
    return triviaCorrectAnswerRevealLoad;
  }
  function loadTriviaBuzzerEffect() {
    if (triviaBuzzerLoad) return triviaBuzzerLoad;
    const c = ac();
    if (!c) return Promise.resolve();
    triviaBuzzerLoad = fetch(audioUrl(triviaBuzzerFile)).then((response) => {
      if (!response.ok) throw new Error("Unable to load Trivia Challenge buzzer sound");
      return response.arrayBuffer();
    }).then((data) => c.decodeAudioData(data)).then((buffer) => {
      triviaBuzzerBuffer = buffer;
    }).catch(() => {
      triviaBuzzerLoad = null;
    });
    return triviaBuzzerLoad;
  }
  function loadTriviaWrongAnswerEffect() {
    if (triviaWrongAnswerLoad) return triviaWrongAnswerLoad;
    const c = ac();
    if (!c) return Promise.resolve();
    triviaWrongAnswerLoad = fetch(audioUrl(triviaWrongAnswerFile)).then((response) => {
      if (!response.ok) throw new Error("Unable to load Trivia Challenge wrong-answer sound");
      return response.arrayBuffer();
    }).then((data) => c.decodeAudioData(data)).then((buffer) => {
      triviaWrongAnswerBuffer = buffer;
    }).catch(() => {
      triviaWrongAnswerLoad = null;
    });
    return triviaWrongAnswerLoad;
  }
  function loadTriviaDailyDoubleEffect() {
    if (triviaDailyDoubleLoad) return triviaDailyDoubleLoad;
    const c = ac();
    if (!c) return Promise.resolve();
    triviaDailyDoubleLoad = fetch(audioUrl(triviaDailyDoubleFile)).then((response) => {
      if (!response.ok) throw new Error("Unable to load Trivia Challenge Daily Double sound");
      return response.arrayBuffer();
    }).then((data) => c.decodeAudioData(data)).then((buffer) => {
      triviaDailyDoubleBuffer = buffer;
    }).catch(() => {
      triviaDailyDoubleLoad = null;
    });
    return triviaDailyDoubleLoad;
  }
  function loadEffectFrom(name, files, buffers, loads) {
    const existing = loads.get(name);
    if (existing) return existing;
    const c = ac();
    if (!c) return Promise.resolve();
    const load = fetch(audioUrl(files[name])).then((response) => {
      if (!response.ok) throw new Error(`Unable to load ${name} sound`);
      return response.arrayBuffer();
    }).then((data) => c.decodeAudioData(data)).then((buffer) => {
      buffers.set(name, buffer);
    }).catch(() => {
      loads.delete(name);
    });
    loads.set(name, load);
    return load;
  }
  function playEffect(name) {
    return playBuffer(name, effectBuffers);
  }
  function playShowdownEffect(name) {
    return playBuffer(name, showdownEffectBuffers);
  }
  function playCorrectAnswerRevealEffect() {
    return playAudioBuffer(correctAnswerRevealBuffer ?? void 0);
  }
  function playTriviaCorrectAnswerRevealEffect() {
    return playAudioBuffer(triviaCorrectAnswerRevealBuffer ?? void 0);
  }
  function playTriviaBuzzerEffect() {
    return playAudioBuffer(triviaBuzzerBuffer ?? void 0);
  }
  function playTriviaWrongAnswerEffect() {
    return playAudioBuffer(triviaWrongAnswerBuffer ?? void 0);
  }
  function playTriviaDailyDoubleEffect() {
    return playAudioBuffer(triviaDailyDoubleBuffer ?? void 0);
  }
  function playBuffer(name, buffers) {
    return playAudioBuffer(buffers.get(name));
  }
  function playAudioBuffer(buffer) {
    const c = ctx;
    if (!c || c.state !== "running" || sources.muted || !buffer) return false;
    const source = c.createBufferSource();
    source.buffer = buffer;
    source.connect(output ?? c.destination);
    sources.track(source);
    source.start();
    return true;
  }
  function tone(freq, at, dur, type = "sine", gain = 0.2, slideTo) {
    const c = ctx;
    if (!c || c.state !== "running" || sources.muted) return;
    const t = c.currentTime + at;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(1e-4, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
    g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    o.connect(g).connect(output ?? c.destination);
    sources.track(o, () => g.disconnect());
    o.start(t);
    o.stop(t + dur + 0.02);
  }
  const sfx = {
    correct() {
      if (playShowdownEffect("correctAnswer")) return;
      tone(784, 0, 0.18, "triangle", 0.25);
      tone(1046, 0.1, 0.22, "triangle", 0.25);
      tone(1568, 0.2, 0.35, "sine", 0.18);
    },
    wrong() {
      if (playShowdownEffect("wrongAnswer")) return;
      tone(140, 0, 0.7, "sawtooth", 0.22);
      tone(147, 0, 0.7, "square", 0.12);
    },
    buzz() {
      if (playShowdownEffect("buzzer")) return;
      tone(520, 0, 0.12, "square", 0.18);
      tone(780, 0.08, 0.2, "square", 0.16);
    },
    tick() {
      tone(1200, 0, 0.05, "sine", 0.08);
    },
    wheelClick() {
      tone(1480, 0, 0.035, "square", 0.12);
      tone(680, 4e-3, 0.04, "triangle", 0.065);
    },
    win() {
      [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.12, 0.3, "triangle", 0.2));
    }
  };
  const nightSfx = {
    trivia: {
      select() {
        [392, 523, 659].forEach((f, i) => tone(f, i * 0.06, 0.18, "sine", 0.16));
      },
      buzz() {
        if (playTriviaBuzzerEffect() || playEffect("buzzer")) return;
        tone(880, 0, 0.09, "square", 0.14);
        tone(1320, 0.07, 0.14, "square", 0.12);
      },
      right() {
        if (playTriviaCorrectAnswerRevealEffect() || playCorrectAnswerRevealEffect()) return;
        tone(659, 0, 0.12, "triangle", 0.22);
        tone(988, 0.1, 0.28, "triangle", 0.22);
      },
      wrong() {
        if (playTriviaWrongAnswerEffect() || playEffect("wrongAnswer")) return;
        tone(220, 0, 0.35, "sawtooth", 0.14, 160);
      },
      daily() {
        if (playTriviaDailyDoubleEffect()) return;
        [262, 330, 392, 523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.07, 0.4, "triangle", 0.15));
      },
      final() {
        [196, 247, 294, 392].forEach((f, i) => tone(f, i * 0.32, 0.6, "sine", 0.18));
      }
    },
    price: {
      open() {
        tone(1568, 0, 0.08, "square", 0.1);
        tone(2093, 0.09, 0.3, "sine", 0.16);
      },
      lock() {
        tone(1200, 0, 0.04, "square", 0.08);
      },
      reveal() {
        if (playCorrectAnswerRevealEffect()) return;
        for (let i = 0; i < 14; i++) tone(150 + i % 2 * 20, i * 0.05, 0.05, "triangle", 0.15);
        tone(1318, 0.75, 0.15, "square", 0.12);
        tone(1760, 0.85, 0.5, "sine", 0.2);
      },
      over() {
        tone(180, 0, 0.5, "square", 0.12, 90);
      }
    },
    phrase: {
      open() {
        [523, 587, 659].forEach((f, i) => tone(f, i * 0.09, 0.14, "sine", 0.14));
      },
      type() {
        tone(2600, 0, 0.025, "square", 0.06);
        tone(180, 0.01, 0.04, "triangle", 0.08);
      },
      reveal() {
        if (playCorrectAnswerRevealEffect()) return;
        for (let i = 0; i < 5; i++) tone(2400 - i * 100, i * 0.04, 0.025, "square", 0.05);
        tone(784, 0.22, 0.3, "triangle", 0.18);
      },
      sweep() {
        if (playCorrectAnswerRevealEffect()) return;
        [523, 659, 784, 1046, 1318, 1568, 2093].forEach((f, i) => tone(f, i * 0.08, 0.25, "triangle", 0.15));
      }
    },
    correctAnswerReveal() {
      if (playCorrectAnswerRevealEffect()) return;
      tone(1046, 0, 0.2, "sine", 0.18);
      tone(1318, 0.12, 0.32, "sine", 0.16);
    },
    win() {
      [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.12, 0.3, "triangle", 0.2));
    },
    pause() {
      tone(440, 0, 0.2, "sine", 0.12, 220);
    }
  };
  function useNightFx(night, enabled, _timer) {
    const prev = react.useRef(null);
    react.useEffect(() => {
      const g = night?.game;
      if (!g) {
        prev.current = null;
        return;
      }
      const used = g.mode === "trivia" ? g.columns.reduce((n, c) => n + c.cells.filter((x) => x.used).length, 0) : 0;
      const revealed = g.mode === "phrase" ? g.slots.filter((s) => s.revealed).length : 0;
      const submitted = g.mode === "price" ? g.submitted : g.mode === "phrase" ? g.guesses.length : 0;
      const buzzer = g.mode === "trivia" ? g.buzzerId : null;
      const scores = Object.fromEntries(g.entrants.map(({ id, score }) => [id, score]));
      const cur = { key: g.mode, turn: g.turnKey, phase: g.phase, buzzer, used, revealed, submitted, scores, paused: g.paused };
      const p = prev.current;
      prev.current = cur;
      if (!enabled) return;
      if (!p || p.key !== cur.key) {
        if (night?.contentMode === "after-dark" && cur.phase === "open") tone(392, 0, 0.22, "sine", 0.16);
        return;
      }
      if (cur.paused !== p.paused) {
        nightSfx.pause();
        return;
      }
      if (cur.key === "dirty-minds" && p.key === "dirty-minds" && (p.phase === "open" || p.phase === "review") && (cur.phase === "result" || cur.phase === "finished")) {
        const correctAnswerRevealed = g.entrants.some((entrant) => entrant.score > (p.scores[entrant.id] ?? 0));
        if (correctAnswerRevealed) nightSfx.correctAnswerReveal();
        else if (cur.phase === "finished") nightSfx.win();
        return;
      }
      if (cur.phase === "finished" && p.phase !== "finished") {
        nightSfx.win();
        return;
      }
      if (g.mode === "beat-the-clock") {
        if (cur.phase === "result" && p.phase === "challenge") {
          if (!playTriviaWrongAnswerEffect()) {
            tone(220, 0, 0.28, "sine", 0.14);
          }
        } else if (cur.phase === "challenge" && p.phase === "revealing") {
          tone(587, 0, 0.14, "sine", 0.12);
        }
      } else if (g.mode === "trivia") {
        if (cur.phase !== p.phase) {
          if (cur.phase === "double-wager") nightSfx.trivia.daily();
          else if (cur.phase === "final-wager") nightSfx.trivia.final();
          else if (cur.phase === "buzz" && p.phase === "board") nightSfx.trivia.select();
          else if (cur.phase === "result") {
            const last = g.entries[g.entries.length - 1];
            if (last?.correct === false) nightSfx.trivia.wrong();
            else if (last?.correct === true) nightSfx.trivia.right();
          } else if (cur.phase === "buzz" && p.phase === "judge") nightSfx.trivia.wrong();
        }
        if (buzzer && buzzer !== p.buzzer) nightSfx.trivia.buzz();
      } else if (g.mode === "price") {
        if (cur.phase === "open" && p.phase !== "open") nightSfx.price.open();
        else if (cur.phase === "result" && p.phase === "open") {
          if (g.roundWinners.length) nightSfx.price.reveal();
          else nightSfx.price.over();
        } else if (cur.submitted > p.submitted) nightSfx.price.lock();
      } else if (g.mode === "phrase") {
        if (cur.phase === "open" && p.phase !== "open") nightSfx.phrase.open();
        if (cur.revealed > p.revealed) {
          if (cur.revealed === 7) nightSfx.phrase.sweep();
          else nightSfx.phrase.reveal();
        } else if (cur.submitted > p.submitted) nightSfx.phrase.type();
      } else if (g.mode === "last-call" && cur.turn !== p.turn) {
        if (cur.phase === "result") {
          for (let i = 0; i < 10; i++) tone(90 + i * 13, i * 0.07, 0.06, "triangle", 0.12);
          [392, 494, 587, 784].forEach((f, i) => tone(f, 0.75 + i * 0.09, 0.3, "sine", 0.14));
        } else if (cur.phase === "open") {
          [110, 110, 165, 220].forEach((f, i) => tone(f, i * 0.22, 0.18, "triangle", 0.13));
        }
      } else if (cur.turn !== p.turn) {
        if (cur.phase === "result") [392, 494, 587, 784].forEach((f, i) => tone(f, i * 0.1, 0.25, "triangle", 0.15));
        else if (cur.phase === "open") [262, 392].forEach((f, i) => tone(f, i * 0.12, 0.22, "sine", 0.14));
      }
    }, [night, enabled]);
  }
  const SILENT_MODES = ["dirty-minds", "most-likely", "family-most-likely", "last-call", "phrase"];
  const QUESTION_ROUND_GAMEPLAY_MODES = ["unfiltered-trivia", "dirty-minds", "phrase"];
  const LATE_NIGHT_GAMEPLAY_MODES = ["most-likely", "family-most-likely", "last-call"];
  const FAMILY_SIDE_GAME_MODES = ["price", "trivia", "phrase", "beat-the-clock", "family-most-likely"];
  const ACTIVE_GAMEPLAY_PHASES = /* @__PURE__ */ new Set(["open", "review", "result"]);
  function boardMusicState(state) {
    const allowed = !!state && (!state.night || state.night.mode === "showdown");
    const game = state?.night?.game;
    const mode = state?.night?.mode;
    const silentMode = !!mode && SILENT_MODES.includes(mode);
    const shouldPlayAnswerMusic = !!game && !game.paused && !silentMode && (game.mode === "trivia" && ["buzz", "judge", "double-answer", "final-answer"].includes(game.phase) || game.mode === "beat-the-clock" && game.phase === "challenge" || game.mode === "unfiltered-trivia" && state?.night?.contentMode === "after-dark" && game.phase === "open");
    const shouldPlayTriviaMusic = !!game && mode === "trivia" && game.mode === "trivia" && game.phase === "result" && !game.paused;
    const shouldPlayGameHomeMusic = !!state?.night && !silentMode && mode !== "trivia" && mode !== "showdown" && (!game || game.phase === "ready") && !shouldPlayTriviaMusic;
    return {
      allowed,
      shouldPlayTheme: allowed && (state?.phase === "lobby" || state?.phase === "round-end"),
      bonusPhase: !allowed ? null : state?.phase === "bonus-setup" ? "intro" : state?.phase === "bonus-playing" ? "suspense" : null,
      shouldPlayAnswerMusic,
      shouldPlayTriviaMusic,
      shouldPlayGameHomeMusic,
      shouldPlayGameBackground: !!state?.night && !silentMode && mode !== "showdown" && mode !== "trivia" && !shouldPlayAnswerMusic && !shouldPlayTriviaMusic && !shouldPlayGameHomeMusic
    };
  }
  function boardBackgroundMusicTrack(state) {
    if (!state) return null;
    const mode = state.night?.mode;
    const game = state.night?.game;
    const useFamilySideLobbyMusic = !!mode && FAMILY_SIDE_GAME_MODES.includes(mode) && state.night?.contentMode !== "after-dark";
    if (mode === "beat-the-clock" && game?.mode === mode && (game.phase === "spin" || game.phase === "revealing")) return null;
    if ((!state.night || mode === "showdown") && (state.phase === "lobby" || state.phase === "round-end" || state.phase === "finished"))
      return "family-theme";
    if (mode === "showdown") return state.phase === "bonus-playing" ? "trivia-timer" : null;
    if (game?.phase === "finished")
      return mode === "trivia" ? "trivia-challenge" : useFamilySideLobbyMusic ? "game-home" : "lobby";
    if (mode === "phrase" && game?.mode === "phrase" && game.phase === "ready")
      return useFamilySideLobbyMusic ? "game-home" : "lobby";
    if (mode === "trivia" && state.phase === "lobby") return "trivia-challenge";
    if (state.phase === "lobby") return useFamilySideLobbyMusic ? "game-home" : "lobby";
    const policy = boardMusicState(state);
    if (mode && QUESTION_ROUND_GAMEPLAY_MODES.includes(mode) && game?.mode === mode && !game.paused && ACTIVE_GAMEPLAY_PHASES.has(game.phase)) return "question-round";
    if (mode && LATE_NIGHT_GAMEPLAY_MODES.includes(mode) && game?.mode === mode && !game.paused && ACTIVE_GAMEPLAY_PHASES.has(game.phase)) return "late-night-gameplay";
    if (mode && SILENT_MODES.includes(mode)) return null;
    if (mode === "trivia") {
      if (policy.shouldPlayAnswerMusic) return "trivia-timer";
      return policy.shouldPlayTriviaMusic ? "trivia-challenge" : null;
    }
    if (policy.shouldPlayAnswerMusic) return mode === "beat-the-clock" ? "trivia-timer" : "answer-timer";
    if (policy.shouldPlayTriviaMusic) return "trivia-challenge";
    if (policy.shouldPlayGameHomeMusic) return "game-home";
    if (policy.shouldPlayGameBackground) return "other-games-background";
    if (policy.bonusPhase === "intro") return "fast-money-intro";
    if (policy.bonusPhase === "suspense") return "fast-money-suspense";
    if (policy.shouldPlayTheme) return "family-theme";
    return null;
  }
  function soundtrackTransitions(previous, current, hasStarted) {
    if (!previous) return { cues: [], hasStarted: hasStarted || current.phase !== "lobby" };
    const cues = [];
    let started = hasStarted;
    if (previous.phase === "lobby" && current.phase !== "lobby" && current.phase !== "finished") {
      const mode2 = current.night?.mode;
      const musicAllowed2 = mode2 !== "showdown" && mode2 !== "trivia" && mode2 !== "beat-the-clock" && !(mode2 && SILENT_MODES.includes(mode2));
      if (!started && musicAllowed2) cues.push({ track: "opening", key: `opening:${current.lastEvent?.id ?? current.phase}` });
      started = true;
    }
    const mode = current.night?.mode;
    const musicAllowed = mode !== "showdown" && mode !== "trivia" && mode !== "beat-the-clock" && !(mode && SILENT_MODES.includes(mode));
    if (musicAllowed && previous.lastEvent?.id !== current.lastEvent?.id && current.lastEvent?.type === "win")
      cues.push({ track: "winner", key: `winner:${current.lastEvent.id}` });
    return { cues, hasStarted: started };
  }
  const tracks = {
    lobby: { file: "soundtrack/lobby.mp3", loop: true, gain: 0.38 },
    opening: { file: "soundtrack/opening.mp3", loop: false, gain: 0.42 },
    winner: { file: "soundtrack/winner.mp3", loop: false, gain: 0.42 },
    "family-theme": { file: "family-game-night-theme.mp3", loop: true, gain: 0.3 },
    "other-games-background": { file: "other-games-background.mp3", loop: true, gain: 0.24 },
    "answer-timer": { file: "answer-timer-music.mp3", loop: true, gain: 0.24 },
    "trivia-timer": { file: "trivia-challenge-timer.mp3", loop: true, gain: 0.24 },
    "trivia-challenge": { file: "trivia-challenge-lobby.mp3", loop: true, gain: 0.24 },
    "question-round": { file: "the-final-question-2.mp3", loop: true, gain: 0.24 },
    "game-home": { file: "game-home-music.mp3", loop: true, gain: 0.24 },
    "fast-money-intro": { file: "fast-money-intro.mp3", loop: false, gain: 0.4 },
    "fast-money-suspense": { file: "fast-money-suspense.mp3", loop: true, gain: 0.32 },
    "late-night-gameplay": { file: "late-night-game-show.mp3", loop: true, gain: 0.24 }
  };
  class CastMusic {
    enabled = true;
    volume = 60;
    base = null;
    current = null;
    active = null;
    queue = [];
    seen = /* @__PURE__ */ new Set();
    generation = 0;
    dead = false;
    cache = /* @__PURE__ */ new Map();
    pending = Promise.resolve();
    voice;
    retiring;
    setPreferences(enabled, volume) {
      const changed = this.volume !== volume;
      this.volume = Math.max(0, Math.min(100, volume));
      this.enabled = enabled;
      if (!enabled) {
        this.queue = [];
        this.active = null;
        this.play(null);
      } else if (changed) this.adjust();
    }
    setBaseTrack(track) {
      this.base = track;
      if (this.enabled && !this.active) this.play(track);
    }
    cue(track, key) {
      if (!this.enabled || this.seen.has(key)) return;
      this.seen.add(key);
      if (this.seen.size > 160) this.seen.delete(this.seen.values().next().value);
      this.queue.push(track);
      if (!this.active) this.next();
    }
    next() {
      this.active = this.queue.shift() ?? null;
      this.play(this.active ?? this.base);
    }
    async unlock() {
      const ctx2 = ac();
      if (!ctx2 || this.dead) return false;
      if (ctx2.state === "suspended") await ctx2.resume().catch(() => void 0);
      return ctx2.state === "running";
    }
    adjust() {
      if (!this.voice || !this.current) return;
      const { gain } = this.voice;
      const t = gain.context.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(tracks[this.current].gain * this.volume / 100, t + 0.08);
    }
    stop(fade) {
      this.retiring?.();
      const voice = this.voice;
      this.voice = void 0;
      if (!voice) return;
      const { source, gain } = voice;
      const release = () => {
        source.onended = null;
        source.disconnect();
        gain.disconnect();
        this.retiring = void 0;
      };
      this.retiring = release;
      source.onended = release;
      const t = gain.context.currentTime;
      if (fade && gain.context.state === "running") {
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(gain.gain.value, t);
        gain.gain.linearRampToValueAtTime(0, t + 0.015);
        source.stop(t + 0.016);
      } else {
        source.stop();
        release();
      }
    }
    play(track) {
      if (this.dead || this.current === track) return;
      const id = ++this.generation;
      this.stop(true);
      this.current = track;
      if (!track) return;
      const spec = tracks[track];
      this.pending = this.pending.then(async () => {
        if (id !== this.generation) return;
        const ctx2 = ac();
        if (!ctx2) throw new Error("Web Audio unavailable");
        if (ctx2.state === "suspended") void this.unlock();
        let buffer = this.cache.get(track);
        if (!buffer) {
          const response = await fetch("https://playfgn.com/audio/" + spec.file);
          if (!response.ok) throw new Error(`Music HTTP ${response.status}`);
          const bytes = await response.arrayBuffer();
          if (id !== this.generation) return;
          if (this.cache.size >= 2) this.cache.delete(this.cache.keys().next().value);
          buffer = await ctx2.decodeAudioData(bytes);
          if (this.dead) return;
        }
        this.cache.delete(track);
        this.cache.set(track, buffer);
        if (id !== this.generation) return;
        const source = ctx2.createBufferSource();
        const gain = ctx2.createGain();
        source.buffer = buffer;
        source.loop = spec.loop;
        gain.gain.value = 0;
        source.connect(gain).connect(ctx2.destination);
        this.voice = { source, gain };
        source.onended = () => {
          if (id !== this.generation) return;
          source.onended = null;
          source.disconnect();
          gain.disconnect();
          this.voice = void 0;
          if (this.active) {
            this.current = null;
            this.next();
          }
        };
        this.adjust();
        source.start(ctx2.currentTime + (this.retiring ? 0.016 : 0));
      }).catch((error) => {
        if (id !== this.generation) return;
        console.warn("Cast music unavailable", track, error);
        this.stop(false);
        this.current = null;
        if (this.active) this.next();
      });
    }
    destroy() {
      this.dead = true;
      this.generation++;
      this.stop(false);
      this.cache.clear();
    }
  }
  const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  const toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );
  const toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };
  const mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();
  const hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
        return true;
      }
    }
  };
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  const Icon = react.forwardRef(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest
    }, ref) => react.createElement(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => react.createElement(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    )
  );
  const createLucideIcon = (iconName, iconNode) => {
    const Component = react.forwardRef(
      ({ className, ...props }, ref) => react.createElement(Icon, {
        ref,
        iconNode,
        className: mergeClasses(
          `lucide-${toKebabCase(toPascalCase(iconName))}`,
          `lucide-${iconName}`,
          className
        ),
        ...props
      })
    );
    Component.displayName = toPascalCase(iconName);
    return Component;
  };
  const __iconNode$4 = [
    [
      "path",
      {
        d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
        key: "1slcih"
      }
    ]
  ];
  const Flame = createLucideIcon("flame", __iconNode$4);
  const __iconNode$3 = [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
  ];
  const Pause = createLucideIcon("pause", __iconNode$3);
  const __iconNode$2 = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  const ShieldCheck = createLucideIcon("shield-check", __iconNode$2);
  const __iconNode$1 = [
    ["path", { d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978", key: "1n3hpd" }],
    ["path", { d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978", key: "rfe1zi" }],
    ["path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18", key: "7xy6bh" }],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
    ["path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6", key: "tex48p" }]
  ];
  const Trophy = createLucideIcon("trophy", __iconNode$1);
  const __iconNode = [
    [
      "path",
      {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db"
      }
    ]
  ];
  const Zap = createLucideIcon("zap", __iconNode);
  const concatArrays = (array1, array2) => {
    const combinedArray = new Array(array1.length + array2.length);
    for (let i = 0; i < array1.length; i++) {
      combinedArray[i] = array1[i];
    }
    for (let i = 0; i < array2.length; i++) {
      combinedArray[array1.length + i] = array2[i];
    }
    return combinedArray;
  };
  const createClassValidatorObject = (classGroupId, validator) => ({
    classGroupId,
    validator
  });
  const createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
    nextPart,
    validators,
    classGroupId
  });
  const CLASS_PART_SEPARATOR = "-";
  const EMPTY_CONFLICTS = [];
  const ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
  const createClassGroupUtils = (config) => {
    const classMap = createClassMap(config);
    const {
      conflictingClassGroups,
      conflictingClassGroupModifiers
    } = config;
    const getClassGroupId = (className) => {
      if (className.startsWith("[") && className.endsWith("]")) {
        return getGroupIdForArbitraryProperty(className);
      }
      const classParts = className.split(CLASS_PART_SEPARATOR);
      const startIndex = classParts[0] === "" && classParts.length > 1 ? 1 : 0;
      return getGroupRecursive(classParts, startIndex, classMap);
    };
    const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
      if (hasPostfixModifier) {
        const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
        const baseConflicts = conflictingClassGroups[classGroupId];
        if (modifierConflicts) {
          if (baseConflicts) {
            return concatArrays(baseConflicts, modifierConflicts);
          }
          return modifierConflicts;
        }
        return baseConflicts || EMPTY_CONFLICTS;
      }
      return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
    };
    return {
      getClassGroupId,
      getConflictingClassGroupIds
    };
  };
  const getGroupRecursive = (classParts, startIndex, classPartObject) => {
    const classPathsLength = classParts.length - startIndex;
    if (classPathsLength === 0) {
      return classPartObject.classGroupId;
    }
    const currentClassPart = classParts[startIndex];
    const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
    if (nextClassPartObject) {
      const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
      if (result) return result;
    }
    const validators = classPartObject.validators;
    if (validators === null) {
      return void 0;
    }
    const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
    const validatorsLength = validators.length;
    for (let i = 0; i < validatorsLength; i++) {
      const validatorObj = validators[i];
      if (validatorObj.validator(classRest)) {
        return validatorObj.classGroupId;
      }
    }
    return void 0;
  };
  const getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
    const content = className.slice(1, -1);
    const colonIndex = content.indexOf(":");
    const property = content.slice(0, colonIndex);
    return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
  })();
  const createClassMap = (config) => {
    const {
      theme,
      classGroups
    } = config;
    return processClassGroups(classGroups, theme);
  };
  const processClassGroups = (classGroups, theme) => {
    const classMap = createClassPartObject();
    for (const classGroupId in classGroups) {
      const group = classGroups[classGroupId];
      processClassesRecursively(group, classMap, classGroupId, theme);
    }
    return classMap;
  };
  const processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
    const len = classGroup.length;
    for (let i = 0; i < len; i++) {
      const classDefinition = classGroup[i];
      processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
    }
  };
  const processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
    if (typeof classDefinition === "string") {
      processStringDefinition(classDefinition, classPartObject, classGroupId);
      return;
    }
    if (typeof classDefinition === "function") {
      processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
      return;
    }
    processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
  };
  const processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
    const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
    classPartObjectToEdit.classGroupId = classGroupId;
  };
  const processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
    if (isThemeGetter(classDefinition)) {
      processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
      return;
    }
    if (classPartObject.validators === null) {
      classPartObject.validators = [];
    }
    classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
  };
  const processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
    const entries = Object.entries(classDefinition);
    const len = entries.length;
    for (let i = 0; i < len; i++) {
      const [key, value] = entries[i];
      processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
    }
  };
  const getPart = (classPartObject, path) => {
    let current = classPartObject;
    const parts = path.split(CLASS_PART_SEPARATOR);
    const len = parts.length;
    for (let i = 0; i < len; i++) {
      const part = parts[i];
      let next = current.nextPart.get(part);
      if (!next) {
        next = createClassPartObject();
        current.nextPart.set(part, next);
      }
      current = next;
    }
    return current;
  };
  const isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
  const createLruCache = (maxCacheSize) => {
    if (maxCacheSize < 1) {
      return {
        get: () => void 0,
        set: () => {
        }
      };
    }
    let cacheSize = 0;
    let cache = /* @__PURE__ */ Object.create(null);
    let previousCache = /* @__PURE__ */ Object.create(null);
    const update = (key, value) => {
      cache[key] = value;
      cacheSize++;
      if (cacheSize > maxCacheSize) {
        cacheSize = 0;
        previousCache = cache;
        cache = /* @__PURE__ */ Object.create(null);
      }
    };
    return {
      get(key) {
        let value = cache[key];
        if (value !== void 0) {
          return value;
        }
        if ((value = previousCache[key]) !== void 0) {
          update(key, value);
          return value;
        }
      },
      set(key, value) {
        if (key in cache) {
          cache[key] = value;
        } else {
          update(key, value);
        }
      }
    };
  };
  const IMPORTANT_MODIFIER = "!";
  const MODIFIER_SEPARATOR = ":";
  const EMPTY_MODIFIERS = [];
  const createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
    modifiers,
    hasImportantModifier,
    baseClassName,
    maybePostfixModifierPosition,
    isExternal
  });
  const createParseClassName = (config) => {
    const {
      prefix,
      experimentalParseClassName
    } = config;
    let parseClassName = (className) => {
      const modifiers = [];
      let bracketDepth = 0;
      let parenDepth = 0;
      let modifierStart = 0;
      let postfixModifierPosition;
      const len = className.length;
      for (let index = 0; index < len; index++) {
        const currentCharacter = className[index];
        if (bracketDepth === 0 && parenDepth === 0) {
          if (currentCharacter === MODIFIER_SEPARATOR) {
            modifiers.push(className.slice(modifierStart, index));
            modifierStart = index + 1;
            continue;
          }
          if (currentCharacter === "/") {
            postfixModifierPosition = index;
            continue;
          }
        }
        if (currentCharacter === "[") bracketDepth++;
        else if (currentCharacter === "]") bracketDepth--;
        else if (currentCharacter === "(") parenDepth++;
        else if (currentCharacter === ")") parenDepth--;
        else if (currentCharacter === "\\") index++;
        else if (currentCharacter === '"' || currentCharacter === "'") {
          while (++index < len) {
            const quotedCharacter = className[index];
            if (quotedCharacter === "\\") index++;
            else if (quotedCharacter === currentCharacter) break;
          }
        }
      }
      const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
      let baseClassName = baseClassNameWithImportantModifier;
      let hasImportantModifier = false;
      if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
        baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
        hasImportantModifier = true;
      } else if (
        /**
         * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
         * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
         */
        baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)
      ) {
        baseClassName = baseClassNameWithImportantModifier.slice(1);
        hasImportantModifier = true;
      }
      const importantModifierOffset = hasImportantModifier && baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER) ? IMPORTANT_MODIFIER.length : 0;
      const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart - importantModifierOffset : void 0;
      return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
    };
    if (prefix) {
      const fullPrefix = prefix + MODIFIER_SEPARATOR;
      const parseClassNameOriginal = parseClassName;
      parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
    }
    if (experimentalParseClassName) {
      const parseClassNameOriginal = parseClassName;
      parseClassName = (className) => experimentalParseClassName({
        className,
        parseClassName: parseClassNameOriginal
      });
    }
    return parseClassName;
  };
  const createSortModifiers = (config) => {
    const modifierWeights = /* @__PURE__ */ new Map();
    config.orderSensitiveModifiers.forEach((mod, index) => {
      modifierWeights.set(mod, 1e6 + index);
    });
    return (modifiers) => {
      const result = [];
      let currentSegment = [];
      for (let i = 0; i < modifiers.length; i++) {
        const modifier = modifiers[i];
        const isArbitrary = modifier[0] === "[";
        const isOrderSensitive = modifierWeights.has(modifier);
        if (isArbitrary || isOrderSensitive) {
          if (currentSegment.length > 0) {
            currentSegment.sort();
            result.push(...currentSegment);
            currentSegment = [];
          }
          result.push(modifier);
        } else {
          currentSegment.push(modifier);
        }
      }
      if (currentSegment.length > 0) {
        currentSegment.sort();
        result.push(...currentSegment);
      }
      return result;
    };
  };
  const createConfigUtils = (config) => ({
    cache: createLruCache(config.cacheSize),
    parseClassName: createParseClassName(config),
    sortModifiers: createSortModifiers(config),
    postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
    ...createClassGroupUtils(config)
  });
  const createPostfixLookupClassGroupIds = (config) => {
    const lookup = /* @__PURE__ */ Object.create(null);
    const classGroupIds = config.postfixLookupClassGroups;
    if (classGroupIds) {
      for (let i = 0; i < classGroupIds.length; i++) {
        lookup[classGroupIds[i]] = true;
      }
    }
    return lookup;
  };
  const SPLIT_CLASSES_REGEX = /\s+/;
  const mergeClassList = (classList, configUtils) => {
    const {
      parseClassName,
      getClassGroupId,
      getConflictingClassGroupIds,
      sortModifiers,
      postfixLookupClassGroupIds
    } = configUtils;
    const classGroupsInConflict = [];
    const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
    let result = "";
    for (let index = classNames.length - 1; index >= 0; index -= 1) {
      const originalClassName = classNames[index];
      const {
        isExternal,
        modifiers,
        hasImportantModifier,
        baseClassName,
        maybePostfixModifierPosition
      } = parseClassName(originalClassName);
      if (isExternal) {
        result = originalClassName + (result.length > 0 ? " " + result : result);
        continue;
      }
      let hasPostfixModifier = !!maybePostfixModifierPosition;
      let classGroupId;
      if (hasPostfixModifier) {
        const baseClassNameWithoutPostfix = baseClassName.substring(0, maybePostfixModifierPosition);
        classGroupId = getClassGroupId(baseClassNameWithoutPostfix);
        const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
        if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
          classGroupId = classGroupIdWithPostfix;
          hasPostfixModifier = false;
        }
      } else {
        classGroupId = getClassGroupId(baseClassName);
      }
      if (!classGroupId) {
        if (!hasPostfixModifier) {
          result = originalClassName + (result.length > 0 ? " " + result : result);
          continue;
        }
        classGroupId = getClassGroupId(baseClassName);
        if (!classGroupId) {
          result = originalClassName + (result.length > 0 ? " " + result : result);
          continue;
        }
        hasPostfixModifier = false;
      }
      const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
      const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
      const classId = modifierId + classGroupId;
      if (classGroupsInConflict.indexOf(classId) > -1) {
        continue;
      }
      classGroupsInConflict.push(classId);
      const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
      for (let i = 0; i < conflictGroups.length; ++i) {
        const group = conflictGroups[i];
        classGroupsInConflict.push(modifierId + group);
      }
      result = originalClassName + (result.length > 0 ? " " + result : result);
    }
    return result;
  };
  const twJoin = (...classLists) => {
    let index = 0;
    let argument;
    let resolvedValue;
    let string = "";
    while (index < classLists.length) {
      if (argument = classLists[index++]) {
        if (resolvedValue = toValue(argument)) {
          string && (string += " ");
          string += resolvedValue;
        }
      }
    }
    return string;
  };
  const toValue = (mix) => {
    if (typeof mix === "string") {
      return mix;
    }
    let resolvedValue;
    let string = "";
    for (let k = 0; k < mix.length; k++) {
      if (mix[k]) {
        if (resolvedValue = toValue(mix[k])) {
          string && (string += " ");
          string += resolvedValue;
        }
      }
    }
    return string;
  };
  const createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
    let configUtils;
    let cacheGet;
    let cacheSet;
    let functionToCall;
    const initTailwindMerge = (classList) => {
      const config = createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst());
      configUtils = createConfigUtils(config);
      cacheGet = configUtils.cache.get;
      cacheSet = configUtils.cache.set;
      functionToCall = tailwindMerge;
      return tailwindMerge(classList);
    };
    const tailwindMerge = (classList) => {
      const cachedResult = cacheGet(classList);
      if (cachedResult) {
        return cachedResult;
      }
      const result = mergeClassList(classList, configUtils);
      cacheSet(classList, result);
      return result;
    };
    functionToCall = initTailwindMerge;
    return (...args) => functionToCall(twJoin(...args));
  };
  const fallbackThemeArr = [];
  const fromTheme = (key) => {
    const themeGetter = (theme) => theme[key] || fallbackThemeArr;
    themeGetter.isThemeGetter = true;
    themeGetter.themeKey = key;
    return themeGetter;
  };
  const arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
  const arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
  const fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
  const tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
  const lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/;
  const colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i;
  const maskPositionRegex = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i;
  const shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
  const imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  const isFraction = (value) => fractionRegex.test(value);
  const isNumber = (value) => !!value && !Number.isNaN(Number(value));
  const isInteger = (value) => !!value && Number.isInteger(Number(value));
  const isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
  const isTshirtSize = (value) => tshirtUnitRegex.test(value);
  const isAny = () => true;
  const isLengthOnly = (value) => (
    // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
    // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
    // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
    lengthUnitRegex.test(value) && !colorFunctionRegex.test(value)
  );
  const isMaskPosition = (value) => (
    // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
    maskPositionRegex.test(value) && !colorFunctionRegex.test(value)
  );
  const isNever = () => false;
  const isShadow = (value) => shadowRegex.test(value);
  const isImage = (value) => imageRegex.test(value);
  const isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
  const isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
  const isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
  const isArbitraryValue = (value) => arbitraryValueRegex.test(value);
  const isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
  const isArbitraryMaskPosition = (value) => getIsArbitraryValue(value, isLabelMaskPosition, isMaskPosition);
  const isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
  const isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
  const isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
  const isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
  const isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
  const isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
  const isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
  const isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
  const isArbitraryVariableMaskPosition = (value) => getIsArbitraryVariable(value, isLabelMaskPosition, true);
  const isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
  const isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
  const isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
  const isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
  const isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
  const isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
  const getIsArbitraryValue = (value, testLabel, testValue) => {
    const result = arbitraryValueRegex.exec(value);
    if (result) {
      if (result[1]) {
        return testLabel(result[1]);
      }
      return testValue(result[2]);
    }
    return false;
  };
  const getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
    const result = arbitraryVariableRegex.exec(value);
    if (result) {
      if (result[1]) {
        return testLabel(result[1]);
      }
      return shouldMatchNoLabel;
    }
    return false;
  };
  const isLabelPosition = (label) => label === "position" || label === "percentage";
  const isLabelImage = (label) => label === "image" || label === "url";
  const isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
  const isLabelLength = (label) => label === "length";
  const isLabelMaskPosition = (label) => label !== "color";
  const isLabelNumber = (label) => label === "number";
  const isLabelFamilyName = (label) => label === "family-name";
  const isLabelWeight = (label) => label === "number" || label === "weight";
  const isLabelShadow = (label) => label === "shadow";
  const getDefaultConfig = () => {
    const themeColor = fromTheme("color");
    const themeFont = fromTheme("font");
    const themeText = fromTheme("text");
    const themeFontWeight = fromTheme("font-weight");
    const themeTracking = fromTheme("tracking");
    const themeLeading = fromTheme("leading");
    const themeBreakpoint = fromTheme("breakpoint");
    const themeContainer = fromTheme("container");
    const themeSpacing = fromTheme("spacing");
    const themeRadius = fromTheme("radius");
    const themeShadow = fromTheme("shadow");
    const themeInsetShadow = fromTheme("inset-shadow");
    const themeTextShadow = fromTheme("text-shadow");
    const themeDropShadow = fromTheme("drop-shadow");
    const themeBlur = fromTheme("blur");
    const themePerspective = fromTheme("perspective");
    const themeAspect = fromTheme("aspect");
    const themeEase = fromTheme("ease");
    const themeAnimate = fromTheme("animate");
    const scaleBreak = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"];
    const scalePosition = () => [
      "center",
      "top",
      "bottom",
      "left",
      "right",
      "top-left",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "left-top",
      "top-right",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "right-top",
      "bottom-right",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "right-bottom",
      "bottom-left",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "left-bottom"
    ];
    const scalePositionWithArbitrary = () => [...scalePosition(), isArbitraryVariable, isArbitraryValue];
    const scaleOverflow = () => ["auto", "hidden", "clip", "visible", "scroll"];
    const scaleOverscroll = () => ["auto", "contain", "none"];
    const scaleUnambiguousSpacing = () => [isArbitraryVariable, isArbitraryValue, themeSpacing];
    const scaleInset = () => [isFraction, "full", "auto", ...scaleUnambiguousSpacing()];
    const scaleGridTemplateColsRows = () => [isInteger, "none", "subgrid", isArbitraryVariable, isArbitraryValue];
    const scaleGridColRowStartAndEnd = () => ["auto", {
      span: ["full", isInteger, isArbitraryVariable, isArbitraryValue]
    }, isInteger, isArbitraryVariable, isArbitraryValue];
    const scaleGridColRowStartOrEnd = () => [isInteger, "auto", isArbitraryVariable, isArbitraryValue];
    const scaleGridAutoColsRows = () => ["auto", "min", "max", "fr", isArbitraryVariable, isArbitraryValue];
    const scaleAlignPrimaryAxis = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"];
    const scaleAlignSecondaryAxis = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"];
    const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
    const scaleSizing = () => [isFraction, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
    const scaleSizingInline = () => [themeContainer, isFraction, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...scaleUnambiguousSpacing()];
    const scaleSizingBlock = () => [isFraction, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
    const scaleColor = () => [themeColor, isArbitraryVariable, isArbitraryValue];
    const scaleBgPosition = () => [...scalePosition(), isArbitraryVariablePosition, isArbitraryPosition, {
      position: [isArbitraryVariable, isArbitraryValue]
    }];
    const scaleBgRepeat = () => ["no-repeat", {
      repeat: ["", "x", "y", "space", "round"]
    }];
    const scaleBgSize = () => ["auto", "cover", "contain", isArbitraryVariableSize, isArbitrarySize, {
      size: [isArbitraryVariable, isArbitraryValue]
    }];
    const scaleGradientStopPosition = () => [isPercent, isArbitraryVariableLength, isArbitraryLength];
    const scaleRadius = () => [
      // Deprecated since Tailwind CSS v4.0.0
      "",
      "none",
      "full",
      themeRadius,
      isArbitraryVariable,
      isArbitraryValue
    ];
    const scaleBorderWidth = () => ["", isNumber, isArbitraryVariableLength, isArbitraryLength];
    const scaleLineStyle = () => ["solid", "dashed", "dotted", "double"];
    const scaleBlendMode = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
    const scaleMaskImagePosition = () => [isNumber, isPercent, isArbitraryVariableMaskPosition, isArbitraryMaskPosition];
    const scaleBlur = () => [
      // Deprecated since Tailwind CSS v4.0.0
      "",
      "none",
      themeBlur,
      isArbitraryVariable,
      isArbitraryValue
    ];
    const scaleRotate = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
    const scaleScale = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
    const scaleSkew = () => [isNumber, isArbitraryVariable, isArbitraryValue];
    const scaleTranslate = () => [isFraction, "full", ...scaleUnambiguousSpacing()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [isTshirtSize],
        breakpoint: [isTshirtSize],
        color: [isAny],
        container: [isTshirtSize],
        "drop-shadow": [isTshirtSize],
        ease: ["in", "out", "in-out"],
        font: [isAnyNonArbitrary],
        "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
        "inset-shadow": [isTshirtSize],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
        radius: [isTshirtSize],
        shadow: [isTshirtSize],
        spacing: ["px", isNumber],
        text: [isTshirtSize],
        "text-shadow": [isTshirtSize],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
      },
      classGroups: {
        // --------------
        // --- Layout ---
        // --------------
        /**
         * Aspect Ratio
         * @see https://tailwindcss.com/docs/aspect-ratio
         */
        aspect: [{
          aspect: ["auto", "square", isFraction, isArbitraryValue, isArbitraryVariable, themeAspect]
        }],
        /**
         * Container
         * @see https://tailwindcss.com/docs/container
         * @deprecated since Tailwind CSS v4.0.0
         */
        container: ["container"],
        /**
         * Container Type
         * @see https://tailwindcss.com/docs/responsive-design#container-queries
         */
        "container-type": [{
          "@container": ["", "normal", "size", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Container Name
         * @see https://tailwindcss.com/docs/responsive-design#named-containers
         */
        "container-named": [isNamedContainerQuery],
        /**
         * Columns
         * @see https://tailwindcss.com/docs/columns
         */
        columns: [{
          columns: [isNumber, "auto", isArbitraryValue, isArbitraryVariable, themeContainer]
        }],
        /**
         * Break After
         * @see https://tailwindcss.com/docs/break-after
         */
        "break-after": [{
          "break-after": scaleBreak()
        }],
        /**
         * Break Before
         * @see https://tailwindcss.com/docs/break-before
         */
        "break-before": [{
          "break-before": scaleBreak()
        }],
        /**
         * Break Inside
         * @see https://tailwindcss.com/docs/break-inside
         */
        "break-inside": [{
          "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
        }],
        /**
         * Box Decoration Break
         * @see https://tailwindcss.com/docs/box-decoration-break
         */
        "box-decoration": [{
          "box-decoration": ["slice", "clone"]
        }],
        /**
         * Box Sizing
         * @see https://tailwindcss.com/docs/box-sizing
         */
        box: [{
          box: ["border", "content"]
        }],
        /**
         * Display
         * @see https://tailwindcss.com/docs/display
         */
        display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
        /**
         * Screen Reader Only
         * @see https://tailwindcss.com/docs/display#screen-reader-only
         */
        sr: ["sr-only"],
        /**
         * Not Screen Reader Only
         * @see https://tailwindcss.com/docs/display#screen-reader-only
         */
        "not-sr": ["not-sr-only"],
        /**
         * Floats
         * @see https://tailwindcss.com/docs/float
         */
        float: [{
          float: ["right", "left", "none", "start", "end"]
        }],
        /**
         * Clear
         * @see https://tailwindcss.com/docs/clear
         */
        clear: [{
          clear: ["left", "right", "both", "none", "start", "end"]
        }],
        /**
         * Isolation
         * @see https://tailwindcss.com/docs/isolation
         */
        isolation: ["isolate", "isolation-auto"],
        /**
         * Object Fit
         * @see https://tailwindcss.com/docs/object-fit
         */
        "object-fit": [{
          object: ["contain", "cover", "fill", "none", "scale-down"]
        }],
        /**
         * Object Position
         * @see https://tailwindcss.com/docs/object-position
         */
        "object-position": [{
          object: scalePositionWithArbitrary()
        }],
        /**
         * Overflow
         * @see https://tailwindcss.com/docs/overflow
         */
        overflow: [{
          overflow: scaleOverflow()
        }],
        /**
         * Overflow X
         * @see https://tailwindcss.com/docs/overflow
         */
        "overflow-x": [{
          "overflow-x": scaleOverflow()
        }],
        /**
         * Overflow Y
         * @see https://tailwindcss.com/docs/overflow
         */
        "overflow-y": [{
          "overflow-y": scaleOverflow()
        }],
        /**
         * Overscroll Behavior
         * @see https://tailwindcss.com/docs/overscroll-behavior
         */
        overscroll: [{
          overscroll: scaleOverscroll()
        }],
        /**
         * Overscroll Behavior X
         * @see https://tailwindcss.com/docs/overscroll-behavior
         */
        "overscroll-x": [{
          "overscroll-x": scaleOverscroll()
        }],
        /**
         * Overscroll Behavior Y
         * @see https://tailwindcss.com/docs/overscroll-behavior
         */
        "overscroll-y": [{
          "overscroll-y": scaleOverscroll()
        }],
        /**
         * Position
         * @see https://tailwindcss.com/docs/position
         */
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        /**
         * Inset
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        inset: [{
          inset: scaleInset()
        }],
        /**
         * Inset Inline
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-x": [{
          "inset-x": scaleInset()
        }],
        /**
         * Inset Block
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-y": [{
          "inset-y": scaleInset()
        }],
        /**
         * Inset Inline Start
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         * @todo class group will be renamed to `inset-s` in next major release
         */
        start: [{
          "inset-s": scaleInset(),
          /**
           * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
           * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
           */
          start: scaleInset()
        }],
        /**
         * Inset Inline End
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         * @todo class group will be renamed to `inset-e` in next major release
         */
        end: [{
          "inset-e": scaleInset(),
          /**
           * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
           * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
           */
          end: scaleInset()
        }],
        /**
         * Inset Block Start
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-bs": [{
          "inset-bs": scaleInset()
        }],
        /**
         * Inset Block End
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-be": [{
          "inset-be": scaleInset()
        }],
        /**
         * Top
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        top: [{
          top: scaleInset()
        }],
        /**
         * Right
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        right: [{
          right: scaleInset()
        }],
        /**
         * Bottom
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        bottom: [{
          bottom: scaleInset()
        }],
        /**
         * Left
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        left: [{
          left: scaleInset()
        }],
        /**
         * Visibility
         * @see https://tailwindcss.com/docs/visibility
         */
        visibility: ["visible", "invisible", "collapse"],
        /**
         * Z-Index
         * @see https://tailwindcss.com/docs/z-index
         */
        z: [{
          z: [isInteger, "auto", isArbitraryVariable, isArbitraryValue]
        }],
        // ------------------------
        // --- Flexbox and Grid ---
        // ------------------------
        /**
         * Flex Basis
         * @see https://tailwindcss.com/docs/flex-basis
         */
        basis: [{
          basis: [isFraction, "full", "auto", themeContainer, ...scaleUnambiguousSpacing()]
        }],
        /**
         * Flex Direction
         * @see https://tailwindcss.com/docs/flex-direction
         */
        "flex-direction": [{
          flex: ["row", "row-reverse", "col", "col-reverse"]
        }],
        /**
         * Flex Wrap
         * @see https://tailwindcss.com/docs/flex-wrap
         */
        "flex-wrap": [{
          flex: ["nowrap", "wrap", "wrap-reverse"]
        }],
        /**
         * Flex
         * @see https://tailwindcss.com/docs/flex
         */
        flex: [{
          flex: [isNumber, isFraction, "auto", "initial", "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Flex Grow
         * @see https://tailwindcss.com/docs/flex-grow
         */
        grow: [{
          grow: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Flex Shrink
         * @see https://tailwindcss.com/docs/flex-shrink
         */
        shrink: [{
          shrink: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Order
         * @see https://tailwindcss.com/docs/order
         */
        order: [{
          order: [isInteger, "first", "last", "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Grid Template Columns
         * @see https://tailwindcss.com/docs/grid-template-columns
         */
        "grid-cols": [{
          "grid-cols": scaleGridTemplateColsRows()
        }],
        /**
         * Grid Column Start / End
         * @see https://tailwindcss.com/docs/grid-column
         */
        "col-start-end": [{
          col: scaleGridColRowStartAndEnd()
        }],
        /**
         * Grid Column Start
         * @see https://tailwindcss.com/docs/grid-column
         */
        "col-start": [{
          "col-start": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Column End
         * @see https://tailwindcss.com/docs/grid-column
         */
        "col-end": [{
          "col-end": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Template Rows
         * @see https://tailwindcss.com/docs/grid-template-rows
         */
        "grid-rows": [{
          "grid-rows": scaleGridTemplateColsRows()
        }],
        /**
         * Grid Row Start / End
         * @see https://tailwindcss.com/docs/grid-row
         */
        "row-start-end": [{
          row: scaleGridColRowStartAndEnd()
        }],
        /**
         * Grid Row Start
         * @see https://tailwindcss.com/docs/grid-row
         */
        "row-start": [{
          "row-start": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Row End
         * @see https://tailwindcss.com/docs/grid-row
         */
        "row-end": [{
          "row-end": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Auto Flow
         * @see https://tailwindcss.com/docs/grid-auto-flow
         */
        "grid-flow": [{
          "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
        }],
        /**
         * Grid Auto Columns
         * @see https://tailwindcss.com/docs/grid-auto-columns
         */
        "auto-cols": [{
          "auto-cols": scaleGridAutoColsRows()
        }],
        /**
         * Grid Auto Rows
         * @see https://tailwindcss.com/docs/grid-auto-rows
         */
        "auto-rows": [{
          "auto-rows": scaleGridAutoColsRows()
        }],
        /**
         * Gap
         * @see https://tailwindcss.com/docs/gap
         */
        gap: [{
          gap: scaleUnambiguousSpacing()
        }],
        /**
         * Gap X
         * @see https://tailwindcss.com/docs/gap
         */
        "gap-x": [{
          "gap-x": scaleUnambiguousSpacing()
        }],
        /**
         * Gap Y
         * @see https://tailwindcss.com/docs/gap
         */
        "gap-y": [{
          "gap-y": scaleUnambiguousSpacing()
        }],
        /**
         * Justify Content
         * @see https://tailwindcss.com/docs/justify-content
         */
        "justify-content": [{
          justify: [...scaleAlignPrimaryAxis(), "normal"]
        }],
        /**
         * Justify Items
         * @see https://tailwindcss.com/docs/justify-items
         */
        "justify-items": [{
          "justify-items": [...scaleAlignSecondaryAxis(), "normal"]
        }],
        /**
         * Justify Self
         * @see https://tailwindcss.com/docs/justify-self
         */
        "justify-self": [{
          "justify-self": ["auto", ...scaleAlignSecondaryAxis()]
        }],
        /**
         * Align Content
         * @see https://tailwindcss.com/docs/align-content
         */
        "align-content": [{
          content: ["normal", ...scaleAlignPrimaryAxis()]
        }],
        /**
         * Align Items
         * @see https://tailwindcss.com/docs/align-items
         */
        "align-items": [{
          items: [...scaleAlignSecondaryAxis(), {
            baseline: ["", "last"]
          }]
        }],
        /**
         * Align Self
         * @see https://tailwindcss.com/docs/align-self
         */
        "align-self": [{
          self: ["auto", ...scaleAlignSecondaryAxis(), {
            baseline: ["", "last"]
          }]
        }],
        /**
         * Place Content
         * @see https://tailwindcss.com/docs/place-content
         */
        "place-content": [{
          "place-content": scaleAlignPrimaryAxis()
        }],
        /**
         * Place Items
         * @see https://tailwindcss.com/docs/place-items
         */
        "place-items": [{
          "place-items": [...scaleAlignSecondaryAxis(), "baseline"]
        }],
        /**
         * Place Self
         * @see https://tailwindcss.com/docs/place-self
         */
        "place-self": [{
          "place-self": ["auto", ...scaleAlignSecondaryAxis()]
        }],
        // Spacing
        /**
         * Padding
         * @see https://tailwindcss.com/docs/padding
         */
        p: [{
          p: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Inline
         * @see https://tailwindcss.com/docs/padding
         */
        px: [{
          px: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Block
         * @see https://tailwindcss.com/docs/padding
         */
        py: [{
          py: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Inline Start
         * @see https://tailwindcss.com/docs/padding
         */
        ps: [{
          ps: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Inline End
         * @see https://tailwindcss.com/docs/padding
         */
        pe: [{
          pe: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Block Start
         * @see https://tailwindcss.com/docs/padding
         */
        pbs: [{
          pbs: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Block End
         * @see https://tailwindcss.com/docs/padding
         */
        pbe: [{
          pbe: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Top
         * @see https://tailwindcss.com/docs/padding
         */
        pt: [{
          pt: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Right
         * @see https://tailwindcss.com/docs/padding
         */
        pr: [{
          pr: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Bottom
         * @see https://tailwindcss.com/docs/padding
         */
        pb: [{
          pb: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Left
         * @see https://tailwindcss.com/docs/padding
         */
        pl: [{
          pl: scaleUnambiguousSpacing()
        }],
        /**
         * Margin
         * @see https://tailwindcss.com/docs/margin
         */
        m: [{
          m: scaleMargin()
        }],
        /**
         * Margin Inline
         * @see https://tailwindcss.com/docs/margin
         */
        mx: [{
          mx: scaleMargin()
        }],
        /**
         * Margin Block
         * @see https://tailwindcss.com/docs/margin
         */
        my: [{
          my: scaleMargin()
        }],
        /**
         * Margin Inline Start
         * @see https://tailwindcss.com/docs/margin
         */
        ms: [{
          ms: scaleMargin()
        }],
        /**
         * Margin Inline End
         * @see https://tailwindcss.com/docs/margin
         */
        me: [{
          me: scaleMargin()
        }],
        /**
         * Margin Block Start
         * @see https://tailwindcss.com/docs/margin
         */
        mbs: [{
          mbs: scaleMargin()
        }],
        /**
         * Margin Block End
         * @see https://tailwindcss.com/docs/margin
         */
        mbe: [{
          mbe: scaleMargin()
        }],
        /**
         * Margin Top
         * @see https://tailwindcss.com/docs/margin
         */
        mt: [{
          mt: scaleMargin()
        }],
        /**
         * Margin Right
         * @see https://tailwindcss.com/docs/margin
         */
        mr: [{
          mr: scaleMargin()
        }],
        /**
         * Margin Bottom
         * @see https://tailwindcss.com/docs/margin
         */
        mb: [{
          mb: scaleMargin()
        }],
        /**
         * Margin Left
         * @see https://tailwindcss.com/docs/margin
         */
        ml: [{
          ml: scaleMargin()
        }],
        /**
         * Space Between X
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-x": [{
          "space-x": scaleUnambiguousSpacing()
        }],
        /**
         * Space Between X Reverse
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-x-reverse": ["space-x-reverse"],
        /**
         * Space Between Y
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-y": [{
          "space-y": scaleUnambiguousSpacing()
        }],
        /**
         * Space Between Y Reverse
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-y-reverse": ["space-y-reverse"],
        // --------------
        // --- Sizing ---
        // --------------
        /**
         * Size
         * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
         */
        size: [{
          size: scaleSizing()
        }],
        /**
         * Inline Size
         * @see https://tailwindcss.com/docs/inline-size
         */
        "inline-size": [{
          inline: ["auto", ...scaleSizingInline()]
        }],
        /**
         * Min-Inline Size
         * @see https://tailwindcss.com/docs/min-inline-size
         */
        "min-inline-size": [{
          "min-inline": ["auto", ...scaleSizingInline()]
        }],
        /**
         * Max-Inline Size
         * @see https://tailwindcss.com/docs/max-inline-size
         */
        "max-inline-size": [{
          "max-inline": ["none", ...scaleSizingInline()]
        }],
        /**
         * Block Size
         * @see https://tailwindcss.com/docs/block-size
         */
        "block-size": [{
          block: ["auto", ...scaleSizingBlock()]
        }],
        /**
         * Min-Block Size
         * @see https://tailwindcss.com/docs/min-block-size
         */
        "min-block-size": [{
          "min-block": ["auto", ...scaleSizingBlock()]
        }],
        /**
         * Max-Block Size
         * @see https://tailwindcss.com/docs/max-block-size
         */
        "max-block-size": [{
          "max-block": ["none", ...scaleSizingBlock()]
        }],
        /**
         * Width
         * @see https://tailwindcss.com/docs/width
         */
        w: [{
          w: [themeContainer, "screen", ...scaleSizing()]
        }],
        /**
         * Min-Width
         * @see https://tailwindcss.com/docs/min-width
         */
        "min-w": [{
          "min-w": [
            themeContainer,
            "screen",
            /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            "none",
            ...scaleSizing()
          ]
        }],
        /**
         * Max-Width
         * @see https://tailwindcss.com/docs/max-width
         */
        "max-w": [{
          "max-w": [
            themeContainer,
            "screen",
            "none",
            /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            "prose",
            /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            {
              screen: [themeBreakpoint]
            },
            ...scaleSizing()
          ]
        }],
        /**
         * Height
         * @see https://tailwindcss.com/docs/height
         */
        h: [{
          h: ["screen", "lh", ...scaleSizing()]
        }],
        /**
         * Min-Height
         * @see https://tailwindcss.com/docs/min-height
         */
        "min-h": [{
          "min-h": ["screen", "lh", "none", ...scaleSizing()]
        }],
        /**
         * Max-Height
         * @see https://tailwindcss.com/docs/max-height
         */
        "max-h": [{
          "max-h": ["screen", "lh", "none", ...scaleSizing()]
        }],
        // ------------------
        // --- Typography ---
        // ------------------
        /**
         * Font Size
         * @see https://tailwindcss.com/docs/font-size
         */
        "font-size": [{
          text: ["base", themeText, isArbitraryVariableLength, isArbitraryLength]
        }],
        /**
         * Font Smoothing
         * @see https://tailwindcss.com/docs/font-smoothing
         */
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        /**
         * Font Style
         * @see https://tailwindcss.com/docs/font-style
         */
        "font-style": ["italic", "not-italic"],
        /**
         * Font Weight
         * @see https://tailwindcss.com/docs/font-weight
         */
        "font-weight": [{
          font: [themeFontWeight, isArbitraryVariableWeight, isArbitraryWeight]
        }],
        /**
         * Font Stretch
         * @see https://tailwindcss.com/docs/font-stretch
         */
        "font-stretch": [{
          "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", isPercent, isArbitraryValue]
        }],
        /**
         * Font Family
         * @see https://tailwindcss.com/docs/font-family
         */
        "font-family": [{
          font: [isArbitraryVariableFamilyName, isArbitraryFamilyName, themeFont]
        }],
        /**
         * Font Feature Settings
         * @see https://tailwindcss.com/docs/font-feature-settings
         */
        "font-features": [{
          "font-features": [isArbitraryValue]
        }],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-normal": ["normal-nums"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-ordinal": ["ordinal"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-slashed-zero": ["slashed-zero"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        /**
         * Letter Spacing
         * @see https://tailwindcss.com/docs/letter-spacing
         */
        tracking: [{
          tracking: [themeTracking, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Line Clamp
         * @see https://tailwindcss.com/docs/line-clamp
         */
        "line-clamp": [{
          "line-clamp": [isNumber, "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Line Height
         * @see https://tailwindcss.com/docs/line-height
         */
        leading: [{
          leading: [
            "none",
            /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            themeLeading,
            ...scaleUnambiguousSpacing()
          ]
        }],
        /**
         * List Style Image
         * @see https://tailwindcss.com/docs/list-style-image
         */
        "list-image": [{
          "list-image": ["none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * List Style Position
         * @see https://tailwindcss.com/docs/list-style-position
         */
        "list-style-position": [{
          list: ["inside", "outside"]
        }],
        /**
         * List Style Type
         * @see https://tailwindcss.com/docs/list-style-type
         */
        "list-style-type": [{
          list: ["disc", "decimal", "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Text Alignment
         * @see https://tailwindcss.com/docs/text-align
         */
        "text-alignment": [{
          text: ["left", "center", "right", "justify", "start", "end"]
        }],
        /**
         * Placeholder Color
         * @deprecated since Tailwind CSS v3.0.0
         * @see https://v3.tailwindcss.com/docs/placeholder-color
         */
        "placeholder-color": [{
          placeholder: scaleColor()
        }],
        /**
         * Text Color
         * @see https://tailwindcss.com/docs/text-color
         */
        "text-color": [{
          text: scaleColor()
        }],
        /**
         * Text Decoration
         * @see https://tailwindcss.com/docs/text-decoration
         */
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        /**
         * Text Decoration Style
         * @see https://tailwindcss.com/docs/text-decoration-style
         */
        "text-decoration-style": [{
          decoration: [...scaleLineStyle(), "wavy"]
        }],
        /**
         * Text Decoration Thickness
         * @see https://tailwindcss.com/docs/text-decoration-thickness
         */
        "text-decoration-thickness": [{
          decoration: [isNumber, "from-font", "auto", isArbitraryVariableLength, isArbitraryVariablePosition, isArbitraryLength]
        }],
        /**
         * Text Decoration Color
         * @see https://tailwindcss.com/docs/text-decoration-color
         */
        "text-decoration-color": [{
          decoration: scaleColor()
        }],
        /**
         * Text Underline Offset
         * @see https://tailwindcss.com/docs/text-underline-offset
         */
        "underline-offset": [{
          "underline-offset": [isNumber, "auto", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Text Transform
         * @see https://tailwindcss.com/docs/text-transform
         */
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        /**
         * Text Overflow
         * @see https://tailwindcss.com/docs/text-overflow
         */
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        /**
         * Text Wrap
         * @see https://tailwindcss.com/docs/text-wrap
         */
        "text-wrap": [{
          text: ["wrap", "nowrap", "balance", "pretty"]
        }],
        /**
         * Text Indent
         * @see https://tailwindcss.com/docs/text-indent
         */
        indent: [{
          indent: scaleUnambiguousSpacing()
        }],
        /**
         * Tab Size
         * @see https://tailwindcss.com/docs/tab-size
         */
        "tab-size": [{
          tab: [isInteger, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Vertical Alignment
         * @see https://tailwindcss.com/docs/vertical-align
         */
        "vertical-align": [{
          align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Whitespace
         * @see https://tailwindcss.com/docs/whitespace
         */
        whitespace: [{
          whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
        }],
        /**
         * Word Break
         * @see https://tailwindcss.com/docs/word-break
         */
        break: [{
          break: ["normal", "words", "all", "keep"]
        }],
        /**
         * Overflow Wrap
         * @see https://tailwindcss.com/docs/overflow-wrap
         */
        wrap: [{
          wrap: ["break-word", "anywhere", "normal"]
        }],
        /**
         * Hyphens
         * @see https://tailwindcss.com/docs/hyphens
         */
        hyphens: [{
          hyphens: ["none", "manual", "auto"]
        }],
        /**
         * Content
         * @see https://tailwindcss.com/docs/content
         */
        content: [{
          content: ["none", isArbitraryVariable, isArbitraryValue]
        }],
        // -------------------
        // --- Backgrounds ---
        // -------------------
        /**
         * Background Attachment
         * @see https://tailwindcss.com/docs/background-attachment
         */
        "bg-attachment": [{
          bg: ["fixed", "local", "scroll"]
        }],
        /**
         * Background Clip
         * @see https://tailwindcss.com/docs/background-clip
         */
        "bg-clip": [{
          "bg-clip": ["border", "padding", "content", "text"]
        }],
        /**
         * Background Origin
         * @see https://tailwindcss.com/docs/background-origin
         */
        "bg-origin": [{
          "bg-origin": ["border", "padding", "content"]
        }],
        /**
         * Background Position
         * @see https://tailwindcss.com/docs/background-position
         */
        "bg-position": [{
          bg: scaleBgPosition()
        }],
        /**
         * Background Repeat
         * @see https://tailwindcss.com/docs/background-repeat
         */
        "bg-repeat": [{
          bg: scaleBgRepeat()
        }],
        /**
         * Background Size
         * @see https://tailwindcss.com/docs/background-size
         */
        "bg-size": [{
          bg: scaleBgSize()
        }],
        /**
         * Background Image
         * @see https://tailwindcss.com/docs/background-image
         */
        "bg-image": [{
          bg: ["none", {
            linear: [{
              to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
            }, isInteger, isArbitraryVariable, isArbitraryValue],
            radial: ["", isArbitraryVariable, isArbitraryValue],
            conic: ["", isInteger, isArbitraryVariable, isArbitraryValue]
          }, isArbitraryVariableImage, isArbitraryImage]
        }],
        /**
         * Background Color
         * @see https://tailwindcss.com/docs/background-color
         */
        "bg-color": [{
          bg: scaleColor()
        }],
        /**
         * Gradient Color Stops From Position
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-from-pos": [{
          from: scaleGradientStopPosition()
        }],
        /**
         * Gradient Color Stops Via Position
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-via-pos": [{
          via: scaleGradientStopPosition()
        }],
        /**
         * Gradient Color Stops To Position
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-to-pos": [{
          to: scaleGradientStopPosition()
        }],
        /**
         * Gradient Color Stops From
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-from": [{
          from: scaleColor()
        }],
        /**
         * Gradient Color Stops Via
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-via": [{
          via: scaleColor()
        }],
        /**
         * Gradient Color Stops To
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-to": [{
          to: scaleColor()
        }],
        // ---------------
        // --- Borders ---
        // ---------------
        /**
         * Border Radius
         * @see https://tailwindcss.com/docs/border-radius
         */
        rounded: [{
          rounded: scaleRadius()
        }],
        /**
         * Border Radius Start
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-s": [{
          "rounded-s": scaleRadius()
        }],
        /**
         * Border Radius End
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-e": [{
          "rounded-e": scaleRadius()
        }],
        /**
         * Border Radius Top
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-t": [{
          "rounded-t": scaleRadius()
        }],
        /**
         * Border Radius Right
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-r": [{
          "rounded-r": scaleRadius()
        }],
        /**
         * Border Radius Bottom
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-b": [{
          "rounded-b": scaleRadius()
        }],
        /**
         * Border Radius Left
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-l": [{
          "rounded-l": scaleRadius()
        }],
        /**
         * Border Radius Start Start
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-ss": [{
          "rounded-ss": scaleRadius()
        }],
        /**
         * Border Radius Start End
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-se": [{
          "rounded-se": scaleRadius()
        }],
        /**
         * Border Radius End End
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-ee": [{
          "rounded-ee": scaleRadius()
        }],
        /**
         * Border Radius End Start
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-es": [{
          "rounded-es": scaleRadius()
        }],
        /**
         * Border Radius Top Left
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-tl": [{
          "rounded-tl": scaleRadius()
        }],
        /**
         * Border Radius Top Right
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-tr": [{
          "rounded-tr": scaleRadius()
        }],
        /**
         * Border Radius Bottom Right
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-br": [{
          "rounded-br": scaleRadius()
        }],
        /**
         * Border Radius Bottom Left
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-bl": [{
          "rounded-bl": scaleRadius()
        }],
        /**
         * Border Width
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w": [{
          border: scaleBorderWidth()
        }],
        /**
         * Border Width Inline
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-x": [{
          "border-x": scaleBorderWidth()
        }],
        /**
         * Border Width Block
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-y": [{
          "border-y": scaleBorderWidth()
        }],
        /**
         * Border Width Inline Start
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-s": [{
          "border-s": scaleBorderWidth()
        }],
        /**
         * Border Width Inline End
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-e": [{
          "border-e": scaleBorderWidth()
        }],
        /**
         * Border Width Block Start
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-bs": [{
          "border-bs": scaleBorderWidth()
        }],
        /**
         * Border Width Block End
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-be": [{
          "border-be": scaleBorderWidth()
        }],
        /**
         * Border Width Top
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-t": [{
          "border-t": scaleBorderWidth()
        }],
        /**
         * Border Width Right
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-r": [{
          "border-r": scaleBorderWidth()
        }],
        /**
         * Border Width Bottom
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-b": [{
          "border-b": scaleBorderWidth()
        }],
        /**
         * Border Width Left
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-l": [{
          "border-l": scaleBorderWidth()
        }],
        /**
         * Divide Width X
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-x": [{
          "divide-x": scaleBorderWidth()
        }],
        /**
         * Divide Width X Reverse
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-x-reverse": ["divide-x-reverse"],
        /**
         * Divide Width Y
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-y": [{
          "divide-y": scaleBorderWidth()
        }],
        /**
         * Divide Width Y Reverse
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-y-reverse": ["divide-y-reverse"],
        /**
         * Border Style
         * @see https://tailwindcss.com/docs/border-style
         */
        "border-style": [{
          border: [...scaleLineStyle(), "hidden", "none"]
        }],
        /**
         * Divide Style
         * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
         */
        "divide-style": [{
          divide: [...scaleLineStyle(), "hidden", "none"]
        }],
        /**
         * Border Color
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color": [{
          border: scaleColor()
        }],
        /**
         * Border Color Inline
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-x": [{
          "border-x": scaleColor()
        }],
        /**
         * Border Color Block
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-y": [{
          "border-y": scaleColor()
        }],
        /**
         * Border Color Inline Start
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-s": [{
          "border-s": scaleColor()
        }],
        /**
         * Border Color Inline End
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-e": [{
          "border-e": scaleColor()
        }],
        /**
         * Border Color Block Start
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-bs": [{
          "border-bs": scaleColor()
        }],
        /**
         * Border Color Block End
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-be": [{
          "border-be": scaleColor()
        }],
        /**
         * Border Color Top
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-t": [{
          "border-t": scaleColor()
        }],
        /**
         * Border Color Right
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-r": [{
          "border-r": scaleColor()
        }],
        /**
         * Border Color Bottom
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-b": [{
          "border-b": scaleColor()
        }],
        /**
         * Border Color Left
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-l": [{
          "border-l": scaleColor()
        }],
        /**
         * Divide Color
         * @see https://tailwindcss.com/docs/divide-color
         */
        "divide-color": [{
          divide: scaleColor()
        }],
        /**
         * Outline Style
         * @see https://tailwindcss.com/docs/outline-style
         */
        "outline-style": [{
          outline: [...scaleLineStyle(), "none", "hidden"]
        }],
        /**
         * Outline Offset
         * @see https://tailwindcss.com/docs/outline-offset
         */
        "outline-offset": [{
          "outline-offset": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Outline Width
         * @see https://tailwindcss.com/docs/outline-width
         */
        "outline-w": [{
          outline: ["", isNumber, isArbitraryVariableLength, isArbitraryLength]
        }],
        /**
         * Outline Color
         * @see https://tailwindcss.com/docs/outline-color
         */
        "outline-color": [{
          outline: scaleColor()
        }],
        // ---------------
        // --- Effects ---
        // ---------------
        /**
         * Box Shadow
         * @see https://tailwindcss.com/docs/box-shadow
         */
        shadow: [{
          shadow: [
            // Deprecated since Tailwind CSS v4.0.0
            "",
            // Deprecated since Tailwind CSS v4.0.0
            "inner",
            "none",
            themeShadow,
            isArbitraryVariableShadow,
            isArbitraryShadow
          ]
        }],
        /**
         * Box Shadow Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
         */
        "shadow-color": [{
          shadow: scaleColor()
        }],
        /**
         * Inset Box Shadow
         * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
         */
        "inset-shadow": [{
          "inset-shadow": ["none", themeInsetShadow, isArbitraryVariableShadow, isArbitraryShadow]
        }],
        /**
         * Inset Box Shadow Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
         */
        "inset-shadow-color": [{
          "inset-shadow": scaleColor()
        }],
        /**
         * Ring Width
         * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
         */
        "ring-w": [{
          ring: scaleBorderWidth()
        }],
        /**
         * Ring Width Inset
         * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
         * @deprecated since Tailwind CSS v4.0.0
         * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
         */
        "ring-w-inset": ["ring-inset"],
        /**
         * Ring Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
         */
        "ring-color": [{
          ring: scaleColor()
        }],
        /**
         * Ring Offset Width
         * @see https://v3.tailwindcss.com/docs/ring-offset-width
         * @deprecated since Tailwind CSS v4.0.0
         * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
         */
        "ring-offset-w": [{
          "ring-offset": [isNumber, isArbitraryLength]
        }],
        /**
         * Ring Offset Color
         * @see https://v3.tailwindcss.com/docs/ring-offset-color
         * @deprecated since Tailwind CSS v4.0.0
         * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
         */
        "ring-offset-color": [{
          "ring-offset": scaleColor()
        }],
        /**
         * Inset Ring Width
         * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
         */
        "inset-ring-w": [{
          "inset-ring": scaleBorderWidth()
        }],
        /**
         * Inset Ring Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
         */
        "inset-ring-color": [{
          "inset-ring": scaleColor()
        }],
        /**
         * Text Shadow
         * @see https://tailwindcss.com/docs/text-shadow
         */
        "text-shadow": [{
          "text-shadow": ["none", themeTextShadow, isArbitraryVariableShadow, isArbitraryShadow]
        }],
        /**
         * Text Shadow Color
         * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
         */
        "text-shadow-color": [{
          "text-shadow": scaleColor()
        }],
        /**
         * Opacity
         * @see https://tailwindcss.com/docs/opacity
         */
        opacity: [{
          opacity: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Mix Blend Mode
         * @see https://tailwindcss.com/docs/mix-blend-mode
         */
        "mix-blend": [{
          "mix-blend": [...scaleBlendMode(), "plus-darker", "plus-lighter"]
        }],
        /**
         * Background Blend Mode
         * @see https://tailwindcss.com/docs/background-blend-mode
         */
        "bg-blend": [{
          "bg-blend": scaleBlendMode()
        }],
        /**
         * Mask Clip
         * @see https://tailwindcss.com/docs/mask-clip
         */
        "mask-clip": [{
          "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
        }, "mask-no-clip"],
        /**
         * Mask Composite
         * @see https://tailwindcss.com/docs/mask-composite
         */
        "mask-composite": [{
          mask: ["add", "subtract", "intersect", "exclude"]
        }],
        /**
         * Mask Image
         * @see https://tailwindcss.com/docs/mask-image
         */
        "mask-image-linear-pos": [{
          "mask-linear": [isNumber]
        }],
        "mask-image-linear-from-pos": [{
          "mask-linear-from": scaleMaskImagePosition()
        }],
        "mask-image-linear-to-pos": [{
          "mask-linear-to": scaleMaskImagePosition()
        }],
        "mask-image-linear-from-color": [{
          "mask-linear-from": scaleColor()
        }],
        "mask-image-linear-to-color": [{
          "mask-linear-to": scaleColor()
        }],
        "mask-image-t-from-pos": [{
          "mask-t-from": scaleMaskImagePosition()
        }],
        "mask-image-t-to-pos": [{
          "mask-t-to": scaleMaskImagePosition()
        }],
        "mask-image-t-from-color": [{
          "mask-t-from": scaleColor()
        }],
        "mask-image-t-to-color": [{
          "mask-t-to": scaleColor()
        }],
        "mask-image-r-from-pos": [{
          "mask-r-from": scaleMaskImagePosition()
        }],
        "mask-image-r-to-pos": [{
          "mask-r-to": scaleMaskImagePosition()
        }],
        "mask-image-r-from-color": [{
          "mask-r-from": scaleColor()
        }],
        "mask-image-r-to-color": [{
          "mask-r-to": scaleColor()
        }],
        "mask-image-b-from-pos": [{
          "mask-b-from": scaleMaskImagePosition()
        }],
        "mask-image-b-to-pos": [{
          "mask-b-to": scaleMaskImagePosition()
        }],
        "mask-image-b-from-color": [{
          "mask-b-from": scaleColor()
        }],
        "mask-image-b-to-color": [{
          "mask-b-to": scaleColor()
        }],
        "mask-image-l-from-pos": [{
          "mask-l-from": scaleMaskImagePosition()
        }],
        "mask-image-l-to-pos": [{
          "mask-l-to": scaleMaskImagePosition()
        }],
        "mask-image-l-from-color": [{
          "mask-l-from": scaleColor()
        }],
        "mask-image-l-to-color": [{
          "mask-l-to": scaleColor()
        }],
        "mask-image-x-from-pos": [{
          "mask-x-from": scaleMaskImagePosition()
        }],
        "mask-image-x-to-pos": [{
          "mask-x-to": scaleMaskImagePosition()
        }],
        "mask-image-x-from-color": [{
          "mask-x-from": scaleColor()
        }],
        "mask-image-x-to-color": [{
          "mask-x-to": scaleColor()
        }],
        "mask-image-y-from-pos": [{
          "mask-y-from": scaleMaskImagePosition()
        }],
        "mask-image-y-to-pos": [{
          "mask-y-to": scaleMaskImagePosition()
        }],
        "mask-image-y-from-color": [{
          "mask-y-from": scaleColor()
        }],
        "mask-image-y-to-color": [{
          "mask-y-to": scaleColor()
        }],
        "mask-image-radial": [{
          "mask-radial": [isArbitraryVariable, isArbitraryValue]
        }],
        "mask-image-radial-from-pos": [{
          "mask-radial-from": scaleMaskImagePosition()
        }],
        "mask-image-radial-to-pos": [{
          "mask-radial-to": scaleMaskImagePosition()
        }],
        "mask-image-radial-from-color": [{
          "mask-radial-from": scaleColor()
        }],
        "mask-image-radial-to-color": [{
          "mask-radial-to": scaleColor()
        }],
        "mask-image-radial-shape": [{
          mask: ["circle", "ellipse"]
        }],
        "mask-image-radial-size": [{
          "mask-radial": [{
            closest: ["side", "corner"],
            farthest: ["side", "corner"]
          }]
        }],
        "mask-image-radial-pos": [{
          "mask-radial-at": scalePosition()
        }],
        "mask-image-conic-pos": [{
          "mask-conic": [isNumber]
        }],
        "mask-image-conic-from-pos": [{
          "mask-conic-from": scaleMaskImagePosition()
        }],
        "mask-image-conic-to-pos": [{
          "mask-conic-to": scaleMaskImagePosition()
        }],
        "mask-image-conic-from-color": [{
          "mask-conic-from": scaleColor()
        }],
        "mask-image-conic-to-color": [{
          "mask-conic-to": scaleColor()
        }],
        /**
         * Mask Mode
         * @see https://tailwindcss.com/docs/mask-mode
         */
        "mask-mode": [{
          mask: ["alpha", "luminance", "match"]
        }],
        /**
         * Mask Origin
         * @see https://tailwindcss.com/docs/mask-origin
         */
        "mask-origin": [{
          "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
        }],
        /**
         * Mask Position
         * @see https://tailwindcss.com/docs/mask-position
         */
        "mask-position": [{
          mask: scaleBgPosition()
        }],
        /**
         * Mask Repeat
         * @see https://tailwindcss.com/docs/mask-repeat
         */
        "mask-repeat": [{
          mask: scaleBgRepeat()
        }],
        /**
         * Mask Size
         * @see https://tailwindcss.com/docs/mask-size
         */
        "mask-size": [{
          mask: scaleBgSize()
        }],
        /**
         * Mask Type
         * @see https://tailwindcss.com/docs/mask-type
         */
        "mask-type": [{
          "mask-type": ["alpha", "luminance"]
        }],
        /**
         * Mask Image
         * @see https://tailwindcss.com/docs/mask-image
         */
        "mask-image": [{
          mask: ["none", isArbitraryVariable, isArbitraryValue]
        }],
        // ---------------
        // --- Filters ---
        // ---------------
        /**
         * Filter
         * @see https://tailwindcss.com/docs/filter
         */
        filter: [{
          filter: [
            // Deprecated since Tailwind CSS v3.0.0
            "",
            "none",
            isArbitraryVariable,
            isArbitraryValue
          ]
        }],
        /**
         * Blur
         * @see https://tailwindcss.com/docs/blur
         */
        blur: [{
          blur: scaleBlur()
        }],
        /**
         * Brightness
         * @see https://tailwindcss.com/docs/brightness
         */
        brightness: [{
          brightness: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Contrast
         * @see https://tailwindcss.com/docs/contrast
         */
        contrast: [{
          contrast: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Drop Shadow
         * @see https://tailwindcss.com/docs/drop-shadow
         */
        "drop-shadow": [{
          "drop-shadow": [
            // Deprecated since Tailwind CSS v4.0.0
            "",
            "none",
            themeDropShadow,
            isArbitraryVariableShadow,
            isArbitraryShadow
          ]
        }],
        /**
         * Drop Shadow Color
         * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
         */
        "drop-shadow-color": [{
          "drop-shadow": scaleColor()
        }],
        /**
         * Grayscale
         * @see https://tailwindcss.com/docs/grayscale
         */
        grayscale: [{
          grayscale: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Hue Rotate
         * @see https://tailwindcss.com/docs/hue-rotate
         */
        "hue-rotate": [{
          "hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Invert
         * @see https://tailwindcss.com/docs/invert
         */
        invert: [{
          invert: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Saturate
         * @see https://tailwindcss.com/docs/saturate
         */
        saturate: [{
          saturate: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Sepia
         * @see https://tailwindcss.com/docs/sepia
         */
        sepia: [{
          sepia: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Filter
         * @see https://tailwindcss.com/docs/backdrop-filter
         */
        "backdrop-filter": [{
          "backdrop-filter": [
            // Deprecated since Tailwind CSS v3.0.0
            "",
            "none",
            isArbitraryVariable,
            isArbitraryValue
          ]
        }],
        /**
         * Backdrop Blur
         * @see https://tailwindcss.com/docs/backdrop-blur
         */
        "backdrop-blur": [{
          "backdrop-blur": scaleBlur()
        }],
        /**
         * Backdrop Brightness
         * @see https://tailwindcss.com/docs/backdrop-brightness
         */
        "backdrop-brightness": [{
          "backdrop-brightness": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Contrast
         * @see https://tailwindcss.com/docs/backdrop-contrast
         */
        "backdrop-contrast": [{
          "backdrop-contrast": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Grayscale
         * @see https://tailwindcss.com/docs/backdrop-grayscale
         */
        "backdrop-grayscale": [{
          "backdrop-grayscale": ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Hue Rotate
         * @see https://tailwindcss.com/docs/backdrop-hue-rotate
         */
        "backdrop-hue-rotate": [{
          "backdrop-hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Invert
         * @see https://tailwindcss.com/docs/backdrop-invert
         */
        "backdrop-invert": [{
          "backdrop-invert": ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Opacity
         * @see https://tailwindcss.com/docs/backdrop-opacity
         */
        "backdrop-opacity": [{
          "backdrop-opacity": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Saturate
         * @see https://tailwindcss.com/docs/backdrop-saturate
         */
        "backdrop-saturate": [{
          "backdrop-saturate": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Sepia
         * @see https://tailwindcss.com/docs/backdrop-sepia
         */
        "backdrop-sepia": [{
          "backdrop-sepia": ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        // --------------
        // --- Tables ---
        // --------------
        /**
         * Border Collapse
         * @see https://tailwindcss.com/docs/border-collapse
         */
        "border-collapse": [{
          border: ["collapse", "separate"]
        }],
        /**
         * Border Spacing
         * @see https://tailwindcss.com/docs/border-spacing
         */
        "border-spacing": [{
          "border-spacing": scaleUnambiguousSpacing()
        }],
        /**
         * Border Spacing X
         * @see https://tailwindcss.com/docs/border-spacing
         */
        "border-spacing-x": [{
          "border-spacing-x": scaleUnambiguousSpacing()
        }],
        /**
         * Border Spacing Y
         * @see https://tailwindcss.com/docs/border-spacing
         */
        "border-spacing-y": [{
          "border-spacing-y": scaleUnambiguousSpacing()
        }],
        /**
         * Table Layout
         * @see https://tailwindcss.com/docs/table-layout
         */
        "table-layout": [{
          table: ["auto", "fixed"]
        }],
        /**
         * Caption Side
         * @see https://tailwindcss.com/docs/caption-side
         */
        caption: [{
          caption: ["top", "bottom"]
        }],
        // ---------------------------------
        // --- Transitions and Animation ---
        // ---------------------------------
        /**
         * Transition Property
         * @see https://tailwindcss.com/docs/transition-property
         */
        transition: [{
          transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Transition Behavior
         * @see https://tailwindcss.com/docs/transition-behavior
         */
        "transition-behavior": [{
          transition: ["normal", "discrete"]
        }],
        /**
         * Transition Duration
         * @see https://tailwindcss.com/docs/transition-duration
         */
        duration: [{
          duration: [isNumber, "initial", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Transition Timing Function
         * @see https://tailwindcss.com/docs/transition-timing-function
         */
        ease: [{
          ease: ["linear", "initial", themeEase, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Transition Delay
         * @see https://tailwindcss.com/docs/transition-delay
         */
        delay: [{
          delay: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Animation
         * @see https://tailwindcss.com/docs/animation
         */
        animate: [{
          animate: ["none", themeAnimate, isArbitraryVariable, isArbitraryValue]
        }],
        // ------------------
        // --- Transforms ---
        // ------------------
        /**
         * Backface Visibility
         * @see https://tailwindcss.com/docs/backface-visibility
         */
        backface: [{
          backface: ["hidden", "visible"]
        }],
        /**
         * Perspective
         * @see https://tailwindcss.com/docs/perspective
         */
        perspective: [{
          perspective: [themePerspective, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Perspective Origin
         * @see https://tailwindcss.com/docs/perspective-origin
         */
        "perspective-origin": [{
          "perspective-origin": scalePositionWithArbitrary()
        }],
        /**
         * Rotate
         * @see https://tailwindcss.com/docs/rotate
         */
        rotate: [{
          rotate: scaleRotate()
        }],
        /**
         * Rotate X
         * @see https://tailwindcss.com/docs/rotate
         */
        "rotate-x": [{
          "rotate-x": scaleRotate()
        }],
        /**
         * Rotate Y
         * @see https://tailwindcss.com/docs/rotate
         */
        "rotate-y": [{
          "rotate-y": scaleRotate()
        }],
        /**
         * Rotate Z
         * @see https://tailwindcss.com/docs/rotate
         */
        "rotate-z": [{
          "rotate-z": scaleRotate()
        }],
        /**
         * Scale
         * @see https://tailwindcss.com/docs/scale
         */
        scale: [{
          scale: scaleScale()
        }],
        /**
         * Scale X
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-x": [{
          "scale-x": scaleScale()
        }],
        /**
         * Scale Y
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-y": [{
          "scale-y": scaleScale()
        }],
        /**
         * Scale Z
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-z": [{
          "scale-z": scaleScale()
        }],
        /**
         * Scale 3D
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-3d": ["scale-3d"],
        /**
         * Skew
         * @see https://tailwindcss.com/docs/skew
         */
        skew: [{
          skew: scaleSkew()
        }],
        /**
         * Skew X
         * @see https://tailwindcss.com/docs/skew
         */
        "skew-x": [{
          "skew-x": scaleSkew()
        }],
        /**
         * Skew Y
         * @see https://tailwindcss.com/docs/skew
         */
        "skew-y": [{
          "skew-y": scaleSkew()
        }],
        /**
         * Transform
         * @see https://tailwindcss.com/docs/transform
         */
        transform: [{
          transform: [isArbitraryVariable, isArbitraryValue, "", "none", "gpu", "cpu"]
        }],
        /**
         * Transform Origin
         * @see https://tailwindcss.com/docs/transform-origin
         */
        "transform-origin": [{
          origin: scalePositionWithArbitrary()
        }],
        /**
         * Transform Style
         * @see https://tailwindcss.com/docs/transform-style
         */
        "transform-style": [{
          transform: ["3d", "flat"]
        }],
        /**
         * Translate
         * @see https://tailwindcss.com/docs/translate
         */
        translate: [{
          translate: scaleTranslate()
        }],
        /**
         * Translate X
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-x": [{
          "translate-x": scaleTranslate()
        }],
        /**
         * Translate Y
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-y": [{
          "translate-y": scaleTranslate()
        }],
        /**
         * Translate Z
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-z": [{
          "translate-z": scaleTranslate()
        }],
        /**
         * Translate None
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-none": ["translate-none"],
        /**
         * Zoom
         * @see https://tailwindcss.com/docs/zoom
         */
        zoom: [{
          zoom: [isInteger, isArbitraryVariable, isArbitraryValue]
        }],
        // ---------------------
        // --- Interactivity ---
        // ---------------------
        /**
         * Accent Color
         * @see https://tailwindcss.com/docs/accent-color
         */
        accent: [{
          accent: scaleColor()
        }],
        /**
         * Appearance
         * @see https://tailwindcss.com/docs/appearance
         */
        appearance: [{
          appearance: ["none", "auto"]
        }],
        /**
         * Caret Color
         * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
         */
        "caret-color": [{
          caret: scaleColor()
        }],
        /**
         * Color Scheme
         * @see https://tailwindcss.com/docs/color-scheme
         */
        "color-scheme": [{
          scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
        }],
        /**
         * Cursor
         * @see https://tailwindcss.com/docs/cursor
         */
        cursor: [{
          cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Field Sizing
         * @see https://tailwindcss.com/docs/field-sizing
         */
        "field-sizing": [{
          "field-sizing": ["fixed", "content"]
        }],
        /**
         * Pointer Events
         * @see https://tailwindcss.com/docs/pointer-events
         */
        "pointer-events": [{
          "pointer-events": ["auto", "none"]
        }],
        /**
         * Resize
         * @see https://tailwindcss.com/docs/resize
         */
        resize: [{
          resize: ["none", "", "y", "x"]
        }],
        /**
         * Scroll Behavior
         * @see https://tailwindcss.com/docs/scroll-behavior
         */
        "scroll-behavior": [{
          scroll: ["auto", "smooth"]
        }],
        /**
         * Scrollbar Thumb Color
         * @see https://tailwindcss.com/docs/scrollbar-color
         */
        "scrollbar-thumb-color": [{
          "scrollbar-thumb": scaleColor()
        }],
        /**
         * Scrollbar Track Color
         * @see https://tailwindcss.com/docs/scrollbar-color
         */
        "scrollbar-track-color": [{
          "scrollbar-track": scaleColor()
        }],
        /**
         * Scrollbar Gutter
         * @see https://tailwindcss.com/docs/scrollbar-gutter
         */
        "scrollbar-gutter": [{
          "scrollbar-gutter": ["auto", "stable", "both"]
        }],
        /**
         * Scrollbar Width
         * @see https://tailwindcss.com/docs/scrollbar-width
         */
        "scrollbar-w": [{
          scrollbar: ["auto", "thin", "none"]
        }],
        /**
         * Scroll Margin
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-m": [{
          "scroll-m": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Inline
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mx": [{
          "scroll-mx": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Block
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-my": [{
          "scroll-my": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Inline Start
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-ms": [{
          "scroll-ms": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Inline End
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-me": [{
          "scroll-me": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Block Start
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mbs": [{
          "scroll-mbs": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Block End
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mbe": [{
          "scroll-mbe": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Top
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mt": [{
          "scroll-mt": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Right
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mr": [{
          "scroll-mr": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Bottom
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mb": [{
          "scroll-mb": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Left
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-ml": [{
          "scroll-ml": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-p": [{
          "scroll-p": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Inline
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-px": [{
          "scroll-px": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Block
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-py": [{
          "scroll-py": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Inline Start
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-ps": [{
          "scroll-ps": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Inline End
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pe": [{
          "scroll-pe": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Block Start
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pbs": [{
          "scroll-pbs": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Block End
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pbe": [{
          "scroll-pbe": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Top
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pt": [{
          "scroll-pt": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Right
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pr": [{
          "scroll-pr": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Bottom
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pb": [{
          "scroll-pb": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Left
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pl": [{
          "scroll-pl": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Snap Align
         * @see https://tailwindcss.com/docs/scroll-snap-align
         */
        "snap-align": [{
          snap: ["start", "end", "center", "align-none"]
        }],
        /**
         * Scroll Snap Stop
         * @see https://tailwindcss.com/docs/scroll-snap-stop
         */
        "snap-stop": [{
          snap: ["normal", "always"]
        }],
        /**
         * Scroll Snap Type
         * @see https://tailwindcss.com/docs/scroll-snap-type
         */
        "snap-type": [{
          snap: ["none", "x", "y", "both"]
        }],
        /**
         * Scroll Snap Type Strictness
         * @see https://tailwindcss.com/docs/scroll-snap-type
         */
        "snap-strictness": [{
          snap: ["mandatory", "proximity"]
        }],
        /**
         * Touch Action
         * @see https://tailwindcss.com/docs/touch-action
         */
        touch: [{
          touch: ["auto", "none", "manipulation"]
        }],
        /**
         * Touch Action X
         * @see https://tailwindcss.com/docs/touch-action
         */
        "touch-x": [{
          "touch-pan": ["x", "left", "right"]
        }],
        /**
         * Touch Action Y
         * @see https://tailwindcss.com/docs/touch-action
         */
        "touch-y": [{
          "touch-pan": ["y", "up", "down"]
        }],
        /**
         * Touch Action Pinch Zoom
         * @see https://tailwindcss.com/docs/touch-action
         */
        "touch-pz": ["touch-pinch-zoom"],
        /**
         * User Select
         * @see https://tailwindcss.com/docs/user-select
         */
        select: [{
          select: ["none", "text", "all", "auto"]
        }],
        /**
         * Will Change
         * @see https://tailwindcss.com/docs/will-change
         */
        "will-change": [{
          "will-change": ["auto", "scroll", "contents", "transform", isArbitraryVariable, isArbitraryValue]
        }],
        // -----------
        // --- SVG ---
        // -----------
        /**
         * Fill
         * @see https://tailwindcss.com/docs/fill
         */
        fill: [{
          fill: ["none", ...scaleColor()]
        }],
        /**
         * Stroke Width
         * @see https://tailwindcss.com/docs/stroke-width
         */
        "stroke-w": [{
          stroke: [isNumber, isArbitraryVariableLength, isArbitraryLength, isArbitraryNumber]
        }],
        /**
         * Stroke
         * @see https://tailwindcss.com/docs/stroke
         */
        stroke: [{
          stroke: ["none", ...scaleColor()]
        }],
        // ---------------------
        // --- Accessibility ---
        // ---------------------
        /**
         * Forced Color Adjust
         * @see https://tailwindcss.com/docs/forced-color-adjust
         */
        "forced-color-adjust": [{
          "forced-color-adjust": ["auto", "none"]
        }]
      },
      conflictingClassGroups: {
        "container-named": ["container-type"],
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["start", "end", "right", "left"],
        "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        "place-content": ["align-content", "justify-content"],
        "place-items": ["align-items", "justify-items"],
        "place-self": ["align-self", "justify-self"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["ps", "pe", "pr", "pl"],
        py: ["pbs", "pbe", "pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["ms", "me", "mr", "ml"],
        my: ["mbs", "mbe", "mt", "mb"],
        size: ["w", "h"],
        "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
        // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
        // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
        sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
        "not-sr": ["sr"],
        rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
        "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
        "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
        "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
        "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
        "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
        "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
        "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
        "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
        "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
        "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
        "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
        "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
        "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
        "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
        "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
        "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
        "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"]
      },
      conflictingClassGroupModifiers: {
        // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*`: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying in Tailwind's CSS.
        "font-size": ["leading"]
      },
      postfixLookupClassGroups: ["container-type"],
      orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    };
  };
  const twMerge = /* @__PURE__ */ createTailwindMerge(getDefaultConfig);
  function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for (f in e) e[f] && (n && (n += " "), n += f);
    return n;
  }
  function clsx() {
    for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
  }
  function cn(...inputs) {
    return twMerge(clsx(inputs));
  }
  const beatClockWheelWedges = [
    { id: "spotlight", label: "SPOTLIGHT", lines: ["SPOTLIGHT"], start: "#8f3e64", end: "#51243e" },
    { id: "quick-think", label: "QUICK THINK", lines: ["QUICK", "THINK"], start: "#267889", end: "#163f55" },
    { id: "wild-card", label: "WILD CARD", lines: ["WILD", "CARD"], start: "#7556a4", end: "#3b2b5d" },
    { id: "make-us-laugh", label: "MAKE US LAUGH", lines: ["MAKE US", "LAUGH"], start: "#b27648", end: "#673b25" },
    { id: "showtime", label: "SHOWTIME", lines: ["SHOWTIME"], start: "#8f3e64", end: "#51243e" },
    { id: "team-play", label: "TEAM PLAY", lines: ["TEAM", "PLAY"], start: "#267889", end: "#163f55" },
    { id: "big-finish", label: "BIG FINISH", lines: ["BIG", "FINISH"], start: "#7556a4", end: "#3b2b5d" },
    { id: "lightning", label: "LIGHTNING", lines: ["LIGHTNING"], start: "#b27648", end: "#673b25" }
  ];
  function point(angle, radius) {
    const radians = angle * Math.PI / 180;
    return { x: 320 + radius * Math.cos(radians), y: 320 + radius * Math.sin(radians) };
  }
  const BeatClockWheelArtwork = react.memo(function BeatClockWheelArtwork2() {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "svg",
      {
        viewBox: "0 0 640 640",
        className: "h-full w-full",
        style: { display: "block", width: "100%", height: "100%" },
        role: "img",
        "aria-label": "Eight-category Beat the Clock wheel",
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntime.jsxs("radialGradient", { id: "beat-clock-studio-wheel-hub", cx: "34%", cy: "24%", children: [
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0%", stopColor: "#fff0b9" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "42%", stopColor: "#f3ca68" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "100%", stopColor: "#a66d21" })
            ] }),
            /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: "beat-clock-studio-wheel-rim", x1: "0", y1: "0", x2: "1", y2: "1", children: [
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0%", stopColor: "#fff0b3" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "32%", stopColor: "#c08a32" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "62%", stopColor: "#fff0b3" }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "100%", stopColor: "#8f5d1d" })
            ] }),
            beatClockWheelWedges.map((wedge, index) => /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: `beat-clock-wheel-sector-${index}`, x1: "0", y1: "0", x2: "1", y2: "1", children: [
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0%", stopColor: wedge.start }),
              /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "100%", stopColor: wedge.end })
            ] }, wedge.id))
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "309", fill: "#180f21" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "302", fill: "url(#beat-clock-studio-wheel-rim)" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "290", fill: "#24172c", stroke: "#fff0b4", strokeOpacity: ".3", strokeWidth: "2" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "278", fill: "#33203e", stroke: "#9d6e2b", strokeWidth: "3" }),
          Array.from({ length: 16 }, (_, index) => {
            const angle = -90 + index * 22.5;
            const inner = point(angle, index % 2 === 0 ? 276 : 282);
            const outer = point(angle, 291);
            return /* @__PURE__ */ jsxRuntime.jsx(
              "line",
              {
                x1: inner.x,
                y1: inner.y,
                x2: outer.x,
                y2: outer.y,
                stroke: "#f1d398",
                strokeOpacity: index % 2 === 0 ? ".9" : ".45",
                strokeWidth: index % 2 === 0 ? "3" : "1.5",
                strokeLinecap: "round"
              },
              `tick-${index}`
            );
          }),
          beatClockWheelWedges.map((wedge, index) => {
            const start = -112.5 + index * 45;
            const end = start + 45;
            const a = point(start, 265);
            const b = point(end, 265);
            const mid = start + 22.5;
            const label = point(mid, 180);
            let textAngle = mid + 90;
            if (textAngle > 90 && textAngle < 270) textAngle -= 180;
            return /* @__PURE__ */ jsxRuntime.jsxs("g", { children: [
              /* @__PURE__ */ jsxRuntime.jsx("path", { d: `M 320 320 L ${a.x} ${a.y} A 265 265 0 0 1 ${b.x} ${b.y} Z`, fill: `url(#beat-clock-wheel-sector-${index})`, stroke: "#24162d", strokeWidth: "7" }),
              /* @__PURE__ */ jsxRuntime.jsx("path", { d: `M 320 320 L ${a.x} ${a.y} A 265 265 0 0 1 ${b.x} ${b.y} Z`, fill: "none", stroke: "#fff0bf", strokeOpacity: ".28", strokeWidth: "2" }),
              /* @__PURE__ */ jsxRuntime.jsx(
                "text",
                {
                  x: label.x,
                  y: label.y,
                  textAnchor: "middle",
                  dominantBaseline: "middle",
                  transform: `rotate(${textAngle} ${label.x} ${label.y})`,
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: "26",
                  fontWeight: "800",
                  letterSpacing: "1",
                  fill: "#fff5dd",
                  stroke: "#24162d",
                  strokeWidth: "2",
                  paintOrder: "stroke",
                  children: wedge.lines.map((line, lineIndex) => /* @__PURE__ */ jsxRuntime.jsx("tspan", { x: label.x, dy: wedge.lines.length === 1 ? 0 : lineIndex === 0 ? -11 : 22, children: line }, line))
                }
              )
            ] }, wedge.id);
          }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "75", fill: "#21142d", stroke: "url(#beat-clock-studio-wheel-rim)", strokeWidth: "10" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "59", fill: "url(#beat-clock-studio-wheel-hub)", stroke: "#fff0bb", strokeOpacity: ".8", strokeWidth: "2" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "47", fill: "none", stroke: "#69431b", strokeOpacity: ".75", strokeWidth: "2" }),
          /* @__PURE__ */ jsxRuntime.jsx("text", { x: "320", y: "329", textAnchor: "middle", fill: "#2b1b35", fontFamily: "Bowlby One, sans-serif", fontSize: "26", letterSpacing: ".5", children: "FGN" }),
          /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "320", cy: "320", r: "291", fill: "none", stroke: "#fff5d3", strokeOpacity: ".65", strokeWidth: "3" })
        ]
      }
    );
  });
  const BEAT_CLOCK_CATEGORY_DEFINITIONS = [
    { id: "music-culture", label: "Music & Culture", target: 80 },
    { id: "cookout-family", label: "Everyday Humor", target: 75 },
    { id: "dating-drama", label: "Dating & Relationship Drama", target: 80 },
    { id: "acting-impressions", label: "Acting & Impersonations", target: 85 },
    { id: "baltimore-dmv", label: "Baltimore & DMV Edition", target: 40 },
    { id: "nostalgia", label: "Nostalgia", target: 60 },
    { id: "roast-improv", label: "Roast & Improv", target: 80 }
  ];
  const BEAT_CLOCK_CATEGORY_DISPLAY_NAMES = Object.freeze(Object.fromEntries(
    BEAT_CLOCK_CATEGORY_DEFINITIONS.map(({ id, label }) => [id, label])
  ));
  function beatClockCategoryDisplayName(categoryId) {
    return BEAT_CLOCK_CATEGORY_DISPLAY_NAMES[categoryId] ?? "Challenge";
  }
  const BEAT_CLOCK_THEME_VARS = {
    ["--st-bg"]: "#100b24",
    ["--st-panel"]: "#251b3d",
    ["--st-ink"]: "#fff6e5",
    ["--st-accent"]: "#ffcf62",
    ["--st-accent2"]: "#ff706e",
    ["--st-muted"]: "#c4b5d6",
    background: "#100b24",
    color: "#fff6e5"
  };
  const panelClass = "rounded-2xl border border-current/10 bg-[color:var(--st-panel)]";
  const TvScoreRows = react.memo(function TvScoreRows2({ game }) {
    const rows = [...game.entrants].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    return /* @__PURE__ */ jsxRuntime.jsxs("ol", { className: "max-h-[55vh] space-y-1.5 overflow-y-auto", "aria-label": "Scoreboard", children: [
      rows.map((entrant, index) => /* @__PURE__ */ jsxRuntime.jsxs(
        "li",
        {
          className: cn(
            "flex items-center gap-3 rounded-xl border border-current/10 bg-black/10 px-3 py-3",
            entrant.id === game.currentPlayer.id && "border-[color:var(--st-accent)]/50 bg-[color:var(--st-accent)]/10"
          ),
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "w-7 font-mono text-xs tabular-nums opacity-55", children: String(index + 1).padStart(2, "0") }),
            /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "min-w-0 flex-1 truncate font-semibold", children: [
              entrant.name,
              entrant.id === game.currentPlayer.id && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "ml-2 font-cond text-[10px] font-bold uppercase tracking-wider text-[color:var(--st-accent)]", children: "Up now" })
            ] }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-mono text-2xl font-bold tabular-nums text-[color:var(--st-accent)]", children: entrant.score })
          ]
        },
        entrant.id
      )),
      !rows.length && /* @__PURE__ */ jsxRuntime.jsx("li", { className: "rounded-xl border border-dashed border-current/20 p-4 text-sm opacity-70", children: "Scores will appear when players join." })
    ] });
  });
  const ClockDial = react.memo(function ClockDial2({ seconds, timerSeconds, running }) {
    const urgent = running && seconds <= 5;
    const progress = Math.max(0, Math.min(1, timerSeconds > 0 ? seconds / timerSeconds : 0));
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative grid aspect-square w-[clamp(6rem,24vh,12rem)] shrink-0 place-items-center rounded-full border-[clamp(4px,1vh,10px)] border-current/10 bg-black/20", role: "timer", "aria-label": `${seconds} seconds remaining`, children: [
      /* @__PURE__ */ jsxRuntime.jsxs("svg", { className: "absolute inset-0 -rotate-90", viewBox: "0 0 100 100", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "50", cy: "50", r: "45", fill: "none", stroke: "currentColor", strokeOpacity: ".12", strokeWidth: "4" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "circle",
          {
            cx: "50",
            cy: "50",
            r: "45",
            fill: "none",
            stroke: urgent ? "var(--st-accent2)" : "var(--st-accent)",
            strokeWidth: "4",
            strokeLinecap: "round",
            strokeDasharray: "283",
            strokeDashoffset: 283 * (1 - progress),
            style: { transition: "stroke-dashoffset 0.25s linear" }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("night-display text-[clamp(2.75rem,11.5vh,4.75rem)] leading-none tabular-nums", urgent && "text-[color:var(--st-accent2)]"), "data-testid": "text-beat-clock-countdown", children: seconds }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mt-1 font-cond text-[clamp(.55rem,1.4vh,.75rem)] font-bold uppercase tracking-[.18em] opacity-60", children: "seconds" })
      ] })
    ] });
  });
  const ChallengeWheel = react.memo(function ChallengeWheel2({ phase, wheelStopSegment, turnKey }) {
    const spin = phase === "spin";
    const reveal = phase === "revealing";
    const selectedIndex = Math.max(0, beatClockWheelWedges.findIndex((wedge) => wedge.id === wheelStopSegment));
    const stopOrientation = (360 - selectedIndex * 45) % 360;
    const [revealAngle, setRevealAngle] = react.useState(0);
    react.useEffect(() => {
      if (!reveal) {
        setRevealAngle(0);
        return;
      }
      const frame = window.requestAnimationFrame(() => {
        setRevealAngle(3 * 360 + stopOrientation);
      });
      return () => window.cancelAnimationFrame(frame);
    }, [reveal, stopOrientation, turnKey]);
    const status = spin ? "Challenge wheel spinning" : reveal ? "Challenge wheel slowing to a stop" : `Wheel stopped on ${beatClockWheelWedges[selectedIndex].label}`;
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-[2rem] border border-[color:var(--st-accent)]/30 bg-black/25 px-3 py-2 sm:px-6", "data-testid": "wheel-beat-clock", children: [
      /* @__PURE__ */ jsxRuntime.jsx("style", { children: "@keyframes fgnWheelSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}" }),
      /* @__PURE__ */ jsxRuntime.jsxs(
        "div",
        {
          className: "relative z-10 aspect-square max-h-full max-w-full flex-none",
          style: { width: "min(52dvh, 100%)", height: "min(52dvh, 100%)" },
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute -inset-3 rounded-full border border-[color:var(--st-accent)]/25 bg-black/25" }),
            /* @__PURE__ */ jsxRuntime.jsx(
              "div",
              {
                className: "absolute inset-0 will-change-transform",
                style: spin ? { animation: "fgnWheelSpin 1.2s linear infinite" } : reveal ? { transform: `rotate(${revealAngle}deg)`, transition: "transform 3.8s cubic-bezier(0.12, 0.85, 0.2, 1)" } : void 0,
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsxRuntime.jsx(BeatClockWheelArtwork, {})
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute left-1/2 top-[-10px] z-20 -translate-x-1/2", "aria-hidden": "true", "data-testid": "pointer-beat-clock", children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: "0 0 64 82", className: "h-[min(72px,9vh)] w-[min(56px,7vh)]", children: [
              /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M32 78 4 12Q1 4 10 4h44q9 0 6 8L32 78Z", fill: "#25162e", stroke: "#fff2be", strokeWidth: "5" }),
              /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M32 63 16 17h32L32 63Z", fill: "#df4358", stroke: "#f6c85f", strokeWidth: "3" }),
              /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "32", cy: "13", r: "4", fill: "#fff4c9" })
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", role: "status", "aria-live": "polite", children: status }),
      spin && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute bottom-4 z-20 font-cond text-[10px] font-bold uppercase tracking-[.22em] text-[color:var(--st-muted)]", children: "Contestant controls the stop" })
    ] });
  });
  function BeatClockTV({ game, timer, roomCode, standings }) {
    const wheelSound = react.useRef(null);
    const wheelSoundUrl = typeof window === "undefined" ? void 0 : window.__FGN_WHEEL_SPIN_SOUND_URL__;
    react.useEffect(() => {
      if (!game || !wheelSoundUrl || game.paused || !["spin", "revealing"].includes(game.phase)) {
        wheelSound.current?.stop();
        wheelSound.current = null;
        return;
      }
      const controller = createWheelSpinSoundController(wheelSoundUrl);
      wheelSound.current = controller;
      controller.start();
      if (game.phase === "revealing") controller.slowDown();
      return () => {
        controller.stop();
        if (wheelSound.current === controller) wheelSound.current = null;
      };
    }, [game?.turnKey, game?.paused, wheelSoundUrl]);
    react.useEffect(() => {
      if (game?.phase === "revealing") {
        wheelSound.current?.slowDown();
      } else if (game?.phase !== "spin") {
        wheelSound.current?.stop();
        wheelSound.current = null;
      }
    }, [game?.phase, game?.turnKey]);
    if (!game) {
      return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "grid min-h-[70vh] place-items-center px-5 text-center", style: BEAT_CLOCK_THEME_VARS, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mb-5 inline-flex items-center gap-2 rounded-full border border-[color:var(--st-accent)]/30 px-4 py-2 font-cond text-xs font-bold uppercase tracking-[.24em] text-[color:var(--st-accent)]", children: [
          /* @__PURE__ */ jsxRuntime.jsx(Zap, { className: "size-4" }),
          "Get ready"
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("h1", { className: "night-display text-[clamp(3rem,11vw,8rem)] leading-[.9]", children: [
          "BEAT",
          /* @__PURE__ */ jsxRuntime.jsx("br", {}),
          "THE CLOCK"
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mx-auto mt-5 max-w-xl text-lg opacity-65", children: "One challenge. One ticking clock. Your whole room in the game." })
      ] }) });
    }
    const wholeSeconds = Math.max(0, Math.ceil(timer.seconds));
    const showWheel = game.phase === "spin" || game.phase === "revealing";
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative flex h-full min-h-0 flex-col overflow-hidden px-4 pb-3 pt-[clamp(2.75rem,7vh,3.5rem)] sm:px-7 lg:px-10", style: BEAT_CLOCK_THEME_VARS, "data-testid": "stage-beat-clock", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("header", { className: "relative z-10 flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "grid size-8 place-items-center rounded-xl bg-[color:var(--st-accent)] text-[color:var(--st-bg)]", children: /* @__PURE__ */ jsxRuntime.jsx(Zap, { className: "size-4" }) }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "night-display text-[clamp(1rem,3.3vh,1.5rem)]", children: "Beat the Clock" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "rounded-full border border-current/15 px-2 py-1 font-mono text-[clamp(.55rem,1.2vh,.75rem)] opacity-65", children: [
          "ROUND ",
          game.round,
          " / ",
          game.total
        ] }),
        roomCode && /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "font-mono text-[clamp(.55rem,1.2vh,.75rem)] opacity-60", children: [
          "ROOM ",
          roomCode
        ] }),
        game.suddenDeath && /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full bg-[color:var(--st-accent2)] px-3 py-1 font-cond text-xs font-bold uppercase tracking-wider text-[color:var(--st-bg)]", children: [
          /* @__PURE__ */ jsxRuntime.jsx(Flame, { className: "size-3.5" }),
          "Sudden death"
        ] }),
        game.phase === "challenge" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "ml-auto", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "hidden font-cond text-xs font-bold uppercase tracking-widest opacity-55 sm:inline", children: "On the clock" }) })
      ] }),
      game.phase === "finished" ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative z-10 grid flex-1 place-items-center py-8", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "w-full max-w-5xl", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mb-7 text-center", children: [
          /* @__PURE__ */ jsxRuntime.jsx(Trophy, { className: "mx-auto size-12 text-[color:var(--st-accent)] sm:size-16" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-4 font-cond text-xs font-bold uppercase tracking-[.24em] opacity-60", children: "The clock has spoken" }),
          /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "night-display mt-2 text-[clamp(2.5rem,8vw,6rem)] leading-none", children: game.winners.map((id) => game.entrants.find((e) => e.id === id)?.name ?? "Winner").join(" & ") || "Well played" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-3 text-lg opacity-65", children: "Final scoreboard" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn(panelClass, "mx-auto max-w-2xl space-y-5 p-4 sm:p-6"), children: [
          /* @__PURE__ */ jsxRuntime.jsx(TvScoreRows, { game }),
          standings && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "border-t border-current/20 pt-4", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mb-3 font-cond text-sm uppercase tracking-widest", children: "Championship standings" }),
            standings
          ] })
        ] })
      ] }) }) : /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative z-10 grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] grid-cols-1 gap-3 pt-2 md:grid-cols-[minmax(0,1fr)_minmax(180px,230px)] md:items-stretch md:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(210px,280px)] lg:gap-5", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-h-0 flex-col justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex shrink-0 flex-wrap items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "font-cond text-[clamp(.55rem,1.2vh,.7rem)] font-bold uppercase tracking-[.2em] text-[color:var(--st-accent)]", children: [
                game.currentPlayer.name,
                " is up"
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx("p", { className: "night-display mt-1 text-[clamp(1rem,3.8vh,1.875rem)]", children: game.phase === "spin" ? "The wheel is in motion" : game.phase === "revealing" ? "Your challenge is…" : game.phase === "result" ? "Round complete" : "Make it happen" })
            ] }),
            !showWheel && /* @__PURE__ */ jsxRuntime.jsx(ClockDial, { seconds: wholeSeconds, timerSeconds: game.timerSeconds, running: timer.running })
          ] }),
          showWheel ? /* @__PURE__ */ jsxRuntime.jsx(ChallengeWheel, { phase: game.phase, wheelStopSegment: game.wheelStopSegment, turnKey: game.turnKey }) : /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center justify-center rounded-[2rem] border-2 border-[color:var(--st-accent)] bg-[color:var(--st-panel)] p-[clamp(1rem,3vh,2.75rem)] text-center", "data-testid": "card-beat-clock-challenge", children: game.challenge && /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "div",
              {
                className: "rounded-full border border-[color:var(--st-accent)]/40 bg-[color:var(--st-accent)]/12 px-4 py-1 font-cond font-bold uppercase tracking-[.22em] text-[color:var(--st-accent)]",
                style: { fontSize: "clamp(1rem, 1.8vh, 1.25rem)" },
                children: beatClockCategoryDisplayName(game.challenge.category)
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "p",
              {
                className: "night-display mt-4 max-w-4xl leading-tight",
                style: { fontSize: "clamp(2rem, 6vh, 4rem)", lineHeight: 1.08 },
                children: game.challenge.prompt
              }
            ),
            game.challenge.completionCriteria && /* @__PURE__ */ jsxRuntime.jsxs(
              "p",
              {
                className: "mt-3 max-w-3xl opacity-75",
                style: { fontSize: "clamp(1.25rem, 2.5vh, 1.75rem)", lineHeight: 1.2 },
                children: [
                  "Done when: ",
                  game.challenge.completionCriteria
                ]
              }
            ),
            game.challenge.acceptedAnswers?.length ? /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "mt-2 max-w-3xl opacity-65", style: { fontSize: "clamp(1rem, 1.8vh, 1.4rem)" }, children: [
              "Accepted answers: ",
              game.challenge.acceptedAnswers.join(" · ")
            ] }) : null
          ] }) }),
          game.phase === "spin" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-center font-cond text-xs font-bold uppercase tracking-[.28em] opacity-55", children: "Tap stop on your phone" }),
          game.phase === "challenge" && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center justify-center gap-2 text-sm opacity-70", children: [
            /* @__PURE__ */ jsxRuntime.jsx(ShieldCheck, { className: "size-4 text-[color:var(--st-accent)]" }),
            "Passing is always safe. No points lost."
          ] }),
          game.phase === "result" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-center font-cond text-xs font-bold uppercase tracking-[.2em] text-[color:var(--st-accent)]", children: game.passed ? "Safe pass" : game.scoreAwarded != null ? `${game.scoreAwarded} points on the board` : "Waiting for the host" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("aside", { className: cn(panelClass, "hidden min-h-0 overflow-hidden p-3 sm:p-4 md:block"), children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "font-cond text-xs font-bold uppercase tracking-[.2em] opacity-65", children: "Scoreboard" }),
            /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "font-mono text-[10px] opacity-45", children: [
              game.entrants.length,
              " IN THE ROOM"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx(TvScoreRows, { game })
        ] })
      ] }),
      game.paused && game.phase !== "finished" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute inset-0 z-50 grid place-items-center bg-[color:var(--st-bg)]/90", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntime.jsx(Pause, { className: "mx-auto size-10 text-[color:var(--st-accent)]" }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "night-display mt-3 text-5xl", children: "Paused" })
      ] }) })
    ] });
  }
  exports.BeatClockTV = BeatClockTV;
  exports.CastMusic = CastMusic;
  exports.audioReady = audioReady;
  exports.boardBackgroundMusicTrack = boardBackgroundMusicTrack;
  exports.createWheelSpinSoundController = createWheelSpinSoundController;
  exports.setAudioMuted = setAudioMuted;
  exports.sfx = sfx;
  exports.soundtrackTransitions = soundtrackTransitions;
  exports.unlockAudio = unlockAudio;
  exports.useNightFx = useNightFx;
  Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
  return exports;
})({}, T, h);

const {sfx:$a,setAudioMuted:Nl,audioReady:y0,unlockAudio:g0,useNightFx:q4,boardBackgroundMusicTrack:PR,soundtrackTransitions:HR,BeatClockTV:FGNBeatClockTV}=FGNAudio;function aC(t,a){const s=T.useRef(null),[r,l]=T.useState(null),u=T.useRef(a);return u.current=a,T.useEffect(()=>{const f=s.current;if(s.current=t,!t||!f)return;const p=v=>{u.current&&v()},g=v=>v.question?.answers.filter(b=>b.revealed).length??0;if(f.question?.id===t.question?.id&&g(t)>g(f)&&p($a.correct),t.strikes>f.strikes&&(p($a.wrong),l({key:Date.now(),count:t.strikes})),t.lastEvent&&t.lastEvent.id!==f.lastEvent?.id){const v=t.lastEvent.type.toLowerCase();(v.includes("incorrect")||v.includes("miss")||v.includes("fail"))&&t.strikes===f.strikes&&(p($a.wrong),l({key:Date.now(),count:1}))}t.buzz.winner&&t.buzz.winner.playerId!==f.buzz.winner?.playerId&&p($a.buzz);const y=v=>v.bonus?.responses.filter(b=>b.revealed).length??0;y(t)>y(f)&&p($a.correct),t.phase==="finished"&&f.phase!=="finished"&&p($a.win)},[t]),T.useEffect(()=>{if(!r)return;const f=window.setTimeout(()=>l(null),1400);return()=>window.clearTimeout(f)},[r]),{strikeFlash:r}}const x0={lobby:"Lobby",faceoff:"Face-off",decision:"Play or pass",playing:"Board in play",steal:"Steal attempt","round-end":"Round over","bonus-setup":"Fast Money setup","bonus-playing":"Fast Money","bonus-review":"Fast Money review",finished:"Final"};function b0(t){return t==="custom"?"Custom - host scored":t==="ai-simulated"?"AI simulated points":t==="after-dark-simulated"?"After Dark - simulated points":"Simulated points"}var iC=Object.defineProperty,Pl=Object.getOwnPropertySymbols,i1=Object.prototype.hasOwnProperty,s1=Object.prototype.propertyIsEnumerable,w0=(t,a,s)=>a in t?iC(t,a,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[a]=s,Ad=(t,a)=>{for(var s in a||(a={}))i1.call(a,s)&&w0(t,s,a[s]);if(Pl)for(var s of Pl(a))s1.call(a,s)&&w0(t,s,a[s]);return t},Nd=(t,a)=>{var s={};for(var r in t)i1.call(t,r)&&a.indexOf(r)<0&&(s[r]=t[r]);if(t!=null&&Pl)for(var r of Pl(t))a.indexOf(r)<0&&s1.call(t,r)&&(s[r]=t[r]);return s};var ai;(t=>{const a=class Ne{constructor(g,m,y,v){if(this.version=g,this.errorCorrectionLevel=m,this.modules=[],this.isFunction=[],g<Ne.MIN_VERSION||g>Ne.MAX_VERSION)throw new RangeError("Version value out of range");if(v<-1||v>7)throw new RangeError("Mask value out of range");this.size=g*4+17;let b=[];for(let S=0;S<this.size;S++)b.push(!1);for(let S=0;S<this.size;S++)this.modules.push(b.slice()),this.isFunction.push(b.slice());this.drawFunctionPatterns();const E=this.addEccAndInterleave(y);if(this.drawCodewords(E),v==-1){let S=1e9;for(let N=0;N<8;N++){this.applyMask(N),this.drawFormatBits(N);const M=this.getPenaltyScore();M<S&&(v=N,S=M),this.applyMask(N)}}l(0<=v&&v<=7),this.mask=v,this.applyMask(v),this.drawFormatBits(v),this.isFunction=[]}static encodeText(g,m){const y=t.QrSegment.makeSegments(g);return Ne.encodeSegments(y,m)}static encodeBinary(g,m){const y=t.QrSegment.makeBytes(g);return Ne.encodeSegments([y],m)}static encodeSegments(g,m,y=1,v=40,b=-1,E=!0){if(!(Ne.MIN_VERSION<=y&&y<=v&&v<=Ne.MAX_VERSION)||b<-1||b>7)throw new RangeError("Invalid value");let S,N;for(S=y;;S++){const C=Ne.getNumDataCodewords(S,m)*8,U=f.getTotalBits(g,S);if(U<=C){N=U;break}if(S>=v)throw new RangeError("Data too long")}for(const C of[Ne.Ecc.MEDIUM,Ne.Ecc.QUARTILE,Ne.Ecc.HIGH])E&&N<=Ne.getNumDataCodewords(S,C)*8&&(m=C);let M=[];for(const C of g){s(C.mode.modeBits,4,M),s(C.numChars,C.mode.numCharCountBits(S),M);for(const U of C.getData())M.push(U)}l(M.length==N);const R=Ne.getNumDataCodewords(S,m)*8;l(M.length<=R),s(0,Math.min(4,R-M.length),M),s(0,(8-M.length%8)%8,M),l(M.length%8==0);for(let C=236;M.length<R;C^=253)s(C,8,M);let _=[];for(;_.length*8<M.length;)_.push(0);return M.forEach((C,U)=>_[U>>>3]|=C<<7-(U&7)),new Ne(S,m,_,b)}getModule(g,m){return 0<=g&&g<this.size&&0<=m&&m<this.size&&this.modules[m][g]}getModules(){return this.modules}drawFunctionPatterns(){for(let y=0;y<this.size;y++)this.setFunctionModule(6,y,y%2==0),this.setFunctionModule(y,6,y%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const g=this.getAlignmentPatternPositions(),m=g.length;for(let y=0;y<m;y++)for(let v=0;v<m;v++)y==0&&v==0||y==0&&v==m-1||y==m-1&&v==0||this.drawAlignmentPattern(g[y],g[v]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(g){const m=this.errorCorrectionLevel.formatBits<<3|g;let y=m;for(let b=0;b<10;b++)y=y<<1^(y>>>9)*1335;const v=(m<<10|y)^21522;l(v>>>15==0);for(let b=0;b<=5;b++)this.setFunctionModule(8,b,r(v,b));this.setFunctionModule(8,7,r(v,6)),this.setFunctionModule(8,8,r(v,7)),this.setFunctionModule(7,8,r(v,8));for(let b=9;b<15;b++)this.setFunctionModule(14-b,8,r(v,b));for(let b=0;b<8;b++)this.setFunctionModule(this.size-1-b,8,r(v,b));for(let b=8;b<15;b++)this.setFunctionModule(8,this.size-15+b,r(v,b));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let g=this.version;for(let y=0;y<12;y++)g=g<<1^(g>>>11)*7973;const m=this.version<<12|g;l(m>>>18==0);for(let y=0;y<18;y++){const v=r(m,y),b=this.size-11+y%3,E=Math.floor(y/3);this.setFunctionModule(b,E,v),this.setFunctionModule(E,b,v)}}drawFinderPattern(g,m){for(let y=-4;y<=4;y++)for(let v=-4;v<=4;v++){const b=Math.max(Math.abs(v),Math.abs(y)),E=g+v,S=m+y;0<=E&&E<this.size&&0<=S&&S<this.size&&this.setFunctionModule(E,S,b!=2&&b!=4)}}drawAlignmentPattern(g,m){for(let y=-2;y<=2;y++)for(let v=-2;v<=2;v++)this.setFunctionModule(g+v,m+y,Math.max(Math.abs(v),Math.abs(y))!=1)}setFunctionModule(g,m,y){this.modules[m][g]=y,this.isFunction[m][g]=!0}addEccAndInterleave(g){const m=this.version,y=this.errorCorrectionLevel;if(g.length!=Ne.getNumDataCodewords(m,y))throw new RangeError("Invalid argument");const v=Ne.NUM_ERROR_CORRECTION_BLOCKS[y.ordinal][m],b=Ne.ECC_CODEWORDS_PER_BLOCK[y.ordinal][m],E=Math.floor(Ne.getNumRawDataModules(m)/8),S=v-E%v,N=Math.floor(E/v);let M=[];const R=Ne.reedSolomonComputeDivisor(b);for(let C=0,U=0;C<v;C++){let H=g.slice(U,U+N-b+(C<S?0:1));U+=H.length;const Z=Ne.reedSolomonComputeRemainder(H,R);C<S&&H.push(0),M.push(H.concat(Z))}let _=[];for(let C=0;C<M[0].length;C++)M.forEach((U,H)=>{(C!=N-b||H>=S)&&_.push(U[C])});return l(_.length==E),_}drawCodewords(g){if(g.length!=Math.floor(Ne.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let m=0;for(let y=this.size-1;y>=1;y-=2){y==6&&(y=5);for(let v=0;v<this.size;v++)for(let b=0;b<2;b++){const E=y-b,N=(y+1&2)==0?this.size-1-v:v;!this.isFunction[N][E]&&m<g.length*8&&(this.modules[N][E]=r(g[m>>>3],7-(m&7)),m++)}}l(m==g.length*8)}applyMask(g){if(g<0||g>7)throw new RangeError("Mask value out of range");for(let m=0;m<this.size;m++)for(let y=0;y<this.size;y++){let v;switch(g){case 0:v=(y+m)%2==0;break;case 1:v=m%2==0;break;case 2:v=y%3==0;break;case 3:v=(y+m)%3==0;break;case 4:v=(Math.floor(y/3)+Math.floor(m/2))%2==0;break;case 5:v=y*m%2+y*m%3==0;break;case 6:v=(y*m%2+y*m%3)%2==0;break;case 7:v=((y+m)%2+y*m%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[m][y]&&v&&(this.modules[m][y]=!this.modules[m][y])}}getPenaltyScore(){let g=0;for(let b=0;b<this.size;b++){let E=!1,S=0,N=[0,0,0,0,0,0,0];for(let M=0;M<this.size;M++)this.modules[b][M]==E?(S++,S==5?g+=Ne.PENALTY_N1:S>5&&g++):(this.finderPenaltyAddHistory(S,N),E||(g+=this.finderPenaltyCountPatterns(N)*Ne.PENALTY_N3),E=this.modules[b][M],S=1);g+=this.finderPenaltyTerminateAndCount(E,S,N)*Ne.PENALTY_N3}for(let b=0;b<this.size;b++){let E=!1,S=0,N=[0,0,0,0,0,0,0];for(let M=0;M<this.size;M++)this.modules[M][b]==E?(S++,S==5?g+=Ne.PENALTY_N1:S>5&&g++):(this.finderPenaltyAddHistory(S,N),E||(g+=this.finderPenaltyCountPatterns(N)*Ne.PENALTY_N3),E=this.modules[M][b],S=1);g+=this.finderPenaltyTerminateAndCount(E,S,N)*Ne.PENALTY_N3}for(let b=0;b<this.size-1;b++)for(let E=0;E<this.size-1;E++){const S=this.modules[b][E];S==this.modules[b][E+1]&&S==this.modules[b+1][E]&&S==this.modules[b+1][E+1]&&(g+=Ne.PENALTY_N2)}let m=0;for(const b of this.modules)m=b.reduce((E,S)=>E+(S?1:0),m);const y=this.size*this.size,v=Math.ceil(Math.abs(m*20-y*10)/y)-1;return l(0<=v&&v<=9),g+=v*Ne.PENALTY_N4,l(0<=g&&g<=2568888),g}getAlignmentPatternPositions(){if(this.version==1)return[];{const g=Math.floor(this.version/7)+2,m=this.version==32?26:Math.ceil((this.version*4+4)/(g*2-2))*2;let y=[6];for(let v=this.size-7;y.length<g;v-=m)y.splice(1,0,v);return y}}static getNumRawDataModules(g){if(g<Ne.MIN_VERSION||g>Ne.MAX_VERSION)throw new RangeError("Version number out of range");let m=(16*g+128)*g+64;if(g>=2){const y=Math.floor(g/7)+2;m-=(25*y-10)*y-55,g>=7&&(m-=36)}return l(208<=m&&m<=29648),m}static getNumDataCodewords(g,m){return Math.floor(Ne.getNumRawDataModules(g)/8)-Ne.ECC_CODEWORDS_PER_BLOCK[m.ordinal][g]*Ne.NUM_ERROR_CORRECTION_BLOCKS[m.ordinal][g]}static reedSolomonComputeDivisor(g){if(g<1||g>255)throw new RangeError("Degree out of range");let m=[];for(let v=0;v<g-1;v++)m.push(0);m.push(1);let y=1;for(let v=0;v<g;v++){for(let b=0;b<m.length;b++)m[b]=Ne.reedSolomonMultiply(m[b],y),b+1<m.length&&(m[b]^=m[b+1]);y=Ne.reedSolomonMultiply(y,2)}return m}static reedSolomonComputeRemainder(g,m){let y=m.map(v=>0);for(const v of g){const b=v^y.shift();y.push(0),m.forEach((E,S)=>y[S]^=Ne.reedSolomonMultiply(E,b))}return y}static reedSolomonMultiply(g,m){if(g>>>8||m>>>8)throw new RangeError("Byte out of range");let y=0;for(let v=7;v>=0;v--)y=y<<1^(y>>>7)*285,y^=(m>>>v&1)*g;return l(y>>>8==0),y}finderPenaltyCountPatterns(g){const m=g[1];l(m<=this.size*3);const y=m>0&&g[2]==m&&g[3]==m*3&&g[4]==m&&g[5]==m;return(y&&g[0]>=m*4&&g[6]>=m?1:0)+(y&&g[6]>=m*4&&g[0]>=m?1:0)}finderPenaltyTerminateAndCount(g,m,y){return g&&(this.finderPenaltyAddHistory(m,y),m=0),m+=this.size,this.finderPenaltyAddHistory(m,y),this.finderPenaltyCountPatterns(y)}finderPenaltyAddHistory(g,m){m[0]==0&&(g+=this.size),m.pop(),m.unshift(g)}};a.MIN_VERSION=1,a.MAX_VERSION=40,a.PENALTY_N1=3,a.PENALTY_N2=3,a.PENALTY_N3=40,a.PENALTY_N4=10,a.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],a.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],t.QrCode=a;function s(p,g,m){if(g<0||g>31||p>>>g)throw new RangeError("Value out of range");for(let y=g-1;y>=0;y--)m.push(p>>>y&1)}function r(p,g){return(p>>>g&1)!=0}function l(p){if(!p)throw new Error("Assertion error")}const u=class Fe{constructor(g,m,y){if(this.mode=g,this.numChars=m,this.bitData=y,m<0)throw new RangeError("Invalid argument");this.bitData=y.slice()}static makeBytes(g){let m=[];for(const y of g)s(y,8,m);return new Fe(Fe.Mode.BYTE,g.length,m)}static makeNumeric(g){if(!Fe.isNumeric(g))throw new RangeError("String contains non-numeric characters");let m=[];for(let y=0;y<g.length;){const v=Math.min(g.length-y,3);s(parseInt(g.substring(y,y+v),10),v*3+1,m),y+=v}return new Fe(Fe.Mode.NUMERIC,g.length,m)}static makeAlphanumeric(g){if(!Fe.isAlphanumeric(g))throw new RangeError("String contains unencodable characters in alphanumeric mode");let m=[],y;for(y=0;y+2<=g.length;y+=2){let v=Fe.ALPHANUMERIC_CHARSET.indexOf(g.charAt(y))*45;v+=Fe.ALPHANUMERIC_CHARSET.indexOf(g.charAt(y+1)),s(v,11,m)}return y<g.length&&s(Fe.ALPHANUMERIC_CHARSET.indexOf(g.charAt(y)),6,m),new Fe(Fe.Mode.ALPHANUMERIC,g.length,m)}static makeSegments(g){return g==""?[]:Fe.isNumeric(g)?[Fe.makeNumeric(g)]:Fe.isAlphanumeric(g)?[Fe.makeAlphanumeric(g)]:[Fe.makeBytes(Fe.toUtf8ByteArray(g))]}static makeEci(g){let m=[];if(g<0)throw new RangeError("ECI assignment value out of range");if(g<128)s(g,8,m);else if(g<16384)s(2,2,m),s(g,14,m);else if(g<1e6)s(6,3,m),s(g,21,m);else throw new RangeError("ECI assignment value out of range");return new Fe(Fe.Mode.ECI,0,m)}static isNumeric(g){return Fe.NUMERIC_REGEX.test(g)}static isAlphanumeric(g){return Fe.ALPHANUMERIC_REGEX.test(g)}getData(){return this.bitData.slice()}static getTotalBits(g,m){let y=0;for(const v of g){const b=v.mode.numCharCountBits(m);if(v.numChars>=1<<b)return 1/0;y+=4+b+v.bitData.length}return y}static toUtf8ByteArray(g){g=encodeURI(g);let m=[];for(let y=0;y<g.length;y++)g.charAt(y)!="%"?m.push(g.charCodeAt(y)):(m.push(parseInt(g.substring(y+1,y+3),16)),y+=2);return m}};u.NUMERIC_REGEX=/^[0-9]*$/,u.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,u.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let f=u;t.QrSegment=u})(ai||(ai={}));(t=>{(a=>{const s=class{constructor(l,u){this.ordinal=l,this.formatBits=u}};s.LOW=new s(0,1),s.MEDIUM=new s(1,0),s.QUARTILE=new s(2,3),s.HIGH=new s(3,2),a.Ecc=s})(t.QrCode||(t.QrCode={}))})(ai||(ai={}));(t=>{(a=>{const s=class{constructor(l,u){this.modeBits=l,this.numBitsCharCount=u}numCharCountBits(l){return this.numBitsCharCount[Math.floor((l+7)/17)]}};s.NUMERIC=new s(1,[10,12,14]),s.ALPHANUMERIC=new s(2,[9,11,13]),s.BYTE=new s(4,[8,16,16]),s.KANJI=new s(8,[8,10,12]),s.ECI=new s(7,[0,0,0]),a.Mode=s})(t.QrSegment||(t.QrSegment={}))})(ai||(ai={}));var ts=ai;var sC={L:ts.QrCode.Ecc.LOW,M:ts.QrCode.Ecc.MEDIUM,Q:ts.QrCode.Ecc.QUARTILE,H:ts.QrCode.Ecc.HIGH},r1=128,o1="L",l1="#FFFFFF",c1="#000000",u1=!1,f1=1,rC=4,oC=0,lC=.1;function d1(t,a=0){const s=[];return t.forEach(function(r,l){let u=null;r.forEach(function(f,p){if(!f&&u!==null){s.push(`M${u+a} ${l+a}h${p-u}v1H${u+a}z`),u=null;return}if(p===r.length-1){if(!f)return;u===null?s.push(`M${p+a},${l+a} h1v1H${p+a}z`):s.push(`M${u+a},${l+a} h${p+1-u}v1H${u+a}z`);return}f&&u===null&&(u=p)})}),s.join("")}function h1(t,a){return t.slice().map((s,r)=>r<a.y||r>=a.y+a.h?s:s.map((l,u)=>u<a.x||u>=a.x+a.w?l:!1))}function cC(t,a,s,r){if(r==null)return null;const l=t.length+s*2,u=Math.floor(a*lC),f=l/a,p=(r.width||u)*f,g=(r.height||u)*f,m=r.x==null?t.length/2-p/2:r.x*f,y=r.y==null?t.length/2-g/2:r.y*f,v=r.opacity==null?1:r.opacity;let b=null;if(r.excavate){let S=Math.floor(m),N=Math.floor(y),M=Math.ceil(p+m-S),R=Math.ceil(g+y-N);b={x:S,y:N,w:M,h:R}}const E=r.crossOrigin;return{x:m,y,h:g,w:p,excavation:b,opacity:v,crossOrigin:E}}function uC(t,a){return a!=null?Math.max(Math.floor(a),0):t?rC:oC}function m1({value:t,level:a,minVersion:s,includeMargin:r,marginSize:l,imageSettings:u,size:f,boostLevel:p}){let g=Je.useMemo(()=>{const S=(Array.isArray(t)?t:[t]).reduce((N,M)=>(N.push(...ts.QrSegment.makeSegments(M)),N),[]);return ts.QrCode.encodeSegments(S,sC[a],s,void 0,void 0,p)},[t,a,s,p]);const{cells:m,margin:y,numCells:v,calculatedImageSettings:b}=Je.useMemo(()=>{let E=g.getModules();const S=uC(r,l),N=E.length+S*2,M=cC(E,f,S,u);return{cells:E,margin:S,numCells:N,calculatedImageSettings:M}},[g,f,u,r,l]);return{qrcode:g,margin:y,cells:m,numCells:v,calculatedImageSettings:b}}var fC=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),dC=Je.forwardRef(function(a,s){const r=a,{value:l,size:u=r1,level:f=o1,bgColor:p=l1,fgColor:g=c1,includeMargin:m=u1,minVersion:y=f1,boostLevel:v,marginSize:b,imageSettings:E}=r,N=Nd(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:M}=N,R=Nd(N,["style"]),_=E?.src,C=Je.useRef(null),U=Je.useRef(null),H=Je.useCallback(he=>{C.current=he,typeof s=="function"?s(he):s&&(s.current=he)},[s]),[Z,K]=Je.useState(!1),{margin:V,cells:I,numCells:Q,calculatedImageSettings:te}=m1({value:l,level:f,minVersion:y,boostLevel:v,includeMargin:m,marginSize:b,imageSettings:E,size:u});Je.useEffect(()=>{if(C.current!=null){const he=C.current,fe=he.getContext("2d");if(!fe)return;let L=I;const F=U.current,$=te!=null&&F!==null&&F.complete&&F.naturalHeight!==0&&F.naturalWidth!==0;$&&te.excavation!=null&&(L=h1(I,te.excavation));const ce=window.devicePixelRatio||1;he.height=he.width=u*ce;const A=u/Q*ce;fe.scale(A,A),fe.fillStyle=p,fe.fillRect(0,0,Q,Q),fe.fillStyle=g,fC?fe.fill(new Path2D(d1(L,V))):I.forEach(function(G,J){G.forEach(function(W,re){W&&fe.fillRect(re+V,J+V,1,1)})}),te&&(fe.globalAlpha=te.opacity),$&&fe.drawImage(F,te.x+V,te.y+V,te.w,te.h)}}),Je.useEffect(()=>{K(!1)},[_]);const ee=Ad({height:u,width:u},M);let ye=null;return _!=null&&(ye=Je.createElement("img",{src:_,key:_,style:{display:"none"},onLoad:()=>{K(!0)},ref:U,crossOrigin:te?.crossOrigin})),Je.createElement(Je.Fragment,null,Je.createElement("canvas",Ad({style:ee,height:u,width:u,ref:H,role:"img"},R)),ye)});dC.displayName="QRCodeCanvas";var p1=Je.forwardRef(function(a,s){const r=a,{value:l,size:u=r1,level:f=o1,bgColor:p=l1,fgColor:g=c1,includeMargin:m=u1,minVersion:y=f1,boostLevel:v,title:b,marginSize:E,imageSettings:S}=r,N=Nd(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:M,cells:R,numCells:_,calculatedImageSettings:C}=m1({value:l,level:f,minVersion:y,boostLevel:v,includeMargin:m,marginSize:E,imageSettings:S,size:u});let U=R,H=null;S!=null&&C!=null&&(C.excavation!=null&&(U=h1(R,C.excavation)),H=Je.createElement("image",{href:S.src,height:C.h,width:C.w,x:C.x+M,y:C.y+M,preserveAspectRatio:"none",opacity:C.opacity,crossOrigin:C.crossOrigin}));const Z=d1(U,M);return Je.createElement("svg",Ad({height:u,width:u,viewBox:`0 0 ${_} ${_}`,ref:s,role:"img"},N),!!b&&Je.createElement("title",null,b),Je.createElement("path",{fill:p,d:`M0,0 h${_}v${_}H0z`,shapeRendering:"crispEdges"}),Je.createElement("path",{fill:g,d:Z,shapeRendering:"crispEdges"}),H)});p1.displayName="QRCodeSVG";var hC=Object.defineProperty,ms=(t,a)=>hC(t,"name",{value:a,configurable:!0}),g1=!!(typeof window<"u"&&window.document&&window.document.createElement);function Sn(t,a,{checkForDefaultPrevented:s=!0}={}){return ms(function(l){if(t?.(l),s===!1||!l||!l.defaultPrevented)return a?.(l)},"handleEvent")}ms(Sn,"composeEventHandlers");function mC(t){if(!g1)throw new Error("Cannot access window outside of the DOM");return t?.ownerDocument?.defaultView??window}ms(mC,"getOwnerWindow");function Md(t){if(!g1)throw new Error("Cannot access document outside of the DOM");return t?.ownerDocument??document}ms(Md,"getOwnerDocument");function y1(t,a=!1){const{activeElement:s}=Md(t);if(!s?.nodeName)return null;if(v1(s)&&s.contentDocument)return y1(s.contentDocument.body,a);if(a){const r=s.getAttribute("aria-activedescendant");if(r){const l=Md(s).getElementById(r);if(l)return l}}return s}ms(y1,"getActiveElement");function v1(t){return t.tagName==="IFRAME"}ms(v1,"isFrame");var pC=Object.defineProperty,xh=(t,a)=>pC(t,"name",{value:a,configurable:!0});function jd(t,a){if(typeof t=="function")return t(a);t!=null&&(t.current=a)}xh(jd,"setRef");function x1(...t){return a=>{let s=!1;const r=t.map(l=>{const u=jd(l,a);return!s&&typeof u=="function"&&(s=!0),u});if(s)return()=>{for(let l=0;l<r.length;l++){const u=r[l];typeof u=="function"?u():jd(t[l],null)}}}}xh(x1,"composeRefs");function Fn(...t){return T.useCallback(x1(...t),t)}xh(Fn,"useComposedRefs");var gC=Object.defineProperty,Wt=(t,a)=>gC(t,"name",{value:a,configurable:!0});function yC(t,a){const s=T.createContext(a);s.displayName=t+"Context";const r=Wt(u=>{const{children:f,...p}=u,g=T.useMemo(()=>p,Object.values(p));return h.jsx(s.Provider,{value:g,children:f})},"Provider");r.displayName=t+"Provider";function l(u,f={}){const{optional:p=!1}=f,g=T.useContext(s);if(g)return g;if(a!==void 0)return a;if(!p)throw new Error(`\`${u}\` must be used within \`${t}\``)}return Wt(l,"useContext"),[r,l]}Wt(yC,"createContext");function bh(t,a=[]){let s=[];function r(u,f){const p=T.createContext(f);p.displayName=u+"Context";const g=s.length;s=[...s,f];const m=Wt(v=>{const{scope:b,children:E,...S}=v,N=b?.[t]?.[g]||p,M=T.useMemo(()=>S,Object.values(S));return h.jsx(N.Provider,{value:M,children:E})},"Provider");m.displayName=u+"Provider";function y(v,b,E={}){const{optional:S=!1}=E,N=b?.[t]?.[g]||p,M=T.useContext(N);if(M)return M;if(f!==void 0)return f;if(!S)throw new Error(`\`${v}\` must be used within \`${u}\``)}return Wt(y,"useContext"),[m,y]}Wt(r,"createContext");const l=Wt(()=>{const u=s.map(f=>T.createContext(f));return Wt(function(p){const g=p?.[t]||u;return T.useMemo(()=>({[`__scope${t}`]:{...p,[t]:g}}),[p,g])},"useScope")},"createScope");return l.scopeName=t,[r,b1(l,...a)]}Wt(bh,"createContextScope");function b1(...t){const a=t[0];if(t.length===1)return a;const s=Wt(()=>{const r=t.map(l=>({useScope:l(),scopeName:l.scopeName}));return Wt(function(u){const f=r.reduce((p,{useScope:g,scopeName:m})=>{const v=g(u)[`__scope${m}`];return{...p,...v}},{});return T.useMemo(()=>({[`__scope${a.scopeName}`]:f}),[f])},"useComposedScopes")},"createScope");return s.scopeName=a.scopeName,s}Wt(b1,"composeContextScopes");var ls=globalThis?.document?T.useLayoutEffect:()=>{},w1=K0(),vC=Object.defineProperty,Pt=(t,a)=>vC(t,"name",{value:a,configurable:!0});function ic(t){const a=T.forwardRef((s,r)=>{let{children:l,...u}=s,f=null,p=!1;const g=[];l=M1(l),T.Children.forEach(l,b=>{if(A1(b)){p=!0;const E=b;let S="child"in E.props?E.props.child:E.props.children;for(;wh(S)&&typeof Hl=="function";)S=Hl(S._payload);f=wC(E,S),g.push(f?.props?.children)}else g.push(b)}),f?f=T.cloneElement(f,void 0,g):!p&&T.Children.count(l)===1&&T.isValidElement(l)&&(f=l);const m=f?T1(f):void 0,y=Fn(r,m);if(!f){if(l||l===0)throw new Error(p?TC(t):EC(t));return l}const v=E1(u,f.props??{});return f.type!==T.Fragment&&(v.ref=r?y:m),T.cloneElement(f,v)});return a.displayName=`${t}.Slot`,a}Pt(ic,"createSlot");var xC=ic("Slot"),S1=Symbol.for("radix.slottable");function bC(t){const a=Pt(s=>"child"in s?s.children(s.child):s.children,"Slottable");return a.displayName=`${t}.Slottable`,a.__radixId=S1,a}Pt(bC,"createSlottable");var wC=Pt((t,a)=>"child"in t.props?T.isValidElement(a)?T.cloneElement(a,void 0,t.props.children(a.props.children)):null:T.isValidElement(a)?a:null,"getSlottableElementFromSlottable");function E1(t,a){const s={...a};for(const r in a){const l=t[r],u=a[r];/^on[A-Z]/.test(r)?l&&u?s[r]=(...p)=>{const g=u(...p);return l(...p),g}:l&&(s[r]=l):r==="style"?s[r]={...l,...u}:r==="className"?s[r]=[l,u].filter(Boolean).join(" "):r==="aria-describedby"&&(s[r]=j1(u,l))}return{...t,...s}}Pt(E1,"mergeProps");function T1(t){let a=Object.getOwnPropertyDescriptor(t.props,"ref")?.get,s=a&&"isReactWarning"in a&&a.isReactWarning;return s?t.ref:(a=Object.getOwnPropertyDescriptor(t,"ref")?.get,s=a&&"isReactWarning"in a&&a.isReactWarning,s?t.props.ref:t.props.ref||t.ref)}Pt(T1,"getElementRef");function A1(t){return T.isValidElement(t)&&typeof t.type=="function"&&"__radixId"in t.type&&t.type.__radixId===S1}Pt(A1,"isSlottable");var SC=Symbol.for("react.lazy");function wh(t){return t!=null&&typeof t=="object"&&"$$typeof"in t&&t.$$typeof===SC&&"_payload"in t&&N1(t._payload)}Pt(wh,"isLazyComponent");function N1(t){return typeof t=="object"&&t!==null&&"then"in t}Pt(N1,"isPromiseLike");function M1(t){let a=t;for(;wh(a)&&typeof Hl=="function";)a=Hl(a._payload);return a}Pt(M1,"useUnwrappedLazy");function j1(...t){const a=new Set;for(const s of t)if(typeof s=="string")for(const r of String(s).trim().split(/\s+/))r&&a.add(r);return a.size>0?Array.from(a).join(" "):void 0}Pt(j1,"concatAriaDescribedby");var EC=Pt(t=>`${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,"createSlotError"),TC=Pt(t=>`${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,"createSlottableError"),Hl=Ud[" use ".trim().toString()],AC=Object.defineProperty,NC=(t,a)=>AC(t,"name",{value:a,configurable:!0}),MC=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],Na=MC.reduce((t,a)=>{const s=ic(`Primitive.${a}`),r=T.forwardRef((l,u)=>{const{asChild:f,...p}=l,g=f?s:a;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),h.jsx(g,{...p,ref:u})});return r.displayName=`Primitive.${a}`,{...t,[a]:r}},{});function C1(t,a){t&&w1.flushSync(()=>t.dispatchEvent(a))}NC(C1,"dispatchDiscreteCustomEvent");var jC=Object.defineProperty,CC=(t,a)=>jC(t,"name",{value:a,configurable:!0}),S0=Ud[" useInsertionEffect ".trim().toString()];function cs(t){const a=T.useRef(t);return typeof S0=="function"?S0(()=>{a.current=t}):ls(()=>{a.current=t}),T.useMemo(()=>((...s)=>a.current?.(...s)),[])}CC(cs,"useCallbackRef");var DC=Object.defineProperty,ft=(t,a)=>DC(t,"name",{value:a,configurable:!0}),Cd="dismissableLayer.update",RC="dismissableLayer.pointerDownOutside",kC="dismissableLayer.focusOutside",E0,D1=T.createContext({layers:new Set,layersWithOutsidePointerEventsDisabled:new Set,branches:new Set,dismissableSurfaces:new Set}),OC=T.forwardRef(ft(function(a,s){const{disableOutsidePointerEvents:r=!1,deferPointerDownOutside:l=!1,onEscapeKeyDown:u,onPointerDownOutside:f,onFocusOutside:p,onInteractOutside:g,onDismiss:m,...y}=a,v=T.useContext(D1),[b,E]=T.useState(null),S=b?.ownerDocument??globalThis?.document,[,N]=T.useState({}),M=Fn(s,E),R=Array.from(v.layers),[_]=[...v.layersWithOutsidePointerEventsDisabled].slice(-1),C=_?R.indexOf(_):-1,U=b?R.indexOf(b):-1,H=v.layersWithOutsidePointerEventsDisabled.size>0,Z=U>=C,K=T.useRef(!1),V=k1(ee=>{f?.(ee),g?.(ee),ee.defaultPrevented||m?.()},{ownerDocument:S,deferPointerDownOutside:l,isDeferredPointerDownOutsideRef:K,dismissableSurfaces:v.dismissableSurfaces,shouldHandlePointerDownOutside:T.useCallback(ee=>{if(!(ee instanceof Node))return!1;const ye=[...v.branches].some(he=>he.contains(ee));return Z&&!ye},[v.branches,Z])}),I=O1(ee=>{if(l&&K.current)return;const ye=ee.target;[...v.branches].some(fe=>fe.contains(ye))||(p?.(ee),g?.(ee),ee.defaultPrevented||m?.())},S),Q=b?U===R.length-1:!1,te=cs(ee=>{ee.key==="Escape"&&(u?.(ee),!ee.defaultPrevented&&m&&(ee.preventDefault(),m()))});return T.useEffect(()=>{if(Q)return S.addEventListener("keydown",te,{capture:!0}),()=>S.removeEventListener("keydown",te,{capture:!0})},[S,Q,te]),T.useEffect(()=>{if(b)return r&&(v.layersWithOutsidePointerEventsDisabled.size===0&&(E0=S.body.style.pointerEvents,S.body.style.pointerEvents="none"),v.layersWithOutsidePointerEventsDisabled.add(b)),v.layers.add(b),Dd(),()=>{r&&(v.layersWithOutsidePointerEventsDisabled.delete(b),v.layersWithOutsidePointerEventsDisabled.size===0&&(S.body.style.pointerEvents=E0))}},[b,S,r,v]),T.useEffect(()=>()=>{b&&(v.layers.delete(b),v.layersWithOutsidePointerEventsDisabled.delete(b),Dd())},[b,v]),T.useEffect(()=>{const ee=ft(()=>N({}),"handleUpdate");return document.addEventListener(Cd,ee),()=>document.removeEventListener(Cd,ee)},[]),h.jsx(Na.div,{...y,ref:M,style:{pointerEvents:H?Z?"auto":"none":void 0,...a.style},onFocusCapture:Sn(a.onFocusCapture,I.onFocusCapture),onBlurCapture:Sn(a.onBlurCapture,I.onBlurCapture),onPointerDownCapture:Sn(a.onPointerDownCapture,V.onPointerDownCapture)})},"DismissableLayer"));function R1(){const t=T.useContext(D1),[a,s]=T.useState(null);return T.useEffect(()=>{if(a)return t.dismissableSurfaces.add(a),()=>{t.dismissableSurfaces.delete(a)}},[a,t.dismissableSurfaces]),s}ft(R1,"useDismissableLayerSurface");var _C=ft(()=>!0,"IS_TRUE");function k1(t,a){const{ownerDocument:s=globalThis?.document,deferPointerDownOutside:r=!1,isDeferredPointerDownOutsideRef:l,dismissableSurfaces:u,shouldHandlePointerDownOutside:f=_C}=a,p=cs(t),g=T.useRef(!1),m=T.useRef(!1),y=T.useRef(new Map),v=T.useRef(()=>{});return T.useEffect(()=>{function b(){m.current=!1,l.current=!1,y.current.clear()}ft(b,"resetOutsideInteraction");function E(){return Array.from(y.current.values()).some(Boolean)}ft(E,"isOutsideInteractionIntercepted");function S(C){if(!m.current)return;const U=C.target;U instanceof Node&&[...u].some(Z=>Z.contains(U))||y.current.set(C.type,!0),C.type==="click"&&window.setTimeout(()=>{m.current&&v.current()},0)}ft(S,"handleInteractionCapture");function N(C){m.current&&y.current.set(C.type,!1)}ft(N,"handleInteractionBubble");const M=ft(C=>{if(C.target&&!g.current){let U=function(){s.removeEventListener("click",v.current);const Z=E();b(),Z||Sh(RC,p,H,{discrete:!0})};if(ft(U,"handleAndDispatchPointerDownOutsideEvent"),!f(C.target)){s.removeEventListener("click",v.current),b(),g.current=!1;return}const H={originalEvent:C};m.current=!0,l.current=r&&C.button===0,y.current.clear(),!r||C.button!==0?U():(s.removeEventListener("click",v.current),v.current=U,s.addEventListener("click",v.current,{once:!0}))}else s.removeEventListener("click",v.current),b();g.current=!1},"handlePointerDown"),R=["pointerup","mousedown","mouseup","touchstart","touchend","click"];for(const C of R)s.addEventListener(C,S,!0),s.addEventListener(C,N);const _=window.setTimeout(()=>{s.addEventListener("pointerdown",M)},0);return()=>{window.clearTimeout(_),s.removeEventListener("pointerdown",M),s.removeEventListener("click",v.current);for(const C of R)s.removeEventListener(C,S,!0),s.removeEventListener(C,N)}},[s,p,r,l,u,f]),{onPointerDownCapture:ft(()=>g.current=!0,"onPointerDownCapture")}}ft(k1,"usePointerDownOutside");function O1(t,a=globalThis?.document){const s=cs(t),r=T.useRef(!1);return T.useEffect(()=>{const l=ft(u=>{u.target&&!r.current&&Sh(kC,s,{originalEvent:u},{discrete:!1})},"handleFocus");return a.addEventListener("focusin",l),()=>a.removeEventListener("focusin",l)},[a,s]),{onFocusCapture:ft(()=>r.current=!0,"onFocusCapture"),onBlurCapture:ft(()=>r.current=!1,"onBlurCapture")}}ft(O1,"useFocusOutside");function Dd(){const t=new CustomEvent(Cd);document.dispatchEvent(t)}ft(Dd,"dispatchUpdate");function Sh(t,a,s,{discrete:r}){const l=s.originalEvent.target,u=new CustomEvent(t,{bubbles:!1,cancelable:!0,detail:s});a&&l.addEventListener(t,a,{once:!0}),r?C1(l,u):l.dispatchEvent(u)}ft(Sh,"handleAndDispatchCustomEvent");var zC=Object.defineProperty,tt=(t,a)=>zC(t,"name",{value:a,configurable:!0}),Ff="focusScope.autoFocusOnMount",Kf="focusScope.autoFocusOnUnmount",T0={bubbles:!1,cancelable:!0},VC=T.forwardRef(tt(function(a,s){const{loop:r=!1,trapped:l=!1,branches:u,onMountAutoFocus:f,onUnmountAutoFocus:p,...g}=a,[m,y]=T.useState(null),v=cs(f),b=cs(p),E=T.useRef(null),S=Fn(s,y),N=T.useRef(u);T.useEffect(()=>{N.current=u});const M=T.useCallback(C=>C?m?.contains(C)?!0:!!N.current?.some(U=>U.contains(C)):!1,[m]),R=T.useRef({paused:!1,pause(){this.paused=!0},resume(){this.paused=!1}}).current;T.useEffect(()=>{if(l){let C=function(K){if(R.paused||!m)return;const V=K.target;M(V)?E.current=V:qn(E.current,{select:!0})},U=function(K){if(R.paused||!m)return;const V=K.relatedTarget;V!==null&&(M(V)||qn(E.current,{select:!0}))},H=function(K){if(document.activeElement===document.body)for(const I of K)I.removedNodes.length>0&&qn(m)};tt(C,"handleFocusIn"),tt(U,"handleFocusOut"),tt(H,"handleMutations"),document.addEventListener("focusin",C),document.addEventListener("focusout",U);const Z=new MutationObserver(H);return m&&Z.observe(m,{childList:!0,subtree:!0}),()=>{document.removeEventListener("focusin",C),document.removeEventListener("focusout",U),Z.disconnect()}}},[l,m,R.paused,M]),T.useEffect(()=>{if(m){A0.add(R);const C=document.activeElement;if(!m.contains(C)){const H=new CustomEvent(Ff,T0);m.addEventListener(Ff,v),m.dispatchEvent(H),H.defaultPrevented||(V1(H1(Eh(m)),{select:!0}),document.activeElement===C&&qn(m))}return()=>{m.removeEventListener(Ff,v);const H=m.ownerDocument,Z=CustomEvent;setTimeout(()=>{const K=new Z(Kf,T0);m.addEventListener(Kf,b),m.dispatchEvent(K),K.defaultPrevented||qn(C??H.body,{select:!0}),m.removeEventListener(Kf,b),A0.remove(R)},0)}}},[m,v,b,R]);const _=T.useCallback(C=>{if(!r&&!l||R.paused)return;const U=C.key==="Tab"&&!C.altKey&&!C.ctrlKey&&!C.metaKey,H=document.activeElement;if(U&&H){const Z=C.currentTarget,[K,V]=L1(Z);K&&V?!C.shiftKey&&H===V?(C.preventDefault(),r&&qn(K,{select:!0})):C.shiftKey&&H===K&&(C.preventDefault(),r&&qn(V,{select:!0})):H===Z&&C.preventDefault()}},[r,l,R.paused]);return h.jsx(Na.div,{tabIndex:-1,...g,ref:S,onKeyDown:_})},"FocusScope")),_1=T.createContext(null);function z1({registry:t,children:a}){return t?h.jsx(_1.Provider,{value:t,children:a}):a}tt(z1,"FocusScopeBranchProvider");function LC(){const[t,a]=T.useState([]),s=T.useMemo(()=>({add:tt(r=>a(l=>l.includes(r)?l:[...l,r]),"add"),remove:tt(r=>a(l=>l.filter(u=>u!==r)),"remove")}),[]);return{nodes:t,registry:s}}tt(LC,"useFocusScopeBranchRegistry");function BC(t){const a=T.useContext(_1);T.useEffect(()=>{if(!(!t||!a))return a.add(t),()=>a.remove(t)},[t,a])}tt(BC,"useFocusScopeBranch");function V1(t,{select:a=!1}={}){const s=document.activeElement;for(const r of t)if(qn(r,{select:a}),document.activeElement!==s)return}tt(V1,"focusFirst");function L1(t){const a=Eh(t),s=Rd(a,t),r=Rd(a.reverse(),t);return[s,r]}tt(L1,"getTabbableEdges");function Eh(t){const a=[],r=t.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_ELEMENT,{acceptNode:tt(l=>{const u=l.tagName==="INPUT"&&l.type==="hidden";return l.disabled||l.hidden||u?NodeFilter.FILTER_SKIP:l.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP},"acceptNode")});for(;r.nextNode();)a.push(r.currentNode);return a}tt(Eh,"getTabbableCandidates");function Rd(t,a){const s=typeof a.checkVisibility=="function"&&a.checkVisibility({checkVisibilityCSS:!0});for(const r of t)if(!(s?!r.checkVisibility({checkVisibilityCSS:!0}):B1(r,{upTo:a})))return r}tt(Rd,"findVisible");function B1(t,{upTo:a}){if(getComputedStyle(t).visibility==="hidden")return!0;for(;t;){if(a!==void 0&&t===a)return!1;if(getComputedStyle(t).display==="none")return!0;t=t.parentElement}return!1}tt(B1,"isHidden");function U1(t){return t.tagName==="INPUT"&&typeof t.select=="function"}tt(U1,"isSelectableInput");function qn(t,{select:a=!1}={}){if(t&&t.focus){const r=(t.ownerDocument??document).activeElement;t.focus({preventScroll:!0}),t!==r&&U1(t)&&a&&t.select()}}tt(qn,"focus");var A0=P1();function P1(){let t=[];return{add(a){const s=t[0];a!==s&&s?.pause(),t=kd(t,a),t.unshift(a)},remove(a){t=kd(t,a),t[0]?.resume()}}}tt(P1,"createFocusScopesStack");function kd(t,a){const s=[...t],r=s.indexOf(a);return r!==-1&&s.splice(r,1),s}tt(kd,"arrayRemove");function H1(t){return t.filter(a=>a.tagName!=="A")}tt(H1,"removeLinks");var UC=Object.defineProperty,PC=(t,a)=>UC(t,"name",{value:a,configurable:!0}),HC=T.forwardRef(PC(function(a,s){const{container:r,...l}=a,[u,f]=T.useState(!1);ls(()=>f(!0),[]);const p=r||u&&globalThis?.document?.body;return p?w1.createPortal(h.jsx(Na.div,{...l,ref:s}),p):null},"Portal")),GC=Object.defineProperty,Xn=(t,a)=>GC(t,"name",{value:a,configurable:!0});function G1(t,a){return T.useReducer((s,r)=>a[s][r]??s,t)}Xn(G1,"useStateMachine");var Th=Xn(t=>{const{present:a,children:s}=t,r=q1(a),l=typeof s=="function"?s({present:r.isPresent}):T.Children.only(s),u=Y1(r.ref,X1(l));return typeof s=="function"||r.isPresent?T.cloneElement(l,{ref:u}):null},"Presence");function q1(t){const[a,s]=T.useState(),r=T.useRef(null),l=T.useRef(t),u=T.useRef("none"),f=T.useRef(void 0),p=t?"mounted":"unmounted",[g,m]=G1(p,{mounted:{UNMOUNT:"unmounted",ANIMATION_OUT:"unmountSuspended"},unmountSuspended:{MOUNT:"mounted",ANIMATION_END:"unmounted"},unmounted:{MOUNT:"mounted"}});return T.useEffect(()=>{g==="mounted"?(u.current=f.current??$i(r.current),f.current=void 0):u.current="none"},[g]),ls(()=>{const y=r.current,v=l.current;if(v!==t){const E=u.current,S=$i(y);t?(f.current=S,m("MOUNT")):S==="none"||y?.display==="none"?m("UNMOUNT"):m(v&&E!==S?"ANIMATION_OUT":"UNMOUNT"),l.current=t}},[t,m]),ls(()=>{if(a){let y;const v=a.ownerDocument.defaultView??window,b=Xn(S=>{const M=$i(r.current).includes(CSS.escape(S.animationName));if(S.target===a&&M&&(m("ANIMATION_END"),!l.current)){const R=a.style.animationFillMode;a.style.animationFillMode="forwards",y=v.setTimeout(()=>{a.style.animationFillMode==="forwards"&&(a.style.animationFillMode=R)})}},"handleAnimationEnd"),E=Xn(S=>{S.target===a&&(u.current=$i(r.current))},"handleAnimationStart");return a.addEventListener("animationstart",E),a.addEventListener("animationcancel",b),a.addEventListener("animationend",b),()=>{v.clearTimeout(y),a.removeEventListener("animationstart",E),a.removeEventListener("animationcancel",b),a.removeEventListener("animationend",b)}}else m("ANIMATION_END")},[a,m]),{isPresent:["mounted","unmountSuspended"].includes(g),ref:T.useCallback(y=>{if(y){const v=getComputedStyle(y);r.current=v,f.current=$i(v)}else r.current=null;s(y)},[])}}Xn(q1,"usePresence");function Od(t,a){if(typeof t=="function")return t(a);t!=null&&(t.current=a)}Xn(Od,"setRef");function Y1(...t){const a=T.useRef(t);return a.current=t,T.useCallback(s=>{const r=a.current;let l=!1;const u=r.map(f=>{const p=Od(f,s);return!l&&typeof p=="function"&&(l=!0),p});if(l)return()=>{for(let f=0;f<u.length;f++){const p=u[f];typeof p=="function"?p():Od(r[f],null)}}},[])}Xn(Y1,"useStableComposedRefs");function $i(t){return t?.animationName||"none"}Xn($i,"getAnimationName");function X1(t){let a=Object.getOwnPropertyDescriptor(t.props,"ref")?.get,s=a&&"isReactWarning"in a&&a.isReactWarning;return s?t.ref:(a=Object.getOwnPropertyDescriptor(t,"ref")?.get,s=a&&"isReactWarning"in a&&a.isReactWarning,s?t.props.ref:t.props.ref||t.ref)}Xn(X1,"getElementRef");var qC=Object.defineProperty,Ah=(t,a)=>qC(t,"name",{value:a,configurable:!0}),cl=0,Xi=null;function YC(t){return Nh(),t.children}Ah(YC,"FocusGuards");function Nh(){T.useEffect(()=>{Xi||(Xi={start:_d(),end:_d()});const{start:t,end:a}=Xi;return document.body.firstElementChild!==t&&document.body.insertAdjacentElement("afterbegin",t),document.body.lastElementChild!==a&&document.body.insertAdjacentElement("beforeend",a),cl++,()=>{cl===1&&(Xi?.start.remove(),Xi?.end.remove(),Xi=null),cl=Math.max(0,cl-1)}},[])}Ah(Nh,"useFocusGuards");function _d(){const t=document.createElement("span");return t.setAttribute("data-radix-focus-guard",""),t.tabIndex=0,t.style.outline="none",t.style.opacity="0",t.style.position="fixed",t.style.pointerEvents="none",t}Ah(_d,"createFocusGuard");var bn=function(){return bn=Object.assign||function(a){for(var s,r=1,l=arguments.length;r<l;r++){s=arguments[r];for(var u in s)Object.prototype.hasOwnProperty.call(s,u)&&(a[u]=s[u])}return a},bn.apply(this,arguments)};function F1(t,a){var s={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&a.indexOf(r)<0&&(s[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var l=0,r=Object.getOwnPropertySymbols(t);l<r.length;l++)a.indexOf(r[l])<0&&Object.prototype.propertyIsEnumerable.call(t,r[l])&&(s[r[l]]=t[r[l]]);return s}function XC(t,a,s){if(s||arguments.length===2)for(var r=0,l=a.length,u;r<l;r++)(u||!(r in a))&&(u||(u=Array.prototype.slice.call(a,0,r)),u[r]=a[r]);return t.concat(u||Array.prototype.slice.call(a))}var Ml="right-scroll-bar-position",jl="width-before-scroll-bar",FC="with-scroll-bars-hidden",KC="--removed-body-scroll-bar-size";function Qf(t,a){return typeof t=="function"?t(a):t&&(t.current=a),t}function QC(t,a){var s=T.useState(function(){return{value:t,callback:a,facade:{get current(){return s.value},set current(r){var l=s.value;l!==r&&(s.value=r,s.callback(r,l))}}}})[0];return s.callback=a,s.facade}var ZC=typeof window<"u"?T.useLayoutEffect:T.useEffect,N0=new WeakMap;function IC(t,a){var s=QC(null,function(r){return t.forEach(function(l){return Qf(l,r)})});return ZC(function(){var r=N0.get(s);if(r){var l=new Set(r),u=new Set(t),f=s.current;l.forEach(function(p){u.has(p)||Qf(p,null)}),u.forEach(function(p){l.has(p)||Qf(p,f)})}N0.set(s,t)},[t]),s}function $C(t){return t}function WC(t,a){a===void 0&&(a=$C);var s=[],r=!1,l={read:function(){if(r)throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");return s.length?s[s.length-1]:t},useMedium:function(u){var f=a(u,r);return s.push(f),function(){s=s.filter(function(p){return p!==f})}},assignSyncMedium:function(u){for(r=!0;s.length;){var f=s;s=[],f.forEach(u)}s={push:function(p){return u(p)},filter:function(){return s}}},assignMedium:function(u){r=!0;var f=[];if(s.length){var p=s;s=[],p.forEach(u),f=s}var g=function(){var y=f;f=[],y.forEach(u)},m=function(){return Promise.resolve().then(g)};m(),s={push:function(y){f.push(y),m()},filter:function(y){return f=f.filter(y),s}}}};return l}function JC(t){t===void 0&&(t={});var a=WC(null);return a.options=bn({async:!0,ssr:!1},t),a}var K1=function(t){var a=t.sideCar,s=F1(t,["sideCar"]);if(!a)throw new Error("Sidecar: please provide `sideCar` property to import the right car");var r=a.read();if(!r)throw new Error("Sidecar medium not found");return T.createElement(r,bn({},s))};K1.isSideCarExport=!0;function eD(t,a){return t.useMedium(a),K1}var Q1=JC(),Zf=function(){},sc=T.forwardRef(function(t,a){var s=T.useRef(null),r=T.useState({onScrollCapture:Zf,onWheelCapture:Zf,onTouchMoveCapture:Zf}),l=r[0],u=r[1],f=t.forwardProps,p=t.children,g=t.className,m=t.removeScrollBar,y=t.enabled,v=t.shards,b=t.sideCar,E=t.noRelative,S=t.noIsolation,N=t.inert,M=t.allowPinchZoom,R=t.as,_=R===void 0?"div":R,C=t.gapMode,U=F1(t,["forwardProps","children","className","removeScrollBar","enabled","shards","sideCar","noRelative","noIsolation","inert","allowPinchZoom","as","gapMode"]),H=b,Z=IC([s,a]),K=bn(bn({},U),l);return T.createElement(T.Fragment,null,y&&T.createElement(H,{sideCar:Q1,removeScrollBar:m,shards:v,noRelative:E,noIsolation:S,inert:N,setCallbacks:u,allowPinchZoom:!!M,lockRef:s,gapMode:C}),f?T.cloneElement(T.Children.only(p),bn(bn({},K),{ref:Z})):T.createElement(_,bn({},K,{className:g,ref:Z}),p))});sc.defaultProps={enabled:!0,removeScrollBar:!0,inert:!1};sc.classNames={fullWidth:jl,zeroRight:Ml};var tD=function(){if(typeof __webpack_nonce__<"u")return __webpack_nonce__};function nD(){if(!document)return null;var t=document.createElement("style");t.type="text/css";var a=tD();return a&&t.setAttribute("nonce",a),t}function aD(t,a){t.styleSheet?t.styleSheet.cssText=a:t.appendChild(document.createTextNode(a))}function iD(t){var a=document.head||document.getElementsByTagName("head")[0];a.appendChild(t)}var sD=function(){var t=0,a=null;return{add:function(s){t==0&&(a=nD())&&(aD(a,s),iD(a)),t++},remove:function(){t--,!t&&a&&(a.parentNode&&a.parentNode.removeChild(a),a=null)}}},rD=function(){var t=sD();return function(a,s){T.useEffect(function(){return t.add(a),function(){t.remove()}},[a&&s])}},Z1=function(){var t=rD(),a=function(s){var r=s.styles,l=s.dynamic;return t(r,l),null};return a},oD={left:0,top:0,right:0,gap:0},If=function(t){return parseInt(t||"",10)||0},lD=function(t){var a=window.getComputedStyle(document.body),s=a[t==="padding"?"paddingLeft":"marginLeft"],r=a[t==="padding"?"paddingTop":"marginTop"],l=a[t==="padding"?"paddingRight":"marginRight"];return[If(s),If(r),If(l)]},cD=function(t){if(t===void 0&&(t="margin"),typeof window>"u")return oD;var a=lD(t),s=document.documentElement.clientWidth,r=window.innerWidth;return{left:a[0],top:a[1],right:a[2],gap:Math.max(0,r-s+a[2]-a[0])}},uD=Z1(),ns="data-scroll-locked",fD=function(t,a,s,r){var l=t.left,u=t.top,f=t.right,p=t.gap;return s===void 0&&(s="margin"),`
  .`.concat(FC,` {
   overflow: hidden `).concat(r,`;
   padding-right: `).concat(p,"px ").concat(r,`;
  }
  body[`).concat(ns,`] {
    overflow: hidden `).concat(r,`;
    overscroll-behavior: contain;
    `).concat([a&&"position: relative ".concat(r,";"),s==="margin"&&`
    padding-left: `.concat(l,`px;
    padding-top: `).concat(u,`px;
    padding-right: `).concat(f,`px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p,"px ").concat(r,`;
    `),s==="padding"&&"padding-right: ".concat(p,"px ").concat(r,";")].filter(Boolean).join(""),`
  }
  
  .`).concat(Ml,` {
    right: `).concat(p,"px ").concat(r,`;
  }
  
  .`).concat(jl,` {
    margin-right: `).concat(p,"px ").concat(r,`;
  }
  
  .`).concat(Ml," .").concat(Ml,` {
    right: 0 `).concat(r,`;
  }
  
  .`).concat(jl," .").concat(jl,` {
    margin-right: 0 `).concat(r,`;
  }
  
  body[`).concat(ns,`] {
    `).concat(KC,": ").concat(p,`px;
  }
`)},M0=function(){var t=parseInt(document.body.getAttribute(ns)||"0",10);return isFinite(t)?t:0},dD=function(){T.useEffect(function(){return document.body.setAttribute(ns,(M0()+1).toString()),function(){var t=M0()-1;t<=0?document.body.removeAttribute(ns):document.body.setAttribute(ns,t.toString())}},[])},hD=function(t){var a=t.noRelative,s=t.noImportant,r=t.gapMode,l=r===void 0?"margin":r;dD();var u=T.useMemo(function(){return cD(l)},[l]);return T.createElement(uD,{styles:fD(u,!a,l,s?"":"!important")})},zd=!1;if(typeof window<"u")try{var ul=Object.defineProperty({},"passive",{get:function(){return zd=!0,!0}});window.addEventListener("test",ul,ul),window.removeEventListener("test",ul,ul)}catch{zd=!1}var Fi=zd?{passive:!1}:!1,mD=function(t){return t.tagName==="TEXTAREA"},I1=function(t,a){if(!(t instanceof Element))return!1;var s=window.getComputedStyle(t);return s[a]!=="hidden"&&!(s.overflowY===s.overflowX&&!mD(t)&&s[a]==="visible")},pD=function(t){return I1(t,"overflowY")},gD=function(t){return I1(t,"overflowX")},j0=function(t,a){var s=a.ownerDocument,r=a;do{typeof ShadowRoot<"u"&&r instanceof ShadowRoot&&(r=r.host);var l=$1(t,r);if(l){var u=W1(t,r),f=u[1],p=u[2];if(f>p)return!0}r=r.parentNode}while(r&&r!==s.body);return!1},yD=function(t){var a=t.scrollTop,s=t.scrollHeight,r=t.clientHeight;return[a,s,r]},vD=function(t){var a=t.scrollLeft,s=t.scrollWidth,r=t.clientWidth;return[a,s,r]},$1=function(t,a){return t==="v"?pD(a):gD(a)},W1=function(t,a){return t==="v"?yD(a):vD(a)},xD=function(t,a){return t==="h"&&a==="rtl"?-1:1},bD=function(t,a,s,r,l){var u=xD(t,window.getComputedStyle(a).direction),f=u*r,p=s.target,g=a.contains(p),m=!1,y=f>0,v=0,b=0;do{if(!p)break;var E=W1(t,p),S=E[0],N=E[1],M=E[2],R=N-M-u*S;(S||R)&&$1(t,p)&&(v+=R,b+=S);var _=p.parentNode;p=_&&_.nodeType===Node.DOCUMENT_FRAGMENT_NODE?_.host:_}while(!g&&p!==document.body||g&&(a.contains(p)||a===p));return(y&&Math.abs(v)<1||!y&&Math.abs(b)<1)&&(m=!0),m},fl=function(t){return"changedTouches"in t?[t.changedTouches[0].clientX,t.changedTouches[0].clientY]:[0,0]},C0=function(t){return[t.deltaX,t.deltaY]},D0=function(t){return t&&"current"in t?t.current:t},wD=function(t,a){return t[0]===a[0]&&t[1]===a[1]},SD=function(t){return`
  .block-interactivity-`.concat(t,` {pointer-events: none;}
  .allow-interactivity-`).concat(t,` {pointer-events: all;}
`)},ED=0,Ki=[];function TD(t){var a=T.useRef([]),s=T.useRef([0,0]),r=T.useRef(),l=T.useState(ED++)[0],u=T.useState(Z1)[0],f=T.useRef(t);T.useEffect(function(){f.current=t},[t]),T.useEffect(function(){if(t.inert){document.body.classList.add("block-interactivity-".concat(l));var N=XC([t.lockRef.current],(t.shards||[]).map(D0),!0).filter(Boolean);return N.forEach(function(M){return M.classList.add("allow-interactivity-".concat(l))}),function(){document.body.classList.remove("block-interactivity-".concat(l)),N.forEach(function(M){return M.classList.remove("allow-interactivity-".concat(l))})}}},[t.inert,t.lockRef.current,t.shards]);var p=T.useCallback(function(N,M){if("touches"in N&&N.touches.length===2||N.type==="wheel"&&N.ctrlKey)return!f.current.allowPinchZoom;var R=fl(N),_=s.current,C="deltaX"in N?N.deltaX:_[0]-R[0],U="deltaY"in N?N.deltaY:_[1]-R[1],H,Z=N.target,K=Math.abs(C)>Math.abs(U)?"h":"v";if("touches"in N&&K==="h"&&Z.type==="range")return!1;var V=window.getSelection(),I=V&&V.anchorNode,Q=I?I===Z||I.contains(Z):!1;if(Q)return!1;var te=j0(K,Z);if(!te)return!0;if(te?H=K:(H=K==="v"?"h":"v",te=j0(K,Z)),!te)return!1;if(!r.current&&"changedTouches"in N&&(C||U)&&(r.current=H),!H)return!0;var ee=r.current||H;return bD(ee,M,N,ee==="h"?C:U)},[]),g=T.useCallback(function(N){var M=N;if(!(!Ki.length||Ki[Ki.length-1]!==u)){var R="deltaY"in M?C0(M):fl(M),_=a.current.filter(function(H){return H.name===M.type&&(H.target===M.target||M.target===H.shadowParent)&&wD(H.delta,R)})[0];if(_&&_.should){M.cancelable&&M.preventDefault();return}if(!_){var C=(f.current.shards||[]).map(D0).filter(Boolean).filter(function(H){return H.contains(M.target)}),U=C.length>0?p(M,C[0]):!f.current.noIsolation;U&&M.cancelable&&M.preventDefault()}}},[]),m=T.useCallback(function(N,M,R,_){var C={name:N,delta:M,target:R,should:_,shadowParent:AD(R)};a.current.push(C),setTimeout(function(){a.current=a.current.filter(function(U){return U!==C})},1)},[]),y=T.useCallback(function(N){s.current=fl(N),r.current=void 0},[]),v=T.useCallback(function(N){m(N.type,C0(N),N.target,p(N,t.lockRef.current))},[]),b=T.useCallback(function(N){m(N.type,fl(N),N.target,p(N,t.lockRef.current))},[]);T.useEffect(function(){return Ki.push(u),t.setCallbacks({onScrollCapture:v,onWheelCapture:v,onTouchMoveCapture:b}),document.addEventListener("wheel",g,Fi),document.addEventListener("touchmove",g,Fi),document.addEventListener("touchstart",y,Fi),function(){Ki=Ki.filter(function(N){return N!==u}),document.removeEventListener("wheel",g,Fi),document.removeEventListener("touchmove",g,Fi),document.removeEventListener("touchstart",y,Fi)}},[]);var E=t.removeScrollBar,S=t.inert;return T.createElement(T.Fragment,null,S?T.createElement(u,{styles:SD(l)}):null,E?T.createElement(hD,{noRelative:t.noRelative,gapMode:t.gapMode}):null)}function AD(t){for(var a=null;t!==null;)t instanceof ShadowRoot&&(a=t.host,t=t.host),t=t.parentNode;return a}const ND=eD(Q1,TD);var J1=T.forwardRef(function(t,a){return T.createElement(sc,bn({},t,{ref:a,sideCar:ND}))});J1.classNames=sc.classNames;var MD=function(t){if(typeof document>"u")return null;var a=Array.isArray(t)?t[0]:t;return a.ownerDocument.body},Qi=new WeakMap,dl=new WeakMap,hl={},$f=0,e2=function(t){return t&&(t.host||e2(t.parentNode))},jD=function(t,a){return a.map(function(s){if(t.contains(s))return s;var r=e2(s);return r&&t.contains(r)?r:(console.error("aria-hidden",s,"in not contained inside",t,". Doing nothing"),null)}).filter(function(s){return!!s})},CD=function(t,a,s,r){var l=jD(a,Array.isArray(t)?t:[t]);hl[s]||(hl[s]=new WeakMap);var u=hl[s],f=[],p=new Set,g=new Set(l),m=function(v){!v||p.has(v)||(p.add(v),m(v.parentNode))};l.forEach(m);var y=function(v){!v||g.has(v)||Array.prototype.forEach.call(v.children,function(b){if(p.has(b))y(b);else try{var E=b.getAttribute(r),S=E!==null&&E!=="false",N=(Qi.get(b)||0)+1,M=(u.get(b)||0)+1;Qi.set(b,N),u.set(b,M),f.push(b),N===1&&S&&dl.set(b,!0),M===1&&b.setAttribute(s,"true"),S||b.setAttribute(r,"true")}catch(R){console.error("aria-hidden: cannot operate on ",b,R)}})};return y(a),p.clear(),$f++,function(){f.forEach(function(v){var b=Qi.get(v)-1,E=u.get(v)-1;Qi.set(v,b),u.set(v,E),b||(dl.has(v)||v.removeAttribute(r),dl.delete(v)),E||v.removeAttribute(s)}),$f--,$f||(Qi=new WeakMap,Qi=new WeakMap,dl=new WeakMap,hl={})}},DD=function(t,a,s){s===void 0&&(s="data-aria-hidden");var r=Array.from(Array.isArray(t)?t:[t]),l=MD(t);return l?(r.push.apply(r,Array.from(l.querySelectorAll("[aria-live], script"))),CD(r,l,s,"aria-hidden")):function(){return null}},RD=Object.defineProperty,Ht=(t,a)=>RD(t,"name",{value:a,configurable:!0}),t2="Dialog",[n2,a2]=bh(t2),[a5,un]=n2(t2),kD="DialogTrigger",OD=T.forwardRef(Ht(function(a,s){const{__scopeDialog:r,...l}=a,u=un(kD,r),f=Fn(s,u.triggerRef);return h.jsx(Na.button,{type:"button","aria-haspopup":"dialog","aria-expanded":u.open,"aria-controls":u.open?u.contentId:void 0,"data-state":rc(u.open),...l,ref:f,onClick:Sn(a.onClick,u.onOpenToggle)})},"DialogTrigger")),i2="DialogPortal",[_D,s2]=n2(i2,{forceMount:void 0}),r2=Ht(t=>{const{__scopeDialog:a,forceMount:s,children:r,container:l}=t,u=un(i2,a);return h.jsx(_D,{scope:a,forceMount:s,children:T.Children.map(r,f=>h.jsx(Th,{present:s||u.open,children:h.jsx(HC,{asChild:!0,container:l,children:f})}))})},"DialogPortal"),Vd="DialogOverlay",Mh=T.forwardRef(Ht(function(a,s){const r=s2(Vd,a.__scopeDialog),{forceMount:l=r.forceMount,...u}=a,f=un(Vd,a.__scopeDialog);return f.modal?h.jsx(Th,{present:l||f.open,children:h.jsx(VD,{...u,ref:s})}):null},"DialogOverlay")),zD=ic("DialogOverlay.RemoveScroll"),VD=T.forwardRef(Ht(function(a,s){const{__scopeDialog:r,...l}=a,u=un(Vd,r),f=R1(),p=Fn(s,f);return h.jsx(J1,{as:zD,allowPinchZoom:!0,shards:T.useMemo(()=>[u.contentRef,...u.branchNodes.map(g=>({current:g}))],[u.contentRef,u.branchNodes]),children:h.jsx(Na.div,{"data-state":rc(u.open),...l,ref:p,style:{pointerEvents:"auto",...l.style}})})},"DialogOverlayImpl")),Dr="DialogContent",jh=T.forwardRef(Ht(function(a,s){const r=s2(Dr,a.__scopeDialog),{forceMount:l=r.forceMount,...u}=a,f=un(Dr,a.__scopeDialog);return h.jsx(Th,{present:l||f.open,children:f.modal?h.jsx(LD,{...u,ref:s}):h.jsx(BD,{...u,ref:s})})},"DialogContent")),LD=T.forwardRef(Ht(function(a,s){const r=un(Dr,a.__scopeDialog),l=T.useRef(null),u=Fn(s,r.contentRef,l);return T.useEffect(()=>{const f=l.current;if(f)return DD(f)},[]),h.jsx(o2,{...a,ref:u,trapFocus:r.open,disableOutsidePointerEvents:r.open,onCloseAutoFocus:Sn(a.onCloseAutoFocus,f=>{f.preventDefault(),r.triggerRef.current?.focus()}),onPointerDownOutside:Sn(a.onPointerDownOutside,f=>{const p=f.detail.originalEvent,g=p.button===0&&p.ctrlKey===!0;(p.button===2||g)&&f.preventDefault()}),onFocusOutside:Sn(a.onFocusOutside,f=>f.preventDefault())})},"DialogContentModal")),BD=T.forwardRef(Ht(function(a,s){const r=un(Dr,a.__scopeDialog),l=T.useRef(!1),u=T.useRef(!1);return h.jsx(o2,{...a,ref:s,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:f=>{a.onCloseAutoFocus?.(f),f.defaultPrevented||(l.current||r.triggerRef.current?.focus(),f.preventDefault()),l.current=!1,u.current=!1},onInteractOutside:f=>{a.onInteractOutside?.(f),f.defaultPrevented||(l.current=!0,f.detail.originalEvent.type==="pointerdown"&&(u.current=!0));const p=f.target;r.triggerRef.current?.contains(p)&&f.preventDefault(),f.detail.originalEvent.type==="focusin"&&u.current&&f.preventDefault()}})},"DialogContentNonModal")),o2=T.forwardRef(Ht(function(a,s){const{__scopeDialog:r,trapFocus:l,onOpenAutoFocus:u,onCloseAutoFocus:f,"aria-describedby":p,children:g,...m}=a,y=un(Dr,r);return Nh(),h.jsx(z1,{registry:y.branchRegistry,children:h.jsx(VC,{asChild:!0,loop:!0,trapped:l,branches:y.branchNodes,onMountAutoFocus:u,onUnmountAutoFocus:f,children:h.jsx(OC,{role:"dialog",id:y.contentId,"aria-labelledby":y.titlePresent?y.titleId:void 0,"aria-describedby":y.descriptionPresent?l2(p,y.descriptionId):p,"data-state":rc(y.open),...m,ref:s,deferPointerDownOutside:!0,onDismiss:()=>y.onOpenChange(!1),children:g})})})},"DialogContentImpl")),Ch=T.forwardRef(Ht(function(a,s){const{__scopeDialog:r,...l}=a,u=un("DialogTitle",r),{setTitleCount:f}=u;return ls(()=>(f(p=>p+1),()=>f(p=>p-1)),[f]),h.jsx(Na.h2,{id:u.titleId,...l,ref:s})},"DialogTitle")),Dh=T.forwardRef(Ht(function(a,s){const{__scopeDialog:r,...l}=a,u=un("DialogDescription",r),{setDescriptionCount:f}=u;return ls(()=>(f(p=>p+1),()=>f(p=>p-1)),[f]),h.jsx(Na.p,{id:u.descriptionId,...l,ref:s})},"DialogDescription")),UD="DialogClose",Rh=T.forwardRef(Ht(function(a,s){const{__scopeDialog:r,...l}=a,u=un(UD,r);return h.jsx(Na.button,{type:"button",...l,ref:s,onClick:Sn(a.onClick,()=>u.onOpenChange(!1))})},"DialogClose"));function l2(...t){const a=new Set;for(const s of t)if(typeof s=="string")for(const r of String(s).trim().split(/\s+/))r&&a.add(r);return a.size>0?Array.from(a).join(" "):void 0}Ht(l2,"concatAriaDescribedby");function rc(t){return t?"open":"closed"}Ht(rc,"getState");const PD=(t,a)=>{const s=new Array(t.length+a.length);for(let r=0;r<t.length;r++)s[r]=t[r];for(let r=0;r<a.length;r++)s[t.length+r]=a[r];return s},HD=(t,a)=>({classGroupId:t,validator:a}),c2=(t=new Map,a=null,s)=>({nextPart:t,validators:a,classGroupId:s}),Gl="-",R0=[],GD="arbitrary..",qD=t=>{const a=XD(t),{conflictingClassGroups:s,conflictingClassGroupModifiers:r}=t;return{getClassGroupId:f=>{if(f.startsWith("[")&&f.endsWith("]"))return YD(f);const p=f.split(Gl),g=p[0]===""&&p.length>1?1:0;return u2(p,g,a)},getConflictingClassGroupIds:(f,p)=>{if(p){const g=r[f],m=s[f];return g?m?PD(m,g):g:m||R0}return s[f]||R0}}},u2=(t,a,s)=>{if(t.length-a===0)return s.classGroupId;const l=t[a],u=s.nextPart.get(l);if(u){const m=u2(t,a+1,u);if(m)return m}const f=s.validators;if(f===null)return;const p=a===0?t.join(Gl):t.slice(a).join(Gl),g=f.length;for(let m=0;m<g;m++){const y=f[m];if(y.validator(p))return y.classGroupId}},YD=t=>t.slice(1,-1).indexOf(":")===-1?void 0:(()=>{const a=t.slice(1,-1),s=a.indexOf(":"),r=a.slice(0,s);return r?GD+r:void 0})(),XD=t=>{const{theme:a,classGroups:s}=t;return FD(s,a)},FD=(t,a)=>{const s=c2();for(const r in t){const l=t[r];kh(l,s,r,a)}return s},kh=(t,a,s,r)=>{const l=t.length;for(let u=0;u<l;u++){const f=t[u];KD(f,a,s,r)}},KD=(t,a,s,r)=>{if(typeof t=="string"){QD(t,a,s);return}if(typeof t=="function"){ZD(t,a,s,r);return}ID(t,a,s,r)},QD=(t,a,s)=>{const r=t===""?a:f2(a,t);r.classGroupId=s},ZD=(t,a,s,r)=>{if($D(t)){kh(t(r),a,s,r);return}a.validators===null&&(a.validators=[]),a.validators.push(HD(s,t))},ID=(t,a,s,r)=>{const l=Object.entries(t),u=l.length;for(let f=0;f<u;f++){const[p,g]=l[f];kh(g,f2(a,p),s,r)}},f2=(t,a)=>{let s=t;const r=a.split(Gl),l=r.length;for(let u=0;u<l;u++){const f=r[u];let p=s.nextPart.get(f);p||(p=c2(),s.nextPart.set(f,p)),s=p}return s},$D=t=>"isThemeGetter"in t&&t.isThemeGetter===!0,WD=t=>{if(t<1)return{get:()=>{},set:()=>{}};let a=0,s=Object.create(null),r=Object.create(null);const l=(u,f)=>{s[u]=f,a++,a>t&&(a=0,r=s,s=Object.create(null))};return{get(u){let f=s[u];if(f!==void 0)return f;if((f=r[u])!==void 0)return l(u,f),f},set(u,f){u in s?s[u]=f:l(u,f)}}},xr="!",k0=":",JD=[],O0=(t,a,s,r,l)=>({modifiers:t,hasImportantModifier:a,baseClassName:s,maybePostfixModifierPosition:r,isExternal:l}),e4=t=>{const{prefix:a,experimentalParseClassName:s}=t;let r=l=>{const u=[];let f=0,p=0,g=0,m;const y=l.length;for(let M=0;M<y;M++){const R=l[M];if(f===0&&p===0){if(R===k0){u.push(l.slice(g,M)),g=M+1;continue}if(R==="/"){m=M;continue}}if(R==="[")f++;else if(R==="]")f--;else if(R==="(")p++;else if(R===")")p--;else if(R==="\\")M++;else if(R==='"'||R==="'")for(;++M<y;){const _=l[M];if(_==="\\")M++;else if(_===R)break}}const v=u.length===0?l:l.slice(g);let b=v,E=!1;v.endsWith(xr)?(b=v.slice(0,-1),E=!0):v.startsWith(xr)&&(b=v.slice(1),E=!0);const S=E&&v.startsWith(xr)?xr.length:0,N=m&&m>g?m-g-S:void 0;return O0(u,E,b,N)};if(a){const l=a+k0,u=r;r=f=>f.startsWith(l)?u(f.slice(l.length)):O0(JD,!1,f,void 0,!0)}if(s){const l=r;r=u=>s({className:u,parseClassName:l})}return r},t4=t=>{const a=new Map;return t.orderSensitiveModifiers.forEach((s,r)=>{a.set(s,1e6+r)}),s=>{const r=[];let l=[];for(let u=0;u<s.length;u++){const f=s[u],p=f[0]==="[",g=a.has(f);p||g?(l.length>0&&(l.sort(),r.push(...l),l=[]),r.push(f)):l.push(f)}return l.length>0&&(l.sort(),r.push(...l)),r}},n4=t=>({cache:WD(t.cacheSize),parseClassName:e4(t),sortModifiers:t4(t),postfixLookupClassGroupIds:a4(t),...qD(t)}),a4=t=>{const a=Object.create(null),s=t.postfixLookupClassGroups;if(s)for(let r=0;r<s.length;r++)a[s[r]]=!0;return a},i4=/\s+/,s4=(t,a)=>{const{parseClassName:s,getClassGroupId:r,getConflictingClassGroupIds:l,sortModifiers:u,postfixLookupClassGroupIds:f}=a,p=[],g=t.trim().split(i4);let m="";for(let y=g.length-1;y>=0;y-=1){const v=g[y],{isExternal:b,modifiers:E,hasImportantModifier:S,baseClassName:N,maybePostfixModifierPosition:M}=s(v);if(b){m=v+(m.length>0?" "+m:m);continue}let R=!!M,_;if(R){const K=N.substring(0,M);_=r(K);const V=_&&f[_]?r(N):void 0;V&&V!==_&&(_=V,R=!1)}else _=r(N);if(!_){if(!R){m=v+(m.length>0?" "+m:m);continue}if(_=r(N),!_){m=v+(m.length>0?" "+m:m);continue}R=!1}const C=E.length===0?"":E.length===1?E[0]:u(E).join(":"),U=S?C+xr:C,H=U+_;if(p.indexOf(H)>-1)continue;p.push(H);const Z=l(_,R);for(let K=0;K<Z.length;++K){const V=Z[K];p.push(U+V)}m=v+(m.length>0?" "+m:m)}return m},r4=(...t)=>{let a=0,s,r,l="";for(;a<t.length;)(s=t[a++])&&(r=d2(s))&&(l&&(l+=" "),l+=r);return l},d2=t=>{if(typeof t=="string")return t;let a,s="";for(let r=0;r<t.length;r++)t[r]&&(a=d2(t[r]))&&(s&&(s+=" "),s+=a);return s},o4=(t,...a)=>{let s,r,l,u;const f=g=>{const m=a.reduce((y,v)=>v(y),t());return s=n4(m),r=s.cache.get,l=s.cache.set,u=p,p(g)},p=g=>{const m=r(g);if(m)return m;const y=s4(g,s);return l(g,y),y};return u=f,(...g)=>u(r4(...g))},l4=[],it=t=>{const a=s=>s[t]||l4;return a.isThemeGetter=!0,a.themeKey=t,a},h2=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,m2=/^\((?:(\w[\w-]*):)?(.+)\)$/i,c4=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,u4=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,f4=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,p2=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,d4=/^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,h4=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,m4=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,va=t=>c4.test(t),Se=t=>!!t&&!Number.isNaN(Number(t)),yn=t=>!!t&&Number.isInteger(Number(t)),Wf=t=>t.endsWith("%")&&Se(t.slice(0,-1)),Hn=t=>u4.test(t),g2=()=>!0,p4=t=>f4.test(t)&&!p2.test(t),g4=t=>d4.test(t)&&!p2.test(t),Oh=()=>!1,y4=t=>h4.test(t),v4=t=>m4.test(t),x4=t=>!ae(t)&&!se(t),b4=t=>t.startsWith("@container")&&(t[10]==="/"&&t[11]!==void 0||t[11]==="s"&&t[16]!==void 0&&t.startsWith("-size/",10)||t[11]==="n"&&t[18]!==void 0&&t.startsWith("-normal/",10)),w4=t=>Kn(t,x2,Oh),ae=t=>h2.test(t),Za=t=>Kn(t,b2,p4),S4=t=>Kn(t,w2,g4),E4=t=>Kn(t,O4,Se),T4=t=>Kn(t,E2,g2),A4=t=>Kn(t,S2,Oh),N4=t=>Kn(t,y2,Oh),M4=t=>Kn(t,v2,v4),ml=t=>Kn(t,T2,y4),se=t=>m2.test(t),Zi=t=>Ma(t,b2),j4=t=>Ma(t,w2,!0),C4=t=>Ma(t,S2),_0=t=>Ma(t,y2),D4=t=>Ma(t,x2),R4=t=>Ma(t,v2),pl=t=>Ma(t,T2,!0),k4=t=>Ma(t,E2,!0),Kn=(t,a,s)=>{const r=h2.exec(t);return r?r[1]?a(r[1]):s(r[2]):!1},Ma=(t,a,s=!1)=>{const r=m2.exec(t);return r?r[1]?a(r[1]):s:!1},y2=t=>t==="position"||t==="percentage",v2=t=>t==="image"||t==="url",x2=t=>t==="length"||t==="size"||t==="bg-size",b2=t=>t==="length",w2=t=>t!=="color",O4=t=>t==="number",S2=t=>t==="family-name",E2=t=>t==="number"||t==="weight",T2=t=>t==="shadow",_4=()=>{const t=it("color"),a=it("font"),s=it("text"),r=it("font-weight"),l=it("tracking"),u=it("leading"),f=it("breakpoint"),p=it("container"),g=it("spacing"),m=it("radius"),y=it("shadow"),v=it("inset-shadow"),b=it("text-shadow"),E=it("drop-shadow"),S=it("blur"),N=it("perspective"),M=it("aspect"),R=it("ease"),_=it("animate"),C=()=>["auto","avoid","all","avoid-page","page","left","right","column"],U=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],H=()=>[...U(),se,ae],Z=()=>["auto","hidden","clip","visible","scroll"],K=()=>["auto","contain","none"],V=()=>[se,ae,g],I=()=>[va,"full","auto",...V()],Q=()=>[yn,"none","subgrid",se,ae],te=()=>["auto",{span:["full",yn,se,ae]},yn,se,ae],ee=()=>[yn,"auto",se,ae],ye=()=>["auto","min","max","fr",se,ae],he=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],fe=()=>["start","end","center","stretch","center-safe","end-safe"],L=()=>["auto",...V()],F=()=>[va,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...V()],$=()=>[p,va,"screen","full","dvw","lvw","svw","min","max","fit",...V()],ce=()=>[va,"screen","full","lh","dvh","lvh","svh","min","max","fit",...V()],A=()=>[t,se,ae],G=()=>[...U(),_0,N4,{position:[se,ae]}],J=()=>["no-repeat",{repeat:["","x","y","space","round"]}],W=()=>["auto","cover","contain",D4,w4,{size:[se,ae]}],re=()=>[Wf,Zi,Za],de=()=>["","none","full",m,se,ae],ie=()=>["",Se,Zi,Za],Ge=()=>["solid","dashed","dotted","double"],je=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],Re=()=>[Se,Wf,j4,S4],An=()=>["","none",S,se,ae],Gt=()=>["none",Se,se,ae],ht=()=>["none",Se,se,ae],fn=()=>[Se,se,ae],tn=()=>[va,"full",...V()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[Hn],breakpoint:[Hn],color:[g2],container:[Hn],"drop-shadow":[Hn],ease:["in","out","in-out"],font:[x4],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[Hn],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[Hn],shadow:[Hn],spacing:["px",Se],text:[Hn],"text-shadow":[Hn],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",va,ae,se,M]}],container:["container"],"container-type":[{"@container":["","normal","size",se,ae]}],"container-named":[b4],columns:[{columns:[Se,"auto",ae,se,p]}],"break-after":[{"break-after":C()}],"break-before":[{"break-before":C()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only"],"not-sr":["not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:H()}],overflow:[{overflow:Z()}],"overflow-x":[{"overflow-x":Z()}],"overflow-y":[{"overflow-y":Z()}],overscroll:[{overscroll:K()}],"overscroll-x":[{"overscroll-x":K()}],"overscroll-y":[{"overscroll-y":K()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:I()}],"inset-x":[{"inset-x":I()}],"inset-y":[{"inset-y":I()}],start:[{"inset-s":I(),start:I()}],end:[{"inset-e":I(),end:I()}],"inset-bs":[{"inset-bs":I()}],"inset-be":[{"inset-be":I()}],top:[{top:I()}],right:[{right:I()}],bottom:[{bottom:I()}],left:[{left:I()}],visibility:["visible","invisible","collapse"],z:[{z:[yn,"auto",se,ae]}],basis:[{basis:[va,"full","auto",p,...V()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[Se,va,"auto","initial","none",se,ae]}],grow:[{grow:["",Se,se,ae]}],shrink:[{shrink:["",Se,se,ae]}],order:[{order:[yn,"first","last","none",se,ae]}],"grid-cols":[{"grid-cols":Q()}],"col-start-end":[{col:te()}],"col-start":[{"col-start":ee()}],"col-end":[{"col-end":ee()}],"grid-rows":[{"grid-rows":Q()}],"row-start-end":[{row:te()}],"row-start":[{"row-start":ee()}],"row-end":[{"row-end":ee()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":ye()}],"auto-rows":[{"auto-rows":ye()}],gap:[{gap:V()}],"gap-x":[{"gap-x":V()}],"gap-y":[{"gap-y":V()}],"justify-content":[{justify:[...he(),"normal"]}],"justify-items":[{"justify-items":[...fe(),"normal"]}],"justify-self":[{"justify-self":["auto",...fe()]}],"align-content":[{content:["normal",...he()]}],"align-items":[{items:[...fe(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...fe(),{baseline:["","last"]}]}],"place-content":[{"place-content":he()}],"place-items":[{"place-items":[...fe(),"baseline"]}],"place-self":[{"place-self":["auto",...fe()]}],p:[{p:V()}],px:[{px:V()}],py:[{py:V()}],ps:[{ps:V()}],pe:[{pe:V()}],pbs:[{pbs:V()}],pbe:[{pbe:V()}],pt:[{pt:V()}],pr:[{pr:V()}],pb:[{pb:V()}],pl:[{pl:V()}],m:[{m:L()}],mx:[{mx:L()}],my:[{my:L()}],ms:[{ms:L()}],me:[{me:L()}],mbs:[{mbs:L()}],mbe:[{mbe:L()}],mt:[{mt:L()}],mr:[{mr:L()}],mb:[{mb:L()}],ml:[{ml:L()}],"space-x":[{"space-x":V()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":V()}],"space-y-reverse":["space-y-reverse"],size:[{size:F()}],"inline-size":[{inline:["auto",...$()]}],"min-inline-size":[{"min-inline":["auto",...$()]}],"max-inline-size":[{"max-inline":["none",...$()]}],"block-size":[{block:["auto",...ce()]}],"min-block-size":[{"min-block":["auto",...ce()]}],"max-block-size":[{"max-block":["none",...ce()]}],w:[{w:[p,"screen",...F()]}],"min-w":[{"min-w":[p,"screen","none",...F()]}],"max-w":[{"max-w":[p,"screen","none","prose",{screen:[f]},...F()]}],h:[{h:["screen","lh",...F()]}],"min-h":[{"min-h":["screen","lh","none",...F()]}],"max-h":[{"max-h":["screen","lh","none",...F()]}],"font-size":[{text:["base",s,Zi,Za]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[r,k4,T4]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",Wf,ae]}],"font-family":[{font:[C4,A4,a]}],"font-features":[{"font-features":[ae]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[l,se,ae]}],"line-clamp":[{"line-clamp":[Se,"none",se,ae]}],leading:[{leading:["none",u,...V()]}],"list-image":[{"list-image":["none",se,ae]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",se,ae]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:A()}],"text-color":[{text:A()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...Ge(),"wavy"]}],"text-decoration-thickness":[{decoration:[Se,"from-font","auto",Zi,_0,Za]}],"text-decoration-color":[{decoration:A()}],"underline-offset":[{"underline-offset":[Se,"auto",se,ae]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:V()}],"tab-size":[{tab:[yn,se,ae]}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",se,ae]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",se,ae]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:G()}],"bg-repeat":[{bg:J()}],"bg-size":[{bg:W()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},yn,se,ae],radial:["",se,ae],conic:["",yn,se,ae]},R4,M4]}],"bg-color":[{bg:A()}],"gradient-from-pos":[{from:re()}],"gradient-via-pos":[{via:re()}],"gradient-to-pos":[{to:re()}],"gradient-from":[{from:A()}],"gradient-via":[{via:A()}],"gradient-to":[{to:A()}],rounded:[{rounded:de()}],"rounded-s":[{"rounded-s":de()}],"rounded-e":[{"rounded-e":de()}],"rounded-t":[{"rounded-t":de()}],"rounded-r":[{"rounded-r":de()}],"rounded-b":[{"rounded-b":de()}],"rounded-l":[{"rounded-l":de()}],"rounded-ss":[{"rounded-ss":de()}],"rounded-se":[{"rounded-se":de()}],"rounded-ee":[{"rounded-ee":de()}],"rounded-es":[{"rounded-es":de()}],"rounded-tl":[{"rounded-tl":de()}],"rounded-tr":[{"rounded-tr":de()}],"rounded-br":[{"rounded-br":de()}],"rounded-bl":[{"rounded-bl":de()}],"border-w":[{border:ie()}],"border-w-x":[{"border-x":ie()}],"border-w-y":[{"border-y":ie()}],"border-w-s":[{"border-s":ie()}],"border-w-e":[{"border-e":ie()}],"border-w-bs":[{"border-bs":ie()}],"border-w-be":[{"border-be":ie()}],"border-w-t":[{"border-t":ie()}],"border-w-r":[{"border-r":ie()}],"border-w-b":[{"border-b":ie()}],"border-w-l":[{"border-l":ie()}],"divide-x":[{"divide-x":ie()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":ie()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...Ge(),"hidden","none"]}],"divide-style":[{divide:[...Ge(),"hidden","none"]}],"border-color":[{border:A()}],"border-color-x":[{"border-x":A()}],"border-color-y":[{"border-y":A()}],"border-color-s":[{"border-s":A()}],"border-color-e":[{"border-e":A()}],"border-color-bs":[{"border-bs":A()}],"border-color-be":[{"border-be":A()}],"border-color-t":[{"border-t":A()}],"border-color-r":[{"border-r":A()}],"border-color-b":[{"border-b":A()}],"border-color-l":[{"border-l":A()}],"divide-color":[{divide:A()}],"outline-style":[{outline:[...Ge(),"none","hidden"]}],"outline-offset":[{"outline-offset":[Se,se,ae]}],"outline-w":[{outline:["",Se,Zi,Za]}],"outline-color":[{outline:A()}],shadow:[{shadow:["","inner","none",y,pl,ml]}],"shadow-color":[{shadow:A()}],"inset-shadow":[{"inset-shadow":["none",v,pl,ml]}],"inset-shadow-color":[{"inset-shadow":A()}],"ring-w":[{ring:ie()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:A()}],"ring-offset-w":[{"ring-offset":[Se,Za]}],"ring-offset-color":[{"ring-offset":A()}],"inset-ring-w":[{"inset-ring":ie()}],"inset-ring-color":[{"inset-ring":A()}],"text-shadow":[{"text-shadow":["none",b,pl,ml]}],"text-shadow-color":[{"text-shadow":A()}],opacity:[{opacity:[Se,se,ae]}],"mix-blend":[{"mix-blend":[...je(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":je()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[Se]}],"mask-image-linear-from-pos":[{"mask-linear-from":Re()}],"mask-image-linear-to-pos":[{"mask-linear-to":Re()}],"mask-image-linear-from-color":[{"mask-linear-from":A()}],"mask-image-linear-to-color":[{"mask-linear-to":A()}],"mask-image-t-from-pos":[{"mask-t-from":Re()}],"mask-image-t-to-pos":[{"mask-t-to":Re()}],"mask-image-t-from-color":[{"mask-t-from":A()}],"mask-image-t-to-color":[{"mask-t-to":A()}],"mask-image-r-from-pos":[{"mask-r-from":Re()}],"mask-image-r-to-pos":[{"mask-r-to":Re()}],"mask-image-r-from-color":[{"mask-r-from":A()}],"mask-image-r-to-color":[{"mask-r-to":A()}],"mask-image-b-from-pos":[{"mask-b-from":Re()}],"mask-image-b-to-pos":[{"mask-b-to":Re()}],"mask-image-b-from-color":[{"mask-b-from":A()}],"mask-image-b-to-color":[{"mask-b-to":A()}],"mask-image-l-from-pos":[{"mask-l-from":Re()}],"mask-image-l-to-pos":[{"mask-l-to":Re()}],"mask-image-l-from-color":[{"mask-l-from":A()}],"mask-image-l-to-color":[{"mask-l-to":A()}],"mask-image-x-from-pos":[{"mask-x-from":Re()}],"mask-image-x-to-pos":[{"mask-x-to":Re()}],"mask-image-x-from-color":[{"mask-x-from":A()}],"mask-image-x-to-color":[{"mask-x-to":A()}],"mask-image-y-from-pos":[{"mask-y-from":Re()}],"mask-image-y-to-pos":[{"mask-y-to":Re()}],"mask-image-y-from-color":[{"mask-y-from":A()}],"mask-image-y-to-color":[{"mask-y-to":A()}],"mask-image-radial":[{"mask-radial":[se,ae]}],"mask-image-radial-from-pos":[{"mask-radial-from":Re()}],"mask-image-radial-to-pos":[{"mask-radial-to":Re()}],"mask-image-radial-from-color":[{"mask-radial-from":A()}],"mask-image-radial-to-color":[{"mask-radial-to":A()}],"mask-image-radial-shape":[{mask:["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":U()}],"mask-image-conic-pos":[{"mask-conic":[Se]}],"mask-image-conic-from-pos":[{"mask-conic-from":Re()}],"mask-image-conic-to-pos":[{"mask-conic-to":Re()}],"mask-image-conic-from-color":[{"mask-conic-from":A()}],"mask-image-conic-to-color":[{"mask-conic-to":A()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:G()}],"mask-repeat":[{mask:J()}],"mask-size":[{mask:W()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",se,ae]}],filter:[{filter:["","none",se,ae]}],blur:[{blur:An()}],brightness:[{brightness:[Se,se,ae]}],contrast:[{contrast:[Se,se,ae]}],"drop-shadow":[{"drop-shadow":["","none",E,pl,ml]}],"drop-shadow-color":[{"drop-shadow":A()}],grayscale:[{grayscale:["",Se,se,ae]}],"hue-rotate":[{"hue-rotate":[Se,se,ae]}],invert:[{invert:["",Se,se,ae]}],saturate:[{saturate:[Se,se,ae]}],sepia:[{sepia:["",Se,se,ae]}],"backdrop-filter":[{"backdrop-filter":["","none",se,ae]}],"backdrop-blur":[{"backdrop-blur":An()}],"backdrop-brightness":[{"backdrop-brightness":[Se,se,ae]}],"backdrop-contrast":[{"backdrop-contrast":[Se,se,ae]}],"backdrop-grayscale":[{"backdrop-grayscale":["",Se,se,ae]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[Se,se,ae]}],"backdrop-invert":[{"backdrop-invert":["",Se,se,ae]}],"backdrop-opacity":[{"backdrop-opacity":[Se,se,ae]}],"backdrop-saturate":[{"backdrop-saturate":[Se,se,ae]}],"backdrop-sepia":[{"backdrop-sepia":["",Se,se,ae]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":V()}],"border-spacing-x":[{"border-spacing-x":V()}],"border-spacing-y":[{"border-spacing-y":V()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",se,ae]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[Se,"initial",se,ae]}],ease:[{ease:["linear","initial",R,se,ae]}],delay:[{delay:[Se,se,ae]}],animate:[{animate:["none",_,se,ae]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[N,se,ae]}],"perspective-origin":[{"perspective-origin":H()}],rotate:[{rotate:Gt()}],"rotate-x":[{"rotate-x":Gt()}],"rotate-y":[{"rotate-y":Gt()}],"rotate-z":[{"rotate-z":Gt()}],scale:[{scale:ht()}],"scale-x":[{"scale-x":ht()}],"scale-y":[{"scale-y":ht()}],"scale-z":[{"scale-z":ht()}],"scale-3d":["scale-3d"],skew:[{skew:fn()}],"skew-x":[{"skew-x":fn()}],"skew-y":[{"skew-y":fn()}],transform:[{transform:[se,ae,"","none","gpu","cpu"]}],"transform-origin":[{origin:H()}],"transform-style":[{transform:["3d","flat"]}],translate:[{translate:tn()}],"translate-x":[{"translate-x":tn()}],"translate-y":[{"translate-y":tn()}],"translate-z":[{"translate-z":tn()}],"translate-none":["translate-none"],zoom:[{zoom:[yn,se,ae]}],accent:[{accent:A()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:A()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",se,ae]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scrollbar-thumb-color":[{"scrollbar-thumb":A()}],"scrollbar-track-color":[{"scrollbar-track":A()}],"scrollbar-gutter":[{"scrollbar-gutter":["auto","stable","both"]}],"scrollbar-w":[{scrollbar:["auto","thin","none"]}],"scroll-m":[{"scroll-m":V()}],"scroll-mx":[{"scroll-mx":V()}],"scroll-my":[{"scroll-my":V()}],"scroll-ms":[{"scroll-ms":V()}],"scroll-me":[{"scroll-me":V()}],"scroll-mbs":[{"scroll-mbs":V()}],"scroll-mbe":[{"scroll-mbe":V()}],"scroll-mt":[{"scroll-mt":V()}],"scroll-mr":[{"scroll-mr":V()}],"scroll-mb":[{"scroll-mb":V()}],"scroll-ml":[{"scroll-ml":V()}],"scroll-p":[{"scroll-p":V()}],"scroll-px":[{"scroll-px":V()}],"scroll-py":[{"scroll-py":V()}],"scroll-ps":[{"scroll-ps":V()}],"scroll-pe":[{"scroll-pe":V()}],"scroll-pbs":[{"scroll-pbs":V()}],"scroll-pbe":[{"scroll-pbe":V()}],"scroll-pt":[{"scroll-pt":V()}],"scroll-pr":[{"scroll-pr":V()}],"scroll-pb":[{"scroll-pb":V()}],"scroll-pl":[{"scroll-pl":V()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",se,ae]}],fill:[{fill:["none",...A()]}],"stroke-w":[{stroke:[Se,Zi,Za,E4]}],stroke:[{stroke:["none",...A()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{"container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["start","end","right","left"],"inset-y":["inset-bs","inset-be","top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],"place-content":["align-content","justify-content"],"place-items":["align-items","justify-items"],"place-self":["align-self","justify-self"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["ps","pe","pr","pl"],py:["pbs","pbe","pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["ms","me","mr","ml"],my:["mbs","mbe","mt","mb"],size:["w","h"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],sr:["not-sr","position","size","w","h","p","px","py","ps","pe","pbs","pbe","pt","pr","pb","pl","m","mx","my","ms","me","mbs","mbe","mt","mr","mb","ml","overflow","overflow-x","overflow-y","whitespace"],"not-sr":["sr"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-s","border-w-e","border-w-r","border-w-l"],"border-w-y":["border-w-bs","border-w-be","border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-s","border-color-e","border-color-r","border-color-l"],"border-color-y":["border-color-bs","border-color-be","border-color-t","border-color-b"],"mask-image-x-from-pos":["mask-image-r-from-pos","mask-image-l-from-pos"],"mask-image-x-to-pos":["mask-image-r-to-pos","mask-image-l-to-pos"],"mask-image-x-from-color":["mask-image-r-from-color","mask-image-l-from-color"],"mask-image-x-to-color":["mask-image-r-to-color","mask-image-l-to-color"],"mask-image-y-from-pos":["mask-image-t-from-pos","mask-image-b-from-pos"],"mask-image-y-to-pos":["mask-image-t-to-pos","mask-image-b-to-pos"],"mask-image-y-from-color":["mask-image-t-from-color","mask-image-b-from-color"],"mask-image-y-to-color":["mask-image-t-to-color","mask-image-b-to-color"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-ms","scroll-me","scroll-mr","scroll-ml"],"scroll-my":["scroll-mbs","scroll-mbe","scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-ps","scroll-pe","scroll-pr","scroll-pl"],"scroll-py":["scroll-pbs","scroll-pbe","scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}},z4=o4(_4);function A2(t){var a,s,r="";if(typeof t=="string"||typeof t=="number")r+=t;else if(typeof t=="object")if(Array.isArray(t)){var l=t.length;for(a=0;a<l;a++)t[a]&&(s=A2(t[a]))&&(r&&(r+=" "),r+=s)}else for(s in t)t[s]&&(r&&(r+=" "),r+=s);return r}function N2(){for(var t,a,s=0,r="",l=arguments.length;s<l;s++)(t=arguments[s])&&(a=A2(t))&&(r&&(r+=" "),r+=a);return r}function ne(...t){return z4(N2(t))}const V4=r2,M2=T.forwardRef(({className:t,...a},s)=>h.jsx(Mh,{ref:s,className:ne("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",t),...a}));M2.displayName=Mh.displayName;const L4=T.forwardRef(({className:t,children:a,...s},r)=>h.jsxs(V4,{children:[h.jsx(M2,{}),h.jsxs(jh,{ref:r,className:ne("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg max-h-[85vh] translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",t),...s,children:[a,h.jsxs(Rh,{className:"absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",children:[h.jsx(vh,{className:"h-4 w-4"}),h.jsx("span",{className:"sr-only",children:"Close"})]})]})]}));L4.displayName=jh.displayName;const B4=T.forwardRef(({className:t,...a},s)=>h.jsx(Ch,{ref:s,className:ne("text-lg font-semibold leading-none tracking-tight",t),...a}));B4.displayName=Ch.displayName;const U4=T.forwardRef(({className:t,...a},s)=>h.jsx(Dh,{ref:s,className:ne("text-sm text-muted-foreground",t),...a}));U4.displayName=Dh.displayName;function Cl({size:t="md",audience:a="family"}){const s=t==="hero"?"text-[clamp(2rem,5.6vw,6rem)]":t==="lg"?"text-[clamp(2rem,10vw,3rem)] sm:text-7xl":t==="sm"?"text-xl":"text-3xl";return h.jsxs("div",{className:"min-w-0 leading-[0.85] select-none","data-testid":"text-wordmark",children:[h.jsx("div",{className:ne("font-display text-gold-grad drop-shadow-[0_3px_0_hsl(228_80%_5%)]",s),children:a==="adult"?"ADULT":"FAMILY"}),h.jsx("div",{className:ne("font-display text-foreground",s),children:"GAME NIGHT"})]})}function En(t){return t==="team-one"?"hsl(var(--team-one))":t==="team-two"?"hsl(var(--team-two))":"hsl(var(--gold))"}function z0({answer:t,large:a,onClick:s,disabled:r,hostView:l}){const u=t.revealed,f=s?"button":"div",p=t.text?.length??0;return h.jsx("div",{className:"[perspective:900px]",children:h.jsx(f,{type:s?"button":void 0,onClick:s,disabled:s?r:void 0,"data-testid":"tile-answer-"+t.rank,title:t.text,className:ne("relative w-full block",a?"h-[9.5vh] min-h-14":"h-14",s&&!r&&"cursor-pointer active:scale-[0.98] transition-transform",s&&r&&"opacity-60"),children:h.jsxs(xe.div,{className:"absolute inset-0 [transform-style:preserve-3d]",initial:!1,animate:{rotateX:u?180:0},transition:{duration:.24,ease:[.22,1,.36,1]},children:[h.jsx("div",{className:"absolute inset-0 tile-face rounded-lg flex items-center justify-center [backface-visibility:hidden]",children:l&&t.text?h.jsxs("div",{className:"flex w-full items-center gap-3 px-3 text-left",children:[h.jsx("span",{className:"grid size-8 shrink-0 place-items-center rounded-full bg-navy-deep font-display text-sm text-gold",children:t.rank}),h.jsxs("span",{className:"min-w-0 flex-1",children:[h.jsx("span",{className:"block truncate font-cond text-lg font-bold uppercase text-foreground/90",children:t.text}),!!t.aliases?.length&&h.jsxs("span",{className:"block truncate text-[10px] text-muted-foreground",children:["Also accept: ",t.aliases.join(", ")]})]}),h.jsx("span",{className:"font-mono text-sm text-gold",children:t.points})]}):h.jsx("span",{className:ne("grid place-items-center rounded-full bg-navy-deep font-display text-gold ring-2 ring-gold/40",a?"size-[6.5vh] text-[3.4vh]":"size-9 text-lg"),children:t.rank})}),h.jsxs("div",{className:"absolute inset-0 tile-revealed rounded-lg flex items-center [backface-visibility:hidden] [transform:rotateX(180deg)]",children:[h.jsx("span",{className:ne("min-w-0 flex-1 px-3 text-left font-cond font-extrabold uppercase",a?ne("break-words leading-[1.05]",p>55?"text-[2vh]":p>24?"text-[2.8vh]":"text-[3.6vh]"):"truncate text-lg"),children:t.text??""}),h.jsx("span",{className:ne("h-full shrink-0 grid place-items-center border-l-2 border-navy-deep/30 font-display",a?"w-[10vh] text-[4vh]":"w-14 text-lg"),children:t.points??""})]})]})})})}function P4({flash:t}){return h.jsx(Yn,{children:t&&h.jsx(xe.div,{className:"pointer-events-none fixed inset-0 z-50 flex items-center justify-center gap-[3vw] bg-navy-deep/40",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},"data-testid":"overlay-strike",children:Array.from({length:Math.max(1,Math.min(3,t.count))}).map((a,s)=>h.jsx(xe.div,{initial:{scale:2.4,opacity:0,rotate:-8},animate:{scale:1,opacity:1,rotate:0},transition:{delay:s*.08,type:"spring",stiffness:420,damping:18},className:"grid size-[28vmin] place-items-center rounded-2xl border-[1.2vmin] border-strike bg-navy-deep/80",children:h.jsx(vh,{className:"size-[22vmin] text-strike",strokeWidth:3.5})},s))},t.key)})}function V0({strikes:t,size:a="md"}){return h.jsx("div",{className:"flex gap-2","data-testid":"status-strikes",children:[0,1,2].map(s=>h.jsx(xe.div,{animate:{scale:s<t?1:.85,opacity:s<t?1:.25},className:ne("grid place-items-center rounded-md border-2",s<t?"border-strike bg-strike/15 text-strike":"border-border text-muted-foreground",a==="lg"?"size-[7vh]":"size-8"),children:h.jsx(vh,{className:a==="lg"?"size-[5vh]":"size-5",strokeWidth:3})},s))})}const L0=["#f2c14e","#ffe7a3","#4fc3f7","#ff8a4c","#f6f1e3","#e23b4a"];function j2({count:t=140}){const a=T.useMemo(()=>Array.from({length:t}).map((s,r)=>({left:Math.random()*100,dx:(Math.random()-.5)*30+"vw",rot:Math.random()*900-450+"deg",dur:2.6+Math.random()*2.8+"s",delay:Math.random()*1.6+"s",w:6+Math.random()*8,h:10+Math.random()*10,c:L0[r%L0.length],round:Math.random()>.7})),[t]);return h.jsx("div",{className:"pointer-events-none fixed inset-0 z-40 overflow-hidden","aria-hidden":!0,"data-testid":"fx-confetti",children:a.map((s,r)=>h.jsx("span",{className:"confetti-piece",style:{left:s.left+"%",width:s.w,height:s.h,background:s.c,borderRadius:s.round?999:2,"--dx":s.dx,"--rot":s.rot,"--dur":s.dur,"--delay":s.delay}},r))})}function ql({seconds:t,running:a,paused:s,total:r,large:l}){const u=Math.ceil(t),f=r?Math.max(0,Math.min(1,t/r)):0,p=a&&u<=5;return h.jsxs("div",{className:ne("relative flex items-center gap-2 rounded-full border-2 px-3 font-mono tabular-nums",p?"border-strike text-strike":"border-gold/60 text-gold",l?"py-[0.8vh] text-[4.5vh] px-[2vh]":"py-1 text-lg"),"data-testid":"status-timer",children:[h.jsxs("span",{children:[String(Math.floor(u/60)).padStart(1,"0"),":",String(u%60).padStart(2,"0")]}),s&&h.jsx("span",{className:"text-xs font-sans font-bold uppercase tracking-wider text-foreground/70",children:"paused"}),!a&&!s&&u>0&&h.jsx("span",{className:"text-xs font-sans font-bold uppercase tracking-wider text-foreground/60",children:"held"}),r?h.jsx("span",{className:"absolute inset-x-3 -bottom-[3px] h-[3px] origin-left rounded bg-current transition-transform",style:{transform:"scaleX("+f+")"}}):null]})}function gl({team:t,active:a,large:s,testid:r}){return h.jsxs(xe.div,{layout:!0,className:ne("relative overflow-hidden rounded-xl border-2 bg-navy-deep/70",a?"border-gold":"border-border",s?"px-[2.5vh] py-[1.5vh]":"px-3 py-2"),"data-testid":r,children:[h.jsx("div",{className:"absolute inset-y-0 left-0 w-1.5",style:{background:En(t.id)}}),h.jsx("div",{className:ne("font-cond font-bold uppercase tracking-wide truncate",s?"text-[2.6vh]":"text-sm"),style:{color:En(t.id)},children:t.name}),h.jsx(xe.div,{initial:{y:-8,opacity:.4},animate:{y:0,opacity:1},className:ne("font-display text-foreground tabular-nums",s?"text-[7vh] leading-none":"text-3xl leading-none"),children:t.score},t.score),a&&h.jsx("div",{className:ne("mt-1 font-cond font-bold uppercase text-gold",s?"text-[1.8vh]":"text-[11px]"),children:"in control"})]})}function H4({status:t,error:a,onRetry:s,onDismiss:r}){if(t==="open"&&!a)return null;const l=t==="fatal";return h.jsxs("div",{className:ne("flex items-center gap-3 rounded-lg border px-3 py-2 text-sm",l||a?"border-strike/60 bg-strike/10":"border-gold/40 bg-gold/10"),"data-testid":"status-connection",role:"status",children:[t==="open"?h.jsx(Aj,{className:"size-4 shrink-0 text-strike"}):l?h.jsx(kj,{className:"size-4 shrink-0 text-strike"}):h.jsx(hj,{className:"size-4 shrink-0 animate-spin text-gold"}),h.jsx("span",{className:"flex-1",children:a??(t==="connecting"?"Connecting to the room...":"Connection lost. Reconnecting automatically...")}),(l||t==="reconnecting")&&h.jsxs("button",{type:"button",onClick:s,className:"inline-flex items-center gap-1 rounded-md border border-gold/50 px-2 py-1 font-semibold text-gold hover-elevate","data-testid":"button-retry-connection",children:[h.jsx(xj,{className:"size-3.5"}),"Retry now"]}),t==="open"&&a&&r&&h.jsx("button",{type:"button",onClick:r,className:"rounded-md px-2 py-1 text-muted-foreground hover-elevate","data-testid":"button-dismiss-error",children:"Dismiss"})]})}function as({code:t,size:a=180}){return h.jsx("div",{className:"inline-block rounded-xl bg-[#f6f1e3] p-3 shadow-lg","data-testid":"img-join-qr",children:h.jsx(p1,{value:Bd(t),size:a,bgColor:"#f6f1e3",fgColor:"#0b1640",level:"M"})})}function Dl({code:t,large:a}){return h.jsx("div",{className:ne("flex gap-1 font-display text-gold",a?"text-[6vh] gap-[0.6vh]":"text-2xl"),"data-testid":"text-room-code",children:t.split("").map((s,r)=>h.jsx("span",{className:ne("grid place-items-center rounded-md bg-navy-deep border border-gold/40",a?"w-[6vh] h-[8vh]":"w-8 h-10"),children:s},r))})}function Ld(t,a){return t.players.find(s=>s.id===a)?.name??"Unknown player"}function G4(t,a){return t.teams.find(s=>s.id===a)?.name??""}const Y4={showdown:"Family Showdown",trivia:"Trivia Challenge",price:"Guess the Price",phrase:"Finish the Phrase","beat-the-clock":"Beat the Clock","family-most-likely":"Family Most Likely To","most-likely":"Most Likely To","never-have-i-ever":"Never Have I Ever",couples:"Couples Showdown","would-you-rather":"Would You Rather","unfiltered-trivia":"Unfiltered Trivia","dirty-minds":"Dirty Minds","last-call":"Couples Confessions"};function _h(t,a=!1){return a&&t==="showdown"?"Adult Showdown":Y4[t]}const xa={bg:"#0e0914",panel:"#241229",ink:"#fff3df",accent:"#efc779",accent2:"#f48c9f",muted:"#d3bdd5"},wa={"beat-the-clock":{bg:"#100b24",panel:"#251b3d",ink:"#fff6e5",accent:"#ffcf62",accent2:"#ff706e",muted:"#c4b5d6",tag:"Stop · challenge · score",blurb:"2–20 players. Stop the spinning wheel, attempt a timed challenge, and race for 100 points. Pass safely any time."},"family-most-likely":{bg:"hsl(222 65% 10%)",panel:"hsl(224 55% 15%)",ink:"hsl(44 60% 93%)",accent:"hsl(42 86% 63%)",accent2:"hsl(356 82% 54%)",muted:"hsl(224 25% 70%)",tag:"Family · music · Gen Z",blurb:"Vote privately for who best fits a clean, funny prompt about Black family gatherings, music, and today’s culture."},showdown:{bg:"hsl(228 70% 9%)",panel:"hsl(226 62% 13%)",ink:"hsl(44 60% 93%)",accent:"hsl(42 86% 63%)",accent2:"hsl(356 82% 54%)",muted:"hsl(224 25% 70%)",tag:"Survey says",blurb:"Two teams, one board of simulated survey answers, face-offs, steals and Fast Money."},trivia:{bg:"hsl(252 58% 11%)",panel:"hsl(250 50% 18%)",ink:"hsl(250 40% 96%)",accent:"hsl(78 88% 62%)",accent2:"hsl(318 85% 66%)",muted:"hsl(250 22% 72%)",tag:"Black culture · ages 13+",blurb:"Six family-friendly categories on Black music, TV, food, history, the DMV and Gen Z culture. Designed for ages 13+; no After Dark topics."},price:{bg:"hsl(38 60% 91%)",panel:"hsl(40 70% 96%)",ink:"hsl(8 45% 16%)",accent:"hsl(6 82% 52%)",accent2:"hsl(172 60% 34%)",muted:"hsl(14 18% 40%)",tag:"Sealed bids",blurb:"One product at a time. Lock in a sealed dollar guess. Closest without going over takes the round."},phrase:{bg:"hsl(176 55% 10%)",panel:"hsl(176 40% 16%)",ink:"hsl(46 50% 92%)",accent:"hsl(14 92% 66%)",accent2:"hsl(48 95% 62%)",muted:"hsl(176 18% 66%)",tag:"Family culture · ages 13+",blurb:"Fill seven blanks with family-safe Black culture, music, social media, entertainment and regional references. Designed for ages 13+; no After Dark topics."},"most-likely":{...xa,tag:"Anonymous vote",blurb:"Vote privately for the player who best fits the prompt."},"last-call":{...xa,tag:"Couples · 21+",blurb:"Private answers, partner predictions, and playful courtroom or performance rounds for paired players. No alcohol required."},"never-have-i-ever":{...xa,tag:"Anonymous poll",blurb:"Answer anonymously or sit out. No drinking required."},couples:{...xa,tag:"Secret answers",blurb:"The host pairs players. Match your partner’s answer to score."},"would-you-rather":{...xa,tag:"Pick a side",blurb:"Make your choice privately and see the room’s split at reveal."},"unfiltered-trivia":{...xa,tag:"Private quiz",blurb:"Choose your answer privately. The key and totals appear at reveal."},"dirty-minds":{...xa,tag:"Double meaning",blurb:"Read the suggestive clue, fill in the innocent word or words, and see the punchline when the host reveals."}},C2={showdown:"'Bowlby One', sans-serif",trivia:"'Bricolage Grotesque', sans-serif",price:"'Fraunces', serif",phrase:"'Spline Sans Mono', monospace"};function Vr(t,a=!1){return a?{...wa[t],...xa}:wa[t]}function Yl(t,a=!1){const s=Vr(t,a);return{"--st-bg":s.bg,"--st-panel":s.panel,"--st-ink":s.ink,"--st-accent":s.accent,"--st-accent2":s.accent2,"--st-muted":s.muted,"--night-font":a?"'Fraunces', serif":C2[t],background:a?"radial-gradient(ellipse at 15% 0%, #391746, transparent 55%), radial-gradient(ellipse at 90% 100%, #49172d, transparent 50%), #0e0914":s.bg,color:s.ink}}const D2=t=>"/fgn-cast-diagnostic/".replace(/\/?$/,"/")+"images/prices/"+t+".svg",Rr=t=>t==null?"--":"$"+t.toLocaleString(void 0,{minimumFractionDigits:t%1?2:0,maximumFractionDigits:2}),ii=(t,a)=>t.entrants.find(s=>s.id===a)?.name??"Someone";function X4({mode:t,size:a=22}){const s=wa[t];return h.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24","aria-hidden":!0,children:[t==="showdown"&&h.jsxs(h.Fragment,{children:[h.jsx("rect",{x:"2",y:"5",width:"20",height:"14",rx:"2",fill:s.accent}),h.jsx("path",{d:"M6 12h12",stroke:s.bg,strokeWidth:"2"})]}),t==="trivia"&&[0,1,2].map(r=>[0,1,2].map(l=>h.jsx("rect",{x:2+l*7,y:2+r*7,width:"6",height:"6",rx:"1",fill:r===1&&l===1?s.accent2:s.accent},r+""+l))),t==="price"&&h.jsxs(h.Fragment,{children:[h.jsx("path",{d:"M3 12 12 3h8v8l-9 9z",fill:s.accent}),h.jsx("circle",{cx:"16",cy:"7",r:"1.8",fill:s.bg})]}),t==="phrase"&&[0,1,2,3].map(r=>h.jsx("rect",{x:2+r*5.5,y:r%2?13:9,width:"4",height:"2.5",fill:r===2?s.accent2:s.accent},r)),t==="beat-the-clock"?h.jsxs(h.Fragment,{children:[h.jsx("circle",{cx:"12",cy:"13",r:"9",fill:"none",stroke:s.accent,strokeWidth:"2"}),h.jsx("path",{d:"M12 7v6l4 2M9 1h6",stroke:s.accent,strokeWidth:"2",fill:"none"})]}):!C2[t]&&h.jsx("path",{d:"M18 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z",fill:s.accent})]})}function zh({night:t,big:a,highlight:s}){const r=t.standings.filter(u=>u.competition==="teams"),l=t.standings.filter(u=>u.competition==="individual");return h.jsxs("div",{className:ne("grid gap-4",r.length&&l.length&&"sm:grid-cols-2"),"data-testid":"list-standings",children:[r.length>0&&h.jsx(B0,{title:"Teams",icon:h.jsx(Xb,{className:"size-4"}),rows:r,big:a,highlight:s}),l.length>0&&h.jsx(B0,{title:"Players",icon:h.jsx(Cj,{className:"size-4"}),rows:l,big:a,highlight:s}),!r.length&&!l.length&&h.jsx("p",{className:"text-sm opacity-70","data-testid":"text-standings-empty",children:"Standings appear after the first completed Championship match. Quick Play does not count."})]})}function B0({title:t,icon:a,rows:s,big:r,highlight:l}){const u=[...s].sort((f,p)=>p.score-f.score||p.wins-f.wins);return h.jsxs("div",{children:[h.jsxs("div",{className:"mb-2 flex items-center gap-2 font-cond text-xs font-bold uppercase tracking-[0.18em] opacity-75",children:[a,t,h.jsx("span",{className:"ml-auto",children:"W / pts"})]}),h.jsx("ol",{className:"space-y-1",children:u.map((f,p)=>h.jsxs(xe.li,{layout:!0,className:ne("flex items-center gap-3 rounded-md px-2",r?"py-[0.8vh] text-[2.6vh]":"py-1 text-sm",f.id===l?"bg-[color:var(--st-accent,hsl(var(--gold)))]/20 ring-1 ring-[color:var(--st-accent,hsl(var(--gold)))]":"bg-black/10"),"data-testid":"row-standing-"+f.id,children:[h.jsx("span",{className:"w-5 font-mono opacity-60",children:p+1}),p===0&&f.wins>0&&h.jsx(ac,{className:"size-4",style:{color:"var(--st-accent, hsl(var(--gold)))"}}),h.jsx("span",{className:"flex-1 truncate font-semibold",children:f.name}),h.jsx("span",{className:"font-mono tabular-nums",children:f.wins}),h.jsx("span",{className:"w-16 text-right font-mono tabular-nums opacity-70",children:f.score})]},f.id))})]})}function R2({game:t,big:a,activeId:s}){return h.jsx("div",{className:"flex flex-wrap gap-2","data-testid":"list-entrants",children:t.entrants.map(r=>h.jsxs(xe.div,{layout:!0,className:ne("flex items-baseline gap-2 rounded-lg border-2 px-3",a?"py-[0.8vh]":"py-1",r.id===s?"border-[color:var(--st-accent)] bg-[color:var(--st-accent)]/15":"border-current/15 bg-black/10",t.winners.includes(r.id)&&"border-[color:var(--st-accent2)]"),"data-testid":"text-entrant-"+r.id,children:[h.jsx("span",{className:ne("truncate font-cond font-bold uppercase",a?"max-w-[16vw] text-[2.4vh]":"max-w-[9rem] text-sm"),children:r.name}),h.jsx(xe.span,{initial:{y:-6,opacity:.3},animate:{y:0,opacity:1},className:ne("font-mono tabular-nums",a?"text-[3vh]":"text-base"),children:r.score},r.score)]},r.id))})}function k2({prompt:t,slots:a,big:s}){const r=t.split("___");return h.jsx("p",{className:ne("leading-[1.9]",s?"text-[4vh]":"text-lg"),"data-testid":"text-phrase",children:r.map((l,u)=>{const f=a[u];return h.jsxs("span",{children:[l,u<r.length-1&&f&&h.jsxs("span",{className:ne("relative mx-1 inline-flex items-baseline gap-1 border-b-4 px-1 align-baseline font-mono font-bold uppercase",f.revealed?"border-[color:var(--st-accent2)] text-[color:var(--st-accent2)]":"border-[color:var(--st-accent)] text-[color:var(--st-accent)]"),"data-testid":"slot-"+f.index,children:[h.jsx("span",{className:ne("absolute -top-[0.9em] left-0 font-sans font-bold opacity-60",s?"text-[1.6vh]":"text-[10px]"),children:f.index+1}),f.revealed||f.answer?h.jsx(xe.span,{initial:{opacity:0,y:6},animate:{opacity:f.revealed?1:.55,y:0},children:f.answer??f.initial}):h.jsxs("span",{children:[f.initial,h.jsx("span",{className:"opacity-40",children:"_".repeat(4)})]})]})]},u)})})}function F4({show:t,big:a}){return t?h.jsx("div",{className:"absolute inset-0 z-40 grid place-items-center backdrop-blur-sm",style:{background:"color-mix(in oklab, var(--st-bg) 80%, transparent)"},"data-testid":"status-paused",children:h.jsx("div",{className:ne("night-display",a?"text-[9vh]":"text-3xl"),style:{color:"var(--st-accent)"},children:"Paused"})}):null}const K4=[{id:"family-most-likely",title:"Family Most Likely To",note:"Anonymous family vote"},{id:"most-likely",title:"Most Likely To",note:"Anonymous room vote"},{id:"never-have-i-ever",title:"Never Have I Ever",note:"Have / not yet"},{id:"would-you-rather",title:"Would You Rather",note:"Choose a side"},{id:"unfiltered-trivia",title:"Unfiltered Trivia",note:"Private phone answers"},{id:"dirty-minds",title:"Dirty Minds",note:"Suggestive clues, innocent reveals"}],Q4={mild:"Mild",spicy:"Spicy",unfiltered:"Unfiltered"},Jf="rounded-2xl border border-[#756044]/40 bg-[#171722]/90 shadow-[0_16px_40px_rgba(4,4,12,.24)]";function Z4({night:t,players:a=[],className:s,compact:r=!1}){const l=I4(t.game)?t.game:null,u=l?.mode==="family-most-likely",f=a.length,p=!!l&&(l.phase==="result"||l.phase==="finished");if(t.afterDark.gate!=="active"&&!u)return h.jsx("section",{className:ne(Jf,"grid min-h-56 place-items-center p-8 text-center",s),"data-testid":"after-dark-display-gated",children:h.jsxs("div",{className:"max-w-xl space-y-3",children:[h.jsx(qb,{className:"mx-auto size-8 text-[#efc779]"}),h.jsx("p",{className:"font-display text-2xl text-[#f5eee3]",children:"Waiting for the room"}),h.jsx("p",{className:"text-sm text-[#aaa5ae]",children:"The host can switch this room to After Dark · 21+ at any time."}),h.jsxs("p",{className:"font-mono text-xs text-[#efc779]",children:[f," ",f===1?"player":"players"," in the room"]})]})});if(!l||!l.question)return h.jsx("section",{className:ne(Jf,"grid min-h-56 place-items-center p-8 text-center",s),"data-testid":"after-dark-display-ready",children:h.jsxs("div",{className:"max-w-lg space-y-3",children:[h.jsx("span",{className:"mx-auto grid size-12 place-items-center rounded-2xl bg-[#efc779]/10 text-[#efc779]",children:h.jsx(Ej,{className:"size-6"})}),h.jsx("p",{className:"font-display text-3xl text-[#f5eee3]",children:t.mode==="family-most-likely"?"Family Most Likely To":"The room is ready"}),h.jsx("p",{className:"text-sm text-[#aaa5ae]",children:t.mode==="family-most-likely"?"The host is starting a family-friendly round.":"The host is choosing the first After Dark game."})]})});const g=l.question;return h.jsxs("section",{className:ne(Jf,"relative flex min-h-0 flex-col overflow-y-auto",r?"p-3 sm:p-4":"p-5 sm:p-8",s),"data-testid":"after-dark-display",children:[h.jsx("div",{"aria-hidden":!0,className:ne("pointer-events-none absolute right-0 top-0 rounded-bl-full bg-[#d9948d]/[.06]",r?"h-24 w-24":"h-40 w-40")}),h.jsxs("header",{className:"relative flex flex-wrap items-center gap-2",children:[h.jsx("span",{className:"rounded-full border border-[#efc779]/25 bg-[#efc779]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-[#efc779]",children:u?"Family Friendly":"After Dark · 21+"}),h.jsxs("span",{className:"rounded-full bg-white/[.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[.15em] text-[#c8c2ca]",children:[l.round," / ",l.total]}),h.jsxs("span",{className:"ml-auto text-xs text-[#aaa5ae]",children:[l.submitted," responses in"]})]}),h.jsx("p",{className:ne("relative font-bold uppercase tracking-[.18em] text-[#d9948d]",r?"mt-2 text-[clamp(.625rem,1.4vh,.75rem)]":"mt-6 text-xs"),children:u?"Family · music · Gen Z":`${g.category.replaceAll("-"," ")} · ${Q4[g.intensity]}${g.difficulty?` · ${g.difficulty}`:""}`}),h.jsx("h1",{className:ne("relative max-w-5xl font-display leading-tight text-[#f5eee3]",r?"mt-1 text-[clamp(1.1rem,4.2vh,2.5rem)]":"mt-3 text-3xl sm:text-5xl"),"data-testid":"text-after-dark-question",children:g.prompt}),g.options.length>0&&h.jsx("div",{className:ne("relative grid",r?"mt-3 gap-2":"mt-6 gap-3",g.options.length===2?"sm:grid-cols-2":"sm:grid-cols-2 lg:grid-cols-3"),children:g.options.map((m,y)=>h.jsxs("div",{className:ne("rounded-xl border border-[#77717e]/25 bg-[#101018]/80 font-semibold text-[#e8e0d7]",r?"p-2 sm:p-3 text-[clamp(.8rem,2vh,1rem)]":"p-4 text-base"),"data-testid":`after-dark-option-${y}`,children:[l.mode==="would-you-rather"&&h.jsx("span",{className:"mr-2 font-mono text-xs text-[#efc779]",children:String.fromCharCode(65+y)}),m]},`${y}-${m}`))}),p&&l.results?h.jsxs("div",{className:ne("relative border-t border-white/10",r?"mt-4 pt-3":"mt-8 pt-5"),"data-testid":"after-dark-aggregate-results",children:[g.answer&&h.jsxs("p",{className:"mb-3 text-lg font-bold text-[#efc779]",children:[l.mode==="dirty-minds"?"Innocent answer: ":"Answer: ",g.answer]}),g.explanation&&h.jsxs("p",{className:"mb-4 rounded-lg border border-[#efc779]/20 bg-[#efc779]/[.06] p-3 text-sm text-[#d8d2d8]","data-testid":"text-dirty-minds-explanation",children:[h.jsx("span",{className:"font-bold text-[#efc779]",children:"Host note:"})," ",g.explanation]}),h.jsxs("div",{className:"mb-4 flex items-center gap-2",children:[h.jsx(Fb,{className:"size-4 text-[#efc779]"}),h.jsx("h2",{className:"font-display text-xl text-[#f5eee3]",children:"The room says"})]}),l.results.labels.length>0&&h.jsx("div",{className:"space-y-3",children:l.results.labels.map(({label:m,count:y})=>{const v=Math.max(1,...l.results.labels.map(b=>b.count));return h.jsxs("div",{className:"grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1","data-testid":"after-dark-result-label",children:[h.jsx("span",{className:"truncate text-sm text-[#d8d2d8]",children:m}),h.jsx("span",{className:"font-mono text-sm text-[#efc779]",children:y}),h.jsx("span",{className:"col-span-2 h-1.5 overflow-hidden rounded-full bg-white/10",children:h.jsx(xe.span,{initial:{scaleX:0},animate:{scaleX:y/v},style:{transformOrigin:"left",width:"100%"},className:"block h-full rounded-full bg-[#d9948d]"})})]},m)})}),l.results.answers&&l.results.answers.length>0&&h.jsx("div",{className:"mt-4 grid gap-2 sm:grid-cols-2",children:l.results.answers.map((m,y)=>h.jsxs("article",{className:"rounded-xl border border-[#77717e]/20 bg-[#101018] p-3","data-testid":"after-dark-couple-result",children:[h.jsx("p",{className:"text-[10px] font-bold uppercase tracking-[.16em] text-[#d9948d]",children:m.pair}),h.jsx("p",{className:"mt-1 text-sm text-[#eee6d9]",children:m.answer})]},`${m.pair}-${y}`))}),l.results.labels.length===0&&!l.results.answers?.length&&h.jsx("p",{className:"text-sm text-[#aaa5ae]",children:"No aggregate responses to show this round."})]}):h.jsxs("div",{className:ne("relative flex items-center gap-2 text-xs text-[#aaa5ae]",r?"mt-4":"mt-7"),children:[h.jsx(oj,{className:"size-4 text-[#d9948d]"}),"Private submissions stay hidden until the host reveals the round."]})]})}function I4(t){return!!t&&K4.some(a=>a.id===t.mode)}var $4=Object.defineProperty,ja=(t,a)=>$4(t,"name",{value:a,configurable:!0}),W4="AlertDialog",[J4,i5]=bh(W4,[a2]),Ca=a2();T.forwardRef(ja(function(a,s){const{__scopeAlertDialog:r,...l}=a,u=Ca(r);return h.jsx(OD,{...u,...l,ref:s})},"AlertDialogTrigger"));var eR=ja(t=>{const{__scopeAlertDialog:a,...s}=t,r=Ca(a);return h.jsx(r2,{...r,...s})},"AlertDialogPortal"),O2=T.forwardRef(ja(function(a,s){const{__scopeAlertDialog:r,...l}=a,u=Ca(r);return h.jsx(Mh,{...u,...l,ref:s})},"AlertDialogOverlay")),tR="AlertDialogContent",[nR,aR]=J4(tR),_2=T.forwardRef(ja(function(a,s){const{__scopeAlertDialog:r,children:l,...u}=a,f=Ca(r),p=T.useRef(null),g=Fn(s,p),m=T.useRef(null);return h.jsx(nR,{scope:r,cancelRef:m,children:h.jsx(jh,{role:"alertdialog",...f,...u,ref:g,onOpenAutoFocus:Sn(u.onOpenAutoFocus,y=>{y.preventDefault(),m.current?.focus({preventScroll:!0})}),onPointerDownOutside:y=>y.preventDefault(),onInteractOutside:y=>y.preventDefault(),children:l})})},"AlertDialogContent")),z2=T.forwardRef(ja(function(a,s){const{__scopeAlertDialog:r,...l}=a,u=Ca(r);return h.jsx(Ch,{...u,...l,ref:s})},"AlertDialogTitle")),V2=T.forwardRef(ja(function(a,s){const{__scopeAlertDialog:r,...l}=a,u=Ca(r);return h.jsx(Dh,{...u,...l,ref:s})},"AlertDialogDescription")),L2=T.forwardRef(ja(function(a,s){const{__scopeAlertDialog:r,...l}=a,u=Ca(r);return h.jsx(Rh,{...u,...l,ref:s})},"AlertDialogAction")),iR="AlertDialogCancel",B2=T.forwardRef(ja(function(a,s){const{__scopeAlertDialog:r,...l}=a,{cancelRef:u}=aR(iR,r),f=Ca(r),p=Fn(s,u);return h.jsx(Rh,{...f,...l,ref:p})},"AlertDialogCancel"));const U0=t=>typeof t=="boolean"?`${t}`:t===0?"0":t,P0=N2,sR=(t,a)=>s=>{var r;if(a?.variants==null)return P0(t,s?.class,s?.className);const{variants:l,defaultVariants:u}=a,f=Object.keys(l).map(m=>{const y=s?.[m],v=u?.[m];if(y===null)return null;const b=U0(y)||U0(v);return l[m][b]}),p=s&&Object.entries(s).reduce((m,y)=>{let[v,b]=y;return b===void 0||(m[v]=b),m},{}),g=a==null||(r=a.compoundVariants)===null||r===void 0?void 0:r.reduce((m,y)=>{let{class:v,className:b,...E}=y;return Object.entries(E).every(S=>{let[N,M]=S;return Array.isArray(M)?M.includes({...u,...p}[N]):{...u,...p}[N]===M})?[...m,v,b]:m},[]);return P0(t,f,g,s?.class,s?.className)},Vh=sR("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover-elevate active-elevate-2",{variants:{variant:{default:"bg-primary text-primary-foreground border border-primary-border",destructive:"bg-destructive text-destructive-foreground shadow-sm border-destructive-border",outline:" border [border-color:var(--button-outline)] shadow-xs active:shadow-none ",secondary:"border bg-secondary text-secondary-foreground border border-secondary-border ",ghost:"border border-transparent",link:"text-primary underline-offset-4 hover:underline"},size:{default:"min-h-9 px-4 py-2",sm:"min-h-8 rounded-md px-3 text-xs",lg:"min-h-10 rounded-md px-8",icon:"h-9 w-9"}},defaultVariants:{variant:"default",size:"default"}}),rR=T.forwardRef(({className:t,variant:a,size:s,asChild:r=!1,...l},u)=>{const f=r?xC:"button";return h.jsx(f,{className:ne(Vh({variant:a,size:s,className:t})),ref:u,...l})});rR.displayName="Button";const oR=eR,U2=T.forwardRef(({className:t,...a},s)=>h.jsx(O2,{className:ne("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",t),...a,ref:s}));U2.displayName=O2.displayName;const lR=T.forwardRef(({className:t,...a},s)=>h.jsxs(oR,{children:[h.jsx(U2,{}),h.jsx(_2,{ref:s,className:ne("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",t),...a})]}));lR.displayName=_2.displayName;const cR=T.forwardRef(({className:t,...a},s)=>h.jsx(z2,{ref:s,className:ne("text-lg font-semibold",t),...a}));cR.displayName=z2.displayName;const uR=T.forwardRef(({className:t,...a},s)=>h.jsx(V2,{ref:s,className:ne("text-sm text-muted-foreground",t),...a}));uR.displayName=V2.displayName;const fR=T.forwardRef(({className:t,...a},s)=>h.jsx(L2,{ref:s,className:ne(Vh(),t),...a}));fR.displayName=L2.displayName;const dR=T.forwardRef(({className:t,...a},s)=>h.jsx(B2,{ref:s,className:ne(Vh({variant:"outline"}),"mt-2 sm:mt-0",t),...a}));dR.displayName=B2.displayName;const hR={gold:"bg-gradient-to-b from-[hsl(46_96%_70%)] to-[hsl(40_86%_52%)] text-navy-deep border-[hsl(46_100%_82%)] shadow-[0_4px_0_hsl(34_80%_30%)] active:shadow-[0_1px_0_hsl(34_80%_30%)] active:translate-y-[3px]",navy:"bg-secondary text-foreground border-border shadow-[0_3px_0_hsl(228_78%_6%)] active:translate-y-[2px] active:shadow-none",ghost:"bg-transparent text-foreground/85 border-border",danger:"bg-strike/90 text-foreground border-strike shadow-[0_4px_0_hsl(356_70%_28%)] active:translate-y-[3px] active:shadow-none",success:"bg-[hsl(160_55%_36%)] text-foreground border-[hsl(160_55%_46%)] shadow-[0_4px_0_hsl(160_55%_20%)] active:translate-y-[3px] active:shadow-none"},mR=T.forwardRef(({variant:t="navy",size:a="md",className:s,...r},l)=>h.jsx("button",{ref:l,type:"button",...r,className:ne("inline-flex min-w-0 items-center justify-center gap-2 whitespace-normal rounded-lg border-2 font-cond font-bold uppercase leading-tight tracking-wide transition-[transform,box-shadow] duration-75 hover-elevate disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0",a==="sm"?"h-9 px-3 text-sm":a==="lg"?"h-14 px-6 text-xl":"h-11 px-4 text-base",hR[t],s)}));mR.displayName="Btn";const pR={"whos-guilty":"Who's Guilty?","know-your-partner":"How Well Do You Know Your Partner?","spicy-couples":"Spicy Couples Questions","put-partner-on-spot":"Put Your Partner on the Spot","relationship-courtroom":"Relationship Courtroom","finish-sentence":"Finish Your Partner's Sentence"};function gR({game:t,meId:a}){if(!t.section)return null;const s=t.selectedPairs[0]?.players,r=s?.find(p=>p.id!==a),l=a===s?.[0].id?"prosecution":"defense",u=t.mechanic==="me-or-partner"?"Both partners: choose yourself or your partner privately. Names reveal together; matching picks earn the usual 50-point bonus.":t.mechanic==="predict-partner"?"Answer the question about yourself, then predict your partner’s answer about themselves. Both stay sealed. Each correct prediction earns 50 bonus points.":t.mechanic==="courtroom"?t.performanceStage==="perform"?`${s?.[0]?.name??"First partner"} prosecutes; ${s?.[1]?.name??"second partner"} defends. Keep it fictional and playful. You have 15 seconds; the audience votes afterward.`:"Jury: vote for the most convincing case. Partners sit out the jury vote. No penalty for passing.":t.mechanic==="performance"?t.performanceStage==="perform"?"Both partners have 15 seconds to perform, or skip freely. Get permission before imitating or roasting your partner. Audience voting follows.":"Audience: vote for the performance’s best quality. Performers sit out this vote.":t.mechanic==="sentence-completion"?"Complete the sentence about your partner privately. Answers reveal together. Keep the joke playful.":"Both partners answer independently. Answers reveal together; matching answers earn the usual 50-point bonus.",f=a&&s?.some(p=>p.id===a);return h.jsxs("div",{className:"space-y-2 rounded-xl border border-[#de91a7]/25 bg-[#de91a7]/[.07] p-3 text-sm text-[#eee6d9]","data-testid":"couples-instructions",children:[h.jsx("p",{className:"font-bold text-[#de91a7]",children:pR[t.section]}),h.jsx("p",{children:u}),f&&t.mechanic==="courtroom"&&t.performanceStage==="perform"&&h.jsxs("p",{children:["Your role: ",h.jsx("strong",{children:l}),"."]}),f&&t.mechanic==="predict-partner"&&h.jsxs("p",{children:["Your prediction is about ",h.jsx("strong",{children:r?.name}),"."]})]})}const P2={"couples-confessions":{title:"Couples Confessions",kicker:"Private answer",icon:fj,color:"#de91a7",note:"Your answer stays sealed until the reveal."}},yR={...P2["couples-confessions"],kicker:"Current card"},H2=t=>P2[t]??yR;function vR({game:t,large:a=!1}){const s=t.results,r=t.phase==="result"||t.phase==="finished";if(!s||!r)return null;const l=t.responseMode==="player-vote"||t.responseMode==="choice-vote";return h.jsxs("section",{className:"border-t border-white/10 pt-5","data-testid":"last-call-results",children:[h.jsxs("div",{className:"mb-4 flex items-center gap-2",children:[h.jsx(Fb,{className:"size-4 text-[#efc779]"}),h.jsx("h3",{className:ne("font-display text-[#f5eee3]",a?"text-2xl":"text-lg"),children:"The room revealed"}),l&&h.jsx("span",{className:"ml-auto rounded-full border border-[#efc779]/25 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[#efc779]",children:"Anonymous totals"})]}),s.labels.length>0&&h.jsx("div",{className:"space-y-3",children:s.labels.map(({label:u,count:f})=>{const p=Math.max(1,...s.labels.map(g=>g.count));return h.jsxs("div",{className:"grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1","data-testid":"last-call-result-label",children:[h.jsx("span",{className:"truncate text-sm text-[#d8d2d8]",children:u}),h.jsx("span",{className:"font-mono text-sm text-[#efc779]",children:f}),h.jsx("span",{className:"col-span-2 h-2 overflow-hidden rounded-full bg-white/10",children:h.jsx(xe.span,{initial:{scaleX:0},animate:{scaleX:f/p},style:{transformOrigin:"left",width:"100%",backgroundColor:H2(t.miniGame).color},className:"block h-full rounded-full"})})]},u)})}),!l&&s.answers.length>0&&h.jsx("div",{className:"mt-4 grid gap-2 sm:grid-cols-2",children:s.answers.map(({player:u,answer:f},p)=>h.jsxs("article",{className:"rounded-xl border border-[#77717e]/20 bg-[#101018] p-3","data-testid":`last-call-answer-${p}`,children:[h.jsx("p",{className:"text-[10px] font-bold uppercase tracking-[.16em] text-[#d9948d]",children:u}),h.jsx("p",{className:"mt-1 text-sm text-[#eee6d9]",children:f}),s.answers[p].prediction!==void 0&&h.jsxs("p",{className:"mt-2 text-xs text-[#de91a7]",children:["Predicted: ",s.answers[p].prediction," · ",s.answers[p].matched?"Match! +50":"No match"]})]},`${p}-${u}`))}),s.labels.length===0&&(l||s.answers.length===0)&&h.jsx("p",{className:"text-sm text-[#aaa5ae]",children:"No responses to show this round."})]})}function xR({game:t,players:a=[],className:s}){const r=H2(t.miniGame),l=r.icon,u=t.phase==="result"||t.phase==="finished",f=t.phase==="open"?"Lock it in on your phone. The room will reveal together.":"The next round is getting ready.";return h.jsxs("section",{className:ne("relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-[#100b13] px-5 py-6 text-[#f5eee3] sm:px-10 sm:py-8 lg:px-[5vw]",s),"data-testid":"stage-last-call",children:[h.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_0%,rgba(116,35,77,.35),transparent_42%),radial-gradient(ellipse_at_88%_100%,rgba(81,46,105,.28),transparent_42%)]"}),h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("span",{className:"grid size-11 place-items-center rounded-2xl border border-[#efc779]/25 bg-[#efc779]/[.08] text-[#efc779]",children:h.jsx(l,{className:"size-5"})}),h.jsxs("div",{children:[h.jsx("p",{className:"text-[10px] font-bold uppercase tracking-[.25em] text-[#efc779]",children:"After Dark · 21+"}),h.jsx("p",{className:"font-display text-lg text-[#f5eee3]",children:"Couples Confessions"})]}),h.jsxs("span",{className:"ml-auto rounded-full border border-white/10 px-3 py-1.5 font-mono text-sm text-[#d6cdd6]","data-testid":"text-tv-round",children:[t.round," ",h.jsx("span",{className:"text-[#817984]",children:"/"})," ",t.total]})]}),h.jsx("div",{className:"mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center py-10",children:h.jsxs(xe.div,{initial:{opacity:0,y:18},animate:{opacity:1,y:0},className:"space-y-6",children:[h.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[h.jsx("span",{className:"rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[.16em]",style:{backgroundColor:`${r.color}18`,color:r.color},children:r.title}),h.jsxs("span",{className:"text-xs font-bold uppercase tracking-[.16em] text-[#a59aa7]",children:[t.category," · ",t.intensity]})]}),h.jsx("h1",{className:"max-w-5xl font-display text-3xl leading-[1.08] text-[#f5eee3] sm:text-5xl lg:text-[clamp(3.25rem,6vw,6.5rem)]","data-testid":"text-tv-last-call-prompt",children:t.prompt}),t.selectedPlayer&&h.jsxs(xe.div,{initial:{rotateX:360,opacity:0},animate:{rotateX:0,opacity:1},transition:{duration:1.3},className:"font-display text-3xl text-[#efc779]",children:["In the spotlight: ",t.selectedPlayer.name]},t.turnKey),t.selectedPairs.map((p,g)=>h.jsx("p",{className:"text-xl text-[#de91a7]",children:p.players.map(m=>m.name).join(" + ")},g)),h.jsx(gR,{game:t}),t.options.length>0&&h.jsx("div",{className:ne("grid gap-3",t.options.length===2?"sm:grid-cols-2":"sm:grid-cols-2 lg:grid-cols-3"),"data-testid":"list-tv-last-call-options",children:t.options.map((p,g)=>h.jsxs("div",{className:"rounded-2xl border border-white/10 bg-[#1c1721]/90 p-4 text-base font-semibold sm:p-5 sm:text-xl",children:[h.jsx("span",{className:"mb-2 block font-mono text-xs",style:{color:r.color},children:String.fromCharCode(65+g)}),p]},`${g}-${p}`))}),u?h.jsx(vR,{game:t,large:!0}):h.jsxs("div",{className:"flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 text-sm text-[#bcb3bc]",role:"status",children:[h.jsx("span",{className:"grid size-9 place-items-center rounded-xl bg-white/[.06]",children:h.jsx(qb,{className:"size-4 text-[#efc779]"})}),h.jsx("span",{className:"flex-1",children:f}),h.jsxs("span",{className:"font-mono text-xs",children:[t.submitted+t.skippedCount," / ",t.eligibleCount," finished · ",t.skippedCount," passed"]})]})]},`${t.round}-${t.miniGame}-${t.phase}`)}),h.jsxs("footer",{className:"flex flex-wrap items-center gap-2 border-t border-white/10 pt-4",children:[h.jsx(Xb,{className:"size-4 text-[#efc779]"}),h.jsxs("span",{className:"text-xs font-bold uppercase tracking-[.15em] text-[#bcb3bc]",children:[a.length||t.entrants.length," at the table"]}),h.jsx("span",{className:"ml-auto text-xs text-[#8f8593]",children:"Passing is always okay · No alcohol required"})]})]})}const Xl=[{id:"spotlight",label:"SPOTLIGHT",lines:["SPOTLIGHT"],start:"#8f3e64",end:"#51243e"},{id:"quick-think",label:"QUICK THINK",lines:["QUICK","THINK"],start:"#267889",end:"#163f55"},{id:"wild-card",label:"WILD CARD",lines:["WILD","CARD"],start:"#7556a4",end:"#3b2b5d"},{id:"make-us-laugh",label:"MAKE US LAUGH",lines:["MAKE US","LAUGH"],start:"#b27648",end:"#673b25"},{id:"showtime",label:"SHOWTIME",lines:["SHOWTIME"],start:"#8f3e64",end:"#51243e"},{id:"team-play",label:"TEAM PLAY",lines:["TEAM","PLAY"],start:"#267889",end:"#163f55"},{id:"big-finish",label:"BIG FINISH",lines:["BIG","FINISH"],start:"#7556a4",end:"#3b2b5d"},{id:"lightning",label:"LIGHTNING",lines:["LIGHTNING"],start:"#b27648",end:"#673b25"}];function gr(t,a){const s=t*Math.PI/180;return{x:320+a*Math.cos(s),y:320+a*Math.sin(s)}}function bR(){return h.jsxs("svg",{viewBox:"0 0 640 640",className:"h-full w-full overflow-visible",role:"img","aria-label":"Eight-category Beat the Clock wheel",children:[h.jsxs("defs",{children:[null,h.jsxs("radialGradient",{id:"beat-clock-studio-wheel-hub",cx:"34%",cy:"24%",children:[h.jsx("stop",{offset:"0%",stopColor:"#fff0b9"}),h.jsx("stop",{offset:"42%",stopColor:"#f3ca68"}),h.jsx("stop",{offset:"100%",stopColor:"#a66d21"})]}),h.jsxs("linearGradient",{id:"beat-clock-studio-wheel-rim",x1:"0",y1:"0",x2:"1",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:"#fff0b3"}),h.jsx("stop",{offset:"32%",stopColor:"#c08a32"}),h.jsx("stop",{offset:"62%",stopColor:"#fff0b3"}),h.jsx("stop",{offset:"100%",stopColor:"#8f5d1d"})]}),Xl.map((t,a)=>h.jsxs("linearGradient",{id:`beat-clock-wheel-sector-${a}`,x1:"0",y1:"0",x2:"1",y2:"1",children:[h.jsx("stop",{offset:"0%",stopColor:t.start}),h.jsx("stop",{offset:"100%",stopColor:t.end})]},t.id))]}),h.jsxs("g",{filter:"url(#beat-clock-studio-wheel-shadow)",children:[h.jsx("circle",{cx:"320",cy:"320",r:"309",fill:"#180f21"}),h.jsx("circle",{cx:"320",cy:"320",r:"302",fill:"url(#beat-clock-studio-wheel-rim)"}),h.jsx("circle",{cx:"320",cy:"320",r:"290",fill:"#24172c",stroke:"#fff0b4",strokeOpacity:".3",strokeWidth:"2"}),h.jsx("circle",{cx:"320",cy:"320",r:"278",fill:"#33203e",stroke:"#9d6e2b",strokeWidth:"3"}),Array.from({length:48},(t,a)=>{const s=-90+a*7.5,r=gr(s,a%4===0?278:282),l=gr(s,291);return h.jsx("line",{x1:r.x,y1:r.y,x2:l.x,y2:l.y,stroke:"#f1d398",strokeOpacity:a%4===0?".88":".4",strokeWidth:a%4===0?"2.5":"1.2",strokeLinecap:"round"},`tick-${a}`)}),Xl.map((t,a)=>{const s=-112.5+a*45,r=s+45,l=gr(s,265),u=gr(r,265),f=s+22.5,p=gr(f,180);let g=f+90;return g>90&&g<270&&(g-=180),h.jsxs("g",{children:[h.jsx("path",{d:`M 320 320 L ${l.x} ${l.y} A 265 265 0 0 1 ${u.x} ${u.y} Z`,fill:`url(#beat-clock-wheel-sector-${a})`,stroke:"#24162d",strokeWidth:"7"}),h.jsx("path",{d:`M 320 320 L ${l.x} ${l.y} A 265 265 0 0 1 ${u.x} ${u.y} Z`,fill:"none",stroke:"#fff0bf",strokeOpacity:".28",strokeWidth:"2"}),h.jsx("text",{x:p.x,y:p.y,textAnchor:"middle",dominantBaseline:"middle",transform:`rotate(${g} ${p.x} ${p.y})`,fontFamily:"Barlow Condensed, sans-serif",fontSize:"26",fontWeight:"800",letterSpacing:"1",fill:"#fff5dd",stroke:"#24162d",strokeWidth:"2",paintOrder:"stroke",children:t.lines.map((m,y)=>h.jsx("tspan",{x:p.x,dy:t.lines.length===1?0:y===0?-11:22,children:m},m))})]},t.id)}),h.jsx("circle",{cx:"320",cy:"320",r:"75",fill:"#21142d",stroke:"url(#beat-clock-studio-wheel-rim)",strokeWidth:"10"}),h.jsx("circle",{cx:"320",cy:"320",r:"59",fill:"url(#beat-clock-studio-wheel-hub)",stroke:"#fff0bb",strokeOpacity:".8",strokeWidth:"2"}),h.jsx("circle",{cx:"320",cy:"320",r:"47",fill:"none",stroke:"#69431b",strokeOpacity:".75",strokeWidth:"2"}),h.jsx("text",{x:"320",y:"329",textAnchor:"middle",fill:"#2b1b35",fontFamily:"Bowlby One, sans-serif",fontSize:"26",letterSpacing:".5",children:"FGN"})]}),h.jsx("circle",{cx:"320",cy:"320",r:"291",fill:"none",stroke:"#fff5d3",strokeOpacity:".65",strokeWidth:"3"})]})}const wR=[{id:"music-culture",label:"Music & Culture",target:80},{id:"cookout-family",label:"Everyday Humor",target:75},{id:"dating-drama",label:"Dating & Relationship Drama",target:80},{id:"acting-impressions",label:"Acting & Impersonations",target:85},{id:"baltimore-dmv",label:"Baltimore & DMV Edition",target:40},{id:"nostalgia",label:"Nostalgia",target:60},{id:"roast-improv",label:"Roast & Improv",target:80}],SR=Object.freeze(Object.fromEntries(wR.map(({id:t,label:a})=>[t,a])));function ER(t){return SR[t]??"Challenge"}const H0="rounded-2xl border border-current/10 bg-[color:var(--st-panel)]";function G0({game:t,large:a=!1}){const s=[...t.entrants].sort((r,l)=>l.score-r.score||r.name.localeCompare(l.name));return h.jsxs("ol",{className:ne("space-y-1.5",a&&"max-h-[55vh] overflow-y-auto"),"aria-label":"Scoreboard",children:[s.map((r,l)=>h.jsxs(xe.li,{layout:!0,className:ne("flex items-center gap-3 rounded-xl border border-current/10 bg-black/10 px-3",a?"py-3":"py-2",r.id===t.currentPlayer.id&&"border-[color:var(--st-accent)]/50 bg-[color:var(--st-accent)]/10"),children:[h.jsx("span",{className:"w-7 font-mono text-xs tabular-nums opacity-55",children:String(l+1).padStart(2,"0")}),h.jsxs("span",{className:"min-w-0 flex-1 truncate font-semibold",children:[r.name,r.id===t.currentPlayer.id&&h.jsx("span",{className:"ml-2 font-cond text-[10px] font-bold uppercase tracking-wider text-[color:var(--st-accent)]",children:"Up now"})]}),h.jsx(xe.span,{initial:{y:-5,opacity:.4},animate:{y:0,opacity:1},className:ne("font-mono font-bold tabular-nums text-[color:var(--st-accent)]",a?"text-2xl":"text-lg"),children:r.score},r.score)]},r.id)),!s.length&&h.jsx("li",{className:"rounded-xl border border-dashed border-current/20 p-4 text-sm opacity-70",children:"Scores will appear when players join."})]})}function TR({timer:t,game:a}){const s=Math.max(0,Math.ceil(t.seconds)),r=t.running&&s<=5,l=Math.max(0,Math.min(1,t.seconds/a.timerSeconds));return h.jsxs("div",{className:"relative grid aspect-square w-[clamp(5.5rem,22vh,11rem)] place-items-center rounded-full border-[clamp(4px,1vh,10px)] border-current/10",role:"timer","aria-label":`${s} seconds remaining`,children:[h.jsxs("svg",{className:"absolute inset-0 -rotate-90",viewBox:"0 0 100 100","aria-hidden":"true",children:[h.jsx("circle",{cx:"50",cy:"50",r:"45",fill:"none",stroke:"currentColor",strokeOpacity:".12",strokeWidth:"3"}),h.jsx(xe.circle,{cx:"50",cy:"50",r:"45",fill:"none",stroke:r?"var(--st-accent2)":"var(--st-accent)",strokeWidth:"3",strokeLinecap:"round",strokeDasharray:"283",animate:{strokeDashoffset:283*(1-l)},transition:{duration:.35,ease:"linear"}})]}),h.jsxs("div",{className:"text-center",children:[h.jsx(xe.div,{initial:{scale:.88,opacity:.6},animate:{scale:1,opacity:1},className:ne("night-display text-[clamp(2.5rem,11vh,4.5rem)] leading-none tabular-nums",r&&"text-[color:var(--st-accent2)]"),"data-testid":"text-beat-clock-countdown",children:s},s),h.jsx("div",{className:"mt-1 font-cond text-[clamp(.55rem,1.4vh,.75rem)] font-bold uppercase tracking-[.18em] opacity-60",children:"seconds"})]})]})}function AR({game:t}){const a=VM()??!1,s=zM(0),r=t.phase==="spin",l=t.phase==="revealing",u=Math.max(0,Xl.findIndex(y=>y.id===t.wheelStopSegment)),f=(360-u*45)%360,p=T.useRef(null),g=T.useRef(0);_M(s,"change",y=>{const v=(y%360+360)%360,b=p.current;if(p.current=v,b===null){g.current=v;return}let E=v-b;if(E<-180?E+=360:E>180&&(E-=360),E<=0)return;const S=Math.floor(g.current/45);g.current+=E;const N=Math.floor(g.current/45)-S;}),T.useEffect(()=>{if(a){l&&s.set(4*360+f);return}let y;if(r){const v=s.get();y=h0(s,[v,v+360],{duration:1.15,ease:"linear",repeat:1/0})}else if(l){const v=s.get(),b=v+3*360,E=Math.ceil((b-f)/360)*360+f,S=E-v,N=4.6,M=360/1.15,R=Math.max(1,M*N/S);y=h0(s,E,{duration:N,ease:_=>1-Math.pow(1-_,R)})}return()=>y?.stop()},[a,l,s,r,f]);const m=r?"Challenge wheel spinning":l?"Challenge wheel slowing to a stop":`Wheel stopped on ${Xl[u].label}`;return h.jsxs("div",{className:"relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-[2rem] border border-[color:var(--st-accent)]/30 bg-[radial-gradient(ellipse_at_50%_44%,color-mix(in_srgb,var(--st-accent)_15%,transparent),transparent_55%),rgba(0,0,0,.22)] px-3 py-2 sm:px-6","data-testid":"wheel-beat-clock",children:[h.jsx("div",{className:"pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_34%,rgba(6,3,16,.28)_100%)]"}),h.jsxs("div",{className:"relative z-10 aspect-square h-[min(100%,50dvh)] max-h-full max-w-full flex-none",children:[h.jsx("div",{className:"absolute -inset-4 rounded-full border border-[color:var(--st-accent)]/20 shadow-[0_0_0_1px_rgba(255,239,188,.08),0_20px_60px_rgba(9,4,22,.45)]"}),h.jsx(xe.div,{className:"absolute inset-0",style:{rotate:s},"aria-hidden":"true",children:h.jsx(bR,{})}),h.jsx(xe.div,{className:"absolute left-1/2 top-[-10px] z-20 -translate-x-1/2",animate:a?{rotate:0}:l?{rotate:[0,-8,5,-3,0]}:r?{rotate:[0,-2,2,-1,0]}:{rotate:0},transition:a?{duration:0}:l?{duration:.7,ease:"easeOut"}:r?{duration:.24,repeat:1/0,ease:"easeInOut"}:{duration:.15},"aria-hidden":"true","data-testid":"pointer-beat-clock",children:h.jsxs("svg",{viewBox:"0 0 64 82",className:"h-[min(72px,9vh)] w-[min(56px,7vh)] drop-shadow-[0_7px_7px_rgba(0,0,0,.7)]",children:[h.jsx("path",{d:"M32 78 4 12Q1 4 10 4h44q9 0 6 8L32 78Z",fill:"#25162e",stroke:"#fff2be",strokeWidth:"5"}),h.jsx("path",{d:"M32 63 16 17h32L32 63Z",fill:"#df4358",stroke:"#f6c85f",strokeWidth:"3"}),h.jsx("circle",{cx:"32",cy:"13",r:"4",fill:"#fff4c9"})]})})]}),h.jsx("span",{className:"sr-only",role:"status","aria-live":"polite",children:m}),h.jsx(Yn,{mode:"wait",children:(t.phase==="challenge"||t.phase==="result")&&t.challenge&&h.jsxs(xe.div,{initial:{y:54,opacity:0,rotateX:-12,scale:.94},animate:{y:0,opacity:1,rotateX:0,scale:1},transition:{type:"spring",stiffness:115,damping:16},className:"absolute z-30 mx-4 max-h-[90%] w-[min(90%,760px)] overflow-y-auto rounded-2xl border-2 border-[color:var(--st-accent)] bg-[color:var(--st-panel)] p-[clamp(.75rem,2.2vh,2rem)] text-center shadow-[0_18px_50px_rgba(0,0,0,.42)]","data-testid":"card-beat-clock-challenge",children:[h.jsx("div",{className:"font-cond text-[clamp(.6rem,1.5vh,.75rem)] font-bold uppercase tracking-[.2em] text-[color:var(--st-accent)]",children:ER(t.challenge.category)}),h.jsx("p",{className:"night-display mt-2 text-[clamp(1rem,4.5vh,3.5rem)] leading-tight",children:t.challenge.prompt}),t.challenge.completionCriteria&&h.jsxs("p",{className:"mt-2 text-[clamp(.8rem,1.8vh,1.25rem)] opacity-70",children:["Done when: ",t.challenge.completionCriteria]}),t.challenge.acceptedAnswers?.length?h.jsxs("p",{className:"mt-2 text-sm opacity-65",children:["Accepted answers: ",t.challenge.acceptedAnswers.join(" · ")]}):null]},t.challenge.id)}),r&&h.jsx("div",{className:"absolute bottom-4 z-20 font-cond text-[10px] font-bold uppercase tracking-[.22em] text-[color:var(--st-muted)]",children:"Contestant controls the stop"})]})}function NR({game:t,timer:a,roomCode:s,standings:r}){return t?h.jsxs("div",{className:"relative flex h-full min-h-0 flex-col overflow-hidden px-4 pb-3 pt-[clamp(2.75rem,7vh,3.5rem)] sm:px-7 lg:px-10",style:Yl("beat-the-clock"),"data-testid":"stage-beat-clock",children:[h.jsx("div",{className:"pointer-events-none absolute -right-[15vw] -top-[25vw] size-[55vw] rounded-full border border-[color:var(--st-accent)]/10"}),h.jsx("div",{className:"pointer-events-none absolute -right-[10vw] -top-[20vw] size-[45vw] rounded-full border border-[color:var(--st-accent)]/10"}),h.jsxs("header",{className:"relative z-10 flex flex-wrap items-center gap-3",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"grid size-8 place-items-center rounded-xl bg-[color:var(--st-accent)] text-[color:var(--st-bg)]",children:h.jsx(p0,{className:"size-4"})}),h.jsx("span",{className:"night-display text-[clamp(1rem,3.3vh,1.5rem)]",children:"Beat the Clock"})]}),h.jsxs("span",{className:"rounded-full border border-current/15 px-2 py-1 font-mono text-[clamp(.55rem,1.2vh,.75rem)] opacity-65",children:["ROUND ",t.round," / ",t.total]}),s&&h.jsxs("span",{className:"font-mono text-[clamp(.55rem,1.2vh,.75rem)] opacity-60",children:["ROOM ",s]}),t.suddenDeath&&h.jsxs(xe.span,{initial:{scale:.8,opacity:0},animate:{scale:1,opacity:1},className:"inline-flex items-center gap-1 rounded-full bg-[color:var(--st-accent2)] px-3 py-1 font-cond text-xs font-bold uppercase tracking-wider text-[color:var(--st-bg)]",children:[h.jsx(cj,{className:"size-3.5"}),"Sudden death"]}),t.phase==="challenge"&&h.jsx("div",{className:"ml-auto",children:h.jsx("span",{className:"hidden font-cond text-xs font-bold uppercase tracking-widest opacity-55 sm:inline",children:"On the clock"})})]}),h.jsx(Yn,{mode:"wait",children:t.phase==="finished"?h.jsx(xe.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0},className:"relative z-10 grid flex-1 place-items-center py-8",children:h.jsxs("div",{className:"w-full max-w-5xl",children:[h.jsxs("div",{className:"mb-7 text-center",children:[h.jsx(xe.div,{initial:{scale:.5,rotate:-20},animate:{scale:1,rotate:0},transition:{type:"spring",stiffness:140,damping:12},children:h.jsx(ac,{className:"mx-auto size-12 text-[color:var(--st-accent)] sm:size-16"})}),h.jsx("p",{className:"mt-4 font-cond text-xs font-bold uppercase tracking-[.24em] opacity-60",children:"The clock has spoken"}),h.jsx("h1",{className:"night-display mt-2 text-[clamp(2.5rem,8vw,6rem)] leading-none",children:t.winners.map(l=>t.entrants.find(u=>u.id===l)?.name??"Winner").join(" & ")||"Well played"}),h.jsx("p",{className:"mt-3 text-lg opacity-65",children:"Final scoreboard"})]}),h.jsxs("div",{className:ne(H0,"mx-auto max-w-2xl space-y-5 p-4 sm:p-6"),children:[h.jsx(G0,{game:t,large:!0}),r&&h.jsxs("div",{className:"border-t border-current/20 pt-4",children:[h.jsx("h2",{className:"mb-3 font-cond text-sm uppercase tracking-widest",children:"Championship standings"}),r]})]})]})},"finished"):h.jsxs(xe.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.28},className:"relative z-10 grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] grid-cols-1 gap-3 pt-2 md:grid-cols-[minmax(0,1fr)_minmax(180px,230px)] md:items-stretch md:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(210px,280px)] lg:gap-5",children:[h.jsxs("div",{className:"flex min-h-0 flex-col justify-center gap-2",children:[h.jsxs("div",{className:"flex shrink-0 flex-wrap items-end justify-between gap-2",children:[h.jsxs("div",{children:[h.jsxs("p",{className:"font-cond text-[clamp(.55rem,1.2vh,.7rem)] font-bold uppercase tracking-[.2em] text-[color:var(--st-accent)]",children:[t.currentPlayer.name," is up"]}),h.jsx("p",{className:"night-display mt-1 text-[clamp(1rem,3.8vh,1.875rem)]",children:t.phase==="spin"?"The wheel is in motion":t.phase==="revealing"?"Your challenge is…":t.phase==="result"?"Round complete":"Make it happen"})]}),(t.phase==="challenge"||t.phase==="result")&&h.jsx(TR,{timer:a,game:t})]}),h.jsx(AR,{game:t}),t.phase==="spin"&&h.jsx("div",{className:"text-center font-cond text-xs font-bold uppercase tracking-[.28em] opacity-55",children:"Tap stop on your phone"}),t.phase==="challenge"&&h.jsxs("div",{className:"flex items-center justify-center gap-2 text-sm opacity-70",children:[h.jsx(wj,{className:"size-4 text-[color:var(--st-accent)]"}),"Passing is always safe. No points lost."]}),t.phase==="result"&&h.jsx("div",{className:"text-center font-cond text-xs font-bold uppercase tracking-[.2em] text-[color:var(--st-accent)]",children:t.passed?"Safe pass":t.scoreAwarded!=null?`${t.scoreAwarded} points on the board`:"Waiting for the host"})]}),h.jsxs("aside",{className:ne(H0,"hidden min-h-0 overflow-hidden p-3 sm:p-4 md:block"),children:[h.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[h.jsx("h2",{className:"font-cond text-xs font-bold uppercase tracking-[.2em] opacity-65",children:"Scoreboard"}),h.jsxs("span",{className:"font-mono text-[10px] opacity-45",children:[t.entrants.length," IN THE ROOM"]})]}),h.jsx(G0,{game:t,large:!0})]})]},`round-${t.round}-${t.currentPlayer.id}`)}),t.paused&&t.phase!=="finished"&&h.jsx("div",{className:"absolute inset-0 z-50 grid place-items-center bg-[color:var(--st-bg)]/85 backdrop-blur-sm",children:h.jsxs("div",{className:"text-center",children:[h.jsx(Yb,{className:"mx-auto size-10 text-[color:var(--st-accent)]"}),h.jsx("div",{className:"night-display mt-3 text-5xl",children:"Paused"})]})})]}):h.jsx("div",{className:"grid min-h-[70vh] place-items-center px-5 text-center",style:Yl("beat-the-clock"),children:h.jsxs("div",{children:[h.jsxs("div",{className:"mb-5 inline-flex items-center gap-2 rounded-full border border-[color:var(--st-accent)]/30 px-4 py-2 font-cond text-xs font-bold uppercase tracking-[.24em] text-[color:var(--st-accent)]",children:[h.jsx(p0,{className:"size-4"}),"Get ready"]}),h.jsxs("h1",{className:"night-display text-[clamp(3rem,11vw,8rem)] leading-[.9]",children:["BEAT",h.jsx("br",{}),"THE CLOCK"]}),h.jsx("p",{className:"mx-auto mt-5 max-w-xl text-lg opacity-65",children:"One challenge. One ticking clock. Your whole room in the game."})]})})}const MR=t=>t.submittedWagers??t.entries.filter(a=>a.wager!=null).length,jR=t=>t.submittedAnswers??t.entries.filter(a=>a.text).length;function CR({g:t,big:a}){const s=a?"text-[2.4vh]":"text-sm";return t.mode==="price"?h.jsxs("div",{className:"space-y-2","data-testid":"panel-final-price",children:[t.items.length>0&&h.jsx("div",{className:"flex flex-wrap gap-2",children:t.items.map(r=>h.jsxs("div",{className:ne("flex items-center gap-2 rounded-lg px-2 py-1",s),style:{background:wa.price.panel,color:wa.price.ink},"data-testid":"card-final-item-"+r.id,children:[h.jsx("img",{src:D2(r.image),alt:"",className:a?"size-[7vh] object-contain":"size-10 object-contain"}),h.jsx("span",{className:"font-bold",children:r.name}),r.price!=null&&h.jsx("span",{className:"font-mono",children:Rr(r.price)})]},r.id))}),h.jsxs("div",{className:ne("font-bold",a?"text-[3vh]":"text-base"),"data-testid":"text-final-actual",children:[t.showcase?"Showcase total ":"Actual price ",Rr(t.actual)]}),h.jsx(G2,{g:t,big:a})]}):t.mode==="phrase"?t.prompt?h.jsxs("div",{className:"rounded-xl bg-black/20 p-3","data-testid":"panel-final-phrase",children:[h.jsx(k2,{prompt:t.prompt,slots:t.slots,big:a}),h.jsx("ul",{className:ne("mt-2 grid grid-cols-2 gap-1",s),children:t.slots.map(r=>h.jsxs("li",{"data-testid":"text-final-slot-"+r.index,children:[h.jsx("b",{children:r.answer??r.initial})," ",h.jsx("span",{className:"opacity-70",children:r.credited.map(l=>ii(t,l)).join(", ")||"nobody"})]},r.index))})]}):null:t.mode==="last-call"?t.results&&h.jsxs("div",{className:"space-y-2",children:[t.results.labels.map(r=>h.jsxs("p",{children:[r.label,": ",r.count]},r.label)),t.results.answers.map((r,l)=>h.jsxs("p",{children:[r.player,": ",r.answer]},l))]}):t.mode==="beat-the-clock"?h.jsx("p",{className:"text-sm opacity-70",children:"100 points for a full challenge · 50 for partial · safe passes cost no points."}):t.mode!=="trivia"?t.results&&h.jsxs("div",{className:"space-y-1 overflow-auto","data-testid":"panel-final-after-dark",children:[t.question?.answer&&h.jsxs("p",{children:["Answer: ",h.jsx("b",{children:t.question.answer})]}),t.results.labels.map(r=>h.jsxs("p",{children:[r.label,": ",h.jsx("b",{children:r.count})]},r.label)),t.results.answers?.map(r=>h.jsxs("p",{children:[r.pair,": ",h.jsx("b",{children:r.answer})]},r.pair))]}):t.entries.length?h.jsxs("div",{className:"space-y-1","data-testid":"panel-final-trivia",children:[t.clue&&h.jsxs("div",{className:s,children:[h.jsx("span",{className:"opacity-70",children:"Final: "}),t.clue.prompt,t.clue.answer&&h.jsxs(h.Fragment,{children:[" - ",h.jsx("b",{children:t.clue.answer})]})]}),h.jsxs("table",{className:ne("w-full",s),children:[h.jsx("thead",{children:h.jsxs("tr",{className:"text-left opacity-60",children:[h.jsx("th",{children:"Entrant"}),h.jsx("th",{children:"Answer"}),h.jsx("th",{className:"text-right",children:"Wager"}),h.jsx("th",{className:"text-right",children:"Change"})]})}),h.jsx("tbody",{children:t.entries.map(r=>h.jsxs("tr",{className:"border-t border-current/10","data-testid":"row-final-"+r.entrantId,children:[h.jsx("td",{className:"py-1 font-bold",children:ii(t,r.entrantId)}),h.jsxs("td",{className:"italic",children:[r.text||"(none)",r.correct!=null&&h.jsx("span",{className:"ml-1 not-italic font-bold",style:{color:r.correct?wa.trivia.accent:wa.trivia.accent2},children:r.correct?"right":"wrong"})]}),h.jsx("td",{className:"text-right font-mono",children:r.wager??0}),h.jsx("td",{className:"text-right font-mono",children:r.delta==null?"":(r.delta>0?"+":"")+r.delta})]},r.entrantId))})]})]}):null}function G2({g:t,big:a}){const s=[...t.guesses].sort((r,l)=>(r.over?1:0)-(l.over?1:0)||l.value-r.value);return h.jsx("ul",{className:ne("space-y-1",a&&"space-y-[1vh]"),"data-testid":"list-price-guesses",children:s.map((r,l)=>h.jsxs(xe.li,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{delay:l*.12},className:ne("flex items-center gap-3 rounded-lg px-3",a?"py-[1vh] text-[3vh]":"py-1.5",r.winner?"text-white":r.over?"line-through opacity-50":"bg-black/5"),style:r.winner?{background:wa.price.accent2}:void 0,"data-testid":"row-guess-"+r.entrantId,children:[h.jsx("span",{className:"flex-1 truncate font-bold",children:ii(t,r.entrantId)}),h.jsx("span",{className:"font-mono tabular-nums",children:Rr(r.value)}),h.jsx("span",{className:"w-16 text-right text-xs font-bold uppercase",children:r.winner?"Winner":r.over?"Over":""})]},r.entrantId))})}function DR({state:t,night:a,timer:s}){const r=a.game,l=a.mode,u=a.contentMode==="after-dark",f=s.running||t.timer.remainingSeconds>0;return r?.mode==="beat-the-clock"?h.jsx(FGNBeatClockTV,{game:r,timer:s,roomCode:t.code,standings:a.style==="championship"?h.jsx(zh,{night:a}):null}):h.jsxs("div",{className:ne("relative h-full w-full overflow-hidden",!u&&l==="trivia"&&"trivia-grid-bg",!u&&l==="price"&&"price-stripes",!u&&l==="phrase"&&"phrase-lines"),style:Yl(l,u),"data-testid":"stage-"+l,children:[!u&&l==="price"&&h.jsx("div",{className:"pointer-events-none absolute -top-[20vh] left-1/4 h-[80vh] w-[50vw] rounded-full bg-[hsl(48_100%_80%/0.5)] blur-3xl animate-spot"}),h.jsx(Yn,{mode:"popLayout",children:h.jsx(xe.div,{initial:l==="trivia"?{opacity:0,scale:1.06}:l==="price"?{opacity:0,y:40}:{opacity:0,x:60},animate:{opacity:1,scale:1,y:0,x:0},exit:{opacity:0,transition:{duration:.08}},transition:{duration:.18,ease:[.2,.8,.2,1]},className:"relative flex h-full flex-col gap-[2.5vh] px-[4vw] pb-[4vh] pt-[8vh]",children:r?r.phase==="finished"?h.jsx(kR,{night:a}):h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"flex items-center gap-[2vw]",children:[h.jsxs("div",{className:"flex items-center gap-[1vw] text-[3.4vh]",children:[h.jsx(X4,{mode:l,size:36}),h.jsx("span",{className:"night-display",children:_h(l,u)}),u&&h.jsx("span",{className:"rounded-full border border-current/30 px-2 text-[1.8vh] text-gold",children:"21+"})]}),r.mode!=="trivia"&&h.jsxs("span",{className:"font-mono text-[2.4vh] opacity-70","data-testid":"text-round",children:["Round ",r.round," of ",r.total]}),h.jsx("div",{className:"ml-auto",children:f&&h.jsx(ql,{seconds:s.seconds,running:s.running,paused:r.paused,large:!0})})]}),h.jsx("div",{className:"min-h-0 flex-1",children:r.mode==="last-call"?h.jsx(xR,{game:r,players:t.players,className:"min-h-0 h-full overflow-auto py-3 [&_h1]:text-[4vh] [&>div]:py-2"}):r.mode==="trivia"?h.jsx(OR,{g:r,adult:u}):r.mode==="price"?h.jsx(_R,{g:r,adult:u}):r.mode==="phrase"?h.jsx(zR,{g:r,adult:u}):h.jsx(Z4,{night:a,players:t.players,compact:!0,className:"h-full overflow-y-auto"})}),h.jsxs("div",{className:"flex items-end gap-[2vw]",children:[h.jsx("div",{className:"flex-1",children:h.jsx(R2,{game:r,big:!0,activeId:r.mode==="trivia"?r.buzzerId??r.turn:null})}),h.jsxs("div",{className:"flex flex-col items-center gap-1 opacity-85",children:[h.jsx(as,{code:t.code,size:Math.round(window.innerHeight*.1)}),h.jsx("span",{className:"font-mono text-[1.6vh]",children:t.code})]})]})]}):h.jsx(RR,{state:t,night:a})},l+(r?r.phase+r.turnKey:"lobby"))}),h.jsx(F4,{show:!!r?.paused,big:!0})]})}function RR({state:t,night:a}){const s=Vr(a.mode,a.contentMode==="after-dark"),r=a.competition==="teams";return h.jsxs("div",{className:"grid h-full grid-cols-[1fr_1fr] items-center gap-[5vw]",children:[h.jsxs("div",{className:"space-y-[3vh]",children:[h.jsx("div",{className:"font-cond text-[2.4vh] font-bold uppercase tracking-[0.3em]",style:{color:s.accent},children:a.contentMode==="after-dark"?"After Dark · 21+ — Up next":"Family Game Night — Up next"}),h.jsx(xe.div,{initial:{y:30,opacity:0},animate:{y:0,opacity:1},className:"night-display text-[11vh]","data-testid":"text-up-next",children:_h(a.mode,a.contentMode==="after-dark")}),h.jsx("p",{className:"max-w-[40vw] text-[2.6vh]",style:{color:s.muted},children:s.blurb}),h.jsxs("div",{className:"flex items-center gap-[3vh]",children:[h.jsx(as,{code:t.code,size:Math.round(Math.min(window.innerHeight*.26,300))}),h.jsxs("div",{className:"space-y-[1.5vh]",children:[h.jsx(Dl,{code:t.code,large:!0}),h.jsx("div",{className:"max-w-[24vw] break-all font-mono text-[1.6vh] opacity-60","data-testid":"text-join-url",children:Bd(t.code)})]})]})]}),h.jsxs("div",{className:"space-y-[3vh] rounded-3xl p-[3vh]",style:{background:s.panel},children:[h.jsxs("div",{className:"font-cond text-[2.2vh] font-bold uppercase tracking-[0.2em] opacity-75",children:[r?"Teams":"Players"," - ",t.players.length," in the room"]}),r?h.jsx("div",{className:"grid grid-cols-2 gap-[2vh]",children:t.teams.map(l=>h.jsxs("div",{"data-testid":"roster-"+l.id,children:[h.jsx("div",{className:"night-display text-[3.4vh]",style:{color:l.id==="team-one"?s.accent:s.accent2},children:l.name}),h.jsx("ul",{className:"mt-[1vh] space-y-[0.6vh] text-[2.6vh]",children:t.players.filter(u=>u.teamId===l.id).map(u=>h.jsx("li",{className:ne(!u.connected&&"opacity-40"),children:u.name},u.id))})]},l.id))}):h.jsx("div",{className:"flex flex-wrap gap-[1vh]",children:t.players.map(l=>h.jsx(xe.span,{layout:!0,initial:{scale:0},animate:{scale:1},className:ne("rounded-full px-[2vh] py-[0.6vh] text-[2.6vh] font-bold",!l.connected&&"opacity-40"),style:{background:s.accent,color:s.bg},children:l.name},l.id))}),h.jsxs("div",{className:"border-t border-current/15 pt-[2vh]",children:[h.jsx("div",{className:"mb-[1vh] font-cond text-[2vh] font-bold uppercase tracking-[0.2em] opacity-75",children:"Tonight so far"}),h.jsx(zh,{night:a,big:!0})]})]})]})}function kR({night:t}){const a=t.game;return h.jsxs("div",{className:"grid h-full min-h-0 grid-cols-[1.5fr_1fr] gap-[3vw]",children:[h.jsx(j2,{count:90}),h.jsxs("div",{className:"flex min-h-0 flex-col gap-[2vh]",children:[h.jsxs("div",{className:"flex items-center gap-[2vw]",children:[h.jsx(xe.div,{initial:{scale:0,rotate:-25},animate:{scale:1,rotate:0},transition:{type:"spring",stiffness:160,damping:11},children:h.jsx(ac,{className:"size-[10vh]",style:{color:"var(--st-accent)"}})}),h.jsxs("div",{children:[h.jsxs("div",{className:"font-cond text-[2.2vh] font-bold uppercase tracking-[0.3em] opacity-70",children:[_h(t.mode,t.contentMode==="after-dark")," ",a.winners.length>1?"shared by":"goes to"]}),h.jsx("div",{className:"night-display text-[7vh]",style:{color:"var(--st-accent)"},"data-testid":"text-winner",children:a.winners.map(s=>ii(a,s)).join(" & ")||"Nobody"})]})]}),h.jsx("div",{className:"min-h-0 flex-1 overflow-hidden rounded-3xl p-[2.5vh]",style:{background:"var(--st-panel)"},children:h.jsx(CR,{g:a,big:!0})}),h.jsx(R2,{game:a,big:!0})]}),h.jsxs("div",{className:"rounded-3xl p-[3vh]",style:{background:"var(--st-panel)"},children:[h.jsx("div",{className:"mb-[2vh] night-display text-[4vh]",children:"Night standings"}),h.jsx(zh,{night:t,big:!0})]})]})}function OR({g:t,adult:a}){const s=Vr("trivia",a);if(t.clue&&t.phase!=="board"){const r=t.clue.daily&&t.phase==="double-wager",l=t.phase.startsWith("final")||t.phase==="review";return h.jsxs("div",{className:"flex h-full flex-col items-center justify-center gap-[3vh] rounded-3xl p-[5vh] text-center",style:{background:s.panel,boxShadow:"inset 0 0 0 0.6vh "+s.accent},children:[r?h.jsxs(xe.div,{initial:{scale:.2,rotate:-8},animate:{scale:1,rotate:0},transition:{type:"spring",stiffness:120,damping:9},className:"night-display text-[14vh]",style:{color:s.accent2},"data-testid":"text-daily-double",children:["DAILY",h.jsx("br",{}),"DOUBLE"]}):h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"font-mono text-[2.6vh]",style:{color:s.accent},children:[l?"FINAL TRIVIA":t.clue.points+" POINTS",t.clue.daily&&!l?" - DAILY DOUBLE":""]}),t.phase==="final-wager"?h.jsx("div",{className:"night-display text-[6vh]",children:"Lock your wagers"}):h.jsx(xe.p,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"max-w-[80vw] text-[5.4vh] font-semibold uppercase leading-tight","data-testid":"text-clue",children:t.clue.prompt}),t.clue.answer&&h.jsx(xe.div,{initial:{opacity:0,scale:.8},animate:{opacity:1,scale:1},className:"rounded-xl px-[3vh] py-[1vh] night-display text-[4.4vh]",style:{background:s.accent,color:s.bg},"data-testid":"text-clue-answer",children:t.clue.answer})]}),h.jsxs("div",{className:"min-h-[5vh] text-[3vh]","data-testid":"text-trivia-status",children:[t.phase==="buzz"&&h.jsx("span",{style:{color:s.accent},children:"Buzzers are open"}),t.phase==="judge"&&h.jsxs("span",{children:[h.jsx("b",{style:{color:s.accent},children:ii(t,t.buzzerId)})," buzzed in"]}),(t.phase==="double-wager"||t.phase==="double-answer")&&h.jsxs("span",{children:[ii(t,t.turn)," is playing it alone"]}),t.phase==="final-wager"&&h.jsxs("span",{children:[MR(t)," of ",t.entrants.length," wagers locked"]}),t.phase==="final-answer"&&h.jsxs("span",{children:[jR(t)," of ",t.entrants.length," answers sealed"]}),t.phase==="review"&&h.jsx("span",{children:"The host is checking answers..."})]})]})}return h.jsx("div",{className:"grid h-full gap-[1vh]",style:{gridTemplateColumns:`repeat(${t.columns.length}, minmax(0,1fr))`},"data-testid":"grid-trivia",children:t.columns.map((r,l)=>h.jsxs("div",{className:"grid grid-rows-[1.3fr_repeat(5,1fr)] gap-[1vh]",children:[h.jsx("div",{className:"grid place-items-center rounded-lg px-[1vh] text-center font-cond text-[2.4vh] font-bold uppercase leading-tight",style:{background:s.accent,color:s.bg},children:r.name}),r.cells.map((u,f)=>h.jsx(xe.div,{initial:{rotateX:90,opacity:0},animate:{rotateX:0,opacity:1},transition:{delay:l*.05+f*.04},className:"grid place-items-center rounded-lg font-mono text-[5vh] font-bold",style:{background:s.panel,color:u.used?"transparent":s.accent},"data-testid":"cell-"+u.id,children:u.points},u.id))]},l))})}function _R({g:t,adult:a}){const s=Vr("price",a);return h.jsxs("div",{className:"grid h-full grid-cols-[1.4fr_1fr] gap-[3vw]",children:[h.jsxs("div",{className:ne("grid gap-[2vh]",t.items.length>1?"grid-cols-2":"grid-cols-1"),children:[t.items.length===0&&h.jsx("div",{className:"grid place-items-center night-display text-[7vh]",style:{color:s.accent},children:"Next item coming up"}),t.items.map((r,l)=>h.jsxs(xe.div,{initial:{y:60,opacity:0,rotate:-2},animate:{y:0,opacity:1,rotate:0},transition:{delay:l*.15,type:"spring",stiffness:120,damping:14},className:"flex min-h-0 flex-col rounded-3xl p-[2.5vh] shadow-[0_2vh_4vh_hsl(8_50%_30%/0.18)]",style:{background:s.panel},"data-testid":"card-item-"+r.id,children:[h.jsx("img",{src:D2(r.image),alt:r.name,className:"min-h-0 flex-1 object-contain"}),h.jsx("div",{className:"night-display mt-[1vh] text-[3.6vh]",children:r.name}),h.jsx("div",{className:"text-[2vh]",style:{color:s.muted},children:r.description}),r.price!=null&&h.jsx("div",{className:"mt-[0.5vh] font-mono text-[2.6vh]",style:{color:s.accent2},children:Rr(r.price)})]},r.id))]}),h.jsxs("div",{className:"flex flex-col justify-center gap-[3vh]",children:[t.showcase&&h.jsx("div",{className:"night-display text-[4vh]",style:{color:s.accent},children:"Final Showcase"}),t.phase==="result"?h.jsxs(h.Fragment,{children:[h.jsx("div",{className:"font-cond text-[2.4vh] font-bold uppercase tracking-[0.3em]",style:{color:s.muted},children:"Actual retail price"}),h.jsx(xe.div,{initial:{scale:2,opacity:0},animate:{scale:1,opacity:1},transition:{type:"spring",stiffness:140,damping:12},className:"night-display text-[12vh]",style:{color:s.accent},"data-testid":"text-price-actual",children:Rr(t.actual)}),h.jsx(G2,{g:t,big:!0}),t.roundWinners.length===0&&h.jsx("div",{className:"text-[3vh] font-bold",children:"Everyone went over."})]}):t.phase==="open"?h.jsxs(h.Fragment,{children:[h.jsx("div",{className:"night-display text-[7vh]",children:"Seal your guess"}),h.jsx("div",{className:"flex flex-wrap gap-[1vh]","data-testid":"status-price-submitted",children:t.entrants.map((r,l)=>h.jsx(xe.div,{animate:{scale:l<t.submitted?1:.92,opacity:l<t.submitted?1:.35},className:"grid h-[9vh] w-[9vh] place-items-center rounded-2xl night-display text-[3vh]",style:{background:s.accent,color:s.panel},children:"$"},r.id))}),h.jsxs("div",{className:"text-[3vh]",style:{color:s.muted},children:[t.submitted," of ",t.entrants.length," envelopes sealed. Closest without going over wins."]})]}):h.jsx("div",{className:"night-display text-[7vh]",children:"Get your phones ready"})]})]})}function zR({g:t,adult:a}){const s=Vr("phrase",a);return h.jsxs("div",{className:"flex h-full flex-col justify-center gap-[4vh]",children:[t.prompt?h.jsx("div",{className:"rounded-3xl p-[5vh]",style:{background:s.panel},children:h.jsx(k2,{prompt:t.prompt,slots:t.slots,big:!0})}):h.jsx("div",{className:"night-display text-[8vh]",style:{color:s.accent},children:"Next phrase is loading"}),h.jsx("div",{className:"grid grid-cols-7 gap-[1vh]",children:t.slots.map(r=>h.jsx(xe.div,{animate:{rotateY:r.revealed?0:180},transition:{duration:.22},className:"rounded-xl p-[1.5vh] text-center",style:{order:r.index===0?3:r.index<=3?r.index-1:r.index,background:r.revealed?s.accent2:s.panel,color:r.revealed?s.bg:s.ink},"data-testid":"tile-slot-"+r.index,children:h.jsxs("div",{style:{transform:r.revealed?void 0:"scaleX(-1)"},children:[h.jsx("div",{className:"font-mono text-[5vh] font-bold",children:r.initial}),!r.revealed&&r.clue&&h.jsx("div",{className:"break-words font-mono text-[1.6vh]",children:r.clue}),h.jsx("div",{className:"truncate text-[1.8vh] font-bold",children:r.revealed?r.answer:r.index+1}),r.revealed&&r.credited.length>0&&h.jsx("div",{className:"truncate text-[1.4vh]",children:r.credited.map(l=>ii(t,l)).join(", ")})]})},r.index))}),h.jsx("div",{className:"text-[3vh]",style:{color:s.muted},"data-testid":"text-phrase-status",children:t.phase==="open"?"Guess the seven possible answers on your phone. 100 per answer; 300 bonus for all seven.":t.phase==="review"?"Answers locked. Revealing the board.":t.phase==="result"?"Phrase complete.":"Get ready."})]})}const Fl=["dirty-minds","most-likely","family-most-likely","last-call","phrase"],VR=["unfiltered-trivia","dirty-minds","phrase"],LR=["most-likely","family-most-likely","last-call"],BR=["price","trivia","phrase","beat-the-clock","family-most-likely"],q0=new Set(["open","review","result"]);function UR(t){const a=!!t&&(!t.night||t.night.mode==="showdown"),s=t?.night?.game,r=t?.night?.mode,l=!!r&&Fl.includes(r),u=!!s&&!s.paused&&!l&&(s.mode==="trivia"&&["buzz","judge","double-answer","final-answer"].includes(s.phase)||s.mode==="beat-the-clock"&&s.phase==="challenge"||s.mode==="unfiltered-trivia"&&t?.night?.contentMode==="after-dark"&&s.phase==="open"),f=!!s&&r==="trivia"&&s.mode==="trivia"&&s.phase==="result"&&!s.paused,p=!!t?.night&&!l&&r!=="trivia"&&r!=="showdown"&&(!s||s.phase==="ready")&&!f;return{allowed:a,shouldPlayTheme:a&&(t?.phase==="lobby"||t?.phase==="round-end"),bonusPhase:a?t?.phase==="bonus-setup"?"intro":t?.phase==="bonus-playing"?"suspense":null:null,shouldPlayAnswerMusic:u,shouldPlayTriviaMusic:f,shouldPlayGameHomeMusic:p,shouldPlayGameBackground:!!t?.night&&!l&&r!=="showdown"&&r!=="trivia"&&!u&&!f&&!p}}function qR({code:t,role:a,token:s,onStatus:r,onDiagnostic:l,socketBaseUrl:u}){const f=zj({code:t,role:a,token:s,onDiagnostic:l,socketBaseUrl:u}),{state:p,status:g,lastError:m,retry:y}=f,v=Lj(p,f.offset),b=p?.audioSettings?.effectsEnabled??!0,E=p?.audioSettings?.musicEnabled??!0,S=p?.audioSettings?.musicVolume??60,N=T.useRef(!1),M=T.useRef(!1),R=T.useRef(null),_=T.useRef(null),C=T.useRef(!1),{strikeFlash:U}=aC(p?.night?.mode&&p.night.mode!=="showdown"?null:p,b);q4(p?.night,b,v);const[H,Z]=T.useState(!1),[K,V]=T.useState(!1);T.useEffect(()=>{r?.(g,m)},[g,m,r]),T.useEffect(()=>{try{l?.("board-mounted",{role:a,room:t})}catch{}return()=>{try{l?.("board-unmounted",{role:a,room:t})}catch{}}},[t,a,l]),T.useEffect(()=>{const Q=document.querySelector('meta[name="viewport"]');if(!Q)return;const te=Q.content;return Q.content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover",()=>{Q.content=te}},[]),T.useEffect(()=>{let Q=!1;return Nl(!b),b&&!y0()&&g0({confirmationTone:!1}).then(()=>{Q||Nl(!b)}).catch(()=>{}),()=>{Q=!0}},[b]),T.useEffect(()=>{M.current=!1},[E]),T.useEffect(()=>{const Q=new FGNAudio.CastMusic();return R.current=Q,()=>{Q.destroy(),R.current=null}},[]),T.useEffect(()=>{const Q=R.current;if(!Q||(Q.setPreferences(E,S),Q.setBaseTrack(PR(p)),!p))return;const te=HR(_.current,p,C.current);C.current=te.hasStarted,te.cues.forEach(({track:ee,key:ye})=>Q.cue(ee,ye)),_.current=p},[p,E,S]),T.useEffect(()=>{const Q=()=>{Z(window.innerHeight>window.innerWidth*1.05),V(Math.min(window.innerWidth,window.innerHeight)<600)};return Q(),window.addEventListener("resize",Q),()=>window.removeEventListener("resize",Q)},[]),T.useEffect(()=>{const Q=["pointerdown","pointerup","keydown","keyup","click"],te=()=>{const ee=b&&!y0(),ye=E&&!M.current;N.current||!ee&&!ye||(N.current=!0,(async()=>{try{if(ee&&(await g0({confirmationTone:!1}),Nl(!b)),ye){const he=await R.current?.unlock()??!1;M.current=he}}catch{M.current=!1}finally{N.current=!1}})())};return Q.forEach(ee=>document.addEventListener(ee,te,!0)),()=>{Q.forEach(ee=>document.removeEventListener(ee,te,!0))}},[b,E]);const I=()=>{document.documentElement.requestFullscreen?.().catch(()=>{})};return h.jsxs("div",{className:"relative h-[100dvh] w-full overflow-hidden overscroll-none bg-navy-deep touch-manipulation",style:p?.night?.contentMode==="after-dark"?Yl("showdown",!0):void 0,"data-testid":"page-board",children:[h.jsx("div",{className:"pointer-events-none absolute inset-x-0 top-0 h-[1.4vh] marquee-dots animate-marquee"}),h.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-[1.4vh] marquee-dots animate-marquee [animation-delay:0.7s]"}),h.jsxs("div",{className:ne("absolute z-30 flex",K?"right-2 top-2 gap-1":"right-[2vh] top-[2.4vh] gap-2"),children:[p?.night?.contentMode==="after-dark"&&p.night.mode==="showdown"&&h.jsx("span",{className:"self-center rounded-full border border-gold/40 px-3 py-1 font-cond text-sm uppercase text-gold",children:K?"21+":"After Dark · 21+"}),h.jsx("button",{type:"button",onClick:I,className:"rounded-full border-2 border-gold/40 p-2 text-gold/80","aria-label":"Fullscreen","data-testid":"button-fullscreen",children:h.jsx(gj,{className:"size-4"})})]}),(g!=="open"||m)&&h.jsx("div",{className:"absolute left-1/2 top-[8vh] z-30 w-[min(90vw,640px)] -translate-x-1/2",children:h.jsx(H4,{status:g,error:g==="fatal"?"Room "+t+" was not found.":m,onRetry:y})}),p?p.night&&(p.night.mode!=="showdown"||p.phase==="lobby")?h.jsx(DR,{state:p,night:p.night,timer:v}):h.jsxs(h.Fragment,{children:[h.jsx(P4,{flash:U}),h.jsx(Yn,{mode:"wait",children:h.jsx(xe.div,{initial:{opacity:0,scale:.98},animate:{opacity:1,scale:1},exit:{opacity:0,scale:1.02,transition:{duration:.08}},transition:{duration:.18},className:"h-full",children:p.phase==="lobby"?h.jsx(YR,{state:p,portrait:H,compact:K&&!H}):p.phase==="finished"?h.jsx(KR,{state:p}):p.phase.startsWith("bonus")?h.jsx(FR,{state:p,seconds:v.seconds,running:v.running}):h.jsx(XR,{state:p,seconds:v.seconds,running:v.running,portrait:H})},p.phase==="lobby"?"lobby":p.phase.startsWith("bonus")?"bonus":p.phase==="finished"?"fin":"main")}),p.paused&&h.jsx("div",{className:"absolute inset-0 z-40 grid place-items-center bg-navy-deep/80 backdrop-blur-sm","data-testid":"status-paused",children:h.jsxs("div",{className:"flex items-center gap-4 font-display text-[8vh] text-gold",children:[h.jsx(Yb,{className:"size-[8vh]"}),"PAUSED"]})})]}):h.jsx("div",{className:"grid h-full place-items-center",children:h.jsxs("div",{className:"text-center",children:[h.jsx(Cl,{size:"lg"}),h.jsx("div",{className:"mx-auto mt-8 h-2 w-64 skeleton-shimmer rounded"})]})})]})}function YR({state:t,portrait:a,compact:s}){return s?h.jsxs("div",{className:"grid h-full min-h-0 grid-cols-[1fr_1.05fr] items-center gap-3 px-4 pb-3 pt-14",children:[h.jsxs("div",{className:"flex min-w-0 flex-col items-center gap-2",children:[h.jsx(Cl,{size:"md"}),h.jsxs("div",{className:"flex min-w-0 items-center gap-2",children:[h.jsxs("div",{className:"flex shrink-0 flex-col items-center gap-1",children:[h.jsx("div",{className:"font-cond text-[9px] font-bold uppercase tracking-wider text-foreground/70",children:"Scan to join"}),h.jsx(as,{code:t.code,size:Math.min(Math.round(window.innerHeight*.18),84)})]}),h.jsxs("div",{className:"min-w-0",children:[h.jsx(Dl,{code:t.code}),h.jsx("div",{className:"mt-1 text-[10px] text-foreground/60",children:"Enter on your phone"})]})]}),h.jsx("p",{className:"text-center font-cond text-[9px] font-semibold uppercase tracking-wider text-gold/80",children:"Points are simulated for fun—not real survey results"})]}),h.jsxs("div",{className:"grid h-full min-h-0 grid-rows-[1fr_1fr_auto] gap-2 py-3",children:[t.teams.map(r=>{const l=t.players.filter(u=>u.teamId===r.id);return h.jsxs("section",{className:"gold-frame min-h-0 overflow-hidden rounded-xl bg-card/70 p-3","data-testid":"roster-"+r.id,children:[h.jsx("h2",{className:"truncate font-display text-lg",style:{color:En(r.id)},children:r.name}),h.jsxs("div",{className:"font-cond text-[10px] uppercase tracking-wider text-muted-foreground",children:[l.length," player",l.length===1?"":"s"]}),h.jsxs("ul",{className:"mt-1 space-y-1 overflow-hidden",children:[l.map(u=>h.jsx("li",{className:ne("truncate font-cond text-sm font-semibold",!u.connected&&"opacity-40"),children:u.name},u.id)),l.length===0&&h.jsx("li",{className:"truncate text-xs text-muted-foreground",children:"Waiting for players..."})]})]},r.id)}),h.jsx("div",{className:"text-center font-cond text-[9px] uppercase tracking-wider text-foreground/60",children:t.players.length<2?"Need one player on each team":"Waiting for the host to start"})]})]}):a?h.jsxs("div",{className:"flex h-full min-h-0 flex-col gap-3 overflow-y-auto px-4 pb-4 pt-14",children:[h.jsx("div",{className:"flex shrink-0 justify-center",children:h.jsx(Cl,{size:"sm"})}),h.jsxs("section",{className:"flex shrink-0 flex-col items-center gap-2 rounded-xl border border-gold/30 bg-card/70 p-3 text-center",children:[h.jsx("div",{className:"font-cond text-xs font-bold uppercase tracking-[0.2em] text-foreground/70",children:"Scan to grab a buzzer"}),h.jsx(as,{code:t.code,size:Math.min(Math.round(window.innerWidth*.28),112)}),h.jsx(Dl,{code:t.code}),h.jsx("div",{className:"text-xs text-foreground/60",children:"Players scan the QR or enter this code on their phones."})]}),h.jsx("div",{className:"grid min-h-[150px] flex-1 grid-cols-2 gap-3",children:t.teams.map(r=>{const l=t.players.filter(u=>u.teamId===r.id);return h.jsxs("section",{className:"gold-frame min-w-0 overflow-hidden rounded-xl bg-card/70 p-3","data-testid":"roster-"+r.id,children:[h.jsx("h2",{className:"truncate font-display text-base",style:{color:En(r.id)},children:r.name}),h.jsxs("div",{className:"mt-1 font-cond text-xs uppercase tracking-wider text-muted-foreground",children:[l.length," player",l.length===1?"":"s"]}),h.jsxs("ul",{className:"mt-2 space-y-1",children:[l.map(u=>h.jsx("li",{className:ne("break-words font-cond text-sm font-semibold",!u.connected&&"opacity-40"),children:u.name},u.id)),l.length===0&&h.jsx("li",{className:"text-xs text-muted-foreground",children:"Waiting for players..."})]})]},r.id)})}),h.jsx("div",{className:"shrink-0 text-center font-cond text-[10px] font-semibold uppercase tracking-wider text-gold/80",children:"All points are simulated for fun—not real survey results"}),h.jsx("div",{className:"shrink-0 text-center font-cond text-xs uppercase tracking-wider text-foreground/60",children:t.players.length<2?"Need at least one player on each team":"Waiting for the host to start"})]}):h.jsxs("div",{className:"grid h-full grid-cols-[1fr_1.1fr] items-center gap-[5vw] px-[6vw] py-[6vh]",children:[h.jsxs("div",{className:"space-y-[4vh]",children:[h.jsx(Cl,{size:"lg"}),h.jsxs("div",{className:"space-y-[1.5vh]",children:[h.jsx("div",{className:"font-cond text-[2.4vh] font-bold uppercase tracking-[0.2em] text-foreground/70",children:"Scan to grab a buzzer"}),h.jsxs("div",{className:"flex items-center gap-[3vh]",children:[h.jsx(as,{code:t.code,size:Math.round(Math.min(window.innerHeight*.3,320))}),h.jsxs("div",{className:"space-y-[1.5vh]",children:[h.jsx(Dl,{code:t.code,large:!0}),h.jsx("div",{className:"max-w-[28vw] break-all font-mono text-[1.8vh] text-foreground/60","data-testid":"text-join-url",children:Bd(t.code)})]})]})]}),h.jsx("p",{className:"font-cond text-[2vh] font-semibold uppercase tracking-[0.14em] text-gold/80",children:"All points simulated for fun - not real survey results"})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-[2vh]",children:[t.teams.map(r=>{const l=t.players.filter(u=>u.teamId===r.id);return h.jsxs("div",{className:"gold-frame rounded-2xl bg-card/70 p-[2.5vh]","data-testid":"roster-"+r.id,children:[h.jsx("div",{className:"font-display text-[4vh] leading-none",style:{color:En(r.id)},children:r.name}),h.jsxs("div",{className:"mt-[0.5vh] font-cond text-[2vh] uppercase tracking-wider text-muted-foreground",children:[l.length," player",l.length===1?"":"s"]}),h.jsxs("ul",{className:"mt-[2vh] space-y-[1vh]",children:[h.jsx(Yn,{children:l.map(u=>h.jsx(xe.li,{layout:!0,initial:{opacity:0,x:-20},animate:{opacity:u.connected?1:.4,x:0},exit:{opacity:0},className:"truncate font-cond text-[3vh] font-semibold",children:u.name},u.id))}),l.length===0&&h.jsx("li",{className:"font-cond text-[2.4vh] text-muted-foreground",children:"Waiting for players..."})]})]},r.id)}),h.jsx("div",{className:"col-span-2 text-center font-cond text-[2.4vh] uppercase tracking-[0.2em] text-foreground/60",children:t.players.length<2?"Need at least one player on each team":"Waiting for the host to start"})]})]})}function XR({state:t,seconds:a,running:s,portrait:r}){const l=t.question,u=l?.answers??[],f=Math.ceil(u.length/2),p=[u.slice(0,f),u.slice(f)],g=t.teams[0],m=t.teams[1],y=t.faceoff;return r?h.jsxs("div",{className:"flex h-full min-h-0 flex-col gap-2 overflow-y-auto px-3 pb-3 pt-14",children:[h.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-2",children:[h.jsxs("div",{className:"min-w-0 truncate font-cond text-xs font-bold uppercase tracking-wider text-gold","data-testid":"text-round",children:["Round ",t.roundNumber," · ",x0[t.phase],t.multiplier>1?" · "+t.multiplier+"x":""]}),h.jsx(V0,{strikes:t.strikes})]}),h.jsxs("div",{className:"grid shrink-0 grid-cols-2 gap-2",children:[g&&h.jsx(gl,{team:g,active:t.controlTeamId===g.id,testid:"score-"+g.id}),m&&h.jsx(gl,{team:m,active:t.controlTeamId===m.id,testid:"score-"+m.id})]}),h.jsxs("div",{className:"shrink-0 rounded-xl border-2 border-gold/50 bg-card/80 p-3",children:[h.jsx(Yn,{mode:"wait",children:h.jsx(xe.p,{initial:{opacity:0,y:8},animate:{opacity:1,y:0},exit:{opacity:0},className:"text-center font-cond text-lg font-bold leading-tight","data-testid":"text-question",children:l?.prompt??"Next question coming up"},l?.id??"none")}),l&&h.jsxs("div",{className:"mt-2 text-center font-cond text-[10px] font-semibold uppercase tracking-wider text-gold/80",children:[b0(l.source)," · not real survey results"]})]}),h.jsx("div",{className:"grid shrink-0 grid-cols-2 gap-2",children:u.map(v=>h.jsx(z0,{answer:v},l.id+v.rank))}),h.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-2 border-t border-gold/20 pt-2",children:[h.jsxs("div",{className:"min-w-0 flex-1 truncate font-cond text-xs font-semibold text-foreground/85","data-testid":"text-last-event",children:[t.phase==="faceoff"&&(t.buzz.winner?h.jsxs("span",{children:[h.jsx("b",{style:{color:En(t.buzz.winner.teamId)},children:t.buzz.winner.name})," buzzed in first"]}):h.jsxs("span",{children:["Face-off: ",y?.contenders.map(v=>Ld(t,v)).join(" vs ")]})),t.phase!=="faceoff"&&t.lastEvent?.message]}),h.jsxs("div",{className:"flex shrink-0 items-center gap-2",children:[h.jsxs("div",{className:"rounded-lg border border-gold/50 px-2 py-1 text-center",children:[h.jsx("div",{className:"font-cond text-[9px] font-bold uppercase text-gold",children:"Bank"}),h.jsx(xe.div,{initial:{scale:1.15},animate:{scale:1},className:"font-display text-lg leading-none tabular-nums",children:t.bank},t.bank)]}),(s||t.timer.remainingSeconds>0)&&h.jsx(ql,{seconds:a,running:s,paused:t.paused,total:t.settings.turnSeconds})]})]})]}):h.jsxs("div",{className:"grid h-full grid-cols-[18vw_1fr_18vw] gap-[2.5vh] px-[3vh] pb-[4vh] pt-[8vh]",children:[h.jsx("div",{className:"flex flex-col gap-[2vh]",children:g&&h.jsx(gl,{team:g,active:t.controlTeamId===g.id,large:!0,testid:"score-"+g.id})}),h.jsxs("div",{className:"flex min-h-0 flex-col gap-[2vh]",children:[h.jsxs("div",{className:"flex items-center justify-between gap-4",children:[h.jsxs("div",{className:"font-cond text-[2.2vh] font-bold uppercase tracking-[0.2em] text-gold","data-testid":"text-round",children:["Round ",t.roundNumber," - ",x0[t.phase],t.multiplier>1?" - "+t.multiplier+"x points":""]}),h.jsx(V0,{strikes:t.strikes,size:"lg"})]}),h.jsxs("div",{className:"gold-frame rounded-2xl bg-card/80 px-[3vh] py-[2vh]",children:[h.jsx(Yn,{mode:"wait",children:h.jsx(xe.p,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0},className:"text-center font-cond text-[4.4vh] font-bold leading-tight","data-testid":"text-question",children:l?.prompt??"Next question coming up"},l?.id??"none")}),l&&h.jsxs("div",{className:"mt-[1vh] text-center font-cond text-[1.8vh] font-semibold uppercase tracking-[0.16em] text-gold/80",children:[b0(l.source)," - not real survey results"]})]}),h.jsx("div",{className:"grid flex-1 grid-cols-2 content-start gap-[1.4vh] rounded-2xl border-2 border-gold/30 bg-navy/60 p-[1.6vh]",children:p.map((v,b)=>h.jsx("div",{className:"flex flex-col gap-[1.4vh]",children:v.map(E=>h.jsx(z0,{answer:E,large:!0},l.id+E.rank))},b))}),h.jsxs("div",{className:"flex items-center justify-between gap-4",children:[h.jsxs("div",{className:"min-h-[5vh] flex-1 font-cond text-[2.6vh] font-semibold text-foreground/85","data-testid":"text-last-event",children:[t.phase==="faceoff"&&(t.buzz.winner?h.jsxs("span",{children:[h.jsx("b",{style:{color:En(t.buzz.winner.teamId)},children:t.buzz.winner.name})," buzzed in first"]}):h.jsxs("span",{children:["Face-off: ",y?.contenders.map(v=>Ld(t,v)).join("  vs  ")]})),t.phase!=="faceoff"&&t.lastEvent?.message]}),h.jsxs("div",{className:"rounded-xl border-2 border-gold bg-navy-deep px-[2.5vh] py-[1vh] text-center",children:[h.jsx("div",{className:"font-cond text-[1.6vh] font-bold uppercase tracking-widest text-gold",children:"Bank"}),h.jsx(xe.div,{initial:{scale:1.3},animate:{scale:1},className:"font-display text-[5vh] leading-none tabular-nums","data-testid":"text-bank",children:t.bank},t.bank)]}),(s||t.timer.remainingSeconds>0)&&h.jsx(ql,{seconds:a,running:s,paused:t.paused,large:!0,total:t.settings.turnSeconds})]})]}),h.jsxs("div",{className:"flex flex-col gap-[2vh]",children:[m&&h.jsx(gl,{team:m,active:t.controlTeamId===m.id,large:!0,testid:"score-"+m.id}),h.jsxs("div",{className:"mt-auto flex flex-col items-center gap-[1vh] opacity-80",children:[h.jsx(as,{code:t.code,size:Math.round(window.innerHeight*.13)}),h.jsx("span",{className:"font-mono text-[1.8vh] text-gold",children:t.code})]})]})]})}function FR({state:t,seconds:a,running:s}){const r=t.bonus,l=t.teams.find(p=>p.id===t.winnerTeamId)??[...t.teams].sort((p,g)=>g.score-p.score)[0];if(!r||t.phase==="bonus-setup")return h.jsx("div",{className:"grid h-full place-items-center text-center",children:h.jsxs("div",{className:"space-y-[3vh]",children:[h.jsx("div",{className:"font-display text-[12vh] leading-none text-gold-grad",children:"FAST MONEY"}),h.jsxs("div",{className:"font-cond text-[4vh] font-bold",style:{color:En(l?.id)},children:[l?.name," heads to the bonus round"]}),h.jsx("div",{className:"font-cond text-[2.6vh] uppercase tracking-[0.2em] text-foreground/60",children:"Host is choosing two players"})]})});const u=[0,1,2,3,4],f=(p,g)=>r.responses.find(m=>m.playerId===p&&m.questionIndex===g);return h.jsxs("div",{className:"flex h-full flex-col gap-[2.5vh] px-[5vw] pb-[5vh] pt-[8vh]",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsx("div",{className:"font-display text-[6vh] leading-none text-gold-grad",children:"FAST MONEY"}),(s||t.timer.remainingSeconds>0)&&h.jsx(ql,{seconds:a,running:s,paused:t.paused,large:!0,total:r.activePlayerIndex===0?t.settings.bonusFirstSeconds:t.settings.bonusSecondSeconds})]}),h.jsx("div",{className:"grid flex-1 grid-cols-2 gap-[2vh] rounded-2xl border-2 border-gold/40 bg-navy/60 p-[2vh]",children:r.playerIds.map((p,g)=>h.jsxs("div",{className:"flex flex-col gap-[1.4vh]",children:[h.jsx("div",{className:ne("font-cond text-[3vh] font-bold uppercase",r.activePlayerIndex===g&&t.phase==="bonus-playing"?"text-gold":"text-foreground/70"),children:Ld(t,p)}),u.map(m=>{const y=f(p,m),v=!!y?.revealed;return h.jsxs("div",{className:"grid flex-1 grid-cols-[1fr_11vh] gap-[1vh]","data-testid":"bonus-cell-"+g+"-"+m,children:[h.jsx("div",{className:ne("flex items-center rounded-lg px-[2vh] font-cond text-[3.4vh] font-extrabold uppercase transition-colors duration-200",v?"tile-revealed":"tile-face"),children:h.jsx(Yn,{children:v&&h.jsx(xe.span,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{duration:.18},className:"truncate",children:y.text||"---"})})}),h.jsx("div",{className:ne("grid place-items-center rounded-lg font-display text-[3.4vh]",v?"tile-revealed":"tile-face"),children:v?y.points:""})]},m)})]},p))}),h.jsxs("div",{className:"flex items-center justify-center gap-[3vh]",children:[h.jsx("div",{className:"font-cond text-[3vh] font-bold uppercase tracking-widest text-foreground/70",children:"Total"}),h.jsx(xe.div,{initial:{scale:1.25},animate:{scale:1},className:"rounded-xl border-2 border-gold bg-navy-deep px-[3vh] font-display text-[7vh] leading-tight tabular-nums text-gold","data-testid":"text-bonus-score",children:r.score},r.score),h.jsxs("div",{className:"font-cond text-[3vh] font-bold text-foreground/60",children:["of ",r.target]})]})]})}function KR({state:t}){const a=t.teams.find(r=>r.id===t.winnerTeamId),s=t.bonus;return h.jsxs("div",{className:"grid h-full place-items-center text-center",children:[h.jsx(j2,{}),h.jsxs("div",{className:"space-y-[3vh]",children:[h.jsx(xe.div,{initial:{scale:0,rotate:-20},animate:{scale:1,rotate:0},transition:{type:"spring",stiffness:180,damping:12},children:h.jsx(ac,{className:"mx-auto size-[16vh] text-gold"})}),h.jsx("div",{className:"font-cond text-[3vh] font-bold uppercase tracking-[0.3em] text-foreground/70",children:"Tonight's champions"}),h.jsx("div",{className:"font-display text-[12vh] leading-none",style:{color:En(a?.id)},"data-testid":"text-winner",children:a?.name??G4(t,t.winnerTeamId)}),h.jsx("div",{className:"flex justify-center gap-[4vh] font-cond text-[3.4vh] font-bold",children:t.teams.map(r=>h.jsxs("span",{style:{color:En(r.id)},children:[r.name,": ",h.jsx("span",{className:"text-foreground",children:r.score})]},r.id))}),s&&h.jsxs("div",{className:ne("mx-auto w-fit rounded-xl border-2 px-[3vh] py-[1.5vh] font-cond text-[3.4vh] font-bold",s.score>=s.target?"border-gold text-gold":"border-border text-foreground/80"),"data-testid":"text-bonus-outcome",children:["Fast Money: ",s.score," of ",s.target," - ",s.score>=s.target?"BONUS WON":"so close"]})]})]})}let Tr="none",X0=null,ln=null,F0="";function QR(t,a){const s=document.getElementById("root");if(!s){t.telemetry.send("component-init-failed",{component:"board-root",reason:"root element missing"});return}X0??=SE.createRoot(s,{onCaughtError:u=>t.telemetry.send("react-caught-error",{message:bf(u)}),onUncaughtError:u=>t.telemetry.send("react-uncaught-error",{message:bf(u)}),onRecoverableError:u=>t.telemetry.send("react-recoverable-error",{message:bf(u)})}),t.telemetry.send("component-initialized",{component:"react-root"});const r=(u,f)=>{u.startsWith("websocket-")&&(u==="websocket-open"?Tr="open":(u==="websocket-close"||u==="websocket-error"||u==="websocket-retry-scheduled")&&(Tr="reconnecting")),t.telemetry.send(u,f),(u==="board-mounted"||u==="websocket-open"||u==="websocket-close"||u==="websocket-error"||u==="websocket-retry-scheduled")&&t.log(`${u}${f?.code?` code=${f.code}`:""}${f?.delayMs?` delay=${f.delayMs}ms`:""}`)},l=(u,f)=>{const p=`${u}:${f??""}`;p!==F0&&(F0=p,Tr=u,t.telemetry.send("ws-status",{status:u,error:f??void 0}),t.log(`ws ${u}${f?`: ${f}`:""}`)),ln&&(u==="open"?(ed(t,ln.senderId,{type:"paired",roomCode:ln.roomCode}),t.setStatus(`Board live for room ${ln.roomCode}.`)):u==="fatal"&&ed(t,ln.senderId,{type:"pair-error",roomCode:ln.roomCode,message:f||"The host pairing expired. Reconnect from the host."}))};t.telemetry.send("component-initialization-requested",{component:"BoardDisplay",room:a.roomCode,role:"cast"}),X0.render(h.jsx(qR,{code:a.roomCode,role:"cast",token:a.token,onStatus:l,onDiagnostic:r,socketBaseUrl:cE},`${a.roomCode}:${a.token}`)),t.telemetry.send("board-rendered",{room:a.roomCode})}uE(3,{compactOverlay:!0,heartbeatData:()=>({wsStatus:Tr,pairedRoom:ln?.roomCode??"none"}),beforeStart:t=>{t.telemetry.send("component-initialization-started",{component:"pairing-listener"}),fE(t,a=>{const s=!ln||ln.roomCode!==a.roomCode||ln.token!==a.token;ln=a,t.telemetry.send("component-initialized",{component:"pairing",room:a.roomCode,changed:s}),s?QR(t,a):Tr==="open"&&ed(t,a.senderId,{type:"paired",roomCode:a.roomCode})})}});
