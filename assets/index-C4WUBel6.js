var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,ee=1031,M=1033,N=33776,te=33777,P=33778,ne=33779,F=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,I=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,L=36286,Me=2300,Ne=2301,Pe=2302,R=2303,Fe=2400,z=2401,Ie=2402,Le=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=35048,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,B(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function dt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var H=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pt.copy(this).projectOnVector(e),this.sub(pt)}reflect(e){return this.sub(pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pt=new U,mt=new ft,W=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ht.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ht.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ht.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ht=new W,gt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_t=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vt(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bt(e.r),e.g=bt(e.g),e.b=bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xt(e.r),e.g=xt(e.g),e.b=xt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return $e(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return $e(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:gt,fromXYZ:_t,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:gt,fromXYZ:_t,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var yt=vt();function bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var St,Ct=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{St===void 0&&(St=Je(`canvas`)),St.width=e.width,St.height=e.height;let t=St.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=St}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bt(t[e]/255)*255):t[e]=bt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wt=0,Tt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Et(r[t].image)):e.push(Et(r[t]))}else e=Et(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ct.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Dt=0,Ot=new U,kt=class e extends nt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dt++}),this.uuid=ot(),this.name=``,this.source=new Tt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ot).x}get height(){return this.source.getSize(Ot).y}get depth(){return this.source.getSize(Ot).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null,kt.DEFAULT_MAPPING=300,kt.DEFAULT_ANISOTROPY=1;var At=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r=new kt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mt=class extends jt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nt=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pt=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ft=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/It.setFromMatrixColumn(e,0).length(),i=1/It.setFromMatrixColumn(e,1).length(),a=1/It.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rt,e,zt)}lookAt(e,t,n){let r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Bt.crossVectors(n,Ht),Bt.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Bt.crossVectors(n,Ht)),Bt.normalize(),Vt.crossVectors(Ht,Bt),r[0]=Bt.x,r[4]=Vt.x,r[8]=Ht.x,r[1]=Bt.y,r[5]=Vt.y,r[9]=Ht.y,r[2]=Bt.z,r[6]=Vt.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=It.set(r[0],r[1],r[2]).length(),o=It.set(r[4],r[5],r[6]).length(),s=It.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Lt.copy(this);let c=1/a,l=1/o,u=1/s;return Lt.elements[0]*=c,Lt.elements[1]*=c,Lt.elements[2]*=c,Lt.elements[4]*=l,Lt.elements[5]*=l,Lt.elements[6]*=l,Lt.elements[8]*=u,Lt.elements[9]*=u,Lt.elements[10]*=u,t.setFromRotationMatrix(Lt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},It=new U,Lt=new Ft,Rt=new U(0,0,0),zt=new U(1,1,1),Bt=new U,Vt=new U,Ht=new U,Ut=new Ft,Wt=new ft,Gt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ut.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ut,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wt.setFromEuler(this),this.setFromQuaternion(Wt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gt.DEFAULT_ORDER=`XYZ`;var Kt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},qt=0,Jt=new U,Yt=new ft,Xt=new Ft,Zt=new U,Qt=new U,$t=new U,en=new ft,tn=new U(1,0,0),nn=new U(0,1,0),rn=new U(0,0,1),an={type:`added`},on={type:`removed`},sn={type:`childadded`,child:null},cn={type:`childremoved`,child:null},ln=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Gt,r=new ft,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new W}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.multiply(Yt),this}rotateOnWorldAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.premultiply(Yt),this}rotateX(e){return this.rotateOnAxis(tn,e)}rotateY(e){return this.rotateOnAxis(nn,e)}rotateZ(e){return this.rotateOnAxis(rn,e)}translateOnAxis(e,t){return Jt.copy(e).applyQuaternion(this.quaternion),this.position.add(Jt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tn,e)}translateY(e){return this.translateOnAxis(nn,e)}translateZ(e){return this.translateOnAxis(rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zt.copy(e):Zt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xt.lookAt(Qt,Zt,this.up):Xt.lookAt(Zt,Qt,this.up),this.quaternion.setFromRotationMatrix(Xt),r&&(Xt.extractRotation(r.matrixWorld),Yt.setFromRotationMatrix(Xt),this.quaternion.premultiply(Yt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,e,$t),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,en,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ln.DEFAULT_UP=new U(0,1,0),ln.DEFAULT_MATRIX_AUTO_UPDATE=!0,ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=class extends ln{constructor(){super(),this.isGroup=!0,this.type=`Group`}},dn={type:`move`},fn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},hn={h:0,s:0,l:0};function gn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yt.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gn(i,r,e+1/3),this.g=gn(i,r,e),this.b=gn(i,r,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=pn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}copyLinearToSRGB(e){return this.r=xt(e.r),this.g=xt(e.g),this.b=xt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return yt.workingToColorSpace(_n.copy(this),e),Math.round(st(_n.r*255,0,255))*65536+Math.round(st(_n.g*255,0,255))*256+Math.round(st(_n.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,i=_n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Re){yt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(hn);let n=lt(mn.h,hn.h,t),r=lt(mn.s,hn.s,t),i=lt(mn.l,hn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new G;G.NAMES=pn;var vn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yn=class extends ln{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new U,xn=new U,Sn=new U,Cn=new U,wn=new U,Tn=new U,En=new U,Dn=new U,On=new U,kn=new U,An=new At,jn=new At,Mn=new At,Nn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bn.subVectors(e,t),r.cross(bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bn.subVectors(r,t),xn.subVectors(n,t),Sn.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(xn),s=bn.dot(Sn),c=xn.dot(xn),l=xn.dot(Sn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cn.x),s.addScaledVector(a,Cn.y),s.addScaledVector(o,Cn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return An.setScalar(0),jn.setScalar(0),Mn.setScalar(0),An.fromBufferAttribute(e,t),jn.fromBufferAttribute(e,n),Mn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(An,i.x),a.addScaledVector(jn,i.y),a.addScaledVector(Mn,i.z),a}static isFrontFacing(e,t,n,r){return bn.subVectors(n,t),xn.subVectors(e,t),bn.cross(xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),bn.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wn.subVectors(r,n),Tn.subVectors(i,n),Dn.subVectors(e,n);let s=wn.dot(Dn),c=Tn.dot(Dn);if(s<=0&&c<=0)return t.copy(n);On.subVectors(e,r);let l=wn.dot(On),u=Tn.dot(On);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(wn,a);kn.subVectors(e,i);let f=wn.dot(kn),p=Tn.dot(kn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return En.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(En,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wn,a).addScaledVector(Tn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,In):In.fromBufferAttribute(r,t),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ln.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ln.copy(e.boundingBox)),Ln.applyMatrix4(e.matrixWorld),this.union(Ln)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wn),Gn.subVectors(this.max,Wn),Rn.subVectors(e.a,Wn),zn.subVectors(e.b,Wn),Bn.subVectors(e.c,Wn),Vn.subVectors(zn,Rn),Hn.subVectors(Bn,zn),Un.subVectors(Rn,Bn);let t=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-Un.z,Un.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,Un.z,0,-Un.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-Un.y,Un.x,0];return!Jn(t,Rn,zn,Bn,Gn)||(t=[1,0,0,0,1,0,0,0,1],!Jn(t,Rn,zn,Bn,Gn))?!1:(Kn.crossVectors(Vn,Hn),t=[Kn.x,Kn.y,Kn.z],Jn(t,Rn,zn,Bn,Gn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new U,new U,new U,new U,new U,new U,new U,new U],In=new U,Ln=new Pn,Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new U,qn=new U;function Jn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){qn.fromArray(e,a);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),s=t.dot(qn),c=n.dot(qn),l=r.dot(qn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Yn=new U,Xn=new H,Zn=0,Qn=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=_,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXY(t,Xn.x,Xn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ut(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ut(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ut(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ut(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ut(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},$n=class extends Qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},er=class extends Qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tr=class extends Qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},nr=new Pn,rr=new U,ir=new U,ar=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(ir)),this.expandByPoint(rr.copy(e.center).sub(ir))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},or=0,sr=new Ft,cr=new ln,lr=new U,ur=new Pn,dr=new Pn,fr=new U,pr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?er:$n)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sr.makeRotationFromQuaternion(e),this.applyMatrix4(sr),this}rotateX(e){return sr.makeRotationX(e),this.applyMatrix4(sr),this}rotateY(e){return sr.makeRotationY(e),this.applyMatrix4(sr),this}rotateZ(e){return sr.makeRotationZ(e),this.applyMatrix4(sr),this}translate(e,t,n){return sr.makeTranslation(e,t,n),this.applyMatrix4(sr),this}scale(e,t,n){return sr.makeScale(e,t,n),this.applyMatrix4(sr),this}lookAt(e){return cr.lookAt(e),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new tr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ur.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,ur.min),this.boundingBox.expandByPoint(fr),fr.addVectors(this.boundingBox.max,ur.max),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(ur.min),this.boundingBox.expandByPoint(ur.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(ur.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dr.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(ur.min,dr.min),ur.expandByPoint(fr),fr.addVectors(ur.max,dr.max),ur.expandByPoint(fr)):(ur.expandByPoint(dr.min),ur.expandByPoint(dr.max))}ur.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fr.fromBufferAttribute(a,t),o&&(lr.fromBufferAttribute(e,t),fr.add(lr)),r=Math.max(r,n.distanceToSquared(fr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Qn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Qn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fr.fromBufferAttribute(e,t),fr.normalize(),e.setXYZ(t,fr.x,fr.y,fr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qn(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ot()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ot()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},hr=new U,gr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix4(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyNormalMatrix(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.transformDirection(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ut(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ut(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ut(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ut(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ut(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Qn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_r=new U,vr=new U,yr=new W,br=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_r.subVectors(n,t).cross(vr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_r),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yr.getNormalMatrix(e),r=this.coplanarPoint(_r).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xr=0,Sr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new br().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends Sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Tr=new U,Er=new U,Dr=new U,Or=new H,kr=new H,Ar=new Ft,jr=new U,Mr=new U,Nr=new U,Pr=new H,Fr=new H,Ir=new H,Lr=class extends ln{constructor(e=new Cr){if(super(),this.isSprite=!0,this.type=`Sprite`,wr===void 0){wr=new pr;let e=new mr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute(`position`,new gr(e,3,0,!1)),wr.setAttribute(`uv`,new gr(e,2,3,!1))}this.geometry=wr,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Er.setFromMatrixScale(this.matrixWorld),Ar.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Dr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Rr(jr.set(-.5,-.5,0),Dr,a,Er,r,i),Rr(Mr.set(.5,-.5,0),Dr,a,Er,r,i),Rr(Nr.set(.5,.5,0),Dr,a,Er,r,i),Pr.set(0,0),Fr.set(1,0),Ir.set(1,1);let o=e.ray.intersectTriangle(jr,Mr,Nr,!1,Tr);if(o===null&&(Rr(Mr.set(-.5,.5,0),Dr,a,Er,r,i),Fr.set(0,1),o=e.ray.intersectTriangle(jr,Nr,Mr,!1,Tr),o===null))return;let s=e.ray.origin.distanceTo(Tr);s<e.near||s>e.far||t.push({distance:s,point:Tr.clone(),uv:Nn.getInterpolation(Tr,jr,Mr,Nr,Pr,Fr,Ir,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Rr(e,t,n,r,i,a){Or.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?kr.copy(Or):(kr.x=a*Or.x-i*Or.y,kr.y=i*Or.x+a*Or.y),e.copy(t),e.x+=kr.x,e.y+=kr.y,e.applyMatrix4(Ar)}var zr=new U,Br=new U,Vr=new U,Hr=new U,Ur=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zr.copy(this.origin).addScaledVector(this.direction,t),zr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Br.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(Br);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),s=-Hr.dot(Vr),c=Hr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Br).addScaledVector(Vr,d),f}intersectSphere(e,t){if(e.radius<0)return null;zr.subVectors(e.center,this.origin);let n=zr.dot(this.direction),r=zr.dot(zr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,F=E-te*D,re=O-N*A,ie=k-te*A,ae=j-N*M,oe=ee-te*M,se=ae*ie-oe*re,I=ne*oe-F*ae,ce=re*F-ie*ne;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=P*(se*D+I*A+ce*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wr=class extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gr=new Ft,Kr=new Ur,qr=new ar,Jr=new U,Yr=new U,Xr=new U,Zr=new U,Qr=new U,$r=new U,ei=new U,ti=new U,ni=class extends ln{constructor(e=new pr,t=new Wr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){$r.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Qr.fromBufferAttribute(s,e),a?$r.addScaledVector(Qr,r):$r.addScaledVector(Qr.sub(t),r))}t.add($r)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),Kr.copy(e.ray).recast(e.near),!(qr.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(qr,Jr)===null||Kr.origin.distanceToSquared(Jr)>(e.far-e.near)**2))&&(Gr.copy(i).invert(),Kr.copy(e.ray).applyMatrix4(Gr),(n.boundingBox===null||Kr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ii(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ii(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ii(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ii(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ri(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ti.copy(s),ti.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ti);return l<n.near||l>n.far?null:{distance:l,point:ti.clone(),object:e}}function ii(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Yr),e.getVertexPosition(c,Xr),e.getVertexPosition(l,Zr);let u=ri(e,t,n,r,Yr,Xr,Zr,ei);if(u){let e=new U;Nn.getBarycoord(ei,Yr,Xr,Zr,e),i&&(u.uv=Nn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Nn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Nn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Nn.getNormal(Yr,Xr,Zr,t.normal),u.face=t,u.barycoord=e}return u}var ai=class extends kt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oi=class extends Qn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},si=new Ft,ci=new Ft,li=[],ui=new Pn,di=new Ft,fi=new ni,pi=new ar,mi=class extends ni{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,si),ui.copy(e.boundingBox).applyMatrix4(si),this.boundingBox.union(ui)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,si),pi.copy(e.boundingSphere).applyMatrix4(si),this.boundingSphere.union(pi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fi.geometry=this.geometry,fi.material=this.material,fi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pi.copy(this.boundingSphere),pi.applyMatrix4(n),e.ray.intersectsSphere(pi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,si),ci.multiplyMatrices(n,si),fi.matrixWorld=ci,fi.raycast(e,li);for(let e=0,n=li.length;e<n;e++){let n=li[e];n.instanceId=i,n.object=this,t.push(n)}li.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hi=new ar,gi=new H(.5,.5),_i=new U,vi=class{constructor(e=new br,t=new br,n=new br,r=new br,i=new br,a=new br){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){return hi.center.set(0,0,0),hi.radius=.7071067811865476+gi.distanceTo(e.center),hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_i.x=r.normal.x>0?e.max.x:e.min.x,_i.y=r.normal.y>0?e.max.y:e.min.y,_i.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_i)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yi=class extends Sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bi=new U,xi=new U,Si=new Ft,Ci=new Ur,wi=new ar,Ti=new U,Ei=new U,Di=class extends ln{constructor(e=new pr,t=new yi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)bi.fromBufferAttribute(t,e-1),xi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=bi.distanceTo(xi);e.setAttribute(`lineDistance`,new tr(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wi.copy(n.boundingSphere),wi.applyMatrix4(r),wi.radius+=i,e.ray.intersectsSphere(wi)===!1)return;Si.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Si);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Oi(this,e,Ci,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Oi(this,e,Ci,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Oi(this,e,Ci,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Oi(this,e,Ci,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Oi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(bi.fromBufferAttribute(s,i),xi.fromBufferAttribute(s,a),n.distanceSqToSegment(bi,xi,Ti,Ei)>r)return;Ti.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ti);if(!(c<t.near||c>t.far))return{distance:c,point:Ei.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ki=new U,Ai=new U,ji=class extends Di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ki.fromBufferAttribute(t,e),Ai.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ki.distanceTo(Ai);e.setAttribute(`lineDistance`,new tr(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Mi=class extends kt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends kt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class extends kt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fi=class extends Pi{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ii=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Li=class e extends pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new tr(c,3)),this.setAttribute(`normal`,new tr(l,3)),this.setAttribute(`uv`,new tr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ri=class e extends pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new tr(p,3)),this.setAttribute(`normal`,new tr(m,3)),this.setAttribute(`uv`,new tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},zi=class e extends pr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new tr(s,3)),this.setAttribute(`normal`,new tr(c,3)),this.setAttribute(`uv`,new tr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Bi=class e extends pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new tr(p,3)),this.setAttribute(`normal`,new tr(m,3)),this.setAttribute(`uv`,new tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Vi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ui(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ui(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Hi(e){let t={};for(let n=0;n<e.length;n++){let r=Vi(e[n]);for(let e in r)t[e]=r[e]}return t}function Ui(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Wi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Gi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yt.workingColorSpace}var Ki={clone:Vi,merge:Hi},qi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ji=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qi,this.fragmentShader=Ji,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=Wi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new At().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ft().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xi=class extends Yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Zi=class extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qi=class extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ea(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ta=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},na=class extends ta{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case z:i=e,o=2*t-n;break;case Ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case z:a=e,s=2*n-t;break;case Ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ra=class extends ta{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ia=class extends ta{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},aa=class extends ta{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ca(n,t,g,y,r);i[p]=oa(x,o,_,b,m)}return i}};function oa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ca(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=oa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var la=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ea(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new aa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case Ne:t=this.InterpolantFactoryMethodLinear;break;case Pe:t=this.InterpolantFactoryMethodSmooth;break;case R:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return Ne;case this.InterpolantFactoryMethodSmooth:return Pe;case this.InterpolantFactoryMethodBezier:return R}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ea(this.settings)&&(ua(this.settings.inTangents,e),ua(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ea(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ua(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}la.prototype.ValueTypeName=``,la.prototype.TimeBufferType=Float32Array,la.prototype.ValueBufferType=Float32Array,la.prototype.DefaultInterpolation=Ne;var da=class extends la{constructor(e,t,n){super(e,t,n)}};da.prototype.ValueTypeName=`bool`,da.prototype.ValueBufferType=Array,da.prototype.DefaultInterpolation=Me,da.prototype.InterpolantFactoryMethodLinear=void 0,da.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends la{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName=`color`;var pa=class extends la{constructor(e,t,n,r){super(e,t,n,r)}};pa.prototype.ValueTypeName=`number`;var ma=class extends ta{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},ha=class extends la{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName=`quaternion`,ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends la{constructor(e,t,n){super(e,t,n)}};ga.prototype.ValueTypeName=`string`,ga.prototype.ValueBufferType=Array,ga.prototype.DefaultInterpolation=Me,ga.prototype.InterpolantFactoryMethodLinear=void 0,ga.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends la{constructor(e,t,n,r){super(e,t,n,r)}};_a.prototype.ValueTypeName=`vector`;var va=new U,ya=new ft,ba=new U,xa=class extends ln{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(va,ya,ba),ba.x===1&&ba.y===1&&ba.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ba.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(va,ya,ba),ba.x===1&&ba.y===1&&ba.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ba.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sa=new U,Ca=new H,wa=new H,Ta=class extends xa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sa.x,Sa.y).multiplyScalar(-e/Sa.z),Sa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sa.x,Sa.y).multiplyScalar(-e/Sa.z)}getViewSize(e,t){return this.getViewBounds(e,Ca,wa),t.subVectors(wa,Ca)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ea=class extends xa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Da=class extends pr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Oa=-90,ka=1,Aa=class extends ln{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ta(Oa,ka,e,t);r.layers=this.layers,this.add(r);let i=new Ta(Oa,ka,e,t);i.layers=this.layers,this.add(i);let a=new Ta(Oa,ka,e,t);a.layers=this.layers,this.add(a);let o=new Ta(Oa,ka,e,t);o.layers=this.layers,this.add(o);let s=new Ta(Oa,ka,e,t);s.layers=this.layers,this.add(s);let c=new Ta(Oa,ka,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ja=class extends Ta{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ma=`\\[\\]\\.:\\/`,Na=RegExp(`[\\[\\]\\.:\\/]`,`g`),Pa=`[^\\[\\]\\.:\\/]`,Fa=`[^`+Ma.replace(`\\.`,``)+`]`,Ia=`((?:WC+[\\/:])*)`.replace(`WC`,Pa),La=`(WCOD+)?`.replace(`WCOD`,Fa),Ra=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Pa),za=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Pa),Ba=RegExp(`^`+Ia+La+Ra+za+`$`),Va=[`material`,`materials`,`bones`,`map`],Ha=class{constructor(e,t,n){let r=n||Ua.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ua=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Na,``)}static parseTrackName(e){let t=Ba.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Va.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;V(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ua.Composite=Ha,Ua.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ua.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ua.prototype.GetterByBindingType=[Ua.prototype._getValue_direct,Ua.prototype._getValue_array,Ua.prototype._getValue_arrayElement,Ua.prototype._getValue_toArray],Ua.prototype.SetterByBindingTypeAndVersioning=[[Ua.prototype._setValue_direct,Ua.prototype._setValue_direct_setNeedsUpdate,Ua.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ua.prototype._setValue_array,Ua.prototype._setValue_array_setNeedsUpdate,Ua.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ua.prototype._setValue_arrayElement,Ua.prototype._setValue_arrayElement_setNeedsUpdate,Ua.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ua.prototype._setValue_fromArray,Ua.prototype._setValue_fromArray_setNeedsUpdate,Ua.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wa=new Ft,Ga=class{constructor(e,t,n=0,r=1/0){this.ray=new Ur(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Kt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Wa.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wa),this}intersectObject(e,t=!0,n=[]){return qa(e,this,n,t),n.sort(Ka),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)qa(e[r],this,n,t);return n.sort(Ka),n}};function Ka(e,t){return e.distance-t.distance}function qa(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)qa(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ja(e,t,n,r){let i=Ya(r);switch(n){case w:return e*t;case k:return e*t/i.components*i.byteLength;case A:return e*t/i.components*i.byteLength;case j:return e*t*2/i.components*i.byteLength;case ee:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:return e*t*4/i.components*i.byteLength;case M:return e*t*4/i.components*i.byteLength;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case F:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ya(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Xa(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Za(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Qa={basic:{uniforms:Hi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Hi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Hi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Hi([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Hi([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Hi([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Hi([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Hi([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Hi([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Hi([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Hi([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:Hi([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:Hi([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Qa.physical={uniforms:Hi([Qa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var $a={r:0,b:0,g:0},eo=new Ft,to=new W;to.set(-1,0,0,0,1,0,0,0,1);function no(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new ni(new Li(1,1,1),new Yi({name:`BackgroundCubeMaterial`,uniforms:Vi(Qa.backgroundCube.uniforms),vertexShader:Qa.backgroundCube.vertexShader,fragmentShader:Qa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(to),l.material.toneMapped=yt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ni(new Ri(2,2),new Yi({name:`BackgroundMaterial`,uniforms:Vi(Qa.background.uniforms),vertexShader:Qa.background.vertexShader,fragmentShader:Qa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB($a,Gi(e)),n.buffers.color.setClear($a.r,$a.g,$a.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ro(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function io(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ao(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function oo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new br,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var so=4,co=6,lo=20,uo=256,fo=new Ea,po=new G,mo=null,ho=0,go=0,_o=!1,vo=new U,yo=new U,bo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vo}=i;mo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Do(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(mo,ho,go),this._renderer.xr.enabled=_o,e.scissorTest=!1,Co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:c,minFilter:c,generateMipmaps:!1,type:v,format:E,colorSpace:ze,depthBuffer:!1},r=So(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=So(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=xo(r)),this._blurMaterial=To(r,e,t),this._ggxMaterial=wo(r,e,t)}return r}_compileMaterial(e){let t=new ni(new pr,e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,n,r,i){let a=new Ta(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(po),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ni(new Li,new Wr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(po),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Co(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Do()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eo());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Co(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,fo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-so?n-d+so:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Co(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,fo),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Co(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,fo)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Co(t,3*l*(r>this._lodMax-so?r-this._lodMax+so:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,fo)}};function xo(e){let t=[],n=[],r=e,i=e-so+1+co;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?yo.set(1,r,n):e===1?yo.set(-n,1,-r):e===2?yo.set(-n,r,1):e===3?yo.set(-1,r,-n):e===4?yo.set(-n,-1,r):yo.set(n,r,-1),yo.toArray(l,(e*6+t)*3)}}let u=new pr;u.setAttribute(`position`,new Qn(c,3)),u.setAttribute(`outputDirection`,new Qn(l,3)),n.push(new ni(u,null)),r>so&&r--}return{lodMeshes:n,sizeLods:t}}function So(e,t,n){let r=new Mt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Co(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function wo(e,t,n){return new Yi({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:uo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Oo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function To(e,t,n){return new Yi({name:`SphericalGaussianBlur`,defines:{SAMPLES:lo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Oo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Eo(){return new Yi({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Do(){return new Yi({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Oo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ko=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Li(5,5,5),i=new Yi({name:`CubemapFromEquirect`,uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ni(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new Aa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Ao(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new ko(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new bo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new bo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function jo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Mo(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?er:$n)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function No(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Po(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Fo(e,t,n){let r=new WeakMap,i=new At;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Nt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Io(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Lo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ro(e,t,n,r,i,a){let o=new Mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new pr;l.setAttribute(`position`,new tr([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new tr([0,2,0,0,2,0],2));let u=new Xi({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ni(l,u),f=new Ea(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Mt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Mt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},yt.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Lo[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var zo=new kt,Bo=new Pi(1,1),Vo=new Nt,Ho=new Pt,Uo=new Mi,Wo=[],Go=[],Ko=new Float32Array(16),qo=new Float32Array(9),Jo=new Float32Array(4);function Yo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Wo[i];if(a===void 0&&(a=new Float32Array(i),Wo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Xo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Zo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Qo(e,t){let n=Go[t];n===void 0&&(n=new Int32Array(t),Go[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function $o(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xo(n,t))return;e.uniform2fv(this.addr,t),Zo(n,t)}}function ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Xo(n,t))return;e.uniform3fv(this.addr,t),Zo(n,t)}}function ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xo(n,t))return;e.uniform4fv(this.addr,t),Zo(n,t)}}function rs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Zo(n,t)}else{if(Xo(n,r))return;Jo.set(r),e.uniformMatrix2fv(this.addr,!1,Jo),Zo(n,r)}}function is(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Zo(n,t)}else{if(Xo(n,r))return;qo.set(r),e.uniformMatrix3fv(this.addr,!1,qo),Zo(n,r)}}function as(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Zo(n,t)}else{if(Xo(n,r))return;Ko.set(r),e.uniformMatrix4fv(this.addr,!1,Ko),Zo(n,r)}}function os(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xo(n,t))return;e.uniform2iv(this.addr,t),Zo(n,t)}}function cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xo(n,t))return;e.uniform3iv(this.addr,t),Zo(n,t)}}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xo(n,t))return;e.uniform4iv(this.addr,t),Zo(n,t)}}function us(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xo(n,t))return;e.uniform2uiv(this.addr,t),Zo(n,t)}}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xo(n,t))return;e.uniform3uiv(this.addr,t),Zo(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xo(n,t))return;e.uniform4uiv(this.addr,t),Zo(n,t)}}function ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Bo.compareFunction=n.isReversedDepthBuffer()?518:515,a=Bo):a=zo,n.setTexture2D(t||a,i)}function hs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ho,i)}function gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Uo,i)}function _s(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Vo,i)}function vs(e){switch(e){case 5126:return $o;case 35664:return es;case 35665:return ts;case 35666:return ns;case 35674:return rs;case 35675:return is;case 35676:return as;case 5124:case 35670:return os;case 35667:case 35671:return ss;case 35668:case 35672:return cs;case 35669:case 35673:return ls;case 5125:return us;case 36294:return ds;case 36295:return fs;case 36296:return ps;case 35678:case 36198:case 36298:case 36306:case 35682:return ms;case 35679:case 36299:case 36307:return hs;case 35680:case 36300:case 36308:case 36293:return gs;case 36289:case 36303:case 36311:case 36292:return _s}}function ys(e,t){e.uniform1fv(this.addr,t)}function bs(e,t){let n=Yo(t,this.size,2);e.uniform2fv(this.addr,n)}function xs(e,t){let n=Yo(t,this.size,3);e.uniform3fv(this.addr,n)}function Ss(e,t){let n=Yo(t,this.size,4);e.uniform4fv(this.addr,n)}function Cs(e,t){let n=Yo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ws(e,t){let n=Yo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ts(e,t){let n=Yo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Es(e,t){e.uniform1iv(this.addr,t)}function Ds(e,t){e.uniform2iv(this.addr,t)}function Os(e,t){e.uniform3iv(this.addr,t)}function ks(e,t){e.uniform4iv(this.addr,t)}function As(e,t){e.uniform1uiv(this.addr,t)}function js(e,t){e.uniform2uiv(this.addr,t)}function Ms(e,t){e.uniform3uiv(this.addr,t)}function Ns(e,t){e.uniform4uiv(this.addr,t)}function Ps(e,t,n){let r=this.cache,i=t.length,a=Qo(n,i);Xo(r,a)||(e.uniform1iv(this.addr,a),Zo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Bo:zo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Fs(e,t,n){let r=this.cache,i=t.length,a=Qo(n,i);Xo(r,a)||(e.uniform1iv(this.addr,a),Zo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ho,a[e])}function Is(e,t,n){let r=this.cache,i=t.length,a=Qo(n,i);Xo(r,a)||(e.uniform1iv(this.addr,a),Zo(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Uo,a[e])}function Ls(e,t,n){let r=this.cache,i=t.length,a=Qo(n,i);Xo(r,a)||(e.uniform1iv(this.addr,a),Zo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Vo,a[e])}function Rs(e){switch(e){case 5126:return ys;case 35664:return bs;case 35665:return xs;case 35666:return Ss;case 35674:return Cs;case 35675:return ws;case 35676:return Ts;case 5124:case 35670:return Es;case 35667:case 35671:return Ds;case 35668:case 35672:return Os;case 35669:case 35673:return ks;case 5125:return As;case 36294:return js;case 36295:return Ms;case 36296:return Ns;case 35678:case 36198:case 36298:case 36306:case 35682:return Ps;case 35679:case 36299:case 36307:return Fs;case 35680:case 36300:case 36308:case 36293:return Is;case 36289:case 36303:case 36311:case 36292:return Ls}}var zs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vs(t.type)}},Bs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rs(t.type)}},Vs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Hs=/(\w+)(\])?(\[|\.)?/g;function Us(e,t){e.seq.push(t),e.map[t.id]=t}function Ws(e,t,n){let r=e.name,i=r.length;for(Hs.lastIndex=0;;){let a=Hs.exec(r),o=Hs.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Us(n,l===void 0?new zs(s,e,t):new Bs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Vs(s),Us(n,e)),n=e}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ws(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ks(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var qs=37297,Js=0;function Ys(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Xs=new W;function Zs(e){yt._getMatrix(Xs,yt.workingColorSpace,e);let t=`mat3( ${Xs.elements.map(e=>e.toFixed(4))} )`;switch(yt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Qs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ys(e.getShaderSource(t),r)}return i}function $s(e,t){let n=Zs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var ec={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function tc(e,t){let n=ec[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var nc=new U;function rc(){return yt.getLuminanceCoefficients(nc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${nc.x.toFixed(4)}, ${nc.y.toFixed(4)}, ${nc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ic(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(sc).join(`
`)}function ac(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function oc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function sc(e){return e!==``}function cc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uc=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(e){return e.replace(uc,pc)}var fc=new Map;function pc(e,t){let n=K[t];if(n===void 0){let e=fc.get(t);if(e!==void 0)n=K[e],B(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return dc(n)}var mc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(e){return e.replace(mc,gc)}function gc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _c(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function yc(e){return vc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var bc={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function xc(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:bc[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Sc={302:`ENVMAP_MODE_REFRACTION`};function Cc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Sc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var wc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Tc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:wc[e.combine]||`ENVMAP_BLENDING_NONE`}function Ec(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Dc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=yc(n),l=xc(n),u=Cc(n),d=Tc(n),f=Ec(n),p=ic(n),m=ac(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(sc).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(sc).join(`
`),_.length>0&&(_+=`
`)):(g=[_c(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(sc).join(`
`),_=[_c(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:tc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,$s(`linearToOutputTexel`,n.outputColorSpace),rc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(sc).join(`
`)),o=dc(o),o=cc(o,n),o=lc(o,n),s=dc(s),s=cc(s,n),s=lc(s,n),o=hc(o),s=hc(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Ks(i,i.VERTEX_SHADER,y),S=Ks(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Qs(i,x,`vertex`),n=Qs(i,S,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Gs(i,h),T=oc(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,qs)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Js++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Oc=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ac(e),t.set(e,n)),n}},Ac=class{constructor(e){this.id=Oc++,this.code=e,this.usedTimes=0}};function jc(e){return e===1030||e===37490||e===36285}function Mc(e,t,n,r,i,a){let o=new Kt,s=new kc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Qa[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,F=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=he&&!!i.transmissionMap,Oe=he&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,L=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:S,aoMap:F,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&jc(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:L,combine:i.combine,mapUv:te&&m(i.map.channel),aoMapUv:F&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:I&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:De&&m(i.transmissionMap.channel),thicknessMapUv:Oe&&m(i.thicknessMap.channel),alphaMapUv:Ae&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(te||Ae),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&yt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&yt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Qa[t];n=Ki.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Dc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Nc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Pc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Fc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ic(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Pc),r.length>1&&r.sort(t||Fc),i.length>1&&i.sort(t||Fc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Lc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ic,e.set(t,[i])):n>=r.length?(i=new Ic,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Rc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function zc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Bc=0;function Vc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Hc(e){let t=new Rc,n=zc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Ft,o=new Ft;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Vc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Bc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Uc(e){let t=new Hc(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Wc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Uc(e),t.set(n,[a])):r>=i.length?(a=new Uc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qc=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Jc=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Yc=new Ft,Xc=new U,Zc=new U;function Qc(e,t,n){let r=new vi,i=new H,o=new H,s=new At,l=new Zi,u=new Qi,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Gc,fragmentShader:Kc}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new pr;y.setAttribute(`position`,new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ni(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Mt(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Pi(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new ko(i.x),p.map.depthTexture=new Fi(i.x,g)):(p.map=new Mt(i.x,i.y),p.map.depthTexture=new Pi(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Xc.setFromMatrixPosition(d.matrixWorld),e.position.copy(Xc),Zc.copy(e.position),Zc.add(qc[t]),e.up.copy(Jc[t]),e.lookAt(Zc),e.updateMatrixWorld(),n.makeTranslation(-Xc.x,-Xc.y,-Xc.z),Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Mt(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function $c(e,t){function n(){let t=!1,n=new At,r=null,i=new At(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,ne={},F=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new At().fromArray(F),ae=new At().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function Se(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Ce(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function L(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function R(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Fe(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:L,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:z,uniformBlockBinding:Ie,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:R,viewport:Fe,reset:Le}}function el(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Je(`canvas`)}function T(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Be:yt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),te(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),ne(t)}function te(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&P(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function P(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ne(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let F=0;function re(){F=0}function ie(){return F}function ae(e){F=e}function oe(){let e=F;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,n){let r=f.get(t);if(t.isVideoTexture&&L(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ce(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function le(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=f.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let de={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},fe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ge(r.start,n.width,4),c=ge(t.start,n.width,4);r.start<=i+1&&s===c&&ge(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ve(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=he(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=yt.getPrimaries(yt.workingColorSpace),r=n.colorSpace===``?null:yt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,p.maxTextureSize);t=Me(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=A(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);me(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=ee(n,t);if(n.isDepthTexture)u=j(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&_e(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Ja(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Ja(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ne(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ne(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);E(n)&&D(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r){if(n.image.length!==6)return;let i=he(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=yt.getPrimaries(yt.workingColorSpace),s=n.colorSpace===``?null:yt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=T(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Me(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=A(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ee(n,h);me(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ne(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}E(n)&&D(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=A(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),je(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ae(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;je(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);je(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);if(a.__renderTarget=n,(!a.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),i){if(a.__webglInit===void 0&&(a.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,M)),a.__webglTexture===void 0){a.__webglTexture=e.createTexture(),d.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),me(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=m.convert(n.depthTexture.format),r=m.convert(n.depthTexture.type),i;n.depthTexture.format===1026?i=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(i=e.DEPTH24_STENCIL8);for(let a=0;a<6;a++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,i,n.width,n.height,0,t,r,null)}}else I(n.depthTexture,0);let o=a.__webglTexture,s=Ae(n),c=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,l=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)je(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else if(n.depthTexture.format===1027)je(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Se(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?Se(n.__webglFramebuffer[0],t,0):Se(n.__webglFramebuffer,t,0)}}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),xe(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){let i=f.get(t);n!==void 0&&be(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ce(t)}function Te(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,N);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&je(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=A(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ae(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),me(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)be(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)&&D(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),me(s,i),be(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),E(i)&&D(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),me(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else be(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)&&D(a),d.unbindTexture()}t.depthBuffer&&Ce(t)}function Ee(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),D(t),d.unbindTexture()}}}let De=[],Oe=[];function ke(t){if(t.samples>0){if(je(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(De.length=0,Oe.length=0,De.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(De.push(o),Oe.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ae(e){return Math.min(p.maxSamples,e.samples)}function je(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function L(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=oe,this.resetTextureUnits=re,this.getTextureUnits=ie,this.setTextureUnits=ae,this.setTexture2D=I,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=we,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=je,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function tl(e,t){function n(n,r=``){let i,a=yt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var nl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rl=`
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

}`,il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ii(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yi({vertexShader:nl,fragmentShader:rl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ni(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new il,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new H,k=null,A=null,j=new Ta;j.viewport=new At;let ee=new Ta;ee.viewport=new At;let M=[j,ee],N=new ja,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Mt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Pi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Mt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ie=new U,ae=new U;function oe(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;se(N,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?oe(N,j,ee):N.projectionMatrix.copy(j.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),I(e,N,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new Ta,o.layers.enable(n),o.viewport=new At,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ii,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ue=new Xa;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},ol=new Ft,sl=new W;sl.set(-1,0,0,0,1,0,0,0,1);function cl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Gi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ol.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(sl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ll(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return V(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var ul=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dl=null;function fl(){return dl===null&&(dl=new ai(ul,16,16,j,v),dl.name=`DFG_LUT`,dl.minFilter=c,dl.magFilter=c,dl.wrapS=r,dl.wrapT=r,dl.generateMipmaps=!1,dl.needsUpdate=!0),dl}var pl=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([M,ee,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D=new U,O=null,k=null,j=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=Re;let oe=0,se=0,I=null,ce=-1,le=null,ue=new At,de=new At,fe=null,pe=new G(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new At(0,0,he,ge),xe=new At(0,0,he,ge),Se=!1,Ce=new vi,we=!1,Te=!1,Ee=new Ft,De=new U,Oe=new At,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return I===null?_e:1}let L=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,R,Fe,z,Ie,Le,ze,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),L===null){let t=`webgl2`;if(L=Me(t,e),L===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),V(`WebGLRenderer: `+e.message),e}function at(){Ne=new jo(L),Ne.init(),nt=new tl(L,Ne),Pe=new ao(L,Ne,e,nt),R=new $c(L,Ne),Pe.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),Fe=new Po(L),z=new Nc,Ie=new el(L,Ne,R,z,Pe,nt,Fe),Le=new Ao(P),ze=new Za(L),rt=new ro(L,ze),Be=new Mo(L,ze,Fe,rt),Ve=new Io(L,Be,ze,rt,Fe),Qe=new Fo(L,Pe,Ie),qe=new oo(z),He=new Mc(P,Le,Ne,Pe,rt,qe),Ue=new cl(P,z),We=new Lc,Ke=new Wc(Ne),Xe=new no(P,Le,R,Ve,_,s),Je=new Qc(P,Ve,Pe),it=new ll(L,Fe,Pe,R),$e=new io(L,Ne,Fe),tt=new No(L,Ne,Fe),Fe.programs=He.programs,P.capabilities=Pe,P.extensions=Ne,P.properties=z,P.renderLists=We,P.shadowMap=Je,P.state=R,P.info=Fe}S!==1009&&(te=new Ro(S,t.width,t.height,o,r,i));let ot=new al(P,L);this.xr=ot,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ot.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(_e).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(_e).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=C.has(t)}if(e){let e=I.texture.type,t=w.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Xe.dispose(),We.dispose(),Ke.dispose(),z.dispose(),Le.dispose(),Ve.dispose(),rt.dispose(),it.dispose(),He.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,W),ot.removeEventListener(`sessionend`,ht),gt.stop()};function st(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),ne=!0}function ct(){Ze(`WebGLRenderer: Context Restored.`),ne=!1;let e=Fe.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;at(),Fe.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function lt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){H(e),z.remove(e)}function H(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=ze.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*je()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*je()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),we===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=Ke.get(n),k.init(t),N.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),Te=this.localClippingEnabled,we=qe.init(this.clippingPlanes,Te),we===!0&&qe.setGlobalState(this.clippingPlanes,t),F!==null&&Je.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),k=N.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function W(){gt.stop()}function ht(){gt.start()}let gt=new Xa;gt.setAnimationLoop(mt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){pt=e,ot.setAnimationLoop(e),e===null?gt.stop():gt.start()},ot.addEventListener(`sessionstart`,W),ot.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;F!==null&&F.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=te!==null&&(I===null||n)&&te.begin(P,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,I),k=Ke.get(e,N.length),k.init(t),k.state.textureUnits=Ie.getTextureUnits(),N.push(k),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ce.setFromProjectionMatrix(Ee,Ge,t.reversedDepth),Te=this.localClippingEnabled,we=qe.init(this.clippingPlanes,Te),O=We.get(e,j.length),O.init(),j.push(O),ot.enabled===!0&&ot.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,P.sortObjects)}_t(e,t,0,P.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),P.sortObjects===!0&&O.sort(ve,ye),Ae=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ae&&Xe.addToRenderList(O,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),we===!0&&qe.beginShadows();let i=k.state.shadowsArray;if(Je.render(i,e,t),we===!0&&qe.endShadows(),(r&&te.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}Ae&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(O,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ae&&Xe.render(e),vt(O,e,t)}I!==null&&se===0&&(Ie.updateMultisampleRenderTarget(I),Ie.updateRenderTargetMipmap(I)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),rt.resetDefaultState(),ce=-1,le=null,N.pop(),N.length>0?(k=N[N.length-1],Ie.setTextureUnits(k.state.textureUnits),we===!0&&qe.setGlobalState(P.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,F!==null&&F.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Ce)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Ve.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Oe.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Ce))){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&O.push(e,i,a,n,Oe.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),we===!0&&qe.setGlobalState(P.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Mt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(pe),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),Ae&&Xe.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),we===!0&&qe.setGlobalState(P.clippingPlanes,r),xt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(pe,me),p!==void 0&&(r.viewport=p),P.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Ct(e,t,n){t.isScene!==!0&&(t=ke);let r=z.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=He.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Tt(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Gs.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ke),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:yt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=k.state.lights;if(we===!0&&(Te===!0||e!==le)){let t=e===le&&r.id===ce;qe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Ct(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(R.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ce&&(ce=r.id,C=!0),v.needsLights){let e=Et(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(L,`projectionMatrix`,e.projectionMatrix),T.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(L,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&T.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Ie),y.state.directionalShadowMap.length>0&&T.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&T.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&T.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){T.setOptional(L,i,`bindMatrix`),T.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(L,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(T.setOptional(L,i,`batchingTexture`),T.setValue(L,`batchingTexture`,i._matricesTexture,Ie),T.setOptional(L,i,`batchingIdTexture`),T.setValue(L,`batchingIdTexture`,i._indirectTexture,Ie),T.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(L,`batchingColorTexture`,i._colorsTexture,Ie));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Qe.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=fl()),C){if(T.setValue(L,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Ot(E,w),a&&r.fog===!0&&Ue.refreshFogUniforms(E,a),Ue.refreshMaterialUniforms(E,r,_e,ge,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Gs.upload(L,wt(v),E,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Gs.upload(L,wt(v),E,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(L,`center`,i.center),T.setValue(L,`modelViewMatrix`,i.modelViewMatrix),T.setValue(L,`normalMatrix`,i.normalMatrix),T.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,x),it.bind(n,x)}}return x}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function jt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await et(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,o,s,f,p,o,s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,o,s,f,p,o,s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};function ml(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}var hl=11025,gl=hl/128,_l=()=>new Promise(e=>setTimeout(e,0));async function vl(e,t){let n=e instanceof ArrayBuffer?e:await e.arrayBuffer(),r=t??new OfflineAudioContext(1,1,44100);try{return await r.decodeAudioData(n.slice(0))}catch{throw Error(`Could not decode this audio file. Please use MP3, M4A, WAV, OGG or FLAC.`)}}async function yl(e){let t=Math.ceil(e.duration*hl),n=new OfflineAudioContext(1,t,hl),r=n.createBufferSource();return r.buffer=e,r.connect(n.destination),r.start(),(await n.startRendering()).getChannelData(0).slice()}function bl(e,t){let n=e.length;for(let r=1,i=0;r<n;r++){let a=n>>1;for(;i&a;a>>=1)i^=a;if(i^=a,r<i){let n=e[r];e[r]=e[i],e[i]=n,n=t[r],t[r]=t[i],t[i]=n}}for(let r=2;r<=n;r<<=1){let i=-2*Math.PI/r,a=Math.cos(i),o=Math.sin(i);for(let i=0;i<n;i+=r){let n=1,s=0;for(let c=0;c<r/2;c++){let l=i+c,u=l+r/2,d=e[u]*n-t[u]*s,f=e[u]*s+t[u]*n;e[u]=e[l]-d,t[u]=t[l]-f,e[l]+=d,t[l]+=f;let p=n*a-s*o;s=n*o+s*a,n=p}}}}function xl(e,t){let n=new Float32Array(e.length),r=0,i=0;for(let n=0;n<Math.min(e.length,t);n++)r+=e[n],i++;for(let a=0;a<e.length;a++){let o=a+t,s=a-t-1;o<e.length&&(r+=e[o],i++),s>=0&&(r-=e[s],i--),n[a]=r/Math.max(1,i)}return n}var Sl=(e,t)=>{let n=Array.from(e).sort((e,t)=>e-t);return n[Math.min(n.length-1,Math.floor(t*n.length))]??0},Cl=-.003;async function wl(e,t){t?.(.05,`Resampling`);let n=await yl(e),r=Math.max(1,Math.floor((n.length-512)/128)+1),i=new Float32Array(512);for(let e=0;e<512;e++)i[e]=.5-.5*Math.cos(2*Math.PI*e/511);let a=new Float32Array(r),o=new Float32Array(r),s=new Float32Array(r),c=new Float32Array(r),l=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(512),f=new Float32Array(512),p=new Int8Array(256).fill(-1);for(let e=1;e<256;e++){let t=e*hl/512;t>=70&&t<2400&&(p[e]=Math.min(11,Math.floor(Math.log2(t/70)/Math.log2(2400/70)*12)))}let m=new Float32Array(r*12),h=new Float32Array(256),g=new Float32Array(256),_=Math.round(200/(hl/512)),v=Math.round(2200/(hl/512)),y=Math.round(250/(hl/512)),b=Math.round(2e3/(hl/512));t?.(.15,`Spectral analysis`);for(let e=0;e<r;e++){let x=e*128,S=0;for(let e=0;e<512;e++){let t=n[x+e]||0;d[e]=t*i[e],f[e]=0,S+=t*t}u[e]=Math.sqrt(S/512),bl(d,f);let C=0,w=0,T=0,E=0,D=0;for(let t=1;t<256;t++){let n=Math.log1p(100*Math.hypot(d[t],f[t]));g[t]=n;let r=n-h[t];p[t]>=0&&(m[e*12+p[t]]+=n),t<=y?E+=n:t>=b&&(D+=n),r>0&&(t<=_?C+=r:t<=v?w+=r:T+=r)}s[e]=C,c[e]=w/3,l[e]=T/4,a[e]=E/y,o[e]=D/(256-b);let O=h;h=g,g=O,e&4095||(t?.(.15+.45*e/r,`Spectral analysis`),await _l())}let x=new Float32Array(r);for(let e=0;e<r;e++)x[e]=s[e]*1.1+c[e]+l[e]*.7;let S=xl(x,Math.round(gl*.25)),C=new Float32Array(r),w=0;for(let e=0;e<r;e++)C[e]=Math.max(0,x[e]-S[e]),w+=C[e];w/=r;let T=0;for(let e=0;e<r;e++)T+=(C[e]-w)**2;T=Math.sqrt(T/r)||1;for(let e=0;e<r;e++)C[e]/=T;for(let e of[s,c,l]){let t=xl(e,Math.round(gl*.25)),n=0;for(let i=0;i<r;i++)e[i]=Math.max(0,e[i]-t[i]),n+=e[i]*e[i];n=Math.sqrt(n/r)||1;for(let t=0;t<r;t++)e[t]/=n}t?.(.65,`Estimating tempo`),await _l();let E=Tl(C);t?.(.8,`Tracking beats`),await _l();let D=Dl(C,gl*60/E).map(e=>Math.max(0,(e*128+256)/hl-Cl)),O=Sl(u,.6)||.001,k=e=>{let t=Math.round(e*gl),n=0;for(let e=t-8;e<=t+8;e++)e>=0&&e<r&&(n=Math.max(n,u[e]));return n>O*.18},A=D.filter(t=>t<e.duration-.05),j=A.filter(k),ee=j[0]??0,M=j[j.length-1]??e.duration,N=Ol(A,s,c,l,m,12);return t?.(1,`Done`),{duration:e.duration,bpm:E,beats:A,downbeat:N,fps:gl,onset:C,low:s,mid:c,high:l,rms:u,lowE:a,highE:o,spec:m,nb:12,activeStart:ee,activeEnd:M}}function Tl(e,t=60,n=200){let r=Math.floor(gl*60/n),i=Math.ceil(gl*60/t),a=e.length,o=new Float32Array(i+2);for(let t=r;t<=i+1;t++){let n=0;for(let r=t;r<a;r++)n+=e[r]*e[r-t];o[t]=n/(a-t)}let s=r,c=-1/0;for(let e=r;e<=i;e++){let t=gl*60/e,n=Math.exp(-.5*(Math.log2(t/120)/.8)**2),r=(o[e]+.5*(2*e<=i+1?o[2*e]:0))*n;r>c&&(c=r,s=e)}let l=o[s-1]??o[s],u=o[s],d=o[s+1]??o[s],f=l-2*u+d,p=f===0?0:.5*(l-d)/f,m=gl*60/(s+El(p,-.5,.5));for(;m<85;)m*=2;for(;m>180;)m/=2;return Math.round(m*10)/10}function El(e,t,n){return Math.max(t,Math.min(n,e))}function Dl(e,t,n=120){let r=e.length,i=Math.max(1,t/32),a=Math.ceil(i*3),o=[];for(let e=-a;e<=a;e++)o.push(Math.exp(-.5*(e/i)**2));let s=new Float32Array(r);for(let t=0;t<r;t++){let n=0;for(let i=-a;i<=a;i++){let s=t+i;s>=0&&s<r&&(n+=e[s]*o[i+a])}s[t]=n}let c=new Float32Array(r),l=new Int32Array(r).fill(-1),u=Math.round(t/2),d=Math.round(t*2);for(let e=0;e<r;e++){let r=0,i=-1;for(let a=e-d;a<=e-u;a++){if(a<0)continue;let o=c[a]-n*Math.log((e-a)/t)**2;(i<0||o>r)&&(r=o,i=a)}c[e]=s[e]+(i>=0?Math.max(0,r):0),l[e]=i>=0&&r>0?i:-1}let f=r-1,p=-1/0;for(let e=Math.max(0,r-Math.round(t*1.5));e<r;e++)c[e]>p&&(p=c[e],f=e);let m=[];for(let e=f;e>=0&&(m.push(e),!(l[e]<0));e=l[e]);for(m.reverse();m.length&&m[0]-t>0;)m.unshift(m[0]-t);return m.map(e=>{let t=Math.round(e);if(t<=0||t>=r-1)return e;let n=s[t-1],i=s[t],a=s[t+1],o=n-2*i+a;return o<0?t+El(.5*(n-a)/o,-.5,.5):e})}function Ol(e,t,n,r,i,a){if(e.length<12)return 0;let o=(e,t)=>{let n=Math.round(t*gl),r=0;for(let t=n-3;t<=n+3;t++)t>=0&&t<e.length&&(r=Math.max(r,e[t]));return r},s=e.map(e=>o(t,e)),c=e.map(e=>o(n,e)+.5*o(r,e)),l=i.length/a,u=new Float64Array((l+1)*a);for(let e=0;e<l;e++)for(let t=0;t<a;t++)u[(e+1)*a+t]=u[e*a+t]+i[e*a+t];let d=(e,t)=>{let n=Math.max(0,Math.floor(e*gl)),r=Math.min(l,Math.max(n+1,Math.floor(t*gl))),i=new Float64Array(a);for(let e=0;e<a;e++)i[e]=(u[r*a+e]-u[n*a+e])/(r-n);return i},f=(e,t)=>{let n=0,r=0,i=0;for(let o=0;o<a;o++)n+=e[o]*t[o],r+=e[o]*e[o],i+=t[o]*t[o];return 1-n/Math.sqrt(r*i||1)},p=e.map((t,n)=>n<1||n+1>=e.length?0:f(d(e[n-1]+.03,t-.03),d(t+.03,e[n+1]-.03))),m=(t,n)=>{let r=0,i=0;for(let a=t;a+3<e.length;a+=4)r+=n(a),i++;return r/Math.max(1,i)},h=[0,1,2,3].map(e=>m(e,e=>c[e+1]+c[e+3]-c[e]-c[e+2])),g=[0,1,2,3].map(e=>m(e,e=>p[e])),_=[0,1,2,3].map(e=>m(e,e=>s[e]-s[e+2])),v=Math.max(1e-6,...g.map(Math.abs)),y=Math.max(1e-6,..._.map(Math.abs)),b=Math.max(1e-6,...h.map(Math.abs)),x=[0,1,2,3].map(e=>1*h[e]/b+2*g[e]/v+.15*_[e]/y);return x.indexOf(Math.max(...x))}var kl=(e,t)=>{let n=Array.from(e).sort((e,t)=>e-t);return n[Math.min(n.length-1,Math.max(0,Math.floor(t*n.length)))]??0};function Al(e,t){let n=new Float32Array(e.length),r=0,i=0;for(let n=0;n<Math.min(e.length,t);n++)r+=e[n],i++;for(let a=0;a<e.length;a++){let o=a+t,s=a-t-1;o<e.length&&(r+=e[o],i++),s>=0&&(r-=e[s],i--),n[a]=r/Math.max(1,i)}return n}function jl(e,t,n,r){let i=Math.max(1,Math.ceil(r*n)),a=new Float32Array(i);for(let r=0;r<i;r++){let i=Math.floor(r/n*t),o=Math.max(i+1,Math.floor((r+1)/n*t)),s=0,c=0;for(let t=i;t<o&&t<e.length;t++)s+=e[t],c++;a[r]=c?s/c:r?a[r-1]:0}return a}function Ml(e,t=.05,n=.95){let r=kl(e,t),i=kl(e,n)-r||1;for(let t=0;t<e.length;t++)e[t]=Math.min(1,Math.max(0,(e[t]-r)/i));return e}function Nl(e){let t=new Float32Array(e.rms.length);for(let n=0;n<t.length;n++)t[n]=Math.log10(1e-4+e.rms[n]);let n=Ml(Al(jl(t,e.fps,10,e.duration),6)),r=new Float32Array(e.lowE.length);for(let t=0;t<r.length;t++)r[t]=e.highE[t]/(e.lowE[t]+e.highE[t]+1e-6);let i=Ml(Al(jl(r,e.fps,10,e.duration),10)),a=e.beats.length>1?(e.beats[e.beats.length-1]-e.beats[0])/(e.beats.length-1):.5,o=[];for(let t=e.downbeat;t<e.beats.length;t+=4)o.push(e.beats[t]);(!o.length||o[0]>.5)&&o.unshift(0);let s=(e,t,n)=>{let r=Math.max(0,Math.floor(t*10)),i=Math.min(e.length,Math.max(r+1,Math.ceil(n*10))),a=0;for(let t=r;t<i;t++)a+=e[t];return a/Math.max(1,i-r)},c=e.nb,l=e.spec.length/c,u=(t,n)=>{let r=Math.max(0,Math.floor(t*e.fps)),i=Math.min(l,Math.max(r+1,Math.floor(n*e.fps))),a=new Float64Array(c);for(let t=r;t<i;t++)for(let n=0;n<c;n++)a[n]+=e.spec[t*c+n];let o=0;for(let e=0;e<c;e++)o+=a[e]*a[e];o=Math.sqrt(o)||1;for(let e=0;e<c;e++)a[e]/=o;return a},d=t=>t+1<o.length?o[t+1]:e.duration,f=o.map((e,t)=>({e:s(n,e,d(t)),b:s(i,e,d(t)),p:u(e,d(t))})),p=new Float32Array(o.length);for(let e=1;e<o.length;e++){let t=f.slice(Math.max(0,e-4),e),n=f.slice(e,Math.min(o.length,e+4));if(!t.length||!n.length)continue;let r=(e,t)=>e.reduce((e,n)=>e+n[t],0)/e.length,i=new Float64Array(c),a=new Float64Array(c);for(let e of t)for(let n=0;n<c;n++)i[n]+=e.p[n]/t.length;for(let e of n)for(let t=0;t<c;t++)a[t]+=e.p[t]/n.length;let s=0,l=0,u=0;for(let e=0;e<c;e++)s+=i[e]*a[e],l+=i[e]**2,u+=a[e]**2;let d=1-s/Math.sqrt(l*u||1);p[e]=1.6*Math.abs(r(n,`e`)-r(t,`e`))+.6*Math.abs(r(n,`b`)-r(t,`b`))+8*d}let m=Math.max(4,Math.round(7/Math.max(.25,a*4))),h=kl(p.filter((e,t)=>t>0),.6),g=Array.from(p,(e,t)=>({v:e,i:t})).filter(e=>e.i>0&&e.v>h&&e.v>=(p[e.i-1]??0)&&e.v>=(p[e.i+1]??0)).sort((e,t)=>t.v-e.v),_=[],v=Math.max(3,Math.min(12,Math.round(e.duration/18)));for(let e of g){if(_.length>=v-1)break;e.i<m/2||o.length-e.i<m/2||_.every(t=>Math.abs(t-e.i)>=m)&&_.push(e.i)}_.sort((e,t)=>e-t);let y=[0,..._,o.length];for(let t=0;t<y.length-1;t++){let n=y[t],r=y[t+1];if((r<o.length?o[r]:e.duration)-o[n]<36||r-n<10)continue;let i=-1,a=-1;for(let e=n+Math.max(4,Math.floor((r-n)*.2));e<=r-Math.max(4,Math.floor((r-n)*.2));e++)p[e]>a&&(a=p[e],i=e);i>0&&_.push(i)}_.sort((e,t)=>e-t);let b=[0,..._.map(e=>o[e]),e.duration],x=b.slice(0,-1).map((e,t)=>({start:t===0?0:e,end:b[t+1],energy:s(n,e,b[t+1]),brightness:s(i,e,b[t+1])})),S=x.filter(e=>e.end-e.start>=6).map(e=>e.energy);S.length||S.push(...x.map(e=>e.energy));let C=Math.max(...S),w=Math.min(...S),T=C-w||1,E=x.map((e,t)=>{let n=(e.energy-w)/T,r=x[t-1],i=x[t+1],a;return a=t===0&&x.length>2?n<.5?`calm`:`build`:n>=.8?`peak`:n<=.3?r&&r.energy>e.energy+.1*T&&t>0?`release`:`calm`:i&&i.energy>e.energy?`build`:r&&r.energy>e.energy?`release`:`build`,{index:t,kind:a,start:e.start,end:e.end,energy:e.energy,brightness:e.brightness,contrast:!1}});if(!E.some(e=>e.kind===`peak`)){let e=E.reduce((e,t)=>t.energy>e.energy?t:e);e.kind=`peak`}let D=E.findIndex(e=>e.kind===`peak`),O=E.length-1,k=E.filter(e=>e.index>D&&e.index<O&&e.end-e.start>=6&&e.kind!==`peak`);if(k.length||(k=E.filter(e=>e.index>D&&e.end-e.start>=6&&e.kind!==`peak`)),k.length){let e=k.reduce((e,t)=>t.energy<e.energy?t:e);e.contrast=!0,e.kind===`build`&&(e.kind=`release`)}let A=[],j=kl(e.onset,.975),ee=kl(e.onset,.998)||1,M=-1;for(let t=2;t<e.onset.length-2;t++){let n=e.onset[t];if(n>j&&n>=e.onset[t-1]&&n>=e.onset[t+1]&&n>=e.onset[t-2]&&n>=e.onset[t+2]){let r=t/e.fps;if(r-M<.45)continue;A.push({t:r,s:Math.min(1,n/ee)}),M=r}}return{rate:10,energy:n,brightness:i,sections:E,bars:o,beatPeriod:a,strongOnsets:A}}function Pl(e,t,n){let r=n*t,i=Math.floor(r),a=r-i,o=e[Math.max(0,Math.min(e.length-1,i))];return o+(e[Math.max(0,Math.min(e.length-1,i+1))]-o)*a}function Fl(e,t){let n=e.sections;for(let e=n.length-1;e>=0;e--)if(t>=n[e].start)return n[e];return n[0]}var Il=class{ctx;src=null;filter;gain;sfx;lastR=-1;startCtx=0;offset=0;playing=!1;buffer=null;asIs=!1;onEnded=null;constructor(e){this.ctx=e??new AudioContext({latencyHint:`interactive`}),this.filter=this.ctx.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.Q.value=.7,this.gain=this.ctx.createGain(),this.filter.connect(this.gain).connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.5,this.sfx.connect(this.ctx.destination),this.setRestore(0,!0)}setRestore(e,t=!1){e=Math.max(0,Math.min(1,e));let n=320*(18e3/320)**e,r=.4+.6*e,i=this.ctx.currentTime;t?(this.filter.frequency.value=n,this.gain.gain.value=r,this.lastR=e):Math.abs(e-this.lastR)<.002||(this.lastR=e,this.filter.frequency.setTargetAtTime(n,i,.25),this.gain.gain.setTargetAtTime(r,i,.25))}async play(e,t=0){this.stop(),this.buffer=e,this.ctx.state!==`running`&&await this.ctx.resume();let n=this.ctx.createBufferSource();n.buffer=e,n.connect(this.asIs?this.ctx.destination:this.filter),n.onended=()=>{this.src===n&&this.playing&&(this.playing=!1,this.onEnded?.())},this.offset=t,this.startCtx=this.ctx.currentTime+.06,this.smoothAt=-1,n.start(this.startCtx,t),this.src=n,this.playing=!0}stop(){if(this.src){this.playing=!1;try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}}pause(){return this.ctx.suspend()}resume(){return this.ctx.resume()}get paused(){return this.ctx.state===`suspended`}get time(){if(!this.src)return 0;let e=this.ctx.outputLatency??0,t=this.offset+Math.max(0,this.ctx.currentTime-this.startCtx-Math.min(e,.2)),n=performance.now();if(this.ctx.state!==`running`||this.ctx.currentTime<this.startCtx||this.smoothAt<0)return this.smoothT=t,this.smoothAt=n,t;if(n===this.smoothAt)return this.smoothT;let r=this.smoothT+Math.min(.1,(n-this.smoothAt)/1e3),i=t-r;return this.smoothAt=n,this.smoothT=Math.abs(i)>.08?t:r+i*.12,this.smoothT}smoothT=0;smoothAt=-1},Ll=class{player;an;st;time=0;beatIndex=-1;beatPhase=0;bar=0;energy=0;brightness=0;section;onsetCursor=0;listeners={beat:[],onset:[],section:[]};constructor(e,t,n){this.player=e,this.an=t,this.st=n,this.section=n.sections[0]}on(e,t){return this.listeners[e].push(t),this}beatAt(e){let t=this.an.beats,n=0,r=t.length-1,i=-1;for(;n<=r;){let a=n+r>>1;t[a]<=e?(i=a,n=a+1):r=a-1}return i}beatError(e){let t=this.beatAt(e),n=this.an.beats,r=t>=0?e-n[t]:1/0,i=t+1<n.length?n[t+1]-e:1/0;return r<=i?r:-i}get period(){return this.st.beatPeriod}update(){let e=this.player.time,t=this.an.beats;e<this.time-.5&&(this.onsetCursor=0,this.beatIndex=this.beatAt(e)),this.time=e;let n=this.beatAt(e);for(;this.beatIndex<n;){this.beatIndex++;let e=((this.beatIndex-this.an.downbeat)%4+4)%4==0;for(let n of this.listeners.beat)n(this.beatIndex,e,t[this.beatIndex])}let r=this.period;this.beatPhase=n>=0&&n+1<t.length?(e-t[n])/(t[n+1]-t[n]):(e-(t[0]??0))/r%1,this.bar=Math.floor((n-this.an.downbeat)/4),this.energy=Pl(this.st.energy,this.st.rate,e),this.brightness=Pl(this.st.brightness,this.st.rate,e);let i=this.st.strongOnsets;for(;this.onsetCursor<i.length&&i[this.onsetCursor].t<=e;){let e=i[this.onsetCursor++];for(let t of this.listeners.onset)t(e.t,e.s)}let a=Fl(this.st,e);if(a!==this.section){let e=this.section;this.section=a;for(let t of this.listeners.section)t(a,e)}}},Rl=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],zl=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17],Bl=(e,t)=>{let n=0,r=0;for(let i=0;i<12;i++)n+=e[i],r+=t[i];n/=12,r/=12;let i=0,a=0,o=0;for(let s=0;s<12;s++){let c=e[s]-n,l=t[s]-r;i+=c*l,a+=c*c,o+=l*l}return i/Math.sqrt(a*o||1)},Vl=(e,t)=>e.map((n,r)=>e[(r-t+12)%12]),Hl=(e,t)=>(t?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]).map(t=>(t+e)%12);function Ul(e,t){let n={tonic:0,minor:!1,r:-9};for(let r=0;r<12;r++)for(let i of[!1,!0]){let a=Bl(e,Vl(i?zl:Rl,r));t&&t.tonic===r&&t.minor===i&&(a+=.08),t&&t.tonic===r&&t.minor!==i&&(a+=.03),a>n.r&&(n={tonic:r,minor:i,r:a})}return n}async function Wl(e,t,n){let r=Math.ceil(e.duration*hl),i=new OfflineAudioContext(1,r,hl),a=i.createBufferSource();a.buffer=e,a.connect(i.destination),a.start();let o=(await i.startRendering()).getChannelData(0),s=4096,c=1024,l=Math.max(1,Math.floor((o.length-s)/c)+1),u=new Float32Array(s);for(let e=0;e<s;e++)u[e]=.5-.5*Math.cos(2*Math.PI*e/4095);let d=new Int8Array(s/2).fill(-1),f=new Float32Array(s/2);for(let e=1;e<s/2;e++){let t=e*hl/s;if(t<110||t>1760)continue;let n=69+12*Math.log2(t/440);d[e]=(Math.round(n)%12+12)%12,f[e]=1-Math.min(1,Math.abs(n-Math.round(n))*1.6)}let p=new Float32Array(l*12),m=new Float32Array(s),h=new Float32Array(s);for(let e=0;e<l;e++){let t=e*c;for(let e=0;e<s;e++)m[e]=(o[t+e]||0)*u[e],h[e]=0;bl(m,h);for(let t=1;t<s/2;t++){let n=d[t];n<0||(p[e*12+n]+=Math.log1p(40*Math.hypot(m[t],h[t]))*f[t])}e&511||await new Promise(e=>setTimeout(e,0))}let g=hl/c,_=(e,t)=>{let n=new Float64Array(12),r=Math.max(0,Math.floor(e*g)),i=Math.min(l,Math.max(r+1,Math.ceil(t*g)));for(let e=r;e<i;e++)for(let t=0;t<12;t++)n[t]+=p[e*12+t];return n},v=Ul(_(0,e.duration)),y=[],b=[];for(let e of n.sections){let t=e.end-e.start>6?Ul(_(e.start,e.end),v):v;y.push(Hl(t.tonic,t.minor)),b.push(e.start)}let x=[],S=t.beats,C=-1,w=(t.downbeat%2+2)%2;for(let t=w;t<S.length;t+=2){let n=S[t],r=_(n,S[t+2]??e.duration),i=0;for(let e=0;e<12;e++)i=Math.max(i,r[e]);if(i<=0)continue;let a=1/0;for(let e=0;e<12;e++)a=Math.min(a,r[e]);for(let e=0;e<12;e++)r[e]=(r[e]-a)/(i-a||1);let o=0;for(let e=0;e<b.length;e++)n>=b[e]&&(o=e);let s=y[o]??Hl(v.tonic,v.minor),c={root:v.tonic,minor:v.minor,r:-9};for(let e=0;e<12;e++)for(let t of[!1,!0]){let n=[e,(e+(t?3:4))%12,(e+7)%12],i=0,a=0;for(let e=0;e<12;e++){let t=e===n[0]?1:e===n[1]?.85:e===n[2]?.8:-.25;i+=t*r[e],a+=r[e]*r[e]}let o=i/Math.sqrt(a||1);n.every(e=>s.includes(e))&&(o+=.25),e*2+ +!!t===C&&(o+=.12),o>c.r&&(c={root:e,minor:t,r:o})}C=c.root*2+ +!!c.minor,x.push({t:n,root:c.root,minor:c.minor,tones:[c.root,(c.root+(c.minor?3:4))%12,(c.root+7)%12]})}return{tonic:v.tonic,minor:v.minor,scales:y,chords:x,sectionStarts:b}}var Gl={tonic:0,minor:!1,scales:[Hl(0,!1)],chords:[{t:0,root:0,minor:!1,tones:[0,4,7]}],sectionStarts:[0]};function Kl(e,t){let n=e.chords,r=0,i=n.length-1;if(!n.length)return Gl.chords[0];if(t<n[0].t)return n[0];for(;r<i;){let e=r+i+1>>1;n[e].t<=t?r=e:i=e-1}return n[r]}function ql(e,t){let n=0;for(let r=0;r<e.sectionStarts.length;r++)t>=e.sectionStarts[r]&&(n=r);return e.scales[n]??e.scales[0]}var Jl=e=>440*2**((e-69)/12);function Yl(e,t,n=!1){let r=t,i=1/0;for(let a=t-12;a<=t+12;a++){let o=(a%12+12)%12;if(!e.tones.includes(o)||n&&a<=t)continue;let s=Math.abs(a-t);s<i&&(i=s,r=a)}return r}function Xl(e,t,n){let r=t,i=0;if(!e.includes((r%12+12)%12))for(;!e.includes((r%12+12)%12);)r++;for(;i<n;)r++,e.includes((r%12+12)%12)&&i++;return r}var Zl=[{steps:2,oct:0,timbre:`reed`},{steps:4,oct:-1,timbre:`hum`},{steps:0,oct:-1,root:!0,timbre:`bass`},{steps:5,oct:0,timbre:`flute`},{steps:7,oct:0,timbre:`glass`},{steps:4,oct:0,timbre:`bell`},{steps:9,oct:0,timbre:`whistle`}];function Ql(e,t,n,r){let i=Zl[r]??Zl[0],a;if(i.root){let r=Kl(e,t);for(a=n-1;(a%12+12)%12!==r.root;)a--;a-=12*Math.max(0,-i.oct-1)}else a=Xl(ql(e,t),n,i.steps)+12*i.oct;for(;a>88;)a-=12;for(;a<43;)a+=12;return{midi:a,timbre:i.timbre}}function $l(e,t){let n=60/t.bpm,r=[];for(let i=t.first;i<e.duration-.05;i+=n)r.push(Math.round(i*1e4)/1e4);e.beats=r,e.bpm=t.bpm,e.downbeat=t.downbeat}function eu(e,t,n){if(!n.sections?.length)return;let r=(t,n,r)=>{let i=0,a=0;for(let o=n;o<r;o+=.1)i+=Pl(t,e.rate,o),a++;return a?i/a:0};e.sections=n.sections.map((i,a)=>({index:a,kind:i.kind,start:a===0?0:i.start,end:a===n.sections.length-1?t.duration:i.end,energy:r(e.energy,i.start,i.end),brightness:r(e.brightness,i.start,i.end),contrast:!!i.contrast}))}var tu=2.3,nu=.93;function ru(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var iu=e=>5*Math.sin(e/47)+2.2*Math.sin(e/19+1.3),au=e=>1.5*Math.sin(e/61);function ou(e,t){let n=(t-e.sc)/e.r;return Math.abs(n)>.93?null:e.cy+e.ry*Math.sqrt(1-n*n)}function su(e,t,n={}){let r=n.friendSlots??[0,1,2,3,4,5,6,7],i=ru(Math.round(e.bpm*1e3+e.duration*10)),a=ru(Math.round(e.bpm*31+e.duration*7)+99),o=new Map,s=-99,c=t.beatPeriod,l=c>=.42?1:2,u=c*l,d=8*tu/(u*u),f=4*tu/u,p=Math.ceil((e.duration+4)*60)+1,m=new Float32Array(p),h=n=>8*(.82+.4*Pl(t.energy,t.rate,Math.min(n,e.duration)));for(let e=1;e<p;e++)m[e]=m[e-1]+h(e/60)/60;let g=e=>{let t=Math.max(0,e)*60,n=Math.floor(t);return n>=p-1?m[p-1]+(t-p+1)/60*8:m[n]+(m[n+1]-m[n])*(t-n)},_=e.beats,v=e=>e<_.length?_[e]:_[_.length-1]+(e-_.length+1)*c,y=Math.min(e.duration,e.activeEnd+1.5),b=[],x=0,S=_.findIndex(e=>e>=2.4);S<0&&(S=0);let C=g(0)-6,w=`normal`,T=i(),E=t.sections[t.sections.length-1],D=n.finalAt??Math.max(y*.7,Math.min(y-12,E&&(E.kind===`release`||E.kind===`calm`)&&y-E.start<40?E.start:y-14));for(;v(S)<y;){let r=v(S),c=Fl(t,r),[d,f]={calm:[4,7],build:[3,5],peak:[2,4],release:[4,7]}[c.kind],p=d+Math.floor(i()*(f-d+1));p=Math.max(p,l*2);let m=S+p;b.length===0&&(m=Math.max(m,S+4));let h=v(m);b.length>3&&r>=D&&(h=e.duration+3);let E=C,O=g(h+.18*u),k=(E+O)/2,A=(O-E)/2/nu,j=Math.min(A*.55,1.4+A*.14),ee=x+au(k);T=(T+.07+i()*.08)%1;let M=h>=y-.5;!M&&b.length>3&&r>=D&&(m=_.length+4,M=!0);let N=`normal`;if(M?N=`end`:c.kind===`peak`&&w===`normal`&&i()<.35?N=`chain`:(c.kind===`build`||c.kind===`peak`)&&w===`normal`&&i()<.3?N=`glide`:n.sungFrom!==void 0&&r>=n.sungFrom&&(n.sungUntil===void 0||h<n.sungUntil)&&c.kind!==`peak`&&!c.contrast&&w===`normal`&&b.length>2&&r-s>(n.sungGap??14)&&h<D-8&&!t.sections.some(e=>e.contrast&&h+6*u>e.start-1&&h<e.end+1)&&a()<(n.sungChance??.3)&&(N=`sung`,s=r,o.set(b.length,3+ +(a()<.35))),b.push({i:b.length,s0:E,s1:O,sc:k,r:A,ry:j,cy:ee-j,top:ee,hue:T,lit:0,section:c.index,kind:c.kind,gapAfter:N,seed:Math.floor(i()*1e9),friend:-1}),M)break;w=N;let te=o.get(b.length-1)??0,P=N===`normal`?1:N===`glide`?2:N===`sung`?te+1:3,ne=N===`normal`?.55:N===`glide`?1.25:N===`sung`?te+.55:1.95;C=g(h+ne*u),S=m+P*l;let F=N===`normal`||N===`sung`?i()*1.5-.9:-(.3+i()*.6);x=Math.max(-2.5,Math.min(2.5,x+F))}let O=b[b.length-1];O&&(O.gapAfter=`end`,O.ry=Math.min(O.r*.45,3+O.r*.12),O.cy=O.top-O.ry);let k=O,A=[];for(let[e,t]of o){let n=b[e],r=b[e+1];if(!n||!r||n.gapAfter!==`sung`)continue;let i=-1;for(let e=_.length-1;e>=0;e--){let t=g(_[e]);if(t<=n.s1-.05&&t>=n.s0){i=e;break}}if(i<0)continue;let a=v(i),o=ou(n,g(a))??n.top,s=v(i+(t+1)*l),c=ou(r,g(s))??r.top;if(ou(r,g(s))===null)continue;let u=[];for(let e=1;e<=t;e++){let n=v(i+e*l),r=e/(t+1);u.push({t:n,s:g(n),y:o+(c-o)*r+.55*Math.sin(r*Math.PI),state:`empty`,at:-9,ps:0,py:0,midi:0,gone:!1})}A.push({planet:e,t0:a,t1:s,s0:n.s1,s1:r.s0,slots:u,first:!A.length})}A.sort((e,t)=>e.t0-t.t0),A.forEach((e,t)=>e.first=t===0);let j=e=>b.find(t=>e>=t.s0&&e<=t.s1),ee=e=>{let t=0,n=_.length-1;for(;n-t>1;){let r=t+n>>1;_[r]<=e?t=r:n=r}return Math.abs(_[n]-e)<Math.abs(_[t]-e)?n:t},M=[],N=e=>{let t=ee(e),n=v(t),r=[n,(n+v(t+1))/2,t>0?(v(t-1)+n)/2:n];return r.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,r[0])},te=new Set;for(let e of t.strongOnsets){let t={t:N(e.t),s:e.s},n=Math.round(t.t*1e3);if(te.has(n)||(te.add(n),t.t<2.5||t.t>y-.5))continue;let r=g(t.t),i=j(r),a,o;if(i){let e=ee(t.t),n=(t.t-v(e))/c,s=Math.abs(n)<.2||Math.abs(n)>.8;a=(ou(i,r)??i.top)+(s?.45:1.05)+t.s*.15,o=i.i}else{let e=[...b].reverse().find(e=>e.s1<r);if(!e)continue;let t=b[e.i+1],n=t?Math.max(0,Math.min(1,(r-e.s1)/Math.max(.1,t.s0-e.s1))):.5;a=e.top+((t?.top??e.top)-e.top)*n+1.5,o=e.i}M.push({s:r,y:a,t:t.t,strength:t.s,taken:!1,planet:o})}M.sort((e,t)=>e.s-t.s);let P=r.length,ne=t.sections.filter(e=>e.kind===`peak`),F=ne[ne.length-1],re=Math.min(14,y*.08),ie=Math.min(D-6,Math.max(re+20,(F&&F.start>y*.4?F.start:y*.75)-2)),ae=t=>{let n=0,r=e.duration;for(let e=0;e<30;e++){let e=(n+r)/2;g(e)<t.sc?n=e:r=e}return n},oe=[],se=new Set;for(let e=0;e<P;e++){let t=P===1?(re+ie)/2:re+(ie-re)*(P<=2?.2+.6*e/(P-1):e/(P-1)),n=null,r=1/0;for(let e of b){if(e.i<2||e===O||se.has(e.i)||se.has(e.i-1)||se.has(e.i+1)||e.gapAfter===`end`)continue;let i=Math.abs(ae(e)-t)-(e.s1-e.s0)*.15;i<r&&(r=i,n=e)}if(!n)break;se.add(n.i),n.friend=oe.length,oe.push({index:oe.length,planet:n.i,s:n.sc,y:n.top+1.4,born:!1,missed:!1})}oe.sort((e,t)=>e.s-t.s).forEach((e,t)=>{e.index=r[t],b[e.planet].friend=r[t]});let I=Array.from({length:8},(e,t)=>oe.find(e=>e.index===t)??{index:t,planet:-1,s:-1e9,y:0,born:!1,missed:!1});oe.length=0,oe.push(...I);let ce=[],le=6;for(let e of b){if(e.i<2||e.friend>=0||e===O)continue;let t=ae(e);if(t>=le&&e.s1-e.s0>7){let n=e.sc-(e.s1-e.s0)*.22;ce.push({s:n,y:ou(e,n)??e.top,planet:e.i,awake:!1}),le=t+9+i()*6}}return{planets:b,finalPlanet:k,finalStart:D,notes:M,friends:oe,bells:ce,sung:A,airtime:u,beatsPerJump:l,gravity:d,jumpV:f,sAt:g,speedAt:h,duration:e.duration,endTime:y}}var cu={top:1380879,bottom:2761758,glow:3813671,glowAt:[.62,.58],planets:[3814188],accent:12165500},lu={calm:{top:1712936,bottom:3813671,glow:9071164,glowAt:[.22,.78],planets:[13215610,8232088,11894890],accent:15916982},build:{top:1845804,bottom:4208939,glow:10122816,glowAt:[.3,.8],planets:[13675106,8823700,11037274],accent:16114360},peak:{top:2759966,bottom:5190696,glow:11034686,glowAt:[.5,.75],planets:[12749404,10181200,14271642],accent:16769720},release:{top:2236972,bottom:5915696,glow:12094032,glowAt:[.5,.3],planets:[9414304,13081194,14733224],accent:16772300},night:{top:660520,bottom:1781586,glow:3823236,glowAt:[.72,.82],planets:[3031656,4151428,6780060],accent:15002872}},uu=3090724,du={noise:{top:723989,bottom:1645094,glow:2763324,glowAt:[.6,.6],planets:[3420734],accent:11972804},pal:{calm:{top:1185840,bottom:2762820,glow:6974108,glowAt:[.3,.8],planets:[12103880,10135744,13150368],accent:15657206},build:{top:1449532,bottom:3682382,glow:9074850,glowAt:[.36,.8],planets:[12890320,9348292,13674640],accent:15918832},peak:{top:3943500,bottom:9723994,glow:15905396,glowAt:[.5,.72],planets:[1578e4,14196896,16048312],accent:16773328},release:{top:6057116,bottom:15780002,glow:16769716,glowAt:[.5,.36],planets:[16047296,13160672,15777968],accent:16774884},night:{top:660520,bottom:1781586,glow:3823236,glowAt:[.72,.82],planets:[3031656,4151428,6780060],accent:15002872}}},fu={noise:{...cu},pal:JSON.parse(JSON.stringify(lu))},pu={noise:{top:921879,bottom:1908519,glow:2829624,glowAt:[.62,.58],planets:[3421758],accent:11120320},pal:{calm:{top:1252138,bottom:2828860,glow:7109276,glowAt:[.25,.8],planets:[11121848,12098142,8294312],accent:15265525},build:{top:1384240,bottom:3354700,glow:9206866,glowAt:[.32,.8],planets:[12887388,9085106,10125470],accent:15788760},peak:{top:2038322,bottom:4207698,glow:13213778,glowAt:[.5,.74],planets:[14202978,10784954,14734514],accent:16773314},release:{top:1646126,bottom:3816018,glow:10660546,glowAt:[.5,.32],planets:[10136250,12755570,14209218],accent:16052456},night:{top:461592,bottom:1317944,glow:3030636,glowAt:[.72,.82],planets:[2898530,4740478,7107225],accent:14542582}}},mu=`light`;function hu(e){return .06+.6*(1-e)**1.6}var gu={light:{cap:9215586,rim:16769200},clocks:{cap:8035988,rim:13621503},last:{cap:11582600,rim:16766652}};function _u(e){mu=e;let t=e===`clocks`?pu:e===`last`?du:fu;Object.assign(cu,JSON.parse(JSON.stringify(t.noise)));for(let e of Object.keys(lu))lu[e]=JSON.parse(JSON.stringify(t.pal[e]))}var vu=new G,yu=new G;function bu(e,t,n,r=new G){return vu.setHex(e),yu.setHex(t),r.copy(vu).lerp(yu,n)}function xu(e,t,n=new G){return vu.setHex(e),yu.setHex(uu).lerp(vu,.16),vu.multiplyScalar(.85),n.copy(yu).lerp(vu,Math.max(0,Math.min(1,t)))}var Su={major:{land:[784,1175],notes:[784,880,988,1175,1319,1568],echoOn:1319,echoOff:988,bell:[196,294],low:165,hi:1568,friendSemis:[0,2,4,7,9,12,14,16]},fminor:{land:[830.61,1244.51],notes:[698.46,830.61,932.33,1046.5,1244.51,1396.91],echoOn:1396.91,echoOff:1046.5,bell:[174.61,261.63],low:174.61,hi:1396.91,friendSemis:[0,3,5,8,10,12,15,17]}},Cu=`major`,wu=[],Tu=()=>Su[Cu];function Eu(e){wu.push(e),e(Cu)}function Du(e){if(e!==Cu){Cu=e;for(let t of wu)t(e)}}var J=(e,t)=>({zh:e,en:t}),Ou={game:J(`回声`,`Echo`),dot:J(`点点`,`Dot`),glim:J(`闪闪`,`Glim`),hush:J(`寂`,`Hush`),friends:[J(`余烬`,`Ember`),J(`青苔`,`Moss`),J(`潮汐`,`Tide`),J(`花瓣`,`Petal`),J(`霜华`,`Frost`),J(`琥珀`,`Amber`),J(`暮色`,`Dusk`),J(`寂`,`Hush`)]},ku=Ou.dot,Au=Ou.glim,ju=Ou.hush,Y={prologue:[{at:3.9,to:8,text:J(`很久很久以前，有一只古老的音乐盒，名叫寂。它唱的摇篮曲，就是整个宇宙。`,`Long, long ago, there was an old music box named Hush. The lullaby it played was the whole universe.`)},{at:8.6,to:12.8,text:J(`每天夜里，都有一个人来为它上发条。直到有一天，那个人再也没有回来。`,`Every night, someone came to wind it. Until one day, they never came back.`)},{at:13.4,to:16.4,text:J(`发条松了，歌越来越慢……`,`The spring ran down. The song grew slower…`)},{at:16.9,to:20.4,text:J(`寂害怕歌声停下，就合上了盖子。一切都暗了，静了。`,`Afraid of the song ending, Hush closed its lid. Everything went dark and still.`)},{at:21,to:24.8,text:J(`可就在盖子合上的那一刻，最后一个音符从缝里滑了出来。`,`But the instant it shut, the last note slipped out through the crack.`)},{at:25.4,to:28.8,text:J(`它落进黑暗里，没有熄灭。那就是${ku.zh}。`,`It fell into the dark, and did not go out. That was ${ku.en}.`)},{at:29.4,to:33.6,text:J(`${ku.zh}醒了过来。远处，有一段微弱的旋律。`,`${ku.en} woke. Far away, a faint melody.`)},{at:34.2,to:38.4,text:J(`每一次心跳，光就流淌开去。${ku.zh}向前迈出了第一步。`,`With every heartbeat, the light spread. ${ku.en} took its first step.`)}],prologueSeconds:40,prologueTitle:J(`序章 · 最后一个音符`,`Prologue · The Last Note`),skip:J(`跳过`,`Skip`),skipHint:J(`按 Esc 或长按跳过`,`Press Esc or hold to skip`),pressToBegin:J(`按任意键开始`,`Press any key to begin`),prologueEntry:J(`序章`,`Prologue`),songs:J(`选歌`,`Songs`),firstFriend:[J(`黑暗里，有个小小的回声应了${ku.zh}一声。第一个朋友，从光里醒了过来。`,`In the dark, a small echo answered ${ku.en}. The first friend woke from the light.`)],secondFriend:[J(`两个音符，就能唱出一小段和声。`,`Two notes are enough for a little harmony.`)],thirdFriend:[J(`三个音符，就是一个和弦。`,`Three notes make a chord.`)],friendsSing:[J(`朋友们的音符合在一起，成了一段旋律。宇宙正在学着重新唱歌。`,`Together, the friends' notes made a melody. The universe was learning to sing again.`)],night:[],ending:[J(`最后一颗星球也亮了。${ku.zh}和朋友们停下来，静静地听。`,`The last planet lights up. ${ku.en} and its friends stop and listen.`),J(`远处有什么在「滴答、滴答」——却怎么也走不到下一秒。`,`Far away, something goes tick… tick… but never reaches the next second.`)],chapter2:[J(`老朋友${ju.zh}不再唱歌了。“每首歌都会结束，每道光都会熄灭。如果一切终将回到噪声，那这一切还有什么意义？”`,`An old friend, ${ju.en}, stopped singing. 'Every song ends. Every light goes out. If it all returns to noise, what does any of it mean?'`),J(`${ju.zh}让朋友们一个接一个沉默，变成了石头。没有了歌，行星碎成了九座漂浮的岛。`,`One by one, ${ju.en} silenced the others — turning them to stone. Without the song, the planets shattered into nine floating islands.`),J(`${ku.zh}散落的光漂流了几百年，终于聚成一颗小小的火花：${Au.zh}。${Au.zh}只会一个音。`,`${ku.en}'s scattered light drifted for centuries, until it gathered into one tiny spark: ${Au.en}. ${Au.en} knew only one note.`),J(`循着${ku.zh}在梦里哼的旋律，${Au.zh}走遍群岛，用歌声唤醒石头朋友。每唤醒一个，${Au.zh}就学会一个新的音。`,`Following the melody ${ku.en} hummed in its dreams, ${Au.en} travelled the islands, singing the stone friends awake. With each friend, ${Au.en} learned a new note.`),J(`在最后一座岛上，${ju.zh}在等着。${Au.zh}没有战斗，而是把整首歌唱给${ju.zh}听：“歌会结束，但我们一起唱过的那一刻是真的。”`,`On the last island, ${ju.en} was waiting. ${Au.en} didn't fight. It sang the whole song for ${ju.en}: 'Songs end. But the moment we sang was real.'`),J(`第一次，${ju.zh}跟着唱了起来。`,`And for the first time, ${ju.en} sang along.`)],toBeContinued:J(`未完待续——第二章：${Au.zh}`,`To be continued — Chapter 2: ${Au.en}`),friendBorn:[J(`新的音符！`,`A new note!`),J(`你好呀，朋友。`,`Hello, friend.`),J(`从你的光里诞生。`,`Born from your light.`),J(`又一个声音加入了歌。`,`Another voice joins the song.`)],bellWake:[J(`石钟想起来了。`,`A stone bell remembers.`),J(`石头又开始哼唱。`,`The stone hums again.`)],songRestored:[J(`歌又完整了。`,`The song is whole again.`)],fellAndReturned:[J(`歌声把你托了回来。`,`The song carries you back.`)],tagline:J(`${ku.zh}，最后一个音符，教会宇宙重新唱歌。`,`${ku.en}, the last note, teaches the universe to sing again.`),chooseSong:J(`选一首歌`,`Choose a song`),ownSong:J(`你自己的歌…`,`Your own song…`),ownSongHint:J(`MP3 / M4A / WAV / OGG——在你的设备上分析`,`MP3 / M4A / WAV / OGG — analysed on your device`),builtin:J(`内置`,`built-in`),begin:J(`开始`,`Begin`),help:{keys:J(`空格 / 点击 / 轻触 跳跃 · 按住 滑翔/长音 · 空中再按 二段跳 · Shift / X / 右键 冲刺 · Esc 暂停`,`Space / click / tap: jump · Hold: glide or ride · Press again in mid-air: double jump · Shift / X / right-click: dash · Esc: pause`),beat:J(`踩着节拍落地，让歌声和颜色回来。`,`Land on the beat to bring back the song, and its colour.`),friend:J(`在虚线轮廓的行星上踩拍落地，就能唤醒一个朋友。`,`Land on the beat on a planet with a dashed outline to wake a friend.`)},listening:J(`正在聆听这首歌…`,`Listening to the song…`),theSong:J(`歌声`,`the song`),theLastSong:J(`最后的歌`,`The Last Song`),streak:J(`连击`,`streak`),lit:J(`点亮`,`lit`),paused:J(`暂停`,`Paused`),resume:J(`继续`,`Resume`),restart:J(`重来`,`Restart`),title:J(`标题`,`Title`),language:J(`字幕`,`Subtitles`),langBoth:`中英`,langZh:`中文`,langEn:`English`,tut:{jump:J(`踩着节拍按下跳跃 · 下落时按住可以滑翔`,`Press on the beat to jump · Hold while falling to glide`),hold:J(`墨色长音来了：踩拍按住，顺着它滑行，别松手！`,`An ink ribbon! Press on the beat and HOLD to ride it — don't let go!`),double:J(`重拍！跳起后在空中再按一次，二段跳够到高处的音符`,`A big accent! Press again in mid-air to double jump up to the high note`),dash:J(`鼓点标记：Shift / X / 右键 冲刺穿过它（也可以快速连按两下）`,`A drum mark! Dash through it with Shift / X / right-click (or a quick double-tap)`),sung:J(`虚线处没有路：在拍上按下，唱出脚下的台阶`,`No ground over the dotted gap: press on the beat to sing a step into place`),noise:J(`寂的噪音碎片！闪烁时就要来了：跳过去或冲刺穿过`,`Hush's noise! It flashes one beat before it comes: jump over it or dash through`)},judge:{perfect:J(`完美`,`Perfect`),good:J(`不错`,`Good`),early:J(`偏早`,`Early`),late:J(`偏晚`,`Late`)},grades:[J(`低吟`,`Whisper`),J(`和声`,`Harmony`),J(`合唱`,`Chorus`),J(`交响`,`Symphony`)],gradeLabel:J(`评价`,`rating`),gradeBest:J(`最佳`,`best`),gradeNew:J(`新纪录！`,`New best!`),dark:{tut:J(`寂合上了盖子……看不见路了！按一下，用你的声音照亮前方。踩准节拍，照得更远。`,`Hush closes its lid… the path is gone! Press to light the way with your voice. On the beat, it reaches farther.`),coming:[J(`寂的盖子在颤……`,`Hush's lid trembles…`),J(`四周又暗下来了……`,`It's getting dark again…`),J(`寂又想合上盖子了。`,`Hush wants to close its lid again.`)],passed:[J(`穿过了黑暗！`,`Through the dark!`),J(`寂的盖子又松开了一点。`,`Hush's lid lifts a little.`),J(`声音照亮了路。`,`Your voice lit the way.`)]},chorus:{start:[J(`合唱！朋友们跟着你唱。`,`Chorus! Your friends echo every note you sing.`)],label:J(`合唱`,`chorus`)},holdDone:[J(`长音连上了！`,`Ribbon complete!`),J(`一口气滑完！`,`Rode it all the way!`)],holdBroken:[J(`长音断了…下次按久一点`,`The ribbon broke… hold a little longer next time`)],dashHit:[J(`冲刺！`,`Dash!`),J(`鼓点爆开了光！`,`The drum bursts into light!`)],accentHit:[J(`够到了！`,`Reached it!`),J(`二段跳！`,`Double jump!`)],noiseHit:[J(`噪音把歌声闷住了…`,`The noise muffles the song…`)],shieldUsed:J(`伙伴替你挡住了噪音`,`Your friend shielded you from the noise`),comboKept:J(`伙伴帮你守住了连击`,`Your friend kept your streak`),party:{title:J(`谁和你同行？`,`Who travels with you?`),sub:J(`最多选两个朋友`,`Choose up to two friends`),go:J(`出发`,`Set out`),alone:J(`独自出发`,`Go alone`),locked:J(`还没遇见`,`Not met yet`),met:J(`已遇见的朋友`,`friends met`),abilities:{sustain:{name:J(`延音`,`Sustain`),desc:J(`长音的判定更宽，按住也更稳`,`Wider window to catch and hold ink ribbons`)},pendulum:{name:J(`钟摆`,`Pendulum`),desc:J(`第 2 章的钟走得更慢，歌声消退得慢`,`Chapter 2 clocks run slower; the song fades less`)},ink:{name:J(`墨带`,`Ink`),desc:J(`滑完墨色长音，歌声恢复得更多`,`Finished ink ribbons restore more of the song`)},echo:{name:J(`回声`,`Echo`),desc:J(`二段跳的第二下会自己按出`,`The second press of a double jump plays itself`)},dash:{name:J(`冲刺`,`Dash`),desc:J(`更长的冲刺，能飞越缺口抄近路`,`A longer dash that can fly across a gap`)},seeker:{name:J(`寻音`,`Seeker`),desc:J(`隐藏的音符会现身，可以收集`,`Hidden notes appear and can be caught`)},guard:{name:J(`护音`,`Guard`),desc:J(`每章替你挡下一次失误`,`Shields you from one miss each chapter`)}}},gates:{label:J(`隐藏的路`,`hidden paths`),open:{sustain:J(`一条高处的墨带——稳稳按住！`,`A high ribbon — hold on to it!`),pendulum:J(`钟摆让狂奔的钟慢了下来。`,`The pendulum calms a racing clock.`),seeker:J(`藏起来的音符现身了。`,`Hidden notes come out of hiding.`),echo:J(`回声替你按出了第二下！`,`Echo plays the second press for you!`),dash:J(`冲过缺口——抄近路！`,`Dash across the gap — a shortcut!`)},need:{sustain:J(`一条高处的墨带，需要「延音」。`,`A high ribbon needed Sustain.`),pendulum:J(`一只狂奔的钟，需要「钟摆」。`,`A racing clock needed a Pendulum.`),seeker:J(`一串藏起来的音符，需要「寻音」。`,`Some hidden notes needed a Seeker.`),echo:J(`一个很高的音符，需要「回声」。`,`A very high note needed an Echo.`),dash:J(`一条隐藏的近路，需要「冲刺」。`,`A hidden path needed a Dash.`)},unmet:J(`（一位还没遇见的朋友）`,`(a friend not met yet)`),missed:J(`你经过了一条隐藏的路。`,`You passed a hidden path by.`)},guardUsed:J(`护音替你挡下了这次失误`,`Guard caught that miss for you`),ch1card:J(`第 1 章 · 最初的光`,`Chapter 1 · The First Light`),ch1entry:J(`第 1 章`,`Chapter 1`),chapterDone:J(`完`,`Complete`),ch2:{entry:J(`第 2 章`,`Chapter 2`),card:J(`第 2 章 · 停走的钟`,`Chapter 2 · The Stopped Clocks`),teaser:J(`${ku.zh}循着滴答声往前走，发现每颗星球上的钟，都停在了同一刻：十一点五十九分。`,`Following the ticking, ${ku.en} finds every clock on every planet stopped at the same moment: one minute to midnight.`),next:J(`继续：第 2 章 →`,`Continue: Chapter 2 →`),moments:{intro:[J(`每颗星球上的钟，都停在十一点五十九分——寂合上盖子之前的最后一分钟。`,`Every clock on every planet stands at 11:59 — the last minute before Hush closed its lid.`),J(`时间好像被谁按住了，不肯往前走。`,`As if someone were holding time still, so it could never move on.`)],firstClock:[J(`滴答。第一只钟又走了起来。原来长长的一个音，也能推着时间往前走。`,`Tick. The first clock moves again. One long, held note can carry time forward.`)],halfClocks:[J(`钟声一只接一只醒来。停住的不是时间，是不敢听见歌结束的心。`,`One by one the clocks wake. It was never time that stopped — only a heart afraid to hear the song end.`)],ending:[J(`午夜到了。所有的钟一起敲了十二下，时间重新流动起来。`,`Midnight comes. Every clock strikes twelve together, and time flows again.`),J(`远处，寂的盖子轻轻颤了一下。钟声散去的方向，传来一阵沙沙的噪音……`,`Far away, Hush's lid trembles. Where the chimes fade, a hiss of noise begins…`)],friendWake:[J(`钟声里，又有一个朋友睁开了眼睛。`,`In the ticking, another friend opens its eyes.`)]},tutHold:J(`钟旁边的墨色长音：踩拍按住，一路滑到底，停住的钟就会重新走起来！`,`An ink ribbon by a stopped clock: press on the beat and HOLD all the way to set it ticking again!`),clockWake:[J(`滴答——钟又走了。`,`Tick — the clock runs again.`),J(`时间往前走了一格。`,`Time takes one step forward.`),J(`钟想起了怎么走。`,`The clock remembers how to move.`)],clockQuiet:[J(`钟还停着…再按久一点。`,`The clock is still silent… hold a little longer.`)],endingTitle:J(`钟又走了，${ku.zh}。`,`The clocks run again, ${ku.en}.`),clocks:J(`钟`,`clocks`),toBeContinued:J(`未完待续——第 3 章：噪音之海`,`To be continued — Chapter 3: The Sea of Noise`)},fin:{entry:J(`终章`,`Finale`),card:J(`终章 · 最后的歌`,`Finale · The Last Song`),next:J(`继续：终章 · 最后的歌 →`,`Continue: Finale · The Last Song →`),moments:{intro:[J(`钟声的尽头，寂的盖子紧紧合着，里面还有一首歌在等着。踩着节拍按下，用声音照亮路。`,`Past the last clock, Hush's lid is shut tight — one song still waits inside. Press on the beat to light the way.`)],build:[J(`这是最后的歌——那个人每晚为寂上发条时，它唱的那一首。`,`This is the last song — the one Hush played each night while someone wound it.`)],bright:[J(`一起唱！每一声都把雾推开一点。`,`Sing it together! Every voice pushes the fog back.`)],listening:[J(`${ju.zh}在听。`,`${ju.en} is listening.`)],ending:[J(`歌唱完了。什么也没有失去——我们唱过，那是真的。`,`The song is over. Nothing was lost — we sang it, and it was real.`),J(`${ju.zh}把盖子打开了一条缝，轻轻哼出了最后一个音。`,`${ju.en} lifts its lid, just a crack, and hums the last note back.`)]},endingTitle:J(`最后的歌，完完整整地唱了一遍。`,`The last song, sung once, whole.`),toBeContinued:J(`谢谢你听完它。`,`Thank you for listening to the end.`),teaser:J(`钟声散去的方向，${ku.zh}听见了一首熟悉的歌……`,`Where the chimes fade, ${ku.en} hears a song it knows…`)},endingTitle:J(`宇宙又有了声音，${ku.zh}。`,`The universe sings again, ${ku.en}.`),constellationName:e=>e>0?J(`${ku.zh}和${e}个朋友`,`${ku.en} and ${e} friend${e>1?`s`:``}`):J(`${ku.zh}，独自一个`,`${ku.en}, alone`),worldLit:J(`世界点亮`,`world lit`),notes:J(`音符`,`notes`),bestStreak:J(`最佳连击`,`best streak`),friends:J(`朋友`,`friends`),friendsMet:J(`遇见的朋友`,`friends met`),playAgain:J(`再玩一次`,`Play again`)},Mu=(e,t,n)=>({zh:e.zh+t+n.zh,en:e.en+t+n.en}),Nu=e=>Ou.friends.find(t=>t.en===e)??{zh:e,en:e},Pu=Ou.game.en;Ou.dot.en,Ou.glim.en,Ou.hush.en;var Fu={prologue:Y.prologue,prologueSeconds:Y.prologueSeconds,moments:{firstFriend:Y.firstFriend,secondFriend:Y.secondFriend,thirdFriend:Y.thirdFriend,friendsSing:Y.friendsSing,night:Y.night,ending:Y.ending},friendsSingAt:5,momentHoldSeconds:4.6,chapter2:Y.chapter2,chapter2TeaserLines:1,toBeContinued:Y.toBeContinued,title:Pu.toUpperCase(),tagline:Y.tagline,friendBorn:Y.friendBorn,bellWake:Y.bellWake,songRestored:Y.songRestored,fellAndReturned:Y.fellAndReturned,endingTitle:Y.endingTitle,constellationName:Y.constellationName,friendNames:Ou.friends.map(e=>e.en),twistFriend:7,twistFriendShadow:!1,stoneFriends:[]},Iu=t({CLOCK_FACE_Y:()=>Id,CLOUD_CELLS:()=>2,DRIFTS:()=>wd,FLORA_CELLS:()=>6,FLOWER_CELLS:()=>4,INK:()=>Lu,PROPS:()=>pd,PROP_CELL:()=>256,PROP_CELLS:()=>bd,PROP_FOOT:()=>xd,PROP_LIGHT:()=>md,PROP_WIDTH:()=>Sd,SUNG_TOP:()=>zd,beaconTex:()=>od,bellTex:()=>jd,clockFaceTex:()=>Od,clockHandTex:()=>Rd,clockTex:()=>Ld,cloudTex:()=>Md,dotTex:()=>ld,driftTex:()=>Td,floraTex:()=>Nd,flowerTex:()=>Pd,friendTex:()=>fd,gearTex:()=>Ed,glowTex:()=>ad,hushTex:()=>Ad,noteTex:()=>sd,paperTex:()=>Fd,propAtlas:()=>Cd,propTex:()=>hd,spireTex:()=>kd,stepTex:()=>Bd,stickerFit:()=>Zu,stickerPad:()=>Uu,stickerize:()=>Xu,towerTex:()=>Dd}),Lu=`#211a14`;function Ru(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r.lineJoin=`round`,r.lineCap=`round`,[n,r]}function zu(e,t=!0){let n=new Ni(e);return t&&(n.colorSpace=Re),n.anisotropy=4,n.needsUpdate=!0,n}var Bu=new Map;function Vu(e,t,n=!0){let r=Hu.test(e)||/^(flora|flowers|atlas-props)$/.test(e)?mu:``,i=r?`${e}@${r}`:e,a=Bu.get(i);if(!a){let r=t();Hu.test(e)?r=Xu(r):e===`flora`?r=Qu(r,6,.86,.85,2.4):e===`flowers`&&(r=Qu(r,4,.86,.75,1.7)),a=zu(r,n),Bu.set(i,a)}return a}var Hu=/^(prop-|bell$|clock$)/,Uu=(e,t)=>{let n=Math.max(e,t);return{p:Math.round(n*.075),bw:Math.max(4,Math.round(n*.03))}};function Wu(e,t=40){let[n,r]=Ru(e.width,e.height);r.drawImage(e,0,0);let i=r.getImageData(0,0,n.width,n.height),a=i.data;for(let e=3;e<a.length;e+=4)a[e]=a[e]>t?255:0;return r.putImageData(i,0,0),n}var Gu={light:{paper:[214,197,162],edge:[74,54,36]},clocks:{paper:[190,190,184],edge:[52,54,62]},last:{paper:[224,204,166],edge:[86,60,38]}},Ku=(e,t,n)=>{let r=e*374761393+t*668265263+n*2147483647|0;return r=(r^r>>>13)*1274126177|0,((r^r>>>16)>>>0)/4294967295};function qu(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=Ku(r,i,n),u=Ku(r+1,i,n),d=Ku(r,i+1,n),f=Ku(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function Ju(e,t,n){let r=new Float32Array(t*n);for(let i=0;i<t*n;i++)r[i]=e[i]?0:1e6;let i=1.4142;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let a=e*t+n,o=r[a];o&&(n>0&&(o=Math.min(o,r[a-1]+1)),e>0&&(o=Math.min(o,r[a-t]+1),n>0&&(o=Math.min(o,r[a-t-1]+i)),n<t-1&&(o=Math.min(o,r[a-t+1]+i))),r[a]=o)}for(let e=n-1;e>=0;e--)for(let a=t-1;a>=0;a--){let o=e*t+a,s=r[o];s&&(a<t-1&&(s=Math.min(s,r[o+1]+1)),e<n-1&&(s=Math.min(s,r[o+t]+1),a<t-1&&(s=Math.min(s,r[o+t+1]+i)),a>0&&(s=Math.min(s,r[o+t-1]+i))),r[o]=s)}return r}function Yu(e,t,n,r,i,a=1,o=1){let s=t.width,c=t.height,l=t.getContext(`2d`).getImageData(0,0,s,c).data,u=new Uint8Array(s*c);for(let e=0;e<s*c;e++)u[e]=+(l[e*4+3]>127);let d=Ju(u,s,c),f=Gu[mu]??Gu.light,[p,m,h]=f.paper,[g,_,v]=f.edge,[y,b]=Ru(s,c),x=b.createImageData(s,c),S=x.data,[C,w]=Ru(s,c),T=w.createImageData(s,c),E=T.data,D=Math.max(3,i*3.2),O=Math.floor(o*7919);for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*s+t,r=d[n];if(r>i*2.2+2)continue;let o=qu(t/D,e/D,O),c=qu(t/2.2,e/2.2,O+3),l=qu(t/(D*.6),e/(D*.6),O+9),u=i*(.3+.95*o)+(c-.5)*1.1;l>.8&&(u*=.35),u=Math.max(.6,u);let f=Math.max(0,Math.min(1,u-r+.5)),y=n*4;if(r<u+1&&(E[y]=26,E[y+1]=18,E[y+2]=12,E[y+3]=255*Math.min(1,u+1-r)),f<=0)continue;let b=.9+.16*Ku(t,e,O+5)+.08*(c-.5),x=Math.min(1,Math.max(0,(r-u*.35)/Math.max(.8,u*.65)))*.32,C=r>u-1.3?.35+.5*qu(t/5,e/5,O+11):0,w=Math.min(.85,x+C);S[y]=p*b*(1-w)+g*w,S[y+1]=m*b*(1-w)+_*w,S[y+2]=h*b*(1-w)+v*w,S[y+3]=255*f*a}b.putImageData(x,0,0),w.putImageData(T,0,0),e.save(),e.globalAlpha=.16*a,e.filter=`blur(${Math.max(1,i*.45)}px)`,e.drawImage(C,n+i*.4+.6,r+i*.55+.8),e.restore(),e.drawImage(y,n,r)}function Xu(e,t=!0,n=1){let r=e.width,i=e.height,{p:a,bw:o}=Uu(r,i),[s,c]=Ru(r+2*a,i+2*a),[l,u]=Ru(r+2*a,i+2*a);return u.drawImage(Wu(e),a,a),t&&(c.save(),c.filter=`blur(${Math.max(2,o*.8)}px)`,c.fillStyle=`rgba(28,20,14,.26)`,c.beginPath(),c.ellipse(r/2+a+o*.4,i+a-o*.2,r*.28,o*1.1,0,0,Math.PI*2),c.fill(),c.restore()),Yu(c,l,0,0,o*.7*n,1,r+i*3+X()),c.drawImage(e,a,a),s}function Zu(e,t,n){let{p:r,bw:i}=Uu(e,t);return{cy:(t*n+r-i*.35)/(t+2*r),sx:(e+2*r)/e,sy:(t+2*r)/t}}function Qu(e,t,n,r=1,i=2.2){let a=e.width/t,o=e.height,[s,c]=Ru(e.width,e.height);for(let s=0;s<t;s++){let[t,l]=Ru(a,o);l.translate(a*(1-n)/2,o*(1-n)-2*(1-n)),l.scale(n,n),l.drawImage(e,s*a,0,a,o,0,0,a,o),Yu(c,Wu(t,60),s*a,0,i,r,31+s*17),c.drawImage(t,s*a,0)}return s}var $u=1,X=()=>($u=$u*16807%2147483647)/2147483647;function Z(e,t,n,r=4,i=Lu){e.beginPath(),t(),n&&(e.fillStyle=n,e.fill()),!(r<=0)&&(e.lineWidth=r,e.strokeStyle=i,e.stroke(),e.save(),e.globalAlpha*=.35,e.translate(r*.25,r*.18),e.beginPath(),t(),e.lineWidth=r*.5,e.stroke(),e.restore())}function ed(e,t,n,r=.55,i=7,a=.32){e.save(),e.beginPath(),e.rect(t*r,0,t,n),e.clip(),e.globalCompositeOperation=`source-atop`,e.strokeStyle=`rgba(30,22,16,${a})`,e.lineWidth=1.6;for(let r=-n;r<t;r+=i)e.beginPath(),e.moveTo(r,n),e.lineTo(r+n,0),e.stroke();e.restore(),e.save(),e.globalCompositeOperation=`source-atop`;let o=e.createLinearGradient(0,0,t,0);o.addColorStop(0,`rgba(255,240,215,0.10)`),o.addColorStop(r,`rgba(255,240,215,0)`),o.addColorStop(1,`rgba(25,18,14,0.22)`),e.fillStyle=o,e.fillRect(0,0,t,n),e.restore()}function td(e,t,n,r,i=.18){e.save(),e.globalCompositeOperation=`source-atop`;for(let a=0;a<r;a++){e.fillStyle=X()<.6?`rgba(40,28,18,${i*X()})`:`rgba(255,245,220,${i*.7*X()})`;let r=.6+X()*1.6;e.fillRect(X()*t,X()*n,r,r)}e.restore()}function nd(e,t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);return i.forEach(([e,t])=>a.addColorStop(e,t)),a}var rd=e=>`#${e.toString(16).padStart(6,`0`)}`;function id(e,t){let n=new G(e),r=t>0?new G(16774882):new G(1840142);return n.lerp(r,Math.abs(t)),`#${n.getHexString()}`}var ad=()=>Vu(`glow`,()=>{let[e,t]=Ru(128,128);return t.fillStyle=nd(t,64,64,64,[[0,`rgba(255,255,255,1)`],[.18,`rgba(255,255,255,.62)`],[.42,`rgba(255,255,255,.2)`],[.7,`rgba(255,255,255,.05)`],[1,`rgba(255,255,255,0)`]]),t.fillRect(0,0,128,128),e}),od=()=>Vu(`beacon`,()=>{let[e,t]=Ru(16,256),n=t.createLinearGradient(0,0,0,256);return n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.7,`rgba(255,255,255,.55)`),n.addColorStop(1,`rgba(255,255,255,1)`),t.fillStyle=n,t.fillRect(6,0,4,256),t.fillStyle=`rgba(255,255,255,.25)`,t.fillRect(3,0,10,256),e}),sd=()=>Vu(`note`,()=>{let[e,t]=Ru(64,64);return $u=11,t.fillStyle=nd(t,30,36,30,[[0,`rgba(255,214,140,.55)`],[.5,`rgba(255,200,120,.18)`],[1,`rgba(255,190,110,0)`]]),t.fillRect(0,0,64,64),Z(t,()=>{t.ellipse(26,42,8,6,-.4,0,Math.PI*2)},`#fbefd2`,2.5),Z(t,()=>{t.moveTo(33,41),t.lineTo(33,15),t.quadraticCurveTo(40,20,44,27)},null,3),e});function cd(e,t,n=1,r=1){let i=1.2,a=-1.2*r,o=()=>e.ellipse(0,a,i*n,i*r,0,0,Math.PI*2);e.lineWidth=.14,e.strokeStyle=Lu,e.beginPath(),e.moveTo(.38*n,a-i*r*.82),e.quadraticCurveTo(.5*n,a-i*r*1.55,1.05*n,a-i*r*1.32),e.quadraticCurveTo(.8*n,a-i*r*1.12,.92*n,a-i*r*.95),e.stroke(),e.lineWidth=.13,e.beginPath(),o(),e.stroke(),e.fillStyle=nd(e,-.35*n,a-.4*r,2.4,[[0,`#fffcf2`],[.5,`#fbefd4`],[1,`#e8d2a4`]]),e.beginPath(),o(),e.fill(),e.save(),e.globalAlpha=.55,e.fillStyle=`#ffffff`,e.beginPath(),e.ellipse(-.45*n,a-.5*r,.28*n,.18*r,-.5,0,Math.PI*2),e.fill(),e.restore(),e.save(),e.globalAlpha=.22,e.lineWidth=.05,e.strokeStyle=Lu,e.beginPath(),e.arc(0,a,i*.82*Math.min(n,r),.35,1.25),e.stroke(),e.restore(),e.fillStyle=Lu;let s=a-.08*r;t===`open`?(e.beginPath(),e.ellipse(-.36*n,s,.11,.15,0,0,Math.PI*2),e.ellipse(.36*n,s,.11,.15,0,0,Math.PI*2),e.fill()):(e.lineWidth=.07,e.strokeStyle=Lu,e.beginPath(),e.arc(-.36*n,s-.04,.14,.2,Math.PI-.2),e.stroke(),e.beginPath(),e.arc(.36*n,s-.04,.14,.2,Math.PI-.2),e.stroke()),e.save(),e.globalAlpha=.18,e.fillStyle=`#e07a5a`,e.beginPath(),e.ellipse(-.62*n,s+.3*r,.16,.09,0,0,Math.PI*2),e.ellipse(.62*n,s+.3*r,.16,.09,0,0,Math.PI*2),e.fill(),e.restore()}var ld=e=>Vu(`dot-${e}`,()=>{let[t,n]=Ru(256,256);if($u=5,n.save(),n.translate(128,232),n.scale(50,50),e===`stand`)cd(n,`open`);else if(e===`jump`){cd(n,`open`,.9,1.1),n.globalAlpha=.5,n.lineWidth=.05,n.strokeStyle=Lu;for(let e of[-.45,0,.45])n.beginPath(),n.moveTo(e,.12),n.quadraticCurveTo(e+.08,.3,e-.02,.5+Math.abs(e)*.2),n.stroke()}else if(e===`glide`){cd(n,`open`,1.14,.88),n.globalAlpha=.5,n.lineWidth=.045,n.strokeStyle=Lu;for(let[e,t]of[[-1.5,1.3],[-1.05,1.7],[-.6,1.2]])n.beginPath(),n.moveTo(-1.45,e),n.quadraticCurveTo(-1.45-t*.5,e-.1,-1.45-t,e+.05),n.stroke()}else cd(n,`closed`,1.22,.78);return n.restore(),td(n,256,256,500,.12),t});function ud(e){let t=.92,n=.45,r=-.28,i=.76,a=Math.hypot(n,r),o=(t*t-i*i+a*a)/(2*a),s=Math.sqrt(t*t-o*o),c=o*n/a,l=o*r/a,u=[c+s*r/a,l-s*n/a],d=[c-s*r/a,l+s*n/a],f=Math.atan2(u[1],u[0]),p=Math.atan2(d[1],d[0]),m=Math.atan2(d[1]-r,d[0]-n),h=Math.atan2(u[1]-r,u[0]-n);e.arc(0,0,t,f,p,!0),e.arc(n,r,i,m,h,!1),e.closePath()}function dd(e,t){switch(t){case`circle`:e.arc(0,0,.86,0,Math.PI*2);break;case`triangle`:e.moveTo(0,-.92),e.lineTo(.95,.72),e.lineTo(-.95,.72),e.closePath();break;case`crescent`:ud(e);break;case`drop`:e.moveTo(0,-1),e.bezierCurveTo(.3,-.5,.78,-.08,.78,.28),e.arc(0,.28,.78,0,Math.PI,!1),e.bezierCurveTo(-.78,-.08,-.3,-.5,0,-1),e.closePath();break;case`star`:for(let t=0;t<10;t++){let n=t%2?.46:.98,r=-Math.PI/2+t*Math.PI/5,i=Math.cos(r)*n,a=Math.sin(r)*n+.06;t?e.lineTo(i,a):e.moveTo(i,a)}e.closePath();break;case`square`:e.roundRect(-.76,-.76,1.52,1.52,.2);break;case`leaf`:e.moveTo(0,-1),e.quadraticCurveTo(.98,-.25,.02,.86),e.quadraticCurveTo(-.98,-.25,0,-1),e.closePath();break;case`musicbox`:e.rect(-.82,-.12,1.64,.86)}}var fd=(e,t,n=`normal`)=>Vu(`friend-${e}-${t}-${n}`,()=>{let[r,i]=Ru(128,128);$u=17+t%97,i.translate(64,66),i.scale(44,44);let a=e===`musicbox`;if(n===`ghost`)return i.setLineDash([.16,.16]),i.lineWidth=.09,i.strokeStyle=`rgba(246,236,211,.9)`,i.beginPath(),dd(i,e),i.stroke(),a&&(i.beginPath(),i.moveTo(-.82,-.12),i.lineTo(-.6,-.86),i.lineTo(.95,-.7),i.lineTo(.82,-.12),i.stroke()),r;let o=t;n===`stone`&&(o=9078140),n===`shadow`&&(o=2761768);let s=e===`leaf`?.45:0;i.rotate(s),a&&(Z(i,()=>{i.moveTo(-.82,-.12),i.lineTo(-.62,-.88),i.lineTo(.95,-.72),i.lineTo(.82,-.12),i.closePath()},n===`normal`?`#7e2f2f`:id(o,-.2),.09),Z(i,()=>{i.moveTo(-.5,-.2),i.lineTo(-.4,-.66),i.lineTo(.68,-.56),i.lineTo(.6,-.2),i.closePath()},n===`normal`?`#a8433d`:id(o,.1),.04)),Z(i,()=>dd(i,e),nd(i,-.2,-.25,1.4,[[0,id(o,a?.12:.62)],[.55,id(o,a?.02:.25)],[1,rd(o)]]),.1),e===`leaf`&&(i.lineWidth=.05,i.strokeStyle=`rgba(33,26,20,.55)`,i.beginPath(),i.moveTo(0,-.8),i.quadraticCurveTo(.08,0,.02,.84),i.stroke(),i.beginPath(),i.moveTo(.02,.84),i.lineTo(.02,1),i.stroke()),a&&(i.lineWidth=.06,i.strokeStyle=n===`normal`?`#8e3a36`:`rgba(0,0,0,.4)`,i.beginPath(),i.moveTo(-.82,.12),i.lineTo(.82,.12),i.stroke(),i.strokeStyle=Lu,i.beginPath(),i.moveTo(.82,.3),i.lineTo(1,.3),i.lineTo(1,.1),i.stroke()),i.rotate(-s);let c=e===`triangle`?.26:e===`drop`?.3:a?.42:e===`crescent`?.05:.04,l=e===`crescent`?-.42:0;if(n===`stone`)i.lineWidth=.05,i.strokeStyle=Lu,i.beginPath(),i.moveTo(l-.34,c),i.lineTo(l-.16,c),i.moveTo(l+.16,c),i.lineTo(l+.34,c),i.stroke();else{i.fillStyle=a||n===`shadow`?`#efe2c4`:Lu;let t=e===`crescent`?.17:.24;i.beginPath(),i.ellipse(l-t,c,.075,.095,0,0,Math.PI*2),i.ellipse(l+t,c,.075,.095,0,0,Math.PI*2),i.fill()}return i.setTransform(1,0,0,1,0,0),td(i,128,128,260,.2),r}),pd=[`lamp`,`house`,`tree`,`lighthouse`,`ladder`,`musicbox`,`rose`,`fence`,`mailbox`,`well`,`signpost`,`bench`],md={lamp:[.11,.76],house:[.06,.26],lighthouse:[0,.75],musicbox:[0,.2],tree:null,ladder:null,rose:[0,.26],fence:null,mailbox:null,well:null,signpost:null,bench:null},hd=e=>Vu(`prop-${e}`,()=>yd(e));function gd(e,t,n,r,i,a=7.5,o=.34,s=.6){e.save(),e.globalCompositeOperation=`source-atop`,e.lineWidth=1.9,e.lineCap=`round`;let c=(o,s,c)=>{for(let l=-n;l<t+n;l+=a*(.8+X()*.45)){let t=r+(i-r)*s;e.strokeStyle=`rgba(30,22,16,${c*(.6+X()*.5)})`,e.beginPath();let a=!0;for(let r=0;r<=n;r+=14){let i=l+o*(n-r)*.9+(X()-.5)*1.2;i<t-2?a=!0:a?(e.moveTo(i,r),a=!1):e.lineTo(i,r)}e.stroke()}};c(1,.42,o),c(-1,s,o*.85),e.restore(),e.save(),e.globalCompositeOperation=`source-atop`;let l=e.createLinearGradient(r,0,i,0);l.addColorStop(0,`rgba(240,226,200,0.06)`),l.addColorStop(.45,`rgba(0,0,0,0)`),l.addColorStop(1,`rgba(22,16,12,0.28)`),e.fillStyle=l,e.fillRect(0,0,t,n),e.restore()}function _d(e,t,n=1.5){t.forEach(([t,r],i)=>{let a=t+(X()-.5)*n,o=r+(X()-.5)*n;i?e.lineTo(a,o):e.moveTo(a,o)}),e.closePath()}function vd(e,t,n,r,i,a){let o=[],s=X()*6.28;for(let c=0;c<i;c++){let l=c/i*Math.PI*2,u=.78+.3*X()+.12*Math.sin(l*2+s);o.push([e+Math.cos(l)*n*u+(Math.cos(l)>0?a:0),t+Math.sin(l)*r*u*(Math.sin(l)<0?1.12:.92)])}return o}function yd(e){let[t,n]=Ru(256,256);$u=31+e.length*7;let r=3.2,i=`#3a322c`,a=`#5a4636`,o=`#7a5244`,s=`#d4b676`,c=60,l=196;switch(e){case`lamp`:Z(n,()=>_d(n,[[121,252],[135,252],[131,241],[125,241]]),i,r);{let e=()=>{n.moveTo(128,241),n.quadraticCurveTo(125,150,130,40),n.quadraticCurveTo(132,24,150,30),n.lineTo(156,36)};Z(n,e,null,9),n.strokeStyle=`#5b5047`,n.lineWidth=3.6,n.beginPath(),e(),n.stroke()}n.fillStyle=nd(n,156,60,22,[[0,`rgba(240,206,130,.55)`],[1,`rgba(240,200,120,0)`]]),n.fillRect(126,30,60,60),Z(n,()=>_d(n,[[148,44],[164,45],[161,72],[151,72]],1),s,2.4000000000000004),Z(n,()=>{n.moveTo(146,45),n.lineTo(156,36),n.lineTo(166,46)},i,2.2),Z(n,()=>{n.moveTo(129,210),n.lineTo(122,214)},null,1.6),c=118,l=168;break;case`house`:Z(n,()=>_d(n,[[150,104],[161,101],[163,140],[151,142]]),a,r),Z(n,()=>_d(n,[[98,252],[158,252],[161,150],[101,146]]),`#b7a587`,r),Z(n,()=>_d(n,[[88,152],[118,92],[126,88],[171,156],[140,150]],2),o,r),Z(n,()=>_d(n,[[110,252],[127,252],[126,214],[111,213]],1),`#4a3a2f`,2.2),Z(n,()=>_d(n,[[137,176],[151,177],[150,193],[137,192]],1),`#bfa268`,2.2),n.lineWidth=1.6,n.strokeStyle=Lu,n.beginPath(),n.moveTo(144,177),n.lineTo(143.5,192),n.moveTo(137,184.5),n.lineTo(150.5,185),n.stroke(),n.lineWidth=1.1,n.strokeStyle=`rgba(33,26,20,.5)`;for(let e=160;e<248;e+=9+X()*5)n.beginPath(),n.moveTo(102+X()*6,e),n.lineTo(110+X()*10,e+.5),n.stroke();c=88,l=171;break;case`lighthouse`:{let e=()=>_d(n,[[110,252],[146,252],[139,70],[119,72]],1);Z(n,e,`#c1b294`,r),n.save(),n.beginPath(),e(),n.clip(),n.fillStyle=o;for(let e of[96,140,186,228])n.beginPath(),n.moveTo(100,e+X()*3),n.lineTo(160,e-3+X()*3),n.lineTo(160,e+13),n.lineTo(100,e+16),n.fill();n.restore(),Z(n,e,null,r),Z(n,()=>_d(n,[[117,50],[140,49],[139,70],[119,71]],1),s,2.2),Z(n,()=>_d(n,[[112,51],[129,26],[146,50]],1.5),`#4c3b31`,2.2),Z(n,()=>_d(n,[[111,70],[147,68],[147,73],[111,75]],.5),`#4c3b31`,1.6),c=108,l=150;break}case`musicbox`:Z(n,()=>_d(n,[[78,200],[88,150],[180,158],[180,200]],2),`#6a3f36`,r),Z(n,()=>_d(n,[[78,200],[180,200],[178,252],[80,252]],1.5),`#8c7352`,r),n.lineWidth=2,n.strokeStyle=`#5a4430`,n.beginPath(),n.moveTo(82,224),n.lineTo(176,225),n.stroke(),Z(n,()=>{n.moveTo(179,228),n.lineTo(194,228),n.lineTo(194,212),n.lineTo(201,212)},null,2.2),Z(n,()=>{n.moveTo(128,200),n.lineTo(128,182)},null,2),Z(n,()=>{n.moveTo(118,182),n.quadraticCurveTo(128,174,138,182),n.closePath()},`#cdbd9f`,2),Z(n,()=>{n.moveTo(128,177),n.lineTo(128,165)},null,2),Z(n,()=>n.arc(128,161,4,0,Math.PI*2),`#cdbd9f`,2),c=78,l=200;break;case`tree`:Z(n,()=>{n.moveTo(123,252),n.quadraticCurveTo(128,200,120,160),n.quadraticCurveTo(116,130,124,104),n.lineTo(131,106),n.quadraticCurveTo(124,132,129,162),n.quadraticCurveTo(136,205,133,252),n.closePath()},a,r),Z(n,()=>{n.moveTo(124,176),n.quadraticCurveTo(108,168,98,150)},null,1.8000000000000003),Z(n,()=>{n.moveTo(98,150),n.lineTo(92,138),n.moveTo(101,155),n.lineTo(90,154)},null,1.6),Z(n,()=>_d(n,vd(136,92,38,54,15,8),2.5),`#6f7563`,r),Z(n,()=>_d(n,vd(108,118,20,22,10,0),2),`#5d6455`,2.4000000000000004),Z(n,()=>_d(n,vd(160,126,15,17,9,3),2),`#7c7f6a`,2.4000000000000004),c=86,l=182;break;case`ladder`:n.save(),n.translate(128,252),n.rotate(.12);let e=()=>{n.moveTo(-18,0),n.lineTo(-15,-230),n.moveTo(18,0),n.lineTo(16,-228)};for(let e=-24;e>-228;e-=24+X()*6){let t=e;Z(n,()=>{n.moveTo(-17,t),n.lineTo(17,t-2+X()*4)},null,5.5),n.strokeStyle=`#7e6548`,n.lineWidth=2.4,n.beginPath(),n.moveTo(-17,t),n.lineTo(17,t),n.stroke()}Z(n,e,null,8),n.strokeStyle=`#866b4e`,n.lineWidth=3.6,n.beginPath(),e(),n.stroke(),n.restore(),c=100,l=160;break;case`rose`:Z(n,()=>{n.moveTo(92,252),n.lineTo(164,251)},null,r),Z(n,()=>{n.moveTo(128,251),n.quadraticCurveTo(122,222,128,192)},null,2.4),Z(n,()=>{n.moveTo(126,230),n.quadraticCurveTo(110,222,108,212),n.quadraticCurveTo(120,216,126,230)},`#68715b`,2),Z(n,()=>_d(n,vd(128,186,11,10,8,1),1.2),`#844741`,2.4),Z(n,()=>{n.arc(128,186,5,Math.PI*.2,Math.PI*1.7)},null,1.6),n.beginPath(),n.moveTo(98,251),n.lineTo(98,176),n.arc(128,176,30,Math.PI,0),n.lineTo(158,251),n.fillStyle=`rgba(205,205,196,.12)`,n.fill(),n.strokeStyle=`rgba(206,196,176,.8)`,n.lineWidth=2,n.stroke(),n.strokeStyle=`rgba(240,232,214,.4)`,n.lineWidth=2.4,n.beginPath(),n.arc(128,176,23,Math.PI*1.15,Math.PI*1.45),n.stroke(),c=98,l=158;break;case`fence`:{n.save(),n.translate(128,252),n.rotate(-.07),n.translate(-128,-252);let e=(e,t,r,i)=>Z(n,()=>_d(n,[[r,e],[i,e-5],[i,e+5],[r,t]],1.4),`#6b5741`,2.6);e(186,196,66,190),e(222,232,66,118),e(220,229,146,190);for(let[e,t]of[[74,150],[106,138],[174,152]]){let i=(X()-.5)*9;Z(n,()=>_d(n,[[e-7,252],[e+7,252],[e+6+i,t+9],[e+i,t],[e-6+i,t+7]],1.2),`#7a6650`,r)}Z(n,()=>_d(n,[[136,252],[148,252],[149,236],[141,232],[137,239]],1),`#7a6650`,2.6),n.restore(),c=60,l=196;break}case`mailbox`:n.save(),n.translate(128,252),n.rotate(.06),n.translate(-128,-252),Z(n,()=>_d(n,[[122,252],[135,252],[133,166],[125,167]],1.2),a,r),Z(n,()=>_d(n,[[112,176],[148,172],[146,180],[114,184]],1),a,2.2),Z(n,()=>{n.moveTo(96,176),n.lineTo(97,140),n.quadraticCurveTo(99,116,122,117),n.lineTo(150,116),n.quadraticCurveTo(167,118,167,140),n.lineTo(166,174),n.closePath()},`#7b7466`,r),Z(n,()=>{n.moveTo(104,172),n.lineTo(105,142),n.quadraticCurveTo(107,126,120,125)},null,1.6),Z(n,()=>_d(n,[[162,152],[167,152],[168,104],[189,107],[188,121],[168,120]],1.2),o,2.4000000000000004),n.restore(),c=94,l=190;break;case`well`:Z(n,()=>_d(n,[[78,108],[126,62],[135,63],[184,103],[174,108],[130,78],[88,112]],2),o,r),Z(n,()=>_d(n,[[92,198],[100,198],[101,98],[94,100]],1.2),a,r),Z(n,()=>_d(n,[[158,195],[166,195],[163,96],[156,97]],1.2),a,r),Z(n,()=>{n.moveTo(96,126),n.lineTo(162,122)},null,3.4),Z(n,()=>{n.moveTo(131,124),n.lineTo(132,150)},null,1.4),Z(n,()=>_d(n,[[122,150],[142,149],[139,168],[125,168]],1),`#a88a5a`,2.2),Z(n,()=>_d(n,[[82,252],[88,194],[172,190],[178,251]],2),`#8e8373`,r),Z(n,()=>n.ellipse(130,193,44,8,-.05,0,Math.PI*2),`#3d352e`,2.2),n.lineWidth=1.3,n.strokeStyle=`rgba(33,26,20,.55)`;for(let e=208;e<248;e+=13)for(let t=90+e%2*10;t<172;t+=20+X()*6)n.beginPath(),n.moveTo(t,e+X()*2),n.lineTo(t+12+X()*4,e+X()*2),n.stroke();c=78,l=184;break;case`signpost`:Z(n,()=>_d(n,[[121,252],[133,252],[134,150],[131,58],[124,59],[125,150]],1.2),a,r),Z(n,()=>_d(n,[[84,80],[150,72],[168,84],[152,97],[86,100]],1.4),`#a8946e`,r),Z(n,()=>_d(n,[[172,116],[108,120],[90,131],[108,142],[171,137]],1.4),`#978260`,r),n.lineWidth=1.5,n.strokeStyle=`rgba(33,26,20,.7)`;for(let[e,t,r]of[[94,146,86],[112,162,130]]){n.beginPath();for(let i=e;i<t;i+=4)n.lineTo(i,r+Math.sin(i*.9)*2.2+(X()-.5));n.stroke()}c=84,l=172;break;case`bench`:Z(n,()=>_d(n,[[70,252],[78,252],[80,212],[72,212]],1),i,2.6),Z(n,()=>_d(n,[[176,250],[184,250],[182,210],[174,210]],1),i,2.6),Z(n,()=>_d(n,[[72,212],[78,212],[77,152],[71,153]],1),i,2.6),Z(n,()=>_d(n,[[176,210],[182,210],[185,148],[179,148]],1),i,2.6),Z(n,()=>_d(n,[[62,160],[190,152],[190,163],[63,171]],1.4),a,r),Z(n,()=>_d(n,[[63,182],[124,178],[120,188],[63,192]],1.4),a,r),Z(n,()=>_d(n,[[138,177],[190,173],[190,183],[141,186]],1.4),a,r),Z(n,()=>_d(n,[[58,212],[196,205],[198,216],[60,222]],1.4),`#6a523e`,r),c=58,l=198}return e!==`rose`&&gd(n,256,256,c,l),td(n,256,256,2200,.26),t}var bd=pd.length*2,xd=Zu(256,256,4/256).cy,Sd={lamp:.22,house:.39,lighthouse:.21,musicbox:.58,tree:.45,ladder:.32,rose:.29,fence:.54,mailbox:.38,well:.42,signpost:.36,bench:.56},Cd=()=>Vu(`atlas-props`,()=>{let[e,t]=Ru(256*bd,256);return pd.forEach((e,n)=>{for(let r of[!1,!0]){let i=yd(e),a=i;if(r){let[e,t]=Ru(i.width,i.height);t.translate(i.width,0),t.scale(-1,1),t.drawImage(i,0,0),a=e}let o=Xu(a,!1,e===`lamp`||e===`ladder`||e===`fence`?.5:1);t.drawImage(o,(n*2+ +!!r)*256,0,256,256)}}),e}),wd=[`clock`,`horn`,`key`,`cage`,`chair`],Td=e=>Vu(`drift-${e}`,()=>{let[t,n]=Ru(128,128);switch($u=71+e.length,e){case`clock`:Z(n,()=>n.arc(64,64,44,0,Math.PI*2),`#8c6d4a`,4),Z(n,()=>n.arc(64,64,36,0,Math.PI*2),nd(n,58,56,50,[[0,`#efe3c6`],[1,`#c9b48e`]]),2),n.strokeStyle=Lu,n.lineWidth=2;for(let e=0;e<12;e++){let t=e/12*Math.PI*2;n.beginPath(),n.moveTo(64+Math.cos(t)*30,64+Math.sin(t)*30),n.lineTo(64+Math.cos(t)*34,64+Math.sin(t)*34),n.stroke()}Z(n,()=>{n.moveTo(64,64),n.lineTo(46,52),n.moveTo(64,64),n.lineTo(70,36)},null,3),n.strokeStyle=`rgba(33,26,20,.6)`,n.lineWidth=1.2,n.beginPath(),n.moveTo(80,34),n.lineTo(74,52),n.lineTo(84,60),n.lineTo(78,78),n.stroke();break;case`horn`:Z(n,()=>{n.moveTo(14,60),n.lineTo(14,70),n.bezierCurveTo(60,72,80,110,112,116),n.lineTo(112,14),n.bezierCurveTo(80,22,60,58,14,60),n.closePath()},nd(n,90,60,70,[[0,`#c9a464`],[1,`#7f5f36`]]),3),Z(n,()=>n.ellipse(112,65,10,51,0,0,Math.PI*2),`#3b2c20`,3);break;case`key`:Z(n,()=>{n.arc(30,64,18,0,Math.PI*2),n.moveTo(40,64),n.arc(30,64,9,0,Math.PI*2)},null,4),n.save(),n.lineWidth=7,n.strokeStyle=`#a98450`,n.beginPath(),n.arc(30,64,14,0,Math.PI*2),n.stroke(),n.restore(),Z(n,()=>{n.rect(46,60,66,8)},`#a98450`,3),Z(n,()=>{n.rect(92,68,8,14),n.rect(104,68,8,20)},`#a98450`,2);break;case`cage`:Z(n,()=>{n.moveTo(28,112),n.lineTo(28,54),n.quadraticCurveTo(28,18,64,18),n.quadraticCurveTo(100,18,100,54),n.lineTo(100,112),n.closePath()},`rgba(60,45,35,.25)`,3),n.strokeStyle=Lu,n.lineWidth=1.8;for(let e of[40,52,64,76,88])n.beginPath(),n.moveTo(e,112),n.lineTo(e,50),n.quadraticCurveTo(e,24+Math.abs(e-64)*.3,64,20),n.stroke();Z(n,()=>n.rect(22,108,84,8),`#8a6a44`,3),Z(n,()=>n.arc(64,12,6,0,Math.PI*2),null,2),Z(n,()=>{n.moveTo(36,84),n.lineTo(92,84)},null,2);break;case`chair`:{let e=()=>{n.moveTo(40,20),n.lineTo(44,120),n.moveTo(84,66),n.lineTo(86,120)};Z(n,e,null,8),n.strokeStyle=`#8d6a48`,n.lineWidth=4,n.beginPath(),e(),n.stroke()}Z(n,()=>n.rect(38,62,56,9),`#7d5b3e`,3),Z(n,()=>{n.moveTo(42,34),n.lineTo(46,34),n.moveTo(42,46),n.lineTo(46,46)},null,3)}return td(n,128,128,400,.22),t}),Ed=e=>Vu(`gear-${e}`,()=>{let[t,n]=Ru(256,256);$u=300+e,Z(n,()=>{for(let t=0;t<e*4;t++){let r=t/(e*4)*Math.PI*2,i=t%4==1||t%4==2?104:86,a=128+Math.cos(r)*i,o=128+Math.sin(r)*i;t?n.lineTo(a,o):n.moveTo(a,o)}n.closePath()},nd(n,110,104,150,[[0,`#d9bf86`],[.6,`#a9864f`],[1,`#6f5532`]]),5),Z(n,()=>n.arc(128,128,58,0,Math.PI*2),`rgba(40,30,20,.35)`,3);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;Z(n,()=>n.arc(128+Math.cos(t)*36,128+Math.sin(t)*36,13,0,Math.PI*2),`rgba(20,16,12,.85)`,2.5)}return Z(n,()=>n.arc(128,128,16,0,Math.PI*2),`#3a2c1e`,3),td(n,256,256,1600,.22),t}),Dd=e=>Vu(`tower-${e}`,()=>{let[t,n]=Ru(128,512);$u=410+e*7;let r=30+e*6,i=120+X()*50;Z(n,()=>{n.moveTo(64-r,512),n.lineTo(64-r*.8,i+40),n.lineTo(64+r*.8,i+40),n.lineTo(64+r,512),n.closePath()},(()=>{let e=n.createLinearGradient(0,0,128,0);return e.addColorStop(0,`#8e8c9a`),e.addColorStop(.5,`#6c6a7a`),e.addColorStop(1,`#43414f`),e})(),3),Z(n,()=>{n.moveTo(64-r*.95,i+42),n.lineTo(64,i-50-e*10),n.lineTo(64+r*.95,i+42),n.closePath()},`#565266`,3),ed(n,128,512);let a=i+78,o=r*.62;Z(n,()=>n.arc(64,a,o,0,Math.PI*2),`#d7ccb3`,3),n.strokeStyle=Lu,n.lineWidth=3,n.beginPath(),n.moveTo(64,a),n.lineTo(64-o*.05,a-o*.8),n.moveTo(64,a),n.lineTo(64-o*.1,a-o*.55),n.stroke();for(let e=a+o+30;e<500;e+=46)Z(n,()=>{n.rect(58,e,12,20)},`#cfa96a`,2);return td(n,128,512,1500,.25),t}),Od=()=>Vu(`clockface`,()=>{let[e,t]=Ru(512,512);$u=59,t.globalAlpha=.9,Z(t,()=>t.arc(256,256,236,0,Math.PI*2),null,8,`#e8dcc0`),Z(t,()=>t.arc(256,256,214,0,Math.PI*2),null,3,`#e8dcc0`),t.strokeStyle=`#e8dcc0`;for(let e=0;e<60;e++){let n=e/60*Math.PI*2,r=e%5?10:26;t.lineWidth=e%5?2:6,t.beginPath(),t.moveTo(256+Math.cos(n)*210,256+Math.sin(n)*210),t.lineTo(256+Math.cos(n)*(210-r),256+Math.sin(n)*(210-r)),t.stroke()}let n=(e,n,r)=>{t.lineWidth=r,t.beginPath(),t.moveTo(256,256),t.lineTo(256+Math.sin(e)*n,256-Math.cos(e)*n),t.stroke()};return n(-Math.PI*2/720,120,12),n(-Math.PI*2/60,186,7),t.fillStyle=`#e8dcc0`,t.beginPath(),t.arc(256,256,14,0,Math.PI*2),t.fill(),e}),kd=e=>Vu(`spire-${e}`,()=>{let[t,n]=Ru(128,512);$u=101+e*13;let r=[],i=40+X()*60;for(let e=512;e>i;e-=24){let t=(e-i)/(512-i);r.push([64-(10+46*t*t)-X()*8,e])}let a=[];for(let e=i;e<=512;e+=24){let t=(e-i)/(512-i);a.push([64+(8+44*t*t)+X()*8,e])}Z(n,()=>{r.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.lineTo(62,i-8),a.forEach(([e,t])=>n.lineTo(e,t)),n.closePath()},(()=>{let e=n.createLinearGradient(0,0,128,0);return e.addColorStop(0,`#9a8a76`),e.addColorStop(.5,`#7a6b5c`),e.addColorStop(1,`#4e4239`),e})(),3),ed(n,128,512);for(let e=i+60+X()*40;e<500;e+=70+X()*60)Z(n,()=>{n.moveTo(40+X()*10,e),n.quadraticCurveTo(64,e+6+X()*6,86-X()*10,e-2)},null,1.6);return e%2==0&&Z(n,()=>{n.moveTo(62,i),n.lineTo(62,i-30),n.moveTo(62,i-22),n.lineTo(74,i-34)},null,3),td(n,128,512,1500,.25),t}),Ad=()=>Vu(`hush`,()=>{let[e,t]=Ru(128,512);$u=7;let n=`rgba(232,218,190,.75)`;return Z(t,()=>{t.moveTo(52,470),t.lineTo(50,506),t.moveTo(74,470),t.lineTo(78,506)},null,7,`#1a1517`),Z(t,()=>{t.moveTo(64,120),t.bezierCurveTo(30,130,36,250,30,476),t.lineTo(96,476),t.bezierCurveTo(92,250,98,130,64,120),t.closePath()},`#231d20`,3,n),t.fillStyle=`#7e2f2f`,t.fillRect(60,136,7,120),Z(t,()=>{t.ellipse(64,86,20,30,.12,0,Math.PI*2)},`#1d1719`,3,n),Z(t,()=>t.rect(46,250,36,22),`#3a2e2a`,2.5,n),Z(t,()=>{t.moveTo(46,250),t.lineTo(50,232),t.lineTo(84,236),t.lineTo(82,250)},`#7e2f2f`,2,n),e}),jd=()=>Vu(`bell`,()=>{let[e,t]=Ru(128,192);return $u=3,Z(t,()=>{t.moveTo(60,190),t.lineTo(58,70),t.lineTo(70,70),t.lineTo(68,190),t.closePath()},`#8f877b`,3),Z(t,()=>{t.moveTo(64,26),t.bezierCurveTo(38,28,40,70,30,92),t.lineTo(98,92),t.bezierCurveTo(88,70,90,28,64,26),t.closePath()},nd(t,56,44,60,[[0,`#cfc6b4`],[1,`#8c8478`]]),3.5),Z(t,()=>t.arc(64,98,7,0,Math.PI*2),`#6f685e`,3),Z(t,()=>t.arc(64,20,7,0,Math.PI*2),null,3),t.strokeStyle=`rgba(33,26,20,.5)`,t.lineWidth=1.2,t.beginPath(),t.moveTo(52,40),t.lineTo(58,58),t.lineTo(52,72),t.stroke(),td(t,128,192,500,.25),e}),Md=()=>Vu(`clouds`,()=>{let[e,t]=Ru(1024,256);$u=505;for(let e=0;e<2;e++){t.save(),t.translate(e*512,0);let n=[],r=5+e*2;for(let e=0;e<r;e++){let t=90+e/(r-1)*330+(X()-.5)*30,i=38+X()*34+Math.sin(e/(r-1)*Math.PI)*40;n.push([t,190-i*.75,i])}t.save(),t.beginPath(),(()=>{for(let[e,r,i]of n)t.moveTo(e+i,r),t.arc(e,r,i,0,Math.PI*2);t.moveTo(70,196),t.rect(70,150,380,46)})(),t.clip(),t.fillStyle=`#efe4cf`,t.fillRect(0,0,512,256),t.strokeStyle=`rgba(40,30,22,0.28)`,t.lineWidth=2;for(let e=-200;e<512;e+=9)t.beginPath(),t.moveTo(e,200),t.lineTo(e+70,140),t.stroke();let i=t.createLinearGradient(0,40,0,200);i.addColorStop(0,`rgba(255,248,232,0.9)`),i.addColorStop(.55,`rgba(255,248,232,0.55)`),i.addColorStop(1,`rgba(255,248,232,0)`),t.fillStyle=i,t.fillRect(0,0,512,256),t.restore(),t.strokeStyle=Lu,t.lineWidth=3.2,t.lineCap=`round`;for(let[e,r,i]of n)t.beginPath(),t.arc(e,r,i,Math.PI*1.02,Math.PI*1.98),t.stroke();t.restore()}return td(t,1024,256,2500,.22),e}),Nd=()=>Vu(`flora`,()=>{let[e,t]=Ru(768,128);$u=77,t.scale(2,2);let n=[`#9a9b69`,`#8b8f5e`,`#a6a476`,`#93925f`];for(let e=0;e<3;e++){t.save(),t.translate(e*64+32,62);let r=4+e;for(let i=0;i<r;i++){let a=(i-(r-1)/2)*(4.6+X()*2.6)+(X()-.5)*2,o=16+X()*26-Math.abs(i-(r-1)/2)*2.5,s=a*.4+(X()-.5)*10,c=1.2+X()*.6;Z(t,()=>{t.moveTo(a-c,0),t.quadraticCurveTo(a-c*.4,-o*.6,a+s,-o),t.quadraticCurveTo(a+c*.4,-o*.55,a+c,0),t.closePath()},n[(i+e)%4],.8,`#3d3524`)}t.restore()}let r=[`#cfc4a8`,`#b39a8c`];for(let e=0;e<2;e++){t.save(),t.translate((3+e)*64+32,62),Z(t,()=>{t.moveTo(0,0),t.quadraticCurveTo(e?5:-5,-16,e?2:-1,-32)},null,1.1),Z(t,()=>{t.moveTo(0,-10),t.quadraticCurveTo(-7,-13,-9,-18),t.quadraticCurveTo(-3,-16,0,-10)},`#6f7650`,.9),t.translate(e?2:-1,-36);for(let n=0;n<5;n++){let i=n/5*Math.PI*2+X()*.4;Z(t,()=>t.ellipse(Math.cos(i)*4.2,Math.sin(i)*4.2,3.6+X(),2.2,i,0,Math.PI*2),r[e],.9)}Z(t,()=>t.arc(0,0,2.2,0,Math.PI*2),e?`#7e4a42`:`#97784a`,.9),t.restore()}t.save(),t.translate(352,62),Z(t,()=>{t.moveTo(0,0),t.quadraticCurveTo(-2,-20,3,-42)},null,1.1),Z(t,()=>{t.moveTo(-.6,-16),t.quadraticCurveTo(-8,-24,-11,-34),t.moveTo(1.2,-26),t.quadraticCurveTo(8,-30,10,-38)},null,.9);for(let[e,n]of[[3,-43],[-11,-35],[10,-39]])Z(t,()=>t.ellipse(e,n,1.6,3.2,.3,0,Math.PI*2),`#8d8358`,.8);return Z(t,()=>{t.moveTo(-1,-6),t.quadraticCurveTo(-7,-9,-9,-14),t.quadraticCurveTo(-4,-11,-1,-6)},`#6c7349`,.8),t.restore(),t.setTransform(1,0,0,1,0,0),td(t,768,128,1300,.18),e}),Pd=()=>Vu(`flowers`,()=>{let[e,t]=Ru(256,64);$u=9;let n=[`#cfc4a8`,`#bba296`,`#c6b48c`,`#b9bcb2`];for(let e=0;e<4;e++){if(t.save(),t.translate(e*64+32,62),Z(t,()=>{t.moveTo(0,0),t.quadraticCurveTo(e%2?4:-4,-16,0,-34)},null,1.8),Z(t,()=>{t.moveTo(0,-12),t.quadraticCurveTo(-10,-16,-12,-22),t.quadraticCurveTo(-4,-20,0,-12)},`#7d9472`,1.4),t.translate(0,-40),e===3)Z(t,()=>{t.moveTo(-9,-4),t.quadraticCurveTo(0,-14,9,-4),t.lineTo(6,6),t.lineTo(0,2),t.lineTo(-6,6),t.closePath()},n[e],1.6);else{let r=5+e%2*2;for(let i=0;i<r;i++){let a=i/r*Math.PI*2;Z(t,()=>t.ellipse(Math.cos(a)*8,Math.sin(a)*8,7,4.2,a,0,Math.PI*2),n[e],1.5)}Z(t,()=>t.arc(0,0,4.2,0,Math.PI*2),e===1?`#7e4a42`:`#97784a`,1.4)}t.restore()}return e}),Fd=()=>Vu(`paper`,()=>{let e=1024,[t,n]=Ru(e,640);$u=4242,n.fillStyle=`#808080`,n.fillRect(0,0,e,640);for(let t=0;t<26;t++){let t=X()*e,r=X()*640,i=60+X()*240,a=X()<.7,o=.04+X()*.08;n.fillStyle=nd(n,t,r,i,[[0,a?`rgba(0,0,0,${o})`:`rgba(255,255,255,${o*.8})`],[1,`rgba(0,0,0,0)`]]),n.fillRect(t-i,r-i,i*2,i*2)}for(let t=0;t<4;t++){let t=X()*e,r=X()*640,i=30+X()*70;for(let e=0;e<4;e++)n.strokeStyle=`rgba(0,0,0,0.035)`,n.lineWidth=3+e*3,n.beginPath(),n.arc(t+X()*3,r+X()*3,i-e,X()*2,6+X()*.6),n.stroke()}for(let t=0;t<2;t++){let r=640*(.3+X()*.4);n.strokeStyle=`rgba(0,0,0,.08)`,n.lineWidth=1.5,n.beginPath(),n.moveTo(0,r);for(let i=0;i<=e;i+=64)n.lineTo(i,r+(X()-.5)*10+i*.04*(t?1:-1));n.stroke(),n.strokeStyle=`rgba(255,255,255,.07)`,n.translate(0,2),n.stroke(),n.setTransform(1,0,0,1,0,0)}for(let t=0;t<900;t++){let t=X()*e,r=X()*640,i=X()*Math.PI,a=4+X()*16;n.strokeStyle=X()<.5?`rgba(0,0,0,.06)`:`rgba(255,255,255,.06)`,n.lineWidth=.8,n.beginPath(),n.moveTo(t,r),n.quadraticCurveTo(t+Math.cos(i)*a*.5+X()*3,r+Math.sin(i)*a*.5,t+Math.cos(i)*a,r+Math.sin(i)*a),n.stroke()}for(let t=0;t<260;t++){n.fillStyle=`rgba(0,0,0,${.15+X()*.35})`;let t=.8+X()*2.2;n.beginPath(),n.arc(X()*e,X()*640,t,0,Math.PI*2),n.fill()}let r=n.getImageData(0,0,e,640),i=r.data;for(let e=0;e<i.length;e+=4){let t=(X()-.5)*22,n=Math.max(0,Math.min(255,i[e]+t));i[e]=i[e+1]=i[e+2]=n}return n.putImageData(r,0,0),t},!1),Id=160/224,Ld=()=>Vu(`clock`,()=>{let[e,t]=Ru(128,224);$u=41,Z(t,()=>{t.moveTo(58,222),t.lineTo(57,110),t.lineTo(71,110),t.lineTo(70,222),t.closePath()},`#7d5b3e`,3),Z(t,()=>{t.moveTo(40,222),t.quadraticCurveTo(64,204,88,222)},`#6a4d35`,3),Z(t,()=>t.arc(40,22,11,Math.PI,0),`#b58c4e`,3),Z(t,()=>t.arc(88,22,11,Math.PI,0),`#b58c4e`,3),Z(t,()=>{t.moveTo(64,8),t.lineTo(64,2)},null,3),Z(t,()=>t.arc(64,64,50,0,Math.PI*2),nd(t,54,52,64,[[0,`#d8b77a`],[1,`#8f6b3c`]]),4),Z(t,()=>t.arc(64,64,39,0,Math.PI*2),nd(t,58,56,46,[[0,`#f7eedb`],[1,`#d9ccb0`]]),2.5);for(let e=0;e<12;e++){let n=e/12*Math.PI*2,r=e%3?33:29;t.beginPath(),t.moveTo(64+Math.sin(n)*r,64-Math.cos(n)*r),t.lineTo(64+Math.sin(n)*36,64-Math.cos(n)*36),t.strokeStyle=Lu,t.lineWidth=e%3?1.6:3,t.stroke()}return t.strokeStyle=`rgba(33,26,20,.45)`,t.lineWidth=1.2,t.beginPath(),t.moveTo(36,46),t.lineTo(52,58),t.lineTo(49,70),t.lineTo(62,84),t.stroke(),td(t,128,224,700,.2),e}),Rd=e=>Vu(e?`hand-m`:`hand-h`,()=>{let[t,n]=Ru(64,64),r=e?27:18,i=e?2.6:4;return Z(n,()=>{n.moveTo(32,36),n.lineTo(32-i,32),n.lineTo(32,32-r),n.lineTo(32+i,32),n.closePath()},`#2a221b`,1.5),Z(n,()=>n.arc(32,32,3.2,0,Math.PI*2),`#b58c4e`,1.5),t}),zd=22/64,Bd=e=>Vu(`step-${e}`,()=>{let[t,n]=Ru(128,64);$u=e===`crack`?919:913;let r=()=>{n.moveTo(14,24),n.quadraticCurveTo(64,16,114,24),n.quadraticCurveTo(122,30,110,38),n.quadraticCurveTo(64,52,18,38),n.quadraticCurveTo(6,30,14,24),n.closePath()};if(e===`ghost`)return n.setLineDash([5,6]),n.lineWidth=3,n.strokeStyle=`rgba(246,236,211,.95)`,n.beginPath(),r(),n.stroke(),n.setLineDash([2,7]),n.lineWidth=1.6,n.strokeStyle=`rgba(33,26,20,.75)`,n.save(),n.translate(1.2,1.2),n.beginPath(),r(),n.stroke(),n.restore(),t;let i=e===`crack`;Z(n,r,nd(n,52,22,70,i?[[0,`#e9dcc0`],[.6,`#bfae8e`],[1,`#8d7c64`]]:[[0,`#fffbef`],[.5,`#fbe9bf`],[1,`#e7c98a`]]),3),n.save(),n.globalAlpha=i?.35:.8,n.strokeStyle=`#ffffff`,n.lineWidth=2.2,n.beginPath(),n.moveTo(24,25),n.quadraticCurveTo(64,19.5,104,25),n.stroke(),n.restore(),n.save(),n.beginPath(),r(),n.clip(),n.strokeStyle=`rgba(40,28,18,.22)`,n.lineWidth=1.2;for(let e=-40;e<140;e+=6)n.beginPath(),n.moveTo(e,50),n.lineTo(e+18,32),n.stroke();return n.restore(),i&&Z(n,()=>{n.moveTo(44,21),n.lineTo(52,31),n.lineTo(47,38),n.lineTo(56,46),n.moveTo(52,31),n.lineTo(63,33),n.moveTo(82,22),n.lineTo(78,33),n.lineTo(88,42)},null,1.8),td(n,128,64,260,.18),t}),Vd=523.25,Hd=Su.major.friendSemis,Ud=[12876378,9414778,8364960,13210010,9677240,13740133,10326192,3879479],Wd=[16759183,13821616,12575708,16764370,14018293,16768154,14208239,9319476],Gd=[`triangle`,`leaf`,`drop`,`star`,`circle`,`square`,`crescent`,`musicbox`],Kd=Hd.map((e,t)=>({name:Fu.friendNames[t]??`Friend ${t+1}`,color:Ud[t],glow:Wd[t],shape:Gd[t],freq:Vd*2**(e/12),twist:t===Fu.twistFriend}));Eu(e=>Su[e].friendSemis.forEach((e,t)=>{Kd[t]&&(Kd[t].freq=Vd*2**(e/12))}));function qd(e){return Fu.stoneFriends.includes(e)?`stone`:e===Fu.twistFriend&&Fu.twistFriendShadow?`shadow`:`normal`}var Jd=e=>fd(Kd[e].shape,Kd[e].color,qd(e)),Yd=e=>fd(Kd[e].shape,Kd[e].color,`ghost`);function Xd(e){let t=qd(e),n=new G(Kd[e].color);return t===`stone`?new G(9078140):t===`shadow`?new G(2761768):n}function Zd(e){let t=qd(e);return t===`stone`?new G(0):t===`shadow`?new G(4200472):new G(Kd[e].glow)}var Qd=e=>`#${e.toString(16).padStart(6,`0`)}`,$d=`
float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p) { return vnoise(p) * 0.55 + vnoise(p * 2.03) * 0.28 + vnoise(p * 4.1) * 0.17; }
`,ef=`
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a) + 1.0 / 32.0; }
varying float vFade;
void nearFade(vec3 w) { float k = min(smoothstep(4.0, 9.0, length(cameraPosition - w)), 1.0 - vFade); if (bayer4(gl_FragCoord.xy) > k) discard; }
`,tf=`
attribute float iBottom; attribute float iFade; varying float vFade;
vec3 eggPos(vec3 p) { if (p.y < 0.0) p.y *= iBottom; return p; }
vec3 eggNormal(vec3 n) { if (n.y < 0.0) n.y /= iBottom; return normalize(n); }
`;function nf(e){return new Yi({uniforms:{...e,uLight:{value:new U(-.35,.85,.4).normalize()},uGlow:{value:new G(1,.6,.3)},uTime:{value:0},uCap:{value:new G(10271340)},uRim:{value:new G(16769200)}},vertexShader:`
      ${tf}
      attribute float iLit; attribute float iSeed;
      varying vec3 vN; varying vec3 vW; varying vec3 vCol; varying float vLit; varying float vM; varying float vCrater;
      ${$d}
      void main() {
        vec3 p = eggPos(position);
        mat4 m = modelMatrix * instanceMatrix;
        vec4 wp = m * vec4(p, 1.0);
        vN = normalize(mat3(m) * eggNormal(normal));
        vec3 o = p * 2.2 + iSeed;
        vM = fbm(o); float cn = vnoise(o * 1.3 + 7.0); vCrater = smoothstep(0.6, 0.66, cn) - smoothstep(0.68, 0.76, cn) * 0.6;
        vW = wp.xyz; vCol = instanceColor; vLit = iLit; vFade = iFade;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform vec3 uLight, uGlow, uCap, uRim, fogColor; uniform float fogNear, fogFar;
      varying vec3 vN; varying vec3 vW; varying vec3 vCol; varying float vLit; varying float vM; varying float vCrater;
      ${ef}
      ${$d}
      // v0.9.3: fine directional pen hatching in world space (anti-aliased, fades out where the strokes would get closer
      // than a few pixels, so distance never aliases it into dots); strokes broken into short hand-drawn runs
      float penHatch(float u, float brk, float w) {
        float fw = fwidth(u); float d = abs(fract(u) - 0.5);
        float ln = 1.0 - smoothstep(w - fw, w + fw, d);
        return ln * (1.0 - smoothstep(0.18, 0.42, fw)) * brk;
      }
      void main() {
        nearFade(vW);
        vec3 n = normalize(vN); vec3 V = normalize(cameraPosition - vW);
        float ndl = dot(n, uLight);
        float band = smoothstep(-0.25, 0.25, ndl) * 0.6 + smoothstep(0.45, 0.8, ndl) * 0.25;
        float m = vM; float crater = vCrater;
        vec3 c = vCol * (0.34 + 0.66 * band) * (0.8 + 0.4 * m);
        c *= 1.0 - crater * 0.22;
        // pen hatching in the shadowed side
        float sh = 1.0 - smoothstep(-0.35, 0.1, ndl);
        float hatch = smoothstep(0.35, 0.65, abs(fract((gl_FragCoord.x + gl_FragCoord.y) / 6.0) - 0.5) * 2.0);
        c *= 1.0 - sh * hatch * 0.28;
        // darkened rim (ink wash toward the edge)
        float facing = max(dot(n, V), 0.0);
        c *= 0.62 + 0.38 * smoothstep(0.0, 0.55, facing);
        // v0.7: a living top (moss / brass) grows back as the planet is lit, with a wavy inked edge
        float edgeN = vM * 0.22;
        float capM = smoothstep(0.12 + edgeN, 0.24 + edgeN, n.y);
        float grow = 0.18 + 0.82 * smoothstep(0.1, 0.75, vLit);
        vec3 capC = uCap * (0.6 + 0.5 * band) * (0.8 + 0.4 * m);
        c = mix(c, capC, capM * smoothstep(0.1, 0.75, vLit) * 0.95);   // dead ground until lit, then moss / patina grows in
        c *= 1.0 - (capM * (1.0 - capM) * 4.0) * 0.3 * grow;
        // v0.7.2: ink stipple on the living top (pen-and-wash, matches the hatching)
        // v0.9.2: the 3-px screen-space stipple read as dark dirt specks once the grass came off; the tops now carry the
        // drawn grass stickers instead, and only a soft, large-scale mottling stays (no pixel-sized dots)
        c *= 1.0 - capM * grow * 0.05 * (m - 0.5);
        // v0.9.3: texture back on the tops without specks — fine directional hatching that follows the slope, a cross
        // set in the shade, and soft paper grain; all low contrast and faded with distance
        {
          vec3 w = vW; float wob = vnoise(w * 0.9) * 1.6;
          float brk = smoothstep(0.38, 0.66, vnoise(w * vec3(0.6, 2.4, 2.8) + 3.0));
          float h1 = penHatch((w.x * 0.83 + w.z * 0.55) * 7.0 + wob, brk, 0.11);
          float brk2 = smoothstep(0.4, 0.7, vnoise(w * vec3(2.2, 2.0, 0.7) + 11.0));
          float h2 = penHatch((w.x * -0.5 + w.z * 0.86 + w.y * 0.3) * 7.5 + wob * 0.7, brk2, 0.09) * pow(1.0 - smoothstep(0.1, 0.55, band), 2.0);
          float gs = 9.0; float gfw = length(fwidth(w * gs));
          float grainP = (vnoise(w * gs) - 0.5) * (1.0 - smoothstep(0.35, 0.9, gfw));
          float dfade = 1.0 - smoothstep(fogNear * 0.6, fogFar * 0.8, length(cameraPosition - vW));
          float top = capM * grow;
          c *= 1.0 - top * dfade * (0.11 * h1 + 0.09 * h2);
          c *= 1.0 + top * dfade * 0.09 * grainP;
          // a touch of the same hatching on the bare ground below the top, quieter
          c *= 1.0 - (1.0 - capM) * dfade * 0.05 * h1;
        }
        // v0.7: thin back-light on the upper silhouette separates planets from the sky
        c += uRim * pow(1.0 - facing, 3.5) * smoothstep(-0.1, 0.6, n.y) * (0.12 + 0.25 * vLit);
        // warm light from within once the planet sings
        c += uGlow * vLit * (0.04 + 0.42 * pow(facing, 2.4)) * (0.7 + 0.3 * m);
        float f = smoothstep(fogNear, fogFar, length(cameraPosition - vW));
        gl_FragColor = vec4(mix(c, fogColor, f), 1.0);
      }`})}function rf(e,t=1446157,n=.0032){return new Yi({side:1,uniforms:{...e,uColor:{value:new G(t)},uWidth:{value:n}},vertexShader:`
      ${tf}
      uniform float uWidth; varying vec3 vW;
      void main() {
        mat4 m = modelMatrix * instanceMatrix;
        vec4 wp = m * vec4(eggPos(position), 1.0);
        vec3 wn = normalize(mat3(m) * eggNormal(normal));
        float d = distance(cameraPosition, wp.xyz);
        wp.xyz += wn * uWidth * clamp(d, 4.0, 60.0);
        vW = wp.xyz; vFade = iFade; gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform vec3 uColor, fogColor; uniform float fogNear, fogFar; varying vec3 vW;
      ${ef}
      void main() { nearFade(vW); float f = smoothstep(fogNear, fogFar, length(cameraPosition - vW)); gl_FragColor = vec4(mix(uColor, fogColor, f), 1.0); }`})}var af=class{max;mesh;geo;pos;col;size;rot;cell;a;constructor(e,t,n,r={}){this.max=e;let i=new Ri(1,1),a=this.geo=new Da;a.index=i.index,a.setAttribute(`position`,i.attributes.position),a.setAttribute(`uv`,i.attributes.uv);let o=(e,t)=>{let n=new oi(e,t);return n.setUsage(We),n};this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.rot=new Float32Array(e),this.cell=new Float32Array(e),this.a=[o(this.pos,3),o(this.col,4),o(this.size,1),o(this.rot,1),o(this.cell,1)],[`iPos`,`iCol`,`iSize`,`iRot`,`iCell`].forEach((e,t)=>a.setAttribute(e,this.a[t])),a.instanceCount=0;let s=new Yi({uniforms:{...n,map:{value:t},uAnchorY:{value:r.anchorY??0},uAspect:{value:r.aspect??1},uCells:{value:r.cells??1},uAdd:{value:+!!r.additive},uAlphaTest:{value:r.alphaTest??.002},uDither:{value:+!!r.dither},uMinPx:{value:r.minPx??0},uViewH:{value:720},uGrade:{value:new At(1,1,1,0)},uLift:{value:new U(0,8,26)}},vertexShader:`
        attribute vec3 iPos; attribute vec4 iCol; attribute float iSize; attribute float iRot; attribute float iCell;
        uniform float uAnchorY, uAspect, uCells, fogNear, fogFar, uMinPx, uViewH;
        varying vec2 vUv; varying vec4 vCol; varying float vFog; varying float vDist; varying float vPx;
        void main() {
          vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
          vec2 c = position.xy + vec2(0.0, uAnchorY);
          float cs = cos(iRot), sn = sin(iRot);
          c = vec2(c.x * cs - c.y * sn, c.x * sn + c.y * cs);
          mv.xy += c * iSize * vec2(uAspect, 1.0);
          gl_Position = projectionMatrix * mv;
          vUv = vec2((uv.x + iCell) / uCells, uv.y); vCol = iCol;
          vFog = smoothstep(fogNear, fogFar, -mv.z); vDist = length(mv.xyz);
          // v0.9.2 (minPx): on-screen height of the quad in CSS px; quads too small to read are dropped, not shrunk to specks
          vPx = iSize * projectionMatrix[1][1] / max(-mv.z, 0.01) * 0.5 * uViewH;
          if (uMinPx > 0.0 && vPx < uMinPx * 0.6) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        uniform sampler2D map; uniform vec3 fogColor; uniform float uAdd, uAlphaTest, uDither, uMinPx; uniform vec4 uGrade; uniform vec3 uLift;
        varying vec2 vUv; varying vec4 vCol; varying float vFog; varying float vDist; varying float vPx;
        float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
        float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a) + 1.0 / 32.0; }
        void main() {
          vec4 t = texture2D(map, vUv); float a = t.a * vCol.a;
          // dither mode (v0.8 flora): instance alpha is a screen-door fade that matches the planets' dissolve, incl. near the camera
          if (uDither > 0.5) { a = t.a; if (bayer4(gl_FragCoord.xy) > min(vCol.a, smoothstep(4.0, 9.0, vDist))) discard; }
          if (uMinPx > 0.0) a *= smoothstep(uMinPx * 0.6, uMinPx * 1.2, vPx);   // small ones fade out smoothly (real alpha, no dither)
          if (a < uAlphaTest) discard;
          vec3 c = t.rgb * vCol.rgb;
          // v0.9.3 (grade): cut-outs desaturated and toned toward the chapter's palette (sepia / cold grey-blue / warm)
          // v0.9.4 (lift, ch1 grass): near the camera a little less washed out and a touch brighter, so close tufts read solid
          float nk = uLift.x > 0.0 ? 1.0 - smoothstep(uLift.y, uLift.z, vDist) : 0.0;
          if (uGrade.a > 0.0) c = mix(c, dot(c, vec3(0.299, 0.587, 0.114)) * uGrade.rgb, uGrade.a * (1.0 - 0.55 * nk));
          c *= 1.0 + uLift.x * nk;
          if (uAdd > 0.5) gl_FragColor = vec4(c * (1.0 - vFog), a);
          else gl_FragColor = vec4(mix(c, fogColor, vFog), a);
        }`,transparent:!0,depthWrite:!1,depthTest:r.depthTest??!0,blending:r.additive?2:1});this.mesh=new ni(a,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r.order??1}set(e,t,n,r,i,a,o,s=0,c=0){this.pos[e*3]=t,this.pos[e*3+1]=n,this.pos[e*3+2]=r,this.size[e]=i,this.col[e*4]=a.r,this.col[e*4+1]=a.g,this.col[e*4+2]=a.b,this.col[e*4+3]=o,this.rot[e]=s,this.cell[e]=c}commit(e){this.geo.instanceCount=Math.min(e,this.max);for(let t of this.a)t.needsUpdate=!0,t.clearUpdateRanges(),t.addUpdateRange(0,Math.max(1,Math.min(e,this.max))*t.itemSize)}};function of(){return new Yi({uniforms:{uTop:{value:new G},uBottom:{value:new G},uGlow:{value:new G},uGlowAt:{value:new H(.3,.7)},uStatic:{value:1},uTime:{value:0},uAspect:{value:16/9}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`
      uniform vec3 uTop, uBottom, uGlow; uniform vec2 uGlowAt; uniform float uStatic, uTime, uAspect; varying vec2 vUv;
      float h1(float x) { return fract(sin(x * 91.17) * 43758.5453); }
      float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      void main() {
        vec3 c = mix(uBottom, uTop, smoothstep(0.0, 1.0, vUv.y));
        vec2 g = (vUv - uGlowAt) * vec2(uAspect, 1.0);
        c += uGlow * (exp(-dot(g, g) * 2.2) * 0.55 + exp(-dot(g, g) * 12.0) * 0.35);
        // old-record grooves: broken concentric arcs that tremble while the universe is still noise
        vec2 q = (vUv - vec2(0.62, 0.58)) * vec2(uAspect, 1.0); float r = length(q), a = atan(q.y, q.x);
        float ring = floor(r * 34.0);
        float wob = 0.18 * sin(a * 3.0 + ring * 1.7 + uTime * 0.3) + (h2(vec2(ring, floor(uTime * 6.0))) - 0.5) * 0.25 * uStatic;
        float gv = abs(fract(r * 34.0 + wob) - 0.5);
        float line = 1.0 - smoothstep(0.0, 0.07, gv);
        float dash = step(0.45, h2(vec2(ring, floor(a * 9.0 + ring * 3.1))));
        c += vec3(0.9, 0.78, 0.6) * line * dash * uStatic * 0.022 * smoothstep(0.08, 0.5, r);
        gl_FragColor = vec4(c, 1.0);
      }`,depthTest:!1,depthWrite:!1})}function sf(e,t){return new Yi({uniforms:{tScene:{value:e},tPaper:{value:t},uSepia:{value:.8},uTime:{value:0},uScratch:{value:1},uAspect:{value:16/9},uPaper:{value:1},uVeil:{value:0},uVeilAt:{value:new H(.5,.5)},uVeilR:{value:20}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      uniform sampler2D tScene, tPaper; uniform float uSepia, uTime, uScratch, uAspect, uPaper, uVeil, uVeilR; uniform vec2 uVeilAt; varying vec2 vUv;
      float h1(float x) { return fract(sin(x * 78.233) * 43758.5453); }
      void main() {
        vec3 c = texture2D(tScene, vUv).rgb;
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        vec3 sep = l * vec3(1.12, 0.93, 0.68);
        c = mix(c, sep, uSepia);
        c = mix(vec3(l), c, 0.94);                          // always a little faded
        c = c * vec3(1.02, 0.99, 0.93) + vec3(0.010, 0.008, 0.005);  // warm lift: blacks are charcoal, not black
        // aged paper: grain, fibres, stains (texture is 0.5-neutral grey)
        vec2 pu = vec2(vUv.x * uAspect / 1.6, vUv.y);
        float p = max(texture2D(tPaper, pu).r, 0.775);   // v0.9.2: keep fibres + mottling, drop the dark foxing dots (read as dirt specks)
        c *= mix(1.0, 0.45 + 1.1 * p, uPaper);
        // vignette with a slightly burnt edge
        vec2 v = (vUv - 0.5) * vec2(1.0, 1.15);
        float vig = smoothstep(0.78, 0.22, length(v));
        c *= mix(0.42, 1.0, vig);
        // a couple of flickering vertical scratches (old film / record static)
        float fr = floor(uTime * 9.0);
        for (int k = 0; k < 2; k++) {
          float x = h1(fr + float(k) * 13.0); float on = step(0.55, h1(fr * 1.7 + float(k)));
          float w = abs(vUv.x - x) * 1400.0;
          c += vec3(0.9, 0.82, 0.68) * (1.0 - smoothstep(0.0, 1.0, w)) * on * uScratch * 0.05 * (0.5 + 0.5 * h1(floor(vUv.y * 40.0) + fr));
        }
        gl_FragColor = vec4(max(c, 0.0), 1.0);
        #include <colorspace_fragment>
        // Hush's darkness veil (same stops as the v0.7 CSS radial-gradient, blended in display space like CSS)
        if (uVeil > 0.002) {
          vec2 d = (vUv - uVeilAt) * vec2(uAspect, 1.0);
          float pct = length(d) / sqrt((uAspect * uAspect + 1.0) * 0.5) * 100.0;
          float r0 = uVeilR * 0.35, r1 = uVeilR, r2 = uVeilR * 1.8 + 10.0;
          float va = pct < r1 ? 0.82 * clamp((pct - r0) / max(0.01, r1 - r0), 0.0, 1.0) : mix(0.82, 0.96, clamp((pct - r1) / max(0.01, r2 - r1), 0.0, 1.0));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(8.0, 7.0, 12.0) / 255.0, va * uVeil);
        }
      }`,depthTest:!1,depthWrite:!1})}var cf=class{max;mesh;geo;pos;nrm;tan;s;a;constructor(e,t){this.max=e;let n=new Ri(2,2),r=this.geo=new Da;r.index=n.index,r.setAttribute(`position`,n.attributes.position);let i=(e,t)=>{let n=new oi(e,t);return n.setUsage(We),n};this.pos=new Float32Array(e*3),this.nrm=new Float32Array(e*3),this.tan=new Float32Array(e*3),this.s=new Float32Array(e*3),this.a=[i(this.pos,3),i(this.nrm,3),i(this.tan,3),i(this.s,3)],[`iPos`,`iN`,`iT`,`iS`].forEach((e,t)=>r.setAttribute(e,this.a[t])),r.instanceCount=0;let a=new Yi({uniforms:{...t},vertexShader:`
        attribute vec3 iPos, iN, iT, iS; uniform float fogNear, fogFar; varying vec2 vP; varying float vA, vFog;
        void main() {
          vec3 n = normalize(iN); vec3 b = normalize(cross(n, iT)); vec3 t = cross(b, n);   // t × b = n: the quad faces up
          vec3 w = iPos + n * 0.05 + t * position.x * iS.x + b * position.y * iS.y;
          vec4 mv = modelViewMatrix * vec4(w, 1.0); gl_Position = projectionMatrix * mv;
          vP = position.xy; vA = iS.z; vFog = smoothstep(fogNear, fogFar, -mv.z);
        }`,fragmentShader:`
        varying vec2 vP; varying float vA, vFog;
        void main() { float r = length(vP); float a = vA * (1.0 - smoothstep(0.15, 1.0, r));
          if (a < 0.004) discard; gl_FragColor = vec4(0.11, 0.08, 0.055, a * (1.0 - vFog)); }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.mesh=new ni(r,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}set(e,t,n,r,i,a,o){let s=e*3;this.pos[s]=t.x,this.pos[s+1]=t.y,this.pos[s+2]=t.z,this.nrm[s]=n.x,this.nrm[s+1]=n.y,this.nrm[s+2]=n.z,this.tan[s]=r.x,this.tan[s+1]=r.y,this.tan[s+2]=r.z,this.s[s]=i,this.s[s+1]=a,this.s[s+2]=o}commit(e){this.geo.instanceCount=Math.min(e,this.max);for(let t of this.a)t.needsUpdate=!0,t.clearUpdateRanges(),t.addUpdateRange(0,Math.max(1,Math.min(e,this.max))*t.itemSize)}},lf=(e,t)=>1-Math.exp(-e*t),uf=e=>1-(1-Math.min(1,Math.max(0,e)))**3,df=e=>e>=1.1?1:.9+.1*uf(e/1.1),ff=e=>e>=1.4?0:.045*Math.exp(-3.2*e)*Math.sin(9*e),pf=class{k;zeta;x=0;v=0;constructor(e=190,t=.42){this.k=e,this.zeta=t}kick(e){this.v+=e}step(e){let t=2*this.zeta*Math.sqrt(this.k),n=Math.max(1,Math.ceil(e/(1/240))),r=e/n;for(let e=0;e<n;e++)this.v+=(-this.k*this.x-t*this.v)*r,this.x+=this.v*r;return Math.abs(this.x)<1e-4&&Math.abs(this.v)<.001&&(this.x=0,this.v=0),this.x}},mf=e=>Math.min(e.r*.6,1.5+e.r*.16+e.ry*.3),hf=e=>Math.min(2.4,(e.ry+e.r*.22)/e.ry),Q=(e,t,n=new U)=>n.set(iu(e),t,-e),gf=new U;function _f(e,t=new U){let n=iu(e-.5),r=iu(e+.5);return t.set(r-n,0,-1).normalize()}var vf=e=>{let t=_f(e);return new U(-t.z,0,t.x)},yf={light:[[[`tree`,`m`],[`house`,`b`],[`lamp`,`s`]],[[`lighthouse`,`b`],[`rose`,`s`]],[[`tree`,`s`],[`tree`,`b`],[`lamp`,`m`]],[[`lamp`,`m`],[`rose`,`s`]],[[`house`,`b`],[`tree`,`m`]],[[`tree`,`m`],[`lighthouse`,`b`],[`tree`,`s`]],[[`rose`,`s`],[`tree`,`m`]]],clocks:[[[`musicbox`,`m`],[`lamp`,`s`]],[[`ladder`,`b`],[`lamp`,`m`]],[[`lamp`,`s`],[`house`,`b`],[`ladder`,`m`]],[[`tree`,`m`],[`musicbox`,`s`]],[[`house`,`b`],[`lamp`,`m`]],[[`ladder`,`m`],[`musicbox`,`s`],[`tree`,`s`]]],last:[[[`tree`,`m`],[`house`,`b`],[`lamp`,`s`]],[[`lighthouse`,`b`],[`tree`,`s`]],[[`rose`,`s`],[`lamp`,`m`],[`musicbox`,`s`]],[[`tree`,`s`],[`tree`,`b`]],[[`house`,`b`],[`rose`,`s`]],[[`musicbox`,`m`],[`tree`,`m`]]]},bf={light:[`lamp`,`rose`,`tree`],clocks:[`lamp`,`musicbox`,`tree`],last:[`rose`,`lamp`,`tree`,`musicbox`]},xf={house:{b:3.9,m:3.1,s:2.4},lighthouse:{b:5,m:4,s:3},tree:{b:4.5,m:3.5,s:2.6},lamp:{b:3.4,m:3,s:2.4},ladder:{b:4.6,m:3.8,s:3},musicbox:{b:3.3,m:2.9,s:2.3},rose:{b:2.9,m:2.6,s:2.2},fence:{b:3.2,m:2.7,s:2.2},mailbox:{b:2.9,m:2.5,s:2.1},well:{b:3.9,m:3.3,s:2.7},signpost:{b:4.1,m:3.5,s:2.9},bench:{b:3.1,m:2.7,s:2.3}},Sf=[[[`fence`,`m`],[`house`,`b`],[`mailbox`,`s`]],[[`tree`,`m`],[`well`,`b`]],[[`signpost`,`m`],[`tree`,`b`]],[[`bench`,`m`],[`lamp`,`m`]],[[`lighthouse`,`b`],[`rose`,`s`]],[[`tree`,`s`],[`fence`,`m`],[`tree`,`m`]],[[`mailbox`,`s`],[`house`,`b`]],[[`well`,`b`],[`bench`,`s`]],[[`lamp`,`s`],[`signpost`,`m`],[`rose`,`s`]],[[`house`,`b`],[`tree`,`m`],[`fence`,`s`]],[[`tree`,`b`],[`bench`,`m`]],[[`rose`,`s`],[`lamp`,`m`],[`mailbox`,`s`]]],Cf=[`lamp`,`rose`,`tree`,`mailbox`,`signpost`,`bench`,`fence`];function wf(e){let t=mu===`clocks`?[.84,.92,1.04,.55]:mu===`last`?[1.1,.99,.84,.3]:[1.08,.96,.78,.45];return new At(t[0],t[1],t[2],Math.max(0,t[3]+e))}var Tf=.72,Ef={b:.8,m:.65,s:.5},Df=4.4,Of=12;function kf(e){let t={value:0};return e.onBeforeCompile=e=>{e.uniforms.uFade=t,e.fragmentShader=`uniform float uFade;
float bayer2s(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4s(vec2 a) { return bayer2s(0.5 * a) * 0.25 + bayer2s(a) + 1.0 / 32.0; }
`+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
	if (uFade > 0.0 && bayer4s(gl_FragCoord.xy) < uFade) discard;`)},e.customProgramCacheKey=()=>`echo-sticker`,t}var Af=new G(16773590),jf=(e,t)=>t.cd-e.cd,Mf=new G(.7,.8,1),Nf=new G(.75,.85,1),Pf=new G(1,.9,.75),Ff=class{renderer;scene=new yn;camera;fog={fogColor:{value:new G(2761758)},fogNear:{value:40},fogFar:{value:150}};sky;skyMat;rt;postScene=new yn;postCam=new Ea(-1,1,1,-1,0,1);postMat;planets=null;outlines=null;litAttr=null;pMat=new Float32Array;pBottom=new Float32Array;pSeed=new Float32Array;seedAttr=null;fadeAttr=null;botAttr=null;glows;notes=null;bridges=null;rings=null;ringOf=[];threads=null;threadSeg=0;bells=[];sockets=[];dot;dotSprite;dotGlow;dotStar;dotPose=`stand`;dotPrev;poseAt=-1e9;friendMeshes=[];friendSprites=[];friendGlows=[];dust;dustPos;dustVel;flies;flyPos;stars;starCount=0;starPos=[];flowers=null;flowerGlow=null;flowerData=[];pulseRings=[];gears=[];gearSpin=.04;gearAngle=0;spireLit=new G;clouds=null;cloudData=[];cloudC=new G;puffs=null;puffData=[];puffT=0;puffPool=[];flora=null;floraData=[];floraTint=new G;propBB=null;shadows=null;propVis=[];props=[];stickers=[];drifts=[];spires=[];hush=null;constLine;constMat;planetHex=[];titlePlanets=[];scratch=0;rtScale=1;tmpC=new G;tmpV=new U;level=null;constructor(e){this.renderer=new pl({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.outputColorSpace=Re,this.camera=new Ta(62,1,.1,400),this.scene.fog=new vn(this.fog.fogColor.value,this.fog.fogNear.value,this.fog.fogFar.value);let t=new URLSearchParams(location.search),n=window.innerWidth*window.innerHeight*Math.min(window.devicePixelRatio,1.5)**2;this.rt=new Mt(4,4,{colorSpace:Re,samples:Number(t.get(`msaa`)??(n>24e5?2:4))}),this.postMat=sf(this.rt.texture,Fd());let r=new ni(new Ri(2,2),this.postMat);r.frustumCulled=!1,this.postScene.add(r),this.skyMat=of(),this.sky=new ni(new Ri(2,2),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky),this.glows=new af(800,ad(),this.fog,{additive:!0,order:5}),this.scene.add(this.glows.mesh),this.dot=new un,this.dotGlow=new Lr(new Cr({map:ad(),color:16769704,blending:2,depthWrite:!1,transparent:!0,opacity:.8})),this.dotGlow.scale.setScalar(2.6),this.dotGlow.position.y=.5,this.dotSprite=new Lr(new Cr({map:ld(`stand`),transparent:!0,alphaTest:.05})),this.dotSprite.center.set(.5,.09),this.dotSprite.scale.setScalar(2),this.dotSprite.renderOrder=8,this.dotPrev=new Lr(new Cr({map:ld(`stand`),transparent:!0,alphaTest:.05,opacity:0})),this.dotPrev.center.set(.5,.09),this.dotPrev.renderOrder=8,this.dotPrev.visible=!1,this.dot.add(this.dotGlow,this.dotPrev,this.dotSprite),this.scene.add(this.dot),this.dotStar=new Lr(new Cr({map:ad(),color:16773328,blending:2,depthWrite:!1,transparent:!0,opacity:0,fog:!1})),this.dotStar.scale.setScalar(3),this.dotStar.visible=!1,this.scene.add(this.dotStar),this.dustPos=new Float32Array(1800),this.dustVel=new Float32Array(1800);let i=ru(7);for(let e=0;e<600;e++){this.dustPos[e*3]=(i()-.5)*60,this.dustPos[e*3+1]=(i()-.3)*30,this.dustPos[e*3+2]=(i()-.5)*80;for(let t=0;t<3;t++)this.dustVel[e*3+t]=i()-.5}this.dust=new af(600,ad(),this.fog,{order:3}),this.scene.add(this.dust.mesh),this.flyPos=new Float32Array(480);for(let e=0;e<160;e++)this.flyPos[e*3]=(i()-.5)*50,this.flyPos[e*3+1]=i()*22-6,this.flyPos[e*3+2]=(i()-.5)*70;this.flies=new af(160,ad(),this.fog,{additive:!0,order:6}),this.scene.add(this.flies.mesh),this.stars=new af(600,ad(),this.fog,{additive:!0,order:2}),this.stars.mesh.renderOrder=-500,this.stars.mesh.material.uniforms={...this.stars.mesh.material.uniforms,fogNear:{value:1e8},fogFar:{value:1e9}},this.scene.add(this.stars.mesh);for(let e=0;e<5;e++){let e=new ni(new zi(.96,1,64),new Wr({color:16773590,transparent:!0,opacity:0,side:2,forceSinglePass:!0,depthWrite:!1,blending:2}));e.rotation.x=-Math.PI/2,e.visible=!1,this.scene.add(e),this.pulseRings.push(e)}this.constMat=new yi({color:15983812,transparent:!0,opacity:0,depthWrite:!1,fog:!1});let a=new pr;a.setAttribute(`position`,new Qn(new Float32Array(30),3)),a.setDrawRange(0,0),this.constLine=new Di(a,this.constMat),this.constLine.frustumCulled=!1,this.scene.add(this.constLine),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=this.renderer.getPixelRatio()*this.rtScale;this.rt.setSize(Math.round(e*n),Math.round(t*n)),this.skyMat.uniforms.uAspect.value=e/t,this.postMat.uniforms.uAspect.value=e/t}build(e){this.level=e;let t=e.planets,n=e.finalPlanet,r=new Bi(1,36,22);r.deleteAttribute(`normal`),r.deleteAttribute(`uv`),r=ml(r);let i=r.attributes.position,a=new U;for(let e=0;e<i.count;e++){a.fromBufferAttribute(i,e);let t=1+.03*Math.sin(a.x*5.1+a.z*2.3)*Math.sin(a.y*4.2+1.3)+.02*Math.sin(a.z*9.7+a.x*3.1);a.multiplyScalar(t),i.setXYZ(e,a.x,a.y,a.z)}r.computeVertexNormals(),this.planetGeo=r;let o=Math.min(t.length,96),s=()=>{let e=new oi(new Float32Array(o),1);return e.setUsage(We),e};this.litAttr=s(),this.seedAttr=s(),this.botAttr=s(),this.fadeAttr=s(),this.pSeed=new Float32Array(t.map(e=>e.seed%1e3/37)),this.pBottom=new Float32Array(t.map(e=>e===n?2.4:hf(e))),this.pMat=new Float32Array(t.length*16),r.setAttribute(`iLit`,this.litAttr),r.setAttribute(`iSeed`,this.seedAttr),r.setAttribute(`iBottom`,this.botAttr),r.setAttribute(`iFade`,this.fadeAttr),this.planets=new mi(r,nf(this.fog),o),this.outlines=new mi(r,rf(this.fog),o),this.planets.instanceMatrix.setUsage(We),this.outlines.instanceMatrix.setUsage(We),this.planetHex=t.map(e=>e.section>=0?lu[e.kind].planets[e.seed%3]:13215610);let c=new ln;t.forEach((e,t)=>{let n=_f(e.sc),r=Math.atan2(-n.x,-n.z);c.position.set(iu(e.sc),e.cy,-e.sc),c.rotation.set(0,r,0),c.scale.set(mf(e),e.ry,e.r),c.updateMatrix(),c.matrix.toArray(this.pMat,t*16)});for(let e=0;e<o;e++)this.planets.setColorAt(e,xu(this.planetHex[0],0));this.planets.count=this.outlines.count=0,this.planets.frustumCulled=this.outlines.frustumCulled=!1,this.scene.add(this.planets,this.outlines),this.buildRings(t,n),this.buildThreads(t),e.notes.length&&(this.notes=new af(e.notes.length,sd(),this.fog,{order:7}),this.scene.add(this.notes.mesh));for(let t of e.bells){let n=new Lr(new Cr({map:jd(),color:9077884,alphaTest:.1}));n.center.set(.5,.02),n.scale.set(1,1.5,1),n.material.rotation=.25;let r=e.planets[t.planet];n.position.copy(r?this.standAt(r,t.s,-.75):Q(t.s,t.y-.1).addScaledVector(vf(t.s),-.75)),n.position.y-=.06,this.scene.add(n),this.bells.push(n),this.addSticker(n,t.planet,128,192,.02,!0)}for(let t of e.friends){let e=new un;e.position.copy(Q(t.s,t.y));let n=new Lr(new Cr({map:Yd(t.index),transparent:!0,depthWrite:!1,opacity:.8}));n.scale.setScalar(1.1);let r=new Lr(new Cr({map:od(),color:Kd[t.index].glow,transparent:!0,opacity:.4,blending:2,depthWrite:!1}));r.center.set(.5,0),r.scale.set(.14,13,1),r.position.y=.3,e.add(r,n),e.visible=t.planet>=0,this.scene.add(e),this.sockets.push(e)}for(let e=0;e<Kd.length;e++){let t=new un,n=new Lr(new Cr({map:ad(),color:Zd(e),blending:Kd[e].twist?1:2,transparent:!0,depthWrite:!1,opacity:Kd[e].twist?.55:.7}));n.scale.setScalar(Kd[e].twist?1.5:1.9);let r=new Lr(new Cr({map:Jd(e),transparent:!0,alphaTest:.05}));r.scale.setScalar(.95),r.renderOrder=8,t.add(n,r),t.visible=!1,this.scene.add(t),this.friendMeshes.push(t),this.friendSprites.push(r),this.friendGlows.push(n)}let l=[];if(t.forEach((e,n)=>{if(e.gapAfter!==`chain`||!t[n+1])return;let r=e.s1,i=t[n+1].s0;for(let a=1;a<8;a++){let o=Q(r+(i-r)*a/8,Math.max(e.top,t[n+1].top)+2.2+Math.sin(a/8*Math.PI)*1.2);l.push(o.x,o.y,o.z)}}),l.length){this.bridges=new af(l.length/3,ad(),this.fog,{additive:!0});for(let e=0;e<l.length/3;e++)this.bridges.set(e,l[e*3],l[e*3+1],l[e*3+2],.55,Af,.8);this.bridges.commit(l.length/3),this.scene.add(this.bridges.mesh)}this.buildProps(e,this.propAvoid),this.buildScenery(e),this.buildFlowers(e),this.buildFlora(e),this.buildSky(e)}buildRings(e,t){let n=[];if(e.forEach((e,r)=>{if(e===t||e.seed%5!=1)return;let i=new U(iu(e.sc),e.cy+e.ry*.1,-e.sc),a=_f(e.sc),o=new U(-a.z,0,a.x),s=mf(e)*1.55,c=e.r*1.18,l=e=>{let t=e/56*Math.PI*2;return i.clone().addScaledVector(o,Math.cos(t)*s).addScaledVector(a,Math.sin(t)*c).add(new U(0,Math.cos(t)*s*.32,0))};this.ringOf.push({planet:r,start:n.length/3,n:112});for(let e=0;e<56;e++){let t=l(e),r=l(e+1);n.push(t.x,t.y,t.z,r.x,r.y,r.z)}}),!n.length)return;let r=new pr;r.setAttribute(`position`,new tr(n,3)),r.setAttribute(`color`,new tr(new Float32Array(n.length/3*4),4)),this.rings=new ji(r,new yi({vertexColors:!0,transparent:!0,depthWrite:!1})),this.rings.frustumCulled=!1,this.scene.add(this.rings)}buildThreads(e){let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];for(let e=0;e<3;e++)for(let n=0;n<10;n++)for(let a of[n,n+1]){let n=a/10,o=r.sc+(i.sc-r.sc)*n,s=Q(o,r.top+(i.top-r.top)*n+3.9+e*.24-Math.sin(n*Math.PI)*.45).addScaledVector(vf(o),-mf(r)*.3*(1-n)-mf(i)*.3*n-e*.05);t.push(s.x,s.y,s.z)}}if(this.threadSeg=60,!t.length)return;let n=new pr;n.setAttribute(`position`,new tr(t,3)),n.setAttribute(`color`,new tr(new Float32Array(t.length/3*4),4)),this.threads=new ji(n,new yi({vertexColors:!0,transparent:!0,depthWrite:!1})),this.threads.frustumCulled=!1,this.scene.add(this.threads)}probe=null;ray=new Ga;hits=[];groundAt(e,t,n,r=new U){this.probe||(this.probe=new ni(this.planetGeo??new Bi(1,36,22)),this.probe.matrixAutoUpdate=!1);let i=this.probe;i.matrix.fromArray(this.pMat,e.i*16),i.matrixWorld.copy(i.matrix);let a=_f(e.sc),o=new U(-a.z,0,a.x),s=new U(iu(e.sc),e.cy+e.ry*2+2,-e.sc).addScaledVector(a,t-e.sc).addScaledVector(o,n);return this.ray.set(s,new U(0,-1,0)),this.hits.length=0,i.raycast(this.ray,this.hits),this.hits.length?r.copy(this.hits.reduce((e,t)=>e.distance<t.distance?e:t).point):r.copy(Q(t,e.top)).addScaledVector(o,n)}nm=new W;inv=new Ft;spotAt(e,t,n,r=.45,i=.91){this.probe||(this.probe=new ni(this.planetGeo??new Bi(1,36,22)),this.probe.matrixAutoUpdate=!1);let a=this.probe;a.matrix.fromArray(this.pMat,e.i*16),a.matrixWorld.copy(a.matrix);let o=_f(t),s=new U(-o.z,0,o.x),c=(n=>{let r=new U(iu(t),e.cy+e.ry*2+2,-t).addScaledVector(s,n);return this.ray.set(r,new U(0,-1,0)),this.hits.length=0,a.raycast(this.ray,this.hits),this.hits.length?this.hits.reduce((e,t)=>e.distance<t.distance?e:t):null})(n);if(!c||!c.face)return null;let l=c.face.normal.clone().applyMatrix3(this.nm.getNormalMatrix(a.matrixWorld)).normalize();return l.y<i||r>0&&this.groundGap(e,c.point)<r?null:{pos:c.point.clone(),n:l,t:o}}gc={o:new U,d:new U,f:new U,r:new U,u:new U,v:new U};groundGap(e,t){let n=this.probe,r=this.inv.copy(n.matrixWorld).invert(),{o:i,d:a,f:o,r:s,u:c,v:l}=this.gc,u=Math.tan(28*Math.PI/180),d=16/9,f=-t.z,p=1e9,m=l.copy(t).applyMatrix4(r).lengthSq()*1.0004,h=e=>{let t=l.copy(i).applyMatrix4(r),n=a.copy(e).transformDirection(r),o=t.dot(n),s=t.lengthSq()-m;return o*o-s>0&&-o+Math.sqrt(Math.max(0,o*o-s))>0};for(let n of[14,7,2]){let r=f-n,a=_f(r),l=new U(-a.z,0,a.x),m=new U(iu(r),e.top,-r),g=m.clone().addScaledVector(a,-6).addScaledVector(l,Of);g.y+=Df;let _=m.clone().addScaledVector(a,5);_.y+=.2,o.copy(_).sub(g).normalize(),s.crossVectors(o,new U(0,1,0)).normalize(),c.crossVectors(s,o);let v=t.clone().sub(g),y=v.dot(o);if(y<1)continue;let b=v.dot(s)/y/(u*d),x=v.dot(c)/y/u;if(Math.abs(b)>1||Math.abs(x)>1)continue;let S=120;for(let e=1;e<=60;e++){let t=x+e*2*2/720,n=new U().copy(o).addScaledVector(s,b*u*d).addScaledVector(c,t*u);if(i.copy(g),!h(n)){S=e*2;break}}p=Math.min(p,S*2/720*u*y)}return p}standAt(e,t,n,r=.45,i=new U){for(let a=n;Math.abs(a)>=r-1e-6;a+=n<0?.12:-.12){let n=this.spotAt(e,t,a,.15);if(n)return i.copy(n.pos)}return this.groundAt(e,t,Math.sign(n)*r,i)}addSticker(e,t,n=0,r=0,i=0,a=!1){if(n){let t=Zu(n,r,i);e.center.set(.5,t.cy),e.scale.x*=t.sx,e.scale.y*=t.sy}let o={sp:e,planet:t,sx:e.scale.x,sy:e.scale.y,fade:kf(e.material),popAt:-1,on:!1,ownColor:a};return this.stickers.push(o),o}propAvoid=[];buildProps(e,t=[]){let n=e.planets,r=ru(n.length*31+7),i=mu in yf?mu:`light`,a=t.slice();for(let t of e.bells)a.push({planet:t.planet,s:t.s,w:1.2});for(let t of e.friends)t.planet>=0&&a.push({planet:t.planet,s:t.s,w:2.4});let o=(e,t,n,i,a,o=8)=>{let s=e.i;for(let c=0;c<o;c++){let o=n(),c=t.map(([e,t])=>xf[e][t]*Tf*(.8+r()*.4)),l=t.map(([e],t)=>Sd[e]*c[t]),u=t.map(()=>.45+r()*.4),d=l.reduce((e,t)=>e+t,0)+u.slice(1).reduce((e,t)=>e+t,0),f=e.sc+o*e.r-d/2,p=[],m=-(Math.max(...t.map(([,e])=>Ef[e]))+r()*.1);for(let n=0;n<t.length;n++){n&&(f+=u[n]);let[a,o]=t[n],d=f+l[n]/2;if(f+=l[n],!i(d,l[n])||p.some(e=>Math.abs(e.s-d)<(Sd[e.kind]*e.size+l[n])/2+.2))continue;let h=m+(r()-.5)*.08,g=null;for(let t=h;t<=-.4&&!g;t+=.1)g=this.spotAt(e,d,t,o===`b`?.2:o===`m`?.17:.14);if(!g)continue;let _=r()<.5,v=pd.indexOf(a),y=g.pos.clone(),b=g.pos;b.y-=c[n]*.025;let x=md[a],S=256/294,C=x?b.clone().add(new U(0,(x[1]*S+xd)*c[n],0)).addScaledVector(g.t,(_?-1:1)*x[0]*S*c[n]):null;p.push({planet:s,kind:a,s:d,foot:b,ground:y,n:g.n,t:g.t,size:c[n],rot:(r()-.5)*.07,cell:v*2+ +!!_,light:C,popAt:-1,on:!1,d:0,cd:0})}if(p.length){for(let e of p)a.push({s:e.s,w:Sd[e.kind]*e.size}),this.props.push(e);return p.length}}return 0};if(n.forEach((t,s)=>{if(t===e.finalPlanet)return;let c=t.s1-t.s0,l=n[s-1]?.gapAfter===`sung`?-.3:-.62,u=t.gapAfter===`sung`?.3:.62,d=a.filter(e=>e.planet===s).map(e=>({s:e.s,w:e.w})),f=(e,n)=>e>=t.sc+l*t.r&&e<=t.sc+u*t.r&&d.every(t=>Math.abs(t.s-e)>=(t.w+n)/2+.25);if(i===`light`){this.ch1Props(t,c,r,o,f,d);return}let p=c>=26?3+ +(r()<.5):c>=20?2+ +(r()<.45):c>=15.5?1+ +(r()<.3):+(r()<.5);if(!p)return;let m=[];if(p===1)m.push([[bf[i][Math.floor(r()*bf[i].length)],c>=18?`m`:`s`]]);else if(p===4){let e=yf[i],t=Math.floor(r()*e.length),n=e[t].slice(0,2),a=n.find(([,e])=>e===`b`)?.[0],o=e.filter((e,n)=>n!==t&&!e.slice(0,2).some(([e,t])=>t===`b`&&e===a));m.push(n,o[Math.floor(r()*o.length)].slice(0,2))}else{let e=yf[i].filter(e=>e.length>=Math.min(p,2)),t=e[Math.floor(r()*e.length)];m.push(t.length>p?t.slice(0,p):t)}m.forEach((e,n)=>{let i=e.some(([,e])=>e===`b`);o(t,e,()=>m.length===2?n===0?-.6+r()*.2:-.2+r()*.25:i?-.6+r()*.35:-.55+r()*.55,f,d)})}),this.props.length){this.propBB=new af(this.props.length,Cd(),this.fog,{anchorY:.5-xd,alphaTest:.06,cells:bd,order:4,dither:!0});{let e=this.propBB.mesh.material;e.depthWrite=!0,e.uniforms.uGrade.value.copy(wf(0))}this.shadows=new cf(this.props.length,this.fog),this.scene.add(this.shadows.mesh,this.propBB.mesh)}}ch1Props(e,t,n,r,i,a){let o=Sf,s=e=>e[Math.floor(n()*e.length)],c=new Set,l=e=>!e.some(([e])=>c.has(e)&&e!==`tree`),u=0,d=(t,n,o=12)=>{let s=this.props.length;u+=r(e,t,n,i,a,o);for(let e=s;e<this.props.length;e++)c.add(this.props[e].kind)},f=(e,t)=>{let n=Cf.filter(e=>!c.has(e));n.length&&d([[s(n),e]],t)};if(t>=19){let r=3+ +(t>=22&&n()<.55)+ +(t>=26&&n()<.5);if(d(s(o.filter(e=>e.length>=(r===5?3:2))).slice(0,r===5?3:2),()=>-.62+n()*.45),r>=4){let e=o.filter(e=>e.length>=2&&l(e));e.length&&d(s(e).slice(0,2),()=>-.05+n()*.55)}else f(`s`,()=>0+n()*.5);for(let e=0;e<3&&u<3;e++)f(`s`,()=>-.6+n()*1.15);this.ch1Fore(e,n,i,a,c)}else t>=15?(n()<.6?d(s(o).slice(0,2),()=>-.5+n()*.8):f(`m`,()=>-.55+n()*.5),u||f(`s`,()=>-.55+n()*.6)):n()<.6&&f(`s`,()=>-.5+n()*.45)}ch1Fore(e,t,n,r,i){let a=[`rose`,`mailbox`,`fence`,`bench`].filter(e=>!i.has(e));if(!a.length)return;let o=a[Math.floor(t()*a.length)];for(let a=0;a<10;a++){let a=.12+t()*.43,s=xf[o].s*Tf*(.8+t()*.1),c=Sd[o]*s,l=e.sc+a*e.r;if(!n(l,c))continue;let u=null,d=0;for(d=2.05+t()*.15;d<=2.6&&!u;d+=.12)u=this.spotAt(e,l,d,.14);if(!u)continue;d-=.12;let f=t()<.5,p=u.pos.clone(),m=u.pos;m.y-=s*.025,this.props.push({planet:e.i,kind:o,s:l,foot:m,ground:p,n:u.n,t:u.t,size:s,rot:(t()-.5)*.07,cell:pd.indexOf(o)*2+ +!!f,light:null,popAt:-1,on:!1,d:0,cd:0,lat:d}),r.push({s:l,w:c}),i.add(o);return}}buildScenery(e){let t=e.finalPlanet?e.finalPlanet.s1+40:120,n=ru(91);for(let e=-10;e<t;e+=13+n()*10){let t=mu===`clocks`?[`clock`,`clock`,`key`,`cage`][Math.floor(n()*4)]:wd[Math.floor(n()*wd.length)];mu===`light`&&t===`chair`&&(t=Math.floor(e)%2?`clock`:`key`);let r=n()<.25,i=r?-2-n()*6:-(9+n()*16),a=r?8+n()*5:-5+n()*13,o=Q(e,a).addScaledVector(vf(e),i),s=new Lr(new Cr({map:Td(t),color:12102552,transparent:!0,opacity:.9,depthWrite:!1}));s.scale.setScalar(1.1+n()*1.1),s.position.copy(o),this.scene.add(s),this.drifts.push({kind:t,sprite:s,base:o,spin:(n()-.5)*.3,phase:n()*6.28})}let r=mu===`clocks`;if(r){for(let e=-20;e<t+40;e+=26+n()*30){let t=14+n()*22,r=n()<.5?-1:1,i=new Lr(new Cr({map:Ed([12,16,20][Math.floor(n()*3)]),color:9407110,transparent:!0,opacity:.55,depthWrite:!1}));i.scale.setScalar(t),i.position.copy(Q(e,-22+n()*10)).addScaledVector(vf(e),r*(34+n()*30)),i.renderOrder=-10,this.scene.add(i),this.gears.push({sprite:i,dir:n()<.5?-1:1,speed:14/t})}for(let e=30;e<t;e+=140+n()*80){let t=new Lr(new Cr({map:Od(),color:10134724,transparent:!0,opacity:.16,depthWrite:!1,fog:!1}));t.scale.setScalar(70+n()*30),t.position.copy(Q(e+60,34+n()*10)).addScaledVector(vf(e),-(140+n()*40)),t.renderOrder=-400,this.scene.add(t)}}for(let e=-30;e<t+60;e+=34+n()*40){let t=34+n()*40,i=new Lr(new Cr({map:r?Dd(Math.floor(n()*3)):kd(Math.floor(n()*4)),color:r?10132654:11050122,alphaTest:.1}));i.center.set(.5,0),i.scale.set(t/4,t,1),i.position.copy(Q(e,-44+n()*8)).addScaledVector(vf(e),-(75+n()*60)),this.scene.add(i),this.spires.push(i)}let i=e.finalPlanet;if(i){let e=new Lr(new Cr({map:Ad(),transparent:!0,opacity:0,depthWrite:!1}));e.center.set(.5,0),e.scale.set(3.6,14.4,1),e.position.copy(Q(i.sc+i.r*.25,i.cy-6)).addScaledVector(vf(i.sc),-(mf(i)+24)),this.scene.add(e),this.hush=e}}planetGeo=null;floraBudget=1500;buildFlora(e){let t=e.finalPlanet,n=ru(313);this.floraData=[];let r=this.propAvoid.slice();for(let t of e.bells)r.push({planet:t.planet,s:t.s,w:1.4});for(let t of e.friends)t.planet>=0&&r.push({planet:t.planet,s:t.s,w:2.2});let i=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},a=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),a=e-n,o=t-r,s=a*a*(3-2*a),c=o*o*(3-2*o),l=i(n,r),u=i(n+1,r),d=i(n,r+1),f=i(n+1,r+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c},o=(e,t)=>a(e*.22,t*.45+17)<.36,s=()=>n()<.12?5:Math.floor(n()*3),c=e.planets.filter(e=>e!==t),l=e=>(Math.PI*e.r*.7*mf(e)*.8)**1.35,u=Math.min(1.6,Math.max(.02,this.floraBudget/Math.max(1,c.reduce((e,t)=>e+l(t),0))));for(let e of c){let t=mf(e),i=Math.round(l(e)*u),a=t=>r.some(n=>n.planet===e.i&&Math.abs(n.s-t)<n.w/2+.3),c=(t,r,o,s)=>{if(Math.abs(r)<.72||a(t)||t<e.s0+.6||t>e.s1-.6)return!1;let c=this.spotAt(e,t,r,r<0?.08:0,.82);return c?(this.floraData.push({x:c.pos.x,y:c.pos.y,z:c.pos.z,s:r>0?o*.88:o,cell:s,p:e.i,ph:n()*6.28,g:0,lat:r,at:-1}),i--,!0):!1},d=(e,t,r,a,o)=>{for(let l=0;l<r&&i>0;l++){let r=n()*6.28,i=Math.sqrt(n())*a;c(e+Math.cos(r)*i*1.5,t+Math.sin(r)*i*.55,(o+n()*.5)*1.15,l===0&&n()<.22?3+Math.floor(n()*2):s())}};for(let t of this.props)if(t.planet===e.i){let e=Sd[t.kind]*t.size;if(t.lat!==void 0){d(t.s,Math.max(1.3199999999999998,t.lat-.35),4+Math.floor(n()*3),.25+e*.25,.85),d(t.s+2.2+n()*1.6,Math.max(1.3199999999999998,t.lat-.25+n()*.3),3+Math.floor(n()*3),.4,.95);continue}let r=-new U(t.foot.x-iu(t.s),0,t.foot.z+t.s).length();d(t.s,Math.min(-.77,r+.15),5+Math.floor(n()*4),.35+e*.35,1.2)}let f=i-Math.round(l(e)*u*.4);for(let t of[-1,1])for(let r=e.s0+1.5+n()*3;r<e.s1-1&&i>f;r+=3.2+n()*3){let e=t*(1.02+n()*.35);o(r,e)||d(r,e,3+Math.floor(n()*4),.5,t<0?1.2:1)}for(let r=0;i>0&&r<400;r++){let r=(n()*2-1)*.8,i=(n()*2-1)*.85;if(r*r+i*i>.7)continue;let a=e.sc+r*e.r,l=i*t;Math.abs(l)<.82||o(a,l)||(n()<.12?c(a,l,1.1+n()*.4,s()):d(a,l,5+Math.floor(n()*6),.45+n()*.5,1.2))}}if(!this.floraData.length)return;this.floraData.sort((e,t)=>e.lat-t.lat);let d=mu!==`clocks`&&mu!==`last`;this.flora=new af(this.floraData.length,Nd(),this.fog,{anchorY:.5,alphaTest:.1,cells:6,order:3,minPx:10,dither:d});{let e=this.flora.mesh.material;e.depthWrite=!0,e.uniforms.uGrade.value.copy(wf(-.15)),d&&e.uniforms.uLift.value.set(.16,8,26)}this.scene.add(this.flora.mesh)}buildSky(e){let t=ru(808);this.cloudData=[],this.puffData=[];let n=e.planets.length?e.planets[e.planets.length-1].s1+80:400;for(let e=-20;e<n;e+=16+t()*14)this.cloudData.push({s:e,lat:(t()<.5?-1:1)*(18+t()*36),y:6+t()*9,sz:8+t()*8,cell:Math.floor(t()*2),sp:.15+t()*.25});this.clouds=new af(this.cloudData.length,Md(),this.fog,{anchorY:0,aspect:2,cells:2,order:0});{let e=this.clouds.mesh.material;e.depthWrite=!1}this.puffs=new af(96,ad(),this.fog,{order:7}),this.scene.add(this.clouds.mesh,this.puffs.mesh)}puffLight=[];puffLC=new G(16769720);puff(e,t,n=t?2:1,r){if(n>=2){r!==void 0&&this.puffLC.setHex(r);for(let t=0;t<6&&!(this.puffLight.length>=24);t++){let n=t/6*Math.PI*2+Math.random()*.5,r=.9+Math.random()*.8;this.puffLight.push({x:e.x,y:e.y+.15,z:e.z,vx:Math.cos(n)*r,vy:1.6+Math.random()*1.4,vz:Math.sin(n)*r,life:1,sz:.22+Math.random()*.12})}}let i=n>=2?10:n===1?7:4;for(let n=0;n<i;n++){let r=n/i*Math.PI*2+Math.random()*.4,a=1.4+Math.random()*1.6;if(this.puffData.length>=96)continue;let o=this.puffPool.pop()??{x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,sz:0};o.x=e.x,o.y=e.y+.05,o.z=e.z,o.vx=Math.cos(r)*a,o.vy=.8+Math.random()*1.2,o.vz=Math.sin(r)*a,o.life=1,o.sz=(t?.32:.24)+Math.random()*.12,this.puffData.push(o)}}updateSky(e,t,n){let r=performance.now()/1e3,i=Math.min(.05,this.puffT?r-this.puffT:.016);if(this.puffT=r,this.clouds){this.cloudC.setRGB(.42+.58*t,.4+.55*t,.42+.45*t);let r=0;for(let i of this.cloudData){if(i.s<e-25||i.s>e+160)continue;let a=Q(i.s+n*i.sp,i.y,this.tmpV),o=_f(i.s,gf);a.x+=-o.z*i.lat,a.z+=o.x*i.lat,this.clouds.set(r++,a.x,a.y,a.z,i.sz,this.cloudC,.55+.35*t,0,i.cell)}this.clouds.commit(r)}if(this.puffs){let e=this.tmpC.setRGB(.28,.22,.17),t=0,n=this.puffData,r=0;for(let a=0;a<n.length;a++){let o=n[a];o.life-=i*1.8,o.life<=0?this.puffPool.push(o):(o.vy-=4*i,o.x+=o.vx*i,o.y+=o.vy*i,o.z+=o.vz*i,o.vx*=.9,o.vz*=.9,this.puffs.set(t++,o.x,o.y,o.z,o.sz*(1.4-o.life*.4),e,o.life*.75),n[r++]=o)}n.length=r;let a=this.puffLight,o=0;for(let e=0;e<a.length;e++){let n=a[e];n.life-=i*1.5,!(n.life<=0)&&(n.vy-=2.2*i,n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i,n.vx*=.94,n.vz*=.94,t<96&&this.puffs.set(t++,n.x,n.y,n.z,n.sz*(.6+.6*n.life),this.puffLC,n.life*.9),a[o++]=n)}a.length=o,this.puffs.commit(t)}}updateFlora(e,t,n,r,i){if(!this.flora)return;this.floraTint.setHex(mu===`clocks`?11582654:mu===`last`?16774888:16445664),this.flora.mesh.material.uniforms.uViewH.value=window.innerHeight;let a=t-30,o=t+140,s=0,c=performance.now()/1e3;for(let l of this.floraData){let u=e.planets[l.p],d=u&&u.s1>a&&u.s0<o?Math.min(1,Math.max(0,(u.lit*(.5+.5*n)-.12)/.6)):0;if(l.at<0&&d>.3?l.at=c+l.ph/6.28*.35:l.at>=0&&d<.08&&(l.at=-1),l.g=d,l.at<0||c<l.at)continue;let f=c-l.at,p=Math.max(0,Math.min(1,(t-u.s1-1.5)/7));if(p>=.999)continue;let m=l.s*df(f)*(1+i*.03);this.flora.set(s++,l.x,l.y-m*.06,l.z,m,this.floraTint,Math.min(1,f/.35)*(1-p),Math.sin(r*1.3+l.ph)*.06+ff(f)*1.5,l.cell)}this.flora.commit(s)}buildFlowers(e){let t=e.finalPlanet;if(!t)return;let n=ru(t.seed);this.flowers=new af(900,Pd(),this.fog,{anchorY:.5,alphaTest:.25,cells:4,order:4}),this.flowers.mesh.material.uniforms.uGrade.value.copy(wf(0));{let e=this.flowers.mesh.material;e.transparent=!1,e.depthWrite=!0}this.flowerGlow=new af(900,ad(),this.fog,{additive:!0,order:6});let r=_f(t.sc),i=new U(-r.z,0,r.x),a=mf(t);for(let e=0;e<900;e++){let r=n()*2-1,o=Math.sign(r)*Math.abs(r)**1.7*.9-1.5/t.r,s=(n()*2-1)*.85;if(o*o+s*s>.85){e--;continue}let c=o*t.r+1.5,l=s*mf(t);if(Math.abs(c)<1.5&&l>-1&&l<3.2){e--;continue}let u=Q(t.sc+o*t.r,t.cy+t.ry*Math.sqrt(Math.max(0,1-o*o-s*s))-.04);u.addScaledVector(i,s*a),this.flowerData.push({x:u.x,y:u.y,z:u.z,d:0,s:.7+n()*.6,cell:Math.floor(n()*4)})}this.scene.add(this.flowers.mesh,this.flowerGlow.mesh)}buildTitle(){let e=[],t=ru(5);[[0,2.6,0],[10,3.4,1.5],[21,2.4,-.5],[30,4.2,2.2],[42,2.8,.4],[52,3.6,2.8],[64,3,-1]].forEach(([n,r,i],a)=>e.push({i:a,s0:n-r*.9,s1:n+r*.9,sc:n,r,ry:r*.8,cy:i-r*.8,top:i,hue:0,lit:a===0?.5:0,section:0,kind:`calm`,gapAfter:`normal`,seed:Math.floor(t()*1e9),friend:-1}));let n={planets:e,finalPlanet:void 0,notes:[],friends:[],bells:[]};return this.build(n),this.titlePlanets=e,e}setAtmosphere(e,t,n,r,i,a,o){let s=this.skyMat.uniforms;s.uTop.value.copy(e),s.uBottom.value.copy(t),s.uGlow.value.copy(n),s.uGlowAt.value.copy(r),s.uStatic.value=i,s.uTime.value=o,this.fog.fogColor.value.copy(t).lerp(e,.35),this.scene.fog.color.copy(this.fog.fogColor.value);{let e=Math.max(0,Math.min(1,1-a/.66));this.tmpC.setHex(mu===`clocks`?7237762:8023650).lerp(this.spireLit.setHex(mu===`clocks`?12896476:14732720),e);for(let e of this.spires)e.material.color.copy(this.tmpC)}this.postMat.uniforms.uSepia.value=a,this.postMat.uniforms.uScratch.value=(.35+i)*this.scratch,this.postMat.uniforms.uTime.value=o}ev=new U;edgeFade(e){let t=this.ev.copy(e.foot);t.y+=e.size*.45,t.applyMatrix4(this.camera.matrixWorldInverse);let n=-t.z;if(n<.1)return 1;let r=Sd[e.kind]*e.size*.5*this.camera.projectionMatrix.elements[0]/n;t.applyMatrix4(this.camera.projectionMatrix);let i=t.x-r,a=Math.min(1,Math.max(0,(-.9-i)/(r+.1)));return a*a*(3-2*a)}updatePlanets(e,t,n,r,i,a,o,s=!1){let c=e=>e.i;if(!this.planets||!this.litAttr)return;let l=this.tmpC,u=0,d=0,f=t-40,p=t+170,m=this.litAttr.count,h=this.planets.instanceMatrix.array,g=this.outlines.instanceMatrix.array,_=e.planets,v=this.pMat;for(let e=0;e<_.length;e++){let i=_[e];if(i.s1<f||i.s0>p||d>=m)continue;let s=i.lit*n;for(let t=0,n=e*16,r=d*16;t<16;t++){let e=v[n+t];h[r+t]=e,g[r+t]=e}if(this.seedAttr.setX(d,this.pSeed[e]),this.botAttr.setX(d,this.pBottom[e]),this.fadeAttr.setX(d,o?1-Math.max(0,Math.min(1,o(i,e))):Math.max(0,Math.min(1,(t-i.s1-1.5)/7))),this.planets.setColorAt(d,xu(r(i,e),s,l)),this.litAttr.setX(d,s),d++,s>.05&&u<this.glows.max-2){let t=mf(i),n=Q(i.sc,i.cy+i.ry*.25,this.tmpV);l.setHex(r(i,e)).lerp(Af,.5).multiplyScalar(1),this.glows.set(u++,n.x,n.y,n.z,(Math.min(i.r,t*1.6)*2+3)*(1+a*.03),l,.17*s)}}this.planets.count=this.outlines.count=d,this.planets.instanceMatrix.needsUpdate=this.outlines.instanceMatrix.needsUpdate=!0,this.planets.instanceColor.needsUpdate=!0,this.litAttr.needsUpdate=this.seedAttr.needsUpdate=this.botAttr.needsUpdate=this.fadeAttr.needsUpdate=!0;let y=performance.now()/1e3,b=this.propVis;b.length=0;let x=this.camera.position;for(let r of this.props){let a=e.planets[r.planet];if(!a||a.s1<f||a.s0>p)continue;let d=Math.min(1,a.lit*n*1.2),m=o?1-Math.max(0,Math.min(1,o(a,c(a)))):Math.max(0,Math.min(1,(t-a.s1-1.5)/7));s&&(m=Math.max(m,this.edgeFade(r))),!(m>=.999)&&(!r.on&&d>.35&&(r.on=!0,r.popAt=y),r.d=1-m,b.push(r),r.light&&d>.05&&m<.6&&u<this.glows.max&&(l.setHex(16765850),this.glows.set(u++,r.light.x,r.light.y,r.light.z,(.9+.2*Math.sin(i*3+r.planet))*r.size*.45,l,.7*d*(1-m/.6))))}if(this.propBB&&this.shadows){for(let e of b){let t=e.foot.x-x.x,n=e.foot.y-x.y,r=e.foot.z-x.z;e.cd=t*t+n*n+r*r}b.sort(jf);let t=0;for(let r of b){let i=e.planets[r.planet],o=Math.min(1,i.lit*n*1.2),s=r.popAt<0?9:y-r.popAt,c=df(s),u=r.on?a*.012:0;l.setScalar(.3+.7*o),this.propBB.set(t,r.foot.x,r.foot.y,r.foot.z,r.size*c*(1+u),l,r.d,r.rot+ff(s),r.cell);let d=Sd[r.kind]*r.size;this.shadows.set(t,r.ground,r.n,r.t,d*.62+.25,d*.32+.3,.42*r.d*r.d*c),t++}this.propBB.commit(t),this.shadows.commit(t)}let S=performance.now()/1e3;for(let r of this.stickers){let i=e.planets[r.planet];if(!i)continue;let s=i.s1>=f&&i.s0<=p;if(r.sp.visible=s,!s)continue;let l=o?1-Math.max(0,Math.min(1,o(i,c(i)))):Math.max(0,Math.min(1,(t-i.s1-1.5)/7));r.fade.value=l,r.sp.visible=l<.999;let u=Math.min(1,i.lit*n*1.2);!r.on&&u>.35&&(r.on=!0,r.popAt=S);let d=r.popAt<0?1:df(S-r.popAt),m=r.on?a*.015:0;r.sp.scale.set(r.sx*d*(1-m*.6),r.sy*d*(1+m),1)}if(this.glows.commit(u),this.rings){let t=this.rings.geometry.attributes.color;for(let r of this.ringOf){let i=e.planets[r.planet].lit*n;l.setRGB(.1,.08,.06).lerp(Af,i);for(let e=0;e<r.n;e++)t.setXYZW(r.start+e,l.r,l.g,l.b,.55+.35*i)}t.needsUpdate=!0}if(this.threads){let t=this.threads.geometry.attributes.color,r=this.threadSeg;for(let i=0;i<e.planets.length-1;i++){let o=e.planets[i],s=e.planets[i+1];if(o.s1<f||o.s0>p)continue;let c=Math.max(0,Math.min(o.lit,s.lit)*n-.25)/.75;for(let e=0;e<r;e++)t.setXYZW(i*r+e,1,.9,.72,c*(.42+.12*a))}t.needsUpdate=!0}}updateDrifts(e){this.gearAngle+=this.gearSpin*.016;for(let e of this.gears)e.sprite.material.rotation=this.gearAngle*e.dir*e.speed;for(let t of this.drifts)t.sprite.material.rotation=Math.sin(e*.2+t.phase)*.4+e*t.spin,t.sprite.position.set(t.base.x,t.base.y+Math.sin(e*.5+t.phase)*.4,t.base.z)}setDotPose(e){e!==this.dotPose&&(this.dotPrev.material.map=ld(this.dotPose),this.dotPrev.material.needsUpdate=!0,this.poseAt=performance.now(),this.dotPose=e,this.dotSprite.material.map=ld(e),this.dotSprite.material.needsUpdate=!0)}tickPose(){let e=Math.min(1,(performance.now()-this.poseAt)/160),t=this.dotSprite.visible?this.dotSprite.material.opacity:0,n=e<1&&t>.01;this.dotPrev.visible=n,n&&(this.dotPrev.material.opacity=t*(1-e)*(1-e),this.dotPrev.scale.copy(this.dotSprite.scale))}updateNotes(e,t,n,r,i,a){if(!this.notes)return;let o=0,s=e.notes;for(let e=0;e<s.length;e++){let c=s[e];if(c.taken||Math.abs(c.s-t)>150)continue;let l=Q(c.s,c.y+Math.sin(n*2.6+e)*.12,this.tmpV);this.notes.set(o++,l.x,l.y,l.z,.75*(1+r*.18),i,a,Math.sin(n*1.7+e)*.25)}this.notes.commit(o)}updateParticles(e,t,n,r,i){let a=this.dustPos,o=this.dustVel,s=(1-n)*6,c=this.tmpC,l=a.length/3,u=.12+.45*(1-n);c.setRGB(.85,.76,.6);for(let n=0;n<l;n++){let i=n*3;a[i]+=o[i]*s*t,a[i+1]+=(r*.2+o[i+1]*s)*t,a[i+2]+=o[i+2]*s*t;let l=a[i]-e.x,d=a[i+2]-e.z;l>30?a[i]-=60:l<-30&&(a[i]+=60),d>20?a[i+2]-=80:d<-60&&(a[i+2]+=80),a[i+1]>e.y+20?a[i+1]-=32:a[i+1]<e.y-12&&(a[i+1]+=32),this.dust.set(n,a[i],a[i+1],a[i+2],.16+n%3*.05,c,u*(.5+n%5*.12))}this.dust.commit(l);let d=this.flyPos,f=d.length/3,p=Math.max(0,n-.2)/.8;c.setRGB(1,.78,.45).lerp(Mf,i*.6);for(let n=0;n<f;n++){let i=n*3;d[i+1]+=(.6+r*.15+n%4*.15)*t,d[i]+=Math.sin(d[i+1]*.7+n)*t*.3;let a=d[i]-e.x,o=d[i+2]-e.z;a>25?d[i]-=50:a<-25&&(d[i]+=50),o>15?d[i+2]-=70:o<-55&&(d[i+2]+=70),d[i+1]>e.y+16?d[i+1]-=24:d[i+1]<e.y-8&&(d[i+1]+=24);let s=.6+.4*Math.sin(d[i+1]*3+n);this.flies.set(n,d[i],d[i+1],d[i+2],.32+n%3*.08,c,p*s*.8)}this.flies.commit(p>.01?f:0)}addStar(e,t,n){this.starCount>=600||(this.starPos.push(e,t,n),this.starCount++)}updateStars(e,t){let n=this.tmpC;for(let r=0;r<this.starCount;r++)n.setRGB(1,.95,.85).lerp(Nf,r%3/3),this.stars.set(r,this.starPos[r*3],this.starPos[r*3+1],this.starPos[r*3+2],1.1+r%4*.3,n,e*(.6+.4*Math.sin(t*2+r)));this.stars.commit(e>.01?this.starCount:0)}updateFlowers(e,t,n,r,i,a){if(!this.flowers||!this.flowerGlow)return;let o=this.tmpC.setRGB(1,1,1),s=Pf,c=0,l=this.flowerData;for(let u=0;u<l.length;u++){let d=l[u],f=+(Math.hypot(d.x-e,d.z-t)<n);d.d+=(f-d.d)*.08;let p=d.d*d.s*.95*(1+r*.12);this.flowers.set(u,d.x,d.y,d.z,p,o,1,Math.sin(i*1.5+u)*.08,d.cell),u%2==0&&d.d>.05&&this.flowerGlow.set(c++,d.x,d.y+p*.62,d.z,.55*d.d,s,a*d.d*(.6+.4*Math.sin(i*2+u)))}this.flowers.commit(this.flowerData.length),this.flowerGlow.commit(c)}setConstellation(e,t){let n=this.constLine.geometry.attributes.position;e.slice(0,10).forEach((e,t)=>n.setXYZ(t,e.x,e.y,e.z)),n.needsUpdate=!0,this.constLine.geometry.setDrawRange(0,Math.min(10,e.length)),this.constMat.opacity=t}pulse(e,t,n=6){let r=this.pulseRings.find(e=>!e.visible)??this.pulseRings[0];r.visible=!0,r.position.copy(e),r.position.y+=.05,r.userData={age:0,size:n},r.material.color.setHex(t)}updatePulses(e){for(let t of this.pulseRings){if(!t.visible)continue;let n=t.userData;n.age+=e;let r=n.age/.9;r>=1?t.visible=!1:(t.scale.setScalar(.5+r*n.size),t.material.opacity=.45*(1-r)*(1-r)/Math.sqrt(Math.max(1,n.size/8)))}}hiq(){if(this.qLock=!0,this.qLevel=0,this.rtScale=1,this.rt.samples!==4){let e=this.rt;this.rt=new Mt(4,4,{colorSpace:Re,samples:4}),this.postMat.uniforms.tScene.value=this.rt.texture,e.dispose()}this.resize()}qLock=new URLSearchParams(location.search).has(`fixedq`);born=performance.now();winT=0;winN=0;qLevel=0;adapt(){let e=performance.now();if(e-this.born<2500)return;if(!this.winT){this.winT=e,this.winN=0;return}this.winN++;let t=e-this.winT;if(t<1500||this.winN<5)return;let n=t/this.winN;if(this.winT=e,this.winN=0,!(n<24||this.qLevel>=3||this.qLock)){if(this.qLevel++,this.qLevel===1&&this.rt.samples>0){let e=this.rt;this.rt=new Mt(4,4,{colorSpace:Re,samples:0}),this.postMat.uniforms.tScene.value=this.rt.texture,e.dispose()}else this.rtScale=this.qLevel===2?.75:.6;this.resize()}}precompile(){let e=[];this.scene.traverse(t=>{t.visible||=(e.push(t),!0)}),this.renderer.setRenderTarget(this.rt),this.renderer.compile(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.compile(this.postScene,this.postCam);for(let t of e)t.visible=!1}setVeil(e,t,n,r){let i=this.postMat.uniforms;i.uVeil.value=e,i.uVeilAt.value.set(t,n),i.uVeilR.value=r}render(){this.tickPose(),this.adapt(),this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam)}},If=.9,Lf=-(1-zd-.5),Rf=class{ghost;solid;crack;glow;motes;notes;v=new U;c=new G;rise=[];shards=[];constructor(e,t,n){let r=Math.max(1,n.reduce((e,t)=>e+t.slots.length,0));this.glow=new af(r,ad(),t,{additive:!0,order:5}),this.ghost=new af(r,Bd(`ghost`),t,{anchorY:Lf,aspect:2,order:6}),this.solid=new af(r,Bd(`solid`),t,{anchorY:Lf,aspect:2,order:6,alphaTest:.05}),this.crack=new af(r,Bd(`crack`),t,{anchorY:Lf,aspect:2,order:6,alphaTest:.05}),this.motes=new af(64,ad(),t,{order:7}),this.notes=new af(24,sd(),t,{order:8}),e.add(this.glow.mesh,this.ghost.mesh,this.solid.mesh,this.crack.mesh,this.motes.mesh,this.notes.mesh)}plant(e,t){let n=Q(t===`crack`?e.ps:e.s,t===`crack`?e.py:e.y,this.v);t!==`crack`&&(this.rise.length>=24&&this.rise.shift(),this.rise.push({x:n.x,y:n.y+.5,z:n.z,age:0,tint:t===`perfect`?1:.7}))}crumble(e){let t=Q(e.ps,e.py,this.v);for(let e=0;e<6;e++)this.shards.length>=64&&this.shards.shift(),this.shards.push({x:t.x+(Math.random()-.5)*1.1,y:t.y-.1,z:t.z+(Math.random()-.5)*.3,vx:(Math.random()-.5)*1.2,vy:Math.random()*.8,vz:(Math.random()-.5)*.6,age:0,r:.16+Math.random()*.12})}update(e,t,n,r,i,a,o,s){let c=this.c,l=0,u=0,d=0,f=0;for(let r of e)if(!(r.s1<t-12||r.s0>t+150))for(let e of r.slots){let r=Math.max(0,Math.min(1,(t-e.s-1.5)/7));if(r>=1)continue;if(e.state===`empty`){let t=e.t-n,i=+(t<a*1.2&&t>-a*.4),s=n>e.t+a*.5?Math.min(1,(n-e.t-a*.5)/(a*.8)):0;if(s>=1)continue;let u=Q(e.s,e.y,this.v);c.setRGB(1,1,1),this.ghost.set(l++,u.x,u.y,u.z,If*(1+.06*o+.08*i),c,(.5+.18*o+.32*i)*(1-s)*(1-r)),i&&(c.setRGB(1,.92,.75),this.glow.set(f++,u.x,u.y,u.z,1.6,c,.12*(1-s)));continue}let p=n-e.at,m=Math.min(1,p/.14),h=m<1?.6+.4*m+.25*Math.sin(m*Math.PI):1;if(e.state===`crack`){let t=Math.max(0,(p-i)/.45);if(t>0&&!e.gone&&(e.gone=!0,this.crumble(e)),t>=1)continue;let n=Q(e.ps,e.py-t*t*1.4,this.v);c.setRGB(.82+.18*s,.78+.16*s,.72+.1*s),this.crack.set(d++,n.x,n.y,n.z,If*h*(1-.3*t),c,(1-t)*(1-r),t*.6);continue}let g=Q(e.s,e.y,this.v),_=e.state===`perfect`,v=Math.max(0,1-p/.6);c.setRGB(1,1,1).multiplyScalar(_?1:.72),this.solid.set(u++,g.x,g.y,g.z,If*h*(1+.05*o),c,(_?1:.78)*(1-r)),c.setRGB(1,.86,.6),this.glow.set(f++,g.x,g.y-.05,g.z,(_?2.6:1.7)*(1+.6*v+.08*o),c,((_?.45:.22)+.4*v)*(1-r))}this.ghost.commit(l),this.solid.commit(u),this.crack.commit(d),this.glow.commit(f);let p=0;c.setRGB(1,.9,.7);for(let e of this.rise){if(e.age+=r,e.age>1.3)continue;let t=1-e.age/1.3;this.notes.set(p++,e.x,e.y+e.age*1.6,e.z,.7*(.8+.2*e.tint),c,t*e.tint,Math.sin(e.age*5)*.25)}this.rise=this.rise.filter(e=>e.age<=1.3),this.notes.commit(p);let m=0;c.setRGB(.25,.2,.16);for(let e of this.shards)e.age+=r,!(e.age>.9)&&(e.vy-=6*r,e.x+=e.vx*r,e.y+=e.vy*r,e.z+=e.vz*r,this.motes.set(m++,e.x,e.y,e.z,e.r,c,.8*(1-e.age/.9)));this.shards=this.shards.filter(e=>e.age<=.9),this.motes.commit(m)}},zf=class{notes;glow;c=new G;live=[];constructor(e,t){this.glow=new af(48,ad(),t,{additive:!0,order:6}),this.notes=new af(48,sd(),t,{order:8}),e.add(this.glow.mesh,this.notes.mesh)}emit(e,t){this.live.length>=48&&this.live.shift(),this.live.push({from:e,age:0,col:t,side:Math.random()<.5?-1:1})}update(e){let t=0,n=this.c;for(let r of this.live){if(r.age+=e,r.age>1.1)continue;let i=1-r.age/1.1,a=Math.sin(Math.min(1,r.age/.35)*Math.PI)*.35,o=r.from.x+r.side*r.age*.25,s=r.from.y+.6+r.age*1.3+a,c=r.from.z;n.setHex(r.col),this.glow.set(t,o,s,c,1.6,n,.75*i),n.setRGB(1,1,1).lerp(this.c.setHex(r.col),.35),this.notes.set(t++,o,s,c,.9,n,i,Math.sin(r.age*6)*.3)}this.live=this.live.filter(e=>e.age<=1.1),this.notes.commit(t),this.glow.commit(t)}},Bf=class{ctx;out;constructor(e,t){this.ctx=e,this.out=t}chime(e,t=.18,n=1.2,r=!1){let i=this.ctx.currentTime;for(let[a,o]of[[1,1],[2,.35],[3.01,.12]]){let s=this.ctx.createOscillator(),c=this.ctx.createGain();s.type=`sine`,s.frequency.value=e*a,r?(c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(t*o,i+n*.9),c.gain.linearRampToValueAtTime(0,i+n)):(c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(t*o,i+.008),c.gain.exponentialRampToValueAtTime(1e-4,i+n/a)),s.connect(c).connect(this.out),s.start(i),s.stop(i+n+.05)}}jump(){this.blip(660,880,.05,.12)}land(e){if(e){let[e,t]=Tu().land;this.chime(e,.1,.6),this.chime(t,.06,.5)}else this.blip(220,180,.05,.08)}note(e,t=1){let n=Tu().notes,r=n[e%n.length];this.chime(r,.26*t,.55),this.pluck(r*2,.12*t)}pluck(e,t){let n=this.ctx.currentTime,r=this.ctx.createOscillator(),i=this.ctx.createGain();r.type=`triangle`,r.frequency.value=e,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(t,n+.004),i.gain.exponentialRampToValueAtTime(1e-4,n+.18),r.connect(i).connect(this.out),r.start(n),r.stop(n+.2)}dash(){this.blip(300,1400,.07,.16)}dbl(){this.blip(880,1320,.06,.12)}warn(){this.blip(180,150,.06,.09)}noise(){this.blip(140,70,.09,.3),this.blip(90,60,.06,.4)}echo(e){let t=e?Tu().echoOn:Tu().echoOff;this.chime(t,e?.13:.07,.7),e&&[190,380].forEach((e,n)=>setTimeout(()=>this.chime(t,.06/(n+1),.6),e))}sing(e,t,n=1,r=0){let i=this.ctx.currentTime+r;if(t===`crack`){this.blipAt(i,e*.5,e*.45,.07*n,.14),this.blipAt(i,1900,900,.025*n,.06);return}let a=(t===`perfect`?.16:t===`good`?.09:.075)*n,o=t===`echo`?.9:t===`perfect`?1.3:.9;for(let[t,n]of[[1,1],[2,.3],[3.01,.08]]){let r=this.ctx.createOscillator(),s=this.ctx.createGain();r.type=`sine`,r.frequency.value=e*t,s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(a*n,i+.01),s.gain.exponentialRampToValueAtTime(1e-4,i+o/t),r.connect(s).connect(this.out),r.start(i),r.stop(i+o+.05)}let s=this.ctx.createOscillator(),c=this.ctx.createGain(),l=this.ctx.createBiquadFilter(),u=this.ctx.createOscillator(),d=this.ctx.createGain();s.type=`triangle`,s.frequency.value=e,l.type=`lowpass`,l.frequency.value=e*3,u.frequency.value=5.2,d.gain.value=e*.006,u.connect(d).connect(s.frequency);let f=a*(t===`echo`?.55:.45),p=o*.9;c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(f,i+.06),c.gain.setTargetAtTime(0,i+.12,p/4),s.connect(l).connect(c).connect(this.out),s.start(i),u.start(i),s.stop(i+p+.3),u.stop(i+p+.3)}voice(e,t,n=1,r=0){let i=this.ctx,a=i.currentTime+r,o={reed:{type:`sawtooth`,lp:2.2,a:.04,d:.8,v:.05,vib:.005,parts:[[1,1]]},hum:{type:`sine`,lp:4,a:.09,d:1,v:.11,vib:.004,parts:[[1,1],[2,.18]]},bass:{type:`triangle`,lp:3,a:.02,d:.9,v:.12,vib:0,parts:[[1,1],[2,.25]]},flute:{type:`triangle`,lp:2.6,a:.07,d:.75,v:.075,vib:.009,parts:[[1,1]]},glass:{type:`sine`,lp:8,a:.005,d:1.1,v:.06,vib:0,parts:[[1,1],[2.76,.35],[5.4,.12]]},bell:{type:`sine`,lp:8,a:.004,d:1.2,v:.07,vib:0,parts:[[1,1],[2,.4],[3.01,.15]]},whistle:{type:`sine`,lp:6,a:.05,d:.6,v:.045,vib:.012,parts:[[1,1]]}}[t],s=i.createGain(),c=i.createBiquadFilter();c.type=`lowpass`,c.frequency.value=Math.min(16e3,e*o.lp);let l=o.v*n;s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(l,a+o.a),s.gain.setTargetAtTime(0,a+o.a+.05,o.d/3.5),c.connect(s).connect(this.out);for(let[t,n]of o.parts){let r=i.createOscillator(),s=i.createGain();if(r.type=o.type,r.frequency.value=e*t,s.gain.value=n,o.vib){let n=i.createOscillator(),s=i.createGain();n.frequency.value=4.6+t*.3,s.gain.value=e*t*o.vib,n.connect(s).connect(r.frequency),n.start(a),n.stop(a+o.d+.6)}r.connect(s).connect(c),r.start(a),r.stop(a+o.d+.6)}}blipAt(e,t,n,r,i){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=`triangle`,a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(n,e+i),o.gain.setValueAtTime(r,e),o.gain.exponentialRampToValueAtTime(1e-4,e+i),a.connect(o).connect(this.out),a.start(e),a.stop(e+i+.02)}bell(){let[e,t]=Tu().bell;this.chime(e,.22,2.6),this.chime(t,.1,2)}blip(e,t,n,r){let i=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=`triangle`,a.frequency.setValueAtTime(e,i),a.frequency.exponentialRampToValueAtTime(t,i+r),o.gain.setValueAtTime(n,i),o.gain.exponentialRampToValueAtTime(1e-4,i+r),a.connect(o).connect(this.out),a.start(i),a.stop(i+r+.02)}},Vf=`echo.lang`,Hf=[];function Uf(){try{let e=localStorage.getItem(Vf);if(e===`both`||e===`zh`||e===`en`)return e}catch{}return`en`}var Wf=Uf(),Gf=()=>{document.body.classList.remove(`lang-both`,`lang-zh`,`lang-en`),document.body.classList.add(`lang-${Wf}`),document.documentElement.lang=Wf===`en`?`en`:`zh-Hans`};Gf();var Kf=()=>Wf;function qf(e){Wf=e;try{localStorage.setItem(Vf,e)}catch{}Gf(),Hf.forEach(t=>t(e))}var Jf=e=>{Hf.push(e)},Yf=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Xf=e=>`<span class="bi"><span class="zh" lang="zh-Hans">${Yf(e.zh)}</span><span class="en" lang="en">${Yf(e.en)}</span></span>`,Zf=e=>`<span class="bi inline"><span class="zh" lang="zh-Hans">${Yf(e.zh)}</span><span class="en" lang="en">${Yf(e.en)}</span></span>`,Qf=(e,t=` · `)=>Wf===`zh`?e.zh:Wf===`en`?e.en:`${e.zh}${t}${e.en}`,$f=1.7,ep=(e,t)=>{let n=Array.from(e).sort((e,t)=>e-t);return n[Math.min(n.length-1,Math.max(0,Math.floor(t*n.length)))]??0};function tp(e,t,n,r){let i=ru(Math.round(e.bpm*777+e.duration)),a=n.airtime,o=n.endTime,s=e.beats,c={hold:Math.max(12,o*.1),double:Math.max(22,o*.21),dash:Math.max(32,o*.32),noise:Math.max(42,o*.43)};if(r)for(let e of Object.keys(c))r.kinds.includes(e)?r.unlock?.[e]!==void 0&&(c[e]=r.unlock[e]):c[e]=1/0;let l=r?.holdGap??[22,12],u=(e,t)=>Math.max(0,Math.min(1,(t-c[e])/Math.max(20,o*.25))),d=t=>Math.max(0,Math.min(e.onset.length-1,Math.round(t*e.fps))),f=(e,t,n)=>{let r=0;for(let i=d(t-n);i<=d(t+n);i++)r=Math.max(r,e[i]);return r},p=(t,n)=>{let r=0,i=0;for(let a=d(t);a<=d(n);a++)r+=Math.max(0,e.onset[a]),i++;return r/Math.max(1,i)},m=0;for(let t=0;t<e.onset.length;t++)m+=Math.max(0,e.onset[t]);let h=m/Math.max(1,e.onset.length)||1e-6,g=ep(e.high,.95)||1e-6,_=e.nb,v=t=>{let n=d(t-a*.4),r=d(t+a*.4),i=0,o=0;for(let t=n;t<=r;t+=2){let n=0,r=0;for(let i=0;i<_;i++){let a=Math.max(1e-6,Math.abs(e.spec[t*_+i]??0));n+=Math.log(a),r+=a}i+=Math.exp(n/_)/(r/_||1),o++}return o?i/o:0},y=e=>{let t=[];for(let r of s){let i=n.sAt(r);i>e.s0+.3&&i<e.s1-.3&&t.push(r)}let r=n.beatsPerJump;return t.filter((e,t)=>t%r===0)},b=[],x=[],S=[],C=[],w=[],T=new Set(n.friends.map(e=>e.planet)),E={hold:-99,double:-99,dash:-99,noise:-99},D=(e,t)=>a*(e===`hold`?l[0]-(l[0]-l[1])*u(e,t):16-10*u(e,t)),O=[];for(let e=3;e<o;e+=a)O.push(v(e));let k=ep(O,.6);for(let o of n.planets){if(o.i<2||o===n.finalPlanet||T.has(o.i))continue;let l=y(o),d=l.length;if(d<3)continue;let m=new Set,_=e=>{let t=n.sAt(e);return ou(o,t)??o.top};if(l[1]>=c.hold&&d>=4&&l[1]-E.hold>=D(`hold`,l[1])){let e=d===4?2:Math.min(d-3,2+ +(d>=6&&i()<.5)),a=l[1],s=l[1+e],c=Pl(t.energy,t.rate,a),u=Pl(t.energy,t.rate,s);if(p(a,s)/h<.95&&Math.abs(u-c)<.3&&Pl(t.energy,t.rate,(a+s)/2)>.15||!b.length||r?.holdGap&&a-E.hold>D(`hold`,a)*1.6){let r=n.sAt(a),i=n.sAt(s),c=[],l=t.beatPeriod/4,u=0;for(let e=a;e<=s+.001;e+=l,u++){let t=n.sAt(e);c.push({s:t,y:(ou(o,t)??o.top)+$f+.25*Math.sin((t-r)*.9),taken:!1,on:u%2==0})}b.push({t0:a,t1:s,s0:r,s1:i,planet:o.i,dots:c,state:`idle`,first:!b.length});for(let t=1;t<=1+e;t++)m.add(t);E.hold=s,w.push({t:a-.02,act:`press`},{t:s+.05,act:`release`})}}for(let r=1;r<=d-(o.gapAfter===`sung`?4:3)&&l[r]>=c.double;r++){if(m.has(r)||m.has(r+1)||m.has(r+2)||l[r]-E.double<D(`double`,l[r]))continue;let i=t.strongOnsets.find(e=>Math.abs(e.t-l[r])<.1),c=(s.indexOf(l[r])-e.downbeat)%4==0;if(!(i&&(c||i.s>.7))&&x.length)continue;let u=l[r]+a*1.05,d=n.sAt(u);x.push({t:u,s:d,y:_(l[r])+5,landT:l[r+2],planet:o.i,taken:!1,first:!x.length}),m.add(r),m.add(r+1),m.add(r+2),E.double=l[r],w.push({t:l[r]-.02,act:`press`},{t:l[r]+.1,act:`release`},{t:l[r]+a*.5,act:`press`},{t:l[r]+a*.5+.1,act:`release`});break}for(let t=1;t<=d-2&&l[t]>=c.dash;t++)if(!(m.has(t)||l[t]-E.dash<D(`dash`,l[t]))&&!(f(e.high,l[t],.05)/g<.8&&S.length)){S.push({t:l[t],s:n.sAt(l[t]),y:_(l[t])+.7,planet:o.i,state:`idle`,first:!S.length}),m.add(t),E.dash=l[t],w.push({t:l[t]-.03,act:`dash`});break}for(let e=1;e<=d-3&&l[e]>=c.noise;e++){if(m.has(e)||m.has(e+1)||l[e]-E.noise<D(`noise`,l[e]))continue;let r=(l[e]+l[e+1])/2,a=Pl(t.brightness,t.rate,r);if(v(r)<k*(1-.15*u(`noise`,r))&&a>.45&&C.length)continue;let s=C.length>=3&&i()<.25;C.push({t:r,s:n.sAt(r),y:_(r)+(s?2.35:.55),air:s,planet:o.i,state:`idle`,warned:!1,first:!C.length}),m.add(e),m.add(e+1),E.noise=r,s||w.push({t:l[e]-.02,act:`press`},{t:l[e]+.1,act:`release`});break}}return w.sort((e,t)=>e.t-t.t),{holds:b,accents:x,dashes:S,noises:C,unlock:c,auto:w}}function np(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new Ni(r);return i.colorSpace=Re,i}function rp(){return np(128,128,e=>{let t=7,n=()=>(t=t*16807%2147483647)/2147483647;e.translate(64,64);for(let t=0;t<7;t++)e.save(),e.rotate(n()*Math.PI*2),e.beginPath(),e.moveTo(0,-6),e.lineTo(8+n()*10,-40-n()*14),e.lineTo(-6-n()*6,-30-n()*10),e.closePath(),e.fillStyle=`rgba(${150+n()*40|0},${145+n()*30|0},${140+n()*30|0},0.95)`,e.fill(),e.strokeStyle=`#1a1714`,e.lineWidth=5,e.stroke(),e.restore();e.strokeStyle=`rgba(20,18,16,0.95)`,e.lineWidth=3.5,e.beginPath();for(let t=0;t<26;t++){let r=n()*6.28,i=8+n()*26;t?e.lineTo(Math.cos(r)*i,Math.sin(r)*i):e.moveTo(Math.cos(r)*i,Math.sin(r)*i)}e.stroke();for(let t=0;t<160;t++)e.fillStyle=n()<.5?`rgba(230,225,215,.7)`:`rgba(30,28,26,.7)`,e.fillRect(n()*100-50,n()*100-50,2,2)})}function ip(){return np(128,128,e=>{let t=e.createRadialGradient(64,64,6,64,64,62);t.addColorStop(0,`rgba(255,255,255,0.85)`),t.addColorStop(.55,`rgba(255,255,255,0.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)})}function ap(){return np(128,128,e=>{e.lineJoin=`round`,e.lineCap=`round`;for(let t of[30,62])e.beginPath(),e.moveTo(t,28),e.lineTo(t+32,64),e.lineTo(t,100),e.strokeStyle=`#2a221b`,e.lineWidth=20,e.stroke(),e.strokeStyle=`#ffd98f`,e.lineWidth=11,e.stroke()})}function op(){return np(128,128,e=>{e.beginPath(),e.arc(64,64,48,0,Math.PI*2),e.strokeStyle=`#2a221b`,e.lineWidth=12,e.stroke(),e.strokeStyle=`#fff1c9`,e.lineWidth=6,e.setLineDash([14,9]),e.stroke()})}var sp=class{ribbon;ribbonGlow;marks;noise;rings;noiseInk;noiseGlow;v=new U;c=new G;constructor(e,t,n){let r=Math.max(1,n.holds.reduce((e,t)=>e+t.dots.length,0)+n.accents.length);this.ribbonGlow=new af(r,ad(),t,{additive:!0,order:6}),e.add(this.ribbonGlow.mesh),this.ribbon=new af(r,sd(),t,{order:7}),e.add(this.ribbon.mesh),this.marks=new af(Math.max(1,n.dashes.length),ap(),t,{order:7}),e.add(this.marks.mesh),this.rings=new af(Math.max(1,n.accents.length),op(),t,{order:7}),e.add(this.rings.mesh);let i=Math.max(1,n.noises.length),a=ip();this.noiseInk=new af(i,a,t,{order:6}),e.add(this.noiseInk.mesh),this.noiseGlow=new af(i,a,t,{additive:!0,order:6}),e.add(this.noiseGlow.mesh),this.noise=new af(i,rp(),t,{order:7}),e.add(this.noise.mesh)}update(e,t,n,r,i,a){let o=this.v,s=this.c,c=0,l=0;for(let r of e.holds){if(Math.abs(r.s0-t)>140&&Math.abs(r.s1-t)>140)continue;let e=r.state===`broken`||!!r.locked;r.dots.forEach((t,a)=>{if(t.taken)return;let u=Q(t.s,t.y+(r.locked?Math.sin(n*1.3+a*.6)*.06:e?-.5-.3*Math.sin(a):Math.sin(n*3+a*.6)*.05),o);r.locked&&a%2||(s.setHex(r.locked?11774620:e?7170146:2038318),this.ribbon.set(c++,u.x,u.y,u.z,r.locked?.5:e?.45:.62*(1+i*.12),s,r.locked?.55:e?.4:.95,Math.sin(a)*.3),e||(s.setHex(12568831),this.ribbonGlow.set(l++,u.x,u.y,u.z,1.5,s,.45,0)))})}let u=0;for(let d of e.accents){if(d.taken||Math.abs(d.s-t)>140)continue;let e=d.t-n<r*(a?6:3),f=Q(d.s,d.y+Math.sin(n*2.4)*.15,o),p=d.locked?.35:1;s.setHex(d.locked?10129796:16770976),this.ribbon.set(c++,f.x,f.y,f.z,1*(1+i*.2),s,p,0),this.ribbonGlow.set(l++,f.x,f.y,f.z,(a?4.2:2.6)*(e?1+.3*i:.7),s,(e?.8:.35)*p*p,0),s.setHex(16777215),this.rings.set(u++,f.x,f.y,f.z,1.9+(e?Math.sin(n*8)*.12:0),s,(e?.95:.5)*p,n*.6)}this.ribbon.commit(c),this.ribbonGlow.commit(l),this.rings.commit(u);let d=0;for(let c of e.dashes){if(c.state===`hit`||Math.abs(c.s-t)>140)continue;let e=Math.abs(c.t-n)<r*(a?2:1),l=Q(c.s,c.y,o);s.setHex(c.state===`missed`||c.locked?7827560:16777215),this.marks.set(d++,l.x,l.y,l.z,(e&&!c.locked?1.5:1.15)*(1+i*.15),s,c.locked?.3:c.state===`missed`?.35:1,0)}this.marks.commit(d);let f=0;for(let c of e.noises){if(c.state===`hit`||Math.abs(c.s-t)>140)continue;let e=c.t-n,l=e<r*(a?2:1)&&e>-.2,u=l?(i-.5)*.12:0,d=Q(c.s+u,c.y+(c.air?Math.sin(n*2)*.1:0),o),p=(c.air?2.6:1.8)*(l?1.2:1),m=c.state===`cleared`;s.setHex(2761760),this.noiseInk.set(f,d.x,d.y,d.z,p*1.55,s,m?.1:.55,0);let h=l?.45+.55*i:.18+.1*i;s.setHex(16738901),this.noiseGlow.set(f,d.x,d.y,d.z,p*(l?2:1.6),s,m?0:h,0),s.setHex(l&&i>.5?16769248:11906984),this.noise.set(f++,d.x,d.y,d.z,p*(1+.08*i),s,m?.25:1,n*(c.air?.4:1.5))}this.noise.commit(f),this.noiseInk.commit(f),this.noiseGlow.commit(f)}},cp=e=>(t,n)=>[(t-1)*240/e,n*240/e],lp=(e,t,n=!1)=>({start:e[0],end:e[1],kind:t,contrast:n}),up=cp(90),dp={id:`theme`,title:`Dot's Song`,artist:`Echo original score`,url:`music/dots-song.ogg`,credit:`All music: original scores for Echo. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0), SF2 by FreePats · orchestra (strings, choir, soprano, percussion): Sonatina Symphonic Orchestra by Mattias Westlund and contributors (CC Sampling Plus 1.0) · other instruments: FluidR3_GM by Frank Wen (MIT).`,grid:{bpm:90,first:0,downbeat:0,sections:[lp(up(1,4),`calm`),lp(up(5,30),`build`),lp(up(31,41),`peak`),lp(up(42,53),`peak`),lp(up(54,57),`build`),lp(up(58,61),`peak`),lp(up(62,71),`release`),lp(up(72,81),`release`),lp(up(82,91),`release`,!0),lp(up(92,94),`release`)]}},fp=cp(96),pp={id:`clocks`,title:`The Stopped Clocks`,artist:`Echo original score (chapter 2)`,url:`music/clocks-song.ogg`,credit:`"The Stopped Clocks", original score for Echo chapter 2 (96 BPM, D minor → D major). Instruments: FluidR3_GM by Frank Wen (MIT).`,grid:{bpm:96,first:0,downbeat:0,sections:[lp(fp(1,8),`calm`),lp(fp(9,24),`calm`),lp(fp(25,32),`calm`),lp(fp(33,40),`build`),lp(fp(41,48),`build`),lp(fp(49,56),`peak`),lp(fp(57,64),`peak`),lp(fp(65,67),`release`,!0),lp(fp(68,75),`calm`)]}},mp=cp(120),hp={id:`lastsong`,title:`The Last Song`,artist:`Echo original score (finale)`,url:`music/last-song.ogg`,credit:`"The Last Song", original score for Echo's finale (120 BPM, F minor → Ab major). Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0), SF2 by FreePats · other instruments: FluidR3_GM by Frank Wen (MIT).`,grid:{bpm:120,first:0,downbeat:0,sections:[lp(mp(1,3),`calm`),lp(mp(4,11),`build`),lp(mp(12,19),`peak`),lp(mp(20,27),`peak`),lp(mp(28,30),`release`)]}},gp=[dp],_p=[{id:`ch1`,chapter:1,track:null,mech:{kinds:[`hold`,`double`,`dash`,`noise`]},clocks:!1,bring:`none`,prologueFriend:0,friendSlots:[1,2],endSleep:!1,theme:`light`,sung:{from:.36,chance:.5},chorus:!0,finalAt:232},{id:`ch2`,chapter:2,track:pp,mech:{kinds:[`hold`],unlock:{hold:7},holdGap:[9,5]},clocks:!0,bring:`party`,friendSlots:[3,4,5,6],endSleep:!1,theme:`clocks`,sung:{from:.2,chance:.6},chorus:!0,finalAt:167.5},{id:`fin`,chapter:3,track:hp,mech:{kinds:[]},clocks:!1,bring:`all`,friendSlots:[],endSleep:!1,theme:`last`,sung:{from:0,chance:1,at:[6.5,21],gap:5.5},chorus:!0,fogArc:!0,finalAt:53.9}],vp=`echo.chapter`;function yp(){try{let e=new URLSearchParams(location.search).get(`free`);if(e===`1`)return!0;if(e===`0`)return!1}catch{}return!1}var bp=yp();function xp(){try{return Math.max(1,Math.min(_p.length,Number(localStorage.getItem(vp))||1))}catch{return 1}}function Sp(){return bp?_p.length:xp()}function Cp(e){try{e>xp()&&localStorage.setItem(vp,String(Math.min(_p.length,e)))}catch{}}var wp=Math.PI*2,Tp=59/60*wp;function Ep(e,t,n){let r=[];t.holds.forEach((t,n)=>{let i=e.planets[t.planet],a=Math.min(t.s1+.5,i.s1-.4);r.push({s:a,y:ou(i,a)??i.top,planet:i.i,hold:n,awake:!1,spin:0,minute:Tp})});for(let e of n)r.some(t=>t.planet===e.planet)||r.push({s:e.s,y:e.y,planet:e.planet,hold:-1,awake:!1,spin:0,minute:Tp});return r.sort((e,t)=>e.s-t.s)}var Dp=2.3,Op=Dp*224/128,kp=.78*Dp/1.25,Ap=class{face=[];hour=[];min=[];c=new G;asleep=new G(10130571);lit=new G(16777215);constructor(e,t,n,r){for(let i of t){let t=_f(i.s),a=new U(-t.z,0,t.x),o=r?.planets[i.planet],s=n&&o?n.standAt(o,i.s,-1,.5):Q(i.s,i.y-.1).addScaledVector(a,-1);s.y-=.06;let c=new Lr(new Cr({map:Ld(),color:this.asleep,alphaTest:.1}));c.center.set(.5,.02),c.scale.set(Dp,Op,1),c.position.copy(s),c.renderOrder=5,e.add(c),this.face.push(c),n?.addSticker(c,i.planet,128,224,.02,!0);let l=s.clone();l.y+=Op*Id-.02;for(let t of[!1,!0]){let r=new Lr(new Cr({map:Rd(t),color:this.asleep,depthWrite:!1}));r.scale.set(kp,kp,1),r.position.copy(l),r.renderOrder=t?7:6,e.add(r),(t?this.min:this.hour).push(r),n?.addSticker(r,i.planet,0,0,0,!0)}}}update(e,t,n,r){e.forEach((e,i)=>{if(!(Math.abs(e.s-t)<160))return;let a=0;if(e.awake){e.spin=Math.max(0,e.spin-n),e.minute+=n*(e.spin>0?14:wp/60/Math.max(.2,r));for(let e of[this.face[i],this.hour[i],this.min[i]])e.material.color.lerp(this.lit,Math.min(1,n*2))}else e.racing?(e.minute+=n*(9+5*Math.sin(performance.now()/700+i)),a=Math.sin(performance.now()/40+i)*.08):a=Math.sin(performance.now()/90+i)*.03;this.min[i].material.rotation=-(e.minute+a),this.hour[i].material.rotation=-(11/12*wp+(e.racing&&!e.awake?e.minute/3:e.minute/12))})}wake(e){e.awake||(e.awake=!0,e.spin=.9)}},jp=[`sustain`,`pendulum`,`ink`,`echo`,`dash`,`seeker`,`guard`],Mp=e=>jp.indexOf(e),Np={prologue:[0],ch1:[1,2],ch2:[3,4,5,6]},Pp=e=>Y.party.abilities[e].name,Fp=e=>Y.party.abilities[e].desc,Ip=`echo.friends`,Lp=`echo.friendsV`,Rp=`2`,zp=`echo.party`,Bp=e=>Number.isInteger(e)&&e>=0&&e<7;function Vp(){try{if(localStorage.getItem(Lp)===Rp)return;let e=localStorage.getItem(Ip)!==null,t=Number(localStorage.getItem(`echo.chapter`))||1,n=new Set;(e||t>1)&&(Np.prologue.forEach(e=>n.add(e)),t>=2&&Np.ch1.forEach(e=>n.add(e)),t>=3&&Np.ch2.forEach(e=>n.add(e))),n.size?localStorage.setItem(Ip,JSON.stringify([...n].sort((e,t)=>e-t))):localStorage.removeItem(Ip),localStorage.removeItem(zp),localStorage.setItem(Lp,Rp)}catch{}}Vp();function Hp(){try{let e=JSON.parse(localStorage.getItem(`echo.friends`)??`[]`);return Array.isArray(e)?[...new Set(e.filter(Bp))].sort((e,t)=>e-t):[]}catch{return[]}}function Up(e){if(Bp(e))try{let t=new Set(Hp());t.add(e),localStorage.setItem(Ip,JSON.stringify([...t].sort((e,t)=>e-t))),localStorage.setItem(Lp,Rp)}catch{}}function Wp(){try{let e=JSON.parse(localStorage.getItem(zp)??`null`);return Array.isArray(e)?e.filter(Bp).slice(0,2):[]}catch{return[]}}function Gp(e){try{localStorage.setItem(zp,JSON.stringify(e.slice(0,2)))}catch{}}var Kp={ch2:[{kind:`sustain`,at:.3},{kind:`pendulum`,at:.55},{kind:`seeker`,at:.78}],fin:[{kind:`echo`,at:27.5},{kind:`dash`,at:36.5},{kind:`seeker`,at:45.5}]},qp={sustain:`sustain`,pendulum:`pendulum`,seeker:`seeker`,echo:`echo`,dash:`dash`};function Jp(e,t,n,r,i,a){let o=Kp[i.id];if(!o)return[];let s=t.airtime,c=e.beats,l=t.planets,u=n=>{let r=0,i=e.duration+4;for(let e=0;e<40;e++){let e=(r+i)/2;t.sAt(e)<n?r=e:i=e}return r},d=e=>{let n=[];for(let r of c){let i=t.sAt(r);i>e.s0+.3&&i<e.s1-.3&&n.push(r)}return n.filter((e,n)=>n%t.beatsPerJump===0)},f=(e,n)=>ou(e,t.sAt(n))??e.top,p=new Set(n.holds.map(e=>e.planet)),m=new Set(r.map(e=>e.planet)),h=e=>e.gapAfter===`sung`||l[e.i-1]?.gapAfter===`sung`,g=new Set,_=e=>!!e&&e.i>=2&&e!==t.finalPlanet&&e.gapAfter!==`end`&&e.friend<0&&!p.has(e.i)&&!g.has(e.i)&&!g.has(e.i-1)&&!g.has(e.i+1),v=e=>l.slice().sort((t,n)=>Math.abs(u(t.sc)-e)-Math.abs(u(n.sc)-e)),y=[];for(let i of o){let o=i.at<=1?t.endTime*i.at:i.at,c=Mp(qp[i.kind]),b=a(qp[i.kind]),x=null;if(i.kind===`sustain`)for(let r of v(o)){let a=l[r.i+1];if(!_(r)||r.gapAfter!==`normal`||!a||a===t.finalPlanet||a.friend>=0||p.has(a.i)||h(r)||a.gapAfter===`sung`)continue;let o=d(r),s=d(a);if(o.length<4||s.length<3)continue;let u=o[o.length-3],m=s[1],v=t.sAt(u),y=t.sAt(m),S=f(r,u)+$f,C=f(a,m)+$f,w=[],T=60/e.bpm/4,E=0;for(let e=u;e<=m+.001;e+=T,E++){let n=t.sAt(e),r=(n-v)/Math.max(.1,y-v);w.push({s:n,y:S+(C-S)*r+1.5*Math.sin(Math.PI*r),taken:!1,on:E%2==0})}let D={t0:u,t1:m,s0:v,s1:y,planet:r.i,dots:w,state:`idle`,first:!1,gate:!0,air:!0,locked:!b};n.holds.push(D),b&&n.auto.push({t:u-.02,act:`press`},{t:m+.05,act:`release`}),x={kind:i.kind,friend:c,open:b,s:v,y:S+1.2,planet:r.i,t:u,sEnd:y+.5,state:`idle`,notes:[],hold:D},g.add(r.i),g.add(a.i);break}else if(i.kind===`pendulum`){let e=r.filter(e=>e.hold<0&&!e.racing&&l[e.planet]?.friend<0&&!g.has(e.planet)).sort((e,t)=>Math.abs(u(e.s)-o)-Math.abs(u(t.s)-o))[0];e&&(e.racing=!0,x={kind:i.kind,friend:c,open:b,s:e.s,y:e.y+3.4,planet:e.planet,t:u(e.s),sEnd:e.s+2,state:`idle`,notes:[],clock:e},g.add(e.planet))}else if(i.kind===`seeker`)for(let n of v(o)){if(!_(n)||h(n)||m.has(n.i))continue;let r=d(n);if(r.length<5)continue;let a=[],o=60/e.bpm/2;for(let e=r[1];e<=r[r.length-2]+.001;e+=o){let r=t.sAt(e);a.push({s:r,y:(ou(n,r)??n.top)+.5,taken:!1})}x={kind:i.kind,friend:c,open:b,s:a[0].s-1.5,y:a[0].y+2.2,planet:n.i,t:r[1],sEnd:a[a.length-1].s+.5,state:`idle`,notes:a},g.add(n.i);break}else if(i.kind===`echo`)for(let e of v(o)){if(!_(e)||h(e)||m.has(e.i))continue;let r=d(e);if(r.length<5)continue;let a=r[1]+s*1.05,o=t.sAt(a),l={t:a,s:o,y:f(e,r[1])+5,landT:r[3],planet:e.i,taken:!1,first:!1,gate:!0,locked:!b};n.accents.push(l),b&&n.auto.push({t:r[1]-.02,act:`press`},{t:r[1]+.1,act:`release`}),x={kind:i.kind,friend:c,open:b,s:t.sAt(r[1])-1,y:l.y-1.6,planet:e.i,t:r[1],sEnd:o+.8,state:`idle`,notes:[],accent:l},g.add(e.i);break}else if(i.kind===`dash`){let e=v(o).filter(e=>{let n=l[e.i+1];return _(e)&&!!n&&n!==t.finalPlanet&&n.friend<0&&(e.gapAfter===`glide`||e.gapAfter===`chain`||e.gapAfter===`normal`)&&l[e.i-1]?.gapAfter!==`sung`}),r=e.find(e=>e.gapAfter!==`normal`&&Math.abs(u(e.sc)-o)<14)??e[0];if(r){let e=r,a=l[e.i+1],o=d(e),s=o[o.length-1]??u(e.s1-.5),p=Math.max(f(e,s),a.top)+1,m=u(a.s0+.9),h=e.gapAfter===`normal`?3:5,_=[];for(let t=0;t<h;t++){let n=e.s1+(a.s0-e.s1)*(t+.5)/h;_.push({s:n,y:p,taken:!1})}let v={t:s,s:t.sAt(s),y:f(e,s)+.7,planet:e.i,state:`idle`,first:!1,gate:!0,locked:!b};n.dashes.push(v),b&&n.auto.push({t:s-.03,act:`dash`}),x={kind:i.kind,friend:c,open:b,s:t.sAt(s)-1.2,y:f(e,s)+2.6,planet:e.i,t:s,sEnd:a.s0+1,state:`idle`,notes:_,dash:v,tLand:m,lineY:p},g.add(e.i),g.add(a.i)}}x&&y.push(x)}return n.auto.sort((e,t)=>e.t-t.t),y.sort((e,t)=>e.s-t.s)}var Yp=class{notes;glow;ghosts=[];c=new G;c2=new G;v=new U;constructor(e,t,n){let r=Math.max(1,n.reduce((e,t)=>e+t.notes.length,0));this.glow=new af(r,ad(),t,{additive:!0,order:6}),this.notes=new af(r,sd(),t,{order:7}),e.add(this.glow.mesh,this.notes.mesh);for(let t of n){let n=new Lr(new Cr({map:Yd(t.friend),transparent:!0,depthWrite:!1,opacity:0}));n.scale.setScalar(1.15),n.position.copy(Q(t.s,t.y)),n.visible=!t.open,e.add(n),this.ghosts.push(n)}}update(e,t,n,r){let i=0,a=this.c,o=this.v;e.forEach((e,s)=>{let c=this.ghosts[s];if(c.visible){let r=e.s-t,i=r<-2||r>70?0:.6*Math.min(1,(70-r)/30)*(e.state===`idle`?1:.4);c.material.opacity=i,c.position.y=e.y+Math.sin(n*1.6+s)*.12}if(Math.abs(e.s-t)>140||!(e.open||e.kind===`dash`))return;let l=Kd[e.friend].glow;for(let t of e.notes){if(t.taken)continue;let s=Q(t.s,t.y+Math.sin(n*3+t.s)*.08,o),c=!e.open;c?a.setHex(9077626):a.setHex(16774364).lerp(this.c2.setHex(l),.55),this.notes.set(i,s.x,s.y,s.z,(c?.62:.74)*(1+r*.12),a,c?.3:.98,Math.sin(t.s)*.3),a.setHex(l),this.glow.set(i++,s.x,s.y,s.z,c?.9:1.7,a,c?.12:.55,0)}}),this.notes.commit(i),this.glow.commit(i)}},Xp={calm:[6,4.4,12,56],build:[5.5,4,11,58],peak:[4.8,3.6,10.5,62],release:[7,5,13,54]},Zp=`echo.seen`,Qp=(()=>{try{return new URLSearchParams(location.search).get(`fresh`)===`1`?new Set:new Set(JSON.parse(localStorage.getItem(Zp)||`[]`))}catch{return new Set}})(),$p=e=>Qp.has(e),em=e=>{Qp.add(e);try{localStorage.setItem(Zp,JSON.stringify([...Qp]))}catch{}},tm=new WeakMap,nm=e=>{if(e.length<2)return e[0];let t=tm.get(e)??-1,n=Math.floor(Math.random()*(e.length-1));return n>=t&&t>=0&&n++,tm.set(e,n),e[n]};function rm(e,t){let n=t.sections,r=(e,t)=>n[Math.min(n.length-1,e)]?.[t]??0,i=r(1,`start`),a=r(1,`end`),o=r(3,`end`),s=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/Math.max(.001,t-e)));return r*r*(3-2*r)};if(e<i)return 1;if(e<a)return 1-.14*s(i,a,e);let c=a+(o-a)*.72;return e<a+1?.86-.24*s(a-.3,a+1,e):.62*(1-s(a+1,c,e))}var im=class{world;player;an;st;hooks;opts;level;clock;sfx;y=0;vy=0;grounded=!0;planet=null;holding=!1;buffer=0;coyote=0;drifting=!1;prevY=0;s=0;endStop=1/0;restore=.06;streak=0;best=0;notes=0;perfect=0;lastPositive=0;born=[];friendsSing=!1;storyFlags=new Set;history=[];pathLog=[];lastLog=-1;phase=`play`;et=0;riseT=0;sleepPos=new U;constellation=[];camPos=new U;camLook=new U;fovKick=0;beatPop=0;curTop=new G(cu.top);curBottom=new G(cu.bottom);curGlow=new G(cu.glow);curGlowAt=new H(...cu.glowAt);tc=new G;tc2=new G;dkA=new G;dkB=new G;dkC=new G;v2=new H;vLook=new U;vSide=new U;vTan=new U;vWant=new U;vT=new U;squash=0;sq=new pf;nightAmt=0;planetCursor=0;v=new U;lastFrame=0;debug=[];frames=0;jumps=[];mech;mview;riding=null;airJumps=1;dashT=0;dashVis=0;dashCd=0;muffleT=0;noJudge=!1;lastTap=-9;autoI=0;tut=new Set;abil=new Set;guardLeft=0;guardUsed=0;gates=[];gview=null;gateBonus=0;autoDblAt=null;dashLineY=null;dashGate=null;leadGate=null;abilSaid=new Set;releasedAt=-9;carry=!1;moveStats={holds:0,broken:0,accents:0,dashes:0,noiseHits:0,noiseDodged:0};introPlayed=!1;stage;clocks=[];cview=null;strikes=0;moments;darks=[];darkAmt=0;lightReach=0;darkStats={windows:0,clean:0,calls:0,onBeat:0};sview;sungMidi=69;sungGapIdx=-1;sungStats={planted:0,perfect:0,good:0,crack:0};chorusAmt=0;chorusWins=[];chorusStats={echoes:0,bonus:0};cho;chorusQ=[];hopAt=new Map;stepMidi=-1;notesSeen=0;chorusFrac=0;asIs=!1;paused=!1;tNow=0;lastMusicT=0;lastS=0;ended=!1;songEnded=!1;constructor(e,t,n,r,i,a={}){this.world=e,this.player=t,this.an=n,this.st=r,this.hooks=i,this.opts=a,this.stage=a.stage??_p[0],this.moments=this.stage.id===`ch2`?Y.ch2.moments:this.stage.id===`fin`?Y.fin.moments:Fu.moments,_u(this.stage.theme),Du(this.stage.theme===`last`?`fminor`:`major`);let o=this.stage.sung&&new URLSearchParams(location.search).get(`sung`)!==`0`?this.stage.sung:void 0;this.level=su(n,r,{friendSlots:this.stage.friendSlots,sungFrom:o?o.at?o.at[0]:Math.max(25,n.duration*o.from):void 0,sungUntil:o?.at?.[1],sungGap:o?.gap,sungChance:o?.chance,finalAt:this.stage.finalAt});let s=this.level.bells;this.stage.clocks&&(this.level.bells=[]),this.mech=tp(n,r,this.level,this.stage.mech),this.stage.clocks&&(this.clocks=Ep(this.level,this.mech,s),this.world.propAvoid=this.clocks.map(e=>({planet:e.planet,s:e.s,w:2.6})));for(let e of a.party??[])jp[e]&&this.abil.add(jp[e]);this.has(`guard`)&&(this.guardLeft=1),this.gates=Jp(n,this.level,this.mech,this.clocks,this.stage,e=>this.has(e)),this.gates.length&&(this.world.propAvoid=[...this.world.propAvoid,...this.gates.map(e=>({planet:e.planet,s:e.s+1,w:3}))]),this.world.build(this.level);{let e=this.world.planets?.material?.uniforms,t=gu[this.stage.theme];e?.uCap&&(e.uCap.value.setHex(t.cap),e.uRim.value.setHex(t.rim))}this.clocks.length&&(this.cview=new Ap(e.scene,this.clocks,e,this.level)),this.mview=new sp(e.scene,e.fog,this.mech),this.sview=new Rf(e.scene,e.fog,this.level.sung),this.cho=new zf(e.scene,e.fog),this.gates.length&&(this.gview=new Yp(e.scene,e.fog,this.gates));{let e=new URLSearchParams(location.search),t=e.get(`chorusAt`);this.stage.chorus&&e.get(`chorus`)!==`0`&&(this.chorusWins=t===null?r.sections.filter(e=>e.kind===`peak`&&!e.contrast&&e.end-e.start>=6).map(e=>[e.start,e.end]):[[Number(t),Number(t)+24]])}for(let e of this.level.sung)for(let t of e.slots)this.mech.auto.push({t:t.t-.004,act:`press`},{t:t.t+.08,act:`release`});if(this.mech.auto.sort((e,t)=>e.t-t.t),a.startAt){let e=a.startAt;this.autoI=this.mech.auto.findIndex(t=>t.t>=e),this.autoI<0&&(this.autoI=this.mech.auto.length);for(let t of[`jump`,`hold`,`double`,`dash`,`noise`])(t===`jump`||this.mech.unlock[t]<e-20)&&this.tut.add(t)}this.clock=new Ll(t,n,r),this.sfx=new Bf(t.ctx,t.sfx),this.darks=this.planDarkness(),this.world.precompile(),this.world.fog.fogNear.value=40,this.world.fog.fogFar.value=150,this.clock.on(`beat`,(e,t)=>this.onBeat(e,t)),this.clock.on(`section`,e=>{if(e.contrast&&this.moments.night?.length&&this.story(`night`),this.stage.id===`fin`&&this.phase===`play`){if(e.index===1)this.story(`build`);else if(e.index===2){this.story(`bright`);let e=Q(this.s,this.y);this.world.pulse(e,16769716,30),this.world.pulse(e,16773590,16),this.lightReach=64;for(let e of this.born)this.hopAt.set(e,this.clock.time)}else e.index===3&&this.story(`listening`)}});let c=this.level.planets[0];if(this.y=c?ou(c,Math.max(c.s0+.5,this.level.sAt(a.startAt??0)))??c.top:0,this.planet=c,this.asIs=!!this.stage.track?.asIs,this.player.asIs=this.asIs,this.player.setRestore(this.asIs?1:this.restore,!0),this.lastMusicT=a.startAt??0,this.lastS=this.level.sAt(this.lastMusicT),this.player.onEnded=()=>{this.songEnded=!0,this.phase===`play`&&this.startEnding()},a.startAt){let e=this.level.sAt(a.startAt),t=this.planetAt(e);t?(this.planet=t,this.y=ou(t,e)??t.top):(this.drifting=!0,this.grounded=!1,this.y=2),this.restore=.45}}async start(){await this.player.play(this.player.buffer,this.opts.startAt??0),this.lastFrame=performance.now();for(let e=0;e<Math.min(this.opts.friends??0,this.level.friends.length);e++)this.birth(e);for(let e of this.opts.bring??[])this.level.friends[e]&&!this.level.friends[e].born&&this.birth(e,!0);let e=this.stage.prologueFriend;e!==void 0&&this.level.friends[e]&&!this.level.friends[e].born&&(this.opts.startAt?this.birth(e,!0):setTimeout(()=>{this.phase===`play`&&!this.level.friends[e].born&&this.birth(e,!1,!0)},1600)),this.stage.id===`fin`&&(this.tut.add(`jump`),this.tut.add(`sung`),this.opts.startAt||(this.hooks.caption(Y.fin.card,`story`),setTimeout(()=>{!this.paused&&this.phase===`play`&&this.story(`intro`)},2600))),this.stage.id===`ch2`&&(this.tut.add(`jump`),this.introPlayed?this.storyFlags.add(`intro`):(this.hooks.caption(Y.ch2.card,`story`),setTimeout(()=>{this.paused||this.story(`intro`)},Fu.momentHoldSeconds*1e3*.8)));let t=this.stage.id===`ch1`&&!this.opts.startAt;t&&this.hooks.caption(Y.ch1card,`story`),!this.tut.has(`jump`)&&!$p(`tut:jump`)&&(this.tut.add(`jump`),em(`tut:jump`),setTimeout(()=>this.hooks.caption(Y.tut.jump,`story`),t?4200:1200))}dashPress(){this.paused||(this.pendingDash=this.player.time)}pendingDash=null;press(){this.paused||(this.holding=!0,this.pendingPress=this.player.time)}pendingPress=null;release(){this.holding=!1}planetAt(e){let t=this.level.planets;for(;this.planetCursor>0&&t[this.planetCursor].s0>e;)this.planetCursor--;for(;this.planetCursor<t.length-1&&t[this.planetCursor].s1<e;)this.planetCursor++;let n=t[this.planetCursor];return n&&e>=n.s0&&e<=n.s1?n:null}nextPlanet(e){let t=this.level.planets,n=Math.max(0,this.planetCursor-1);for(;n>0&&t[n].s0>e;)n--;for(;n<t.length;n++)if(t[n].s0>e)return t[n];return null}story(e){if(this.storyFlags.has(e))return;this.storyFlags.add(e);let t=`story:${this.stage.id}:${e}`;if(e!==`ending`){if($p(t))return;em(t)}(this.moments[e]??[]).forEach((e,t)=>setTimeout(()=>this.hooks.caption(e,`story`),t*Fu.momentHoldSeconds*1e3))}has(e){return this.abil.has(e)}guarded(){if(this.guardLeft<=0||this.phase!==`play`)return!1;this.guardLeft--,this.guardUsed++,this.hooks.caption(Y.guardUsed,`whisper`);let e=jp.indexOf(`guard`);return this.world.pulse(Q(this.s,this.y),Kd[e].glow,7),this.sfx.chime(Kd[e].freq,.12,1),this.hopAt.set(e,this.clock.time),!0}positive(e){this.restore=Math.min(1,this.restore+e),this.lastPositive=this.clock.time,this.restore>=.99&&!this.storyFlags.has(`restored`)&&(this.storyFlags.add(`restored`),this.hooks.caption(nm(Fu.songRestored),`whisper`))}onBeat(e,t){this.beatPop=1,this.hooks.beat(t);let n=this.clock.section.kind;if((n===`peak`||n===`build`)&&(this.fovKick=t?1.6:.8),this.born.length&&this.phase!==`done`){let n=this.born[e%this.born.length],r=qd(n);r!==`stone`&&(t||this.born.length>2)&&this.sfx.chime(Kd[n].freq,.035+.006*this.born.length,.8,r===`shadow`)}if(this.phase===`ending`&&this.et>6&&e%2==0&&this.world.pulse(this.sleepPos,16770744,30),this.phase===`ending`&&this.cview&&this.et>2.5&&this.strikes<12&&e%2==0&&(this.strikes++,this.sfx.bell(),this.strikes===1))for(let e of this.clocks)this.cview.wake(e)}frame(e){let t=Math.min(.5,Math.max(0,(e-this.lastFrame)/1e3)),n=Math.min(1/30,t);if(this.lastFrame=e,this.paused){this.world.render();return}this.clock.update(),this.frames++;let r=this.clock.time,i=this.level,a=this.clock.section,o=a.contrast&&this.phase===`play`;this.nightAmt+=((o||this.phase!==`play`?1:0)-this.nightAmt)*lf(1.2,t),this.buffer-=n,this.coyote-=n,this.beatPop*=.02**n,this.fovKick*=.01**n,this.s=Math.min(i.sAt(r),this.endStop);let s=Math.max(0,Math.min(1,r-this.lastMusicT));this.lastMusicT=r;let c=Math.max(1,Math.ceil(s/(1/120))),l=this.lastS,u=this.s,d=r-s;for(let e=1;e<=c;e++){this.s=l+(u-l)*(e/c),this.tNow=d+e/c*s,this.opts.autoplay&&this.phase===`play`&&this.autopilot(),this.opts.autoplay&&this.phase===`play`&&this.autoScript(),this.pendingPress!==null&&this.tNow>=this.pendingPress-.001&&(this.pendingPress=null,this.handlePress()),this.pendingDash!==null&&this.tNow>=this.pendingDash-.001&&(this.pendingDash=null,this.dash());let t=e===1?l:l+(u-l)*((e-1)/c);this.physics(s/c,a,o),this.touchNotes(),this.touchMoves(t)}this.tNow=r,this.lastS=this.s=u;for(let e of i.friends)e.planet>=0&&!e.born&&!e.missed&&this.s>i.planets[e.planet].s1&&(e.missed=!0);this.dashVis*=.004**n,this.muffleT-=n,this.tutorialHints(r);let f=Q(this.s+4.4*this.dashVis*(1-this.dashVis),this.y,this.v);for(let e of this.caught.splice(0)){this.notes++,this.positive(.025),this.sfx.note(this.notes);let t=i.planets[e.planet];t&&(t.lit=Math.min(1,t.lit+.25)),this.world.addStar(f.x+(Math.random()-.5)*30,22+Math.random()*18,f.z-30-Math.random()*40)}i.bells.forEach((e,t)=>{!e.awake&&Math.abs(e.s-this.s)<2&&this.restore>=.35&&(e.awake=!0,this.sfx.bell(),this.hooks.caption(nm(Fu.bellWake),`whisper`),i.planets[e.planet].lit=1)});let p=this.has(`pendulum`)&&this.stage.clocks;for(let e of this.clocks)if(e.hold<0&&!e.awake&&this.phase===`play`&&e.s-2<this.s&&e.s+2>l){if(e.racing){if(p){this.wakeClock(e);let t=this.gates.find(t=>t.clock===e);this.gateFound(t),this.notes+=4,this.gateBonus+=4,[0,90,180,270].forEach((e,t)=>setTimeout(()=>this.sfx.note(this.notes+t,.8),e)),this.world.pulse(Q(e.s,e.y+1.5),Kd[jp.indexOf(`pendulum`)].glow,9)}}else this.restore>=(p?.36:.5)&&this.wakeClock(e)}if(this.friendsSing)for(let e of i.planets)e.s0<this.s+30&&e.s1>this.s-4&&(e.lit=Math.min(1,e.lit+n*.08*this.born.length));let m=this.has(`pendulum`)&&this.stage.clocks;r-this.lastPositive>(m?8:5)&&this.phase===`play`&&(this.restore=Math.max(.05,this.restore-n*(m?.005:.012))),this.asIs||this.player.setRestore(this.phase===`play`?this.muffleT>0?this.restore*.3:this.restore:Math.max(this.restore,.85));{let t=this.history,n=t.length<240?{t:0,p:new U}:t.shift();n.t=e,n.p.copy(f),t.push(n)}r-this.lastLog>.5&&this.phase===`play`&&(this.lastLog=r,this.pathLog.push({x:f.x,z:f.z})),this.phase===`play`&&this.grounded&&this.planet===i.finalPlanet&&this.startEnding(),this.phase!==`play`&&this.updateEnding(t,r),this.updateGates(r),this.updateChorus(r,t),this.updateDarkness(r,t),this.updateVisuals(n,r,f,t),this.hooks.hud({chorus:this.chorusAmt>.3?this.chorusMult():0,clocks:this.cview?this.clockCount():void 0,restore:this.restore,streak:this.streak,notes:this.notes,friends:this.born.length,section:a.kind,night:o,lit:this.litFraction(),time:r,duration:this.an.duration})}caught=[];noteCursor=0;touchNotes(){let e=this.level.notes;for(;this.noteCursor<e.length&&e[this.noteCursor].s<this.s-1;)this.noteCursor++;for(let t=this.noteCursor;t<e.length&&e[t].s<=this.s+1.5;t++){let n=e[t];n.taken||Math.abs(n.s-this.s)>.8||Math.abs(n.y-this.y)>1.25||(n.taken=!0,this.caught.push(n))}}physics(e,t,n){let r=this.level,i=n?.55:1,a=r.gravity*i,o=t.kind===`peak`&&this.born.length>0;if(this.holding&&this.vy<0&&!this.grounded&&(o?(a*=Math.max(.05,.13-.012*this.born.length),this.vy=Math.max(this.vy,-1)):(a*=.22,this.vy=Math.max(this.vy,-2.2))),this.dashCd-=e,this.prevY=this.y,this.riding)this.ride(e);else if(this.dashT>0&&(this.dashT-=e,this.dashLineY!==null&&!this.grounded&&!this.drifting&&(this.y+=(this.dashLineY-this.y)*Math.min(1,e*9)),this.dashT<=0&&this.dashLineY!==null&&(this.dashLineY=null,this.noJudge=!0),!this.grounded&&!this.drifting))this.vy=0,this.dashT<=0&&(this.vy=this.solveLand(.5)??0);else if(this.autoDblAt!==null&&this.tNow>=this.autoDblAt&&(this.autoDblAt=null,!this.grounded&&!this.drifting&&!this.riding&&this.airJumps>0&&this.phase===`play`&&this.doubleJump()),this.drifting){let t=this.planetAt(this.s),n=t?(ou(t,this.s)??t.top)+.2:(this.nextPlanet(this.s)?.top??0)+1.6;this.y+=(n-this.y)*Math.min(1,e*2.6),t&&ou(t,this.s)!==null&&Math.abs(this.y-n)<.35&&(this.drifting=!1,this.land(t,!1))}else if(this.grounded){let e=this.planetAt(this.s),t=e?ou(e,this.s):null;t===null?(this.grounded=!1,this.vy=0,this.coyote=.14):(this.y=t,this.planet=e),this.buffer>0&&(this.grounded||this.coyote>0)&&this.phase===`play`&&this.jump()}else{this.buffer>0&&this.coyote>0&&this.phase===`play`&&this.jump();let t=this.holding&&this.vy<0?this.glideBeatV():null;t===null?this.vy-=a*e:this.vy+=(t-this.vy)*Math.min(1,e*12),this.y+=this.vy*e;let n=this.planetAt(this.s),r=n?ou(n,this.s):null;n&&r!==null&&this.vy<=0&&this.y<=r&&this.prevY>=r-.7&&(this.y=r,this.land(n,!0));let i=Math.min(this.planet?.cy??0,this.nextPlanet(this.s)?.cy??0)-9;this.y<i&&this.fall()}}handlePress(){this.stepMidi=-1,this.pressCore(),this.chorusPress()}pressCore(){let e=this.tNow,t=this.level.airtime,n=this.mech;if(e-this.lastTap<.26&&(e>=n.unlock.dash-3*t&&(n.dashes.some(t=>t.state===`idle`&&!t.gate&&Math.abs(t.t-e)<.45)||n.noises.some(n=>n.state===`idle`&&n.t-e<t*1.2&&n.t>e))||this.dashGateNear(e)))this.lastTap=-9,this.dash();else if(this.lastTap=e,this.phase===`play`){if(this.callOut(),(this.grounded||this.coyote>0)&&!this.drifting){let r=this.has(`sustain`),i=r?.55:.3,a=r?.6:.35,o=n.holds.find(n=>n.state===`idle`&&!n.locked&&e>=n.t0-i*t&&e<=n.t0+a*t);if(o){this.catchRibbon(o);return}}if(!this.grounded&&!this.drifting&&!this.riding){let t=this.level.airtime,r=n.holds.find(n=>n.air&&n.state===`idle`&&!n.locked&&e>=n.t0-.55*t&&e<=n.t0+.6*t);if(r){this.catchRibbon(r);return}}if(!this.grounded&&!this.drifting&&this.coyote>0&&!this.riding&&this.phase===`play`)this.jump();else{if(!this.grounded&&!this.drifting&&!this.riding){let e=this.sungAt(this.s);if(e&&this.singStep(e))return}if(!this.grounded&&!this.drifting&&e>=n.unlock.double-3*t&&this.airJumps>0){let e=this.planetAt(this.s),t=e?ou(e,this.s):null;if(!(this.vy<0&&t!==null&&(this.y-t<.9||(this.y-t)/-this.vy<.12))){this.doubleJump();return}}this.buffer=.14}}}catchRibbon(e){this.riding=e,e.state=`riding`,this.carry=!1,this.releasedAt=-9,this.grounded=!1,this.vy=0,this.sfx.jump(),e.gate&&this.gateFound(this.gates.find(t=>t.hold===e))}doubleJump(){this.autoDblAt=null,this.airJumps--;let e=this.level.jumpV,t=this.solveLand(.75);this.vy=Math.max(e*.75,Math.min(e*1.5,t??e*.9)),this.sfx.dbl(),this.world.pulse(Q(this.s,this.y),16773312,3)}dashGateNear(e){return this.has(`dash`)&&this.mech.dashes.some(t=>t.gate&&!t.locked&&t.state===`idle`&&Math.abs(t.t-e)<.45)}solveLand(e){let t=this.level,n=this.an.beats,r=this.tNow,i=t.gravity*(this.clock.section.contrast?.55:1),a=this.clock.beatAt(r);for(let o=0;o<8;o++,a++){let o=n[a];if(o===void 0)return null;let s=o-r;if(s<t.airtime*e)continue;let c=t.sAt(o),l=this.planetAt(c),u=l?ou(l,c):null;if(this.planetAt(this.s),u!==null)return(u-this.y+.5*i*s*s)/s}return null}glideBeatV(){let e=this.level,t=this.an.beats,n=this.tNow,r=this.clock.beatAt(n),i=null,a=this.nextPlanet(this.s)?.i??-1;for(let o=0;o<6;o++,r++){let o=t[r];if(o===void 0)break;let s=o-n;if(s<.05)continue;let c=e.sAt(o),l=this.planetAt(c),u=l?ou(l,c):null;if(u===null){if(l&&l.i>a&&a>=0)break;continue}let d=this.y-u;if(d<=0)break;let f=d/s;if(!(f>5.5)){if(f<.35)break;i=-f;break}}return this.planetAt(this.s),i}ride(e){let t=this.riding,n=Math.max(t.s0,Math.min(t.s1,this.s)),r=this.level.planets[t.planet],i;if(t.air){let e=t.dots,r=1;for(;r<e.length-1&&e[r].s<n;)r++;let a=e[r-1],o=e[r];i=a.y+(o.y-a.y)*Math.max(0,Math.min(1,(n-a.s)/Math.max(.001,o.s-a.s)))}else i=(ou(r,n)??r.top)+1.7+.25*Math.sin((n-t.s0)*.9);if(this.y+=(i-this.y)*Math.min(1,e*14),this.vy=0,this.s>=t.s1){t.state=`done`,this.riding=null,this.moveStats.holds++,this.streak++,this.best=Math.max(this.best,this.streak),this.has(`ink`)?(this.positive(.16),this.lastPositive=this.clock.time+4,this.inkSay()):this.positive(.08),this.world.pulse(Q(this.s,this.y),12568831,8),this.sfx.chime(Tu().hi,.12,.8);let e=this.clocks.find(e=>e.hold===this.mech.holds.indexOf(t));e?this.wakeClock(e):this.hooks.caption(nm(Y.holdDone),`whisper`);let n=this.level.jumpV;this.vy=Math.max(n*.5,Math.min(n*1.45,this.solveLand(.6)??n*.8)),this.noJudge=!0;return}this.holding?this.releasedAt=-9:this.releasedAt<0&&(this.releasedAt=this.tNow);let a=this.has(`sustain`)&&this.releasedAt>=0&&this.tNow-this.releasedAt<.2;if(!this.holding&&!a&&!this.carry&&this.s<t.s1-.4){if(this.guarded()){this.carry=!0;return}t.state=`broken`,this.riding=null,this.moveStats.broken++,this.noJudge=!0,this.sfx.land(!1),this.moveStats.broken<=2&&this.hooks.caption(nm(this.cview?Y.ch2.clockQuiet:Y.holdBroken),`whisper`)}}dash(){if(this.phase!==`play`||this.dashCd>0||this.tNow<this.mech.unlock.dash-3*this.level.airtime)return;this.dashT=this.has(`dash`)?.45:.3,this.dashCd=.45,this.dashVis=1,this.sfx.dash(),this.riding&&(this.riding.state=`broken`,this.riding=null,this.noJudge=!0);let e=this.has(`dash`)?this.mech.dashes.find(e=>e.gate&&!e.locked&&e.state===`idle`&&Math.abs(e.t-this.tNow)<.45):void 0;if(e){let t=this.gates.find(t=>t.dash===e);t?.tLand&&(this.dashT=Math.max(.3,t.tLand-this.tNow),this.dashLineY=t.lineY??null,this.dashGate=t,this.gateFound(t))}let t=e??this.mech.dashes.find(e=>e.state===`idle`&&!e.gate&&Math.abs(e.t-this.tNow)<.22);if(t){t.state=`hit`,this.moveStats.dashes++,this.notes+=3,this.positive(.06),this.streak++,this.best=Math.max(this.best,this.streak);let e=this.level.planets[t.planet];e&&(e.lit=1),this.world.pulse(Q(t.s,t.y),16767375,10),[0,70,140].forEach((e,t)=>setTimeout(()=>this.sfx.note(this.notes+t),e)),this.moveStats.dashes<=3&&this.hooks.caption(nm(Y.dashHit),`whisper`)}}breakStreak(){return this.streak===0?!1:this.streak>=3&&this.guarded()?!0:(this.streak=0,!1)}touchMoves(e){let t=this.mech,n=this.tNow,r=this.s,i=this.level.airtime;for(let e of this.gates)if(e.open&&e.notes.length&&r>e.notes[0].s-1.5&&r<e.sEnd+1)for(let t of e.notes)!t.taken&&Math.abs(t.s-r)<.8&&Math.abs(t.y-this.y)<1.3&&(t.taken=!0,this.notes++,this.gateBonus++,this.positive(.02),this.sfx.note(this.notes,.9),this.world.pulse(Q(t.s,t.y),Kd[e.friend].glow,3),this.gateFound(e));if(this.riding)for(let e of this.riding.dots)!e.taken&&Math.abs(e.s-r)<.7&&(e.taken=!0,this.notes++,this.positive(.01),e.on&&this.sfx.note(this.notes,.7));for(let n of t.accents)!n.taken&&!n.locked&&e<n.s+.9&&r>=n.s-.9&&Math.abs(this.y-n.y)<1.6&&(n.taken=!0,this.moveStats.accents++,this.notes+=2,n.gate&&(this.notes+=3,this.gateBonus+=5,this.gateFound(this.gates.find(e=>e.accent===n))),this.positive(.06),this.sfx.chime(2093,.12,.9),this.world.pulse(Q(n.s,n.y),16770976,8),this.moveStats.accents<=3&&this.hooks.caption(nm(Y.accentHit),`whisper`));for(let e of t.dashes)e.state===`idle`&&n>e.t+(e.gate?.45:.22)&&(e.state=`missed`);for(let e of t.noises){if(e.state!==`idle`)continue;let t=i;if(!e.warned&&n>=e.t-t&&(e.warned=!0,this.sfx.warn()),Math.abs(e.s-r)<.6&&Math.abs(this.y-e.y)<.9&&this.dashT<=0&&!this.drifting){if(e.state=`hit`,this.guarded())continue;this.moveStats.noiseHits++,this.muffleT=1.4,this.streak=0,this.restore=Math.max(.05,this.restore-.03),this.sfx.noise(),this.moveStats.noiseHits<=2&&this.hooks.caption(nm(Y.noiseHit),`whisper`)}else r>e.s+.7&&(e.state=`cleared`,this.moveStats.noiseDodged++,this.positive(.01))}}tutorialHints(e){let t=this.mech,n=this.level.airtime,r=this.level.sung[0];r&&!this.tut.has(`sung`)&&e>=r.t0-4*n&&e<r.t0&&(this.tut.add(`sung`),$p(`tut:sung`)||(em(`tut:sung`),this.hooks.caption(Y.tut.sung,`story`)));let i=[[`hold`,t.holds[0]?.t0],[`double`,t.accents[0]?.t],[`dash`,t.dashes[0]?.t],[`noise`,t.noises[0]?.t]];for(let[t,r]of i)if(r!==void 0&&!this.tut.has(t)&&e>=r-4*n&&e<r){this.tut.add(t);let e=`tut:${this.stage.id}:${t}`;if($p(e))continue;em(e),this.hooks.caption(t===`hold`&&this.cview?Y.ch2.tutHold:Y.tut[t],`story`)}}autoScript(){let e=this.mech.auto;for(;this.autoI<e.length&&e[this.autoI].t<=this.tNow;){let t=e[this.autoI++];t.act===`press`?(this.holding=!0,this.handlePress()):t.act===`release`?this.holding=!1:this.dash()}}jump(){if(this.jumps.length<200&&this.jumps.push(+this.tNow.toFixed(2)),this.vy=this.beatJumpV(),this.grounded=!1,this.buffer=0,this.coyote=0,this.sfx.jump(),this.sq.kick(5.5),this.has(`echo`)){let e=this.level.airtime,t=this.mech.accents.find(t=>!t.taken&&!t.locked&&t.t-this.tNow>.15*e&&t.t-this.tNow<1.7*e);t&&(this.autoDblAt=Math.max(this.tNow+.3*e,Math.min(this.tNow+.6*e,t.t-.55*e)),t.gate&&this.abilitySay(`echo`))}}beatJumpV(){let e=this.level,t=this.tNow,n=this.an.beats,r=e.jumpV,i=this.clock.beatError(t);if(Math.abs(i)>Math.min(.13,this.clock.period*.3*1))return r;let a=n[this.clock.beatAt(t-i+.001)+e.beatsPerJump];if(a===void 0)return r;let o=a-t;if(o<e.airtime*.6)return r;let s=e.sAt(a),c=this.planetAt(s);this.planetAt(this.s);let l=c?ou(c,s):this.sungSlotAt(a)?.y??null;if(l===null)return r;let u=this.clock.section.contrast?.55:1,d=e.gravity*u,f=(l-this.y+.5*d*o*o)/o;return Math.max(r*.7*u,Math.min(r*1.35,f))}land(e,t){this.grounded=!0,this.vy=0,this.planet=e,t&&(this.squash=1,this.sq.kick(-6.5)),this.airJumps=1,this.dashT=0,this.dashLineY=null,this.autoDblAt=null,this.noJudge&&(this.noJudge=!1,t=!1);let n=this.clock.beatError(this.tNow),r=Math.min(.12,this.clock.period*.25*1),i=t&&Math.abs(n)<r,a=t&&!i&&Math.abs(n)<Math.min(r*1.8,this.clock.period*.38);this.debug.length<200&&this.debug.push({t:+this.tNow.toFixed(2),err:+n.toFixed(3),jump:t,perfect:i,frames:this.frames});let o=Q(this.s,this.y);if(i){this.streak++,this.best=Math.max(this.best,this.streak),this.perfect++,this.positive(.07);for(let t of this.level.planets){let n=Math.abs(t.i-e.i);n===0?t.lit=1:n===1?t.lit=Math.max(t.lit,.7):n===2&&(t.lit=Math.max(t.lit,.4))}this.world.pulse(o,lu[this.clock.section.contrast?`night`:this.clock.section.kind].accent,6+this.born.length*.6)}else a?(this.positive(.02),e.lit=Math.max(e.lit,.75)):t&&(this.breakStreak()||(this.restore=Math.max(.05,this.restore-.01))),e.lit=Math.max(e.lit,.45);if(i&&this.sq.kick(-2.5),a&&this.world.pulse(o,lu[this.clock.section.contrast?`night`:this.clock.section.kind].accent,3.2),this.sfx.land(i||a),t&&this.world.puff(o,i,i?2:+!!a,lu[this.clock.section.contrast?`night`:this.clock.section.kind].accent),t&&this.judge(i?`perfect`:a?`good`:n<0?`early`:`late`),e.friend>=0){let t=this.level.friends[e.friend];t&&!t.born&&(i||a||this.restore>=.5)&&this.birth(t.index)}}birthAt=new Map;sockFade=new Map;birth(e,t=!1,n=!1){let r=this.level.friends[e];r.born=!0,this.born.push(e),(!this.opts.friends||e>=this.opts.friends)&&Up(e);let i=this.world.friendMeshes[e];if(i.visible=!0,i.scale.setScalar(.01),this.birthAt.set(e,this.tNow),t?this.world.sockets[e].visible=!1:this.sockFade.set(e,this.tNow),t){i.position.copy(Q(this.s-1.05*this.born.length,this.y+.9)),this.born.length>=Fu.friendsSingAt&&(this.friendsSing=!0);return}this.positive(.08),i.position.copy(n?Q(this.s+1.2,this.y+1.4):Q(r.s,r.y));let a=Kd[e],o=qd(e);o!==`stone`&&(this.sfx.chime(a.freq,.22,1.8,o===`shadow`),setTimeout(()=>this.sfx.chime(a.freq*1.5,.12,1.4),180)),this.world.pulse(i.position,a.glow,9),this.hooks.caption(Mu(nm(Fu.friendBorn),`  ·  `,Nu(a.name)),`whisper`);let s=this.born.filter(e=>this.stage.friendSlots.includes(e)).length;this.stage.id===`ch2`?s>=1&&setTimeout(()=>this.story(`friendWake`),2e3):n?setTimeout(()=>this.story(`firstFriend`),1200):s===1?setTimeout(()=>this.story(`secondFriend`),2e3):s===2&&setTimeout(()=>this.story(`thirdFriend`),2e3),this.born.length>=Fu.friendsSingAt&&!this.friendsSing&&(this.friendsSing=!0,setTimeout(()=>this.story(`friendsSing`),2500))}fall(){if(this.drifting=!0,this.grounded=!1,this.vy=0,this.riding&&=(this.riding.state=`broken`,null),!this.guarded()){this.streak=0,this.restore=Math.max(.05,this.restore-.1);for(let e of this.darks)this.tNow>=e.t0&&this.tNow<e.t1&&e.falls++;this.muffleT=Math.max(this.muffleT,1.2),this.notes=Math.max(0,this.notes-1),this.hooks.caption(nm(Fu.fellAndReturned),`whisper`)}}sungAt(e){for(let t of this.level.sung)if(e>t.s0-.6&&e<t.s1+.2)return t;return null}sungSlotAt(e){for(let t of this.level.sung)if(e>t.t0&&e<t.t1){for(let n of t.slots)if(Math.abs(n.t-e)<.02)return n}return null}singStep(e){let t=this.tNow,n=this.level,r=n.airtime,i=e.slots.find(e=>e.state===`empty`&&Math.abs(e.t-t)<r*.5);if(!i||this.y<i.y-4.5||this.y>i.y+2.6)return!1;let a=t-i.t,o=Math.min(.12,this.clock.period*.25*1),s=Math.abs(a)<o?`perfect`:Math.abs(a)<Math.min(o*1.8,this.clock.period*.38)?`good`:`crack`;i.state=s,i.at=t,i.ps=this.s,i.py=this.y;let c=this.level.sung.indexOf(e),l=Kl(this.st.harmony??Gl,i.t);c===this.sungGapIdx?(this.sungMidi=Yl(l,this.sungMidi,!0),this.sungMidi>84&&(this.sungMidi-=12)):(this.sungGapIdx=c,this.sungMidi=Yl(l,69)),i.midi=this.sungMidi;let u=n.jumpV,d=n.gravity*(this.clock.section.contrast?.55:1);if(s!==`crack`){Math.abs(this.y-i.y)<=.6?this.y=i.y:i.y=this.y;let a=e.slots[e.slots.indexOf(i)+1],o=a?a.t:e.t1,s=n.sAt(o),c=this.planetAt(s),l=a?a.y:c?ou(c,s):null;this.planetAt(this.s);let f=o-t;this.vy=l!==null&&f>r*.5?Math.max(u*.45,Math.min(u*1.5,(l-this.y+.5*d*f*f)/f)):u}else this.vy=u;this.grounded=!1,this.buffer=0,this.coyote=0,this.squash=1,this.airJumps=1,this.noJudge=!1,this.sungStats.planted++,this.sungStats[s]++;let f=Q(s===`crack`?this.s:i.s,this.y);return this.sfx.sing(Jl(i.midi),s),this.world.puff(f,s===`perfect`),this.sview.plant(i,s),s===`perfect`?(this.streak++,this.best=Math.max(this.best,this.streak),this.perfect++,this.notes++,this.positive(.05),this.world.pulse(f,16769702,4)):s===`good`?(this.notes++,this.positive(.02)):this.breakStreak()||(this.restore=Math.max(.05,this.restore-.01)),this.judge(s===`perfect`?`perfect`:s===`good`?`good`:a<0?`early`:`late`),this.onSung?.(i,s),s!==`crack`&&(this.stepMidi=i.midi),!0}onSung=null;singers(){return this.born.filter(e=>qd(e)===`normal`&&!Kd[e].twist)}chorusWanted(e){if(this.phase!==`play`||!this.singers().length)return!1;for(let[t,n]of this.chorusWins)if(e>=t&&e<n)return!0;return!1}chorusMult(){return Math.min(3,1+.25*this.singers().length)}chorusPress(){if(this.chorusAmt<.25||this.phase!==`play`)return;let e=this.tNow,t=this.clock.beatError(e);if(Math.abs(t)>Math.min(.216,this.clock.period*.38))return;let n=this.singers();if(!n.length)return;let r=e-t,i=r+this.clock.period,a=this.st.harmony??Gl,o=Kl(a,r);ql(a,r);let s=this.stepMidi;if(s<0){let e=((this.clock.beatAt(r+.01)-this.an.downbeat)%4+4)%4;s=Yl(o,72);for(let t=0;t<[0,1,2,1][e];t++)s=Yl(o,s,!0);this.sfx.sing(Jl(s),`echo`,.55*this.chorusAmt)}n.forEach((t,o)=>{let c=Ql(a,r,s,t);this.sfx.voice(Jl(c.midi),c.timbre,this.chorusAmt*1.1/Math.sqrt(n.length),Math.max(0,i-e)+o*.012),this.chorusQ.push({t:i+o*.045,k:t})})}updateChorus(e,t){let n=+!!this.chorusWanted(e),r=this.chorusAmt;this.chorusAmt+=(n-this.chorusAmt)*lf(n?1.4:.8,t),r<.5&&this.chorusAmt>=.5&&!$p(`story:chorus`)&&(em(`story:chorus`),this.hooks.caption(nm(Y.chorus.start),`whisper`));for(let t=0;t<this.chorusQ.length;t++){let n=this.chorusQ[t];if(n.t>e)continue;this.chorusQ.splice(t--,1),this.hopAt.set(n.k,e),this.chorusStats.echoes++;let r=this.world.friendMeshes[n.k];this.cho.emit(r.position,Kd[n.k].glow),this.darkAmt>.05&&(this.lightReach=Math.min(64,Math.max(this.lightReach,12)+6))}let i=this.notes-this.notesSeen;if(i>0&&this.chorusAmt>.5){this.chorusFrac+=i*(this.chorusMult()-1);let e=Math.floor(this.chorusFrac);e>0&&(this.chorusFrac-=e,this.notes+=e,this.chorusStats.bonus+=e)}this.notesSeen=this.notes,this.cho.update(t)}autopilot(){let e=this.planet;if(!e||this.riding)return;let t=this.level.airtime,n=this.level.speedAt(this.tNow);if(this.grounded&&e.gapAfter!==`end`&&this.s>=e.s1-n*t*.18-.05&&(this.buffer<=0&&this.chorusPress(),this.buffer=.14,this.holding=!1),!this.grounded&&!this.drifting){let t=e.gapAfter;this.holding=t===`glide`||t===`chain`,this.planetAt(this.s)&&this.holding&&!this.mech.auto.some(e=>e.act===`release`&&e.t>this.tNow&&e.t-this.tNow<.4)&&(this.holding=!1)}}planDarkness(){let e=new URLSearchParams(location.search);if(e.get(`dark`)===`0`||this.stage.fogArc)return[];let t=this.st.beatPeriod*4,n=t*4,r=this.an.duration,i=(e,t)=>this.st.sections.some(n=>n.contrast&&e<n.end+2&&t>n.start-2),a=e.get(`darkAt`);if(a!==null){let e=Number(a);return[{t0:e,t1:e+n,warned:!1,done:!1,falls:0}]}let o=r-22-n;if(o-24<n*3)return[];let s=[],c=(o-24)/3;for(let e=0;e<3;e++)for(let r=0;r<12;r++){let r=24+c*e+Math.random()*Math.max(0,c-n-t);if(!i(r,r+n)){s.push({t0:r,t1:r+n,warned:!1,done:!1,falls:0});break}}return s}callOut(){if(this.darkAmt<.15||this.phase!==`play`)return;let e=Math.abs(this.clock.beatError(this.tNow))<Math.min(.12,this.clock.period*.28);this.lightReach=Math.max(this.lightReach,e?48:14),this.darkStats.calls++,e&&this.darkStats.onBeat++,this.sfx.echo(e),this.world.pulse(Q(this.s,this.y),e?13623551:9081e3,e?16:6)}updateDarkness(e,t){let n=0;for(let t of this.darks)!t.warned&&e>=t.t0-this.st.beatPeriod*4&&(t.warned=!0,this.darkStats.windows++,$p(`tut:dark`)?this.hooks.caption(nm(Y.dark.coming),`whisper`):(em(`tut:dark`),this.hooks.caption(Y.dark.tut,`story`)),this.sfx.chime(Tu().low,.12,2.2,!0)),e>=t.t0&&e<t.t1&&(n=1),!t.done&&e>=t.t1&&(t.done=!0,t.falls===0&&(this.darkStats.clean++,this.positive(.08),this.hooks.caption(nm(Y.dark.passed),`whisper`),this.sfx.chime(Tu().hi,.1,1.2)));this.stage.fogArc&&new URLSearchParams(location.search).get(`dark`)!==`0`&&(n=rm(e,this.st)),this.phase!==`play`&&(n=0),this.darkAmt+=(n-this.darkAmt)*lf(this.stage.fogArc?2.4:n?1.6:.9,t),this.lightReach*=.28**t,this.riding&&(this.lightReach=Math.max(this.lightReach,12));let r=21+this.lightReach,i=17+.35*(r-17),a=this.darkAmt;this.world.fog.fogNear.value=40+(i-40)*a,this.world.fog.fogFar.value=150+(r-150)*a;let o=this.world.scene.fog;if(o.near=this.world.fog.fogNear.value,o.far=this.world.fog.fogFar.value,a<.005)this.world.setVeil(0,.5,.5,20);else{let e=this.tv.copy(this.world.dot.position).project(this.world.camera);this.world.setVeil(a,e.x*.5+.5,e.y*.5+.5,9+this.lightReach*1.15)}}veil=null;tv=new U;judgeEl=null;judge(e){if(this.opts.autoplay&&!new URLSearchParams(location.search).has(`judge`))return;let t=this.world.renderer.domElement;if(!t.parentElement)return;if(!this.judgeEl){let e=document.createElement(`div`);e.className=`judge`,t.insertAdjacentElement(`afterend`,e),this.judgeEl=e}let n=this.tv.copy(this.world.dot.position).project(this.world.camera),r=this.judgeEl;r.style.left=`${((n.x*.5+.5)*100).toFixed(1)}%`,r.style.top=`${((.5-n.y*.5)*100-9).toFixed(1)}%`,r.innerHTML=Zf(Y.judge[e])+(e===`perfect`&&this.streak>=3?`<b>×${this.streak}</b>`:``),r.className=`judge`,r.offsetWidth,r.className=`judge show ${e}`}disposeDark(){this.world.setVeil(0,.5,.5,20),this.judgeEl?.remove(),this.judgeEl=null,this.veil?.remove(),this.veil=null,this.world.fog.fogNear.value=40,this.world.fog.fogFar.value=150}clockCount(){let e=this.clocks.filter(e=>!e.racing);return[e.filter(e=>e.earned).length,e.length]}metCount(){return Math.min(7,new Set([...Hp(),...this.born.filter(e=>e<7)]).size)}gateFound(e){e&&e.state!==`found`&&(e.state=`found`,this.abilitySay(e.kind))}abilitySay(e){if(this.abilSaid.has(e))return;this.abilSaid.add(e);let t=jp.indexOf(e),n=Y.gates.open[e];t<0||!n||(this.hooks.caption(Mu(Mu(Nu(Kd[t].name),` · `,Pp(e)),` — `,n),`whisper`),this.hopAt.set(t,this.clock.time))}inkSay(){if(this.abilSaid.has(`ink`))return;this.abilSaid.add(`ink`);let e=jp.indexOf(`ink`);this.hooks.caption(Mu(Mu(Nu(Kd[e].name),` · `,Pp(`ink`)),` — `,Y.party.abilities.ink.desc),`whisper`)}updateGates(e){this.leadGate=null;for(let e of this.gates)e.state===`idle`&&this.s>e.sEnd&&(e.state=`passed`),!this.leadGate&&e.open&&e.state!==`passed`&&e.s-this.s<16&&this.s<e.sEnd&&this.born.includes(e.friend)&&(this.leadGate=e);this.dashGate&&this.dashT<=0&&(this.dashGate=null),this.gview?.update(this.gates,this.s,e,this.beatPop)}gateSummary(){let e=new Set(Hp()),t=[],n=!1;for(let r of this.gates)if(r.state!==`found`){if(r.open)n=!0;else{let n=Y.gates.need[r.kind];n&&!t.includes(n)&&t.push(e.has(r.friend)?n:{zh:n.zh+Y.gates.unmet.zh,en:n.en+` `+Y.gates.unmet.en})}}return n&&t.push(Y.gates.missed),{found:this.gates.filter(e=>e.state===`found`).length,total:this.gates.length,bonus:this.gateBonus,hints:t.slice(0,2)}}wakeClock(e){if(e.awake||!this.cview)return;this.cview.wake(e),e.earned=!0,this.sfx.chime(1047,.12,1.2),setTimeout(()=>this.sfx.chime(Tu().hi,.08,1),140);let t=this.level.planets[e.planet];t&&(t.lit=1),this.positive(.04),this.world.pulse(Q(e.s,e.y+1.5),15781770,7);let[n,r]=this.clockCount();n===1?this.story(`firstClock`):n>=Math.ceil(r/2)&&r>3&&!this.storyFlags.has(`halfClocks`)?this.story(`halfClocks`):this.hooks.caption(nm(Y.ch2.clockWake),`whisper`)}litFraction(){let e=this.level.planets;return e.reduce((e,t)=>e+t.lit,0)/Math.max(1,e.length)}startEnding(){if(this.phase!==`play`)return;this.phase=`ending`,this.et=0;let e=this.level.finalPlanet;this.endStop=Math.max(this.s,e.sc-1.5),this.story(`ending`)}updateEnding(e,t){this.et+=e;let n=this.level.finalPlanet;if(this.phase===`ending`){if(this.s>=this.endStop-.01&&this.et>2&&this.sleepPos.lengthSq()===0&&this.sleepPos.copy(Q(this.s,this.y)),n.lit=Math.min(1,n.lit+e*.3),this.et>8)for(let t of this.level.planets)t.lit=Math.min(1,t.lit+e*.05);let r=this.songEnded||t>=this.an.duration-.2,[i,a]=this.stage.id===`fin`?[6,20]:[16,26];(this.et>i&&r||this.et>a)&&(this.phase=`rise`,this.riseT=0,this.buildConstellation())}else this.phase===`rise`&&(this.riseT+=e,this.riseT>6&&!this.ended&&(this.ended=!0,this.phase=`done`,this.finish()))}buildConstellation(){let e=this.constellationShape(),t=this.sleepPos.lengthSq()?this.sleepPos.clone():Q(this.s,this.y),n=_f(this.s),r=new U(-n.z,0,n.x);this.constellation=e.map(e=>t.clone().addScaledVector(r,(e.x-.5)*22).add(new U(0,10+(1-e.y)*9,0)).addScaledVector(n,6))}constellationShape(){let e=this.pathLog.length>2?this.pathLog:[{x:0,z:0},{x:1,z:-1}],t=this.born.length+1,n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z));let r=n[n.length-1]||1,i=[];for(let a=0;a<t;a++){let o=t===1?r/2:r*a/(t-1),s=n.findIndex(e=>e>=o);s<0&&(s=e.length-1),i.push({x:o/r,y:e[s].x})}let{lo:a,d:o}=this.pathRange();return i.map((e,n)=>({x:t===1?.5:.08+e.x*.84,y:t===1?.5:.2+(e.y-a)/o*.6+(n%2?.04:-.04)}))}pathRange(){let e=this.pathLog.map(e=>e.x),t=Math.min(...e,0);return{lo:t,d:Math.max(...e,1)-t||1}}pathShape(){let e=this.pathLog;if(e.length<2)return[];let{lo:t,d:n}=this.pathRange(),r=0,i=[0];for(let t=1;t<e.length;t++)r+=Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z),i.push(r);return e.map((e,a)=>({x:.08+i[a]/(r||1)*.84,y:.2+(e.x-t)/n*.6}))}finish(){let e=this.level;this.hooks.end({chorusBonus:this.chorusStats.bonus,met:this.metCount(),gates:this.gateSummary(),chapter:this.stage.chapter,clocks:this.cview?this.clockCount():void 0,litPct:Math.round(this.litFraction()*100),notes:Math.max(0,this.notes-this.chorusStats.bonus-this.gateBonus),notesTotal:e.notes.length+this.mech.holds.reduce((e,t)=>e+t.dots.length,0)+this.mech.accents.length*2+this.mech.dashes.length*3+e.sung.reduce((e,t)=>e+t.slots.length,0),bestStreak:this.best,friends:this.born.length,friendNames:this.born.slice().sort((e,t)=>e-t).map(e=>Kd[e].name),perfect:this.perfect,constellation:this.constellationShape(),path:this.pathShape()})}updateVisuals(e,t,n,r=e){let i=this.world,a=this.clock.section,o=this.level,s=a.kind,c=lu[s],l=lu.night,u=this.nightAmt,d=.12+.88*this.restore,f=lf(1.6,r),p=(e,t,n)=>bu(e,t,d,this.tc).lerp(this.tc2.setHex(n),u);this.curTop.lerp(p(cu.top,c.top,l.top),f),this.curBottom.lerp(p(cu.bottom,c.bottom,l.bottom),f),this.curGlow.lerp(p(cu.glow,c.glow,l.glow),f);let m=c.glowAt,h=l.glowAt;this.curGlowAt.lerp(this.v2.set(m[0]+(h[0]-m[0])*u,m[1]+(h[1]-m[1])*u),f*.5);let g=Math.max(0,1-this.restore*1.35)*(1-u*.7),_=hu(this.restore)*(1-.85*u);if(this.darkAmt>.001){let e=this.tc2.setHex(657680),n=this.darkAmt*.92,r=this.dkA.copy(this.curTop).lerp(e,n),a=this.dkB.copy(this.curBottom).lerp(e,n),o=this.dkC.copy(this.curGlow).lerp(e,n*.8);i.setAtmosphere(r,a,o,this.curGlowAt,g,_,t)}else i.setAtmosphere(this.curTop,this.curBottom,this.curGlow,this.curGlowAt,g,_,t);let v=o.finalPlanet;if(i.updatePlanets(o,this.s,d,(e,t)=>e===v?9077108:e.section===a.index&&u>.5?l.planets[e.seed%3]:i.planetHex[t],t,this.beatPop,void 0,!0),i.updateFlora(o,this.s,d,t,this.beatPop),i.updateSky(this.s,d,t),i.updateDrifts(t),this.mview.update(this.mech,this.s,t,o.airtime,this.beatPop,!1),this.cview?.update(this.clocks,this.s,e,this.clock.period),this.sview.update(o.sung,this.s,t,r,this.clock.period,o.airtime,this.beatPop,d),this.cview){let[t,n]=this.clockCount();i.gearSpin+=(.02+1.4*t/Math.max(1,n)-i.gearSpin)*Math.min(1,e)}i.updateNotes(o,this.s,t,this.beatPop,this.tc.setHex(u>.5?l.accent:c.accent),.55+.45*d),o.bells.forEach((n,r)=>{let a=i.bells[r];if(!n.awake)return;let o=a.material;o.rotation+=(Math.sin(t*4+r)*.1-o.rotation)*Math.min(1,e*3),o.color.lerp(this.tc.setHex(15781770),Math.min(1,e*2))}),o.friends.forEach((e,n)=>{let r=i.sockets[n];if(!r.visible)return;r.position.y=e.y+Math.sin(t*2)*.15;let a=this.sockFade.get(n);if(a!==void 0){let e=Math.min(1,(t-a)/.6);r.scale.setScalar(1+.5*e),r.children.forEach(e=>e.material.opacity*=0),r.children[1].material.opacity=.95*(1-e),r.children[0].material.opacity=.5*(1-e)*(1-e),e>=1&&(r.visible=!1,this.sockFade.delete(n));return}let o=Math.abs(e.s-this.s)<25,s=r.children[0].material,c=r.children[1].material;c.opacity=e.missed?.25:o?.95:.6,s.opacity=e.missed?.06:o?.5:.32});let y=Math.min(1,t/Math.max(1,this.an.duration)),b=1-.14*y-.015*this.born.length,x=1-.35*y-.03*this.born.length;this.squash*=.004**e;let S=this.grounded||this.drifting?`stand`:this.riding||this.dashT>0||this.holding&&this.vy<0?`glide`:`jump`;if(this.phase!==`play`){let e=Math.min(1,Math.max(0,(this.et-3)/5));x*=1-.45*e,b*=1+Math.sin(t*1.4)*.02*e,this.et>4&&this.grounded&&this.stage.endSleep&&(S=`sleep`)}i.setDotPose(S),i.dot.position.copy(n);let C=1+this.beatPop*.05,w=Math.max(-.3,Math.min(.3,this.sq.step(r)*.3));i.dotSprite.scale.set(2*b*(1-.8*w)*C,2*b*(1+w)*C,1),i.dotGlow.material.opacity=Math.max(.15,.3+.4*x*(1+this.beatPop*.25)),i.dotGlow.scale.setScalar((3+this.born.length*.1)*b),i.dotGlow.position.y=S===`sleep`?.35:.5;let T=this.phase===`rise`||this.phase===`done`;if(this.born.forEach((e,a)=>{let o=i.friendMeshes[e],s=Math.min(1,Math.max(0,(t-(this.birthAt.get(e)??-9))/.85)),c=s>=1?1:1+2.4*(s-1)**3+1.4*(s-1)**2;o.scale.setScalar(Math.max(.01,c)*(1+this.beatPop*.08));let l;if(this.phase===`play`||this.phase===`ending`&&this.et<3){let r=this.s-(a+1)*1.05,i=n.y;for(let e=this.history.length-1;e>=0;e--)if(-this.history[e].p.z<=r){i=this.history[e].p.y;break}l=Q(r,i,this.vT),l.y+=.9+Math.sin(t*3+a)*.15;let o=this.leadGate;o&&o.friend===e&&this.phase===`play`&&(l=Q(Math.max(o.s,this.s+1.5),o.y+Math.sin(t*4)*.2,this.vT));let s=this.hopAt.get(e);s!==void 0&&t-s<.34&&(l.y+=.85*Math.sin((t-s)/.34*Math.PI))}else if(this.phase===`ending`){let r=a/this.born.length*Math.PI*2+t*.25;l=n.clone().add(new U(Math.cos(r)*1.9,.45+Math.sin(t*2+a)*.08,Math.sin(r)*1.9)),Kd[e].twist&&l.add(new U(.6,.3,.6))}else l=this.constellation[a+1]??n.clone();o.position.lerp(l,lf(T?Kd[e].twist?1.2:2:7,r)),i.friendSprites[e].material.rotation=Math.sin(t*2+a)*.15;let u=i.friendGlows[e],d=this.hopAt.get(e),f=d===void 0?0:Math.max(0,1-(t-d)/.4);u.scale.setScalar((Kd[e].twist?1.5:1.9)*(T?1.6:1)*(1+.35*this.chorusAmt+.5*f))}),T&&this.constellation.length){let e=[this.constellation[0],...this.born.map(e=>i.friendMeshes[e].position)];i.setConstellation(e,Math.min(1,this.riseT/3)*.6),i.dotStar.visible=!0,i.dotStar.position.copy(this.constellation[0]),i.dotStar.material.opacity=Math.min(1,this.riseT/3)*.9}if(i.hush){let e=T?.42:this.phase===`ending`?.14:0;i.hush.material.opacity+=(e-i.hush.material.opacity)*Math.min(1,r*.5)}let E=s===`build`?6:s===`peak`?3:s===`release`?-.8:.3;if(i.updateParticles(n,e,this.restore,E,u),i.updateStars(u,t),this.phase!==`play`){let e=this.sleepPos.lengthSq()?this.sleepPos:n;i.updateFlowers(e.x,e.z,this.et*3.2+this.beatPop,this.beatPop,t,.45)}i.updatePulses(e);let D=_f(this.s,this.vTan),O=this.vSide.set(-D.z,0,D.x),[k,A,j,ee]=Xp[s],M=this.vLook.copy(n).addScaledVector(D,5);M.y+=.2,this.phase!==`play`&&(k=12-Math.min(4,this.et*.3),A=3+Math.min(6,this.et*.4),j=7,ee=56,T&&(A=3.5,k=13,j=9,ee=58,M=this.vLook.copy(this.constellation[0]??n).lerp(n,.45)));let N=this.vWant.copy(n).addScaledVector(D,-k).addScaledVector(O,j);N.y=n.y+A,this.camPos.lengthSq()===0&&(this.camPos.copy(N),this.camLook.copy(M));let te=lf(s===`peak`?5:3.5,r);this.camPos.lerp(N,te),this.camLook.lerp(M,te),i.camera.position.copy(this.camPos),i.camera.lookAt(this.camLook),i.camera.fov+=(ee+this.fovKick-i.camera.fov)*lf(6,r),i.camera.updateProjectionMatrix(),i.render()}},am=10.2,om=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function sm(e,t,n,r=.5){let i=e.currentTime,a=Math.floor(e.sampleRate*.04),o=e.createBuffer(1,a,e.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*(1-e/a)**6;let c=e.createBufferSource();c.buffer=o;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=n?3200:2100,l.Q.value=6;let u=e.createGain();u.gain.value=r,c.connect(l).connect(u).connect(t),c.start(i)}function cm(e){return new Promise(t=>{let n=document.createElement(`div`);n.className=`ch-intro`;let r=Kf(),i=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),a=e=>r===`en`?i(e.en):r===`zh`?i(e.zh):`${i(e.zh)}<i>${i(e.en)}</i>`;n.innerHTML=`<canvas></canvas><div class="ch-intro-title"></div><div class="ch-intro-line"></div><button class="btn skip">${a(Y.skip)}</button>`,document.body.appendChild(n);let o=n.querySelector(`canvas`),s=o.getContext(`2d`),c=n.querySelector(`.ch-intro-title`),l=n.querySelector(`.ch-intro-line`);c.innerHTML=a(Y.ch2.card),l.innerHTML=a(Y.ch2.moments.intro[0]);let u=ld(`stand`).image,d=performance.now(),f=-1,p=!1,m=-1,h=()=>{p||(p=!0,m=performance.now(),n.classList.add(`out`),setTimeout(()=>{n.remove(),t()},650),window.removeEventListener(`keydown`,g))},g=e=>{(e.key===`Escape`||e.key===`Enter`||e.key===` `)&&(e.preventDefault(),h())};window.addEventListener(`keydown`,g),n.querySelector(`.skip`).onclick=e=>{e.stopPropagation(),h()},n.onclick=()=>h();let _=()=>{if(p&&performance.now()-m>700)return;let t=(performance.now()-d)/1e3,n=Math.round(innerWidth*devicePixelRatio),r=Math.round(innerHeight*devicePixelRatio);(o.width!==n||o.height!==r)&&(o.width=n,o.height=r);let i=Math.min(n,r)/720,a=s.createRadialGradient(n/2,r*.5,10,n/2,r*.5,Math.max(n,r)*.7);a.addColorStop(0,`#232633`),a.addColorStop(1,`#0b0c11`),s.fillStyle=a,s.fillRect(0,0,n,r);let g=n/2,v=r*.5,y=175*i,b=om(.3,2.2,t);s.lineCap=`round`,s.strokeStyle=`#e6dcc3`,s.lineWidth=7*i,s.beginPath(),s.arc(g,v,y,-Math.PI/2,-Math.PI/2+Math.PI*2*b),s.stroke(),s.lineWidth=2.5*i,s.beginPath(),s.arc(g,v,y*.9,-Math.PI/2,-Math.PI/2+Math.PI*2*b),s.stroke();for(let e=0;e<60&&!(e/60>b);e++){let t=e/60*Math.PI*2-Math.PI/2,n=(e%5?8:22)*i;s.lineWidth=(e%5?2:5)*i,s.beginPath(),s.moveTo(g+Math.cos(t)*y*.86,v+Math.sin(t)*y*.86),s.lineTo(g+Math.cos(t)*(y*.86-n),v+Math.sin(t)*(y*.86-n)),s.stroke()}let x=(e,t,n,r=`#e6dcc3`)=>{s.strokeStyle=r,s.lineWidth=n*i,s.beginPath(),s.moveTo(g,v),s.lineTo(g+Math.sin(e)*t,v-Math.cos(e)*t),s.stroke()},S=om(1.6,2.4,t);s.globalAlpha=S,x(-Math.PI*2/720*1,y*.5,11),x(-Math.PI*2/60,y*.78,6);let C=Math.max(0,t-2.4),w=50+Math.floor(C/.6),T=0;w>=59&&(w=59,T=Math.sin(t*38)*.035*(.6+.4*Math.sin(t*3))),S>.5&&w!==f&&!p&&(sm(e.ctx,e.out,w%2==0,.42),f=w),w===59&&!p&&Math.floor(t*1.66)!==Math.floor((t-1/60)*1.66)&&sm(e.ctx,e.out,!0,.22),x(w/60*Math.PI*2+T,y*.84,2.5,`#d98c6a`),s.fillStyle=`#e6dcc3`,s.beginPath(),s.arc(g,v,9*i,0,Math.PI*2),s.fill(),s.globalAlpha=1;let E=om(5.6,7.4,t);if(E>0){let e=96*i,t=g+y+70*i-420*i*(1-E),n=Math.min(r-30*i,v+y+10*i);s.save(),s.globalAlpha=E,s.translate(t,n),s.rotate(-(1-E)*6),s.drawImage(u,-e/2,-e*.91,e,e),s.restore();let a=s.createRadialGradient(t,n-e*.25,0,t,n-e*.25,e);a.addColorStop(0,`rgba(255,226,168,.35)`),a.addColorStop(1,`rgba(255,226,168,0)`),s.globalAlpha=E,s.fillStyle=a,s.fillRect(t-e,n-e*1.3,e*2,e*2),s.globalAlpha=1}c.style.opacity=String(om(.8,1.8,t)*(1-om(5,5.8,t))),l.style.opacity=String(om(5.4,6.2,t)*(1-om(9.2,9.9,t))),t>=am&&h(),requestAnimationFrame(_)};requestAnimationFrame(_)})}var lm=e=>{let t=document.createElement(`div`);return t.innerHTML=e.trim(),t.firstElementChild},um=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),dm=`"Songti SC", "Noto Serif SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif`,fm=`<div class="lang-toggle" role="group" aria-label="${Y.language.zh} / ${Y.language.en}">
  <button data-lang="both">${Y.langBoth}</button><button data-lang="zh">${Y.langZh}</button><button data-lang="en">${Y.langEn}</button></div>`,pm=class{root=document.getElementById(`ui`);title;loading;intro;hud;pause;end;choice={kind:`builtin`,track:gp[0]};onPlay=()=>{};onPrologue=()=>{};onChapter=()=>{};onResume=()=>{};onRestart=()=>{};onQuit=()=>{};storyEl;whisperEl;storyTimer=0;whisperTimer=0;constructor(){document.title=Pu;let e=Fu.title.replace(/O/,`<span class="o"><i></i></span>`);this.title=lm(`<div class="screen title-screen">
      <div class="logo">${e}</div>
      <div class="tagline">${Xf(Fu.tagline)}</div>
      <div class="press" data-press>${Xf(Y.pressToBegin)}</div>
      <div class="row menu"><button class="btn primary" data-play>${Xf(Y.begin)}</button><button class="btn" data-prologue>${Xf(Y.prologueEntry)}</button><button class="btn" data-ch1>${Xf(Y.ch1entry)}</button><button class="btn hidden" data-ch2>${Xf(Y.ch2.entry)}</button><button class="btn hidden" data-fin>${Xf(Y.fin.entry)}</button><button class="btn" data-songs>${Xf(Y.songs)}</button></div>
      <div class="panel hidden" data-songpanel><h3>${Zf(Y.chooseSong)}</h3><div class="tracks"></div>
        <label class="track" data-file><span class="dot file"></span><div><span class="fname">${Zf(Y.ownSong)}</span><small>${Zf(Y.ownSongHint)}</small></div><input type="file" accept="audio/*" hidden></label>
      </div>
      ${fm}
      <div class="title-friends hidden" data-tfriends></div>
      <div class="help">${Xf(Y.help.keys)}${Xf(Y.help.beat)}${Xf(Y.help.friend)}</div>
      <div class="credit"></div></div>`);let t=this.title.querySelector(`.tracks`);gp.forEach((e,n)=>{let r=lm(`<div class="track ${n===0?`sel`:``}"><span class="dot"></span><div>${um(e.title)}<small>${um(e.artist)}${e.id===`theme`?` · `+Zf(Y.builtin):``}</small></div></div>`);r.onclick=()=>{this.choice={kind:`builtin`,track:e},this.select(r)},t.appendChild(r)});let n=this.title.querySelector(`[data-file]`),r=n.querySelector(`input`);r.onchange=()=>{let e=r.files?.[0];e&&(this.choice={kind:`file`,file:e},n.querySelector(`.fname`).textContent=e.name,this.select(n))},this.title.querySelector(`[data-play]`).onclick=e=>{e.stopPropagation(),this.onPlay(this.choice)},this.title.querySelector(`[data-prologue]`).onclick=e=>{e.stopPropagation(),this.onPrologue(this.choice)},this.title.querySelector(`[data-ch1]`).onclick=e=>{e.stopPropagation(),this.onChapter(this.choice,0)},this.title.querySelector(`[data-ch2]`).onclick=e=>{e.stopPropagation(),this.onChapter(this.choice,1)},this.title.querySelector(`[data-fin]`).onclick=e=>{e.stopPropagation(),this.onChapter(this.choice,2)};let i=this.title.querySelector(`[data-songpanel]`);this.title.querySelector(`[data-songs]`).onclick=e=>{e.stopPropagation(),i.classList.toggle(`hidden`)},this.title.addEventListener(`pointerdown`,e=>{e.target.closest(`button, .panel, .lang-toggle, label, input`)||this.onPlay(this.choice)}),window.addEventListener(`keydown`,e=>{this.title.classList.contains(`hidden`)||e.repeat||e.ctrlKey||e.metaKey||e.altKey||[`Tab`,`Shift`,`Control`,`Alt`,`Meta`,`Escape`,`F11`,`F12`].includes(e.key)||(!document.activeElement?.closest?.(`button`)||e.key!==`Enter`&&e.key!==` `)&&(e.preventDefault(),this.onPlay(this.choice))}),this.title.querySelector(`.credit`).textContent=gp.map(e=>e.credit).join(`  ·  `),this.loading=lm(`<div class="screen loading hidden"><div class="tagline" data-label>${Xf(Y.listening)}</div><div class="tagline small" data-pct></div><div class="bar"><div></div></div></div>`),this.intro=lm(`<div class="screen intro hidden"><div class="bar-lb top"></div><div class="bar-lb bottom"></div>
      <div class="card">${Xf(Y.prologueTitle)}</div><div class="subtitle"></div>
      <div class="skip-ui"><span class="skip-hint">${Zf(Y.skipHint)}</span><svg class="hold-ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"></circle></svg>
        <button class="btn small" data-skip>${Zf(Y.skip)}</button></div></div>`),this.hud=lm(`<div class="hud hidden">
      <div class="hud-top"><div class="row"><span class="chip"><span class="lbl">${Zf(Y.streak)}</span> <b data-streak>0</b></span><span class="chip" data-notes>♪ 0</span><span class="chip hidden" data-clocks>◷ 0</span><span class="chip chorus-chip" data-chorus><span class="lbl">${Zf(Y.chorus.label)}</span> <b>×1</b></span></div>
        <div class="chip friends" data-friends>${Kd.slice(0,7).map((e,t)=>`<img alt="${um(e.name)}" title="${um(Qf(Nu(e.name)))}" src="${Jd(t).image.toDataURL()}">`).join(``)}</div>
        <span class="chip"><b data-lit>0%</b> <span class="lbl">${Zf(Y.lit)}</span></span></div>
      <div class="restore-label">${Zf(Y.theSong)}</div><div class="restore"><div></div></div><div class="beat"></div>
      <div class="caption-story"></div><div class="caption-whisper"></div></div>`),this.storyEl=this.hud.querySelector(`.caption-story`),this.whisperEl=this.hud.querySelector(`.caption-whisper`),this.pause=lm(`<div class="screen pause hidden"><div class="logo small paused-title">${Xf(Y.paused)}</div><div class="row">
      <button class="btn primary" data-resume>${Xf(Y.resume)}</button><button class="btn" data-restart>${Xf(Y.restart)}</button><button class="btn" data-quit>${Xf(Y.title)}</button></div>${fm}</div>`),this.pause.querySelector(`[data-resume]`).onclick=()=>this.onResume(),this.pause.querySelector(`[data-restart]`).onclick=()=>this.onRestart(),this.pause.querySelector(`[data-quit]`).onclick=()=>this.onQuit(),this.end=lm(`<div class="screen end hidden"></div>`);for(let e of[this.title,this.loading,this.intro,this.hud,this.pause,this.end])this.root.appendChild(e);this.veilEl=lm(`<div class="veil"></div>`),document.body.appendChild(this.veilEl);let a=()=>{this.root.querySelectorAll(`[data-lang]`).forEach(e=>e.classList.toggle(`sel`,e.dataset.lang===Kf())),document.title=Pu};this.root.querySelectorAll(`[data-lang]`).forEach(e=>e.onclick=t=>{t.stopPropagation(),qf(e.dataset.lang)}),Jf(a),a()}veilEl;veil(e){this.veilEl.classList.toggle(`on`,e)}select(e){this.title.querySelectorAll(`.track`).forEach(e=>e.classList.remove(`sel`)),e.classList.add(`sel`)}chooseParty(e,t,n){return new Promise(r=>{let i=n.filter(t=>e.includes(t)).slice(0,2),a=(e,t)=>(t?Yd(e):Jd(e)).image.toDataURL(),o=Kd.slice(0,7).map((t,n)=>{let r=jp[n],i=(n*37%7-3)*.45;return e.includes(n)?`<button class="pcard" data-k="${n}" style="--tilt:${i}deg" aria-pressed="false"><span class="pkey">${n+1}</span><img src="${a(n,!1)}" alt="">
          <b class="pname">${Xf(Nu(t.name))}</b><span class="pab">${Xf(Pp(r))}</span><small class="pdesc">${Xf(Fp(r))}</small></button>`:`<div class="pcard locked" style="--tilt:${i}deg"><img src="${a(n,!0)}" alt=""><b class="pname">?</b><span class="pab">${Zf(Y.party.locked)}</span></div>`}).join(``),s=lm(`<div class="screen party-screen"><div class="party-chapter">${Zf(t)}</div>
        <h2 class="party-title">${Xf(Y.party.title)}</h2>
        <div class="party-sub">${Zf(Y.party.sub)} <b data-count></b></div>
        <div class="party-grid">${o}</div>
        <div class="row"><button class="btn primary" data-go></button></div></div>`);for(let e of[this.title,this.loading,this.intro,this.hud,this.end])e.classList.add(`hidden`);this.root.appendChild(s);let c=s.querySelector(`[data-go]`),l=s.querySelector(`[data-count]`),u=()=>{s.querySelectorAll(`.pcard[data-k]`).forEach(e=>{let t=i.includes(Number(e.dataset.k));e.classList.toggle(`on`,t),e.setAttribute(`aria-pressed`,String(t))}),l.textContent=`${i.length} / 2`,c.innerHTML=Xf(i.length?Y.party.go:Y.party.alone)},d=e=>{let t=i.indexOf(e);t>=0?i.splice(t,1):(i.push(e),i.length>2&&i.shift()),u()},f=()=>{window.removeEventListener(`keydown`,p,!0),s.classList.add(`out`),setTimeout(()=>s.remove(),320),r(i.slice())},p=t=>{if(t.repeat)return;let n=Number(t.key);n>=1&&n<=7&&e.includes(n-1)?(t.preventDefault(),t.stopPropagation(),d(n-1)):t.key===`Enter`&&(t.preventDefault(),t.stopPropagation(),f())};window.addEventListener(`keydown`,p,!0),s.querySelectorAll(`.pcard[data-k]`).forEach(e=>e.onclick=t=>{t.stopPropagation(),d(Number(e.dataset.k))}),c.onclick=e=>{e.stopPropagation(),f()},u()})}show(e){e===`title`&&(this.title.querySelector(`[data-ch2]`).classList.toggle(`hidden`,Sp()<2),this.title.querySelector(`[data-fin]`).classList.toggle(`hidden`,Sp()<3),this.titleFriends());for(let t of[`title`,`loading`,`intro`,`hud`,`end`])this[t].classList.toggle(`hidden`,t!==e);this.pause.classList.add(`hidden`)}titleFriends(){let e=this.title.querySelector(`[data-tfriends]`),t=Hp();e.classList.toggle(`hidden`,!t.length),t.length&&(e.innerHTML=`<span class="lbl">${Zf(Y.party.met)} ${t.length}/7</span>`+Kd.slice(0,7).map((e,n)=>`<img class="${t.includes(n)?`met`:``}" alt="${um(e.name)}" src="${(t.includes(n)?Jd(n):Yd(n)).image.toDataURL()}">`).join(``))}setPaused(e){this.pause.classList.toggle(`hidden`,!e)}progress(e,t){this.loading.querySelector(`.bar > div`).style.width=`${Math.round(e*100)}%`,this.loading.querySelector(`[data-pct]`).textContent=t}prologueOverlay(){this.show(`intro`);let e=this.intro.querySelector(`.subtitle`),t=this.intro.querySelector(`.hold-ring circle`),n=this.intro.querySelector(`.card`),r=this.intro.querySelectorAll(`.bar-lb`),i=null;return{root:this.intro,skipBtn:this.intro.querySelector(`[data-skip]`),line:t=>{t!==i&&(i=t,e.classList.remove(`on`),window.setTimeout(()=>{i===t&&(e.innerHTML=t?Xf(t):``,t&&e.classList.add(`on`))},t?700:0))},hold:e=>{t.style.strokeDashoffset=String(94.3*(1-e)),t.parentElement.classList.toggle(`on`,e>0)},fade:e=>{this.intro.style.opacity=String(e)},card:e=>{n.classList.toggle(`on`,e)},bars:e=>{r.forEach(t=>t.style.transform=`scaleY(${e.toFixed(3)})`)},veil:e=>this.veil(e),done:()=>{e.innerHTML=``,e.classList.remove(`on`),n.classList.remove(`on`),this.intro.style.opacity=``}}}caption(e,t){let n=t===`story`?this.storyEl:this.whisperEl;n.innerHTML=t===`story`?Xf(e):Zf(e),n.classList.add(`show`);let r=t===`story`?Fu.momentHoldSeconds*1e3:1800;t===`story`?(clearTimeout(this.storyTimer),this.storyTimer=window.setTimeout(()=>n.classList.remove(`show`),r)):(clearTimeout(this.whisperTimer),this.whisperTimer=window.setTimeout(()=>n.classList.remove(`show`),r))}lastHud=``;finHud=!1;metNow=[];setStage(e){this.finHud=e===`fin`,this.hud.classList.toggle(`fin`,this.finHud),this.lastHud=``,this.metNow=Hp(),this.hud.querySelector(`.restore-label`).innerHTML=Zf(this.finHud?Y.theLastSong:Y.theSong)}updateHud(e,t){let n=this.hud.querySelector(`[data-clocks]`);n.classList.toggle(`hidden`,!e.clocks),e.clocks&&(n.textContent=`◷ ${e.clocks[0]}/${e.clocks[1]}`);{let t=this.hud.querySelector(`[data-chorus]`),n=!!e.chorus;if(t.classList.contains(`on`)!==n&&t.classList.toggle(`on`,n),n){let n=`×${(e.chorus??1).toFixed(2).replace(/\.?0+$/,``)}`,r=t.querySelector(`b`);r.textContent!==n&&(r.textContent=n)}}let r=this.finHud?e.duration>0?Math.min(1,Math.max(0,e.time/e.duration)):0:e.restore,i=`${e.streak}|${e.notes}|${t.join(`,`)}|${Math.round(e.lit*100)}|${Math.round(r*200)}`;if(i===this.lastHud)return;this.lastHud=i,this.hud.querySelector(`[data-streak]`).textContent=String(e.streak),this.hud.querySelector(`[data-notes]`).textContent=`♪ ${e.notes}`,this.hud.querySelector(`[data-lit]`).textContent=`${Math.round(e.lit*100)}%`,this.hud.querySelector(`.restore > div`).style.width=this.finHud?`${(r*100).toFixed(1)}%`:`${Math.round(5+e.restore*95)}%`;let a=this.metNow;this.hud.querySelectorAll(`[data-friends] img`).forEach((e,n)=>{e.classList.toggle(`born`,t.includes(n)),e.classList.toggle(`met`,!t.includes(n)&&a.includes(n))})}beat(e){let t=this.hud.querySelector(`.beat`);t.style.transform=`scale(${e?1.5:1.25})`,setTimeout(()=>t.style.transform=`scale(1)`,90)}showEnd(e,t,n,r){this.end.innerHTML=``;let i=e.chapter===2,a=e.chapter===3,o=a?Y.fin.card:i?Y.ch2.card:Y.ch1card,s=a?Y.fin.endingTitle:i?Y.ch2.endingTitle:Fu.endingTitle,c=a?Y.fin.toBeContinued:i?Y.fin.card:Y.ch2.card,l=i?Y.fin.next:Y.ch2.next,u=e.clocks?`<div class="stat"><b>${e.clocks[0]}/${e.clocks[1]}</b><span>${Xf(Y.ch2.clocks)}</span></div>`:``,d=lm(`<div style="display:contents">
      <div class="tbc">${Zf(Mu(o,` · `,Y.chapterDone))}</div>
      <h2>${Xf(s)}</h2>
      <canvas width="1280" height="720"></canvas>
      <div class="tagline">${Xf(Fu.constellationName(e.friends))}</div>
      ${gm(e)}
      <div class="stats"${u?` style="grid-template-columns:repeat(5,minmax(100px,1fr))"`:``}>${u}<div class="stat"><b>${e.litPct}%</b><span>${Xf(Y.worldLit)}</span></div><div class="stat"><b>${Math.min(e.notes,e.notesTotal)}/${e.notesTotal}</b><span>${Xf(Y.notes)}${e.chorusBonus?` <em class="bonus">+${e.chorusBonus} ${Zf(Y.chorus.label)}</em>`:``}</span></div>
        <div class="stat"><b>${e.bestStreak}</b><span>${Xf(Y.bestStreak)}</span></div><div class="stat"><b>${e.met??e.friends}/7</b><span>${Xf(Y.friendsMet)}</span></div></div>
      ${hm(e)}
      <div class="epilogue"></div><div class="tbc hidden">${Xf(c)}</div>
      <div class="row">${r?`<button class="btn primary" data-next>${Xf(l)}</button>`:``}<button class="btn${r?``:` primary`}" data-again>${Xf(Y.playAgain)}</button><button class="btn" data-title>${Xf(Y.title)}</button></div></div>`);this.end.appendChild(d),this.show(`end`),this.end.querySelector(`[data-again]`).onclick=t,this.end.querySelector(`[data-title]`).onclick=n,r&&(this.end.querySelector(`[data-next]`).onclick=r);let f=this.end.querySelector(`canvas`);mm(f,e),document.fonts?.ready.then(()=>mm(f,e)),Jf(()=>mm(f,e));let p=this.end.querySelector(`.epilogue`),m=a?[]:i?[Y.fin.teaser]:[Y.ch2.teaser];m.forEach((e,t)=>setTimeout(()=>{p.innerHTML=Xf(e)},1500+t*5e3)),setTimeout(()=>this.end.querySelector(`.tbc`).classList.remove(`hidden`),1500+m.length*3500)}};function mm(e,t){let n=e.getContext(`2d`),r=e.width,i=e.height,a=n.createRadialGradient(r*.5,i*.45,40,r*.5,i*.5,r*.7);a.addColorStop(0,`#1d2633`),a.addColorStop(1,`#0b0e15`),n.fillStyle=a,n.fillRect(0,0,r,i);let o=Fd().image;n.save(),n.globalCompositeOperation=`overlay`,n.globalAlpha=.55,n.drawImage(o,0,0,r,i),n.restore();let s=3,c=()=>(s=(s*9301+49297)%233280)/233280;for(let e=0;e<180;e++){n.fillStyle=`rgba(240,228,200,${.12+c()*.4})`;let e=.6+c()*1.6;n.beginPath(),n.arc(c()*r,c()*i,e,0,Math.PI*2),n.fill()}n.strokeStyle=`rgba(232,218,190,.07)`,n.lineWidth=1;for(let e=1;e<6;e++)n.beginPath(),n.arc(r/2,i*1.1,e*150,0,Math.PI*2),n.stroke();let l=t.constellation.map(e=>({x:e.x*r,y:e.y*i}));t.path.length>1&&(n.strokeStyle=`rgba(232,218,190,.12)`,n.lineWidth=1.5,n.setLineDash([3,7]),n.beginPath(),t.path.forEach((e,t)=>t?n.lineTo(e.x*r,e.y*i):n.moveTo(e.x*r,e.y*i)),n.stroke(),n.setLineDash([])),n.strokeStyle=`rgba(243,228,196,.75)`,n.lineWidth=1.6,n.lineCap=`round`,n.beginPath(),l.forEach((e,t)=>t?n.lineTo(e.x,e.y):n.moveTo(e.x,e.y)),n.stroke();let u=t.friendNames.map(e=>Kd.findIndex(t=>t.name===e));l.forEach((e,r)=>{let i=r===0?-1:u[r-1],a=i>=0&&Kd[i]?.twist,o=i<0?`#ffeccb`:Qd(Zd(i).getHex()),s=i<0?`#fff6e2`:a?`#2c2427`:Qd(Xd(i).lerp(Zd(i),.5).getHex()),c=r===0?22:17,l=n.createRadialGradient(e.x,e.y,0,e.x,e.y,c*4.2);l.addColorStop(0,a?`rgba(150,50,50,.55)`:o+`aa`),l.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=l,n.beginPath(),n.arc(e.x,e.y,c*4.2,0,Math.PI*2),n.fill(),n.fillStyle=s,n.beginPath(),n.arc(e.x,e.y,c,0,Math.PI*2),n.fill(),n.lineWidth=1.5,n.strokeStyle=a?`rgba(170,70,70,.9)`:`rgba(33,26,20,.8)`,n.stroke(),n.fillStyle=a?`#e8d6b8`:`#211a14`,n.beginPath(),n.arc(e.x-c*.32,e.y+1,c*.13,0,Math.PI*2),n.arc(e.x+c*.32,e.y+1,c*.13,0,Math.PI*2),n.fill();let d=r===0?Ou.dot:Nu(t.friendNames[r-1]??``),f=Kf();n.textAlign=`center`,n.fillStyle=`rgba(240,228,204,.92)`,f!==`en`&&(n.font=`30px ${dm}`,n.fillText(d.zh,e.x,e.y+c+36)),f!==`zh`&&(n.font=`italic ${f===`en`?30:21}px "IM Fell English", Georgia, serif`,n.fillStyle=f===`en`?`rgba(240,228,204,.92)`:`rgba(240,228,204,.7)`,n.fillText(d.en,e.x,e.y+c+(f===`en`?34:62)))})}function hm(e){let t=e.gates;return!t||!t.total?``:`<div class="gates-line"><span class="gl">${Zf(Y.gates.label)} <b>${t.found}/${t.total}</b>${t.bonus?` <em class="bonus">+${t.bonus} ${Zf(Y.notes)}</em>`:``}</span>${t.hints.map(e=>`<span class="hint">${Zf(e)}</span>`).join(``)}</div>`}function gm(e){let t=e.notesTotal?Math.min(1,e.notes/e.notesTotal):0,n=Math.min(1,e.bestStreak/24),r=.4*t+.3*(e.litPct/100)+.3*n;e.clocks&&e.clocks[1]&&(r=.75*r+.25*(e.clocks[0]/e.clocks[1]));let i=r>=.72?3:r>=.52?2:+(r>=.32),a=`echo.grade.ch${e.chapter}`,o=-1;try{o=Number(localStorage.getItem(a)??-1)}catch{}let s=i>o;if(s)try{localStorage.setItem(a,String(i))}catch{}let c=Y.grades;return`<div class="grade"><small>${Zf(Y.gradeLabel)}</small><span class="g">${Zf(c[i])}</span>${s&&o>=0?`<span class="new">${Zf(Y.gradeNew)}</span>`:o>=0?`<small>${Zf(Y.gradeBest)} ${Zf(c[Math.max(o,i)])}</small>`:``}</div>`}var _m=`#211a14`,vm=7,ym=()=>(vm=vm*16807%2147483647)/2147483647;function bm(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r.lineJoin=r.lineCap=`round`,[n,r]}function xm(e){let t=new Ni(e);return t.colorSpace=Re,t.anisotropy=4,t}function Sm(e,t,n=!1,r=1.6){e.moveTo(t[0][0],t[0][1]);for(let i=1;i<t.length+ +!!n;i++){let[n,a]=t[i-1],[o,s]=t[i%t.length];e.quadraticCurveTo((n+o)/2+(ym()-.5)*r*2,(a+s)/2+(ym()-.5)*r*2,o,s)}n&&e.closePath()}function Cm(e,t,n,r=5){e.beginPath(),t(),n&&(e.fillStyle=n,e.fill()),e.lineWidth=r,e.strokeStyle=_m,e.stroke(),e.save(),e.globalAlpha=.35,e.translate(r*.3,r*.2),e.beginPath(),t(),e.lineWidth=r*.5,e.stroke(),e.restore()}function wm(e,t,n,r){e.save(),e.globalCompositeOperation=`source-atop`;for(let i=0;i<r;i++){e.fillStyle=ym()<.6?`rgba(30,20,12,${.25*ym()})`:`rgba(255,240,210,${.12*ym()})`;let r=.7+ym()*1.8;e.fillRect(ym()*t,ym()*n,r,r)}e.restore()}function Tm(){let[e,t]=bm(512,340);vm=7;let n=t.createLinearGradient(0,40,0,330);n.addColorStop(0,`#5a4031`),n.addColorStop(1,`#2e2119`),Cm(t,()=>Sm(t,[[40,40],[472,40],[462,70],[50,70]],!0),`#7d2f2c`,4),t.fillStyle=`#b48a4a`,t.fillRect(150,48,212,14),t.fillStyle=`rgba(33,26,20,.7)`;for(let e=156;e<360;e+=9)t.fillRect(e,50,2,10);Cm(t,()=>Sm(t,[[50,70],[462,70],[480,318],[32,318]],!0),n,6),Cm(t,()=>Sm(t,[[48,92],[464,92]],!1,1),null,3),t.strokeStyle=`#c49a52`,t.lineWidth=3,t.beginPath(),t.moveTo(52,98),t.lineTo(460,98),t.moveTo(40,296),t.lineTo(472,296),t.stroke(),t.strokeStyle=`rgba(232,210,170,.35)`,t.lineWidth=1.5;for(let e=0;e<5;e++)t.beginPath(),t.moveTo(110,160+e*12),t.lineTo(400,160+e*12),t.stroke();return t.fillStyle=`rgba(232,210,170,.5)`,[[150,196],[190,184],[230,172],[270,184],[310,166],[350,178]].forEach(([e,n])=>{t.beginPath(),t.ellipse(e,n,7,5,-.4,0,6.3),t.fill(),t.fillRect(e+5,n-30,2,30)}),Cm(t,()=>{t.ellipse(256,252,22,26,0,0,6.3)},`#c49a52`,4),t.fillStyle=_m,t.beginPath(),t.arc(256,246,6,0,6.3),t.fill(),t.fillRect(253,248,6,16),Cm(t,()=>Sm(t,[[46,318],[80,318],[74,336],[52,336]],!0),`#3b2a20`,4),Cm(t,()=>Sm(t,[[432,318],[466,318],[460,336],[438,336]],!0),`#3b2a20`,4),wm(t,512,340,2600),xm(e)}function Em(){let[e,t]=bm(520,110);vm=19;let n=t.createLinearGradient(0,10,0,100);n.addColorStop(0,`#6a4a37`),n.addColorStop(1,`#3a2a20`),Cm(t,()=>Sm(t,[[20,98],[500,98],[492,52],[440,20],[80,20],[28,52]],!0),n,6),t.strokeStyle=`#c49a52`,t.lineWidth=3,t.beginPath(),t.moveTo(40,86),t.lineTo(482,86),t.stroke(),t.strokeStyle=`rgba(232,210,170,.6)`,t.lineWidth=2.5,t.beginPath(),t.arc(260,56,14,.6,5.2),t.stroke(),t.beginPath();for(let e=0;e<10;e++){let n=e/10*Math.PI*2-Math.PI/2,r=e%2?4:9;t.lineTo(300+Math.cos(n)*r,50+Math.sin(n)*r)}return t.closePath(),t.stroke(),wm(t,520,110,900),xm(e)}function Dm(){let[e,t]=bm(160,160);return vm=23,Cm(t,()=>{t.rect(74,60,12,40)},`#b48a4a`,4),Cm(t,()=>{t.ellipse(48,80,34,22,0,0,6.3)},`#c49a52`,5),Cm(t,()=>{t.ellipse(112,80,34,22,0,0,6.3)},`#c49a52`,5),t.fillStyle=`#2e2119`,t.beginPath(),t.ellipse(48,80,13,8,0,0,6.3),t.ellipse(112,80,13,8,0,0,6.3),t.fill(),Cm(t,()=>{t.arc(80,80,9,0,6.3)},`#8c6d4a`,3),xm(e)}var Om=class{group=new un;lidPivot=new un;key;glow;mats=[];constructor(e=2.6,t){let n=e,r=e*340/512,i=e*520/512,a=i*110/520,o=e=>{let t=new Wr({map:e,transparent:!0,depthWrite:!1,fog:!1});return this.mats.push(t),t},s=new ni(new Ri(n,r),o(Tm()));s.position.y=-r/2+r*40/340;let c=new ni(new Ri(i,a),o(Em()));c.position.set(i/2-i*.04,a/2-a*.1,.002),this.lidPivot.position.set(-n/2+n*.06,0,.002),this.lidPivot.add(c),this.key=new ni(new Ri(n*.3,n*.3),o(Dm())),this.key.position.set(n*.56,-r*.38,-.001),this.glow=new Lr(new Cr({map:t,color:16767392,blending:2,depthWrite:!1,transparent:!0,opacity:0,fog:!1})),this.glow.position.set(0,r*.05,.01),this.glow.scale.set(n*1.6,n*1.2,1),this.group.add(this.key,s,this.lidPivot,this.glow),this.group.renderOrder=4,[s,c,this.key].forEach(e=>e.renderOrder=4),this.glow.renderOrder=5}set(e,t,n,r=1,i=1){this.lidPivot.rotation.z=e*1.15,this.key.rotation.z=t,this.glow.material.opacity=n*i;for(let e of this.mats)e.color.setScalar(r),e.opacity=i;this.group.visible=i>.002}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose()}),this.mats.forEach(e=>{e.map?.dispose(),e.dispose()}),this.glow.material.dispose()}},km=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Am=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,jm=(e,t,n)=>e+(t-e)*n,Mm=e=>e<=0?0:e>=1?1:1+2.6*(e-1)**3+1.6*(e-1)**2,Nm={calm:[6,4.4,12,56],build:[5.5,4,11,58],peak:[4.8,3.6,10.5,62],release:[7,5,13,54]},Pm=.6,Fm=480,Im=new U(0,1,0),Lm=19,Rm=22.6,zm=25.4,Bm=29.2,Vm=29,Hm=36.5,Um=32.6,Wm=37.6,Gm=33;function Km(){let e=[];for(let t=.6;t<18.4;)e.push(t),t+=.4*(1+2.8*(t/18.5)**2.2);return e}var qm=Km(),Jm=[783.99,659.25,783.99,659.25,587.33,659.25,523.25,440,523.25,587.33,659.25,587.33,523.25,587.33,392,523.25],Ym=`music/prologue-musicbox.ogg`,Xm=10,Zm=.8,Qm=e=>e<Xm?1:1-.30000000000000004*Math.min(1,(e-Xm)/8.600000000000001),$m=e=>{let t=0,n=.01;for(let r=0;r<e;r+=n)t+=Qm(r)*Math.min(n,e-r);return t};function eh(e){let t=[];for(let n=21.5;n<e-1.4;)t.push(n),n+=n<29?1.2:1;return t}var th=(e,t)=>{let n=-1;for(let r=0;r<e.length&&e[r]<=t;r++)n=r;return n},nh=class{W;h;view;opts;T=Fu.prologueSeconds;active=!0;wall0=0;offset;lastT;skipFrom=null;skipWall=0;holdStart=null;beats;events=[];evCursor=0;box;stars;starData=[];dust;dustData=[];rings=[];starFade=1;dressing=[];P0;D;B;fwd;right;tan;camEnd;lookEnd;fovEnd;firstPlanet;mb=null;sfx;pad=null;resolve;done;c=new G;c2=new G;c3=new G;v=new U;v2=new U;constructor(e,t,n,r={}){this.W=e,this.h=t,this.view=n,this.opts=r,this.offset=this.lastT=Math.max(0,Math.min(this.T,r.startAt??0)),this.done=new Promise(e=>this.resolve=e),this.sfx=r.audio?new Bf(r.audio.ctx,r.audio.out):null;let i=t.level;this.P0=Q(t.s0,t.y0),this.tan=_f(t.s0);let a=new U(-this.tan.z,0,this.tan.x),[o,s,c,l]=Nm[t.camKind]??Nm.calm;this.camEnd=this.P0.clone().addScaledVector(this.tan,-o).addScaledVector(a,c),this.camEnd.y=this.P0.y+s,this.lookEnd=this.P0.clone().addScaledVector(this.tan,5),this.lookEnd.y+=.2,this.fovEnd=l,this.firstPlanet=Math.max(0,i.planets.findIndex(e=>e.s1>=t.s0-1)),this.D=this.P0.clone().addScaledVector(this.tan,-10).addScaledVector(a,3),this.D.y+=16,this.B=this.D.clone().addScaledVector(Im,2.6),this.fwd=this.tan.clone().multiplyScalar(5.5).addScaledVector(a,-2.5).normalize(),this.right=new U().crossVectors(this.fwd,Im).normalize(),this.beats=eh(this.T),this.box=new Om(2.6,ad()),e.scene.add(this.box.group),this.stars=new af(360,ad(),e.fog,{additive:!0,order:2}),this.stars.mesh.renderOrder=-500;let u=this.stars.mesh.material;u.uniforms={...u.uniforms,fogNear:{value:1e8},fogFar:{value:1e9}};let d=11,f=()=>(d=d*16807%2147483647)/2147483647;for(let e=0;e<360;e++){let e=f()*Math.PI*2,t=.05+f()**.8*1.3,n=140+f()*80,r=this.P0.clone().add(new U(Math.cos(e)*Math.cos(t)*n,Math.sin(t)*n-20,Math.sin(e)*Math.cos(t)*n));this.starData.push({p:r,th:f()*.9,a:.35+f()*.6,s:.8+f()*2.2,tw:f()*6.28,early:f()<.35})}e.scene.add(this.stars.mesh),this.dust=new af(240,ad(),e.fog,{additive:!0,order:3});for(let e=0;e<240;e++){let e=f(),t=this.D.clone().lerp(this.P0,e).add(new U((f()-.5)*30,(f()-.5)*14,(f()-.5)*30));this.dustData.push({p:t,ph:f()*6.28,amp:.4+f()*1.2})}e.scene.add(this.dust.mesh);for(let t=0;t<2;t++){let t=new ni(new zi(.97,1,72),new Wr({color:16770744,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!1}));t.renderOrder=6,e.scene.add(t),this.rings.push(t)}let p=(e,t)=>t.forEach(t=>{t&&this.dressing.push({o:t,at:e,was:t.visible})});p(34,[e.dust.mesh]),p(31,[e.rings,e.threads,e.propBB?.mesh,e.shadows?.mesh,...e.spires,...e.drifts.map(e=>e.sprite)]),p(34.5,[e.flies.mesh,e.notes?.mesh,e.bridges?.mesh,e.hush,...e.sockets,...e.bells]),e.dotSprite.material.transparent=!0,e.scratch=0,this.buildAudio()}buildAudio(){let e=this.sfx;e&&(qm.forEach((t,n)=>{let r=(t/18.5)**3;this.events.push({t,fn:()=>this.mb===`failed`&&e.chime(Jm[n%Jm.length]*2*(1-.035*r),.05*(1-.35*r),1.6)})}),this.events.push({t:Lm,fn:()=>{this.thump(.22,90),e.chime(196,.05,.9)}}),this.events.push({t:19.12,fn:()=>e.chime(Jm[0]*4,.07,3.2)}),this.beats.forEach((t,n)=>this.events.push({t,fn:()=>{this.thump(.13+.08*km(21,30,t),70),t>Bm&&(e.chime(Jm[[6,5,4,0,4,5,6,8][n%8]]*2,.018+.045*km(Bm,36,t),1.8),this.startPad())}})),this.events.push({t:Lm,fn:()=>this.stopMusicBox(.05)}),this.events.sort((e,t)=>e.t-t.t),this.loadMusicBox(),this.evCursor=this.events.findIndex(e=>e.t>this.offset),this.evCursor<0&&(this.evCursor=this.events.length))}async loadMusicBox(){let e=this.opts.audio;if(!(!e||this.opts.freeze||this.offset>=18.5)){this.mb=`loading`;try{let t=await fetch(Ym);if(!t.ok)throw Error(Ym);let n=await e.ctx.decodeAudioData(await t.arrayBuffer()),r=this.lastT;if(!this.active||this.skipFrom!==null||r>=18.7||this.mb!==`loading`){this.mb===`loading`&&(this.mb=null);return}let i=e.ctx,a=i.currentTime,o=e=>a+Math.max(0,e-r),s=i.createBufferSource();s.buffer=n;let c=i.createGain();s.connect(c).connect(e.out),s.playbackRate.setValueAtTime(Qm(r),a);for(let e=Math.max(r,Xm);e<=18.600001000000002;e+=.5)s.playbackRate.linearRampToValueAtTime(Qm(e),o(e));let l=e=>Zm*(e<13.5?1:e<18.4?1-.65*(e-13.5)/4.9:.35*Math.max(0,1-(e-18.4)/.65));c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(l(r+.08),a+.08);for(let e=Math.max(r+.1,13.5);e<=19.05;e+=.25)c.gain.linearRampToValueAtTime(Math.max(1e-4,l(e)),o(e));s.start(a,$m(r)),s.stop(o(19.2)),this.mb={src:s,g:c}}catch(e){console.warn(`prologue music box: falling back to synth chimes`,e),this.mb=`failed`}}}stopMusicBox(e){let t=this.opts.audio,n=this.mb;if(!t||!n||typeof n==`string`){n===`loading`&&(this.mb=null);return}this.mb=null;let r=t.ctx.currentTime;n.g.gain.cancelScheduledValues(r),n.g.gain.setValueAtTime(n.g.gain.value,r),n.g.gain.linearRampToValueAtTime(1e-4,r+e);try{n.src.stop(r+e+.05)}catch{}}thump(e,t){let n=this.opts.audio;if(!n)return;let r=n.ctx,i=r.currentTime;for(let[a,o]of[[0,1],[.27,.6]]){let s=r.createOscillator(),c=r.createGain();s.type=`sine`,s.frequency.setValueAtTime(t,i+a),s.frequency.exponentialRampToValueAtTime(38,i+a+.18),c.gain.setValueAtTime(1e-4,i+a),c.gain.exponentialRampToValueAtTime(e*o,i+a+.02),c.gain.exponentialRampToValueAtTime(1e-4,i+a+.32),s.connect(c).connect(n.out),s.start(i+a),s.stop(i+a+.36)}}startPad(){let e=this.opts.audio;if(!e||this.pad)return;let t=e.ctx,n=t.createGain();n.gain.value=1e-4,n.connect(e.out);let r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.value=900,r.connect(n);let i=[130.81,196,261.63].map((e,n)=>{let i=t.createOscillator();return i.type=n===2?`sine`:`triangle`,i.frequency.value=e,i.detune.value=(n-1)*6,i.connect(r),i.start(),i});n.gain.setTargetAtTime(.045,t.currentTime,3),this.pad={o:i,g:n}}stopPad(e){let t=this.opts.audio;if(!t||!this.pad)return;let n=this.pad;this.pad=null,n.g.gain.setTargetAtTime(1e-4,t.ctx.currentTime,e/3),n.o.forEach(n=>n.stop(t.ctx.currentTime+e+.3))}skip(){this.active&&this.skipFrom===null&&(this.skipFrom=this.lastT,this.skipWall=performance.now(),this.view.line(null),this.view.card(!1),this.view.veil?.(!0),this.stopPad(.5),this.stopMusicBox(.4))}holdDown(){this.holdStart===null&&(this.holdStart=performance.now())}holdUp(){this.holdStart=null,this.view.hold(0)}timeAt(e){return this.wall0||=e,this.skipFrom===null?this.opts.freeze?this.offset:Math.min(this.T,this.offset+(e-this.wall0)/1e3):e-this.skipWall<Fm?this.skipFrom:this.T}frame(e){if(!this.active)return!1;let t=this.timeAt(e);if(this.holdStart!==null){let t=(e-this.holdStart)/1e3/Pm;this.view.hold(Math.min(1,t)),t>=1&&(this.holdUp(),this.skip())}for(;this.evCursor<this.events.length&&this.events[this.evCursor].t<=t;){let e=this.events[this.evCursor++];this.skipFrom===null&&t-e.t<.5&&e.fn()}if(this.lastT=t,this.renderAt(t),this.skipFrom===null){let e=null;for(let n of Fu.prologue)t>=n.at&&t<n.to&&(e=n.text);this.view.line(e)}return this.view.card(t>.3&&t<3.6&&this.skipFrom===null),this.view.bars(1-km(this.T-4,this.T-.3,t)),t>=this.T&&!this.opts.freeze&&this.finish(),this.active}heart(e){let t=th(this.beats,e);if(t<0)return 0;let n=e-this.beats[t];return Math.exp(-n*4.5)+(n>.27?.6*Math.exp(-(n-.27)*4.5):0)}dotPos(e,t){let n=this.v2.copy(this.B).addScaledVector(this.right,.55).addScaledVector(Im,.04);if(e<Lm)return t.copy(n);let r=km(Lm,Rm,e);t.copy(n).lerp(this.D,Am(r)).addScaledVector(this.right,Math.sin(r*Math.PI*1.5)*.55*(1-r)),t.y+=Math.sin(e*.9)*.12*r;let i=Am(km(Um,Wm,e));if(i>0){let e=t.clone();t.copy(e).lerp(this.P0,i),t.y+=Math.sin(i*Math.PI)*2}return t}renderAt(e){let t=this.W,n=this.h.level,r=e,i=this.heart(e),a=th(qm,e),o=a>=0&&e<18.6?Math.exp(-(e-qm[a])*5):0,s=1-km(13.5,Lm,e),c=Am(km(Vm,Hm,e))*(.94+.06*i),l=km(30,39,e),u=.5*s*(.9+.1*o),d=Math.max(u,c);this.c.setHex(197379).lerp(this.c3.setHex(cu.top),d);let f=this.c.clone();this.c.setHex(328708).lerp(this.c3.setHex(cu.bottom),d);let p=this.c.clone();this.c.setHex(657414).lerp(this.c3.setHex(cu.glow),c).lerp(this.c2.setHex(6965802),u*.8);let m=Math.max(0,1-this.h.restore*1.35),h=hu(this.h.restore),g=new H(jm(.5,cu.glowAt[0],km(28,36,e)),jm(.62,cu.glowAt[1],km(28,36,e)));t.setAtmosphere(f,p,this.c,g,jm(.2,m,km(26,38,e)),jm(.92,h,l),r);let _=n.finalPlanet,v=.12+.88*this.h.restore,y=this.firstPlanet;t.updatePlanets(n,this.h.s0,v,(e,n)=>e===_?9077108:t.planetHex[n],r,i*.4*c,(t,n)=>{let r=Math.min(Math.max(0,n-y),16);return km(30+r*.5,32.6+r*.5,e)}),t.updateDrifts(r);for(let t of this.dressing)t.o.visible=t.was&&e>=t.at;let b=0,x=this.c2.setHex(16773328);for(let e of this.starData){let t=e.early?.55*s*(.6+.4*Math.sin(r*1.3+e.tw)):0,n=Math.max(0,Math.min(1,(c-e.th)*4))*(.75+.25*Math.sin(r*1.4+e.tw)),a=Math.max(t,n)*e.a*this.starFade;a>.01&&this.stars.set(b++,e.p.x,e.p.y,e.p.z,e.s*(1+.3*i*c),x,a)}this.stars.commit(b);let S=0,C=this.c3.setHex(15258280),w=(.05+.32*c)*(1-km(37,40,e));if(w>.01&&c>.01)for(let e of this.dustData)this.dust.set(S++,e.p.x+Math.sin(r*.13+e.ph)*e.amp,e.p.y+Math.sin(r*.1+e.ph*2)*e.amp*.6,e.p.z+Math.cos(r*.11+e.ph)*e.amp,.22,C,w*(.6+.4*Math.sin(r*2+e.ph)));this.dust.commit(S);let T=this.dotPos(e,this.v);t.dot.visible=e>=Lm,t.dot.position.copy(T);let E=km(zm,27.4,e),D=e>=Lm?Math.exp(-(e-Lm)*2.2):0;t.dotSprite.visible=E>.001,t.dotSprite.material.opacity=Math.min(1,E*1.8),t.setDotPose(e<Bm?`sleep`:e>32.9&&e<36.5?`glide`:e>=36.5&&e<37.35?`jump`:`stand`);let O=1-km(37,39.5,e);t.dotGlow.scale.setScalar((.8+.6*i+1.6*D)*(1-E)+3*E*(1+.08*i*O)),t.dotGlow.material.opacity=Math.min(1,(.42+.5*i+.5*D)*(1-E)+(.7+.2*i*O)*E),t.dotGlow.position.y=.5*E+.4*(1-E);let k=.18+.82*Mm(E),A=e>37.35?Math.exp(-(e-37.35)*5)*Math.sin(Math.min(Math.PI,(e-37.35)*7)):0,j=2*k*(1+.04*i*O);t.dotSprite.scale.set(j*(1+.18*A),j*(1-.15*A),1);let ee=1-km(33,39,e),M=this.v2.copy(this.B).addScaledVector(Im,-.55+.45*km(15,Lm,e)).lerp(T,km(Lm,22.2,e)),N=1+1.7*Am(km(29.5,36.5,e)),te=jm(9,6.4,Am(km(0,Lm,e)))*jm(1,7.8/6.4,km(Lm,23,e))*N,P=M.clone().addScaledVector(this.fwd,-te).addScaledVector(Im,.35+1.4*(N-1));P.addScaledVector(this.right,Math.sin(r*.21)*.25*ee).addScaledVector(Im,Math.sin(r*.17+1)*.12*ee);let ne=M.clone().addScaledVector(this.tan,6*(N-1));ne.y-=3.5*(N-1)*km(31,36,e);let F=Am(km(Gm,this.T-.6,e));t.camera.position.copy(P.lerp(this.camEnd,F)),t.camera.lookAt(ne.lerp(this.lookEnd,F)),t.camera.fov=jm(46,this.fovEnd,F),t.camera.updateProjectionMatrix();let re=1-km(16.4,Lm,e)**2.2,ie=1.7*(e<18.5?e-e*e/37:9.25),ae=km(Lm,19.8,e);this.box.group.position.copy(this.B),this.box.group.quaternion.copy(t.camera.quaternion),this.box.set(re,ie,(.55+.45*o)*s*re,jm(jm(.55,.9,s),.22,ae),1-km(19.4,23.5,e)),this.rings.forEach((n,r)=>{let i=th(this.beats,e)-r,a=i>=0?e-this.beats[i]:99,o=km(28,30,e)*O;n.visible=o>0&&a<2.4,n.visible&&(n.position.copy(T).addScaledVector(Im,.6),n.quaternion.copy(t.camera.quaternion),n.scale.setScalar(.8+a*(1.4+2.2*c)),n.material.opacity=.2*o*(1-a/2.4)**2)}),t.updatePulses(0),t.render()}finish(){if(!this.active)return;this.active=!1,this.stopPad(2.5),this.stopMusicBox(.3),this.view.hold(0),this.view.done();let e=this.W;for(let e of this.dressing)e.o.visible=e.was;e.dotSprite.visible=!0,e.dotSprite.material.opacity=1,e.setDotPose(`stand`),e.scene.remove(this.box.group,this.dust.mesh,...this.rings),this.box.dispose(),this.dust.geo.dispose(),this.resolve()}tail(e){if(this.starFade<=0)return!1;this.starFade=Math.max(0,this.starFade-e/4);let t=0,n=this.c2.setHex(16773328);for(let e of this.starData){let r=Math.max(0,Math.min(1,(1-e.th)*4))*e.a*this.starFade;r>.01&&this.stars.set(t++,e.p.x,e.p.y,e.p.z,e.s,n,r)}return this.stars.commit(t),this.starFade<=0?(this.W.scene.remove(this.stars.mesh),this.stars.geo.dispose(),!1):!0}},rh=1.25;function ih(e){let t=e%rh;return Math.exp(-t*4.5)+(t>.27?.55*Math.exp(-(t-.27)*4.5):0)}var ah=class{W;box;floaters=[];px=0;py=0;tx=0;ty=0;logo=null;constructor(e){this.W=e,this.box=new Om(34,ad()),e.scene.add(this.box.group);let t=new Ta(58,window.innerWidth/Math.max(1,window.innerHeight),.1,400);t.position.set(14,4.5,9),t.lookAt(-1,1.2,-22),t.updateMatrixWorld();let n=new U(.5,.12,.5).unproject(t).sub(t.position).normalize();this.box.group.position.copy(t.position).addScaledVector(n,110);let r=5,i=()=>(r=r*16807%2147483647)/2147483647;for(let t=0;t<16;t++){let n=16+i()**1.2*60,r=new Lr(new Cr({map:Td(wd[t%wd.length]),color:12102552,transparent:!0,opacity:.25+.35*(1-n/80),depthWrite:!1,fog:!0}));r.scale.setScalar(.5+n*.035+i()*.6);let a=new U(14-n*.48+(i()-.5)*n*1.1,4.5-n*.1+(i()-.3)*n*.55,9-n);e.scene.add(r),this.floaters.push({sp:r,base:a,speed:.6/Math.sqrt(n),bob:i()*6.28,spin:(i()-.5)*.25,span:24+n*2.2,off:i()*200})}window.addEventListener(`pointermove`,this.onMove)}onMove=e=>{this.tx=e.clientX/window.innerWidth-.5,this.ty=e.clientY/window.innerHeight-.5};frame(e){let t=e/1e3,n=this.W,r=ih(t);this.logo??=document.querySelector(`.logo .o`),this.logo?.style.setProperty(`--beat`,r.toFixed(3)),this.px+=(this.tx-this.px)*.03,this.py+=(this.ty-this.py)*.03,n.setAtmosphere(new G(1380879),new G(2893086),new G(4864552).multiplyScalar(1+.12*r),new H(.5,.62),.9,.75,t);let i={planets:n.titlePlanets,notes:[],friends:[],bells:[]};n.updatePlanets(i,30,1,(e,t)=>n.planetHex[t],t,r*.3),n.updateDrifts(t);let a=n.titlePlanets[0];a&&(n.dot.visible=!0,n.dot.position.copy(Q(a.sc-1.2,ou(a,a.sc-1.2)??a.top)),n.dotSprite.scale.setScalar(2*(1+.025*r)),n.dotGlow.material.opacity=.5+.22*r,n.dotGlow.scale.setScalar(2.6*(1+.1*r))),n.updateParticles(n.dot.position,1/60,.1,.3,0);for(let e of this.floaters){let n=e.base.x+(e.off+t*e.speed)%e.span-e.span/2;e.sp.position.set(n,e.base.y+Math.sin(t*.4+e.bob)*.5,e.base.z),e.sp.material.rotation=Math.sin(t*.25+e.bob)*.3+t*e.spin}this.box.set(0,0,0,.5,.2+.03*r),this.box.group.quaternion.copy(n.camera.quaternion),n.camera.position.set(14+Math.sin(t/9)*1.6+this.px*2.2,4.5+Math.sin(t/7)*.3-this.py*1.2,9),n.camera.lookAt(-1+this.px*.8,1.2-this.py*.5,-22),n.camera.fov=58,n.camera.updateProjectionMatrix(),n.render()}dispose(){window.removeEventListener(`pointermove`,this.onMove)}},oh=`modulepreload`,sh=function(e,t){return new URL(e,t).href},ch={},lh=function(e){return e.pathname.endsWith(`.css`)},uh=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},dh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=sh(t,n);let r=s(t),i=lh(r);return uh(ch,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:oh,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},fh=new URLSearchParams(location.search),ph=document.getElementById(`game`),mh=new Ff(ph);mh.buildTitle();var hh=new ah(mh),gh=new pm,_h=new Il,$=null,vh=null,yh=null,bh=!1,xh=null,Sh=0,Ch=()=>(gh.veil(!0),new Promise(e=>setTimeout(e,480))),wh=new Map;async function Th(e){let t=e.kind===`builtin`?e.track.id:`${e.file.name}:${e.file.size}`,n=wh.get(t);if(n)return n;gh.show(`loading`),gh.progress(0,``);let r;if(e.kind===`builtin`){let t=await fetch(e.track.url);if(!t.ok)throw Error(`Could not load ${e.track.url}`);r=await t.arrayBuffer()}else r=await e.file.arrayBuffer();let i=await vl(r,_h.ctx),a=await wl(i,(e,t)=>gh.progress(e,t)),o=e.kind===`builtin`?e.track.grid:void 0;o&&$l(a,o);let s=Nl(a);o&&eu(s,a,o),s.harmony=await Wl(i,a,s);let c={buffer:i,an:a,st:s};return wh.set(t,c),c}var Eh=new Map;function Dh(){if(fh.has(`party`)){let e=fh.get(`party`)??``;return e===`none`||e===``?[]:[...new Set(e.split(`,`).map(Number).filter(e=>Number.isInteger(e)&&e>=0&&e<7))]}if(fh.has(`buff`)){let e=Number(fh.get(`buff`));return e>=0&&e<7?[e]:[]}return null}async function Oh(e,t=`auto`,n=0,r=!1){if(bh)return;bh=!0,xh=e,Sh=n;let i=_p[n]??_p[0];try{await _h.ctx.resume().catch(()=>{});let{buffer:a,an:o,st:s}=await Th(i.track?{kind:`builtin`,track:i.track}:e),c=Hp(),l=[],u=Dh();if(i.bring===`party`){if(u)l=u.slice(0,2);else if(r&&Eh.has(n))l=Eh.get(n);else if(c.length){let e=i.id===`ch2`?Y.ch2.card:i.id===`fin`?Y.fin.card:Y.ch1card;bh=!1,l=await gh.chooseParty(c,e,Wp().length?Wp():c.slice(0,2)),bh=!0,Gp(l)}Eh.set(n,l)}else i.bring===`all`&&(l=u??(c.length?c:bp?Array.from({length:7},(e,t)=>t):[]));await Ch(),kh(),hh?.dispose(),hh=null,mh.renderer.dispose(),mh=new Ff(ph),_h.buffer=a,$=new im(mh,_h,o,s,{caption:(e,t)=>gh.caption(e,t),hud:e=>gh.updateHud(e,$?.born??[]),beat:e=>gh.beat(e),end:e=>{Cp(i.chapter+1);let t=_p[n+1];Ch().then(()=>{gh.showEnd(e,()=>xh&&Oh(xh,`none`,n),Ah,t?()=>xh&&Oh(xh,`auto`,n+1):void 0),gh.veil(!1)})}},{startAt:Number(fh.get(`t`))||0,autoplay:fh.get(`auto`)===`1`,friends:Number(fh.get(`friends`))||0,stage:i,bring:l,party:l}),mh.render(),gh.setStage(i.id);let d=fh.get(`skipintro`)===`1`||fh.get(`skipIntro`)===`1`,f=!1;try{f=sessionStorage.getItem(`echo.prologueSeen`)===`1`}catch{}let p=i.chapter===1&&(t===`prologue`||t===`auto`&&!f&&!d);if(bh=!1,p){try{sessionStorage.setItem(`echo.prologueSeen`,`1`)}catch{}let e={level:$.level,s0:$.level.sAt($.opts.startAt??0),y0:$.y,camKind:$.clock.section.kind,restore:$.restore},t=gh.prologueOverlay(),n=$,r=new nh(mh,e,t,{startAt:Number(fh.get(`prologueAt`))||0,freeze:fh.get(`freeze`)===`1`,audio:{ctx:_h.ctx,out:_h.sfx}});if(vh=r,gh.veil(!1),t.skipBtn.onclick=e=>{e.stopPropagation(),r.skip()},t.skipBtn.onpointerdown=e=>e.stopPropagation(),t.root.onpointerdown=()=>{_h.ctx.resume().catch(()=>{}),r.holdDown()},window.__prologue=r,await r.done,$!==n)return;vh=null,yh=r}if(i.id===`ch2`&&t!==`none`&&!d){let e=$;$.introPlayed=!0,Nh=!0;let t=cm({ctx:_h.ctx,out:_h.sfx});if(gh.veil(!1),await t,Nh=!1,$!==e)return}gh.show(`hud`),await $.start(),gh.veil(!1),window.__echo={game:$,an:o,st:s,level:$.level}}catch(e){bh=!1,gh.veil(!1),console.warn(e),alert(e.message),Ah()}}function kh(){_h.stop(),vh=null,yh=null,$&&=($.paused=!0,$.disposeDark(),null)}async function Ah(){await Ch(),kh(),_u(`light`),_h.resume(),hh?.dispose(),mh.renderer.dispose(),mh=new Ff(ph),mh.buildTitle(),hh=new ah(mh),gh.show(`title`),gh.veil(!1)}function jh(e){$&&$.phase!==`done`&&($.paused=e,gh.setPaused(e),e?_h.pause():_h.resume())}gh.onPlay=e=>Oh(e,`auto`),gh.onPrologue=e=>Oh(e,`prologue`),gh.onChapter=(e,t)=>Oh(e,t===0?`none`:`auto`,t),gh.onResume=()=>jh(!1),gh.onRestart=()=>{xh&&(_h.resume(),Oh(xh,`none`,Sh,!0))},gh.onQuit=Ah;var Mh=()=>$&&!$.paused&&!gh.hud.classList.contains(`hidden`),Nh=!1;window.addEventListener(`keydown`,e=>{Nh||(vh?e.code===`Escape`?vh.skip():(e.code===`Space`||e.code===`Enter`)&&!e.repeat&&(e.preventDefault(),vh.holdDown()):e.code===`Escape`||e.code===`KeyP`?$&&jh(!$.paused):(e.code===`Space`||e.code===`ArrowUp`||e.code===`KeyW`||e.code===`Enter`)&&!e.repeat&&Mh()&&(e.preventDefault(),$.press()))}),window.addEventListener(`keydown`,e=>{Nh||(e.code===`ShiftLeft`||e.code===`ShiftRight`||e.code===`KeyX`)&&!e.repeat&&Mh()&&(e.preventDefault(),$.dashPress())}),ph.addEventListener(`contextmenu`,e=>e.preventDefault());var Ph=null;ph.addEventListener(`touchstart`,e=>{e.touches.length===2&&Mh()&&$.dashPress();let t=e.touches[0];Ph={x:t.clientX,y:t.clientY,t:performance.now()}},{passive:!0}),ph.addEventListener(`touchmove`,e=>{let t=e.touches[0];Ph&&Mh()&&t.clientX-Ph.x>60&&Math.abs(t.clientY-Ph.y)<50&&performance.now()-Ph.t<300&&(Ph=null,$.dashPress())},{passive:!0}),window.addEventListener(`keyup`,e=>{vh&&(e.code===`Space`||e.code===`Enter`)&&vh.holdUp(),(e.code===`Space`||e.code===`ArrowUp`||e.code===`KeyW`||e.code===`Enter`)&&$&&$.release()}),gh.hud.style.pointerEvents=`none`,ph.addEventListener(`pointerdown`,e=>{Mh()&&(e.preventDefault(),e.button===2?$.dashPress():$.press())}),window.addEventListener(`pointerup`,()=>{vh?.holdUp(),$?.release()}),window.addEventListener(`pointercancel`,()=>{vh?.holdUp(),$?.release()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$&&!$.paused&&!vh&&jh(!0)}),window.addEventListener(`resize`,()=>mh.resize());var Fh=0;function Ih(e){let t=Fh?Math.min(.1,(e-Fh)/1e3):0;Fh=e,vh?vh.frame(e):$?($.frame(e),yh&&!$.paused&&!yh.tail(t)&&(yh=null)):hh?.frame(e),requestAnimationFrame(Ih)}requestAnimationFrame(Ih),gh.show(`title`),fh.get(`prologue`)===`1`?Oh(gh.choice,`prologue`):fh.has(`ch`)&&Oh(gh.choice,fh.get(`film`)===`1`?`auto`:`none`,Math.max(0,Math.min(_p.length-1,Number(fh.get(`ch`))-1))),fh.get(`art`)===`1`&&dh(()=>Promise.resolve().then(()=>Iu).then(e=>{let t=document.createElement(`div`);t.style.cssText=`position:fixed;inset:0;overflow:auto;background:#5b5045;display:flex;flex-wrap:wrap;gap:6px;padding:8px;z-index:9;align-content:flex-start`;let n=(e,n=120)=>{let r=e.image,i=document.createElement(`img`);i.src=r.toDataURL(),i.style.height=n+`px`,i.style.background=`#2a241e`,t.appendChild(i)};[`stand`,`jump`,`glide`,`sleep`].forEach(t=>n(e.dotTex(t),150));for(let e=0;e<8;e++)n(Jd(e),90);for(let e=0;e<8;e++)n(Yd(e),60);e.PROPS.forEach(t=>n(e.propTex(t),150)),e.DRIFTS.forEach(t=>n(e.driftTex(t),90)),[0,1,2,3].forEach(t=>n(e.spireTex(t),200)),n(e.hushTex(),220),n(e.bellTex(),120),n(e.flowerTex(),80),n(e.noteTex(),64),n(e.glowTex(),64),n(e.paperTex(),160),document.body.appendChild(t)}),void 0,import.meta.url);