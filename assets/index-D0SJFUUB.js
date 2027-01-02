var _d=Object.defineProperty;var yd=(s,e,t)=>e in s?_d(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var q=(s,e,t)=>yd(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/*! Capacitor: https://capacitorjs.com/ - MIT License */var ki;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(ki||(ki={}));class Ar extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const vd=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},xd=s=>{const e=s.CapacitorCustomPlatform||null,t=s.Capacitor||{},n=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:vd(s),r=()=>i()!=="web",a=d=>{const u=c.get(d);return!!(u?.platforms.has(i())||o(d))},o=d=>{var u;return(u=t.PluginHeaders)===null||u===void 0?void 0:u.find(f=>f.name===d)},l=d=>s.console.error(d),c=new Map,h=(d,u={})=>{const f=c.get(d);if(f)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),f.proxy;const g=i(),_=o(d);let m;const p=async()=>(!m&&g in u?m=typeof u[g]=="function"?m=await u[g]():m=u[g]:e!==null&&!m&&"web"in u&&(m=typeof u.web=="function"?m=await u.web():m=u.web),m),v=(D,M)=>{var w,L;if(_){const O=_?.methods.find(F=>M===F.name);if(O)return O.rtype==="promise"?F=>t.nativePromise(d,M.toString(),F):(F,Y)=>t.nativeCallback(d,M.toString(),F,Y);if(D)return(w=D[M])===null||w===void 0?void 0:w.bind(D)}else{if(D)return(L=D[M])===null||L===void 0?void 0:L.bind(D);throw new Ar(`"${d}" plugin is not implemented on ${g}`,ki.Unimplemented)}},x=D=>{let M;const w=(...L)=>{const O=p().then(F=>{const Y=v(F,D);if(Y){const Z=Y(...L);return M=Z?.remove,Z}else throw new Ar(`"${d}.${D}()" is not implemented on ${g}`,ki.Unimplemented)});return D==="addListener"&&(O.remove=async()=>M()),O};return w.toString=()=>`${D.toString()}() { [capacitor code] }`,Object.defineProperty(w,"name",{value:D,writable:!1,configurable:!1}),w},y=x("addListener"),T=x("removeListener"),E=(D,M)=>{const w=y({eventName:D},M),L=async()=>{const F=await w;T({eventName:D,callbackId:F},M)},O=new Promise(F=>w.then(()=>F({remove:L})));return O.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await L()},O},P=new Proxy({},{get(D,M){switch(M){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?E:y;case"removeListener":return T;default:return x(M)}}});return n[d]=P,c.set(d,{name:d,proxy:P,platforms:new Set([...Object.keys(u),..._?[g]:[]])}),P};return t.convertFileSrc||(t.convertFileSrc=d=>d),t.getPlatform=i,t.handleError=l,t.isNativePlatform=r,t.isPluginAvailable=a,t.registerPlugin=h,t.Exception=Ar,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},wd=s=>s.Capacitor=xd(s),gs=wd(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),xr=gs.registerPlugin;class nc{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,t);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new gs.Exception(e,ki.Unimplemented)}unavailable(e="not available"){return new gs.Exception(e,ki.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const Ho=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Vo=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class bd extends nc{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Vo(i).trim(),r=Vo(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=Ho(e.key),n=Ho(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${r}; ${a};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}xr("CapacitorCookies",{web:()=>new bd});const Md=async s=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(s)}),Sd=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,a)=>(i[r]=s[e[a]],i),{})},Ed=(s,e=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,a]=i;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${n}&${l}`},"").substr(1):null,Td=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=Sd(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(s.data||{}))r.set(a,o);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(s.data))r.append(o,s.data[o]);t.body=r;const a=new Headers(t.headers);a.delete("content-type"),t.headers=a}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class Ad extends nc{async request(e){const t=Td(e,e.webFetchExtra),n=Ed(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,r=await fetch(i,t),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await Md(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const h={};return r.headers.forEach((d,u)=>{h[u]=d}),{data:l,headers:h,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}xr("CapacitorHttp",{web:()=>new Ad});var ya;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(ya||(ya={}));var Wo;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(Wo||(Wo={}));const Xo=xr("StatusBar");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const go="174",Cd=0,Yo=1,Rd=2,ic=1,sc=2,En=3,Gn=0,Yt=1,Bt=2,Bn=0,Ii=1,us=2,qo=3,$o=4,Pd=5,ni=100,Dd=101,Ld=102,Id=103,Ud=104,Nd=200,kd=201,zd=202,Fd=203,va=204,xa=205,Bd=206,Od=207,Gd=208,Hd=209,Vd=210,Wd=211,Xd=212,Yd=213,qd=214,wa=0,ba=1,Ma=2,zi=3,Sa=4,Ea=5,Ta=6,Aa=7,rc=0,$d=1,Kd=2,On=0,jd=1,Zd=2,Jd=3,_o=4,Qd=5,eh=6,th=7,ac=300,Fi=301,Bi=302,Ca=303,Ra=304,wr=306,Pa=1e3,ri=1001,Da=1002,en=1003,nh=1004,Es=1005,_n=1006,Cr=1007,ai=1008,Dn=1009,oc=1010,lc=1011,_s=1012,yo=1013,oi=1014,An=1015,vs=1016,vo=1017,xo=1018,Oi=1020,cc=35902,dc=1021,hc=1022,ln=1023,uc=1024,fc=1025,Ui=1026,Gi=1027,pc=1028,wo=1029,mc=1030,bo=1031,Mo=1033,er=33776,tr=33777,nr=33778,ir=33779,La=35840,Ia=35841,Ua=35842,Na=35843,ka=36196,za=37492,Fa=37496,Ba=37808,Oa=37809,Ga=37810,Ha=37811,Va=37812,Wa=37813,Xa=37814,Ya=37815,qa=37816,$a=37817,Ka=37818,ja=37819,Za=37820,Ja=37821,sr=36492,Qa=36494,eo=36495,gc=36283,to=36284,no=36285,io=36286,ih=3200,sh=3201,_c=0,rh=1,Tn="",Ct="srgb",Hi="srgb-linear",cr="linear",ut="srgb",hi=7680,Ko=519,ah=512,oh=513,lh=514,yc=515,ch=516,dh=517,hh=518,uh=519,so=35044,jo="300 es",Cn=2e3,dr=2001;class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zo=1234567;const fs=Math.PI/180,ys=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[s&255]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function So(s,e){return(s%e+e)%e}function fh(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ph(s,e,t){return s!==e?(t-s)/(e-s):0}function ps(s,e,t){return(1-t)*s+t*e}function mh(s,e,t,n){return ps(s,e,1-Math.exp(-t*n))}function gh(s,e=1){return e-Math.abs(So(s,e*2)-e)}function _h(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function vh(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xh(s,e){return s+Math.random()*(e-s)}function wh(s){return s*(.5-Math.random())}function bh(s){s!==void 0&&(Zo=s);let e=Zo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mh(s){return s*fs}function Sh(s){return s*ys}function Eh(s){return(s&s-1)===0&&s!==0}function Th(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ah(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ch(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ui={DEG2RAD:fs,RAD2DEG:ys,generateUUID:Rn,clamp:Ze,euclideanModulo:So,mapLinear:fh,inverseLerp:ph,lerp:ps,damp:mh,pingpong:gh,smoothstep:_h,smootherstep:yh,randInt:vh,randFloat:xh,randFloatSpread:wh,seededRandom:bh,degToRad:Mh,radToDeg:Sh,isPowerOfTwo:Eh,ceilPowerOfTwo:Th,floorPowerOfTwo:Ah,setQuaternionFromProperEuler:Ch,normalize:ht,denormalize:pn};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,i,r,a,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],x=i[4],y=i[7],T=i[2],E=i[5],P=i[8];return r[0]=a*_+o*v+l*T,r[3]=a*m+o*x+l*E,r[6]=a*p+o*y+l*P,r[1]=c*_+h*v+d*T,r[4]=c*m+h*x+d*E,r[7]=c*p+h*y+d*P,r[2]=u*_+f*v+g*T,r[5]=u*m+f*x+g*E,r[8]=u*p+f*y+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rr.makeScale(e,t)),this}rotate(e){return this.premultiply(Rr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new Ge;function vc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rh(){const s=hr("canvas");return s.style.display="block",s}const Jo={};function Qn(s){s in Jo||(Jo[s]=!0,console.warn(s))}function Ph(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Dh(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lh(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qo=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ih(){const s={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tn?cr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Hi]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:Qo,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Qo,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}const rt=Ih();function Pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ni(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fi;class Uh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fi===void 0&&(fi=hr("canvas")),fi.width=e.width,fi.height=e.height;const n=fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nh=0;class Eo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Pr(i[a].image)):r.push(Pr(i[a]))}else r=Pr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Pr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kh=0;class Gt extends Yi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=ri,i=ri,r=_n,a=ai,o=ln,l=Dn,c=Gt.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Rn(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=ac;Gt.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,n=0,i=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(f+1)/2,T=(p+1)/2,E=(h+u)/4,P=(d+_)/4,D=(g+m)/4;return x>y&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=P/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=D/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=P/r,i=D/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zh extends Yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Gt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends zh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xc extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fh extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,p*v);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const y=o*v;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+_*y,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dr.copy(this).projectOnVector(e),this.sub(Dr)}reflect(e){return this.sub(Dr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new C,tl=new Jt;class xs{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ji),As.subVectors(this.max,ji),pi.subVectors(e.a,ji),mi.subVectors(e.b,ji),gi.subVectors(e.c,ji),Ln.subVectors(mi,pi),In.subVectors(gi,mi),Yn.subVectors(pi,gi);let t=[0,-Ln.z,Ln.y,0,-In.z,In.y,0,-Yn.z,Yn.y,Ln.z,0,-Ln.x,In.z,0,-In.x,Yn.z,0,-Yn.x,-Ln.y,Ln.x,0,-In.y,In.x,0,-Yn.y,Yn.x,0];return!Lr(t,pi,mi,gi,As)||(t=[1,0,0,0,1,0,0,0,1],!Lr(t,pi,mi,gi,As))?!1:(Cs.crossVectors(Ln,In),t=[Cs.x,Cs.y,Cs.z],Lr(t,pi,mi,gi,As))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new C,new C,new C,new C,new C,new C,new C,new C],hn=new C,Ts=new xs,pi=new C,mi=new C,gi=new C,Ln=new C,In=new C,Yn=new C,ji=new C,As=new C,Cs=new C,qn=new C;function Lr(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qn.fromArray(s,r);const o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bh=new xs,Zi=new C,Ir=new C;class To{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bh.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);const t=Zi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(Ir)),this.expandByPoint(Zi.copy(e.center).sub(Ir))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new C,Ur=new C,Rs=new C,Un=new C,Nr=new C,Ps=new C,kr=new C;class Oh{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ur.copy(e).add(t).multiplyScalar(.5),Rs.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Ur);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Rs),o=Un.dot(this.direction),l=-Un.dot(Rs),c=Un.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ur).addScaledVector(Rs,u),f}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const n=wn.dot(this.direction),i=wn.dot(wn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,i,r){Nr.subVectors(t,e),Ps.subVectors(n,e),kr.crossVectors(Nr,Ps);let a=this.direction.dot(kr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,e);const l=o*this.direction.dot(Ps.crossVectors(Un,Ps));if(l<0)return null;const c=o*this.direction.dot(Nr.cross(Un));if(c<0||l+c>a)return null;const h=-o*Un.dot(kr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,g,_,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,_,m)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/_i.setFromMatrixColumn(e,0).length(),r=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gh,e,Hh)}lookAt(e,t,n){const i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Nn.crossVectors(n,jt),Nn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Nn.crossVectors(n,jt)),Nn.normalize(),Ds.crossVectors(jt,Nn),i[0]=Nn.x,i[4]=Ds.x,i[8]=jt.x,i[1]=Nn.y,i[5]=Ds.y,i[9]=jt.y,i[2]=Nn.z,i[6]=Ds.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],y=n[11],T=n[15],E=i[0],P=i[4],D=i[8],M=i[12],w=i[1],L=i[5],O=i[9],F=i[13],Y=i[2],Z=i[6],$=i[10],ae=i[14],G=i[3],le=i[7],k=i[11],Q=i[15];return r[0]=a*E+o*w+l*Y+c*G,r[4]=a*P+o*L+l*Z+c*le,r[8]=a*D+o*O+l*$+c*k,r[12]=a*M+o*F+l*ae+c*Q,r[1]=h*E+d*w+u*Y+f*G,r[5]=h*P+d*L+u*Z+f*le,r[9]=h*D+d*O+u*$+f*k,r[13]=h*M+d*F+u*ae+f*Q,r[2]=g*E+_*w+m*Y+p*G,r[6]=g*P+_*L+m*Z+p*le,r[10]=g*D+_*O+m*$+p*k,r[14]=g*M+_*F+m*ae+p*Q,r[3]=v*E+x*w+y*Y+T*G,r[7]=v*P+x*L+y*Z+T*le,r[11]=v*D+x*O+y*$+T*k,r[15]=v*M+x*F+y*ae+T*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*f-n*l*f)+_*(+t*l*f-t*c*u+r*a*u-i*a*f+i*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=d*m*c-_*u*c+_*l*f-o*m*f-d*l*p+o*u*p,x=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,y=h*_*c-g*d*c+g*o*f-a*_*f-h*o*p+a*d*p,T=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,E=t*v+n*x+i*y+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return e[0]=v*P,e[1]=(_*u*r-d*m*r-_*i*f+n*m*f+d*i*p-n*u*p)*P,e[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*p+n*l*p)*P,e[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*f-n*l*f)*P,e[4]=x*P,e[5]=(h*m*r-g*u*r+g*i*f-t*m*f-h*i*p+t*u*p)*P,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*P,e[7]=(a*u*r-h*l*r+h*i*c-t*u*c-a*i*f+t*l*f)*P,e[8]=y*P,e[9]=(g*d*r-h*_*r-g*n*f+t*_*f+h*n*p-t*d*p)*P,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*P,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*f-t*o*f)*P,e[12]=T*P,e[13]=(h*_*i-g*d*i+g*n*u-t*_*u-h*n*m+t*d*m)*P,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*P,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*P,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,v=l*c,x=l*h,y=l*d,T=n.x,E=n.y,P=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+y)*T,i[2]=(g-x)*T,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(u+p))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+x)*P,i[9]=(m-v)*P,i[10]=(1-(u+_))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=_i.set(i[0],i[1],i[2]).length();const a=_i.set(i[4],i[5],i[6]).length(),o=_i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);const c=1/r,h=1/a,d=1/o;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Cn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(o===Cn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===dr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Cn){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-r),u=(t+e)*c,f=(n+i)*h;let g,_;if(o===Cn)g=(a+r)*d,_=-2*d;else if(o===dr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _i=new C,un=new xt,Gh=new C(0,0,0),Hh=new C(1,1,1),Nn=new C,Ds=new C,jt=new C,nl=new xt,il=new Jt;class yn{constructor(e=0,t=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return il.setFromEuler(this),this.setFromQuaternion(il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class wc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vh=0;const sl=new C,yi=new Jt,bn=new xt,Ls=new C,Ji=new C,Wh=new C,Xh=new Jt,rl=new C(1,0,0),al=new C(0,1,0),ol=new C(0,0,1),ll={type:"added"},Yh={type:"removed"},vi={type:"childadded",child:null},zr={type:"childremoved",child:null};class Ut extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new C,t=new yn,n=new Jt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ge}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(al,e)}rotateZ(e){return this.rotateOnAxis(ol,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(al,e)}translateZ(e){return this.translateOnAxis(ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Ji,Ls,this.up):bn.lookAt(Ls,Ji,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),yi.setFromRotationMatrix(bn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ll),vi.child=e,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yh),zr.child=e,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ll),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,Wh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,Xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ut.DEFAULT_UP=new C(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new C,Mn=new C,Fr=new C,Sn=new C,xi=new C,wi=new C,cl=new C,Br=new C,Or=new C,Gr=new C,Hr=new St,Vr=new St,Wr=new St;class on{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){fn.subVectors(i,t),Mn.subVectors(n,t),Fr.subVectors(e,t);const a=fn.dot(fn),o=fn.dot(Mn),l=fn.dot(Fr),c=Mn.dot(Mn),h=Mn.dot(Fr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Hr.setScalar(0),Vr.setScalar(0),Wr.setScalar(0),Hr.fromBufferAttribute(e,t),Vr.fromBufferAttribute(e,n),Wr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Hr,r.x),a.addScaledVector(Vr,r.y),a.addScaledVector(Wr,r.z),a}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Mn.subVectors(e,t),fn.cross(Mn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),fn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return on.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return on.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return on.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return on.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return on.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;xi.subVectors(i,n),wi.subVectors(r,n),Br.subVectors(e,n);const l=xi.dot(Br),c=wi.dot(Br);if(l<=0&&c<=0)return t.copy(n);Or.subVectors(e,i);const h=xi.dot(Or),d=wi.dot(Or);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(xi,a);Gr.subVectors(e,r);const f=xi.dot(Gr),g=wi.dot(Gr);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(wi,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return cl.subVectors(r,i),o=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(cl,o);const p=1/(m+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(xi,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Xr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=So(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xr(a,r,e+1/3),this.g=Xr(a,r,e),this.b=Xr(a,r,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return rt.fromWorkingColorSpace(Ft.copy(this),e),Math.round(Ze(Ft.r*255,0,255))*65536+Math.round(Ze(Ft.g*255,0,255))*256+Math.round(Ze(Ft.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,i=Ft.g,r=Ft.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Ct){rt.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,i=Ft.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Is);const n=ps(kn.h,Is.h,t),i=ps(kn.s,Is.s,t),r=ps(kn.l,Is.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Ke;Ke.NAMES=bc;let qh=0;class qi extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ii,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=xa,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ko,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==va&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ko&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class It extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new C,Us=new Ne;let $h=0;class mn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=so,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Us.fromBufferAttribute(this,t),Us.applyMatrix3(e),this.setXY(t,Us.x,Us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==so&&(e.usage=this.usage),e}}class Mc extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Sc extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kh=0;const sn=new xt,Yr=new Ut,bi=new C,Zt=new xs,Qi=new xs,Dt=new C;class $t extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vc(e)?Sc:Mc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Yr.lookAt(e),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(Zt.min,Qi.min),Zt.expandByPoint(Dt),Dt.addVectors(Zt.max,Qi.max),Zt.expandByPoint(Dt)):(Zt.expandByPoint(Qi.min),Zt.expandByPoint(Qi.max))}Zt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(e,c),Dt.add(bi)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new C,l[D]=new C;const c=new C,h=new C,d=new C,u=new Ne,f=new Ne,g=new Ne,_=new C,m=new C;function p(D,M,w){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,w),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[D].add(_),o[M].add(_),o[w].add(_),l[D].add(m),l[M].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,M=v.length;D<M;++D){const w=v[D],L=w.start,O=w.count;for(let F=L,Y=L+O;F<Y;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new C,y=new C,T=new C,E=new C;function P(D){T.fromBufferAttribute(i,D),E.copy(T);const M=o[D];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),y.crossVectors(E,M);const L=y.dot(l[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,L)}for(let D=0,M=v.length;D<M;++D){const w=v[D],L=w.start,O=w.count;for(let F=L,Y=L+O;F<Y;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new mn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dl=new xt,$n=new Oh,Ns=new To,hl=new C,ks=new C,zs=new C,Fs=new C,qr=new C,Bs=new C,ul=new C,Os=new C;class R extends Ut{constructor(e=new $t,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(qr.fromBufferAttribute(d,e),a?Bs.addScaledVector(qr,h):Bs.addScaledVector(qr.sub(t),h))}t.add(Bs)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),$n.copy(e.ray).recast(e.near),!(Ns.containsPoint($n.origin)===!1&&($n.intersectSphere(Ns,hl)===null||$n.origin.distanceToSquared(hl)>(e.far-e.near)**2))&&(dl.copy(r).invert(),$n.copy(e.ray).applyMatrix4(dl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=x;y<T;y+=3){const E=o.getX(y),P=o.getX(y+1),D=o.getX(y+2);i=Gs(this,p,e,n,c,h,d,E,P,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);i=Gs(this,a,e,n,c,h,d,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=x;y<T;y+=3){const E=y,P=y+1,D=y+2;i=Gs(this,p,e,n,c,h,d,E,P,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,y=m+2;i=Gs(this,a,e,n,c,h,d,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function jh(s,e,t,n,i,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Gn,o),l===null)return null;Os.copy(o),Os.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Os);return c<t.near||c>t.far?null:{distance:c,point:Os.clone(),object:s}}function Gs(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,ks),s.getVertexPosition(l,zs),s.getVertexPosition(c,Fs);const h=jh(s,e,t,n,ks,zs,Fs,ul);if(h){const d=new C;on.getBarycoord(ul,ks,zs,Fs,d),i&&(h.uv=on.getInterpolatedAttribute(i,o,l,c,d,new Ne)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,l,c,d,new Ne)),a&&(h.normal=on.getInterpolatedAttribute(a,o,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};on.getNormal(ks,zs,Fs,u.normal),h.face=u,h.barycoord=d}return h}class ye extends $t{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(_,m,p,v,x,y,T,E,P,D,M){const w=y/P,L=T/D,O=y/2,F=T/2,Y=E/2,Z=P+1,$=D+1;let ae=0,G=0;const le=new C;for(let k=0;k<$;k++){const Q=k*L-F;for(let we=0;we<Z;we++){const Ue=we*w-O;le[_]=Ue*v,le[m]=Q*x,le[p]=Y,c.push(le.x,le.y,le.z),le[_]=0,le[m]=0,le[p]=E>0?1:-1,h.push(le.x,le.y,le.z),d.push(we/P),d.push(1-k/D),ae+=1}}for(let k=0;k<D;k++)for(let Q=0;Q<P;Q++){const we=u+Q+Z*k,Ue=u+Q+Z*(k+1),X=u+(Q+1)+Z*(k+1),j=u+(Q+1)+Z*k;l.push(we,Ue,j),l.push(Ue,X,j),G+=6}o.addGroup(f,G,M),f+=G,u+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ye(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(s){const e={};for(let t=0;t<s.length;t++){const n=Vi(s[t]);for(const i in n)e[i]=n[i]}return e}function Zh(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ec(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Jh={clone:Vi,merge:Xt};var Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=Zh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Tc extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new C,fl=new Ne,pl=new Ne;class Qt extends Tc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,fl,pl),t.subVectors(pl,fl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mi=-90,Si=1;class tu extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Qt(Mi,Si,e,t);i.layers=this.layers,this.add(i);const r=new Qt(Mi,Si,e,t);r.layers=this.layers,this.add(r);const a=new Qt(Mi,Si,e,t);a.layers=this.layers,this.add(a);const o=new Qt(Mi,Si,e,t);o.layers=this.layers,this.add(o);const l=new Qt(Mi,Si,e,t);l.layers=this.layers,this.add(l);const c=new Qt(Mi,Si,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ac extends Gt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fi,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nu extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ac(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ye(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Bn});r.uniforms.tEquirect.value=t;const a=new R(i,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=_n),new tu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class ct extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iu={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ao{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Ao(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cc extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class su{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=so,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new C;class ur{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ur(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rc extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ei;const es=new C,Ti=new C,Ai=new C,Ci=new Ne,ts=new Ne,Pc=new xt,Hs=new C,ns=new C,Vs=new C,ml=new Ne,Kr=new Ne,gl=new Ne;class ru extends Ut{constructor(e=new Rc){if(super(),this.isSprite=!0,this.type="Sprite",Ei===void 0){Ei=new $t;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new su(t,5);Ei.setIndex([0,1,2,0,2,3]),Ei.setAttribute("position",new ur(n,3,0,!1)),Ei.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=Ei,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ti.setFromMatrixScale(this.matrixWorld),Pc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ai.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ti.multiplyScalar(-Ai.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Ws(Hs.set(-.5,-.5,0),Ai,a,Ti,i,r),Ws(ns.set(.5,-.5,0),Ai,a,Ti,i,r),Ws(Vs.set(.5,.5,0),Ai,a,Ti,i,r),ml.set(0,0),Kr.set(1,0),gl.set(1,1);let o=e.ray.intersectTriangle(Hs,ns,Vs,!1,es);if(o===null&&(Ws(ns.set(-.5,.5,0),Ai,a,Ti,i,r),Kr.set(0,1),o=e.ray.intersectTriangle(Hs,Vs,ns,!1,es),o===null))return;const l=e.ray.origin.distanceTo(es);l<e.near||l>e.far||t.push({distance:l,point:es.clone(),uv:on.getInterpolation(es,Hs,ns,Vs,ml,Kr,gl,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ws(s,e,t,n,i,r){Ci.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ts.x=r*Ci.x-i*Ci.y,ts.y=i*Ci.x+r*Ci.y):ts.copy(Ci),s.copy(e),s.x+=ts.x,s.y+=ts.y,s.applyMatrix4(Pc)}class au extends Gt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=en,h=en,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jr=new C,ou=new C,lu=new Ge;class ei{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=jr.subVectors(n,t).cross(ou.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(jr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lu.getNormalMatrix(e),i=this.coplanarPoint(jr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new To,Xs=new C;class Co{constructor(e=new ei,t=new ei,n=new ei,i=new ei,r=new ei,a=new ei){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],v=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-r,u-c,m-f,y-p).normalize(),n[1].setComponents(l+r,u+c,m+f,y+p).normalize(),n[2].setComponents(l+a,u+h,m+g,y+v).normalize(),n[3].setComponents(l-a,u-h,m-g,y-v).normalize(),n[4].setComponents(l-o,u-d,m-_,y-x).normalize(),t===Cn)n[5].setComponents(l+o,u+d,m+_,y+x).normalize();else if(t===dr)n[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Xs.x=i.normal.x>0?e.max.x:e.min.x,Xs.y=i.normal.y>0?e.max.y:e.min.y,Xs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vn extends Gt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dc extends Gt{constructor(e,t,n,i,r,a,o,l,c,h=Ui){if(h!==Ui&&h!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=oi),n===void 0&&h===Gi&&(n=Oi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ro extends $t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new C,h=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class et extends $t{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function v(){const y=new C,T=new C;let E=0;const P=(t-e)/n;for(let D=0;D<=r;D++){const M=[],w=D/r,L=w*(t-e)+e;for(let O=0;O<=i;O++){const F=O/i,Y=F*l+o,Z=Math.sin(Y),$=Math.cos(Y);T.x=L*Z,T.y=-w*n+m,T.z=L*$,d.push(T.x,T.y,T.z),y.set(Z,P,$).normalize(),u.push(y.x,y.y,y.z),f.push(F,1-w),M.push(g++)}_.push(M)}for(let D=0;D<i;D++)for(let M=0;M<r;M++){const w=_[M][D],L=_[M+1][D],O=_[M+1][D+1],F=_[M][D+1];(e>0||M!==0)&&(h.push(w,L,F),E+=3),(t>0||M!==r-1)&&(h.push(L,O,F),E+=3)}c.addGroup(p,E,0),p+=E}function x(y){const T=g,E=new Ne,P=new C;let D=0;const M=y===!0?e:t,w=y===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),g++;const L=g;for(let O=0;O<=i;O++){const Y=O/i*l+o,Z=Math.cos(Y),$=Math.sin(Y);P.x=M*$,P.y=m*w,P.z=M*Z,d.push(P.x,P.y,P.z),u.push(0,w,0),E.x=Z*.5+.5,E.y=$*.5*w+.5,f.push(E.x,E.y),g++}for(let O=0;O<i;O++){const F=T+O,Y=L+O;y===!0?h.push(Y,Y+1,F):h.push(Y+1,Y,F),D+=3}c.addGroup(p,D,y===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xe extends et{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Xe(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ws extends $t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new C,y=new C,T=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],x),f(t[E+1],y),f(t[E+2],T),l(x,y,T,v)}function l(v,x,y,T){const E=T+1,P=[];for(let D=0;D<=E;D++){P[D]=[];const M=v.clone().lerp(y,D/E),w=x.clone().lerp(y,D/E),L=E-D;for(let O=0;O<=L;O++)O===0&&D===E?P[D][O]=M:P[D][O]=M.clone().lerp(w,O/L)}for(let D=0;D<E;D++)for(let M=0;M<2*(E-D)-1;M++){const w=Math.floor(M/2);M%2===0?(u(P[D][w+1]),u(P[D+1][w]),u(P[D][w])):(u(P[D][w+1]),u(P[D+1][w+1]),u(P[D+1][w]))}}function c(v){const x=new C;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const v=new C;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const y=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(y,1-T)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const x=a[v+0],y=a[v+2],T=a[v+4],E=Math.max(x,y,T),P=Math.min(x,y,T);E>.9&&P<.1&&(x<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,x){const y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){const v=new C,x=new C,y=new C,T=new C,E=new Ne,P=new Ne,D=new Ne;for(let M=0,w=0;M<r.length;M+=9,w+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),E.set(a[w+0],a[w+1]),P.set(a[w+2],a[w+3]),D.set(a[w+4],a[w+5]),T.copy(v).add(x).add(y).divideScalar(3);const L=m(T);_(E,w+0,v,L),_(P,w+2,x,L),_(D,w+4,y,L)}}function _(v,x,y,T){T<0&&v.x===1&&(a[x]=v.x-1),y.x===0&&y.z===0&&(a[x]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.vertices,e.indices,e.radius,e.details)}}class Lt extends ws{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lt(e.radius,e.detail)}}class fr extends ws{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fr(e.radius,e.detail)}}class ft extends ws{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ft(e.radius,e.detail)}}class bs extends $t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*u-a;for(let x=0;x<c;x++){const y=x*d-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const x=v+c*p,y=v+c*(p+1),T=v+1+c*(p+1),E=v+1+c*p;f.push(x,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.width,e.height,e.widthSegments,e.heightSegments)}}class pr extends $t{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new C,g=new Ne;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,y=v+n+1,T=v+n+2,E=v+1;o.push(x,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vt extends $t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new C,u=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const E=T/t;d.x=-e*Math.cos(i+E*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(i+E*r)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(E+y,1-x),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const x=h[p][v+1],y=h[p][v],T=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(x,y,E),(p!==n-1||l<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pt extends $t{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new C,d=new C,u=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;a.push(_,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class B extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ro extends B{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class cu extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class du extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lc extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ic extends Lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Zr=new xt,_l=new C,yl=new C;class hu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_l.setFromMatrixPosition(e.matrixWorld),t.position.copy(_l),yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yl),t.updateMatrixWorld(),Zr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Uc extends Tc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uu extends hu{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ao extends Lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fu extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function vl(s,e,t,n){const i=pu(n);switch(t){case dc:return s*e;case uc:return s*e;case fc:return s*e*2;case pc:return s*e/i.components*i.byteLength;case wo:return s*e/i.components*i.byteLength;case mc:return s*e*2/i.components*i.byteLength;case bo:return s*e*2/i.components*i.byteLength;case hc:return s*e*3/i.components*i.byteLength;case ln:return s*e*4/i.components*i.byteLength;case Mo:return s*e*4/i.components*i.byteLength;case er:case tr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ia:case Na:return Math.max(s,16)*Math.max(e,8)/4;case La:case Ua:return Math.max(s,8)*Math.max(e,8)/2;case ka:case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case sr:case Qa:case eo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gc:case to:return Math.ceil(s/4)*Math.ceil(e/4)*8;case no:case io:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pu(s){switch(s){case Dn:case oc:return{byteLength:1,components:1};case _s:case lc:case vs:return{byteLength:2,components:1};case vo:case xo:return{byteLength:2,components:4};case oi:case yo:case An:return{byteLength:4,components:1};case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nc(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function mu(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ru=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ou=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ju=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_p=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ep=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Np=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$p=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:gu,alphahash_pars_fragment:_u,alphamap_fragment:yu,alphamap_pars_fragment:vu,alphatest_fragment:xu,alphatest_pars_fragment:wu,aomap_fragment:bu,aomap_pars_fragment:Mu,batching_pars_vertex:Su,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:Cu,iridescence_fragment:Ru,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:ku,color_pars_vertex:zu,color_vertex:Fu,common:Bu,cube_uv_reflection_fragment:Ou,defaultnormal_vertex:Gu,displacementmap_pars_vertex:Hu,displacementmap_vertex:Vu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:Yu,colorspace_pars_fragment:qu,envmap_fragment:$u,envmap_common_pars_fragment:Ku,envmap_pars_fragment:ju,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:cf,envmap_vertex:Ju,fog_vertex:Qu,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:df,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:_f,lights_fragment_end:yf,logdepthbuf_fragment:vf,logdepthbuf_pars_fragment:xf,logdepthbuf_pars_vertex:wf,logdepthbuf_vertex:bf,map_fragment:Mf,map_pars_fragment:Sf,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Rf,morphcolor_vertex:Pf,morphnormal_vertex:Df,morphtarget_pars_vertex:Lf,morphtarget_vertex:If,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:kf,normal_pars_vertex:zf,normal_vertex:Ff,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Vf,opaque_fragment:Wf,packing:Xf,premultiplied_alpha_fragment:Yf,project_vertex:qf,dithering_fragment:$f,dithering_pars_fragment:Kf,roughnessmap_fragment:jf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:Qf,shadowmap_vertex:ep,shadowmask_pars_fragment:tp,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:dp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:_p,backgroundCube_vert:yp,backgroundCube_frag:vp,cube_vert:xp,cube_frag:wp,depth_vert:bp,depth_frag:Mp,distanceRGBA_vert:Sp,distanceRGBA_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:Cp,linedashed_frag:Rp,meshbasic_vert:Pp,meshbasic_frag:Dp,meshlambert_vert:Lp,meshlambert_frag:Ip,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:kp,meshnormal_frag:zp,meshphong_vert:Fp,meshphong_frag:Bp,meshphysical_vert:Op,meshphysical_frag:Gp,meshtoon_vert:Hp,meshtoon_frag:Vp,points_vert:Wp,points_frag:Xp,shadow_vert:Yp,shadow_frag:qp,sprite_vert:$p,sprite_frag:Kp},ue={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},gn={basic:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Xt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Xt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Xt([ue.points,ue.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Xt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Xt([ue.common,ue.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Xt([ue.sprite,ue.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Xt([ue.common,ue.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Xt([ue.lights,ue.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};gn.physical={uniforms:Xt([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Ys={r:0,b:0,g:0},jn=new yn,jp=new xt;function Zp(s,e,t,n,i,r,a){const o=new Ke(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1;const T=g(x);T===null?p(o,l):T&&T.isColor&&(p(T,1),y=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,y){const T=g(y);T&&(T.isCubeTexture||T.mapping===wr)?(h===void 0&&(h=new R(new ye(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Vi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),jn.copy(y.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jp.makeRotationFromEuler(jn)),h.material.toneMapped=rt.getTransfer(T.colorSpace)!==ut,(d!==T||u!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new R(new bs(2,2),new Hn({name:"BackgroundMaterial",uniforms:Vi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=rt.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=T,u=T.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Ys,Ec(s)),n.buffers.color.setClear(Ys.r,Ys.g,Ys.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m,dispose:v}}function Jp(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(w,L,O,F,Y){let Z=!1;const $=d(F,O,L);r!==$&&(r=$,c(r.object)),Z=f(w,F,O,Y),Z&&g(w,F,O,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(w,L,O,F),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function d(w,L,O){const F=O.wireframe===!0;let Y=n[w.id];Y===void 0&&(Y={},n[w.id]=Y);let Z=Y[L.id];Z===void 0&&(Z={},Y[L.id]=Z);let $=Z[F];return $===void 0&&($=u(l()),Z[F]=$),$}function u(w){const L=[],O=[],F=[];for(let Y=0;Y<t;Y++)L[Y]=0,O[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:F,object:w,attributes:{},index:null}}function f(w,L,O,F){const Y=r.attributes,Z=L.attributes;let $=0;const ae=O.getAttributes();for(const G in ae)if(ae[G].location>=0){const k=Y[G];let Q=Z[G];if(Q===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),k===void 0||k.attribute!==Q||Q&&k.data!==Q.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function g(w,L,O,F){const Y={},Z=L.attributes;let $=0;const ae=O.getAttributes();for(const G in ae)if(ae[G].location>=0){let k=Z[G];k===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));const Q={};Q.attribute=k,k&&k.data&&(Q.data=k.data),Y[G]=Q,$++}r.attributes=Y,r.attributesNum=$,r.index=F}function _(){const w=r.newAttributes;for(let L=0,O=w.length;L<O;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){const O=r.newAttributes,F=r.enabledAttributes,Y=r.attributeDivisors;O[w]=1,F[w]===0&&(s.enableVertexAttribArray(w),F[w]=1),Y[w]!==L&&(s.vertexAttribDivisor(w,L),Y[w]=L)}function v(){const w=r.newAttributes,L=r.enabledAttributes;for(let O=0,F=L.length;O<F;O++)L[O]!==w[O]&&(s.disableVertexAttribArray(O),L[O]=0)}function x(w,L,O,F,Y,Z,$){$===!0?s.vertexAttribIPointer(w,L,O,Y,Z):s.vertexAttribPointer(w,L,O,F,Y,Z)}function y(w,L,O,F){_();const Y=F.attributes,Z=O.getAttributes(),$=L.defaultAttributeValues;for(const ae in Z){const G=Z[ae];if(G.location>=0){let le=Y[ae];if(le===void 0&&(ae==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),ae==="instanceColor"&&w.instanceColor&&(le=w.instanceColor)),le!==void 0){const k=le.normalized,Q=le.itemSize,we=e.get(le);if(we===void 0)continue;const Ue=we.buffer,X=we.type,j=we.bytesPerElement,de=X===s.INT||X===s.UNSIGNED_INT||le.gpuType===yo;if(le.isInterleavedBufferAttribute){const ie=le.data,he=ie.stride,De=le.offset;if(ie.isInstancedInterleavedBuffer){for(let ge=0;ge<G.locationSize;ge++)p(G.location+ge,ie.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ge=0;ge<G.locationSize;ge++)m(G.location+ge);s.bindBuffer(s.ARRAY_BUFFER,Ue);for(let ge=0;ge<G.locationSize;ge++)x(G.location+ge,Q/G.locationSize,X,k,he*j,(De+Q/G.locationSize*ge)*j,de)}else{if(le.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)p(G.location+ie,le.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ie=0;ie<G.locationSize;ie++)m(G.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Ue);for(let ie=0;ie<G.locationSize;ie++)x(G.location+ie,Q/G.locationSize,X,k,Q*j,Q/G.locationSize*ie*j,de)}}else if($!==void 0){const k=$[ae];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(G.location,k);break;case 3:s.vertexAttrib3fv(G.location,k);break;case 4:s.vertexAttrib4fv(G.location,k);break;default:s.vertexAttrib1fv(G.location,k)}}}}v()}function T(){D();for(const w in n){const L=n[w];for(const O in L){const F=L[O];for(const Y in F)h(F[Y].object),delete F[Y];delete L[O]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const O in L){const F=L[O];for(const Y in F)h(F[Y].object),delete F[Y];delete L[O]}delete n[w.id]}function P(w){for(const L in n){const O=n[L];if(O[w.id]===void 0)continue;const F=O[w.id];for(const Y in F)h(F[Y].object),delete F[Y];delete O[w.id]}}function D(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Qp(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function em(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==ln&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const D=P===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Dn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==An&&!D)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function tm(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ei,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,x=v*4;let y=p.clippingState||null;l.value=y,y=h(g,u,x,f);for(let T=0;T!==x;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)a.copy(d[x]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function nm(s){let e=new WeakMap;function t(a,o){return o===Ca?a.mapping=Fi:o===Ra&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ca||o===Ra)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new nu(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Di=4,xl=[.125,.215,.35,.446,.526,.582],ii=20,Jr=new Uc,wl=new Ke;let Qr=null,ea=0,ta=0,na=!1;const ti=(1+Math.sqrt(5))/2,Ri=1/ti,bl=[new C(-ti,Ri,0),new C(ti,Ri,0),new C(-Ri,0,ti),new C(Ri,0,ti),new C(0,ti,-Ri),new C(0,ti,Ri),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],im=new C;class Ml{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=im}=r;Qr=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qr,ea,ta),this._renderer.xr.enabled=na,e.scissorTest=!1,qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fi||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qr=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:vs,format:ln,colorSpace:Hi,depthBuffer:!1},i=Sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sm(r)),this._blurMaterial=rm(r,e,t)}return i}_compileMaterial(e){const t=new R(this._lodPlanes[0],e);this._renderer.compile(t,Jr)}_sceneToCubeUV(e,t,n,i,r){const l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(wl),d.toneMapping=On,d.autoClear=!1;const g=new It({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),_=new R(new ye,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(wl),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));const y=this._cubeSize;qs(i,x*y,v>2?y:0,y,y),d.setRenderTarget(i),m&&d.render(_,l),d.render(e,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Fi||e.mapping===Bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new R(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Jr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bl[(i-r-1)%bl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new R(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ii-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ii;m>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ii}`);const p=[];let v=0;for(let P=0;P<ii;++P){const D=P/_,M=Math.exp(-D*D/2);p.push(M),P===0?v+=M:P<m&&(v+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const y=this._sizeLods[i],T=3*y*(i>x-Di?i-x+Di:0),E=4*(this._cubeSize-y);qs(t,T,E,3*y,2*y),l.setRenderTarget(t),l.render(d,Jr)}}function sm(s){const e=[],t=[],n=[];let i=s;const r=s-Di+1+xl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Di?l=xl[a-s+Di-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){const P=E%3*2/3-1,D=E>2?0:-1,M=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];v.set(M,_*g*E),x.set(u,m*g*E);const w=[E,E,E,E,E,E];y.set(w,p*g*E)}const T=new $t;T.setAttribute("position",new mn(v,_)),T.setAttribute("uv",new mn(x,m)),T.setAttribute("faceIndex",new mn(y,p)),e.push(T),i>Di&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sl(s,e,t){const n=new li(s,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function rm(s,e,t){const n=new Float32Array(ii),i=new C(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function El(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Tl(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Po(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function am(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ca||l===Ra,h=l===Fi||l===Bi;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ml(s)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ml(s)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function om(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Qn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function lm(s,e,t,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){const T=v[x+0],E=v[x+1],P=v[x+2];u.push(T,E,E,P,P,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const T=x+0,E=x+1,P=x+2;u.push(T,E,E,P,P,T)}}else return;const m=new(vc(u)?Sc:Mc)(u,1);m.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function cm(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function dm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hm(s,e,t){const n=new WeakMap,i=new St;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=o.attributes.position.count*x,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*T*4*d),P=new xc(E,y,T,d);P.type=An,P.needsUpdate=!0;const D=x*4;for(let w=0;w<d;w++){const L=m[w],O=p[w],F=v[w],Y=y*T*4*w;for(let Z=0;Z<L.count;Z++){const $=Z*D;f===!0&&(i.fromBufferAttribute(L,Z),E[Y+$+0]=i.x,E[Y+$+1]=i.y,E[Y+$+2]=i.z,E[Y+$+3]=0),g===!0&&(i.fromBufferAttribute(O,Z),E[Y+$+4]=i.x,E[Y+$+5]=i.y,E[Y+$+6]=i.z,E[Y+$+7]=0),_===!0&&(i.fromBufferAttribute(F,Z),E[Y+$+8]=i.x,E[Y+$+9]=i.y,E[Y+$+10]=i.z,E[Y+$+11]=F.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new Ne(y,T)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function um(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const kc=new Gt,Al=new Dc(1,1),zc=new xc,Fc=new Fh,Bc=new Ac,Cl=[],Rl=[],Pl=new Float32Array(16),Dl=new Float32Array(9),Ll=new Float32Array(4);function $i(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Cl[i];if(r===void 0&&(r=new Float32Array(i),Cl[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function br(s,e){let t=Rl[e];t===void 0&&(t=new Int32Array(e),Rl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function fm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function pm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function mm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function gm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function _m(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;Ll.set(n),s.uniformMatrix2fv(this.addr,!1,Ll),Pt(t,n)}}function ym(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;Dl.set(n),s.uniformMatrix3fv(this.addr,!1,Dl),Pt(t,n)}}function vm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;Pl.set(n),s.uniformMatrix4fv(this.addr,!1,Pl),Pt(t,n)}}function xm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function wm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function bm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function Mm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function Sm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function Tm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function Am(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function Cm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Al.compareFunction=yc,r=Al):r=kc,t.setTexture2D(e||r,i)}function Rm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fc,i)}function Pm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bc,i)}function Dm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zc,i)}function Lm(s){switch(s){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return ym;case 35676:return vm;case 5124:case 35670:return xm;case 35667:case 35671:return wm;case 35668:case 35672:return bm;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Im(s,e){s.uniform1fv(this.addr,e)}function Um(s,e){const t=$i(e,this.size,2);s.uniform2fv(this.addr,t)}function Nm(s,e){const t=$i(e,this.size,3);s.uniform3fv(this.addr,t)}function km(s,e){const t=$i(e,this.size,4);s.uniform4fv(this.addr,t)}function zm(s,e){const t=$i(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Fm(s,e){const t=$i(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Bm(s,e){const t=$i(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Om(s,e){s.uniform1iv(this.addr,e)}function Gm(s,e){s.uniform2iv(this.addr,e)}function Hm(s,e){s.uniform3iv(this.addr,e)}function Vm(s,e){s.uniform4iv(this.addr,e)}function Wm(s,e){s.uniform1uiv(this.addr,e)}function Xm(s,e){s.uniform2uiv(this.addr,e)}function Ym(s,e){s.uniform3uiv(this.addr,e)}function qm(s,e){s.uniform4uiv(this.addr,e)}function $m(s,e,t){const n=this.cache,i=e.length,r=br(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||kc,r[a])}function Km(s,e,t){const n=this.cache,i=e.length,r=br(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Fc,r[a])}function jm(s,e,t){const n=this.cache,i=e.length,r=br(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Bc,r[a])}function Zm(s,e,t){const n=this.cache,i=e.length,r=br(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||zc,r[a])}function Jm(s){switch(s){case 5126:return Im;case 35664:return Um;case 35665:return Nm;case 35666:return km;case 35674:return zm;case 35675:return Fm;case 35676:return Bm;case 5124:case 35670:return Om;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return Ym;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Zm}}class Qm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lm(t.type)}}class e0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jm(t.type)}}class t0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function Il(s,e){s.seq.push(e),s.map[e.id]=e}function n0(s,e,t){const n=s.name,i=n.length;for(ia.lastIndex=0;;){const r=ia.exec(n),a=ia.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Il(t,c===void 0?new Qm(o,s,e):new e0(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new t0(o),Il(t,d)),t=d}}}class rr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);n0(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Ul(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const i0=37297;let s0=0;function r0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Nl=new Ge;function a0(s){rt._getMatrix(Nl,rt.workingColorSpace,s);const e=`mat3( ${Nl.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case cr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function kl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+r0(s.getShaderSource(e),a)}else return i}function o0(s,e){const t=a0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l0(s,e){let t;switch(e){case jd:t="Linear";break;case Zd:t="Reinhard";break;case Jd:t="Cineon";break;case _o:t="ACESFilmic";break;case eh:t="AgX";break;case th:t="Neutral";break;case Qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $s=new C;function c0(){rt.getLuminanceCoefficients($s);const s=$s.x.toFixed(4),e=$s.y.toFixed(4),t=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function h0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u0(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ls(s){return s!==""}function zl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(s){return s.replace(f0,m0)}const p0=new Map;function m0(s,e){let t=We[e];if(t===void 0){const n=p0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oo(t)}const g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(s){return s.replace(g0,_0)}function _0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ol(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function y0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===sc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function v0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fi:case Bi:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Bi:e="ENVMAP_MODE_REFRACTION";break}return e}function w0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rc:e="ENVMAP_BLENDING_MULTIPLY";break;case $d:e="ENVMAP_BLENDING_MIX";break;case Kd:e="ENVMAP_BLENDING_ADD";break}return e}function b0(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M0(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=y0(t),c=v0(t),h=x0(t),d=w0(t),u=b0(t),f=d0(t),g=h0(r),_=i.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ls).join(`
`),p.length>0&&(p+=`
`)):(m=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),p=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?We.tonemapping_pars_fragment:"",t.toneMapping!==On?l0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,o0("linearToOutputTexel",t.outputColorSpace),c0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ls).join(`
`)),a=oo(a),a=zl(a,t),a=Fl(a,t),o=oo(o),o=zl(o,t),o=Fl(o,t),a=Bl(a),o=Bl(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+a,y=v+p+o,T=Ul(i,i.VERTEX_SHADER,x),E=Ul(i,i.FRAGMENT_SHADER,y);i.attachShader(_,T),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(L){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(T).trim(),Y=i.getShaderInfoLog(E).trim();let Z=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,E);else{const ae=kl(i,T,"vertex"),G=kl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+ae+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||Y==="")&&($=!1);$&&(L.diagnostics={runnable:Z,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(T),i.deleteShader(E),D=new rr(i,_),M=u0(i,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,i0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let S0=0;class E0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new T0(e),t.set(e,n)),n}}class T0{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}}function A0(s,e,t,n,i,r,a){const o=new wc,l=new E0,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,L,O,F){const Y=O.fog,Z=F.geometry,$=M.isMeshStandardMaterial?O.environment:null,ae=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),G=ae&&ae.mapping===wr?ae.image.height:null,le=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const k=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Q=k!==void 0?k.length:0;let we=0;Z.morphAttributes.position!==void 0&&(we=1),Z.morphAttributes.normal!==void 0&&(we=2),Z.morphAttributes.color!==void 0&&(we=3);let Ue,X,j,de;if(le){const dt=gn[le];Ue=dt.vertexShader,X=dt.fragmentShader}else Ue=M.vertexShader,X=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),de=l.getFragmentShaderID(M);const ie=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),De=F.isInstancedMesh===!0,ge=F.isBatchedMesh===!0,Qe=!!M.map,je=!!M.matcap,Be=!!ae,I=!!M.aoMap,Et=!!M.lightMap,Ye=!!M.bumpMap,qe=!!M.normalMap,Ae=!!M.displacementMap,gt=!!M.emissiveMap,Re=!!M.metalnessMap,A=!!M.roughnessMap,b=M.anisotropy>0,H=M.clearcoat>0,te=M.dispersion>0,se=M.iridescence>0,ee=M.sheen>0,Ce=M.transmission>0,_e=b&&!!M.anisotropyMap,Me=H&&!!M.clearcoatMap,nt=H&&!!M.clearcoatNormalMap,ce=H&&!!M.clearcoatRoughnessMap,Se=se&&!!M.iridescenceMap,Ie=se&&!!M.iridescenceThicknessMap,ke=ee&&!!M.sheenColorMap,Ee=ee&&!!M.sheenRoughnessMap,tt=!!M.specularMap,He=!!M.specularColorMap,mt=!!M.specularIntensityMap,U=Ce&&!!M.transmissionMap,pe=Ce&&!!M.thicknessMap,K=!!M.gradientMap,ne=!!M.alphaMap,xe=M.alphaTest>0,ve=!!M.alphaHash,Oe=!!M.extensions;let wt=On;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(wt=s.toneMapping);const kt={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:Ue,fragmentShader:X,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:de,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ge,batchingColor:ge&&F._colorsTexture!==null,instancing:De,instancingColor:De&&F.instanceColor!==null,instancingMorph:De&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Hi,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:je,envMap:Be,envMapMode:Be&&ae.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Et,bumpMap:Ye,normalMap:qe,displacementMap:u&&Ae,emissiveMap:gt,normalMapObjectSpace:qe&&M.normalMapType===rh,normalMapTangentSpace:qe&&M.normalMapType===_c,metalnessMap:Re,roughnessMap:A,anisotropy:b,anisotropyMap:_e,clearcoat:H,clearcoatMap:Me,clearcoatNormalMap:nt,clearcoatRoughnessMap:ce,dispersion:te,iridescence:se,iridescenceMap:Se,iridescenceThicknessMap:Ie,sheen:ee,sheenColorMap:ke,sheenRoughnessMap:Ee,specularMap:tt,specularColorMap:He,specularIntensityMap:mt,transmission:Ce,transmissionMap:U,thicknessMap:pe,gradientMap:K,opaque:M.transparent===!1&&M.blending===Ii&&M.alphaToCoverage===!1,alphaMap:ne,alphaTest:xe,alphaHash:ve,combine:M.combine,mapUv:Qe&&_(M.map.channel),aoMapUv:I&&_(M.aoMap.channel),lightMapUv:Et&&_(M.lightMap.channel),bumpMapUv:Ye&&_(M.bumpMap.channel),normalMapUv:qe&&_(M.normalMap.channel),displacementMapUv:Ae&&_(M.displacementMap.channel),emissiveMapUv:gt&&_(M.emissiveMap.channel),metalnessMapUv:Re&&_(M.metalnessMap.channel),roughnessMapUv:A&&_(M.roughnessMap.channel),anisotropyMapUv:_e&&_(M.anisotropyMap.channel),clearcoatMapUv:Me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(M.sheenRoughnessMap.channel),specularMapUv:tt&&_(M.specularMap.channel),specularColorMapUv:He&&_(M.specularColorMap.channel),specularIntensityMapUv:mt&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:pe&&_(M.thicknessMap.channel),alphaMapUv:ne&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(qe||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(Qe||ne),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:he,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:we,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:wt,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:gt&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Bt,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function p(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(w,M),x(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function v(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const w=g[M.type];let L;if(w){const O=gn[w];L=Jh.clone(O.uniforms)}else L=M.uniforms;return L}function T(M,w){let L;for(let O=0,F=h.length;O<F;O++){const Y=h[O];if(Y.cacheKey===w){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new M0(s,w,M,r),h.push(L)),L}function E(M){if(--M.usedTimes===0){const w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:D}}function C0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function R0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Hl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,f,g,_,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function o(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||R0),n.length>1&&n.sort(u||Gl),i.length>1&&i.sort(u||Gl)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function P0(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Hl,s.set(n,[a])):i>=r.length?(a=new Hl,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function D0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ke};break;case"SpotLight":t={position:new C,direction:new C,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function L0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let I0=0;function U0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function N0(s){const e=new D0,t=L0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,r=new xt,a=new xt;function o(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,x=0,y=0,T=0,E=0,P=0;c.sort(U0);for(let M=0,w=c.length;M<w;M++){const L=c[M],O=L.color,F=L.intensity,Y=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*F,d+=O.g*F,u+=O.b*F;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],F);P++}else if(L.isDirectionalLight){const $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ae=L.shadow,G=t.get(L);G.shadowIntensity=ae.intensity,G.shadowBias=ae.bias,G.shadowNormalBias=ae.normalBias,G.shadowRadius=ae.radius,G.shadowMapSize=ae.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=$,f++}else if(L.isSpotLight){const $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(O).multiplyScalar(F),$.distance=Y,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;const ae=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,ae.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=ae.matrix,L.castShadow){const G=t.get(L);G.shadowIntensity=ae.intensity,G.shadowBias=ae.bias,G.shadowNormalBias=ae.normalBias,G.shadowRadius=ae.radius,G.shadowMapSize=ae.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Z,y++}_++}else if(L.isRectAreaLight){const $=e.get(L);$.color.copy(O).multiplyScalar(F),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=$,m++}else if(L.isPointLight){const $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const ae=L.shadow,G=t.get(L);G.shadowIntensity=ae.intensity,G.shadowBias=ae.bias,G.shadowNormalBias=ae.normalBias,G.shadowRadius=ae.radius,G.shadowMapSize=ae.mapSize,G.shadowCameraNear=ae.camera.near,G.shadowCameraFar=ae.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=$,g++}else if(L.isHemisphereLight){const $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(F),$.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==x||D.numSpotShadows!==y||D.numSpotMaps!==T||D.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=x,D.numSpotShadows=y,D.numSpotMaps=T,D.numLightProbes=P,n.version=I0++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Vl(s){const e=new N0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function k0(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Vl(s),e.set(i,[o])):r>=a.length?(o=new Vl(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function B0(s,e,t){let n=new Co;const i=new Ne,r=new Ne,a=new St,o=new cu({depthPacking:sh}),l=new du,c={},h=t.maxTextureSize,d={[Gn]:Yt,[Yt]:Gn,[Bt]:Bt},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:z0,fragmentShader:F0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new R(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let p=this.type;this.render=function(E,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Bn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=p!==En&&this.type===En,Y=p===En&&this.type!==En;for(let Z=0,$=E.length;Z<$;Z++){const ae=E[Z],G=ae.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const le=G.getFrameExtents();if(i.multiply(le),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/le.x),i.x=r.x*le.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/le.y),i.y=r.y*le.y,G.mapSize.y=r.y)),G.map===null||F===!0||Y===!0){const Q=this.type!==En?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new li(i.x,i.y,Q),G.map.texture.name=ae.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const k=G.getViewportCount();for(let Q=0;Q<k;Q++){const we=G.getViewport(Q);a.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),O.viewport(a),G.updateMatrices(ae,Q),n=G.getFrustum(),y(P,D,G.camera,ae,this.type)}G.isPointLightShadow!==!0&&this.type===En&&v(G,D),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,w,L)};function v(E,P){const D=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(P,null,D,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(P,null,D,f,_,null)}function x(E,P,D,M){let w=null;const L=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)w=L;else if(w=D.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const O=w.uuid,F=P.uuid;let Y=c[O];Y===void 0&&(Y={},c[O]=Y);let Z=Y[F];Z===void 0&&(Z=w.clone(),Y[F]=Z,P.addEventListener("dispose",T)),w=Z}if(w.visible=P.visible,w.wireframe=P.wireframe,M===En?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:d[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const O=s.properties.get(w);O.light=D}return w}function y(E,P,D,M,w){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===En)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);const F=e.update(E),Y=E.material;if(Array.isArray(Y)){const Z=F.groups;for(let $=0,ae=Z.length;$<ae;$++){const G=Z[$],le=Y[G.materialIndex];if(le&&le.visible){const k=x(E,le,M,w);E.onBeforeShadow(s,E,P,D,F,k,G),s.renderBufferDirect(D,null,F,k,E,G),E.onAfterShadow(s,E,P,D,F,k,G)}}}else if(Y.visible){const Z=x(E,Y,M,w);E.onBeforeShadow(s,E,P,D,F,Z,null),s.renderBufferDirect(D,null,F,Z,E,null),E.onAfterShadow(s,E,P,D,F,Z,null)}}const O=E.children;for(let F=0,Y=O.length;F<Y;F++)y(O[F],P,D,M,w)}function T(E){E.target.removeEventListener("dispose",T);for(const D in c){const M=c[D],w=E.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const O0={[wa]:ba,[Ma]:Ta,[Sa]:Aa,[zi]:Ea,[ba]:wa,[Ta]:Ma,[Aa]:Sa,[Ea]:zi};function G0(s,e){function t(){let U=!1;const pe=new St;let K=null;const ne=new St(0,0,0,0);return{setMask:function(xe){K!==xe&&!U&&(s.colorMask(xe,xe,xe,xe),K=xe)},setLocked:function(xe){U=xe},setClear:function(xe,ve,Oe,wt,kt){kt===!0&&(xe*=wt,ve*=wt,Oe*=wt),pe.set(xe,ve,Oe,wt),ne.equals(pe)===!1&&(s.clearColor(xe,ve,Oe,wt),ne.copy(pe))},reset:function(){U=!1,K=null,ne.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,K=null,ne=null,xe=null;return{setReversed:function(ve){if(pe!==ve){const Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const wt=xe;xe=null,this.setClear(wt)}pe=ve},getReversed:function(){return pe},setTest:function(ve){ve?ie(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(ve){K!==ve&&!U&&(s.depthMask(ve),K=ve)},setFunc:function(ve){if(pe&&(ve=O0[ve]),ne!==ve){switch(ve){case wa:s.depthFunc(s.NEVER);break;case ba:s.depthFunc(s.ALWAYS);break;case Ma:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case Sa:s.depthFunc(s.EQUAL);break;case Ea:s.depthFunc(s.GEQUAL);break;case Ta:s.depthFunc(s.GREATER);break;case Aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=ve}},setLocked:function(ve){U=ve},setClear:function(ve){xe!==ve&&(pe&&(ve=1-ve),s.clearDepth(ve),xe=ve)},reset:function(){U=!1,K=null,ne=null,xe=null,pe=!1}}}function i(){let U=!1,pe=null,K=null,ne=null,xe=null,ve=null,Oe=null,wt=null,kt=null;return{setTest:function(dt){U||(dt?ie(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function(dt){pe!==dt&&!U&&(s.stencilMask(dt),pe=dt)},setFunc:function(dt,cn,vn){(K!==dt||ne!==cn||xe!==vn)&&(s.stencilFunc(dt,cn,vn),K=dt,ne=cn,xe=vn)},setOp:function(dt,cn,vn){(ve!==dt||Oe!==cn||wt!==vn)&&(s.stencilOp(dt,cn,vn),ve=dt,Oe=cn,wt=vn)},setLocked:function(dt){U=dt},setClear:function(dt){kt!==dt&&(s.clearStencil(dt),kt=dt)},reset:function(){U=!1,pe=null,K=null,ne=null,xe=null,ve=null,Oe=null,wt=null,kt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,T=null,E=null,P=new Ke(0,0,0),D=0,M=!1,w=null,L=null,O=null,F=null,Y=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ae=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=ae>=1):G.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=ae>=2);let le=null,k={};const Q=s.getParameter(s.SCISSOR_BOX),we=s.getParameter(s.VIEWPORT),Ue=new St().fromArray(Q),X=new St().fromArray(we);function j(U,pe,K,ne){const xe=new Uint8Array(4),ve=s.createTexture();s.bindTexture(U,ve),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<K;Oe++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(pe+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return ve}const de={};de[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(s.DEPTH_TEST),a.setFunc(zi),Ye(!1),qe(Yo),ie(s.CULL_FACE),I(Bn);function ie(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function he(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function De(U,pe){return d[U]!==pe?(s.bindFramebuffer(U,pe),d[U]=pe,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=pe),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function ge(U,pe){let K=f,ne=!1;if(U){K=u.get(pe),K===void 0&&(K=[],u.set(pe,K));const xe=U.textures;if(K.length!==xe.length||K[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Oe=xe.length;ve<Oe;ve++)K[ve]=s.COLOR_ATTACHMENT0+ve;K.length=xe.length,ne=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ne=!0);ne&&s.drawBuffers(K)}function Qe(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const je={[ni]:s.FUNC_ADD,[Dd]:s.FUNC_SUBTRACT,[Ld]:s.FUNC_REVERSE_SUBTRACT};je[Id]=s.MIN,je[Ud]=s.MAX;const Be={[Nd]:s.ZERO,[kd]:s.ONE,[zd]:s.SRC_COLOR,[va]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[Gd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[Fd]:s.ONE_MINUS_SRC_COLOR,[xa]:s.ONE_MINUS_SRC_ALPHA,[Hd]:s.ONE_MINUS_DST_COLOR,[Od]:s.ONE_MINUS_DST_ALPHA,[Wd]:s.CONSTANT_COLOR,[Xd]:s.ONE_MINUS_CONSTANT_COLOR,[Yd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function I(U,pe,K,ne,xe,ve,Oe,wt,kt,dt){if(U===Bn){_===!0&&(he(s.BLEND),_=!1);return}if(_===!1&&(ie(s.BLEND),_=!0),U!==Pd){if(U!==m||dt!==M){if((p!==ni||y!==ni)&&(s.blendEquation(s.FUNC_ADD),p=ni,y=ni),dt)switch(U){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case us:s.blendFunc(s.ONE,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case us:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,x=null,T=null,E=null,P.set(0,0,0),D=0,m=U,M=dt}return}xe=xe||pe,ve=ve||K,Oe=Oe||ne,(pe!==p||xe!==y)&&(s.blendEquationSeparate(je[pe],je[xe]),p=pe,y=xe),(K!==v||ne!==x||ve!==T||Oe!==E)&&(s.blendFuncSeparate(Be[K],Be[ne],Be[ve],Be[Oe]),v=K,x=ne,T=ve,E=Oe),(wt.equals(P)===!1||kt!==D)&&(s.blendColor(wt.r,wt.g,wt.b,kt),P.copy(wt),D=kt),m=U,M=!1}function Et(U,pe){U.side===Bt?he(s.CULL_FACE):ie(s.CULL_FACE);let K=U.side===Yt;pe&&(K=!K),Ye(K),U.blending===Ii&&U.transparent===!1?I(Bn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const ne=U.stencilWrite;o.setTest(ne),ne&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),gt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(U){w!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),w=U)}function qe(U){U!==Cd?(ie(s.CULL_FACE),U!==L&&(U===Yo?s.cullFace(s.BACK):U===Rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),L=U}function Ae(U){U!==O&&($&&s.lineWidth(U),O=U)}function gt(U,pe,K){U?(ie(s.POLYGON_OFFSET_FILL),(F!==pe||Y!==K)&&(s.polygonOffset(pe,K),F=pe,Y=K)):he(s.POLYGON_OFFSET_FILL)}function Re(U){U?ie(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function A(U){U===void 0&&(U=s.TEXTURE0+Z-1),le!==U&&(s.activeTexture(U),le=U)}function b(U,pe,K){K===void 0&&(le===null?K=s.TEXTURE0+Z-1:K=le);let ne=k[K];ne===void 0&&(ne={type:void 0,texture:void 0},k[K]=ne),(ne.type!==U||ne.texture!==pe)&&(le!==K&&(s.activeTexture(K),le=K),s.bindTexture(U,pe||de[U]),ne.type=U,ne.texture=pe)}function H(){const U=k[le];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function te(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){Ue.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Ue.copy(U))}function Ee(U){X.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function tt(U,pe){let K=c.get(pe);K===void 0&&(K=new WeakMap,c.set(pe,K));let ne=K.get(U);ne===void 0&&(ne=s.getUniformBlockIndex(pe,U.name),K.set(U,ne))}function He(U,pe){const ne=c.get(pe).get(U);l.get(pe)!==ne&&(s.uniformBlockBinding(pe,ne,U.__bindingPointIndex),l.set(pe,ne))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},le=null,k={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,T=null,E=null,P=new Ke(0,0,0),D=0,M=!1,w=null,L=null,O=null,F=null,Y=null,Ue.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:he,bindFramebuffer:De,drawBuffers:ge,useProgram:Qe,setBlending:I,setMaterial:Et,setFlipSided:Ye,setCullFace:qe,setLineWidth:Ae,setPolygonOffset:gt,setScissorTest:Re,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:te,compressedTexImage3D:se,texImage2D:Se,texImage3D:Ie,updateUBOMapping:tt,uniformBlockBinding:He,texStorage2D:nt,texStorage3D:ce,texSubImage2D:ee,texSubImage3D:Ce,compressedTexSubImage2D:_e,compressedTexSubImage3D:Me,scissor:ke,viewport:Ee,reset:mt}}function H0(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):hr("canvas")}function _(A,b,H){let te=1;const se=Re(A);if((se.width>H||se.height>H)&&(te=H/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ee=Math.floor(te*se.width),Ce=Math.floor(te*se.height);d===void 0&&(d=g(ee,Ce));const _e=b?g(ee,Ce):d;return _e.width=ee,_e.height=Ce,_e.getContext("2d").drawImage(A,0,0,ee,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Ce+")."),_e}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(A,b,H,te,se=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ee=b;if(b===s.RED&&(H===s.FLOAT&&(ee=s.R32F),H===s.HALF_FLOAT&&(ee=s.R16F),H===s.UNSIGNED_BYTE&&(ee=s.R8)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.R8UI),H===s.UNSIGNED_SHORT&&(ee=s.R16UI),H===s.UNSIGNED_INT&&(ee=s.R32UI),H===s.BYTE&&(ee=s.R8I),H===s.SHORT&&(ee=s.R16I),H===s.INT&&(ee=s.R32I)),b===s.RG&&(H===s.FLOAT&&(ee=s.RG32F),H===s.HALF_FLOAT&&(ee=s.RG16F),H===s.UNSIGNED_BYTE&&(ee=s.RG8)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.RG8UI),H===s.UNSIGNED_SHORT&&(ee=s.RG16UI),H===s.UNSIGNED_INT&&(ee=s.RG32UI),H===s.BYTE&&(ee=s.RG8I),H===s.SHORT&&(ee=s.RG16I),H===s.INT&&(ee=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),H===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),H===s.UNSIGNED_INT&&(ee=s.RGB32UI),H===s.BYTE&&(ee=s.RGB8I),H===s.SHORT&&(ee=s.RGB16I),H===s.INT&&(ee=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),H===s.UNSIGNED_INT&&(ee=s.RGBA32UI),H===s.BYTE&&(ee=s.RGBA8I),H===s.SHORT&&(ee=s.RGBA16I),H===s.INT&&(ee=s.RGBA32I)),b===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),b===s.RGBA){const Ce=se?cr:rt.getTransfer(te);H===s.FLOAT&&(ee=s.RGBA32F),H===s.HALF_FLOAT&&(ee=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ee=Ce===ut?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(A,b){let H;return A?b===null||b===oi||b===Oi?H=s.DEPTH24_STENCIL8:b===An?H=s.DEPTH32F_STENCIL8:b===_s&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===oi||b===Oi?H=s.DEPTH_COMPONENT24:b===An?H=s.DEPTH_COMPONENT32F:b===_s&&(H=s.DEPTH_COMPONENT16),H}function T(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){const b=A.target;b.removeEventListener("dispose",E),D(b),b.isVideoTexture&&h.delete(b)}function P(A){const b=A.target;b.removeEventListener("dispose",P),w(b)}function D(A){const b=n.get(A);if(b.__webglInit===void 0)return;const H=A.source,te=u.get(H);if(te){const se=te[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(A),Object.keys(te).length===0&&u.delete(H)}n.remove(A)}function M(A){const b=n.get(A);s.deleteTexture(b.__webglTexture);const H=A.source,te=u.get(H);delete te[b.__cacheKey],a.memory.textures--}function w(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let se=0;se<b.__webglFramebuffer[te].length;se++)s.deleteFramebuffer(b.__webglFramebuffer[te][se]);else s.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)s.deleteFramebuffer(b.__webglFramebuffer[te]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let te=0,se=H.length;te<se;te++){const ee=n.get(H[te]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(H[te])}n.remove(A)}let L=0;function O(){L=0}function F(){const A=L;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),L+=1,A}function Y(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Z(A,b){const H=n.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const te=A.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,A,b);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function $(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){X(H,A,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function ae(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){X(H,A,b);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function G(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}const le={[Pa]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[Da]:s.MIRRORED_REPEAT},k={[en]:s.NEAREST,[nh]:s.NEAREST_MIPMAP_NEAREST,[Es]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[Cr]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},Q={[ah]:s.NEVER,[uh]:s.ALWAYS,[oh]:s.LESS,[yc]:s.LEQUAL,[lh]:s.EQUAL,[hh]:s.GEQUAL,[ch]:s.GREATER,[dh]:s.NOTEQUAL};function we(A,b){if(b.type===An&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Cr||b.magFilter===Es||b.magFilter===ai||b.minFilter===_n||b.minFilter===Cr||b.minFilter===Es||b.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,le[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,le[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,le[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,k[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,k[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==Es&&b.minFilter!==ai||b.type===An&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));const te=b.source;let se=u.get(te);se===void 0&&(se={},u.set(te,se));const ee=Y(b);if(ee!==A.__cacheKey){se[ee]===void 0&&(se[ee]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[ee].usedTimes++;const Ce=se[A.__cacheKey];Ce!==void 0&&(se[A.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(b)),A.__cacheKey=ee,A.__webglTexture=se[ee].texture}return H}function X(A,b,H){let te=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=s.TEXTURE_3D);const se=Ue(A,b),ee=b.source;t.bindTexture(te,A.__webglTexture,s.TEXTURE0+H);const Ce=n.get(ee);if(ee.version!==Ce.__version||se===!0){t.activeTexture(s.TEXTURE0+H);const _e=rt.getPrimaries(rt.workingColorSpace),Me=b.colorSpace===Tn?null:rt.getPrimaries(b.colorSpace),nt=b.colorSpace===Tn||_e===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ce=_(b.image,!1,i.maxTextureSize);ce=gt(b,ce);const Se=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type);let ke=x(b.internalFormat,Se,Ie,b.colorSpace,b.isVideoTexture);we(te,b);let Ee;const tt=b.mipmaps,He=b.isVideoTexture!==!0,mt=Ce.__version===void 0||se===!0,U=ee.dataReady,pe=T(b,ce);if(b.isDepthTexture)ke=y(b.format===Gi,b.type),mt&&(He?t.texStorage2D(s.TEXTURE_2D,1,ke,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,ke,ce.width,ce.height,0,Se,Ie,null));else if(b.isDataTexture)if(tt.length>0){He&&mt&&t.texStorage2D(s.TEXTURE_2D,pe,ke,tt[0].width,tt[0].height);for(let K=0,ne=tt.length;K<ne;K++)Ee=tt[K],He?U&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Se,Ie,Ee.data):t.texImage2D(s.TEXTURE_2D,K,ke,Ee.width,Ee.height,0,Se,Ie,Ee.data);b.generateMipmaps=!1}else He?(mt&&t.texStorage2D(s.TEXTURE_2D,pe,ke,ce.width,ce.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce.width,ce.height,Se,Ie,ce.data)):t.texImage2D(s.TEXTURE_2D,0,ke,ce.width,ce.height,0,Se,Ie,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){He&&mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,ke,tt[0].width,tt[0].height,ce.depth);for(let K=0,ne=tt.length;K<ne;K++)if(Ee=tt[K],b.format!==ln)if(Se!==null)if(He){if(U)if(b.layerUpdates.size>0){const xe=vl(Ee.width,Ee.height,b.format,b.type);for(const ve of b.layerUpdates){const Oe=Ee.data.subarray(ve*xe/Ee.data.BYTES_PER_ELEMENT,(ve+1)*xe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,ve,Ee.width,Ee.height,1,Se,Oe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,ce.depth,Se,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,ke,Ee.width,Ee.height,ce.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,ce.depth,Se,Ie,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,ke,Ee.width,Ee.height,ce.depth,0,Se,Ie,Ee.data)}else{He&&mt&&t.texStorage2D(s.TEXTURE_2D,pe,ke,tt[0].width,tt[0].height);for(let K=0,ne=tt.length;K<ne;K++)Ee=tt[K],b.format!==ln?Se!==null?He?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,K,ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?U&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Se,Ie,Ee.data):t.texImage2D(s.TEXTURE_2D,K,ke,Ee.width,Ee.height,0,Se,Ie,Ee.data)}else if(b.isDataArrayTexture)if(He){if(mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,ke,ce.width,ce.height,ce.depth),U)if(b.layerUpdates.size>0){const K=vl(ce.width,ce.height,b.format,b.type);for(const ne of b.layerUpdates){const xe=ce.data.subarray(ne*K/ce.data.BYTES_PER_ELEMENT,(ne+1)*K/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,Se,Ie,xe)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,Ie,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,ce.width,ce.height,ce.depth,0,Se,Ie,ce.data);else if(b.isData3DTexture)He?(mt&&t.texStorage3D(s.TEXTURE_3D,pe,ke,ce.width,ce.height,ce.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,Ie,ce.data)):t.texImage3D(s.TEXTURE_3D,0,ke,ce.width,ce.height,ce.depth,0,Se,Ie,ce.data);else if(b.isFramebufferTexture){if(mt)if(He)t.texStorage2D(s.TEXTURE_2D,pe,ke,ce.width,ce.height);else{let K=ce.width,ne=ce.height;for(let xe=0;xe<pe;xe++)t.texImage2D(s.TEXTURE_2D,xe,ke,K,ne,0,Se,Ie,null),K>>=1,ne>>=1}}else if(tt.length>0){if(He&&mt){const K=Re(tt[0]);t.texStorage2D(s.TEXTURE_2D,pe,ke,K.width,K.height)}for(let K=0,ne=tt.length;K<ne;K++)Ee=tt[K],He?U&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Se,Ie,Ee):t.texImage2D(s.TEXTURE_2D,K,ke,Se,Ie,Ee);b.generateMipmaps=!1}else if(He){if(mt){const K=Re(ce);t.texStorage2D(s.TEXTURE_2D,pe,ke,K.width,K.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Ie,ce)}else t.texImage2D(s.TEXTURE_2D,0,ke,Se,Ie,ce);m(b)&&p(te),Ce.__version=ee.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function j(A,b,H){if(b.image.length!==6)return;const te=Ue(A,b),se=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);const ee=n.get(se);if(se.version!==ee.__version||te===!0){t.activeTexture(s.TEXTURE0+H);const Ce=rt.getPrimaries(rt.workingColorSpace),_e=b.colorSpace===Tn?null:rt.getPrimaries(b.colorSpace),Me=b.colorSpace===Tn||Ce===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const nt=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let ne=0;ne<6;ne++)!nt&&!ce?Se[ne]=_(b.image[ne],!0,i.maxCubemapSize):Se[ne]=ce?b.image[ne].image:b.image[ne],Se[ne]=gt(b,Se[ne]);const Ie=Se[0],ke=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),tt=x(b.internalFormat,ke,Ee,b.colorSpace),He=b.isVideoTexture!==!0,mt=ee.__version===void 0||te===!0,U=se.dataReady;let pe=T(b,Ie);we(s.TEXTURE_CUBE_MAP,b);let K;if(nt){He&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,tt,Ie.width,Ie.height);for(let ne=0;ne<6;ne++){K=Se[ne].mipmaps;for(let xe=0;xe<K.length;xe++){const ve=K[xe];b.format!==ln?ke!==null?He?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,0,0,ve.width,ve.height,ke,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,tt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,0,0,ve.width,ve.height,ke,Ee,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,tt,ve.width,ve.height,0,ke,Ee,ve.data)}}}else{if(K=b.mipmaps,He&&mt){K.length>0&&pe++;const ne=Re(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,tt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){He?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se[ne].width,Se[ne].height,ke,Ee,Se[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,Se[ne].width,Se[ne].height,0,ke,Ee,Se[ne].data);for(let xe=0;xe<K.length;xe++){const Oe=K[xe].image[ne].image;He?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,0,0,Oe.width,Oe.height,ke,Ee,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,tt,Oe.width,Oe.height,0,ke,Ee,Oe.data)}}else{He?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ke,Ee,Se[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,ke,Ee,Se[ne]);for(let xe=0;xe<K.length;xe++){const ve=K[xe];He?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,0,0,ke,Ee,ve.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,tt,ke,Ee,ve.image[ne])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),ee.__version=se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function de(A,b,H,te,se,ee){const Ce=r.convert(H.format,H.colorSpace),_e=r.convert(H.type),Me=x(H.internalFormat,Ce,_e,H.colorSpace),nt=n.get(b),ce=n.get(H);if(ce.__renderTarget=b,!nt.__hasExternalTextures){const Se=Math.max(1,b.width>>ee),Ie=Math.max(1,b.height>>ee);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,Me,Se,Ie,b.depth,0,Ce,_e,null):t.texImage2D(se,ee,Me,Se,Ie,0,Ce,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),qe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,se,ce.__webglTexture,0,Ye(b)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,se,ce.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(A,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const te=b.depthTexture,se=te&&te.isDepthTexture?te.type:null,ee=y(b.stencilBuffer,se),Ce=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=Ye(b);qe(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,ee,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,ee,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ee,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,A)}else{const te=b.textures;for(let se=0;se<te.length;se++){const ee=te[se],Ce=r.convert(ee.format,ee.colorSpace),_e=r.convert(ee.type),Me=x(ee.internalFormat,Ce,_e,ee.colorSpace),nt=Ye(b);H&&qe(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,Me,b.width,b.height):qe(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,Me,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Me,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(b.depthTexture);te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);const se=te.__webglTexture,ee=Ye(b);if(b.depthTexture.format===Ui)qe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(b.depthTexture.format===Gi)qe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function De(A){const b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const te=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){const se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=te}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");he(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=s.createRenderbuffer(),ie(b.__webglDepthbuffer[te],A,!1);else{const se=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ie(b.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(A,b,H){const te=n.get(A);b!==void 0&&de(te.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&De(A)}function Qe(A){const b=A.texture,H=n.get(A),te=n.get(b);A.addEventListener("dispose",P);const se=A.textures,ee=A.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=b.version,a.memory.textures++),ee){H.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[_e]=[];for(let Me=0;Me<b.mipmaps.length;Me++)H.__webglFramebuffer[_e][Me]=s.createFramebuffer()}else H.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let _e=0;_e<b.mipmaps.length;_e++)H.__webglFramebuffer[_e]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let _e=0,Me=se.length;_e<Me;_e++){const nt=n.get(se[_e]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&qe(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _e=0;_e<se.length;_e++){const Me=se[_e];H.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[_e]);const nt=r.convert(Me.format,Me.colorSpace),ce=r.convert(Me.type),Se=x(Me.internalFormat,nt,ce,Me.colorSpace,A.isXRRenderTarget===!0),Ie=Ye(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,Se,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,H.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),we(s.TEXTURE_CUBE_MAP,b);for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)de(H.__webglFramebuffer[_e][Me],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Me);else de(H.__webglFramebuffer[_e],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let _e=0,Me=se.length;_e<Me;_e++){const nt=se[_e],ce=n.get(nt);t.bindTexture(s.TEXTURE_2D,ce.__webglTexture),we(s.TEXTURE_2D,nt),de(H.__webglFramebuffer,A,nt,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,0),m(nt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),we(_e,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)de(H.__webglFramebuffer[Me],A,b,s.COLOR_ATTACHMENT0,_e,Me);else de(H.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,_e,0);m(b)&&p(_e),t.unbindTexture()}A.depthBuffer&&De(A)}function je(A){const b=A.textures;for(let H=0,te=b.length;H<te;H++){const se=b[H];if(m(se)){const ee=v(A),Ce=n.get(se).__webglTexture;t.bindTexture(ee,Ce),p(ee),t.unbindTexture()}}}const Be=[],I=[];function Et(A){if(A.samples>0){if(qe(A)===!1){const b=A.textures,H=A.width,te=A.height;let se=s.COLOR_BUFFER_BIT;const ee=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(A),_e=b.length>1;if(_e)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);const nt=n.get(b[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,H,te,0,0,H,te,se,s.NEAREST),l===!0&&(Be.length=0,I.length=0,Be.push(s.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Be.push(ee),I.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);const nt=n.get(b[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,nt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ye(A){return Math.min(i.maxSamples,A.samples)}function qe(A){const b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function gt(A,b){const H=A.colorSpace,te=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Hi&&H!==Tn&&(rt.getTransfer(H)===ut?(te!==ln||se!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=ae,this.setTextureCube=G,this.rebindTextures=ge,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=de,this.useMultisampledRTT=qe}function V0(s,e){function t(n,i=Tn){let r;const a=rt.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===vo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oc)return s.BYTE;if(n===lc)return s.SHORT;if(n===_s)return s.UNSIGNED_SHORT;if(n===yo)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===vs)return s.HALF_FLOAT;if(n===dc)return s.ALPHA;if(n===hc)return s.RGB;if(n===ln)return s.RGBA;if(n===uc)return s.LUMINANCE;if(n===fc)return s.LUMINANCE_ALPHA;if(n===Ui)return s.DEPTH_COMPONENT;if(n===Gi)return s.DEPTH_STENCIL;if(n===pc)return s.RED;if(n===wo)return s.RED_INTEGER;if(n===mc)return s.RG;if(n===bo)return s.RG_INTEGER;if(n===Mo)return s.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Ia||n===Ua||n===Na)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===za||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===za)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===Oa||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===$a||n===Ka||n===ja||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sr||n===Qa||n===eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sr)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===to||n===no||n===io)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Y0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Gt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Hn({vertexShader:W0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q0 extends Yi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new Y0,m=t.getContextAttributes();let p=null,v=null;const x=[],y=[],T=new Ne;let E=null;const P=new Qt;P.viewport=new St;const D=new Qt;D.viewport=new St;const M=[P,D],w=new fu;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=x[X];return j===void 0&&(j=new $r,x[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=x[X];return j===void 0&&(j=new $r,x[X]=j),j.getGripSpace()},this.getHand=function(X){let j=x[X];return j===void 0&&(j=new $r,x[X]=j),j.getHandSpace()};function F(X){const j=y.indexOf(X.inputSource);if(j===-1)return;const de=x[j];de!==void 0&&(de.update(X.inputSource,X.frame,c||a),de.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",Z);for(let X=0;X<x.length;X++){const j=y[X];j!==null&&(y[X]=null,x[X].disconnect(j))}L=null,O=null,_.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,v=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ie=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?Gi:Ui,ie=m.stencil?Oi:oi);const De={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(De),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new li(u.textureWidth,u.textureHeight,{format:ln,type:Dn,depthTexture:new Dc(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new li(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ue.setContext(i),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(X){for(let j=0;j<X.removed.length;j++){const de=X.removed[j],ie=y.indexOf(de);ie>=0&&(y[ie]=null,x[ie].disconnect(de))}for(let j=0;j<X.added.length;j++){const de=X.added[j];let ie=y.indexOf(de);if(ie===-1){for(let De=0;De<x.length;De++)if(De>=y.length){y.push(de),ie=De;break}else if(y[De]===null){y[De]=de,ie=De;break}if(ie===-1)break}const he=x[ie];he&&he.connect(de)}}const $=new C,ae=new C;function G(X,j,de){$.setFromMatrixPosition(j.matrixWorld),ae.setFromMatrixPosition(de.matrixWorld);const ie=$.distanceTo(ae),he=j.projectionMatrix.elements,De=de.projectionMatrix.elements,ge=he[14]/(he[10]-1),Qe=he[14]/(he[10]+1),je=(he[9]+1)/he[5],Be=(he[9]-1)/he[5],I=(he[8]-1)/he[0],Et=(De[8]+1)/De[0],Ye=ge*I,qe=ge*Et,Ae=ie/(-I+Et),gt=Ae*-I;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(gt),X.translateZ(Ae),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),he[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Re=ge+Ae,A=Qe+Ae,b=Ye-gt,H=qe+(ie-gt),te=je*Qe/A*Re,se=Be*Qe/A*Re;X.projectionMatrix.makePerspective(b,H,te,se,Re,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function le(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let j=X.near,de=X.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(de=_.depthFar)),w.near=D.near=P.near=j,w.far=D.far=P.far=de,(L!==w.near||O!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,O=w.far),P.layers.mask=X.layers.mask|2,D.layers.mask=X.layers.mask|4,w.layers.mask=P.layers.mask|D.layers.mask;const ie=X.parent,he=w.cameras;le(w,ie);for(let De=0;De<he.length;De++)le(he[De],ie);he.length===2?G(w,P,D):w.projectionMatrix.copy(P.projectionMatrix),k(X,w,ie)};function k(X,j,de){de===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ys*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let Q=null;function we(X,j){if(h=j.getViewerPose(c||a),g=j,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ie=!1;de.length!==w.cameras.length&&(w.cameras.length=0,ie=!0);for(let ge=0;ge<de.length;ge++){const Qe=de[ge];let je=null;if(f!==null)je=f.getViewport(Qe);else{const I=d.getViewSubImage(u,Qe);je=I.viewport,ge===0&&(e.setRenderTargetTextures(v,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(v))}let Be=M[ge];Be===void 0&&(Be=new Qt,Be.layers.enable(ge),Be.viewport=new St,M[ge]=Be),Be.matrix.fromArray(Qe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Qe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(je.x,je.y,je.width,je.height),ge===0&&(w.matrix.copy(Be.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ie===!0&&w.cameras.push(Be)}const he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const ge=d.getDepthInformation(de[0]);ge&&ge.isValid&&ge.texture&&_.init(e,ge,i.renderState)}}for(let de=0;de<x.length;de++){const ie=y[de],he=x[de];ie!==null&&he!==void 0&&he.update(ie,j,c||a)}Q&&Q(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const Ue=new Nc;Ue.setAnimationLoop(we),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}}const Zn=new yn,$0=new xt;function K0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ec(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,Zn.copy(y),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(Zn)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function j0(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=i[v.id];y===void 0&&(g(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));const T=x.program;n.updateUBOMapping(v,T);const E=e.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function h(v){const x=d();v.__bindingPointIndex=x;const y=s.createBuffer(),T=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=i[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,P=y.length;E<P;E++){const D=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,w=D.length;M<w;M++){const L=D[M];if(f(L,E,M,T)===!0){const O=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let Y=0;for(let Z=0;Z<F.length;Z++){const $=F[Z],ae=_($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,O+Y,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,Y),Y+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,x,y,T){const E=v.value,P=x+"_"+y;if(T[P]===void 0)return typeof E=="number"||typeof E=="boolean"?T[P]=E:T[P]=E.clone(),!0;{const D=T[P];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return T[P]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(v){const x=v.uniforms;let y=0;const T=16;for(let P=0,D=x.length;P<D;P++){const M=Array.isArray(x[P])?x[P]:[x[P]];for(let w=0,L=M.length;w<L;w++){const O=M[w],F=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,Z=F.length;Y<Z;Y++){const $=F[Y],ae=_($),G=y%T,le=G%ae.boundary,k=G+le;y+=le,k!==0&&T-k<ae.storage&&(y+=T-k),O.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=ae.storage}}}const E=y%T;return E>0&&(y+=T-E),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Oc{constructor(e={}){const{canvas:t=Rh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=On,this.toneMappingExposure=1;const y=this;let T=!1,E=0,P=0,D=null,M=-1,w=null;const L=new St,O=new St;let F=null;const Y=new Ke(0);let Z=0,$=t.width,ae=t.height,G=1,le=null,k=null;const Q=new St(0,0,$,ae),we=new St(0,0,$,ae);let Ue=!1;const X=new Co;let j=!1,de=!1;this.transmissionResolutionScale=1;const ie=new xt,he=new xt,De=new C,ge=new St,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function Be(){return D===null?G:1}let I=n;function Et(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${go}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),I===null){const N="webgl2";if(I=Et(N,S),I===null)throw Et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ye,qe,Ae,gt,Re,A,b,H,te,se,ee,Ce,_e,Me,nt,ce,Se,Ie,ke,Ee,tt,He,mt,U;function pe(){Ye=new om(I),Ye.init(),He=new V0(I,Ye),qe=new em(I,Ye,e,He),Ae=new G0(I,Ye),qe.reverseDepthBuffer&&u&&Ae.buffers.depth.setReversed(!0),gt=new dm(I),Re=new C0,A=new H0(I,Ye,Ae,Re,qe,He,gt),b=new nm(y),H=new am(y),te=new mu(I),mt=new Jp(I,te),se=new lm(I,te,gt,mt),ee=new um(I,se,te,gt),ke=new hm(I,qe,A),ce=new tm(Re),Ce=new A0(y,b,H,Ye,qe,mt,ce),_e=new K0(y,Re),Me=new P0,nt=new k0(Ye),Ie=new Zp(y,b,H,Ae,ee,f,l),Se=new B0(y,ee,qe),U=new j0(I,gt,qe,Ae),Ee=new Qp(I,Ye,gt),tt=new cm(I,Ye,gt),gt.programs=Ce.programs,y.capabilities=qe,y.extensions=Ye,y.properties=Re,y.renderLists=Me,y.shadowMap=Se,y.state=Ae,y.info=gt}pe();const K=new q0(y,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize($,ae,!1))},this.getSize=function(S){return S.set($,ae)},this.setSize=function(S,N,V=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,ae=N,t.width=Math.floor(S*G),t.height=Math.floor(N*G),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set($*G,ae*G).floor()},this.setDrawingBufferSize=function(S,N,V){$=S,ae=N,G=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Q)},this.setViewport=function(S,N,V,W){S.isVector4?Q.set(S.x,S.y,S.z,S.w):Q.set(S,N,V,W),Ae.viewport(L.copy(Q).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(we)},this.setScissor=function(S,N,V,W){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,N,V,W),Ae.scissor(O.copy(we).multiplyScalar(G).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(S){Ae.setScissorTest(Ue=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){k=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let W=0;if(S){let z=!1;if(D!==null){const oe=D.texture.format;z=oe===Mo||oe===bo||oe===wo}if(z){const oe=D.texture.type,me=oe===Dn||oe===oi||oe===_s||oe===Oi||oe===vo||oe===xo,be=Ie.getClearColor(),Te=Ie.getClearAlpha(),ze=be.r,Fe=be.g,Pe=be.b;me?(g[0]=ze,g[1]=Fe,g[2]=Pe,g[3]=Te,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=ze,_[1]=Fe,_[2]=Pe,_[3]=Te,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}N&&(W|=I.DEPTH_BUFFER_BIT),V&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ie.dispose(),Me.dispose(),nt.dispose(),Re.dispose(),b.dispose(),H.dispose(),ee.dispose(),mt.dispose(),U.dispose(),Ce.dispose(),K.dispose(),K.removeEventListener("sessionstart",No),K.removeEventListener("sessionend",ko),Wn.stop()};function ne(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=gt.autoReset,N=Se.enabled,V=Se.autoUpdate,W=Se.needsUpdate,z=Se.type;pe(),gt.autoReset=S,Se.enabled=N,Se.autoUpdate=V,Se.needsUpdate=W,Se.type=z}function ve(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Oe(S){const N=S.target;N.removeEventListener("dispose",Oe),wt(N)}function wt(S){kt(S),Re.remove(S)}function kt(S){const N=Re.get(S).programs;N!==void 0&&(N.forEach(function(V){Ce.releaseProgram(V)}),S.isShaderMaterial&&Ce.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,W,z,oe){N===null&&(N=Qe);const me=z.isMesh&&z.matrixWorld.determinant()<0,be=hd(S,N,V,W,z);Ae.setMaterial(W,me);let Te=V.index,ze=1;if(W.wireframe===!0){if(Te=se.getWireframeAttribute(V),Te===void 0)return;ze=2}const Fe=V.drawRange,Pe=V.attributes.position;let it=Fe.start*ze,ot=(Fe.start+Fe.count)*ze;oe!==null&&(it=Math.max(it,oe.start*ze),ot=Math.min(ot,(oe.start+oe.count)*ze)),Te!==null?(it=Math.max(it,0),ot=Math.min(ot,Te.count)):Pe!=null&&(it=Math.max(it,0),ot=Math.min(ot,Pe.count));const Tt=ot-it;if(Tt<0||Tt===1/0)return;mt.setup(z,W,be,V,Te);let bt,st=Ee;if(Te!==null&&(bt=te.get(Te),st=tt,st.setIndex(bt)),z.isMesh)W.wireframe===!0?(Ae.setLineWidth(W.wireframeLinewidth*Be()),st.setMode(I.LINES)):st.setMode(I.TRIANGLES);else if(z.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Ae.setLineWidth(Le*Be()),z.isLineSegments?st.setMode(I.LINES):z.isLineLoop?st.setMode(I.LINE_LOOP):st.setMode(I.LINE_STRIP)}else z.isPoints?st.setMode(I.POINTS):z.isSprite&&st.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))st.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Le=z._multiDrawStarts,Nt=z._multiDrawCounts,lt=z._multiDrawCount,dn=Te?te.get(Te).bytesPerElement:1,di=Re.get(W).currentProgram.getUniforms();for(let Kt=0;Kt<lt;Kt++)di.setValue(I,"_gl_DrawID",Kt),st.render(Le[Kt]/dn,Nt[Kt])}else if(z.isInstancedMesh)st.renderInstances(it,Tt,z.count);else if(V.isInstancedBufferGeometry){const Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Nt=Math.min(V.instanceCount,Le);st.renderInstances(it,Tt,Nt)}else st.render(it,Tt)};function dt(S,N,V){S.transparent===!0&&S.side===Bt&&S.forceSinglePass===!1?(S.side=Yt,S.needsUpdate=!0,Ss(S,N,V),S.side=Gn,S.needsUpdate=!0,Ss(S,N,V),S.side=Bt):Ss(S,N,V)}this.compile=function(S,N,V=null){V===null&&(V=S),p=nt.get(V),p.init(N),x.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==V&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const W=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const oe=z.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){const be=oe[me];dt(be,V,z),W.add(be)}else dt(oe,V,z),W.add(oe)}),p=x.pop(),W},this.compileAsync=function(S,N,V=null){const W=this.compile(S,N,V);return new Promise(z=>{function oe(){if(W.forEach(function(me){Re.get(me).currentProgram.isReady()&&W.delete(me)}),W.size===0){z(S);return}setTimeout(oe,10)}Ye.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let cn=null;function vn(S){cn&&cn(S)}function No(){Wn.stop()}function ko(){Wn.start()}const Wn=new Nc;Wn.setAnimationLoop(vn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(S){cn=S,K.setAnimationLoop(S),S===null?Wn.stop():Wn.start()},K.addEventListener("sessionstart",No),K.addEventListener("sessionend",ko),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(N),N=K.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,D),p=nt.get(S,x.length),p.init(N),x.push(p),he.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(he),de=this.localClippingEnabled,j=ce.init(this.clippingPlanes,de),m=Me.get(S,v.length),m.init(),v.push(m),K.enabled===!0&&K.isPresenting===!0){const oe=y.xr.getDepthSensingMesh();oe!==null&&Er(oe,N,-1/0,y.sortObjects)}Er(S,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(le,k),je=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,je&&Ie.addToRenderList(m,S),this.info.render.frame++,j===!0&&ce.beginShadows();const V=p.state.shadowsArray;Se.render(V,S,N),j===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){const oe=N.cameras;if(z.length>0)for(let me=0,be=oe.length;me<be;me++){const Te=oe[me];Fo(W,z,S,Te)}je&&Ie.render(S);for(let me=0,be=oe.length;me<be;me++){const Te=oe[me];zo(m,S,Te,Te.viewport)}}else z.length>0&&Fo(W,z,S,N),je&&Ie.render(S),zo(m,S,N);D!==null&&P===0&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),S.isScene===!0&&S.onAfterRender(y,S,N),mt.resetDefaultState(),M=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],j===!0&&ce.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Er(S,N,V,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){W&&ge.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);const me=ee.update(S),be=S.material;be.visible&&m.push(S,me,be,V,ge.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){const me=ee.update(S),be=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ge.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ge.copy(me.boundingSphere.center)),ge.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(be)){const Te=me.groups;for(let ze=0,Fe=Te.length;ze<Fe;ze++){const Pe=Te[ze],it=be[Pe.materialIndex];it&&it.visible&&m.push(S,me,it,V,ge.z,Pe)}}else be.visible&&m.push(S,me,be,V,ge.z,null)}}const oe=S.children;for(let me=0,be=oe.length;me<be;me++)Er(oe[me],N,V,W)}function zo(S,N,V,W){const z=S.opaque,oe=S.transmissive,me=S.transparent;p.setupLightsView(V),j===!0&&ce.setGlobalState(y.clippingPlanes,V),W&&Ae.viewport(L.copy(W)),z.length>0&&Ms(z,N,V),oe.length>0&&Ms(oe,N,V),me.length>0&&Ms(me,N,V),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Fo(S,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?vs:Dn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const oe=p.state.transmissionRenderTarget[W.id],me=W.viewport||L;oe.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);const be=y.getRenderTarget();y.setRenderTarget(oe),y.getClearColor(Y),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),je&&Ie.render(V);const Te=y.toneMapping;y.toneMapping=On;const ze=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),j===!0&&ce.setGlobalState(y.clippingPlanes,W),Ms(S,V,W),A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Pe=0,it=N.length;Pe<it;Pe++){const ot=N[Pe],Tt=ot.object,bt=ot.geometry,st=ot.material,Le=ot.group;if(st.side===Bt&&Tt.layers.test(W.layers)){const Nt=st.side;st.side=Yt,st.needsUpdate=!0,Bo(Tt,V,W,bt,st,Le),st.side=Nt,st.needsUpdate=!0,Fe=!0}}Fe===!0&&(A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe))}y.setRenderTarget(be),y.setClearColor(Y,Z),ze!==void 0&&(W.viewport=ze),y.toneMapping=Te}function Ms(S,N,V){const W=N.isScene===!0?N.overrideMaterial:null;for(let z=0,oe=S.length;z<oe;z++){const me=S[z],be=me.object,Te=me.geometry,ze=W===null?me.material:W,Fe=me.group;be.layers.test(V.layers)&&Bo(be,N,V,Te,ze,Fe)}}function Bo(S,N,V,W,z,oe){S.onBeforeRender(y,N,V,W,z,oe),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(y,N,V,W,S,oe),z.transparent===!0&&z.side===Bt&&z.forceSinglePass===!1?(z.side=Yt,z.needsUpdate=!0,y.renderBufferDirect(V,N,W,z,S,oe),z.side=Gn,z.needsUpdate=!0,y.renderBufferDirect(V,N,W,z,S,oe),z.side=Bt):y.renderBufferDirect(V,N,W,z,S,oe),S.onAfterRender(y,N,V,W,z,oe)}function Ss(S,N,V){N.isScene!==!0&&(N=Qe);const W=Re.get(S),z=p.state.lights,oe=p.state.shadowsArray,me=z.state.version,be=Ce.getParameters(S,z.state,oe,N,V),Te=Ce.getProgramCacheKey(be);let ze=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?H:b).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",Oe),ze=new Map,W.programs=ze);let Fe=ze.get(Te);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===me)return Go(S,be),Fe}else be.uniforms=Ce.getUniforms(S),S.onBeforeCompile(be,y),Fe=Ce.acquireProgram(be,Te),ze.set(Te,Fe),W.uniforms=be.uniforms;const Pe=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=ce.uniform),Go(S,be),W.needsLights=fd(S),W.lightsStateVersion=me,W.needsLights&&(Pe.ambientLightColor.value=z.state.ambient,Pe.lightProbe.value=z.state.probe,Pe.directionalLights.value=z.state.directional,Pe.directionalLightShadows.value=z.state.directionalShadow,Pe.spotLights.value=z.state.spot,Pe.spotLightShadows.value=z.state.spotShadow,Pe.rectAreaLights.value=z.state.rectArea,Pe.ltc_1.value=z.state.rectAreaLTC1,Pe.ltc_2.value=z.state.rectAreaLTC2,Pe.pointLights.value=z.state.point,Pe.pointLightShadows.value=z.state.pointShadow,Pe.hemisphereLights.value=z.state.hemi,Pe.directionalShadowMap.value=z.state.directionalShadowMap,Pe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pe.spotShadowMap.value=z.state.spotShadowMap,Pe.spotLightMatrix.value=z.state.spotLightMatrix,Pe.spotLightMap.value=z.state.spotLightMap,Pe.pointShadowMap.value=z.state.pointShadowMap,Pe.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function Oo(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Go(S,N){const V=Re.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function hd(S,N,V,W,z){N.isScene!==!0&&(N=Qe),A.resetTextureUnits();const oe=N.fog,me=W.isMeshStandardMaterial?N.environment:null,be=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Hi,Te=(W.isMeshStandardMaterial?H:b).get(W.envMap||me),ze=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Fe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!V.morphAttributes.position,it=!!V.morphAttributes.normal,ot=!!V.morphAttributes.color;let Tt=On;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Tt=y.toneMapping);const bt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=bt!==void 0?bt.length:0,Le=Re.get(W),Nt=p.state.lights;if(j===!0&&(de===!0||S!==w)){const Ht=S===w&&W.id===M;ce.setState(W,S,Ht)}let lt=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Nt.state.version||Le.outputColorSpace!==be||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Te||W.fog===!0&&Le.fog!==oe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ce.numPlanes||Le.numIntersection!==ce.numIntersection)||Le.vertexAlphas!==ze||Le.vertexTangents!==Fe||Le.morphTargets!==Pe||Le.morphNormals!==it||Le.morphColors!==ot||Le.toneMapping!==Tt||Le.morphTargetsCount!==st)&&(lt=!0):(lt=!0,Le.__version=W.version);let dn=Le.currentProgram;lt===!0&&(dn=Ss(W,N,z));let di=!1,Kt=!1,Ki=!1;const yt=dn.getUniforms(),tn=Le.uniforms;if(Ae.useProgram(dn.program)&&(di=!0,Kt=!0,Ki=!0),W.id!==M&&(M=W.id,Kt=!0),di||w!==S){Ae.buffers.depth.getReversed()?(ie.copy(S.projectionMatrix),Dh(ie),Lh(ie),yt.setValue(I,"projectionMatrix",ie)):yt.setValue(I,"projectionMatrix",S.projectionMatrix),yt.setValue(I,"viewMatrix",S.matrixWorldInverse);const qt=yt.map.cameraPosition;qt!==void 0&&qt.setValue(I,De.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Kt=!0,Ki=!0)}if(z.isSkinnedMesh){yt.setOptional(I,z,"bindMatrix"),yt.setOptional(I,z,"bindMatrixInverse");const Ht=z.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),yt.setValue(I,"boneTexture",Ht.boneTexture,A))}z.isBatchedMesh&&(yt.setOptional(I,z,"batchingTexture"),yt.setValue(I,"batchingTexture",z._matricesTexture,A),yt.setOptional(I,z,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",z._indirectTexture,A),yt.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",z._colorsTexture,A));const nn=V.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&ke.update(z,V,dn),(Kt||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,yt.setValue(I,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(tn.envMap.value=Te,tn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(tn.envMapIntensity.value=N.environmentIntensity),Kt&&(yt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&ud(tn,Ki),oe&&W.fog===!0&&_e.refreshFogUniforms(tn,oe),_e.refreshMaterialUniforms(tn,W,G,ae,p.state.transmissionRenderTarget[S.id]),rr.upload(I,Oo(Le),tn,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(rr.upload(I,Oo(Le),tn,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(I,"center",z.center),yt.setValue(I,"modelViewMatrix",z.modelViewMatrix),yt.setValue(I,"normalMatrix",z.normalMatrix),yt.setValue(I,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ht=W.uniformsGroups;for(let qt=0,Tr=Ht.length;qt<Tr;qt++){const Xn=Ht[qt];U.update(Xn,dn),U.bind(Xn,dn)}}return dn}function ud(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function fd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(S,N,V){Re.get(S.texture).__webglTexture=N,Re.get(S.depthTexture).__webglTexture=V;const W=Re.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const V=Re.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const pd=I.createFramebuffer();this.setRenderTarget=function(S,N=0,V=0){D=S,E=N,P=V;let W=!0,z=null,oe=!1,me=!1;if(S){const Te=Re.get(S);if(Te.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Te.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Te.__hasExternalTextures)A.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pe=S.depthTexture;if(Te.__boundDepthTexture!==Pe){if(Pe!==null&&Re.has(Pe)&&(S.width!==Pe.image.width||S.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const ze=S.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(me=!0);const Fe=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[N])?z=Fe[N][V]:z=Fe[N],oe=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?z=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[V]:z=Fe,L.copy(S.viewport),O.copy(S.scissor),F=S.scissorTest}else L.copy(Q).multiplyScalar(G).floor(),O.copy(we).multiplyScalar(G).floor(),F=Ue;if(V!==0&&(z=pd),Ae.bindFramebuffer(I.FRAMEBUFFER,z)&&W&&Ae.drawBuffers(S,z),Ae.viewport(L),Ae.scissor(O),Ae.setScissorTest(F),oe){const Te=Re.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,V)}else if(me){const Te=Re.get(S.texture),ze=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.__webglTexture,V,ze)}else if(S!==null&&V!==0){const Te=Re.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Te.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(S,N,V,W,z,oe,me){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){Ae.bindFramebuffer(I.FRAMEBUFFER,be);try{const Te=S.texture,ze=Te.format,Fe=Te.type;if(!qe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&V>=0&&V<=S.height-z&&I.readPixels(N,V,W,z,He.convert(ze),He.convert(Fe),oe)}finally{const Te=D!==null?Re.get(D).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,W,z,oe,me){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){const Te=S.texture,ze=Te.format,Fe=Te.type;if(!qe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-W&&V>=0&&V<=S.height-z){Ae.bindFramebuffer(I.FRAMEBUFFER,be);const Pe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),I.readPixels(N,V,W,z,He.convert(ze),He.convert(Fe),0);const it=D!==null?Re.get(D).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,it);const ot=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ph(I,ot,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(Pe),I.deleteSync(ot),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,V=0){S.isTexture!==!0&&(Qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const W=Math.pow(2,-V),z=Math.floor(S.image.width*W),oe=Math.floor(S.image.height*W),me=N!==null?N.x:0,be=N!==null?N.y:0;A.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,me,be,z,oe),Ae.unbindTexture()};const md=I.createFramebuffer(),gd=I.createFramebuffer();this.copyTextureToTexture=function(S,N,V=null,W=null,z=0,oe=null){S.isTexture!==!0&&(Qn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],N=arguments[2],oe=arguments[3]||0,V=null),oe===null&&(z!==0?(Qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=z,z=0):oe=0);let me,be,Te,ze,Fe,Pe,it,ot,Tt;const bt=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(V!==null)me=V.max.x-V.min.x,be=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,ze=V.min.x,Fe=V.min.y,Pe=V.isBox3?V.min.z:0;else{const nn=Math.pow(2,-z);me=Math.floor(bt.width*nn),be=Math.floor(bt.height*nn),S.isDataArrayTexture?Te=bt.depth:S.isData3DTexture?Te=Math.floor(bt.depth*nn):Te=1,ze=0,Fe=0,Pe=0}W!==null?(it=W.x,ot=W.y,Tt=W.z):(it=0,ot=0,Tt=0);const st=He.convert(N.format),Le=He.convert(N.type);let Nt;N.isData3DTexture?(A.setTexture3D(N,0),Nt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Nt=I.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Nt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const lt=I.getParameter(I.UNPACK_ROW_LENGTH),dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),di=I.getParameter(I.UNPACK_SKIP_PIXELS),Kt=I.getParameter(I.UNPACK_SKIP_ROWS),Ki=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe);const yt=S.isDataArrayTexture||S.isData3DTexture,tn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const nn=Re.get(S),Ht=Re.get(N),qt=Re.get(nn.__renderTarget),Tr=Re.get(Ht.__renderTarget);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,qt.__webglFramebuffer),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,Tr.__webglFramebuffer);for(let Xn=0;Xn<Te;Xn++)yt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,z,Pe+Xn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(N).__webglTexture,oe,Tt+Xn)),I.blitFramebuffer(ze,Fe,me,be,it,ot,me,be,I.DEPTH_BUFFER_BIT,I.NEAREST);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Re.has(S)){const nn=Re.get(S),Ht=Re.get(N);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,md),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,gd);for(let qt=0;qt<Te;qt++)yt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,z,Pe+qt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,z),tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ht.__webglTexture,oe,Tt+qt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ht.__webglTexture,oe),z!==0?I.blitFramebuffer(ze,Fe,me,be,it,ot,me,be,I.COLOR_BUFFER_BIT,I.NEAREST):tn?I.copyTexSubImage3D(Nt,oe,it,ot,Tt+qt,ze,Fe,me,be):I.copyTexSubImage2D(Nt,oe,it,ot,ze,Fe,me,be);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else tn?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Nt,oe,it,ot,Tt,me,be,Te,st,Le,bt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Nt,oe,it,ot,Tt,me,be,Te,st,bt.data):I.texSubImage3D(Nt,oe,it,ot,Tt,me,be,Te,st,Le,bt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,it,ot,me,be,st,Le,bt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,it,ot,bt.width,bt.height,st,bt.data):I.texSubImage2D(I.TEXTURE_2D,oe,it,ot,me,be,st,Le,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,lt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,di),I.pixelStorei(I.UNPACK_SKIP_ROWS,Kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ki),oe===0&&N.generateMipmaps&&I.generateMipmap(Nt),Ae.unbindTexture()},this.copyTextureToTexture3D=function(S,N,V=null,W=null,z=0){return S.isTexture!==!0&&(Qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,S=arguments[2],N=arguments[3],z=arguments[4]||0),Qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,V,W,z)},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){E=0,P=0,D=null,Ae.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const is=new C;function rn(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;is.copy(e),is[n]=0,is.normalize();const c=.5*a/(a+o),h=1-is.angleTo(s)/l;return Math.sign(is[t])===1?h*c:o/(a+o)+c+c*(1-h)}class Gc extends ye{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new C,l=new C,c=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new C,_=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=rn(g,l,"z","y",r,n),u[p+1]=1-rn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[p+0]=1-rn(g,l,"z","y",r,n),u[p+1]=1-rn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[p+0]=1-rn(g,l,"x","z",r,e),u[p+1]=rn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-rn(g,l,"x","z",r,e),u[p+1]=1-rn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-rn(g,l,"x","y",r,e),u[p+1]=1-rn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[p+0]=rn(g,l,"x","y",r,e),u[p+1]=1-rn(g,l,"y","x",r,t);break}}}const Z0={menu:"./assets/audio/bgm_menu.mp3",island:"./assets/audio/bgm_island.mp3",sky:"./assets/audio/bgm_sky.mp3",dungeon:"./assets/audio/bgm_dungeon.mp3",boss:"./assets/audio/bgm_boss.mp3"};class J0{constructor(){q(this,"ctx",null);q(this,"bgmEl",null);q(this,"currentTrack",null);q(this,"bgmVolume",.45);q(this,"sfxVolume",.75);q(this,"unlocked",!1);q(this,"clickBuffer",null);q(this,"noiseBuffer",null)}setVolumes(e,t){this.bgmVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.bgmEl&&(this.bgmEl.volume=this.bgmVolume)}unlock(){if(this.unlocked)return;this.unlocked=!0;const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.ctx.state==="suspended"&&this.ctx.resume(),this.ensureNoiseBuffer(this.ctx),this.preloadWav("./assets/audio/Click2.wav")),this.currentTrack&&this.bgmEl&&this.bgmEl.paused&&this.bgmVolume>0&&this.bgmEl.play().catch(()=>{})}async preloadWav(e){if(this.ctx)try{const n=await(await fetch(e)).arrayBuffer();this.clickBuffer=await this.ctx.decodeAudioData(n)}catch{}}playBgm(e){if(this.currentTrack===e&&this.bgmEl){this.unlocked&&this.bgmEl.paused&&this.bgmVolume>0&&this.bgmEl.play().catch(()=>{});return}this.currentTrack=e,this.bgmEl&&(this.bgmEl.pause(),this.bgmEl.src="");const t=new Audio(Z0[e]);t.loop=!0,t.volume=this.bgmVolume,this.bgmEl=t,this.unlocked&&this.bgmVolume>0&&t.play().catch(()=>{})}getCurrentTrack(){return this.currentTrack}stopBgm(){this.bgmEl&&this.bgmEl.pause()}ensureCtx(){if(this.sfxVolume<=.001)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ensureNoiseBuffer(this.ctx),this.ctx}ensureNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBuffer.sampleRate===e.sampleRate)return this.noiseBuffer;const t=Math.floor(e.sampleRate*.8),n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=Math.random()*2-1;return this.noiseBuffer=n,n}playNoise(e,t,n,i,r,a=0,o=1.4){const l=this.ensureCtx();if(!l)return;const c=this.ensureNoiseBuffer(l),h=l.currentTime+a,d=l.createBufferSource();d.buffer=c;const u=l.createBiquadFilter();u.type=t,u.Q.setValueAtTime(o,h),u.frequency.setValueAtTime(Math.max(40,n),h),u.frequency.exponentialRampToValueAtTime(Math.max(40,i),h+e);const f=l.createGain();f.gain.setValueAtTime(Math.max(.001,this.sfxVolume*r),h),f.gain.exponentialRampToValueAtTime(.001,h+e),d.connect(u).connect(f).connect(l.destination),d.start(h),d.stop(h+e+.02)}playClick(){const e=this.ensureCtx();if(e){if(this.clickBuffer){const t=e.createBufferSource();t.buffer=this.clickBuffer;const n=e.createGain();n.gain.value=this.sfxVolume*.55,t.connect(n).connect(e.destination),t.start();return}this.tone(720,.055,"triangle",.24)}}playDiceStep(){this.ensureCtx()&&(this.playNoise(.04,"bandpass",1800,900,.22,0,2.2),this.playDiceBounce(.95))}playDiceToss(){this.ensureCtx()&&(this.playNoise(.14,"bandpass",700,2600,.2,0,1.5),this.tone(440+Math.random()*50,.038,"triangle",.16,0),this.tone(560+Math.random()*60,.038,"triangle",.15,.045),this.tone(680+Math.random()*70,.042,"triangle",.14,.09))}playDiceBounce(e=1){const t=this.ensureCtx();if(!t)return;const n=Math.max(.25,Math.min(1.2,e)),i=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="triangle";const o=310+(1-n)*140+Math.random()*45;r.frequency.setValueAtTime(o,i),r.frequency.exponentialRampToValueAtTime(105,i+.055),a.gain.setValueAtTime(this.sfxVolume*.34*n,i),a.gain.exponentialRampToValueAtTime(.001,i+.065),r.connect(a).connect(t.destination),r.start(i),r.stop(i+.07),this.playNoise(.025,"bandpass",2200,1100,.18*n,0,2.5)}playChestLocked(){this.ensureCtx()&&(this.playNoise(.05,"bandpass",1500,700,.22,0,3),this.tone(175,.07,"square",.16,0),this.tone(135,.09,"square",.18,.065))}playChestOpen(){this.ensureCtx()&&(this.playNoise(.045,"highpass",1800,2400,.18,0,1.5),this.arpeggio([523.25,659.25,783.99,1046.5,1318.5],.06,"triangle",.24),this.tone(1046.5,.35,"sine",.16,.24))}playBossIntro(){this.ensureCtx()&&(this.playNoise(.55,"lowpass",900,140,.42,0,1.1),this.tone(73.42,.65,"sawtooth",.28,0),this.tone(110,.55,"triangle",.24,.04),this.arpeggio([220,261.63,329.63,440,523.25],.075,"sawtooth",.2),this.playNoise(.2,"bandpass",2400,900,.28,.42,2.2),this.tone(659.25,.45,"triangle",.24,.42))}playBattleStart(e=!1){if(e){this.playNoise(.18,"bandpass",400,1800,.28,0,1.2),this.arpeggio([220,277.18,329.63,440,554.37],.055,"sawtooth",.18);return}this.playNoise(.12,"bandpass",500,1600,.2,0,1.2),this.arpeggio([330,392,523.25],.055,"sawtooth",.16)}playHit(e=!1){const t=this.ensureCtx();if(!t)return;const n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type=e?"sawtooth":"square",i.frequency.setValueAtTime(e?520:240,n),i.frequency.exponentialRampToValueAtTime(60,n+(e?.24:.14)),r.gain.setValueAtTime(this.sfxVolume*(e?.36:.24),n),r.gain.exponentialRampToValueAtTime(.001,n+(e?.26:.16)),i.connect(r).connect(t.destination),i.start(n),i.stop(n+.28),this.playNoise(e?.14:.08,"lowpass",e?3400:2e3,400,e?.3:.2,0),e&&(this.tone(987.77,.18,"triangle",.24,.03),this.tone(1318.5,.24,"sine",.22,.08))}playShieldBlock(){this.ensureCtx()&&(this.playNoise(.08,"bandpass",2400,1200,.24,0,3),this.tone(620,.16,"triangle",.24,0),this.tone(930,.2,"sine",.2,.02))}playShieldArm(){this.arpeggio([392,523.25,783.99],.055,"triangle",.22)}playLucky6Arm(){this.arpeggio([587.33,739.99,880,1174.66],.05,"sine",.24)}playEnemyDefeat(){this.playNoise(.16,"lowpass",1800,260,.26,0),this.arpeggio([440,554.37,659.25],.055,"triangle",.22)}playHurt(){this.playNoise(.14,"lowpass",1200,220,.24,0),this.tone(155,.18,"sawtooth",.26,0),this.tone(105,.22,"square",.18,.07)}playTrapSpike(){this.playNoise(.14,"highpass",2600,1200,.26,0,1.8),this.tone(1320,.12,"triangle",.22,0),this.tone(880,.1,"sawtooth",.2,.02),this.tone(140,.22,"sawtooth",.3,.04)}playTrapFlame(){const e=this.ensureCtx();if(!e)return;this.playNoise(.42,"lowpass",2800,280,.42,0,1.2);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(52,t+.34),i.gain.setValueAtTime(this.sfxVolume*.3,t),i.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.38),this.tone(480,.08,"triangle",.16,.05),this.tone(360,.11,"sawtooth",.16,.12)}playTrapSpring(){const e=this.ensureCtx();if(!e)return;this.playNoise(.22,"bandpass",600,2400,.2,0,1.2);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(680,t+.16),n.frequency.exponentialRampToValueAtTime(340,t+.34),i.gain.setValueAtTime(this.sfxVolume*.38,t),i.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.38)}playTrapCurse(){this.playNoise(.24,"bandpass",1600,320,.2,0,2.2),this.arpeggio([587.33,466.16,369.99,261.63,196],.06,"triangle",.24)}playHeal(){this.arpeggio([440,554.37,659.25,880],.06,"sine",.24)}playBossUnseal(){this.playNoise(.22,"bandpass",400,2200,.24,0,1.4),this.arpeggio([293.66,369.99,440,587.33,880],.075,"triangle",.26)}playPortalUnlock(){this.arpeggio([392,493.88,587.33,783.99,987.77],.08,"triangle",.24)}playTeleportOut(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(1760,t+.44),i.gain.setValueAtTime(this.sfxVolume*.28,t),i.gain.exponentialRampToValueAtTime(.001,t+.48),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.5),this.playNoise(.36,"bandpass",600,3400,.24,0,1.8),this.arpeggio([587.33,880,1174.66,1567.98],.055,"triangle",.16)}playTeleportWarp(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(980,t),n.frequency.exponentialRampToValueAtTime(220,t+.14),n.frequency.exponentialRampToValueAtTime(1680,t+.34),i.gain.setValueAtTime(this.sfxVolume*.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.4),this.playNoise(.28,"highpass",1400,3800,.28,0,1.4)}playTeleportArrive(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(1240,t),n.frequency.exponentialRampToValueAtTime(420,t+.16),i.gain.setValueAtTime(this.sfxVolume*.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.22),this.playDiceBounce(.9),this.arpeggio([659.25,987.77,1318.5],.045,"sine",.16)}playFallWhoosh(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(580,t),n.frequency.exponentialRampToValueAtTime(145,t+.46),i.gain.setValueAtTime(this.sfxVolume*.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.48),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.5),this.playNoise(.34,"bandpass",1100,320,.16,.04,1.4)}playFallImpact(e){this.ensureCtx()&&(e==="dungeon"?(this.playNoise(.45,"lowpass",3200,380,.42,0,1.1),this.tone(110,.34,"sawtooth",.3,0),this.tone(72,.4,"triangle",.26,.05)):e==="sky"?(this.playNoise(.38,"bandpass",950,220,.32,0,.9),this.tone(240,.24,"sine",.2,0),this.tone(160,.28,"triangle",.18,.06)):e==="frost"?(this.playNoise(.36,"highpass",1800,460,.34,0,1.2),this.tone(520,.18,"sine",.2,0),this.tone(220,.26,"triangle",.22,.05)):e==="desert"?(this.playNoise(.34,"lowpass",1100,190,.36,0,1),this.tone(140,.28,"triangle",.24,0)):e==="crystal"?(this.playNoise(.38,"bandpass",1600,280,.3,0,1.6),this.tone(360,.3,"sine",.22,0),this.tone(180,.34,"triangle",.2,.08)):(this.playNoise(.42,"bandpass",2400,480,.38,0,1),this.playNoise(.24,"highpass",1800,900,.22,.05,1.2),this.tone(185,.18,"sine",.28,0),this.tone(115,.24,"triangle",.2,.06)))}playPlayerDeath(){this.ensureCtx()&&(this.playNoise(.32,"bandpass",2400,320,.34,0,1.3),this.tone(330,.14,"sawtooth",.24,0),this.tone(261.63,.16,"sawtooth",.22,.11),this.tone(196,.22,"sawtooth",.22,.24),this.tone(130.81,.42,"triangle",.28,.38))}playBossDefeat(){if(!this.ensureCtx())return;this.playNoise(.36,"lowpass",1800,180,.38,0,1.1),this.tone(88,.32,"sawtooth",.26,0),this.playNoise(.34,"lowpass",2200,220,.36,.34,1.2),this.tone(98,.3,"sawtooth",.24,.34),this.playNoise(.55,"lowpass",3200,160,.44,.72,1),this.tone(65.41,.55,"triangle",.3,.72);const t=[523.25,659.25,783.99,1046.5,987.77,1046.5,1318.5];t.forEach((n,i)=>{const r=.78+i*.11,a=i===t.length-1?.65:.14;this.tone(n,a,"triangle",.24,r),this.tone(n*.5,a,"sine",.16,r)})}playVictory(){this.arpeggio([523.25,659.25,783.99,1046.5,1318.5],.09,"triangle",.28)}playGameOver(){this.arpeggio([392,349.23,311.13,261.63],.14,"sawtooth",.18)}playIceSlide(){this.playNoise(.16,"bandpass",2400,4200,.12,0,2.2),this.tone(1180,.11,"sine",.09,0)}playTileCrack(){this.playNoise(.18,"highpass",1400,520,.24,0,1.4),this.tone(240,.12,"triangle",.16,0),this.tone(160,.14,"sawtooth",.12,.06)}playPuzzleSolve(){this.arpeggio([523.25,659.25,783.99,1046.5],.075,"triangle",.24),this.tone(1567.98,.32,"sine",.16,.26)}playWarpPad(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(1280,t+.22),i.gain.setValueAtTime(Math.max(.001,this.sfxVolume*.22),t),i.gain.exponentialRampToValueAtTime(.001,t+.25),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.26),this.tone(987.77,.18,"triangle",.14,.1)}playToggleSwitch(e){e?(this.tone(587.33,.12,"triangle",.2,0),this.tone(880,.16,"sine",.18,.06)):(this.tone(783.99,.12,"triangle",.2,0),this.tone(523.25,.16,"sine",.18,.06))}tone(e,t,n,i,r=0){const a=this.ensureCtx();if(!a)return;const o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=n,l.frequency.setValueAtTime(e,o),c.gain.setValueAtTime(Math.max(.001,this.sfxVolume*i),o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c).connect(a.destination),l.start(o),l.stop(o+t+.02)}arpeggio(e,t,n,i){e.forEach((r,a)=>{this.tone(r,t*2.2,n,i,a*t)})}}const fe=new J0,Q0="modulepreload",eg=function(s,e){return new URL(s,e).href},Wl={},tg=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");i=a(t.map(h=>{if(h=eg(h,n),h in Wl)return;Wl[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let _=o.length-1;_>=0;_--){const m=o[_];if(m.href===h&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Q0,d||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((_,m)=>{g.addEventListener("load",_),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};var ms;(function(s){s.Heavy="HEAVY",s.Medium="MEDIUM",s.Light="LIGHT"})(ms||(ms={}));var mr;(function(s){s.Success="SUCCESS",s.Warning="WARNING",s.Error="ERROR"})(mr||(mr={}));const ss=xr("Haptics",{web:()=>tg(()=>import("./web-B7NoEUu2.js"),[],import.meta.url).then(s=>new s.HapticsWeb)});class ng{constructor(){q(this,"enabled",!0)}canUse(){return this.enabled&&gs.isNativePlatform()}async light(){if(!this.canUse()){this.enabled&&navigator.vibrate&&navigator.vibrate(10);return}try{await ss.impact({style:ms.Light})}catch{}}async medium(){if(!this.canUse()){this.enabled&&navigator.vibrate&&navigator.vibrate(20);return}try{await ss.impact({style:ms.Medium})}catch{}}async heavy(){if(!this.canUse()){this.enabled&&navigator.vibrate&&navigator.vibrate(35);return}try{await ss.impact({style:ms.Heavy})}catch{}}async success(){if(!this.canUse()){this.enabled&&navigator.vibrate&&navigator.vibrate([15,40,25]);return}try{await ss.notification({type:mr.Success})}catch{}}async error(){if(!this.canUse()){this.enabled&&navigator.vibrate&&navigator.vibrate([30,30,30]);return}try{await ss.notification({type:mr.Error})}catch{}}}const Ve=new ng,Hc="godice_ios_settings_v2",Vc="godice_ios_save_v3",sa={bgmVolume:.45,sfxVolume:.75,showDpad:!0,haptics:!0,cameraPreset:"iso",diceSkin:"classic",screenOrientation:"auto"},gr=18;function Wc(){const s={};for(let e=0;e<=gr;e++)s[e]={cleared:!1,stars:0,bestSteps:null};return s}const ra={unlockedLevel:gr,tutorialDone:!1,records:Wc()};function ig(){try{const s=localStorage.getItem(Hc);if(!s)return{...sa};const e=JSON.parse(s),t={...sa,...e};return e.diceSkin==="glass"?t.diceSkin="slime":t.diceSkin!=="classic"&&t.diceSkin!=="slime"&&(t.diceSkin="classic"),t}catch{return{...sa}}}function ci(s){try{localStorage.setItem(Hc,JSON.stringify(s))}catch{}}function sg(){try{const s=localStorage.getItem(Vc);if(!s){const n=localStorage.getItem("godice_ios_save_v2");if(n){const i=JSON.parse(n);return{...structuredClone(ra),tutorialDone:!!(i.tutorialDone??!1)}}return structuredClone(ra)}const e=JSON.parse(s),t=Wc();for(let n=0;n<=gr;n++)e.records?.[n]&&(t[n]={...t[n],...e.records[n]});return{unlockedLevel:gr,tutorialDone:!!(e.tutorialDone??!1),records:t}}catch{return structuredClone(ra)}}function Xl(s){try{localStorage.setItem(Vc,JSON.stringify(s))}catch{}}function Yl(){return{top:6,bottom:1,north:2,south:5,east:3,west:4}}function ql(s,e,t){return e===1&&t===0?{...s,top:s.west,east:s.top,bottom:s.east,west:s.bottom}:e===-1&&t===0?{...s,top:s.east,west:s.top,bottom:s.west,east:s.bottom}:e===0&&t===1?{...s,top:s.north,south:s.top,bottom:s.south,north:s.bottom}:e===0&&t===-1?{...s,top:s.south,north:s.top,bottom:s.north,south:s.bottom}:{...s}}const aa=[{id:1,name:"陽光小島",icon:"🏝",subtitle:"蔚藍海面、浮空擺渡與海島巨岩王",accent:"#2cb36e"},{id:2,name:"雲端天空",icon:"☁️",subtitle:"雲海浮島、垂直光梯與天翼銀騎士長",accent:"#3b8eea"},{id:3,name:"熔岩地城",icon:"🌋",subtitle:"岩漿深淵、全系陷阱與紅龍骰王 BOSS",accent:"#d94238"},{id:4,name:"極地冰原",icon:"❄️",subtitle:"滑冰急馳、碎冰裂谷與寒霜冰龍王",accent:"#38bdf8"},{id:5,name:"黃金遺跡",icon:"🏜️",subtitle:"點數符文機關、雙星傳送陣與斯芬克斯",accent:"#e09a2b"},{id:6,name:"水晶秘林",icon:"🌌",subtitle:"紅藍星橋切換、綜合解謎與星界骰皇",accent:"#9b5de5"}],an=[{id:0,world:0,stageCode:"教學",name:"新手教學島",subtitle:"30 秒學會滑動翻滾、視角操作、先手戰鬥與擊敗怪物開箱",theme:"meadow",isTutorial:!0,start:[0,0,2],portal:[0,0,-2],parSteps:18,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"grass"}],platforms:[],monsters:[{id:"tut-m1",name:"訓練史萊姆",x:1,y:0,z:-1,hp:8,damage:1,kind:"slime"}],chests:[{id:"tut-c1",x:-1,y:0,z:0,item:"heal",requirement:{op:">=",value:4}}],traps:[],props:[{kind:"tree",x:-2,y:0,z:-2,scale:1},{kind:"tree",x:2,y:0,z:2,scale:.9},{kind:"lantern",x:2,y:0,z:-2,scale:1},{kind:"bush",x:-2,y:0,z:2,scale:1}]},{id:1,world:1,stageCode:"1-1",name:"浮空翠綠島",subtitle:"熟悉骰面先手、地刺與彈簧板的第一站",theme:"meadow",start:[0,0,2],portal:[0,0,0],parSteps:36,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"grass"},{x:-4,z:0,w:2,d:1,y:0,style:"stone"},{x:-7,z:-1,w:3,d:3,y:0,style:"grass"},{x:3,z:0,w:2,d:1,y:0,style:"stone"},{x:5,z:-1,w:3,d:3,y:0,style:"grass"},{x:-1,z:-9,w:3,d:3,y:0,style:"stone"}],platforms:[{id:"w1-1-ferry",from:[0,0,-3],to:[0,0,-6],period:6.4,pauseAtEnds:1.4,kind:"ferry"}],monsters:[{id:"w1-1-m1",name:"森綠史萊姆",x:-6,y:0,z:0,hp:10,damage:2,kind:"slime"},{id:"w1-1-m2",name:"珊瑚巨蟹",x:6,y:0,z:0,hp:11,damage:2,kind:"crab"},{id:"w1-1-m3",name:"青苔圖騰",x:0,y:0,z:-8,hp:12,damage:2,kind:"totem"}],chests:[{id:"w1-1-c1",x:-7,y:0,z:-1,item:"heal",requirement:{op:">=",value:4}},{id:"w1-1-c2",x:1,y:0,z:-9,item:"lucky6",requirement:{op:"==",value:6}}],traps:[{id:"w1-1-t1",kind:"spike",x:4,y:0,z:0,damage:3,period:3.6,phase:0},{id:"w1-1-t2",kind:"spring",x:-4,y:0,z:0,damage:2,period:3.8,phase:1.4}],props:[{kind:"tree",x:-2,y:0,z:-2,scale:1.05},{kind:"tree",x:2,y:0,z:2,scale:.9},{kind:"bush",x:-2,y:0,z:2,scale:1},{kind:"tree",x:-7,y:0,z:1,scale:1.1},{kind:"tree",x:7,y:0,z:-1,scale:1},{kind:"rock",x:-1,y:0,z:-9,scale:1},{kind:"lantern",x:2,y:0,z:-2,scale:1}]},{id:2,world:1,stageCode:"1-2",name:"珊瑚星海回廊",subtitle:"四方海上擺渡、烈焰火柱與厄運陣初登場",theme:"sunset",start:[0,0,1],portal:[0,0,0],parSteps:54,islands:[{x:-1,z:-1,w:3,d:3,y:0,style:"sand"},{x:-1,z:-8,w:3,d:3,y:0,style:"sand"},{x:-1,z:6,w:3,d:3,y:0,style:"sand"},{x:6,z:-1,w:3,d:3,y:0,style:"stone"},{x:-8,z:-1,w:3,d:3,y:0,style:"stone"}],platforms:[{id:"w1-2-fn",from:[0,0,-2],to:[0,0,-5],period:6,pauseAtEnds:1.3,kind:"ferry"},{id:"w1-2-fs",from:[0,0,2],to:[0,0,5],period:6.4,pauseAtEnds:1.3,kind:"ferry"},{id:"w1-2-fe",from:[2,0,0],to:[5,0,0],period:5.8,pauseAtEnds:1.3,kind:"ferry"},{id:"w1-2-fw",from:[-2,0,0],to:[-5,0,0],period:6.2,pauseAtEnds:1.3,kind:"ferry"}],monsters:[{id:"w1-2-m1",name:"潮汐史萊姆",x:0,y:0,z:7,hp:12,damage:3,kind:"slime"},{id:"w1-2-m2",name:"珊瑚巨蟹",x:0,y:0,z:-7,hp:13,damage:3,kind:"crab"},{id:"w1-2-m3",name:"沙海圖騰",x:7,y:0,z:0,hp:14,damage:3,kind:"totem"},{id:"w1-2-m4",name:"礁岩魔像",x:-7,y:0,z:0,hp:14,damage:3,kind:"golem"}],chests:[{id:"w1-2-c1",x:-1,y:0,z:-8,item:"lucky6",requirement:{op:"==",value:6}},{id:"w1-2-c2",x:8,y:0,z:-1,item:"shield",requirement:{op:"==",value:5}}],traps:[{id:"w1-2-t1",kind:"flame",x:6,y:0,z:1,damage:4,period:3.5,phase:.4},{id:"w1-2-t2",kind:"spike",x:-6,y:0,z:-1,damage:3,period:3.3,phase:1.5},{id:"w1-2-t3",kind:"curse",x:1,y:0,z:-7,damage:1,period:4,phase:.2}],props:[{kind:"lantern",x:-1,y:0,z:-1,scale:1},{kind:"lantern",x:1,y:0,z:1,scale:1},{kind:"rock",x:1,y:0,z:-8,scale:1},{kind:"tree",x:-1,y:0,z:8,scale:.95},{kind:"lantern",x:8,y:0,z:1,scale:1},{kind:"lantern",x:-8,y:0,z:-1,scale:1}]},{id:3,world:1,stageCode:"1-3",name:"巨岩島王座",subtitle:"擊敗東西雙守衛解封擺渡，討伐 2×2 海島巨岩王！",theme:"meadow",start:[0,0,4],portal:[0,0,-6],parSteps:48,islands:[{x:-2,z:3,w:5,d:3,y:0,style:"grass"},{x:-3,z:4,w:1,d:1,y:0,style:"stone"},{x:-6,z:3,w:3,d:3,y:0,style:"sand"},{x:3,z:4,w:1,d:1,y:0,style:"stone"},{x:4,z:3,w:3,d:3,y:0,style:"sand"},{x:-3,z:-6,w:6,d:5,y:0,style:"stone"}],platforms:[{id:"w1-3-ferry",from:[0,0,2],to:[0,0,-1],period:6.2,pauseAtEnds:1.5,kind:"ferry",requiresGuardiansCleared:!0}],monsters:[{id:"w1-3-m1",name:"巨鉗礁蟹",x:-5,y:0,z:4,hp:14,damage:3,kind:"crab"},{id:"w1-3-m2",name:"島嶼圖騰",x:5,y:0,z:4,hp:15,damage:4,kind:"totem"},{id:"w1-3-boss",name:"海島巨岩王",bossTitle:"大地霸主 · 遠古玄武岩巨像",x:-1,y:0,z:-4,footprint:2,hp:24,damage:5,kind:"boss",bossVariant:"golem",sealedUntilGuardiansCleared:!0}],chests:[{id:"w1-3-c1",x:-6,y:0,z:3,item:"heal",requirement:{op:">=",value:4}},{id:"w1-3-c2",x:6,y:0,z:5,item:"lucky6",requirement:{op:"==",value:5}}],traps:[{id:"w1-3-t1",kind:"spring",x:-3,y:0,z:4,damage:2,period:3.6,phase:.4},{id:"w1-3-t2",kind:"spike",x:3,y:0,z:4,damage:3,period:3.4,phase:1.2}],props:[{kind:"tree",x:-2,y:0,z:5,scale:1},{kind:"tree",x:2,y:0,z:5,scale:.95},{kind:"rock",x:-3,y:0,z:-6,scale:1.1},{kind:"rock",x:2,y:0,z:-6,scale:1.1},{kind:"lantern",x:-3,y:0,z:-2,scale:1},{kind:"lantern",x:2,y:0,z:-2,scale:1}]},{id:4,world:2,stageCode:"2-1",name:"晨光浮雲階",subtitle:"搭乘光梯躍上雲海高台，探索天空神殿",theme:"sky",start:[0,0,3],portal:[0,2,-2],parSteps:44,islands:[{x:-2,z:2,w:5,d:3,y:0,style:"marble"},{x:-2,z:-2,w:5,d:3,y:2,style:"marble"},{x:-8,z:-2,w:3,d:3,y:2,style:"marble"}],platforms:[{id:"w2-1-elev",from:[0,0,1],to:[0,2,1],period:6.2,pauseAtEnds:1.5,kind:"elevator"},{id:"w2-1-ferry",from:[-3,2,-1],to:[-5,2,-1],period:5.8,pauseAtEnds:1.4,kind:"ferry"}],monsters:[{id:"w2-1-m1",name:"雲端星靈",x:-1,y:0,z:3,hp:14,damage:4,kind:"wisp"},{id:"w2-1-m2",name:"風翼哨兵",x:1,y:2,z:-1,hp:16,damage:4,kind:"sentinel"},{id:"w2-1-m3",name:"星輝魔像",x:-7,y:2,z:-1,hp:16,damage:4,kind:"golem"}],chests:[{id:"w2-1-c1",x:2,y:0,z:4,item:"heal",requirement:{op:">=",value:4}},{id:"w2-1-c2",x:-8,y:2,z:0,item:"shield",requirement:{op:"==",value:5}}],traps:[{id:"w2-1-t1",kind:"spike",x:-1,y:2,z:-1,damage:4,period:3.3,phase:.3}],props:[{kind:"pillar",x:-2,y:0,z:2,scale:1},{kind:"pillar",x:2,y:0,z:2,scale:1},{kind:"pillar",x:-2,y:2,z:-2,scale:1.05},{kind:"pillar",x:2,y:2,z:-2,scale:1.05},{kind:"lantern",x:-8,y:2,z:-2,scale:1}]},{id:5,world:2,stageCode:"2-2",name:"烈日天橋",subtitle:"跨越火焰橋與彈簧橋，直登雲頂高塔",theme:"sky",start:[0,0,1],portal:[0,0,0],parSteps:52,islands:[{x:-1,z:-1,w:3,d:3,y:0,style:"marble"},{x:2,z:0,w:2,d:1,y:0,style:"stone"},{x:4,z:-1,w:3,d:3,y:0,style:"marble"},{x:-3,z:0,w:2,d:1,y:0,style:"stone"},{x:-6,z:-1,w:3,d:3,y:0,style:"marble"},{x:-1,z:-5,w:3,d:3,y:3,style:"marble"}],platforms:[{id:"w2-2-elev",from:[0,0,-2],to:[0,3,-2],period:6.4,pauseAtEnds:1.5,kind:"elevator"}],monsters:[{id:"w2-2-m1",name:"太陽哨兵",x:5,y:0,z:0,hp:16,damage:4,kind:"sentinel"},{id:"w2-2-m2",name:"雷雲星靈",x:-5,y:0,z:0,hp:16,damage:5,kind:"wisp"},{id:"w2-2-m3",name:"天界禁衛",x:0,y:3,z:-4,hp:18,damage:5,kind:"knight"}],chests:[{id:"w2-2-c1",x:6,y:0,z:-1,item:"lucky6",requirement:{op:"==",value:6}},{id:"w2-2-c2",x:-6,y:0,z:1,item:"heal",requirement:{op:">=",value:5}}],traps:[{id:"w2-2-t1",kind:"flame",x:2,y:0,z:0,damage:5,period:3.4,phase:0},{id:"w2-2-t2",kind:"spring",x:-2,y:0,z:0,damage:2,period:3.6,phase:1.2},{id:"w2-2-t3",kind:"curse",x:1,y:3,z:-3,damage:1,period:3.8,phase:.6}],props:[{kind:"pillar",x:-1,y:0,z:-1,scale:.9},{kind:"pillar",x:1,y:0,z:1,scale:.9},{kind:"lantern",x:6,y:0,z:1,scale:1},{kind:"lantern",x:-6,y:0,z:-1,scale:1},{kind:"pillar",x:-1,y:3,z:-5,scale:1.1},{kind:"pillar",x:1,y:3,z:-5,scale:1.1}]},{id:6,world:2,stageCode:"2-3",name:"天翼聖殿",subtitle:"擊破 3 位聖殿守衛解除光梯，挑戰 2×2 天翼銀騎士長！",theme:"sky",start:[0,0,5],portal:[0,3,-5],parSteps:60,islands:[{x:-2,z:2,w:5,d:5,y:0,style:"marble"},{x:-3,z:4,w:1,d:1,y:0,style:"stone"},{x:-6,z:3,w:3,d:3,y:0,style:"marble"},{x:3,z:4,w:1,d:1,y:0,style:"stone"},{x:4,z:3,w:3,d:3,y:0,style:"marble"},{x:-3,z:-5,w:6,d:6,y:3,style:"marble"}],platforms:[{id:"w2-3-elev",from:[0,0,1],to:[0,3,1],period:6.6,pauseAtEnds:1.6,kind:"elevator",requiresGuardiansCleared:!0}],monsters:[{id:"w2-3-m1",name:"光羽星靈",x:0,y:0,z:3,hp:17,damage:5,kind:"wisp"},{id:"w2-3-m2",name:"銀翼哨兵",x:-5,y:0,z:4,hp:18,damage:5,kind:"sentinel"},{id:"w2-3-m3",name:"白雲巨像",x:5,y:0,z:4,hp:19,damage:6,kind:"golem"},{id:"w2-3-boss",name:"天翼銀騎士長",bossTitle:"蒼穹聖衛 · 四翼銀光審判者",x:-1,y:3,z:-3,footprint:2,hp:28,damage:7,kind:"boss",bossVariant:"seraph",sealedUntilGuardiansCleared:!0}],chests:[{id:"w2-3-c1",x:-6,y:0,z:3,item:"heal",requirement:{op:">=",value:5}},{id:"w2-3-c2",x:-3,y:3,z:-1,item:"shield",requirement:{op:"==",value:6}}],traps:[{id:"w2-3-t1",kind:"flame",x:-3,y:0,z:4,damage:5,period:3.4,phase:0},{id:"w2-3-t2",kind:"spike",x:3,y:0,z:4,damage:4,period:3.2,phase:1.6},{id:"w2-3-t3",kind:"curse",x:1,y:3,z:-1,damage:1,period:3.8,phase:.6}],props:[{kind:"pillar",x:-2,y:0,z:2,scale:1.1},{kind:"pillar",x:2,y:0,z:2,scale:1.1},{kind:"pillar",x:-3,y:3,z:-5,scale:1.2},{kind:"pillar",x:2,y:3,z:-5,scale:1.2},{kind:"lantern",x:-3,y:3,z:0,scale:1},{kind:"lantern",x:2,y:3,z:0,scale:1}]},{id:7,world:3,stageCode:"3-1",name:"熔岩迴廊",subtitle:"深入黑曜石地城，在烈焰與地刺之間殺出血路",theme:"dungeon",start:[0,0,5],portal:[0,0,-3],parSteps:50,islands:[{x:-1,z:4,w:3,d:3,y:0,style:"obsidian"},{x:0,z:2,w:1,d:2,y:0,style:"stone"},{x:-2,z:-3,w:5,d:5,y:0,style:"boss"},{x:-3,z:-1,w:1,d:1,y:0,style:"stone"},{x:-6,z:-2,w:3,d:3,y:0,style:"obsidian"},{x:3,z:-1,w:1,d:1,y:0,style:"stone"},{x:4,z:-2,w:3,d:3,y:0,style:"obsidian"}],platforms:[],monsters:[{id:"w3-1-m1",name:"熔岩小惡魔",x:0,y:0,z:-1,hp:18,damage:6,kind:"imp"},{id:"w3-1-m2",name:"黑曜石像鬼",x:-5,y:0,z:-1,hp:19,damage:6,kind:"gargoyle"},{id:"w3-1-m3",name:"黑鐵騎士",x:5,y:0,z:-1,hp:20,damage:7,kind:"knight"}],chests:[{id:"w3-1-c1",x:-6,y:0,z:0,item:"heal",requirement:{op:">=",value:5}},{id:"w3-1-c2",x:6,y:0,z:-2,item:"lucky6",requirement:{op:"==",value:6}}],traps:[{id:"w3-1-t1",kind:"flame",x:0,y:0,z:3,damage:6,period:3.3,phase:0},{id:"w3-1-t2",kind:"spike",x:-1,y:0,z:0,damage:5,period:3.1,phase:1},{id:"w3-1-t3",kind:"curse",x:1,y:0,z:-1,damage:2,period:3.7,phase:.4}],props:[{kind:"lantern",x:-1,y:0,z:6,scale:1.05},{kind:"lantern",x:1,y:0,z:6,scale:1.05},{kind:"pillar",x:-2,y:0,z:-3,scale:1.1},{kind:"pillar",x:2,y:0,z:-3,scale:1.1},{kind:"lantern",x:-6,y:0,z:-2,scale:1},{kind:"lantern",x:6,y:0,z:0,scale:1}]},{id:8,world:3,stageCode:"3-2",name:"厄運煉獄",subtitle:"熔岩擺渡與全系陷阱齊發，備妥道具迎戰最終章",theme:"dungeon",start:[0,0,6],portal:[0,2,-5],parSteps:56,islands:[{x:-1,z:5,w:3,d:3,y:0,style:"obsidian"},{x:-2,z:-1,w:5,d:3,y:0,style:"boss"},{x:6,z:-1,w:3,d:3,y:0,style:"obsidian"},{x:-2,z:-5,w:5,d:3,y:2,style:"boss"}],platforms:[{id:"w3-2-fs",from:[0,0,4],to:[0,0,2],period:5.8,pauseAtEnds:1.3,kind:"ferry"},{id:"w3-2-fe",from:[3,0,0],to:[5,0,0],period:5.8,pauseAtEnds:1.3,kind:"ferry"},{id:"w3-2-elev",from:[0,0,-2],to:[0,2,-2],period:6.2,pauseAtEnds:1.4,kind:"elevator"}],monsters:[{id:"w3-2-m1",name:"烈焰小惡魔",x:0,y:0,z:0,hp:20,damage:7,kind:"imp"},{id:"w3-2-m2",name:"暗影騎士",x:7,y:0,z:0,hp:21,damage:7,kind:"knight"},{id:"w3-2-m3",name:"深淵石像鬼",x:0,y:2,z:-4,hp:22,damage:8,kind:"gargoyle"}],chests:[{id:"w3-2-c1",x:8,y:0,z:-1,item:"shield",requirement:{op:"==",value:6}},{id:"w3-2-c2",x:2,y:2,z:-4,item:"lucky6",requirement:{op:"==",value:6}}],traps:[{id:"w3-2-t1",kind:"flame",x:-1,y:0,z:0,damage:6,period:3.2,phase:0},{id:"w3-2-t2",kind:"spring",x:1,y:0,z:0,damage:3,period:3.4,phase:1.1},{id:"w3-2-t3",kind:"curse",x:-1,y:2,z:-3,damage:2,period:3.6,phase:.5}],props:[{kind:"lantern",x:-1,y:0,z:7,scale:1},{kind:"lantern",x:1,y:0,z:7,scale:1},{kind:"pillar",x:-2,y:0,z:1,scale:1},{kind:"pillar",x:8,y:0,z:1,scale:1},{kind:"pillar",x:-2,y:2,z:-5,scale:1.1},{kind:"pillar",x:2,y:2,z:-5,scale:1.1}]},{id:9,world:3,stageCode:"3-3",name:"紅龍魔王城",subtitle:"熔岩決戰！擊破 3 位獄火守衛解除光梯，討伐 2×2 紅龍骰王！",theme:"dungeon",start:[0,0,5],portal:[0,3,-5],parSteps:62,islands:[{x:-2,z:2,w:5,d:5,y:0,style:"obsidian"},{x:-3,z:4,w:1,d:1,y:0,style:"stone"},{x:-6,z:3,w:3,d:3,y:0,style:"obsidian"},{x:3,z:4,w:1,d:1,y:0,style:"stone"},{x:4,z:3,w:3,d:3,y:0,style:"obsidian"},{x:-3,z:-5,w:6,d:6,y:3,style:"boss"}],platforms:[{id:"w3-3-elev",from:[0,0,1],to:[0,3,1],period:6.6,pauseAtEnds:1.6,kind:"elevator",requiresGuardiansCleared:!0}],monsters:[{id:"w3-3-m1",name:"獄火小惡魔",x:0,y:0,z:3,hp:20,damage:8,kind:"imp"},{id:"w3-3-m2",name:"暗黑龍騎",x:-5,y:0,z:4,hp:22,damage:8,kind:"knight"},{id:"w3-3-m3",name:"熔岩石像鬼",x:5,y:0,z:4,hp:22,damage:8,kind:"gargoyle"},{id:"w3-3-boss",name:"紅龍骰王",bossTitle:"終焉炎帝 · 煉獄紅龍支配者",x:-1,y:3,z:-3,footprint:2,hp:34,damage:10,kind:"boss",bossVariant:"dragon",sealedUntilGuardiansCleared:!0}],chests:[{id:"w3-3-c1",x:-6,y:0,z:3,item:"heal",requirement:{op:">=",value:5}},{id:"w3-3-c2",x:-3,y:3,z:-1,item:"shield",requirement:{op:"==",value:6}}],traps:[{id:"w3-3-t1",kind:"flame",x:-3,y:0,z:4,damage:6,period:3.3,phase:0},{id:"w3-3-t2",kind:"spike",x:3,y:0,z:4,damage:5,period:3.1,phase:1.6},{id:"w3-3-t3",kind:"curse",x:1,y:3,z:-1,damage:2,period:3.6,phase:.6}],props:[{kind:"pillar",x:-2,y:0,z:2,scale:1.15},{kind:"pillar",x:2,y:0,z:2,scale:1.15},{kind:"pillar",x:-3,y:3,z:-5,scale:1.25},{kind:"pillar",x:2,y:3,z:-5,scale:1.25},{kind:"lantern",x:-3,y:3,z:0,scale:1.1},{kind:"lantern",x:2,y:3,z:0,scale:1.1},{kind:"lantern",x:-6,y:0,z:5,scale:1},{kind:"lantern",x:6,y:0,z:3,scale:1}]},{id:10,world:4,stageCode:"4-1",name:"霜雪滑冰徑",subtitle:"滑冰格初登場！滑行時頂面點數不變，保留 6 點一路衝撞先手暴擊！",theme:"frost",start:[0,0,2],portal:[0,0,0],parSteps:36,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"snow"},{x:-5,z:0,w:3,d:1,y:0,style:"ice"},{x:-8,z:-1,w:3,d:3,y:0,style:"snow"},{x:3,z:0,w:3,d:1,y:0,style:"ice"},{x:6,z:-1,w:3,d:3,y:0,style:"snow"},{x:0,z:-5,w:1,d:3,y:0,style:"ice"},{x:-1,z:-9,w:3,d:4,y:0,style:"ice"},{x:-2,z:-11,w:5,d:2,y:0,style:"snow"}],platforms:[],monsters:[{id:"w4-1-m1",name:"冰晶史萊姆",x:-7,y:0,z:0,hp:18,damage:6,kind:"frost_slime"},{id:"w4-1-m2",name:"霜狼守衛",x:7,y:0,z:0,hp:20,damage:7,kind:"wolf"},{id:"w4-1-m3",name:"雪岩巨人",x:0,y:0,z:-10,hp:22,damage:7,kind:"yeti"}],chests:[{id:"w4-1-c1",x:-8,y:0,z:-1,item:"heal",requirement:{op:">=",value:4}},{id:"w4-1-c2",x:8,y:0,z:-1,item:"lucky6",requirement:{op:"==",value:6}}],traps:[{id:"w4-1-t1",kind:"spike",x:-1,y:0,z:-10,damage:4,period:3.6,phase:0},{id:"w4-1-t2",kind:"curse",x:1,y:0,z:-10,damage:0,period:4,phase:1.5}],props:[{kind:"snow_pine",x:-2,y:0,z:-2,scale:1.05},{kind:"snow_pine",x:2,y:0,z:2,scale:.95},{kind:"snowman",x:-2,y:0,z:2,scale:1},{kind:"lantern",x:2,y:0,z:-2,scale:1},{kind:"snow_pine",x:-8,y:0,z:1,scale:1.05},{kind:"snow_pine",x:8,y:0,z:1,scale:1},{kind:"ice_crystal",x:-2,y:0,z:-11,scale:1.15},{kind:"ice_crystal",x:2,y:0,z:-11,scale:1.15}]},{id:11,world:4,stageCode:"4-2",name:"裂冰極光峽谷",subtitle:"碎冰磚踩離即崩塌！借力冰柱轉彎、走單行冰道繞出極地峽谷",theme:"frost",start:[0,0,2],portal:[0,0,0],parSteps:48,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"snow"},{x:3,z:-1,w:2,d:1,y:0,style:"cracked"},{x:3,z:1,w:2,d:1,y:0,style:"ice"},{x:5,z:-2,w:3,d:4,y:0,style:"snow"},{x:-4,z:0,w:2,d:1,y:0,style:"ice"},{x:-5,z:-1,w:1,d:3,y:0,style:"snow"},{x:-8,z:-3,w:3,d:5,y:0,style:"ice"},{x:-8,z:-6,w:4,d:3,y:0,style:"snow"},{x:-5,z:-3,w:1,d:2,y:0,style:"ice"},{x:-2,z:-9,w:5,d:3,y:0,style:"snow"}],platforms:[{id:"w4-2-ferry",from:[0,0,-3],to:[0,0,-6],period:6.2,pauseAtEnds:1.4,kind:"ferry"}],monsters:[{id:"w4-2-m1",name:"冰晶史萊姆",x:6,y:0,z:-1,hp:19,damage:6,kind:"frost_slime"},{id:"w4-2-m2",name:"霜狼守衛",x:6,y:0,z:1,hp:21,damage:7,kind:"wolf"},{id:"w4-2-m3",name:"雪岩巨人",x:-6,y:0,z:-5,hp:23,damage:7,kind:"yeti"},{id:"w4-2-m4",name:"霜狼守衛",x:0,y:0,z:-8,hp:21,damage:7,kind:"wolf"}],chests:[{id:"w4-2-c1",x:7,y:0,z:0,item:"shield",requirement:{op:">=",value:4}},{id:"w4-2-c2",x:-8,y:0,z:-6,item:"heal",requirement:{op:">=",value:5}}],traps:[{id:"w4-2-t1",kind:"spike",x:-1,y:0,z:-7,damage:5,period:3.4,phase:0},{id:"w4-2-t2",kind:"curse",x:1,y:0,z:-7,damage:0,period:3.8,phase:1.2}],props:[{kind:"snow_pine",x:-2,y:0,z:2,scale:1},{kind:"snowman",x:2,y:0,z:2,scale:.95},{kind:"lantern",x:-2,y:0,z:-2,scale:1},{kind:"lantern",x:2,y:0,z:-2,scale:1},{kind:"ice_crystal",x:-8,y:0,z:-1,scale:1.2},{kind:"ice_crystal",x:-8,y:0,z:1,scale:1},{kind:"snow_pine",x:7,y:0,z:-2,scale:1.05},{kind:"ice_crystal",x:-2,y:0,z:-9,scale:1.1},{kind:"ice_crystal",x:2,y:0,z:-9,scale:1.1}]},{id:12,world:4,stageCode:"4-3",name:"寒霜冰龍殿",subtitle:"極地決戰！擊破 3 位極地守衛解除光梯，挑戰 2×2 寒霜冰龍王！",theme:"frost",start:[0,0,5],portal:[0,3,-5],parSteps:56,islands:[{x:-2,z:2,w:5,d:5,y:0,style:"snow"},{x:-4,z:4,w:2,d:1,y:0,style:"ice"},{x:-7,z:3,w:3,d:3,y:0,style:"snow"},{x:3,z:3,w:1,d:1,y:0,style:"cracked"},{x:3,z:5,w:1,d:1,y:0,style:"ice"},{x:4,z:3,w:3,d:3,y:0,style:"snow"},{x:-2,z:-5,w:4,d:6,y:3,style:"snow"},{x:-3,z:-5,w:1,d:1,y:3,style:"snow"},{x:-3,z:-4,w:1,d:4,y:3,style:"ice"},{x:-3,z:0,w:1,d:1,y:3,style:"snow"},{x:2,z:-5,w:1,d:1,y:3,style:"snow"},{x:2,z:-4,w:1,d:4,y:3,style:"ice"},{x:2,z:0,w:1,d:1,y:3,style:"snow"}],platforms:[{id:"w4-3-elev",from:[0,0,1],to:[0,3,1],period:6.4,pauseAtEnds:1.6,kind:"elevator",requiresGuardiansCleared:!0}],monsters:[{id:"w4-3-m1",name:"冰晶史萊姆",x:0,y:0,z:3,hp:19,damage:7,kind:"frost_slime"},{id:"w4-3-m2",name:"霜狼守衛",x:-6,y:0,z:4,hp:22,damage:7,kind:"wolf"},{id:"w4-3-m3",name:"雪岩巨人",x:5,y:0,z:4,hp:24,damage:8,kind:"yeti"},{id:"w4-3-boss",name:"寒霜冰龍王",bossTitle:"冰封永冬 · 極地霜龍霸主",x:-1,y:3,z:-3,footprint:2,hp:34,damage:9,kind:"boss",bossVariant:"frost_dragon",sealedUntilGuardiansCleared:!0}],chests:[{id:"w4-3-c1",x:-7,y:0,z:3,item:"heal",requirement:{op:">=",value:4}},{id:"w4-3-c2",x:-3,y:3,z:0,item:"lucky6",requirement:{op:"==",value:6}}],traps:[{id:"w4-3-t1",kind:"spike",x:-5,y:0,z:4,damage:5,period:3.5,phase:0},{id:"w4-3-t2",kind:"curse",x:1,y:3,z:-1,damage:0,period:3.7,phase:.8}],props:[{kind:"ice_crystal",x:-2,y:0,z:2,scale:1.15},{kind:"ice_crystal",x:2,y:0,z:2,scale:1.15},{kind:"snowman",x:-7,y:0,z:5,scale:1},{kind:"snow_pine",x:6,y:0,z:3,scale:1.05},{kind:"ice_crystal",x:-3,y:3,z:-5,scale:1.3},{kind:"ice_crystal",x:2,y:3,z:-5,scale:1.3},{kind:"lantern",x:2,y:3,z:0,scale:1.05}]},{id:13,world:5,stageCode:"5-1",name:"太陽符文神殿",subtitle:"點數符文機關初登場！將骰子翻到指定點數壓上符文，升起隱藏神殿橋",theme:"desert",start:[0,0,2],portal:[0,0,-9],parSteps:44,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"temple"},{x:-5,z:0,w:3,d:1,y:0,style:"temple",bridgeId:"w5-1-west"},{x:-8,z:-1,w:3,d:3,y:0,style:"sand"},{x:3,z:0,w:2,d:1,y:0,style:"sand"},{x:5,z:-1,w:3,d:3,y:0,style:"sand"},{x:0,z:-6,w:1,d:4,y:0,style:"temple",bridgeId:"w5-1-north"},{x:-2,z:-10,w:5,d:4,y:0,style:"temple"}],platforms:[],runeSwitches:[{id:"w5-1-r1",x:-2,y:0,z:0,requirement:{op:">=",value:4},bridgeId:"w5-1-west",label:"西側神橋"},{id:"w5-1-r2",x:2,y:0,z:0,requirement:{op:"==",value:6},bridgeId:"w5-1-north",label:"北側聖橋"}],monsters:[{id:"w5-1-m1",name:"沙丘蠍衛",x:-7,y:0,z:0,hp:20,damage:7,kind:"scorpion"},{id:"w5-1-m2",name:"木乃伊圖騰",x:6,y:0,z:0,hp:22,damage:7,kind:"mummy"},{id:"w5-1-m3",name:"黃金聖甲蟲",x:0,y:0,z:-8,hp:23,damage:8,kind:"scarab"}],chests:[{id:"w5-1-c1",x:-8,y:0,z:-1,item:"heal",requirement:{op:">=",value:4}},{id:"w5-1-c2",x:7,y:0,z:1,item:"shield",requirement:{op:">=",value:5}}],traps:[{id:"w5-1-t1",kind:"flame",x:4,y:0,z:0,damage:5,period:3.4,phase:0},{id:"w5-1-t2",kind:"spike",x:-1,y:0,z:-8,damage:5,period:3.5,phase:1.4}],props:[{kind:"obelisk",x:-2,y:0,z:-2,scale:1.05},{kind:"obelisk",x:2,y:0,z:-2,scale:1.05},{kind:"pillar",x:-2,y:0,z:2,scale:1},{kind:"pillar",x:2,y:0,z:2,scale:1},{kind:"palm",x:-8,y:0,z:1,scale:1.05},{kind:"palm",x:7,y:0,z:-1,scale:1},{kind:"pyramid",x:-2,y:0,z:-10,scale:1.05},{kind:"pyramid",x:2,y:0,z:-10,scale:1.05}]},{id:14,world:5,stageCode:"5-2",name:"雙星傳送金字塔",subtitle:"成對傳送陣登場！瞬移至孤島且保留頂面點數，連解符文與聖壇守衛",theme:"desert",start:[0,0,2],portal:[0,0,0],parSteps:50,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"temple"},{x:-9,z:-3,w:4,d:4,y:0,style:"sand"},{x:3,z:0,w:2,d:1,y:0,style:"temple",bridgeId:"w5-2-east"},{x:5,z:-2,w:4,d:4,y:0,style:"temple"},{x:-2,z:-10,w:5,d:4,y:0,style:"temple"}],platforms:[],runeSwitches:[{id:"w5-2-r1",x:-6,y:0,z:-3,requirement:{op:"==",value:5},bridgeId:"w5-2-east",label:"東側神殿橋"}],warpPads:[{id:"w5-2-wa1",pairId:"cyan",x:-2,y:0,z:-1,color:"cyan"},{id:"w5-2-wa2",pairId:"cyan",x:-6,y:0,z:-1,color:"cyan"},{id:"w5-2-wb1",pairId:"gold",x:8,y:0,z:-1,color:"gold"},{id:"w5-2-wb2",pairId:"gold",x:0,y:0,z:-7,color:"gold"}],monsters:[{id:"w5-2-m1",name:"沙丘蠍衛",x:-8,y:0,z:-2,hp:21,damage:7,kind:"scorpion"},{id:"w5-2-m2",name:"木乃伊圖騰",x:6,y:0,z:0,hp:23,damage:8,kind:"mummy"},{id:"w5-2-m3",name:"黃金聖甲蟲",x:0,y:0,z:-9,hp:24,damage:8,kind:"scarab"}],chests:[{id:"w5-2-c1",x:-9,y:0,z:0,item:"lucky6",requirement:{op:">=",value:4}},{id:"w5-2-c2",x:-2,y:0,z:-10,item:"heal",requirement:{op:"==",value:6}}],traps:[{id:"w5-2-t1",kind:"curse",x:7,y:0,z:1,damage:0,period:3.7,phase:.4},{id:"w5-2-t2",kind:"flame",x:0,y:0,z:-8,damage:5,period:3.3,phase:1.5}],props:[{kind:"obelisk",x:-2,y:0,z:-2,scale:1},{kind:"obelisk",x:2,y:0,z:-2,scale:1},{kind:"palm",x:-9,y:0,z:-3,scale:1},{kind:"pyramid",x:8,y:0,z:-2,scale:1},{kind:"pyramid",x:2,y:0,z:-10,scale:1.15},{kind:"lantern",x:-2,y:0,z:2,scale:1},{kind:"lantern",x:2,y:0,z:2,scale:1}]},{id:15,world:5,stageCode:"5-3",name:"太陽神斯芬克斯祭壇",subtitle:"遺跡決戰！解開符文橋、穿越傳送陣擊破守衛，挑戰 2×2 太陽神斯芬克斯！",theme:"desert",start:[0,0,5],portal:[0,3,-5],parSteps:58,islands:[{x:-2,z:2,w:5,d:5,y:0,style:"temple"},{x:-4,z:4,w:2,d:1,y:0,style:"temple",bridgeId:"w5-3-left"},{x:-7,z:3,w:3,d:3,y:0,style:"sand"},{x:4,z:3,w:3,d:3,y:0,style:"sand"},{x:-3,z:-5,w:6,d:6,y:3,style:"temple"}],platforms:[{id:"w5-3-elev",from:[0,0,1],to:[0,3,1],period:6.4,pauseAtEnds:1.6,kind:"elevator",requiresGuardiansCleared:!0}],runeSwitches:[{id:"w5-3-r1",x:-2,y:0,z:4,requirement:{op:">=",value:4},bridgeId:"w5-3-left",label:"西聖壇神橋"}],warpPads:[{id:"w5-3-w1",pairId:"east",x:2,y:0,z:4,color:"gold"},{id:"w5-3-w2",pairId:"east",x:4,y:0,z:4,color:"gold"}],monsters:[{id:"w5-3-m1",name:"沙丘蠍衛",x:0,y:0,z:3,hp:21,damage:7,kind:"scorpion"},{id:"w5-3-m2",name:"木乃伊圖騰",x:-6,y:0,z:4,hp:23,damage:8,kind:"mummy"},{id:"w5-3-m3",name:"黃金聖甲蟲",x:6,y:0,z:4,hp:24,damage:8,kind:"scarab"},{id:"w5-3-boss",name:"太陽神斯芬克斯",bossTitle:"黃金砂海 · 永恆太陽守護神",x:-1,y:3,z:-3,footprint:2,hp:36,damage:10,kind:"boss",bossVariant:"sphinx",sealedUntilGuardiansCleared:!0}],chests:[{id:"w5-3-c1",x:-7,y:0,z:3,item:"heal",requirement:{op:">=",value:5}},{id:"w5-3-c2",x:2,y:3,z:0,item:"shield",requirement:{op:"==",value:6}}],traps:[{id:"w5-3-t1",kind:"flame",x:-5,y:0,z:4,damage:5,period:3.4,phase:0},{id:"w5-3-t2",kind:"curse",x:-1,y:3,z:-1,damage:0,period:3.7,phase:1}],props:[{kind:"obelisk",x:-2,y:0,z:2,scale:1.1},{kind:"obelisk",x:2,y:0,z:2,scale:1.1},{kind:"palm",x:-7,y:0,z:5,scale:1},{kind:"palm",x:6,y:0,z:3,scale:1},{kind:"pyramid",x:-3,y:3,z:-5,scale:1.2},{kind:"pyramid",x:2,y:3,z:-5,scale:1.2},{kind:"obelisk",x:-3,y:3,z:0,scale:1.05}]},{id:16,world:6,stageCode:"6-1",name:"紅藍星橋秘境",subtitle:"紅藍切換開關初登場！踩踏水晶開關交替開啟紅橋與藍橋",theme:"crystal",start:[0,0,2],portal:[0,0,0],parSteps:46,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"crystal"},{x:-5,z:0,w:3,d:1,y:0,style:"crystal",toggleColor:"red"},{x:-8,z:-1,w:3,d:3,y:0,style:"crystal"},{x:3,z:0,w:3,d:1,y:0,style:"crystal",toggleColor:"blue"},{x:6,z:-1,w:3,d:3,y:0,style:"crystal"},{x:0,z:-5,w:1,d:3,y:0,style:"crystal",toggleColor:"blue"},{x:-2,z:-9,w:5,d:4,y:0,style:"crystal"}],platforms:[],toggleSwitches:[{id:"w6-1-sw1",x:0,y:0,z:-2},{id:"w6-1-sw2",x:6,y:0,z:1}],monsters:[{id:"w6-1-m1",name:"水晶魔像",x:-7,y:0,z:0,hp:22,damage:7,kind:"crystal_golem"},{id:"w6-1-m2",name:"暗影法師",x:7,y:0,z:0,hp:21,damage:8,kind:"mage"},{id:"w6-1-m3",name:"星靈守衛",x:0,y:0,z:-7,hp:23,damage:8,kind:"star_wisp"}],chests:[{id:"w6-1-c1",x:-8,y:0,z:-1,item:"heal",requirement:{op:">=",value:4}},{id:"w6-1-c2",x:2,y:0,z:-9,item:"lucky6",requirement:{op:"==",value:6}}],traps:[{id:"w6-1-t1",kind:"curse",x:-1,y:0,z:-7,damage:0,period:3.8,phase:0},{id:"w6-1-t2",kind:"spike",x:1,y:0,z:-7,damage:5,period:3.5,phase:1.5}],props:[{kind:"glow_mushroom",x:-2,y:0,z:2,scale:1.05},{kind:"glow_mushroom",x:2,y:0,z:2,scale:.95},{kind:"rune_ring",x:-2,y:0,z:-2,scale:1},{kind:"rune_ring",x:2,y:0,z:-2,scale:1},{kind:"glow_mushroom",x:-8,y:0,z:1,scale:1.05},{kind:"crystal_cluster",x:8,y:0,z:-1,scale:1.1},{kind:"crystal_cluster",x:-2,y:0,z:-9,scale:1.2}]},{id:17,world:6,stageCode:"6-2",name:"幻晶迷宮迴廊",subtitle:"全機關綜合考驗！滑冰、紫晶傳送陣、紅藍星橋與點數符文聯動解謎",theme:"crystal",start:[0,0,2],portal:[0,0,0],parSteps:54,islands:[{x:-2,z:-2,w:5,d:5,y:0,style:"crystal"},{x:-5,z:0,w:3,d:1,y:0,style:"ice"},{x:-8,z:-1,w:3,d:3,y:0,style:"crystal"},{x:3,z:0,w:2,d:1,y:0,style:"crystal",toggleColor:"blue"},{x:5,z:-1,w:3,d:3,y:0,style:"crystal"},{x:0,z:-5,w:1,d:3,y:0,style:"crystal",bridgeId:"w6-2-north"},{x:-2,z:-9,w:5,d:4,y:0,style:"crystal"}],platforms:[],runeSwitches:[{id:"w6-2-r1",x:-1,y:0,z:-2,requirement:{op:"==",value:6},bridgeId:"w6-2-north",label:"星穹密橋"}],toggleSwitches:[{id:"w6-2-sw1",x:1,y:0,z:-2}],warpPads:[{id:"w6-2-w1",pairId:"violet",x:-8,y:0,z:1,color:"violet"},{id:"w6-2-w2",pairId:"violet",x:7,y:0,z:1,color:"violet"}],monsters:[{id:"w6-2-m1",name:"暗影法師",x:-7,y:0,z:0,hp:22,damage:8,kind:"mage"},{id:"w6-2-m2",name:"水晶魔像",x:6,y:0,z:0,hp:24,damage:8,kind:"crystal_golem"},{id:"w6-2-m3",name:"星靈守衛",x:0,y:0,z:-7,hp:25,damage:9,kind:"star_wisp"}],chests:[{id:"w6-2-c1",x:7,y:0,z:-1,item:"shield",requirement:{op:">=",value:4}},{id:"w6-2-c2",x:-2,y:0,z:-9,item:"heal",requirement:{op:">=",value:5}}],traps:[{id:"w6-2-t1",kind:"curse",x:0,y:0,z:-6,damage:0,period:3.6,phase:.5},{id:"w6-2-t2",kind:"spring",x:5,y:0,z:-1,damage:3,period:3.5,phase:1.4}],props:[{kind:"crystal_cluster",x:-2,y:0,z:2,scale:1.1},{kind:"crystal_cluster",x:2,y:0,z:2,scale:1.1},{kind:"glow_mushroom",x:-8,y:0,z:-1,scale:1.05},{kind:"rune_ring",x:2,y:0,z:-9,scale:1.15},{kind:"glow_mushroom",x:-2,y:0,z:-2,scale:.95},{kind:"glow_mushroom",x:2,y:0,z:-2,scale:.95}]},{id:18,world:6,stageCode:"6-3",name:"星界骰皇聖殿",subtitle:"最終大決戰！破解星橋與符文、擊破 3 位星界守衛，迎戰 2×2 星界骰皇！",theme:"crystal",start:[0,0,5],portal:[0,3,-5],parSteps:64,islands:[{x:-2,z:2,w:5,d:5,y:0,style:"crystal"},{x:-4,z:4,w:2,d:1,y:0,style:"crystal",toggleColor:"red"},{x:-7,z:3,w:3,d:3,y:0,style:"crystal"},{x:3,z:4,w:2,d:1,y:0,style:"crystal",bridgeId:"w6-3-right"},{x:5,z:3,w:3,d:3,y:0,style:"crystal"},{x:-3,z:-5,w:6,d:6,y:3,style:"crystal"}],platforms:[{id:"w6-3-elev",from:[0,0,1],to:[0,3,1],period:6.4,pauseAtEnds:1.6,kind:"elevator",requiresGuardiansCleared:!0}],toggleSwitches:[{id:"w6-3-sw1",x:-2,y:0,z:6}],runeSwitches:[{id:"w6-3-r1",x:2,y:0,z:6,requirement:{op:">=",value:5},bridgeId:"w6-3-right",label:"東翼星橋"}],warpPads:[{id:"w6-3-w1",pairId:"throne",x:-3,y:3,z:0,color:"cyan"},{id:"w6-3-w2",pairId:"throne",x:2,y:3,z:0,color:"cyan"}],monsters:[{id:"w6-3-m1",name:"水晶魔像",x:0,y:0,z:3,hp:23,damage:8,kind:"crystal_golem"},{id:"w6-3-m2",name:"暗影法師",x:-6,y:0,z:4,hp:23,damage:8,kind:"mage"},{id:"w6-3-m3",name:"星靈守衛",x:6,y:0,z:4,hp:25,damage:9,kind:"star_wisp"},{id:"w6-3-boss",name:"星界骰皇",bossTitle:"萬象終焉 · 星辰命運支配者",x:-1,y:3,z:-3,footprint:2,hp:38,damage:10,kind:"boss",bossVariant:"astral_king",sealedUntilGuardiansCleared:!0}],chests:[{id:"w6-3-c1",x:-7,y:0,z:3,item:"heal",requirement:{op:">=",value:5}},{id:"w6-3-c2",x:-3,y:3,z:-5,item:"lucky6",requirement:{op:"==",value:6}},{id:"w6-3-c3",x:2,y:3,z:-5,item:"shield",requirement:{op:">=",value:5}}],traps:[{id:"w6-3-t1",kind:"flame",x:-5,y:0,z:4,damage:6,period:3.3,phase:0},{id:"w6-3-t2",kind:"curse",x:1,y:3,z:-1,damage:0,period:3.6,phase:.9}],props:[{kind:"crystal_cluster",x:-2,y:0,z:2,scale:1.2},{kind:"crystal_cluster",x:2,y:0,z:2,scale:1.2},{kind:"glow_mushroom",x:-7,y:0,z:5,scale:1.05},{kind:"glow_mushroom",x:7,y:0,z:3,scale:1.05},{kind:"rune_ring",x:-3,y:3,z:-3,scale:1.15},{kind:"rune_ring",x:2,y:3,z:-3,scale:1.15}]}],_r={1:[[.5,.5]],2:[[.29,.29],[.71,.71]],3:[[.28,.28],[.5,.5],[.72,.72]],4:[[.29,.29],[.71,.29],[.29,.71],[.71,.71]],5:[[.28,.28],[.72,.28],[.5,.5],[.28,.72],[.72,.72]],6:[[.29,.26],[.71,.26],[.29,.5],[.71,.5],[.29,.74],[.71,.74]]};function Xc(s,e,t,n,i,r=.88){const a=new Uint8Array(s*s*4),o=e.map(([v,x])=>[v*s,x*s]),l=t*1.18,c=1/t,h=s*.085,d=s*.5-h;for(let v=0;v<s;v++){const x=s-1-v;for(let y=0;y<s;y++){let T=0,E=0;const P=Math.abs(y-s*.5)-d,D=Math.abs(x-s*.5)-d;if(P>0&&P<h*.65){const O=P/(h*.65),F=Math.sin(O*Math.PI)*.14;T+=y<s*.5?-F:F}if(D>0&&D<h*.65){const O=D/(h*.65),F=Math.sin(O*Math.PI)*.14;E+=x<s*.5?F:-F}for(let O=0;O<o.length;O++){const F=o[O][0],Y=o[O][1],Z=y-F,$=x-Y,ae=Z*Z+$*$;if(ae>=l*l)continue;const G=Math.sqrt(ae);if(G<t){const le=G*c,k=r*le*Math.pow(Math.max(.06,1-le*le*.82),-.35);if(G>.001){const Q=Z/G,we=$/G;T=-Q*k,E=we*k}}else{const le=(G-t)/(l-t),k=r*.36*(1-le)*(1-le),Q=Z/G,we=$/G;T=-Q*k,E=we*k}break}const M=T*T+E*E;let w=1;if(M>.88){const O=Math.sqrt(.88/M);T*=O,E*=O,w=Math.sqrt(.12)}else w=Math.sqrt(1-M);const L=(v*s+y)*4;a[L]=Math.round((T*.5+.5)*255),a[L+1]=Math.round((E*.5+.5)*255),a[L+2]=Math.round((w*.5+.5)*255),a[L+3]=255}}const u=new au(a,s,s,ln);u.colorSpace=Tn,u.anisotropy=4,u.needsUpdate=!0;const f=document.createElement("canvas");f.width=s,f.height=s;const g=f.getContext("2d"),_=Math.round(n*255),m=Math.round(i*255);g.fillStyle=`rgb(${_},${_},${_})`,g.fillRect(0,0,s,s);for(const[v,x]of o){const y=g.createRadialGradient(v,x,t*.1,v,x,t*1.15);y.addColorStop(0,`rgb(${m},${m},${m})`),y.addColorStop(.82,`rgb(${Math.min(255,m+18)},${Math.min(255,m+18)},${Math.min(255,m+18)})`),y.addColorStop(1,`rgb(${_},${_},${_})`),g.fillStyle=y,g.beginPath(),g.arc(v,x,t*1.15,0,Math.PI*2),g.fill()}const p=new Vn(f);return p.anisotropy=4,{normalMap:u,roughnessMap:p}}function Yc(s,e,t,n,i){const r=s.createLinearGradient(e-n*1.12,t-n*1.12,e+n*1.12,t+n*1.12);r.addColorStop(0,i.rimDark),r.addColorStop(.46,"rgba(0,0,0,0)"),r.addColorStop(1,i.rimLight),s.fillStyle=r,s.beginPath(),s.arc(e,t,n*1.14,0,Math.PI*2),s.fill(),s.save(),s.beginPath(),s.arc(e,t,n,0,Math.PI*2),s.clip();const a=s.createRadialGradient(e+n*.28,t+n*.3,n*.08,e,t,n*1.18);a.addColorStop(0,i.floorBounce),a.addColorStop(.52,i.midFill),a.addColorStop(1,i.deepWall),s.fillStyle=a,s.fillRect(e-n-2,t-n-2,(n+2)*2,(n+2)*2);const o=s.createLinearGradient(e-n,t-n,e+n*.55,t+n*.55);o.addColorStop(0,"rgba(0, 0, 0, 0.54)"),o.addColorStop(.42,"rgba(0, 0, 0, 0.14)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=o,s.fillRect(e-n-2,t-n-2,(n+2)*2,(n+2)*2),s.strokeStyle=i.crescent,s.lineWidth=Math.max(2.2,n*.13),s.lineCap="round",s.beginPath(),s.arc(e,t,n*.78,Math.PI*.08,Math.PI*.44),s.stroke(),s.strokeStyle="rgba(0, 0, 0, 0.24)",s.lineWidth=2,s.beginPath(),s.arc(e,t,n-.5,0,Math.PI*2),s.stroke(),s.restore()}function rg(s){const t=document.createElement("canvas");t.width=384,t.height=384;const n=t.getContext("2d"),i=n.createRadialGradient(384*.44,384*.4,384*.06,384*.5,384*.5,384*.74);i.addColorStop(0,"#fffef9"),i.addColorStop(.58,"#f8f2e4"),i.addColorStop(.86,"#eadec9"),i.addColorStop(1,"#d9c8ac"),n.fillStyle=i,n.fillRect(0,0,384,384);const r=28,a=44;n.strokeStyle="rgba(155, 130, 96, 0.22)",n.lineWidth=4,n.beginPath(),n.roundRect(r,r,384-r*2,384-r*2,a),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.65)",n.lineWidth=2.5,n.beginPath(),n.roundRect(r+4,r+4,384-(r+4)*2,384-(r+4)*2,a-3),n.stroke();const o=_r[s]??_r[1],l=s===1?50:30,h=s===1||s===4?{rimLight:"rgba(255, 255, 255, 0.85)",rimDark:"rgba(110, 74, 48, 0.34)",deepWall:"#6b0d09",midFill:"#c9261e",floorBounce:"#f24f42",crescent:"rgba(255, 206, 198, 0.48)"}:{rimLight:"rgba(255, 255, 255, 0.85)",rimDark:"rgba(105, 86, 62, 0.34)",deepWall:"#090d14",midFill:"#1c2636",floorBounce:"#3b4a62",crescent:"rgba(205, 224, 250, 0.36)"};for(const[g,_]of o)Yc(n,g*384,_*384,l,h);const d=new Vn(t);d.colorSpace=Ct,d.anisotropy=4;const{normalMap:u,roughnessMap:f}=Xc(384,o,l,.24,.12,.92);return{map:d,normalMap:u,roughnessMap:f}}function ag(s){const t=document.createElement("canvas");t.width=384,t.height=384;const n=t.getContext("2d"),i=n.createRadialGradient(384*.4,384*.34,384*.06,384*.5,384*.5,384*.76);i.addColorStop(0,"#c2f3ff"),i.addColorStop(.42,"#4cc4ff"),i.addColorStop(.8,"#1d82e0"),i.addColorStop(1,"#1253a8"),n.fillStyle=i,n.fillRect(0,0,384,384),n.save(),n.translate(384*.25,384*.16),n.rotate(-.32);const r=n.createRadialGradient(0,0,2,0,0,384*.19);r.addColorStop(0,"rgba(255, 255, 255, 0.58)"),r.addColorStop(.65,"rgba(220, 246, 255, 0.24)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,384*.19,384*.08,0,0,Math.PI*2),n.fill(),n.restore();const a=[[.82,.16,15],[.87,.24,8],[.16,.83,13],[.24,.87,7],[.84,.82,11],[.15,.2,9],[.5,.13,7],[.52,.87,8]];for(const[_,m,p]of a){const v=_*384,x=m*384,y=n.createRadialGradient(v-p*.3,x-p*.3,1,v,x,p);y.addColorStop(0,"rgba(240, 252, 255, 0.56)"),y.addColorStop(.7,"rgba(182, 236, 255, 0.24)"),y.addColorStop(1,"rgba(14, 72, 148, 0.22)"),n.fillStyle=y,n.beginPath(),n.arc(v,x,p,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255, 255, 255, 0.82)",n.beginPath(),n.arc(v-p*.32,x-p*.32,p*.26,0,Math.PI*2),n.fill()}const o=22;n.strokeStyle="rgba(220, 248, 255, 0.78)",n.lineWidth=5.5,n.beginPath(),n.roundRect(o,o,384-o*2,384-o*2,42),n.stroke(),n.strokeStyle="rgba(10, 52, 112, 0.32)",n.lineWidth=2.5,n.beginPath(),n.roundRect(o+6,o+6,384-(o+6)*2,384-(o+6)*2,36),n.stroke();const l=_r[s]??_r[1],c=s===1?50:30,d=s===1||s===4?{rimLight:"rgba(226, 248, 255, 0.9)",rimDark:"rgba(8, 38, 92, 0.48)",deepWall:"#330308",midFill:"#961020",floorBounce:"#db273a",crescent:"rgba(255, 206, 214, 0.62)"}:{rimLight:"rgba(226, 248, 255, 0.9)",rimDark:"rgba(6, 28, 72, 0.5)",deepWall:"#030a1c",midFill:"#0a1e47",floorBounce:"#183d82",crescent:"rgba(186, 232, 255, 0.56)"};for(const[_,m]of l)n.fillStyle="rgba(224, 248, 255, 0.46)",n.beginPath(),n.arc(_*384,m*384,c*1.13,0,Math.PI*2),n.fill(),Yc(n,_*384,m*384,c,d);const u=new Vn(t);u.colorSpace=Ct,u.anisotropy=4;const{normalMap:f,roughnessMap:g}=Xc(384,l,c,.08,.16,.9);return{map:u,normalMap:f,roughnessMap:g}}function lo(s="classic"){return[3,4,6,1,5,2].map(t=>{if(s==="slime"){const{map:a,normalMap:o,roughnessMap:l}=ag(t);return new ro({map:a,normalMap:o,normalScale:new Ne(1.42,1.42),roughnessMap:l,roughness:.9,metalness:.03,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.82,emissive:new Ke(165063),emissiveIntensity:.14})}const{map:n,normalMap:i,roughnessMap:r}=rg(t);return new ro({map:n,normalMap:i,normalScale:new Ne(1.48,1.48),roughnessMap:r,roughness:.92,metalness:.03,clearcoat:.76,clearcoatRoughness:.14})})}function qc(s){const e=new ct,t=new R(new vt(.32,16,12),new ro({color:9691903,emissive:2463475,emissiveIntensity:.88,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.05}));t.scale.set(1.08,.92,1.08),t.renderOrder=1,e.add(t);const n=new B({color:15137279,emissive:3718648,emissiveIntensity:.45,roughness:.1,transparent:!0,opacity:.78}),i=[[.34,.24,.2,.095],[-.3,.28,-.22,.08],[.22,-.3,-.28,.075],[-.32,-.22,.26,.085],[.06,.38,-.1,.065]];for(const[r,a,o,l]of i){const c=new R(new vt(l,10,8),n);c.position.set(r,a,o),c.renderOrder=1,t.add(c)}return e.visible=!1,{slimeGroup:e,slimeCore:t}}function Mt(s,e,t){const i=document.createElement("canvas");i.width=128,i.height=128;const r=i.getContext("2d");r.fillStyle=s,r.fillRect(0,0,128,128),r.fillStyle=e;for(let o=0;o<28;o++){const l=o*37%108+10,c=o*53%108+10,h=o%3+2;r.globalAlpha=.22,r.beginPath(),r.arc(l,c,h,0,Math.PI*2),r.fill()}r.globalAlpha=1,r.strokeStyle=t,r.lineWidth=5,r.strokeRect(4,4,120,120),r.strokeStyle="rgba(255, 255, 255, 0.24)",r.lineWidth=2,r.beginPath(),r.moveTo(7,121),r.lineTo(7,7),r.lineTo(121,7),r.stroke();const a=new Vn(i);return a.colorSpace=Ct,a.anisotropy=4,a}const re=2,$c={meadow:{skyTop:5944053,skyHorizon:14283519,fog:13363962,water:2529732,waterHighlight:6474992,sunColor:16774880,sunIntensity:1.55,hemiSky:10410239,hemiGround:7180126,cliff:9139035,cliffDeep:6442814},sunset:{skyTop:14183257,skyHorizon:16766878,fog:16240544,water:2518154,waterHighlight:15967083,sunColor:16768944,sunIntensity:1.65,hemiSky:16762514,hemiGround:7360839,cliff:10249549,cliffDeep:6897458},sky:{skyTop:3903210,skyHorizon:16771266,fog:14675711,water:15135743,waterHighlight:16777215,waterEmissive:7252192,waterEmissiveIntensity:.22,sunColor:16774358,sunIntensity:1.65,hemiSky:14282239,hemiGround:8032952,cliff:9346229,cliffDeep:6122373,cloudColor:16776696,cloudOpacity:.9},dungeon:{skyTop:1708070,skyHorizon:6496036,fog:3544093,water:14235678,waterHighlight:16747546,waterEmissive:16729344,waterEmissiveIntensity:.78,sunColor:16763030,sunIntensity:1.4,hemiSky:14060670,hemiGround:5513758,cliff:3682882,cliffDeep:2104105,cloudColor:4860984,cloudOpacity:.35},frost:{skyTop:1454683,skyHorizon:9167095,fog:10279922,water:2846627,waterHighlight:12251903,waterEmissive:1990801,waterEmissiveIntensity:.26,sunColor:15399167,sunIntensity:1.58,hemiSky:12381951,hemiGround:5403796,cliff:7245736,cliffDeep:4546680,cloudColor:15661567,cloudOpacity:.74},desert:{skyTop:12869161,skyHorizon:16769699,fog:16043918,water:14064462,waterHighlight:16108666,waterEmissive:9064982,waterEmissiveIntensity:.14,sunColor:16770739,sunIntensity:1.72,hemiSky:16766878,hemiGround:9198642,cliff:11761728,cliffDeep:8145955,cloudColor:16773584,cloudOpacity:.55},crystal:{skyTop:1183022,skyHorizon:4992384,fog:2824786,water:2693209,waterHighlight:10252031,waterEmissive:5646553,waterEmissiveIntensity:.44,sunColor:15128319,sunIntensity:1.48,hemiSky:11967743,hemiGround:4138091,cliff:4600427,cliffDeep:2496578,cloudColor:9401558,cloudOpacity:.34}};function Fn(s,e){return`${s},${e}`}function og(s){const e=new vt(120,24,16),t=document.createElement("canvas");t.width=4,t.height=256;const n=t.getContext("2d"),i=`#${s.skyTop.toString(16).padStart(6,"0")}`,r=`#${s.skyHorizon.toString(16).padStart(6,"0")}`,a=n.createLinearGradient(0,0,0,256);a.addColorStop(0,i),a.addColorStop(.52,r),a.addColorStop(1,r),n.fillStyle=a,n.fillRect(0,0,4,256);const o=new Vn(t);o.colorSpace=Ct;const l=new It({map:o,side:Yt,fog:!1});return new R(e,l)}function lg(s){const e=new ct,t=s.scale??1;if(e.scale.setScalar(t),s.kind==="tree"){const n=new R(new et(.16,.24,.9,6),new B({color:8081973,roughness:.9}));n.position.y=.45,n.castShadow=!0,e.add(n);const i=new B({color:3906396,roughness:.78,flatShading:!0}),r=new R(new Xe(.78,1.25,7),i);r.position.y=1.3,r.castShadow=!0,e.add(r);const a=new R(new Xe(.56,1,7),new B({color:5093487,roughness:.75,flatShading:!0}));a.position.y=1.95,a.castShadow=!0,e.add(a)}else if(s.kind==="bush"){const n=new B({color:5092715,roughness:.8,flatShading:!0}),i=new R(new Lt(.52,0),n);i.position.set(0,.36,0),i.castShadow=!0,e.add(i);const r=new R(new Lt(.36,0),n);r.position.set(.32,.26,.18),r.castShadow=!0,e.add(r)}else if(s.kind==="rock"){const n=new B({color:9147806,roughness:.88,flatShading:!0}),i=new R(new Lt(.58,0),n);i.position.set(0,.35,0),i.scale.set(1.1,.78,.95),i.castShadow=!0,e.add(i);const r=new R(new Lt(.34,0),n);r.position.set(-.36,.22,.24),r.castShadow=!0,e.add(r)}else if(s.kind==="lantern"){const n=new R(new et(.08,.12,1.4,6),new B({color:4541785,roughness:.6,metalness:.3}));n.position.y=.7,n.castShadow=!0,e.add(n);const i=new R(new ft(.28,0),new B({color:16768928,emissive:16754237,emissiveIntensity:1.4,roughness:.2}));i.position.y=1.55,e.add(i);const r=new R(new Xe(.36,.26,6),new B({color:3488839,roughness:.5,metalness:.35}));r.position.y=1.85,e.add(r)}else if(s.kind==="pillar"){const n=new R(new ye(.95,.26,.95),new B({color:14212326,roughness:.55}));n.position.y=.13,n.castShadow=!0,e.add(n);const i=new R(new et(.32,.36,1.9,8),new B({color:15462133,roughness:.45}));i.position.y=1.15,i.castShadow=!0,e.add(i);const r=new R(new ft(.32,0),new B({color:9230847,emissive:3903231,emissiveIntensity:.85,roughness:.18}));r.position.y=2.45,e.add(r)}else if(s.kind==="snow_pine"){const n=new R(new et(.14,.22,.85,6),new B({color:6374451,roughness:.9}));n.position.y=.42,n.castShadow=!0,e.add(n);const i=new B({color:2517859,roughness:.78,flatShading:!0}),r=new B({color:15792639,roughness:.55,flatShading:!0}),a=new R(new Xe(.76,1.15,7),i);a.position.y=1.2,a.castShadow=!0,e.add(a);const o=new R(new Xe(.56,.95,7),i);o.position.y=1.78,o.castShadow=!0,e.add(o);const l=new R(new Xe(.4,.52,7),r);l.position.y=2.18,e.add(l)}else if(s.kind==="ice_crystal"){const n=new B({color:9104127,emissive:2463464,emissiveIntensity:.48,roughness:.16,metalness:.12,flatShading:!0}),i=new R(new Xe(.44,2,5),n);i.position.y=1,i.castShadow=!0,e.add(i);const r=new R(new Xe(.28,1.25,5),n);r.position.set(-.34,.58,.12),r.rotation.z=.28,r.castShadow=!0,e.add(r);const a=new R(new Xe(.24,1.05,5),n);a.position.set(.32,.48,-.14),a.rotation.z=-.32,e.add(a)}else if(s.kind==="snowman"){const n=new B({color:16055295,roughness:.65}),i=new R(new vt(.48,12,10),n);i.position.y=.44,i.castShadow=!0,e.add(i);const r=new R(new vt(.34,12,10),n);r.position.y=1.04,r.castShadow=!0,e.add(r);const a=new R(new pt(.28,.075,8,16),new B({color:15087942,roughness:.7}));a.rotation.x=Math.PI/2,a.position.y=.8,e.add(a);const o=new R(new Xe(.06,.26,6),new B({color:16743196,roughness:.5}));o.rotation.x=Math.PI/2,o.position.set(0,1.04,.36),e.add(o);const l=new R(new et(.2,.22,.32,8),new B({color:2372679,roughness:.6}));l.position.y=1.46,e.add(l)}else if(s.kind==="palm"){const n=new B({color:10251070,roughness:.88,flatShading:!0});for(let r=0;r<4;r++){const a=new R(new et(.14-r*.015,.19-r*.015,.48,6),n);a.position.set(r*.06,.24+r*.44,0),a.rotation.z=-.08*r,a.castShadow=!0,e.add(a)}const i=new B({color:4040790,roughness:.72,flatShading:!0});for(let r=0;r<5;r++){const a=r/5*Math.PI*2,o=new R(new ye(.92,.09,.32),i);o.position.set(.2+Math.cos(a)*.46,1.92,Math.sin(a)*.46),o.rotation.y=-a,o.rotation.z=-.34,o.castShadow=!0,e.add(o)}}else if(s.kind==="pyramid"){const n=new B({color:14460245,roughness:.78,flatShading:!0}),i=new B({color:16765266,emissive:12745492,emissiveIntensity:.42,roughness:.28,metalness:.45}),r=new R(new Xe(.86,1.5,4),n);r.position.y=.75,r.rotation.y=Math.PI/4,r.castShadow=!0,e.add(r);const a=new R(new Xe(.26,.45,4),i);a.position.y=1.38,a.rotation.y=Math.PI/4,e.add(a)}else if(s.kind==="obelisk"){const n=new B({color:13211218,roughness:.65,flatShading:!0}),i=new B({color:16766287,emissive:15111444,emissiveIntensity:.55,roughness:.25,metalness:.5}),r=new R(new ye(.76,.28,.76),n);r.position.y=.14,r.castShadow=!0,e.add(r);const a=new R(new et(.18,.3,1.95,4),n);a.position.y=1.22,a.rotation.y=Math.PI/4,a.castShadow=!0,e.add(a);const o=new R(new Xe(.22,.42,4),i);o.position.y=2.38,o.rotation.y=Math.PI/4,e.add(o);const l=new R(new pt(.32,.04,8,16),new B({color:3718648,emissive:959977,emissiveIntensity:1.2}));l.rotation.x=Math.PI/2,l.position.y=1.35,e.add(l)}else if(s.kind==="glow_mushroom"){const n=new R(new et(.18,.26,.95,8),new B({color:14272757,roughness:.65}));n.position.y=.48,n.castShadow=!0,e.add(n);const i=new R(new vt(.72,12,8,0,Math.PI*2,0,Math.PI*.58),new B({color:9133302,emissive:7153881,emissiveIntensity:.65,roughness:.32,flatShading:!0}));i.position.y=.85,i.castShadow=!0,e.add(i);const r=new B({color:6813183,emissive:2282478,emissiveIntensity:1.4});for(const[a,o,l]of[[.36,1.32,.22],[-.34,1.28,.24],[.06,1.48,-.28]]){const c=new R(new vt(.1,6,6),r);c.position.set(a,o,l),e.add(c)}}else if(s.kind==="crystal_cluster"){const n=new B({color:12616956,emissive:9647082,emissiveIntensity:.72,roughness:.16,metalness:.18,flatShading:!0}),i=new R(new ft(.5,0),n);i.scale.set(.78,1.95,.78),i.position.y=.98,i.castShadow=!0,e.add(i);const r=new R(new ft(.36,0),n);r.scale.set(.75,1.55,.75),r.position.set(-.36,.62,.16),r.rotation.z=.36,e.add(r);const a=new R(new ft(.3,0),n);a.scale.set(.75,1.4,.75),a.position.set(.34,.54,-.18),a.rotation.z=-.34,e.add(a)}else if(s.kind==="rune_ring"){const n=new R(new et(.46,.58,.36,8),new B({color:3877987,roughness:.55}));n.position.y=.18,n.castShadow=!0,e.add(n);const i=new R(new pt(.62,.06,8,20),new B({color:16766287,emissive:16096779,emissiveIntensity:1.05,metalness:.5}));i.position.y=1.25,e.add(i);const r=new R(new ft(.28,0),new B({color:8186111,emissive:3718648,emissiveIntensity:1.45}));r.position.y=1.25,e.add(r)}return e}function cg(s){const e=new ct,t=new ct;e.add(t);const n=s.footprint??1,i=new B({color:16777215,roughness:.2}),r=new B({color:1448226,roughness:.2}),a=(c,h,d,u=1)=>{for(const f of[-1,1]){const g=new R(new vt(.16*u,10,10),i);g.position.set(f*d,c,h),t.add(g);const _=new R(new vt(.08*u,8,8),r);_.position.set(f*d,c,h+.11*u),t.add(_)}};if(s.kind==="slime"){const c=new R(new vt(.68,16,14),new B({color:3921034,emissive:1199409,emissiveIntensity:.22,roughness:.2,metalness:.05}));c.scale.set(1.06,.86,1.06),c.position.y=.56,c.castShadow=!0,t.add(c),a(.65,.58,.24,1);const h=new R(new et(.035,.045,.28,6),new B({color:2529624,roughness:.6}));h.position.set(0,1.24,0),t.add(h);const d=new R(new vt(.16,8,8),new B({color:6809731,roughness:.4}));d.scale.set(1.3,.35,.75),d.position.set(.14,1.38,0),d.rotation.z=.35,t.add(d)}else if(s.kind==="crab"){const c=new B({color:15226181,roughness:.35,metalness:.15,flatShading:!0}),h=new B({color:12071976,roughness:.5}),d=new R(new Lt(.66,0),c);d.scale.set(1.18,.68,.96),d.position.y=.52,d.castShadow=!0,t.add(d);for(const u of[-1,1]){const f=new R(new et(.05,.06,.3,6),h);f.position.set(u*.26,.92,.36),f.rotation.z=-u*.15,t.add(f);const g=new R(new vt(.13,10,10),i);g.position.set(u*.29,1.08,.4),t.add(g);const _=new R(new vt(.065,8,8),r);_.position.set(u*.29,1.08,.5),t.add(_);const m=new R(new ye(.24,.18,.38),h);m.position.set(u*.68,.58,.32),m.rotation.y=-u*.4,t.add(m);const p=new R(new vt(.28,10,10),c);p.scale.set(.95,.72,1.25),p.position.set(u*.78,.78,.56),p.castShadow=!0,t.add(p);for(let v=-1;v<=1;v++){const x=new R(new et(.05,.04,.42,5),h);x.position.set(u*.74,.24,v*.26),x.rotation.z=u*.65,t.add(x)}}}else if(s.kind==="totem"){const c=new B({color:14264428,roughness:.78,flatShading:!0}),h=new B({color:2536873,emissive:1006679,emissiveIntensity:.35,roughness:.38}),d=new B({color:16770155,emissive:16752410,emissiveIntensity:1.7}),u=new R(new et(.46,.52,1.38,8),c);u.position.y=.86,u.castShadow=!0,t.add(u);const f=new R(new et(.51,.51,.24,8),h);f.position.y=1.32,t.add(f);for(const _ of[-1,1]){const m=new R(new ye(.46,.3,.14),h);m.position.set(_*.66,1.05,0),m.rotation.z=_*.28,m.castShadow=!0,t.add(m);const p=new R(new ye(.18,.13,.12),d);p.position.set(_*.18,1,.44),p.rotation.z=-_*.2,t.add(p)}const g=new R(new Xe(.26,.44,5),h);g.position.set(0,1.74,0),t.add(g)}else if(s.kind==="golem"){const c=new R(new Lt(.7,0),new B({color:8094612,roughness:.82,flatShading:!0}));c.position.y=.76,c.castShadow=!0,t.add(c);const h=new R(new ye(.76,.22,.24),new B({color:2238e3,roughness:.4}));h.position.set(0,.85,.54),t.add(h);const d=new B({color:16758344,emissive:16744473,emissiveIntensity:1.5});for(const u of[-1,1]){const f=new R(new ye(.18,.11,.1),d);f.position.set(u*.2,.85,.65),t.add(f);const g=new R(new Lt(.28,0),new B({color:6450044,roughness:.85,flatShading:!0}));g.position.set(u*.88,.52,.14),g.castShadow=!0,t.add(g)}}else if(s.kind==="wisp"){const c=new B({color:10086911,emissive:3718648,emissiveIntensity:.85,roughness:.16}),h=new B({color:16765785,emissive:12744707,emissiveIntensity:.4,roughness:.25,metalness:.72}),d=new R(new ft(.56,1),c);d.position.y=.96,d.castShadow=!0,t.add(d);const u=new R(new pt(.74,.065,8,24),h);u.position.y=.96,u.rotation.x=Math.PI*.38,u.rotation.y=.3,t.add(u);const f=new B({color:16775399,emissive:12248829,emissiveIntensity:.45,roughness:.25});for(const g of[-1,1]){const _=new R(new Xe(.24,.72,4),f);_.position.set(g*.68,1.08,-.14),_.rotation.z=-g*1.15,t.add(_)}a(.96,.48,.19,.9)}else if(s.kind==="sentinel"){const c=new B({color:15134456,roughness:.26,metalness:.65}),h=new B({color:16171843,roughness:.28,metalness:.75}),d=new B({color:8246268,emissive:959977,emissiveIntensity:1.6}),u=new R(new et(.42,.56,.98,8),c);u.position.y=.58,u.castShadow=!0,t.add(u);const f=new R(new ye(.76,.2,.68),h);f.position.y=.78,t.add(f);const g=new R(new ft(.44,1),c);g.position.y=1.3,g.castShadow=!0,t.add(g);const _=new R(new ye(.14,.42,.54),h);_.position.set(0,1.66,-.04),t.add(_);for(const v of[-1,1]){const x=new R(new ye(.16,.08,.08),d);x.position.set(v*.15,1.28,.36),t.add(x);const y=new R(new ye(.72,.38,.1),c);y.position.set(v*.74,1.02,-.24),y.rotation.z=v*.42,y.rotation.y=-v*.28,y.castShadow=!0,t.add(y)}const m=new R(new et(.05,.05,1.85,6),h);m.position.set(.68,1.02,.22),t.add(m);const p=new R(new Xe(.14,.42,4),d);p.position.set(.68,2.04,.22),t.add(p)}else if(s.kind==="imp"){const c=new B({color:14236504,emissive:6033183,emissiveIntensity:.3,roughness:.38,flatShading:!0}),h=new B({color:3874619,roughness:.55,flatShading:!0}),d=new B({color:16773240,emissive:16754176,emissiveIntensity:1.9}),u=new R(new Lt(.54,0),c);u.scale.set(.95,1.12,.9),u.position.y=.78,u.castShadow=!0,t.add(u);for(const g of[-1,1]){const _=new R(new Xe(.12,.46,5),h);_.position.set(g*.28,1.42,.05),_.rotation.z=-g*.45,t.add(_);const m=new R(new ye(.18,.1,.08),d);m.position.set(g*.18,.9,.45),m.rotation.z=g*.28,t.add(m);const p=new R(new Xe(.34,.78,3),h);p.position.set(g*.68,.94,-.2),p.rotation.z=-g*1.15,p.rotation.y=g*.25,p.castShadow=!0,t.add(p)}const f=new R(new Xe(.11,.56,4),c);f.position.set(0,.45,-.58),f.rotation.x=-.9,t.add(f)}else if(s.kind==="knight"){const c=new B({color:3885153,roughness:.35,metalness:.62}),h=new B({color:15222869,roughness:.45}),d=new R(new et(.46,.58,.95,8),c);d.position.y=.56,d.castShadow=!0,t.add(d);const u=new R(new ye(.66,.58,.66),c);u.position.y=1.24,u.castShadow=!0,t.add(u);const f=new R(new Xe(.22,.64,6),h);f.position.set(0,1.74,-.05),f.rotation.x=-.25,t.add(f);const g=new B({color:7596287,emissive:2541311,emissiveIntensity:1.6});for(const m of[-1,1]){const p=new R(new ye(.16,.08,.08),g);p.position.set(m*.16,1.24,.34),t.add(p);const v=new R(new vt(.24,8,8),c);v.position.set(m*.58,.92,0),t.add(v)}const _=new R(new ye(.14,1.25,.06),new B({color:13358561,roughness:.2,metalness:.85}));_.position.set(.68,1.05,.28),t.add(_)}else if(s.kind==="gargoyle"){const c=new B({color:2959933,roughness:.55,metalness:.35,flatShading:!0}),h=new B({color:16743209,emissive:16729344,emissiveIntensity:1.8}),d=new R(new Lt(.66,0),c);d.scale.set(1.05,.92,.95),d.position.y=.68,d.castShadow=!0,t.add(d);const u=new R(new ft(.24,0),h);u.position.set(0,.72,.52),t.add(u);const f=new R(new ye(.56,.44,.56),c);f.position.set(0,1.24,.16),f.castShadow=!0,t.add(f);for(const g of[-1,1]){const _=new R(new Xe(.12,.48,5),c);_.position.set(g*.28,1.56,.02),_.rotation.z=-g*.35,_.rotation.x=-.35,t.add(_);const m=new R(new ye(.15,.09,.08),h);m.position.set(g*.14,1.28,.45),t.add(m);const p=new R(new ye(.88,.62,.12),c);p.position.set(g*.84,1.02,-.24),p.rotation.z=g*.38,p.rotation.y=-g*.35,p.castShadow=!0,t.add(p)}}else if(s.kind==="frost_slime"){const c=new B({color:6809849,emissive:165063,emissiveIntensity:.35,roughness:.18,metalness:.08}),h=new R(new vt(.72,16,12),c);h.scale.set(1.06,.84,1.06),h.position.y=.56,h.castShadow=!0,t.add(h);const d=new R(new Xe(.24,.52,5),new B({color:14743807,emissive:3718648,emissiveIntensity:.5,flatShading:!0}));d.position.y=1.24,t.add(d),a(.68,.58,.24,.95)}else if(s.kind==="wolf"){const c=new B({color:14216442,roughness:.72,flatShading:!0}),h=new B({color:5667225,roughness:.75,flatShading:!0}),d=new B({color:3718648,emissive:959977,emissiveIntensity:1.5}),u=new R(new ye(.86,.62,1.08),h);u.position.y=.56,u.castShadow=!0,t.add(u);const f=new R(new Lt(.56,0),c);f.position.set(0,.84,.32),t.add(f);const g=new R(new ye(.38,.28,.44),c);g.position.set(0,.84,.76),t.add(g);for(const _ of[-1,1]){const m=new R(new Xe(.14,.38,4),h);m.position.set(_*.24,1.32,.26),t.add(m);const p=new R(new ye(.14,.08,.08),d);p.position.set(_*.16,.98,.72),t.add(p)}}else if(s.kind==="yeti"){const c=new B({color:15398655,roughness:.78,flatShading:!0}),h=new B({color:3718648,emissive:165063,emissiveIntensity:.55,flatShading:!0}),d=new R(new ye(1.18,1.15,.9),c);d.position.y=.76,d.castShadow=!0,t.add(d);const u=new R(new ye(.76,.22,.14),h);u.position.set(0,1.06,.44),t.add(u);for(const f of[-1,1]){const g=new R(new Lt(.34,0),h);g.position.set(f*.76,.58,.16),g.castShadow=!0,t.add(g);const _=new R(new Xe(.12,.42,5),h);_.position.set(f*.42,1.48,0),_.rotation.z=-f*.25,t.add(_)}}else if(s.kind==="scorpion"){const c=new B({color:14251782,roughness:.45,metalness:.2,flatShading:!0}),h=new B({color:15680580,emissive:12131356,emissiveIntensity:.7}),d=new R(new ye(.92,.44,1.04),c);d.position.y=.42,d.castShadow=!0,t.add(d);for(let f=0;f<3;f++){const g=new R(new ye(.28,.28,.28),c);g.position.set(0,.72+f*.28,-.46+f*.22),t.add(g)}const u=new R(new Xe(.14,.42,5),h);u.position.set(0,1.38,.22),u.rotation.x=Math.PI*.65,t.add(u);for(const f of[-1,1]){const g=new R(new ye(.28,.24,.56),c);g.position.set(f*.58,.42,.54),g.rotation.y=-f*.3,t.add(g)}a(.54,.52,.22,.85)}else if(s.kind==="mummy"){const c=new B({color:15392968,roughness:.88,flatShading:!0}),h=new B({color:16103470,roughness:.3,metalness:.6}),d=new B({color:3003583,emissive:1357990,emissiveIntensity:1.5}),u=new R(new ye(.84,1.36,.72),c);u.position.y=.72,u.castShadow=!0,t.add(u);const f=new R(new ye(.96,.22,.82),h);f.position.y=.92,t.add(f);const g=new R(new ye(.66,.2,.12),new B({color:2038038}));g.position.set(0,1.16,.35),t.add(g);for(const _ of[-1,1]){const m=new R(new ye(.14,.08,.08),d);m.position.set(_*.16,1.16,.42),t.add(m)}}else if(s.kind==="scarab"){const c=new B({color:16498468,emissive:11817737,emissiveIntensity:.25,roughness:.24,metalness:.65}),h=new B({color:1096065,emissive:366185,emissiveIntensity:.4}),d=new R(new vt(.66,14,10),c);d.scale.set(1.05,.72,1.2),d.position.y=.62,d.castShadow=!0,t.add(d);for(const f of[-1,1]){const g=new R(new ye(.7,.08,.42),h);g.position.set(f*.74,.84,-.08),g.rotation.z=f*.32,t.add(g)}const u=new R(new vt(.24,10,10),new B({color:16774064,emissive:16096779,emissiveIntensity:1.5}));u.position.set(0,1.24,.22),t.add(u),a(.64,.74,.2,.75)}else if(s.kind==="crystal_golem"){const c=new B({color:4992384,roughness:.52,flatShading:!0}),h=new B({color:15235577,emissive:12592851,emissiveIntensity:1.15,roughness:.18}),d=new R(new ft(.68,0),c);d.scale.set(1,1.22,.92),d.position.y=.86,d.castShadow=!0,t.add(d);const u=new R(new ft(.32,0),h);u.position.set(0,.88,.44),t.add(u);for(const f of[-1,1]){const g=new R(new ft(.28,0),h);g.scale.set(.7,1.4,.7),g.position.set(f*.76,.96,0),t.add(g)}}else if(s.kind==="mage"){const c=new B({color:2759502,roughness:.65,flatShading:!0}),h=new B({color:16498468,emissive:14251782,emissiveIntensity:.45}),d=new R(new Xe(.66,1.16,7),c);d.position.y=.6,d.castShadow=!0,t.add(d);const u=new R(new Xe(.54,.76,7),c);u.position.set(0,1.48,-.04),u.rotation.x=-.18,t.add(u);const f=new R(new et(.68,.68,.08,10),h);f.position.y=1.18,t.add(f);const g=new B({color:6813183,emissive:2282478,emissiveIntensity:1.7});for(const m of[-1,1]){const p=new R(new vt(.1,8,8),g);p.position.set(m*.16,1,.34),t.add(p)}const _=new R(new ft(.22,0),new B({color:15235577,emissive:11032055,emissiveIntensity:1.4}));_.position.set(.72,.92,.25),t.add(_)}else if(s.kind==="star_wisp"){const c=new B({color:16707722,emissive:16096779,emissiveIntensity:.95,roughness:.2}),h=new R(new ft(.58,0),c);h.position.y=.92,h.castShadow=!0,t.add(h);const d=new R(new pt(.82,.06,8,24),new B({color:8186111,emissive:3718648,emissiveIntensity:1.3}));d.position.y=.92,d.rotation.x=1.1,t.add(d),a(.95,.44,.18,.8)}else{const c=s.bossVariant??"dragon",h=n>=2?1.85:1;if(t.scale.setScalar(h),c==="golem"){const d=new B({color:5660782,roughness:.85,flatShading:!0}),u=new B({color:3711337,roughness:.78,flatShading:!0}),f=new B({color:6879142,emissive:1492844,emissiveIntensity:1.85}),g=new R(new Lt(.88,0),d);g.scale.set(1.15,1.05,.96),g.position.y=.98,g.castShadow=!0,t.add(g);const _=new R(new ft(.32,0),f);_.position.set(0,.92,.74),t.add(_);const m=new R(new et(.54,.68,.34,6),u);m.position.y=1.72,m.castShadow=!0,t.add(m);for(const v of[-1,1]){const x=new R(new Lt(.42,0),u);x.position.set(v*.88,1.38,-.05),x.castShadow=!0,t.add(x);const y=new R(new Lt(.38,0),d);y.position.set(v*1.02,.56,.34),y.castShadow=!0,t.add(y);const T=new R(new ye(.24,.12,.1),f);T.position.set(v*.24,1.32,.66),t.add(T)}const p=new R(new pt(1.04,.06,8,28),f);p.rotation.x=Math.PI/2,p.position.y=.22,t.add(p)}else if(c==="seraph"){const d=new B({color:15791612,roughness:.2,metalness:.72}),u=new B({color:16764744,emissive:10904320,emissiveIntensity:.35,roughness:.24,metalness:.8}),f=new B({color:8186111,emissive:959977,emissiveIntensity:1.9}),g=new R(new et(.56,.76,1.18,8),d);g.position.y=.76,g.castShadow=!0,t.add(g);const _=new R(new ft(.3,0),f);_.position.set(0,.94,.56),t.add(_);const m=new R(new ye(.72,.66,.72),d);m.position.y=1.54,m.castShadow=!0,t.add(m);const p=new R(new pt(.62,.06,8,24),u);p.position.set(0,1.96,-.22),t.add(p);for(const T of[-1,1]){const E=new R(new ye(.22,.1,.1),f);E.position.set(T*.2,1.54,.38),t.add(E);const P=new R(new vt(.32,10,10),u);P.position.set(T*.72,1.16,0),t.add(P);const D=new R(new ye(1.06,.44,.1),d);D.position.set(T*1.05,1.48,-.34),D.rotation.z=T*.46,D.rotation.y=-T*.25,D.castShadow=!0,t.add(D);const M=new R(new ye(.86,.34,.1),u);M.position.set(T*.94,.94,-.36),M.rotation.z=T*.14,M.rotation.y=-T*.25,M.castShadow=!0,t.add(M)}const v=new R(new et(.06,.08,2,6),u);v.position.set(.92,1.06,.28),t.add(v);const x=new R(new Xe(.2,.56,4),f);x.position.set(.92,2.18,.28),t.add(x);const y=new R(new pt(1.04,.055,8,28),f);y.rotation.x=Math.PI/2,y.position.y=.22,t.add(y)}else if(c==="frost_dragon"){const d=new B({color:3718648,roughness:.24,metalness:.26,flatShading:!0}),u=new B({color:223649,roughness:.35,flatShading:!0}),f=new B({color:14743807,emissive:3718648,emissiveIntensity:1.25,roughness:.14}),g=new R(new ye(1.18,1.12,1.06),d);g.position.y=.86,g.castShadow=!0,t.add(g);const _=new R(new ft(.34,0),f);_.position.set(0,.94,.56),t.add(_);const m=new R(new ye(.86,.64,.94),d);m.position.set(0,1.66,.22),m.castShadow=!0,t.add(m);for(const v of[-1,1]){const x=new R(new Xe(.18,.82,5),f);x.position.set(v*.42,2.15,-.05),x.rotation.z=-v*.32,x.rotation.x=-.24,t.add(x);const y=new R(new ye(.24,.13,.1),f);y.position.set(v*.24,1.68,.68),t.add(y);const T=new R(new ye(1.18,.72,.12),u);T.position.set(v*1.08,1.26,-.32),T.rotation.z=v*.36,T.rotation.y=-v*.3,T.castShadow=!0,t.add(T);const E=new R(new ye(1.2,.14,.16),f);E.position.set(v*1.08,1.58,-.32),E.rotation.z=v*.36,E.rotation.y=-v*.3,t.add(E)}const p=new R(new pt(1.08,.065,8,28),f);p.rotation.x=Math.PI/2,p.position.y=.22,t.add(p)}else if(c==="sphinx"){const d=new B({color:14922082,roughness:.55,flatShading:!0}),u=new B({color:16766287,emissive:12744707,emissiveIntensity:.45,roughness:.22,metalness:.72}),f=new B({color:1920728,roughness:.4}),g=new B({color:16775096,emissive:16096779,emissiveIntensity:1.8}),_=new R(new ye(1.22,.9,1.28),d);_.position.set(0,.65,-.05),_.castShadow=!0,t.add(_);const m=new R(new ye(.76,.72,.76),d);m.position.set(0,1.48,.26),m.castShadow=!0,t.add(m);const p=new R(new Xe(.72,.92,4),f);p.position.set(0,1.54,.16),p.rotation.y=Math.PI/4,t.add(p);const v=new R(new vt(.32,14,12),g);v.position.set(0,2.24,.22),t.add(v);for(const y of[-1,1]){const T=new R(new ye(.36,.3,.66),u);T.position.set(y*.46,.22,.68),t.add(T);const E=new R(new ye(1.02,.64,.12),u);E.position.set(y*.98,1.16,-.18),E.rotation.z=y*.32,E.rotation.y=-y*.28,E.castShadow=!0,t.add(E);const P=new R(new ye(.18,.1,.08),g);P.position.set(y*.2,1.52,.65),t.add(P)}const x=new R(new pt(1.06,.06,8,28),u);x.rotation.x=Math.PI/2,x.position.y=.22,t.add(x)}else if(c==="astral_king"){const d=new B({color:3874682,emissive:4988309,emissiveIntensity:.45,roughness:.25,metalness:.4}),u=new B({color:16768875,emissive:16096779,emissiveIntensity:.85,roughness:.18,metalness:.78}),f=new B({color:10090239,emissive:3718648,emissiveIntensity:1.9}),g=new R(new ye(1.16,1.16,1.16),d);g.position.y=1.16,g.castShadow=!0,t.add(g);const _=new R(new pt(.46,.085,8,18),u);_.rotation.x=Math.PI/2,_.position.y=2.02,t.add(_);for(let y=0;y<4;y++){const T=y/4*Math.PI*2,E=new R(new Xe(.12,.36,4),u);E.position.set(Math.cos(T)*.44,2.22,Math.sin(T)*.44),t.add(E)}const m=new R(new pt(1.18,.055,8,32),u);m.position.y=1.18,m.rotation.set(.55,.3,0),t.add(m);const p=new R(new pt(1.06,.045,8,32),f);p.position.y=1.18,p.rotation.set(-.62,-.4,.3),t.add(p);for(const y of[-1,1]){const T=new R(new ft(.16,0),f);T.position.set(y*.28,1.32,.62),t.add(T)}const v=new R(new ft(.24,0),u);v.position.set(0,.94,.62),t.add(v);const x=new R(new pt(1.12,.065,8,28),f);x.rotation.x=Math.PI/2,x.position.y=.22,t.add(x)}else{const d=new B({color:13183543,roughness:.3,metalness:.24,flatShading:!0}),u=new B({color:8000029,roughness:.45,flatShading:!0}),f=new B({color:16762949,emissive:10904320,emissiveIntensity:.35,roughness:.25,metalness:.72}),g=new B({color:16773258,emissive:16751872,emissiveIntensity:2}),_=new R(new ye(1.16,1.12,1.06),d);_.position.y=.86,_.castShadow=!0,t.add(_);const m=new R(new ft(.32,0),g);m.position.set(0,.82,.56),t.add(m);const p=new R(new ye(.84,.62,.94),d);p.position.set(0,1.62,.16),p.castShadow=!0,t.add(p);for(const T of[-1,1]){const E=new R(new Xe(.18,.72,6),f);E.position.set(T*.42,2.08,-.02),E.rotation.z=-T*.34,E.rotation.x=-.22,E.castShadow=!0,t.add(E);const P=new R(new ye(.24,.13,.1),g);P.position.set(T*.24,1.66,.64),P.rotation.z=T*.18,t.add(P);const D=new R(new ye(1.12,.72,.12),u);D.position.set(T*1.06,1.24,-.34),D.rotation.z=T*.36,D.rotation.y=-T*.32,D.castShadow=!0,t.add(D);const M=new R(new ye(1.14,.12,.15),f);M.position.set(T*1.06,1.56,-.34),M.rotation.z=T*.36,M.rotation.y=-T*.32,t.add(M)}const v=new R(new ft(.24,0),f);v.position.set(0,2.1,.26),t.add(v);const x=new R(new Xe(.22,1.15,6),d);x.position.set(0,.42,-.82),x.rotation.x=-1.15,t.add(x);const y=new R(new pt(1.06,.065,8,28),new B({color:16751416,emissive:16734751,emissiveIntensity:1.4}));y.rotation.x=Math.PI/2,y.position.y=.22,t.add(y)}}const o=s.kind==="boss"?s.bossVariant==="golem"?2278750:s.bossVariant==="seraph"||s.bossVariant==="frost_dragon"?3718648:s.bossVariant==="sphinx"?16498468:s.bossVariant==="astral_king"?12616956:16728128:16743239;if(n>=2){const d=new R(new pr(1.62,1.88,36),new It({color:o,transparent:!0,opacity:.72,side:Bt}));d.rotation.x=-Math.PI/2,d.position.y=.045,e.add(d);const u=n*re-.14,f=new It({color:o,transparent:!0,opacity:.55}),g=u/2,_=new R(new ye(u,.06,.12),f);_.position.set(0,.04,-g);const m=_.clone();m.position.set(0,.04,g);const p=new R(new ye(.12,.06,u),f);p.position.set(g,.04,0);const v=p.clone();v.position.set(-g,.04,0),e.add(_,m,p,v)}else{const c=new R(new pr(.68,.84,24),new It({color:o,transparent:!0,opacity:.65,side:Bt}));c.rotation.x=-Math.PI/2,c.position.y=.04,e.add(c)}let l=null;if(s.sealedUntilGuardiansCleared){l=new ct;const c=n>=2?2.45:1.38,h=n>=2?2:1.05,d=new R(new fr(c,1),new B({color:16731482,emissive:14231096,emissiveIntensity:.6,transparent:!0,opacity:.3,roughness:.15,metalness:.1,wireframe:!1,depthWrite:!1}));d.position.y=h,l.add(d);const u=new R(new fr(c+.06,1),new It({color:16762967,wireframe:!0,transparent:!0,opacity:.55}));u.position.y=h,l.add(u);const f=Wi("🔒 魔王封印","#5e1420","#ffba42","#fff7e6");f.position.set(0,n>=2?4.65:2.75,0),f.scale.set(n>=2?2.4:1.9,n>=2?.96:.78,1),l.add(f),e.add(l)}return{group:e,body:t,sealMesh:l}}function Wi(s,e,t,n){const i=document.createElement("canvas");i.width=256,i.height=104;const r=i.getContext("2d");r.clearRect(0,0,256,104),r.fillStyle=e,r.strokeStyle=t,r.lineWidth=8,r.beginPath(),r.roundRect(10,12,236,80,38),r.fill(),r.stroke(),r.fillStyle=n,r.font='bold 42px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(s,128,54);const a=new Vn(i);a.colorSpace=Ct;const o=new Rc({map:a,transparent:!0,depthTest:!1}),l=new ru(o);return l.renderOrder=10,l}function Kc(s,e){const t=s.requirement.op==="==",n=t?`= ${s.requirement.value}`:`≥ ${s.requirement.value}`;return e?Wi(`🔒 🎲 ${n}`,"#fff1f2","#e11d48","#881337"):Wi(`🎲 ${n}`,t?"#fff3cf":"#fdfaf2",t?"#e08b14":"#2cb36e",t?"#9c3614":"#184e34")}function dg(s){s.locked=!1,s.lockRing.visible=!1;const e=s.badgeSprite.material,n=Kc(s.def,!1).material;e.map?.dispose(),e.map=n.map,e.needsUpdate=!0,n.dispose()}function hg(s,e,t){const n=new ct,i=new B({color:10181166,roughness:.65}),r=new B({color:16039229,roughness:.28,metalness:.68}),a=new R(new ye(1.06,.54,.78),i);a.position.y=.27,a.castShadow=!0,n.add(a);const o=new R(new ye(1.12,.12,.84),r);o.position.y=.5,n.add(o);const l=new R(new ye(.18,.22,.1),r);l.position.set(0,.45,.42),n.add(l);const c=new ct;c.position.set(0,.54,-.39);const h=new R(new ye(1.08,.28,.8),i);h.position.set(0,.14,.39),h.castShadow=!0,c.add(h);const d=new R(new ye(1.12,.3,.18),r);d.position.set(0,.14,.39),c.add(d),n.add(c);const u=s.item==="heal"?3924099:s.item==="lucky6"?16762939:5425151,f=new R(new ft(.24,0),new B({color:u,emissive:u,emissiveIntensity:.85,roughness:.15}));f.position.set(0,1.12,0),n.add(f);const g=e.length>0,_=new R(new pt(.84,.06,8,28),new B({color:16007006,emissive:14753096,emissiveIntensity:.85,roughness:.25,transparent:!0,opacity:.86}));_.rotation.x=Math.PI/2,_.position.y=.42,_.visible=g,n.add(_);const m=Kc(s,g);return m.position.set(0,1.85,0),m.scale.set(1.62,.62,1),n.add(m),{def:s,group:n,lidPivot:c,gemMesh:f,lockRing:_,badgeSprite:m,guardMonsterIds:e,guardLabel:t,locked:g,opened:!1,openAnim:0,shakeTimer:0}}function ug(s){const e=new ct,t=new ct;let n=null;const i=s.kind==="flame"?2827303:s.kind==="spring"?3360606:s.kind==="curse"?2761538:3883602,r=new R(new et(.78,.84,.12,16),new B({color:i,roughness:.52,metalness:.45}));r.position.y=.06,r.receiveShadow=!0,e.add(r);const a=new B({color:16734789,emissive:16726831,emissiveIntensity:.9,roughness:.3}),o=new R(new pt(.74,.07,8,22),a);if(o.rotation.x=Math.PI/2,o.position.y=.13,e.add(o),s.kind==="spike"){const l=new B({color:14870768,roughness:.22,metalness:.85}),c=new B({color:14235694,emissive:8000012,emissiveIntensity:.35,roughness:.3,metalness:.5}),h=[[0,0,1.25],[.37,.37,1],[-.37,.37,1],[.37,-.37,1],[-.37,-.37,1]];for(const[d,u,f]of h){const g=new R(new Xe(.14*f,.62*f,5),l);g.position.set(d,.31*f,u),g.castShadow=!0,t.add(g);const _=new R(new Xe(.06*f,.2*f,5),c);_.position.set(d,.56*f,u),t.add(_)}e.add(t)}else if(s.kind==="flame"){const l=new R(new et(.42,.48,.08,12),new B({color:16743209,emissive:16729344,emissiveIntensity:1.3,roughness:.35}));l.position.y=.12,e.add(l);const c=new R(new Xe(.54,1.55,7),new B({color:16738842,emissive:16729344,emissiveIntensity:1.5,transparent:!0,opacity:.88,flatShading:!0}));c.position.y=.85,t.add(c);const h=new R(new Xe(.32,1.18,6),new B({color:16770155,emissive:16755200,emissiveIntensity:2,flatShading:!0}));h.position.y=.68,t.add(h);const d=new ct,u=new It({color:16765276});for(let f=0;f<4;f++){const g=f/4*Math.PI*2,_=new R(new ft(.11,0),u);_.position.set(Math.cos(g)*.44,.55+f%2*.45,Math.sin(g)*.44),d.add(_)}t.add(d),n=d,e.add(t)}else if(s.kind==="spring"){const l=new ct,c=new B({color:14279148,roughness:.25,metalness:.82});for(let u=0;u<3;u++){const f=new R(new pt(.38,.06,8,18),c);f.rotation.x=Math.PI/2,f.position.y=.14+u*.14,l.add(f)}e.add(l),n=l;const h=new R(new et(.58,.62,.18,16),new B({color:16096779,emissive:11817737,emissiveIntensity:.3,roughness:.35}));h.position.y=.22,h.castShadow=!0,t.add(h);const d=new R(new ft(.22,0),new B({color:16775142,emissive:16765785,emissiveIntensity:.6,roughness:.2}));d.scale.set(1.2,.4,1.2),d.position.y=.35,t.add(d),e.add(t)}else{const l=new ct,c=new R(new pt(.46,.055,8,6),new B({color:12616956,emissive:9647082,emissiveIntensity:1.4,roughness:.25}));c.rotation.x=Math.PI/2,c.position.y=.16,l.add(c),e.add(l),n=l;const h=new R(new et(.46,.56,1.45,12,1,!0),new It({color:11032055,transparent:!0,opacity:.36,side:Bt,depthWrite:!1}));h.position.y=.8,t.add(h);const d=new R(new ft(.26,0),new B({color:15772668,emissive:11032055,emissiveIntensity:1.6,roughness:.15}));d.position.y=.9,t.add(d),e.add(t)}return{def:s,group:e,mechanism:t,secondary:n,ringMat:a,active:!1,warning:!1,triggerAnim:0}}function fg(s){const e=new ct;e.position.set(s[0]*re,s[1]*re,s[2]*re);const t=new B({color:7307158,emissive:2766410,emissiveIntensity:.5,roughness:.3,metalness:.6}),n=new R(new pt(.84,.08,10,32),t);n.rotation.x=Math.PI/2,n.position.y=.12,e.add(n);const i=new R(new pt(.56,.05,8,24),t);i.rotation.x=Math.PI/2,i.position.y=.18,e.add(i);const r=new It({color:16765785,transparent:!0,opacity:0,side:Bt,depthWrite:!1}),a=new R(new et(.62,.72,4.2,20,1,!0),r);return a.position.y=2.15,e.add(a),{group:e,ringOuter:n,ringInner:i,beam:a,ringMat:t,beamMat:r,unlocked:!1}}function $l(s,e){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d"),r=i.createLinearGradient(0,0,128,128);r.addColorStop(0,s),r.addColorStop(1,e),i.fillStyle=r,i.fillRect(0,0,128,128),i.fillStyle="rgba(255,255,255,0.42)",i.beginPath(),i.moveTo(14,0),i.lineTo(42,0),i.lineTo(0,42),i.lineTo(0,14),i.closePath(),i.fill(),i.beginPath(),i.moveTo(64,0),i.lineTo(80,0),i.lineTo(0,80),i.lineTo(0,64),i.closePath(),i.fill(),i.strokeStyle="rgba(255,255,255,0.85)",i.lineWidth=5,i.strokeRect(3,3,122,122);const a=new Vn(n);return a.colorSpace=Ct,a}function pg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle="#c4e4f5",t.fillRect(0,0,128,128),t.strokeStyle="#7bb4d4",t.lineWidth=6,t.strokeRect(4,4,120,120),t.strokeStyle="#2c4f6e",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.moveTo(14,18),t.lineTo(48,52),t.lineTo(66,44),t.lineTo(108,92),t.moveTo(48,52),t.lineTo(36,98),t.moveTo(66,44),t.lineTo(102,22),t.moveTo(66,44),t.lineTo(74,114),t.stroke();const n=new Vn(e);return n.colorSpace=Ct,n}function mg(s){const e=new ct,t=new B({color:14262587,emissive:9064960,emissiveIntensity:.45,roughness:.35,metalness:.4}),n=new R(new et(.74,.82,.14,8),t);n.position.y=.07,n.receiveShadow=!0,e.add(n);const i=new B({color:16769126,emissive:16096779,emissiveIntensity:1.1,roughness:.25}),r=new R(new pt(.62,.06,8,24),i);r.rotation.x=Math.PI/2,r.position.y=.16,e.add(r);const a=s.requirement.op==="=="?`= ${s.requirement.value}`:`≥ ${s.requirement.value}`,o=Wi(`🔮 🎲 ${a}`,"#4c2c0a","#ffd54f","#fffdf2");return o.position.set(0,1.55,0),o.scale.set(1.82,.72,1),e.add(o),{def:s,group:e,ringMat:i,padMat:t,badgeSprite:o,activated:!1,pulseTimer:0}}function gg(s){const e=new ct,n={cyan:{main:3718648,emissive:165063,beam:8186111},gold:{main:16498468,emissive:14251782,beam:16770447},violet:{main:12616956,emissive:9647082,beam:15317247}}[s.color??"cyan"],i=new R(new et(.76,.84,.12,16),new B({color:2500928,roughness:.5,metalness:.3}));i.position.y=.06,e.add(i);const r=new R(new pt(.68,.065,8,24),new B({color:n.main,emissive:n.emissive,emissiveIntensity:1.35,roughness:.2}));r.rotation.x=Math.PI/2,r.position.y=.15,e.add(r);const a=new R(new pt(.42,.045,8,18),new B({color:n.beam,emissive:n.main,emissiveIntensity:1.2}));a.rotation.x=Math.PI/2,a.position.y=.22,e.add(a);const o=new R(new et(.48,.56,1.85,16,1,!0),new It({color:n.beam,transparent:!0,opacity:.22,side:Bt,depthWrite:!1}));return o.position.y=.96,e.add(o),{def:s,group:e,ringOuter:r,ringInner:a,beam:o}}function _g(s){const e=new ct,t=new R(new et(.7,.78,.16,8),new B({color:2892872,roughness:.5,metalness:.3}));t.position.y=.08,e.add(t);const n=new B({color:16735351,emissive:14753096,emissiveIntensity:1.2}),i=new R(new pt(.58,.06,8,20),n);i.rotation.x=Math.PI/2,i.position.y=.18,e.add(i);const r=new B({color:16739201,emissive:14753096,emissiveIntensity:1.35,roughness:.16}),a=new R(new ft(.32,0),r);a.position.y=.85,e.add(a);const o=Wi("🔴🔵 切換","#2a1a4e","#f472b6","#fff7fb");return o.position.set(0,1.72,0),o.scale.set(1.72,.68,1),e.add(o),{def:s,group:e,crystal:a,crystalMat:r,ringMat:n}}function yg(s){const e=$c[s.theme],t=new ct,n=new Map,i=new Set,r=new Set,a=new Map,o=[],l=[],c="red";t.add(og(e));const h=new bs(240,240,44,44);h.rotateX(-Math.PI/2);const d=h.attributes.position,u=new Float32Array(d.count);for(let k=0;k<d.count;k++)u[k]=d.getY(k);const f=new B({color:e.water,emissive:e.waterEmissive??0,emissiveIntensity:e.waterEmissiveIntensity??0,roughness:s.theme==="dungeon"?.45:.28,metalness:.12,flatShading:!0,transparent:!0,opacity:s.theme==="dungeon"?.96:.92}),g=new R(h,f);g.position.y=-3.8,g.receiveShadow=!0,t.add(g);const _=[],m=new B({color:e.cloudColor??16777215,roughness:.95,flatShading:!0,transparent:!0,opacity:e.cloudOpacity??.84});for(let k=0;k<12;k++){const Q=new ct,we=3+k%3;for(let he=0;he<we;he++){const De=1.6+(k+he)%3*.65,ge=new R(new Lt(De,0),m);ge.position.set((he-1)*1.5,he%2*.42,he%2===0?.35:-.35),ge.scale.set(1.25,.68,1),Q.add(ge)}const Ue=k/12*Math.PI*2+k%2*.18,X=k%3===0,j=X?52+k%3*8:42+k%4*7,de=X?26+k%2*4:-1.8+k%3*1.1,ie=(X?.012:.018)*(k%2===0?1:-1);Q.userData={angle:Ue,radius:j,baseY:de,angularSpeed:ie},Q.position.set(Math.cos(Ue)*j,de,Math.sin(Ue)*j),t.add(Q),_.push(Q)}const p=$l("#baefff","#6bd4fa"),v=$l("#ccf5ff","#7ce0ff"),x=pg(),y={grass:[new B({map:Mt("#6ec96b","#52ab50","#4a9848"),roughness:.78}),new B({map:Mt("#7bd474","#5db95b","#54a451"),roughness:.78})],stone:[new B({map:Mt("#c8ccd4","#a8aeb8","#9098a6"),roughness:.72}),new B({map:Mt("#d6dae2","#b6bcc6","#9ba3b0"),roughness:.72})],sand:[new B({map:Mt("#f0cf97","#d9b273","#c4995a"),roughness:.82}),new B({map:Mt("#f7dca8","#e3bf81","#cea364"),roughness:.82})],marble:[new B({map:Mt("#dfe6f2","#bcc7db","#9ba9c2"),roughness:.45}),new B({map:Mt("#eef3fc","#cbd5e8","#aab8d1"),roughness:.45})],obsidian:[new B({map:Mt("#443f52","#312c3d","#645978"),roughness:.58}),new B({map:Mt("#514b61","#3b364a","#75688c"),roughness:.58})],boss:[new B({map:Mt("#5c394a","#452837","#8f3f4e"),roughness:.55}),new B({map:Mt("#6e4456","#543140","#a64d5d"),roughness:.55})],snow:[new B({map:Mt("#ebf7ff","#d2ebfa","#aacfe6"),roughness:.68}),new B({map:Mt("#f6fbff","#dff2fc","#b9daf0"),roughness:.68})],ice:[new B({map:p,emissive:959977,emissiveIntensity:.14,roughness:.14,metalness:.12}),new B({map:v,emissive:959977,emissiveIntensity:.18,roughness:.12,metalness:.12})],cracked:[new B({map:x,roughness:.65}),new B({map:x,roughness:.65})],temple:[new B({map:Mt("#e8c179","#cca054","#b08236"),roughness:.62}),new B({map:Mt("#f2cf8c","#d9ad60","#bd8f42"),roughness:.62})],crystal:[new B({map:Mt("#49337a","#35225e","#7e5ad6"),emissive:3018853,emissiveIntensity:.25,roughness:.42}),new B({map:Mt("#593f91","#422c73","#9670eb"),emissive:3868516,emissiveIntensity:.28,roughness:.42})]},T=[new B({map:Mt("#ff6b81","#e11d48","#fda4af"),emissive:10424889,emissiveIntensity:.45,roughness:.35}),new B({map:Mt("#ff8598","#f43f5e","#fecdd3"),emissive:12456508,emissiveIntensity:.48,roughness:.35})],E=[new B({map:Mt("#56ccf2","#0284c7","#bae6fd"),emissive:481669,emissiveIntensity:.45,roughness:.35}),new B({map:Mt("#7ce0ff","#0ea5e9","#e0f2fe"),emissive:223649,emissiveIntensity:.48,roughness:.35})],P=new B({color:e.cliff,roughness:.88,flatShading:!0}),D=new B({color:e.cliffDeep,roughness:.92,flatShading:!0}),M=new ye(re-.06,.34,re-.06),w=new ye(re-.14,.12,re-.14);for(const k of s.islands){const Q=k.y??0,we=k.style??"grass";if(k.bridgeId){const X=y[we]??y.temple,j=new ct,de=new ct,ie=new It({color:16766287,transparent:!0,opacity:.24,wireframe:!1}),he=[];for(let De=0;De<k.w;De++)for(let ge=0;ge<k.d;ge++){const Qe=k.x+De,je=k.z+ge,Be=Fn(Qe,je);he.push({key:Be,x:Qe,y:Q,z:je,style:we});const I=Math.abs(Qe+je)%2,Et=new R(M,X[I]);Et.position.set(Qe*re,-.17,je*re),Et.receiveShadow=!0,Et.castShadow=!0,j.add(Et);const Ye=new R(w,ie);Ye.position.set(Qe*re,Q*re-.08,je*re),de.add(Ye)}j.position.y=Q*re-2.6,j.visible=!1,t.add(j),t.add(de),o.push({bridgeId:k.bridgeId,group:j,ghostGroup:de,baseY:Q*re,tiles:he,raised:!1,anim:0});continue}if(k.toggleColor){const X=k.toggleColor==="red",j=k.toggleColor===c,de=X?T:E,ie=new ct,he=new ct,De=new It({color:X?16739201:5688562,transparent:!0,opacity:.24}),ge=[];for(let Qe=0;Qe<k.w;Qe++)for(let je=0;je<k.d;je++){const Be=k.x+Qe,I=k.z+je,Et=Fn(Be,I);ge.push({key:Et,x:Be,y:Q,z:I}),j&&n.set(Et,Q);const Ye=Math.abs(Be+I)%2,qe=new R(M,de[Ye]);qe.position.set(Be*re,-.17,I*re),qe.receiveShadow=!0,qe.castShadow=!0,ie.add(qe);const Ae=new R(w,De);Ae.position.set(Be*re,Q*re-.08,I*re),he.add(Ae)}ie.position.y=j?Q*re:Q*re-1.4,ie.visible=j,he.visible=!j,t.add(ie),t.add(he),l.push({color:k.toggleColor,group:ie,ghostGroup:he,baseY:Q*re,tiles:ge,active:j,anim:j?1:0});continue}const Ue=y[we]??y.grass;if(we!=="cracked"){const X=k.w*re,j=k.d*re,de=(k.x+(k.w-1)/2)*re,ie=(k.z+(k.d-1)/2)*re,he=k.w>=3&&k.d>=3?2.1:.75,De=new R(new ye(X-.16,he,j-.16),P);if(De.position.set(de,Q*re-.34-he/2+.17,ie),De.receiveShadow=!0,De.castShadow=!0,t.add(De),k.w>=3&&k.d>=3){const ge=new R(new Xe(Math.min(X,j)*.52,2.2,6),D);ge.rotation.x=Math.PI,ge.rotation.y=Math.PI/6,ge.position.set(de,Q*re-he-1.15,ie),t.add(ge)}}for(let X=0;X<k.w;X++)for(let j=0;j<k.d;j++){const de=k.x+X,ie=k.z+j,he=Fn(de,ie);n.set(he,Q),we==="ice"&&r.add(he);const De=Math.abs(de+ie)%2,ge=new R(M,Ue[De]);ge.position.set(de*re,Q*re-.17,ie*re),ge.receiveShadow=!0,ge.castShadow=!0,t.add(ge),we==="cracked"&&a.set(he,{key:he,x:de,y:Q,z:ie,mesh:ge,broken:!1,breakAnim:0})}}for(const k of s.props){i.add(Fn(k.x,k.z));const Q=lg(k);Q.position.set(k.x*re,k.y*re,k.z*re),t.add(Q)}const L=[];for(const k of s.platforms){const Q=new ct,we=k.kind==="elevator",Ue=!!k.requiresGuardiansCleared,X=new B({color:Ue?8206918:we?7198202:13933396,emissive:Ue?6033694:we?1797800:3875337,emissiveIntensity:Ue||we?.55:.15,roughness:we?.28:.65}),j=new R(new ye(re-.08,.34,re-.08),X);j.position.y=-.17,j.receiveShadow=!0,j.castShadow=!0,Q.add(j);const de=new R(new ye(re+.04,.14,re+.04),new B({color:we?11922687:8211489,roughness:.4,metalness:we?.5:.1}));de.position.y=-.32,Q.add(de);let ie=null;Ue&&(ie=Wi(we?"🔒 光梯封印":"🔒 擺渡封印","#5e1420","#ffba42","#fff7e6"),ie.position.set(0,1.3,0),ie.scale.set(1.75,.72,1),Q.add(ie));const he=new C(...k.from).multiplyScalar(re),De=new C(...k.to).multiplyScalar(re),ge=4;for(let Qe=1;Qe<ge;Qe++){const je=new R(new vt(.11,8,8),new It({color:we?9103103:16769180,transparent:!0,opacity:.6}));je.position.lerpVectors(he,De,Qe/ge),je.position.y-=.18,t.add(je)}Q.position.copy(he),t.add(Q),L.push({def:k,group:Q,deckMat:X,lockBadge:ie,currentGrid:new C(...k.from),atEndA:!0,atEndB:!1,phaseTime:0,locked:Ue})}const O=[];for(const k of s.monsters){const{group:Q,body:we,sealMesh:Ue}=cg(k),X=k.footprint??1,j=k.y*re,de=(k.x+(X-1)*.5)*re,ie=(k.z+(X-1)*.5)*re;Q.position.set(de,j,ie),t.add(Q),O.push({def:k,group:Q,bodyMesh:we,sealMesh:Ue,hp:k.hp,maxHp:k.hp,defeated:!1,sealed:!!k.sealedUntilGuardiansCleared,baseY:j,hitFlash:0})}const F=s.monsters.filter(k=>k.kind!=="boss"),Y=[];for(const k of s.chests){const Q=F.filter(j=>Math.abs(j.y-k.y)<.5);let we=[],Ue="守衛怪物";if(Q.length>0){let j=Q[0],de=Math.hypot(j.x-k.x,j.z-k.z);for(let ie=1;ie<Q.length;ie++){const he=Q[ie],De=Math.hypot(he.x-k.x,he.z-k.z);De<de&&(de=De,j=he)}we=[j.id],Ue=j.name}else F.length>0?(we=F.map(j=>j.id),Ue="全部守衛"):s.monsters.length>0&&(we=s.monsters.map(j=>j.id),Ue=s.monsters[0].name);const X=hg(k,we,Ue);X.group.position.set(k.x*re,k.y*re,k.z*re),t.add(X.group),Y.push(X)}const Z=[];for(const k of s.traps){const Q=ug(k);Q.group.position.set(k.x*re,k.y*re,k.z*re),t.add(Q.group),Z.push(Q)}const $=[];for(const k of s.runeSwitches??[]){const Q=mg(k);Q.group.position.set(k.x*re,k.y*re,k.z*re),t.add(Q.group),$.push(Q)}const ae=[];for(const k of s.warpPads??[]){const Q=gg(k);Q.group.position.set(k.x*re,k.y*re,k.z*re),t.add(Q.group),ae.push(Q)}const G=[];for(const k of s.toggleSwitches??[]){const Q=_g(k);Q.group.position.set(k.x*re,k.y*re,k.z*re),t.add(Q.group),G.push(Q)}const le=fg(s.portal);return t.add(le.group),{root:t,water:g,waterBaseY:u,clouds:_,platforms:L,monsters:O,chests:Y,traps:Z,portal:le,walkableTiles:n,blockedTiles:i,iceTiles:r,crackedTiles:a,bridges:o,toggleBridges:l,activeToggleColor:c,runeSwitches:$,warpPads:ae,toggleSwitches:G}}const cs=1.56,Wt=cs/2,vg=.22,Jn=20,xg=5,oa=10,rs=5,la=Math.PI/12;class wg{constructor(e,t,n,i,r,a,o,l){q(this,"container");q(this,"renderer");q(this,"scene");q(this,"camera");q(this,"sunLight");q(this,"hemiLight");q(this,"world",null);q(this,"diceGroup");q(this,"diceMesh");q(this,"diceMaterials");q(this,"diceSkin","classic");q(this,"slimeAccessoryGroup");q(this,"slimeCore");q(this,"diceShadow");q(this,"warpBeamGroup");q(this,"warpOuterMat");q(this,"warpCoreMat");q(this,"warpRingMesh");q(this,"warpRingMat");q(this,"currentLevel",an[0]);q(this,"screen","menu");q(this,"gridPos",new C(0,0,2));q(this,"lastSafeGrid",new C(0,0,2));q(this,"faces",Yl());q(this,"ridingPlatform",null);q(this,"rollAnim",null);q(this,"slideAnim",null);q(this,"justWarpedToPadId",null);q(this,"bumpAnim",null);q(this,"recoilAnim",null);q(this,"fallAnim",null);q(this,"deathAnim",null);q(this,"warpAnim",null);q(this,"pendingTeleportTimeout",null);q(this,"bufferedDir",null);q(this,"squashTimer",0);q(this,"hurtFlashTimer",0);q(this,"hurtFlashColor",new Ke(16726831));q(this,"hp",Jn);q(this,"lives",rs);q(this,"livesLostThisRun",0);q(this,"steps",0);q(this,"trapCooldown",0);q(this,"cursedNextRoll",!1);q(this,"curseParticleTimer",0);q(this,"inventory",{heal:1,lucky6:1,shield:1});q(this,"activeBattle",null);q(this,"activeMonsterRef",null);q(this,"preBattleGrid",new C);q(this,"bossIntroTimer",0);q(this,"bossIntroTarget",null);q(this,"bossDefeatAnim",null);q(this,"pendingBossBattle",null);q(this,"camTarget",new C);q(this,"camYaw",la);q(this,"camPitch",.64);q(this,"camDistance",23.5);q(this,"cameraPreset","iso");q(this,"camShakeTimer",0);q(this,"camShakeIntensity",0);q(this,"particles",[]);q(this,"particleGeo",new Lt(.14,0));q(this,"time",0);q(this,"rafId",0);q(this,"lastFrame",0);q(this,"toastText",null);q(this,"toastTimeout",null);q(this,"resultStars",0);q(this,"isFinalVictory",!1);q(this,"tutorialCameraUsed",!1);q(this,"saveData",sg());q(this,"onHudChange");q(this,"onBattleEvent");q(this,"onTrapHit");q(this,"onBossIntro");q(this,"onTeleportFlash");q(this,"onBossVictory");q(this,"onPlayerDeath");q(this,"loop",e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,(e-this.lastFrame)/1e3);this.lastFrame=e,this.screen!=="paused"&&(this.time+=t,this.updateWorld(t),this.updateDice(t),this.updateParticles(t)),this.updateCamera(t),this.renderer.render(this.scene,this.camera)});q(this,"handleResize",()=>{const e=this.container.clientWidth||window.innerWidth,t=Math.max(1,this.container.clientHeight||window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)});this.container=e,this.onHudChange=t,this.onBattleEvent=n,this.onTrapHit=i,this.onBossIntro=r,this.onTeleportFlash=a,this.onBossVictory=o,this.onPlayerDeath=l,this.renderer=new Oc({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=sc,this.renderer.toneMapping=_o,this.renderer.toneMappingExposure=1.08,e.appendChild(this.renderer.domElement),this.scene=new Cc,this.camera=new Qt(42,(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight),.5,260),this.hemiLight=new Ic(10410239,7180126,.85),this.scene.add(this.hemiLight),this.sunLight=new ao(16774880,1.55),this.sunLight.position.set(16,28,14),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=90;const c=24;this.sunLight.shadow.camera.left=-c,this.sunLight.shadow.camera.right=c,this.sunLight.shadow.camera.top=c,this.sunLight.shadow.camera.bottom=-c,this.sunLight.shadow.bias=-8e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.diceGroup=new ct;const h=new Gc(cs,cs,cs,4,cs*.14);this.diceMaterials=lo(this.diceSkin),this.diceMesh=new R(h,this.diceMaterials),this.diceMesh.castShadow=!0,this.diceMesh.receiveShadow=!0,this.diceMesh.renderOrder=2;const d=qc();this.slimeAccessoryGroup=d.slimeGroup,this.slimeCore=d.slimeCore,this.slimeCore.renderOrder=1,this.diceMesh.add(this.slimeAccessoryGroup),this.diceGroup.add(this.diceMesh),this.diceShadow=new R(new Ro(.84,24),new It({color:924198,transparent:!0,opacity:.28,depthWrite:!1})),this.diceShadow.rotation.x=-Math.PI/2,this.scene.add(this.diceShadow),this.scene.add(this.diceGroup),this.warpBeamGroup=new ct,this.warpOuterMat=new It({color:8186111,transparent:!0,opacity:.42,side:Bt,blending:us,depthWrite:!1});const u=new R(new et(.95,1.05,16,20,1,!0),this.warpOuterMat);u.position.y=8,this.warpBeamGroup.add(u),this.warpCoreMat=new It({color:16774852,transparent:!0,opacity:.72,side:Bt,blending:us,depthWrite:!1});const f=new R(new et(.36,.44,16,14,1,!0),this.warpCoreMat);f.position.y=8,this.warpBeamGroup.add(f),this.warpRingMat=new It({color:16765785,transparent:!0,opacity:.85,blending:us,depthWrite:!1}),this.warpRingMesh=new R(new pt(1.02,.085,8,28),this.warpRingMat),this.warpRingMesh.rotation.x=Math.PI/2,this.warpRingMesh.position.y=.08,this.warpBeamGroup.add(this.warpRingMesh),this.warpBeamGroup.visible=!1,this.scene.add(this.warpBeamGroup),window.addEventListener("resize",this.handleResize),this.loadLevel(1,"menu"),this.lastFrame=performance.now(),this.loop(this.lastFrame)}applySettings(e){Ve.enabled=e.haptics,fe.setVolumes(e.bgmVolume,e.sfxVolume),this.setCameraPreset(e.cameraPreset),this.setDiceSkin(e.diceSkin??"classic",!1)}setDiceSkin(e,t=!0){const n=this.diceSkin;if(this.diceSkin=e,n!==e){const i=this.diceMaterials;this.diceMaterials=lo(e),this.diceMesh.material=this.diceMaterials;for(const r of i)r.map?.dispose(),r.normalMap?.dispose(),r.roughnessMap?.dispose(),r.bumpMap?.dispose(),r.dispose()}if(this.slimeAccessoryGroup.visible=e==="slime",t){const i=e==="slime"?3718648:16765785;this.spawnBurst(this.diceGroup.position.clone().add(new C(0,.6,0)),i,18),this.squashTimer=.14,fe.playLucky6Arm(),Ve.medium()}}setCameraPreset(e){this.cameraPreset=e,e==="top"?(this.camPitch=1.12,this.camDistance=27.5):(this.camPitch=.64,this.camDistance=23.5)}orbitCamera(e,t){this.screen!=="playing"||this.activeBattle||(this.camYaw-=e*.0065,this.camPitch=Math.max(.36,Math.min(1.36,this.camPitch+t*.005)),Math.hypot(e,t)>3&&this.markCameraTutorialUsed())}zoomCamera(e){this.screen!=="playing"||this.activeBattle||(this.camDistance=Math.max(12,Math.min(34,this.camDistance+e)),Math.abs(e)>.15&&this.markCameraTutorialUsed())}markCameraTutorialUsed(){!this.currentLevel.isTutorial||this.tutorialCameraUsed||(this.tutorialCameraUsed=!0,this.emitHud())}resetCamera(){this.camYaw=la,this.setCameraPreset(this.cameraPreset)}getCameraYaw(){return this.camYaw}loadLevel(e,t="playing",n=!1,i=!1,r=!1){const a=this.currentLevel?.world??-1,o=an.find(f=>f.id===e)??an[0],l=n&&!r&&!o.isTutorial&&t==="playing"&&a===o.world&&o.world>0,h=this.cursedNextRoll&&n&&!r&&!o.isTutorial&&t==="playing"&&a>0&&a!==o.world;this.currentLevel=o,this.screen=t,this.pendingTeleportTimeout!==null&&(window.clearTimeout(this.pendingTeleportTimeout),this.pendingTeleportTimeout=null),this.world&&(this.scene.remove(this.world.root),this.world=null),this.clearParticles();const d=$c[o.theme];this.scene.fog=new Ao(d.fog,.0115),this.sunLight.color.setHex(d.sunColor),this.sunLight.intensity=d.sunIntensity,this.hemiLight.color.setHex(d.hemiSky),this.hemiLight.groundColor.setHex(d.hemiGround),this.world=yg(o),this.scene.add(this.world.root),this.gridPos.set(...o.start),this.lastSafeGrid.copy(this.gridPos),this.preBattleGrid.copy(this.gridPos),this.faces=Yl(),this.ridingPlatform=null,this.rollAnim=null,this.slideAnim=null,this.justWarpedToPadId=null,this.bumpAnim=null,this.recoilAnim=null,this.fallAnim=null,this.deathAnim=null,this.warpAnim=null,this.warpBeamGroup.visible=!1,this.bufferedDir=null,this.hurtFlashTimer=0,this.camShakeTimer=0,this.activeBattle=null,this.activeMonsterRef=null,this.bossIntroTimer=0,this.bossIntroTarget=null,this.bossDefeatAnim=null,this.pendingBossBattle=null,this.onBossIntro?.(null),this.onBossVictory?.(null),this.onPlayerDeath?.(null),r||(this.livesLostThisRun=0),this.steps=0,this.trapCooldown=0,l||(this.cursedNextRoll=!1),this.curseParticleTimer=0,this.resultStars=0,this.isFinalVictory=!1,this.tutorialCameraUsed=!1;let u=0;if(r)this.hp=Jn,this.inventory=o.isTutorial?{heal:0,lucky6:1,shield:0}:{heal:1,lucky6:1,shield:1};else if(n&&!o.isTutorial){const f=this.hp;this.hp=Math.min(Jn,this.hp+xg),u=this.hp-f}else this.hp=Jn,this.lives=rs,this.inventory=o.isTutorial?{heal:0,lucky6:1,shield:0}:{heal:1,lucky6:1,shield:1};if(this.diceGroup.visible=!0,this.diceGroup.rotation.set(0,0,0),this.diceGroup.scale.set(1,1,1),this.diceShadow.visible=!0,this.diceMesh.quaternion.identity(),this.diceMesh.scale.set(1,1,1),this.syncDiceToGrid(),i&&t==="playing"){const f=this.diceGroup.position.clone();this.warpAnim={mode:"in",elapsed:0,duration:.42,basePos:f,arrivedBurstDone:!1},this.warpBeamGroup.position.set(f.x,f.y-Wt,f.z),this.warpBeamGroup.visible=!0,this.warpOuterMat.opacity=.52,this.warpCoreMat.opacity=.85,this.warpRingMat.opacity=.9,this.warpRingMesh.scale.setScalar(1.3),this.diceGroup.position.set(f.x,f.y+3.8,f.z),this.diceGroup.scale.setScalar(.02),this.diceShadow.scale.setScalar(.2)}if(this.camTarget.copy(this.warpAnim?this.warpAnim.basePos:this.diceGroup.position),this.camYaw=la,this.setCameraPreset(this.cameraPreset),t==="menu")fe.playBgm("menu");else if(fe.playBgm(this.resolveStageBgm(o)),r)this.showToast(`重啟 ${o.stageCode} · ${o.name}（剩餘生命 ♥ ${this.lives}）`);else if(o.isTutorial)this.showToast("歡迎來到新手教學島！可隨時點上方跳過");else if(n){const f=this.cursedNextRoll?"（🔮 厄運延續至下場戰鬥）":h?"（✨ 踏入新世界，厄運解除）":"";u>0?this.showToast(`營火小歇 HP +${u}！進入 ${o.stageCode} · ${o.name}${f}`):this.showToast(`延續狀態進入 ${o.stageCode} · ${o.name}${f}`)}else this.showToast(`${o.stageCode} · ${o.name}`);this.emitHud()}resolveStageBgm(e){return e.monsters.some(t=>t.kind==="boss")?"boss":e.world===2||e.world===4?"sky":e.world===3||e.world===6?"dungeon":"island"}teleportToLevel(e,t){const n=an.find(a=>a.id===e)??an[0];this.pendingTeleportTimeout!==null&&(window.clearTimeout(this.pendingTeleportTimeout),this.pendingTeleportTimeout=null),this.screen="playing",this.emitHud();const r={1:"🏝",2:"☁️",3:"🌋",4:"❄️",5:"🏜️",6:"🌌"}[n.world]??"✨";fe.playTeleportWarp(),Ve.heavy(),this.onTeleportFlash?.({stageCode:n.stageCode,levelName:n.name,worldIcon:r}),this.pendingTeleportTimeout=window.setTimeout(()=>{this.pendingTeleportTimeout=null,this.loadLevel(e,"playing",t,!0)},230)}startGame(e){fe.unlock(),fe.playClick();const t=e!==void 0?e:this.saveData.tutorialDone?1:0;this.loadLevel(t,"playing",!1,!0)}skipTutorial(){fe.unlock(),this.saveData.tutorialDone=!0,Xl(this.saveData),this.teleportToLevel(1,!1)}returnToMenu(){fe.playClick(),this.activeBattle=null,this.activeMonsterRef=null;const e=this.currentLevel.isTutorial?1:this.currentLevel.id;this.loadLevel(e,"menu",!1,!1)}pauseGame(){this.screen!=="playing"||this.warpAnim||this.fallAnim||this.deathAnim||this.bossDefeatAnim||this.pendingTeleportTimeout!==null||(fe.playClick(),this.screen="paused",this.emitHud())}resumeGame(){this.screen==="paused"&&(fe.playClick(),this.screen="playing",this.emitHud())}restartLevel(){fe.playClick(),this.loadLevel(this.currentLevel.id,"playing",!1,!0)}retryFromGameOver(){fe.playClick();const e=this.currentLevel.isTutorial?0:1;this.teleportToLevel(e,!1)}nextLevel(){if(this.pendingTeleportTimeout!==null)return;const e=an[an.length-1].id,t=Math.min(e,this.currentLevel.id+1),n=an.find(r=>r.id===t),i=!!(n&&!this.currentLevel.isTutorial&&n.world===this.currentLevel.world);this.teleportToLevel(t,i)}rollScreenDirection(e){if(fe.unlock(),this.screen!=="playing"||this.activeBattle||this.pendingBossBattle||this.warpAnim||this.fallAnim||this.deathAnim||this.bossDefeatAnim||this.pendingTeleportTimeout!==null)return;const t=-Math.sin(this.camYaw),n=-Math.cos(this.camYaw),i=Math.cos(this.camYaw),r=-Math.sin(this.camYaw);let a=0,o=0;e==="up"?(a=t,o=n):e==="down"?(a=-t,o=-n):e==="right"?(a=i,o=r):(a=-i,o=-r);let l=0,c=0;Math.abs(a)>=Math.abs(o)?l=a>=0?1:-1:c=o>=0?1:-1,this.requestRoll(l,c)}getScreenRollPreviews(){const e=["up","down","left","right"],t={up:1,down:1,left:1,right:1},n=-Math.sin(this.camYaw),i=-Math.cos(this.camYaw),r=Math.cos(this.camYaw),a=-Math.sin(this.camYaw);for(const o of e){let l=0,c=0;o==="up"?(l=n,c=i):o==="down"?(l=-n,c=-i):o==="right"?(l=r,c=a):(l=-r,c=-a);const h=Math.abs(l)>=Math.abs(c)?l>=0?1:-1:0,d=Math.abs(l)<Math.abs(c)?c>=0?1:-1:0;t[o]=ql(this.faces,h,d).top}return t}requestRoll(e,t){if(this.screen!=="playing"||this.activeBattle||this.pendingBossBattle||this.warpAnim||this.fallAnim||this.deathAnim||this.bossDefeatAnim||this.pendingTeleportTimeout!==null||!this.world)return;if(this.rollAnim||this.slideAnim){this.bufferedDir=[e,t];return}if(this.bumpAnim||this.recoilAnim)return;const n=this.ridingPlatform?new C(Math.round(this.ridingPlatform.currentGrid.x),Math.round(this.ridingPlatform.currentGrid.y),Math.round(this.ridingPlatform.currentGrid.z)):this.gridPos.clone(),i=n.x+e,r=n.z+t,a=n.y;let o=null,l=null;for(const _ of this.world.platforms){if(_===this.ridingPlatform)continue;const m=Math.hypot(_.currentGrid.x-i,_.currentGrid.z-r),p=Math.abs(_.currentGrid.y-a);if(m<.58&&p<.45){_.locked?l=_.def.kind:o=_;break}}if(l){this.bumpAnim={origin:this.diceGroup.position.clone(),dir:new C(e,0,t),elapsed:0,duration:.14},Ve.medium();const _=this.getRemainingGuardiansCount(),m=l==="elevator"?"光梯":"擺渡";this.showToast(`${m}封印中！請先擊敗守衛（剩餘 ${_} 隻）`);return}let c=!1,h=a,d=!1;if(o)c=!0,h=o.currentGrid.y;else{const _=!this.ridingPlatform||Math.hypot(this.ridingPlatform.currentGrid.x-n.x,this.ridingPlatform.currentGrid.z-n.z)<.55&&Math.abs(this.ridingPlatform.currentGrid.y-n.y)<.45,m=Fn(i,r),p=this.world.walkableTiles.get(m);p!==void 0&&Math.abs(p-a)<.45&&this.world.blockedTiles.has(m)||p!==void 0&&p>a+.45?d=!0:_&&p!==void 0&&Math.abs(p-a)<.45&&(c=!0,h=p)}if(!c){if(d){this.bumpAnim={origin:this.diceGroup.position.clone(),dir:new C(e,0,t),elapsed:0,duration:.14},Ve.light();return}this.beginFallOff(e,t);return}this.preBattleGrid.copy(n);const u=this.diceGroup.position.clone(),f=o?new C(o.currentGrid.x*re,o.currentGrid.y*re+Wt,o.currentGrid.z*re):new C(i*re,h*re+Wt,r*re),g=e===1?new C(0,0,-1):e===-1?new C(0,0,1):t===1?new C(1,0,0):new C(-1,0,0);this.ridingPlatform=null,this.rollAnim={startPos:u,endPos:f,startQuat:this.diceMesh.quaternion.clone(),axis:g,dx:e,dz:t,targetGrid:new C(i,h,r),targetPlatform:o,elapsed:0,duration:vg}}beginFallOff(e,t){this.bufferedDir=null,this.ridingPlatform=null;const n=e===1?new C(0,0,-1):e===-1?new C(0,0,1):t===1?new C(1,0,0):new C(-1,0,0);this.fallAnim={startPos:this.diceGroup.position.clone(),vel:new C(e*5.8,1.8,t*5.8),axis:n,startQuat:this.diceMesh.quaternion.clone(),elapsed:0,tipDuration:.14,splashed:!1},fe.playFallWhoosh(),Ve.medium()}beginBattleRoll(){if(!this.activeBattle||this.activeBattle.isRolling||!this.activeMonsterRef)return null;this.activeBattle.isRolling=!0;const e=this.activeBattle.lucky6Armed;this.activeBattle.lucky6Armed=!1;let t=!1,n;e?n=6:this.cursedNextRoll?(this.cursedNextRoll=!1,this.activeBattle.cursedNextRoll=!1,t=!0,n=1):n=Math.floor(Math.random()*6)+1;const i=n===6;return this.emitHud(),{rolled:n,isCrit:i,wasCursed:t}}resolveBattleRoll(e,t,n=!1){if(!this.activeBattle||!this.activeMonsterRef)return null;const i=t?e+2:e;this.activeBattle.turnCount++,this.activeBattle.enemyHp=Math.max(0,this.activeBattle.enemyHp-i),this.activeMonsterRef.hp=this.activeBattle.enemyHp,this.activeMonsterRef.hitFlash=.3,fe.playHit(t),t?Ve.heavy():Ve.medium();let r=0,a=!1;const o=this.activeBattle.enemyHp<=0;let l=!1;if(o){const h=this.activeBattle.monsterId;window.setTimeout(()=>{this.activeBattle?.monsterId===h&&(this.defeatActiveMonster(),this.emitHud())},720)}else{if(this.activeBattle.shieldTurns>0)this.activeBattle.shieldTurns--,a=!0,fe.playShieldBlock();else if(r=this.activeBattle.enemyDamage,this.hp=Math.max(0,this.hp-r),this.hp<=0){l=!0,fe.playHurt();const h=this.activeBattle.monsterId;window.setTimeout(()=>{this.activeBattle?.monsterId===h&&this.handlePlayerDeath()},760)}else fe.playHurt();this.activeBattle&&!l&&(this.activeBattle.isRolling=!1)}const c={rolled:e,damageDealt:i,isCrit:t,wasCursed:n,enemyCounterDamage:r,shieldBlocked:a,enemyDefeated:o,playerDefeated:l};return this.onBattleEvent?.(c),this.emitHud(),c}useItem(e){if(this.inventory[e]<=0)return!1;if(e==="heal")return this.hp>=Jn?(this.showToast("血量已滿！"),!1):(this.inventory.heal--,this.hp=Math.min(Jn,this.hp+oa),fe.playHeal(),Ve.success(),this.spawnBurst(this.diceGroup.position,3924099,12),this.showToast(`使用回復藥水：HP +${oa}`),this.emitHud(),!0);if(e==="lucky6"){if(!this.activeBattle)return this.showToast("「必出六點」請在戰鬥中使用！"),!1;if(this.activeBattle.lucky6Armed)return this.showToast("已啟用必出六點效果！"),!1;this.inventory.lucky6--,this.activeBattle.lucky6Armed=!0;const t=this.cursedNextRoll;return t&&(this.cursedNextRoll=!1,this.activeBattle.cursedNextRoll=!1),fe.playLucky6Arm(),Ve.medium(),this.showToast(t?"✨ 幸運六面淨化了厄運！下一次攻擊必出 6 暴擊！":"幸運六面已啟動：下一次攻擊必出 6 暴擊！"),this.emitHud(),!0}return e==="shield"?this.activeBattle?(this.inventory.shield--,this.activeBattle.shieldTurns+=2,fe.playShieldArm(),Ve.medium(),this.showToast("鐵壁護盾啟動：免疫接下來 2 回合敵人反擊！"),this.emitHud(),!0):(this.showToast("「鐵壁護盾」請在戰鬥中使用！"),!1):!1}finishRoll(e){const t={...this.faces};this.gridPos.copy(e.targetGrid),this.ridingPlatform=e.targetPlatform,e.targetPlatform||this.lastSafeGrid.copy(e.targetGrid),this.faces=ql(this.faces,e.dx,e.dz);const n=this.preBattleGrid.clone(),i=new Jt().setFromAxisAngle(e.axis,Math.PI/2).multiply(e.startQuat);this.diceMesh.quaternion.copy(this.snapQuaternion(i)),this.syncDiceToGrid(),this.steps++,this.squashTimer=.14,fe.playDiceStep(),Ve.light(),this.spawnBurst(new C(this.diceGroup.position.x,this.diceGroup.position.y-Wt+.08,this.diceGroup.position.z),15920089,6);const r=this.checkTileInteractions(t,e.startQuat);if(!this.recoilAnim&&(Math.round(this.gridPos.x)!==Math.round(n.x)||Math.round(this.gridPos.z)!==Math.round(n.z))&&this.breakCrackedTileAt(Math.round(n.x),Math.round(n.z)),!r&&this.screen==="playing"&&!this.activeBattle&&!this.recoilAnim&&!this.warpAnim&&!this.fallAnim&&!this.deathAnim&&this.tryContinueIceSlide(e.dx,e.dz)){this.emitHud();return}if(this.emitHud(),this.bufferedDir&&this.screen==="playing"&&!this.activeBattle&&!this.recoilAnim&&!this.slideAnim){const[a,o]=this.bufferedDir;this.bufferedDir=null,this.requestRoll(a,o)}else this.bufferedDir=null}finishSlide(e){const t=this.preBattleGrid.clone();this.gridPos.copy(e.targetGrid),this.ridingPlatform=e.targetPlatform,e.targetPlatform||this.lastSafeGrid.copy(e.targetGrid),this.syncDiceToGrid();const n=this.checkTileInteractions(this.faces,this.diceMesh.quaternion.clone());if(!this.recoilAnim&&(Math.round(this.gridPos.x)!==Math.round(t.x)||Math.round(this.gridPos.z)!==Math.round(t.z))&&this.breakCrackedTileAt(Math.round(t.x),Math.round(t.z)),!n&&this.screen==="playing"&&!this.activeBattle&&!this.recoilAnim&&!this.warpAnim&&!this.fallAnim&&!this.deathAnim&&this.tryContinueIceSlide(e.dx,e.dz)){this.emitHud();return}if(this.emitHud(),this.bufferedDir&&this.screen==="playing"&&!this.activeBattle&&!this.recoilAnim&&!this.slideAnim){const[i,r]=this.bufferedDir;this.bufferedDir=null,this.requestRoll(i,r)}else this.bufferedDir=null}tryContinueIceSlide(e,t){if(!this.world||this.ridingPlatform)return!1;const n=Math.round(this.gridPos.x),i=Math.round(this.gridPos.y),r=Math.round(this.gridPos.z);if(!this.world.iceTiles.has(Fn(n,r)))return!1;const a=n+e,o=r+t,l=Fn(a,o);let c=null;for(const f of this.world.platforms){if(f.locked)continue;const g=Math.hypot(f.currentGrid.x-a,f.currentGrid.z-o),_=Math.abs(f.currentGrid.y-i);if(g<.58&&_<.45){c=f;break}}const h=this.world.walkableTiles.get(l);if(h!==void 0&&Math.abs(h-i)<.45&&this.world.blockedTiles.has(l)||h!==void 0&&h>i+.45)return this.squashTimer=.14,fe.playDiceStep(),Ve.light(),this.spawnBurst(this.diceGroup.position.clone().add(new C(e*.55,-.35,t*.55)),12251903,8),!1;if(c||h!==void 0&&Math.abs(h-i)<.45){const f=c?c.currentGrid.y:h??i;this.preBattleGrid.set(n,i,r);const g=this.diceGroup.position.clone(),_=new C(a*re,f*re+Wt,o*re);return this.slideAnim={startPos:g,endPos:_,targetGrid:new C(a,f,o),targetPlatform:c,dx:e,dz:t,elapsed:0,duration:.115},fe.playIceSlide(),this.spawnBurst(new C(g.x,g.y-Wt+.1,g.z),12776959,5),!0}const u=new C(t,0,-e).normalize();return this.ridingPlatform=null,this.bufferedDir=null,this.fallAnim={startPos:this.diceGroup.position.clone(),vel:new C(e*4.4,.8,t*4.4),axis:u,startQuat:this.diceMesh.quaternion.clone(),elapsed:0,tipDuration:.14,splashed:!1},fe.playFallWhoosh(),Ve.medium(),!0}breakCrackedTileAt(e,t){if(!this.world)return;const n=Fn(e,t),i=this.world.crackedTiles.get(n);!i||i.broken||(i.broken=!0,i.breakAnim=.001,this.world.walkableTiles.delete(n),fe.playTileCrack(),Ve.light(),this.spawnBurst(new C(i.x*re,i.y*re-.1,i.z*re),12903669,14))}checkTileInteractions(e,t){if(!this.world||this.screen!=="playing")return!1;const n=Math.round(this.gridPos.x),i=Math.round(this.gridPos.y),r=Math.round(this.gridPos.z);this.justWarpedToPadId&&(this.world.warpPads.some(h=>h.def.id===this.justWarpedToPadId&&h.def.x===n&&h.def.z===r&&Math.abs(h.def.y-i)<.5)||(this.justWarpedToPadId=null));for(const c of this.world.chests)if(!c.opened&&c.def.x===n&&c.def.z===r&&Math.abs(c.def.y-i)<.5){const h=c.def.requirement,d=h.op==="=="?`= ${h.value}`:`≥ ${h.value}`,u=this.faces.top,f=h.op==="=="?u===h.value:u>=h.value;if(c.locked||!f){c.shakeTimer=.42,fe.playChestLocked(),Ve.medium();const _=this.preBattleGrid.clone();this.lastSafeGrid.copy(_);const m=this.diceGroup.position.clone(),p=new C(_.x*re,_.y*re+Wt,_.z*re);e&&(this.faces={...e});const v=t?t.clone():this.diceMesh.quaternion.clone();return this.recoilAnim={mode:"knockback",startPos:m,endPos:p,targetGrid:_,startQuat:this.diceMesh.quaternion.clone(),endQuat:this.snapQuaternion(v),peakHeight:1.55,elapsed:0,duration:.3},c.locked?this.showToast(`🔒 寶箱封印中！先擊敗【${c.guardLabel}】（開箱條件：頂面 ${d}）`):this.showToast(`🎲 點數不符！翻過去為 ${u} 點，需要 ${d}`),!0}c.opened=!0,c.badgeSprite.visible=!1,c.lockRing.visible=!1,this.inventory[c.def.item]++,fe.playChestOpen(),Ve.success();const g=c.def.item==="heal"?`回復藥水 (+${oa} HP)`:c.def.item==="lucky6"?"幸運六面 (必出 6 暴擊)":"鐵壁護盾 (2 回合免傷)";return this.showToast(`✨ 開啟寶箱！獲得【${g}】`),this.spawnBurst(c.group.position.clone().add(new C(0,.9,0)),16765785,18),!0}for(const c of this.world.monsters){const h=c.def.footprint??1,d=n>=c.def.x&&n<c.def.x+h&&r>=c.def.z&&r<c.def.z+h;if(!c.defeated&&d&&Math.abs(c.def.y-i)<.5){if(c.sealed){this.gridPos.copy(this.preBattleGrid),this.syncDiceToGrid(),fe.playChestLocked(),Ve.medium();const u=this.getRemainingGuardiansCount();return this.showToast(`魔王結界尚未解除！請先擊敗下層守衛（剩餘 ${u} 隻）`),!0}return this.startBattle(c),!0}}const[a,o,l]=this.currentLevel.portal;if(this.world.portal.unlocked&&a===n&&l===r&&Math.abs(o-i)<.5)return this.beginPortalWarpOut(),!0;for(const c of this.world.runeSwitches)if(!c.activated&&c.def.x===n&&c.def.z===r&&Math.abs(c.def.y-i)<.5){const h=c.def.requirement,d=h.op==="=="?`= ${h.value}`:`≥ ${h.value}`;if(h.op==="=="?this.faces.top===h.value:this.faces.top>=h.value){c.activated=!0,c.padMat.color.setHex(2278750),c.padMat.emissive.setHex(1483594),c.ringMat.color.setHex(8843180),c.ringMat.emissive.setHex(2278750),c.badgeSprite.visible=!1;for(const f of this.world.bridges)if(f.bridgeId===c.def.bridgeId&&!f.raised){f.raised=!0,f.group.visible=!0,f.ghostGroup.visible=!1;for(const g of f.tiles)this.world.walkableTiles.set(g.key,g.y),g.style==="ice"&&this.world.iceTiles.add(g.key),this.spawnBurst(new C(g.x*re,g.y*re+.3,g.z*re),16766287,10)}fe.playPuzzleSolve(),Ve.success(),this.spawnBurst(c.group.position.clone().add(new C(0,.6,0)),8843180,20),this.showToast(`✨ 符文共鳴成功！【${c.def.label??"隱藏神橋"}】已升起！`)}else c.pulseTimer=.55,fe.playChestLocked(),Ve.light(),this.showToast(`🔮 符文點數不符：目前頂面 ${this.faces.top} 點，需要 ${d} 才能升起${c.def.label??"石橋"}`)}for(const c of this.world.toggleSwitches)if(c.def.x===n&&c.def.z===r&&Math.abs(c.def.y-i)<.5){const h=this.world.activeToggleColor==="red"?"blue":"red";this.world.activeToggleColor=h;const d=h==="blue";for(const u of this.world.toggleBridges)if(u.active=u.color===h,u.ghostGroup.visible=!u.active,u.active){u.group.visible=!0;for(const f of u.tiles)this.world.walkableTiles.set(f.key,f.y)}else for(const f of u.tiles)this.world.walkableTiles.delete(f.key);for(const u of this.world.toggleSwitches)u.crystalMat.color.setHex(d?5688562:16739201),u.crystalMat.emissive.setHex(d?165063:14753096),u.ringMat.color.setHex(d?8184063:16735351),u.ringMat.emissive.setHex(d?165063:14753096);fe.playToggleSwitch(d),Ve.medium(),this.spawnBurst(c.group.position.clone().add(new C(0,.8,0)),d?5688562:16739201,18),this.showToast(d?"🔵 藍色星橋已實體化！（紅橋暫時消失）":"🔴 紅色星橋已實體化！（藍橋暫時消失）")}for(const c of this.world.warpPads)if(c.def.x===n&&c.def.z===r&&Math.abs(c.def.y-i)<.5&&c.def.id!==this.justWarpedToPadId){const h=this.world.warpPads.find(d=>d.def.pairId===c.def.pairId&&d.def.id!==c.def.id);if(h){const d=c.def.color==="gold"?16498468:c.def.color==="violet"?12616956:3718648;return this.spawnBurst(c.group.position.clone().add(new C(0,.7,0)),d,18),this.gridPos.set(h.def.x,h.def.y,h.def.z),this.lastSafeGrid.copy(this.gridPos),this.preBattleGrid.copy(this.gridPos),this.syncDiceToGrid(),this.squashTimer=.2,this.justWarpedToPadId=h.def.id,this.spawnBurst(h.group.position.clone().add(new C(0,.7,0)),d,22),fe.playWarpPad(),Ve.medium(),this.showToast(`⚡ 傳送陣啟動！保留頂面 ${this.faces.top} 點瞬移`),!0}}return!1}beginPortalWarpOut(){if(this.warpAnim)return;const e=this.diceGroup.position.clone();this.warpAnim={mode:"out",elapsed:0,duration:.56,basePos:e,arrivedBurstDone:!1},this.warpBeamGroup.position.set(e.x,e.y-Wt,e.z),this.warpBeamGroup.visible=!0,this.warpOuterMat.opacity=.52,this.warpCoreMat.opacity=.85,this.warpRingMat.opacity=.95,this.warpRingMesh.scale.setScalar(.8),fe.playTeleportOut(),Ve.medium(),this.spawnBurst(e.clone().add(new C(0,.5,0)),8186111,20),this.spawnBurst(e.clone().add(new C(0,.9,0)),16765785,18)}getRemainingGuardiansCount(){return this.world?this.world.monsters.filter(e=>!e.defeated&&!e.def.sealedUntilGuardiansCleared).length:0}skipBossIntro(){this.pendingBossBattle&&this.completeBossIntro()}completeBossIntro(){const e=this.pendingBossBattle;e&&(this.pendingBossBattle=null,this.bossIntroTimer=0,this.bossIntroTarget=null,this.onBossIntro?.(null),this.openBattleModal(e.mons,e.ambushDice,e.isCritAmbush,e.openingDamage))}startBattle(e){const t=this.faces.top,n=t===6,i=n?t+3:t;if(this.gridPos.copy(this.preBattleGrid),this.syncDiceToGrid(),e.def.kind==="boss"){this.pendingBossBattle={mons:e,ambushDice:t,isCritAmbush:n,openingDamage:i},this.bossIntroTimer=1.65,this.bossIntroTarget=e.group.position.clone().add(new C(0,1.85,0)),this.camShakeTimer=.52,this.camShakeIntensity=.4,fe.playBossIntro(),Ve.heavy();const r=e.def.bossVariant==="golem"?3924099:e.def.bossVariant==="seraph"||e.def.bossVariant==="frost_dragon"?8186111:e.def.bossVariant==="sphinx"?16498468:e.def.bossVariant==="astral_king"?12616956:16734767;this.spawnBurst(e.group.position.clone().add(new C(0,2.2,0)),r,28),this.onBossIntro?.({name:e.def.name,title:e.def.bossTitle??"世界霸主 · 終極強敵",variant:e.def.bossVariant??"dragon",stageCode:this.currentLevel.stageCode,ambushDice:t,isCritAmbush:n,openingDamage:i}),this.emitHud();return}fe.playBattleStart(!1),Ve.medium(),this.openBattleModal(e,t,n,i)}openBattleModal(e,t,n,i){if(e.hp=Math.max(0,e.hp-i),e.hitFlash=.3,e.hp<=0){this.activeMonsterRef=e,this.defeatActiveMonster(),this.showToast(`先手 ${t} 點直接秒殺 ${e.def.name}！`);return}this.activeMonsterRef=e,this.activeBattle={monsterId:e.def.id,name:e.def.name,kind:e.def.kind,bossVariant:e.def.bossVariant,theme:this.currentLevel.theme,enemyHp:e.hp,enemyMaxHp:e.maxHp,enemyDamage:e.def.damage,ambushDice:t,isCritAmbush:n,shieldTurns:0,lucky6Armed:!1,cursedNextRoll:this.cursedNextRoll,turnCount:0,isRolling:!1},this.emitHud()}skipBossVictory(){this.bossDefeatAnim&&(this.bossDefeatAnim.elapsed<.45||(fe.playClick(),this.finishBossDefeatCutscene()))}finishBossDefeatCutscene(){const e=this.bossDefeatAnim;!e||!this.world||(this.bossDefeatAnim=null,e.mons.group.visible=!1,e.mons.bodyMesh.position.set(0,0,0),e.mons.bodyMesh.rotation.z=0,this.onBossVictory?.(null),this.world.portal.unlocked||(this.world.portal.unlocked=!0,fe.playPortalUnlock(),this.spawnBurst(this.world.portal.group.position.clone().add(new C(0,1.2,0)),16765785,28)),this.showToast(`🏆 討伐 ${e.mons.def.name} 成功！金色傳送門已開啟！`),this.emitHud())}unlockEligibleChests(){if(!this.world)return 0;let e=0;for(const t of this.world.chests){if(!t.locked||t.opened)continue;t.guardMonsterIds.every(i=>{const r=this.world?.monsters.find(a=>a.def.id===i);return!r||r.defeated})&&(dg(t),e++,this.spawnBurst(t.group.position.clone().add(new C(0,.9,0)),16765785,20))}return e}defeatActiveMonster(){const e=this.activeMonsterRef;if(!e||!this.world)return;e.defeated=!0,this.activeBattle=null,this.activeMonsterRef=null,Ve.success();const t=this.unlockEligibleChests();if(e.def.kind==="boss"){fe.playBossDefeat(),Ve.heavy(),this.camShakeTimer=.9,this.camShakeIntensity=.52;const l=e.group.position.clone().add(new C(0,1.85,0));this.bossDefeatAnim={mons:e,targetPos:l,elapsed:0,duration:2.25,wave1Done:!1,wave2Done:!1,collapsed:!1},this.spawnBurst(l,16765785,30),this.onBossVictory?.({name:e.def.name,title:e.def.bossTitle??"世界霸主 · 討伐成功",variant:e.def.bossVariant??"dragon",stageCode:this.currentLevel.stageCode}),this.emitHud();return}e.group.visible=!1,fe.playEnemyDefeat(),this.spawnBurst(e.group.position.clone().add(new C(0,.9,0)),16743239,22);const n=this.getRemainingGuardiansCount();let i=!1,r="";if(n===0){for(const l of this.world.platforms)if(l.locked){l.locked=!1,l.phaseTime=0;const c=l.def.kind==="elevator";l.deckMat.color.setHex(c?7198202:13933396),l.deckMat.emissive.setHex(c?1797800:3875337),l.deckMat.emissiveIntensity=c?.65:.2,l.lockBadge&&(l.lockBadge.visible=!1),this.spawnBurst(l.group.position.clone().add(new C(0,.8,0)),7198202,20),i=!0}for(const l of this.world.monsters)l.sealed&&(l.sealed=!1,r=l.def.name,l.sealMesh&&(l.sealMesh.visible=!1),this.spawnBurst(l.group.position.clone().add(new C(0,1.2,0)),16762967,26),i=!0)}const a=t>0?" · 🔓 寶箱已解鎖！":"",o=this.world.monsters.filter(l=>!l.defeated).length;o===0&&!this.world.portal.unlocked?(this.world.portal.unlocked=!0,fe.playPortalUnlock(),this.spawnBurst(this.world.portal.group.position.clone().add(new C(0,1.2,0)),16765785,24),this.showToast(this.currentLevel.isTutorial?"擊敗史萊姆！左側寶箱已解鎖，也可直接踏進金色傳送門！":`全部守衛已擊倒！金色傳送門已開啟！${a}`)):i?(fe.playBossUnseal(),Ve.heavy(),this.showToast(`⚡ 封印解除！機關已啟動，討伐 ${r||"關底首領"}！${a}`)):n>0&&this.world.monsters.some(l=>l.sealed)?this.showToast(`擊敗 ${e.def.name}！還剩 ${n} 位守衛${a}`):this.showToast(`擊敗 ${e.def.name}！剩餘守衛：${o}${a}`)}handlePlayerDeath(){this.deathAnim||(fe.playPlayerDeath(),Ve.error(),this.activeBattle=null,this.activeMonsterRef=null,this.rollAnim=null,this.bumpAnim=null,this.recoilAnim=null,this.bufferedDir=null,this.camShakeTimer=.52,this.camShakeIntensity=.48,this.hurtFlashTimer=.6,this.hurtFlashColor.setHex(16722731),this.deathAnim={origin:this.diceGroup.position.clone(),elapsed:0,shatterAt:.48,shattered:!1,overlayShown:!1},this.emitHud())}dismissPlayerDeath(){this.deathAnim&&(!this.deathAnim.overlayShown||this.deathAnim.elapsed<.72||(fe.playClick(),this.onPlayerDeath?.(null),this.completePlayerDeath()))}completePlayerDeath(){if(this.deathAnim=null,this.lives--,this.livesLostThisRun++,this.lives<=0){this.diceGroup.visible=!1,this.diceShadow.visible=!1,this.screen="gameover",fe.playGameOver(),this.emitHud();return}this.loadLevel(this.currentLevel.id,"playing",!1,!0,!0)}handleLevelClear(){if(!this.world)return;this.screen="victory";const e=an[an.length-1].id;this.isFinalVictory=this.currentLevel.id===e;const t=this.world.chests.every(r=>r.opened);let n=1;this.livesLostThisRun===0&&n++,(t||this.steps<=this.currentLevel.parSteps)&&n++,this.resultStars=n,this.currentLevel.isTutorial&&(this.saveData.tutorialDone=!0);const i=this.saveData.records[this.currentLevel.id]??{stars:0,bestSteps:null};this.saveData.records[this.currentLevel.id]={cleared:!0,stars:Math.max(i.stars,n),bestSteps:i.bestSteps===null?this.steps:Math.min(i.bestSteps,this.steps)},!this.currentLevel.isTutorial&&this.currentLevel.id<e&&(this.saveData.unlockedLevel=Math.max(this.saveData.unlockedLevel,this.currentLevel.id+1)),Xl(this.saveData),fe.playVictory(),Ve.success(),this.spawnBurst(this.diceGroup.position.clone().add(new C(0,1,0)),16765785,32),this.emitHud()}buildTutorialStatus(e,t){if(!this.currentLevel.isTutorial||this.screen!=="playing")return null;const n=this.steps>=2,i=this.tutorialCameraUsed,r=e>=1,a=t>=1,o=[{done:n,title:"步驟 1/4 · 翻滾前進",instruction:"單指滑動畫面（或點左下方向盤）翻滾 2 步，方向盤數字會預告翻過去後的頂面點數！"},{done:i,title:"步驟 2/4 · 視角旋轉與縮放",instruction:"雙指拖曳可旋轉角度、雙指捏合可縮放畫面（或點右上角 🎥 快速切換視角）"},{done:a,title:"步驟 3/4 · 先手點數戰鬥",instruction:"撞擊右側史萊姆會直接用「頂面點數」造成先手傷害（6 點再觸發暴擊！）"},{done:r,title:"步驟 4/4 · 解封與控骰開箱",instruction:"擊敗怪物解封後，翻出頂面 ≥ 4 翻上左側寶箱即可開啟（條件不符會彈回！）"}],l=o.findIndex(c=>!c.done);return l===-1?{active:!0,stepIndex:4,totalSteps:4,title:"教學完成！",instruction:"踏進北側發光的金色傳送門，正式展開冒險吧！",completedAll:!0}:{active:!0,stepIndex:l,totalSteps:4,title:o[l].title,instruction:o[l].instruction,completedAll:!1}}syncDiceToGrid(){this.diceGroup.position.set(this.gridPos.x*re,this.gridPos.y*re+Wt,this.gridPos.z*re)}snapQuaternion(e){const t=new xt().makeRotationFromQuaternion(e),n=t.elements;for(let i=0;i<16;i++)i===12||i===13||i===14||(n[i]=Math.abs(n[i])>.5?Math.sign(n[i]):0);return n[15]=1,new Jt().setFromRotationMatrix(t)}spawnBurst(e,t,n){const i=new B({color:t,emissive:t,emissiveIntensity:.35,roughness:.4});for(let r=0;r<n;r++){const a=new R(this.particleGeo,i);a.position.copy(e);const o=Math.random()*Math.PI*2,l=1.4+Math.random()*2.8,c=new C(Math.cos(o)*l,2.2+Math.random()*3.2,Math.sin(o)*l);this.scene.add(a),this.particles.push({mesh:a,vel:c,life:0,maxLife:.45+Math.random()*.3})}}clearParticles(){for(const e of this.particles)this.scene.remove(e.mesh);this.particles=[]}showToast(e){this.toastText=e,this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastText=null,this.emitHud()},2800),this.emitHud()}emitHud(){const e=this.world?this.world.monsters.length:0,t=this.world?this.world.monsters.filter(g=>g.defeated).length:0,n=this.world?this.world.monsters.filter(g=>!g.def.sealedUntilGuardiansCleared):[],i=n.length,r=n.filter(g=>g.defeated).length,a=this.world?this.world.monsters.filter(g=>g.def.sealedUntilGuardiansCleared):[],o=a.length>0,l=o&&a.every(g=>!g.sealed),c=a[0]?.def.name.replace(/\s*BOSS$/i,"")??null,h=an.find(g=>g.id===this.currentLevel.id+1),d=!!(h&&!this.currentLevel.isTutorial&&h.world===this.currentLevel.world),u=this.world?this.world.chests.length:0,f=this.world?this.world.chests.filter(g=>g.opened).length:0;this.onHudChange({screen:this.screen,levelId:this.currentLevel.id,worldId:this.currentLevel.world,stageCode:this.currentLevel.stageCode,levelName:this.currentLevel.name,isTutorial:!!this.currentLevel.isTutorial,nextIsSameWorld:d,hp:this.hp,maxHp:Jn,lives:this.lives,maxLives:rs,steps:this.steps,monstersDefeated:t,monstersTotal:e,guardiansDefeated:r,guardiansTotal:i,hasSealedBoss:o,bossSealBroken:l,bossName:c,chestsOpened:f,chestsTotal:u,portalUnlocked:this.world?.portal.unlocked??!1,cursedNextRoll:this.cursedNextRoll,faces:{...this.faces},rollPreviews:this.getScreenRollPreviews(),inventory:{...this.inventory},battle:this.activeBattle?{...this.activeBattle}:null,tutorial:this.buildTutorialStatus(f,t),toast:this.toastText,resultStars:this.resultStars,isFinalVictory:this.isFinalVictory})}updateWorld(e){if(!this.world)return;const t=this.world.water.geometry.attributes.position;for(let i=0;i<t.count;i++){const r=t.getX(i),a=t.getZ(i),o=Math.sin(r*.14+this.time*1.4)*.24+Math.cos(a*.16+this.time*1.1)*.2;t.setY(i,this.world.waterBaseY[i]+o)}t.needsUpdate=!0;for(let i=0;i<this.world.clouds.length;i++){const r=this.world.clouds[i],a=r.userData;a.radius!==void 0&&a.angle!==void 0&&a.angularSpeed!==void 0&&(a.angle+=e*a.angularSpeed,r.position.x=Math.cos(a.angle)*a.radius,r.position.z=Math.sin(a.angle)*a.radius,r.position.y=(a.baseY??0)+Math.sin(this.time*.6+i)*.35,r.rotation.y=-a.angle)}for(const i of this.world.platforms){if(i.locked){i.deckMat.emissiveIntensity=.45+Math.sin(this.time*3.5)*.2,i.lockBadge&&(i.lockBadge.position.y=1.32+Math.sin(this.time*2.8)*.1);continue}i.phaseTime+=e;const r=Math.max(1.2,(i.def.period-i.def.pauseAtEnds*2)/2),a=i.def.pauseAtEnds*2+r*2,o=i.phaseTime%a;let l=0;if(o<i.def.pauseAtEnds)l=0,i.atEndA=!0,i.atEndB=!1;else if(o<i.def.pauseAtEnds+r){const _=(o-i.def.pauseAtEnds)/r;l=_*_*(3-2*_),i.atEndA=!1,i.atEndB=!1}else if(o<i.def.pauseAtEnds*2+r)l=1,i.atEndA=!1,i.atEndB=!0;else{const _=(o-(i.def.pauseAtEnds*2+r))/r;l=1-_*_*(3-2*_),i.atEndA=!1,i.atEndB=!1}const c=i.def.from[0],h=i.def.from[1],d=i.def.from[2],u=i.def.to[0],f=i.def.to[1],g=i.def.to[2];i.currentGrid.set(c+(u-c)*l,h+(f-h)*l,d+(g-d)*l),i.group.position.set(i.currentGrid.x*re,i.currentGrid.y*re,i.currentGrid.z*re)}if(this.pendingBossBattle&&this.bossIntroTimer>0&&(this.bossIntroTimer-=e,this.bossIntroTimer<=0&&this.completeBossIntro()),this.bossDefeatAnim){const i=this.bossDefeatAnim;i.elapsed+=e;const r=Math.min(1,i.elapsed/i.duration),a=(i.mons.def.footprint??1)>=2?1.85:1,o=i.mons.def.bossVariant==="golem"?3924099:i.mons.def.bossVariant==="seraph"||i.mons.def.bossVariant==="frost_dragon"?8186111:i.mons.def.bossVariant==="sphinx"?16498468:i.mons.def.bossVariant==="astral_king"?12616956:16734767;if(r<.52){const l=r/.52;i.mons.bodyMesh.position.x=Math.sin(this.time*58)*(.22+l*.28),i.mons.bodyMesh.position.z=Math.cos(this.time*52)*(.18+l*.24),i.mons.bodyMesh.position.y=Math.max(-.5,-l*.45),i.mons.bodyMesh.rotation.z=l*.42*Math.sin(this.time*18),i.mons.bodyMesh.rotation.y+=e*(4+l*10);const c=Math.max(.15,1-l*l*.78);i.mons.bodyMesh.scale.setScalar(a*c),!i.wave1Done&&r>=.16&&(i.wave1Done=!0,this.camShakeTimer=.42,this.camShakeIntensity=.52,Ve.heavy(),this.spawnBurst(i.targetPos.clone().add(new C(-.9,.5,.6)),o,26),this.spawnBurst(i.targetPos.clone().add(new C(.9,.3,-.5)),16765785,22)),!i.wave2Done&&r>=.34&&(i.wave2Done=!0,this.camShakeTimer=.48,this.camShakeIntensity=.6,Ve.heavy(),this.spawnBurst(i.targetPos.clone().add(new C(.7,.8,.8)),16743239,28),this.spawnBurst(i.targetPos.clone().add(new C(-.8,.2,-.7)),16777215,24))}else i.collapsed||(i.collapsed=!0,i.mons.group.visible=!1,i.mons.bodyMesh.position.set(0,0,0),i.mons.bodyMesh.rotation.z=0,i.mons.bodyMesh.scale.setScalar(a),this.camShakeTimer=.55,this.camShakeIntensity=.68,Ve.heavy(),this.spawnBurst(i.targetPos,16765785,44),this.spawnBurst(i.targetPos.clone().add(new C(0,.6,0)),o,34),this.spawnBurst(i.targetPos.clone().add(new C(0,1.1,0)),16777215,26),this.world&&!this.world.portal.unlocked&&(this.world.portal.unlocked=!0,fe.playPortalUnlock(),this.spawnBurst(this.world.portal.group.position.clone().add(new C(0,1.2,0)),16765785,30)))}if(this.warpAnim){const i=this.warpAnim;i.elapsed+=e;const r=Math.min(1,i.elapsed/i.duration);if(i.mode==="out"){let a=1,o=0;if(r<.22){const h=r/.22;a=1+Math.sin(h*Math.PI*.5)*.08,o=h*.45}else{const h=(r-.22)/.78,d=h*h;a=Math.max(.01,1.08*(1-d)),o=.45+d*4.2}const l=r*r*Math.PI*4.5;this.diceGroup.position.set(i.basePos.x,i.basePos.y+o,i.basePos.z),this.diceGroup.rotation.y=l,this.diceGroup.scale.setScalar(a),this.diceShadow.scale.setScalar(Math.max(.05,1-r));const c=r<.72?1:(1-r)/.28;this.warpOuterMat.opacity=.54*c,this.warpCoreMat.opacity=.86*c,this.warpRingMat.opacity=.9*(1-r),this.warpRingMesh.scale.setScalar(.8+r*1.4),r>=1&&(this.warpAnim=null,this.warpBeamGroup.visible=!1,this.diceGroup.visible=!1,this.diceShadow.visible=!1,this.diceGroup.rotation.y=0,this.diceGroup.scale.set(1,1,1),this.handleLevelClear())}else{if(r<.65){const a=r/.65,o=1-Math.pow(1-a,3),l=(1-o)*3.8,c=Math.max(.02,o);this.diceGroup.position.set(i.basePos.x,i.basePos.y+l,i.basePos.z),this.diceGroup.rotation.y=(1-o)*Math.PI*3,this.diceGroup.scale.setScalar(c),this.diceShadow.scale.setScalar(.2+o*.8),this.warpOuterMat.opacity=.52*(1-a*.35),this.warpCoreMat.opacity=.85*(1-a*.45),this.warpRingMat.opacity=.9*(1-a*.2),this.warpRingMesh.scale.setScalar(1.3-a*.3)}else{i.arrivedBurstDone||(i.arrivedBurstDone=!0,fe.playTeleportArrive(),Ve.medium(),this.spawnBurst(i.basePos.clone().add(new C(0,.25,0)),8186111,18),this.spawnBurst(i.basePos.clone().add(new C(0,.45,0)),16765785,14));const a=(r-.65)/.35,o=Math.sin(a*Math.PI)*(1-a*.55),l=1+o*.09,c=1-o*.1;this.diceGroup.position.copy(i.basePos),this.diceGroup.rotation.y=0,this.diceGroup.scale.set(l,c,l),this.diceShadow.scale.setScalar(1);const h=1-a;this.warpOuterMat.opacity=.34*h,this.warpCoreMat.opacity=.48*h,this.warpRingMat.opacity=.72*h,this.warpRingMesh.scale.setScalar(1+a*1.15)}r>=1&&(this.warpAnim=null,this.warpBeamGroup.visible=!1,this.diceGroup.position.copy(i.basePos),this.diceGroup.rotation.y=0,this.diceGroup.scale.set(1,1,1),this.diceShadow.scale.setScalar(1))}}for(let i=0;i<this.world.monsters.length;i++){const r=this.world.monsters[i];if(r.defeated)continue;const a=(r.def.footprint??1)>=2?1.85:1,o=Math.sin(this.time*3.1+i*1.4)*(a>1?.16:.12);if(r.bodyMesh.position.y=o,r.bodyMesh.rotation.y=Math.sin(this.time*1.2+i)*.35,r.sealed&&r.sealMesh&&(r.sealMesh.children[0].rotation.y+=e*.55,r.sealMesh.children[1].rotation.y-=e*.75),r.hitFlash>0){r.hitFlash=Math.max(0,r.hitFlash-e);const l=1+Math.sin(r.hitFlash*40)*.12;r.bodyMesh.scale.set(l*a,(2-l)*a,l*a)}else r.bodyMesh.scale.setScalar(a)}for(const i of this.world.chests)if(i.opened)i.openAnim=Math.min(1,i.openAnim+e*4.5),i.lidPivot.rotation.x=-i.openAnim*1.65,i.gemMesh.visible=!1,i.lockRing.visible=!1,i.badgeSprite.visible=!1,i.group.rotation.z=0;else{if(i.gemMesh.position.y=1.12+Math.sin(this.time*3.2)*.12,i.gemMesh.rotation.y+=e*1.8,i.badgeSprite.position.y=1.88+Math.sin(this.time*2.6)*.08,i.locked){i.lockRing.rotation.z+=e*1.3;const r=1+Math.sin(this.time*4.2)*.06;i.lockRing.scale.setScalar(r)}i.shakeTimer>0?(i.shakeTimer=Math.max(0,i.shakeTimer-e),i.group.rotation.z=Math.sin(i.shakeTimer*48)*.16):i.group.rotation.z=0}for(const i of this.world.crackedTiles.values())i.broken&&i.mesh.visible&&(i.breakAnim+=e,i.mesh.position.y-=e*(4.5+i.breakAnim*18),i.mesh.rotation.x+=e*3.8,i.mesh.rotation.z+=e*2.6,i.mesh.position.y<-6&&(i.mesh.visible=!1));for(const i of this.world.bridges)if(i.raised&&i.anim<1){i.anim=Math.min(1,i.anim+e*2.8);const r=1-Math.pow(1-i.anim,3);i.group.position.y=i.baseY-(1-r)*2.6}for(const i of this.world.toggleBridges){const r=i.active?1:0;Math.abs(i.anim-r)>.001&&(i.anim+=(r-i.anim)*Math.min(1,e*11),i.group.position.y=i.baseY-(1-i.anim)*1.4,!i.active&&i.anim<.06&&(i.anim=0,i.group.visible=!1))}for(const i of this.world.runeSwitches)i.activated||(i.badgeSprite.position.y=1.55+Math.sin(this.time*2.8+i.def.x)*.08,i.pulseTimer>0?(i.pulseTimer=Math.max(0,i.pulseTimer-e),i.ringMat.color.setHex(16739125),i.ringMat.emissive.setHex(15357964),i.ringMat.emissiveIntensity=1.6+Math.sin(this.time*36)*.4):(i.ringMat.color.setHex(16769126),i.ringMat.emissive.setHex(16096779),i.ringMat.emissiveIntensity=.95+Math.sin(this.time*3.5)*.25));for(const i of this.world.warpPads){i.ringOuter.rotation.z+=e*1.4,i.ringInner.rotation.z-=e*2.3;const r=1+Math.sin(this.time*4.2+i.def.x)*.07;i.beam.scale.set(r,1,r)}for(const i of this.world.toggleSwitches)i.crystal.rotation.y+=e*2.2,i.crystal.position.y=.86+Math.sin(this.time*3.6+i.def.x)*.1;this.trapCooldown>0&&(this.trapCooldown=Math.max(0,this.trapCooldown-e));for(const i of this.world.traps){const r=(this.time+(i.def.phase??0))%i.def.period/i.def.period,a=r>=.42&&r<.58,o=r>=.58;i.warning=a,i.active=o,i.triggerAnim>0&&(i.triggerAnim=Math.max(0,i.triggerAnim-e*2.4));const l=i.triggerAnim;if(i.def.kind==="spike"){const c=o?.08+l*.28:a?-.26:-.58;i.mechanism.position.y+=(c-i.mechanism.position.y)*Math.min(1,e*18),a?(i.mechanism.position.x=Math.sin(this.time*55)*.05,i.ringMat.color.setHex(16498468),i.ringMat.emissive.setHex(16096779),i.ringMat.emissiveIntensity=.9+Math.sin(this.time*24)*.35):o?(i.mechanism.position.x=0,i.mechanism.rotation.y+=e*(5.2+l*10),i.ringMat.color.setHex(16731195),i.ringMat.emissive.setHex(14231068),i.ringMat.emissiveIntensity=1.35+l*.9):(i.mechanism.position.x=0,i.ringMat.color.setHex(6583435),i.ringMat.emissive.setHex(1976635),i.ringMat.emissiveIntensity=.2)}else if(i.def.kind==="flame"){const c=.9+Math.sin(this.time*28+i.def.x)*.16,h=o?(1.05+l*.45)*c:a?.28*c:.01;i.mechanism.scale.y+=(h-i.mechanism.scale.y)*Math.min(1,e*16);const d=o?1+Math.sin(this.time*22)*.08+l*.25:a?.55:.01;i.mechanism.scale.x=d,i.mechanism.scale.z=d,i.mechanism.visible=i.mechanism.scale.y>.04,i.secondary&&(i.secondary.rotation.y+=e*(o?6.5:2.2)),a?(i.ringMat.color.setHex(16498468),i.ringMat.emissive.setHex(16347926),i.ringMat.emissiveIntensity=1.1+Math.sin(this.time*26)*.4):o?(i.ringMat.color.setHex(16743209),i.ringMat.emissive.setHex(16727296),i.ringMat.emissiveIntensity=1.6+l*.9):(i.ringMat.color.setHex(5722958),i.ringMat.emissive.setHex(4396039),i.ringMat.emissiveIntensity=.25)}else if(i.def.kind==="spring"){const c=l>0?Math.sin(l*Math.PI*3)*l*.9:0,h=(o?.24:a?.1:0)+Math.max(0,c);if(i.mechanism.position.y+=(h-i.mechanism.position.y)*Math.min(1,e*20),i.secondary){const d=.5+i.mechanism.position.y*2.2;i.secondary.scale.set(1,Math.max(.45,d),1)}a?(i.mechanism.position.x=Math.sin(this.time*52)*.06,i.ringMat.color.setHex(16638023),i.ringMat.emissive.setHex(16096779),i.ringMat.emissiveIntensity=1+Math.sin(this.time*24)*.35):o?(i.mechanism.position.x=0,i.mechanism.rotation.y+=e*1.8,i.ringMat.color.setHex(16752412),i.ringMat.emissive.setHex(15357964),i.ringMat.emissiveIntensity=1.35+l*.9):(i.mechanism.position.x=0,i.ringMat.color.setHex(6583435),i.ringMat.emissive.setHex(1976635),i.ringMat.emissiveIntensity=.2)}else{const c=o?1.05+l*.4:a?.38:.01;i.mechanism.scale.y+=(c-i.mechanism.scale.y)*Math.min(1,e*14),i.mechanism.visible=i.mechanism.scale.y>.04,i.mechanism.rotation.y+=e*(o?3.8:1.5),i.secondary&&(i.secondary.rotation.y-=e*(o?4.2:a?2.8:.6)),a?(i.ringMat.color.setHex(15235577),i.ringMat.emissive.setHex(12592851),i.ringMat.emissiveIntensity=1+Math.sin(this.time*22)*.35):o?(i.ringMat.color.setHex(12616956),i.ringMat.emissive.setHex(9647082),i.ringMat.emissiveIntensity=1.55+l*.9):(i.ringMat.color.setHex(5983098),i.ringMat.emissive.setHex(3018853),i.ringMat.emissiveIntensity=.25)}o&&this.screen==="playing"&&!this.activeBattle&&!this.rollAnim&&!this.recoilAnim&&!this.fallAnim&&!this.deathAnim&&!this.bossDefeatAnim&&!this.warpAnim&&this.trapCooldown<=0&&Math.round(this.gridPos.x)===i.def.x&&Math.round(this.gridPos.z)===i.def.z&&Math.abs(this.gridPos.y-i.def.y)<.5&&this.triggerTrapHit(i)}const n=this.world.portal;n.ringOuter.rotation.z+=e*(n.unlocked?1.6:.25),n.ringInner.rotation.z-=e*(n.unlocked?2.4:.35),n.unlocked?(n.ringMat.color.setHex(16765785),n.ringMat.emissive.setHex(16754176),n.ringMat.emissiveIntensity=1.2+Math.sin(this.time*4.5)*.35,n.beamMat.opacity=.24+Math.sin(this.time*4)*.08):(n.ringMat.color.setHex(7307158),n.ringMat.emissive.setHex(2766410),n.ringMat.emissiveIntensity=.4,n.beamMat.opacity=0)}triggerTrapHit(e){e.triggerAnim=1,this.trapCooldown=1.55,this.bufferedDir=null,e.def.kind!=="curse"&&(this.hp=Math.max(0,this.hp-e.def.damage)),this.camShakeTimer=.34,this.camShakeIntensity=e.def.kind==="flame"?.58:.44,Ve.heavy();const t=this.diceGroup.position.clone(),n=this.diceMesh.quaternion.clone();if(e.def.kind==="spike")fe.playTrapSpike(),this.hurtFlashTimer=.48,this.hurtFlashColor.setHex(16726831),this.spawnBurst(t,16731195,20),this.recoilAnim={mode:"hop",startPos:t,endPos:t.clone(),targetGrid:this.gridPos.clone(),startQuat:n,endQuat:n.clone(),peakHeight:1.75,elapsed:0,duration:.38},this.onTrapHit?.({kind:"spike",title:`💥 地刺 -${e.def.damage} HP`,subtitle:"注意橘黃預告閃光再前進！",tone:"red"});else if(e.def.kind==="flame")fe.playTrapFlame(),this.hurtFlashTimer=.52,this.hurtFlashColor.setHex(16738842),this.spawnBurst(t,16747546,26),this.recoilAnim={mode:"hop",startPos:t,endPos:t.clone(),targetGrid:this.gridPos.clone(),startQuat:n,endQuat:n.clone(),peakHeight:2,elapsed:0,duration:.42},this.onTrapHit?.({kind:"flame",title:`🔥 烈焰 -${e.def.damage} HP`,subtitle:"等火柱熄滅後再通過！",tone:"orange"});else if(e.def.kind==="spring"){fe.playTrapSpring(),this.hurtFlashTimer=.42,this.hurtFlashColor.setHex(16096779),this.spawnBurst(t,16762949,20);const i=this.preBattleGrid.clone(),r=new C(i.x*re,i.y*re+Wt,i.z*re);this.recoilAnim={mode:"knockback",startPos:t,endPos:r,targetGrid:i,startQuat:n,endQuat:n.clone(),peakHeight:2.8,elapsed:0,duration:.46},this.onTrapHit?.({kind:"spring",title:`🌀 彈簧彈飛 -${e.def.damage} HP`,subtitle:"被彈回上一格了！",tone:"orange"})}else this.cursedNextRoll=!0,fe.playTrapCurse(),this.hurtFlashTimer=.56,this.hurtFlashColor.setHex(11032055),this.spawnBurst(t,12616956,24),this.recoilAnim={mode:"hop",startPos:t,endPos:t.clone(),targetGrid:this.gridPos.clone(),startQuat:n,endQuat:n.clone(),peakHeight:1.65,elapsed:0,duration:.4},this.onTrapHit?.({kind:"curse",title:"🔮 中了厄運詛咒！",subtitle:"負面狀態：下一次戰鬥攻擊必定為 1 點！",tone:"purple"});this.hp<=0?(this.recoilAnim=null,this.handlePlayerDeath()):this.emitHud()}handleAbyssFallImpact(e,t){const n=this.currentLevel.theme;fe.playFallImpact(n),Ve.heavy(),this.camShakeTimer=.42,this.camShakeIntensity=.55,n==="dungeon"?(this.spawnBurst(e,16734751,26),this.spawnBurst(e.clone().add(new C(0,.4,0)),16765276,18)):n==="sky"?(this.spawnBurst(e,16777215,26),this.spawnBurst(e.clone().add(new C(0,.3,0)),12248829,16)):n==="frost"?(this.spawnBurst(e,9167095,26),this.spawnBurst(e.clone().add(new C(0,.4,0)),16777215,18)):n==="desert"?(this.spawnBurst(e,15910258,26),this.spawnBurst(e.clone().add(new C(0,.3,0)),14064462,18)):n==="crystal"?(this.spawnBurst(e,12616956,26),this.spawnBurst(e.clone().add(new C(0,.4,0)),8186111,18)):(this.spawnBurst(e,8186111,26),this.spawnBurst(e.clone().add(new C(0,.4,0)),16777215,18)),this.fallAnim=null,this.diceGroup.visible=!1,this.diceShadow.visible=!1;const i=Math.max(0,this.lives-1),r=n==="dungeon"?"墜落岩漿！生命 ♥ -1":n==="sky"?"墜落雲海！生命 ♥ -1":n==="frost"?"墜落冰海！生命 ♥ -1":n==="desert"?"墜落流沙！生命 ♥ -1":n==="crystal"?"墜入星界虛空！生命 ♥ -1":"墜落海中！生命 ♥ -1",a=n==="dungeon"?"🌋":n==="sky"?"☁️":n==="frost"?"❄️":n==="desert"?"🏜️":n==="crystal"?"🌌":"💦";this.deathAnim={origin:e.clone(),elapsed:.48,shatterAt:0,shattered:!0,overlayShown:!0},this.onPlayerDeath?.({stageCode:this.currentLevel.stageCode,levelName:this.currentLevel.name,remainingLives:i,maxLives:rs,isGameOver:i<=0,causeTitle:r,emblem:a}),this.emitHud()}updateDice(e){if(this.deathAnim){const t=this.deathAnim;if(t.elapsed+=e,t.elapsed<t.shatterAt){const n=t.elapsed/t.shatterAt,i=(.14+n*.2)*(1-n*.15);this.diceGroup.position.set(t.origin.x+Math.sin(this.time*72)*i,t.origin.y+n*.55,t.origin.z+Math.cos(this.time*68)*i),this.diceGroup.rotation.y+=e*(6+n*16),this.diceGroup.scale.setScalar(1+n*.18)}else if(t.shattered){if(!t.overlayShown&&t.elapsed>=t.shatterAt+.14){t.overlayShown=!0;const n=Math.max(0,this.lives-1);this.onPlayerDeath?.({stageCode:this.currentLevel.stageCode,levelName:this.currentLevel.name,remainingLives:n,maxLives:rs,isGameOver:n<=0})}}else{t.shattered=!0,this.diceGroup.visible=!1,this.diceShadow.visible=!1,this.camShakeTimer=.42,this.camShakeIntensity=.56,Ve.heavy();const n=t.origin.clone().add(new C(0,.5,0)),i=this.diceSkin==="slime"?3718648:16513006;this.spawnBurst(n,16726831,28),this.spawnBurst(n,i,24),this.spawnBurst(n,2369588,14)}return}else if(this.fallAnim){const t=this.fallAnim;if(t.elapsed+=e,t.elapsed<t.tipDuration){const n=t.elapsed/t.tipDuration;this.diceGroup.position.x=t.startPos.x+t.vel.x*t.elapsed*.55,this.diceGroup.position.z=t.startPos.z+t.vel.z*t.elapsed*.55,this.diceGroup.position.y=t.startPos.y+Math.sin(n*Math.PI)*.28-n*n*.4;const i=new Jt().setFromAxisAngle(t.axis,n*(Math.PI*.6));this.diceMesh.quaternion.copy(i).multiply(t.startQuat)}else{t.vel.y-=32*e,this.diceGroup.position.addScaledVector(t.vel,e);const n=new Jt().setFromAxisAngle(t.axis,e*8.5);this.diceMesh.quaternion.premultiply(n)}this.diceShadow.visible=!1,!t.splashed&&this.diceGroup.position.y<=-3.75&&(t.splashed=!0,this.handleAbyssFallImpact(new C(this.diceGroup.position.x,-3.55,this.diceGroup.position.z),t.startQuat))}else if(this.recoilAnim){const t=this.recoilAnim;t.elapsed+=e;const n=Math.min(1,t.elapsed/t.duration),i=ui.lerp(t.startPos.x,t.endPos.x,n),r=ui.lerp(t.startPos.z,t.endPos.z,n),a=ui.lerp(t.startPos.y,t.endPos.y,n),o=4*n*(1-n)*t.peakHeight;if(this.diceGroup.position.set(i,a+o,r),t.mode==="curseFlip"){const l=new Jt().setFromAxisAngle(new C(0,1,0),Math.sin(n*Math.PI)*Math.PI*1.5);this.diceMesh.quaternion.slerpQuaternions(t.startQuat,t.endQuat,n).premultiply(l)}else if(t.mode==="knockback"){const l=new Jt().setFromAxisAngle(new C(1,.5,0).normalize(),n*Math.PI*2);this.diceMesh.quaternion.copy(t.startQuat).premultiply(l)}else{const l=Math.sin(n*Math.PI*3)*(1-n)*.35,c=new Jt().setFromAxisAngle(new C(0,0,1),l);this.diceMesh.quaternion.copy(t.startQuat).premultiply(c)}n>=1&&(this.gridPos.copy(t.targetGrid),this.diceMesh.quaternion.copy(t.endQuat),this.syncDiceToGrid(),this.recoilAnim=null,this.squashTimer=.16,fe.playDiceBounce(.7),this.emitHud())}else if(this.slideAnim){const t=this.slideAnim;t.elapsed+=e;const n=Math.min(1,t.elapsed/t.duration);t.targetPlatform&&t.endPos.set(t.targetPlatform.currentGrid.x*re,t.targetPlatform.currentGrid.y*re+Wt,t.targetPlatform.currentGrid.z*re),this.diceGroup.position.lerpVectors(t.startPos,t.endPos,n),n>=1&&(this.slideAnim=null,this.finishSlide(t))}else if(this.rollAnim){const t=this.rollAnim;t.elapsed+=e;const n=Math.min(1,t.elapsed/t.duration),i=n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;t.targetPlatform&&t.endPos.set(t.targetPlatform.currentGrid.x*re,t.targetPlatform.currentGrid.y*re+Wt,t.targetPlatform.currentGrid.z*re);const r=ui.lerp(t.startPos.x,t.endPos.x,i),a=ui.lerp(t.startPos.z,t.endPos.z,i),o=ui.lerp(t.startPos.y,t.endPos.y,i),l=(Math.SQRT2-1)*Wt*Math.sin(n*Math.PI)*1.15;this.diceGroup.position.set(r,o+l,a);const c=new Jt().setFromAxisAngle(t.axis,i*(Math.PI/2));this.diceMesh.quaternion.copy(c).multiply(t.startQuat),n>=1&&(this.rollAnim=null,this.finishRoll(t))}else if(this.bumpAnim){const t=this.bumpAnim;t.elapsed+=e;const n=Math.min(1,t.elapsed/t.duration),i=t.pushDist??.26,r=t.bounceHeight??0,a=Math.sin(n*Math.PI)*i,o=Math.sin(n*Math.PI)*r;this.diceGroup.position.copy(t.origin).addScaledVector(t.dir,a),this.diceGroup.position.y+=o,n>=1&&(this.diceGroup.position.copy(t.origin),this.bumpAnim=null,r>.2&&(this.squashTimer=.14))}else this.ridingPlatform&&(this.gridPos.copy(this.ridingPlatform.currentGrid),this.diceGroup.position.set(this.ridingPlatform.currentGrid.x*re,this.ridingPlatform.currentGrid.y*re+Wt,this.ridingPlatform.currentGrid.z*re));if(this.hurtFlashTimer>0){this.hurtFlashTimer=Math.max(0,this.hurtFlashTimer-e);const t=Math.abs(Math.sin(this.hurtFlashTimer*28))*.72;for(const n of this.diceMaterials)n.emissive.copy(this.hurtFlashColor),n.emissiveIntensity=t}else if(this.cursedNextRoll){const t=.16+Math.sin(this.time*4.8)*.08;for(const n of this.diceMaterials)n.emissive.setHex(11032055),n.emissiveIntensity=t}else if(this.diceSkin==="slime")for(const t of this.diceMaterials)t.emissive.setHex(165063),t.emissiveIntensity=.14;else for(const t of this.diceMaterials)t.emissiveIntensity=0;if(this.cursedNextRoll&&this.screen==="playing"&&!this.deathAnim&&!this.fallAnim&&(this.curseParticleTimer-=e,this.curseParticleTimer<=0&&(this.curseParticleTimer=.52,this.spawnBurst(this.diceGroup.position.clone().add(new C(0,.35,0)),12616956,3))),this.slimeAccessoryGroup.visible){this.slimeCore.rotation.y+=e*1.1,this.slimeCore.rotation.x+=e*.55;const t=Math.sin(this.time*3.8)*.06;this.slimeCore.scale.set(1.08+t,.92-t,1.08+t)}if(!this.warpAnim&&!this.fallAnim&&!this.deathAnim)if(this.squashTimer>0){this.squashTimer=Math.max(0,this.squashTimer-e);const t=Math.sin(this.squashTimer/.14*Math.PI);this.diceGroup.scale.set(1+t*.065,1-t*.085,1+t*.065)}else this.diceGroup.scale.set(1,1,1);if(!this.fallAnim&&!this.deathAnim){const t=(this.ridingPlatform?this.ridingPlatform.currentGrid.y:this.gridPos.y)*re;this.diceShadow.position.set(this.diceGroup.position.x,t+.03,this.diceGroup.position.z);const n=Math.max(0,this.diceGroup.position.y-Wt-t),i=Math.max(.45,1-n*.22);this.diceShadow.scale.setScalar(i)}}updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];if(n.life+=e,n.life>=n.maxLife){this.scene.remove(n.mesh),this.particles.splice(t,1);continue}n.vel.y-=9.5*e,n.mesh.position.addScaledVector(n.vel,e),n.mesh.rotation.x+=e*6,n.mesh.rotation.y+=e*5;const i=Math.max(.01,1-n.life/n.maxLife);n.mesh.scale.setScalar(i)}}updateCamera(e){if(this.screen==="menu"){this.camYaw+=e*.14,this.camTarget.lerp(new C(0,.8,-1.5),Math.min(1,e*3));const d=21,u=.72;this.camera.position.set(this.camTarget.x+Math.sin(this.camYaw)*Math.cos(u)*d,this.camTarget.y+Math.sin(u)*d,this.camTarget.z+Math.cos(this.camYaw)*Math.cos(u)*d),this.camera.lookAt(this.camTarget);return}const t=this.bossIntroTimer>0&&this.bossIntroTarget!==null,n=this.bossDefeatAnim!==null,i=t?this.bossIntroTarget.clone():n?this.bossDefeatAnim.targetPos.clone():this.deathAnim?this.deathAnim.origin.clone():this.warpAnim?this.warpAnim.basePos.clone():this.fallAnim?new C(this.fallAnim.startPos.x,Math.max(-1.2,this.diceGroup.position.y*.45),this.fallAnim.startPos.z):this.diceGroup.position.clone();this.camTarget.lerp(i,Math.min(1,e*(t||n?9.5:7.5)));const r=t||n?13.4:this.camDistance,a=t||n?.56:this.camPitch,o=Math.cos(a)*r,l=Math.sin(a)*r;let c=0,h=0;if(this.camShakeTimer>0){this.camShakeTimer=Math.max(0,this.camShakeTimer-e);const d=this.camShakeIntensity*Math.min(1,this.camShakeTimer/.34);c=(Math.random()*2-1)*d,h=(Math.random()*2-1)*d}this.camera.position.set(this.camTarget.x+Math.sin(this.camYaw)*o+c,this.camTarget.y+l+h,this.camTarget.z+Math.cos(this.camYaw)*o),this.camera.lookAt(this.camTarget.x+c*.35,this.camTarget.y+h*.35,this.camTarget.z),this.sunLight.position.set(this.camTarget.x+16,this.camTarget.y+28,this.camTarget.z+14),this.sunLight.target.position.copy(this.camTarget)}resize(){this.handleResize()}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.dispose()}}const Ks=1.56,js=240,Zs=-.48,bg=1.65,Pi={1:{rx:-Math.PI/2,ry:0},2:{rx:0,ry:Math.PI},3:{rx:0,ry:-Math.PI/2},4:{rx:0,ry:Math.PI/2},5:{rx:0,ry:0},6:{rx:Math.PI/2,ry:0}},Js=Math.PI*2;class Mg{constructor(e,t="classic"){q(this,"host");q(this,"shadow");q(this,"canvas");q(this,"renderer",null);q(this,"scene");q(this,"camera");q(this,"diceGroup");q(this,"diceMesh");q(this,"slimeGroup");q(this,"slimeCore");q(this,"materials",[]);q(this,"rafId",0);q(this,"curRx",Pi[6].rx);q(this,"curRy",Pi[6].ry);q(this,"activePromiseResolve",null);q(this,"skin","classic");this.host=e,this.skin=t,this.host.innerHTML=`
      <div class="b3d-scene">
        <div class="b3d-shadow"></div>
        <canvas class="b3d-canvas" width="${js}" height="${js}" aria-hidden="true"></canvas>
      </div>
    `,this.shadow=this.host.querySelector(".b3d-shadow"),this.canvas=this.host.querySelector(".b3d-canvas"),this.scene=new Cc,this.camera=new Qt(32,1,.1,30),this.camera.position.set(0,.25,8.2),this.camera.lookAt(0,.55,0);const n=new Ic(16777215,13359336,1.38);this.scene.add(n);const i=new ao(16775920,1.85);i.position.set(3.2,5.2,6.4),this.scene.add(i);const r=new ao(14085375,.78);r.position.set(-4.2,-1.6,4.2),this.scene.add(r);const a=new Gc(Ks,Ks,Ks,5,Ks*.16);this.diceGroup=new ct,this.diceGroup.position.set(0,Zs,0),this.scene.add(this.diceGroup);const o=qc();this.slimeGroup=o.slimeGroup,this.slimeCore=o.slimeCore,this.diceGroup.add(this.slimeGroup),this.diceMesh=new R(a),this.diceMesh.renderOrder=2,this.diceGroup.add(this.diceMesh);try{const l=new Oc({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"default"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.setSize(js,js,!1),l.setClearColor(0,0),l.outputColorSpace=Ct,l.toneMapping=_o,l.toneMappingExposure=1.06,this.renderer=l}catch{this.renderer=null}this.setSkin(t),this.setFaceInstant(6,!1)}renderOnce(){this.renderer&&this.renderer.render(this.scene,this.camera)}setSkin(e){this.skin=e,this.host.classList.remove("skin-classic","skin-slime"),this.host.classList.add(`skin-${e}`);for(const t of this.materials)t.map?.dispose(),t.normalMap?.dispose(),t.roughnessMap?.dispose(),t.dispose();if(this.materials=lo(e),e==="slime"){for(const t of this.materials)t.opacity=.88,t.depthWrite=!0;this.slimeGroup.visible=!0}else this.slimeGroup.visible=!1;this.diceMesh.material=this.materials,this.renderOnce()}setFaceInstant(e,t=!1){this.cancel();const n=Pi[Math.max(1,Math.min(6,Math.round(e)))]??Pi[1];this.curRx=n.rx,this.curRy=n.ry,this.diceGroup.position.set(0,Zs,0),this.diceGroup.scale.set(1,1,1),this.diceGroup.rotation.set(this.curRx,this.curRy,0,"XYZ"),this.shadow.style.transform="scale(1)",this.shadow.style.opacity="0.32",this.host.classList.toggle("is-crit",t),this.renderOnce()}animateToss(e,t){this.cancel(),this.host.classList.remove("is-crit");const n=Math.max(1,Math.min(6,Math.round(e))),i=Pi[n]??Pi[1],r=this.curRx%Js,a=this.curRy%Js,o=(Math.random()<.5?2:3)*Js,l=(Math.random()<.5?2:3)*Js*(Math.random()<.5?1:-1),c=i.rx+o,h=i.ry+l,d=Math.random()<.5?1:-1,u=1120,f=performance.now();let g=!1,_=!1,m=!1;return fe.playDiceToss(),Ve.light(),new Promise(p=>{this.activePromiseResolve=p;const v=x=>{const y=x-f,T=Math.min(1,y/u);let E=0,P=1,D=1,M=0;if(T<.44){const G=T/.44;E=4*G*(1-G),M=Math.sin(G*Math.PI)*.28*d}else if(T<.72){g||(g=!0,fe.playDiceBounce(1),Ve.light());const G=(T-.44)/.28;if(E=4*G*(1-G)*.39,M=Math.sin(G*Math.PI)*-.14*d,G<.14){const le=Math.sin(G/.14*Math.PI);P=1+le*.1,D=1-le*.12}}else if(T<.89){_||(_=!0,fe.playDiceBounce(.6),Ve.light());const G=(T-.72)/.17;if(E=4*G*(1-G)*.13,M=Math.sin(G*Math.PI)*.05*d,G<.18){const le=Math.sin(G/.18*Math.PI);P=1+le*.06,D=1-le*.07}}else{m||(m=!0,fe.playDiceBounce(.32));const G=(T-.89)/.11;E=0;const le=Math.sin(G*Math.PI)*(1-G);P=1+le*.04,D=1-le*.05}const w=1-Math.pow(1-T,3.1),L=r+(c-r)*w,O=a+(h-a)*w,F=Math.sin(T*Math.PI*5)*(1-T)*(1-T)*.42*d,Y=E*bg,Z=1+E*.13;this.diceGroup.position.set(M,Zs+Y,E*.35),this.diceGroup.scale.set(Z*P,Z*D,Z*P),this.diceGroup.rotation.set(L,O,F,"XYZ"),this.slimeGroup.visible&&(this.slimeCore.rotation.y=y*.0022);const $=Math.max(.42,1-E*.56),ae=Math.max(.12,.36-E*.22);if(this.shadow.style.transform=`translateX(${(M*38).toFixed(1)}px) scale(${$.toFixed(3)})`,this.shadow.style.opacity=ae.toFixed(3),this.renderOnce(),T<1)this.rafId=requestAnimationFrame(v);else{this.curRx=i.rx,this.curRy=i.ry,this.diceGroup.position.set(0,Zs,0),this.diceGroup.scale.set(1,1,1),this.diceGroup.rotation.set(i.rx,i.ry,0,"XYZ"),this.shadow.style.transform="scale(1)",this.shadow.style.opacity="0.32",this.host.classList.toggle("is-crit",t),this.renderOnce(),this.rafId=0;const G=this.activePromiseResolve;this.activePromiseResolve=null,G?.()}};this.rafId=requestAnimationFrame(v)})}cancel(){if(this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.activePromiseResolve){const e=this.activePromiseResolve;this.activePromiseResolve=null,e()}}}const Sg={1:[[50,50]],2:[[28,28],[72,72]],3:[[27,27],[50,50],[73,73]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[27,27],[73,27],[50,50],[27,73],[73,73]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]};let Eg=0;function Xi(s,e=!1,t="classic"){const n=Math.max(1,Math.min(6,Math.round(s))),i=Sg[n],r=n===1||n===4,a=n===1?13.8:8.9,o=++Eg;if(t==="slime"){const p=`dsBg_${o}`,v=`dsGloss_${o}`,x=`dsPip_${o}`,y=`dsRim_${o}`,T="#0f233b",E=r?"#330308":"#030a1c",P=r?"#961020":"#0a1e47",D=r?"#db273a":"#183d82",M=r?"rgba(255,204,212,0.62)":"rgba(186,232,255,0.6)",w=i.map(([L,O])=>{const F=(a*.72).toFixed(2),Y=(L+a*.68).toFixed(2),Z=(O+a*.22).toFixed(2),$=(L+a*.16).toFixed(2),ae=(O+a*.7).toFixed(2);return`
          <circle cx="${L}" cy="${O}" r="${(a+1.4).toFixed(2)}" fill="rgba(224,248,255,0.58)" />
          <circle cx="${L}" cy="${O}" r="${(a+.85).toFixed(2)}" fill="url(#${y})" />
          <circle cx="${L}" cy="${O}" r="${a.toFixed(2)}" fill="url(#${x})" stroke="rgba(4,18,46,0.5)" stroke-width="1" />
          <path d="M ${Y} ${Z} A ${F} ${F} 0 0 1 ${$} ${ae}" fill="none" stroke="${M}" stroke-width="1.5" stroke-linecap="round" />`}).join("");return`
      <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
        <defs>
          <radialGradient id="${p}" cx="38%" cy="32%" r="76%">
            <stop offset="0%" stop-color="${e?"#d6f7ff":"#c2f3ff"}" />
            <stop offset="54%" stop-color="${e?"#66d0ff":"#45c0ff"}" />
            <stop offset="100%" stop-color="#1976d2" />
          </radialGradient>
          <linearGradient id="${v}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.72)" />
            <stop offset="100%" stop-color="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="${y}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(6,34,82,0.5)" />
            <stop offset="48%" stop-color="rgba(255,255,255,0)" />
            <stop offset="100%" stop-color="rgba(224,248,255,0.9)" />
          </linearGradient>
          <radialGradient id="${x}" cx="66%" cy="68%" r="78%" fx="68%" fy="70%">
            <stop offset="0%" stop-color="${D}" />
            <stop offset="52%" stop-color="${P}" />
            <stop offset="100%" stop-color="${E}" />
          </radialGradient>
        </defs>
        <rect x="3" y="3" width="94" height="94" rx="22" fill="url(#${p})" fill-opacity="0.95" stroke="${T}" stroke-width="5.5" />
        <ellipse cx="26" cy="18" rx="15" ry="6.5" transform="rotate(-18 26 18)" fill="url(#${v})" />
        <circle cx="80" cy="19" r="4.2" fill="rgba(232,250,255,0.52)" />
        <circle cx="79" cy="18" r="1.4" fill="rgba(255,255,255,0.85)" />
        <circle cx="19" cy="79" r="3.4" fill="rgba(232,250,255,0.45)" />
        <circle cx="84" cy="74" r="2.5" fill="rgba(232,250,255,0.4)" />
        <rect x="9" y="9" width="82" height="82" rx="17" fill="none" stroke="${e?"#f5b82e":"rgba(224,248,255,0.72)"}" stroke-width="${e?"2.6":"1.8"}" />
        ${w}
      </svg>
    `}const l=`dcBg_${o}`,c=`dcPip_${o}`,h=`dcRim_${o}`,d="#1b2432",u=r?"#630c08":"#080c12",f=r?"#c7241c":"#1b2534",g=r?"#f04e41":"#3a4a62",_=r?"rgba(255,212,204,0.52)":"rgba(205,224,250,0.42)",m=i.map(([p,v])=>{const x=(a*.72).toFixed(2),y=(p+a*.68).toFixed(2),T=(v+a*.22).toFixed(2),E=(p+a*.16).toFixed(2),P=(v+a*.7).toFixed(2);return`
        <circle cx="${p}" cy="${v}" r="${(a+1.35).toFixed(2)}" fill="url(#${h})" />
        <circle cx="${p}" cy="${v}" r="${a.toFixed(2)}" fill="url(#${c})" stroke="rgba(0,0,0,0.26)" stroke-width="0.9" />
        <path d="M ${y} ${T} A ${x} ${x} 0 0 1 ${E} ${P}" fill="none" stroke="${_}" stroke-width="1.5" stroke-linecap="round" />`}).join("");return`
    <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
      <defs>
        <radialGradient id="${l}" cx="40%" cy="34%" r="76%">
          <stop offset="0%" stop-color="${e?"#fff9e0":"#fffef9"}" />
          <stop offset="62%" stop-color="${e?"#fff0c2":"#f7f0e2"}" />
          <stop offset="100%" stop-color="${e?"#f3d997":"#e0d0b6"}" />
        </radialGradient>
        <linearGradient id="${h}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(105,82,56,0.36)" />
          <stop offset="48%" stop-color="rgba(255,255,255,0)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0.9)" />
        </linearGradient>
        <radialGradient id="${c}" cx="66%" cy="68%" r="78%" fx="68%" fy="70%">
          <stop offset="0%" stop-color="${g}" />
          <stop offset="52%" stop-color="${f}" />
          <stop offset="100%" stop-color="${u}" />
        </radialGradient>
      </defs>
      <rect x="3" y="3" width="94" height="94" rx="22" fill="url(#${l})" stroke="${d}" stroke-width="5.5" />
      <rect x="9.5" y="9.5" width="81" height="81" rx="17" fill="none" stroke="${e?"#e09b24":"rgba(255,255,255,0.72)"}" stroke-width="${e?"2.6":"1.6"}" />
      <rect x="8" y="8" width="84" height="84" rx="18" fill="none" stroke="rgba(145,120,86,0.18)" stroke-width="1.2" />
      ${m}
    </svg>
  `}const $e=180,Tg=74,Kl={"-":["....","....","####","....","...."],"!":[".#.",".#.",".#.","...",".#."]," ":["..","..","..","..",".."],0:["###","#.#","#.#","#.#","###"],1:[".#.","##.",".#.",".#.","###"],2:["###","..#","###","#..","###"],3:["###","..#","###","..#","###"],4:["#.#","#.#","###","..#","..#"],5:["###","#..","###","..#","###"],6:["###","#..","###","#.#","###"],7:["###","..#","..#",".#.",".#."],8:["###","#.#","###","#.#","###"],9:["###","#.#","###","..#","###"],C:["###","#..","#..","#..","###"],R:["##.","#.#","##.","#.#","#.#"],I:["###",".#.",".#.",".#.","###"],T:["###",".#.",".#.",".#.",".#."],B:["##.","#.#","##.","#.#","##."],L:["#..","#..","#..","#..","###"],O:["###","#.#","#.#","#.#","###"],K:["#.#","#.#","##.","#.#","#.#"]},Ag=["..bbbbbbbbbb..",".bWWWWWWWWWWb.","bWWwwwwwwwwWdb","bWwkkwwwwkkwdb","bWwkKwwwwkKwdb","bWwwwwwwwwwwdb","bWwwwwrrwwwwdb","bWwwwwrRwwwwdb","bWwwwwwwwwwwdb","bWwkkwwwwkkwdb","bWwkKwwwwkKwdb","bWWddddddddddb",".bddddddddddb.","..bbbbbbbbbb.."],Cg=["..bbbbbbbbbb..",".bWWWWWWWWWWb.","bWWCCccccccCdb","bWCBBccccBBcdb","bWCBSccccBScdb","bWCccWccccccdb","bWccccrrccccdb","bWccccrRccccdb","bWccccccccWcdb","bWcBBccccBBcdb","bWcBSccccBScdb","bCCddddddddddb",".bddddddddddb.","..bbbbbbbbbb.."],ca={slime:{rows:["......gg......",".....gGGg.....","....bbbbbb....","..bbGGGGGGbb..",".bGGWWWWGGGGb.",".bGGKGGKGGGGb.","bGGGGGGGGGGGGb","bGGGGggggGGGGb","bggggggggggggb",".bbbbbbbbbbbb."],palette:{b:"#163826",g:"#219653",G:"#45e08a",W:"#d9ffea",K:"#11161f"}},crab:{rows:[".rr........rr.","rRRr.b..b.rRRr",".rr.bWbbWb.rr.","..r.bKbbKb.r..","..rbbbbbbbbr..",".bRRRRRRRRRRb.","bRRRRrrrrRRRRb","bRRrrrrrrrrRRb",".bbbbbbbbbbbb.","r..r......r..r"],palette:{b:"#4a1210",r:"#b83227",R:"#f25c4b",W:"#ffffff",K:"#12161f"}},totem:{rows:[".....tTTt.....","....bTTTTb....","...bSSSSSSb...","..tbSSYYSSbt..",".tTbSYbbYSbTt.","..tbSSSSSSbt..","...bSSssSSb...","...bSTTTTSb...","...bSSssSSb...","...bbbbbbbb..."],palette:{b:"#2b241d",s:"#a87d4b",S:"#dfb073",t:"#188078",T:"#34d1c4",Y:"#ffe45e"}},golem:{rows:["...bbbbbbbb...","..bGGGGGGGGb..",".bGGbbbbbbGGb.",".bGGbYbbYbGGb.","bGGGbbbbbbGGGb","bGGgGGGGGGgGGb","bGGgGGggGGgGGb",".bggGGGGGGggb.","..bbGGbbGGbb..","..bbbb..bbbb.."],palette:{b:"#1c222e",g:"#5a6375",G:"#8893a8",Y:"#ff9f1c"}},wisp:{rows:["....yyyyyy....","...y..bb..y...",".WW..bCCb..WW.","WWWWbCCCCbWWWW",".WWbCKCCKCbWW.","...bCCCCCCb...","....bccccb....",".....bbbb.....","......cc......"],palette:{b:"#1c4f7a",c:"#38bdf8",C:"#a5ecff",W:"#fffdf2",y:"#ffd359",K:"#121824"}},sentinel:{rows:[".....yyyy.....","....bSSSSb....",".WWbSCbbCSbWW.","WWWbSSSSSSbWWW",".WWbSYYYYySbW.","...bSSSSSSb.y.","...bSSssSSb.y.","...bSSssSSb.C.","....bb..bb..y."],palette:{b:"#243044",s:"#9fb2cc",S:"#eaf2fc",y:"#d99b18",Y:"#ffd54f",C:"#38bdf8",W:"#ffffff"}},imp:{rows:["..dd......dd..","...dbbbbbbd...",".ddbRRRRRRbdd.","dddbRYRRRYbddd",".ddbRRRRRRbdd.","...bRRrrRRb...","....bRRRRb....","....bb..bb....","...r.........."],palette:{b:"#2e0b16",d:"#452345",r:"#9e1c34",R:"#eb4261",Y:"#fff066"}},knight:{rows:[".....RRRR.....","....bAAAAb....","...bACbbCAb...","..bbAAAAAAbb..",".bAAaAAAAaAAb.",".bAAaAAAAaAAbW","..bbAAAAAAbbW.","...bAAaaAAb.W.","...bbb..bbb..."],palette:{b:"#151b26",a:"#2c374c",A:"#4e6080",R:"#e84855",C:"#62e0ff",W:"#dce6f2"}},gargoyle:{rows:["..bb......bb..",".b..bbbbbb..b.","bb.bDOOOODb.bb","bDDbDDDDDDbDDb","bDDbDDFFDDbDDb",".bDbDDFFDDbDb.","..bbDDDDDDbb..","...bbDDDDbb...","...bb....bb..."],palette:{b:"#14121f",D:"#38344d",O:"#ff6a1a",F:"#ffaa22"}},boss_golem:{rows:[".....gggggg.....","...bbGGGGGGbb...","..bGGRRRRRRGGb..",".bGGRRERRRERRGb.","bGGRRRRRRRRRRGGb","bGGRRRRERRRRRGGb","bGGRRREEEERRRGGb","bGGRRRRERRRRRGGb","bGGRRrrrrrrRRGGb",".bbRRrrrrrrRRbb.","..bRRRbbbbRRRb..","..bbbb....bbbb.."],palette:{b:"#1b2420",g:"#2d8a59",G:"#46c47e",r:"#4a5566",R:"#6b778a",E:"#68f7a6"}},boss_seraph:{rows:[".....YYYYYY.....",".WW..bSSSSb..WW.","WWWWbSCbbCSbWWWW","WWWWbSSSSSSbWWWW",".WWYbSCCCCSbYWW.","YYYYbSYYYYYbYYYY",".YY.bSSSSSSb.YY.","....bSSssSSb..C.","....bSSssSSb..Y.",".....bb..bb...Y."],palette:{b:"#22344d",s:"#b5c7df",S:"#f2f7ff",Y:"#ffd047",C:"#62e0ff",W:"#ffffff"}},boss_dragon:{rows:["..YY........YY..","..bY.bbbbbb.Yb..","ddbbRRRRRRRRbbdd","dddbRYRRRRRYbddd","dddbRRRRRRRRbddd",".ddbRRRYYRRRbdd.","..bbRRYYYYRRbb..","...bRRRYYRRRb...","...bRRrrrrRRb...","..rbRRrrrrRRb...",".r..bbb..bbb...."],palette:{b:"#2e090d",d:"#7a121d",r:"#961925",R:"#dc3242",Y:"#ffd447"}},frost_slime:{rows:["......WW......",".....WCCW.....","....bbbbbb....","..bbCCCCCCbb..",".bCCWWWWCCCCb.",".bCCKCCKCCCCb.","bCCCCCCCCCCCCb","bCCCCccccCCCCb","bccccccccccccb",".bbbbbbbbbbbb."],palette:{b:"#0d365c",c:"#0ea5e9",C:"#67e8f9",W:"#effcff",K:"#0c1829"}},wolf:{rows:["..bb......bb..",".bDDb....bDDb.",".bDDbbbbbbDDb.","bWWWWWDDDDDDWb","bWWCKWDDDDDDWb",".bWWWWDDDDDDb.","..bbDDDDDDbb..","...bDD..DDb...","...bb....bb..."],palette:{b:"#162c42",D:"#567999",W:"#e0f2fe",C:"#38bdf8",K:"#0d1824"}},yeti:{rows:["..cc......cc..","...bbbbbbbb...","..bWWWWWWWWb..",".bWWCCCCCCWWb.","bCWWwwwwwwWWCb","bCWWwwwwwwWWCb",".bWWwwwwwwWWb.","..bbWWbbWWbb..","..bbbb..bbbb.."],palette:{b:"#1f364d",W:"#f2faff",w:"#cbe7f8",c:"#0284c7",C:"#38bdf8"}},scorpion:{rows:["......rr......",".....rRrb.....",".......bOb....",".OO....bOb.OO.","O..bOOObOb..O.","OO.bOOOOOb.OO.","...bOOooOb....","..b.bbbbb.b...","..b.......b..."],palette:{b:"#3b1d07",o:"#b45309",O:"#f59e0b",r:"#b91c1c",R:"#ef4444"}},mummy:{rows:["...bbbbbbbb...","..bWWWWWWWWb..","..bWbbbbbbWb..","..bWbTbbTbWb..","..bWWWWWWWWb..",".bYYYYYYYYYYb.","..bWWwwwwWWb..","..bWWwwwwWWb..","...bbbbbbbb..."],palette:{b:"#2b2016",W:"#f0e6d0",w:"#d4c3a3",Y:"#f5b82e",T:"#2dd4bf"}},scarab:{rows:[".....YYYY.....","....bYWWYb....",".GG.bbbbbb.GG.","GGGbbYYYYbbGGG",".GGbYYYYYYbGG.","...bYYyyYYb...","...bYYyyYYb...","....bbbbbb...."],palette:{b:"#382208",y:"#b45309",Y:"#fbbf24",W:"#fff9d6",G:"#10b981"}},crystal_golem:{rows:[".....bbbb.....","....bPPPPb....",".MM.bPPPPb.MM.","MMMbPPmmPPbMMM",".MMbPMMMMPbMM.","...bPPmmPPb...","....bPPPPb....",".....bbbb....."],palette:{b:"#1c1033",P:"#5b369c",m:"#9333ea",M:"#e879f9"}},mage:{rows:["......bb......",".....bPPb.....","....bPPPPb....","..bbYYYYYYbb..","...bPCbbCPb.M.","...bPPPPPPbMM.","..bPPPppPPb.M.","..bPPPppPPb...","..bbbbbbbb...."],palette:{b:"#120b24",p:"#241447",P:"#432878",Y:"#fbbf24",C:"#67f5ff",M:"#e879f9"}},star_wisp:{rows:["......YY......","....bbYYbb....","..CbYYYYYYbC..",".C.bYKYYKYb.C.","..CbYYYYYYbC..","....bYyyYb....",".....bbbb.....","......CC......"],palette:{b:"#3b2608",y:"#d97706",Y:"#fef08a",C:"#7ce8ff",K:"#151824"}},boss_frost_dragon:{rows:["..WW........WW..","..bW.bbbbbb.Wb..","ddbbCCCCCCCCbbdd","dddbCWCCCCWCbddd","dddbCCCCCCCCbddd",".ddbCCCWWCCCbdd.","..bbCCWWWWCCbb..","...bCCCWWCCCb...","...bCCccccCCb...","..cbCCccccCCb...",".c..bbb..bbb...."],palette:{b:"#0a2540",d:"#0369a1",c:"#0284c7",C:"#38bdf8",W:"#e0f8ff"}},boss_sphinx:{rows:["......YYYY......",".....bYWWYb.....","...bbBBBBBBbb...","..bBYSSSSSSYBb..","YYbBYSYSSYSYBbYY","YYbbBSSSSSSBbbYY",".YY.bSSssSSb.YY.","...bSSSSSSSSb...","..bYYSSSSSSYYb..","..bbbbbbbbbbbb.."],palette:{b:"#2e1d08",s:"#c48f45",S:"#ebbc6c",Y:"#ffd54f",W:"#fff9d6",B:"#1d4ed8"}},boss_astral_king:{rows:["....Y.YY.Y......","....YYYYYY......",".CC.bbbbbb.CC...","CCbbPPPPPPbbCC..",".CbPPCPPCPPbC...","..bPPPPPPPPb....","..bPPYYYYPPb....",".CbPPPPPPPPbC...","CCbbPPppPPbbCC..","....bbbbbb......"],palette:{b:"#13092b",p:"#2b155c",P:"#522ea3",Y:"#ffdf6b",C:"#7ce8ff"}}};class Rg{constructor(e){q(this,"canvas");q(this,"ctx");q(this,"rafId",0);q(this,"running",!1);q(this,"lastFrame",0);q(this,"time",0);q(this,"theme","meadow");q(this,"heroSkin","classic");q(this,"enemyKey","slime");q(this,"isBoss",!1);q(this,"heroX",34);q(this,"heroOffsetX",0);q(this,"heroOffsetY",0);q(this,"heroFlash",0);q(this,"heroAlive",!0);q(this,"shieldGlow",0);q(this,"enemyX",128);q(this,"enemyOffsetX",0);q(this,"enemyOffsetY",0);q(this,"enemyFlash",0);q(this,"enemyAlive",!0);q(this,"shakeTimer",0);q(this,"particles",[]);q(this,"floats",[]);q(this,"slashes",[]);q(this,"timers",[]);q(this,"loop",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,(e-this.lastFrame)/1e3);this.lastFrame=e,this.time+=t,this.update(t),this.draw()});this.canvas=e,this.canvas.width=$e,this.canvas.height=Tg;const t=e.getContext("2d");if(!t)throw new Error("2D context unavailable");this.ctx=t,this.ctx.imageSmoothingEnabled=!1}startBattle(e){this.clearTimers(),this.theme=e.theme,this.heroSkin=e.skin,this.isBoss=e.kind==="boss",this.enemyKey=e.kind==="boss"?`boss_${e.bossVariant??"dragon"}`:e.kind,ca[this.enemyKey]||(this.enemyKey="slime"),this.heroOffsetX=0,this.heroOffsetY=0,this.heroFlash=0,this.heroAlive=!0,this.shieldGlow=0,this.enemyOffsetX=0,this.enemyOffsetY=0,this.enemyFlash=0,this.enemyAlive=!0,this.shakeTimer=0,this.particles=[],this.floats=[],this.slashes=[],this.running||(this.running=!0,this.lastFrame=performance.now(),this.rafId=requestAnimationFrame(this.loop));const t=window.setTimeout(()=>{this.triggerHeroAttack(e.ambushDamage,e.isCritAmbush,!1)},180);this.timers.push(t)}setSkin(e){this.heroSkin=e}playTurnExchange(e){if(this.clearTimers(),this.triggerHeroAttack(e.damageDealt,e.isCrit,e.enemyDefeated),!e.enemyDefeated){const t=window.setTimeout(()=>{this.triggerEnemyCounter(e.enemyCounterDamage,e.shieldBlocked,e.playerDefeated)},360);this.timers.push(t)}}stop(){this.clearTimers(),this.running=!1,cancelAnimationFrame(this.rafId)}clearTimers(){for(const e of this.timers)window.clearTimeout(e);this.timers=[]}triggerHeroAttack(e,t,n){this.heroOffsetX=42,this.heroOffsetY=-5,this.enemyFlash=t?.34:.24,this.enemyOffsetX=t?12:7,this.shakeTimer=t?.26:.14;const i=this.enemyX+(this.isBoss?18:12),r=36;if(this.slashes.push({x:i,y:r,color:t?"#ffe14d":"#ffffff",isCrit:t,life:0,maxLife:.24}),this.spawnPixels(i,r,t?"#ffd359":"#fff4d2",t?16:9),this.floats.push({text:t?`CRIT -${e}!`:`-${e}`,x:i,y:18,vy:-24,color:t?"#ffd94a":"#fff7d6",scale:2,life:0,maxLife:.92}),n){const a=window.setTimeout(()=>{this.enemyAlive=!1,this.shakeTimer=this.isBoss?.45:.25,this.spawnPixels(i,r,"#ff6b4a",this.isBoss?32:18),this.spawnPixels(i,r,"#ffd359",this.isBoss?22:10)},220);this.timers.push(a)}}triggerEnemyCounter(e,t,n){this.enemyOffsetX=-38,this.enemyOffsetY=-4;const i=this.heroX+14,r=40;if(t){this.shieldGlow=.48,this.spawnPixels(i+10,r,"#6ee7ff",12),this.floats.push({text:"BLOCK!",x:i+4,y:18,vy:-22,color:"#7ce8ff",scale:2,life:0,maxLife:.88});return}if(this.heroFlash=.3,this.heroOffsetX=-10,this.shakeTimer=.2,this.slashes.push({x:i,y:r,color:"#ff5247",isCrit:!1,life:0,maxLife:.22}),this.spawnPixels(i,r,"#ff5c4d",12),this.floats.push({text:`-${e}`,x:i,y:18,vy:-24,color:"#ff6b63",scale:2,life:0,maxLife:.95}),n){const a=window.setTimeout(()=>{this.heroAlive=!1,this.shakeTimer=.4,this.spawnPixels(i,r,"#ff4d4d",24),this.spawnPixels(i,r,"#fff7e6",16)},190);this.timers.push(a)}}spawnPixels(e,t,n,i){for(let r=0;r<i;r++){const a=Math.random()*Math.PI*2,o=18+Math.random()*54;this.particles.push({x:e,y:t,vx:Math.cos(a)*o,vy:Math.sin(a)*o-20,color:n,size:Math.random()>.45?3:2,life:0,maxLife:.34+Math.random()*.28})}}update(e){const t=Math.min(1,e*13);this.heroOffsetX+=(0-this.heroOffsetX)*t,this.heroOffsetY+=(0-this.heroOffsetY)*t,this.enemyOffsetX+=(0-this.enemyOffsetX)*t,this.enemyOffsetY+=(0-this.enemyOffsetY)*t,this.heroFlash>0&&(this.heroFlash=Math.max(0,this.heroFlash-e)),this.enemyFlash>0&&(this.enemyFlash=Math.max(0,this.enemyFlash-e)),this.shieldGlow>0&&(this.shieldGlow=Math.max(0,this.shieldGlow-e)),this.shakeTimer>0&&(this.shakeTimer=Math.max(0,this.shakeTimer-e));for(let n=this.particles.length-1;n>=0;n--){const i=this.particles[n];if(i.life+=e,i.life>=i.maxLife){this.particles.splice(n,1);continue}i.vy+=120*e,i.x+=i.vx*e,i.y+=i.vy*e}for(let n=this.slashes.length-1;n>=0;n--){const i=this.slashes[n];i.life+=e,i.life>=i.maxLife&&this.slashes.splice(n,1)}for(let n=this.floats.length-1;n>=0;n--){const i=this.floats[n];if(i.life+=e,i.life>=i.maxLife){this.floats.splice(n,1);continue}i.y+=i.vy*e,i.vy*=.92}}draw(){const e=this.ctx;if(e.save(),this.shakeTimer>0){const n=Math.round((Math.random()*2-1)*3),i=Math.round((Math.random()*2-1)*2);e.translate(n,i)}this.drawBackdrop(e);const t=Math.floor(this.time*4)%2;if(this.heroAlive){const n=Math.round(this.heroX+this.heroOffsetX),i=Math.round(29+this.heroOffsetY+(t===1?-2:0));e.fillStyle="rgba(0, 0, 0, 0.32)",e.fillRect(n+3,56,22,4);const r=this.heroSkin==="slime",a=r?Cg:Ag,o=r?{b:"#0c2f5c",W:"#edfaff",C:"#9ee8ff",c:"#45bfff",d:"#1b78cc",B:"#030a1c",S:"#15387a",r:"#3d040a",R:"#c91c2e"}:{b:"#2b241c",W:"#fffef8",w:"#f4ebda",d:"#d6c6ac",k:"#090d14",K:"#364459",r:"#7d110c",R:"#ef443a"},l=this.heroFlash>0&&Math.floor(this.heroFlash*30)%2===0;this.drawSprite(e,a,o,n,i,2,l?"#ff6b63":null),this.shieldGlow>0&&(e.fillStyle="rgba(110, 231, 255, 0.45)",e.fillRect(n+27,i-1,5,29),e.fillStyle="#e0fbff",e.fillRect(n+29,i+1,2,25))}if(this.enemyAlive){const n=ca[this.enemyKey]??ca.slime,i=(this.isBoss,2),r=n.rows[0].length*i,a=n.rows.length*i,o=Math.round(this.enemyX+this.enemyOffsetX-(this.isBoss?4:0)),l=Math.round(57-a+this.enemyOffsetY+(t===0?-2:0));e.fillStyle="rgba(0, 0, 0, 0.34)",e.fillRect(o+2,56,r-4,4);const c=this.enemyFlash>0&&Math.floor(this.enemyFlash*32)%2===0;this.drawSprite(e,n.rows,n.palette,o,l,i,c?"#ffffff":null)}for(const n of this.slashes){const i=n.life/n.maxLife;e.fillStyle=n.color;const r=n.isCrit?16:11;for(let a=-r;a<=r;a+=2){const o=Math.round(n.x+a*(.6+i*.5)),l=Math.round(n.y-a*.65);e.fillRect(o,l,3,3),n.isCrit&&e.fillRect(Math.round(n.x-a*.7),l,2,2)}}for(const n of this.particles)e.fillStyle=n.color,e.fillRect(Math.round(n.x),Math.round(n.y),n.size,n.size);for(const n of this.floats){const i=n.life<n.maxLife*.7?1:Math.max(0,1-(n.life-n.maxLife*.7)/(n.maxLife*.3));e.globalAlpha=i,this.drawPixelText(e,n.text,Math.round(n.x),Math.round(n.y),n.color,n.scale),e.globalAlpha=1}e.restore()}drawBackdrop(e){if(this.theme==="dungeon"){e.fillStyle="#1b1124",e.fillRect(0,0,$e,52),e.fillStyle="#2d1629",e.fillRect(0,26,$e,26),e.fillStyle="#140c1c";for(let n=10;n<50;n+=10){e.fillRect(0,n,$e,1);for(let i=n%20===0?0:12;i<$e;i+=24)e.fillRect(i,n,1,10)}e.fillStyle="#382f45",e.fillRect(0,52,$e,14),e.fillStyle="#4e425e",e.fillRect(0,52,$e,2),e.fillStyle="#d9381e",e.fillRect(0,66,$e,8),e.fillStyle="#ff9d1c";const t=Math.floor(this.time*12)%24;for(let n=-t;n<$e;n+=24)e.fillRect(n,68,12,2)}else if(this.theme==="frost"){e.fillStyle="#142c54",e.fillRect(0,0,$e,22),e.fillStyle="#1f5380",e.fillRect(0,22,$e,16),e.fillStyle="#4be3c4",e.fillRect(18,8,42,4),e.fillRect(36,12,54,4),e.fillStyle="#7ce8ff",e.fillRect(98,10,48,4),e.fillStyle="#92d6f5",e.fillRect(0,38,$e,14),e.fillStyle="#d9f3ff",e.fillRect(0,52,$e,22),e.fillStyle="#ffffff",e.fillRect(0,52,$e,3),e.fillStyle="#8ad4f5";for(let t=8;t<$e;t+=22)e.fillRect(t,58,10,2)}else if(this.theme==="desert"){e.fillStyle="#c45e29",e.fillRect(0,0,$e,20),e.fillStyle="#eb9447",e.fillRect(0,20,$e,16),e.fillStyle="#ffd98a",e.fillRect(0,36,$e,16),e.fillStyle="#bd7b3c";for(let t=0;t<12;t++)e.fillRect(28-t,38+t,2+t*2,1),e.fillRect(138-t,40+t,2+t*2,1);e.fillStyle="#e0b367",e.fillRect(0,52,$e,22),e.fillStyle="#f7d894",e.fillRect(0,52,$e,3),e.fillStyle="#ba8b42";for(let t=0;t<$e;t+=20)e.fillRect(t,55,1,19)}else if(this.theme==="crystal"){e.fillStyle="#120b2c",e.fillRect(0,0,$e,28),e.fillStyle="#281759",e.fillRect(0,28,$e,24),e.fillStyle="#fff5b8";for(const[t,n]of[[16,10],[44,18],[78,8],[116,16],[148,9],[166,22]])e.fillRect(t,n,2,2);e.fillStyle="#7ce8ff";for(const[t,n]of[[30,26],[96,22],[134,28]])e.fillRect(t,n,2,2);e.fillStyle="#472e7d",e.fillRect(0,52,$e,22),e.fillStyle="#9c6eff",e.fillRect(0,52,$e,3),e.fillStyle="#6a46b8";for(let t=6;t<$e;t+=18)e.fillRect(t,59,8,2)}else if(this.theme==="sky"){e.fillStyle="#3c8ce6",e.fillRect(0,0,$e,26),e.fillStyle="#7fc4fa",e.fillRect(0,26,$e,16),e.fillStyle="#ffe9bf",e.fillRect(0,42,$e,12),e.fillStyle="#fffdf8";const t=Math.floor(this.time*4)%90;for(const n of[18,98,160]){const i=(n-t+180)%180-10;e.fillRect(i,12,22,6),e.fillRect(i+4,9,14,4)}e.fillStyle="#d6e2f0",e.fillRect(0,52,$e,22),e.fillStyle="#ffffff",e.fillRect(0,52,$e,3),e.fillStyle="#b4c6de";for(let n=0;n<$e;n+=18)e.fillRect(n,55,1,19)}else{const t=this.theme==="sunset";e.fillStyle=t?"#d86b59":"#4faef2",e.fillRect(0,0,$e,22),e.fillStyle=t?"#f5a572":"#8ed2fc",e.fillRect(0,22,$e,16),e.fillStyle=t?"#256c8a":"#2699c4",e.fillRect(0,38,$e,14),e.fillStyle=t?"#ffe5c4":"#ffffff";const n=Math.floor(this.time*3)%180;for(const i of[24,114]){const r=(i+n)%190-15;e.fillRect(r,10,20,5),e.fillRect(r+4,7,12,3)}e.fillStyle=t?"#e6bf81":"#58b856",e.fillRect(0,52,$e,22),e.fillStyle=t?"#f7dca8":"#7be074",e.fillRect(0,52,$e,3),e.fillStyle=t?"#cfa364":"#439641";for(let i=6;i<$e;i+=16)e.fillRect(i,58+i%3*2,6,2)}}drawSprite(e,t,n,i,r,a,o){for(let l=0;l<t.length;l++){const c=t[l];for(let h=0;h<c.length;h++){const d=c[h];if(d===".")continue;const u=o??n[d];u&&(e.fillStyle=u,e.fillRect(i+h*a,r+l*a,a,a))}}}drawPixelText(e,t,n,i,r,a){const o=t.toUpperCase().split("");let l=0;for(const h of o){const d=Kl[h];l+=((d?d[0].length:3)+1)*a}l-=a;let c=Math.round(n-l/2);c=Math.max(4,Math.min($e-l-4,c));for(const h of o){const d=Kl[h];if(!d){c+=3*a;continue}e.fillStyle="#141923";for(let u=0;u<d.length;u++)for(let f=0;f<d[u].length;f++){if(d[u][f]!=="#")continue;const g=c+f*a,_=i+u*a;e.fillRect(g-1,_,a+2,a),e.fillRect(g,_-1,a,a+2)}e.fillStyle=r;for(let u=0;u<d.length;u++)for(let f=0;f<d[u].length;f++)d[u][f]==="#"&&e.fillRect(c+f*a,i+u*a,a,a);c+=(d[0].length+1)*a}}}function Pg(s,e,t,n,i=()=>!1){const r=new Map;let a=null,o=0,l=null,c=!1,h={x:0,y:0};const d=(v,x)=>i()?[x,-v]:[v,x],u=v=>{if(v.button===2){c=!0,h={x:v.clientX,y:v.clientY},s.setPointerCapture(v.pointerId);return}if(r.set(v.pointerId,{x:v.clientX,y:v.clientY}),s.setPointerCapture(v.pointerId),r.size===1)a={id:v.pointerId,x:v.clientX,y:v.clientY,consumed:!1},o=0,l=null;else if(r.size===2){a=null;const x=Array.from(r.values());o=Math.hypot(x[1].x-x[0].x,x[1].y-x[0].y),l={x:(x[0].x+x[1].x)/2,y:(x[0].y+x[1].y)/2}}},f=v=>{if(c){const[x,y]=d(v.clientX-h.x,v.clientY-h.y);h={x:v.clientX,y:v.clientY},e.orbitCamera(x,y);return}if(r.has(v.pointerId)){if(r.set(v.pointerId,{x:v.clientX,y:v.clientY}),r.size===1&&a&&a.id===v.pointerId&&!a.consumed){const[x,y]=d(v.clientX-a.x,v.clientY-a.y);Math.hypot(x,y)>=26&&(a.consumed=!0,Math.abs(x)>Math.abs(y)?e.rollScreenDirection(x>0?"right":"left"):e.rollScreenDirection(y>0?"down":"up"))}else if(r.size===2){const x=Array.from(r.values()),y=Math.hypot(x[1].x-x[0].x,x[1].y-x[0].y),T={x:(x[0].x+x[1].x)/2,y:(x[0].y+x[1].y)/2};if(o>0&&e.zoomCamera((o-y)*.045),l){const[E,P]=d(T.x-l.x,T.y-l.y);e.orbitCamera(E,P)}o=y,l=T}}},g=v=>{if(v.button===2){c=!1;return}r.delete(v.pointerId),a&&a.id===v.pointerId&&(a=null),r.size<2&&(o=0,l=null)},_=v=>v.preventDefault(),m=v=>{v.preventDefault(),e.zoomCamera(v.deltaY*.015)},p=v=>{if(!v.repeat)switch(v.key){case"ArrowUp":case"w":case"W":e.rollScreenDirection("up");break;case"ArrowDown":case"s":case"S":e.rollScreenDirection("down");break;case"ArrowLeft":case"a":case"A":e.rollScreenDirection("left");break;case"ArrowRight":case"d":case"D":e.rollScreenDirection("right");break;case"c":case"C":e.resetCamera();break;case"Escape":t();break;case" ":case"Enter":n();break}};return s.addEventListener("pointerdown",u),s.addEventListener("pointermove",f),s.addEventListener("pointerup",g),s.addEventListener("pointercancel",g),s.addEventListener("contextmenu",_),s.addEventListener("wheel",m,{passive:!1}),window.addEventListener("keydown",p),()=>{s.removeEventListener("pointerdown",u),s.removeEventListener("pointermove",f),s.removeEventListener("pointerup",g),s.removeEventListener("pointercancel",g),s.removeEventListener("contextmenu",_),s.removeEventListener("wheel",m),window.removeEventListener("keydown",p)}}const Dg=[{id:"classic",name:"經典象牙骰",tag:"經典",desc:"圓潤倒角瓷白骰身搭配立體凹槽琺瑯點數，溫潤精緻",accent:"#d94238"},{id:"slime",name:"果凍史萊姆骰",tag:"史萊姆",desc:"半透明水藍史萊姆果凍骰身、浮動小氣泡核心與深色立體凹點",accent:"#2394e6"}],J=s=>{const e=document.getElementById(s);if(!e)throw new Error(`Missing element #${s}`);return e};gs.isNativePlatform()&&(Xo.setStyle({style:ya.Light}).catch(()=>{}),Xo.setOverlaysWebView({overlay:!0}).catch(()=>{}));let at=ig(),Ot=null,da=!1,si=1;const ar=J("app"),jc=J("canvas-container"),ha=J("toast-banner"),Lg=J("screen-menu"),Ig=J("hud-layer"),Zc=J("menu-emblem-die"),Ug=J("hud-hp-fill"),Ng=J("hud-hp-text"),kg=J("hud-life-text"),ua=J("hud-obj-pill"),Qs=J("hud-obj-text"),zg=J("hud-curse-pill"),jl=J("hud-bag-badge"),Fg=J("dpad-container"),Bg=J("hero-die-card"),Jc=J("hero-die-svg"),Og=J("hero-die-status"),Qc=J("btn-quick-heal"),Gg=J("qh-count"),Hg={up:J("preview-up"),down:J("preview-down"),left:J("preview-left"),right:J("preview-right")},Zl=J("modal-battle"),Mr=J("modal-levels"),Do=J("modal-skins"),Lo=J("modal-settings"),ed=J("modal-backpack"),Vg=J("modal-pause"),Jl=J("modal-result"),ds=J("boss-intro-overlay"),Wg=J("boss-intro-emblem"),Xg=J("boss-intro-tag"),Yg=J("boss-intro-name"),qg=J("boss-intro-title"),$g=J("boss-intro-ambush"),hs=J("boss-victory-overlay"),Kg=J("boss-victory-emblem"),jg=J("boss-victory-tag"),Zg=J("boss-victory-name"),Jg=J("boss-victory-title"),or=J("player-death-overlay"),Qg=J("death-emblem"),e1=J("death-stage-tag"),t1=J("death-title"),n1=J("death-hearts"),i1=J("death-subtitle"),s1=J("death-tap-hint"),as=J("teleport-overlay"),r1=J("teleport-dest");let fa=null;const Ql=J("battle-enemy-badge"),a1=J("battle-enemy-name"),o1=J("battle-enemy-hp-fill"),l1=J("battle-enemy-hp-text"),c1=J("battle-ambush-banner"),d1=J("pixel-battle-arena"),h1=J("battle-die-display"),Li=J("battle-log"),u1=J("battle-player-hp-fill"),f1=J("battle-player-hp-text"),p1=J("battle-status-tags"),co=J("btn-battle-roll"),m1=J("bi-heal-cnt"),g1=J("bi-lucky6-cnt"),_1=J("bi-shield-cnt"),td=J("battle-item-heal"),nd=J("battle-item-lucky6"),id=J("battle-item-shield"),y1=J("bag-heal-cnt"),v1=J("bag-lucky6-cnt"),x1=J("bag-shield-cnt"),sd=J("btn-bag-heal"),w1=J("pause-level-label"),pa=J("result-stars"),ec=J("result-title"),tc=J("result-subtitle"),lr=J("btn-result-next"),ho=J("btn-result-retry"),uo=J("opt-bgm"),fo=J("opt-sfx"),po=J("opt-dpad"),mo=J("opt-haptics"),b1=J("opt-orientation-hint"),rd=Array.from(document.querySelectorAll("#opt-orientation-group .seg-btn")),M1=J("app-version-badge"),S1=J("settings-version"),ma=J("tutorial-banner"),E1=J("tutorial-title"),T1=J("tutorial-dots"),A1=J("tutorial-desc"),C1=J("btn-skip-tutorial");Zc.innerHTML=Xi(6,!0,at.diceSkin);M1.textContent="v3.8.0";S1.textContent="Go! Dice! v3.8.0";const yr=new Mg(h1,at.diceSkin),vr=new Rg(d1),ga=J("hit-vignette"),os=J("damage-callout");let _a=null;function R1(s){r1.textContent=`${s.worldIcon} ${s.stageCode} · ${s.levelName}`,as.classList.remove("hidden","active"),as.offsetWidth,as.classList.add("active"),fa!==null&&window.clearTimeout(fa),fa=window.setTimeout(()=>{as.classList.remove("active"),as.classList.add("hidden")},700)}const ad=["variant-golem","variant-seraph","variant-dragon","variant-frost_dragon","variant-sphinx","variant-astral_king"];function od(s){switch(s){case"golem":return"🗿";case"seraph":return"⚔️";case"frost_dragon":return"❄️";case"sphinx":return"☀️";case"astral_king":return"👑";default:return"🐉"}}function P1(s){if(!s){ds.classList.add("hidden");return}ds.classList.remove("hidden",...ad),ds.offsetWidth,ds.classList.add(`variant-${s.variant}`),Wg.textContent=od(s.variant),Xg.textContent=`${s.stageCode} · WORLD BOSS`,Yg.textContent=s.name,qg.textContent=s.title,$g.textContent=s.isCritAmbush?`⚡ 頂面 6 點先手暴擊！開場傷害 ${s.openingDamage}`:`🎲 頂面先手 ${s.ambushDice} 點！開場傷害 ${s.openingDamage}`}function D1(s){if(!s){hs.classList.add("hidden");return}hs.classList.remove("hidden",...ad),hs.offsetWidth,hs.classList.add(`variant-${s.variant}`),Kg.textContent=od(s.variant),jg.textContent=`${s.stageCode} · WORLD BOSS DEFEATED`,Zg.textContent=`${s.name} · 擊破！`,Jg.textContent=`${s.title} 已被徹底擊潰`}function L1(s){if(!s){or.classList.add("hidden");return}or.classList.remove("hidden"),or.offsetWidth,Qg.textContent=s.emblem??"💀",e1.textContent=`${s.stageCode} · ${s.levelName}`,t1.textContent=s.isGameOver?"生命值已歸零！":s.causeTitle??"戰敗倒下！生命 ♥ -1";const e=Math.max(0,Math.min(s.maxLives,s.remainingLives));n1.textContent="♥".repeat(e)+"♡".repeat(Math.max(0,s.maxLives-e)),i1.textContent=s.isGameOver?"所有生命值已耗盡，準備重新挑戰冒險":`剩餘生命 ♥ ${s.remainingLives} / ${s.maxLives}，將重新挑戰本關`,s1.textContent=s.isGameOver?"👆 點擊畫面查看結算":"👆 點擊畫面重新挑戰本關"}function I1(s){ga.classList.remove("flash-red","flash-orange","flash-purple","flash-cyan"),ga.offsetWidth,ga.classList.add(`flash-${s.tone}`),os.classList.remove("hidden","tone-red","tone-orange","tone-purple","tone-cyan"),os.offsetWidth,os.innerHTML=`<strong>${s.title}</strong><span>${s.subtitle}</span>`,os.classList.add(`tone-${s.tone}`),_a!==null&&window.clearTimeout(_a),_a=window.setTimeout(()=>{os.classList.add("hidden")},1060)}function U1(s){vr.playTurnExchange(s);const e=s.wasCursed?"🔮 厄運發作！強制":"";s.enemyDefeated?Li.textContent=s.isCrit?`⚡ 擲出 6 點暴擊！造成 ${s.damageDealt} 傷害，成功擊敗敵人！`:`${e}🎲 擲出 ${s.rolled} 點，造成 ${s.damageDealt} 傷害，成功擊敗敵人！`:s.playerDefeated?Li.textContent=`💀 ${e}擲出 ${s.rolled} 點造成 ${s.damageDealt} 傷害，但遭致命反擊 -${s.enemyCounterDamage} HP！`:s.shieldBlocked?Li.textContent=`${e}擲出 ${s.rolled} 點造成 ${s.damageDealt} 傷害！🛡 鐵壁護盾完全格擋反擊！`:Li.textContent=s.isCrit?`⚡ 擲出 6 點暴擊造成 ${s.damageDealt} 傷害！敵人反擊 -${s.enemyCounterDamage} HP`:`${e}🎲 擲出 ${s.rolled} 點造成 ${s.damageDealt} 傷害，敵人反擊 -${s.enemyCounterDamage} HP`}const Je=new wg(jc,s=>{const e=Ot?.battle?.monsterId??null;Ot=s,k1(s,e)},U1,I1,P1,R1,D1,L1);function Sr(s=!1){const e=at.screenOrientation??"auto",t=window.innerHeight>=window.innerWidth;for(const o of rd){const l=o.dataset.orient===e;o.classList.toggle("active",l),o.setAttribute("aria-pressed",String(l))}b1.textContent=e==="portrait"?"單手直屏排版":e==="landscape"?t?"橫向寬螢幕（已自動旋轉視口）":"橫向寬螢幕模式":"自動跟隨手機旋轉";const n=e==="landscape"&&t,i=e==="landscape"||e==="auto"&&!t;ar.classList.toggle("force-landscape-rotate",n),ar.classList.toggle("layout-landscape",i);const r=n?window.innerWidth:window.innerHeight,a=Math.min(1,Math.max(.48,(r-22)/645));if(ar.style.setProperty("--battle-scale",a.toFixed(3)),s){const o=screen.orientation;try{e==="auto"?o?.unlock?.():e==="portrait"?o?.lock?.("portrait").catch(()=>{}):e==="landscape"&&o?.lock?.("landscape").catch(()=>{})}catch{}}requestAnimationFrame(()=>Je.resize())}Je.applySettings(at);ld();Sr(!1);function ld(){uo.value=String(at.bgmVolume),fo.value=String(at.sfxVolume),po.checked=at.showDpad,mo.checked=at.haptics,Fg.classList.toggle("hidden",!at.showDpad)}function Io(s){const e=s??Je.getScreenRollPreviews();["up","down","left","right"].forEach(t=>{const n=e[t],i=Hg[t];i.textContent=String(n),i.classList.toggle("is-six",n===6)})}function cd(){const s=J("world-tabs"),e=J("world-banner"),t=J("level-list"),n=J("tutorial-replay-status");n.textContent=Je.saveData.tutorialDone?"已完成 · 重溫操作 ▸":"30秒新手教學 ▸",s.innerHTML="";for(const l of aa){const c=document.createElement("button");c.type="button",c.id=`world-tab-${l.id}`,c.className=`world-tab${l.id===si?" active":""}`,c.setAttribute("role","tab"),c.setAttribute("aria-selected",String(l.id===si)),c.style.setProperty("--tab-accent",l.accent),c.innerHTML=`
      <span class="world-tab-icon">${l.icon}</span>
      <span class="world-tab-name">${l.name}</span>
    `,c.addEventListener("click",()=>{si!==l.id&&(fe.playClick(),si=l.id,cd())}),s.appendChild(c)}const i=aa.find(l=>l.id===si)??aa[0],r=an.filter(l=>l.world===i.id),a=r.reduce((l,c)=>l+(Je.saveData.records[c.id]?.stars??0),0),o=r.length*3;e.innerHTML=`
    <span class="world-banner-sub">${i.subtitle}</span>
    <span class="world-banner-stars">★ ${a}/${o}</span>
  `,t.innerHTML="";for(const l of r){const c=Je.saveData.records[l.id],h=c?.cleared?"★".repeat(c.stars)+"☆".repeat(3-c.stars):"☆☆☆",d=c?.bestSteps?`最佳 ${c.bestSteps} 步`:"尚未通關",u=l.monsters.some(g=>g.kind==="boss"),f=document.createElement("button");f.className="level-card",f.id=`level-pick-${l.id}`,f.innerHTML=`
      <div>
        <div class="level-title-row">
          <span class="stage-badge${u?" is-boss":""}">${l.stageCode}</span>
          <h3>${l.name}</h3>
        </div>
        <p>${l.subtitle}</p>
      </div>
      <div class="level-meta">
        <div class="level-stars">${h}</div>
        <div class="level-steps">${d}</div>
      </div>
    `,f.addEventListener("click",()=>{Mr.classList.add("hidden"),Je.startGame(l.id)}),t.appendChild(f)}}function N1(s){at.diceSkin=s,ci(at),Je.setDiceSkin(s,!0),yr.setSkin(s),vr.setSkin(s),Zc.innerHTML=Xi(6,!0,s),Ot&&(Jc.innerHTML=Xi(Ot.faces.top,Ot.faces.top===6,s)),Uo()}function Uo(){const s=J("skin-list");s.innerHTML="";for(const e of Dg){const t=at.diceSkin===e.id,n=document.createElement("button");n.type="button",n.id=`skin-pick-${e.id}`,n.className=`skin-card${t?" selected":""}`,n.style.setProperty("--skin-accent",e.accent),n.innerHTML=`
      <div class="skin-preview-wrap">
        <div class="skin-preview-main">${Xi(6,!1,e.id)}</div>
        <div class="skin-preview-mini">${Xi(1,!1,e.id)}</div>
      </div>
      <div class="skin-info">
        <div class="skin-title-row">
          <h3>${e.name}</h3>
          <span class="skin-tag">${e.tag}</span>
        </div>
        <p>${e.desc}</p>
      </div>
      <span class="skin-status">${t?"使用中 ✓":"套用"}</span>
    `,n.addEventListener("click",()=>{if(at.diceSkin===e.id){fe.playClick();return}N1(e.id)}),s.appendChild(n)}}function k1(s,e){if(s.toast?(ha.textContent=s.toast,ha.classList.remove("hidden")):ha.classList.add("hidden"),Lg.classList.toggle("hidden",s.screen!=="menu"),Ig.classList.toggle("hidden",s.screen==="menu"),Vg.classList.toggle("hidden",s.screen!=="paused"),s.tutorial?.active&&!s.battle){ma.classList.remove("hidden"),ma.classList.toggle("completed",s.tutorial.completedAll),E1.textContent=s.tutorial.title,A1.textContent=s.tutorial.instruction;const a=[];for(let o=0;o<s.tutorial.totalSteps;o++){const l=o<s.tutorial.stepIndex?"tutorial-dot done":o===s.tutorial.stepIndex?"tutorial-dot current":"tutorial-dot";a.push(`<span class="${l}"></span>`)}T1.innerHTML=a.join("")}else ma.classList.add("hidden");const t=Math.max(0,Math.min(100,s.hp/s.maxHp*100));Ug.style.width=`${t}%`,Ng.textContent=String(s.hp),kg.textContent=String(s.lives),ua.classList.remove("unlocked","boss-ready"),s.portalUnlocked?(Qs.textContent="✨ 傳送門已開啟！",ua.classList.add("unlocked")):s.hasSealedBoss&&!s.bossSealBroken?Qs.textContent=`🔒 封印守衛 ${s.guardiansDefeated}/${s.guardiansTotal}`:s.hasSealedBoss&&s.bossSealBroken?(Qs.textContent=`⚔ 討伐${s.bossName??"關底首領"}`,ua.classList.add("boss-ready")):Qs.textContent=`守衛 ${s.monstersDefeated}/${s.monstersTotal}`,zg.classList.toggle("hidden",!s.cursedNextRoll);const n=s.inventory.heal+s.inventory.lucky6+s.inventory.shield;jl.textContent=String(n),jl.classList.toggle("hidden",n===0);const i=s.hp<s.maxHp&&s.inventory.heal>0&&!s.battle;Qc.classList.toggle("hidden",!i),Gg.textContent=String(s.inventory.heal);const r=s.faces.top===6;if(Jc.innerHTML=Xi(s.faces.top,r,at.diceSkin),Bg.classList.toggle("crit-ready",r),Og.textContent=r?"先手暴擊 +9!":`先手 +${s.faces.top}`,Io(s.rollPreviews),y1.textContent=String(s.inventory.heal),v1.textContent=String(s.inventory.lucky6),x1.textContent=String(s.inventory.shield),sd.disabled=s.inventory.heal<=0||s.hp>=s.maxHp,w1.textContent=s.isTutorial?`教學關卡 · ${s.levelName}`:`${s.stageCode} · ${s.levelName}`,s.battle){const a=s.battle;if(Zl.classList.remove("hidden"),Ql.textContent=a.kind==="boss"?"世界 BOSS":"關卡守衛",Ql.classList.toggle("is-boss",a.kind==="boss"),a1.textContent=a.name,o1.style.width=`${Math.max(0,a.enemyHp/a.enemyMaxHp*100)}%`,l1.textContent=`${a.enemyHp} / ${a.enemyMaxHp}`,u1.style.width=`${t}%`,f1.textContent=`${s.hp} / ${s.maxHp}`,e!==a.monsterId){yr.setFaceInstant(a.ambushDice,a.isCritAmbush);const l=a.isCritAmbush?a.ambushDice+3:a.ambushDice;vr.startBattle({theme:a.theme,skin:at.diceSkin,kind:a.kind,bossVariant:a.bossVariant,ambushDamage:l,isCritAmbush:a.isCritAmbush}),c1.textContent=a.isCritAmbush?`⚡ 頂面 6 點先手暴擊！開場已造成 ${l} 傷害！`:`🎲 翻滾先手 ${a.ambushDice} 點！開場已造成 ${l} 傷害`,Li.textContent=a.cursedNextRoll?"🔮 身中厄運詛咒！下次攻擊必出 1 點（可用必六淨化）":`敵人每次反擊造成 ${a.enemyDamage} 傷害，點擊擲骰攻擊！`}const o=[];a.cursedNextRoll&&o.push('<span class="status-chip curse">🔮 厄運：下次攻擊必出 1</span>'),a.shieldTurns>0&&o.push(`<span class="status-chip">🛡 護盾剩餘 ${a.shieldTurns} 回合</span>`),a.lucky6Armed&&o.push('<span class="status-chip gold">🎲 下次必出 6 暴擊</span>'),p1.innerHTML=o.join(""),m1.textContent=String(s.inventory.heal),g1.textContent=String(s.inventory.lucky6),_1.textContent=String(s.inventory.shield),td.disabled=a.isRolling||s.inventory.heal<=0||s.hp>=s.maxHp,nd.disabled=a.isRolling||s.inventory.lucky6<=0||a.lucky6Armed,id.disabled=a.isRolling||s.inventory.shield<=0,co.disabled=a.isRolling,co.textContent=a.isRolling?a.enemyHp<=0?"勝利！":s.hp<=0?"戰敗⋯":"骰子翻滾中⋯":"擲骰攻擊"}else yr.cancel(),vr.stop(),Zl.classList.add("hidden");s.screen==="victory"||s.screen==="gameover"?(Jl.classList.remove("hidden"),s.screen==="victory"?(pa.textContent="★".repeat(s.resultStars)+"☆".repeat(3-s.resultStars),pa.classList.remove("hidden"),ec.textContent=s.isTutorial?"新手教學完成！":s.isFinalVictory?"恭喜全破三大世界！":`${s.stageCode} 通關！`,tc.textContent=s.nextIsSameWorld?`步數：${s.steps} 步 · 寶箱：${s.chestsOpened}/${s.chestsTotal}（下一關延續道具並回血 +5 HP）`:`步數：${s.steps} 步 · 寶箱：${s.chestsOpened}/${s.chestsTotal}`,lr.textContent=s.isTutorial?"進入 1-1":s.nextIsSameWorld?"前往下一關（回血 +5）":"進入下一世界（滿血出發）",lr.classList.toggle("hidden",s.isFinalVictory),ho.textContent="重玩本關"):(pa.classList.add("hidden"),ec.textContent="挑戰失敗",tc.textContent=s.isTutorial?"生命值已歸零，重新挑戰新手教學吧！":"生命值（♥）已全數歸零！將回到第一關（1-1）重新冒險！",lr.classList.add("hidden"),ho.textContent=s.isTutorial?"重新挑戰教學":"回到 1-1 重新出發")):Jl.classList.add("hidden")}window.addEventListener("pointerdown",()=>fe.unlock(),{passive:!0});ds.addEventListener("click",()=>{Je.skipBossIntro()});hs.addEventListener("click",()=>{Je.skipBossVictory()});or.addEventListener("click",()=>{Je.dismissPlayerDeath()});J("btn-play").addEventListener("click",()=>{Je.startGame()});C1.addEventListener("click",()=>{Je.skipTutorial()});J("btn-level-tutorial").addEventListener("click",()=>{fe.playClick(),Mr.classList.add("hidden"),Je.startGame(0)});J("btn-levels").addEventListener("click",()=>{fe.playClick(),Ot&&Ot.worldId>=1&&Ot.worldId<=6?si=Ot.worldId:si=1,cd(),Mr.classList.remove("hidden")});J("btn-close-levels").addEventListener("click",()=>{fe.playClick(),Mr.classList.add("hidden")});J("btn-skins").addEventListener("click",()=>{fe.playClick(),Uo(),Do.classList.remove("hidden")});J("btn-close-skins").addEventListener("click",()=>{fe.playClick(),Do.classList.add("hidden")});J("btn-settings").addEventListener("click",()=>{fe.playClick(),Lo.classList.remove("hidden")});J("btn-close-settings").addEventListener("click",()=>{fe.playClick(),Lo.classList.add("hidden")});J("btn-backpack").addEventListener("click",()=>{fe.playClick(),ed.classList.remove("hidden")});J("btn-close-backpack").addEventListener("click",()=>{fe.playClick(),ed.classList.add("hidden")});sd.addEventListener("click",()=>{Je.useItem("heal")});Qc.addEventListener("click",()=>{Je.useItem("heal")});J("btn-camera").addEventListener("click",()=>{fe.playClick(),at.cameraPreset=at.cameraPreset==="iso"?"top":"iso",ci(at),Je.setCameraPreset(at.cameraPreset),Je.resetCamera(),Je.markCameraTutorialUsed(),Io()});J("btn-pause").addEventListener("click",()=>Je.pauseGame());J("btn-resume").addEventListener("click",()=>Je.resumeGame());J("btn-restart").addEventListener("click",()=>Je.restartLevel());J("btn-pause-skins").addEventListener("click",()=>{fe.playClick(),Uo(),Do.classList.remove("hidden")});J("btn-pause-settings").addEventListener("click",()=>{fe.playClick(),Lo.classList.remove("hidden")});J("btn-pause-menu").addEventListener("click",()=>Je.returnToMenu());lr.addEventListener("click",()=>Je.nextLevel());ho.addEventListener("click",()=>{Ot?.screen==="gameover"?Je.retryFromGameOver():Je.restartLevel()});J("btn-result-menu").addEventListener("click",()=>Je.returnToMenu());document.querySelectorAll(".dpad-btn").forEach(s=>{s.addEventListener("pointerdown",e=>{e.stopPropagation();const t=s.dataset.dir;Je.rollScreenDirection(t)})});const dd=async()=>{if(!Ot?.battle||da||Ot.battle.isRolling)return;const s=Je.beginBattleRoll();if(s){da=!0,Li.textContent=s.wasCursed?"🔮 厄運詛咒發作中⋯":"骰子拋出翻滾中⋯";try{await yr.animateToss(s.rolled,s.isCrit),Je.resolveBattleRoll(s.rolled,s.isCrit,s.wasCursed)}finally{da=!1}}};co.addEventListener("click",()=>{dd()});[td,nd,id].forEach(s=>{s.addEventListener("click",()=>{const e=s.dataset.item;Je.useItem(e)})});uo.addEventListener("input",()=>{at.bgmVolume=Number(uo.value),ci(at),Je.applySettings(at)});fo.addEventListener("input",()=>{at.sfxVolume=Number(fo.value),ci(at),Je.applySettings(at)});po.addEventListener("change",()=>{at.showDpad=po.checked,ci(at),ld()});mo.addEventListener("change",()=>{at.haptics=mo.checked,ci(at),Je.applySettings(at)});for(const s of rd)s.addEventListener("click",()=>{const e=s.dataset.orient??"auto";fe.playClick(),at.screenOrientation=e,ci(at),Sr(!0)});window.addEventListener("resize",()=>Sr(!1));window.addEventListener("orientationchange",()=>{window.setTimeout(()=>Sr(!1),120)});Pg(jc,Je,()=>{Ot?.screen==="playing"?Je.pauseGame():Ot?.screen==="paused"&&Je.resumeGame()},dd,()=>ar.classList.contains("force-landscape-rotate"));window.setInterval(()=>{Ot?.screen==="playing"&&!Ot.battle&&Io()},220);export{ms as I,mr as N,nc as W};
