/*! three.js (c) 2010-2026 three.js authors, MIT. meshoptimizer (c) 2016-2025 Arseny Kapoulkine, MIT. fflate (c) Arjun Barrett, MIT. Xem giay-phep.txt */
var _c="183";var If=0,Ch=1,Ff=2;var Ia=1,Lf=2,zr=3,ei=0,an=1,Be=2,Ci=0,Vs=1,$s=2,Rh=3,Ph=4,si=5;var gs=100,Nf=101,kf=102,Uf=103,Of=104,Ms=200,Ri=201,Bf=202,zf=203,vs=204,Ln=205,Gf=206,Vf=207,Hf=208,Wf=209,qf=210,Xf=211,jf=212,$f=213,Kf=214,Vo=0,Ho=1,Wo=2,Hs=3,qo=4,Xo=5,jo=6,$o=7,Dh=0,Yf=1,Jf=2,Un=0,Ih=1,Fh=2,Lh=3,Nh=4,kh=5,Uh=6,Oh=7;var Bh=300,Ss=301,Ks=302,Mc=303,Sc=304,Fa=306,Ko=1e3,qn=1001,Yo=1002,Ne=1003,Zf=1004;var La=1005;var Ue=1006,wc=1007;var Pi=1008;var vn=1009,zh=1010,Gh=1011,Gr=1012,ri=1013,un=1014,Ke=1015,Tn=1016,Tc=1017,Ac=1018,Vr=1020,Vh=35902,Hh=35899,Wh=1021,qh=1022,fn=1023,_i=1026,ws=1027,Na=1028,Ec=1029,Ys=1030,Hr=1031;var Cc=1033,ka=33776,Ua=33777,Oa=33778,Ba=33779,Rc=35840,Pc=35841,Dc=35842,Ic=35843,Fc=36196,Lc=37492,Nc=37496,kc=37488,Uc=37489,Oc=37490,Bc=37491,zc=37808,Gc=37809,Vc=37810,Hc=37811,Wc=37812,qc=37813,Xc=37814,jc=37815,$c=37816,Kc=37817,Yc=37818,Jc=37819,Zc=37820,Qc=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,rl=36285,al=36286;var ha=2300,Jo=2301,Go=2302,gh=2303,vh=2400,bh=2401,xh=2402;var Qf=3200;var td=0,ed=1,Yi="",Fn="srgb",Xi="srgb-linear",ua="linear",ve="srgb";var Gs=7680;var yh=519,nd=512,id=513,sd=514,Wr=515,rd=516,ad=517,ol=518,od=519,_h=35044,Ji=35048;var Ye="300 es",ti=2e3,fa=2001;function Mm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=da("canvas");return i.style.display="block",i}var sf={},Fr=null;function Xh(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=ld(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=ld(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pa(...i){let t=i.join(" ");t in sf||(sf[t]=!0,Bt(...i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ud={[Vo]:Ho,[Wo]:jo,[qo]:$o,[Hs]:Xo,[Ho]:Vo,[jo]:Wo,[$o]:qo,[Xo]:Hs},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,Zo=180/Math.PI;function za(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function wm(i,t){return(i%t+t)%t}function jl(i,t,e){return(1-e)*i+e*t}function ia(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-o*d,t[e+2]=l*p+h*d+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new U,rf=new Mi,Yt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],b=s[4],_=s[7],E=s[2],w=s[5],R=s[8];return r[0]=a*x+o*v+c*E,r[3]=a*m+o*b+c*w,r[6]=a*g+o*_+c*R,r[1]=l*x+h*v+f*E,r[4]=l*m+h*b+f*w,r[7]=l*g+h*_+f*R,r[2]=u*x+d*v+p*E,r[5]=u*m+d*b+p*w,r[8]=u*g+d*_+p*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Yt,af=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:t,whitePoint:n,transfer:ua,toXYZ:af,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:af,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var le=Tm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=da("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,Lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=za(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Em=0,Jl=new U,gn=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Ue,a=Pi,o=fn,c=vn,l=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=za(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ko:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ko:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Bh;gn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(d+1)/2,E=(g+1)/2,w=(h+u)/4,R=(f+x)/4,y=(p+m)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=R/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new gn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends tc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ce=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,p,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,x,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Rm)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ls.crossVectors(n,Dn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ls.crossVectors(n,Dn)),ls.normalize(),mo.crossVectors(Dn,ls),s[0]=ls.x,s[4]=mo.x,s[8]=Dn.x,s[1]=ls.y,s[5]=mo.y,s[9]=Dn.y,s[2]=ls.z,s[6]=mo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],_=n[11],E=n[15],w=s[0],R=s[4],y=s[8],T=s[12],D=s[1],C=s[5],L=s[9],F=s[13],V=s[2],B=s[6],O=s[10],G=s[14],Q=s[3],tt=s[7],dt=s[11],Mt=s[15];return r[0]=a*w+o*D+c*V+l*Q,r[4]=a*R+o*C+c*B+l*tt,r[8]=a*y+o*L+c*O+l*dt,r[12]=a*T+o*F+c*G+l*Mt,r[1]=h*w+f*D+u*V+d*Q,r[5]=h*R+f*C+u*B+d*tt,r[9]=h*y+f*L+u*O+d*dt,r[13]=h*T+f*F+u*G+d*Mt,r[2]=p*w+x*D+m*V+g*Q,r[6]=p*R+x*C+m*B+g*tt,r[10]=p*y+x*L+m*O+g*dt,r[14]=p*T+x*F+m*G+g*Mt,r[3]=v*w+b*D+_*V+E*Q,r[7]=v*R+b*C+_*B+E*tt,r[11]=v*y+b*L+_*O+E*dt,r[15]=v*T+b*F+_*G+E*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=c*d-l*u,b=o*d-l*f,_=o*u-c*f,E=a*d-l*h,w=a*u-c*h,R=a*f-o*h;return e*(x*v-m*b+g*_)-n*(p*v-m*E+g*w)+s*(p*b-x*E+g*R)-r*(p*_-x*w+m*R)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,b=e*c-s*a,_=e*l-r*a,E=n*c-s*o,w=n*l-r*o,R=s*l-r*c,y=h*x-f*p,T=h*m-u*p,D=h*g-d*p,C=f*m-u*x,L=f*g-d*x,F=u*g-d*m,V=v*F-b*L+_*C+E*D-w*T+R*y;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/V;return t[0]=(o*F-c*L+l*C)*B,t[1]=(s*L-n*F-r*C)*B,t[2]=(x*R-m*w+g*E)*B,t[3]=(u*w-f*R-d*E)*B,t[4]=(c*D-a*F-l*T)*B,t[5]=(e*F-s*D+r*T)*B,t[6]=(m*_-p*R-g*b)*B,t[7]=(h*R-u*_+d*b)*B,t[8]=(a*L-o*D+l*y)*B,t[9]=(n*D-e*L-r*y)*B,t[10]=(p*w-x*_+g*v)*B,t[11]=(f*_-h*w-d*v)*B,t[12]=(o*T-a*C-c*y)*B,t[13]=(e*C-n*T+s*y)*B,t[14]=(x*b-p*E-m*v)*B,t[15]=(h*E-f*b+u*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,v=c*l,b=c*h,_=c*f,E=n.x,w=n.y,R=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+_)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(u+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+b)*R,s[9]=(m-v)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),c=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let l=1/a,h=1/o,f=1/c;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===ti)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===fa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===ti)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===fa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_r=new U,Jn=new ce,Cm=new U(0,0,0),Rm=new U(1,1,1),ls=new U,mo=new U,Dn=new U,cf=new ce,lf=new Mi,Si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,hf=new U,Mr=new Mi,zi=new ce,go=new U,sa=new U,Dm=new U,Im=new Mi,uf=new U(1,0,0),ff=new U(0,1,0),df=new U(0,0,1),pf={type:"added"},Fm={type:"removed"},Sr={type:"childadded",child:null},Zl={type:"childremoved",child:null},wn=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Si,n=new Mi,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Yt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(uf,t)}rotateY(t){return this.rotateOnAxis(ff,t)}rotateZ(t){return this.rotateOnAxis(df,t)}translateOnAxis(t,e){return hf.copy(t).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uf,t)}translateY(t){return this.translateOnAxis(ff,t)}translateZ(t){return this.translateOnAxis(df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(sa,go,this.up):zi.lookAt(go,sa,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(zi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fm),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};wn.DEFAULT_UP=new U(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=wm(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ql(a,r,t+1/3),this.g=Ql(a,r,t),this.b=Ql(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return le.workingToColorSpace(ln.copy(this),t),Math.round(oe(ln.r*255,0,255))*65536+Math.round(oe(ln.g*255,0,255))*256+Math.round(oe(ln.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Fn){le.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(vo);let n=jl(hs.h,vo.h,e),s=jl(hs.s,vo.s,e),r=jl(hs.l,vo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Zt;Zt.NAMES=fd;var wi=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new U,Gi=new U,th=new U,Vi=new U,wr=new U,Tr=new U,mf=new U,eh=new U,nh=new U,ih=new U,sh=new Ie,rh=new Ie,ah=new Ie,ms=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),Gi.subVectors(n,e),th.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Gi),c=Zn.dot(th),l=Gi.dot(Gi),h=Gi.dot(th),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,n),ah.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),Gi.subVectors(t,e),Zn.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),Zn.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,n),Tr.subVectors(r,n),eh.subVectors(t,n);let c=wr.dot(eh),l=Tr.dot(eh);if(c<=0&&l<=0)return e.copy(n);nh.subVectors(t,s);let h=wr.dot(nh),f=Tr.dot(nh);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(wr,a);ih.subVectors(t,r);let d=wr.dot(ih),p=Tr.dot(ih);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Tr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return mf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(mf,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),xo.subVectors(this.max,ra),Ar.subVectors(t.a,ra),Er.subVectors(t.b,ra),Cr.subVectors(t.c,ra),us.subVectors(Er,Ar),fs.subVectors(Cr,Er),Us.subVectors(Ar,Cr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Us.z,Us.y,us.z,0,-us.x,fs.z,0,-fs.x,Us.z,0,-Us.x,-us.y,us.x,0,-fs.y,fs.x,0,-Us.y,Us.x,0];return!oh(e,Ar,Er,Cr,xo)||(e=[1,0,0,0,1,0,0,0,1],!oh(e,Ar,Er,Cr,xo))?!1:(yo.crossVectors(us,fs),e=[yo.x,yo.y,yo.z],oh(e,Ar,Er,Cr,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,bo=new Ti,Ar=new U,Er=new U,Cr=new U,us=new U,fs=new U,Us=new U,ra=new U,xo=new U,yo=new U,Os=new U;function oh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Os.fromArray(i,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=t.dot(Os),l=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Xe=new U,_o=new Wt,Nm=0,Ut=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_h,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ia(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ia(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ia(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ia(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ia(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_h&&(t.usage=this.usage),t}};var ga=class extends Ut{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends Ut{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var rn=class extends Ut{constructor(t,e,n){super(new Float32Array(t),e,n)}},km=new Ti,aa=new U,ch=new U,Ai=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):km.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(ch)),this.expandByPoint(aa.copy(t.center).sub(ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Um=0,Wn=new ce,lh=new wn,Rr=new U,In=new Ti,oa=new Ti,nn=new U,Ce=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mm(t)?va:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(In.min,oa.min),In.expandByPoint(nn),nn.addVectors(In.max,oa.max),In.expandByPoint(nn)):(In.expandByPoint(oa.min),In.expandByPoint(oa.max))}In.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)nn.fromBufferAttribute(o,l),c&&(Rr.fromBufferAttribute(t,l),nn.add(Rr)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let y=0;y<n.count;y++)o[y]=new U,c[y]=new U;let l=new U,h=new U,f=new U,u=new Wt,d=new Wt,p=new Wt,x=new U,m=new U;function g(y,T,D){l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,D),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,D),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),o[y].add(x),o[T].add(x),o[D].add(x),c[y].add(m),c[T].add(m),c[D].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let y=0,T=v.length;y<T;++y){let D=v[y],C=D.start,L=D.count;for(let F=C,V=C+L;F<V;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new U,_=new U,E=new U,w=new U;function R(y){E.fromBufferAttribute(s,y),w.copy(E);let T=o[y];b.copy(T),b.sub(E.multiplyScalar(E.dot(T))).normalize(),_.crossVectors(w,T);let C=_.dot(c[y])<0?-1:1;a.setXYZW(y,b.x,b.y,b.z,C)}for(let y=0,T=v.length;y<T;++y){let D=v[y],C=D.start,L=D.count;for(let F=C,V=C+L;F<V;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Ut(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Om=0,$i=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=za(),this.name="",this.type="Material",this.blending=Vs,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vs,this.blendDst=Ln,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ln&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new U,hh=new U,Mo=new U,ds=new U,uh=new U,So=new U,fh=new U,Ws=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=ds.dot(this.direction),c=-ds.dot(Mo),l=ds.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hh).addScaledVector(Mo,u),d}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){uh.subVectors(e,t),So.subVectors(n,t),fh.crossVectors(uh,So);let a=this.direction.dot(fh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ds.subVectors(this.origin,t);let c=o*this.direction.dot(So.crossVectors(ds,So));if(c<0)return null;let l=o*this.direction.dot(uh.cross(ds));if(l<0||c+l>a)return null;let h=-o*ds.dot(fh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ba=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gf=new ce,Bs=new Ws,wo=new Ai,vf=new U,To=new U,Ao=new U,Eo=new U,dh=new U,Co=new U,bf=new U,Ro=new U,Se=class extends wn{constructor(t=new Ce,e=new ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(dh.fromBufferAttribute(f,t),a?Co.addScaledVector(dh,h):Co.addScaledVector(dh.sub(e),h))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(wo.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(wo,vf)===null||Bs.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(gf.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(gf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=b;_<E;_+=3){let w=o.getX(_),R=o.getX(_+1),y=o.getX(_+2);s=Po(this,g,t,n,l,h,f,w,R,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=Po(this,a,t,n,l,h,f,v,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=b;_<E;_+=3){let w=_,R=_+1,y=_+2;s=Po(this,g,t,n,l,h,f,w,R,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,_=m+2;s=Po(this,a,t,n,l,h,f,v,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bm(i,t,e,n,s,r,a,o){let c;if(t.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ei,o),c===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ro);return l<e.near||l>e.far?null:{distance:l,point:Ro.clone(),object:i}}function Po(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,To),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Eo);let h=Bm(i,t,e,n,To,Ao,Eo,bf);if(h){let f=new U;ms.getBarycoord(bf,To,Ao,Eo,f),s&&(h.uv=ms.getInterpolatedAttribute(s,o,c,l,f,new Wt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,o,c,l,f,new Wt)),a&&(h.normal=ms.getInterpolatedAttribute(a,o,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};ms.getNormal(To,Ao,Eo,u.normal),h.face=u,h.barycoord=f}return h}var Ki=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ne,h=Ne,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class extends Ut{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ph=new U,zm=new U,Gm=new Yt,yi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ph.subVectors(n,e).cross(zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ph),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gm.getNormalMatrix(t),s=this.coplanarPoint(ph).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new Ai,Vm=new Wt(.5,.5),Do=new U,xa=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,g-p,E-v).normalize(),s[1].setComponents(l+a,d+h,g+p,E+v).normalize(),s[2].setComponents(l+o,d+f,g+x,E+b).normalize(),s[3].setComponents(l-o,d-f,g-x,E-b).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,d-u,g-m,E-_).normalize();else if(s[4].setComponents(l-c,d-u,g-m,E-_).normalize(),e===ti)s[5].setComponents(l+c,d+u,g+m,E+_).normalize();else if(e===fa)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Vm.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ec=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nc=new U,ic=new U,xf=new ce,ca=new Ws,Io=new Ai,mh=new U,yf=new U,sc=class extends wn{constructor(t=new Ce,e=new ec){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)nc.fromBufferAttribute(e,s-1),ic.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=nc.distanceTo(ic);t.setAttribute("lineDistance",new rn(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;xf.copy(s).invert(),ca.copy(t.ray).applyMatrix4(xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=h.getX(x),v=h.getX(x+1),b=Fo(this,t,ca,c,g,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Fo(this,t,ca,c,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=Fo(this,t,ca,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Fo(this,t,ca,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(nc.fromBufferAttribute(o,s),ic.fromBufferAttribute(o,r),e.distanceSqToSegment(nc,ic,mh,yf)>n)return;mh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(mh);if(!(l<t.near||l>t.far))return{distance:l,point:yf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _f=new U,Mf=new U,ya=class extends sc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_f.fromBufferAttribute(e,s),Mf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_f.distanceTo(Mf);t.setAttribute("lineDistance",new rn(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rc=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sf=new ce,Mh=new Ws,Lo=new Ai,No=new U,_a=class extends wn{constructor(t=new Ce,e=new rc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;Sf.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(Sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=l.getX(p);No.fromBufferAttribute(f,m),wf(No,m,c,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)No.fromBufferAttribute(f,p),wf(No,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wf(i,t,e,n,s,r,a){let o=Mh.distanceSqToPoint(i);if(o<e){let c=new U;Mh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ma=class extends gn{constructor(t=[],e=Ss,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sa=class extends gn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ni=class extends gn{constructor(t,e,n=un,s,r,a,o=Ne,c=Ne,l,h=_i,f=1){if(h!==_i&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ac=class extends ni{constructor(t,e=un,n=Ss,s,r,a=Ne,o=Ne,c,l=_i){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Or=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(f,2));function p(x,m,g,v,b,_,E,w,R,y,T){let D=_/R,C=E/y,L=_/2,F=E/2,V=w/2,B=R+1,O=y+1,G=0,Q=0,tt=new U;for(let dt=0;dt<O;dt++){let Mt=dt*C-F;for(let bt=0;bt<B;bt++){let Vt=bt*D-L;tt[x]=Vt*v,tt[m]=Mt*b,tt[g]=V,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[g]=w>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(bt/R),f.push(1-dt/y),G+=1}}for(let dt=0;dt<y;dt++)for(let Mt=0;Mt<R;Mt++){let bt=u+Mt+B*dt,Vt=u+Mt+B*(dt+1),Te=u+(Mt+1)+B*(dt+1),pe=u+(Mt+1)+B*dt;c.push(bt,Vt,pe),c.push(Vt,Te,pe),Q+=6}o.addGroup(d,Q,T),d+=Q,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=$m(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Ta(r,a,e,o,c,l,0),a}function dd(i,t,e,n,s){let r;if(s===r0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Tf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Tf(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(Ea(r),r=r.next),r}function qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||ke(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?qm(i,n,s,r):Wm(i)){t.push(c.i,i.i,l.i),Ea(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Xm(qs(i),t),Ta(i,t,e,n,s,r,2)):a===2&&jm(i,t,e,n,s,r):Ta(qs(i),t,e,n,s,r,1);break}}}function Wm(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&la(s,o,r,c,a,l,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),p=Math.min(h,f,u),x=Math.max(o,c,l),m=Math.max(h,f,u),g=Sh(d,p,t,e,n),v=Sh(x,m,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=g&&_&&_.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&la(o,h,c,f,l,u,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&la(o,h,c,f,l,u,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&la(o,h,c,f,l,u,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&la(o,h,c,f,l,u,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Br(n,s)&&md(n,e,e.next,s)&&Aa(n,s)&&Aa(s,n)&&(t.push(n.i,e.i,s.i),Ea(e),Ea(e.next),e=i=s),e=e.next}while(e!==i);return qs(e)}function jm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&n0(a,o)){let c=gd(a,o);a=qs(a,a.next),c=qs(c,c.next),Ta(a,t,e,n,s,r,0),Ta(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $m(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=dd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(e0(l))}s.sort(Km);for(let r=0;r<s.length;r++)e=Ym(s[r],e);return e}function Km(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ym(i,t){let e=Jm(i,t);if(!e)return t;let n=gd(e,i);return qs(n,n.next),qs(e,e.next)}function Jm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&pd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Aa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Zm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Zm(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Qm(i,t,e,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function e0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function la(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pd(i,t,e,n,s,r,a,o)}function n0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!i0(i,t)&&(Aa(i,t)&&Aa(t,i)&&s0(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Br(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function md(i,t,e,n){let s=Uo(ke(i,t,e)),r=Uo(ke(i,t,n)),a=Uo(ke(e,n,i)),o=Uo(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&ko(i,e,t)||r===0&&ko(i,n,t)||a===0&&ko(e,i,n)||o===0&&ko(e,t,n))}function ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Uo(i){return i>0?1:i<0?-1:0}function i0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Aa(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function s0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gd(i,t){let e=wh(i.i,i.x,i.y),n=wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tf(i,t,e,n){let s=wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Th=class{static triangulate(t,e,n=2){return Hm(t,e,n)}},Ca=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Af(t),Ef(n,t);let a=t.length;e.forEach(Af);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ef(n,e[c]);let o=Th.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Af(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ef(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xs=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let b=0;b<l;b++){let _=b*f-r;p.push(_,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let b=v+l*g,_=v+l*(g+1),E=v+1+l*(g+1),w=v+1+l*g;d.push(b,_,w),d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ra=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new U,u=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let w=E/e;f.x=-t*Math.cos(s+w*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+w*r)*Math.sin(a+b*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(w+_,1-b),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],_=h[g][v],E=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&d.push(b,_,w),(g!==n-1||c<Math.PI)&&d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function a0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var vd={clone:Js,merge:dn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},je=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oc=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bh:r=t,o=2*e-n;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bh:a=t,c=2*n-e;break;case xh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[l+E]+b*a[c+E]+_*a[f+E];return r}},hc=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},uc=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fc=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let x=(n-e)/(s-e),m=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*m+a[c+g]*x;return r}let d=o*2,p=t-1;for(let x=0;x!==o;++x){let m=a[l+x],g=a[c+x],v=p*d+x*2,b=u[v],_=u[v+1],E=t*d+x*2,w=f[E],R=f[E+1],y=(n-e)/(s-e),T,D,C,L,F;for(let V=0;V<8;V++){T=y*y,D=T*y,C=1-y,L=C*C,F=L*C;let O=F*e+3*L*y*b+3*C*T*w+D*s-n;if(Math.abs(O)<1e-10)break;let G=3*L*(b-e)+6*C*y*(w-b)+3*T*(s-w);if(Math.abs(G)<1e-10)break;y=y-O/G,y=Math.max(0,Math.min(1,y))}r[x]=F*m+3*L*y*_+3*C*T*R+D*g}return r}},kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oo(e,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oo(t.times,Array),values:Oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break;case gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ot("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ot("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Sm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ot("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Jo;var ys=class extends kn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ha;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="color";var pc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};pc.prototype.ValueTypeName="number";var mc=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Mi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pa=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends kn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ha;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="vector";var vc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new vc,bc=class{constructor(t){this.manager=t!==void 0?t:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=new U,zo=new Mi,xi=new U,js=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Bo,zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new U,Cf=new Wt,Rf=new Wt,hn=class extends js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Rf),e.subVectors(Rf,Cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ei=class extends js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ii=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Pr=-90,Dr=1,xc=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Pr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new hn(Pr,Dr,t,e);r.layers=this.layers,this.add(r);let a=new hn(Pr,Dr,t,e);a.layers=this.layers,this.add(a);let o=new hn(Pr,Dr,t,e);o.layers=this.layers,this.add(o);let c=new hn(Pr,Dr,t,e);c.layers=this.layers,this.add(c);let l=new hn(Pr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yc=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $h="\\[\\]\\.:\\/",l0=new RegExp("["+$h+"]","g"),Kh="[^"+$h+"]",h0="[^"+$h.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",Kh),f0=/(WCOD+)?/.source.replace("WCOD",h0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),m0=new RegExp("^"+u0+f0+d0+p0+"$"),g0=["material","materials","bones","map"],Ah=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(t){let e=m0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Ah;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var Pf=new ce,Da=class{constructor(t,e,n=0,s=1/0){this.ray=new Ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,n=[]){return Eh(t,this,n,e),n.sort(Df),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Eh(t[s],this,n,e);return n.sort(Df),n}};function Df(i,t){return i.distance-t.distance}function Eh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Eh(r[a],t,e,!0)}}function Yh(i,t,e,n){let s=v0(n);switch(e){case Wh:return i*t;case Na:return i*t/s.components*s.byteLength;case Ec:return i*t/s.components*s.byteLength;case Ys:return i*t*2/s.components*s.byteLength;case Hr:return i*t*2/s.components*s.byteLength;case qh:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case Cc:return i*t*4/s.components*s.byteLength;case ka:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Dc:return Math.max(i,8)*Math.max(t,8)/2;case Fc:case Lc:case kc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tl:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rl:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case vn:case zh:return{byteLength:1,components:1};case Gr:case Gh:case Tn:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case un:case ri:case Ke:return{byteLength:4,components:1};case Vh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);function Gd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#endif`,ug=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,bg=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,a1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,F1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,k1=`#define MATCAP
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
}`,U1=`#define MATCAP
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
}`,O1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,z1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,V1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,q1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:_0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:A0,batching_pars_vertex:E0,batching_vertex:C0,begin_vertex:R0,beginnormal_vertex:P0,bsdfs:D0,iridescence_fragment:I0,bumpmap_pars_fragment:F0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:U0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:G0,common:V0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:W0,displacementmap_pars_vertex:q0,displacementmap_vertex:X0,emissivemap_fragment:j0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:Y0,envmap_fragment:J0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:Q0,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:cg,lights_lambert_pars_fragment:lg,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:dg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:vg,lights_fragment_begin:bg,lights_fragment_maps:xg,lights_fragment_end:yg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:wg,map_fragment:Tg,map_pars_fragment:Ag,map_particle_fragment:Eg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Dg,morphcolor_vertex:Ig,morphnormal_vertex:Fg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ng,normal_fragment_begin:kg,normal_fragment_maps:Ug,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:qg,opaque_fragment:Xg,packing:jg,premultiplied_alpha_fragment:$g,project_vertex:Kg,dithering_fragment:Yg,dithering_pars_fragment:Jg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:e1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:a1,skinnormal_vertex:o1,specularmap_fragment:c1,specularmap_pars_fragment:l1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:f1,transmission_pars_fragment:d1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:v1,background_vert:b1,background_frag:x1,backgroundCube_vert:y1,backgroundCube_frag:_1,cube_vert:M1,cube_frag:S1,depth_vert:w1,depth_frag:T1,distance_vert:A1,distance_frag:E1,equirect_vert:C1,equirect_frag:R1,linedashed_vert:P1,linedashed_frag:D1,meshbasic_vert:I1,meshbasic_frag:F1,meshlambert_vert:L1,meshlambert_frag:N1,meshmatcap_vert:k1,meshmatcap_frag:U1,meshnormal_vert:O1,meshnormal_frag:B1,meshphong_vert:z1,meshphong_frag:G1,meshphysical_vert:V1,meshphysical_frag:H1,meshtoon_vert:W1,meshtoon_frag:q1,points_vert:X1,points_frag:j1,shadow_vert:$1,shadow_frag:K1,sprite_vert:Y1,sprite_frag:J1},pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ii={basic:{uniforms:dn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:dn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:dn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:dn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:dn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:dn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:dn([pt.points,pt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:dn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:dn([pt.common,pt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:dn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:dn([pt.sprite,pt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:dn([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:dn([pt.lights,pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ii.physical={uniforms:dn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var cl={r:0,b:0,g:0},Zs=new Si,Z1=new ce;function Q1(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=t.get(b,_)}return b}function p(v){let b=!1,_=d(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,b){let _=d(b);_&&(_.isCubeTexture||_.mapping===Fa)?(l===void 0&&(l=new Se(new Or(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Js(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Zs.copy(b.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(Zs)),l.material.toneMapped=le.getTransfer(_.colorSpace)!==ve,(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Se(new Xs(2,2),new Nn({name:"BackgroundMaterial",uniforms:Js(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=le.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,b){v.getRGB(cl,jh(i)),e.buffers.color.setClear(cl.r,cl.g,cl.b,b,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function tv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,L,F,V,B){let O=!1,G=f(C,V,F,L);r!==G&&(r=G,l(r.object)),O=d(C,V,F,B),O&&p(C,V,F,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(C,L,F,V),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,F,V){let B=V.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let G=C.isInstancedMesh===!0?C.id:0,Q=O[G];Q===void 0&&(Q={},O[G]=Q);let tt=Q[F.id];tt===void 0&&(tt={},Q[F.id]=tt);let dt=tt[B];return dt===void 0&&(dt=u(c()),tt[B]=dt),dt}function u(C){let L=[],F=[],V=[];for(let B=0;B<e;B++)L[B]=0,F[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:V,object:C,attributes:{},index:null}}function d(C,L,F,V){let B=r.attributes,O=L.attributes,G=0,Q=F.getAttributes();for(let tt in Q)if(Q[tt].location>=0){let Mt=B[tt],bt=O[tt];if(bt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor)),Mt===void 0||Mt.attribute!==bt||bt&&Mt.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function p(C,L,F,V){let B={},O=L.attributes,G=0,Q=F.getAttributes();for(let tt in Q)if(Q[tt].location>=0){let Mt=O[tt];Mt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor));let bt={};bt.attribute=Mt,Mt&&Mt.data&&(bt.data=Mt.data),B[tt]=bt,G++}r.attributes=B,r.attributesNum=G,r.index=V}function x(){let C=r.newAttributes;for(let L=0,F=C.length;L<F;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let F=r.newAttributes,V=r.enabledAttributes,B=r.attributeDivisors;F[C]=1,V[C]===0&&(i.enableVertexAttribArray(C),V[C]=1),B[C]!==L&&(i.vertexAttribDivisor(C,L),B[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let F=0,V=L.length;F<V;F++)L[F]!==C[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function b(C,L,F,V,B,O,G){G===!0?i.vertexAttribIPointer(C,L,F,B,O):i.vertexAttribPointer(C,L,F,V,B,O)}function _(C,L,F,V){x();let B=V.attributes,O=F.getAttributes(),G=L.defaultAttributeValues;for(let Q in O){let tt=O[Q];if(tt.location>=0){let dt=B[Q];if(dt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(dt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(dt=C.instanceColor)),dt!==void 0){let Mt=dt.normalized,bt=dt.itemSize,Vt=t.get(dt);if(Vt===void 0)continue;let Te=Vt.buffer,pe=Vt.type,J=Vt.bytesPerElement,at=pe===i.INT||pe===i.UNSIGNED_INT||dt.gpuType===ri;if(dt.isInterleavedBufferAttribute){let ht=dt.data,Xt=ht.stride,kt=dt.offset;if(ht.isInstancedInterleavedBuffer){for(let zt=0;zt<tt.locationSize;zt++)g(tt.location+zt,ht.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let zt=0;zt<tt.locationSize;zt++)m(tt.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let zt=0;zt<tt.locationSize;zt++)b(tt.location+zt,bt/tt.locationSize,pe,Mt,Xt*J,(kt+bt/tt.locationSize*zt)*J,at)}else{if(dt.isInstancedBufferAttribute){for(let ht=0;ht<tt.locationSize;ht++)g(tt.location+ht,dt.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ht=0;ht<tt.locationSize;ht++)m(tt.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ht=0;ht<tt.locationSize;ht++)b(tt.location+ht,bt/tt.locationSize,pe,Mt,bt*J,bt/tt.locationSize*ht*J,at)}}else if(G!==void 0){let Mt=G[Q];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(tt.location,Mt);break;case 3:i.vertexAttrib3fv(tt.location,Mt);break;case 4:i.vertexAttrib4fv(tt.location,Mt);break;default:i.vertexAttrib1fv(tt.location,Mt)}}}}v()}function E(){T();for(let C in n){let L=n[C];for(let F in L){let V=L[F];for(let B in V){let O=V[B];for(let G in O)h(O[G].object),delete O[G];delete V[B]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let F in L){let V=L[F];for(let B in V){let O=V[B];for(let G in O)h(O[G].object),delete O[G];delete V[B]}}delete n[C.id]}function R(C){for(let L in n){let F=n[L];for(let V in F){let B=F[V];if(B[C.id]===void 0)continue;let O=B[C.id];for(let G in O)h(O[G].object),delete O[G];delete B[C.id]}}}function y(C){for(let L in n){let F=n[L],V=C.isInstancedMesh===!0?C.id:0,B=F[V];if(B!==void 0){for(let O in B){let G=B[O];for(let Q in G)h(G[Q].object),delete G[Q];delete B[O]}delete F[V],Object.keys(F).length===0&&delete n[L]}}}function T(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function ev(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function nv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let y=R===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ke&&!y)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Bt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:w}}function iv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yi,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,b=v*4,_=g.clippingState||null;c.value=_,_=h(p,u,b,d);for(let E=0;E!==b;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=d;b!==x;++b,_+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Ts=4,xd=[.125,.215,.35,.446,.526,.582],tr=20,sv=256,Ga=new Ei,yd=new Zt,Jh=null,Zh=0,Qh=0,tu=!1,rv=new U,hl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=rv}=r;Jh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Jh,Zh,Qh),this._renderer.xr.enabled=tu,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Tn,format:fn,colorSpace:Xi,depthBuffer:!1},s=_d(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=av(r)),this._blurMaterial=cv(r,t,e),this._ggxMaterial=ov(r,t,e)}return s}_compileMaterial(t){let e=new Se(new Ce,t);this._renderer.compile(e,Ga)}_sceneToCubeUV(t,e,n,s,r){let c=new hn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(yd),f.toneMapping=Un,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Se(new Or,new ba({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,g=!0):(m.color.copy(yd),g=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;qr(s,_*E,b>2?E:0,E,E),f.setRenderTarget(s),g&&f.render(x,c),f.render(t,c)}f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ga)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=0+l*1.25,d=f*u,{_lodMax:p}=this,x=this._sizeLods[n],m=3*x*(n>p-Ts?n-p+Ts:0),g=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=p-e,qr(r,m,g,3*x,2*x),s.setRenderTarget(r),s.render(o,Ga),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,qr(t,m,g,3*x,2*x),s.setRenderTarget(t),s.render(o,Ga)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ot("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*tr-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):tr;m>tr&&Bt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);let g=[],v=0;for(let R=0;R<tr;++R){let y=R/x,T=Math.exp(-y*y/2);g.push(T),R===0?v+=T:R<m&&(v+=2*T)}for(let R=0;R<g.length;R++)g[R]=g[R]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let _=this._sizeLods[s],E=3*_*(s>b-Ts?s-b+Ts:0),w=4*(this._cubeSize-_);qr(e,E,w,3*_,2*_),c.setRenderTarget(e),c.render(f,Ga)}};function av(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+xd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ts?c=xd[a-i+Ts-1]:a===0&&(c=0),e.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,m=2,g=1,v=new Float32Array(x*p*d),b=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,y=w>2?0:-1,T=[R,y,0,R+2/3,y,0,R+2/3,y+1,0,R,y,0,R+2/3,y+1,0,R,y+1,0];v.set(T,x*p*w),b.set(u,m*p*w);let D=[w,w,w,w,w,w];_.set(D,g*p*w)}let E=new Ce;E.setAttribute("position",new Ut(v,x)),E.setAttribute("uv",new Ut(b,m)),E.setAttribute("faceIndex",new Ut(_,g)),n.push(new Se(E,null)),s>Ts&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function _d(i,t,e){let n=new He(i,t,e);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ov(i,t,e){return new Nn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function cv(i,t,e){let n=new Float32Array(tr),s=new U(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Md(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Sd(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function dl(){return`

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
	`}var ul=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ci});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Ue),new xc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function lv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Mc||d===Sc)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ul(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,p=d===Mc||d===Sc,x=d===Ss||d===Ks;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new hl(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new hl(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Mc?u.mapping=Ss:d===Sc&&(u.mapping=Ks),u}function c(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pa("WebGLRenderer: "+n+" extension not supported."),s}}}function uv(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,p=f.attributes.position,x=0;if(p===void 0)return;if(d!==null){let v=d.array;x=d.version;for(let b=0,_=v.length;b<_;b+=3){let E=v[b+0],w=v[b+1],R=v[b+2];u.push(E,w,w,R,R,E)}}else{let v=p.array;x=p.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let E=b+0,w=b+1,R=b+2;u.push(E,w,w,R,R,E)}}let m=new(p.count>=65535?va:ga)(u,1);m.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function fv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function f(u,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/a,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v]*x[v];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function dv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*f),R=new ma(w,_,E,f);R.type=Ke,R.needsUpdate=!0;let y=b*4;for(let D=0;D<f;D++){let C=m[D],L=g[D],F=v[D],V=_*E*4*D;for(let B=0;B<C.count;B++){let O=B*y;d===!0&&(s.fromBufferAttribute(C,B),w[V+O+0]=s.x,w[V+O+1]=s.y,w[V+O+2]=s.z,w[V+O+3]=0),p===!0&&(s.fromBufferAttribute(L,B),w[V+O+4]=s.x,w[V+O+5]=s.y,w[V+O+6]=s.z,w[V+O+7]=0),x===!0&&(s.fromBufferAttribute(F,B),w[V+O+8]=s.x,w[V+O+9]=s.y,w[V+O+10]=s.z,w[V+O+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Wt(_,E)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mv(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gv={[Ih]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function vv(i,t,e,n,s){let r=new He(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new He(t,e,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),o=new Ce;o.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new rn([0,2,0,0,2,0],2));let c=new je({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Se(o,c),h=new Ei(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,x=null,m=[],g=!1;this.setSize=function(v,b){r.setSize(v,b),a.setSize(v,b);for(let _=0;_<m.length;_++){let E=m[_];E.setSize&&E.setSize(v,b)}},this.setEffects=function(v){m=v,g=m.length>0&&m[0].isRenderPass===!0;let b=r.width,_=r.height;for(let E=0;E<m.length;E++){let w=m[E];w.setSize&&w.setSize(b,_)}},this.begin=function(v,b){if(d||v.toneMapping===Un&&m.length===0)return!1;if(x=b,b!==null){let _=b.width,E=b.height;(r.width!==_||r.height!==E)&&this.setSize(_,E)}return g===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=Un,!0},this.hasRenderPass=function(){return g},this.end=function(v,b){v.toneMapping=p,d=!0;let _=r,E=a;for(let w=0;w<m.length;w++){let R=m[w];if(R.enabled!==!1&&(R.render(v,E,_,b),R.needsSwap!==!1)){let y=_;_=E,E=y}}if(f!==v.outputColorSpace||u!==v.toneMapping){f=v.outputColorSpace,u=v.toneMapping,c.defines={},le.getTransfer(f)===ve&&(c.defines.SRGB_TRANSFER="");let w=gv[u];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(x),v.render(l,h),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}var Vd=new gn,iu=new ni(1,1),Hd=new ma,Wd=new Nr,qd=new Ma,wd=[],Td=[],Ad=new Float32Array(16),Ed=new Float32Array(9),Cd=new Float32Array(4);function jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),Ze(e,n)}}function Sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),Ze(e,n)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),Ze(e,n)}}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=e.isReversedDepthBuffer()?ol:Wr,r=iu):r=Vd,e.setTexture2D(t||r,s)}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wd,s)}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qd,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hd,s)}function Uv(i){switch(i){case 5126:return bv;case 35664:return xv;case 35665:return yv;case 35666:return _v;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Ev;case 35669:case 35673:return Cv;case 5125:return Rv;case 36294:return Pv;case 36295:return Dv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return kv}}function Ov(i,t){i.uniform1fv(this.addr,t)}function Bv(i,t){let e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function zv(i,t){let e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function Gv(i,t){let e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function Vv(i,t){let e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hv(i,t){let e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wv(i,t){let e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qv(i,t){i.uniform1iv(this.addr,t)}function Xv(i,t){i.uniform2iv(this.addr,t)}function jv(i,t){i.uniform3iv(this.addr,t)}function $v(i,t){i.uniform4iv(this.addr,t)}function Kv(i,t){i.uniform1uiv(this.addr,t)}function Yv(i,t){i.uniform2uiv(this.addr,t)}function Jv(i,t){i.uniform3uiv(this.addr,t)}function Zv(i,t){i.uniform4uiv(this.addr,t)}function Qv(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=iu:a=Vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tb(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wd,r[a])}function eb(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qd,r[a])}function nb(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hd,r[a])}function ib(i){switch(i){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return Gv;case 35674:return Vv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return jv;case 35669:case 35673:return $v;case 5125:return Kv;case 36294:return Yv;case 36295:return Jv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return nb}}var su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uv(e.type)}},ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ib(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Rd(i,t){i.seq.push(t),i.map[t.id]=t}function sb(i,t,e){let n=i.name,s=n.length;for(eu.lastIndex=0;;){let r=eu.exec(n),a=eu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rd(e,l===void 0?new su(o,i,t):new ru(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new au(o),Rd(e,f)),e=f}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);sb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rb=37297,ab=0;function ob(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dd=new Yt;function cb(i){le._getMatrix(Dd,le.workingColorSpace,i);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case ua:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Id(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ob(i.getShaderSource(t),o)}else return r}function lb(i,t){let e=cb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var hb={[Ih]:"Linear",[Fh]:"Reinhard",[Lh]:"Cineon",[Nh]:"ACESFilmic",[Uh]:"AgX",[Oh]:"Neutral",[kh]:"Custom"};function ub(i,t){let e=hb[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new U;function fb(){le.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function pb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ha(i){return i!==""}function Fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(gb,bb)}var vb=new Map;function bb(i,t){let e=Qt[t];if(e===void 0){let n=vb.get(t);if(n!==void 0)e=Qt[n],Bt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ou(e)}var xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(xb,yb)}function yb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _b={[Ia]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Mb(i){return _b[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sb={[Ss]:"ENVMAP_TYPE_CUBE",[Ks]:"ENVMAP_TYPE_CUBE",[Fa]:"ENVMAP_TYPE_CUBE_UV"};function wb(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Sb[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Tb={[Ks]:"ENVMAP_MODE_REFRACTION"};function Ab(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Eb={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function Cb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Eb[i.combine]||"ENVMAP_BLENDING_NONE"}function Rb(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Pb(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Mb(e),l=wb(e),h=Ab(e),f=Cb(e),u=Rb(e),d=db(e),p=pb(r),x=s.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ha).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ha).join(`
`),g.length>0&&(g+=`
`)):(m=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),g=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Un?ub("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,lb("linearToOutputTexel",e.outputColorSpace),fb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=ou(a),a=Fd(a,e),a=Ld(a,e),o=ou(o),o=Fd(o,e),o=Ld(o,e),a=Nd(a),o=Nd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Ye?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ye?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+m+a,_=v+g+o,E=Pd(s,s.VERTEX_SHADER,b),w=Pd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(w)||"",B=L.trim(),O=F.trim(),G=V.trim(),Q=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,w);else{let dt=Id(s,E,"vertex"),Mt=Id(s,w,"fragment");Ot("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+dt+`
`+Mt)}else B!==""?Bt("WebGLProgram: Program Info Log:",B):(O===""||G==="")&&(tt=!1);tt&&(C.diagnostics={runnable:Q,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:g}})}s.deleteShader(E),s.deleteShader(w),y=new Xr(s,x),T=mb(s,x)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,rb)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ab++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var Db=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lu(t),e.set(t,n)),n}},lu=class{constructor(t){this.id=Db++,this.code=t,this.usedTimes=0}};function Ib(i,t,e,n,s,r){let a=new kr,o=new cu,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,T,D,C,L){let F=C.fog,V=L.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||B,O),Q=G&&G.mapping===Fa?G.image.height:null,tt=d[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&Bt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mt=dt!==void 0?dt.length:0,bt=0;V.morphAttributes.position!==void 0&&(bt=1),V.morphAttributes.normal!==void 0&&(bt=2),V.morphAttributes.color!==void 0&&(bt=3);let Vt,Te,pe,J;if(tt){let xe=Ii[tt];Vt=xe.vertexShader,Te=xe.fragmentShader}else Vt=y.vertexShader,Te=y.fragmentShader,o.update(y),pe=o.getVertexShaderID(y),J=o.getFragmentShaderID(y);let at=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Xt=L.isInstancedMesh===!0,kt=L.isBatchedMesh===!0,zt=!!y.map,ze=!!y.matcap,ae=!!G,be=!!y.aoMap,Ae=!!y.lightMap,ee=!!y.bumpMap,Ge=!!y.normalMap,I=!!y.displacementMap,qe=!!y.emissiveMap,ge=!!y.metalnessMap,Pe=!!y.roughnessMap,Pt=y.anisotropy>0,P=y.clearcoat>0,M=y.dispersion>0,k=y.iridescence>0,Z=y.sheen>0,et=y.transmission>0,Y=Pt&&!!y.anisotropyMap,St=P&&!!y.clearcoatMap,ut=P&&!!y.clearcoatNormalMap,Lt=P&&!!y.clearcoatRoughnessMap,Gt=k&&!!y.iridescenceMap,st=k&&!!y.iridescenceThicknessMap,ot=Z&&!!y.sheenColorMap,wt=Z&&!!y.sheenRoughnessMap,Et=!!y.specularMap,xt=!!y.specularColorMap,ne=!!y.specularIntensityMap,N=et&&!!y.transmissionMap,ft=et&&!!y.thicknessMap,ct=!!y.gradientMap,_t=!!y.alphaMap,rt=y.alphaTest>0,$=!!y.alphaHash,Tt=!!y.extensions,jt=Un;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(jt=i.toneMapping);let De={shaderID:tt,shaderType:y.type,shaderName:y.name,vertexShader:Vt,fragmentShader:Te,defines:y.defines,customVertexShaderID:pe,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:kt,batchingColor:kt&&L._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&L.instanceColor!==null,instancingMorph:Xt&&L.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Xi,alphaToCoverage:!!y.alphaToCoverage,map:zt,matcap:ze,envMap:ae,envMapMode:ae&&G.mapping,envMapCubeUVHeight:Q,aoMap:be,lightMap:Ae,bumpMap:ee,normalMap:Ge,displacementMap:I,emissiveMap:qe,normalMapObjectSpace:Ge&&y.normalMapType===ed,normalMapTangentSpace:Ge&&y.normalMapType===td,metalnessMap:ge,roughnessMap:Pe,anisotropy:Pt,anisotropyMap:Y,clearcoat:P,clearcoatMap:St,clearcoatNormalMap:ut,clearcoatRoughnessMap:Lt,dispersion:M,iridescence:k,iridescenceMap:Gt,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:ot,sheenRoughnessMap:wt,specularMap:Et,specularColorMap:xt,specularIntensityMap:ne,transmission:et,transmissionMap:N,thicknessMap:ft,gradientMap:ct,opaque:y.transparent===!1&&y.blending===Vs&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:rt,alphaHash:$,combine:y.combine,mapUv:zt&&p(y.map.channel),aoMapUv:be&&p(y.aoMap.channel),lightMapUv:Ae&&p(y.lightMap.channel),bumpMapUv:ee&&p(y.bumpMap.channel),normalMapUv:Ge&&p(y.normalMap.channel),displacementMapUv:I&&p(y.displacementMap.channel),emissiveMapUv:qe&&p(y.emissiveMap.channel),metalnessMapUv:ge&&p(y.metalnessMap.channel),roughnessMapUv:Pe&&p(y.roughnessMap.channel),anisotropyMapUv:Y&&p(y.anisotropyMap.channel),clearcoatMapUv:St&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:wt&&p(y.sheenRoughnessMap.channel),specularMapUv:Et&&p(y.specularMap.channel),specularColorMapUv:xt&&p(y.specularColorMap.channel),specularIntensityMapUv:ne&&p(y.specularIntensityMap.channel),transmissionMapUv:N&&p(y.transmissionMap.channel),thicknessMapUv:ft&&p(y.thicknessMap.channel),alphaMapUv:_t&&p(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ge||Pt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(zt||_t),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||V.attributes.normal===void 0&&Ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:bt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:zt&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===ve,decodeVideoTextureEmissive:qe&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Be,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Tt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&y.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function m(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)T.push(D),T.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(g(T,y),v(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function v(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){let T=d[y.type],D;if(T){let C=Ii[T];D=vd.clone(C.uniforms)}else D=y.uniforms;return D}function _(y,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new Pb(i,T,y,s),l.push(D),h.set(T,D)),D}function E(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:b,acquireProgram:_,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:R}}function Fb(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function c(u,d,p,x,m,g){let v=o(u,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function l(u,d,p,x,m,g){let v=o(u,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||Lb),n.length>1&&n.sort(d||Ud),s.length>1&&s.sort(d||Ud)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Nb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Od,i.set(n,[a])):s>=r.length?(a=new Od,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Ub(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ob=0;function Bb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zb(i){let t=new kb,e=Ub(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new ce,a=new ce;function o(l){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,b=0,_=0,E=0,w=0,R=0;l.sort(Bb);for(let T=0,D=l.length;T<D;T++){let C=l[T],L=C.color,F=C.intensity,V=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ys?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*F,f+=L.g*F,u+=L.b*F;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],F);R++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Q=e.get(C);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=O,d++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(L).multiplyScalar(F),O.distance=V,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;let G=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=G.matrix,C.castShadow){let Q=e.get(C);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=B,_++}x++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(L).multiplyScalar(F),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let G=C.shadow,Q=e.get(C);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,Q.shadowCameraNear=G.camera.near,Q.shadowCameraFar=G.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=C.shadow.matrix,b++}n.point[p]=O,p++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(F),O.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[g]=O,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==m||y.hemiLength!==g||y.numDirectionalShadows!==v||y.numPointShadows!==b||y.numSpotShadows!==_||y.numSpotMaps!==E||y.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,y.directionalLength=d,y.pointLength=p,y.spotLength=x,y.rectAreaLength=m,y.hemiLength=g,y.numDirectionalShadows=v,y.numPointShadows=b,y.numSpotShadows=_,y.numSpotMaps=E,y.numLightProbes=R,n.version=Ob++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){let b=l[g];if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Bd(i){let t=new zb(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Gb(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bd(i),t.set(s,[o])):r>=a.length?(o=new Bd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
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
}`,Wb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],qb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zd=new ce,Va=new U,nu=new U;function Xb(i,t,e){let n=new xa,s=new Wt,r=new Wt,a=new Ie,o=new oc,c=new cc,l={},h=e.maxTextureSize,f={[ei]:an,[an]:ei,[Be]:Be},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Vb,fragmentShader:Hb}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let g=this.type;this.render=function(w,R,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Lf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ia);let T=i.getRenderTarget(),D=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ci),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=g!==this.type;F&&R.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(B=>B.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,B=w.length;V<B;V++){let O=w[V],G=O.shadow;if(G===void 0){Bt("WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=tt,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===zr){if(O.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new He(s.x,s.y,{format:Ys,type:Tn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),G.map.texture.name=O.name+".shadowMap",G.map.depthTexture=new ni(s.x,s.y,Ke),G.map.depthTexture.name=O.name+".shadowMapDepth",G.map.depthTexture.format=_i,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne}else O.isPointLight?(G.map=new ul(s.x),G.map.depthTexture=new ac(s.x,un)):(G.map=new He(s.x,s.y),G.map.depthTexture=new ni(s.x,s.y,un)),G.map.depthTexture.name=O.name+".shadowMap",G.map.depthTexture.format=_i,this.type===Ia?(G.map.depthTexture.compareFunction=tt?ol:Wr,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne);G.camera.updateProjectionMatrix()}let dt=G.map.isWebGLCubeRenderTarget?6:1;for(let Mt=0;Mt<dt;Mt++){if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(G.map),i.clear());let bt=G.getViewport(Mt);a.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),L.viewport(a)}if(O.isPointLight){let bt=G.camera,Vt=G.matrix,Te=O.distance||bt.far;Te!==bt.far&&(bt.far=Te,bt.updateProjectionMatrix()),Va.setFromMatrixPosition(O.matrixWorld),bt.position.copy(Va),nu.copy(bt.position),nu.add(Wb[Mt]),bt.up.copy(qb[Mt]),bt.lookAt(nu),bt.updateMatrixWorld(),Vt.makeTranslation(-Va.x,-Va.y,-Va.z),zd.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(zd,bt.coordinateSystem,bt.reversedDepth)}else G.updateMatrices(O);n=G.getFrustum(),_(R,y,G.camera,O,this.type)}G.isPointLightShadow!==!0&&this.type===zr&&v(G,y),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,D,C)};function v(w,R){let y=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new He(s.x,s.y,{format:Ys,type:Tn})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,y,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,y,d,x,null)}function b(w,R,y,T){let D=null,C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)D=C;else if(D=y.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let L=D.uuid,F=R.uuid,V=l[L];V===void 0&&(V={},l[L]=V);let B=V[F];B===void 0&&(B=D.clone(),V[F]=B,R.addEventListener("dispose",E)),D=B}if(D.visible=R.visible,D.wireframe=R.wireframe,T===zr?D.side=R.shadowSide!==null?R.shadowSide:R.side:D.side=R.shadowSide!==null?R.shadowSide:f[R.side],D.alphaMap=R.alphaMap,D.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,D.map=R.map,D.clipShadows=R.clipShadows,D.clippingPlanes=R.clippingPlanes,D.clipIntersection=R.clipIntersection,D.displacementMap=R.displacementMap,D.displacementScale=R.displacementScale,D.displacementBias=R.displacementBias,D.wireframeLinewidth=R.wireframeLinewidth,D.linewidth=R.linewidth,y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let L=i.properties.get(D);L.light=y}return D}function _(w,R,y,T,D){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===zr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let F=t.update(w),V=w.material;if(Array.isArray(V)){let B=F.groups;for(let O=0,G=B.length;O<G;O++){let Q=B[O],tt=V[Q.materialIndex];if(tt&&tt.visible){let dt=b(w,tt,T,D);w.onBeforeShadow(i,w,R,y,F,dt,Q),i.renderBufferDirect(y,null,F,dt,w,Q),w.onAfterShadow(i,w,R,y,F,dt,Q)}}}else if(V.visible){let B=b(w,V,T,D);w.onBeforeShadow(i,w,R,y,F,B,null),i.renderBufferDirect(y,null,F,B,w,null),w.onAfterShadow(i,w,R,y,F,B,null)}}let L=w.children;for(let F=0,V=L.length;F<V;F++)_(L[F],R,y,T,D)}function E(w){w.target.removeEventListener("dispose",E);for(let y in l){let T=l[y],D=w.target.uuid;D in T&&(T[D].dispose(),delete T[D])}}}function jb(i,t){function e(){let N=!1,ft=new Ie,ct=null,_t=new Ie(0,0,0,0);return{setMask:function(rt){ct!==rt&&!N&&(i.colorMask(rt,rt,rt,rt),ct=rt)},setLocked:function(rt){N=rt},setClear:function(rt,$,Tt,jt,De){De===!0&&(rt*=jt,$*=jt,Tt*=jt),ft.set(rt,$,Tt,jt),_t.equals(ft)===!1&&(i.clearColor(rt,$,Tt,jt),_t.copy(ft))},reset:function(){N=!1,ct=null,_t.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,ct=null,_t=null,rt=null;return{setReversed:function($){if(ft!==$){let Tt=t.get("EXT_clip_control");$?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ft=$;let jt=rt;rt=null,this.setClear(jt)}},getReversed:function(){return ft},setTest:function($){$?at(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function($){ct!==$&&!N&&(i.depthMask($),ct=$)},setFunc:function($){if(ft&&($=ud[$]),_t!==$){switch($){case Vo:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=$}},setLocked:function($){N=$},setClear:function($){rt!==$&&(rt=$,ft&&($=1-$),i.clearDepth($))},reset:function(){N=!1,ct=null,_t=null,rt=null,ft=!1}}}function s(){let N=!1,ft=null,ct=null,_t=null,rt=null,$=null,Tt=null,jt=null,De=null;return{setTest:function(xe){N||(xe?at(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(xe){ft!==xe&&!N&&(i.stencilMask(xe),ft=xe)},setFunc:function(xe,Oi,Bi){(ct!==xe||_t!==Oi||rt!==Bi)&&(i.stencilFunc(xe,Oi,Bi),ct=xe,_t=Oi,rt=Bi)},setOp:function(xe,Oi,Bi){($!==xe||Tt!==Oi||jt!==Bi)&&(i.stencilOp(xe,Oi,Bi),$=xe,Tt=Oi,jt=Bi)},setLocked:function(xe){N=xe},setClear:function(xe){De!==xe&&(i.clearStencil(xe),De=xe)},reset:function(){N=!1,ft=null,ct=null,_t=null,rt=null,$=null,Tt=null,jt=null,De=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,v=null,b=null,_=null,E=null,w=null,R=new Zt(0,0,0),y=0,T=!1,D=null,C=null,L=null,F=null,V=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Q)[1]),O=G>=1):Q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),O=G>=2);let tt=null,dt={},Mt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Vt=new Ie().fromArray(Mt),Te=new Ie().fromArray(bt);function pe(N,ft,ct,_t){let rt=new Uint8Array(4),$=i.createTexture();i.bindTexture(N,$),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ct;Tt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ft+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return $}let J={};J[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Hs),ee(!1),Ge(Ch),at(i.CULL_FACE),be(Ci);function at(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ht(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Xt(N,ft){return f[N]!==ft?(i.bindFramebuffer(N,ft),f[N]=ft,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function kt(N,ft){let ct=d,_t=!1;if(N){ct=u.get(ft),ct===void 0&&(ct=[],u.set(ft,ct));let rt=N.textures;if(ct.length!==rt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Tt=rt.length;$<Tt;$++)ct[$]=i.COLOR_ATTACHMENT0+$;ct.length=rt.length,_t=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ct)}function zt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let ze={[gs]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};ze[Uf]=i.MIN,ze[Of]=i.MAX;let ae={[Ms]:i.ZERO,[Ri]:i.ONE,[Bf]:i.SRC_COLOR,[vs]:i.SRC_ALPHA,[qf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Ln]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Xf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function be(N,ft,ct,_t,rt,$,Tt,jt,De,xe){if(N===Ci){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),N!==si){if(N!==m||xe!==T){if((g!==gs||_!==gs)&&(i.blendEquation(i.FUNC_ADD),g=gs,_=gs),xe)switch(N){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}v=null,b=null,E=null,w=null,R.set(0,0,0),y=0,m=N,T=xe}return}rt=rt||ft,$=$||ct,Tt=Tt||_t,(ft!==g||rt!==_)&&(i.blendEquationSeparate(ze[ft],ze[rt]),g=ft,_=rt),(ct!==v||_t!==b||$!==E||Tt!==w)&&(i.blendFuncSeparate(ae[ct],ae[_t],ae[$],ae[Tt]),v=ct,b=_t,E=$,w=Tt),(jt.equals(R)===!1||De!==y)&&(i.blendColor(jt.r,jt.g,jt.b,De),R.copy(jt),y=De),m=N,T=!1}function Ae(N,ft){N.side===Be?ht(i.CULL_FACE):at(i.CULL_FACE);let ct=N.side===an;ft&&(ct=!ct),ee(ct),N.blending===Vs&&N.transparent===!1?be(Ci):be(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _t=N.stencilWrite;o.setTest(_t),_t&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function Ge(N){N!==If?(at(i.CULL_FACE),N!==C&&(N===Ch?i.cullFace(i.BACK):N===Ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),C=N}function I(N){N!==L&&(O&&i.lineWidth(N),L=N)}function qe(N,ft,ct){N?(at(i.POLYGON_OFFSET_FILL),(F!==ft||V!==ct)&&(F=ft,V=ct,a.getReversed()&&(ft=-ft),i.polygonOffset(ft,ct))):ht(i.POLYGON_OFFSET_FILL)}function ge(N){N?at(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Pe(N){N===void 0&&(N=i.TEXTURE0+B-1),tt!==N&&(i.activeTexture(N),tt=N)}function Pt(N,ft,ct){ct===void 0&&(tt===null?ct=i.TEXTURE0+B-1:ct=tt);let _t=dt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},dt[ct]=_t),(_t.type!==N||_t.texture!==ft)&&(tt!==ct&&(i.activeTexture(ct),tt=ct),i.bindTexture(N,ft||J[N]),_t.type=N,_t.texture=ft)}function P(){let N=dt[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Z(){try{i.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function et(){try{i.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function ut(){try{i.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Lt(){try{i.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Gt(){try{i.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function st(){try{i.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function ot(N){Vt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Vt.copy(N))}function wt(N){Te.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Te.copy(N))}function Et(N,ft){let ct=l.get(ft);ct===void 0&&(ct=new WeakMap,l.set(ft,ct));let _t=ct.get(N);_t===void 0&&(_t=i.getUniformBlockIndex(ft,N.name),ct.set(N,_t))}function xt(N,ft){let _t=l.get(ft).get(N);c.get(ft)!==_t&&(i.uniformBlockBinding(ft,_t,N.__bindingPointIndex),c.set(ft,_t))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,dt={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,v=null,b=null,_=null,E=null,w=null,R=new Zt(0,0,0),y=0,T=!1,D=null,C=null,L=null,F=null,V=null,Vt.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:ht,bindFramebuffer:Xt,drawBuffers:kt,useProgram:zt,setBlending:be,setMaterial:Ae,setFlipSided:ee,setCullFace:Ge,setLineWidth:I,setPolygonOffset:qe,setScissorTest:ge,activeTexture:Pe,bindTexture:Pt,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Gt,texImage3D:st,updateUBOMapping:Et,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:Lt,texSubImage2D:Z,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:St,scissor:ot,viewport:wt,reset:ne}}function $b(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,M){return d?new OffscreenCanvas(P,M):da("canvas")}function x(P,M,k){let Z=1,et=Pt(P);if((et.width>k||et.height>k)&&(Z=k/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor(Z*et.width),St=Math.floor(Z*et.height);f===void 0&&(f=p(Y,St));let ut=M?p(Y,St):f;return ut.width=Y,ut.height=St,ut.getContext("2d").drawImage(P,0,0,Y,St),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+St+")."),ut}else return"data"in P&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,M,k,Z,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=M;if(M===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let St=et?ua:le.getTransfer(Z);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=St===ve?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(P,M){let k;return P?M===null||M===un||M===Vr?k=i.DEPTH24_STENCIL8:M===Ke?k=i.DEPTH32F_STENCIL8:M===Gr&&(k=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===un||M===Vr?k=i.DEPTH_COMPONENT24:M===Ke?k=i.DEPTH_COMPONENT32F:M===Gr&&(k=i.DEPTH_COMPONENT16),k}function E(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ne&&P.minFilter!==Ue?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function w(P){let M=P.target;M.removeEventListener("dispose",w),y(M),M.isVideoTexture&&h.delete(M)}function R(P){let M=P.target;M.removeEventListener("dispose",R),D(M)}function y(P){let M=n.get(P);if(M.__webglInit===void 0)return;let k=P.source,Z=u.get(k);if(Z){let et=Z[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&T(P),Object.keys(Z).length===0&&u.delete(k)}n.remove(P)}function T(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let k=P.source,Z=u.get(k);delete Z[M.__cacheKey],a.memory.textures--}function D(P){let M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let et=0;et<M.__webglFramebuffer[Z].length;et++)i.deleteFramebuffer(M.__webglFramebuffer[Z][et]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=P.textures;for(let Z=0,et=k.length;Z<et;Z++){let Y=n.get(k[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(P)}let C=0;function L(){C=0}function F(){let P=C;return P>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function V(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function B(P,M){let k=n.get(P);if(P.isVideoTexture&&ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let Z=P.image;if(Z===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,P,M);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function O(P,M){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){J(k,P,M);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function G(P,M){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){J(k,P,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function Q(P,M){let k=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){at(k,P,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let tt={[Ko]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},dt={[Ne]:i.NEAREST,[Zf]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[wc]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Mt={[nd]:i.NEVER,[od]:i.ALWAYS,[id]:i.LESS,[Wr]:i.LEQUAL,[sd]:i.EQUAL,[ol]:i.GEQUAL,[rd]:i.GREATER,[ad]:i.NOTEQUAL};function bt(P,M){if(M.type===Ke&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ue||M.magFilter===wc||M.magFilter===La||M.magFilter===Pi||M.minFilter===Ue||M.minFilter===wc||M.minFilter===La||M.minFilter===Pi)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,tt[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,tt[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,tt[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,dt[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ne||M.minFilter!==La&&M.minFilter!==Pi||M.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Vt(P,M){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",w));let Z=M.source,et=u.get(Z);et===void 0&&(et={},u.set(Z,et));let Y=V(M);if(Y!==P.__cacheKey){et[Y]===void 0&&(et[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),et[Y].usedTimes++;let St=et[P.__cacheKey];St!==void 0&&(et[P.__cacheKey].usedTimes--,St.usedTimes===0&&T(M)),P.__cacheKey=Y,P.__webglTexture=et[Y].texture}return k}function Te(P,M,k){return Math.floor(Math.floor(P/k)/M)}function pe(P,M,k,Z){let Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,Z,M.data);else{Y.sort((st,ot)=>st.start-ot.start);let St=0;for(let st=1;st<Y.length;st++){let ot=Y[St],wt=Y[st],Et=ot.start+ot.count,xt=Te(wt.start,M.width,4),ne=Te(ot.start,M.width,4);wt.start<=Et+1&&xt===ne&&Te(wt.start+wt.count-1,M.width,4)===xt?ot.count=Math.max(ot.count,wt.start+wt.count-ot.start):(++St,Y[St]=wt)}Y.length=St+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Gt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let st=0,ot=Y.length;st<ot;st++){let wt=Y[st],Et=Math.floor(wt.start/4),xt=Math.ceil(wt.count/4),ne=Et%M.width,N=Math.floor(Et/M.width),ft=xt,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,ne,N,ft,ct,k,Z,M.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function J(P,M,k){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);let et=Vt(P,M),Y=M.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+k);let St=n.get(Y);if(Y.version!==St.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let ut=le.getPrimaries(le.workingColorSpace),Lt=M.colorSpace===Yi?null:le.getPrimaries(M.colorSpace),Gt=M.colorSpace===Yi||ut===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let st=x(M.image,!1,s.maxTextureSize);st=Pe(M,st);let ot=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),Et=b(M.internalFormat,ot,wt,M.colorSpace,M.isVideoTexture);bt(Z,M);let xt,ne=M.mipmaps,N=M.isVideoTexture!==!0,ft=St.__version===void 0||et===!0,ct=Y.dataReady,_t=E(M,st);if(M.isDepthTexture)Et=_(M.format===ws,M.type),ft&&(N?e.texStorage2D(i.TEXTURE_2D,1,Et,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Et,st.width,st.height,0,ot,wt,null));else if(M.isDataTexture)if(ne.length>0){N&&ft&&e.texStorage2D(i.TEXTURE_2D,_t,Et,ne[0].width,ne[0].height);for(let rt=0,$=ne.length;rt<$;rt++)xt=ne[rt],N?ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,xt.width,xt.height,ot,wt,xt.data):e.texImage2D(i.TEXTURE_2D,rt,Et,xt.width,xt.height,0,ot,wt,xt.data);M.generateMipmaps=!1}else N?(ft&&e.texStorage2D(i.TEXTURE_2D,_t,Et,st.width,st.height),ct&&pe(M,st,ot,wt)):e.texImage2D(i.TEXTURE_2D,0,Et,st.width,st.height,0,ot,wt,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Et,ne[0].width,ne[0].height,st.depth);for(let rt=0,$=ne.length;rt<$;rt++)if(xt=ne[rt],M.format!==fn)if(ot!==null)if(N){if(ct)if(M.layerUpdates.size>0){let Tt=Yh(xt.width,xt.height,M.format,M.type);for(let jt of M.layerUpdates){let De=xt.data.subarray(jt*Tt/xt.data.BYTES_PER_ELEMENT,(jt+1)*Tt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,jt,xt.width,xt.height,1,ot,De)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,xt.width,xt.height,st.depth,ot,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Et,xt.width,xt.height,st.depth,0,xt.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,xt.width,xt.height,st.depth,ot,wt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Et,xt.width,xt.height,st.depth,0,ot,wt,xt.data)}else{N&&ft&&e.texStorage2D(i.TEXTURE_2D,_t,Et,ne[0].width,ne[0].height);for(let rt=0,$=ne.length;rt<$;rt++)xt=ne[rt],M.format!==fn?ot!==null?N?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,xt.width,xt.height,ot,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Et,xt.width,xt.height,0,xt.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,xt.width,xt.height,ot,wt,xt.data):e.texImage2D(i.TEXTURE_2D,rt,Et,xt.width,xt.height,0,ot,wt,xt.data)}else if(M.isDataArrayTexture)if(N){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Et,st.width,st.height,st.depth),ct)if(M.layerUpdates.size>0){let rt=Yh(st.width,st.height,M.format,M.type);for(let $ of M.layerUpdates){let Tt=st.data.subarray($*rt/st.data.BYTES_PER_ELEMENT,($+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,ot,wt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ot,wt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,st.width,st.height,st.depth,0,ot,wt,st.data);else if(M.isData3DTexture)N?(ft&&e.texStorage3D(i.TEXTURE_3D,_t,Et,st.width,st.height,st.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ot,wt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Et,st.width,st.height,st.depth,0,ot,wt,st.data);else if(M.isFramebufferTexture){if(ft)if(N)e.texStorage2D(i.TEXTURE_2D,_t,Et,st.width,st.height);else{let rt=st.width,$=st.height;for(let Tt=0;Tt<_t;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Et,rt,$,0,ot,wt,null),rt>>=1,$>>=1}}else if(ne.length>0){if(N&&ft){let rt=Pt(ne[0]);e.texStorage2D(i.TEXTURE_2D,_t,Et,rt.width,rt.height)}for(let rt=0,$=ne.length;rt<$;rt++)xt=ne[rt],N?ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ot,wt,xt):e.texImage2D(i.TEXTURE_2D,rt,Et,ot,wt,xt);M.generateMipmaps=!1}else if(N){if(ft){let rt=Pt(st);e.texStorage2D(i.TEXTURE_2D,_t,Et,rt.width,rt.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,wt,st)}else e.texImage2D(i.TEXTURE_2D,0,Et,ot,wt,st);m(M)&&g(Z),St.__version=Y.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function at(P,M,k){if(M.image.length!==6)return;let Z=Vt(P,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let Y=n.get(et);if(et.version!==Y.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);let St=le.getPrimaries(le.workingColorSpace),ut=M.colorSpace===Yi?null:le.getPrimaries(M.colorSpace),Lt=M.colorSpace===Yi||St===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Gt=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,ot=[];for(let $=0;$<6;$++)!Gt&&!st?ot[$]=x(M.image[$],!0,s.maxCubemapSize):ot[$]=st?M.image[$].image:M.image[$],ot[$]=Pe(M,ot[$]);let wt=ot[0],Et=r.convert(M.format,M.colorSpace),xt=r.convert(M.type),ne=b(M.internalFormat,Et,xt,M.colorSpace),N=M.isVideoTexture!==!0,ft=Y.__version===void 0||Z===!0,ct=et.dataReady,_t=E(M,wt);bt(i.TEXTURE_CUBE_MAP,M);let rt;if(Gt){N&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ne,wt.width,wt.height);for(let $=0;$<6;$++){rt=ot[$].mipmaps;for(let Tt=0;Tt<rt.length;Tt++){let jt=rt[Tt];M.format!==fn?Et!==null?N?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,0,0,jt.width,jt.height,Et,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,ne,jt.width,jt.height,0,jt.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,0,0,jt.width,jt.height,Et,xt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,ne,jt.width,jt.height,0,Et,xt,jt.data)}}}else{if(rt=M.mipmaps,N&&ft){rt.length>0&&_t++;let $=Pt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ne,$.width,$.height)}for(let $=0;$<6;$++)if(st){N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ot[$].width,ot[$].height,Et,xt,ot[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ne,ot[$].width,ot[$].height,0,Et,xt,ot[$].data);for(let Tt=0;Tt<rt.length;Tt++){let De=rt[Tt].image[$].image;N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,0,0,De.width,De.height,Et,xt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,ne,De.width,De.height,0,Et,xt,De.data)}}else{N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Et,xt,ot[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ne,Et,xt,ot[$]);for(let Tt=0;Tt<rt.length;Tt++){let jt=rt[Tt];N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,0,0,Et,xt,jt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,ne,Et,xt,jt.image[$])}}}m(M)&&g(i.TEXTURE_CUBE_MAP),Y.__version=et.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ht(P,M,k,Z,et,Y){let St=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),Lt=b(k.internalFormat,St,ut,k.colorSpace),Gt=n.get(M),st=n.get(k);if(st.__renderTarget=M,!Gt.__hasExternalTextures){let ot=Math.max(1,M.width>>Y),wt=Math.max(1,M.height>>Y);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,Lt,ot,wt,M.depth,0,St,ut,null):e.texImage2D(et,Y,Lt,ot,wt,0,St,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,et,st.__webglTexture,0,I(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,et,st.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let Z=M.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,Y=_(M.stencilBuffer,et),St=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(M),Y,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(M),Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let Z=M.textures;for(let et=0;et<Z.length;et++){let Y=Z[et],St=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),Lt=b(Y.internalFormat,St,ut,Y.colorSpace);qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(M),Lt,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(M),Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(P,M,k){let Z=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(M.depthTexture);if(et.__renderTarget=M,(!et.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z){if(et.__webglInit===void 0&&(et.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),et.__webglTexture===void 0){et.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),bt(i.TEXTURE_CUBE_MAP,M.depthTexture);let Gt=r.convert(M.depthTexture.format),st=r.convert(M.depthTexture.type),ot;M.depthTexture.format===_i?ot=i.DEPTH_COMPONENT24:M.depthTexture.format===ws&&(ot=i.DEPTH24_STENCIL8);for(let wt=0;wt<6;wt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ot,M.width,M.height,0,Gt,st,null)}}else B(M.depthTexture,0);let Y=et.__webglTexture,St=I(M),ut=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Lt=M.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===_i)qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,ut,Y,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,ut,Y,0);else if(M.depthTexture.format===ws)qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,ut,Y,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,ut,Y,0);else throw new Error("Unknown depthTexture format")}function zt(P){let M=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=Z}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let Z=0;Z<6;Z++)kt(M.__webglFramebuffer[Z],P,Z);else{let Z=P.texture.mipmaps;Z&&Z.length>0?kt(M.__webglFramebuffer[0],P,0):kt(M.__webglFramebuffer,P,0)}else if(k){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),Xt(M.__webglDepthbuffer[Z],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Y)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Xt(M.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(P,M,k){let Z=n.get(P);M!==void 0&&ht(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&zt(P)}function ae(P){let M=P.texture,k=n.get(P),Z=n.get(M);P.addEventListener("dispose",R);let et=P.textures,Y=P.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let Lt=0;Lt<M.mipmaps.length;Lt++)k.__webglFramebuffer[ut][Lt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let ut=0,Lt=et.length;ut<Lt;ut++){let Gt=n.get(et[ut]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&qe(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let Lt=et[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let Gt=r.convert(Lt.format,Lt.colorSpace),st=r.convert(Lt.type),ot=b(Lt.internalFormat,Gt,st,Lt.colorSpace,P.isXRRenderTarget===!0),wt=I(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ot,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),bt(i.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)ht(k.__webglFramebuffer[ut][Lt],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt);else ht(k.__webglFramebuffer[ut],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(M)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ut=0,Lt=et.length;ut<Lt;ut++){let Gt=et[ut],st=n.get(Gt),ot=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,st.__webglTexture),bt(ot,Gt),ht(k.__webglFramebuffer,P,Gt,i.COLOR_ATTACHMENT0+ut,ot,0),m(Gt)&&g(ot)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),bt(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)ht(k.__webglFramebuffer[Lt],P,M,i.COLOR_ATTACHMENT0,ut,Lt);else ht(k.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ut,0);m(M)&&g(ut),e.unbindTexture()}P.depthBuffer&&zt(P)}function be(P){let M=P.textures;for(let k=0,Z=M.length;k<Z;k++){let et=M[k];if(m(et)){let Y=v(P),St=n.get(et).__webglTexture;e.bindTexture(Y,St),g(Y),e.unbindTexture()}}}let Ae=[],ee=[];function Ge(P){if(P.samples>0){if(qe(P)===!1){let M=P.textures,k=P.width,Z=P.height,et=i.COLOR_BUFFER_BIT,Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),ut=M.length>1;if(ut)for(let Gt=0;Gt<M.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);let Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Gt=0;Gt<M.length;Gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Gt]);let st=n.get(M[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,et,i.NEAREST),c===!0&&(Ae.length=0,ee.length=0,Ae.push(i.COLOR_ATTACHMENT0+Gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ae.push(Y),ee.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Gt=0;Gt<M.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Gt]);let st=n.get(M[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function I(P){return Math.min(s.maxSamples,P.samples)}function qe(P){let M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ge(P){let M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Pe(P,M){let k=P.colorSpace,Z=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Xi&&k!==Yi&&(le.getTransfer(k)===ve?(Z!==fn||et!==vn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",k)),M}function Pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=Q,this.rebindTextures=ze,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=qe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Kb(i,t){function e(n,s=Yi){let r,a=le.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===ri)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===qh)return i.RGB;if(n===fn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===Hr)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===ka||n===Ua||n===Oa||n===Ba)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Pc||n===Dc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===Lc||n===Nc||n===kc||n===Uc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fc||n===Lc)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oc)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Gc||n===Vc||n===Hc||n===Wc||n===qc||n===Xc||n===jc||n===$c||n===Kc||n===Yc||n===Jc||n===Zc||n===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:Yb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends ji{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new hu,g={},v=e.getContextAttributes(),b=null,_=null,E=[],w=[],R=new Wt,y=null,T=new hn;T.viewport=new Ie;let D=new hn;D.viewport=new Ie;let C=[T,D],L=new yc,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=E[J];return at===void 0&&(at=new Ur,E[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=E[J];return at===void 0&&(at=new Ur,E[J]=at),at.getGripSpace()},this.getHand=function(J){let at=E[J];return at===void 0&&(at=new Ur,E[J]=at),at.getHandSpace()};function B(J){let at=w.indexOf(J.inputSource);if(at===-1)return;let ht=E[at];ht!==void 0&&(ht.update(J.inputSource,J.frame,l||a),ht.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let J=0;J<E.length;J++){let at=w[J];at!==null&&(w[J]=null,E[J].disconnect(at))}F=null,V=null,m.reset();for(let J in g)delete g[J];t.setRenderTarget(b),d=null,u=null,f=null,s=null,_=null,pe.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Xt=null,kt=null;v.depth&&(kt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?ws:_i,Xt=v.stencil?Vr:un);let zt={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new He(u.textureWidth,u.textureHeight,{format:fn,type:vn,depthTexture:new ni(u.textureWidth,u.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new He(d.framebufferWidth,d.framebufferHeight,{format:fn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(J){for(let at=0;at<J.removed.length;at++){let ht=J.removed[at],Xt=w.indexOf(ht);Xt>=0&&(w[Xt]=null,E[Xt].disconnect(ht))}for(let at=0;at<J.added.length;at++){let ht=J.added[at],Xt=w.indexOf(ht);if(Xt===-1){for(let zt=0;zt<E.length;zt++)if(zt>=w.length){w.push(ht),Xt=zt;break}else if(w[zt]===null){w[zt]=ht,Xt=zt;break}if(Xt===-1)break}let kt=E[Xt];kt&&kt.connect(ht)}}let Q=new U,tt=new U;function dt(J,at,ht){Q.setFromMatrixPosition(at.matrixWorld),tt.setFromMatrixPosition(ht.matrixWorld);let Xt=Q.distanceTo(tt),kt=at.projectionMatrix.elements,zt=ht.projectionMatrix.elements,ze=kt[14]/(kt[10]-1),ae=kt[14]/(kt[10]+1),be=(kt[9]+1)/kt[5],Ae=(kt[9]-1)/kt[5],ee=(kt[8]-1)/kt[0],Ge=(zt[8]+1)/zt[0],I=ze*ee,qe=ze*Ge,ge=Xt/(-ee+Ge),Pe=ge*-ee;if(at.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Pe),J.translateZ(ge),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),kt[10]===-1)J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Pt=ze+ge,P=ae+ge,M=I-Pe,k=qe+(Xt-Pe),Z=be*ae/P*Pt,et=Ae*ae/P*Pt;J.projectionMatrix.makePerspective(M,k,Z,et,Pt,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Mt(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,ht=J.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),L.near=D.near=T.near=at,L.far=D.far=T.far=ht,(F!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,V=L.far),L.layers.mask=J.layers.mask|6,T.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Xt=J.parent,kt=L.cameras;Mt(L,Xt);for(let zt=0;zt<kt.length;zt++)Mt(kt[zt],Xt);kt.length===2?dt(L,T,D):L.projectionMatrix.copy(T.projectionMatrix),bt(J,L,Xt)};function bt(J,at,ht){ht===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(ht.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return g[J]};let Vt=null;function Te(J,at){if(h=at.getViewerPose(l||a),p=at,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Xt=!1;ht.length!==L.cameras.length&&(L.cameras.length=0,Xt=!0);for(let ae=0;ae<ht.length;ae++){let be=ht[ae],Ae=null;if(d!==null)Ae=d.getViewport(be);else{let Ge=f.getViewSubImage(u,be);Ae=Ge.viewport,ae===0&&(t.setRenderTargetTextures(_,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(_))}let ee=C[ae];ee===void 0&&(ee=new hn,ee.layers.enable(ae),ee.viewport=new Ie,C[ae]=ee),ee.matrix.fromArray(be.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(be.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ae===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Xt===!0&&L.cameras.push(ee)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ae=f.getDepthInformation(ht[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(kt&&kt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ae=0;ae<ht.length;ae++){let be=ht[ae].camera;if(be){let Ae=g[be];Ae||(Ae=new wa,g[be]=Ae);let ee=f.getCameraImage(be);Ae.sourceTexture=ee}}}}for(let ht=0;ht<E.length;ht++){let Xt=w[ht],kt=E[ht];Xt!==null&&kt!==void 0&&kt.update(Xt,at,l||a)}Vt&&Vt(J,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let pe=new Gd;pe.setAnimationLoop(Te),this.setAnimationLoop=function(J){Vt=J},this.dispose=function(){}}},Qs=new Si,Zb=new ce;function Qb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,_){g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,Qs.copy(_),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),m.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(Qs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let _=b.program;n.uniformBlockBinding(v,_)}function l(v,b){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(u(v),r[v.id]=w)}function h(v){let b=f();v.__bindingPointIndex=b;let _=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,R=_.length;w<R;w++){let y=Array.isArray(_[w])?_[w]:[_[w]];for(let T=0,D=y.length;T<D;T++){let C=y[T];if(d(C,w,T,E)===!0){let L=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],V=0;for(let B=0;B<F.length;B++){let O=F[B],G=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+V,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,b,_,E){let w=v.value,R=b+"_"+_;if(E[R]===void 0)return typeof w=="number"||typeof w=="boolean"?E[R]=w:E[R]=w.clone(),!0;{let y=E[R];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return E[R]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function p(v){let b=v.uniforms,_=0,E=16;for(let R=0,y=b.length;R<y;R++){let T=Array.isArray(b[R])?b[R]:[b[R]];for(let D=0,C=T.length;D<C;D++){let L=T[D],F=Array.isArray(L.value)?L.value:[L.value];for(let V=0,B=F.length;V<B;V++){let O=F[V],G=x(O),Q=_%E,tt=Q%G.boundary,dt=Q+tt;_+=tt,dt!==0&&E-dt<G.storage&&(_+=E-dt),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=G.storage}}}let w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Bt("WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}var ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function nx(){return Di===null&&(Di=new Ki(ex,16,16,Ys,Tn),Di.name="DFG_LUT",Di.minFilter=Ue,Di.magFilter=Ue,Di.wrapS=qn,Di.wrapT=qn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var fl=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Cc,Hr,Ec]),g=new Set([vn,un,Gr,Vr,Tc,Ac]),v=new Uint32Array(4),b=new Int32Array(4),_=null,E=null,w=[],R=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1;this._outputColorSpace=Fn;let C=0,L=0,F=null,V=-1,B=null,O=new Ie,G=new Ie,Q=null,tt=new Zt(0),dt=0,Mt=e.width,bt=e.height,Vt=1,Te=null,pe=null,J=new Ie(0,0,Mt,bt),at=new Ie(0,0,Mt,bt),ht=!1,Xt=new xa,kt=!1,zt=!1,ze=new ce,ae=new U,be=new Ie,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Ge(){return F===null?Vt:1}let I=n;function qe(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",De,!1),I===null){let z="webgl2";if(I=qe(z,A),I===null)throw qe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Ot("WebGLRenderer: "+A.message),A}let ge,Pe,Pt,P,M,k,Z,et,Y,St,ut,Lt,Gt,st,ot,wt,Et,xt,ne,N,ft,ct,_t;function rt(){ge=new hv(I),ge.init(),ft=new Kb(I,ge),Pe=new nv(I,ge,t,ft),Pt=new jb(I,ge),Pe.reversedDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),P=new dv(I),M=new Fb,k=new $b(I,ge,Pt,M,Pe,ft,P),Z=new lv(T),et=new b0(I),ct=new tv(I,et),Y=new uv(I,et,P,ct),St=new mv(I,Y,et,ct,P),xt=new pv(I,Pe,k),ot=new iv(M),ut=new Ib(T,Z,ge,Pe,ct,ot),Lt=new Qb(T,M),Gt=new Nb,st=new Gb(ge),Et=new Q1(T,Z,Pt,St,p,c),wt=new Xb(T,St,Pe),_t=new tx(I,P,Pe,Pt),ne=new ev(I,ge,P),N=new fv(I,ge,P),P.programs=ut.programs,T.capabilities=Pe,T.extensions=ge,T.properties=M,T.renderLists=Gt,T.shadowMap=wt,T.state=Pt,T.info=P}rt(),x!==vn&&(y=new vv(x,e.width,e.height,s,r));let $=new uu(T,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Vt},this.setPixelRatio=function(A){A!==void 0&&(Vt=A,this.setSize(Mt,bt,!1))},this.getSize=function(A){return A.set(Mt,bt)},this.setSize=function(A,z,j=!0){if($.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=A,bt=z,e.width=Math.floor(A*Vt),e.height=Math.floor(z*Vt),j===!0&&(e.style.width=A+"px",e.style.height=z+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Mt*Vt,bt*Vt).floor()},this.setDrawingBufferSize=function(A,z,j){Mt=A,bt=z,Vt=j,e.width=Math.floor(A*j),e.height=Math.floor(z*j),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(x===vn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,z,j,W){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,z,j,W),Pt.viewport(O.copy(J).multiplyScalar(Vt).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,z,j,W){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,z,j,W),Pt.scissor(G.copy(at).multiplyScalar(Vt).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){Pt.setScissorTest(ht=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,j=!0){let W=0;if(A){let H=!1;if(F!==null){let gt=F.texture.format;H=m.has(gt)}if(H){let gt=F.texture.type,yt=g.has(gt),vt=Et.getClearColor(),Ct=Et.getClearAlpha(),It=vt.r,Kt=vt.g,ie=vt.b;yt?(v[0]=It,v[1]=Kt,v[2]=ie,v[3]=Ct,I.clearBufferuiv(I.COLOR,0,v)):(b[0]=It,b[1]=Kt,b[2]=ie,b[3]=Ct,I.clearBufferiv(I.COLOR,0,b))}else W|=I.COLOR_BUFFER_BIT}z&&(W|=I.DEPTH_BUFFER_BIT),j&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",De,!1),Et.dispose(),Gt.dispose(),st.dispose(),M.dispose(),Z.dispose(),St.dispose(),ct.dispose(),_t.dispose(),ut.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ku),$.removeEventListener("sessionend",Yu),Ns.stop()};function Tt(A){A.preventDefault(),Xh("WebGLRenderer: Context Lost."),D=!0}function jt(){Xh("WebGLRenderer: Context Restored."),D=!1;let A=P.autoReset,z=wt.enabled,j=wt.autoUpdate,W=wt.needsUpdate,H=wt.type;rt(),P.autoReset=A,wt.enabled=z,wt.autoUpdate=j,wt.needsUpdate=W,wt.type=H}function De(A){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function xe(A){let z=A.target;z.removeEventListener("dispose",xe),Oi(z)}function Oi(A){Bi(A),M.remove(A)}function Bi(A){let z=M.get(A).programs;z!==void 0&&(z.forEach(function(j){ut.releaseProgram(j)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,j,W,H,gt){z===null&&(z=Ae);let yt=H.isMesh&&H.matrixWorld.determinant()<0,vt=gm(A,z,j,W,H);Pt.setMaterial(W,yt);let Ct=j.index,It=1;if(W.wireframe===!0){if(Ct=Y.getWireframeAttribute(j),Ct===void 0)return;It=2}let Kt=j.drawRange,ie=j.attributes.position,Ft=Kt.start*It,_e=(Kt.start+Kt.count)*It;gt!==null&&(Ft=Math.max(Ft,gt.start*It),_e=Math.min(_e,(gt.start+gt.count)*It)),Ct!==null?(Ft=Math.max(Ft,0),_e=Math.min(_e,Ct.count)):ie!=null&&(Ft=Math.max(Ft,0),_e=Math.min(_e,ie.count));let Ve=_e-Ft;if(Ve<0||Ve===1/0)return;ct.setup(H,W,vt,j,Ct);let Oe,Me=ne;if(Ct!==null&&(Oe=et.get(Ct),Me=N,Me.setIndex(Oe)),H.isMesh)W.wireframe===!0?(Pt.setLineWidth(W.wireframeLinewidth*Ge()),Me.setMode(I.LINES)):Me.setMode(I.TRIANGLES);else if(H.isLine){let on=W.linewidth;on===void 0&&(on=1),Pt.setLineWidth(on*Ge()),H.isLineSegments?Me.setMode(I.LINES):H.isLineLoop?Me.setMode(I.LINE_LOOP):Me.setMode(I.LINE_STRIP)}else H.isPoints?Me.setMode(I.POINTS):H.isSprite&&Me.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)pa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))Me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let on=H._multiDrawStarts,Dt=H._multiDrawCounts,Pn=H._multiDrawCount,ue=Ct?et.get(Ct).bytesPerElement:1,Yn=M.get(W).currentProgram.getUniforms();for(let bi=0;bi<Pn;bi++)Yn.setValue(I,"_gl_DrawID",bi),Me.render(on[bi]/ue,Dt[bi])}else if(H.isInstancedMesh)Me.renderInstances(Ft,Ve,H.count);else if(j.isInstancedBufferGeometry){let on=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,on);Me.renderInstances(Ft,Ve,Dt)}else Me.render(Ft,Ve)};function $u(A,z,j){A.transparent===!0&&A.side===Be&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,po(A,z,j),A.side=ei,A.needsUpdate=!0,po(A,z,j),A.side=Be):po(A,z,j)}this.compile=function(A,z,j=null){j===null&&(j=A),E=st.get(j),E.init(z),R.push(E),j.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),A!==j&&A.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights();let W=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let gt=H.material;if(gt)if(Array.isArray(gt))for(let yt=0;yt<gt.length;yt++){let vt=gt[yt];$u(vt,j,H),W.add(vt)}else $u(gt,j,H),W.add(gt)}),E=R.pop(),W},this.compileAsync=function(A,z,j=null){let W=this.compile(A,z,j);return new Promise(H=>{function gt(){if(W.forEach(function(yt){M.get(yt).currentProgram.isReady()&&W.delete(yt)}),W.size===0){H(A);return}setTimeout(gt,10)}ge.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Wl=null;function mm(A){Wl&&Wl(A)}function Ku(){Ns.stop()}function Yu(){Ns.start()}let Ns=new Gd;Ns.setAnimationLoop(mm),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(A){Wl=A,$.setAnimationLoop(A),A===null?Ns.stop():Ns.start()},$.addEventListener("sessionstart",Ku),$.addEventListener("sessionend",Yu),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;let j=$.enabled===!0&&$.isPresenting===!0,W=y!==null&&(F===null||j)&&y.begin(T,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,z,F),E=st.get(A,R.length),E.init(z),R.push(E),ze.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Xt.setFromProjectionMatrix(ze,ti,z.reversedDepth),zt=this.localClippingEnabled,kt=ot.init(this.clippingPlanes,zt),_=Gt.get(A,w.length),_.init(),w.push(_),$.enabled===!0&&$.isPresenting===!0){let yt=T.xr.getDepthSensingMesh();yt!==null&&ql(yt,z,-1/0,T.sortObjects)}ql(A,z,0,T.sortObjects),_.finish(),T.sortObjects===!0&&_.sort(Te,pe),ee=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ee&&Et.addToRenderList(_,A),this.info.render.frame++,kt===!0&&ot.beginShadows();let H=E.state.shadowsArray;if(wt.render(H,A,z),kt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&y.hasRenderPass())===!1){let yt=_.opaque,vt=_.transmissive;if(E.setupLights(),z.isArrayCamera){let Ct=z.cameras;if(vt.length>0)for(let It=0,Kt=Ct.length;It<Kt;It++){let ie=Ct[It];Zu(yt,vt,A,ie)}ee&&Et.render(A);for(let It=0,Kt=Ct.length;It<Kt;It++){let ie=Ct[It];Ju(_,A,ie,ie.viewport)}}else vt.length>0&&Zu(yt,vt,A,z),ee&&Et.render(A),Ju(_,A,z)}F!==null&&L===0&&(k.updateMultisampleRenderTarget(F),k.updateRenderTargetMipmap(F)),W&&y.end(T),A.isScene===!0&&A.onAfterRender(T,A,z),ct.resetDefaultState(),V=-1,B=null,R.pop(),R.length>0?(E=R[R.length-1],kt===!0&&ot.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function ql(A,z,j,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xt.intersectsSprite(A)){W&&be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ze);let yt=St.update(A),vt=A.material;vt.visible&&_.push(A,yt,vt,j,be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xt.intersectsObject(A))){let yt=St.update(A),vt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),be.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),be.copy(yt.boundingSphere.center)),be.applyMatrix4(A.matrixWorld).applyMatrix4(ze)),Array.isArray(vt)){let Ct=yt.groups;for(let It=0,Kt=Ct.length;It<Kt;It++){let ie=Ct[It],Ft=vt[ie.materialIndex];Ft&&Ft.visible&&_.push(A,yt,Ft,j,be.z,ie)}}else vt.visible&&_.push(A,yt,vt,j,be.z,null)}}let gt=A.children;for(let yt=0,vt=gt.length;yt<vt;yt++)ql(gt[yt],z,j,W)}function Ju(A,z,j,W){let{opaque:H,transmissive:gt,transparent:yt}=A;E.setupLightsView(j),kt===!0&&ot.setGlobalState(T.clippingPlanes,j),W&&Pt.viewport(O.copy(W)),H.length>0&&fo(H,z,j),gt.length>0&&fo(gt,z,j),yt.length>0&&fo(yt,z,j),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Zu(A,z,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ft=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new He(1,1,{generateMipmaps:!0,type:Ft?Tn:vn,minFilter:Pi,samples:Pe.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace})}let gt=E.state.transmissionRenderTarget[W.id],yt=W.viewport||O;gt.setSize(yt.z*T.transmissionResolutionScale,yt.w*T.transmissionResolutionScale);let vt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),It=T.getActiveMipmapLevel();T.setRenderTarget(gt),T.getClearColor(tt),dt=T.getClearAlpha(),dt<1&&T.setClearColor(16777215,.5),T.clear(),ee&&Et.render(j);let Kt=T.toneMapping;T.toneMapping=Un;let ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),kt===!0&&ot.setGlobalState(T.clippingPlanes,W),fo(A,j,W),k.updateMultisampleRenderTarget(gt),k.updateRenderTargetMipmap(gt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let _e=0,Ve=z.length;_e<Ve;_e++){let Oe=z[_e],{object:Me,geometry:on,material:Dt,group:Pn}=Oe;if(Dt.side===Be&&Me.layers.test(W.layers)){let ue=Dt.side;Dt.side=an,Dt.needsUpdate=!0,Qu(Me,j,W,on,Dt,Pn),Dt.side=ue,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(k.updateMultisampleRenderTarget(gt),k.updateRenderTargetMipmap(gt))}T.setRenderTarget(vt,Ct,It),T.setClearColor(tt,dt),ie!==void 0&&(W.viewport=ie),T.toneMapping=Kt}function fo(A,z,j){let W=z.isScene===!0?z.overrideMaterial:null;for(let H=0,gt=A.length;H<gt;H++){let yt=A[H],{object:vt,geometry:Ct,group:It}=yt,Kt=yt.material;Kt.allowOverride===!0&&W!==null&&(Kt=W),vt.layers.test(j.layers)&&Qu(vt,z,j,Ct,Kt,It)}}function Qu(A,z,j,W,H,gt){A.onBeforeRender(T,z,j,W,H,gt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(T,z,j,W,A,gt),H.transparent===!0&&H.side===Be&&H.forceSinglePass===!1?(H.side=an,H.needsUpdate=!0,T.renderBufferDirect(j,z,W,H,A,gt),H.side=ei,H.needsUpdate=!0,T.renderBufferDirect(j,z,W,H,A,gt),H.side=Be):T.renderBufferDirect(j,z,W,H,A,gt),A.onAfterRender(T,z,j,W,H,gt)}function po(A,z,j){z.isScene!==!0&&(z=Ae);let W=M.get(A),H=E.state.lights,gt=E.state.shadowsArray,yt=H.state.version,vt=ut.getParameters(A,H.state,gt,z,j),Ct=ut.getProgramCacheKey(vt),It=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=Z.get(A.envMap||W.environment,Kt),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",xe),It=new Map,W.programs=It);let ie=It.get(Ct);if(ie!==void 0){if(W.currentProgram===ie&&W.lightsStateVersion===yt)return ef(A,vt),ie}else vt.uniforms=ut.getUniforms(A),A.onBeforeCompile(vt,T),ie=ut.acquireProgram(vt,Ct),It.set(Ct,ie),W.uniforms=vt.uniforms;let Ft=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),ef(A,vt),W.needsLights=bm(A),W.lightsStateVersion=yt,W.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.lightProbe.value=H.state.probe,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=ie,W.uniformsList=null,ie}function tf(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Xr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function ef(A,z){let j=M.get(A);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function gm(A,z,j,W,H){z.isScene!==!0&&(z=Ae),k.resetTextureUnits();let gt=z.fog,yt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,vt=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Xi,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,It=Z.get(W.envMap||yt,Ct),Kt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ie=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!j.morphAttributes.position,_e=!!j.morphAttributes.normal,Ve=!!j.morphAttributes.color,Oe=Un;W.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Oe=T.toneMapping);let Me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,on=Me!==void 0?Me.length:0,Dt=M.get(W),Pn=E.state.lights;if(kt===!0&&(zt===!0||A!==B)){let en=A===B&&W.id===V;ot.setState(W,A,en)}let ue=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Pn.state.version||Dt.outputColorSpace!==vt||H.isBatchedMesh&&Dt.batching===!1||!H.isBatchedMesh&&Dt.batching===!0||H.isBatchedMesh&&Dt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Dt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Dt.instancing===!1||!H.isInstancedMesh&&Dt.instancing===!0||H.isSkinnedMesh&&Dt.skinning===!1||!H.isSkinnedMesh&&Dt.skinning===!0||H.isInstancedMesh&&Dt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Dt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Dt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Dt.instancingMorph===!1&&H.morphTexture!==null||Dt.envMap!==It||W.fog===!0&&Dt.fog!==gt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==Kt||Dt.vertexTangents!==ie||Dt.morphTargets!==Ft||Dt.morphNormals!==_e||Dt.morphColors!==Ve||Dt.toneMapping!==Oe||Dt.morphTargetsCount!==on)&&(ue=!0):(ue=!0,Dt.__version=W.version);let Yn=Dt.currentProgram;ue===!0&&(Yn=po(W,z,H));let bi=!1,ks=!1,br=!1,Ee=Yn.getUniforms(),sn=Dt.uniforms;if(Pt.useProgram(Yn.program)&&(bi=!0,ks=!0,br=!0),W.id!==V&&(V=W.id,ks=!0),bi||B!==A){Pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ee.setValue(I,"projectionMatrix",A.projectionMatrix),Ee.setValue(I,"viewMatrix",A.matrixWorldInverse);let cs=Ee.map.cameraPosition;cs!==void 0&&cs.setValue(I,ae.setFromMatrixPosition(A.matrixWorld)),Pe.logarithmicDepthBuffer&&Ee.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ee.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,ks=!0,br=!0)}if(Dt.needsLights&&(Pn.state.directionalShadowMap.length>0&&Ee.setValue(I,"directionalShadowMap",Pn.state.directionalShadowMap,k),Pn.state.spotShadowMap.length>0&&Ee.setValue(I,"spotShadowMap",Pn.state.spotShadowMap,k),Pn.state.pointShadowMap.length>0&&Ee.setValue(I,"pointShadowMap",Pn.state.pointShadowMap,k)),H.isSkinnedMesh){Ee.setOptional(I,H,"bindMatrix"),Ee.setOptional(I,H,"bindMatrixInverse");let en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ee.setValue(I,"boneTexture",en.boneTexture,k))}H.isBatchedMesh&&(Ee.setOptional(I,H,"batchingTexture"),Ee.setValue(I,"batchingTexture",H._matricesTexture,k),Ee.setOptional(I,H,"batchingIdTexture"),Ee.setValue(I,"batchingIdTexture",H._indirectTexture,k),Ee.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(I,"batchingColorTexture",H._colorsTexture,k));let os=j.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&xt.update(H,j,Yn),(ks||Dt.receiveShadow!==H.receiveShadow)&&(Dt.receiveShadow=H.receiveShadow,Ee.setValue(I,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=nx()),ks&&(Ee.setValue(I,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&vm(sn,br),gt&&W.fog===!0&&Lt.refreshFogUniforms(sn,gt),Lt.refreshMaterialUniforms(sn,W,Vt,bt,E.state.transmissionRenderTarget[A.id]),Xr.upload(I,tf(Dt),sn,k)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xr.upload(I,tf(Dt),sn,k),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ee.setValue(I,"center",H.center),Ee.setValue(I,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(I,"normalMatrix",H.normalMatrix),Ee.setValue(I,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let en=W.uniformsGroups;for(let cs=0,xr=en.length;cs<xr;cs++){let nf=en[cs];_t.update(nf,Yn),_t.bind(nf,Yn)}}return Yn}function vm(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function bm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,z,j){let W=M.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),M.get(A.texture).__webglTexture=z,M.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let j=M.get(A);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0};let xm=I.createFramebuffer();this.setRenderTarget=function(A,z=0,j=0){F=A,C=z,L=j;let W=null,H=!1,gt=!1;if(A){let vt=M.get(A);if(vt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(I.FRAMEBUFFER,vt.__webglFramebuffer),O.copy(A.viewport),G.copy(A.scissor),Q=A.scissorTest,Pt.viewport(O),Pt.scissor(G),Pt.setScissorTest(Q),V=-1;return}else if(vt.__webglFramebuffer===void 0)k.setupRenderTarget(A);else if(vt.__hasExternalTextures)k.rebindTextures(A,M.get(A.texture).__webglTexture,M.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Kt=A.depthTexture;if(vt.__boundDepthTexture!==Kt){if(Kt!==null&&M.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(A)}}let Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(gt=!0);let It=M.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[z])?W=It[z][j]:W=It[z],H=!0):A.samples>0&&k.useMultisampledRTT(A)===!1?W=M.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?W=It[j]:W=It,O.copy(A.viewport),G.copy(A.scissor),Q=A.scissorTest}else O.copy(J).multiplyScalar(Vt).floor(),G.copy(at).multiplyScalar(Vt).floor(),Q=ht;if(j!==0&&(W=xm),Pt.bindFramebuffer(I.FRAMEBUFFER,W)&&Pt.drawBuffers(A,W),Pt.viewport(O),Pt.scissor(G),Pt.setScissorTest(Q),H){let vt=M.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,j)}else if(gt){let vt=z;for(let Ct=0;Ct<A.textures.length;Ct++){let It=M.get(A.textures[Ct]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ct,It.__webglTexture,j,vt)}}else if(A!==null&&j!==0){let vt=M.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vt.__webglTexture,j)}V=-1},this.readRenderTargetPixels=function(A,z,j,W,H,gt,yt,vt=0){if(!(A&&A.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=M.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Ct=Ct[yt]),Ct){Pt.bindFramebuffer(I.FRAMEBUFFER,Ct);try{let It=A.textures[vt],Kt=It.format,ie=It.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+vt),!Pe.textureFormatReadable(Kt)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(ie)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&j>=0&&j<=A.height-H&&I.readPixels(z,j,W,H,ft.convert(Kt),ft.convert(ie),gt)}finally{let It=F!==null?M.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(I.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,z,j,W,H,gt,yt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=M.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Ct=Ct[yt]),Ct)if(z>=0&&z<=A.width-W&&j>=0&&j<=A.height-H){Pt.bindFramebuffer(I.FRAMEBUFFER,Ct);let It=A.textures[vt],Kt=It.format,ie=It.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+vt),!Pe.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.bufferData(I.PIXEL_PACK_BUFFER,gt.byteLength,I.STREAM_READ),I.readPixels(z,j,W,H,ft.convert(Kt),ft.convert(ie),0);let _e=F!==null?M.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(I.FRAMEBUFFER,_e);let Ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hd(I,Ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,gt),I.deleteBuffer(Ft),I.deleteSync(Ve),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,j=0){let W=Math.pow(2,-j),H=Math.floor(A.image.width*W),gt=Math.floor(A.image.height*W),yt=z!==null?z.x:0,vt=z!==null?z.y:0;k.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,yt,vt,H,gt),Pt.unbindTexture()};let ym=I.createFramebuffer(),_m=I.createFramebuffer();this.copyTextureToTexture=function(A,z,j=null,W=null,H=0,gt=0){let yt,vt,Ct,It,Kt,ie,Ft,_e,Ve,Oe=A.isCompressedTexture?A.mipmaps[gt]:A.image;if(j!==null)yt=j.max.x-j.min.x,vt=j.max.y-j.min.y,Ct=j.isBox3?j.max.z-j.min.z:1,It=j.min.x,Kt=j.min.y,ie=j.isBox3?j.min.z:0;else{let sn=Math.pow(2,-H);yt=Math.floor(Oe.width*sn),vt=Math.floor(Oe.height*sn),A.isDataArrayTexture?Ct=Oe.depth:A.isData3DTexture?Ct=Math.floor(Oe.depth*sn):Ct=1,It=0,Kt=0,ie=0}W!==null?(Ft=W.x,_e=W.y,Ve=W.z):(Ft=0,_e=0,Ve=0);let Me=ft.convert(z.format),on=ft.convert(z.type),Dt;z.isData3DTexture?(k.setTexture3D(z,0),Dt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(k.setTexture2DArray(z,0),Dt=I.TEXTURE_2D_ARRAY):(k.setTexture2D(z,0),Dt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let Pn=I.getParameter(I.UNPACK_ROW_LENGTH),ue=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Yn=I.getParameter(I.UNPACK_SKIP_PIXELS),bi=I.getParameter(I.UNPACK_SKIP_ROWS),ks=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Oe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ie);let br=A.isDataArrayTexture||A.isData3DTexture,Ee=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let sn=M.get(A),os=M.get(z),en=M.get(sn.__renderTarget),cs=M.get(os.__renderTarget);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,cs.__webglFramebuffer);for(let xr=0;xr<Ct;xr++)br&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,M.get(A).__webglTexture,H,ie+xr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,M.get(z).__webglTexture,gt,Ve+xr)),I.blitFramebuffer(It,Kt,yt,vt,Ft,_e,yt,vt,I.DEPTH_BUFFER_BIT,I.NEAREST);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||M.has(A)){let sn=M.get(A),os=M.get(z);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,ym),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,_m);for(let en=0;en<Ct;en++)br?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,H,ie+en):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,H),Ee?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,os.__webglTexture,gt,Ve+en):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,os.__webglTexture,gt),H!==0?I.blitFramebuffer(It,Kt,yt,vt,Ft,_e,yt,vt,I.COLOR_BUFFER_BIT,I.NEAREST):Ee?I.copyTexSubImage3D(Dt,gt,Ft,_e,Ve+en,It,Kt,yt,vt):I.copyTexSubImage2D(Dt,gt,Ft,_e,It,Kt,yt,vt);Pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ee?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Dt,gt,Ft,_e,Ve,yt,vt,Ct,Me,on,Oe.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,gt,Ft,_e,Ve,yt,vt,Ct,Me,Oe.data):I.texSubImage3D(Dt,gt,Ft,_e,Ve,yt,vt,Ct,Me,on,Oe):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,gt,Ft,_e,yt,vt,Me,on,Oe.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,gt,Ft,_e,Oe.width,Oe.height,Me,Oe.data):I.texSubImage2D(I.TEXTURE_2D,gt,Ft,_e,yt,vt,Me,on,Oe);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yn),I.pixelStorei(I.UNPACK_SKIP_ROWS,bi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ks),gt===0&&z.generateMipmaps&&I.generateMipmap(Dt),Pt.unbindTexture()},this.initRenderTarget=function(A){M.get(A).__webglFramebuffer===void 0&&k.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?k.setTextureCube(A,0):A.isData3DTexture?k.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?k.setTexture2DArray(A,0):k.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){C=0,L=0,F=null,Pt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Wa=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;lZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk::ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxabaiarcefciGfcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGfgkcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabaiarcufciGfcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkabakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpx:ji:1S:ji:1S:ji:1S:ji:1SaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83ibawarp5bampEd:T:j83ibaocwfaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83ibaoaxp5bampEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgmpklbaiampklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipx:ji:1S:ji:1S:ji:1S:ji:1SaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83iKaiarp5bampEd:T:j83izaiaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83iwaiaxp5bampEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),b=0;b<g.length;++b){var _=g.charCodeAt(b);v[b]=_>96?_-97:_>64?_-39:_+4}for(var E=0,b=0;b<g.length;++b)v[E++]=v[b]<60?n[v[b]]:(v[b]-60)*64+v[++b];return v.buffer.slice(0,E)}function c(g,v,b,_,E,w,R){var y=g.exports.sbrk,T=_+3&-4,D=y(T*E),C=y(w.length),L=new Uint8Array(g.exports.memory.buffer);L.set(w,C);var F=v(D,_,E,C,w.length);if(F==0&&R&&R(D,T,E),b.set(L.subarray(D,D+_*E)),y(D-y(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(b){var _=b.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),b=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(b),E=f.length;E<g;++E)f[E]=d(_);for(var E=g;E<f.length;++E)f[E].object.postMessage({});f.length=g,URL.revokeObjectURL(_)}function x(g,v,b,_,E){for(var w=f[0],R=1;R<f.length;++R)f[R].pending<w.pending&&(w=f[R]);return new Promise(function(y,T){var D=new Uint8Array(b),C=++u;w.pending+=g,w.requests[C]={resolve:y,reject:T},w.object.postMessage({id:C,count:g,size:v,source:D,mode:_,filter:E},[D.buffer])})}function m(g){var v=g.data;if(!v.id)return self.close();self.ready.then(function(b){try{var _=new Uint8Array(v.count*v.size);c(b,b.exports[v.mode],_,v.count,v.size,v.source,b.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(E){self.postMessage({id:v.id,count:v.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,b,_,E){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,b,_,r.exports[l[E]])},decodeIndexBuffer:function(g,v,b,_){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,b,_)},decodeIndexSequence:function(g,v,b,_){c(r,r.exports.meshopt_decodeIndexSequence,g,v,b,_)},decodeGltfBuffer:function(g,v,b,_,E,w){c(r,r.exports[h[E]],g,v,b,_,r.exports[l[w]])},decodeGltfBufferAsync:function(g,v,b,_,E){return f.length>0?x(g,v,b,h[_],l[E]):a.then(function(){var w=new Uint8Array(g*v);return c(r,r.exports[h[_]],w,g,v,b,r.exports[l[E]]),w})}}}();var On=Uint8Array,$r=Uint16Array,ix=Int32Array,Xd=new On([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jd=new On([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sx=new On([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),$d=function(i,t){for(var e=new $r(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new ix(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Kd=$d(Xd,2),Yd=Kd.b,rx=Kd.r;Yd[28]=258,rx[258]=28;var Jd=$d(jd,0),ax=Jd.b,iS=Jd.r,pu=new $r(32768);for(me=0;me<32768;++me)Zi=(me&43690)>>1|(me&21845)<<1,Zi=(Zi&52428)>>2|(Zi&13107)<<2,Zi=(Zi&61680)>>4|(Zi&3855)<<4,pu[me]=((Zi&65280)>>8|(Zi&255)<<8)>>1;var Zi,me,qa=function(i,t,e){for(var n=i.length,s=0,r=new $r(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new $r(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new $r(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[pu[f]>>c]=l}else for(o=new $r(n),s=0;s<n;++s)i[s]&&(o[s]=pu[a[i[s]-1]++]>>15-i[s]);return o},Xa=new On(288);for(me=0;me<144;++me)Xa[me]=8;var me;for(me=144;me<256;++me)Xa[me]=9;var me;for(me=256;me<280;++me)Xa[me]=7;var me;for(me=280;me<288;++me)Xa[me]=8;var me,Zd=new On(32);for(me=0;me<32;++me)Zd[me]=5;var me;var ox=qa(Xa,9,1);var cx=qa(Zd,5,1),fu=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ai=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},du=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},lx=function(i){return(i+7)/8|0},hx=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new On(i.subarray(t,e))};var ux=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],oi=function(i,t,e){var n=new Error(t||ux[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,oi),!e)throw n;return n},fx=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new On(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new On(s*3));var l=function(zt){var ze=e.length;if(zt>ze){var ae=new On(Math.max(ze*2,zt));ae.set(e),e=ae}},h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,p=t.d,x=t.m,m=t.n,g=s*8;do{if(!d){h=ai(i,f,1);var v=ai(i,f+1,3);if(f+=3,v)if(v==1)d=ox,p=cx,x=9,m=5;else if(v==2){var w=ai(i,f,31)+257,R=ai(i,f+10,15)+4,y=w+ai(i,f+5,31)+1;f+=14;for(var T=new On(y),D=new On(19),C=0;C<R;++C)D[sx[C]]=ai(i,f+C*3,7);f+=R*3;for(var L=fu(D),F=(1<<L)-1,V=qa(D,L,1),C=0;C<y;){var B=V[ai(i,f,F)];f+=B&15;var b=B>>4;if(b<16)T[C++]=b;else{var O=0,G=0;for(b==16?(G=3+ai(i,f,3),f+=2,O=T[C-1]):b==17?(G=3+ai(i,f,7),f+=3):b==18&&(G=11+ai(i,f,127),f+=7);G--;)T[C++]=O}}var Q=T.subarray(0,w),tt=T.subarray(w);x=fu(Q),m=fu(tt),d=qa(Q,x,1),p=qa(tt,m,1)}else oi(1);else{var b=lx(f)+4,_=i[b-4]|i[b-3]<<8,E=b+_;if(E>s){c&&oi(0);break}o&&l(u+_),e.set(i.subarray(b,E),u),t.b=u+=_,t.p=f=E*8,t.f=h;continue}if(f>g){c&&oi(0);break}}o&&l(u+131072);for(var dt=(1<<x)-1,Mt=(1<<m)-1,bt=f;;bt=f){var O=d[du(i,f)&dt],Vt=O>>4;if(f+=O&15,f>g){c&&oi(0);break}if(O||oi(2),Vt<256)e[u++]=Vt;else if(Vt==256){bt=f,d=null;break}else{var Te=Vt-254;if(Vt>264){var C=Vt-257,pe=Xd[C];Te=ai(i,f,(1<<pe)-1)+Yd[C],f+=pe}var J=p[du(i,f)&Mt],at=J>>4;J||oi(3),f+=J&15;var tt=ax[at];if(at>3){var pe=jd[at];tt+=du(i,f)&(1<<pe)-1,f+=pe}if(f>g){c&&oi(0);break}o&&l(u+131072);var ht=u+Te;if(u<tt){var Xt=r-tt,kt=Math.min(tt,ht);for(Xt+u<0&&oi(3);u<kt;++u)e[u]=n[Xt+u]}for(;u<ht;++u)e[u]=e[u-tt]}}t.l=d,t.p=bt,t.b=u,t.f=h,d&&(h=1,t.m=x,t.d=p,t.n=m)}while(!h);return u!=e.length&&a?hx(e,0,u):e.subarray(0,u)};var dx=new On(0);var px=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&oi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},mx=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Qd(i,t){var e=px(i);return e+8>i.length&&oi(6,"invalid gzip data"),fx(i.subarray(e,-8),{i:2},t&&t.out||new On(mx(i)),t&&t.dictionary)}var gx=typeof TextDecoder<"u"&&new TextDecoder,vx=0;try{gx.decode(dx,{stream:!0}),vx=1}catch{}var bx="?v=99509f03",xx=typeof DecompressionStream>"u"||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium/.test(navigator.userAgent);async function yx(i){if(xx)return Qd(i);let t=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}var _x=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function tp(i){let t=window.__EMBED;if(t&&t[i])return _x(t[i]);let e;for(let n=0;n<3;n++){try{if(e=await fetch("data/"+i+bx),e.ok)break}catch{}await new Promise(s=>setTimeout(s,400*(n+1)))}if(!e||!e.ok)throw new Error("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c data/"+i);return new Uint8Array(await e.arrayBuffer())}var bn=async i=>yx(await tp(i));async function ep(){let i=await tp("meta.json");return JSON.parse(new TextDecoder().decode(i))}async function Kr(i){return JSON.parse(new TextDecoder().decode(await bn(i)))}async function Yr(i,t){await Wa.ready;let e=await bn(i),n=new DataView(e.buffer,e.byteOffset),s=n.getUint32(0,!0),r=n.getUint32(4,!0),a=n.getUint32(8,!0),o=n.getUint32(12,!0),c=new Uint8Array(s*t),l=new Uint8Array(r*4);Wa.decodeVertexBuffer(c,s,t,e.subarray(16,16+a));let h=e.subarray(16+a,16+a+o);return(i.startsWith("lib")?Wa.decodeIndexSequence:Wa.decodeIndexBuffer)(l,r,4,h),{nv:s,ni:r,v:c,i:new Uint32Array(l.buffer)}}var As=`
uniform vec3 uSunDir,uSunCol,uZen,uHor,uGlow,uGnd,uMoonDir;uniform float uNight,uOver,uTime;
vec3 skyBase(vec3 d){float y=max(d.y,0.);float t=pow(1.-y,4.6);vec3 c=mix(uZen,uHor,t);float s=max(dot(d,uSunDir),0.);
 float hz=exp(-y*5.);c*=1.+.42*hz*(1.-uNight)*(1.-.4*uOver);float s2=s*s,s6=s2*s2*s2,s12=s6*s6,s24=s12*s12;c+=uGlow*(s6*.35*(.35+hz)+s24*s24*.55+s2*.10*hz);
 if(d.y<0.)c=mix(c,uGnd,smoothstep(0.,-.12,d.y));return c;}
#ifdef LITE
vec3 skyR(vec3 d){float q=1.-clamp(d.y,0.,1.);q*=q;float hz=q*q;vec3 c=mix(uZen,uHor,hz);float s=max(dot(d,uSunDir),0.),s2=s*s,s6=s2*s2*s2;c=c*(1.+.42*hz*(1.-uNight)*(1.-.4*uOver))+uGlow*s6*(.12+.35*hz);return d.y<0.?mix(c,uGnd,min(-d.y*8.3,1.)):c;}
#else
#define skyR skyBase
#endif
`,Es=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
`,Jr=`
uniform highp sampler2DShadow tSh0,tSh1;uniform mat4 uShM0,uShM1;uniform vec2 uShPx;uniform float uShOn;
uniform mediump sampler3D tAO;uniform vec3 uAO0,uAOS;uniform float uIndoor;uniform vec3 uAmb;uniform float uWet,uFogD,uFogH;uniform vec3 uCam;
float shPcf(highp sampler2DShadow s,vec3 q,float px){float r=0.;
 #ifdef HQ
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)r+=textureLod(s,vec3(q.xy+vec2(i,j)*px,q.z),0.);return r/9.;
 #else
 r=textureLod(s,q+vec3(-.6,-.4,0.)*px,0.)+textureLod(s,q+vec3(.6,.4,0.)*px,0.);return r*.5;
 #endif
}
float sunShadow(vec3 P,vec3 N){if(uShOn<.5)return 1.;float nl=clamp(dot(N,uSunDir),0.,1.);vec3 p=P+N*(.05+.22*(1.-nl))+uSunDir*.05;
 vec4 q=uShM0*vec4(p,1.);if(all(lessThan(abs(q.xy-.5),vec2(.495)))&&q.z<1.)return shPcf(tSh0,q.xyz,uShPx.x);

 #ifdef HQ
 p=P+N*(.45+1.*(1.-nl)); // l\u1ECDc 9 \u0111i\u1EC3m tr\xEAn l\u01B0\u1EDBi b\xF3ng 21 cm c\u1EA7n kho\u1EA3ng \u0111\u1EC7m r\u1ED9ng h\u01A1n, n\u1EBFu kh\xF4ng m\u1EB7t \u0111\u1EA5t t\u1EF1 \u0111\u1ED5 s\u1ECDc
 #else
 p=P+N*(.25+.6*(1.-nl));
 #endif
 q=uShM1*vec4(p,1.);if(all(lessThan(abs(q.xy-.5),vec2(.495)))&&q.z<1.)return shPcf(tSh1,q.xyz,uShPx.y);return 1.;}
// 4 cung ph\u01B0\u01A1ng v\u1ECB (+x,-x,+z,-z), \u0111\xE3 n\u01B0\u1EDBng t\u1EEB voxel 0,4 m
vec4 skyVis(vec3 P,vec3 N){vec3 c=(P+N*.62-uAO0)*uAOS;if(any(lessThan(c,vec3(0.)))||any(greaterThan(c,vec3(1.))))return vec4(1.);vec4 a=texture(tAO,c);return a*a;}
vec4 aoW(vec3 N){return max(vec4(N.x,-N.x,N.z,-N.z)*.62+.42+N.y*.12,0.02);}
vec3 fogIt(vec3 c,vec3 P){vec3 v=P-uCam;float d=length(v);vec3 r=v/max(d,1e-3);float h=max(uCam.y,0.)+.5*v.y;float f=1.-exp(-d*uFogD*exp(-max(h,0.)*uFogH));vec3 fc=skyR(normalize(vec3(r.x,max(r.y,.015),r.z)));return mix(c,fc,clamp(f,0.,1.));}
`;var it={uSunDir:{value:new U(.4,.7,.3)},uSunCol:{value:new Zt},uZen:{value:new Zt},uHor:{value:new Zt},uGlow:{value:new Zt},uGnd:{value:new Zt},uMoonDir:{value:new U},uNight:{value:0},uOver:{value:0},uTime:{value:0},tSh0:{value:null},tSh1:{value:null},uShM0:{value:new ce},uShM1:{value:new ce},uShPx:{value:new Wt},uShOn:{value:0},tAO:{value:null},uAO0:{value:new U(-6,-17,-87)},uAOS:{value:new U(1/(203*.8),1/(130*.8),1/(124*.8))},uIndoor:{value:.4},uAmb:{value:new Zt(1,1,1)},uWet:{value:0},uFogD:{value:4e-4},uFogH:{value:.01},uCam:{value:new U},tEl:{value:null},tLf:{value:null},tOp:{value:null},tMat:{value:null},uQ0:{value:new U},uQS:{value:1},uLvM:{value:134217727},uGrM:{value:4095},uGhost:{value:0},uOff:{value:new Float32Array(27)},uDay:{value:1e3},uDrop:{value:0},uSel:{value:-1},uHide:{value:-1},uCut:{value:new Ie(0,-1,0,1e5)},uCutOn:{value:0},uFx:{value:0},uPick:{value:0},uLed:{value:1},uMode:{value:0},uLvC:{value:-1},uRip:{value:[0,1,2,3,4,5].map(()=>new U(0,0,-99))}},Mx=`
precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;
uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uQ0;uniform float uQS,uTime,uDay,uDrop,uGhostPass;uniform usampler2D tEl;uniform sampler2D tLf,tOp;uniform uint uLvM,uGrM,uGhost;uniform float uOff[27];uniform int uSel,uHide;
#ifdef INST
in vec3 position;in vec3 aN;in uint aM;in vec4 i0,i1,i2;in uint iE;
#else
in vec4 position;in vec3 aN;in uint aE;
#endif
out vec4 vA;out vec4 vB; // v\u1ECB tr\xED + s\u1ED1 c\u1EA5u ki\u1EC7n, ph\xE1p tuy\u1EBFn + s\u1ED1 v\u1EADt li\u1EC7u: g\u1ED9p v\xE0o hai bi\u1EBFn cho chip y\u1EBFu \u0111\u1EE1 ngh\u1EBDn
void main(){
 #ifdef INST
 uint e=iE;vec4 p=vec4(position,1.);vec3 P=vec3(dot(i0,p),dot(i1,p),dot(i2,p));vec3 N=vec3(dot(i0.xyz,aN),dot(i1.xyz,aN),dot(i2.xyz,aN));uint m=aM;
 #else
 uint e=aE;vec3 P=position.xyz*uQS+uQ0;vec3 N=aN;uint m=uint(position.w+.5);
 #endif
 uvec2 d=texelFetch(tEl,ivec2(int(e&1023u),int(e>>10)),0).rg;uint lv=d.r&255u,gr=(d.r>>8)&255u;float day=float(d.r>>16);
 bool vis=((uLvM>>lv)&1u)==1u&&int(e)!=uHide;bool on=((uGrM>>gr)&1u)==1u;bool gh=((uGhost>>gr)&1u)==1u;
 #ifdef GHOST
 vis=vis&&gh;
 #else
 vis=vis&&on&&!gh;
 #endif
 float age=uDay-day;vis=vis&&age>=0.;
 if((d.g&1u)==1u){int k=int(d.g>>8);vec4 a=texelFetch(tLf,ivec2(0,k),0),b=texelFetch(tLf,ivec2(1,k),0);float o=texelFetch(tOp,ivec2(k&63,k>>6),0).r;
  if(o!=0.){if(b.z<1.5){float t=o*1.5*b.w*-1.,c=cos(t),s=sin(t);vec2 q=P.xz-a.xz;P.xz=a.xz+vec2(q.x*c-q.y*s,q.x*s+q.y*c);N.xz=vec2(N.x*c-N.z*s,N.x*s+N.z*c);}else P.xz+=b.xy*abs(a.w)*.95*abs(o);}}
 vA=vec4(P,float(e));P.y+=uOff[lv];
 if(uDrop>0.&&age<14.&&uDay<999.){float g1=1.-clamp(age/14.,0.,1.);P.y+=uDrop*g1*g1*3.5;} // ch\u1EC9 h\u1EA1 xu\u1ED1ng khi \u0111ang ch\u1EA1y; d\u1EEBng l\u1EA1i l\xE0 v\xE0o \u0111\xFAng ch\u1ED7
 vB=vec4(N,float(m));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 if(!vis)gl_Position=vec4(0.,0.,-2.,1.);
}`,Sx=`
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DShadow;
precision highp usampler2D;in vec4 vA;in vec4 vB;
#define vP vA.xyz
#define vN vB.xyz
uniform vec4 uCut;uniform float uLed,uDay,uFx;uniform int uSel;uniform sampler2D tMat;uniform usampler2D tEl;uniform float uOff[27];
#ifdef CUT
#define CUTAWAY if(dot(uCut.xyz,vP)+uCut.w<0.)discard;
#else
#define CUTAWAY
#endif
#ifdef PICK
layout(location=0) out vec4 o;
void main(){CUTAWAY o=vec4(floor(vA.w+.5)+1.,vP);}
#elif defined(SHADOW)
layout(location=0) out vec4 o;void main(){CUTAWAY o=vec4(1.);}
#else
layout(location=0) out vec4 o;
${As}${Es}${Jr}
float grid(vec2 p,float w,vec2 f){f+=1e-5;vec2 g=abs(fract(p-.5)-.5);vec2 a=clamp((w-g)/f+.5,0.,1.);float k=clamp(1.-max(f.x,f.y)*2.2,0.,1.);return max(a.x,a.y)*k;}
void main(){
 CUTAWAY
 int vE=int(vA.w+.5),vM=int(vB.w+.5);
 // t\u1EA7ng, nh\xF3m, ng\xE0y thi c\xF4ng ch\u1EC9 c\u1EA7n khi bung t\u1EA7ng, c\u1EAFt t\u1EA7ng ho\u1EB7c xem tr\xECnh t\u1EF1: l\xFAc kh\xE1c kh\u1ECFi \u0111\u1ECDc b\u1EA3ng
 float lv=0.,gr=0.,glow=0.,sel=vE==uSel?1.:0.;if(uFx>.5){uint r=texelFetch(tEl,ivec2(vE&1023,vE>>10),0).r;lv=float(r&255u);gr=float((r>>8)&255u);if(uDay<999.)glow=exp(-(uDay-float(r>>16))*.07);}
 vec4 m0=texelFetch(tMat,ivec2(int(vM),0),0),m1=texelFetch(tMat,ivec2(int(vM),1),0);vec3 alb=m0.rgb;float ro=m0.a,me=m1.r,al=m1.g;int k=int(m1.b+.5);
 vec3 V=normalize(uCam-vP-vec3(0.,uOff[int(lv)],0.));vec3 N=normalize(vN);
 #ifndef GLASS
 if(!gl_FrontFacing){
  #ifdef CUT
  // m\u1EB7t c\u1EAFt: t\xF4 ki\u1EC3u b\u1EA3n v\u1EBD
  float s=step(.5,fract((gl_FragCoord.x+gl_FragCoord.y)*.11));vec3 c=gr<1.5?mix(vec3(.05,.09,.16),vec3(.11,.17,.27),s):vec3(.30,.33,.37);o=vec4(c*.9,1.);return;
  #endif
  N=-N;}
 #else
 if(dot(N,V)<0.)N=-N;
 #endif
 vec3 aN=abs(N);vec2 uv=aN.y>.7?vP.xz:(aN.x>aN.z?vP.zy:vP.xy);vec3 fv=fwidth(vP);vec2 fw=aN.y>.7?fv.xz:(aN.x>aN.z?fv.zy:fv.xy); // \u0111\u1EA1o h\xE0m t\xEDnh m\u1ED9t l\u1EA7n \u1EDF ngo\xE0i \u0111\u1EC3 c\xE1c nh\xE1nh v\u1EADt li\u1EC7u b\xEAn d\u01B0\u1EDBi r\u1EBD nh\xE1nh th\u1EADt
float dist=length(uCam-vP);float near=clamp(1.-dist/70.,0.,1.);
 float bump=0.;vec3 emi=vec3(0.);
 if(k==1){float n=vn(uv*3.1)*.6+vn(uv*17.)*.4;alb*=.90+.16*n;}
 else if(k==4){alb*=.86+.28*vn(uv*60.)*near+.14*(1.-near);float g=grid(uv/.6,.004,fw/.6);alb*=1.-.35*g;}
 else if(k==5){vec2 c=floor(uv/.8);alb*=.96+.07*h21(c);alb*=.97+.06*fbm(uv*3.+c*3.7);float g=grid(uv/.8,.0022,fw/.8);alb*=1.-.28*g;ro+=g*.4;}
 else if(k==6){float n=h21(floor(uv*95.));alb*=mix(1.,.80+.36*n,near);float g=grid(uv/1.2,.003,fw/1.2);alb=mix(alb,vec3(.55,.53,.5),g*.8);}
 else if(k==7){float g=grid(uv/.4,.004,fw/.4);alb*=.98+.04*h21(floor(uv/.4));alb*=1.-.22*g;}
 else if(k==8){vec2 q=aN.y>.7?uv:uv.yx;float fq=aN.y>.7?fw.y:fw.x;float b=floor(q.y/.12);float n=vn(vec2(q.x*1.6+b*7.3,q.y*42.));alb*=.80+.30*n+.10*(h11(b+3.)-.5);float g=grid(vec2(.5,q.y/.12),.02,vec2(0.,fq/.12));alb*=1.-.35*g*near;}
 else if(k==9){alb*=.88+.24*vn(uv*140.)*near+.1*(1.-near);}
 else if(k==10){float n=vn(uv*9.)*.5+vn(uv*46.)*.5;alb*=.62+.72*n;}
 else if(k==11){alb*=.7+.6*vn(uv*11.);}
 else if(k==12){alb*=.72+.5*h11(float(vE)*.37)+.22*vn(vP.xz*8.+vP.y*5.);}
 else if(k==13){float r=floor(uv.y/.09);float g=grid(vec2(uv.x/.2+.5*mod(r,2.),uv.y/.09),.05,vec2(fw.x/.2,fw.y/.09));alb=mix(alb*(.9+.2*h21(vec2(floor(uv.x/.2+.5*mod(r,2.)),r))),vec3(.62),g*.7);}
 else if(k==14&&aN.y>.7){float g=grid(uv/.6,.012,fw/.6);alb*=1.-.20*g;}
 else if(k==15){alb*=.97+.05*vn(uv*.7);}
 else if(k==16){vec2 q=fract(uv/.03)-.5;float h=smoothstep(.34,.28,length(q));float px=fw.x+fw.y;alb*=mix(.62,1.-.75*h,smoothstep(.016,.004,px));}
 else if(k==20){emi=alb*(uNight>.02?mix(.35,3.2,uNight):.35);}
 else if(k==21){vec2 q=uv;float t=uTime*.25;float w=sin(q.x*.55+t*2.+sin(q.y*.8+t)*1.3)*.5+.5;vec3 c1=mix(vec3(.02,.12,.55),vec3(0.,.55,.95),w);float st=smoothstep(.02,.0,abs(fract(q.y*.16+.12*sin(q.x*.35+t))-.5)-.05);vec3 c=mix(c1,vec3(1.,.55,.08),st*.8);c*=.75+.25*step(.25,fract(q.x*8.))*step(.25,fract(q.y*8.))*near+.25*(1.-near);emi=c*uLed*mix(1.1,2.4,uNight);alb=vec3(.02);}
 // ---- \xE1nh s\xE1ng ----
 vec4 sv=skyVis(vP,N);vec4 w=aoW(N);float vis=dot(sv,w)/dot(w,vec4(1.));float open=max(max(sv.x,sv.y),max(sv.z,sv.w));
 float under=1.-smoothstep(.02,.34,(sv.x+sv.y+sv.z+sv.w)*.25);
 float nl=max(dot(N,uSunDir),0.);float sh=nl>0.?sunShadow(vP,N):0.;
 float wet=uWet*smoothstep(.25,.7,vis)*smoothstep(.3,.9,N.y);if(k>=10&&k<=12)wet*=.22;alb*=1.-.35*wet;ro=mix(ro,.08,wet*.9);
 vec3 sky=mix(uHor,uZen,.32+.30*N.y)*uAmb;sky=mix(vec3(dot(sky,vec3(.3,.5,.2))),sky,.60);vec3 amb=sky*(vis*(.72+.28*N.y))+uGnd*(.10+.55*vis)*(.5-.5*N.y)*1.1+uSunCol*uGnd*.10*vis*(1.-N.y);
 vec3 lamp=vec3(1.,.90,.76);float cl=.62+.38*N.y;if(N.y<-.5)cl=.72;amb+=lamp*uIndoor*under*cl*(.82+.18*sin(vP.x*1.1)*sin(vP.z*1.1));
 #ifdef CUT
 amb+=vec3(1.,.97,.93)*mix(.62,.22,uNight)*(.65+.35*N.y);
 #endif
 if(uNight>.01){float g=open*(1.-under);amb+=vec3(1.,.76,.50)*uNight*g*.26*exp(-max(vP.y,0.)*.10)*(.55+.45*N.y)+vec3(1.,.85,.66)*uNight*g*(.62*exp(-max(vP.y,0.)*.034)*(1.-abs(N.y))*step(vP.y,34.)+.52*max(-N.y,0.)*exp(-max(vP.y,0.)*.03))
  +vec3(1.,.83,.60)*uNight*g*.15*smoothstep(3.,8.,vP.y)*max(N.y,0.)*(.45+.55*pow(.5+.5*sin(vP.x*.8+sin(vP.z*.3))*sin(vP.z*.8+sin(vP.x*.3)),2.));}
 vec3 F0=mix(vec3(.04),alb,me);vec3 dif=alb*(1.-me);vec3 c=dif*(uSunCol*nl*sh+amb);
 #ifdef LITE
 if(k==12||k==10)c+=alb*vec3(1.1,1.25,.5)*uSunCol*max(-dot(N,uSunDir),0.)*.18*vis;
 #else
 if(k==12||k==10){float bk=max(dot(-N,uSunDir),0.);c+=alb*vec3(1.1,1.25,.5)*uSunCol*bk*.32*sunShadow(vP,-N);}
 #endif
 vec3 H=normalize(V+uSunDir);float nh=max(dot(N,H),0.),nv=max(dot(N,V),1e-3),vh=max(dot(V,H),0.);float a=max(ro*ro,.004),a2=a*a;float D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)+1e-6);float G=.25/mix(nl*nv+1e-3,1.,a);vec3 Fs=F0+(1.-F0)*pow(1.-vh,5.);
 c+=uSunCol*Fs*min(D*G,40.)*nl*sh;
 vec3 R=reflect(-V,N);vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
 #if defined(LITE)&&!defined(GLASS)
 vec3 env=ro>.45?sky*.85:mix(skyR(R),sky*.8,ro);env*=mix(vis,1.,.25*open);
 #else
 vec3 env=mix(skyR(R),sky*.8,ro)*mix(vis,1.,.25*open);
 #endif
 env=mix(env,lamp*uIndoor*.55,under*.85);c+=env*Fe*(1.-.55*ro);
 c+=emi;
 #ifdef GLASS
 float fr=.04+.96*pow(1.-nv,5.);
 if(k==18||k==17){float tint=k==18?1.:.35;vec3 r=skyR(R);
   // b\xF3ng ph\u1ED1 trong k\xEDnh: \u0111\u01B0\u1EDDng ch\xE2n tr\u1EDDi gi\u1EA3
   float city=smoothstep(.0,.05,.10+.05*h11(floor(atan(R.x,R.z)*22.))-R.y)*step(-.02,R.y);r=mix(r,uGnd*.9+uNight*vec3(.10,.07,.04),city*.55);
   r=mix(lamp*uIndoor*.35,r,smoothstep(.05,.3,open));float rf=clamp(fr*1.0+.16*tint*(1.-uNight*.75),0.,1.);vec3 body=alb*(amb*.5+uSunCol*nl*sh*.12)*tint;al=clamp(al+rf*.85-.10*uNight*tint,0.,.97);c=(body*(1.-rf)*.8+r*rf*1.15+uSunCol*Fs*min(D*G,60.)*nl*sh)/max(al,.05)*mix(1.,al,.0);c=min(c,vec3(60.));}
 #endif
 if(glow>.01)c=mix(c,vec3(1.,.42,.06)*(.35+.65*max(vis,.3))*1.5,glow*.75);
 if(sel>.5){float p=.5+.5*sin(uTime*4.);c=mix(c,vec3(1.,.40,.08)*1.6,.45+.2*p);al=max(al,.9);}
 #ifdef GHOST
 float e=pow(1.-nv,1.6);o=vec4(mix(vec3(.25,.55,.85),vec3(.75,.92,1.),e)*(.35+uNight*.4+.6*(1.-uNight)),.05+.22*e);return;
 #endif
 c=fogIt(c,vP);
 #ifdef GLASS
 o=vec4(c*al,al);
 #else
 o=vec4(c,k==21||sel>.5?0.:1.);
 #endif
}
#endif`,Bn={v:!0,l:!1},nr=[],gl=[],vu=!1,ja=(i,t,e=Bn.v,n=Bn.l)=>{let s={};for(let r of i||[])s[r]=1;return e&&(s.HQ=1),n&&(s.LITE=1),t&&(s.CUT=1),s};function ci(i,t={}){let e=new je({glslVersion:Ye,uniforms:it,vertexShader:Mx,fragmentShader:Sx,defines:ja(i,0),...t});return e.userData.b=i,gl.push(e),e}function $a(i,t=!1){if(!(Bn.v===i&&Bn.l===t)){Bn.v=i,Bn.l=t;for(let e of gl)e.defines=ja(e.userData.b,vu),e.needsUpdate=!0;for(let e of nr)e.defines=ja(e.userData.b,0),e.needsUpdate=!0}}var mu=new Map,gu=new Map,np=i=>{let t=gu.get(i);return t===void 0&&gu.set(i,t=gu.size),t},rp=new Ce;rp.setAttribute("position",new Ut(new Float32Array(9),3));function ir(i,t,{v:e=Bn.v,l:n=Bn.l,cut:s=!0}={}){let r=new wi,a=[],o=[],c=(l,h)=>{let f=ja(l.userData.b,h,e,n),u=np(l.vertexShader)+"|"+np(l.fragmentShader)+"|"+Object.keys(f);if(mu.has(u)){o.push(mu.get(u));return}if(a.includes(u))return;a.push(u);let d=new Se(rp,new je({glslVersion:Ye,uniforms:l.uniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,defines:f}));r.add(d)};for(let l of gl)c(l,0),s&&c(l,1);for(let l of nr)c(l,0);if(a.length){let l=i.compileAsync(r,t);for(let h of a)mu.set(h,l);o.push(l)}return Promise.all(o)}function bu(i){let t=i!==vu;vu=i;for(let e of gl){t&&(e.defines=ja(e.userData.b,i),e.needsUpdate=!0);let n=e.defines;!n.GLASS&&!n.GHOST&&!n.SHADOW&&!n.PICK&&(e.side=i||e.userData.ds?Be:ei)}}var ip={transparent:!0,depthWrite:!1,blending:si,blendSrc:Ri,blendDst:Ln},sp={transparent:!0,depthWrite:!1,blending:$s};function ap(){let i={main:ci([]),glass:ci(["GLASS"],ip),ghost:ci(["GHOST"],sp),shadow:ci(["SHADOW"],{side:Be}),pick:ci(["PICK"],{side:Be})},t={main:ci(["INST"]),leaf:ci(["INST"],{side:Be}),ghost:ci(["INST","GHOST"],sp),shadow:ci(["INST","SHADOW"],{side:Be}),pick:ci(["INST","PICK"],{side:Be}),glass:ci(["INST","GLASS"],ip)};return t.leaf.userData.ds=!0,{S:i,I:t}}var xu=i=>(i/=255,i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)),vl=[];for(let i=0;i<34;i++){if(i<1){vl.push(null);continue}if(i<7){let e=i-1>>1,n=i-1&1,s=[[-.1,.1],[-.1,.1],[-.1,.1]];s[e]=n?[-1,-.995]:[.995,1],vl.push(s);continue}let t=i-7;vl.push([t/9|0,(t/3|0)%3,t%3].map(e=>e===2?[.38,1]:e===0?[-1,-.38]:[-.38,.38]))}function wx(i,t,e,n,s,r){let a=(e-t)/3,o=new Uint8Array(a),c=new Uint32Array(35);for(let d=0;d<a;d++){let p=i[t+d*3],x=i[t+d*3+1],m=i[t+d*3+2],g=n[p*4],v=n[p*4+1],b=n[p*4+2],_=n[x*4]-g,E=n[x*4+1]-v,w=n[x*4+2]-b,R=n[m*4]-g,y=n[m*4+1]-v,T=n[m*4+2]-b,D=E*T-w*y,C=w*R-_*T,L=_*y-E*R,F=Math.hypot(D,C,L),V;if(!F)V=34;else if((s[p]&131071)>=r)V=0;else{let B=D/F,O=C/F,G=L/F;V=B>.995?1:B<-.995?2:O>.995?3:O<-.995?4:G>.995?5:G<-.995?6:7+(B>.38?2:B<-.38?0:1)*9+(O>.38?2:O<-.38?0:1)*3+(G>.38?2:G<-.38?0:1)}o[d]=V,c[V]++}let l=new Uint32Array(35);for(let d=1;d<35;d++)l[d]=l[d-1]+c[d-1];let h=i.slice(t,e),f=[];for(let d=0;d<34;d++)c[d]&&f.push([d,t+l[d]*3,c[d]*3]);let u=l.slice();for(let d=0;d<a;d++){let p=t+u[o[d]]++*3;i[p]=h[d*3],i[p+1]=h[d*3+1],i[p+2]=h[d*3+2]}return f}function Tx(i,t,e,n,s){let r=i.length/3,a=new Map,o=new Uint32Array(r);for(let v=0;v<r;v++){let b=Math.round(i[v*3]*500)+","+Math.round(i[v*3+1]*500)+","+Math.round(i[v*3+2]*500);a.has(b)||a.set(b,v),o[v]=a.get(b)}let c=Uint32Array.from({length:r},(v,b)=>b),l=v=>{for(;c[v]!==v;)v=c[v]=c[c[v]];return v};for(let v=0;v<n.length;v+=3){let b=l(o[n[v]]);c[l(o[n[v+1]])]=b,c[l(o[n[v+2]])]=b}let h=new Map;for(let v=0;v<n.length;v+=3){let b=l(o[n[v]]),_=h.get(b);_||h.set(b,_={t:[],c:[0,0,0],a:0});let[E,w,R]=[n[v]*3,n[v+1]*3,n[v+2]*3],y=[i[w]-i[E],i[w+1]-i[E+1],i[w+2]-i[E+2]],T=[i[R]-i[E],i[R+1]-i[E+1],i[R+2]-i[E+2]],D=Math.hypot(y[1]*T[2]-y[2]*T[1],y[2]*T[0]-y[0]*T[2],y[0]*T[1]-y[1]*T[0]);_.a+=D;for(let C=0;C<3;C++)_.c[C]+=D*(i[E+C]+i[w+C]+i[R+C])/3;_.t.push(n[v],n[v+1],n[v+2])}let f=[...h.values()].filter(v=>v.a>0).sort((v,b)=>b.a-v.a);if(f.length<40)return null;let u=f[f.length>>1]?.a||0,d=[],p=[],x=[],m=[],g=Math.min(1.9,1/Math.sqrt(s));return f.forEach((v,b)=>{let _=v.a>u*10;if(!_&&b*.61803%1>s)return;let E=_?1:g,w=v.c.map(y=>y/v.a),R=new Map;for(let y of v.t){if(!R.has(y)){R.set(y,d.length/3);for(let T=0;T<3;T++)d.push(w[T]+(i[y*3+T]-w[T])*E);p.push(t[y*4],t[y*4+1],t[y*4+2],0),x.push(e[y])}m.push(R.get(y))}}),{p:new Float32Array(d),n:new Int8Array(p),q:new Uint32Array(x),i:new Uint32Array(m)}}var bl=class{constructor(){this.root=new Sn,this.ch=[],this.loaded=new Set,this.pending=new Map,this.dirtyShadow=!0,this.insOn=!0,this.boltsOn=!1,this.lod=1}async init(t){this.M=t,it.uQ0.value.fromArray(t.q0),it.uQS.value=t.qs,this.mats=ap(),this.elP=bn("elems.bin").then(r=>this.el=r);let e=t.mats.length,n=new Float32Array(e*2*4);t.mats.forEach((r,a)=>{n.set([xu(r.c[0]),xu(r.c[1]),xu(r.c[2]),r.r],a*4),n.set([r.m,r.a,r.k,0],(e+a)*4)});let s=new Ki(n,e,2,fn,Ke);s.needsUpdate=!0,it.tMat.value=s,this.L=t.levels.length,this.lv=t.levels}async tables(){let[t,e,n]=await Promise.all([this.elP,bn("leaves.bin"),bn("ao.bin")]),s=this.M,r=1024,a=Math.ceil(s.ne/r),o=new Uint32Array(r*a*2);this.el=t;for(let p=0;p<s.ne;p++)o[p*2]=t[p*8]|t[p*8+1]<<8|(t[p*8+2]|t[p*8+3]<<8)<<16,o[p*2+1]=p>=s.nr?1|p-s.nr<<8:0;let c=new Ki(o,r,a,Hr,un);c.internalFormat="RG32UI",c.needsUpdate=!0,it.tEl.value=c;let l=new Float32Array(e.buffer),h=s.nl;this.leaf=l;let f=new Float32Array(2*h*4);for(let p=0;p<h;p++)f.set([l[p*8],l[p*8+1],l[p*8+2],l[p*8+3]],p*8),f.set([l[p*8+4],l[p*8+5],l[p*8+6],l[p*8+7]],p*8+4);let u=new Ki(f,2,h,fn,Ke);u.needsUpdate=!0,it.tLf.value=u,this.open=new Float32Array(64*Math.ceil(h/64)),this.openT=new Ki(this.open,64,Math.ceil(h/64),Na,Ke),this.openT.needsUpdate=!0,it.tOp.value=this.openT,this.openNow=new Map,this.leafC=new Float32Array(h*3);for(let p=0;p<h;p++){let x=l[p*8+3]*.5;this.leafC.set([l[p*8]+l[p*8+4]*x,l[p*8+1],l[p*8+2]+l[p*8+5]*x],p*3)}let d=new Nr(n,203,130,124);d.format=fn,d.type=vn,d.minFilter=d.magFilter=Ue,d.wrapS=d.wrapT=d.wrapR=qn,d.unpackAlignment=1,d.needsUpdate=!0,it.tAO.value=d,this.ao=n}geom(t,e){let n=new Ce,s=t.nv,r=new Uint16Array(t.v.buffer),a=new Uint16Array(s*4),o=new Int8Array(s*4),c=new Uint32Array(s),l=new Uint32Array(t.v.buffer);for(let D=0;D<s;D++)a[D*4]=r[D*8],a[D*4+1]=r[D*8+1],a[D*4+2]=r[D*8+2],a[D*4+3]=r[D*8+3],c[D]=l[D*4+3];let h=new Int8Array(t.v.buffer);for(let D=0;D<s;D++)o[D*4]=h[D*16+8],o[D*4+1]=h[D*16+9],o[D*4+2]=h[D*16+10];let f=this.el,u=null;for(let D=0;D<s;D++)o[D*4+1]>90&&f[(c[D]&131071)*8+1]===4&&((u??=new Uint8Array(s))[D]=1,o[D*4+1]=-o[D*4+1],o[D*4]=-o[D*4],o[D*4+2]=-o[D*4+2]);if(u){for(let D=0;D<t.i.length;D+=3)if(u[t.i[D]]){let C=t.i[D+1];t.i[D+1]=t.i[D+2],t.i[D+2]=C}}let d=this.M.nr,p=wx(t.i,0,e.no,a,c,d),x=e.ni>e.no?[[0,e.no,e.ni-e.no]]:null,m=new Ut(a,4),g=new Ut(o,4,!0),v=new Ut(c,1);v.gpuType=ri;let b=function(){this.array=null};for(let D of[m,g,v])D.onUpload(b);let _=new Ut(t.i,1);_.onUpload(b);let E=new U(...e.lo),w=new U(...e.hi),R=(D,C)=>{let L=new Ce;return L.setAttribute("position",m),L.setAttribute("aN",g),L.setAttribute("aE",v),L.setIndex(_),L.setDrawRange(D,C),L.boundingBox=new Ti(E,w),L.boundingSphere=L.boundingBox.getBoundingSphere(new Ai),L},y=R(0,e.no),T=x?R(e.no,e.ni-e.no):null;return y.userData.R=p,T&&(T.userData.R=x),[y,T]}async chunk(t,e){let n=e+t;if(this.loaded.has(n))return;if(this.pending.has(n))return this.pending.get(n);let s=this.M.man[t][e];if(!s){this.loaded.add(n);return}let r=(async()=>{let[a]=await Promise.all([Yr(s.f+".bin",16),this.elP]),[o,c]=this.geom(a,s),l=this.mats.S,h=(f,u)=>{let d=new Se(f,l[u]);d.matrixAutoUpdate=!1;let p=f.drawRange,x=f.userData.R;d.userData={kind:u,l:t,k:e,R:x,full:[new Int32Array([p.start*4]),new Int32Array([p.count])],cs:new Int32Array(x.length+1),cc:new Int32Array(x.length+1)},d.isBatchedMesh=!0,d._multiDrawInstances=null,d._multiDrawStarts=d.userData.full[0],d._multiDrawCounts=d.userData.full[1],d._multiDrawCount=1,d.renderOrder=u==="glass"?5:0,this.root.add(d),this.ch.push(d)};h(o,"main"),c&&h(c,"glass"),this.loaded.add(n),this.pending.delete(n),this.dirtyShadow=!0,this.insDirty=!0})();return this.pending.set(n,r),r}cull(t,e){for(let n of this.ch){let s=n.userData,r=n.geometry.boundingBox;if(s.kind!=="glass"&&(n.renderOrder=.001*Math.abs((r.min.y+r.max.y)*.5-t.y)),!e){n._multiDrawStarts=s.full[0],n._multiDrawCounts=s.full[1],n._multiDrawCount=1,s.cn=-1;continue}let a=n.geometry.boundingBox,o=[[t.x-a.max.x,t.x-a.min.x],[t.y-a.max.y,t.y-a.min.y],[t.z-a.max.z,t.z-a.min.z]],c=0,l=-1;for(let[h,f,u]of s.R){let d=vl[h];if(d){let p=0;for(let x=0;x<3;x++){let[m,g]=d[x],[v,b]=o[x];p+=Math.max(m*v,m*b,g*v,g*b)}if(p<=0)continue}f===l?s.cc[c-1]+=u:(s.cs[c]=f*4,s.cc[c]=u,c++),l=f+u}s.cn=c,n._multiDrawStarts=s.cs,n._multiDrawCounts=s.cc,n._multiDrawCount=c}}async library(){let[t,e,n,s]=await Promise.all([Yr("lib0.bin",20),Yr("lib1.bin",20),bn("inst_m.bin"),bn("inst_i.bin")]),r=this.M;this.im=new Float32Array(n.buffer),this.ii=new Uint32Array(s.buffer),this.sym=[];let a=[t,e].map(l=>{let h=new Float32Array(l.v.buffer),f=new Uint16Array(l.v.buffer),u=new Float32Array(l.nv*3),d=new Int8Array(l.nv*4),p=new Uint32Array(l.nv),x=new Int8Array(l.v.buffer);for(let m=0;m<l.nv;m++)u[m*3]=h[m*5],u[m*3+1]=h[m*5+1],u[m*3+2]=h[m*5+2],d[m*4]=x[m*20+12],d[m*4+1]=x[m*20+13],d[m*4+2]=x[m*20+14],p[m]=f[m*10+8];return{p:u,n:d,q:p,i:l.i}}),o=new Uint32Array(r.lib.length),c=new Uint32Array(r.lib.length);for(let l=0;l<r.ni;l++)o[this.ii[l*2+1]>>>8]++;for(let l=1;l<c.length;l++)c[l]=c[l-1]+o[l-1];r.lib.forEach((l,h)=>{let f=l.cat==="Planting",u=l.lod.map((m,g)=>{let v=a[g];return{p:v.p.slice(m[0]*3,(m[0]+m[1])*3),n:v.n.slice(m[0]*4,(m[0]+m[1])*4),q:v.q.slice(m[0],m[0]+m[1]),i:v.i.slice(m[2]*3,(m[2]+m[3])*3)}});if(f&&u[1].i.length>240&&!/CauVua/.test(l.fam)){let m=Tx(u[1].p,u[1].n,u[1].q,u[1].i,.2);m&&u.push(m)}let d=u.map((m,g)=>{let v=new ii,b=m.p;v.setAttribute("position",new Ut(b,3)),v.setAttribute("aN",new Ut(m.n,4,!0));let _=new Ut(m.q,1);_.gpuType=ri,v.setAttribute("aM",_),v.setIndex(new Ut(m.i,1));let E=[0,1,2].map(()=>{let y=new bs(new Float32Array(o[h]*4),4);return y.setUsage(Ji),y}),w=new bs(new Uint32Array(o[h]),1);w.gpuType=ri,w.setUsage(Ji),E.forEach((y,T)=>v.setAttribute("i"+T,y)),v.setAttribute("iE",w),v.instanceCount=0;let R=new Se(v,f?this.mats.I.leaf:this.mats.I.main);return R.frustumCulled=!1,R.matrixAutoUpdate=!1,R.visible=!1,R.userData={kind:"main",inst:!0,leafy:f,j:g},this.root.add(R),{o:R,g:v,ib:E,ie:w,p:b}}),p=0,x=d[0].p;for(let m=0;m<x.length;m+=3)p=Math.max(p,Math.hypot(x[m],x[m+1],x[m+2]));this.sym.push({l,lods:d,n:o[h],o:c[h],R:p,bolt:l.cat==="Structural Connections",plant:l.cat==="Planting",palm:/CauVua/.test(l.fam)})}),this.insDirty=!0}refresh(t,e){if(!this.sym||!e&&!this.insDirty&&this.lp&&this.lp.distanceToSquared(t)<2.2)return;this.insDirty=!1,(this.lp??=new U).copy(t);let{im:n,ii:s}=this,r=this.lod,a=0;for(let o of this.sym){let c=0,l=0,h=0,f=o.lods[0],u=o.lods[1],d=o.lods[2],p=d&&r<1.1?(100*r)**2:1e12,x=o.plant?Math.max(420*r,380):(o.bolt?this.boltsOn?150:16:26+o.R*75)*r,m=(o.palm?1e4:o.plant?9+o.R*7:o.bolt?9:3.5+o.R*6)*r,g=x*x,v=m*m;if(this.insOn)for(let b=o.o;b<o.o+o.n;b++){let _=s[b*2+1],E=_>>>1&127;if(!(_&1)&&!this.loaded.has("R"+E))continue;let w=n[b*12+9]-t.x,R=n[b*12+10]-t.y,y=n[b*12+11]-t.z,T=w*w+R*R+y*y;if(T>g)continue;let D=T<v?f:T<p?u:d,C=T<v?c++:T<p?l++:h++,L=b*12;for(let F=0;F<3;F++){let V=D.ib[F].array;V[C*4]=n[L+F],V[C*4+1]=n[L+3+F],V[C*4+2]=n[L+6+F],V[C*4+3]=n[L+9+F]}D.ie.array[C]=s[b*2]}for(let[b,_]of d?[[f,c],[u,l],[d,h]]:[[f,c],[u,l]])if(b.g.instanceCount=_,b.o.visible=_>0,a+=_*b.g.index.count/3,_){for(let E of b.ib)E.clearUpdateRanges(),E.addUpdateRange(0,_*4),E.needsUpdate=!0;b.ie.clearUpdateRanges(),b.ie.addUpdateRange(0,_),b.ie.needsUpdate=!0}}this.insTri=a}doors(t,e,n){let s=this.leafC,r=this.open,a=!1,o=new Set;if(n)for(let c=0;c<s.length/3;c++){let l=t.y-s[c*3+1];if(l<-1||l>3)continue;let h=t.x-s[c*3],f=t.z-s[c*3+2];if(h*h+f*f<5.3&&(o.add(c),!this.openNow.has(c))){let d=this.leaf,p=d[c*8+4],x=d[c*8+5],m=h*-x+f*p>0?1:-1;this.openNow.set(c,m)}}for(let[c,l]of this.openNow){let h=o.has(c)?l:0,f=r[c]+(h-r[c])*Math.min(1,e*4.2);Math.abs(f-r[c])>.0015&&(this.dv=(this.dv||0)+1),r[c]=Math.abs(f)<.003&&!h?0:f,a=!0,!h&&r[c]===0&&this.openNow.delete(c)}a&&(this.openT.needsUpdate=!0)}swap(t){let{S:e,I:n}=this.mats;for(let s of this.root.children){let r=s.userData,a=r.inst?n:e;if(r.full){let o=t!=="main"||!(r.cn>=0);s._multiDrawStarts=o?r.full[0]:r.cs,s._multiDrawCounts=o?r.full[1]:r.cc,s._multiDrawCount=o?1:r.cn}t==="main"?(s.material=r.kind==="glass"?a.glass:r.leafy?a.leaf:a.main,r.v0!==void 0&&(s.visible=r.v0,r.v0=void 0)):(t==="shadow"&&r.kind==="glass"&&(r.v0=s.visible,s.visible=!1),s.material=a[t])}}};var rr=Math.PI/180,Ax=10.7823,Ex=106.6975;function yu(i,t){let e=Math.floor((Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())-Date.UTC(i.getFullYear(),0,0))/864e5),n=2*Math.PI/365*(e-1+(t-12)/24),s=229.18*(75e-6+.001868*Math.cos(n)-.032077*Math.sin(n)-.014615*Math.cos(2*n)-.040849*Math.sin(2*n)),r=.006918-.399912*Math.cos(n)+.070257*Math.sin(n)-.006758*Math.cos(2*n)+907e-6*Math.sin(2*n)-.002697*Math.cos(3*n)+.00148*Math.sin(3*n),o=((t*60+s+4*Ex-60*7)/4-180)*rr,c=Ax*rr,l=Math.asin(Math.sin(c)*Math.sin(r)+Math.cos(c)*Math.cos(r)*Math.cos(o)),h=Math.atan2(-Math.sin(o),Math.tan(r)*Math.cos(c)-Math.sin(c)*Math.cos(o));return[l,(h+2*Math.PI)%(2*Math.PI)]}var op=(i,t,e,n=new U)=>{let s=Math.cos(i),r=Math.cos(t)*s,a=Math.sin(t)*s;return n.set(e[0]*r-e[1]*a,Math.sin(i),e[1]*r+e[0]*a)},xl=[[-18,[.006,.011,.026],[.03,.036,.062],[0,0,0],[.1,.13,.2],[.02,.018,.02],1.95,1,1],[-9,[.012,.024,.06],[.085,.075,.11],[.1,.04,.03],[.1,.12,.18],[.028,.026,.03],1.4,.95,1],[-4,[.04,.08,.18],[.46,.26,.22],[.7,.22,.08],[.16,.1,.1],[.07,.06,.065],1.12,.72,.85],[0,[.1,.18,.36],[.95,.56,.36],[1.6,.55,.16],[1.7,.62,.22],[.17,.14,.12],.92,.3,.62],[5,[.15,.29,.62],[1.12,.76,.5],[1.9,.85,.32],[4.6,2.25,.95],[.27,.23,.18],.8,.06,.42],[13,[.17,.36,.82],[1,.9,.76],[1.35,.82,.42],[5.6,3.75,2.15],[.35,.31,.25],.7,0,.32],[32,[.17,.38,.86],[.82,.92,1.02],[.75,.65,.5],[5.6,4.85,3.85],[.42,.38,.31],.62,0,.27],[70,[.15,.36,.88],[.74,.88,1.04],[.6,.58,.5],[5.9,5.35,4.6],[.46,.42,.35],.58,0,.25]],Ka=(i,t,e)=>i+(t-i)*e,sr=(i,t,e)=>i.map((n,s)=>Ka(n,t[s],e)),yl=class{constructor(){let t=new je({glslVersion:Ye,uniforms:it,side:an,depthWrite:!1,vertexShader:"precision highp float;uniform mat4 viewMatrix,projectionMatrix;in vec3 position;out vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;in vec3 d;layout(location=0) out vec4 o;uniform vec3 uCam;${As}${Es}
    void main(){vec3 r=normalize(d);vec3 c=skyBase(r);float up=smoothstep(-.01,.12,r.y);
     float sd=dot(r,uSunDir);c+=uSunCol*smoothstep(.99990,.99996,sd)*14.*step(-.02,uSunDir.y)*(1.-uOver);
     // m\xE2y t\xEDch v\xE0 m\xE2y ti
     if(r.y>.01){vec2 q=r.xz/(r.y+.13);float t=uTime*.004;float n=fbm(q*1.05+t)*.62+fbm(q*2.9-t*1.6+4.)*.38;float cv=mix(.56,.30,uOver);float k=smoothstep(cv,cv+.24,n)*up;
       #ifdef LITE
       float dn=smoothstep(cv,cv+.5,n-.02);
       #else
       float dn=k<.001?0.:smoothstep(cv,cv+.5,fbm(q*1.05+t+uSunDir.xz*.10)*.62+fbm(q*2.9-t*1.6+4.+uSunDir.xz*.10)*.38);
       #endif

       vec3 lit=mix(uHor*1.05,uSunCol*.24+uHor*.55,1.-dn)+uGlow*pow(max(sd,0.),8.)*.9;lit=mix(lit,uHor*.55+uZen*.25,uOver*.75);c=mix(c,lit,k*mix(.80,.96,uOver)*smoothstep(.0,.2,r.y+.03));
       if(uNight>.05){float vis=(1.-k)*uNight*(1.-uOver)*smoothstep(.02,.3,r.y);vec3 g=r*130.;vec3 id=floor(g);vec3 f=fract(g)-.5;float s=fract(sin(dot(id,vec3(12.9,78.2,37.7)))*43758.5);float tw=.6+.4*sin(uTime*2.+s*90.);c+=vis*smoothstep(.985,1.,s)*smoothstep(.34,.0,length(f))*tw*vec3(.8,.9,1.)*.9;
        float md=dot(r,uMoonDir);float disc=smoothstep(.99985,.99990,md);c+=vis*(disc*vec3(2.6,2.7,2.9)*(.75+.25*vn(r.xy*260.))+pow(max(md,0.),900.)*.25+pow(max(md,0.),60.)*.03);}}
     o=vec4(c,.9);}`});this.mesh=new Se(new Ra(1,48,32),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,t.defines=Bn.l?{LITE:1}:{},nr.push(t),this.north=[.7353,-.6778],this.exp=1,this.rain=0}set(t,e){let[n,s]=yu(t,e),r=n/rr;this.al=r,this.az=s/rr;let a=0;for(;a<xl.length-2&&r>xl[a+1][0];)a++;let o=xl[a],c=xl[a+1],l=Math.min(1,Math.max(0,(r-o[0])/(c[0]-o[0]))),h=this.rain,f=w=>w[0]*.3+w[1]*.5+w[2]*.2,u=sr(o[1],c[1],l),d=sr(o[2],c[2],l),p=sr(o[3],c[3],l),x=sr(o[4],c[4],l),m=sr(o[5],c[5],l),g=f(u)*.9+f(d)*.35,v=f(d)*.62;u=sr(u,[g*.62,g*.66,g*.72],h),d=sr(d,[v*.95,v,v*1.06],h),p=p.map(w=>w*(1-h*.93)),x=x.map(w=>w*(1-h*.94)),m=m.map(w=>w*(1-h*.35)),it.uZen.value.setRGB(...u),it.uHor.value.setRGB(...d),it.uGlow.value.setRGB(...p),it.uGnd.value.setRGB(...m),it.uSunCol.value.setRGB(...x),it.uNight.value=Ka(o[7],c[7],l),it.uIndoor.value=Ka(o[8],c[8],l),it.uOver.value=h,this.exp=Ka(o[6],c[6],l)*(1+h*.25);let b=r<-3;op(n,s,this.north,this.sd??=new U);let _=(e+24-18.6)%24,E=Math.sin(Math.min(1,_/11.4)*Math.PI)*62*rr;if(op(Math.max(E,.1),(95+_*14)*rr,this.north,it.uMoonDir.value),b){it.uSunDir.value.copy(it.uMoonDir.value);let w=Math.min(1,(-3-r)/6);it.uSunCol.value.setRGB(.034*w,.046*w,.072*w).multiplyScalar(1-h*.9)}else it.uSunDir.value.copy(this.sd),r<1.2&&(it.uSunDir.value.y=Math.max(this.sd.y,Math.sin(1.2*rr)),it.uSunDir.value.normalize(),it.uSunCol.value.multiplyScalar(Math.max(0,Math.min(1,(r+3)/4.2))));return it.uFogD.value=Ka(42e-5,.0022,h)*(r<8?1.5:1),it.uFogH.value=.012,r}};var Cx="precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",cp=new Ce;cp.setAttribute("position",new Ut(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var lp=[],Cs=(i,t,e={})=>{let n=new je({glslVersion:Ye,vertexShader:Cx,fragmentShader:`precision highp float;precision highp sampler2D;in vec2 v;layout(location=0) out vec4 o;
`+i,uniforms:t,defines:e,depthTest:!1,depthWrite:!1});return lp.push(n),n},Jt=i=>({value:i}),_l=class{constructor(t){let e=this.r=new fl({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.autoClear=!1,e.outputColorSpace=Xi,e.toneMapping=Un,e.info.autoReset=!1;let n=e.getContext(),s=n.getExtension("WEBGL_debug_renderer_info");this.gpu=s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):"",this.q={px:42e5,out:42e5,fo:0,lite:0,ao:1,sh:4096,shp:.15},this.scale=1,this.fn=0,this.reset=1,this.still=0,this.shN=0,this.vp=new ce,this.vp0=new ce,this.m4=new ce,this.fsq=new Se(cp,null),this.fsq.frustumCulled=!1,this.fs=new wi,this.fs.add(this.fsq),this.fc=new js,this.pickRT=new He(1,1,{type:Ke,minFilter:Ne,magFilter:Ne}),this.pb=new Float32Array(4),this.shCam=[new Ei,new Ei],this.mAO=Cs(`uniform sampler2D tD;uniform mat4 uP,uPi;uniform vec2 uR;uniform float uT;
      vec3 vp(vec2 u){float d=texture(tD,u).r;vec4 q=uPi*vec4(vec3(u,d)*2.-1.,1.);return q.xyz/q.w;}
      void main(){float d0=texture(tD,v).r;if(d0>=.99999){o=vec4(1.);return;}vec3 p=vp(v);vec2 e=1./uR;vec3 a=vp(v+vec2(e.x,0.)),b=vp(v-vec2(e.x,0.)),c=vp(v+vec2(0.,e.y)),d=vp(v-vec2(0.,e.y));vec3 dx=abs(a.z-p.z)<abs(p.z-b.z)?a-p:p-b,dy=abs(c.z-p.z)<abs(p.z-d.z)?c-p:p-d;vec3 n=normalize(cross(dx,dy));
       float rad=clamp(-p.z*.06,.35,2.6);float px=rad*uP[1][1]*.5/-p.z;px=min(px,.12);float an=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uT,vec2(.06711056,.00583715))))*6.2832;float s=0.;
       for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N);float t=an+float(i)*2.39996;vec2 u=v+vec2(cos(t)*uR.y/uR.x,sin(t))*px*sqrt(f);vec3 q=vp(u)-p;float l2=dot(q,q);float k=max(dot(q,n)-.02*-p.z*.05-.02,0.)/(l2+.02);s+=k*max(1.-l2/(rad*rad),0.);}
       float ao=clamp(1.-s*2.1*rad/float(N),0.,1.);o=vec4(ao,-p.z,0.,1.);}`,{tD:Jt(null),uP:Jt(new ce),uPi:Jt(new ce),uR:Jt(new Wt),uT:Jt(0)},{N:10}),this.mBl=Cs("uniform sampler2D t;uniform vec2 d;void main(){vec2 c=texture(t,v).rg;float s=c.r*.24,w=.24;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=texture(t,v+d*float(i)).rg;float k=exp(-float(i*i)*.12)*.2*step(abs(q.g-c.g),.05*c.g+.05);s+=q.r*k;w+=k;}o=vec4(s/w,c.g,0.,1.);}",{t:Jt(null),d:Jt(new Wt)}),this.mDn=Cs("uniform sampler2D t;uniform vec2 e;uniform float k;void main(){vec3 a=texture(t,v+e*vec2(-.5,-.5)).rgb+texture(t,v+e*vec2(.5,-.5)).rgb+texture(t,v+e*vec2(-.5,.5)).rgb+texture(t,v+e*vec2(.5,.5)).rgb;a+=texture(t,v+e*vec2(-1.5,0.)).rgb+texture(t,v+e*vec2(1.5,0.)).rgb+texture(t,v+e*vec2(0.,-1.5)).rgb+texture(t,v+e*vec2(0.,1.5)).rgb;a*=.125;if(k>0.){a=min(a*k,vec3(24.));float l=max(a.r,max(a.g,a.b));a*=max(l-1.05,0.)/max(l,1e-4);}o=vec4(a,1.);}",{t:Jt(null),e:Jt(new Wt),k:Jt(0)}),this.mUp=Cs("uniform sampler2D t,b;uniform vec2 e;uniform float m;void main(){vec3 a=texture(t,v).rgb*.25;a+=(texture(t,v+vec2(e.x,0.)).rgb+texture(t,v-vec2(e.x,0.)).rgb+texture(t,v+vec2(0.,e.y)).rgb+texture(t,v-vec2(0.,e.y)).rgb)*.125;a+=(texture(t,v+e).rgb+texture(t,v-e).rgb+texture(t,v+vec2(e.x,-e.y)).rgb+texture(t,v+vec2(-e.x,e.y)).rgb)*.0625;o=vec4(texture(b,v).rgb+a*m,1.);}",{t:Jt(null),b:Jt(null),e:Jt(new Wt),m:Jt(.8)}),this.mOut=Cs(`uniform sampler2D t,b,a;uniform float ex,bl,on,vg,fade,sat,shp;uniform vec2 px;
      vec3 aces(vec3 x){const mat3 m=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),n=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=m*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(n*x,0.,1.);}
      vec3 g(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}
      vec3 S(vec2 u){vec3 c=texture(t,u).rgb;if(on>.5){float k=texture(a,u).r;float l=dot(c,vec3(.33))*ex;c*=mix(k,1.,clamp(l*.55,0.,.6));}c+=texture(b,u).rgb*bl/max(ex,.01);return g(aces(c*ex*1.18));}
      // l\xE0m n\xE9t th\xEDch \u1EE9ng (ki\u1EC3u CAS): t\u0103ng t\u01B0\u01A1ng ph\u1EA3n c\u1EA1nh, kh\xF4ng t\u1EA1o qu\u1EA7ng \u1EDF v\xF9ng \u0111\xE3 g\u1EAFt
      vec3 E(vec2 u){vec3 c=texture(t,u).rgb*ex;return c/(1.+max(c.r,max(c.g,c.b)));}
      void main(){vec3 c;
       if(shp>.001){vec3 m=E(v),n=E(v+vec2(0.,px.y)),s=E(v-vec2(0.,px.y)),e=E(v+vec2(px.x,0.)),w=E(v-vec2(px.x,0.));vec3 lo=min(m,min(min(n,s),min(e,w))),hi=max(m,max(max(n,s),max(e,w)));float a=dot(sqrt(clamp(min(lo,1.-hi)/max(hi,vec3(1e-3)),0.,1.)),vec3(.3,.6,.1))*-shp;vec3 r=clamp((m+(n+s+e+w)*a)/(1.+4.*a),lo*.75,min(hi*1.15,vec3(.985)));r/=max(1.-max(r.r,max(r.g,r.b)),.015);c=r/max(ex,1e-4);c+=texture(b,v).rgb*bl/max(ex,.01);c=g(aces(c*ex*1.18));}
       else c=S(v);
       float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,sat);vec2 q=v-.5;c*=1.-vg*dot(q,q)*1.1;c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;o=vec4(c*fade,1.);}`,{t:Jt(null),b:Jt(null),a:Jt(null),ex:Jt(1),bl:Jt(.05),on:Jt(1),vg:Jt(.35),fade:Jt(1),sat:Jt(1.06),shp:Jt(0),px:Jt(new Wt)});let r=`uniform sampler2D tC,tD,tA,tH;uniform vec2 uI,uO,uJ;uniform mat4 uM;uniform float uS,uRs,ex,on;uniform float uK,uW;
      vec3 yc(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),(c.r-c.b)*.5,dot(c,vec3(-.25,.5,-.25)));}
      vec3 rg(vec3 y){float t=y.x-y.z;return max(vec3(t+y.y,y.x+y.z,t-y.y),0.);}
      vec3 en(vec3 c){return c/(1.+max(c.r,max(c.g,c.b))*ex);}
      vec3 de(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b))*ex,.004);}
      vec4 cr(vec2 u){vec2 q=u*uO-.5,f=fract(q),b=floor(q)+.5;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);vec2 w=w1+w2,o1=(b+w2/w)/uO,o0=(b-1.)/uO,o3=(b+2.)/uO;
        vec4 r=texture(tH,o1)*w.x*w.y;float s=w.x*w.y;float k=w.x*w0.y;r+=texture(tH,vec2(o1.x,o0.y))*k;s+=k;k=w0.x*w.y;r+=texture(tH,vec2(o0.x,o1.y))*k;s+=k;k=w3.x*w.y;r+=texture(tH,vec2(o3.x,o1.y))*k;s+=k;k=w.x*w3.y;r+=texture(tH,vec2(o1.x,o3.y))*k;s+=k;r/=s;r.a=texture(tH,u).a;return max(r,0.);}
      void main(){vec2 p=v*uI+uJ;ivec2 b=ivec2(p),mx=ivec2(uI)-1;float dm=1.,dy=1.,wm=0.,sa=0.,sb=0.;vec3 A=vec3(0.),B=A,m1=A,m2=A;
       #ifdef LITE
       const ivec2 K[5]=ivec2[5](ivec2(0),ivec2(1,0),ivec2(-1,0),ivec2(0,1),ivec2(0,-1));const float cn=5.;for(int i=0;i<5;i++){ivec2 q=clamp(b+K[i],ivec2(0),mx);
       #else
       const float cn=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 q=clamp(b+ivec2(i,j),ivec2(0),mx);
       #endif
       vec4 c=texelFetch(tC,q,0);dm=min(dm,texelFetch(tD,q,0).r);dy=min(dy,c.a);c.rgb=min(c.rgb,vec3(80.));
        if(on>.5){float k=texture(tA,(vec2(q)+.5)/uI).r;c.rgb*=mix(k,1.,clamp(dot(c.rgb,vec3(.33))*ex*.55,0.,.6));}
        vec3 y=yc(en(c.rgb));vec2 e=vec2(q)+.5-p;float r=dot(e,e),w=exp(-uW*r*uK*uK),w2=exp(-1.9*r);A+=y*w;sa+=w;B+=y*w2;sb+=w2;wm=max(wm,w);m1+=y;m2+=y*y;}
       m1/=cn;vec3 sd=sqrt(max(m2/cn-m1*m1,0.));vec3 cu=sa>1e-3?A/sa:B/sb,H=cu;float n=0.;vec2 pv=v;
       if(uS<.5){vec4 h=uM*vec4(vec3(v,dm)*2.-1.,1.);pv=h.xy/h.w*.5+.5;}
       if(uRs<.5&&all(greaterThan(pv,vec2(0.)))&&all(lessThan(pv,vec2(1.)))){vec4 h=uS>.5?texelFetch(tH,ivec2(gl_FragCoord.xy),0):cr(pv);n=h.a*64.;H=yc(en(h.rgb));
        float cp=uS>.5?56.:14.;if(dy<.97)cp=min(cp,mix(1.2,11.,clamp(dy*1.5,0.,1.)));
        if(uS<.5||dy<.97||n<8.){vec3 x=max(sd*(dy<.3?1.:1.3),vec3(.002)),d=H-m1;vec3 a=abs(d/x);float k=max(a.x,max(a.y,a.z));if(k>1.){H=m1+d/k;n=mix(n,min(n,4.),clamp((k-1.)*.4,0.,1.));}}
        n=min(n,cp);}
       if(n<1.5)cu=mix(B/sb,cu,n/1.5);float al=n<.01?1.:wm/(n+wm);o=vec4(de(rg(mix(H,cu,al))),(n<.01?.4:n+wm)/64.);}`,a={tC:Jt(null),tD:Jt(null),tA:Jt(null),tH:Jt(null),uI:Jt(new Wt),uO:Jt(new Wt),uJ:Jt(new Wt),uM:Jt(new ce),uS:Jt(0),uRs:Jt(1),ex:Jt(1),on:Jt(0),uK:Jt(1),uW:Jt(2.3)};this.mTA=Cs(r,a),this.mTAl=Cs(r,a,{LITE:1}),this.mAcc=Cs("uniform sampler2D t;uniform float k;void main(){o=vec4(min(texture(t,v).rgb,vec3(40.))*k,1.);}",{t:Jt(null),k:Jt(1)}),this.mAcc.blending=$s,this.mAcc.transparent=!0,this.mAcc.blending=si,this.mAcc.blendSrc=Ri,this.mAcc.blendDst=Ri}shadowRT(){let t=this.q.sh;for(let e of this.shT||[])e.dispose();this.shT=[t,Math.min(t,2048)].map(e=>{let n=new He(e,e,{minFilter:Ne,magFilter:Ne,depthBuffer:!0});n.texture.generateMipmaps=!1;let s=new ni(e,e,un);return s.compareFunction=Wr,s.minFilter=s.magFilter=Ue,n.depthTexture=s,n}),it.tSh0.value=this.shT[0].depthTexture,it.tSh1.value=this.shT[1].depthTexture,it.uShPx.value.set(1/t,1/Math.min(t,2048)),this.shDirty=!0}setQ(t){let e=this.q.sh,n=this.q.lite;Object.assign(this.q,t),n!==this.q.lite&&(this.OW=0),(!this.shT||e!==this.q.sh)&&this.shadowRT(),this.resize()}resize(t=innerWidth,e=innerHeight){this.w=t,this.h=e;let n=t*e,s=n*(devicePixelRatio||1)**2,r=this.q,a=r.fo?Math.max(s,8294400):Math.min(s,r.out);a=Math.min(a,n*16);let o=Math.sqrt(a/n),c=Math.max(2,Math.round(t*o)),l=Math.max(2,Math.round(e*o)),h=Math.min(2,Math.sqrt(r.px/a))*this.scale;this.r.setPixelRatio(1),(this.OW!==c||this.OH!==l)&&this.r.setSize(c,l,!1),this.targets(Math.max(2,Math.round(c*h)),Math.max(2,Math.round(l*h)),c,l)}mk(t,e,n={}){let s=new He(Math.max(1,t),Math.max(1,e),{type:Tn,depthBuffer:!1,minFilter:Ue,magFilter:Ue,...n});return s.texture.generateMipmaps=!1,s}targets(t,e,n,s){if(this.W!==t||this.H!==e){this.W=t,this.H=e;for(let a of this.ti||[])a.dispose();this.hdr?.depthTexture?.dispose(),this.hdr=this.mk(t,e,{depthBuffer:!0});let r=new ni(t,e,un);r.minFilter=r.magFilter=Ne,this.hdr.depthTexture=r,this.ao=[this.mk(t>>1,e>>1),this.mk(t>>1,e>>1)],this.ti=[this.hdr,...this.ao]}if(this.OW!==n||this.OH!==s){this.OW=n,this.OH=s;for(let c of this.to||[])c.dispose();this.hi=[this.mk(n,s),this.mk(n,s)],this.bm=[];let r=this.q.lite?2:1,a=n>>r,o=s>>r;for(;a>8&&o>8&&this.bm.length<8;)this.bm.push([this.mk(a,o),this.mk(a,o)]),a>>=1,o>>=1;this.to=[...this.hi,...this.bm.flat()],this.reset=1}}jitter(t,e){let n=this.W<this.OW*.8?48:32,s=1+this.fn++%n,r=(f,u)=>{let d=1,p=0;for(;f>0;)d/=u,p+=d*(f%u),f=f/u|0;return p};this.jx=r(s,2)-.5,this.jy=r(s,3)-.5;let a=this.m4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o=this.iv??=new ce;o.copy(a).invert();let c=this.v4??=new Ie,l=0;for(let[f,u,d]of[[-.8,-.8,.99],[.8,.8,.99],[-.8,.8,.9999],[.8,-.8,.9]])c.set(f,u,d,1).applyMatrix4(o).applyMatrix4(this.vp0),l=Math.max(l,Math.abs(c.x/c.w-f)*this.OW,Math.abs(c.y/c.w-u)*this.OH);this.still=l<.12&&e?1:0,l>=.12?(this.mTA.uniforms.uM.value.multiplyMatrices(this.vp0,o),this.vp0.copy(a),this.mv=1):(this.mTA.uniforms.uM.value.identity(),this.mv=0);let h=t.projectionMatrix.elements;this.sv=[h[8],h[9]],h[8]-=2*this.jx/this.W,h[9]-=2*this.jy/this.H,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}unjitter(t){let e=t.projectionMatrix.elements;[e[8],e[9]]=this.sv,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}warm(){let t=new wi;for(let e of lp)t.add(new Se(this.fsq.geometry,e));return this.r.compileAsync(t,this.fc)}quad(t,e){this.fsq.material=t,this.r.setRenderTarget(e),this.r.render(this.fs,this.fc)}shadows(t,e,n){let s=this.r,r=[[74,28,-38,128],[74,10,-38,430]];it.uShOn.value=0;let a=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);e.swap("shadow");for(let o of n)o.shadowOn?.();for(let o=0;o<2;o++){let[c,l,h,f]=r[o],u=this.shCam[o];u.left=u.bottom=-f,u.right=u.top=f,u.near=1,u.far=f*5;let d=new U(c,l,h);u.up.set(0,1,0),it.uSunDir.value.y>.995&&u.up.set(1,0,0),u.position.copy(d).addScaledVector(it.uSunDir.value,f*2.4),u.lookAt(d),u.updateMatrixWorld(),u.updateProjectionMatrix();for(let p of n)p.shadowPass?.(o);s.setRenderTarget(this.shT[o]),s.clear(!0,!0,!1),s.render(e.root,u);for(let p of n)p.root&&s.render(p.root,u);(o?it.uShM1:it.uShM0).value.multiplyMatrices(a,u.projectionMatrix).multiply(u.matrixWorldInverse)}e.swap("main");for(let o of n)o.shadowOff?.();it.uShOn.value=1,this.shDirty=!1,this.shN++}scene(t,e,n=this.hdr){let s=this.r;it.uCam.value.setFromMatrixPosition(e.matrixWorld),s.setRenderTarget(n),s.setClearColor(0,1),s.clear(!0,!0,!1),s.render(t,e)}post(t,e,n={}){let s=n.src||this.hdr.texture,r=this.mOut.uniforms,a=this.q.ao&&!n.noAO;if(a){let d=this.mAO.uniforms;d.tD.value=this.hdr.depthTexture,d.uP.value.copy(t.projectionMatrix),d.uPi.value.copy(t.projectionMatrixInverse),d.uR.value.set(this.ao[0].width,this.ao[0].height),d.uT.value=n.src?0:this.fn%32,this.quad(this.mAO,this.ao[0]);let p=this.mBl.uniforms;p.t.value=this.ao[0].texture,p.d.value.set(1/this.ao[0].width,0),this.quad(this.mBl,this.ao[1]),p.t.value=this.ao[1].texture,p.d.value.set(0,1/this.ao[0].height),this.quad(this.mBl,this.ao[0])}if(!n.src){let d=this.mTA.uniforms,[p,x]=this.hi;d.tC.value=s,d.tD.value=this.hdr.depthTexture,d.tA.value=this.ao[0].texture,d.tH.value=p.texture,d.uI.value.set(this.W,this.H),d.uO.value.set(this.OW,this.OH),d.uJ.value.set(this.jx,this.jy),d.uS.value=this.still,d.uRs.value=this.reset,d.ex.value=e,d.on.value=a?1:0,d.uK.value=this.OW/this.W,d.uW.value=this.kw??Math.max(2.6,Math.min(6,2.6+(this.W/this.OW-.8)*7.5)),this.quad(this.q.lite?this.mTAl:this.mTA,x),this.hi=[x,p],s=x.texture,this.reset=0}let o=this.mDn.uniforms,c=this.mUp.uniforms,l=this.bm.length,h=s,f=this.OW,u=this.OH;for(let d=0;d<l;d++)o.t.value=h,o.e.value.set(1/f,1/u),!d&&this.q.lite&&o.e.value.multiplyScalar(2),o.k.value=d?0:e*1.18,this.quad(this.mDn,this.bm[d][0]),h=this.bm[d][0].texture,f=this.bm[d][0].width,u=this.bm[d][0].height;for(let d=l-2;d>=0;d--){c.t.value=d===l-2?this.bm[l-1][0].texture:this.bm[d+1][1].texture,c.b.value=this.bm[d][0].texture;let p=this.bm[d+1][0];c.e.value.set(1/p.width,1/p.height),c.m.value=.85,this.quad(this.mUp,this.bm[d][1])}r.t.value=s,r.b.value=this.bm[0][1].texture,r.a.value=this.ao[0].texture,r.on.value=a&&n.src?1:0,r.ex.value=e,r.bl.value=.045+.1*it.uNight.value,r.shp.value=this.q.shp,r.px.value.set(1/this.OW,1/this.OH),this.quad(this.mOut,n.to??null)}pick(t,e,n,s,r,a){let o=this.w,c=this.h;n.swap("pick");for(let f of a)f.v=f.m.visible,f.m.visible=!1;let l=e.clone();l.setViewOffset(o,c,Math.floor(s),Math.floor(r),1,1),l.updateMatrixWorld(),this.r.setRenderTarget(this.pickRT),this.r.setClearColor(0,0),this.r.clear(),this.r.render(t,l),this.r.readRenderTargetPixels(this.pickRT,0,0,1,1,this.pb);for(let f of a)f.m.visible=f.v;n.swap("main");let h=this.pb[0];return h>.5?{e:Math.round(h-1),p:new U(this.pb[1],this.pb[2],this.pb[3])}:null}};var xn=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DShadow;
`,Mu="uniform mat4 viewMatrix,projectionMatrix;",fp=`
vec3 shade(vec3 P,vec3 N,vec3 alb,float ro,float me,vec3 emi,float occ){vec3 V=normalize(uCam-P);vec4 sv=skyVis(P,N),w=aoW(N);float vis=dot(sv,w)/dot(w,vec4(1.))*occ;float nl=max(dot(N,uSunDir),0.);float sh=nl>0.?sunShadow(P,N):0.;
 float wet=uWet*smoothstep(.6,.95,N.y);alb*=1.-.4*wet;ro=mix(ro,.07,wet*.92);
 vec3 sky=mix(uHor,uZen,.32+.30*N.y)*uAmb;sky=mix(vec3(dot(sky,vec3(.3,.5,.2))),sky,.60);vec3 amb=sky*(vis*(.72+.28*N.y))+uGnd*(.10+.55*vis)*(.5-.5*N.y)*1.1+uSunCol*uGnd*.10*vis*(1.-N.y);
 float under=1.-smoothstep(.02,.34,(sv.x+sv.y+sv.z+sv.w)*.25);amb+=vec3(1.,.90,.76)*uIndoor*under*(.62+.38*N.y);if(uNight>.01)amb+=vec3(1.,.74,.48)*uNight*(1.-under)*.10*exp(-max(P.y,0.)*.10)*(.55+.45*N.y);
 vec3 F0=mix(vec3(.04),alb,me);vec3 c=alb*(1.-me)*(uSunCol*nl*sh+amb);vec3 H=normalize(V+uSunDir);float nh=max(dot(N,H),0.),nv=max(dot(N,V),1e-3),vh=max(dot(V,H),0.);float a=max(ro*ro,.004),a2=a*a;float D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)+1e-6);
 c+=uSunCol*(F0+(1.-F0)*pow(1.-vh,5.))*min(D*.25/mix(nl*nv+1e-3,1.,a),40.)*nl*sh;vec3 R=reflect(-V,N);vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
 #ifdef LITE
 c+=(ro>.45?sky*.85:mix(skyR(R),sky*.8,ro))*Fe*(1.-.55*ro)*vis;
 #else
 c+=mix(skyBase(R),sky*.8,ro)*Fe*(1.-.55*ro)*vis;
 #endif
 return c+emi;}
`,hp=`${xn}${Mu}in vec3 position;in vec3 aN;in uint aC;in uint aS;in vec2 aH;out vec4 vA;out vec4 vB;flat out float vH0;
void main(){vec3 vP=vec3(position.x*2200.-1100.,position.y*327.675-2.,position.z*2200.-1100.);vA=vec4(vP,float(aC)+32.*aH.y);vB=vec4(aN,float(aS));vH0=aH.x*.1;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,Rx=`${xn}in vec4 vA;in vec4 vB;flat in float vH0;
#define vP vA.xyz
#define vN vB.xyz
layout(location=0) out vec4 o;
#ifdef SHADOW
void main(){o=vec4(1.);}
#else
${As}${Es}${Jr}${fp}
uniform float uHeads,uHole;uniform vec3 uRip[6];
float box(vec2 f,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));return q.x*q.y;}
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float d=length(uCam-vP);vec2 g=vP.xz;vec2 dg=fwidth(g),wt=normalize(vec2(-N.z,N.x)+1e-5);float u=dot(g,wt),du=fwidth(u),dy=fwidth(vP.y);vec3 a=vec3(.5),e=vec3(0.);float ro=.85,me=0.,occ=1.;float ck=floor(vA.w+.5),ck1=floor(ck/32.);int k=int(ck-ck1*32.+.5);vec2 vH=vec2(vH0,ck1);float hs=floor(vB.w+.5)*.0137;float nb=clamp(1.-d/90.,0.,1.);
 if(k==2){float n=vn(g*.35)*.5+vn(g*2.3)*.3+vn(g*34.)*.2*nb+.1*(1.-nb);a=vec3(.115,.118,.125)*(.72+.55*n);ro=.78;if(vH.y>.5)a=vec3(.27,.265,.255)*(.8+.4*n);}
 else if(k==3){vec2 q=g*2.5;q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);float w=(dg.x+dg.y)*2.5;vec2 wj=dg*2.5,lj=smoothstep(vec2(.46)-wj,vec2(.49),f)*min(vec2(1.),.09/(wj+1e-4))*clamp(1.25-wj*2.4,0.,1.);float j=max(lj.x,lj.y);a=mix(vec3(.40,.375,.345),vec3(.46,.40,.36),h21(floor(q))*(1.-min(w,1.)))*(.86+.24*vn(g*.6));a*=1.-.35*j;}
 else if(k==20){if(uHole>.5&&g.x>-3.9&&g.x<152.95&&g.y>-84.5&&g.y<9.1)discard;float n=vn(g*.12)*.6+vn(g*1.4)*.4;a=mix(vec3(.33,.325,.31),vec3(.44,.42,.39),n);}
 else if(k==4){float n=vn(g*.4)*.4+vn(g*7.)*.35+vn(g*40.)*.25*nb;a=mix(vec3(.055,.105,.028),vec3(.13,.22,.055),n);ro=.95;}
 else if(k==5){float t=uTime;vec2 q=g*.9;N=normalize(vec3((vn(q+t*.35)-vn(q+3.7-t*.3))*.10,1.,(vn(q*1.3-t*.28)-vn(q*1.2+9.+t*.33))*.10));vec2 dn=vec2(0.);for(int i=0;i<6;i++){vec2 q2=g-uRip[i].xy;float l=length(q2)+1e-3,ag=uTime-uRip[i].z;if(ag<7.&&ag>0.)dn+=q2/l*sin(l*5.-ag*9.)*exp(-ag*.55)*exp(-abs(l-ag*1.7)*1.1)*.55;}N=normalize(N+vec3(dn.x,0.,dn.y));a=vec3(.03,.075,.065);ro=.06;}
 else if(k==6){a=vec3(.72)*(.8+.25*vn(g*3.));ro=.6;}
 else if(k==7){a=vec3(.72,.50,.09)*(.8+.25*vn(g*3.));ro=.6;}
 else if(k==8){a=vec3(.44,.43,.41)*(.85+.25*vn(g*2.));}
 else if(k==1){a=vec3(.40,.39,.37)*(.7+.55*vn(g*.5+hs));a=mix(a,vec3(.42,.17,.10),step(.80,fract(hs*7.3))*step(vH.x,16.)*.8);}
 else if(k==10){a=vec3(.68,.655,.61)*(.9+.14*vn(g*2.+vP.y));}
 else if(k==11){a=vec3(.17,.185,.20)*(.85+.3*vn(vec2(vP.x+vP.z,vP.y*5.)));ro=.6;}
 else if(k==14){float r=fract(vP.y*3.4);a=vec3(.36,.135,.075)*(.75+.4*r)*(.8+.35*vn(g*3.));}
 else if(k==15){a=vec3(.12,.075,.045);}
 else if(k==16){a=vec3(.60,.62,.63);me=.8;ro=.32;}
 else if(k==17){vec2 q=vec2(0.);a=vec3(.86,.83,.74);e=vec3(.9,.7,.4)*uNight*.5;}
 else { // t\u01B0\u1EDDng nh\xE0: c\u1EEDa s\u1ED5 d\u1EF1ng theo m\u1EB7t ph\u1EB3ng t\u01B0\u1EDDng
  float y=vP.y+.42;vec3 base;float kd=vH.y;float r1=fract(hs*1.31),r2=fract(hs*2.77),r3=fract(hs*5.13);
  if(k==9){vec2 q=vec2(u/.24,y/.085);q.x+=.5*mod(floor(q.y),2.);float w=dy/.085;float j=max(step(.9,fract(q.x)),step(.82,fract(q.y)))*clamp(1.-w*1.4,0.,1.);base=mix(vec3(.235,.075,.048),vec3(.325,.115,.075),h21(floor(q))*(1.-min(w,1.))+min(w,1.)*.5);base=mix(base,vec3(.55,.45,.36),j*.6);
    float px=3.2,py=kd>21.5?8.6:20.,y0=kd>22.5?26.6:kd>21.5?13.2:2.;vec2 f=vec2(fract(u/px+.5)-.5,0.)*px;float wx=kd>23.5?.85:.62,hh=kd>23.5?7.2:kd>21.5?4.6:4.2;float yy=y-y0;vec2 w2=vec2(du,dy)*.8+.02;float top=hh-wx+sqrt(max(wx*wx-f.x*f.x,0.));float in1=(1.-smoothstep(wx-w2.x,wx+w2.x,abs(f.x)))*step(0.,yy)*(1.-smoothstep(top-w2.y,top+w2.y,yy));float o2=wx+.28,tp2=hh-wx+sqrt(max(o2*o2-f.x*f.x,0.));float fr=(1.-smoothstep(o2-w2.x,o2+w2.x,abs(f.x)))*step(-.3,yy)*(1.-smoothstep(tp2-w2.y,tp2+w2.y,yy));base=mix(base,vec3(.70,.64,.55),fr);base=mix(base,vec3(.05,.055,.07),in1);e=vec3(1.,.55,.2)*in1*uNight*.35;
    float bd=step(abs(y-12.6),.22)+step(abs(y-21.2),.25)+step(abs(y-24.6),.2);base=mix(base,vec3(.68,.63,.55),min(bd,1.));e+=vec3(1.,.62,.30)*uNight*.30*exp(-y*.055)*base*2.2;a=base;}
  else if(k==12){base=vec3(.80,.56,.20);float fh=kd>30.5?7.:6.2;vec2 p=vec2(u/3.4,y/fh);vec2 f=fract(p),w=vec2(du/3.4,dy/fh)+1e-4;float win=box(f,vec2(.30,.16),vec2(.70,.74),w),fr=box(f,vec2(.24,.11),vec2(.76,.81),w);base=mix(base,vec3(.88,.84,.74),fr);base=mix(base,vec3(.09,.16,.13),win);base=mix(base,vec3(.88,.84,.74),step(.95,f.y)+step(f.x,.035));e=vec3(1.,.72,.36)*uNight*(win*.9+.22*exp(-y*.06));a=base;}
  else if(k==19){base=vec3(.80,.79,.75);vec2 p=vec2(u/1.5,y/4.6);vec2 f=fract(p),w=vec2(du/1.5,dy/4.6)+1e-4;float win=box(f,vec2(.22,.16),vec2(.78,.80),w);float far=clamp(w.x*1.5,0.,1.);base=mix(base,vec3(.16,.18,.19),mix(win,.4,far));e=vec3(1.,.8,.5)*uNight*(win*.25+.12);a=base;}
  else{float fh=k==13?3.75:3.45;float fl=floor(y/fh),tot=floor(vH.x/fh);
   vec3 P0=mix(vec3(.74,.71,.64),vec3(.60,.62,.62),r1);if(r2>.45&&r2<.62)P0=vec3(.78,.66,.42);else if(r2>.62&&r2<.72)P0=vec3(.55,.63,.60);else if(r2>.72&&r2<.8)P0=vec3(.66,.44,.33);P0*=.60+.24*r3;P0*=.86+.14*smoothstep(0.,14.,y)-.10*smoothstep(vH.x-2.2,vH.x,vP.y)*vn(vec2(u*2.3,1.));
   if(kd>8.5&&kd<9.5){a=P0;}
   else if(k==13){float bw=1.35+r1*.9;vec2 p=vec2(u/bw,y/fh);vec2 f=fract(p),w=vec2(du/bw,dy/fh)+1e-4;float fx=clamp(1.-w.x*1.6,0.,1.),fy=clamp(1.-w.y*1.6,0.,1.);float mu=1.-smoothstep(.03,.03+w.x,min(f.x,1.-f.x));float sp=1.-smoothstep(.20,.20+w.y,f.y);vec3 gl=mix(vec3(.05,.10,.14),vec3(.07,.13,.12),r2);float gm=1.-max(mu*fx,sp*fy*.9)-.18*(1.-fy);a=mix(mix(vec3(.42,.44,.46),vec3(.62,.60,.56),r3),gl,gm);ro=mix(.6,.09,gm);float lit=step(.66,h21(floor(vec2(p.x*.34,p.y))+hs*3.));e=vec3(1.,.80,.55)*gm*uNight*mix(.12,lit*.55,fy)*(.4+.7*h21(floor(p)+hs));
     vec3 V=normalize(uCam-vP);float fr=.10+.8*pow(1.-max(dot(N,V),0.),4.);e+=skyR(reflect(-V,N))*fr*gm*.8;}
   else{float bw=kd<.5?3.6+r1*1.1:2.6+r1*1.3;vec2 p=vec2(u/bw+r3,y/fh);vec2 f=fract(p),w=vec2(du/bw,dy/fh)+1e-4;float fx=clamp(1.-w.x*1.4,0.,1.),fy=clamp(1.-w.y*1.4,0.,1.);float win=box(f,vec2(.2,.28),vec2(.8,.80),w);if(kd<.5&&r2>.5)win=box(f,vec2(.12,.10),vec2(.55,.80),w)+box(f,vec2(.62,.32),vec2(.90,.80),w);float slab=step(.955,f.y)*fy;a=P0;a*=1.-.10*slab;a*=.90+.13*vn(vec2(u*.35,y*.18)+hs);vec3 gl=vec3(.055,.075,.09);
     float gm=mix(.36,win,fx*fy);float top=step(vH.x-1.1,vP.y);gm*=1.-top;if(fl<.5&&kd<3.5){float sf=box(vec2(f.x,fract(y/fh)),vec2(.05,.02),vec2(.95,.74),w);gm=mix(gm,sf,fx);vec3 aw=mix(vec3(.12,.32,.22),vec3(.55,.12,.09),step(.5,h21(floor(p.xx)+hs)));a=mix(a,aw,step(.76,f.y)*step(f.y,.96)*.75);e+=vec3(1.,.80,.52)*sf*uNight*.7*step(.35,h21(floor(p.xx)+hs));}
     a=mix(a,gl,gm);ro=mix(.88,.14,gm);float lh=h21(floor(p)+hs*3.),lit=step(.70,lh);e+=mix(vec3(1.,.66,.33),vec3(.86,.90,1.),step(.93,lh))*gm*uNight*mix(.10,lit*(.22+.5*h21(floor(p)*1.7+hs)),fx*fy)*step(.5,fl);}
  }}
 if(uNight>.01&&(k==2||k==3||k==20||k==4||k==8||k==6||k==7)){ // qu\u1EA7ng \u0111\xE8n \u0111\u01B0\u1EDDng
   float dt=k==20?.13:k==4?.30:.62;float po=k==20||k==4?.75:.5+.5*sin(g.x*.22+vn(g*.05)*3.)*sin(g.y*.22+vn(g*.05+7.)*3.);e+=a*vec3(1.,.80,.56)*uNight*uHeads*dt*(.14+.86*po*po);}
 o=vec4(fogIt(shade(vP,N,a,ro,me,e,occ),vP),k==5?.35:1.);}
#endif`,li=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r=0){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],l=Math.hypot(...c)||1;for(let h of[t,e,n])this.p.push(...h),this.n.push(c[0]/l,c[1]/l,c[2]/l),this.c.push(...s,r)}quad(t,e,n,s,r,a){this.tri(t,e,n,r,a),this.tri(t,n,s,r,a)}frus(t,e,n,s,r,a=0){let o=(h,f)=>[[h[0],f,h[2]],[h[1],f,h[2]],[h[1],f,h[3]],[h[0],f,h[3]]],c=o(e,t),l=o(s,n);for(let h=0;h<4;h++){let f=(h+1)%4;this.quad(c[f],c[h],l[h],l[f],r,a)}this.quad(l[3],l[2],l[1],l[0],r,a),this.quad(c[0],c[1],c[2],c[3],r,a)}box(t,e,n,s,r,a,o,c=0){let l=[t-s/2,t+s/2,n-a/2,n+a/2];this.frus(e,l,e+r,l,o,c)}wheel(t,e,n,s,r,a=12){for(let o=0;o<a;o++){let c=o/a*6.2832,l=(o+1)/a*6.2832,h=[e+s*Math.sin(c),n+s*Math.cos(c)],f=[e+s*Math.sin(l),n+s*Math.cos(l)],u=[.03,.03,.035];for(let d of[-1,1]){let p=t+d*r/2;d>0?this.tri([p,e,n],[p,f[0],f[1]],[p,h[0],h[1]],o%3?u:[.35,.35,.37]):this.tri([p,e,n],[p,h[0],h[1]],[p,f[0],f[1]],o%3?u:[.35,.35,.37])}this.quad([t-r/2,...h],[t+r/2,...h],[t+r/2,...f],[t-r/2,...f],u)}}ball(t,e,n,s,r,a=0,o=1,c=8,l=6){let h=(f,u)=>{let d=f/l*Math.PI,p=u/c*6.2832;return[t+s*Math.sin(d)*Math.cos(p),e+s*o*Math.cos(d),n+s*Math.sin(d)*Math.sin(p)]};for(let f=0;f<l;f++)for(let u=0;u<c;u++)f&&this.tri(h(f,u),h(f,u+1),h(f+1,u),r,a),f<l-1&&this.tri(h(f,u+1),h(f+1,u+1),h(f+1,u),r,a)}geo(){let t=new ii;return t.setAttribute("position",new Ut(new Float32Array(this.p),3)),t.setAttribute("aN",new Ut(new Float32Array(this.n),3)),t.setAttribute("aC",new Ut(new Float32Array(this.c),4)),t}},up=[.05,.06,.07];function Qi(i){let t=new li,e=[1,1,1];if(i==="bus"){t.box(0,.45,0,2.5,1.05,11.6,e,1),t.frus(1.5,[-1.25,1.25,-5.8,5.8],2.75,[-1.2,1.2,-5.7,5.7],up,2),t.box(0,2.75,0,2.45,.3,11.4,e,1);for(let n of[-3.8,-1.3,1.3,3.8])for(let s of[-1,1])t.box(s*1.225,1.5,n,.06,1.26,.16,e,1);for(let n of[-3.6,3.5])for(let s of[-1,1])t.wheel(s*1.08,.5,n,.5,.3);for(let n of[-1,1])t.box(n*.95,.75,5.82,.35,.2,.05,[1,1,.9],3),t.box(n*1,.8,-5.82,.25,.35,.05,[.8,.05,.03],4)}else{let n=i==="suv"?2.3:2.2,s=i==="suv"?1.72:1.46,r=i==="suv"?.42:.34,a=i==="suv"?1.02:.86;t.frus(r,[-.9,.9,-n,n],a,[-.88,.88,-n+.05,n-.12],e,1),t.frus(a,[-.84,.84,-n+(i==="suv"?.12:.55),n-1.15],s-.06,[-.66,.66,-n+(i==="suv"?.45:1.25),n-1.95],up,2),t.box(0,s-.07,(i==="suv"?-.75:-.35)+0,1.32,.07,i==="suv"?2.1:1.55,e,1);for(let o of[-1.35,1.38])for(let c of[-1,1])t.wheel(c*.8,.34,o,.34,.22);for(let o of[-1,1])t.box(o*.66,a-.26,n-.05,.36,.14,.06,[1,1,.92],3),t.box(o*.68,a-.22,-n+.02,.3,.13,.06,[.8,.04,.03],4),t.box(o*.97,a+.06,n-1.35,.16,.12,.2,e,1);i==="taxi"&&t.box(0,s,-.3,.4,.15,.18,[.95,.9,.4],3)}return t.geo()}function Ya(i){let t=new li,e=[1,1,1],n=[.05,.05,.055];t.wheel(0,.29,.62,.29,.1),t.wheel(0,.29,-.6,.29,.11),t.frus(.32,[-.12,.12,-.55,.2],.68,[-.13,.13,-.75,.1],e,1),t.frus(.68,[-.13,.13,-.75,.12],.78,[-.12,.12,-.72,.08],n),t.frus(.35,[-.17,.17,.32,.46],.98,[-.1,.1,.42,.54],e,1),t.box(0,.98,.44,.62,.05,.06,n),t.box(0,.86,.55,.18,.14,.06,[1,1,.9],3),t.box(0,.62,-.82,.18,.08,.05,[.8,.04,.03],4);let s=(r,a)=>{let o=[.62,.42,.3];for(let c of[-1,1])t.frus(.68,[c*.13-.07,c*.13+.07,r+.12,r+.42],.86,[c*.12-.08,c*.12+.08,r-.12,r+.4],e,6),t.box(c*.15,.32,r+.36,.11,.42,.13,e,6),a&&t.frus(.96,[c*.26-.05,c*.26+.05,r+.3,r+.46],1.34,[c*.2-.06,c*.2+.06,r-.02,r+.1],e,5);t.frus(.78,[-.17,.17,r-.13,r+.12],1.4,[-.2,.2,r-.06,r+.13],e,5),t.ball(0,1.6,r+.05,.13,o,0,1.15,8,5),t.ball(0,1.65,r+.03,.165,e,1,.95,8,5)};return i>=0?s(-.05,1):(t.box(-.16,.02,-.02,.03,.34,.03,n),t.box(0,.98,.44,.1,.1,.1,e,1)),i>0&&s(-.42,0),t.geo()}function _u(i){let t=new li,e=[.62,.42,.3],n=[1,1,1];for(let s of[-1,1])t.frus(.05,[s*.09-.055,s*.09+.055,-.07,.08],.86,[s*.09-.08,s*.09+.08,-.08,.08],n,s>0?6.25:6.75),t.box(s*.09,0,.04,.1,.07,.24,[.9,.9,.9],s>0?7.25:7.75),t.frus(.8,[s*.25-.04,s*.25+.04,-.04,.05],1.38,[s*.22-.05,s*.22+.05,-.05,.05],i?e:n,s>0?5.75:5.25);return t.frus(.84,[-.16,.16,-.1,.1],1.42,[-.2,.2,-.1,.1],n,5),t.box(0,1.4,0,.1,.1,.1,e),t.ball(0,1.59,.005,.115,e,0,1.22,8,6),t.ball(0,1.635,-.02,.125,[.03,.025,.02],0,1.05,8,5),i===1&&t.frus(.95,[-.12,.12,-.24,-.1],1.36,[-.11,.11,-.2,-.09],[.1,.16,.3]),t.geo()}var Su=`${xn}${Mu}uniform float uTime;in vec3 position;in vec3 aN;in vec4 aC;in vec4 i0;in vec4 i1;out vec4 vA;out vec4 vB;out vec3 vC;
vec3 hue(float h){vec3 k=fract(vec3(h*1.31,h*7.77,h*3.91));return k;}
void main(){ // i0: x,y,z,g\xF3c ; i1: m\xE0u th\xE2n (h\u1EA1t), t\u1ED1c \u0111\u1ED9/pha b\u01B0\u1EDBc, t\u1EC9 l\u1EC7, nghi\xEAng
 vec3 p=position,n=aN;float t=aC.w;float ph=i1.y,m=floor(t);float leg=fract(t);
 if(leg>.1){float s=leg<.5?1.:-1.;bool arm=m==5.;float a=sin(ph)*s*(arm?.5:.55);float y0=arm?1.36:.86;float c=cos(a),q=sin(a);vec2 r=vec2(p.y-y0,p.z);p.y=y0+r.x*c-r.y*q;p.z=r.x*q+r.y*c;}
 if(ph!=0.&&aC.w>=5.)p.y+=abs(sin(ph))*.02;
 float cl=cos(i1.w),sl=sin(i1.w);p.xy=vec2(p.x*cl-p.y*sl,p.x*sl+p.y*cl);p*=i1.z;float c=cos(i0.w),s=sin(i0.w);vec3 vP=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+i0.xyz;vA=vec4(vP,m);vB=vec4(n.x*c+n.z*s,n.y,-n.x*s+n.z*c,i1.z);
 vec3 k=hue(i1.x);vec3 col=aC.rgb;
 if(m==1.){col=k.x<.34?vec3(.75):k.x<.52?vec3(.04):k.x<.68?vec3(.32,.33,.35):k.x<.80?vec3(.42,.03,.03):k.x<.90?vec3(.04,.10,.28):k.x<.95?vec3(.05,.22,.10):vec3(.55,.40,.05);if(i1.x<0.)col=i1.x<-1.5?vec3(.02,.30,.14):vec3(.80,.62,.05);}
 else if(m==5.&&aC.r>.99)col=k.y<.30?vec3(.05,.17,.52):k.y<.52?vec3(.78):k.y<.66?vec3(.55,.08,.09):k.y<.8?vec3(.09,.10,.12):k.y<.9?vec3(.65,.48,.15):vec3(.16,.36,.28);else if(m==6.)col=k.z<.5?vec3(.035,.045,.08):k.z<.8?vec3(.02):vec3(.32,.28,.22);
 vC=col;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,wu=`${xn}in vec4 vA;in vec4 vB;in vec3 vC;
#define vP vA.xyz
#define vN vB.xyz
layout(location=0) out vec4 o;
#ifdef SHADOW
void main(){o=vec4(1.);}
#else
${As}${Es}${Jr}${fp}
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 e=vec3(0.);float ro=.75,m=floor(vA.w+.5),fr=vB.w;if(m==1.)ro=.28;if(m==2.)ro=.08;float on=abs(fr-.999)<.0004?0.:uNight;if(m==3.)e=vec3(1.,.93,.75)*mix(.25,9.,on);if(m==4.)e=vec3(1.,.03,.02)*mix(.12,3.,on);vec3 c=shade(vP,N,vC,ro,0.,e,1.);o=vec4(fogIt(c,vP),abs(fr-.999)<.0004?1.:.25);}
#endif`;function Px(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=11,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<330;r++){let a=n()*6.283,o=Math.pow(n(),.6)*108,c=128+Math.cos(a)*o,l=128+Math.sin(a)*o,h=9+n()*11,f=h*.42;t.save(),t.translate(c,l),t.rotate(n()*6.283);let u=90+n()*165;t.fillStyle=`rgb(${u|0},${u|0},${u|0})`,t.beginPath(),t.ellipse(0,0,h,f,0,0,6.284),t.fill(),t.restore()}let s=new Sa(i);return s.generateMipmaps=!0,s.minFilter=Pi,s.anisotropy=4,s}function Dx(i,t,e,n){let s=t,r=()=>(s=s*16807%2147483647)/2147483647,a=[],o=[],c=[],l=[],h=(d,p,x)=>(a.push(...d),o.push(...p),c.push(...x),a.length/3-1),f=[[0,.026],[.06,.018],[.42,.013],[.62,.007]];for(let d=0;d<f.length-1;d++)for(let p=0;p<n;p++){let x=p/n*6.283,m=(p+1)/n*6.283,g=(w,R)=>h([Math.cos(R)*w[1],w[0],Math.sin(R)*w[1]],[Math.cos(R),0,Math.sin(R)],[-1,w[0]]),v=g(f[d],x),b=g(f[d],m),_=g(f[d+1],m),E=g(f[d+1],x);l.push(v,_,b,v,E,_)}for(let d=0;d<5&&n>4;d++){let p=d/5*6.283+r(),x=.16+.08*r(),m=.6+.16*r(),g=.005,v=[0,.38,0],b=[Math.cos(p)*x,m,Math.sin(p)*x];for(let[_,E]of[[Math.sin(p),-Math.cos(p)],[0,0]]){let w=_||E?[_*g,0,E*g]:[0,g,0],R=h([v[0]-w[0],v[1]-w[1],v[2]-w[2]],[0,1,0],[-1,.4]),y=h([v[0]+w[0],v[1]+w[1],v[2]+w[2]],[0,1,0],[-1,.4]),T=h([b[0]+w[0]*.5,b[1]+w[1]*.5,b[2]+w[2]*.5],[0,1,0],[-1,.6]),D=h([b[0]-w[0]*.5,b[1]-w[1]*.5,b[2]-w[2]*.5],[0,1,0],[-1,.6]);l.push(R,y,T,R,T,D)}}for(let d=0;d<i;d++){let p=d*2.39996+r(),x=1-2*(d+.5)/i,m=Math.sqrt(1-x*x),g=.55+.45*Math.sqrt(r()),v=1+.22*Math.sin(p*3+t),b=[Math.cos(p)*m*.225*g*v,.715+x*e*g,Math.sin(p)*m*.225*g*v],_=(i>90?.056:i>30?.108:.17)*(.75+.5*r()),E=r()*6.283,w=(r()-.5)*1.5,R=[Math.cos(E),0,Math.sin(E)],y=[-Math.sin(E)*Math.sin(w),Math.cos(w),Math.cos(E)*Math.sin(w)],T=[b[0]/.225,(b[1]-.68)/e,b[2]/.225],D=Math.hypot(...T)||1,C=.55+.45*(g-.55)/.45,L=[T[0]/D*C,T[1]/D*C,T[2]/D*C],F=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V,B])=>h([b[0]+(R[0]*V+y[0]*B)*_,b[1]+(R[1]*V+y[1]*B)*_,b[2]+(R[2]*V+y[2]*B)*_],L,[V*.5+.5,B*.5+.5]));l.push(F[0],F[1],F[2],F[0],F[2],F[3])}let u=new ii;return u.setAttribute("position",new Ut(new Float32Array(a),3)),u.setAttribute("aN",new Ut(new Float32Array(o),3)),u.setAttribute("aQ",new Ut(new Float32Array(c),2)),u.setIndex(l),u}var Ix=`${xn}${Mu}uniform float uTime;in vec3 position;in vec3 aN;in vec2 aQ;in vec4 i0;in vec4 i1;out vec4 vA;out vec4 vB;out float vQy;
void main(){vec3 p=position*i1.x;p.xz*=i1.y;float c=cos(i0.w),s=sin(i0.w);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);float w=smoothstep(.3,1.,position.y);p.x+=w*sin(uTime*1.1+i0.x*.3+position.y*4.)*.10;p.z+=w*cos(uTime*.9+i0.z*.3+position.x*9.)*.08;vec3 vP=p+i0.xyz;vA=vec4(vP,i1.z);vB=vec4(aN.x*c+aN.z*s,aN.y,-aN.x*s+aN.z*c,aQ.x);vQy=aQ.y;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,Fx=`${xn}uniform sampler2D tLeaf;in vec4 vA;in vec4 vB;in float vQy;
#define vP vA.xyz
#define vN vB.xyz
#define vQ vec2(vB.w,vQy)
#define vK vA.ww
layout(location=0) out vec4 o;
#ifdef SHADOW
void main(){if(vQ.x>=0.&&texture(tLeaf,vQ).a<.4)discard;o=vec4(1.);}
#else
${As}${Es}${Jr}
void main(){float dk=clamp(length(vN),.3,1.);vec3 N=normalize(vN);vec3 V=normalize(uCam-vP);if(vQ.x<0.){vec3 a=vec3(.23,.19,.155)*(.7+.5*vn(vec2(vP.x*9.+vP.z*9.,vP.y*1.6)));float sh=sunShadow(vP,N);vec3 c=a*(uSunCol*max(dot(N,uSunDir),0.)*sh+uZen*.35+uHor*.25+uGnd*.3);o=vec4(fogIt(c,vP),1.);return;}
 vec4 t=texture(tLeaf,vQ);if(t.a<.45)discard;float h=smoothstep(-.9,1.,N.y);vec3 a=mix(vec3(.030,.066,.018),vec3(.095,.165,.040),h)*(.55+.75*t.r)*mix(vec3(1.),mix(vec3(1.25,1.05,.6),vec3(.75,1.,.95),vK.x),.55);a*=.35+.75*dk*dk;float sh=sunShadow(vP+N*.3,N);float nl=dot(N,uSunDir)*.5+.5;nl*=nl;float bk=pow(max(dot(-V,uSunDir),0.),4.);
 vec3 c=a*(uSunCol*(nl*.95+bk*.9)*sh+(uZen*.55+uHor*.45)*(.35+.65*h)+uGnd*.35*(1.-h));c+=uSunCol*sh*.012*t.r*pow(max(dot(normalize(V+uSunDir),N),0.),8.);c+=a*vec3(1.,.70,.38)*uNight*(1.5*(1.-.55*h)*exp(-max(vP.y-3.,0.)*.16)+.10);o=vec4(fogIt(c,vP),.6);}
#endif`,zn=class{constructor(t,e,n,s){this.g=t,this.a=[0,1].map(r=>{let a=new bs(new Float32Array(s*4),4);return a.setUsage(Ji),t.setAttribute("i"+r,a),a}),this.max=s,this.n=0,this.m=e,this.ms=n,this.o=new Se(t,e),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,t.instanceCount=0}begin(){this.n=0}add(t,e,n,s,r,a,o,c){if(this.n>=this.max)return;let l=this.n++*4,h=this.a[0].array,f=this.a[1].array;h[l]=t,h[l+1]=e,h[l+2]=n,h[l+3]=s,f[l]=r,f[l+1]=a,f[l+2]=o,f[l+3]=c}end(){this.g.instanceCount=this.n,this.o.visible=this.n>0;for(let t of this.a)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},Ml=class{constructor(){this.root=new Sn,this.dyn=new Sn,this.people=!0,this.cars=!0,this.root.matrixAutoUpdate=!1}async load(){let[t,e,n,s]=await Promise.all([Yr("city.bin",16),Kr("cityx.bin"),bn("cmask.bin"),Kr("park.bin")]);this.x=e,this.pk=s,this.mask=n,[this.mx,this.mz,this.mn]=e.mask;for(let b=-54;b<=54;b++)for(let _=-54;_<=54;_++)b*b+_*_<54*54&&(this.mask[(Math.floor((121-this.mz)*2)+_)*this.mn+Math.floor((-395-this.mx)*2)+b]=4);let r=t.nv,a=new Uint16Array(t.v.buffer),o=new Int8Array(t.v.buffer),c=new Uint16Array(r*3),l=new Uint16Array(r),h=new Int8Array(r*4),f=new Uint8Array(r),u=new Uint16Array(r*2);for(let b=0;b<r;b++)c[b*3]=a[b*8],c[b*3+1]=a[b*8+1],c[b*3+2]=a[b*8+2],l[b]=a[b*8+3],h[b*4]=o[b*16+8],h[b*4+1]=o[b*16+9],h[b*4+2]=o[b*16+10],f[b]=o[b*16+11],u[b*2]=a[b*8+6],u[b*2+1]=a[b*8+7];let d=new Ce;d.setAttribute("position",new Ut(c,3,!0)),d.setAttribute("aN",new Ut(h,4,!0));let p=new Ut(f,1),x=new Ut(l,1);p.gpuType=x.gpuType=ri,d.setAttribute("aC",p),d.setAttribute("aS",x),d.setAttribute("aH",new Ut(u,2)),d.setIndex(new Ut(t.i,1));let m={...it,uHeads:{value:1},uHole:this.hole={value:0},tLeaf:{value:Px()}},g=b=>(b.defines={},Bn.v&&(b.defines.HQ=1),Bn.l&&(b.defines.LITE=1),nr.push(b),b),v=(b,_,E={})=>[g(new je({glslVersion:Ye,uniforms:m,vertexShader:b,fragmentShader:_,...E})),new je({glslVersion:Ye,uniforms:m,vertexShader:b,fragmentShader:_,defines:{SHADOW:1},...E,side:Be})];return this.mc=v(hp,Rx),this.mm=v(Su,wu),this.mt=v(Ix,Fx,{side:Be}),this.mesh=new Se(d,this.mc[0]),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=1,this.root.add(this.mesh),this.far(),this.trees(),this.lamps(),this.traffic(),this.crowd(),this.parked(),this}parked(){this.pv=[Qi("car"),Qi("suv"),Qi("taxi"),Ya(-1)].map((t,e)=>{let n=new zn(t,this.mm[0],this.mm[1],e>2?900:320);return this.dyn.add(n.o),n}),this.pq=""}park(t,e,n){let s=n?e>=0&&e<4?[-16,-12.5,-9,-5.5][e]:t.y<1?1:null:null,r=s===null?"":s+"|"+(e>=0?"c":Math.round(t.x/6)+","+Math.round(t.z/6)+","+Math.round(t.y/2));if(r!==this.pq){this.pq=r;for(let a of this.pv)a.begin();if(r)for(let[a,o,c,l,h,f]of this.pk)(e>=0?Math.abs(o-s)>.6:Math.abs(o+1.6-t.y)>4.2||(a-t.x)**2+(c-t.z)**2>95*95)||this.pv[h>2?3:h].add(a,o,c,l,h===2?f<5?-2.2:-1.2:f,0,.999,0);for(let a of this.pv)a.end()}}pit(t){let e=Math.round(t*2)/2;if(this.hole.value=e>0?1:0,this.pd===e)return!1;if(this.pd=e,this.pm&&(this.dyn.remove(this.pm.o),this.pm.g.dispose(),this.pm=null),e<=0)return!0;let n=this.x.site.map(f=>new Wt(f[0],f[1])),s=new li,r=n.length,a=-.45-e,o=[.3,.215,.145],c=[.38,.3,.215],l=new Wt(74,-38);for(let f=0;f<r;f++){let u=n[f],d=n[(f+1)%r];s.quad([u.x,a,u.y],[d.x,a,d.y],[d.x,-.42,d.y],[u.x,-.42,u.y],o)}for(let f of Ca.triangulateShape(n,[])){let[u,d,p]=f.map(x=>n[x]);(d.x-u.x)*(p.y-u.y)-(d.y-u.y)*(p.x-u.x)>0&&([d,p]=[p,d]),s.tri([u.x,a,u.y],[d.x,a,d.y],[p.x,a,p.y],c)}let h=new zn(s.geo(),this.mm[0],this.mm[1],1);return h.begin(),h.add(0,0,0,0,0,0,1,0),h.end(),h.o.userData.noShadow=0,this.dyn.add(h.o),this.pm=h,!0}far(){let t=new li,e=5,n=()=>(e=e*16807%2147483647)/2147483647,s=[],r=[],a=[],o=[],c=[],l=[],h=(v,b,_,E,w,R)=>{let y=s.length/3;for(let T of v)s.push((T[0]/8+1100)/2200,(T[1]+2)/327.675,(T[2]/8+1100)/2200),r.push(...b,0),a.push(_),o.push(E),c.push(w*10,R);l.push(y,y+1,y+2,y,y+2,y+3)},f=(v,b,_,E,w,R,y,T)=>{let D=Math.cos(w),C=Math.sin(w),L=(B,O,G)=>[v+B*D-O*C,G,b+B*C+O*D],F=[[-_,-E],[_,-E],[_,E],[-_,E]].map(B=>[B[0]/2,B[1]/2]),V=n()*65535|0;for(let B=0;B<4;B++){let O=F[B],G=F[(B+1)%4],Q=[G[0]-O[0],G[1]-O[1]],tt=Math.hypot(...Q),dt=[Q[1]/tt,-Q[0]/tt];h([L(...O,-.5),L(...O,R),L(...G,R),L(...G,-.5)],[dt[0]*D-dt[1]*C,0,dt[0]*C+dt[1]*D],y,V,R,T)}h([L(...F[0],R),L(...F[3],R),L(...F[2],R),L(...F[1],R)],[0,1,0],1,V,R,T)},u=4600;h([[-u,-.62,-u],[-u,-.62,u],[u,-.62,u],[u,-.62,-u]],[0,1,0],20,0,0,0);for(let v=0;v<5200;v++){let b=n()*6.283,_=Math.sqrt(.045+n()*.955)*3300,E=74+Math.cos(b)*_,w=-20+Math.sin(b)*_;if(E>-985&&E<1085&&w>-1025&&w<955)continue;let R=n(),y=R>.985?70+n()*70:R>.94?28+n()*34:7+n()*13,T=y>28?22+n()*18:7+n()*22;f(E,w,T,y>28?20+n()*16:12+n()*24,0+(n()<.7?0:.6)+n()*.06,y,y>40&&n()<.6?13:0,y>60?2:y>28?3:0)}let d=(v,b,_,E)=>{for(let w=0;w<_.length-1;w++){let[y,T]=_[w],[D,C]=_[w+1];for(let L=0;L<20;L++){let F=L/20*6.283,V=(L+1)/20*6.283,B=(O,G,Q)=>[v+Math.cos(O)*G*1.15,Q,b+Math.sin(O)*G*.8];h([B(F,T,y),B(F,C,D),B(V,C,D),B(V,T,y)],[Math.cos(F+.15),0,Math.sin(F+.15)],E,77,262,2)}}};d(-279,1249,[[0,22],[70,27],[150,25],[215,17],[250,8],[262,2]],13),d(-262,1240,[[176,1],[180,14],[182,14],[184,1]],16),[[0,0,396],[-13,0,335],[13,0,352],[0,-13,312],[0,13,296],[-13,-13,238],[13,-13,262],[13,13,214],[-13,13,196]].forEach(([v,b,_])=>f(2921+v,901+b,12.5,12.5,.3,_,13,2)),f(2921,901,4,4,.3,461,16,2);let p=new Ce;p.setAttribute("position",new Ut(new Float32Array(s),3)),p.setAttribute("aN",new Ut(new Int8Array(r.map(v=>v*127)),4,!0));let x=new Ut(new Uint8Array(a),1),m=new Ut(new Uint16Array(o),1);x.gpuType=m.gpuType=ri,p.setAttribute("aC",x),p.setAttribute("aS",m),p.setAttribute("aH",new Ut(new Uint16Array(c),2)),p.setIndex(l);let g=this.mc[0].clone();g.uniforms=this.mc[0].uniforms,nr.push(g),g.vertexShader=hp.replace("position.x*2200.-1100.","(position.x*2200.-1100.)*8.").replace("position.z*2200.-1100.","(position.z*2200.-1100.)*8."),this.farM=new Se(p,g),this.farM.frustumCulled=!1,this.farM.matrixAutoUpdate=!1,this.farM.renderOrder=2,this.farM.userData.noShadow=1,this.root.add(this.farM)}trees(){let t=this.x.t,e=[[.205,1],[.2,1.25],[.24,.85]];this.tr=[];let n=t.length;for(let s=0;s<3;s++)for(let r=0;r<2;r++){let a=Dx(r?44:210,31+s*7,e[s][0],r?3:7),o=new zn(a,this.mt[0],this.mt[1],n);this.tr.push(o),this.root.add(o.o)}this.treePos=null}refreshTrees(t,e=1){if(this.tp&&this.tp.distanceToSquared(t)<36&&this.td===e)return;(this.tp??=new U).copy(t),this.td=e;for(let o of this.tr)o.begin();let n=this.x.t,s=[1,1.25,.85],r=(95*e)**2,a=(900*Math.sqrt(e))**2;n.forEach((o,c)=>{let l=o[0]-t.x,h=o[1]-t.z,f=l*l+h*h+(t.y*.8)**2;if(f>a)return;let u=c*7919%997/997;this.tr[o[3]*2+(f<r?0:1)].add(o[0],-.44,o[1],u*6.28,o[2],s[o[3]]*(.9+.25*u),u,0)});for(let o of this.tr)o.end()}lamps(){let t=new li,e=[.1,.11,.12];t.frus(0,[-.11,.11,-.11,.11],8.2,[-.05,.05,-.05,.05],e),t.frus(8.1,[-.05,.05,-.05,.05],8.7,[-.04,.04,1.7,1.8],e),t.box(0,8.62,2.05,.24,.1,.7,[.25,.25,.26]),t.box(0,8.58,2.05,.18,.05,.56,[1,.85,.6],3);let n=new zn(t.geo(),this.mm[0],this.mm[1],600);this.root.add(n.o),n.begin();for(let[s,r,a]of this.x.lp)n.add(s,-.42,r,a,.2,0,1,0);n.end(),this.lamp=n}traffic(){this.path=this.x.ch.map(n=>{let s=n.p,r=[0];for(let a=1;a<s.length;a++)r.push(r[a-1]+Math.hypot(s[a][0]-s[a-1][0],s[a][1]-s[a-1][1]));return{...n,L:r,len:r[r.length-1]}}),this.vk={car:Qi("car"),suv:Qi("suv"),taxi:Qi("taxi"),bus:Qi("bus"),moto:Ya(0),moto2:Ya(1)},this.vi={};for(let n in this.vk){let s=new zn(this.vk[n],this.mm[0],this.mm[1],n.startsWith("moto")?420:160);this.vi[n]=s,this.dyn.add(s.o)}let t=99,e=()=>(t=t*16807%2147483647)/2147483647;this.rn=e,this.veh=[];for(let n of this.path){let s=n.ow?[1]:[1,-1],r=/Nguyễn Thị Minh Khai|Hai Bà Trưng|Lê Duẩn|Pasteur|Nam Kỳ/.test(n.n||""),a=n.ow?Math.max(1,Math.floor((n.w-1.4)/3)):1;for(let o of s)for(let c=0;c<a;c++){let l=[],h=r?17:30,f=e()*h;for(;f<n.len;){let u=e(),d=u<.6,p=d?e()<.3?"moto2":"moto":u<.8?"car":u<.92?"suv":u<.975?"taxi":r?"bus":"car",x;n.ow?x=-n.w/2+.7+(c+.5)*(n.w-1.4)/a:x=n.w*.25,d&&(x+=(e()-.5)*1.7);let m={i:this.veh.length,ln:l,hl:p==="bus"?5.8:d?1:2.2,p:n,d:o,s:f,o:x,k:p,v:(p==="bus"?6.5:d?8.2:7.6)*(.8+.35*e()),c:p==="taxi"?e()<.55?-2.2:-1.2:p==="bus"?-2.2:e()*9,w:0};this.veh.push(m),l.push(m),f+=h*(.45+1.2*e())*(d?.6:1)}}}this.at=(n,s,r,a)=>{let o=n.L,c=1;for(;c<o.length-1&&o[c]<s;)c++;let l=n.p[c-1],h=n.p[c],f=(s-o[c-1])/(o[c]-o[c-1]||1),u=h[0]-l[0],d=h[1]-l[1],p=Math.hypot(u,d)||1;u/=p,d/=p;let x=n.ow?r:r*a;return[l[0]+(h[0]-l[0])*f-d*x,l[1]+(h[1]-l[1])*f+u*x,Math.atan2(u*a,d*a)]}}crowd(){this.pi=[_u(0),_u(1),_u(2)].map(t=>{let e=new zn(t,this.mm[0],this.mm[1],260);return this.dyn.add(e.o),e}),this.ppl=[]}cls(t,e){let n=Math.floor((t-this.mx)*2),s=Math.floor((e-this.mz)*2);return n<0||s<0||n>=this.mn||s>=this.mn?0:this.mask[s*this.mn+n]}update(t,e,n,s){let r=this.rn;if(this.ahead=99,this.cars){for(let o in this.vi)this.vi[o].begin();let a=Math.floor(this.veh.length*(s.density??1));for(let o=0;o<a;o++){let c=this.veh[o],l=c.slow??1;for(let v of c.ln)if(v!==c&&v.i<a){let b=(v.s-c.s)*c.d;b>0&&b<20&&Math.abs(v.o-c.o)<(c.hl+v.hl<2.5?.75:1.7)&&(l=Math.min(l,Math.max(0,(b-c.hl-v.hl-.8)/6)))}c.s+=c.v*c.d*t*l,c.s>c.p.len?c.s=0:c.s<0&&(c.s=c.p.len);let h=Math.min(1,c.s/8,(c.p.len-c.s)/8),[f,u,d]=this.at(c.p,c.s,c.o,c.d),p=f-e.x,x=u-e.z;if(p*p+x*x>(s.vd||42e4)||h<.04)continue;c.a===void 0&&(c.a=d);let m=(d-c.a+9.4248)%6.2832-3.1416;c.a+=m*Math.min(1,t*3.5);let g=1;if(s.player){let v=s.player.x-f,b=s.player.z-u,_=v*Math.sin(d)+b*Math.cos(d),E=Math.abs(v*Math.cos(d)-b*Math.sin(d)),w=c.k==="bus"?2.5:c.k.startsWith("moto")?1.35:2,R=c.k==="bus"?5.8:2.2;_>-1&&_<12+R&&E<w&&(g=Math.max(0,(_-3.2-R)/6.5));let y=s.player,T=f-y.x,D=u-y.z,C=T*Math.sin(y.a||0)+D*Math.cos(y.a||0),L=Math.abs(T*Math.cos(y.a||0)-D*Math.sin(y.a||0));y.a!==void 0&&C>0&&L<w&&(this.ahead=Math.min(this.ahead,C-R));let F=p*Math.sin(d)+x*Math.cos(d),V=Math.abs(p*Math.cos(d)-x*Math.sin(d));if(e.y<4&&Math.abs(F)<R+1.1&&V<w*.75){c.slow=g;continue}}c.slow=(c.slow??1)+(g-(c.slow??1))*Math.min(1,t*3),this.vi[c.k].add(f,-.56,u,c.a,c.c,0,Math.max(.05,h),c.k.startsWith("moto")?-m*.5:0)}for(let o in this.vi)this.vi[o].end()}else for(let a in this.vi)this.vi[a].begin(),this.vi[a].end();if(this.people&&n){let a=s.people??90,o=this.ppl;for(;o.length>a;)o.pop();for(let c=0;c<6&&o.length<a;c++){let l=r()<.75,h=r()*6.283,f=l?12+r()*70:30+r()*150,u=l&&s.focus||e,d=u.x+Math.cos(h)*f,p=u.z+Math.sin(h)*f,x=n.spawn(d,p,u.y);x!==null&&o.push({x:d,y:x,z:p,a:r()*6.283,v:.9+r()*.6,c:r()*9,ph:r()*6,k:r()<.45?0:r()<.7?1:2,h:.93+r()*.12,st:r()<.18?2+r()*9:0,g:r()*9})}for(let c of this.pi)c.begin();for(let c=o.length-1;c>=0;c--){let l=o[c],h=l.x-e.x,f=l.z-e.z,u=h*h+f*f;if(u<4.4&&Math.abs(l.y+1.6-e.y)<1.2&&!s.fly)continue;if(u>200*200||Math.abs(l.y-e.y)>60&&u>90*90){o.splice(c,1);continue}if(l.st>0)l.st-=t;else{let p=Math.sin(l.a)*l.v*t,x=Math.cos(l.a)*l.v*t,m=n.step(l.x,l.y,l.z,p,x,.3,1);if(m===null){if(l.a+=1.2+r()*2.4,l.bad=(l.bad||0)+1,l.bad>25){o.splice(c,1);continue}}else l.x+=p,l.z+=x,l.y+=(m-l.y)*Math.min(1,t*9),l.bad=0,l.ph+=l.v*t*4.4;l.a+=(r()-.5)*t*1.1,r()<t*.02&&(l.st=2+r()*8)}let d=s.who?s.who(l):0;d!==null&&this.pi[l.k].add(l.x,l.y+d,l.z,l.a,l.c,l.st>0?1e-4:l.ph,l.h,0)}for(let c of this.pi)c.end()}else for(let a of this.pi)a.begin(),a.end()}shadowOn(){this.farM.visible=!1,this.mesh.material=this.mc[1];for(let t of[...this.tr,this.lamp])t.o.material=t.ms}shadowOff(){this.farM.visible=!0,this.mesh.material=this.mc[0];for(let t of[...this.tr,this.lamp])t.o.material=t.m}};var Lx=810,dp=495,Nx=-6,kx=-87,pp=.2,Sl=class{async load(t){let[e,n]=await Promise.all([bn("nav_c.bin"),bn("nav_y.bin")]);this.c=e,this.y=new Uint16Array(n.buffer);let s=this.o=new Uint32Array(e.length+1);for(let r=0;r<e.length;r++)s[r+1]=s[r]+e[r];this.city=t;for(let[r,a,o,c,l]of t?.pk||[]){let h=l>2?.95:2.25,f=l>2?.36:.95,u=Math.cos(c),d=Math.sin(c),p=Math.round((a+17)*10);for(let x=-h;x<=h;x+=.17)for(let m=-f;m<=f;m+=.17){let g=this.col(r+m*u+x*d,o-m*d+x*u);if(g>=0)for(let v=s[g];v<s[g+1];v++)Math.abs(this.y[v]-p)<5&&(this.y[v]=4e4)}}return this}col(t,e){let n=Math.floor((t-Nx)/pp),s=Math.floor((e-kx)/pp);return n<0||s<0||n>=Lx||s>=dp?-1:n*dp+s}site(t,e,n,s,r){let a=this.col(t,n);if(a<0)return null;let o=null,c=1e9;for(let l=this.o[a];l<this.o[a+1];l++){let h=this.y[l]*.1-17+.06,f=h-e;f<=s&&-f<=r&&Math.abs(f)<c&&(c=Math.abs(f),o=h)}return o}out(t,e){let n=this.city?.cls(t,e);return n===2?-.56:n===1||n===3?-.42+(n===3?.08:0):null}floor(t,e,n,s=.55,r=1.2){let a=this.site(t,e,n,s,r);if(a!==null)return a;let o=this.city?.cls(t,n);if(o===5||o===void 0)return null;let c=this.out(t,n);return c===null||c-e>s||e-c>r?null:c}free(t,e,n,s,r=.5){let a=this.floor(t,e,n,r);if(a===null)return null;if(s>0){let o=s*.707;for(let[c,l]of[[s,0],[-s,0],[0,s],[0,-s],[o,o],[-o,o],[o,-o],[-o,-o]])if(this.floor(t+c,a,n+l,.62,1)===null)return null}return a}step(t,e,n,s,r,a=.25){return this.free(t+s,e,n+r,a)}slide(t,e,n,s=.22){let r=Math.max(1,Math.ceil(Math.hypot(e,n)/.12)),a=t.y,o=!1;for(let c=0;c<r;c++){let l=e/r,h=n/r,f=this.free(t.x+l,a,t.z+h,s);if(f!==null){t.x+=l,t.z+=h,a=f,o=!0;continue}if(f=this.free(t.x+l,a,t.z,s),f!==null&&Math.abs(l)>1e-5){t.x+=l,a=f,o=!0;continue}if(f=this.free(t.x,a,t.z+h,s),f!==null&&Math.abs(h)>1e-5){t.z+=h,a=f,o=!0;continue}break}return o?a:null}drop(t,e,n){let s=this.col(t,n),r=null;if(s>=0)for(let a=this.o[s];a<this.o[s+1];a++){let o=this.y[a]*.1-17+.06;o<=e+.6&&(r=o)}if(r===null){let a=this.out(t,n);a!==null&&a<=e+.6&&(r=a)}return r}near(t,e,n,s=14,r=.25,a=60){for(let o=0;o<s;o+=.35){let c=o?Math.ceil(o*7):1;for(let l=0;l<c;l++){let h=l/c*6.2832,f=t+Math.cos(h)*o,u=n+Math.sin(h)*o,d=this.drop(f,e,u);if(d!==null&&e-d<a&&this.free(f,d,u,r)!==null)return{x:f,y:d,z:u}}}return null}spawn(t,e,n){let s=this.city.cls(t,e);if(s===1&&Math.random()<.9)return this.free(t,-.42,e,.3)===null?null:-.42;if(s!==5)return null;let r=this.col(t,e);if(r<0)return null;let a=[];for(let c=this.o[r];c<this.o[r+1];c++){let l=this.y[c]*.1-17+.06;Math.abs(l-(n-1.6))<6&&a.push(l)}if(!a.length)return null;let o=a[Math.random()*a.length|0];return this.free(t,o,e,.35)===null?null:o}};function mp(i,t){let e=`
let c,y,o,L;const NX=810,NZ=495;onmessage=e=>{const d=e.data;if(d.init){c=d.c;y=d.y;o=d.o;L=d.L;build();return}postMessage({id:d.id,...find(d)})};
let W,H,st,yy,N,cl;function build(){W=NX>>1;H=NZ>>1;st=new Uint32Array(W*H+1);let n=0;for(let i=0;i<W;i++)for(let j=0;j<H;j++){st[i*H+j]=n;const k=(i*2)*NZ+j*2;n+=o[k+1]-o[k]}st[W*H]=n;N=n;yy=new Int16Array(n);n=0;for(let i=0;i<W;i++)for(let j=0;j<H;j++){const k=(i*2)*NZ+j*2;for(let q=o[k];q<o[k+1];q++)yy[n++]=y[q]}
 cl=new Uint8Array(N);for(let i=1;i<W-1;i++)for(let j=1;j<H-1;j++){for(let q=st[i*H+j];q<st[i*H+j+1];q++){let m=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(a||b)if(nb(i+a,j+b,yy[q])>=0)m++;cl[q]=m}}}
function nb(i,j,h){if(i<0||j<0||i>=W||j>=H)return -1;const k=i*H+j;let r=-1,bd=4.5;for(let q=st[k];q<st[k+1];q++){const d=Math.abs(yy[q]-h);if(d<bd){bd=d;r=q}}return r}
function loc(p,R){const I=Math.floor((p[0]+6)/.4),J=Math.floor((p[2]+87)/.4),h=(p[1]+17)*10;let b=-1,bs=1e9,bi=0,bj=0;for(let a=-R;a<=R;a++)for(let e=-R;e<=R;e++){const i=I+a,j=J+e;if(i<0||j<0||i>=W||j>=H)continue;for(let q=st[i*H+j];q<st[i*H+j+1];q++){const s=Math.hypot(a,e)*.4+Math.abs(yy[q]-h)*.35+(8-cl[q])*.12;if(s<bs){bs=s;b=q;bi=i;bj=j}}}return b<0?null:[b,bi,bj]}
function find(d){const A=loc(d.a,14);if(!A)return{ok:0};const G=[];for(const t of d.b){const B=loc(t,t[3]||8);if(B)G.push(B)}if(!G.length)return{ok:0};const goal=new Map(G.map((g,i)=>[g[0],i]));
 const g=new Float32Array(N).fill(1e9),pr=new Int32Array(N).fill(-1),col=new Map();const lift=new Map();if(d.lift)for(const C of L){const ns=C.map(q=>[loc([q[1],q[2],q[3]],6),q[0]]).filter(q=>q[0]);for(const [n,l] of ns)lift.set(n[0],ns.map(q=>[q[0],q[1]]))}
 const hx=[],hk=[];const push=(k,f)=>{let i=hx.length;hx.push(k);hk.push(f);while(i){const p=i-1>>1;if(hk[p]<=f)break;hx[i]=hx[p];hk[i]=hk[p];i=p}hx[i]=k;hk[i]=f},pop=()=>{const r=hx[0],k=hx.pop(),f=hk.pop(),n=hx.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&hk[c+1]<hk[c])c++;if(hk[c]>=f)break;hx[i]=hx[c];hk[i]=hk[c];i=c}hx[i]=k;hk[i]=f}return r};
 const pi=new Uint16Array(N),pj=new Uint16Array(N),done=new Uint8Array(N);const h=(i,j,q)=>{let m=1e9;for(const [n,a,b] of G){const f=Math.abs(yy[n]-yy[q])*.1;let v=Math.hypot(a-i,b-j)*.4;if(!d.lift)v+=f*1.0;if(v<m)m=v}return m};
 g[A[0]]=0;pi[A[0]]=A[1];pj[A[0]]=A[2];push(A[0],h(A[1],A[2],A[0]));let end=-1,it=0;
 while(hx.length){const q=pop();if(done[q])continue;done[q]=1;it++;if(goal.has(q)){end=q;break}const i=pi[q],j=pj[q];
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const n=nb(i+a,j+b,yy[q]);if(n<0||done[n])continue;if(a&&b&&(nb(i+a,j,yy[q])<0||nb(i,j+b,yy[q])<0))continue;const dy=Math.abs(yy[n]-yy[q])*.1;const w=g[q]+(a&&b?.5657:.4)*(1+(8-cl[n])*.22)+dy*1.6;if(w<g[n]){g[n]=w;pr[n]=q;pi[n]=i+a;pj[n]=j+b;push(n,w+h(i+a,j+b,n))}}
  const e=lift.get(q);if(e)for(const [n] of e){if(done[n[0]])continue;const w=g[q]+22+Math.abs(yy[n[0]]-yy[q])*.1*.55;if(w<g[n[0]]){g[n[0]]=w;pr[n[0]]=q;pi[n[0]]=n[1];pj[n[0]]=n[2];push(n[0],w+h(n[1],n[2],n[0]))}}}
 if(end<0)return{ok:0,it};const P=[];for(let q=end;q>=0;q=pr[q])P.push([pi[q]*.4-5.8,yy[q]*.1-17+.06,pj[q]*.4-86.8]);P.reverse();let len=0;for(let i=1;i<P.length;i++){const e=Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]);if(e<3)len+=e}return{ok:1,p:P,len,goal:goal.get(end),it}}`,n=new Worker(URL.createObjectURL(new Blob([e],{type:"text/javascript"})));n.postMessage({init:1,c:i.c,y:i.y,o:i.o,L:t});let s=0,r=new Map;return n.onmessage=a=>{r.get(a.data.id)?.(a.data),r.delete(a.data.id)},(a,o,c=!0)=>new Promise(l=>{let h=++s;r.set(h,l),n.postMessage({id:h,a,b:o,lift:c})})}var wl="uniform mat4 viewMatrix,projectionMatrix;",Tl=class{constructor(t,e){this.scene=t,this.g=new Sn,t.add(this.g),this.rainOn=0,this.lan=[],this.sh=[];let n=this.N=9e3,s=new Ce;this.pp=new Float32Array(n*4),this.pc=new Float32Array(n*4);let r=new Ut(this.pp,4),a=new Ut(this.pc,4);r.setUsage(Ji),a.setUsage(Ji),s.setAttribute("position",r),s.setAttribute("aC",a),this.pts=new _a(s,new je({glslVersion:Ye,uniforms:{...it,uH:{value:900}},transparent:!0,depthWrite:!1,blending:si,blendSrc:Ri,blendDst:Ri,blendSrcAlpha:Ms,blendDstAlpha:Ln,vertexShader:`${xn}${wl}uniform float uH;in vec4 position;in vec4 aC;out vec4 c;void main(){c=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position.xyz,1.);gl_PointSize=clamp(position.w*uH*projectionMatrix[1][1]*.5/gl_Position.w,1.5,90.);}`,fragmentShader:`${xn}in vec4 c;layout(location=0) out vec4 o;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float k=c.a<0.?smoothstep(1.,.2,max(abs(q.x)*2.4,abs(q.y)*1.9))*(.55+.8*smoothstep(-.4,.5,q.y)):exp(-d*d*4.5);o=vec4(c.rgb*k,min(1.,k*4.));}`})),this.pts.frustumCulled=!1,this.pts.renderOrder=20,this.pts.visible=!1,this.g.add(this.pts),this.n=0;let o=5200,c=new Float32Array(o*2*4),l=3,h=()=>(l=l*16807%2147483647)/2147483647;for(let E=0;E<o;E++){let w=h(),R=h(),y=h(),T=h();for(let D=0;D<2;D++)c.set([w,R,y,D+T*.5],(E*2+D)*4)}let f=new Ce;f.setAttribute("position",new Ut(c,4)),this.rain=new ya(f,new je({glslVersion:Ye,uniforms:{...it,uRa:{value:.3}},transparent:!0,depthWrite:!1,blending:si,blendSrc:vs,blendDst:Ln,blendSrcAlpha:Ms,blendDstAlpha:Ms,vertexShader:`${xn}${wl}uniform float uTime,uOver;uniform vec3 uCam;in vec4 position;out float a;void main(){vec3 B=vec3(34.,24.,34.);vec3 p=position.xyz*B;p.y-=uTime*19.*(1.+fract(position.w*2.)*.3);p.x+=uTime*2.;p=mod(p-uCam+B*.5,B)-B*.5+uCam;p.y+=step(1.,position.w)*.62;p.x-=step(1.,position.w)*.065;a=smoothstep(17.,4.,length(p-uCam))*uOver;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`${xn}in float a;layout(location=0) out vec4 o;uniform vec3 uHor;uniform float uRa;void main(){o=vec4(uHor*1.5+.12,a*uRa);}`})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=21,this.g.add(this.rain),this.pathI=new zn(this.chevron(),new je({glslVersion:Ye,uniforms:{...it,uLen:{value:1}},transparent:!0,depthWrite:!1,depthTest:!0,blending:si,blendSrc:vs,blendDst:Ln,blendSrcAlpha:Ms,blendDstAlpha:Ln,vertexShader:`${xn}${wl}in vec3 position;in vec4 i0;in vec4 i1;out float s;out vec2 q;void main(){float c=cos(i0.w),n=sin(i0.w);vec3 p=position;q=position.xz;p=vec3(p.x*c+p.z*n,p.y+position.z*i1.y,-p.x*n+p.z*c)+i0.xyz;s=i1.x;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`${xn}in float s;in vec2 q;uniform float uTime,uNight;layout(location=0) out vec4 o;void main(){float w=.55+.45*sin(s*.9-uTime*5.);o=vec4(vec3(1.,.50,.09)*(1.1+1.6*w)*mix(1.2,1.,uNight),.92);}`}),null,900),this.pathI.o.renderOrder=8,this.pathI.o.visible=!1,this.g.add(this.pathI.o);let u=new li,d=[.85,.45,.05],p=[.35,.36,.38],x=(E,w,R,y,T,D,C,L)=>{let F=[y-E,T-w,D-R],V=Math.abs(F[1])>1;for(let[B,O]of[[-1,-1],[1,-1],[1,1],[-1,1]])V?u.box(E+B*C,w,R+O*C,.18,F[1],.18,d):u.box((E+y)/2,w+B*C,R+O*C,Math.abs(F[0]),.14,.14,d);for(let B=0;B<L;B++){let O=B/L,G=(B+1)/L;for(let Q of[-1,1])V?(u.quad([E-C,w+F[1]*O,R+Q*C],[E-C+.12,w+F[1]*O,R+Q*C],[E+C,w+F[1]*G,R+Q*C],[E+C-.12,w+F[1]*G,R+Q*C],d),u.quad([E+Q*C,w+F[1]*O,R-C],[E+Q*C,w+F[1]*O,R-C+.12],[E+Q*C,w+F[1]*G,R+C],[E+Q*C,w+F[1]*G,R+C-.12],d)):u.quad([E+F[0]*O,w-C,R+Q*C],[E+F[0]*O+.12,w-C,R+Q*C],[E+F[0]*G,w+C,R+Q*C],[E+F[0]*G-.12,w+C,R+Q*C],d)}},m=102,g=new li;{let E=u.p;x(0,0,0,0,m,0,.85,46)}u.box(0,m,1.9,1.5,2,1.4,[.8,.82,.85]),x(1,m+2.4,0,46,m+2.4,0,.6,30),x(-14,m+2.4,0,-1,m+2.4,0,.6,9),u.box(-12.5,m-.4,0,2.6,2.6,1.3,p),u.box(0,m+2,0,.5,8,.5,d),u.box(30,m-28,0,.05,30,.05,p),u.box(30,m-29,0,.5,.9,.5,d),this.crane=new zn(u.geo(),new je({glslVersion:Ye,uniforms:it,side:Be,vertexShader:Su,fragmentShader:wu}),null,3),this.crane.o.visible=!1,this.g.add(this.crane.o);let v=new Xs(2,2).rotateX(-Math.PI/2);this.blobs=[],this.blobM=new je({glslVersion:Ye,uniforms:it,transparent:!0,depthWrite:!1,blending:si,blendSrc:vs,blendDst:Ln,blendSrcAlpha:Ms,blendDstAlpha:Ln,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`${xn}${wl}in vec3 position;in vec4 i0;in vec4 i1;in vec2 aZ;out vec2 q;out vec3 P;void main(){q=position.xz;float c=cos(i0.w),s=sin(i0.w);vec2 p=position.xz*aZ*i1.z;P=vec3(p.x*c+p.y*s,.02,-p.x*s+p.y*c)+i0.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`${xn}in vec2 q;in vec3 P;layout(location=0) out vec4 o;void main(){vec2 a=abs(q);float d=length(max(a-.55,0.)/.45);o=vec4(0.,0.,0.,.62*smoothstep(1.,.0,d));}`});let b=(E,w,R)=>{let y=new ii;y.setAttribute("position",v.getAttribute("position")),y.setIndex(v.index),y.setAttribute("i0",E.a[0]),y.setAttribute("i1",E.a[1]);let T=new Float32Array(8);for(let C=0;C<4;C++)T[C*2]=w,T[C*2+1]=R;y.setAttribute("aZ",new Ut(T,2));let D=new Se(y,this.blobM);D.frustumCulled=!1,D.renderOrder=3,D.matrixAutoUpdate=!1,this.g.add(D),this.blobs.push([D,E])},_=e.vi;b(_.car,1.25,2.6),b(_.suv,1.3,2.8),b(_.taxi,1.25,2.6),b(_.bus,1.6,6.4),b(_.moto,.5,1.15),b(_.moto2,.5,1.15);for(let E of e.pi)b(E,.38,.38);this.addBlob=b}chevron(){let t=new ii,e=[[-.2,-.16],[0,.06],[0,.24],[-.2,.02],[.2,-.16],[.2,.02]];return t.setAttribute("position",new Ut(new Float32Array(e.flatMap(n=>[n[0],0,n[1]])),3)),t.setIndex([0,3,1,1,3,2,1,2,4,4,2,5]),t}setPath(t){let e=this.pathI;if(e.begin(),t){let n=0,s=.7;for(let r=1;r<t.length;r++){let a=t[r-1],o=t[r],c=o[0]-a[0],l=o[1]-a[1],h=o[2]-a[2],f=Math.hypot(c,h);if(!(f>3||f<1e-4)){for(;s<f;){let u=s/f;e.add(a[0]+c*u,a[1]+l*u+.09,a[2]+h*u,Math.atan2(c,h),n+s,l/f,0,0),s+=.75}s-=f,n+=f}}}e.end()}cranes(t,e,n){let s=this.crane;if(s.begin(),t&&n>60&&n<905){let r=Math.min(1,(n-60)/40);s.add(58,-1-102*(1-r),-8,e,.2,0,1,0),s.add(150,-1-102*(1-r),-52,-e*.8+2,.2,0,1,0)}s.end()}lanterns(t,e){for(let n=0;n<56;n++){let s=Math.random()*6.28,r=6+Math.random()*46;this.lan.push({x:t.x+e.x*34+Math.cos(s)*r,y:Math.max(-.4,Math.min(t.y-2,30))-Math.random()*7,z:t.z+e.z*34+Math.sin(s)*r,v:1.2+Math.random()*1.3,p:Math.random()*9,t:0,s:.55+Math.random()*.4})}this.lan.length>260&&this.lan.splice(0,this.lan.length-260)}fire(t,e){this.fw=t?{t:18,n:0}:null,this.snd=e}burst(t,e,n){let s=[[1,.35,.1],[1,.8,.3],[.3,.7,1],[.45,1,.45],[1,.4,.75],[.9,.95,1]],r=s[Math.random()*6|0],a=s[Math.random()*6|0],o=Math.random(),c=150+Math.random()*110|0,l=13+Math.random()*9;for(let h=0;h<c;h++){let f=Math.random()*2-1,u=Math.random()*6.283,d=Math.sqrt(1-f*f),p=l*(o<.35?1:.6+.45*Math.random()),x=[d*Math.cos(u),f,d*Math.sin(u)];o>.8&&(x=[Math.cos(u),(Math.random()-.5)*.12,Math.sin(u)]),this.sh.push({x:t,y:e,z:n,vx:x[0]*p,vy:x[1]*p,vz:x[2]*p,c:h%3?r:a,t:0,L:1.6+Math.random()*1.3,w:o>.35&&o<.5?1:0})}this.snd?.hit(60,.55,1.4)}update(t,e,n,s){this.pts.material.uniforms.uH.value=s,this.rain.material.uniforms.uRa.value=Math.min(.95,s*42e-5);let r=0,a=this.pp,o=this.pc,c=(l,h,f,u,d,p,x,m)=>{r>=this.N||(a[r*4]=l,a[r*4+1]=h,a[r*4+2]=f,a[r*4+3]=u,o[r*4]=d,o[r*4+1]=p,o[r*4+2]=x,o[r*4+3]=m,r++)};for(let l=this.lan.length-1;l>=0;l--){let h=this.lan[l];if(h.t+=t,h.y+=h.v*t,h.x+=(Math.sin(n*.35+h.p)*.35+.5)*t,h.z+=Math.cos(n*.3+h.p*2)*.3*t,h.y>240||h.t>140){this.lan.splice(l,1);continue}let f=(.85+.15*Math.sin(n*7+h.p*5))*Math.min(1,h.t*.6)*Math.min(1,(240-h.y)/60)*(.35+.9*it.uNight.value);c(h.x,h.y,h.z,h.s*1.5,3.4*f,1.35*f,.3*f,-1),c(h.x,h.y-.1,h.z,h.s*5,.16*f,.055*f,.012*f,1)}if(this.fw){if(this.fw.t-=t,this.fw.n-=t,this.fw.n<=0&&this.fw.t>1.5){this.fw.n=.28+Math.random()*.55;let l=Math.random()*6.28,h=Math.random()*70;this.sh.push({r:1,x:70+Math.cos(l)*h,y:-.4,z:-38+Math.sin(l)*h,vx:(Math.random()-.5)*6,vy:62+Math.random()*16,vz:(Math.random()-.5)*6,t:0,L:1.75+Math.random()*.5,c:[1,.7,.35]}),Math.random()<.4&&this.snd?.whistle()}this.fw.t<=0&&(this.fw=null)}for(let l=this.sh.length-1;l>=0;l--){let h=this.sh[l];if(h.t+=t,h.t>h.L){this.sh.splice(l,1),h.r&&this.burst(h.x,h.y,h.z);continue}let f=h.r?.15:1.35;h.vx*=1-f*t,h.vy=h.vy*(1-f*t*(h.r,1))-(h.r?14:5.5)*t,h.vz*=1-f*t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;let u=h.r?1:1-h.t/h.L,d=h.r?2:(h.w?Math.random()<.5?6:0:4.5)*u*u;if(c(h.x,h.y,h.z,h.r?.5:.62,h.c[0]*d,h.c[1]*d,h.c[2]*d,1),!h.r&&u>.25)for(let p=1;p<3;p++)c(h.x-h.vx*.035*p,h.y-h.vy*.035*p,h.z-h.vz*.035*p,.42,h.c[0]*d*.35/p,h.c[1]*d*.35/p,h.c[2]*d*.35/p,1)}if(this.pts.visible=r>0,this.n=r,r){let l=this.pts.geometry;l.setDrawRange(0,r);for(let h of["position","aC"]){let f=l.getAttribute(h);f.clearUpdateRanges(),f.addUpdateRange(0,r*4),f.needsUpdate=!0}}this.rain.visible=it.uOver.value>.15&&this.rainOn;for(let[l,h]of this.blobs)l.geometry.instanceCount=h.n,l.visible=h.n>0}};var Al=class{constructor(){this.on=!1,this.vol=.55}init(){if(this.c)return;let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=this.m=t.createGain();e.gain.value=0;let n=t.createDynamicsCompressor();e.connect(n).connect(t.destination);let s=this.rev=t.createConvolver(),r=t.sampleRate*3.2,a=t.createBuffer(2,r,t.sampleRate);for(let p=0;p<2;p++){let x=a.getChannelData(p);for(let m=0;m<r;m++)x[m]=(Math.random()*2-1)*Math.pow(1-m/r,2.6)}s.buffer=a;let o=t.createGain();o.gain.value=.34,s.connect(o).connect(e),this.mus=t.createGain(),this.mus.gain.value=.5,this.mus.connect(e),this.mus.connect(s);let c=t.createBuffer(1,t.sampleRate*4,t.sampleRate),l=c.getChannelData(0),h=0;for(let p=0;p<l.length;p++)h=(h+.02*(Math.random()*2-1))/1.02,l[p]=h*3.2;this.nb=c;let f=t.createBuffer(1,t.sampleRate*3,t.sampleRate),u=f.getChannelData(0);for(let p=0;p<u.length;p++)u[p]=Math.random()*2-1;this.wb=f;let d=(p,x,m,g)=>{let v=t.createBufferSource();v.buffer=p,v.loop=!0;let b=t.createBiquadFilter();b.type=x,b.frequency.value=m,b.Q.value=g;let _=t.createGain();return _.gain.value=0,v.connect(b).connect(_).connect(e),v.start(),{g:_.gain,f:b.frequency}};this.city=d(c,"lowpass",420,.4),this.wind=d(c,"bandpass",700,.6),this.rain=d(f,"highpass",2600,.3),this.rain2=d(c,"bandpass",1200,.5),this.room=d(c,"lowpass",190,.6),this.eng=d(c,"bandpass",95,2.2),this.next=t.currentTime+.2,this.bar=0,this.nb1=0}set(t){t&&this.init(),this.c&&(this.on=t,this.c.resume(),this.m.gain.setTargetAtTime(t?this.vol:0,this.c.currentTime,.5))}tone(t,e,n,s,r="sine",a=this.mus,o=0){let c=this.c,l=c.createOscillator(),h=c.createGain();l.type=r,l.frequency.value=t,l.detune.value=o,h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(s,e+Math.min(.02,n*.2)),h.gain.exponentialRampToValueAtTime(4e-4,e+n),l.connect(h).connect(a),l.start(e),l.stop(e+n+.05)}pad(t,e,n,s){let r=this.c;for(let a of[-6,5]){let o=r.createOscillator(),c=r.createGain(),l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=900,o.type="triangle",o.frequency.value=t,o.detune.value=a,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s,e+n*.35),c.gain.linearRampToValueAtTime(0,e+n),o.connect(l).connect(c).connect(this.mus),o.start(e),o.stop(e+n+.1)}}tick(t){if(!this.c||!this.on)return;let e=this.c.currentTime;this.next<e-.6&&(this.next=e+.1);let n=(r,a,o=.8)=>r.setTargetAtTime(a,e,o),s=t.indoor;for(n(this.city.g,(t.near?.16:.05)*(1-s*.85)*(1-t.night*.35)),n(this.wind.g,Math.min(.2,.01+Math.max(0,t.y-15)*.0016)*(1-s)),n(this.rain.g,t.rain*(s?.012:.055)),n(this.rain2.g,t.rain*(s?.05:.16)),n(this.room.g,s*.12),n(this.eng.g,t.drive?.1+Math.min(.22,t.speed*.016):0,.15),n(this.eng.f,70+t.speed*9,.12);this.next<e+.35;){let r=t.night>.5,a=r?1.15:.86,o=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]][this.bar%4],c=r?146.83:174.61,l=p=>c*Math.pow(2,p/12),h=this.nb1%4;h===0&&o.forEach((p,x)=>this.pad(l(p)*(x?1:.5),this.next,a*4.3,.035));let f=[0,2,4,7,9,12,14,16,19],u=Math.sin(this.nb1*12.9898+this.bar*78.233)*43758.5,d=u-Math.floor(u);if(d>.3){let p=f[Math.floor(d*37)%f.length]+12;this.tone(l(p),this.next+(d>.7?a/2:0),2.6,.05,"sine"),this.tone(l(p)*2.001,this.next+(d>.7?a/2:0),1.2,.013,"sine")}!r&&h%2===1&&d<.8&&this.tone(l(o[h%4]+12),this.next+a*.5,1.4,.022,"triangle"),this.next+=a,++this.nb1%4===0&&this.bar++}}hit(t=90,e=.5,n=.5){if(!this.on)return;let s=this.c,r=s.currentTime,a=s.createBufferSource();a.buffer=this.wb;let o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(t*14,r),o.frequency.exponentialRampToValueAtTime(t,r+n);let c=s.createGain();c.gain.setValueAtTime(e,r),c.gain.exponentialRampToValueAtTime(.001,r+n),a.connect(o).connect(c),c.connect(this.m),c.connect(this.rev),a.start(r),a.stop(r+n)}whistle(){if(!this.on)return;let t=this.c,e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(1500,e+1.1),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.016,e+.2),s.gain.linearRampToValueAtTime(0,e+1.1),n.connect(s).connect(this.m),n.start(e),n.stop(e+1.2)}ding(t){if(!this.on)return;let e=this.c.currentTime;this.tone(t?880:660,e,1.2,.1,"sine",this.m),this.tone(t?1175:523,e+.18,1.4,.08,"sine",this.m)}drop(){if(!this.on)return;let t=this.c.currentTime;this.tone(620+Math.random()*300,t,.35,.06,"sine",this.m),this.tone(1240,t+.05,.2,.02,"sine",this.m)}step(t){this.on&&this.hit(t?160:100,.035,.09)}horn(){if(!this.on)return;let t=this.c.currentTime;for(let e of[392,494])this.tone(e,t,.45,.07,"square",this.m)}};var El={brand:["Nh\xE0 v\u0103n h\xF3a Thanh ni\xEAn","Youth Cultural House"],sub:["M\xF4 h\xECnh BIM t\u01B0\u01A1ng t\xE1c, s\u1ED1 4 Ph\u1EA1m Ng\u1ECDc Th\u1EA1ch","Interactive BIM model, 4 Pham Ngoc Thach"],title:["Nh\xE0 v\u0103n h\xF3a Thanh ni\xEAn","Youth Cultural House"],lead:["Bay, \u0111i b\u1ED9 v\xE0 l\xE1i xe quanh c\xF4ng tr\xECnh 21 t\u1EA7ng \u0111ang \u0111\u01B0\u1EE3c x\xE2y \u1EDF trung t\xE2m TP.HCM. M\u1ED7i b\u1EE9c t\u01B0\u1EDDng, b\u1EADc thang, bu l\xF4ng \u0111\u1EC1u l\u1EA5y t\u1EEB m\xF4 h\xECnh Revit c\u1EE7a \u0111\u1ED3 \xE1n.","Fly, walk and drive around the 21-storey building now rising in central Ho Chi Minh City. Every wall, stair and bolt comes from the project\u2019s Revit model."],enter:["B\u01B0\u1EDBc v\xE0o","Enter"],enterMute:["V\xE0o kh\xF4ng c\xF3 ti\u1EBFng","Enter without sound"],foot:["Trang nghi\xEAn c\u1EE9u, h\u1ECDc t\u1EADp, kh\xF4ng ph\u1EA3i trang ch\xEDnh th\u1EE9c c\u1EE7a d\u1EF1 \xE1n. B\u1EA3n \u0111\u1ED3 n\u1EC1n: d\u1EEF li\u1EC7u \xA9 nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p OpenStreetMap.","A study project, not the official project website. Base map data \xA9 OpenStreetMap contributors."],fly:["Bay","Fly"],walk:["\u0110i b\u1ED9","Walk"],drive:["L\xE1i xe","Drive"],tour:["D\u1EA1o t\u1EF1 \u0111\u1ED9ng","Auto tour"],lantern:["Th\u1EA3 \u0111\xE8n tr\u1EDDi","Release sky lanterns"],fire:["Ph\xE1o hoa","Fireworks"],breathe:["Th\u1EDF ch\u1EADm","Slow breathing"],rain:["M\u01B0a","Rain"],sound:["\xC2m thanh","Sound"],photo:["\u1EA2nh n\xE9t","Sharp photo"],share:["Ch\xE9p li\xEAn k\u1EBFt g\xF3c nh\xECn","Copy link to this view"],set:["T\xF9y ch\u1EC9nh","Settings"],floors:["T\u1EA7ng","Floors"],layers:["L\u1EDBp","Layers"],explode:["Bung t\u1EA7ng","Explode"],build:["Thi c\xF4ng","Build"],measure:["\u0110o","Measure"],search:["T\xECm ph\xF2ng","Find room"],info:["H\u1ED3 s\u01A1","Dossier"],prev:["\u0110i\u1EC3m tr\u01B0\u1EDBc","Previous"],next:["\u0110i\u1EC3m sau","Next"],list:["Danh s\xE1ch","List"],inside:["V\xE0o trong ph\xF2ng","Go inside"],outside:["Ra ngo\xE0i","Go outside"],close:["\u0110\xF3ng","Close"],loading:["\u0110ang t\u1EA3i m\xF4 h\xECnh","Loading the model"],opening:["\u0110ang m\u1EDF m\xF4 h\xECnh","Opening the model"],sndOn:["B\u1EADt ti\u1EBFng","Turn sound on"],sndYes:["\u0110\xE3 b\u1EADt ti\u1EBFng","Sound is on"],loa:["B\u1EA5m n\xFAt loa \u1EDF c\u1ED9t b\xEAn ph\u1EA3i \u0111\u1EC3 b\u1EADt ti\u1EBFng","Use the speaker button on the right for sound"],ready:["S\u1EB5n s\xE0ng","Ready"],skip:["B\u1EA5m \u0111\u1EC3 b\u1ECF qua \u0111o\u1EA1n bay","Click to skip the flight"],floor:["T\u1EA7ng","Level"],area:["Di\u1EC7n t\xEDch","Area"],elev:["Cao \u0111\u1ED9","Elevation"],dawn:["R\u1EA1ng \u0111\xF4ng","Dawn"],sunrise:["B\xECnh minh","Sunrise"],morning:["Bu\u1ED5i s\xE1ng","Morning"],noon:["Gi\u1EEFa tr\u01B0a","Midday"],after:["Bu\u1ED5i chi\u1EC1u","Afternoon"],golden:["Gi\u1EDD v\xE0ng","Golden hour"],sunset:["Ho\xE0ng h\xF4n","Sunset"],dusk:["Ch\u1EA1ng v\u1EA1ng","Dusk"],night:["Bu\u1ED5i t\u1ED1i","Night"],late:["\u0110\xEAm khuya","Late night"],sName:["T\xEAn khu v\u1EF1c","Place names"],sMap:["B\u1EA3n \u0111\u1ED3","Map"],sFog:["S\u01B0\u01A1ng m\xF9","Haze"],sPeople:["Ng\u01B0\u1EDDi \u0111i b\u1ED9","Pedestrians"],sCars:["Xe c\u1ED9","Traffic"],sQ:["Ch\u1EA5t l\u01B0\u1EE3ng","Quality"],qA:["T\u1EF1 \u0111\u1ED9ng","Auto"],qU:["4K","4K"],qI:["V\u1EBD %a, hi\u1EC7n %b \u0111i\u1EC3m \u1EA3nh b\u1EB1ng %c.","Drawing %a, showing %b pixels on %c."],gT:["\u0110ang ch\u1EA1y b\u1EB1ng chip \u0111\u1ED3 h\u1ECDa t\xEDch h\u1EE3p","Running on integrated graphics"],gA:["Tr\xECnh duy\u1EC7t \u0111ang v\u1EBD b\u1EB1ng %. H\xECnh v\u1EABn n\xE9t khi d\u1EEBng l\u1EA1i, nh\u01B0ng di chuy\u1EC3n k\xE9m m\u01B0\u1EE3t h\u01A1n card r\u1EDDi.","The browser is drawing with %. The picture is sharp when you stop, but movement is less smooth than on a dedicated card."],gB:["\u0110\xF3ng trang n\xE0y r\u1ED3i m\u1EDF b\u1EB1ng t\u1EC7p \u201CMo-ban-4K.cmd\u201D n\u1EB1m c\xF9ng th\u01B0 m\u1EE5c \u0111\u1EC3 d\xF9ng card r\u1EDDi.","Close this page and open \u201CMo-ban-4K.cmd\u201D in the same folder to use the dedicated card."],gC:["N\u1EBFu m\xE1y c\xF3 card r\u1EDDi: m\u1EDF C\xE0i \u0111\u1EB7t Windows > H\u1EC7 th\u1ED1ng > M\xE0n h\xECnh > \u0110\u1ED3 h\u1ECDa, ch\u1ECDn tr\xECnh duy\u1EC7t n\xE0y r\u1ED3i ch\u1ECDn Hi\u1EC7u su\u1EA5t cao.","If this computer has a dedicated card: open Windows Settings > System > Display > Graphics, pick this browser and choose High performance."],hetNho:["Thi\u1EBFt b\u1ECB h\u1EBFt b\u1ED9 nh\u1EDB \u0111\u1ED3 h\u1ECDa. H\xE3y \u0111\xF3ng b\u1EDBt th\u1EBB tr\xECnh duy\u1EC7t r\u1ED3i t\u1EA3i l\u1EA1i trang.","The device ran out of graphics memory. Close some browser tabs, then reload."],taiLai:["T\u1EA3i l\u1EA1i","Reload"],gX:["\u0110\xE3 hi\u1EC3u","Got it"],qH:["Cao","High"],qM:["V\u1EEBa","Medium"],qL:["Ti\u1EBFt ki\u1EC7m","Battery saver"],sPng:["L\u01B0u \u1EA3nh PNG","Save PNG"],sFull:["To\xE0n m\xE0n h\xECnh","Full screen"],sHide:["\u1EA8n giao di\u1EC7n","Hide interface"],sLang:["Ng\xF4n ng\u1EEF","Language"],sDate:["Ng\xE0y xem n\u1EAFng","Date for sunlight"],sSens:["\u0110\u1ED9 nh\u1EA1y xoay","Look sensitivity"],keys:["Ph\xEDm t\u1EAFt: W A S D ho\u1EB7c m\u0169i t\xEAn \u0111\u1EC3 di chuy\u1EC3n, gi\u1EEF Shift \u0111\u1EC3 \u0111i nhanh, k\xE9o chu\u1ED9t \u0111\u1EC3 nh\xECn, b\u1EA5m v\xE0o s\xE0n \u0111\u1EC3 t\u1EDBi \u0111\xF3. Ph\xEDm [ v\xE0 ] \u0111\u1ED5i gi\u1EDD, 1 2 3 \u0111\u1ED5i ch\u1EBF \u0111\u1ED9, H \u1EA9n giao di\u1EC7n, Esc \u0111\xF3ng b\u1EA3ng.","Keys: W A S D or arrows to move, hold Shift to go faster, drag to look, click the floor to walk there. [ and ] change the time, 1 2 3 switch mode, H hides the interface, Esc closes panels."],bIn:["H\xEDt v\xE0o","Breathe in"],bHold:["Gi\u1EEF h\u01A1i","Hold"],bOut:["Th\u1EDF ra","Breathe out"],hideHint:["Hi\u1EC7n giao di\u1EC7n","Show interface"],allF:["Hi\u1EC7n to\xE0n b\u1ED9","Show everything"],floorHelp:["Ch\u1ECDn m\u1ED9t t\u1EA7ng \u0111\u1EC3 c\u1EAFt ngang v\xE0 nh\xECn v\xE0o trong. Thanh ngang l\xE0 b\u1EC1 r\u1ED9ng th\u1EADt c\u1EE7a t\u1EA7ng \u0111\xF3.","Pick a level to cut the building and look inside. Each bar shows that level\u2019s real width."],enterF:["\u0110i b\u1ED9 trong t\u1EA7ng n\xE0y","Walk on this level"],lHelp:["M\u1ED7i nh\xF3m c\xF3 ba tr\u1EA1ng th\xE1i: hi\u1EC7n, xuy\xEAn th\u1EA5u, \u1EA9n.","Each group can be shown, see-through or hidden."],on:["Hi\u1EC7n","Show"],xray:["Xuy\xEAn","X-ray"],off:["\u1EA8n","Hide"],p0:["\u0110\u1EA7y \u0111\u1EE7","Everything"],p1:["K\u1EBFt c\u1EA5u","Structure"],p2:["Th\xE9p v\xE0 bu l\xF4ng","Steel & bolts"],p3:["X-quang","X-ray"],p4:["N\u1ED9i th\u1EA5t","Interiors"],p5:["V\u1ECF c\xF4ng tr\xECnh","Envelope"],xHelp:["N\xE2ng c\xE1c t\u1EA7ng t\xE1ch kh\u1ECFi nhau \u0111\u1EC3 th\u1EA5y b\xEAn trong t\u1EEBng t\u1EA7ng.","Lift the floors apart to see inside each one."],xDist:["Kho\u1EA3ng t\xE1ch","Separation"],loadIn:["\u0110ang t\u1EA3i ph\u1EA7n b\xEAn trong","Loading interiors"],bHelp:["Tr\xECnh t\u1EF1 minh ho\u1EA1 do \u0111\u1ED3 \xE1n s\u1EAFp theo lo\u1EA1i c\u1EA5u ki\u1EC7n v\xE0 cao \u0111\u1ED9, tr\u1EA3i tr\xEAn 1.000 ng\xE0y k\u1EC3 t\u1EEB 19/12/2025. Kh\xF4ng ph\u1EA3i ti\u1EBFn \u0111\u1ED9 c\u1EE7a nh\xE0 th\u1EA7u.","An illustrative sequence built from element type and level over 1,000 days from 19 Dec 2025. It is not the contractor\u2019s schedule."],play:["Ch\u1EA1y","Play"],pause:["D\u1EEBng","Pause"],day:["Ng\xE0y","Day"],mHelp:["B\u1EA5m hai \u0111i\u1EC3m tr\xEAn c\xF4ng tr\xECnh \u0111\u1EC3 \u0111o kho\u1EA3ng c\xE1ch. B\u1EA5m ti\u1EBFp \u0111\u1EC3 \u0111o \u0111o\u1EA1n m\u1EDBi.","Click two points on the building to measure. Keep clicking for new segments."],clear:["Xo\xE1 h\u1EBFt","Clear"],sPh:["T\xEAn ph\xF2ng, v\xED d\u1EE5: th\u01B0 vi\u1EC7n, h\u1ED9i tr\u01B0\u1EDDng","Room name, e.g. th\u01B0 vi\u1EC7n, h\u1ED9i tr\u01B0\u1EDDng"],go:["\u0110\u1EBFn ngay","Go now"],route:["Ch\u1EC9 \u0111\u01B0\u1EDDng","Directions"],exit:["L\u1ED1i tho\xE1t g\u1EA7n nh\u1EA5t","Nearest exit"],noRoom:["Kh\xF4ng c\xF3 ph\xF2ng n\xE0o kh\u1EDBp. Th\u1EED g\xF5 ng\u1EAFn h\u01A1n, v\xED d\u1EE5 \u201Cl\u1EDBp\u201D.","No room matches. Try a shorter word such as \u201Cl\u1EDBp\u201D."],routing:["\u0110ang t\xECm \u0111\u01B0\u1EDDng","Finding a route"],noRoute:["Kh\xF4ng t\xECm \u0111\u01B0\u1EE3c \u0111\u01B0\u1EDDng \u0111i t\u1EDBi \u0111\xF3 t\u1EEB ch\u1ED7 \u0111ang \u0111\u1EE9ng.","No walkable route from here."],follow:["\u0110i theo \u0111\u01B0\u1EDDng","Follow route"],stop:["D\u1EEBng","Stop"],lift:["D\xF9ng thang m\xE1y","Use lifts"],liftT:["Thang m\xE1y","Lift"],cat:["Lo\u1EA1i","Category"],fam:["H\u1ECD","Family"],typ:["Ki\u1EC3u","Type"],vol:["Th\u1EC3 t\xEDch","Volume"],len:["Chi\u1EC1u d\xE0i","Length"],mark:["K\xFD hi\u1EC7u","Mark"],mat:["V\u1EADt li\u1EC7u","Material"],src:["Ngu\u1ED3n b\u1EA3n v\u1EBD","Drawing source"],note:["Ghi ch\xFA trong m\xF4 h\xECnh","Notes in the model"],hideEl:["\u1EA8n c\u1EA5u ki\u1EC7n","Hide element"],onlyG:["Ch\u1EC9 xem nh\xF3m n\xE0y","Isolate group"],flyEl:["Bay t\u1EDBi","Fly to"],unhide:["Hi\u1EC7n l\u1EA1i","Unhide"],copied:["\u0110\xE3 ch\xE9p li\xEAn k\u1EBFt c\u1EE7a g\xF3c nh\xECn n\xE0y","Link to this view copied"],saved:["\u0110\xE3 l\u01B0u \u1EA3nh","Photo saved"],accum:["\u0110ang ch\u1EE5p, gi\u1EEF y\xEAn","Taking the photo, hold still"],noWalk:["Ch\u1ED7 n\xE0y kh\xF4ng \u0111\u1EE9ng \u0111\u01B0\u1EE3c, \u0111\xE3 \u0111\u01B0a b\u1EA1n t\u1EDBi ch\u1ED7 g\u1EA7n nh\u1EA5t","You cannot stand there, moved to the nearest spot"],inBuild:["\u0110\u01B0\u1EDDng \u0111ang m\u1EDF","Route shown"],car:["\xD4 t\xF4","Car"],moto:["Xe m\xE1y","Motorbike"],auto:["T\u1EF1 l\xE1i","Autopilot"],camV:["\u0110\u1ED5i g\xF3c nh\xECn","Change view"],gas:["Ga","Go"],brake:["Phanh","Brake"],driveHint:["W \u0111\u1EC3 ch\u1EA1y, S \u0111\u1EC3 l\xF9i, A D \u0111\u1EC3 r\u1EBD. C\xF3 th\u1EC3 ch\u1EA1y xu\u1ED1ng h\u1EA7m b\u1EB1ng ram d\u1ED1c.","W to go, S to reverse, A D to steer. You can drive down the ramps to the basements."],driveTouch:["Gi\u1EEF Ga \u0111\u1EC3 ch\u1EA1y, k\xE9o c\u1EA7n tr\xF2n \u0111\u1EC3 r\u1EBD.","Hold Go to drive, drag the stick to steer."],tourOn:["D\u1EA1o t\u1EF1 \u0111\u1ED9ng: b\u1EA5m v\xE0o khung h\xECnh \u0111\u1EC3 d\u1EEBng","Auto tour: click the view to stop"],ripple:["",""]},Rs=[["K\u1EBFt c\u1EA5u b\xEA t\xF4ng","Concrete structure"],["K\u1EBFt c\u1EA5u th\xE9p","Steel structure"],["T\u01B0\u1EDDng v\xE0 ho\xE0n thi\u1EC7n","Walls & finishes"],["S\xE0n ho\xE0n thi\u1EC7n","Floor finishes"],["Tr\u1EA7n","Ceilings"],["M\u1EB7t d\u1EF1ng v\xE0 m\xE1i","Facade & roof"],["C\u1EEDa","Doors"],["Thang v\xE0 lan can","Stairs & railings"],["N\u1ED9i th\u1EA5t","Furniture"],["Thi\u1EBFt b\u1ECB","Equipment"],["C\xE2y xanh, c\u1EA3nh quan","Planting & landscape"],["B\xE3i \u0111\u1ED7 xe","Parking"]],gp=[[0,"Chu\u1EA9n b\u1ECB m\u1EB7t b\u1EB1ng","Site preparation"],[15,"T\u01B0\u1EDDng v\xE2y","Diaphragm walls"],[70,"C\u1ECDc khoan nh\u1ED3i","Bored piles"],[235,"K\u1EBFt c\u1EA5u b\u1ED1n t\u1EA7ng h\u1EA7m","Four basement levels"],[385,"K\u1EBFt c\u1EA5u ph\u1EA7n th\xE2n","Superstructure"],[416,"K\u1EBFt c\u1EA5u ph\u1EA7n th\xE2n, khung th\xE9p h\u1ED9i tr\u01B0\u1EDDng","Superstructure, auditorium steel frame"],[506,"Th\xE2n, t\u01B0\u1EDDng v\xE0 m\u1EB7t d\u1EF1ng","Superstructure, walls and facade"],[620,"M\u1EB7t d\u1EF1ng v\xE0 ho\xE0n thi\u1EC7n","Facade and finishes"],[740,"Ho\xE0n thi\u1EC7n v\xE0 c\u01A1 \u0111i\u1EC7n","Finishes and services"],[880,"B\xE3i xe, l\xE1t s\xE2n, n\u1ED9i th\u1EA5t","Parking, paving and furniture"],[930,"C\xE2y xanh, s\xE2n v\u01B0\u1EDDn","Planting and gardens"],[985,"Ho\xE0n th\xE0nh","Completion"]],Le=(i,t)=>`<a href="${i}" target="_blank" rel="noopener">${t}</a>`,te={bdt:"https://baodautu.vn/tphcm-khoi-cong-du-an-nha-van-hoa-thanh-nien-2240-ty-dong-d463923.html",tp:"https://tienphong.vn/khoi-cong-du-an-nha-van-hoa-thanh-nien-25-tang-tai-trung-tam-tphcm-post1806054.html",tp2:"https://tienphong.vn/post-1826670.html",vtc:"https://vtcnews.vn/khoi-cong-du-an-nha-van-hoa-thanh-nien-hon-2-240-ty-dong-tren-dat-vang-tp-hcm-ar993800.html",tt:"https://tuoitre.vn/khoi-cong-nha-van-hoa-thanh-nien-tp-hcm-cong-trinh-tuoi-tre-cho-mong-20251220103602959.htm",ash:"https://ashui.com/awards/nha-van-hoa-thanh-nien-tphcm-cpg-viet-nam/",nag:"https://nagecco.com/index.php/nha-van-hoa-thanh-nien.html",plo:"https://plo.vn/chiem-nguong-phoi-canh-hien-dai-nang-dong-cua-nha-van-hoa-thanh-nien-nghin-ti-o-tphcm-post887036.html",cc1:"https://www.cc1.vn/2025/12/19/cc1-tham-gia-thi-cong-nha-van-hoa-thanh-nien-25-tang-giua-trung-tam-tp-hcm.html",tvnd:"https://thuviennhadat.vn/bat-dong-san/nha-van-hoa-thanh-nien-tphcm-moi-o-dau-28988.html",wiki:"https://vi.wikipedia.org/wiki/Nh%C3%A0_V%C4%83n_h%C3%B3a_Thanh_ni%C3%AAn_Th%C3%A0nh_ph%E1%BB%91_H%E1%BB%93_Ch%C3%AD_Minh",nd:"https://en.wikipedia.org/wiki/Notre-Dame_Cathedral_Basilica_of_Saigon",osm:"https://www.openstreetmap.org/copyright",cen:"https://www.skyscrapercenter.com/building/centec-tower/46873",dia:"https://en.wikipedia.org/wiki/Diamond_Plaza",mp:"https://www.mapletreelogisticstrust.com/All-Properties/MIPL/Vietnam/mPlaza-Saigon.aspx",jw:"https://ttrweekly.com/site/2024/09/jw-marriott-unveils-first-hotel-in-hcmc",onest:"https://github.com/simpals/onest",three:"https://threejs.org"},Tu=i=>`<table class="bs">${i.map(([t,e])=>`<tr><th scope="row">${t}</th><td>${e}</td></tr>`).join("")}</table>`,Au=[{k:["T\u1ED5ng quan","Overview"],h:i=>i?`<h2>A torch and a lotus in the heart of the city</h2><p>The stacked, planted tower stands for a torch. The curved shell of the auditorium stands for a lotus. ${Le(te.ash,"CPG Vietnam")} designed the architecture and ${Le(te.nag,"NAGECCO")} the structure and services.</p><p>The building replaces the old Youth Cultural House at 4 Pham Ngoc Thach, founded in 1975. It adds a fence-free plaza, a multipurpose auditorium, a library, classrooms, a start-up floor and a youth museum.</p>`+Tu([["Site area","14,344.57 m\xB2"],["Gross floor area","93,505.77 m\xB2"],["Coverage","40%"],["Storeys","21 above ground, 4 basements"],["Height","84.15 m"],["Investment",`about VND 2,240 billion, city budget (${Le(te.bdt,"B\xE1o \u0110\u1EA7u t\u01B0")})`],["Contractors",`CC1, X\xE2y d\u1EF1ng s\u1ED1 5 and T\u1EADp \u0111o\xE0n 202 (${Le(te.cc1,"CC1")})`],["Programme",`1,000 days from 19 December 2025 (${Le(te.vtc,"VTC News")})`]])+"<p>Areas and height come from the design dossier. Press reports differ slightly on site and floor area.</p>":`<h2>B\xF3 \u0111u\u1ED1c v\xE0 hoa sen gi\u1EEFa trung t\xE2m th\xE0nh ph\u1ED1</h2><p>Kh\u1ED1i th\xE1p x\u1EBFp l\u1EDBp ph\u1EE7 c\xE2y xanh g\u1EE3i h\xECnh b\xF3 \u0111u\u1ED1c, v\u1ECF cong c\u1EE7a h\u1ED9i tr\u01B0\u1EDDng g\u1EE3i c\xE1nh sen. ${Le(te.ash,"CPG Vi\u1EC7t Nam")} thi\u1EBFt k\u1EBF ki\u1EBFn tr\xFAc, ${Le(te.nag,"NAGECCO")} thi\u1EBFt k\u1EBF k\u1EBFt c\u1EA5u v\xE0 c\u01A1 \u0111i\u1EC7n.</p><p>C\xF4ng tr\xECnh thay cho Nh\xE0 v\u0103n h\xF3a Thanh ni\xEAn c\u0169 \u1EDF s\u1ED1 4 Ph\u1EA1m Ng\u1ECDc Th\u1EA1ch, th\xE0nh l\u1EADp n\u0103m 1975. Khu m\u1EDBi c\xF3 qu\u1EA3ng tr\u01B0\u1EDDng kh\xF4ng h\xE0ng r\xE0o, h\u1ED9i tr\u01B0\u1EDDng \u0111a n\u0103ng, th\u01B0 vi\u1EC7n, l\u1EDBp h\u1ECDc, t\u1EA7ng kh\u1EDFi nghi\u1EC7p v\xE0 b\u1EA3o t\xE0ng thanh ni\xEAn.</p>`+Tu([["Di\u1EC7n t\xEDch \u0111\u1EA5t","14.344,57 m\xB2"],["T\u1ED5ng di\u1EC7n t\xEDch s\xE0n","93.505,77 m\xB2"],["M\u1EADt \u0111\u1ED9 x\xE2y d\u1EF1ng","40%"],["S\u1ED1 t\u1EA7ng","21 t\u1EA7ng n\u1ED5i, 4 t\u1EA7ng h\u1EA7m"],["Chi\u1EC1u cao","84,15 m"],["T\u1ED5ng m\u1EE9c \u0111\u1EA7u t\u01B0",`kho\u1EA3ng 2.240 t\u1EF7 \u0111\u1ED3ng, ng\xE2n s\xE1ch Th\xE0nh ph\u1ED1 (${Le(te.bdt,"B\xE1o \u0110\u1EA7u t\u01B0")})`],["Ch\u1EE7 \u0111\u1EA7u t\u01B0",`Ban Qu\u1EA3n l\xFD d\u1EF1 \xE1n \u0111\u1EA7u t\u01B0 x\xE2y d\u1EF1ng c\xE1c c\xF4ng tr\xECnh d\xE2n d\u1EE5ng v\xE0 c\xF4ng nghi\u1EC7p TP.HCM (${Le(te.tp,"Ti\u1EC1n Phong")})`],["Nh\xE0 th\u1EA7u",`Li\xEAn danh CC1, X\xE2y d\u1EF1ng s\u1ED1 5 v\xE0 T\u1EADp \u0111o\xE0n 202 (${Le(te.cc1,"CC1")})`],["Th\u1EDDi gian",`1.000 ng\xE0y t\u1EEB 19/12/2025 (${Le(te.vtc,"VTC News")})`]])+"<p>Di\u1EC7n t\xEDch v\xE0 chi\u1EC1u cao l\u1EA5y theo h\u1ED3 s\u01A1 thi\u1EBFt k\u1EBF. C\xE1c b\xE1o n\xEAu s\u1ED1 di\u1EC7n t\xEDch \u0111\u1EA5t v\xE0 s\xE0n ch\xEAnh nhau \u0111\xF4i ch\xFAt.</p>"},{k:["D\xF2ng th\u1EDDi gian","Timeline"],h:i=>`<h2>${i?"From 1975 to 2028":"T\u1EEB 1975 \u0111\u1EBFn 2028"}</h2><ul class="moc">`+(i?[["4 September 1975",`Founded at 4 Duy Tan, today Pham Ngoc Thach (${Le(te.wiki,"Wikipedia")}).`],["19 June 2025",`Decision 3031 approves the new project (${Le(te.tvnd,"Th\u01B0 Vi\u1EC7n Nh\xE0 \u0110\u1EA5t")}).`],["19 December 2025",`Groundbreaking (${Le(te.tt,"Tu\u1ED5i Tr\u1EBB")}).`],["14 March 2026",`The old venue closes temporarily for construction (${Le(te.tp2,"Ti\u1EC1n Phong")}).`],["2028","Planned completion after 1,000 days.",1]]:[["4/9/1975",`Th\xE0nh l\u1EADp t\u1EA1i s\u1ED1 4 Duy T\xE2n, nay l\xE0 Ph\u1EA1m Ng\u1ECDc Th\u1EA1ch (${Le(te.wiki,"Wikipedia")}).`],["19/6/2025",`Quy\u1EBFt \u0111\u1ECBnh 3031 ph\xEA duy\u1EC7t d\u1EF1 \xE1n x\xE2y m\u1EDBi (${Le(te.tvnd,"Th\u01B0 Vi\u1EC7n Nh\xE0 \u0110\u1EA5t")}).`],["19/12/2025",`Kh\u1EDFi c\xF4ng (${Le(te.tt,"Tu\u1ED5i Tr\u1EBB")}).`],["14/3/2026",`C\u01A1 s\u1EDF c\u0169 t\u1EA1m \u0111\xF3ng c\u1EEDa \u0111\u1EC3 thi c\xF4ng (${Le(te.tp2,"Ti\u1EC1n Phong")}).`],["2028","D\u1EF1 ki\u1EBFn ho\xE0n th\xE0nh sau 1.000 ng\xE0y.",1]]).map(([t,e,n])=>`<li${n?' class="sau"':""}><b>${t}</b><span>${e}</span></li>`).join("")+"</ul>"},{k:["C\xE1c t\u1EA7ng","Floors"],h:(i,t)=>`<h2>${i?"Usable room area by level":"Di\u1EC7n t\xEDch ph\xF2ng theo t\u1EA7ng"}</h2><p>${i?"Sum of the rooms in the model, excluding shafts. Click a level to look inside.":"C\u1ED9ng t\u1EEB c\xE1c ph\xF2ng c\xF3 trong m\xF4 h\xECnh, kh\xF4ng t\xEDnh gi\u1EBFng v\xE0 h\u1ED9p k\u1EF9 thu\u1EADt. B\u1EA5m m\u1ED9t t\u1EA7ng \u0111\u1EC3 nh\xECn v\xE0o b\xEAn trong."}</p><div class="cot" id="cot"></div>`},{k:["S\u1ED1 li\u1EC7u m\xF4 h\xECnh","Model data"],h:(i,t)=>`<h2>${i?"What is inside the Revit model":"Trong m\xF4 h\xECnh Revit c\xF3 g\xEC"}</h2><p>${i?"Counted directly from the project file used to build this page.":"\u0110\u1EBFm tr\u1EF1c ti\u1EBFp t\u1EEB t\u1EC7p d\u1EF1 \xE1n d\xF9ng \u0111\u1EC3 d\u1EF1ng trang n\xE0y."}</p>`+Tu(t)},{k:["\u1EA2nh m\xF4 h\xECnh","Model views"],h:i=>`<h2>${i?"Views from the model":"\u1EA2nh ch\u1EE5p t\u1EEB m\xF4 h\xECnh"}</h2><p>${i?"Taken from this 3D model. The designers\u2019 own renders are at":"Ch\u1EE5p th\u1EB3ng t\u1EEB m\xF4 h\xECnh 3D n\xE0y. Ph\u1ED1i c\u1EA3nh c\u1EE7a \u0111\u01A1n v\u1ECB thi\u1EBFt k\u1EBF c\xF3 t\u1EA1i"} ${Le(te.ash,i?"Ashui Awards (CPG Vietnam)":"Ashui Awards (CPG Vi\u1EC7t Nam)")}, ${Le(te.nag,"NAGECCO")} ${i?"and":"v\xE0"} ${Le(te.plo,"Ph\xE1p Lu\u1EADt TP.HCM")}.</p><div class="anh" id="anh"></div>`},{k:["Ngu\u1ED3n","Sources"],h:i=>`<h2>${i?"Sources and limits":"Ngu\u1ED3n v\xE0 gi\u1EDBi h\u1EA1n"}</h2><p>${i?"The building comes from the Revit model of the study project. The surrounding city is built from OpenStreetMap outlines.":"C\xF4ng tr\xECnh l\u1EA5y t\u1EEB m\xF4 h\xECnh Revit c\u1EE7a \u0111\u1ED3 \xE1n. Ph\u1ED1 xung quanh d\u1EF1ng theo ranh nh\xE0 v\xE0 tim \u0111\u01B0\u1EDDng c\u1EE7a OpenStreetMap."}</p><ul class="bao">`+[[te.bdt,"B\xE1o \u0110\u1EA7u t\u01B0",i?"groundbreaking, investment":"kh\u1EDFi c\xF4ng, t\u1ED5ng m\u1EE9c \u0111\u1EA7u t\u01B0"],[te.tp,"Ti\u1EC1n Phong",i?"owner, scale, plaza":"ch\u1EE7 \u0111\u1EA7u t\u01B0, quy m\xF4, qu\u1EA3ng tr\u01B0\u1EDDng"],[te.tp2,"Ti\u1EC1n Phong",i?"temporary closure":"t\u1EA1m \u0111\xF3ng c\u1EEDa c\u01A1 s\u1EDF c\u0169"],[te.vtc,"VTC News",i?"programme":"ti\u1EBFn \u0111\u1ED9, h\u1EA1ng m\u1EE5c"],[te.tt,"Tu\u1ED5i Tr\u1EBB",i?"groundbreaking ceremony":"l\u1EC5 kh\u1EDFi c\xF4ng"],[te.cc1,"CC1",i?"contractors":"li\xEAn danh nh\xE0 th\u1EA7u"],[te.ash,"Ashui Awards",i?"design idea, drawings":"\xFD t\u01B0\u1EDFng thi\u1EBFt k\u1EBF, b\u1EA3n v\u1EBD tr\xECnh b\xE0y"],[te.nag,"NAGECCO",i?"renders":"\u1EA3nh ph\u1ED1i c\u1EA3nh"],[te.plo,"Ph\xE1p Lu\u1EADt TP.HCM",i?"renders":"\u1EA3nh ph\u1ED1i c\u1EA3nh"],[te.wiki,"Wikipedia",i?"history":"l\u1ECBch s\u1EED"],[te.nd,"Wikipedia",i?"cathedral dimensions":"k\xEDch th\u01B0\u1EDBc Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0"],[te.cen,"Skyscraper Center",i?"height of Centec Tower":"chi\u1EC1u cao Centec Tower"],[te.dia,"Wikipedia","Diamond Plaza"],[te.mp,"Mapletree","mPlaza Saigon"],[te.jw,"TTR Weekly","JW Marriott"],[te.osm,"OpenStreetMap",i?"base map, ODbL licence":"b\u1EA3n \u0111\u1ED3 n\u1EC1n, gi\u1EA5y ph\xE9p ODbL"]].map(([t,e,n])=>`<li>${Le(t,e)}<small>${n}</small></li>`).join("")+`</ul><p style="margin-top:16px">${i?"Heights of neighbouring buildings without map data are estimates. Beyond about 900 m the blocks are generic. The construction sequence is illustrative. People, cars, sky lanterns and fireworks are added for atmosphere.":"Nh\xE0 l\xE2n c\u1EADn kh\xF4ng c\xF3 s\u1ED1 li\u1EC7u chi\u1EC1u cao th\xEC \u0111\u01B0\u1EE3c \u01B0\u1EDBc l\u01B0\u1EE3ng. Ngo\xE0i b\xE1n k\xEDnh kho\u1EA3ng 900 m l\xE0 kh\u1ED1i ph\u1ED1 minh ho\u1EA1. Tr\xECnh t\u1EF1 thi c\xF4ng ch\u1EC9 \u0111\u1EC3 tham kh\u1EA3o. Ng\u01B0\u1EDDi, xe, \u0111\xE8n tr\u1EDDi v\xE0 ph\xE1o hoa \u0111\u01B0\u1EE3c th\xEAm cho sinh \u0111\u1ED9ng."}</p><p>${i?"Built with":"D\u1EF1ng b\u1EB1ng"} ${Le(te.three,"three.js")} (MIT), meshoptimizer (MIT), ${i?"typeface":"ph\xF4ng ch\u1EEF"} ${Le(te.onest,"Onest")} (OFL).</p>`}],Eu=[["m1","M\u1EB7t ti\u1EC1n Ph\u1EA1m Ng\u1ECDc Th\u1EA1ch","Pham Ngoc Thach front","",[-20,3,16],[66,26,-36],15.6],["m2","G\xF3c Nguy\u1EC5n Th\u1ECB Minh Khai l\xFAc ch\u1EADp t\u1ED1i","From Nguyen Thi Minh Khai at dusk","",[-14,20,-92],[68,22,-34],18.35],["m3","H\u1ED9i tr\u01B0\u1EDDng v\xE0 th\xE1p ban ng\xE0y","Auditorium and tower by day","",[-36,21,26],[66,22,-38],15],["m4","Th\xE1p nh\xECn t\u1EEB g\xF3c Hai B\xE0 Tr\u01B0ng","Tower from the Hai Ba Trung corner","",[210,70,86],[98,35,-30],9],["m5","Nh\xECn t\u1EEB tr\xEAn cao","Aerial view","",[-130,118,96],[62,8,-34],16.4],["m6","To\xE0n khu nh\xECn t\u1EEB ph\xEDa Alexandre de Rhodes","The site from Alexandre de Rhodes","",[-95,48,62],[62,18,-36],16.6],["m7","Kh\xE1n ph\xF2ng ch\xEDnh","Main auditorium","","khangia"],["m8","Ph\xF2ng h\u1ECDp l\u1EDBn","Large meeting room","","hoplon"],["m9","Ph\xF2ng h\u1ECDc m\xE1y t\xEDnh t\u1EA7ng 16","Level 16 computer classroom","","lop16"],["m10","S\xE2n v\u01B0\u1EDDn t\u1EA7ng 13","Level 13 garden","","san13"]];var re=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,pn={logo:'<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M3 14c0 10 7 17 17 17V14z" fill="#edf4fa"/><path d="M3 14c0 7 4 12 10 14.500C10 24 9 19 9 14z" fill="#a9c4dc"/><path d="M23 31V6.500C23 4 25 3 27 3h5v28z" fill="#5ab8ff"/><path d="M23 13h9M23 19h9M23 25h9" stroke="#86cf74" stroke-width="2"/></svg>',fly:re('<path d="M3 13l18-8-6 16-3-7z"/>'),walk:re('<circle cx="13" cy="4.500" r="1.800"/><path d="M12 8l-3 4v3M12 8l3 3 3 .500M12 8l-1 6 3 3 1 4M11 14l-3 7"/>'),drive:re('<path d="M4 16v-4l2-5h12l2 5v4z"/><path d="M4 12h16M6 16v2.500M18 16v2.500"/><circle cx="7.500" cy="14" r=".6"/><circle cx="16.500" cy="14" r=".6"/>'),toancanh:re('<path d="M3 20h18M6 20V9l5-3v14M11 20V4h7v16"/>'),quangtruong:re('<path d="M12 21v-9M12 12c-5 1-7-2-7-5 4-1 7 1 7 5zM12 13c4 1 7-1 7-5-4-1-7 1-7 5zM5 21h14"/>'),khoide:re('<path d="M4 21V8l8-4 8 4v13M4 21h16M9 21v-7h6v7"/>'),hoitruong:re('<path d="M3 9c0 7 5 11 12 11V9zM15 9h6v11h-6M3 9h18"/>'),thuvien:re('<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>'),lamviec:re('<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>'),hoctap:re('<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5"/>'),truyenthong:re('<path d="M12 3c3 4 5 6 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3 0-6 1-9zM9 21h6"/>'),vuon:re('<path d="M5 20c0-9 5-14 15-15 0 9-5 14-13 13M5 20c2-5 5-8 9-10"/>'),ham:re('<path d="M3 5h18M6 5v14h12V5M9 9h6M9 13h6"/><path d="M12 16v5"/>'),pho:re('<path d="M8 3L4 21M16 3l4 18M12 4v3M12 11v3M12 18v3"/>'),tour:re('<circle cx="12" cy="12" r="9"/><path d="M10 8.500l6 3.500-6 3.500z"/>'),lantern:re('<path d="M8 4h8l2 11H6zM9 15l1 4h4l1-4M12 19v2"/>'),fire:re('<path d="M12 12V7M12 12l4-3M12 12l4 3M12 12v5M12 12l-4 3M12 12L8 9M12 3v1M20 7l-1 .6M20 17l-1-.6M12 20v1M4 17l1-.6M4 7l1 .6"/>'),breathe:re('<circle cx="12" cy="12" r="3.500"/><path d="M12 4a8 8 0 018 8M12 20a8 8 0 01-8-8"/>'),rain:re('<path d="M7 14a4 4 0 010-8 5.500 5.500 0 0110.500 1.500A3.300 3.300 0 0117 14zM8 17l-1 3M12.500 17l-1 3M17 17l-1 3"/>'),sound:re('<path d="M4 10v4h3l5 4V6L7 10zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/>'),photo:re('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'),share:re('<path d="M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1"/>'),set:re('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),floors:re('<path d="M12 3l9 4.500-9 4.500-9-4.500zM3 12l9 4.500 9-4.500M3 16.500L12 21l9-4.500"/>'),layers:re('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z"/><path d="M13 13h7v7h-7z" stroke-dasharray="2 2"/>'),explode:re('<path d="M5 19h14M5 12h14M5 5h14M12 17.500v-4M12 10.500v-4"/>'),build:re('<path d="M6 21V4M3 21h6M6 4h15M6 8l5-4M17 4v6M15.500 10h3v3h-3z"/>'),measure:re('<path d="M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"/>'),search:re('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>'),info:re('<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>'),prev:re('<path d="M14 6l-6 6 6 6"/>'),next:re('<path d="M10 6l6 6-6 6"/>'),list:re('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'),x:re('<path d="M6 6l12 12M18 6L6 18"/>'),door:re('<path d="M6 21V4l9-1v18M6 21H4M15 21h5V5h-5M12 12v.01"/>'),big:re('<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>'),cal:re('<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>')};var vp=i=>{let t=e=>El[e][i];return`<button class="nut nn" data-n="tieng">${i?"Ti\u1EBFng Vi\u1EC7t":"English"}</button><h1>${t("title")}</h1><p class="loi">${t("lead")}</p><div class="tt"><i></i></div><p class="tb" role="status">${t("opening")}</p><div class="nutmo"><button class="nut" id="v3" data-n="loa" aria-pressed="false">${pn.sound}<span>${t("sndOn")}</span></button></div><p class="chan">${t("foot")}</p>`};var Cl={lifts:[[[0,86.5,-15.94,-6.9],[1,86.3,-12.44,-6.9],[2,86.2,-8.94,-6.9]],[[0,122.3,-15.94,-55],[1,122.3,-12.44,-55],[2,122.3,-8.94,-55],[3,122.3,-5.44,-55],[5,119.2,.06,-55.1],[6,122.3,4.56,-55],[7,122.3,8.36,-55],[8,122.3,12.56,-55],[9,122.3,16.76,-55],[11,122.3,24.36,-55],[12,122.3,28.56,-54.9],[13,120.8,32.76,-55],[14,122.2,36.96,-55],[15,122.2,40.76,-55],[16,122.2,44.56,-55],[17,122.2,48.26,-55],[18,122.2,52.16,-55],[19,122.2,55.96,-55],[20,122.2,59.66,-55],[21,122.2,63.56,-54.9],[22,122.2,67.26,-55],[23,122.2,71.06,-55],[24,122.2,74.96,-55]],[[0,123.8,-15.94,-62.7],[1,122.3,-12.44,-62.7],[2,122.3,-8.94,-62.7],[3,122.3,-5.44,-62.7],[5,120.1,.06,-62.7],[6,123.7,4.56,-62.7],[7,120.2,8.36,-62.7],[8,120.1,12.56,-62.7],[9,120.1,16.76,-62.7]],[[0,128.3,-15.94,-11.2],[1,128.3,-12.44,-13.3],[2,128.3,-8.94,-13.3],[3,128.3,-5.44,-13.3],[5,128.3,.06,-13.3],[6,128.3,4.56,-13.3],[7,128.3,8.36,-13.3],[9,128.3,16.76,-13.3],[11,128.3,24.36,-12.9],[12,128.3,28.56,-13.4],[13,128.3,32.76,-13.4],[14,128.3,36.96,-12.9],[15,128.3,40.76,-12.9],[16,128.3,44.56,-12.9],[17,128.3,48.26,-13.2],[18,128.3,52.16,-14.1],[19,128.3,55.96,-12.9],[20,128.3,59.66,-13.5],[21,128.3,63.56,-12.9],[22,128.3,67.26,-12.9],[23,128.3,71.06,-12.9]],[[5,77.1,.06,-4.4],[6,75.7,4.56,-4.8],[7,75.7,8.36,-4.8],[8,75.7,12.56,-4.8],[9,75.7,16.76,-4.8],[11,77.2,24.36,-4.3]]],z:[{k:"toancanh",t:"To\xE0n c\u1EA3nh",te:"Overview"},{k:"quangtruong",t:"Qu\u1EA3ng tr\u01B0\u1EDDng",te:"Plaza"},{k:"khoide",t:"S\u1EA3nh v\xE0 tri\u1EC3n l\xE3m",te:"Lobbies & exhibition"},{k:"hoitruong",t:"H\u1ED9i tr\u01B0\u1EDDng",te:"Auditoriums"},{k:"thuvien",t:"Th\u01B0 vi\u1EC7n",te:"Library"},{k:"lamviec",t:"L\xE0m vi\u1EC7c v\xE0 kh\u1EDFi nghi\u1EC7p",te:"Work & start-ups"},{k:"hoctap",t:"L\u1EDBp h\u1ECDc",te:"Classrooms"},{k:"truyenthong",t:"Truy\u1EC1n th\u1ED1ng v\xE0 b\u1EA3o t\xE0ng",te:"Heritage & museum"},{k:"vuon",t:"V\u01B0\u1EDDn tr\xEAn cao v\xE0 m\xE1i",te:"Sky gardens & roof"},{k:"ham",t:"T\u1EA7ng h\u1EA7m",te:"Basements"},{k:"pho",t:"Ph\u1ED1 xung quanh",te:"Around the block"}],p:[{z:"toancanh",k:"tay",t:"To\xE0n c\u1EA3nh t\u1EEB g\xF3c Nguy\u1EC5n V\u0103n Chi\xEAm",d:"Th\xE1p 21 t\u1EA7ng, kh\u1ED1i h\u1ED9i tr\u01B0\u1EDDng cong v\xE0 qu\u1EA3ng tr\u01B0\u1EDDng m\u1EDF v\u1EC1 ph\xEDa Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0. \u0110\u1EA5t 14.344 m\xB2, m\u1EADt \u0111\u1ED9 x\xE2y d\u1EF1ng 40%.",te:"View from Nguyen Van Chiem corner",de:"The 21-storey tower, the curved auditorium and the open plaza facing Notre-Dame Cathedral. 14,344 m\xB2 site, 40% coverage.",p:[-96,54,72],q:[70,24,-36],l:-1},{z:"toancanh",k:"dong",t:"M\u1EB7t Hai B\xE0 Tr\u01B0ng",d:"C\xE1c t\u1EA7ng s\xE2n v\u01B0\u1EDDn l\xF9i d\u1EA7n, t\u1EA1o d\u1EA3i c\xE2y xanh ch\u1EA1y quanh th\xE1p. Chi\u1EC1u cao c\xF4ng tr\xECnh 84,15 m.",te:"Hai Ba Trung side",de:"Garden terraces step back and wrap the tower in greenery. Building height 84.15 m.",p:[236,70,70],q:[84,34,-38],l:-1},{z:"toancanh",k:"bac",t:"M\u1EB7t Nguy\u1EC5n Th\u1ECB Minh Khai",d:"L\xF5i thang v\xE0 m\u1EA3ng nan \u0111\u1EE9ng m\xE0u tr\u1EAFng nh\xECn t\u1EEB g\xF3c giao v\u1EDBi Hai B\xE0 Tr\u01B0ng.",te:"Nguyen Thi Minh Khai side",de:"Service core and white vertical fins seen from the Hai Ba Trung crossing.",p:[225,84,-185],q:[98,32,-38],l:-1},{z:"toancanh",k:"troi",t:"Nh\xECn th\u1EB3ng t\u1EEB tr\xEAn cao",d:"M\u1EB7t b\u1EB1ng t\u1ED5ng th\u1EC3: th\xE1p ch\u1EEF Y \xF4m s\xE2n trong, h\u1ED9i tr\u01B0\u1EDDng \u1EDF ph\xEDa Ph\u1EA1m Ng\u1ECDc Th\u1EA1ch, s\xE2n sinh ho\u1EA1t l\xF5m xu\u1ED1ng t\u1EA7ng h\u1EA7m 1.",te:"Bird\u2019s-eye plan",de:"Overall layout: the tower wraps a courtyard, the auditorium faces Pham Ngoc Thach, and an activity court sinks to basement 1.",p:[60,190,40],q:[76,0,-38],l:-1},{z:"toancanh",k:"nhatho",t:"T\u1EEB Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0",d:"C\xF4ng tr\xECnh n\u1EB1m ph\xEDa sau h\u1EADu cung nh\xE0 th\u1EDD, c\xE1ch kho\u1EA3ng 150 m. Diamond Plaza \u0111\u1EE9ng \u1EDF gi\u1EEFa.",te:"From Notre-Dame Cathedral",de:"The site sits right behind the cathedral apse, about 150 m away, with Diamond Plaza in between.",p:[60,76,332],q:[18,20,134],l:-1},{z:"toancanh",k:"hoconrua",t:"T\u1EEB H\u1ED3 Con R\xF9a",d:"Tr\u1EE5c Ph\u1EA1m Ng\u1ECDc Th\u1EA1ch n\u1ED1i H\u1ED3 Con R\xF9a, Nh\xE0 v\u0103n h\xF3a Thanh ni\xEAn v\xE0 Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0.",te:"From Turtle Lake",de:"Pham Ngoc Thach street links Turtle Lake, the Youth Cultural House and the cathedral.",p:[-60,46,-330],q:[60,24,-40],l:-1},{z:"quangtruong",k:"congchinh",t:"L\u1ED1i v\xE0o qu\u1EA3ng tr\u01B0\u1EDDng",d:"Qu\u1EA3ng tr\u01B0\u1EDDng kh\xF4ng h\xE0ng r\xE0o, theo b\xE1o ch\xED c\xF3 th\u1EC3 \u0111\xF3n h\u01A1n 10.000 ng\u01B0\u1EDDi d\u1ECBp l\u1EC5.",te:"Plaza entrance",de:"A fence-free plaza that, according to the press, can host more than 10,000 people on festive days.",p:[-8.6,1.5,-51],q:[60,16,-35],l:-1},{z:"quangtruong",k:"cau",t:"H\xE0ng cau vua",d:"Cau vua 6\u20138 m tr\u1ED3ng theo nh\xF3m tr\xEAn c\xE1c d\u1EA3i c\u1ECF \u0111an v\u1EDBi \u0111\xE1 l\xE1t, \u0111\xFAng hoa v\u0103n s\xE2n trong b\u1EA3n v\u1EBD c\u1EA3nh quan.",te:"Royal palm row",de:"Royal palms, 6\u20138 m tall, grouped on lawn strips that interlock with the paving as drawn in the landscape plans.",p:[18,1.3,12],q:[70,13,-32],l:-1},{z:"quangtruong",k:"duoihoitruong",t:"D\u01B0\u1EDBi v\xF2m h\u1ED9i tr\u01B0\u1EDDng",d:"Kh\u1ED1i h\u1ED9i tr\u01B0\u1EDDng nh\u1EA5c kh\u1ECFi m\u1EB7t \u0111\u1EA5t, t\u1EA1o kho\u1EA3ng s\xE2n c\xF3 m\xE1i cho sinh ho\u1EA1t ngo\xE0i tr\u1EDDi.",te:"Beneath the auditorium shell",de:"The auditorium is lifted off the ground, forming a covered court for outdoor activities.",p:[48,1.4,2],q:[66,9,-44],l:-1},{z:"quangtruong",k:"led",t:"M\xE0n h\xECnh LED m\u1EB7t ph\u1ED1",d:"Ba m\xE0n h\xECnh LED l\u1EDBn \u1EDF kh\u1ED1i \u0111\u1EBF h\u01B0\u1EDBng ra ng\xE3 t\u01B0 Hai B\xE0 Tr\u01B0ng \u2013 Nguy\u1EC5n V\u0103n Chi\xEAm.",te:"Street-side LED screens",de:"Three large LED screens on the podium face the Hai Ba Trung \u2013 Nguyen Van Chiem corner.",p:[160,22,16],q:[126,15,-10],l:-1},{z:"quangtruong",k:"sanhamham",t:"S\xE2n sinh ho\u1EA1t t\u1EA7ng h\u1EA7m 1",d:"S\xE2n l\xF5m 1.390 m\xB2 ngay d\u01B0\u1EDBi h\u1ED9i tr\u01B0\u1EDDng, l\u1EA5y s\xE1ng v\xE0 gi\xF3 tr\u1EF1c ti\u1EBFp t\u1EEB qu\u1EA3ng tr\u01B0\u1EDDng.",te:"Sunken activity court",de:"A 1,390 m\xB2 sunken court under the auditorium, lit and ventilated from the plaza.",p:[68.2,-3.82,-61.82],a:1.047,l:3,r:1835763,s:50.5,in:1},{z:"khoide",k:"sanht1",t:"S\u1EA3nh thang m\xE1y t\u1EA7ng 1",d:"\u0110i\u1EC3m v\xE0o c\u1EE7a kh\u1ED1i th\xE1p, c\u1ED1t \xB10,000 t\u01B0\u01A1ng \u1EE9ng cao \u0111\u1ED9 qu\u1ED1c gia +9,39 m.",te:"Level 1 lift lobby",de:"Entry point to the tower. Level \xB10.000 equals national elevation +9.39 m.",p:[126.5,1.68,-63.22],a:3.011,l:5,r:1575631,s:26.6,in:1},{z:"khoide",k:"giailao2",t:"S\u1EA3nh gi\u1EA3i lao t\u1EA7ng 2",d:"942 m\xB2 s\u1EA3nh ch\u1EDD ph\xEDa tr\u01B0\u1EDBc c\xE1c ph\xF2ng kh\xE1nh ti\u1EBFt, nh\xECn th\u1EB3ng ra qu\u1EA3ng tr\u01B0\u1EDDng.",te:"Level 2 foyer",de:"A 942 m\xB2 foyer in front of the reception rooms, looking out on the plaza.",p:[97.34,6.18,-12.66],a:0,l:6,r:1127745,s:42,in:1},{z:"khoide",k:"khanhtiet",t:"Ph\xF2ng kh\xE1nh ti\u1EBFt",d:"144 m\xB2, d\xF9ng \u0111\xF3n kh\xE1ch trong c\xE1c s\u1EF1 ki\u1EC7n c\u1EE7a Th\xE0nh ph\u1ED1.",te:"Ceremonial room",de:"144 m\xB2, for receiving guests at city events.",p:[136.49,6.18,-34.43],a:5.105,l:6,r:1064497,s:34.8,in:1},{z:"khoide",k:"trienlam3",t:"S\u1EA3nh tri\u1EC3n l\xE3m t\u1EA7ng 3",d:"1.641 m\xB2 s\xE0n tr\u1ED1ng li\u1EC1n m\u1EA1ch cho tri\u1EC3n l\xE3m v\xE0 ng\xE0y h\u1ED9i thanh ni\xEAn.",te:"Level 3 exhibition hall",de:"1,641 m\xB2 of open floor for exhibitions and youth festivals.",p:[126.96,9.88,-22.46],a:5.367,l:7,r:1128918,s:45,in:1},{z:"khoide",k:"giailao3",t:"S\u1EA3nh gi\u1EA3i lao h\u1ED9i tr\u01B0\u1EDDng",d:"617 m\xB2 s\u1EA3nh n\u1ED1i thang cu\u1ED1n v\u1EDBi c\u1EEDa v\xE0o h\u1ED9i tr\u01B0\u1EDDng ch\xEDnh.",te:"Auditorium foyer",de:"A 617 m\xB2 foyer between the escalators and the main auditorium doors.",p:[96.35,14.08,-56.34],a:1.047,l:7,r:1129941,s:43.2,in:1},{z:"khoide",k:"trungbay5",t:"S\u1EA3nh tr\u01B0ng b\xE0y t\u1EA7ng 5",d:"1.328 m\xB2 tr\u01B0ng b\xE0y trong nh\xE0, m\u1EDF ra s\xE2n th\u01B0\u1EE3ng kh\u1ED1i \u0111\u1EBF.",te:"Level 5 gallery",de:"1,328 m\xB2 indoor gallery opening onto the podium terrace.",p:[141.26,18.38,-19.64],a:4.058,l:9,r:1097328,s:44.8,in:1},{z:"khoide",k:"sankhau5",t:"S\u1EA3nh ngh\u1EC9 t\u1EA7ng 5",d:"366 m\xB2 tr\u01B0\u1EDBc hai h\u1ED9i tr\u01B0\u1EDDng \u0111a n\u0103ng nh\u1ECF.",te:"Level 5 lounge",de:"366 m\xB2 lounge in front of the two smaller halls.",p:[128.16,18.38,-43.75],a:5.367,l:9,r:1124425,s:37.7,in:1},{z:"hoitruong",k:"khangia",t:"Kh\xE1n ph\xF2ng ch\xEDnh",d:"Kh\xE1n ph\xF2ng d\u1ED1c b\u1EADc n\u1EB1m tr\u1ECDn trong l\u1EDBp v\u1ECF cong. B\xE1o ch\xED n\xEAu s\u1EE9c ch\u1EE9a 500\u2013700 ch\u1ED7.",te:"Main auditorium",de:"Raked seating inside the curved shell. The press quotes 500\u2013700 seats.",p:[82.64,11.98,-64.48],a:1.833,l:7,r:1064713,s:48.7,in:1},{z:"hoitruong",k:"sankhau",t:"Tr\xEAn s\xE2n kh\u1EA5u",d:"S\xE0n g\u1ED7 201 m\xB2, ph\xEDa sau l\xE0 198 m\xB2 h\u1EADu \u0111\xE0i v\xE0 ph\u1EE5 tr\u1EE3.",te:"On stage",de:"A 201 m\xB2 timber stage with 198 m\xB2 of backstage behind it.",p:[66.81,10.78,-59.44],a:1.963,l:7,r:1064711,s:40.5,in:1},{z:"hoitruong",k:"hangtren",t:"H\xE0ng gh\u1EBF tr\xEAn cao",d:"Nh\xECn xu\u1ED1ng s\xE2n kh\u1EA5u t\u1EEB ph\u1EA7n kh\xE1n \u0111\xE0i t\u1EA7ng 4.",te:"Upper rows",de:"Looking down to the stage from the level 4 seating.",p:[87.68,14.38,-35.64],a:4.058,l:8,r:2887297,s:50.5,in:1},{z:"hoitruong",k:"haudai",t:"H\u1EADu \u0111\xE0i",d:"Khu chu\u1EA9n b\u1ECB \u0111\u1EA1o c\u1EE5 v\xE0 ngh\u1EC7 s\u0129, n\u1ED1i th\u1EB3ng ra s\xE2n kh\u1EA5u.",te:"Backstage",de:"Prop and artist area connected directly to the stage.",p:[68.36,9.88,-66.4],a:2.618,l:7,r:2887294,s:31.8,in:1},{z:"hoitruong",k:"danang5b",t:"H\u1ED9i tr\u01B0\u1EDDng nh\u1ECF t\u1EA7ng 5",d:"332 m\xB2, n\u1EB1m c\u1EA1nh khu tr\u01B0ng b\xE0y.",te:"Level 5 small hall",de:"332 m\xB2, next to the gallery.",p:[87.12,18.38,-34.93],a:4.974,l:9,r:1611005,s:39,in:1},{z:"thuvien",k:"tvdientu",t:"Th\u01B0 vi\u1EC7n \u0111i\u1EC7n t\u1EED",d:"460 m\xB2 \u1EDF t\u1EA7ng 7 cho tra c\u1EE9u s\u1ED1 v\xE0 h\u1ECDc nh\xF3m.",te:"Digital library",de:"460 m\xB2 on level 7 for digital research and group study.",p:[93.55,25.98,-7.78],a:.524,l:11,r:1119065,s:41.2,in:1},{z:"thuvien",k:"tv1",t:"Th\u01B0 vi\u1EC7n 1",d:"410 m\xB2, t\u1EA7ng 7.",te:"Library 1",de:"410 m\xB2, level 7.",p:[139.44,25.98,-43.45],a:4.451,l:11,r:1064955,s:42,in:1},{z:"thuvien",k:"khonggianmo",t:"Kh\xF4ng gian \u0111\u1ECDc m\u1EDF",d:"385 m\xB2 \u1EDF t\u1EA7ng 8, th\xF4ng v\u1EDBi c\xE1c ph\xF2ng th\u01B0 vi\u1EC7n chuy\xEAn \u0111\u1EC1.",te:"Open reading space",de:"385 m\xB2 on level 8, connected to the themed library rooms.",p:[98.54,30.18,-1.89],a:6.021,l:12,r:1097182,s:39.6,in:1},{z:"thuvien",k:"tv4",t:"Th\u01B0 vi\u1EC7n 4",d:"268 m\xB2, t\u1EA7ng 8.",te:"Library 4",de:"268 m\xB2, level 8.",p:[83.16,30.48,-2.41],a:5.498,l:12,r:1097177,s:38.3,in:1},{z:"thuvien",k:"tv5",t:"Th\u01B0 vi\u1EC7n 5",d:"240 m\xB2, t\u1EA7ng 9, t\u1EA7ng tr\xEAn c\xF9ng c\u1EE7a khu th\u01B0 vi\u1EC7n.",te:"Library 5",de:"240 m\xB2, level 9, the top library floor.",p:[138.34,34.38,-48.71],a:4.581,l:13,r:1932862,s:39.6,in:1},{z:"thuvien",k:"chuyengia",t:"Khu v\u1EF1c chuy\xEAn gia",d:"103 m\xB2 y\xEAn t\u0129nh cho ng\u01B0\u1EDDi nghi\xEAn c\u1EE9u.",te:"Researchers\u2019 area",de:"103 quiet square metres for researchers.",p:[141.92,34.38,-3.06],a:3.011,l:13,r:1932984,s:34.3,in:1},{z:"lamviec",k:"quantri",t:"Ph\xF2ng qu\u1EA3n tr\u1ECB",d:"214 m\xB2, t\u1EA7ng 10, b\u1ED9 ph\u1EADn v\u1EADn h\xE0nh to\xE0 nh\xE0.",te:"Administration",de:"214 m\xB2, level 10, the building operations team.",p:[133.71,38.58,-43.71],a:5.236,l:14,r:1942712,s:38.1,in:1},{z:"lamviec",k:"hoinghi",t:"Ph\xF2ng h\u1ED9i ngh\u1ECB",d:"228 m\xB2, t\u1EA7ng 11.",te:"Conference room",de:"228 m\xB2, level 11.",p:[137.32,42.38,-42.84],a:4.974,l:15,r:1944033,s:40.3,in:1},{z:"lamviec",k:"sukien",t:"D\u1ECBch v\u1EE5 v\xE0 t\u1ED5 ch\u1EE9c s\u1EF1 ki\u1EC7n",d:"138 m\xB2, n\u01A1i \u0111\u0103ng k\xFD thu\xEA h\u1ED9i tr\u01B0\u1EDDng v\xE0 t\u1ED5 ch\u1EE9c ch\u01B0\u01A1ng tr\xECnh.",te:"Events office",de:"138 m\xB2, where halls are booked and programmes arranged.",p:[134.99,42.38,-20.88],a:5.498,l:15,r:1944036,s:36.4,in:1},{z:"lamviec",k:"hoplon",t:"V\u01B0\u1EDDn \u01B0\u01A1m doanh nghi\u1EC7p tr\u1EBB",d:"Ph\xF2ng h\u1ECDp l\u1EDBn 152 m\xB2 c\u1EE7a t\u1EA7ng 12, t\u1EA7ng d\xE0nh cho kh\u1EDFi nghi\u1EC7p.",te:"Young business incubator",de:"The 152 m\xB2 main meeting room on level 12, the start-up floor.",p:[99.8,46.18,-.55],a:4.058,l:16,r:1947171,s:37.6,in:1},{z:"lamviec",k:"sangtao",t:"Ph\xE1t tri\u1EC3n s\xE1ng t\u1EA1o",d:"113 m\xB2, Trung t\xE2m Ph\xE1t tri\u1EC3n Khoa h\u1ECDc v\xE0 C\xF4ng ngh\u1EC7 Tr\u1EBB \u1EDF t\u1EA7ng 13.",te:"Creative development",de:"113 m\xB2, Youth Science and Technology Centre on level 13.",p:[134.88,49.88,-20.81],a:5.367,l:17,r:1947215,s:37,in:1},{z:"lamviec",k:"caphe",t:"C\xE0 ph\xEA vi\u1EC7c l\xE0m",d:"77 m\xB2 \u0111\u1EC3 \u1EE9ng vi\xEAn g\u1EB7p doanh nghi\u1EC7p.",te:"Job caf\xE9",de:"77 m\xB2 where candidates meet employers.",p:[132.49,49.88,-45.91],a:2.749,l:17,r:1947204,s:32,in:1},{z:"lamviec",k:"congtac",t:"C\xF4ng t\xE1c x\xE3 h\u1ED9i thanh ni\xEAn",d:"116 m\xB2 t\u1EA7ng 14, n\u01A1i \u0111i\u1EC1u ph\u1ED1i c\xE1c ho\u1EA1t \u0111\u1ED9ng t\xECnh nguy\u1EC7n.",te:"Youth social work",de:"116 m\xB2 on level 14, coordinating volunteer activities.",p:[133.04,53.78,-21.04],a:4.189,l:18,r:1947240,s:36.2,in:1},{z:"hoctap",k:"lop15",t:"L\u1EDBp h\u1ECDc l\u1EDBn t\u1EA7ng 15",d:"182 m\xB2, m\u1ED9t trong nh\u1EEFng l\u1EDBp h\u1ECDc l\u1EDBn nh\u1EA5t c\u1EE7a th\xE1p.",te:"Large classroom, level 15",de:"182 m\xB2, among the largest of the tower\u2019s classrooms.",p:[126.18,57.58,-23.52],a:5.76,l:19,r:1948531,s:39.8,in:1},{z:"hoctap",k:"lop16",t:"L\u1EDBp h\u1ECDc t\u1EA7ng 16",d:"105 m\xB2, c\u1EEDa s\u1ED5 nh\xECn ra th\xE0nh ph\u1ED1.",te:"Classroom, level 16",de:"105 m\xB2 with windows over the city.",p:[142.57,61.28,-60.43],a:3.665,l:20,r:1947672,s:35.9,in:1},{z:"hoctap",k:"lop19",t:"L\u1EDBp h\u1ECDc t\u1EA7ng 19",d:"185 m\xB2.",te:"Classroom, level 19",de:"185 m\xB2.",p:[126.4,72.68,-23.7],a:5.629,l:23,r:1947260,s:39.9,in:1},{z:"hoctap",k:"lop20",t:"L\u1EDBp h\u1ECDc t\u1EA7ng 20",d:"106 m\xB2, t\u1EA7ng h\u1ECDc cao nh\u1EA5t.",te:"Classroom, level 20",de:"106 m\xB2 on the highest teaching floor.",p:[142.58,76.58,-59.86],a:3.796,l:24,r:1948572,s:36.3,in:1},{z:"truyenthong",k:"doan",t:"Kh\xF4ng gian truy\u1EC1n th\u1ED1ng \u0110o\xE0n",d:"980 m\xB2 \u1EDF t\u1EA7ng 17, k\u1EC3 l\u1EA1i phong tr\xE0o thanh ni\xEAn Th\xE0nh ph\u1ED1 t\u1EEB \u201CH\xE1t cho d\xE2n t\xF4i nghe\u201D \u0111\u1EBFn nay.",te:"Youth Union heritage space",de:"980 m\xB2 on level 17 telling the story of the city\u2019s youth movement.",p:[127.35,65.18,-44.37],a:1.047,l:21,r:1945299,s:47,in:1},{z:"truyenthong",k:"baotang",t:"B\u1EA3o t\xE0ng Thanh ni\xEAn",d:"925 m\xB2 \u1EDF t\u1EA7ng 18, g\u1ED3m c\u1EA3 Kh\xF4ng gian v\u0103n h\xF3a H\u1ED3 Ch\xED Minh.",te:"Youth Museum",de:"925 m\xB2 on level 18, including the Ho Chi Minh cultural space.",p:[142.52,68.88,-21.15],a:3.927,l:22,r:1946897,s:47.1,in:1},{z:"truyenthong",k:"baotang2",t:"G\xF3c tr\u01B0ng b\xE0y th\u1EE9 hai",d:"Ph\xEDa \u0111\u1ED1i di\u1EC7n c\u1EE7a ph\xF2ng tr\u01B0ng b\xE0y t\u1EA7ng 18.",te:"Second gallery corner",de:"The opposite side of the museum.",p:[130.38,68.88,-54.68],a:1.178,l:22,r:1946897,s:45.9,in:1},{z:"vuon",k:"san7",t:"S\xE2n v\u01B0\u1EDDn t\u1EA7ng 7",d:"Kho\u1EA3ng 1.300 m\xB2 m\xE1i kh\u1ED1i \u0111\u1EBF v\xE0 m\xE1i h\u1ED9i tr\u01B0\u1EDDng l\xE0m s\xE2n v\u01B0\u1EDDn, c\u1ED1t +24,3 m.",te:"Level 7 garden",de:"About 1,300 m\xB2 of podium and auditorium roof turned into gardens at +24.3 m.",p:[76,25.9,-10],a:5.387,l:11,in:1},{z:"vuon",k:"san7b",t:"L\u1ED1i d\u1EA1o tr\xEAn m\xE1i h\u1ED9i tr\u01B0\u1EDDng",d:"Ph\u1EA7n s\xE2n t\u1EA7ng 7 n\u1EB1m sau l\u01B0ng kh\u1ED1i h\u1ED9i tr\u01B0\u1EDDng, gi\u1EEFa hai c\xE1nh th\xE1p.",te:"Walk behind the shell",de:"The level 7 terrace behind the auditorium, between the two tower wings.",p:[93.31,25.88,-38.28],a:2.618,l:11,in:1},{z:"vuon",k:"san10",t:"S\xE2n v\u01B0\u1EDDn t\u1EA7ng 10",d:"Kho\u1EA3ng l\xF9i th\u1EE9 nh\u1EA5t c\u1EE7a th\xE1p, c\u1ED1t +36,9 m, c\xE2y r\u1EE7 quanh lan can.",te:"Level 10 garden",de:"The tower\u2019s first setback at +36.9 m, with trailing plants around the balustrade.",p:[83.29,38.68,-2.45],a:6.021,l:14,in:1},{z:"vuon",k:"san13",t:"S\xE2n v\u01B0\u1EDDn t\u1EA7ng 13",d:"247 m\xB2 \u1EDF c\u1ED1t +48,3 m, nh\xECn v\u1EC1 Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0.",te:"Level 13 garden",de:"247 m\xB2 at +48.3 m looking towards the cathedral.",p:[101.28,49.88,-14.35],a:.262,l:17,in:1},{z:"vuon",k:"san15",t:"S\xE2n v\u01B0\u1EDDn t\u1EA7ng 15",d:"D\u1EA3i v\u01B0\u1EDDn tr\xEAn c\xF9ng, c\u1ED1t +55,9 m.",te:"Level 15 garden",de:"The uppermost planted band at +55.9 m.",p:[117.64,57.68,-.02],a:5.76,l:19,in:1},{z:"vuon",k:"san20",t:"S\xE2n m\xE1i t\u1EA7ng 20",d:"550 m\xB2 s\xE2n m\xE1i, c\u1ED1t +74,9 m, c\xF3 lan can k\xEDnh bao quanh.",te:"Level 20 roof deck",de:"A 550 m\xB2 roof deck at +74.9 m behind glass balustrades.",p:[126.63,76.48,-27.07],a:4.974,l:24,in:1},{z:"vuon",k:"santhuong",t:"S\xE2n th\u01B0\u1EE3ng t\u1EA7ng 21",d:"524 m\xB2 \u1EDF cao \u0111\u1ED9 +78,7 m, \u0111i\u1EC3m ng\u1EAFm to\xE0n khu trung t\xE2m.",te:"Level 21 roof terrace",de:"524 m\xB2 at +78.7 m, overlooking the whole city centre.",p:[130.4,80.28,-42.42],a:5.236,l:25,r:1947284,s:46.5,in:1},{z:"ham",k:"baixe1",t:"B\xE3i xe t\u1EA7ng h\u1EA7m 1",d:"2.522 m\xB2. B\u1ED1n h\u1EA7m c\xF3 1.258 \xF4 xe m\xE1y, 752 \xF4 \xF4 t\xF4 v\xE0 11 \xF4 cho ng\u01B0\u1EDDi khuy\u1EBFt t\u1EADt theo m\xF4 h\xECnh.",te:"Basement 1 parking",de:"2,522 m\xB2. The model has 1,258 motorbike bays, 752 car bays and 11 accessible bays in four basements.",p:[61.17,-3.92,-26.36],a:1.047,l:3,r:1835769,s:47.3,in:1},{z:"ham",k:"mayphat",t:"Ph\xF2ng m\xE1y ph\xE1t \u0111i\u1EC7n",d:"98 m\xB2, c\u1EA1nh tr\u1EA1m bi\u1EBFn \xE1p.",te:"Generator room",de:"98 m\xB2, next to the transformer room.",p:[138.71,-3.82,-70.85],a:2.487,l:3,r:1835759,s:29.3,in:1},{z:"ham",k:"baixe2",t:"B\xE3i xe t\u1EA7ng h\u1EA7m 2",d:"2.684 m\xB2, s\xE0n epoxy v\xE0 v\u1EA1ch ch\u1EC9 h\u01B0\u1EDBng.",te:"Basement 2 parking",de:"2,684 m\xB2 with epoxy floors and direction markings.",p:[116.05,-7.42,-9.26],a:3.796,l:2,r:1837030,s:47.4,in:1},{z:"ham",k:"baixe3",t:"B\xE3i xe t\u1EA7ng h\u1EA7m 3",d:"2.715 m\xB2. D\u1EA7m chuy\u1EC3n \u1EDF h\u1EA7m n\xE0y cao t\u1EDBi 4,5 m.",te:"Basement 3 parking",de:"2,715 m\xB2. Transfer beams on this floor reach 4.5 m deep.",p:[96.42,-10.92,-5.95],a:4.712,l:1,r:1835751,s:47.3,in:1},{z:"ham",k:"baixe4",t:"B\xE3i xe t\u1EA7ng h\u1EA7m 4",d:"1.984 m\xB2 \u1EDF c\u1ED1t \u221216,0 m, \u0111\xE1y c\u1EE7a c\xF4ng tr\xECnh.",te:"Basement 4 parking",de:"1,984 m\xB2 at \u221216.0 m, the bottom of the building.",p:[40.59,-14.42,-36.52],a:4.058,l:0,r:1835243,s:48.2,in:1},{z:"ham",k:"ram",t:"Ram d\u1ED1c xu\u1ED1ng h\u1EA7m",d:"Ram d\u1ED1c 14% cho \xF4 t\xF4 v\xE0 xe m\xE1y.",te:"Basement ramp",de:"A 14% ramp for cars and motorbikes.",p:[84,1.5,-79.6],q:[60,-4.5,-79.6],l:-1},{z:"pho",k:"nhathoducba",t:"Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0",d:"Kh\xE1nh th\xE0nh n\u0103m 1880, hai th\xE1p chu\xF4ng cao kho\u1EA3ng 57 m. Kh\u1ED1i d\u1EF1ng theo ranh b\u1EA3n \u0111\u1ED3, chi ti\u1EBFt gi\u1EA3n l\u01B0\u1EE3c.",te:"Notre-Dame Cathedral",de:"Completed in 1880, twin bell towers about 57 m high. Massing follows map outlines; details are simplified.",p:[-22,1.4,322],q:[-20,26,230],l:-1},{z:"pho",k:"buudien",t:"B\u01B0u \u0111i\u1EC7n Trung t\xE2m",d:"To\xE0 nh\xE0 cu\u1ED1i th\u1EBF k\u1EF7 19 b\xEAn c\u1EA1nh nh\xE0 th\u1EDD.",te:"Central Post Office",de:"The late-19th-century post office beside the cathedral.",p:[14,1.5,276],q:[60,9,270],l:-1},{z:"pho",k:"conrua",t:"H\u1ED3 Con R\xF9a",d:"V\xF2ng xoay t\xE1m c\u1EA1nh v\u1EDBi n\u0103m tr\u1EE5 xo\xE8 nh\u01B0 c\xE1nh hoa. B\u1EA5m v\xE0o m\u1EB7t n\u01B0\u1EDBc \u0111\u1EC3 t\u1EA1o s\xF3ng.",te:"Turtle Lake",de:"An octagonal roundabout with five petal-like pillars. Tap the water to make ripples.",p:[-30,1.6,-228.4],q:[-15,5.5,-258],l:-1},{z:"pho",k:"pnt",t:"G\xF3c ph\u1ED1 Ph\u1EA1m Ng\u1ECDc Th\u1EA1ch",d:"T\u1EA7m nh\xECn c\u1EE7a ng\u01B0\u1EDDi \u0111i b\u1ED9 t\u1EEB ph\xEDa Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0.",te:"Pham Ngoc Thach corner",de:"What a pedestrian sees coming from the cathedral.",p:[-13,1.4,34],q:[24,17,-40],l:-1},{z:"pho",k:"hbt",t:"G\xF3c Hai B\xE0 Tr\u01B0ng",d:"Th\xE1p v\xE0 kh\u1ED1i \u0111\u1EBF nh\xECn t\u1EEB v\u1EC9a h\xE8 \u0111\u1ED1i di\u1EC7n.",te:"Hai Ba Trung corner",de:"Tower and podium from the opposite pavement.",p:[166,1.4,22],q:[118,26,-24],l:-1},{z:"pho",k:"dinh",t:"Dinh \u0110\u1ED9c L\u1EADp",d:"Cu\u1ED1i tr\u1EE5c L\xEA Du\u1EA9n, c\xE1ch c\xF4ng tr\xECnh kho\u1EA3ng 500 m.",te:"Independence Palace",de:"At the end of Le Duan boulevard, about 500 m away.",p:[-330,12,118],q:[-515,8,121],l:-1}]};var hi=[[-20.6,-23],[-20.6,-20],[-20.6,-17],[-20.6,-14],[-20.6,-11],[-20.6,-8],[-20.6,-5],[-20.6,-2],[-20.6,1],[-20.6,4],[-20.6,7],[-20.6,10],[-20.7,13],[-20.7,16],[-20.7,19],[-20.7,22],[-20.7,25],[-20.7,28],[-20.7,31],[-20.7,34.1],[-20.7,37.1],[-20.7,40.1],[-20.7,43.1],[-20.7,46.1],[-20.7,49.1],[-20.7,52.1],[-20.7,55.1],[-20.7,58.1],[-20.7,61.1],[-20.7,64.1],[-20.7,67.1],[-20.7,70.1],[-20.7,73.1],[-20.7,76.1],[-20.8,79.1],[-20.8,82.1],[-20.8,85.1],[-20.8,88.1],[-20.8,91.1],[-20.8,94.1],[-20.8,97.1],[-20.8,100.1],[-20.8,103.1],[-20.8,106.1],[-20.8,109.1],[-20.8,111.8],[-20.8,114.1],[-21,115.7],[-21.7,116.7],[-23.1,117.5],[-25,118.6],[-27.1,119.9],[-28.8,121.4],[-30.1,122.5],[-31.2,123],[-32.7,122.8],[-34.8,122.4],[-37.3,121.9],[-40.1,121.4],[-42.9,121.3],[-45.4,121.6],[-47.4,122.6],[-48.7,124.5],[-49.4,126.9],[-49.7,129.7],[-49.8,132.7],[-49.8,135.7],[-49.8,138.7],[-49.8,141.7],[-49.8,144.7],[-49.8,147.7],[-49.8,150.7],[-49.8,153.7],[-49.7,156.7],[-49.7,159.7],[-49.7,162.7],[-49.7,165.7],[-49.7,168.7],[-49.7,171.7],[-49.7,174.7],[-49.7,177.7],[-49.7,180.7],[-49.7,183.7],[-49.7,186.7],[-49.7,189.7],[-49.6,192.7],[-49.6,195.7],[-49.6,198.7],[-49.6,201.7],[-49.6,204.8],[-49.6,207.8],[-49.6,210.8],[-49.6,213.8],[-49.6,216.8],[-49.6,219.8],[-49.6,222.8],[-49.6,225.8],[-49.5,228.8],[-49.5,231.8],[-49.5,234.8],[-49.5,237.8],[-49.5,240.8],[-49.5,243.8],[-49.5,246.8],[-49.5,249.8],[-49.5,252.8],[-49.5,255.8],[-49.5,258.8],[-49.5,261.8],[-49.4,264.8],[-49.4,267.8],[-49.4,270.8],[-49.4,273.8],[-49.4,276.8],[-49.4,279.8],[-49.4,282.8],[-49.4,285.8],[-49.4,288.8],[-49.4,291.8],[-49.4,294.8],[-49.4,297.8],[-49.3,300.8],[-49.3,303.8],[-49.3,306.8],[-49.3,309.8],[-49.3,312.9],[-49.3,315.9],[-49.3,318.9],[-49.3,321.9],[-49.3,324.9],[-49.3,327.9],[-49.2,330.9],[-49.1,333.8],[-48.8,336.6],[-48,339],[-46.5,340.7],[-44.3,341.8],[-41.7,342.2],[-38.8,342.3],[-35.8,342.3],[-32.8,342.3],[-29.8,342.2],[-26.8,342.2],[-23.8,342.1],[-20.8,342.1],[-17.8,342],[-14.8,342],[-11.8,341.9],[-8.8,341.9],[-5.8,341.9],[-2.8,341.8],[.2,341.7],[3.2,341.6],[6,341.3],[8.4,340.5],[10.3,339.1],[11.5,337.1],[12,334.5],[12.3,331.6],[12.3,328.7],[12.3,325.7],[12.3,322.7],[12.3,319.7],[12.3,316.7],[12.3,313.7],[12.3,310.7],[12.3,307.7],[12.3,304.6],[12.3,301.6],[12.2,298.6],[12.2,295.6],[12.2,292.6],[12.2,289.6],[12.2,286.6],[12.2,283.6],[12.2,280.6],[12.2,277.6],[12.2,274.6],[12.2,271.6],[12.2,268.6],[12.2,265.6],[12.2,262.6],[12.2,259.6],[12.2,256.6],[12.1,253.6],[12.1,250.6],[12.1,247.6],[12.1,244.6],[12.1,241.6],[12.1,238.6],[12.1,235.6],[12.1,232.6],[12.1,229.6],[12.1,226.6],[12.1,223.6],[12.1,220.6],[12.1,217.6],[12.1,214.6],[12.1,211.6],[12,208.6],[12,205.6],[12,202.6],[12,199.6],[12,196.5],[12,193.5],[12,190.5],[12,187.5],[12,184.5],[12,181.5],[12,178.5],[12,175.5],[12,172.5],[12,169.5],[12,166.5],[12,163.7],[12.1,161],[12.4,158.6],[13.2,156.5],[14.5,154.6],[16.3,152.6],[18.3,150.6],[20.5,148.5],[22.6,146.4],[24.8,144.3],[27,142.2],[29.1,140.2],[31.3,138.1],[33.4,136],[35.6,134],[37.7,132],[39.8,130.4],[41.9,129.3],[44.1,128.7],[46.6,128.5],[49.3,128.5],[52.2,128.6],[55.2,128.6],[58.2,128.6],[61.2,128.6],[64.1,128.5],[67,128.3],[69.5,127.7],[71.5,126.5],[72.8,124.7],[73.1,122.4],[72.7,120.2],[71.4,118.3],[69.3,117.2],[66.7,116.6],[63.9,116.4],[60.9,116.3],[57.9,116.3],[54.9,116.3],[51.9,116.3],[48.9,116.3],[45.9,116.3],[42.9,116.2],[39.9,116.2],[36.9,116.2],[33.9,116.2],[30.9,116.2],[27.9,116.2],[24.9,116.2],[21.8,116.2],[18.8,116.1],[15.8,116.1],[12.8,116.1],[9.8,116.1],[6.8,116.1],[3.8,116.1],[.8,116.2],[-2.2,116.3],[-5.1,116.5],[-8,116.8],[-10.8,116.9],[-13.3,117],[-15.2,116.9],[-16.4,116.5],[-17,115.7],[-17.1,114.2],[-17.1,111.9],[-17,109.2],[-17,106.2],[-17,103.2],[-17,100.2],[-17,97.2],[-17,94.2],[-17,91.2],[-17,88.2],[-17,85.2],[-17,82.2],[-16.9,79.2],[-16.9,76.2],[-16.9,73.2],[-16.9,70.2],[-16.9,67.2],[-16.9,64.2],[-16.9,61.2],[-16.9,58.2],[-16.9,55.2],[-16.9,52.2],[-16.9,49.2],[-16.9,46.2],[-16.9,43.2],[-16.9,40.2],[-16.9,37.2],[-16.9,34.2],[-16.9,31.2],[-17,28.4],[-17,26],[-16.9,24.2],[-16.4,23.3],[-15.1,22.9],[-13,22.9],[-10.4,22.9],[-7.5,22.9],[-4.5,22.9],[-1.5,22.9],[1.5,22.9],[4.5,22.9],[7.5,22.9],[10.5,22.8],[13.5,22.8],[16.5,22.8],[19.5,22.8],[22.5,22.8],[25.5,22.8],[28.5,22.8],[31.5,22.8],[34.5,22.7],[37.5,22.7],[40.5,22.7],[43.5,22.7],[46.5,22.7],[49.5,22.7],[52.5,22.6],[55.5,22.6],[58.6,22.6],[61.6,22.5],[64.6,22.5],[67.6,22.5],[70.6,22.4],[73.6,22.4],[76.6,22.3],[79.6,22.3],[82.6,22.3],[85.6,22.2],[88.6,22.2],[91.6,22.1],[94.6,22.1],[97.6,22.1],[100.6,22],[103.6,22],[106.6,21.9],[109.6,21.9],[112.6,21.9],[115.6,21.8],[118.6,21.8],[121.6,21.8],[124.6,21.7],[127.6,21.7],[130.6,21.6],[133.6,21.6],[136.6,21.6],[139.6,21.5],[142.6,21.5],[145.6,21.4],[148.6,21.4],[151.6,21.4],[154.6,21.3],[157.5,21.2],[160.1,20.9],[162.1,20.3],[163,19.5],[162.6,18.6],[161,18],[158.5,17.7],[155.7,17.6],[152.7,17.6],[149.7,17.6],[146.7,17.7],[143.7,17.7],[140.7,17.7],[137.7,17.8],[134.7,17.8],[131.7,17.9],[128.7,17.9],[125.7,17.9],[122.7,18],[119.7,18],[116.7,18.1],[113.7,18.1],[110.7,18.1],[107.7,18.2],[104.7,18.2],[101.7,18.3],[98.6,18.3],[95.6,18.3],[92.6,18.4],[89.6,18.4],[86.6,18.5],[83.6,18.5],[80.6,18.5],[77.6,18.6],[74.6,18.6],[71.6,18.7],[68.6,18.7],[65.6,18.7],[62.6,18.8],[59.6,18.8],[56.6,18.9],[53.6,18.9],[50.6,18.9],[47.6,18.9],[44.6,19],[41.6,19],[38.6,19],[35.6,19],[32.6,19],[29.6,19],[26.6,19],[23.6,19],[20.6,19.1],[17.6,19.1],[14.6,19.1],[11.6,19.1],[8.6,19.1],[5.6,19.1],[2.6,19.1],[-.4,19.1],[-3.4,19.2],[-6.4,19.2],[-9.4,19.2],[-12.2,19.3],[-14.5,19.3],[-16,19.2],[-16.8,18.6],[-17,17.1],[-16.9,14.8],[-16.9,12.1],[-16.9,9.1],[-16.8,6.1],[-16.8,3.1],[-16.8,.1],[-16.8,-2.9],[-16.8,-5.9],[-16.8,-8.9],[-16.8,-11.9],[-16.8,-14.9],[-16.8,-17.9],[-16.8,-20.9],[-16.8,-23.9],[-16.8,-26.9],[-16.8,-29.9],[-16.8,-32.9],[-16.8,-35.9],[-16.8,-38.9],[-16.7,-41.9],[-16.7,-44.9],[-16.7,-47.9],[-16.7,-50.9],[-16.7,-53.9],[-16.7,-56.9],[-16.7,-59.9],[-16.7,-62.9],[-16.7,-65.9],[-16.7,-68.9],[-16.7,-71.9],[-16.6,-75],[-16.6,-78],[-16.6,-81],[-16.6,-84],[-16.6,-87],[-16.6,-90],[-16.6,-92.9],[-16.6,-95.7],[-16.6,-98],[-16.3,-99.6],[-15.4,-100.5],[-13.8,-100.7],[-11.4,-100.7],[-8.6,-100.7],[-5.6,-100.7],[-2.6,-100.7],[.4,-100.7],[3.4,-100.7],[6.4,-100.7],[9.4,-100.6],[12.4,-100.6],[15.4,-100.6],[18.4,-100.6],[21.4,-100.6],[24.4,-100.6],[27.4,-100.6],[30.4,-100.6],[33.4,-100.6],[36.4,-100.6],[39.4,-100.6],[42.4,-100.6],[45.4,-100.6],[48.4,-100.6],[51.4,-100.6],[54.4,-100.6],[57.4,-100.6],[60.4,-100.6],[63.4,-100.6],[66.4,-100.6],[69.4,-100.6],[72.4,-100.6],[75.4,-100.6],[78.4,-100.6],[81.4,-100.6],[84.4,-100.6],[87.4,-100.6],[90.4,-100.6],[93.4,-100.5],[96.4,-100.5],[99.3,-100.4],[102.2,-100.3],[105.1,-100.2],[108,-100.1],[111,-100.1],[114,-100.1],[117,-100.1],[120,-100.1],[123,-100.1],[126,-100.1],[129,-100.1],[132,-100.1],[135,-100.1],[138,-100.1],[141,-100.1],[144,-100.1],[147,-100.1],[150,-100.1],[153,-100.1],[156,-100.1],[159,-100.2],[161.7,-100.5],[164.1,-101.3],[165.9,-102.8],[166.9,-104.9],[167.3,-107.6],[167.4,-110.5],[167.4,-113.4],[167.3,-116.4],[167.2,-119.4],[167.1,-122.4],[167,-125.5],[166.9,-128.5],[166.8,-131.5],[166.7,-134.5],[166.7,-137.5],[166.6,-140.5],[166.5,-143.5],[166.4,-146.5],[166.3,-149.5],[166.2,-152.5],[166.1,-155.5],[166,-158.5],[166,-161.5],[165.9,-164.5],[165.8,-167.5],[165.7,-170.5],[165.6,-173.5],[165.5,-176.5],[165.4,-179.5],[165.4,-182.5],[165.3,-185.5],[165.2,-188.5],[165.1,-191.5],[165,-194.5],[164.9,-197.5],[164.8,-200.5],[164.7,-203.5],[164.7,-206.5],[164.6,-209.5],[164.5,-212.5],[164.4,-215.5],[164.3,-218.5],[164.2,-221.5],[164.1,-224.5],[164,-227.5],[164,-230.5],[163.9,-233.5],[163.8,-236.5],[163.7,-239.5],[163.6,-242.5],[163.5,-245.5],[163.3,-248.5],[163,-251.3],[162.2,-253.7],[160.9,-255.5],[158.8,-256.7],[156.2,-257.2],[153.4,-257.4],[150.4,-257.5],[147.4,-257.5],[144.4,-257.4],[141.4,-257.4],[138.4,-257.4],[135.4,-257.4],[132.4,-257.4],[129.4,-257.4],[126.4,-257.3],[123.4,-257.3],[120.4,-257.3],[117.4,-257.3],[114.4,-257.3],[111.4,-257.3],[108.4,-257.2],[105.4,-257.2],[102.4,-257.2],[99.4,-257.2],[96.4,-257.2],[93.4,-257.2],[90.4,-257.1],[87.3,-257.1],[84.3,-257.1],[81.3,-257.1],[78.3,-257.1],[75.3,-257.1],[72.3,-257],[69.3,-257],[66.3,-257],[63.3,-257],[60.3,-257],[57.3,-257],[54.3,-257],[51.3,-256.9],[48.3,-256.9],[45.3,-256.9],[42.3,-256.9],[39.3,-256.9],[36.3,-257],[33.5,-257],[31,-257],[29.1,-257.3],[27.9,-258.1],[27.2,-259.7],[26.8,-261.9],[26.3,-264.6],[25.7,-267.5],[24.8,-270.3],[23.8,-273.1],[22.6,-275.8],[21.3,-278.5],[19.7,-281],[18,-283.5],[16.1,-285.8],[14.1,-288],[12,-290.1],[9.7,-292],[7.3,-293.8],[4.8,-295.4],[2.2,-296.9],[-.5,-298.2],[-3.3,-299.3],[-6.1,-300.2],[-9,-300.9],[-11.9,-301.5],[-14.9,-301.8],[-17.9,-302],[-20.8,-301.9],[-23.8,-301.7],[-26.8,-301.3],[-29.7,-300.6],[-32.5,-299.8],[-35.4,-298.8],[-38.1,-297.6],[-40.7,-296.2],[-43.3,-294.7],[-45.8,-293],[-48.1,-291.2],[-50.3,-289.2],[-52.4,-287],[-54.3,-284.8],[-56.1,-282.3],[-57.7,-279.8],[-59.1,-277.2],[-60.4,-274.5],[-61.4,-271.7],[-62.3,-268.9],[-63,-266],[-63.5,-263],[-63.9,-260.1],[-64,-257.1],[-63.9,-254.1],[-63.7,-251.1],[-63.2,-248.2],[-62.6,-245.3],[-61.8,-242.4],[-60.8,-239.6],[-59.6,-236.9],[-58.2,-234.2],[-56.6,-231.7],[-54.9,-229.2],[-53.1,-226.9],[-51,-224.7],[-48.9,-222.6],[-46.6,-220.7],[-44.2,-218.9],[-41.7,-217.3],[-39.1,-215.8],[-36.4,-214.6],[-33.7,-213.5],[-30.8,-212.6],[-27.9,-211.8],[-25,-211.3],[-22,-210.9],[-19,-210.8],[-16.1,-210.8],[-13.1,-211.1],[-10.1,-211.5],[-7.2,-212.1],[-4.3,-212.9],[-1.5,-213.9],[1.2,-215.1],[3.9,-216.5],[6.4,-218],[8.9,-219.7],[11.2,-221.5],[13.4,-223.6],[15.5,-225.7],[17.4,-228],[19.2,-230.4],[20.8,-232.9],[22.2,-235.5],[23.5,-238.2],[24.6,-241],[25.4,-243.9],[26.2,-246.8],[26.7,-249.7],[27,-252.7],[27.1,-255.6],[27,-258.6],[26.8,-261.6],[26.3,-264.5],[25.7,-267.5],[24.8,-270.3],[23.8,-273.1],[22.6,-275.9],[21.3,-278.5],[19.7,-281.1],[18,-283.5],[16.1,-285.8],[14.1,-288],[12,-290.1],[9.7,-292],[7.3,-293.8],[4.8,-295.4],[2.2,-296.9],[-.5,-298.2],[-3.3,-299.3],[-6.1,-300.2],[-9,-300.9],[-11.9,-301.5],[-14.9,-301.8],[-17.9,-302],[-20.8,-301.9],[-23.8,-301.7],[-26.8,-301.3],[-29.7,-300.6],[-32.5,-299.8],[-35.4,-298.8],[-38.1,-297.6],[-40.7,-296.3],[-43.3,-294.7],[-45.8,-293],[-48.1,-291.2],[-50.3,-289.2],[-52.4,-287],[-54.3,-284.8],[-56.1,-282.4],[-57.7,-279.8],[-59.1,-277.2],[-60.4,-274.5],[-61.5,-271.7],[-62.3,-268.9],[-63,-266],[-63.6,-263.1],[-63.9,-260.1],[-64,-257.1],[-63.9,-254.1],[-63.7,-251.1],[-63.2,-248.2],[-62.6,-245.3],[-61.8,-242.4],[-60.8,-239.6],[-59.6,-236.9],[-58.2,-234.2],[-56.7,-231.7],[-54.9,-229.2],[-53.1,-226.9],[-51.1,-224.7],[-48.9,-222.6],[-46.6,-220.7],[-44.2,-218.9],[-41.7,-217.3],[-39.1,-215.8],[-36.4,-214.6],[-33.7,-213.5],[-30.8,-212.6],[-28,-211.8],[-25.3,-211.3],[-22.9,-211],[-21.3,-210.6],[-20.5,-209.7],[-20.2,-208.2],[-20.2,-205.9],[-20.3,-203.1],[-20.3,-200.2],[-20.3,-197.2],[-20.3,-194.2],[-20.3,-191.2],[-20.3,-188.2],[-20.3,-185.2],[-20.3,-182.2],[-20.3,-179.2],[-20.3,-176.1],[-20.3,-173.1],[-20.4,-170.1],[-20.4,-167.1],[-20.4,-164.1],[-20.4,-161.1],[-20.4,-158.1],[-20.4,-155.1],[-20.4,-152.1],[-20.4,-149.1],[-20.4,-146.1],[-20.4,-143.1],[-20.4,-140.1],[-20.4,-137.1],[-20.4,-134.1],[-20.4,-131.1],[-20.4,-128.1],[-20.4,-125.1],[-20.4,-122.1],[-20.4,-119.1],[-20.4,-116.1],[-20.4,-113.1],[-20.5,-110.1],[-20.5,-107.1],[-20.5,-104.1],[-20.5,-101.1],[-20.5,-98.1],[-20.5,-95.1],[-20.5,-92.1],[-20.5,-89.1],[-20.5,-86.1],[-20.5,-83.1],[-20.5,-80.1],[-20.5,-77.1],[-20.5,-74.1],[-20.5,-71.1],[-20.5,-68],[-20.5,-65],[-20.5,-62],[-20.5,-59],[-20.5,-56],[-20.5,-53],[-20.6,-50],[-20.6,-47],[-20.6,-44],[-20.6,-41],[-20.6,-38],[-20.6,-35],[-20.6,-32],[-20.6,-29],[-20.6,-26]];var q=(i,t=document)=>t.querySelector(i),Re=(i,t=document)=>[...t.querySelectorAll(i)],gi=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},he=(i,t,e)=>i<t?t:i>e?e:i,Qa=(i,t,e)=>i+(t-i)*e,io=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,$t=Math.PI,Fi=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),pr=matchMedia("(prefers-reduced-motion: reduce)").matches,rs=matchMedia("(pointer: coarse)").matches,ea=!0,Gu=new URLSearchParams(location.search),Nt=0;try{Nt=(Gu.get("lang")||localStorage.nvhtn_lang)==="en"?1:0}catch{}var K=i=>(El[i]||[i,i])[Nt],We=(i,t=0)=>new Intl.NumberFormat(Nt?"en-US":"vi-VN",{maximumFractionDigits:t,minimumFractionDigits:t}).format(i),tn=Cl.p,Op=Cl.z,ao=Cl.lifts,S={mode:"fly",h:16.7,date:new Date,cut:-1,exp:0,expT:0,day:1e3,play:!1,place:0,tour:!1,meas:!1,fog:1,names:!0,quality:"auto",rain:0,rainT:0,sens:1,photo:0,intro:!1,hidden:new Set},$e=q("#c"),lt;try{lt=new _l($e)}catch(i){throw q("#mo").innerHTML=`<p class="loi">${Nt?"This page needs WebGL2. Please open it in a recent version of Chrome, Edge, Firefox or Safari.":"Trang n\xE0y c\u1EA7n WebGL2. H\xE3y m\u1EDF b\u1EB1ng Chrome, Edge, Firefox ho\u1EB7c Safari phi\xEAn b\u1EA3n m\u1EDBi."}</p>`,i}var fi=new wi,fe=new hn(50,innerWidth/innerHeight,.12,7e3),Ht=new bl,ki=new yl,qt=new Ml,we=new Sl,de=new Al,pi,En=[],bp=null,Rl=null,xp=null,ye=null;fi.add(ki.mesh,Ht.root,qt.root,qt.dyn);var X={p:new U(-150,70,110),yaw:0,pit:0,fov:50},At={t:new U(66,16,-36),yaw:0,pit:.35,d:170},nt={x:-1,y:-.3,z:-22,v:0,bob:0},Rt=(i,t,e)=>new U(i,t,e),Bl=(i,t,e=Rt())=>e.set(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),mi=(i,t)=>{let e=Rt().subVectors(t,i).normalize();return[Math.atan2(e.x,e.z),Math.asin(he(e.y,-1,1))]},Bp=q("#ui"),jn=(i,t,e="nut",n="")=>`<button class="${e}" ${n}>${pn[i]||""}${t?`<span>${t}</span>`:""}</button>`;function zl(){Bp.innerHTML=`
<button class="hieu" id="hieu" aria-label="${K("info")}">${pn.logo}<span><b>${K("brand")}</b><small>${K("sub")}</small></span></button>
<div class="che-do tam" id="cd" role="group">${["fly","walk","drive"].map(t=>`<button data-m="${t}" aria-pressed="false">${pn[t]}<span>${K(t)}</span></button>`).join("")}</div>
<nav class="khu tam" id="khu">${Op.map(t=>`<button data-z="${t.k}" title="${t.t}">${pn[t.k]}<span>${Nt?t.te:t.t}</span></button>`).join("")}</nav>
<section class="ds tam" id="ds" hidden></section>
<section class="ghi tam" id="ghi"><div class="k" id="gk"></div><h1 id="gt"></h1><p id="gd"></p><div class="so" id="gs"></div><div class="dk">${jn("prev","","nut v",`id="pv" aria-label="${K("prev")}"`)}<span class="dem" id="gn"></span>${jn("next","","nut v",`id="nx" aria-label="${K("next")}"`)}${jn("list","","nut v",`id="ls" aria-label="${K("list")}"`)}<span class="d"></span>${jn("door",K("inside"),"nut",'id="io"')}</div></section>
<div class="gio" id="gio" role="slider" tabindex="0" aria-label="${Nt?"Time of day":"Gi\u1EDD trong ng\xE0y"}" aria-valuemin="0" aria-valuemax="24"><svg viewBox="0 0 330 150"></svg><button class="ngay" id="ngay"></button><div class="so"><b id="gh"></b><span id="gp"></span></div></div>
<div class="phai"><div class="bd tam" id="bd"><canvas width="560" height="560"></canvas><button class="x" id="bdx" aria-label="${Nt?"Enlarge map":"Ph\xF3ng to b\u1EA3n \u0111\u1ED3"}">${pn.big}</button><small>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></small></div>
<div class="cc tam" id="cc">${["tour","lantern","fire","breathe","rain","sound","photo","share","set"].map(t=>`<button data-c="${t}" data-t="${K(t)}" aria-label="${K(t)}" aria-pressed="false">${pn[t]}</button>`).join("")}</div></div>
<div class="bim tam" id="bim">${["floors","layers","explode","build","measure","search","info"].map(t=>`<button data-b="${t}" aria-pressed="false">${pn[t]}<span>${K(t)}</span></button>`).join("")}</div>
<section class="bang tam" id="bang" hidden></section>
<div class="goc tam" id="goc" hidden></div><section class="tm tam" id="tm" hidden></section>
<div class="tho" id="tho" hidden><div></div><span></span></div>
<div class="can" id="can" hidden><i></i></div><div class="lai" id="lai" hidden><button data-g="b">${K("brake")}</button><button data-g="g">${K("gas")}</button></div>
<div class="tin" id="tin" role="status"></div>`;let i=q(".hien");i||(i=gi("button","nut hien"),document.body.append(i),i.onclick=()=>Fs(!1)),i.textContent=K("hideHint"),Zx(),zp(),Kn(),gr(),document.documentElement.lang=Nt?"en":"vi"}var yp;function vi(i,t=2600){let e=q("#tin");!e||!i||(e.textContent=i,e.classList.add("on"),clearTimeout(yp),yp=setTimeout(()=>e.classList.remove("on"),t))}function Fs(i){document.body.classList.toggle("trong",i),S.hideUI=i}var _p=(i,t)=>{let e=t<12.05;return i<-17?t>18&&t<23.2?"night":"late":i<-6?e?"dawn":t<23?"night":"late":i<-1.2?e?"dawn":"dusk":i<6?e?"sunrise":"sunset":i<17?e?"morning":"golden":t>10.8&&t<13.2?"noon":e?"morning":"after"},Iu=i=>{let t=Math.round((i%24+24)%24*60)%1440;return`${String(t/60|0).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`};function zp(){let i=q("#gio svg"),t=165,e=146,n=128,s=c=>$t+c/24*$t,r=(c,l)=>[t+Math.cos(s(c))*l,e+Math.sin(s(c))*l].map(h=>h.toFixed(1)),a="",o=[];for(let c=0;c<48;c++){let l=c/2+.25,h=Nl(l),f=h>8?"#ffd28a":h>-1?"#ff9d45":h>-10?"#6f78b8":"#33527e",[u,d]=r(c/2+.06,n),[p,x]=r(c/2+.44,n);a+=`<path d="M${u} ${d}A${n} ${n} 0 0 1 ${p} ${x}" stroke="${f}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`}for(let c of[0,6,12,18,24]){let[l,h]=r(c,n-17);a+=`<text x="${l}" y="${+h+4-(c%24?0:3)}" text-anchor="middle" font-size="11.5" fill="#dbe7f2" style="paint-order:stroke" stroke="rgba(6,16,30,.6)" stroke-width="3">${c}</text>`}i.innerHTML=`<path d="M${t-n} ${e}A${n} ${n} 0 0 1 ${t+n} ${e}" stroke="transparent" stroke-width="46" fill="none"/>${a}<g id="kim"><circle r="11.500" fill="#edf4fa"/><circle id="kimm" r="6.500" fill="#ffa63d"/></g>`,Gp()}var Nl=i=>yu(S.date,i)[0]*180/$t;function Gp(){let i=q("#kim");if(!i)return;let t=$t+S.h/24*$t;i.setAttribute("transform",`translate(${165+Math.cos(t)*128} ${146+Math.sin(t)*128})`);let e=Nl(S.h);q("#kimm").setAttribute("fill",e>-1?"#ffa63d":"#33527e"),q("#gh").textContent=Iu(S.h),q("#gp").textContent=K(_p(e,S.h));let n=q("#gio");n.setAttribute("aria-valuenow",S.h.toFixed(2)),n.setAttribute("aria-valuetext",Iu(S.h)+" "+K(_p(e,S.h))),q("#ngay").innerHTML=new Intl.DateTimeFormat(Nt?"en-GB":"vi-VN",{day:"numeric",month:Nt?"short":"numeric",year:"numeric"}).format(S.date)}var Mp=0,dr=!0;function Ls(i,t){S.h=(i%24+24)%24,dr=!0,Gp()}var so=i=>Op.find(t=>t.k===i),_n=i=>{let t=ye?.levels[i]?.[0]||"";return i<0?"":Nt?t.replace("T\u1EA6NG H\u1EA6M","Basement").replace("T\u1EA6NG","Level").replace("S\xC2N","Yard").replace("M\xC1I","Roof"):t.charAt(0)+t.slice(1).toLowerCase()};function Kn(i){let t=i||tn[S.place];if(!q("#gt"))return;q("#gk").textContent=i?i.kk:Nt?so(t.z).te:so(t.z).t,q("#gt").textContent=Nt&&t.te||t.t,q("#gd").textContent=Nt?t.de||t.d||"":t.d||"";let e=t.r&&En.find(a=>a.id===t.r),n="",s=t.l??-1;ye&&s>=0&&(n+=`<span>${K("floor")} <b>${_n(s).replace(/^(Tầng|Level) /,"")}</b></span><span>${K("elev")} <b>${(ye.levels[s][1]>=0?"+":"")+We(ye.levels[s][1],2)} m</b></span>`),e&&(n+=`<span>${K("area")} <b>${We(e.a)} m\xB2</b></span>`),q("#gs").innerHTML=n,q("#gs").hidden=!n,q("#gn").textContent=i?"":`${S.place+1} / ${tn.length}`,Re("#khu button").forEach(a=>a.setAttribute("aria-current",!i&&a.dataset.z===t.z));let r=q("#io span");r&&(r.textContent=S.inside?K("outside"):K("inside")),Re("#ds .muc").forEach(a=>a.setAttribute("aria-current",+a.dataset.i===S.place))}function Sp(i){let t=q("#ds");if(!t.hidden&&t.dataset.z===i){t.hidden=!0;return}t.hidden=!1,t.dataset.z=i;let e=so(i);t.innerHTML=`<div class="dau"><h2>${e?Nt?e.te:e.t:K("list")}</h2><button class="x" aria-label="${K("close")}">${pn.x}</button></div><div class="cuon">${tn.map((n,s)=>!e||n.z===i?`<button class="muc" data-i="${s}" aria-current="${s===S.place}"><span><b>${Nt?n.te:n.t}</b></span><span class="t">${n.l>=0?_n(n.l):""}</span></button>`:"").join("")}</div>`,q(".x",t).onclick=()=>t.hidden=!0,Re(".muc",t).forEach(n=>n.onclick=()=>{Cn(),mr(+n.dataset.i),innerWidth<1180&&(t.hidden=!0)})}var se=null;function Rn(i,t,e={}){let[n,s]=e.yaw!==void 0?[e.yaw,e.pit]:mi(i,t),r=X.p.distanceTo(i),a=pr?.01:e.dur??he(1.1+r/95,1.3,4.6),o=(n-X.yaw+$t*3)%($t*2)-$t;return new Promise(c=>{se={a:X.p.clone(),b:i.clone(),y0:X.yaw,dy:o,p0:X.pit,p1:s,f0:X.fov,f1:e.fov||(S.mode==="fly"?50:66),t:0,dur:a,up:e.up??Math.min(26,r*.14),r:c,q:t&&t.clone()}})}function Hn(i){let t=X.p;if(i)At.t.copy(i);else{let n=Bl(X.yaw,X.pit),s=n.y<-.05?he((t.y-6)/-n.y,12,260):Math.min(90,60);At.t.copy(t).addScaledVector(n,s)}let e=Rt().subVectors(t,At.t);At.d=e.length(),At.yaw=Math.atan2(e.x,e.z),At.pit=Math.asin(he(e.y/At.d,-1,1))}var to=q("#man"),ro=async(i,t)=>{to.innerHTML=t?`<b>${t}</b>`:"",to.classList.add("on"),await Qr(pr?30:330),await i(),to.innerHTML&&await Qr(300),requestAnimationFrame(()=>requestAnimationFrame(()=>to.classList.remove("on")))},Qr=i=>new Promise(t=>setTimeout(t,i)),eo=0;async function mr(i,t={}){Vp();let e=++eo;S.place=(i+tn.length)%tn.length;let n=tn[S.place];if(ns(!1),S.day<1e3&&!t.keep&&is(1e3),lo(0),S.inside=!!n.in,Kn(),n.in){let s=$t/2-n.a,r=S.mode==="walk"&&X.p.distanceTo(Rt(...n.p))<26&&Math.abs(X.p.y-n.p[1])<2,a=()=>{Qe("walk",!0),nt.x=n.p[0],nt.z=n.p[2],nt.y=n.p[1]-1.62;let o=we.near(n.p[0],n.p[1]-1.2,n.p[2],3);o&&(nt.x=o.x,nt.y=o.y,nt.z=o.z),X.p.set(nt.x,nt.y+1.62,nt.z),X.yaw=s,X.pit=-.03,se=null,nt.wy=nt.y};if(r&&!pr){await Rn(Rt(...n.p),null,{yaw:s,pit:-.03,up:0,dur:1.4,fov:66}),e===eo&&a();return}await ro(async()=>{await na(n.l),e===eo&&(a(),Ht.refresh(X.p,!0))})}else{let s=Rt(...n.p),r=Rt(...n.q),a=n.p[1]<3;if(a){s.y=n.p[1];let l=we.near(s.x,s.y+1.5,s.z,5,.3,6);l&&s.set(l.x,l.y+1.62,l.z)}let o=X.p.distanceTo(s)>520||S.mode==="walk"&&Ou()>.5&&X.p.y<60,c=()=>{a?(Qe("walk",!0),nt.x=s.x,nt.y=s.y-1.62,nt.z=s.z,nt.wy=nt.y):(Qe("fly",!0),Hn(r))};o?await ro(async()=>{Qe("fly",!0);let[l,h]=mi(s,r);X.p.copy(s),X.yaw=l,X.pit=h,X.fov=a?66:50,se=null,c(),Ht.refresh(X.p,!0)}):(Qe("fly",!0),await Rn(s,r,{fov:a?66:50}),e===eo&&c())}}function Bx(){if(Cn(),S.inside){S.inside=!1;let i=X.p.y,t=Rt(98,0,-34),e=Rt().subVectors(X.p,t);e.y=0,e.length()<4&&e.set(-1,0,.6),e.normalize();let n=Ui(),s=t.clone().addScaledVector(e,i<-1?70:118);s.y=i<-1?64:he(i+18,18,110),ro(async()=>{Qe("fly",!0);let r=Rt(X.p.x*.6+t.x*.4,Math.max(0,i),X.p.z*.6+t.z*.4),[a,o]=mi(s,r);X.p.copy(s),X.yaw=a,X.pit=o,X.fov=50,Hn(r),n>=0&&ye.man[n].S&&n!==4&&co(n,!1)}).then(()=>Kn())}else{let i=S.cut>=0?S.cut:-1,t=i>=0?tn.findIndex(e=>e.in&&e.l===i):-1;if(i>=0&&t<0){Vu(i);return}if(t<0){let e=tn[S.place].z;if(t=tn.findIndex(n=>n.in&&n.z===e),t<0){let n=1e9;tn.forEach((s,r)=>{if(!s.in)return;let a=Rt(...s.p).distanceTo(At.t);a<n&&(n=a,t=r)})}}mr(t)}}async function Vu(i){let t=En.filter(e=>e.l===i&&!/^(GIẾNG|HỘP|BỂ|GAIN|KT)/i.test(e.n)).sort((e,n)=>n.a-e.a)[0];t&&Gl(t)}async function Gl(i){ns(!1),is(1e3),lo(0);let t=ye.levels[i.l][1];await ro(async()=>{await na(i.l);let e=we.near(i.c[0],t+1.2,i.c[1],9,.3,4)||we.near(i.c[0],t+1.2,i.c[1],14,.2,6);if(!e){vi(K("noWalk"));return}Qe("walk",!0),Object.assign(nt,e),nt.wy=nt.y,X.p.set(e.x,e.y+1.62,e.z);let n=0,s=0;for(let r=0;r<24;r++){let a=r/24*$t*2,o=0;for(;o<18&&we.floor(e.x+Math.sin(a)*o,e.y,e.z+Math.cos(a)*o)!==null;)o+=.6;o>n&&(n=o,s=a)}X.yaw=s,X.pit=-.04,se=null,S.inside=!0,Ht.refresh(X.p,!0)}),Kn({t:oo(i.n),d:"",kk:_n(i.l),l:i.l,r:i.id})}var oo=i=>(i=i.replace(/_/g," ").trim(),i.charAt(0).toUpperCase()+i.slice(1).toLowerCase()),Ui=(i=X.p.y-1.2)=>{if(!ye)return-1;let t=-1;return X.p.x>-4&&X.p.x<153&&X.p.z>-85&&X.p.z<9?(ye.levels.forEach(([n,s],r)=>{s<=i+.7&&r!==26&&(t=r)}),t):-1};async function na(i){if(i<0)return;let t=[i,i+1,i-1,i+2].filter(e=>e>=0&&e<ye.man.length);await Ht.chunk(i,"R"),await Promise.all(t.map(e=>Ht.chunk(e,"R")))}var mt={kind:"suv",x:-13.5,y:-.56,z:-24,a:0,v:0,st:0,third:!0,auto:!1,s:0},Ds={};function Vp(){S.introT&&(S.introT=0,Fs(!1))}function Qe(i,t){Vp(),innerWidth<1025&&q("#ds")&&(q("#ds").hidden=!0);let e=S.mode;if(!(i===e&&t)){if(se=null,S.follow=null,S.cut0=S.cut,i!=="fly"&&ns(!1),S.mode=i,$e.classList.toggle("do",S.meas),!t){if(Cn(),i==="fly"){if(e!=="fly"){let n=X.p.clone(),s=Bl(X.yaw,0),r=n.clone().addScaledVector(s,30);r.y=Math.max(2,n.y);let a=n.clone().addScaledVector(s,-46);if(a.y=Math.max(n.y+26,28),Ui()>=0){let o=Rt(n.x-74,0,n.z+38).normalize();a=Rt(74,0,-38).addScaledVector(o,130),a.y=Math.max(46,n.y+20),r.set(n.x,Math.max(2,n.y),n.z)}Rn(a,r,{fov:50}).then(()=>S.mode==="fly"&&Hn(r))}S.inside=!1,Kn()}if(i==="walk"){let n=e==="drive"?Rt(mt.x,mt.y+2,mt.z):Rt(At.t.x,Math.max(At.t.y,1.4),At.t.z);if(e==="fly"&&S.cut0>=0){let o=S.cut0;S.cut0=-1,Vu(o),gr();return}let s=qt.cls(At.t.x,At.t.z)===5,r=e==="drive"?we.near(n.x,n.y,n.z,9):s?we.near(18,1.5,12,8):we.near(At.t.x,2,At.t.z,40);(!r||r.y<-3&&e!=="drive")&&(r=we.near(8,1.5,-30,10)),Object.assign(nt,r),nt.wy=nt.y;let a=e==="drive"?mt.a:mi(Rt(r.x,0,r.z),Rt(66,0,-34))[0];S.inside=!1,Rn(Rt(r.x,r.y+1.62,r.z),null,{yaw:a,pit:.06,fov:66})}i==="drive"&&Fu()}i==="drive"&&t&&Fu(!0),i==="fly"&&t&&Hn(),gr()}}function Fu(i){if(!i){let e=1e9,n=X.p.x,s=X.p.z;hi.forEach((o,c)=>{let l=Math.hypot(o[0]-n,o[1]-s);l<e&&(e=l,mt.s=c)});let r=hi[mt.s],a=hi[(mt.s+3)%hi.length];mt.x=r[0],mt.z=r[1],mt.y=-.56,mt.a=Math.atan2(a[0]-r[0],a[1]-r[1]),mt.v=0}mt.cy=mt.a;let t=Hp();Rn(t.p,null,{yaw:t.y,pit:t.i,fov:62,dur:1.8}),vi(K(rs?"driveTouch":"driveHint"),5200)}function Hp(){let i=mt.kind==="moto";if(!mt.third)return{p:Rt(mt.x+Math.sin(mt.a)*(i?-.05:.25)+(i?0:Math.cos(mt.a)*.32),mt.y+(i?1.62:1.32),mt.z+Math.cos(mt.a)*(i?-.05:.25)-(i?0:Math.sin(mt.a)*.32)),y:mt.a+(mt.ly||0),i:-.03+(mt.li||0)};let t=i?5.2:7.6,e=i?2.3:2.9,n=(mt.cy??mt.a)+(mt.ly||0),s=t,r=mt.y+1.5;for(let o=1;o<=t;o+=.5)if(mt.y<-1&&we.floor(mt.x-Math.sin(n)*o,mt.y,mt.z-Math.cos(n)*o,1.2,1.6)===null){s=Math.max(2.4,o-.5);break}let a=Rt(mt.x-Math.sin(n)*s,mt.y+(mt.y<-1?Math.min(e,2.05):e),mt.z-Math.cos(n)*s);return{p:a,y:n,i:Math.atan2(r-a.y,s)+(mt.li||0)}}function gr(){document.body.classList.toggle("di",S.mode==="walk"),document.body.classList.toggle("xe",S.mode==="drive"),Re("#cd button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===S.mode));let i=q("#goc");i&&(q("#can").hidden=!(rs&&S.mode!=="fly"),q("#lai").hidden=!(rs&&S.mode==="drive"),S.mode==="drive"?(i.hidden=!1,i.innerHTML=`<b id="kmh">0 km/h</b>${jn("",mt.kind==="moto"?K("car"):K("moto"),"nut",'data-v="k"')}${jn("",K("camV"),"nut",'data-v="c"')}<button class="nut" data-v="a" aria-pressed="${mt.auto}">${K("auto")}</button>`,Re("[data-v]",i).forEach(t=>t.onclick=()=>{let e=t.dataset.v;e==="k"&&(mt.kind=mt.kind==="moto"?"suv":"moto"),e==="c"&&(mt.third=!mt.third),e==="a"&&(mt.auto=!mt.auto),gr()})):S.pathOn||(i.hidden=!0))}var Wp=()=>ye.levels.map((i,t)=>t).filter(i=>i!==4&&i!==26),zx=i=>{let t=ye.levels[i][1],e=ye.levels.slice(i+1).find((n,s)=>i+1+s!==4&&n[1]>t+2);return Math.min(2.85,(e?e[1]-t:4)*.74)},Lu=[];function Hu(i){Lu.forEach(t=>t.e.remove()),Lu=i.map(t=>{let e=gi("div","n "+(t.c||""),t.h);return q("#nhan").append(e),t.f&&(e.onclick=t.f),{...t,e,p:t.p}})}var Wu=()=>{let i=it.uGrM.value;it.uGrM.value=S.cut>=0?i&-17:Vn[4]===0?i|16:i};function co(i,t=!0){S.cut=i,Wu(),lo(0,!0);let e=ye.levels[i][1]+zx(i);it.uCut.value.set(0,-1,0,e),it.uCutOn.value=1,bu(!0),it.uLvM.value=i<4?(2<<i)-1:i>=26?134217727:(1<<i+1)-1,Ht.chunk(i,"R"),i&&Ht.chunk(i-1,"R"),Ht.insDirty=!0,lt.shDirty=!0;let n=ye.levels[i][1],s=En.filter(a=>a.l===i&&a.a>13&&!/^(GIẾNG|HỘP|GAIN|BUỒNG|THANG|P\. ĐỆM)/i.test(a.n)).sort((a,o)=>o.a-a.a).slice(0,rs?12:24);if(Hu(s.map(a=>({p:Rt(a.c[0],n+1.4,a.c[1]),h:`<span class="p">${Fi(oo(a.n))}</span>`,f:()=>{Gl(a)},pr:a.a}))),Re(".toa button").forEach(a=>a.setAttribute("aria-current",+a.dataset.l===i)),t){Qe("fly",!0),S.inside=!1;let a=En.filter(u=>u.l===i),o=78,c=-36;if(a.length){let u=0,d=0,p=0;for(let x of a)u+=x.a,d+=x.c[0]*x.a,p+=x.c[1]*x.a;o=d/u,c=p/u}let l=i<5?1.35:i<11?1.05:.78,h=i<4?Rt(o-62,n+150,c+58):Rt(o-46*l,n+96*l,c+70*l),f=Rt(o,n,c);Rn(h,f,{fov:46}).then(()=>S.mode==="fly"&&S.cut===i&&Hn(f))}let r=En.filter(a=>a.l===i&&!/^(GIẾNG|HỘP|GAIN)/i.test(a.n));Kn({kk:Nt?"Floor by floor":"Xem t\u1EEBng t\u1EA7ng",t:_n(i),d:Nt?`${r.length} named rooms. Click a label to enter that room.`:`${r.length} ph\xF2ng c\xF3 t\xEAn. B\u1EA5m v\xE0o nh\xE3n \u0111\u1EC3 b\u01B0\u1EDBc v\xE0o ph\xF2ng \u0111\xF3.`,l:i,te:_n(i)}),q("#gs").innerHTML+=`<span>${K("area")} <b>${We(r.reduce((a,o)=>a+o.a,0))} m\xB2</b></span>`}function ns(i=!0){S.cut<0||(S.cut=-1,Wu(),it.uCutOn.value=0,bu(!1),it.uLvM.value=134217727,Hu([]),ho(),lt.shDirty=!0,Ht.insDirty=!0,Re(".toa button").forEach(t=>t.setAttribute("aria-current",!1)),i&&Kn())}function lo(i,t){S.expT=i,t&&(S.exp=i,qp());let e=q("#xr");e&&+e.value!==i&&(e.value=i,ta(e))}function qp(){let i=it.uOff.value;for(let t=0;t<27;t++)i[t]=S.exp?t<5?0:(t-5)*S.exp:0;lt.shDirty=!0}var Pl=null;function Nu(){if(Pl)return Pl;let i=q("#nap"),t=0,e=ye.man.length;return i&&(i.textContent=K("loadIn")),Pl=(async()=>{for(let n=0;n<e;n+=3){await Promise.all([n,n+1,n+2].filter(r=>r<e).map(r=>Ht.chunk(r,"R"))),t=Math.min(e,n+3);let s=q("#nap");s&&(s.textContent=t<e?`${K("loadIn")} ${Math.round(t/e*100)}%`:"")}})(),Pl}function is(i){S.day=i,it.uDay.value=i>=1e3?1e4:i,Ht.insDirty=!0,lt.shDirty=!0;let t=q("#br");if(t){t.value=i,ta(t);let e=new Date(2025,11,19);e.setDate(e.getDate()+Math.round(i));let n=gp.filter(s=>s[0]<=i).pop();q("#bd1").textContent=`${K("day")} ${We(Math.round(i))}`,q("#bd2").textContent=new Intl.DateTimeFormat(Nt?"en-GB":"vi-VN",{day:"numeric",month:"long",year:"numeric"}).format(e),q("#bd3").textContent=n[Nt?2:1]}}var Vn=Rs.map(()=>0);function kl(){let i=0,t=0;Vn.forEach((e,n)=>{e===0&&(i|=1<<n),e===1&&(t|=1<<n)}),it.uGrM.value=i,it.uGhost.value=t,Wu(),Ht.boltsOn=Vn[1]===0&&Vn[2]!==0,Ht.insDirty=!0,lt.shDirty=!0,Re(".lop .ba").forEach((e,n)=>Re("button",e).forEach((s,r)=>s.setAttribute("aria-pressed",Vn[n]===r))),Vn.some(e=>e)&&Nu()}var Gx=[()=>0,i=>[0,1].includes(i)?0:[7].includes(i)?1:2,i=>i===1?0:i===0?1:2,i=>[0,1,7].includes(i)?0:1,i=>[8,9,3,7].includes(i)?0:[0,2,5,6].includes(i)?1:2,i=>[2,5,6,10,3].includes(i)?0:2],ta=i=>i.style.setProperty("--v",(i.value-i.min)/(i.max-i.min)*100+"%"),Ja=null,Xp=()=>{if(Ja)return Ja;Ja=Rs.map(()=>0);for(let i=0;i<ye.nr;i++)Ja[Ht.el[i*8+1]]++;return Ja},Li=null;function as(i){(i==="floors"||i==="build"||i==="layers")&&ir(lt.r,fe);let t=q("#bang");if(Li===i||!i){t.hidden=!0;let n=Li;Li=null,Re("#bim button").forEach(s=>s.setAttribute("aria-pressed",!1)),n==="measure"&&(S.meas=!1,$e.classList.remove("do")),n==="build"&&(S.play=!1);return}Li==="measure"&&(S.meas=!1,$e.classList.remove("do")),innerWidth<1025&&(q("#ds").hidden=!0),Li=i,Re("#bim button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.b===i)),t.hidden=!1,t.className="bang tam";let e=(n,s="")=>`<div class="dau"><h2>${n}</h2><button class="x" aria-label="${K("close")}">${pn.x}</button></div><div class="cuon">${s}</div>`;if(i==="floors"){let n=Wp().map(r=>{let a=1e9,o=-1e9;for(let c of En)if(c.l===r)for(let l of c.o)a=Math.min(a,l[0]),o=Math.max(o,l[0]);return[r,a,o]}),s="";for(let[r,a,o]of n.reverse()){r===3&&(s+="<hr>");let c=ye.levels[r][1];s+=`<button data-l="${r}" class="${r<4?"h":""}" aria-current="${S.cut===r}"><span>${_n(r).replace("T\u1EA7ng h\u1EA7m","H\u1EA7m").replace("Basement","Base.")}</span><i style="margin-left:${he((a+4)/157*100,0,90).toFixed(1)}%;width:${he((o-a)/157*100,4,100).toFixed(1)}%"></i><em>${(c>=0?"+":"")+We(c,1)}</em></button>`}t.innerHTML=e(K("floors"),`<p>${K("floorHelp")}</p><div class="toa">${s}</div><div class="hang" style="margin-top:12px">${jn("",K("allF"),"nut",'id="fa"')}${jn("walk",K("enterF"),"nut chinh",'id="fe"')}</div>`),Re(".toa button",t).forEach(r=>r.onclick=()=>{Cn(),S.inside=!1,co(+r.dataset.l)}),q("#fa").onclick=()=>ns(),q("#fe").onclick=()=>Vu(S.cut>=0?S.cut:5)}if(i==="layers"){let n=Xp();t.innerHTML=e(K("layers"),`<p>${K("lHelp")}</p><div class="hang">${[0,1,2,3,4,5].map(s=>`<button class="nut" data-p="${s}">${K("p"+s)}</button>`).join("")}</div><div class="lop">${Rs.map((s,r)=>`<span>${s[Nt]}</span><span class="kq2">${We(n[r])}</span><span class="ba">${["on","xray","off"].map((a,o)=>`<button data-g="${r}" data-v="${o}" aria-pressed="${Vn[r]===o}">${K(a)}</button>`).join("")}</span>`).join("")}</div><p id="nap" style="margin-top:10px"></p>`),Re("[data-g]",t).forEach(s=>s.onclick=()=>{Vn[+s.dataset.g]=+s.dataset.v,kl()}),Re("[data-p]",t).forEach(s=>s.onclick=()=>{Rs.forEach((r,a)=>Vn[a]=Gx[+s.dataset.p](a)),kl(),+s.dataset.p==2&&S.mode==="fly"&&(ns(),Rn(Rt(8,30,-6),Rt(66,14,-46),{fov:50}).then(()=>Hn(Rt(66,14,-46))))})}if(i==="explode"){t.innerHTML=e(K("explode"),`<p>${K("xHelp")}</p><div class="dong"><label for="xr">${K("xDist")}</label><b id="xv">${We(S.expT,1)} m</b></div><input type="range" id="xr" min="0" max="7" step=".1" value="${S.expT}"><p id="nap"></p>`);let n=q("#xr");ta(n),n.oninput=()=>{ns(),S.expT=+n.value,ta(n),q("#xv").textContent=We(S.expT,1)+" m",Nu()},S.expT||(n.value=3.2,n.oninput()),S.mode!=="fly"?Qe("fly"):Rn(Rt(-96,96,96),Rt(92,52,-36),{fov:50}).then(()=>Hn(Rt(92,52,-36)))}if(i==="build"){t.innerHTML=e(K("build"),`<p>${K("bHelp")}</p><div class="dong"><b id="bd1" style="font-size:22px"></b><span id="bd2"></span></div><p id="bd3" style="color:var(--duoc);font-weight:600"></p><input type="range" id="br" min="0" max="1000" step="1" value="${S.day}" aria-label="${K("day")}"><div class="hang"><button class="nut chinh" id="bp">${K("play")}</button><button class="nut" id="ba">${K("allF")}</button></div><p id="nap"></p>`),ns(),Nu();let n=q("#br");n.oninput=()=>{S.play=!1,q("#bp").textContent=K("play"),is(+n.value)},q("#bp").onclick=()=>{S.play=!S.play,S.play&&S.day>=999&&is(0),q("#bp").textContent=K(S.play?"pause":"play")},q("#ba").onclick=()=>{S.play=!1,q("#bp").textContent=K("play"),is(1e3)},is(S.day),S.mode!=="fly"&&Qe("fly")}if(i==="measure"&&(S.meas=!0,$e.classList.add("do"),t.innerHTML=e(K("measure"),`<p>${K("mHelp")}</p><div id="ml"></div><button class="nut" id="mc">${K("clear")}</button>`),q("#mc").onclick=()=>{Vl.length=0,Is=null,ku()},ku()),i==="search"){t.innerHTML=e(K("search"),`<input type="search" id="sq" placeholder="${K("sPh")}" autocomplete="off" aria-label="${K("search")}"><div class="hang" style="margin-top:10px">${jn("door",K("exit"),"nut",'id="se"')}<label class="nut" style="cursor:pointer"><input type="checkbox" id="sl" ${S.lift!==!1?"checked":""}> ${K("lift")}</label></div><div id="sr"></div>`);let n=q("#sq");n.oninput=()=>wp(n.value),q("#sl").onchange=s=>S.lift=s.target.checked,q("#se").onclick=()=>Kp(),wp(""),rs||n.focus()}if(i==="info"){Li=null,t.hidden=!0,Re("#bim button").forEach(n=>n.setAttribute("aria-pressed",!1)),Hl(0);return}i==="set"&&Vx(t,e),q(".x",t).onclick=()=>as(null)}function Vx(i,t){let e=(r,a)=>`<div class="dong"><label for="s_${r}">${K(r)}</label><input type="checkbox" class="gat" role="switch" id="s_${r}" ${a?"checked":""}></div>`,n=S.date;i.innerHTML=t(K("set"),e("sName",S.names)+e("sMap",!q("#bd").hidden)+e("sFog",S.fog)+e("sPeople",qt.people)+e("sCars",qt.cars)+`<div class="dong"><label for="s_q">${K("sQ")}</label><select id="s_q" style="width:150px">${[["auto","qA"],["uhd","qU"],["high","qH"],["mid","qM"],["low","qL"]].map(([r,a])=>`<option value="${r}" ${S.quality===r?"selected":""}>${K(a)}</option>`).join("")}</select></div><p class="qi" id="s_qi"></p><div class="dong"><label for="s_l">${K("sLang")}</label><select id="s_l" style="width:150px"><option value="0" ${Nt?"":"selected"}>Ti\u1EBFng Vi\u1EC7t</option><option value="1" ${Nt?"selected":""}>English</option></select></div><div class="dong"><label for="s_d">${K("sDate")}</label><input type="date" id="s_d" style="width:150px" value="${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}"></div><div class="dong"><label for="s_s">${K("sSens")}</label><input type="range" id="s_s" min=".4" max="2" step=".1" value="${S.sens}" style="width:150px"></div><div class="hang" style="margin-top:10px">${jn("",K("sPng"),"nut",'id="s_png"')}${jn("",K("sFull"),"nut",'id="s_full"')}${jn("",K("sHide"),"nut",'id="s_hide"')}</div><p>${K("keys")}</p>`),rm(),q("#s_sName").onchange=r=>{S.names=r.target.checked,q("#nhan").style.display=S.names?"":"none"},q("#s_sMap").onchange=r=>q("#bd").hidden=!r.target.checked,q("#s_sFog").onchange=r=>{S.fog=+r.target.checked,dr=!0},q("#s_sPeople").onchange=r=>qt.people=r.target.checked,q("#s_sCars").onchange=r=>qt.cars=r.target.checked,q("#s_q").onchange=r=>{S.quality=r.target.value,vr()},q("#s_l").onchange=r=>{Nt=+r.target.value;try{localStorage.nvhtn_lang=Nt?"en":"vi"}catch{}Li=null,zl(),ho(),as("set")},q("#s_d").onchange=r=>{let a=r.target.value.split("-").map(Number);a[0]&&(S.date=new Date(a[0],a[1]-1,a[2]),dr=!0,zp())};let s=q("#s_s");ta(s),s.oninput=()=>{S.sens=+s.value,ta(s)},q("#s_png").onclick=()=>Kx(),q("#s_full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}),q("#s_hide").onclick=()=>Fs(!0)}var Cu=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase();function wp(i){let t=q("#sr");i=Cu(i.trim());let e=i.split(/\s+/).filter(Boolean),n=En.filter(s=>!/^(GIẾNG|HỘP|GAIN)/i.test(s.n)&&(s.pl??=Cu(s.n+" "+_n(s.l)+" "+(s.k||"")))&&e.every(r=>s.pl.includes(r))).map(s=>{let r=s.pn??=Cu(s.n).trim(),a=(" "+r+" ").indexOf(" "+i+" ");return[r===i?0:a===0?1:a>0?2:e.every(o=>(" "+s.pl+" ").includes(" "+o+" "))?3:4,s]}).sort((s,r)=>s[0]-r[0]||r[1].a-s[1].a).map(s=>s[1]).slice(0,i?60:14);t.innerHTML=n.length?n.map(s=>`<div class="muc" style="align-items:center"><span><b>${Fi(oo(s.n))}</b><small>${_n(s.l)}, ${We(s.a)} m\xB2</small></span><span class="t">${`<button class="nut v" data-r="${s.id}">${K("route")}</button> <button class="nut v" data-g="${s.id}">${K("go")}</button>`}</span></div>`).join(""):`<p>${K("noRoom")}</p>`,Re("[data-g]",t).forEach(s=>s.onclick=()=>{Cn(),Gl(En.find(r=>r.id==s.dataset.g))}),Re("[data-r]",t).forEach(s=>s.onclick=()=>$p(En.find(r=>r.id==s.dataset.r)))}var jp=()=>S.mode==="walk"&&we.site(nt.x,nt.y,nt.z,.6,1)!==null?[nt.x,nt.y,nt.z]:[1,-.3,-24];async function $p(i){vi(K("routing"),9e3);let t=ye.levels[i.l][1],e=we.near(i.c[0],t+1.2,i.c[1],9,.2,4),n=e?[e.x,e.y,e.z]:[i.c[0],t,i.c[1]];qu(jp(),[n],S.lift!==!1,oo(i.n))}async function Kp(){vi(K("routing"),9e3);let i=[];for(let[e,n]of[[40,-24],[40,-60],[60,-82],[100,4],[60,4],[150,-20],[150,-60],[118,-79],[30,2],[130,4],[90,-80]]){let s=we.near(e,.8,n,4,.3,2.2);s&&i.push([s.x,s.y,s.z,4])}let t=jp();qu(t,i,!1,K("exit"))}async function qu(i,t,e,n){xp??=mp(we,ao);let s=await xp(i,t,e);if(!s.ok){vi(K("noRoute"));return}let r=Wx(s.p);pi.setPath(r),S.path=r,S.pathOn=!0;let a=0;for(let l=1;l<r.length;l++)a+=Math.abs(r[l][1]-r[l-1][1]);let o=Math.max(1,Math.round((s.len/1.25+a*1.1)/60));if(q("#tin").classList.remove("on"),S.mode!=="walk"){Qe("walk",!0),Object.assign(nt,{x:r[0][0],y:r[0][1],z:r[0][2]}),nt.wy=nt.y;let l=r[Math.min(r.length-1,8)];X.p.set(nt.x,nt.y+1.62,nt.z),X.yaw=mi(Rt(nt.x,0,nt.z),Rt(l[0],0,l[2]))[0],X.pit=-.12,na(Ui())}else{let l=r[Math.min(r.length-1,8)];X.yaw=mi(Rt(nt.x,0,nt.z),Rt(l[0],0,l[2]))[0]}let c=q("#goc");c.hidden=!1,c.innerHTML=`<b>${Fi(n)}: ${We(s.len)} m, ${o} ${Nt?"min":"ph\xFAt"}</b><button class="nut chinh" id="gf">${K("follow")}</button><button class="nut v" id="gx" aria-label="${K("close")}">${pn.x}</button>`,q("#gf").onclick=()=>{S.follow?(S.follow=null,q("#gf").textContent=K("follow")):(S.follow={i:0},q("#gf").textContent=K("stop"))},q("#gx").onclick=Hx}function Hx(){S.pathOn=!1,S.follow=null,S.path=null,pi.setPath(null),q("#goc").hidden=!0,gr()}function Wx(i){let t=i.map(e=>e.slice());for(let e=0;e<6;e++)t=t.map((n,s)=>{if(!s||s===t.length-1)return n;let r=t[s-1],a=t[s+1];return Math.hypot(r[0]-n[0],r[2]-n[2])>2||Math.hypot(a[0]-n[0],a[2]-n[2])>2||Math.abs(r[1]-n[1])>2||Math.abs(a[1]-n[1])>2?n:[(r[0]+n[0]*2+a[0])/4,(r[1]+n[1]*2+a[1])/4,(r[2]+n[2]*2+a[2])/4]});return t}var Ll=null,Yp=0;function qx(){if(S.mode!=="walk"||S.tour||S.follow){q("#tm").hidden||(q("#tm").hidden=!0);return}let i=null;for(let t of ao)for(let e of t)Math.abs(e[2]-nt.y)<1&&Math.hypot(e[1]-nt.x,e[3]-nt.z)<3.2&&(i=t);if(i&&i!==Ll&&performance.now()>Yp){Ll=i;let t=q("#tm"),e=i.reduce((n,s)=>Math.abs(s[2]-nt.y)<Math.abs(n[2]-nt.y)?s:n)[0];t.hidden=!1,t.innerHTML=`<div class="dau" style="padding:0"><h2>${K("liftT")}</h2><button class="x">${pn.x}</button></div><div class="so">${i.slice().reverse().map(n=>`<button data-l="${n[0]}" aria-current="${n[0]===e}">${n[0]<4?(Nt?"B":"H")+(4-n[0]):n[0]-4}</button>`).join("")}</div>`,q(".x",t).onclick=()=>{t.hidden=!0},Re("[data-l]",t).forEach(n=>n.onclick=()=>Xu(i.find(s=>s[0]==n.dataset.l),e))}else i||(Ll=null,q("#tm").hidden=!0)}async function Xu(i,t){q("#tm").hidden=!0,Yp=performance.now()+4e3,de.ding(i[0]>t);let e=n=>n<4?(Nt?"B":"H")+(4-n):n-4;await ro(async()=>{let n=na(i[0]),s=i[0]>t?1:-1;for(let a=t;a!==i[0]+s;a+=s)a!==4&&(to.innerHTML=`<b>${e(a)}</b>`,await Qr(pr?20:Math.max(70,560/Math.abs(i[0]-t))));await n;let r=we.near(i[1],i[2]+1,i[3],5)||{x:i[1],y:i[2],z:i[3]};Object.assign(nt,r),nt.wy=nt.y,X.p.set(nt.x,nt.y+1.62,nt.z),Ht.refresh(X.p,!0)},e(t)),de.ding(1),Ll=ao.find(n=>n.includes(i)),S.inside=!0,Kn({kk:K("liftT"),t:_n(i[0]),te:_n(i[0]),d:"",l:i[0]})}var Vl=[],Is=null;function Xx(i){de.drop(),Is?(Vl.push([Is,i.clone()]),Is=null):Is=i.clone(),ku()}function ku(){let i=q("#ml");i&&(i.innerHTML=Vl.map(([t,e],n)=>`<div class="dong"><span>${n+1}. <b>${We(t.distanceTo(e),2)} m</b></span><span style="color:var(--mo);font-size:12.5px">${Nt?"flat":"ngang"} ${We(Math.hypot(t.x-e.x,t.z-e.z),2)}, ${Nt?"height":"cao"} ${We(Math.abs(t.y-e.y),2)}</span></div>`).join(""))}async function Jp(i){i>=ye.nr&&(i=ye.leafpar[i-ye.nr]),it.uSel.value=i,de.drop(),Rl||(Rl=await Kr("info.bin"),bp=new Float32Array((await bn("bbox.bin")).buffer));let t=Rl.c,e=u=>Rl.s[t[u][i]]||"",n=Ht.el[i*8],s=Ht.el[i*8+1],r=e(8),a=e(9),o=[...new Set([...(r+" "+a).matchAll(/\b(?:KT|KC|MEP|CQ|ME|KTS)[-.]?\d{2,3}(?:[-.]\d{2,3}){0,2}(?:-[A-Z]{2}\d{2})?/g)].map(u=>u[0]))].slice(0,5).join(", "),c=(u,d)=>d?`<dt>${u}</dt><dd>${d}</dd>`:"",l=ye.mats[t[10][i]],h=u=>u.replace(/_/g," ").trim();Li&&as(null);let f=q("#bang");f.hidden=!1,f.className="bang tam the",f.innerHTML=`<div class="dau"><h2>${Fi(e(1))}</h2><button class="x" aria-label="${K("close")}">${pn.x}</button></div><div class="cuon"><h3>${Fi(h(e(3)))}</h3><dl>${c(Nt?"Group":"Nh\xF3m",Rs[s][Nt])}${c(K("fam"),Fi(h(e(2))))}${c(K("floor"),_n(n))}${c(K("mark"),Fi(e(7)))}${c(K("area"),t[4][i]?We(t[4][i],2)+" m\xB2":"")}${c(K("vol"),t[5][i]?We(t[5][i],3)+" m\xB3":"")}${c(K("len"),t[6][i]?We(t[6][i],2)+" m":"")}${c(K("mat"),l?Fi(h(l.n).replace(/^(NVHTN|KT|KC) /,"")):"")}${c(K("src"),o)}${c("Revit ID",t[0][i])}</dl>${(r||a)&&r+a!==o?`<div class="gc">${Fi([a,r].filter(Boolean).join(`
`)).replace(/\n/g,"<br>")}</div>`:""}<div class="hang"><button class="nut chinh" id="ef">${K("flyEl")}</button><button class="nut" id="eh">${K("hideEl")}</button><button class="nut" id="eg">${K("onlyG")}</button></div></div>`,q(".x",f).onclick=()=>{f.hidden=!0,it.uSel.value=-1},q("#ef").onclick=()=>{let u=bp.subarray(i*6,i*6+6),d=Rt((u[0]+u[3])/2,(u[1]+u[4])/2,(u[2]+u[5])/2),p=he(Math.hypot(u[3]-u[0],u[4]-u[1],u[5]-u[2])*1.25,3,90),x=Rt().subVectors(X.p,d).setY(0);x.length()<.1&&x.set(-1,0,1),x.normalize().multiplyScalar(p),x.y=p*.45;let m=d.clone().add(x);Qe("fly",!0),Rn(m,d,{fov:50}).then(()=>Hn(d))},q("#eh").onclick=()=>{it.uHide.value=i,it.uSel.value=-1,f.hidden=!0,vi(K("hideEl")),lt.shDirty=!0},q("#eg").onclick=()=>{Rs.forEach((u,d)=>Vn[d]=d===s?0:1),kl(),f.hidden=!0,it.uSel.value=-1,as("layers")}}function Hl(i){let t=q(".hoso");if(t&&i===void 0){t.remove();return}t||(t=gi("div","hoso"),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),Bp.append(t),t.onclick=o=>{o.target===t&&t.remove()});let e=Nt,n=Xp(),s=[[e?"Elements read from Revit":"S\u1ED1 c\u1EA5u ki\u1EC7n \u0111\u1ECDc t\u1EEB Revit",We(ye.nr)],...Rs.map((o,c)=>[o[e],We(n[c])]),[e?"Named rooms and shafts":"Ph\xF2ng v\xE0 gi\u1EBFng c\xF3 t\xEAn",We(En.length)],[e?"Bored piles":"C\u1ECDc khoan nh\u1ED3i",e?"271 (166 of D1000, 105 of D1200)":"271 (166 c\u1ECDc D1000, 105 c\u1ECDc D1200)"],[e?"Parking bays":"\xD4 \u0111\u1ED7 xe",e?"1,258 motorbikes, 752 cars, 11 accessible":"1.258 xe m\xE1y, 752 \xF4 t\xF4, 11 \xF4 cho ng\u01B0\u1EDDi khuy\u1EBFt t\u1EADt"],[e?"Level \xB10.000":"C\u1ED1t \xB10,000",e?"+9.39 m national datum":"+9,39 m h\u1EC7 cao \u0111\u1ED9 qu\u1ED1c gia"]];t.innerHTML=`<div class="khung"><nav>${Au.map((o,c)=>`<button data-k="${c}" aria-current="${c===i}">${o.k[e]}</button>`).join("")}</nav><article>${Au[i].h(e,s)}</article></div><button class="x" aria-label="${K("close")}">${pn.x}</button>`,Re("nav button",t).forEach(o=>o.onclick=()=>Hl(+o.dataset.k)),q(".x",t).onclick=()=>t.remove();let r=q("#cot");if(r){let o=Wp().map(l=>[l,En.filter(h=>h.l===l&&!/^(GIẾNG|HỘP|GAIN)/i.test(h.n)).reduce((h,f)=>h+f.a,0)]).filter(l=>l[1]).reverse(),c=Math.max(...o.map(l=>l[1]));r.innerHTML=o.map(([l,h])=>`<button data-l="${l}" style="text-align:left">${_n(l)}</button><i style="width:${(h/c*100).toFixed(1)}%"></i><em>${We(h)} m\xB2</em>`).join(""),Re("[data-l]",r).forEach(l=>l.onclick=()=>{t.remove(),co(+l.dataset.l)})}let a=q("#anh");a&&(a.innerHTML=Eu.map((o,c)=>`<figure><img src="${window.__EMBED_IMG?.[o[0]]||`anh/${o[0]}.jpg`}" alt="${o[e?2:1]}" loading="lazy" data-k="${c}"><figcaption><span>${o[e?2:1]}${o[3]?`<br><small style="color:var(--mo)">${e?"Image":"\u1EA2nh"}: ${o[3]}</small>`:""}</span>${o[4]?`<button class="nut" data-v="${c}">${e?"Same angle in 3D":"Xem g\xF3c n\xE0y trong 3D"}</button>`:""}</figcaption></figure>`).join(""),Re("img",a).forEach(o=>{o.onerror=()=>o.closest("figure").remove(),o.onclick=()=>{let c=gi("div","phong",`<img src="${o.src}" alt="">`);c.onclick=()=>c.remove(),document.body.append(c)}}),Re("[data-v]",a).forEach(o=>o.onclick=()=>{let c=Eu[+o.dataset.v];if(t.remove(),Cn(),typeof c[4]=="string"){mr(tn.findIndex(l=>l.k===c[4]));return}ns(!1),S.day<1e3&&is(1e3),lo(0),Qe("fly",!0),Ls(c[6]),S.inside=!1,Kn({kk:c[3]?Nt?"Same angle as the image":"G\xF3c theo \u1EA3nh ph\u1ED1i c\u1EA3nh":Nt?"Viewpoint":"G\xF3c nh\xECn",t:c[1],te:c[2],d:c[3]&&"\u1EA2nh: "+c[3],de:c[3]&&"Image: "+c[3]}),Rn(Rt(...c[4]),Rt(...c[5]),{fov:50}).then(()=>Hn(Rt(...c[5])))})),q(".x",t).focus()}function Cn(){S.tour&&(S.tour=!1,eo++,ss("tour",!1))}var ss=(i,t)=>q(`#cc [data-c=${i}]`)?.setAttribute("aria-pressed",t);async function jx(){if(S.tour=!S.tour,ss("tour",S.tour),!S.tour)return;vi(K("tourOn"),4200);let i=tn.map((e,n)=>n).filter(e=>!["ham"].includes(tn[e].z)||tn[e].k==="baixe1"),t=i.indexOf(S.place);for(;S.tour&&(t=(t+1)%i.length,await mr(i[t]),!!S.tour);)S.pan=(Math.random()<.5?1:-1)*.035,await Qr(tn[i[t]].in?6200:7200),S.pan=0;S.pan=0}var hr=null;function $x(){let i=q("#tho");hr=hr?null:{t:0},i.hidden=!hr,ss("breathe",!!hr)}function Kx(){S.png=!0}async function Yx(){if(S.photo)return;S.photo=1;let i=gi("div","chup",`<div>${K("accum")} <b id="ck">0</b>%</div>`);document.body.append(i),S.chup=i}function Jx(){let i=`#v=${[S.mode,X.p.x.toFixed(1),X.p.y.toFixed(1),X.p.z.toFixed(1),X.yaw.toFixed(3),X.pit.toFixed(3),S.h.toFixed(2),S.cut].join(",")}`;history.replaceState(null,"",i);let t=location.href,e=()=>vi(K("copied"));navigator.clipboard?.writeText(t).then(e,()=>{let n=gi("textarea");n.value=t,document.body.append(n),n.select(),document.execCommand("copy"),n.remove(),e()})}var Zp={tour:jx,lantern(){pi.lanterns(X.p,Bl(X.yaw,0)),Nl(S.h)>-2&&Tp(19.1)},fire(){pi.fire(!0,de),Nl(S.h)>-4&&Tp(19.6)},breathe:$x,rain(){S.rainT=S.rainT?0:1,ss("rain",!!S.rainT)},sound(){de.set(!de.on),ss("sound",de.on)},photo:Yx,share:Jx,set(){as("set")}},Xn=null;function Tp(i){Xn={a:S.h,b:i,t:0}}function Zx(){q("#hieu").onclick=()=>Hl(0),Re("#cd button").forEach(c=>c.onclick=()=>Qe(c.dataset.m)),Re("#khu button").forEach(c=>c.onclick=()=>{Sp(c.dataset.z)}),q("#pv").onclick=()=>{Cn(),mr(S.place-1)},q("#nx").onclick=()=>{Cn(),mr(S.place+1)},q("#ls").onclick=()=>Sp(""),q("#io").onclick=Bx,Re("#cc button").forEach(c=>c.onclick=()=>Zp[c.dataset.c]()),Re("#bim button").forEach(c=>c.onclick=()=>as(c.dataset.b)),ss("sound",de.on),ss("rain",!!S.rainT),ss("tour",S.tour);let i=q("#gio"),t=q("svg",i),e=c=>{let l=t.getBoundingClientRect(),h=l.width/330,f=(c.clientX-l.left)/h-165,u=(c.clientY-l.top)/h-146,d=Math.atan2(u,f);d>0&&(d=d>$t/2?-$t:0),Xn=null,Ls(he((d+$t)/$t*24,0,23.98))};t.onpointerdown=c=>{t.setPointerCapture(c.pointerId),t.dg=1,e(c)},t.onpointermove=c=>t.dg&&e(c),t.onpointerup=t.onpointercancel=()=>t.dg=0,i.onkeydown=c=>{let l={ArrowRight:.25,ArrowUp:.25,ArrowLeft:-.25,ArrowDown:-.25,PageUp:1,PageDown:-1}[c.key];l&&(Xn=null,Ls(S.h+l),c.preventDefault(),c.stopPropagation())},q("#ngay").onclick=()=>{Li!=="set"&&as("set"),q("#s_d")?.focus()};let n=q("#bd");q("#bdx").onclick=()=>n.classList.toggle("to"),q("canvas",n).onclick=c=>{let l=c.target.getBoundingClientRect(),h=(c.clientX-l.left)/l.width,f=(c.clientY-l.top)/l.height,[u,d]=ny(h,f);if(Cn(),S.mode==="walk"&&!Ul()){let p=we.near(u,2,d,12);p&&(Object.assign(nt,p),nt.wy=nt.y,Rn(Rt(p.x,p.y+1.62,p.z),null,{yaw:X.yaw,pit:0,fov:66,up:18}))}else if(S.mode==="walk"){let p=we.near(u,nt.y+1,d,3,.2,3);p&&(Object.assign(nt,p),nt.wy=nt.y,X.p.set(p.x,p.y+1.62,p.z))}else if(S.mode==="drive")mt.x=u,mt.z=d,Fu();else{let p=Rt(u,Math.max(4,At.t.y*.4),d),x=X.p.clone().add(p.clone().sub(At.t));Rn(x,p,{fov:50}).then(()=>Hn(p))}};let s=q("#can"),r=q("i",s),a=null;s.onpointerdown=c=>{a=c.pointerId,s.setPointerCapture(a),o(c)};let o=c=>{let l=s.getBoundingClientRect(),h=l.width/2,f=(c.clientX-l.left-h)/h,u=(c.clientY-l.top-h)/h,d=Math.hypot(f,u);d>1&&(f/=d,u/=d),Zr.x=f,Zr.y=u,r.style.transform=`translate(${f*h*.6}px,${u*h*.6}px)`};s.onpointermove=c=>c.pointerId===a&&o(c),s.onpointerup=s.onpointercancel=()=>{a=null,Zr.x=Zr.y=0,r.style.transform=""},Re("#lai button").forEach(c=>{c.onpointerdown=l=>{c.setPointerCapture(l.pointerId),$n[c.dataset.g==="g"?"KeyW":"KeyS"]=1},c.onpointerup=c.onpointercancel=()=>{$n[c.dataset.g==="g"?"KeyW":"KeyS"]=0}})}var $n={},Zr={x:0,y:0},Ni=new Map,yn=null,or=null;$e.addEventListener("contextmenu",i=>i.preventDefault());$e.addEventListener("pointerdown",i=>{if($e.setPointerCapture(i.pointerId),Ni.set(i.pointerId,[i.clientX,i.clientY]),$e.focus({preventScroll:!0}),S.introT){uo();return}if(yn={x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t:performance.now(),b:i.button,mv:0,sh:i.shiftKey},Ni.size===2){let[t,e]=[...Ni.values()];or={d:Math.hypot(t[0]-e[0],t[1]-e[1]),x:(t[0]+e[0])/2,y:(t[1]+e[1])/2},yn.mv=99}$e.classList.add("keo")});$e.addEventListener("pointermove",i=>{if(!Ni.has(i.pointerId))return;if(Ni.set(i.pointerId,[i.clientX,i.clientY]),or&&Ni.size===2){let[s,r]=[...Ni.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]),o=(s[0]+r[0])/2,c=(s[1]+r[1])/2;S.mode==="fly"&&!se&&(At.d=he(At.d*or.d/a,3,900),Ap(o-or.x,c-or.y)),or={d:a,x:o,y:c};return}if(!yn)return;let t=i.clientX-yn.x,e=i.clientY-yn.y;if(yn.x=i.clientX,yn.y=i.clientY,yn.mv+=Math.abs(t)+Math.abs(e),yn.mv<5||(S.tour&&Cn(),S.follow)||se&&S.mode!=="fly")return;se=null;let n=.0042*S.sens;S.mode==="fly"?yn.b===2||yn.b===1||yn.sh?Ap(t,e):(At.yaw-=t*n,At.pit=he(At.pit+e*n,-.35,1.55)):S.mode==="walk"?(X.yaw+=t*n*.8,X.pit=he(X.pit+e*n*.8,-1.45,1.45)):(mt.ly=(mt.ly||0)+t*n*.8,mt.li=he((mt.li||0)+e*n*.5,-.6,.6),mt.lt=1.6)});var Qp=i=>{let t=Ni.delete(i.pointerId);if(Ni.size<2&&(or=null),$e.classList.remove("keo"),!t||!yn)return;let e=yn;Ni.size||(yn=null),e.mv<6&&performance.now()-e.t<450&&e.b===0&&i.type==="pointerup"&&em(i.clientX,i.clientY)};$e.addEventListener("pointerup",Qp);$e.addEventListener("pointercancel",Qp);function Ap(i,t){let e=At.d*.00135,n=Rt(Math.cos(At.yaw),0,-Math.sin(At.yaw)),s=Rt(Math.sin(At.yaw),0,Math.cos(At.yaw));At.t.addScaledVector(n,-i*e).addScaledVector(s,-t*e*1.25),tm()}var tm=()=>{At.t.x=he(At.t.x,-560,700),At.t.z=he(At.t.z,-560,700),At.t.y=he(At.t.y,S.cut>=0&&S.cut<4?-17:0,120)};$e.addEventListener("wheel",i=>{if(i.preventDefault(),S.introT){uo();return}S.mode==="fly"?(se=null,Cn(),At.d=he(At.d*Math.exp(he(i.deltaY,-240,240)*.0011),2.5,900)):S.mode==="walk"?X.fov=he(X.fov+i.deltaY*.02,28,82):mt.third=i.deltaY>0},{passive:!1});addEventListener("keydown",i=>{if(/INPUT|SELECT|TEXTAREA/.test(i.target.tagName)||i.ctrlKey||i.metaKey||i.altKey)return;let t=i.code;if(S.intro){if(S.introT){uo();return}if($n[t]=1,/^(Arrow|Key[WASDQE]|Space)/.test(t)&&(i.target===$e||i.target===document.body||/^Key/.test(t))&&((t.startsWith("Arrow")||t==="Space")&&i.preventDefault(),S.tour&&Cn(),S.follow)){S.follow=null;let e=q("#gf");e&&(e.textContent=K("follow"))}if(t==="BracketLeft"&&Ls(S.h-.5),t==="BracketRight"&&Ls(S.h+.5),t==="Digit1"&&Qe("fly"),t==="Digit2"&&Qe("walk"),t==="Digit3"&&Qe("drive"),t==="KeyH"&&Fs(!S.hideUI),t==="KeyC"&&S.mode==="drive"&&(mt.third=!mt.third),t==="KeyB"&&S.mode==="drive"&&de.horn(),t==="Escape"){let e=q(".phong")||q(".hoso");e?e.remove():S.hideUI?Fs(!1):Li?as(null):(q("#ds").hidden=!0,q("#bang").hidden=!0,it.uSel.value=-1,Cn())}}});addEventListener("keyup",i=>{$n[i.code]=0});addEventListener("blur",()=>{for(let i in $n)$n[i]=0});function em(i,t){if(S.tour){Cn();return}am(),it.uExp;let e=nm(i,t);if(S.meas){e&&Xx(e.p);return}let n=Qx(i,t),s=e?e.p.distanceTo(X.p):1e9;if((n?n.distanceTo(X.p):1e9)<s&&n){if(qt.cls(n.x,n.z)===4){ty(n);return}if(S.mode==="walk"){Ep(n);return}}if(e){if(S.mode==="walk"){let a=we.floor(e.p.x,e.p.y,e.p.z,.35,.35);if(a!==null&&s<40&&Math.abs(a-nt.y)<5){Ep(Rt(e.p.x,a,e.p.z));return}}Jp(e.e)}}var ts=null;function Ep(i){ts={x:i.x,z:i.z,t:0},de.drop()}var Ru=new Da;function Qx(i,t){Ru.setFromCamera(new Wt(i/innerWidth*2-1,1-t/innerHeight*2),fe);let e=Ru.ray.direction,n=Ru.ray.origin;if(e.y>-.001)return null;let s=(n.y+.46)/-e.y;if(s>400)return null;let r=n.clone().addScaledVector(e,s),a=qt.cls(r.x,r.z);return a===5||a===0?null:r}function nm(i,t){let e=qt.root.visible;return lt.pick(Ht.root,fe,Ht,i,t,[])}var Cp=0;function ty(i){de.drop(),it.uRip.value[Cp%6].set(i.x,i.z,it.uTime.value),Cp++}var ey=[70,20,330],ur=null,Uu=null,Rp=-9,ny=(i,t)=>{let[e,n,s]=im();return[e+(i-.5)*2*s,n+(t-.5)*2*s]},Ul=()=>S.mode==="walk"&&Ui()>=0&&(nt.y<-1.2||nt.y>2),im=()=>Ul()?[75,-38,86]:S.mode==="fly"?ey:[X.p.x,X.p.z,170];function iy(){let t=new He(1024,1024,{type:Tn}),e=new Ei(-700,700,700,-700,1,900);e.position.set(70,500,20),e.up.set(0,0,-1),e.lookAt(70,0,20),e.updateMatrixWorld();let n=S.date,s=S.h;ki.set(n,9.6),it.uFogD.value=0,ki.mesh.visible=!1,qt.dyn.visible=!1,qt.refreshTrees(Rt(70,0,20),4),lt.scene(fi,e,t);let r=new He(1024,1024);lt.mOut.uniforms.px.value.set(1/1024,1/1024);let a=lt.q.ao;lt.q.ao=0;let o=lt.mOut.uniforms;o.t.value=t.texture,o.on.value=0,o.bl.value=0,o.b.value=lt.bm[0][1].texture,o.ex.value=.72,o.vg.value=0,o.sat.value=.62,lt.quad(lt.mOut,r),lt.q.ao=a;let c=new Uint8Array(1024*1024*4);lt.r.readRenderTargetPixels(r,0,0,1024,1024,c),ur=gi("canvas"),ur.width=ur.height=1024;let l=ur.getContext("2d"),h=l.createImageData(1024,1024);for(let f=0;f<1024;f++)h.data.set(c.subarray((1023-f)*1024*4,(1024-f)*1024*4),f*1024*4);l.putImageData(h,0,0),l.fillStyle="rgba(10,27,48,.28)",l.fillRect(0,0,1024,1024),t.dispose(),r.dispose(),o.vg.value=.35,o.sat.value=1.06,ki.mesh.visible=!0,qt.dyn.visible=!0,qt.tp=null,dr=!0,lt.shDirty=!0}function sy(i){if(Rp===i)return;Rp=i;let t=nt.y,e=Uu||(Uu=gi("canvas"));e.width=810,e.height=495;let n=e.getContext("2d"),s=n.createImageData(810,495),r=s.data;for(let a=0;a<810;a++)for(let o=0;o<495;o++){let c=a*495+o;for(let l=we.o[c];l<we.o[c+1];l++){let h=we.y[l]*.1-17;if(Math.abs(h-t)<1.3){let f=(o*810+a)*4;r[f]=158,r[f+1]=199,r[f+2]=235,r[f+3]=120;break}}}n.putImageData(s,0,0)}var Pp=0;function ry(i){if(i-Pp<(S.mode==="fly"?90:60))return;Pp=i;let t=q("#bd");if(!t||t.hidden||!ur)return;let e=q("canvas",t),n=e.getContext("2d"),s=e.width,[r,a,o]=im(),c=v=>((v-r)/(2*o)+.5)*s,l=v=>((v-a)/(2*o)+.5)*s;n.clearRect(0,0,s,s);let h=1024/1400;if(n.fillStyle="#0c2039",n.fillRect(0,0,s,s),Ul()){let v=Ui();sy(v),n.drawImage(Uu,c(-6),l(-87),162/(2*o)*s,99/(2*o)*s),n.fillStyle="#dbe7f2",n.font="600 26px Onest",n.fillText(_n(v),20,40)}else n.imageSmoothingQuality="high",n.drawImage(ur,c(-630),l(-680),1400/(2*o)*s,1400/(2*o)*s);let f=qt.x.site;if(n.beginPath(),f.forEach((v,b)=>b?n.lineTo(c(v[0]),l(v[1])):n.moveTo(c(v[0]),l(v[1]))),n.closePath(),n.strokeStyle="#ffa63d",n.lineWidth=4,n.stroke(),S.pathOn&&S.path&&(n.beginPath(),S.path.forEach((v,b)=>b?n.lineTo(c(v[0]),l(v[2])):n.moveTo(c(v[0]),l(v[2]))),n.strokeStyle="#ffd08a",n.lineWidth=5,n.stroke()),!Ul()){n.fillStyle="rgba(237,244,250,.95)";for(let v of tn)v.in||(n.beginPath(),n.arc(c(v.p[0]),l(v.p[2]),4,0,7),n.fill())}let u=he(c(X.p.x),14,s-14),d=he(l(X.p.z),14,s-14),p=X.yaw,x=fe.fov*fe.aspect*.5*$t/180;n.save(),n.translate(u,d);let m=n.createRadialGradient(0,0,4,0,0,95);m.addColorStop(0,"rgba(90,184,255,.75)"),m.addColorStop(1,"rgba(90,184,255,0)"),n.fillStyle=m,n.beginPath(),n.moveTo(0,0);let g=$t/2-p;n.arc(0,0,95,g-Math.min(x,1.1),g+Math.min(x,1.1)),n.closePath(),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(0,0,11,0,7),n.fill(),n.fillStyle="#1c7fd6",n.beginPath(),n.arc(0,0,7.5,0,7),n.fill(),n.restore(),n.save(),n.translate(38,s-38),n.rotate(Math.atan2(.7353,.6778)),n.fillStyle="#ffa63d",n.beginPath(),n.moveTo(0,-20),n.lineTo(8,12),n.lineTo(0,6),n.lineTo(-8,12),n.fill(),n.restore(),n.fillStyle="#fff",n.font="700 20px Onest",n.textAlign="center",n.fillText(Nt?"N":"B",38+26*.7353,s-38-26*.6778+4),n.textAlign="start"}var ay=[[-20,64,207,"Nh\xE0 th\u1EDD \u0110\u1EE9c B\xE0","Notre-Dame Cathedral"],[75,24,262,"B\u01B0u \u0111i\u1EC7n Trung t\xE2m","Central Post Office"],[-18,38,-256,"H\u1ED3 Con R\xF9a","Turtle Lake"],[50,80,53,"Diamond Plaza","Diamond Plaza"],[42,92,-118,"Hotel des Arts","Hotel des Arts"],[96,94,-140,"Centec Tower","Centec Tower"],[213,81,169,"mPlaza Saigon","mPlaza Saigon"],[236,114,212,"JW Marriott","JW Marriott"],[-515,30,121,"Dinh \u0110\u1ED9c L\u1EADp","Independence Palace"],[44,30,772,"Nh\xE0 h\xE1t Th\xE0nh ph\u1ED1","Opera House"],[-132,40,600,"UBND Th\xE0nh ph\u1ED1","City Hall"],[-279,268,1249,"Bitexco Financial Tower","Bitexco Financial Tower"],[2921,330,901,"Landmark 81","Landmark 81"],[100,93,-40,"Nh\xE0 v\u0103n h\xF3a Thanh ni\xEAn","Youth Cultural House"]];function ho(){Hu(ay.map(i=>({p:Rt(i[0],i[1],i[2]),h:`<span>${i[Nt?4:3]}<i></i></span>`,city:1,pr:i[3][0]==="N"?9:1})))}var An=Rt();function oy(){let i=innerWidth,t=innerHeight,e=S.cut<0&&(Ou()>.4||S.mode==="walk"&&X.p.y<30&&Ou()>.15),n=[];for(let c of Lu){An.copy(c.p),c.city||(An.y+=0),An.project(fe);let l=An.z<1&&An.z>-1&&Math.abs(An.x)<1.05&&Math.abs(An.y)<1.05&&!(c.city&&e)&&!S.introT,h=(An.x*.5+.5)*i,f=(.5-An.y*.5)*t;l&&c.city&&c.p.distanceTo(X.p)<30&&(l=!1);let u=c.city?120:104;if(l){for(let d of n)if(Math.abs(d[0]-h)<(d[2]+u)/2&&Math.abs(d[1]-f)<(c.city?34:22)){l=!1;break}}l&&n.push([h,f,u]),c.e.style.opacity=l?1:0,c.e.style.visibility=l?"":"hidden",l&&(c.e.style.transform=`translate(${h.toFixed(1)}px,${(f-(c.city?44:12)).toFixed(1)}px)`)}let s=q("#dayso"),r=S.meas?[...Vl]:[];S.meas&&Is&&r.push([Is,Is]);let a="",o=c=>(An.copy(c).project(fe),An.z<1?[(An.x*.5+.5)*i,(.5-An.y*.5)*t]:null);for(let[c,l]of r){let h=o(c),f=o(l);if(!(!h||!f)&&(a+=`<path d="M${h[0]} ${h[1]}L${f[0]} ${f[1]}" stroke="#ffa63d" stroke-width="2.500"/><circle cx="${h[0]}" cy="${h[1]}" r="4.500" fill="#fff" stroke="#ffa63d" stroke-width="2"/><circle cx="${f[0]}" cy="${f[1]}" r="4.500" fill="#fff" stroke="#ffa63d" stroke-width="2"/>`,c!==l)){let u=We(c.distanceTo(l),2)+" m",d=(h[0]+f[0])/2,p=(h[1]+f[1])/2;a+=`<rect x="${d-u.length*4.4-8}" y="${p-25}" width="${u.length*8.8+16}" height="22" rx="5" fill="#ffa63d"/><text x="${d}" y="${p-9.5}" text-anchor="middle" font-size="13.500" font-weight="600" fill="#1b1204">${u}</text>`}}s.dataset.k!==a.length+a.slice(0,60)&&(s.innerHTML=a,s.dataset.k=a.length+a.slice(0,60))}var cr=0;function cy(i){let t=Ht.ao;if(!t)return 1;let e=Math.floor((i.x+6)/.8),n=Math.floor((i.y+17)/.8),s=Math.floor((i.z+87)/.8);if(e<0||n<0||s<0||e>=203||n>=130||s>=124)return 1;let r=(s*130*203+n*203+e)*4;return(t[r]**2+t[r+1]**2+t[r+2]**2+t[r+3]**2)/(4*65025)}var Ou=()=>cr,di={uhd:{px:83e5,out:83e5,ao:1,sh:4096,hq:1,dens:1.3,lod:1.6,ppl:130,car:1,shp:.18},high:{px:42e5,out:83e5,ao:1,sh:4096,hq:1,dens:1.15,lod:1.25,ppl:130,car:1,shp:.18},mid:{px:24e5,out:42e5,ao:1,sh:4096,hq:0,dens:.8,lod:.9,ppl:80,car:.8,shp:.18},low:{lite:1,px:13e5,out:42e5,ao:0,sh:2048,hq:0,dens:.26,lod:.34,ppl:26,car:.32,vd:4e4,shp:.2}};rs&&(Object.assign(di.low,{px:95e4,out:2e6}),di.mid.out=3e6);var Gn="mid",Dp={uhd:.66,high:.76,mid:.78,low:.88},Ip=0;function ly(i,t){let e=++Ip;if(!S.ready){$a(i,t);return}ir(lt.r,fe,{v:i,l:t,cut:!1}).then(()=>{if(!(e!==Ip||S.photo))return $a(i,t),no=[],ir(lt.r,fe)})}function hy(){let i=di[fr[fr.indexOf(Gn)+1]];ir(lt.r,fe).then(()=>{if(i&&S.quality==="auto")return ir(lt.r,fe,{v:!!i.hq,l:!!i.lite,cut:!1})})}function vr(){Gn=S.quality==="auto"?mn:S.quality,di[Gn]||(Gn=mn);let i=di[Gn];lt.scale=S.quality==="auto"||Gn==="low"?ui:1,(Gn!==lt.tier||lt.dpr!==devicePixelRatio)&&(lt.tier=Gn,lt.dpr=devicePixelRatio,ly(!!i.hq,!!i.lite),Ht.lod=i.lod,Ht.insDirty=!0,qt.tp=null),lt.setQ({px:i.px,out:i.out,fo:0,lite:i.lite||0,ao:i.ao,sh:i.sh,shp:i.shp}),rm()}var sm=()=>((/ANGLE \([^,]*, (.+?)(?: \(0x| Direct3D|,|$)/.exec(lt.gpu)||[])[1]||lt.gpu||"?").replace(/\((TM|R)\)/g,"");function rm(){let i=q("#s_qi");i&&(i.textContent=K("qI").replace("%a",`${lt.W} \xD7 ${lt.H}`).replace("%b",`${lt.OW} \xD7 ${lt.OH}`).replace("%c",sm()))}var ui=1,mn="mid",Ps=[],Dl=0,Il=0,Fp=0,Bu=0,fr=["uhd","high","mid","low"];function uy(i,t){if(S.photo||document.hidden||!S.intro){Ps=[],Dl=t;return}if(Il||(Il=t+3500),t<Il){Ps=[],Dl=t;return}if(Ps.push(i),t-Dl<1200||Ps.length<8)return;Dl=t,Ps.sort((r,a)=>r-a);let e=Ps[Ps.length>>1];if(Ps=[],S.ms=e,S.quality!=="auto")return;let n=[mn,ui],s=fr.indexOf(mn);e>26?(S.good=0,S.bad=(S.bad||0)+1,(e>45||S.bad>1)&&(S.bad=0,e>55&&s<3?(mn=fr[Math.min(3,e>90?s+2:s+1)],ui=1):ui>Dp[mn]+.01?ui=Math.max(Dp[mn],ui-.12):s<3&&(mn=fr[s+1],ui=1))):(S.bad=0,e<17.6?(S.good=(S.good||0)+1,S.good>3&&(S.good=0,ui<1?ui=Math.min(1,ui+.08):s>Bu&&Fp<3&&(Fp++,mn=fr[s-1]))):S.good=0),n[0]!==mn?(Il=t+2500,vr()):n[1]!==ui&&vr(),mn==="low"&&e>30&&!rs&&!S.introT&&fy()}var Lp=0;function fy(){if(ea||Lp||/NVIDIA|GeForce|RTX|GTX|Radeon (RX|Pro)|\bArc\b/i.test(lt.gpu)||location.protocol!=="file:"&&!/Windows/.test(navigator.userAgent))return;Lp=1;try{if(sessionStorage.nvhtn_gpu)return;sessionStorage.nvhtn_gpu=1}catch{}let i=gi("div","bgpu",`<p><b>${K("gT")}</b></p><p>${K("gA").replace("%",Fi(sm()))}</p><p>${K(location.protocol==="file:"?"gB":"gC")}</p><button class="nut">${K("gX")}</button>`);i.setAttribute("role","status"),q("button",i).onclick=()=>i.remove(),document.body.append(i)}var no=[],Np=0;function dy(i){let t=it,e=[t.uSunDir.value.x,t.uSunDir.value.y,t.uSunDir.value.z,t.uNight.value,t.uWet.value,t.uIndoor.value,t.uOver.value,t.uDrop.value,t.uLvM.value,t.uGrM.value,t.uGhost.value,t.uDay.value,t.uSel.value,t.uHide.value,t.uCutOn.value,t.uCut.value.x,t.uCut.value.y,t.uCut.value.z,t.uCut.value.w,t.uFogD.value,S.exp,Ht.loaded.size,Ht.dv||0,lt.shN,Gn==="low"?1:0,qt.tp?qt.tp.x+qt.tp.z:0],n=!1;for(let r=0;r<e.length;r++)Math.abs(e[r]-(no[r]??1e9))>(r===4||r===6?.03:r<6?.0015:1e-4)&&(n=!0);return Math.abs(S.exNow/(no.ex||1e-9)-1)>.004&&(n=!0),n&&(no=e,no.ex=S.exNow,Np=i),i-Np>180}function am(){fe.fov=innerWidth<innerHeight?Math.min(84,X.fov*1.32):X.fov,fe.aspect=innerWidth/innerHeight;let i=Bl(X.yaw,X.pit);fe.position.copy(X.p),fe.up.set(0,1,0),fe.lookAt(An.copy(X.p).add(i));let t=S.mode==="fly"?he(Math.max(At.d*.012,(X.p.y-90)*.012),.15,2):.1;fe.near=t,fe.updateProjectionMatrix(),fe.updateMatrixWorld()}var Pu=(i,t,e,n)=>($n[i]||$n[t]?1:0)-($n[e]||$n[n]?1:0);function py(i,t){let e=Pu("KeyW","ArrowUp","KeyS","ArrowDown")-(S.mode!=="drive"?Zr.y:0),n=Pu("KeyD","ArrowRight","KeyA","ArrowLeft")+Zr.x,s=$n.ShiftLeft||$n.ShiftRight?2.6:1;if(se){se.t=Math.min(1,se.t+i/se.dur);let u=io(se.t);if(X.p.lerpVectors(se.a,se.b,u),X.p.y+=Math.sin($t*u)*se.up,se.q&&se.t>0){let[d,p]=mi(X.p,se.q),x=se.y0+se.dy*u,m=Qa(se.p0,se.p1,u),g=io(he(se.t*1.6,0,1)),v=(d-x+$t*3)%($t*2)-$t;X.yaw=x+v*g,X.pit=Qa(m,p,g)}else X.yaw=se.y0+se.dy*u,X.pit=Qa(se.p0,se.p1,u);if(X.fov=Qa(se.f0,se.f1,u),se.t>=1){let d=se.r;se=null,X.yaw%=$t*2,d()}return}if(S.mode==="fly"){if(e||n){let v=he(At.d*.55,8,130)*s*i,b=Rt(-Math.sin(At.yaw),0,-Math.cos(At.yaw)),_=Rt(Math.cos(At.yaw),0,-Math.sin(At.yaw));At.t.addScaledVector(b,e*v).addScaledVector(_,n*v)}let u=Pu("KeyE","Space","KeyQ","KeyQ");u&&(At.t.y+=u*he(At.d*.4,6,60)*i*s),tm(),S.pan&&(At.yaw+=S.pan*i);let d=Math.cos(At.pit),p=Rt(At.t.x+Math.sin(At.yaw)*d*At.d,At.t.y+Math.sin(At.pit)*At.d,At.t.z+Math.cos(At.yaw)*d*At.d);p.y<1.1&&S.cut<0&&(p.y=1.1),X.p.lerp(p,1-Math.exp(-i*14));let[x,m]=mi(X.p,At.t),g=(x-X.yaw+$t*3)%($t*2)-$t;X.yaw+=g*(1-Math.exp(-i*20)),X.pit+=(m-X.pit)*(1-Math.exp(-i*20)),X.fov+=(50-X.fov)*Math.min(1,i*4);return}if(S.mode==="walk"){let u=0,d=0,p=0;if(S.follow&&S.path){let m=S.path,g=S.follow.i;for(;g<m.length-1&&Math.hypot(m[g][0]-nt.x,m[g][2]-nt.z)<.9;)g++;S.follow.i=g;let v=m[g];if(Math.abs(v[1]-nt.y)>2.4&&Math.hypot(v[0]-nt.x,v[2]-nt.z)<4){let w=Ui(),R=ao.find(D=>D.some(C=>Math.hypot(C[1]-nt.x,C[3]-nt.z)<9&&Math.abs(C[2]-nt.y)<2)),y=R&&R.reduce((D,C)=>Math.abs(C[2]-v[1])<Math.abs(D[2]-v[1])?C:D),T=S.follow;S.follow=null,y&&Xu(y,w).then(()=>{if(S.pathOn){S.follow=T;let D=q("#gf");D&&(D.textContent=K("stop"))}});return}let b=v[0]-nt.x,_=v[2]-nt.z,E=Math.hypot(b,_);if(g>=m.length-1&&E<.9){S.follow=null;let w=q("#gf");w&&(w.textContent=K("follow"))}else{let w=2.3*i;nt.x+=b/E*Math.min(w,E),nt.z+=_/E*Math.min(w,E),nt.y+=(v[1]-nt.y)*Math.min(1,i*5),p=2.3;let R=m[Math.min(m.length-1,g+5)],[y]=mi(Rt(nt.x,0,nt.z),Rt(R[0],0,R[2])),T=(y-X.yaw+$t*3)%($t*2)-$t;X.yaw+=T*Math.min(1,i*2.6),X.pit+=(he((R[1]-nt.y)*.12,-.35,.3)-.05-X.pit)*Math.min(1,i*2)}}else{if(e||n){ts=null;let m=1.75*s,g=Math.max(1,Math.hypot(e,n));u=(Math.sin(X.yaw)*e-Math.cos(X.yaw)*n)/g*m,d=(Math.cos(X.yaw)*e+Math.sin(X.yaw)*n)/g*m}else if(ts){let m=ts.x-nt.x,g=ts.z-nt.z,v=Math.hypot(m,g);if(ts.t+=i,v<.25||ts.t>16)ts=null;else{let b=Math.min(3.4,1.2+v*.6);u=m/v*b,d=g/v*b;let _=(Math.atan2(m,g)-X.yaw+$t*3)%($t*2)-$t;v>1.2&&Math.abs(_)<1.4&&(X.yaw+=_*Math.min(1,i*1.6))}}if(u||d){let m=we.slide(nt,u*i,d*i);m!==null?(nt.y=m,p=Math.hypot(u,d)):ts=null}}if(nt.wy+=(nt.y-nt.wy)*Math.min(1,i*9),p&&!pr){nt.bob+=p*i*3.6;let m=Math.floor(nt.bob/$t);m!==nt.sb&&(nt.sb=m,de.step(cr>.5))}let x=pr?0:Math.abs(Math.sin(nt.bob))*.028;S.pan&&(X.yaw+=S.pan*i),X.p.set(nt.x,nt.wy+1.6+x,nt.z);return}let r=mt,a=r.kind==="moto",o=a?13.5:15.5;if(r.auto){let u=hi.length,d=1e9,p=r.s;for(let _=0;_<16;_++){let E=(r.s+_)%u,w=Math.hypot(hi[E][0]-r.x,hi[E][1]-r.z);w<d&&(d=w,p=E)}if(r.s=p,d>25){let _=hi[p];r.x=_[0],r.z=_[1],r.y=-.56}let x=hi[(p+3)%u],m=hi[(p+8)%u],g=(Math.atan2(x[0]-r.x,x[1]-r.z)-r.a+$t*3)%($t*2)-$t,v=Math.abs((Math.atan2(m[0]-x[0],m[1]-x[1])-r.a+$t*3)%($t*2)-$t),b=he(11-v*9,3.2,11);r.v+=he(Math.min(b,Math.max(0,(qt.ahead-(a?2.2:3.6))*1.5))-r.v,-9*i,3.4*i),r.a+=g*Math.min(1,i*3.2),r.st=g,r.x+=Math.sin(r.a)*r.v*i,r.z+=Math.cos(r.a)*r.v*i,r.y=-.56,(e||n)&&(r.auto=!1,gr())}else{let u=e>0?r.v<0?9:5.2:e<0?r.v>0?11:2.8:0;r.v+=u*Math.sign(e)*i*(s>1?1.35:1),r.v*=Math.exp(-i*(e?.18:.75)),r.v=he(r.v,-4,o*(s>1?1.35:1)),r.v>0&&qt.ahead<9&&(r.v=Math.min(r.v,Math.max(0,(qt.ahead-(a?2:3.4))*1.7))),!e&&Math.abs(r.v)<.08&&(r.v=0),r.st+=(-n*.6-r.st)*Math.min(1,i*6);let d=r.st*(a?1.45:1.15)/(1+Math.abs(r.v)*.055);r.a+=d*r.v*.19*i*(a?1.15:1);let p=Math.sin(r.a)*r.v*i,x=Math.cos(r.a)*r.v*i,m=r.x+p,g=r.z+x,v=Math.sign(r.v)*(a?.8:1.9),b=qt.cls(m+Math.sin(r.a)*v,g+Math.cos(r.a)*v),_=we.floor(m,r.y,g,.5,1.2),E=we.floor(m+Math.sin(r.a)*v,_??r.y,g+Math.cos(r.a)*v,.75,1.2);_!==null&&E!==null?(r.x=m,r.z=g,r.y+=(_-r.y)*Math.min(1,i*10),r.tp=(r.tp||0)+(Math.atan2(E-_,Math.abs(v))*Math.sign(v)-(r.tp||0))*Math.min(1,i*6)):(Math.abs(r.v)>3&&de.hit(70,.3,.25),r.v*=-.25),r.y<-1&&om()}r.lt>0?r.lt-=i:(r.ly=(r.ly||0)*Math.exp(-i*3),r.li=(r.li||0)*Math.exp(-i*3));let c=(r.a-(r.cy??r.a)+$t*3)%($t*2)-$t;r.cy=(r.cy??r.a)+c*Math.min(1,i*3.4);let l=Hp();X.p.lerp(l.p,r.third?Math.min(1,i*11):1);let h=(l.y-X.yaw+$t*3)%($t*2)-$t;X.yaw+=h*Math.min(1,i*12),X.pit+=(l.i-X.pit)*Math.min(1,i*10),X.fov+=(62+Math.min(10,Math.abs(r.v)*.6)-X.fov)*Math.min(1,i*3);let f=q("#kmh");f&&(f.textContent=Math.round(Math.abs(r.v)*3.6)+" km/h")}var my=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let a=i[s],o=i[r];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n},Za="";function gy(){if(S.mode==="fly"||se||S.tour){Za="";return}let i=S.mode==="walk"?nt:mt,t=tn[S.place];if(S.mode==="walk"&&Math.hypot(t.p[0]-i.x,t.p[2]-i.z)<5&&Math.abs(t.p[1]-1.6-i.y)<1.5){Za!=="p"&&(Za="p",S.inside=!!t.in,Kn());return}let e=qt.cls(i.x,i.z)===5?Ui(i.y+.3):-1,n=null;if(e>=0)for(let a of En)a.l===e&&(!n||a.a<n.a)&&my(a.o,i.x,i.z)&&(n=a);let s,r;if(n)s="r"+n.id,r={kk:_n(e),t:oo(n.n),d:"",l:e,r:n.id},S.inside=!0;else if(e>=0&&(i.y>1||i.y<-1.5))s="l"+e,r={kk:K("floors"),t:_n(e),d:"",l:e},S.inside=!0;else{S.inside=!1;let a=1e9,o="";for(let l of qt.path)if(l.n)for(let h=1;h<l.p.length;h++){let f=l.p[h-1],u=l.p[h],d=u[0]-f[0],p=u[1]-f[1],x=he(((i.x-f[0])*d+(i.z-f[1])*p)/(d*d+p*p||1),0,1),m=Math.hypot(f[0]+d*x-i.x,f[1]+p*x-i.z);m<a&&(a=m,o=l.n)}let c=qt.cls(i.x,i.z)===5;s="s"+(c?"site":a<18?o:""),r={kk:Nt?so("pho").te:so("pho").t,t:c?Nt?"Youth Cultural House grounds":"S\xE2n Nh\xE0 v\u0103n h\xF3a Thanh ni\xEAn":a<18?Nt||/^(Công trường|Hẻm)/.test(o)?o:"\u0110\u01B0\u1EDDng "+o:Nt?"City centre":"Khu trung t\xE2m",d:""}}s!==Za&&(Za=s,Kn(r))}var kp=-9;function om(){let i=Ui();i!==kp&&(kp=i,i>=0&&na(i))}function vy(){for(let i in Ds)Ds[i].begin();S.mode==="drive"&&(mt.third||mt.kind==="moto")&&!(se&&se.t<.3)&&Ds[mt.kind].add(mt.x,mt.y+.01,mt.z,mt.a,mt.kind==="moto"?2.35:.88,0,1,mt.kind==="moto"?mt.st*Math.min(1,Math.abs(mt.v)/6)*.55:0);for(let i in Ds)Ds[i].end()}var Du=0,zu=0,KS=Rt(1e9,0,0),Up=0;function cm(i){if(requestAnimationFrame(cm),document.hidden&&!window.__test){Du=i;return}let t=i-Du;if(S.ready&&!S.photo&&!window.__test&&t<(lt.still?12.6:5.5))return;let e=Math.min(.05,t/1e3||.016);Du=i,zu++,S.ready&&(!S.intro&&!window.__test&&Up++>24&&Up%40||(lm(e,i),uy(t,i)))}function lm(i,t){it.uTime.value+=i;let e=it.uTime.value;if(S.introT?My(i):py(i,t),am(),Xn){Xn.t=Math.min(1,Xn.t+i/2.6);let a=Xn.b-Xn.a;Ls(Xn.a+a*io(Xn.t)),Xn.t>=1&&(Xn=null)}S.rain!==S.rainT&&(S.rain+=he(S.rainT-S.rain,-i*.45,i*.45),dr=!0),ki.rain=S.rain*.92,it.uWet.value+=((S.rainT?1:0)-it.uWet.value)*Math.min(1,i*(S.rainT?.6:.12));let n=cy(X.p),s=1-he((n-.02)/.32,0,1);cr+=(s-cr)*Math.min(1,i*2.6),dr&&(ki.set(S.date,S.h),S.fog||(it.uFogD.value*=.15),S.ex=ki.exp,S.ind=it.uIndoor.value,dr=!1,lt.shWant=1),pi.rainOn=n>.12,it.uIndoor.value=S.ind*(1+2.9*cr*(1-it.uNight.value*.6));let r=Qa(S.ex,.98/Math.pow(it.uIndoor.value,.62),cr*.94);S.exNow=S.exNow?S.exNow+(r-S.exNow)*Math.min(1,i*3):r,S.exp!==S.expT&&(S.exp+=(S.expT-S.exp)*Math.min(1,i*5),Math.abs(S.exp-S.expT)<.01&&(S.exp=S.expT),qp());{let a=S.play?1:0,o=it.uDrop.value;o!==a&&(it.uDrop.value=Math.abs(o-a)<.01?a:o+(a-o)*Math.min(1,i*7),lt.shDirty=!0)}if(S.play){let a=S.day+i*26;if(a>=1e3){a=1e3,S.play=!1;let o=q("#bp");o&&(o.textContent=K("play"))}is(a)}zu%40===0&&gy(),zu%20===0&&(qx(),(S.mode==="walk"||S.mode==="fly"&&!se&&At.d<40)&&om()),Ht.refresh(X.p),qt.refreshTrees(X.p,di[Gn].dens),Ht.doors(S.mode==="walk"?{x:nt.x,y:nt.y,z:nt.z}:S.mode==="drive"?mt:X.p,i,S.mode!=="fly"),qt.update(i,X.p,we,{vd:di[Gn].vd,density:di[Gn].car,people:di[Gn].ppl,focus:S.mode==="fly"?At.t:X.p,player:S.mode==="drive"?mt:S.mode==="walk"?nt:null,fly:S.mode==="fly",who:by});{let a=S.cut>=0&&S.cut<5?16.6:S.day<1e3?S.day<225?0:S.day<420?Math.min(16.6,(S.day-225)*.9):16.6:0;qt.pit(a)&&(lt.shDirty=!0)}if(qt.park(X.p,S.cut,qt.cars&&S.day>=1e3&&S.exp<.01&&Vn[11]!==2),vy(),pi.cranes(S.day<1e3,e*.12,S.day),pi.update(i,X.p,e,lt.H),hr){hr.t+=i;let a=hr.t%12,o=q("#tho"),c=a<4?io(a/4):a<6?1:1-io((a-6)/6);q("div",o).style.transform=`scale(${.42+c*.62})`,q("span",o).textContent=K(a<4?"bIn":a<6?"bHold":"bOut")}if(de.tick({y:X.p.y,indoor:cr,night:it.uNight.value,rain:S.rain,near:X.p.y<30,drive:S.mode==="drive",speed:Math.abs(mt.v)}),(Ht.dirtyShadow||lt.shDirty||lt.shWant)&&t-Mp>(S.play||S.exp!==S.expT?240:Ht.dirtyShadow?500:110)){Mp=t,Ht.dirtyShadow=!1,lt.shWant=0;let a=it.uSel.value;lt.shadows(fi,Ht,[qt]),it.uSel.value=a}if(S.photo){yy();return}xy(t),oy(),ry(t)}function by(i){if(qt.cls(i.x,i.z)!==5)return 0;if(S.day<1e3||Vn[3]||S.cut>=0&&i.y>it.uCut.value.w-.25)return null;if(!(S.exp>0))return 0;let t=0;return ye.levels.forEach((e,n)=>{e[1]<=i.y+.7&&n!==26&&(t=n)}),t<6?0:Math.abs(i.y-ye.levels[t][1])>.3||!Ht.loaded.has("R"+t)?null:it.uOff.value[t]}function hm(){let i=it.uCutOn.value>0||S.exp>0||S.day<1e3;it.uFx.value=i?1:0,Ht.cull(fe.position,!i)}function xy(i=performance.now()){lt.r.info.reset(),hm(),pi.g.visible=!0,lt.jitter(fe,dy(i)),lt.scene(fi,fe),it.uGhost.value&&(Ht.swap("ghost"),lt.r.render(Ht.root,fe),Ht.swap("main")),S.info={c:lt.r.info.render.calls,t:lt.r.info.render.triangles},lt.post(fe,S.exNow),lt.unjitter(fe),S.png&&(S.png=!1,$e.toBlob(t=>um(t)))}var um=i=>{let t=gi("a");t.href=URL.createObjectURL(i),t.download=`nha-van-hoa-thanh-nien-${Iu(S.h).replace(":","h")}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),9e3),vi(K("saved"))},ar=null,Fl=(i,t)=>{let e=1,n=0;for(;i>0;)e/=t,n+=e*(i%t),i=i/t|0;return n};function yy(){if(!ar&&S.photo>1||S.photo>1e3)return;hm();let i=96;if(S.photo===1){let e=di.uhd;lt.tier="",lt.scale=1,$a(!0),Ht.lod=e.lod,Ht.insDirty=!0,qt.tp=null,Ht.refresh(X.p),qt.refreshTrees(X.p,e.dens),lt.setQ({fo:1,lite:0,px:83e5,out:83e5,ao:1,sh:4096,shp:.1}),lt.shadows(fi,Ht,[qt]),ar=new He(lt.W,lt.H,{type:Ke,depthBuffer:!1}),lt.r.setRenderTarget(ar),lt.r.setClearColor(0,1),lt.r.clear()}for(let e=0;e<3&&S.photo<=i;e++,S.photo++){let n=S.photo;fe.setViewOffset(lt.W,lt.H,Fl(n,2)-.5,Fl(n,3)-.5,lt.W,lt.H);let s=it.uSunDir.value.clone();if(n%6===1){let r=Fl(n,5)*6.28,a=Math.sqrt(Fl(n,7))*.006;it.uSunDir.value.x+=Math.cos(r)*a,it.uSunDir.value.z+=Math.sin(r)*a,it.uSunDir.value.normalize(),lt.shadows(fi,Ht,[qt]),it.uSunDir.value.copy(s)}lt.scene(fi,fe),lt.mAcc.uniforms.t.value=lt.hdr.texture,lt.mAcc.uniforms.k.value=1/i,lt.quad(lt.mAcc,ar)}let t=q("#ck");t&&(t.textContent=Math.round(Math.min(100,S.photo/i*100))),S.photo>i&&(fe.clearViewOffset(),lt.scene(fi,fe),lt.post(fe,S.exNow,{src:ar.texture}),S.photo=2e3,$e.toBlob(e=>{um(e),ar.dispose(),ar=null,S.chup.remove(),S.photo=0,vr(),lt.shDirty=!0}))}var es=[[0,[-420,96,520],[-40,30,180]],[.24,[-150,64,250],[-10,34,90]],[.46,[-120,30,64],[50,20,-30]],[.68,[-52,16,40],[66,20,-40]],[.86,[-84,40,66],[70,24,-36]],[1,[-96,54,72],[70,24,-36]]],_y=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s);function My(i){S.introT+=i/17;let t=Math.min(1,S.introT),e=t*t*(3-2*t)*.35+t*.65,n=0;for(;n<es.length-2&&e>es[n+1][0];)n++;let s=(e-es[n][0])/(es[n+1][0]-es[n][0]),r=(c,l,h)=>es[he(c,0,es.length-1)][l][h],a=(c,l)=>_y(r(n-1,c,l),r(n,c,l),r(n+1,c,l),r(n+2,c,l),s);X.p.set(a(1,0),a(1,1),a(1,2));let o=Rt(a(2,0),a(2,1),a(2,2));[X.yaw,X.pit]=mi(X.p,o),X.fov=50,t>=1&&uo()}function uo(){if(!S.introT)return;S.introT=0,S.place=0;let i=tn[0],t=Rt(...i.q);Rn(Rt(...i.p),t,{fov:50,dur:1.6}).then(()=>{S.mode==="fly"&&Hn(t)}),Fs(!1),Kn(),ea&&!de.on&&setTimeout(()=>de.on||vi(K("loa"),3800),1900)}function Ol(i){let t=q("#mo");if(t.classList.add("het"),setTimeout(()=>t.remove(),1e3),de.set(i),ss("sound",i),S.intro=!0,document.body.classList.remove("dang-tai"),$e.focus({preventScroll:!0}),Sy())return;if(pr||Gu.has("nointro")){S.introT=1,uo();return}Fs(!0),S.introT=1e-4,vi(K("skip"));let e=q(".hien");e.style.visibility="hidden";let n=setInterval(()=>{S.introT||(e.style.visibility="",clearInterval(n))},300)}function Sy(){let i=/^#v=(.+)$/.exec(location.hash);if(!i)return!1;let t=i[1].split(","),e=t.slice(1).map(Number);if(e.slice(0,6).some(n=>!isFinite(n)))return!1;if(S.mode="fly",X.p.set(e[0],e[1],e[2]),X.yaw=e[3],X.pit=e[4],Ls(e[5]),t[0]==="walk"){let n=we.near(e[0],e[1]-1,e[2],4);n&&(Object.assign(nt,n),nt.wy=nt.y,S.mode="walk",na(Ui()))}else Hn(),e[6]>=0&&co(e[6],!1);return t[0]==="drive"&&Qe("drive"),gr(),S.inside=S.mode==="walk"&&Ui()>=0,!0}function fm(){let i=q("#mo");(Nt||i.dataset.doi||!q("h1",i))&&(i.innerHTML=vp(Nt)),i.dataset.doi=1,q(".nn",i).onclick=()=>{Nt=1-Nt;try{localStorage.nvhtn_lang=Nt?"en":"vi"}catch{}fm(),zl(),ho(),lr(ju)};let t=q("#v3"),e=()=>{t.setAttribute("aria-pressed",String(de.on)),q("span",t).textContent=K(de.on?"sndYes":"sndOn")};t.onclick=()=>{de.set(!de.on),de.ding(1),e()},e();let n=window.__som||[];window.__som=null;for(let s of n)q(s==="loa"?"#v3":".nn")?.click()}function dm(){if(document.hidden){document.addEventListener("visibilitychange",dm,{once:!0});return}setTimeout(()=>{let i=q("#mo");i&&!i.classList.contains("het")&&Ol(de.on)},450)}ea&&addEventListener("pointerdown",()=>{de.on&&de.c&&de.c.state!=="running"&&de.c.resume()},!0);function pm(){if(ea){fm();return}let i=q("#mo");i.style.backgroundImage=`url(${window.__EMBED_IMG?.mo||"anh/mo.jpg"})`,i.innerHTML=`<button class="nut nn">${Nt?"Ti\u1EBFng Vi\u1EC7t":"English"}</button><h1>${K("title")}</h1><p class="loi">${K("lead")}</p><div class="tt"><i></i></div><p class="tb" role="status"></p><div class="nutmo"><button class="nut chinh" id="v1" disabled>${K("enter")}</button><button class="nut" id="v2" disabled>${K("enterMute")}</button></div><p class="chan">${K("foot")}</p>`,q(".nn").onclick=()=>{Nt=1-Nt;try{localStorage.nvhtn_lang=Nt?"en":"vi"}catch{}pm(),zl(),ho(),lr(ju)},q("#v1").onclick=()=>Ol(!0),q("#v2").onclick=()=>Ol(!1)}var ju=0;function lr(i){ju=i;let t=q("#mo .tt i");t&&(t.style.width=(i*100).toFixed(0)+"%",q("#mo .tb").textContent=i<1?`${K(ea?"opening":"loading")} ${Math.round(i*100)}%`:K("ready"),i>=1&&q("#v1")&&(q("#v1").disabled=q("#v2").disabled=!1,q("#v1").focus({preventScroll:!0})))}async function wy(){pm(),lr(.02);let i=lt.gpu;mn=rs||/Intel(?!.*Arc)|Adreno|Mali|SwiftShader|Basic Render/i.test(i)?"low":/RTX|Radeon (RX|Pro)|Apple M|Arc\b/i.test(i)?"uhd":/NVIDIA|GeForce/i.test(i)?"high":"mid",Bu=fr.indexOf(mn),mn==="mid"&&/AMD Radeon\(TM\)( Vega \d+| R\d)?( Mobile)? Graphics/i.test(i)&&(mn="low");{let c=Gu.get("q");c==="4k"?(mn="uhd",Bu=0):di[c]&&(S.quality=c)}vr();let t=()=>ir(lt.r,fe,{cut:!1});lt.warm(),ye=await ep(),await Ht.init(ye),t(),lr(.05);let e=0,n=[],s=ye.man.filter(c=>c.S).length+6,r=()=>lr(.05+.87*(++e/s)),a=c=>(n.push(c.then(r)),c);a(Ht.tables()),a(Ht.library());let o=a(qt.load());o.then(t),a(o.then(()=>we.load(qt))),a(Kr("rooms.bin").then(c=>En=c)),a(document.fonts?.ready||Promise.resolve()),ye.man.forEach((c,l)=>c.S&&a(Ht.chunk(l,"S"))),await Promise.all(n),pi=new Tl(fi,qt);for(let[c,l]of[["suv",Qi("suv")],["moto",Ya(0)]])Ds[c]=new zn(l,qt.mm[0],qt.mm[1],2),fi.add(Ds[c].o),pi.addBlob(Ds[c],c==="moto"?.5:1.3,c==="moto"?1.15:2.8);lr(.95),await Qr(30),await Promise.race([Promise.all([t(),lt.warm()]),Qr(12e3)]),ki.set(S.date,9.6),qt.refreshTrees(Rt(70,0,20),1),lt.shadows(fi,Ht,[qt]),iy(),zl(),ho(),ki.set(S.date,S.h),Ty(),S.ready=!0,lr(1),requestAnimationFrame(cm),window.ready=1,ea&&dm(),rs||setTimeout(hy,60)}function Ty(){let i=Rt(...es[0][1]);X.p.copy(i),[X.yaw,X.pit]=mi(i,Rt(...es[0][2])),At.d=200}addEventListener("resize",()=>{vr()});document.addEventListener("visibilitychange",()=>{de.c&&(document.hidden?de.c.suspend():de.on&&de.c.resume())});$e.addEventListener("webglcontextlost",i=>{i.preventDefault();let t=9;try{t=+sessionStorage.nvhtn_mat||0,sessionStorage.nvhtn_mat=t+1}catch{}if(t<2){location.reload();return}let e=gi("div","bgpu",`<p>${K("hetNho")}</p><button class="nut">${K("taiLai")}</button>`);e.setAttribute("role","alert"),q("button",e).onclick=()=>location.reload(),document.body.append(e)});setTimeout(()=>{try{delete sessionStorage.nvhtn_mat}catch{}},9e4);wy().catch(i=>{console.error(i);let t=q("#mo .tb");t&&(t.textContent=(Nt?"Could not load the model. Check the connection, then reload. ":"Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c m\xF4 h\xECnh. Ki\u1EC3m tra k\u1EBFt n\u1ED1i r\u1ED3i t\u1EA3i l\u1EA1i trang. ")+(location.protocol==="file:"?Nt?"Open NVHTN-Web-3D.html instead of index.html.":"H\xE3y m\u1EDF b\u1EB1ng t\u1EC7p \u201CNVHTN-Web-3D.html\u201D \u0111i k\xE8m, kh\xF4ng b\u1EA5m tr\u1EF1c ti\u1EBFp v\xE0o index.html.":i.message))});window.app={S,U:it,R:lt,W:Ht,C:qt,NV:we,SK:ki,FXs:()=>pi,cam:fe,pose:X,orb:At,me:nt,veh:mt,P:tn,goPlace:mr,setFloor:co,closeFloor:ns,setMode:Qe,setHour:Ls,panel:as,setDay:is,setExp:lo,goRoom:Gl,dossier:Hl,tick:lm,enter:Ol,doRoute:qu,routeExit:Kp,routeRoom:$p,rooms:()=>En,showEl:Jp,pickAt:nm,TOOL:Zp,gst:Vn,applyGroups:kl,flyTo:Rn,V:Rt,fl:()=>se,ride:Xu,LIFTS:ao,applyQ:vr,click:em,hideUI:Fs,syncOrb:Hn};
