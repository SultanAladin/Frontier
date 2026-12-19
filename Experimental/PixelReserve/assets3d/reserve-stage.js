var zc=0,ul=1,Gc=2;var dl=1,Vc=2,En=3,Bn=0,Nt=1,zt=2,zn=0,pi=1,Ei=2,fl=3,pl=4,Wc=5,jn=100,Xc=101,qc=102,Yc=103,Jc=104,$c=200,Zc=201,Kc=202,jc=203,Gs=204,Vs=205,Qc=206,eh=207,th=208,nh=209,ih=210,rh=211,sh=212,ah=213,oh=214,va=0,xa=1,ya=2,mi=3,_a=4,ba=5,Ma=6,Sa=7,ml=0,lh=1,ch=2,Gn=0,hh=1,uh=2,dh=3,lr=4,fh=5,ph=6,mh=7;var gl=300,wi=301,Ci=302,Ta=303,Ea=304,Kr=306,Qt=1e3,Kn=1001,Ws=1002,en=1003,gh=1004;var jr=1005;var un=1006,wa=1007;var ni=1008;var wn=1009,vl=1010,xl=1011,cr=1012,Ca=1013,ii=1014,Cn=1015,hr=1016,Aa=1017,Ra=1018,Ai=1020,yl=35902,_l=1021,bl=1022,nn=1023,Ml=1024,Sl=1025,fi=1026,gi=1027,Tl=1028,Pa=1029,El=1030,Ia=1031;var La=1033,Qr=33776,es=33777,ts=33778,ns=33779,Da=35840,Ua=35841,Fa=35842,Na=35843,Ba=36196,Oa=37492,ka=37496,Ha=37808,za=37809,Ga=37810,Va=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,Ja=37816,$a=37817,Za=37818,Ka=37819,ja=37820,Qa=37821,is=36492,eo=36494,to=36495,wl=36283,no=36284,io=36285,ro=36286;var Ar=2300,Xs=2301,zs=2302,Qo=2400,el=2401,tl=2402;var vh=3200,xh=3201;var Cl=0,yh=1,mn="",ut="srgb",vi="srgb-linear",Rr="linear",rt="srgb";var di=7680;var nl=519,_h=512,bh=513,Mh=514,Al=515,Sh=516,Th=517,Eh=518,wh=519,il=35044;var Rl="300 es",xn=2e3,Pr=2001,On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fc=1234567,Tr=Math.PI/180,ir=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Pl(i,e){return(i%e+e)%e}function Wu(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Xu(i,e,t){return i!==e?(t-i)/(e-i):0}function Er(i,e,t){return(1-t)*i+t*e}function qu(i,e,t,n){return Er(i,e,1-Math.exp(-t*n))}function Yu(i,e=1){return e-Math.abs(Pl(i,e*2)-e)}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $u(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ku(i,e){return i+Math.random()*(e-i)}function ju(i){return i*(.5-Math.random())}function Qu(i){i!==void 0&&(fc=i);let e=fc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ed(i){return i*Tr}function td(i){return i*ir}function nd(i){return(i&i-1)===0&&i!==0}function id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function er(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rs={DEG2RAD:Tr,RAD2DEG:ir,generateUUID:Ri,clamp:We,euclideanModulo:Pl,mapLinear:Wu,inverseLerp:Xu,lerp:Er,damp:qu,pingpong:Yu,smoothstep:Ju,smootherstep:$u,randInt:Zu,randFloat:Ku,randFloatSpread:ju,seededRandom:Qu,degToRad:ed,radToDeg:td,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:rd,setQuaternionFromProperEuler:sd,normalize:Ut,denormalize:er},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],y=r[0],m=r[3],p=r[6],x=r[1],v=r[4],_=r[7],T=r[2],E=r[5],A=r[8];return s[0]=o*y+a*x+c*T,s[3]=o*m+a*v+c*E,s[6]=o*p+a*_+c*A,s[1]=l*y+u*x+h*T,s[4]=l*m+u*v+h*E,s[7]=l*p+u*_+h*A,s[2]=d*y+f*x+g*T,s[5]=d*m+f*v+g*E,s[8]=d*p+f*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*l-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=d*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ao.makeScale(e,t)),this}rotate(e){return this.premultiply(Ao.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new ke;function Il(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=Ir("canvas");return i.style.display="block",i}var pc={};function Pi(i){i in pc||(pc[i]=!0,console.warn(i))}function Ah(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Rh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ph(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===rt&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mn?Rr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vi]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),i}var Ke=ad();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,qs=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=Ir("canvas")),Gi.width=e.width,Gi.height=e.height;let n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},od=0,Lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ro(r[o].image)):s.push(Ro(r[o]))}else s=Ro(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,kt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,r=Kn,s=un,o=ni,a=nn,c=wn,l=i.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ri(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qt:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qt:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=gl;kt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,T=(p+1)/2,E=(u+d)/4,A=(h+y)/4,P=(g+m)/4;return v>_&&v>T?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=E/n,s=A/n):_>T?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=E/r,s=P/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=A/s,r=P/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-y)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ys=class extends On{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new kt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Lr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ys{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Js=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*y,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,p*x);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let _=a*x;if(c=c*m+d*_,l=l*m+f*_,u=u*m+g*_,h=h*m+y*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new L,vc=new kn,_n=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ln):ln.fromBufferAttribute(s,o),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),ys.subVectors(this.max,yr),Vi.subVectors(e.a,yr),Wi.subVectors(e.b,yr),Xi.subVectors(e.c,yr),Wn.subVectors(Wi,Vi),Xn.subVectors(Xi,Wi),li.subVectors(Vi,Xi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-li.z,li.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,li.z,0,-li.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-li.y,li.x,0];return!Io(t,Vi,Wi,Xi,ys)||(t=[1,0,0,0,1,0,0,0,1],!Io(t,Vi,Wi,Xi,ys))?!1:(_s.crossVectors(Wn,Xn),t=[_s.x,_s.y,_s.z],Io(t,Vi,Wi,Xi,ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pn=[new L,new L,new L,new L,new L,new L,new L,new L],ln=new L,xs=new _n,Vi=new L,Wi=new L,Xi=new L,Wn=new L,Xn=new L,li=new L,yr=new L,ys=new L,_s=new L,ci=new L;function Io(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ci.fromArray(i,s);let a=r.x*Math.abs(ci.x)+r.y*Math.abs(ci.y)+r.z*Math.abs(ci.z),c=e.dot(ci),l=t.dot(ci),u=n.dot(ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var cd=new _n,_r=new L,Lo=new L,xi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(_r,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(Lo)),this.expandByPoint(_r.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new L,Do=new L,bs=new L,qn=new L,Uo=new L,Ms=new L,Fo=new L,Ur=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Do.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Do);let s=e.distanceTo(t)*.5,o=-this.direction.dot(bs),a=qn.dot(this.direction),c=-qn.dot(bs),l=qn.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Do).addScaledVector(bs,d),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),r=In.dot(In)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,s){Uo.subVectors(t,e),Ms.subVectors(n,e),Fo.crossVectors(Uo,Ms);let o=this.direction.dot(Fo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,e);let c=a*this.direction.dot(Ms.crossVectors(qn,Ms));if(c<0)return null;let l=a*this.direction.dot(Uo.cross(qn));if(l<0||c+l>o)return null;let u=-a*qn.dot(Fo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,d,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,d,f,g,y,m)}set(e,t,n,r,s,o,a,c,l,u,h,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/qi.setFromMatrixColumn(e,0).length(),s=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,y=l*h;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,ud)}lookAt(e,t,n){let r=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Yn.crossVectors(n,Vt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Yn.crossVectors(n,Vt)),Yn.normalize(),Ss.crossVectors(Vt,Yn),r[0]=Yn.x,r[4]=Ss.x,r[8]=Vt.x,r[1]=Yn.y,r[5]=Ss.y,r[9]=Vt.y,r[2]=Yn.z,r[6]=Ss.z,r[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],x=n[3],v=n[7],_=n[11],T=n[15],E=r[0],A=r[4],P=r[8],M=r[12],b=r[1],I=r[5],F=r[9],B=r[13],H=r[2],V=r[6],O=r[10],$=r[14],k=r[3],ee=r[7],re=r[11],fe=r[15];return s[0]=o*E+a*b+c*H+l*k,s[4]=o*A+a*I+c*V+l*ee,s[8]=o*P+a*F+c*O+l*re,s[12]=o*M+a*B+c*$+l*fe,s[1]=u*E+h*b+d*H+f*k,s[5]=u*A+h*I+d*V+f*ee,s[9]=u*P+h*F+d*O+f*re,s[13]=u*M+h*B+d*$+f*fe,s[2]=g*E+y*b+m*H+p*k,s[6]=g*A+y*I+m*V+p*ee,s[10]=g*P+y*F+m*O+p*re,s[14]=g*M+y*B+m*$+p*fe,s[3]=x*E+v*b+_*H+T*k,s[7]=x*A+v*I+_*V+T*ee,s[11]=x*P+v*F+_*O+T*re,s[15]=x*M+v*B+_*$+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*c*h-r*l*h-s*a*d+n*l*d+r*a*f-n*c*f)+y*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*u-s*c*u)+m*(+t*l*h-t*a*f-s*o*h+n*o*f+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*d+r*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],x=h*m*l-y*d*l+y*c*f-a*m*f-h*c*p+a*d*p,v=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,_=u*y*l-g*h*l+g*a*f-o*y*f-u*a*p+o*h*p,T=g*h*c-u*y*c-g*a*d+o*y*d+u*a*m-o*h*m,E=t*x+n*v+r*_+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=x*A,e[1]=(y*d*s-h*m*s-y*r*f+n*m*f+h*r*p-n*d*p)*A,e[2]=(a*m*s-y*c*s+y*r*l-n*m*l-a*r*p+n*c*p)*A,e[3]=(h*c*s-a*d*s-h*r*l+n*d*l+a*r*f-n*c*f)*A,e[4]=v*A,e[5]=(u*m*s-g*d*s+g*r*f-t*m*f-u*r*p+t*d*p)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*A,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*f+t*c*f)*A,e[8]=_*A,e[9]=(g*h*s-u*y*s-g*n*f+t*y*f+u*n*p-t*h*p)*A,e[10]=(o*y*s-g*a*s+g*n*l-t*y*l-o*n*p+t*a*p)*A,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*f-t*a*f)*A,e[12]=T*A,e[13]=(u*y*r-g*h*r+g*n*d-t*y*d-u*n*m+t*h*m)*A,e[14]=(g*a*r-o*y*r-g*n*c+t*y*c+o*n*m-t*a*m)*A,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,g=s*h,y=o*u,m=o*h,p=a*h,x=c*l,v=c*u,_=c*h,T=n.x,E=n.y,A=n.z;return r[0]=(1-(y+p))*T,r[1]=(f+_)*T,r[2]=(g-v)*T,r[3]=0,r[4]=(f-_)*E,r[5]=(1-(d+p))*E,r[6]=(m+x)*E,r[7]=0,r[8]=(g+v)*A,r[9]=(m-x)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=qi.set(r[0],r[1],r[2]).length(),o=qi.set(r[4],r[5],r[6]).length(),a=qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],cn.copy(this);let l=1/s,u=1/o,h=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,t.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=xn){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),f,g;if(a===xn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Pr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=xn){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),d=(t+e)*l,f=(n+r)*u,g,y;if(a===xn)g=(o+s)*h,y=-2*h;else if(a===Pr)g=s*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new L,cn=new dt,hd=new L(0,0,0),ud=new L(1,1,1),Yn=new L,Ss=new L,Vt=new L,xc=new dt,yc=new kn,dn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,_c=new L,Yi=new kn,Ln=new dt,Ts=new L,br=new L,fd=new L,pd=new kn,bc=new L(1,0,0),Mc=new L(0,1,0),Sc=new L(0,0,1),Tc={type:"added"},md={type:"removed"},Ji={type:"childadded",child:null},No={type:"childremoved",child:null},It=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new dn,n=new kn,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new ke}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(br,Ts,this.up):Ln.lookAt(Ts,br,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),Yi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};It.DEFAULT_UP=new L(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new L,Dn=new L,Bo=new L,Un=new L,$i=new L,Zi=new L,Ec=new L,Oo=new L,ko=new L,Ho=new L,zo=new it,Go=new it,Vo=new it,Zn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hn.subVectors(e,t),r.cross(hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){hn.subVectors(r,t),Dn.subVectors(n,t),Bo.subVectors(e,t);let o=hn.dot(hn),a=hn.dot(Dn),c=hn.dot(Bo),l=Dn.dot(Dn),u=Dn.dot(Bo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return zo.setScalar(0),Go.setScalar(0),Vo.setScalar(0),zo.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zo,s.x),o.addScaledVector(Go,s.y),o.addScaledVector(Vo,s.z),o}static isFrontFacing(e,t,n,r){return hn.subVectors(n,t),Dn.subVectors(e,t),hn.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),hn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;$i.subVectors(r,n),Zi.subVectors(s,n),Oo.subVectors(e,n);let c=$i.dot(Oo),l=Zi.dot(Oo);if(c<=0&&l<=0)return t.copy(n);ko.subVectors(e,r);let u=$i.dot(ko),h=Zi.dot(ko);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector($i,o);Ho.subVectors(e,s);let f=$i.dot(Ho),g=Zi.dot(Ho);if(g>=0&&f<=g)return t.copy(s);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Zi,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Ec.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Ec,a);let p=1/(m+y+d);return o=y*p,a=d*p,t.copy(n).addScaledVector($i,o).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Pl(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Wo(o,s,e+1/3),this.g=Wo(o,s,e),this.b=Wo(o,s,e-1/3)}return Ke.toWorkingColorSpace(this,r),this}setStyle(e,t=ut){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=Ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Ke.fromWorkingColorSpace(Pt.copy(this),e),Math.round(We(Pt.r*255,0,255))*65536+Math.round(We(Pt.g*255,0,255))*256+Math.round(We(Pt.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,s=Pt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=ut){Ke.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Es);let n=Er(Jn.h,Es.h,t),r=Er(Jn.s,Es.s,t),s=Er(Jn.l,Es.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new _e;_e.NAMES=Ih;var gd=0,fn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=pi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Vs,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Vs&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xt=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new L,ws=new he,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=er(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}};var Nr=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Br=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vd=0,jt=new dt,Xo=new It,Ki=new L,Wt=new _n,Mr=new _n,Et=new L,Ct=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Il(e)?Br:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(Wt.min,Mr.min),Wt.expandByPoint(Et),Et.addVectors(Wt.max,Mr.max),Wt.expandByPoint(Et)):(Wt.expandByPoint(Mr.min),Wt.expandByPoint(Mr.max))}Wt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Et.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(e,l),Et.add(Ki)),r=Math.max(r,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new L,c[P]=new L;let l=new L,u=new L,h=new L,d=new he,f=new he,g=new he,y=new L,m=new L;function p(P,M,b){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),a[P].add(y),a[M].add(y),a[b].add(y),c[P].add(m),c[M].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,M=x.length;P<M;++P){let b=x[P],I=b.start,F=b.count;for(let B=I,H=I+F;B<H;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new L,_=new L,T=new L,E=new L;function A(P){T.fromBufferAttribute(r,P),E.copy(T);let M=a[P];v.copy(M),v.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(E,M);let I=_.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,I)}for(let P=0,M=x.length;P<M;++P){let b=x[P],I=b.start,F=b.count;for(let B=I,H=I+F;B<H;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new bt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=new dt,hi=new Ur,Cs=new xi,Cc=new L,As=new L,Rs=new L,Ps=new L,qo=new L,Is=new L,Ac=new L,Ls=new L,Z=class extends It{constructor(e=new Ct,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Is.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(qo.fromBufferAttribute(h,e),o?Is.addScaledVector(qo,u):Is.addScaledVector(qo.sub(t),u))}t.add(Is)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(s),hi.copy(e.ray).recast(e.near),!(Cs.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Cs,Cc)===null||hi.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(wc.copy(s).invert(),hi.copy(e.ray).applyMatrix4(wc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,T=v;_<T;_+=3){let E=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);r=Ds(this,p,e,n,l,u,h,E,A,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let x=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=Ds(this,o,e,n,l,u,h,x,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,T=v;_<T;_+=3){let E=_,A=_+1,P=_+2;r=Ds(this,p,e,n,l,u,h,E,A,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let x=m,v=m+1,_=m+2;r=Ds(this,o,e,n,l,u,h,x,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function xd(i,e,t,n,r,s,o,a){let c;if(e.side===Nt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Bn,a),c===null)return null;Ls.copy(a),Ls.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ls);return l<t.near||l>t.far?null:{distance:l,point:Ls.clone(),object:i}}function Ds(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,As),i.getVertexPosition(c,Rs),i.getVertexPosition(l,Ps);let u=xd(i,e,t,n,As,Rs,Ps,Ac);if(u){let h=new L;Zn.getBarycoord(Ac,As,Rs,Ps,h),r&&(u.uv=Zn.getInterpolatedAttribute(r,a,c,l,h,new he)),s&&(u.uv1=Zn.getInterpolatedAttribute(s,a,c,l,h,new he)),o&&(u.normal=Zn.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Zn.getNormal(As,Rs,Ps,d.normal),u.face=d,u.barycoord=h}return u}var qt=class i extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function g(y,m,p,x,v,_,T,E,A,P,M){let b=_/A,I=T/P,F=_/2,B=T/2,H=E/2,V=A+1,O=P+1,$=0,k=0,ee=new L;for(let re=0;re<O;re++){let fe=re*I-B;for(let Pe=0;Pe<V;Pe++){let Xe=Pe*b-F;ee[y]=Xe*x,ee[m]=fe*v,ee[p]=H,l.push(ee.x,ee.y,ee.z),ee[y]=0,ee[m]=0,ee[p]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Pe/A),h.push(1-re/P),$+=1}}for(let re=0;re<P;re++)for(let fe=0;fe<A;fe++){let Pe=d+fe+V*re,Xe=d+fe+V*(re+1),J=d+(fe+1)+V*(re+1),le=d+(fe+1)+V*re;c.push(Pe,Xe,le),c.push(Xe,J,le),k+=6}a.addGroup(f,k,M),f+=k,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Lt(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let r in n)e[r]=n[r]}return e}function yd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ll(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Lh={clone:Ii,merge:Lt},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new L,Rc=new he,Pc=new he,Mt=class extends Or{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Pc),t.subVectors(Pc,Rc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,Qi=1,$s=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mt(ji,Qi,e,t);r.layers=this.layers,this.add(r);let s=new Mt(ji,Qi,e,t);s.layers=this.layers,this.add(s);let o=new Mt(ji,Qi,e,t);o.layers=this.layers,this.add(o);let a=new Mt(ji,Qi,e,t);a.layers=this.layers,this.add(a);let c=new Mt(ji,Qi,e,t);c.layers=this.layers,this.add(c);let l=new Mt(ji,Qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kr=class extends kt{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:wi,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zs=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new kr(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qt(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:zn});s.uniforms.tEquirect.value=t;let o=new Z(r,s),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=un),new $s(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};var bn=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Yo=new L,Md=new L,Sd=new ke,vn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yo.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sd.getNormalMatrix(e),r=this.coplanarPoint(Yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new xi,Us=new L,rr=class{constructor(e=new vn,t=new vn,n=new vn,r=new vn,s=new vn,o=new vn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],f=r[8],g=r[9],y=r[10],m=r[11],p=r[12],x=r[13],v=r[14],_=r[15];if(n[0].setComponents(c-s,d-l,m-f,_-p).normalize(),n[1].setComponents(c+s,d+l,m+f,_+p).normalize(),n[2].setComponents(c+o,d+u,m+g,_+x).normalize(),n[3].setComponents(c-o,d-u,m-g,_-x).normalize(),n[4].setComponents(c-a,d-h,m-y,_-v).normalize(),t===xn)n[5].setComponents(c+a,d+h,m+y,_+v).normalize();else if(t===Pr)n[5].setComponents(a,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Us.x=r.normal.x>0?e.max.x:e.min.x,Us.y=r.normal.y>0?e.max.y:e.min.y,Us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sr=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ic=new dt,rl=new Ur,Fs=new xi,Ns=new L,Hr=class extends It{constructor(e=new Ct,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),Fs.radius+=s,e.ray.intersectsSphere(Fs)===!1)return;Ic.copy(r).invert(),rl.copy(e.ray).applyMatrix4(Ic);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=l.getX(g);Ns.fromBufferAttribute(h,m),Lc(Ns,m,c,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,y=f;g<y;g++)Ns.fromBufferAttribute(h,g),Lc(Ns,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Lc(i,e,t,n,r,s,o){let a=rl.distanceSqToPoint(i);if(a<t){let c=new L;rl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qe=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ft=class extends kt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends kt{constructor(e,t,n,r,s,o,a,c,l,u=fi){if(u!==fi&&u!==gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fi&&(n=ii),n===void 0&&u===gi&&(n=Ai),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new he:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,r=[],s=[],o=[],a=new L,c=new dt;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(We(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(We(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ar=class extends Yt{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ks=class extends ar{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Bs=new L,Jo=new Dl,$o=new Dl,Zo=new Dl,js=class extends Yt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Bs.subVectors(r[0],r[1]).add(r[0]),l=Bs);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Bs.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Bs),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Jo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,y,m),$o.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,y,m),Zo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),$o.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Zo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Jo.calc(c),$o.calc(c),Zo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dc(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Td(i,e){let t=1-i;return t*t*e}function Ed(i,e){return 2*(1-i)*i*e}function wd(i,e){return i*i*e}function wr(i,e,t,n){return Td(i,e)+Ed(i,t)+wd(i,n)}function Cd(i,e){let t=1-i;return t*t*t*e}function Ad(i,e){let t=1-i;return 3*t*t*i*e}function Rd(i,e){return 3*(1-i)*i*i*e}function Pd(i,e){return i*i*i*e}function Cr(i,e,t,n,r){return Cd(i,e)+Ad(i,t)+Rd(i,n)+Pd(i,r)}var Gr=class extends Yt{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,r.x,s.x,o.x,a.x),Cr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qs=class extends Yt{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,r.x,s.x,o.x,a.x),Cr(e,r.y,s.y,o.y,a.y),Cr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vr=class extends Yt{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Yt{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Yt{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wr(e,r.x,s.x,o.x),wr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Yt{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wr(e,r.x,s.x,o.x),wr(e,r.y,s.y,o.y),wr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Yt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Dc(a,c.x,l.x,u.x,h.x),Dc(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:Ks,CatmullRomCurve3:js,CubicBezierCurve:Gr,CubicBezierCurve3:Qs,EllipseCurve:ar,LineCurve:Vr,LineCurve3:ea,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:ta,SplineCurve:Xr}),na=class extends Yt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new sl[r.type]().fromJSON(r))}return this}},Jt=class extends na{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vr(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Wr(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Gr(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new ar(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Hn=class i extends Ct{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new L,u=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends Ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],g=0,y=[],m=n/2,p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function x(){let _=new L,T=new L,E=0,A=(t-e)/n;for(let P=0;P<=s;P++){let M=[],b=P/s,I=b*(t-e)+e;for(let F=0;F<=r;F++){let B=F/r,H=B*c+a,V=Math.sin(H),O=Math.cos(H);T.x=I*V,T.y=-b*n+m,T.z=I*O,h.push(T.x,T.y,T.z),_.set(V,A,O).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-b),M.push(g++)}y.push(M)}for(let P=0;P<r;P++)for(let M=0;M<s;M++){let b=y[M][P],I=y[M+1][P],F=y[M+1][P+1],B=y[M][P+1];(e>0||M!==0)&&(u.push(b,I,B),E+=3),(t>0||M!==s-1)&&(u.push(I,F,B),E+=3)}l.addGroup(p,E,0),p+=E}function v(_){let T=g,E=new he,A=new L,P=0,M=_===!0?e:t,b=_===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let I=g;for(let F=0;F<=r;F++){let H=F/r*c+a,V=Math.cos(H),O=Math.sin(H);A.x=M*O,A.y=m*b,A.z=M*V,h.push(A.x,A.y,A.z),d.push(0,b,0),E.x=V*.5+.5,E.y=O*.5*b+.5,f.push(E.x,E.y),g++}for(let F=0;F<r;F++){let B=T+F,H=I+F;_===!0?u.push(H,H+1,B):u.push(H+1,H,B),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class i extends $t{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends Ct{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new L,_=new L,T=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],_),f(t[E+2],T),c(v,_,T,x)}function c(x,v,_,T){let E=T+1,A=[];for(let P=0;P<=E;P++){A[P]=[];let M=x.clone().lerp(_,P/E),b=v.clone().lerp(_,P/E),I=E-P;for(let F=0;F<=I;F++)F===0&&P===E?A[P][F]=M:A[P][F]=M.clone().lerp(b,F/I)}for(let P=0;P<E;P++)for(let M=0;M<2*(E-P)-1;M++){let b=Math.floor(M/2);M%2===0?(d(A[P][b+1]),d(A[P+1][b]),d(A[P][b])):(d(A[P][b+1]),d(A[P+1][b+1]),d(A[P+1][b]))}}function l(x){let v=new L;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(x),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function u(){let x=new L;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];let _=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;o.push(_,1-T)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],_=o[x+2],T=o[x+4],E=Math.max(v,_,T),A=Math.min(v,_,T);E>.9&&A<.1&&(v<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,v){let _=x*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let x=new L,v=new L,_=new L,T=new L,E=new he,A=new he,P=new he;for(let M=0,b=0;M<s.length;M+=9,b+=6){x.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),E.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),T.copy(x).add(v).add(_).divideScalar(3);let I=m(T);y(E,b+0,x,I),y(A,b+2,v,I),y(P,b+4,_,I)}}function y(x,v,_,T){T<0&&x.x===1&&(o[v]=x.x-1),_.x===0&&_.z===0&&(o[v]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var at=class extends Jt{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Jt().fromJSON(r))}return this}},Id={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Dh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,d,f;if(n&&(s=Nd(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let g=t;g<r;g+=t)h=i[g],d=i[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return qr(s,o,t,a,c,f,0),o}};function Dh(i,e,t,n,r){let s,o;if(r===Yd(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Uc(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Uc(s,i[s],i[s+1],o);return o&&so(o,o.next)&&(Jr(o),o=o.next),o}function _i(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(so(t,t.next)||pt(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qr(i,e,t,n,r,s,o){if(!i)return;!o&&s&&zd(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Dd(i,n,r,s):Ld(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Jr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ud(_i(i),e,t),qr(i,e,t,n,r,s,2)):o===2&&Fd(i,e,t,n,r,s):qr(_i(i),e,t,n,r,s,1);break}}}function Ld(i){let e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,d=r>s?r>o?r:o:s>o?s:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&tr(r,a,s,c,o,l,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dd(i,e,t,n){let r=i.prev,s=i,o=i.next;if(pt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,y=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=al(f,g,e,t,n),x=al(y,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&tr(a,u,c,h,l,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&tr(a,u,c,h,l,d,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&tr(a,u,c,h,l,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&tr(a,u,c,h,l,d,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ud(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!so(r,s)&&Uh(r,n,n.next,s)&&Yr(r,s)&&Yr(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Jr(n),Jr(n.next),n=i=s),n=n.next}while(n!==i);return _i(n)}function Fd(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wd(o,a)){let c=Fh(o,a);o=_i(o,o.next),c=_i(c,c.next),qr(o,e,t,n,r,s,0),qr(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Nd(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Dh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(Vd(l));for(r.sort(Bd),s=0;s<r.length;s++)t=Od(r[s],t);return t}function Bd(i,e){return i.x-e.x}function Od(i,e){let t=kd(i,e);if(!t)return e;let n=Fh(t,i);return _i(n,n.next),_i(t,t.next)}function kd(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&tr(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Yr(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&Hd(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function Hd(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function zd(i,e,t,n){let r=i;do r.z===0&&(r.z=al(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Gd(r)}function Gd(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function al(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tr(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Wd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xd(i,e)&&(Yr(i,e)&&Yr(e,i)&&qd(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||so(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function so(i,e){return i.x===e.x&&i.y===e.y}function Uh(i,e,t,n){let r=ks(pt(i,e,t)),s=ks(pt(i,e,n)),o=ks(pt(t,n,i)),a=ks(pt(t,n,e));return!!(r!==s&&o!==a||r===0&&Os(i,t,e)||s===0&&Os(i,n,e)||o===0&&Os(t,i,n)||a===0&&Os(t,e,n))}function Os(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ks(i){return i>0?1:i<0?-1:0}function Xd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yr(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function qd(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fh(i,e){let t=new ol(i.i,i.x,i.y),n=new ol(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Uc(i,e,t,n){let r=new ol(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Nn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Fc(e),Nc(n,e);let o=e.length;t.forEach(Fc);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Nc(n,t[c]);let a=Id.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Fc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Je=class i extends Ct{constructor(e=new at([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new lt(r,3)),this.setAttribute("uv",new lt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Jd,v,_=!1,T,E,A,P;p&&(v=p.getSpacedPoints(u),_=!0,d=!1,T=p.computeFrenetFrames(u,!1),E=new L,A=new L,P=new L),d||(m=0,f=0,g=0,y=0);let M=a.extractPoints(l),b=M.shape,I=M.holes;if(!Nn.isClockWise(b)){b=b.reverse();for(let q=0,G=I.length;q<G;q++){let C=I[q];Nn.isClockWise(C)&&(I[q]=C.reverse())}}let B=Nn.triangulateShape(b,I),H=b;for(let q=0,G=I.length;q<G;q++){let C=I[q];b=b.concat(C)}function V(q,G,C){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(G,C)}let O=b.length,$=B.length;function k(q,G,C){let ie,Q,ue,se=q.x-G.x,Ie=q.y-G.y,me=C.x-q.x,R=C.y-q.y,S=se*se+Ie*Ie,z=se*R-Ie*me;if(Math.abs(z)>Number.EPSILON){let K=Math.sqrt(S),ne=Math.sqrt(me*me+R*R),j=G.x-Ie/K,Ce=G.y+se/K,pe=C.x-R/ne,be=C.y+me/ne,Ye=((pe-j)*R-(be-Ce)*me)/(se*R-Ie*me);ie=j+se*Ye-q.x,Q=Ce+Ie*Ye-q.y;let ce=ie*ie+Q*Q;if(ce<=2)return new he(ie,Q);ue=Math.sqrt(ce/2)}else{let K=!1;se>Number.EPSILON?me>Number.EPSILON&&(K=!0):se<-Number.EPSILON?me<-Number.EPSILON&&(K=!0):Math.sign(Ie)===Math.sign(R)&&(K=!0),K?(ie=-Ie,Q=se,ue=Math.sqrt(S)):(ie=se,Q=Ie,ue=Math.sqrt(S/2))}return new he(ie/ue,Q/ue)}let ee=[];for(let q=0,G=H.length,C=G-1,ie=q+1;q<G;q++,C++,ie++)C===G&&(C=0),ie===G&&(ie=0),ee[q]=k(H[q],H[C],H[ie]);let re=[],fe,Pe=ee.concat();for(let q=0,G=I.length;q<G;q++){let C=I[q];fe=[];for(let ie=0,Q=C.length,ue=Q-1,se=ie+1;ie<Q;ie++,ue++,se++)ue===Q&&(ue=0),se===Q&&(se=0),fe[ie]=k(C[ie],C[ue],C[se]);re.push(fe),Pe=Pe.concat(fe)}for(let q=0;q<m;q++){let G=q/m,C=f*Math.cos(G*Math.PI/2),ie=g*Math.sin(G*Math.PI/2)+y;for(let Q=0,ue=H.length;Q<ue;Q++){let se=V(H[Q],ee[Q],ie);ae(se.x,se.y,-C)}for(let Q=0,ue=I.length;Q<ue;Q++){let se=I[Q];fe=re[Q];for(let Ie=0,me=se.length;Ie<me;Ie++){let R=V(se[Ie],fe[Ie],ie);ae(R.x,R.y,-C)}}}let Xe=g+y;for(let q=0;q<O;q++){let G=d?V(b[q],Pe[q],Xe):b[q];_?(A.copy(T.normals[0]).multiplyScalar(G.x),E.copy(T.binormals[0]).multiplyScalar(G.y),P.copy(v[0]).add(A).add(E),ae(P.x,P.y,P.z)):ae(G.x,G.y,0)}for(let q=1;q<=u;q++)for(let G=0;G<O;G++){let C=d?V(b[G],Pe[G],Xe):b[G];_?(A.copy(T.normals[q]).multiplyScalar(C.x),E.copy(T.binormals[q]).multiplyScalar(C.y),P.copy(v[q]).add(A).add(E),ae(P.x,P.y,P.z)):ae(C.x,C.y,h/u*q)}for(let q=m-1;q>=0;q--){let G=q/m,C=f*Math.cos(G*Math.PI/2),ie=g*Math.sin(G*Math.PI/2)+y;for(let Q=0,ue=H.length;Q<ue;Q++){let se=V(H[Q],ee[Q],ie);ae(se.x,se.y,h+C)}for(let Q=0,ue=I.length;Q<ue;Q++){let se=I[Q];fe=re[Q];for(let Ie=0,me=se.length;Ie<me;Ie++){let R=V(se[Ie],fe[Ie],ie);_?ae(R.x,R.y+v[u-1].y,v[u-1].x+C):ae(R.x,R.y,h+C)}}}J(),le();function J(){let q=r.length/3;if(d){let G=0,C=O*G;for(let ie=0;ie<$;ie++){let Q=B[ie];Ae(Q[2]+C,Q[1]+C,Q[0]+C)}G=u+m*2,C=O*G;for(let ie=0;ie<$;ie++){let Q=B[ie];Ae(Q[0]+C,Q[1]+C,Q[2]+C)}}else{for(let G=0;G<$;G++){let C=B[G];Ae(C[2],C[1],C[0])}for(let G=0;G<$;G++){let C=B[G];Ae(C[0]+O*u,C[1]+O*u,C[2]+O*u)}}n.addGroup(q,r.length/3-q,0)}function le(){let q=r.length/3,G=0;Se(H,G),G+=H.length;for(let C=0,ie=I.length;C<ie;C++){let Q=I[C];Se(Q,G),G+=Q.length}n.addGroup(q,r.length/3-q,1)}function Se(q,G){let C=q.length;for(;--C>=0;){let ie=C,Q=C-1;Q<0&&(Q=q.length-1);for(let ue=0,se=u+m*2;ue<se;ue++){let Ie=O*ue,me=O*(ue+1),R=G+ie+Ie,S=G+Q+Ie,z=G+Q+me,K=G+ie+me;Ue(R,S,z,K)}}}function ae(q,G,C){c.push(q),c.push(G),c.push(C)}function Ae(q,G,C){Re(q),Re(G),Re(C);let ie=r.length/3,Q=x.generateTopUV(n,r,ie-3,ie-2,ie-1);ze(Q[0]),ze(Q[1]),ze(Q[2])}function Ue(q,G,C,ie){Re(q),Re(G),Re(ie),Re(G),Re(C),Re(ie);let Q=r.length/3,ue=x.generateSideWallUV(n,r,Q-6,Q-3,Q-2,Q-1);ze(ue[0]),ze(ue[1]),ze(ue[3]),ze(ue[1]),ze(ue[2]),ze(ue[3])}function Re(q){r.push(c[q*3+0]),r.push(c[q*3+1]),r.push(c[q*3+2])}function ze(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $d(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new sl[r.type]().fromJSON(r)),new i(n,e.options)}},Jd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new he(s,o),new he(a,c),new he(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],y=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-h),new he(d,1-g),new he(y,1-p)]:[new he(a,1-c),new he(u,1-h),new he(f,1-g),new he(m,1-p)]}};function $d(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qn=class i extends ia{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},pn=class i extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let x=p*d-o;for(let v=0;v<l;v++){let _=v*h-s;g.push(_,-x,0),y.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let v=x+l*p,_=x+l*(p+1),T=x+1+l*(p+1),E=x+1+l*p;f.push(v,_,E),f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ht=class i extends Ct{constructor(e=new at([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(s,3)),this.setAttribute("uv",new lt(o,2));function l(u){let h=r.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;Nn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];Nn.isClockWise(x)===!0&&(g[m]=x.reverse())}let y=Nn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){let x=f[m];r.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=y.length;m<p;m++){let x=y[m],v=x[0]+h,_=x[1]+h,T=x[2]+h;n.push(v,_,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Zd(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function Zd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Mn=class i extends Ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let y=g/r*s,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let y=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,x=(r+1)*f+g;o.push(y,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Sn=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qe=class extends Sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ra=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hs(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var bi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},aa=class extends bi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case el:s=e,a=2*t-n;break;case tl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case el:o=e,c=2*n-t;break;case tl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,x=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+x*o[l+T]+v*o[c+T]+_*o[h+T];return s}},oa=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},la=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case zs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return zs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Kd(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zs,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Xs;var ei=class extends tn{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ar;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends tn{};ca.prototype.ValueTypeName="color";var ha=class extends tn{};ha.prototype.ValueTypeName="number";var ua=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(s,0,o,l-a,o,l,c);return s}},$r=class extends tn{InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends tn{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Ar;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends tn{};da.prototype.ValueTypeName="vector";var fa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Nh=new fa,pa=class{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ko=new dt,Bc=new L,Oc=new L,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),Oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oc),t.updateMatrixWorld(),Ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var kc=new dt,Sr=new L,jo=new L,ll=class extends ma{constructor(){super(new Mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),jo.copy(n.position),jo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jo),n.updateMatrixWorld(),r.makeTranslation(-Sr.x,-Sr.y,-Sr.z),kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc)}},Mi=class extends or{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zr=class extends Or{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cl=class extends ma{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tn=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Si=class extends or{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ga=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ti=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Hc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Hc(){return performance.now()}var Ul="\\[\\]\\.:\\/",jd=new RegExp("["+Ul+"]","g"),Fl="[^"+Ul+"]",Qd="[^"+Ul.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",Fl),tf=/(WCOD+)?/.source.replace("WCOD",Qd),nf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),sf=new RegExp("^"+ef+tf+nf+rf+"$"),af=["material","materials","bones","map"],hl=class{constructor(e,t,n){let r=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);af.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=hl;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);function Nl(i,e,t,n){let r=of(n);switch(t){case _l:return i*e;case Ml:return i*e;case Sl:return i*e*2;case Tl:return i*e/r.components*r.byteLength;case Pa:return i*e/r.components*r.byteLength;case El:return i*e*2/r.components*r.byteLength;case Ia:return i*e*2/r.components*r.byteLength;case bl:return i*e*3/r.components*r.byteLength;case nn:return i*e*4/r.components*r.byteLength;case La:return i*e*4/r.components*r.byteLength;case Qr:case es:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ts:case ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Na:return Math.max(i,16)*Math.max(e,8)/4;case Da:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case is:case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wl:case no:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function of(i){switch(i){case wn:case vl:return{byteLength:1,components:1};case cr:case xl:case hr:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case ii:case Ca:case Cn:return{byteLength:4,components:1};case yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function au(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function uf(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,hp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,w0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,O0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:yf,batching_pars_vertex:_f,batching_vertex:bf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:Tf,iridescence_fragment:Ef,bumpmap_pars_fragment:wf,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:Uf,common:Ff,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Bf,displacementmap_pars_vertex:Of,displacementmap_vertex:kf,emissivemap_fragment:Hf,emissivemap_pars_fragment:zf,colorspace_fragment:Gf,colorspace_pars_fragment:Vf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:rp,envmap_vertex:Jf,fog_vertex:$f,fog_pars_vertex:Zf,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:ep,lights_lambert_fragment:tp,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:sp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:vp,map_fragment:xp,map_pars_fragment:yp,map_particle_fragment:_p,map_particle_pars_fragment:bp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Tp,morphcolor_vertex:Ep,morphnormal_vertex:wp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Dp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:Op,opaque_fragment:kp,packing:Hp,premultiplied_alpha_fragment:zp,project_vertex:Gp,dithering_fragment:Vp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Jp,shadowmap_vertex:$p,shadowmask_pars_fragment:Zp,skinbase_vertex:Kp,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:e0,specularmap_fragment:t0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:r0,transmission_fragment:s0,transmission_pars_fragment:a0,uv_pars_fragment:o0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:v0,depth_frag:x0,distanceRGBA_vert:y0,distanceRGBA_frag:_0,equirect_vert:b0,equirect_frag:M0,linedashed_vert:S0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:w0,meshlambert_vert:C0,meshlambert_frag:A0,meshmatcap_vert:R0,meshmatcap_frag:P0,meshnormal_vert:I0,meshnormal_frag:L0,meshphong_vert:D0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:N0,meshtoon_vert:B0,meshtoon_frag:O0,points_vert:k0,points_frag:H0,shadow_vert:z0,shadow_frag:G0,sprite_vert:V0,sprite_frag:W0},de={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},An={basic:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Lt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Lt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Lt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Lt([de.points,de.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Lt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Lt([de.common,de.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Lt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Lt([de.sprite,de.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Lt([de.common,de.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Lt([de.lights,de.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};An.physical={uniforms:Lt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var ao={r:0,b:0,g:0},Li=new dn,X0=new dt;function q0(i,e,t,n,r,s,o){let a=new _e(0),c=s===!0?0:1,l,u,h=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function y(v){let _=!1,T=g(v);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Kr)?(u===void 0&&(u=new Z(new qt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ii(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Li.copy(_.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(Li)),u.material.toneMapped=Ke.getTransfer(T.colorSpace)!==rt,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Z(new pn(2,2),new xt({name:"BackgroundMaterial",uniforms:Ii(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(T.colorSpace)!==rt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(ao,Ll(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,_,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:y,addToRenderList:m,dispose:x}}function Y0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(b,I,F,B,H){let V=!1,O=h(B,F,I);s!==O&&(s=O,l(s.object)),V=f(b,B,F,H),V&&g(b,B,F,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(b,I,F,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,I,F){let B=F.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let V=H[I.id];V===void 0&&(V={},H[I.id]=V);let O=V[B];return O===void 0&&(O=d(c()),V[B]=O),O}function d(b){let I=[],F=[],B=[];for(let H=0;H<t;H++)I[H]=0,F[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,I,F,B){let H=s.attributes,V=I.attributes,O=0,$=F.getAttributes();for(let k in $)if($[k].location>=0){let re=H[k],fe=V[k];if(fe===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;O++}return s.attributesNum!==O||s.index!==B}function g(b,I,F,B){let H={},V=I.attributes,O=0,$=F.getAttributes();for(let k in $)if($[k].location>=0){let re=V[k];re===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),H[k]=fe,O++}s.attributes=H,s.attributesNum=O,s.index=B}function y(){let b=s.newAttributes;for(let I=0,F=b.length;I<F;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let F=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;F[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),H[b]!==I&&(i.vertexAttribDivisor(b,I),H[b]=I)}function x(){let b=s.newAttributes,I=s.enabledAttributes;for(let F=0,B=I.length;F<B;F++)I[F]!==b[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function v(b,I,F,B,H,V,O){O===!0?i.vertexAttribIPointer(b,I,F,H,V):i.vertexAttribPointer(b,I,F,B,H,V)}function _(b,I,F,B){y();let H=B.attributes,V=F.getAttributes(),O=I.defaultAttributeValues;for(let $ in V){let k=V[$];if(k.location>=0){let ee=H[$];if(ee===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let re=ee.normalized,fe=ee.itemSize,Pe=e.get(ee);if(Pe===void 0)continue;let Xe=Pe.buffer,J=Pe.type,le=Pe.bytesPerElement,Se=J===i.INT||J===i.UNSIGNED_INT||ee.gpuType===Ca;if(ee.isInterleavedBufferAttribute){let ae=ee.data,Ae=ae.stride,Ue=ee.offset;if(ae.isInstancedInterleavedBuffer){for(let Re=0;Re<k.locationSize;Re++)p(k.location+Re,ae.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<k.locationSize;Re++)m(k.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Re=0;Re<k.locationSize;Re++)v(k.location+Re,fe/k.locationSize,J,re,Ae*le,(Ue+fe/k.locationSize*Re)*le,Se)}else{if(ee.isInstancedBufferAttribute){for(let ae=0;ae<k.locationSize;ae++)p(k.location+ae,ee.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ae=0;ae<k.locationSize;ae++)m(k.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ae=0;ae<k.locationSize;ae++)v(k.location+ae,fe/k.locationSize,J,re,fe*le,fe/k.locationSize*ae*le,Se)}}else if(O!==void 0){let re=O[$];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(k.location,re);break;case 3:i.vertexAttrib3fv(k.location,re);break;case 4:i.vertexAttrib4fv(k.location,re);break;default:i.vertexAttrib1fv(k.location,re)}}}}x()}function T(){P();for(let b in n){let I=n[b];for(let F in I){let B=I[F];for(let H in B)u(B[H].object),delete B[H];delete I[F]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let F in I){let B=I[F];for(let H in B)u(B[H].object),delete B[H];delete I[F]}delete n[b.id]}function A(b){for(let I in n){let F=n[I];if(F[b.id]===void 0)continue;let B=F[b.id];for(let H in B)u(B[H].object),delete B[H];delete F[b.id]}}function P(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function J0(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function Z0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new vn,a=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let x=s?0:n,v=x*4,_=p.clippingState||null;c.value=_,_=u(g,d,v,f);for(let T=0;T!==v;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==y;++v,_+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function K0(i){let e=new WeakMap;function t(o,a){return a===Ta?o.mapping=wi:a===Ea&&(o.mapping=Ci),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ta||a===Ea)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Zs(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var dr=4,Bh=[.125,.215,.35,.446,.526,.582],Fi=20,Bl=new Zr,Oh=new _e,Ol=null,kl=0,Hl=0,zl=!1,Ui=(1+Math.sqrt(5))/2,ur=1/Ui,kh=[new L(-Ui,ur,0),new L(Ui,ur,0),new L(-ur,0,Ui),new L(ur,0,Ui),new L(0,Ui,-ur),new L(0,Ui,ur),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ri=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,kl,Hl),this._renderer.xr.enabled=zl,e.scissorTest=!1,oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:hr,format:nn,colorSpace:vi,depthBuffer:!1},r=Hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j0(s)),this._blurMaterial=Q0(s,e,t)}return r}_compileMaterial(e){let t=new Z(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,r){let a=new Mt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Oh),u.toneMapping=Gn,u.autoClear=!1;let f=new Xt({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),g=new Z(new qt,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(Oh),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;oo(r,x*v,p>2?v:0,v,v),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===wi||e.mapping===Ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Z(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;oo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Bl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=kh[(r-s-1)%kh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Z(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):Fi;m>Fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let p=[],x=0;for(let A=0;A<Fi;++A){let P=A/y,M=Math.exp(-P*P/2);p.push(M),A===0?x+=M:A<m&&(x+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[r],T=3*_*(r>v-dr?r-v+dr:0),E=4*(this._cubeSize-_);oo(t,T,E,3*_,2*_),c.setRenderTarget(t),c.render(h,Bl)}};function j0(i){let e=[],t=[],n=[],r=i,s=i-dr+1+Bh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-dr?c=Bh[o-i+dr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,y=3,m=2,p=1,x=new Float32Array(y*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,P=E>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(M,y*g*E),v.set(d,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let T=new Ct;T.setAttribute("position",new bt(x,y)),T.setAttribute("uv",new bt(v,m)),T.setAttribute("faceIndex",new bt(_,p)),e.push(T),r>dr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hh(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Q0(i,e,t){let n=new Float32Array(Fi),r=new L(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function zh(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Gh(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function em(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ta||c===Ea,u=c===wi||c===Ci;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ri(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new ri(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function nm(i,e,t,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let v=0,_=x.length;v<_;v+=3){let T=x[v+0],E=x[v+1],A=x[v+2];d.push(T,E,E,A,A,T)}}else if(g!==void 0){let x=g.array;y=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let T=v+0,E=v+1,A=v+2;d.push(T,E,E,A,A,T)}}else return;let m=new(Il(d)?Br:Nr)(d,1);m.version=y;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function im(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,y,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*y[x];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sm(i,e,t){let n=new WeakMap,r=new it;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let _=a.attributes.position.count*v,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*h),A=new Dr(E,_,T,h);A.type=Cn,A.needsUpdate=!0;let P=v*4;for(let b=0;b<h;b++){let I=m[b],F=p[b],B=x[b],H=_*T*4*b;for(let V=0;V<I.count;V++){let O=V*P;f===!0&&(r.fromBufferAttribute(I,V),E[H+O+0]=r.x,E[H+O+1]=r.y,E[H+O+2]=r.z,E[H+O+3]=0),g===!0&&(r.fromBufferAttribute(F,V),E[H+O+4]=r.x,E[H+O+5]=r.y,E[H+O+6]=r.z,E[H+O+7]=0),y===!0&&(r.fromBufferAttribute(B,V),E[H+O+8]=r.x,E[H+O+9]=r.y,E[H+O+10]=r.z,E[H+O+11]=B.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new he(_,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function am(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var ou=new kt,Vh=new zr(1,1),lu=new Dr,cu=new Js,hu=new kr,Wh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),Jh=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Wh[r];if(s===void 0&&(s=new Float32Array(r),Wh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function co(i,e){let t=Xh[e];t===void 0&&(t=new Int32Array(e),Xh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Tt(t,n)}}function dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),Tt(t,n)}}function fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),Tt(t,n)}}function pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Mm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Vh.compareFunction=Al,s=Vh):s=ou,t.setTexture2D(e||s,r)}function Sm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||cu,r)}function Tm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||hu,r)}function Em(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||lu,r)}function wm(i){switch(i){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return xm;case 36294:return ym;case 36295:return _m;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}function Cm(i,e){i.uniform1fv(this.addr,e)}function Am(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Rm(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Pm(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Im(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lm(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dm(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Um(i,e){i.uniform1iv(this.addr,e)}function Fm(i,e){i.uniform2iv(this.addr,e)}function Nm(i,e){i.uniform3iv(this.addr,e)}function Bm(i,e){i.uniform4iv(this.addr,e)}function Om(i,e){i.uniform1uiv(this.addr,e)}function km(i,e){i.uniform2uiv(this.addr,e)}function Hm(i,e){i.uniform3uiv(this.addr,e)}function zm(i,e){i.uniform4uiv(this.addr,e)}function Gm(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ou,s[o])}function Vm(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||cu,s[o])}function Wm(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||hu,s[o])}function Xm(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||lu,s[o])}function qm(i){switch(i){case 5126:return Cm;case 35664:return Am;case 35665:return Rm;case 35666:return Pm;case 35674:return Im;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Nm;case 35669:case 35673:return Bm;case 5125:return Om;case 36294:return km;case 36295:return Hm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wm(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qm(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function $h(i,e){i.seq.push(e),i.map[e.id]=e}function Ym(i,e,t){let n=i.name,r=n.length;for(Gl.lastIndex=0;;){let s=Gl.exec(n),o=Gl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){$h(t,l===void 0?new Vl(a,i,e):new Wl(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Xl(a),$h(t,h)),t=h}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ym(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jm=37297,$m=0;function Zm(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Kh=new ke;function Km(i){Ke._getMatrix(Kh,Ke.workingColorSpace,i);let e=`mat3( ${Kh.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Zm(i.getShaderSource(e),o)}else return r}function jm(i,e){let t=Km(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qm(i,e){let t;switch(e){case hh:t="Linear";break;case uh:t="Reinhard";break;case dh:t="Cineon";break;case lr:t="ACESFilmic";break;case ph:t="AgX";break;case mh:t="Neutral";break;case fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lo=new L;function eg(){Ke.getLuminanceCoefficients(lo);let i=lo.x.toFixed(4),e=lo.y.toFixed(4),t=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function ng(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ig(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ss(i){return i!==""}function Qh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(rg,ag)}var sg=new Map;function ag(i,e){let t=Ve[e];if(t===void 0){let n=sg.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}var og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(og,lg)}function lg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function hg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wi:case Ci:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ug(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ci:e="ENVMAP_MODE_REFRACTION";break}return e}function dg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ml:e="ENVMAP_BLENDING_MULTIPLY";break;case lh:e="ENVMAP_BLENDING_MIX";break;case ch:e="ENVMAP_BLENDING_ADD";break}return e}function fg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pg(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=cg(t),l=hg(t),u=ug(t),h=dg(t),d=fg(t),f=tg(t),g=ng(s),y=r.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ss).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ss).join(`
`),p.length>0&&(p+=`
`)):(m=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),p=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Qm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,jm("linearToOutputTexel",t.outputColorSpace),eg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ss).join(`
`)),o=ql(o),o=Qh(o,t),o=eu(o,t),a=ql(a),a=Qh(a,t),a=eu(a,t),o=tu(o),a=tu(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+o,_=x+p+a,T=Zh(r,r.VERTEX_SHADER,v),E=Zh(r,r.FRAGMENT_SHADER,_);r.attachShader(y,T),r.attachShader(y,E),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(I){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(y).trim(),B=r.getShaderInfoLog(T).trim(),H=r.getShaderInfoLog(E).trim(),V=!0,O=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,T,E);else{let $=jh(r,T,"vertex"),k=jh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+$+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||H==="")&&(O=!1);O&&(I.diagnostics={runnable:V,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(T),r.deleteShader(E),P=new fr(r,y),M=ig(r,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(y,Jm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$m++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=E,this}var mg=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=mg++,this.code=e,this.usedTimes=0}};function gg(i,e,t,n,r,s,o){let a=new Fr,c=new Yl,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,F,B){let H=F.fog,V=B.geometry,O=M.isMeshStandardMaterial?F.environment:null,$=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),k=$&&$.mapping===Kr?$.image.height:null,ee=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=re!==void 0?re.length:0,Pe=0;V.morphAttributes.position!==void 0&&(Pe=1),V.morphAttributes.normal!==void 0&&(Pe=2),V.morphAttributes.color!==void 0&&(Pe=3);let Xe,J,le,Se;if(ee){let nt=An[ee];Xe=nt.vertexShader,J=nt.fragmentShader}else Xe=M.vertexShader,J=M.fragmentShader,c.update(M),le=c.getVertexShaderID(M),Se=c.getFragmentShaderID(M);let ae=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ue=B.isInstancedMesh===!0,Re=B.isBatchedMesh===!0,ze=!!M.map,q=!!M.matcap,G=!!$,C=!!M.aoMap,ie=!!M.lightMap,Q=!!M.bumpMap,ue=!!M.normalMap,se=!!M.displacementMap,Ie=!!M.emissiveMap,me=!!M.metalnessMap,R=!!M.roughnessMap,S=M.anisotropy>0,z=M.clearcoat>0,K=M.dispersion>0,ne=M.iridescence>0,j=M.sheen>0,Ce=M.transmission>0,pe=S&&!!M.anisotropyMap,be=z&&!!M.clearcoatMap,Ye=z&&!!M.clearcoatNormalMap,ce=z&&!!M.clearcoatRoughnessMap,Te=ne&&!!M.iridescenceMap,Fe=ne&&!!M.iridescenceThicknessMap,Ne=j&&!!M.sheenColorMap,Ee=j&&!!M.sheenRoughnessMap,$e=!!M.specularMap,Ge=!!M.specularColorMap,ct=!!M.specularIntensityMap,D=Ce&&!!M.transmissionMap,ge=Ce&&!!M.thicknessMap,Y=!!M.gradientMap,te=!!M.alphaMap,ye=M.alphaTest>0,xe=!!M.alphaHash,He=!!M.extensions,mt=Gn;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(mt=i.toneMapping);let At={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Xe,fragmentShader:J,defines:M.defines,customVertexShaderID:le,customFragmentShaderID:Se,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Re,batchingColor:Re&&B._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&B.instanceColor!==null,instancingMorph:Ue&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:vi,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:q,envMap:G,envMapMode:G&&$.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:ie,bumpMap:Q,normalMap:ue,displacementMap:d&&se,emissiveMap:Ie,normalMapObjectSpace:ue&&M.normalMapType===yh,normalMapTangentSpace:ue&&M.normalMapType===Cl,metalnessMap:me,roughnessMap:R,anisotropy:S,anisotropyMap:pe,clearcoat:z,clearcoatMap:be,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ce,dispersion:K,iridescence:ne,iridescenceMap:Te,iridescenceThicknessMap:Fe,sheen:j,sheenColorMap:Ne,sheenRoughnessMap:Ee,specularMap:$e,specularColorMap:Ge,specularIntensityMap:ct,transmission:Ce,transmissionMap:D,thicknessMap:ge,gradientMap:Y,opaque:M.transparent===!1&&M.blending===pi&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:ye,alphaHash:xe,combine:M.combine,mapUv:ze&&y(M.map.channel),aoMapUv:C&&y(M.aoMap.channel),lightMapUv:ie&&y(M.lightMap.channel),bumpMapUv:Q&&y(M.bumpMap.channel),normalMapUv:ue&&y(M.normalMap.channel),displacementMapUv:se&&y(M.displacementMap.channel),emissiveMapUv:Ie&&y(M.emissiveMap.channel),metalnessMapUv:me&&y(M.metalnessMap.channel),roughnessMapUv:R&&y(M.roughnessMap.channel),anisotropyMapUv:pe&&y(M.anisotropyMap.channel),clearcoatMapUv:be&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&y(M.sheenRoughnessMap.channel),specularMapUv:$e&&y(M.specularMap.channel),specularColorMapUv:Ge&&y(M.specularColorMap.channel),specularIntensityMapUv:ct&&y(M.specularIntensityMap.channel),transmissionMapUv:D&&y(M.transmissionMap.channel),thicknessMapUv:ge&&y(M.thicknessMap.channel),alphaMapUv:te&&y(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(ze||te),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:Ie&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zt,flipSided:M.side===Nt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(x(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],I;if(b){let F=An[b];I=Lh.clone(F.uniforms)}else I=M.uniforms;return I}function T(M,b){let I;for(let F=0,B=u.length;F<B;F++){let H=u[F];if(H.cacheKey===b){I=H,++I.usedTimes;break}}return I===void 0&&(I=new pg(i,b,M,s),u.push(I)),I}function E(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:P}}function vg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function iu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ru(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,f,g,y,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function a(h,d,f,g,y,m){let p=o(h,d,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(h,d,f,g,y,m){let p=o(h,d,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||xg),n.length>1&&n.sort(d||iu),r.length>1&&r.sort(d||iu)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function yg(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new ru,i.set(n,[o])):r>=s.length?(o=new ru,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new _e};break;case"SpotLight":t={position:new L,direction:new L,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mg=0;function Sg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tg(i){let e=new _g,t=bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let r=new L,s=new dt,o=new dt;function a(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,x=0,v=0,_=0,T=0,E=0,A=0;l.sort(Sg);for(let M=0,b=l.length;M<b;M++){let I=l[M],F=I.color,B=I.intensity,H=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=F.r*B,h+=F.g*B,d+=F.b*B;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],B);A++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=O,f++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(F).multiplyScalar(B),O.distance=H,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[y]=O;let $=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,$.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[y]=$.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=V,_++}y++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(F).multiplyScalar(B),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let $=I.shadow,k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=O,g++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(B),O.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=A,n.version=Mg++)}function c(l,u){let h=0,d=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function su(i){let e=new Tg(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Eg(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new su(i),e.set(r,[a])):s>=o.length?(a=new su(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
}`;function Ag(i,e,t){let n=new rr,r=new he,s=new he,o=new it,a=new ra({depthPacking:xh}),c=new sa,l={},u=t.maxTextureSize,h={[Bn]:Nt,[Nt]:Bn,[zt]:zt},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:wg,fragmentShader:Cg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Z(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let p=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(zn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==En&&this.type===En,H=p===En&&this.type!==En;for(let V=0,O=E.length;V<O;V++){let $=E[V],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let ee=k.getFrameExtents();if(r.multiply(ee),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,k.mapSize.y=s.y)),k.map===null||B===!0||H===!0){let fe=this.type!==En?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new yn(r.x,r.y,fe),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let re=k.getViewportCount();for(let fe=0;fe<re;fe++){let Pe=k.getViewport(fe);o.set(s.x*Pe.x,s.y*Pe.y,s.x*Pe.z,s.y*Pe.w),F.viewport(o),k.updateMatrices($,fe),n=k.getFrustum(),_(A,P,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===En&&x(k,P),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,I)};function x(E,A){let P=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new yn(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,P,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,P,f,y,null)}function v(E,A,P,M){let b=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=b.uuid,B=A.uuid,H=l[F];H===void 0&&(H={},l[F]=H);let V=H[B];V===void 0&&(V=b.clone(),H[B]=V,A.addEventListener("dispose",T)),b=V}if(b.visible=A.visible,b.wireframe=A.wireframe,M===En?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=P}return b}function _(E,A,P,M,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===En)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let B=e.update(E),H=E.material;if(Array.isArray(H)){let V=B.groups;for(let O=0,$=V.length;O<$;O++){let k=V[O],ee=H[k.materialIndex];if(ee&&ee.visible){let re=v(E,ee,M,b);E.onBeforeShadow(i,E,A,P,B,re,k),i.renderBufferDirect(P,null,B,re,E,k),E.onAfterShadow(i,E,A,P,B,re,k)}}}else if(H.visible){let V=v(E,H,M,b);E.onBeforeShadow(i,E,A,P,B,V,null),i.renderBufferDirect(P,null,B,V,E,null),E.onAfterShadow(i,E,A,P,B,V,null)}}let F=E.children;for(let B=0,H=F.length;B<H;B++)_(F[B],A,P,M,b)}function T(E){E.target.removeEventListener("dispose",T);for(let P in l){let M=l[P],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Rg={[va]:xa,[ya]:Ma,[_a]:Sa,[mi]:ba,[xa]:va,[Ma]:ya,[Sa]:_a,[ba]:mi};function Pg(i,e){function t(){let D=!1,ge=new it,Y=null,te=new it(0,0,0,0);return{setMask:function(ye){Y!==ye&&!D&&(i.colorMask(ye,ye,ye,ye),Y=ye)},setLocked:function(ye){D=ye},setClear:function(ye,xe,He,mt,At){At===!0&&(ye*=mt,xe*=mt,He*=mt),ge.set(ye,xe,He,mt),te.equals(ge)===!1&&(i.clearColor(ye,xe,He,mt),te.copy(ge))},reset:function(){D=!1,Y=null,te.set(-1,0,0,0)}}}function n(){let D=!1,ge=!1,Y=null,te=null,ye=null;return{setReversed:function(xe){if(ge!==xe){let He=e.get("EXT_clip_control");ge?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let mt=ye;ye=null,this.setClear(mt)}ge=xe},getReversed:function(){return ge},setTest:function(xe){xe?ae(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(xe){Y!==xe&&!D&&(i.depthMask(xe),Y=xe)},setFunc:function(xe){if(ge&&(xe=Rg[xe]),te!==xe){switch(xe){case va:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case mi:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=xe}},setLocked:function(xe){D=xe},setClear:function(xe){ye!==xe&&(ge&&(xe=1-xe),i.clearDepth(xe),ye=xe)},reset:function(){D=!1,Y=null,te=null,ye=null,ge=!1}}}function r(){let D=!1,ge=null,Y=null,te=null,ye=null,xe=null,He=null,mt=null,At=null;return{setTest:function(nt){D||(nt?ae(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!D&&(i.stencilMask(nt),ge=nt)},setFunc:function(nt,an,Rn){(Y!==nt||te!==an||ye!==Rn)&&(i.stencilFunc(nt,an,Rn),Y=nt,te=an,ye=Rn)},setOp:function(nt,an,Rn){(xe!==nt||He!==an||mt!==Rn)&&(i.stencilOp(nt,an,Rn),xe=nt,He=an,mt=Rn)},setLocked:function(nt){D=nt},setClear:function(nt){At!==nt&&(i.clearStencil(nt),At=nt)},reset:function(){D=!1,ge=null,Y=null,te=null,ye=null,xe=null,He=null,mt=null,At=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,x=null,v=null,_=null,T=null,E=null,A=new _e(0,0,0),P=0,M=!1,b=null,I=null,F=null,B=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=$>=2);let ee=null,re={},fe=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Xe=new it().fromArray(fe),J=new it().fromArray(Pe);function le(D,ge,Y,te){let ye=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Y;He++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ge+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return xe}let Se={};Se[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(mi),Q(!1),ue(ul),ae(i.CULL_FACE),C(zn);function ae(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ae(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ue(D,ge){return h[D]!==ge?(i.bindFramebuffer(D,ge),h[D]=ge,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Re(D,ge){let Y=f,te=!1;if(D){Y=d.get(ge),Y===void 0&&(Y=[],d.set(ge,Y));let ye=D.textures;if(Y.length!==ye.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,He=ye.length;xe<He;xe++)Y[xe]=i.COLOR_ATTACHMENT0+xe;Y.length=ye.length,te=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,te=!0);te&&i.drawBuffers(Y)}function ze(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let q={[jn]:i.FUNC_ADD,[Xc]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};q[Yc]=i.MIN,q[Jc]=i.MAX;let G={[$c]:i.ZERO,[Zc]:i.ONE,[Kc]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[th]:i.DST_COLOR,[Qc]:i.DST_ALPHA,[jc]:i.ONE_MINUS_SRC_COLOR,[Vs]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[eh]:i.ONE_MINUS_DST_ALPHA,[rh]:i.CONSTANT_COLOR,[sh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function C(D,ge,Y,te,ye,xe,He,mt,At,nt){if(D===zn){y===!0&&(Ae(i.BLEND),y=!1);return}if(y===!1&&(ae(i.BLEND),y=!0),D!==Wc){if(D!==m||nt!==M){if((p!==jn||_!==jn)&&(i.blendEquation(i.FUNC_ADD),p=jn,_=jn),nt)switch(D){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,v=null,T=null,E=null,A.set(0,0,0),P=0,m=D,M=nt}return}ye=ye||ge,xe=xe||Y,He=He||te,(ge!==p||ye!==_)&&(i.blendEquationSeparate(q[ge],q[ye]),p=ge,_=ye),(Y!==x||te!==v||xe!==T||He!==E)&&(i.blendFuncSeparate(G[Y],G[te],G[xe],G[He]),x=Y,v=te,T=xe,E=He),(mt.equals(A)===!1||At!==P)&&(i.blendColor(mt.r,mt.g,mt.b,At),A.copy(mt),P=At),m=D,M=!1}function ie(D,ge){D.side===zt?Ae(i.CULL_FACE):ae(i.CULL_FACE);let Y=D.side===Nt;ge&&(Y=!Y),Q(Y),D.blending===pi&&D.transparent===!1?C(zn):C(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let te=D.stencilWrite;a.setTest(te),te&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function ue(D){D!==zc?(ae(i.CULL_FACE),D!==I&&(D===ul?i.cullFace(i.BACK):D===Gc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),I=D}function se(D){D!==F&&(O&&i.lineWidth(D),F=D)}function Ie(D,ge,Y){D?(ae(i.POLYGON_OFFSET_FILL),(B!==ge||H!==Y)&&(i.polygonOffset(ge,Y),B=ge,H=Y)):Ae(i.POLYGON_OFFSET_FILL)}function me(D){D?ae(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function R(D){D===void 0&&(D=i.TEXTURE0+V-1),ee!==D&&(i.activeTexture(D),ee=D)}function S(D,ge,Y){Y===void 0&&(ee===null?Y=i.TEXTURE0+V-1:Y=ee);let te=re[Y];te===void 0&&(te={type:void 0,texture:void 0},re[Y]=te),(te.type!==D||te.texture!==ge)&&(ee!==Y&&(i.activeTexture(Y),ee=Y),i.bindTexture(D,ge||Se[D]),te.type=D,te.texture=ge)}function z(){let D=re[ee];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(D){Xe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Xe.copy(D))}function Ee(D){J.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),J.copy(D))}function $e(D,ge){let Y=l.get(ge);Y===void 0&&(Y=new WeakMap,l.set(ge,Y));let te=Y.get(D);te===void 0&&(te=i.getUniformBlockIndex(ge,D.name),Y.set(D,te))}function Ge(D,ge){let te=l.get(ge).get(D);c.get(ge)!==te&&(i.uniformBlockBinding(ge,te,D.__bindingPointIndex),c.set(ge,te))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,re={},h={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,x=null,v=null,_=null,T=null,E=null,A=new _e(0,0,0),P=0,M=!1,b=null,I=null,F=null,B=null,H=null,Xe.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:Ae,bindFramebuffer:Ue,drawBuffers:Re,useProgram:ze,setBlending:C,setMaterial:ie,setFlipSided:Q,setCullFace:ue,setLineWidth:se,setPolygonOffset:Ie,setScissorTest:me,activeTexture:R,bindTexture:S,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:ne,texImage2D:Te,texImage3D:Fe,updateUBOMapping:$e,uniformBlockBinding:Ge,texStorage2D:Ye,texStorage3D:ce,texSubImage2D:j,texSubImage3D:Ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:be,scissor:Ne,viewport:Ee,reset:ct}}function Ig(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Ir("canvas")}function y(R,S,z){let K=1,ne=me(R);if((ne.width>z||ne.height>z)&&(K=z/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(K*ne.width),Ce=Math.floor(K*ne.height);h===void 0&&(h=g(j,Ce));let pe=S?g(j,Ce):h;return pe.width=j,pe.height=Ce,pe.getContext("2d").drawImage(R,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Ce+")."),pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,S,z,K,ne=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=S;if(S===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),S===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){let Ce=ne?Rr:Ke.getTransfer(K);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=Ce===rt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(R,S){let z;return R?S===null||S===ii||S===Ai?z=i.DEPTH24_STENCIL8:S===Cn?z=i.DEPTH32F_STENCIL8:S===cr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===Ai?z=i.DEPTH_COMPONENT24:S===Cn?z=i.DEPTH_COMPONENT32F:S===cr&&(z=i.DEPTH_COMPONENT16),z}function T(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==un?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),P(S),S.isVideoTexture&&u.delete(S)}function A(R){let S=R.target;S.removeEventListener("dispose",A),b(S)}function P(R){let S=n.get(R);if(S.__webglInit===void 0)return;let z=R.source,K=d.get(z);if(K){let ne=K[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(R),Object.keys(K).length===0&&d.delete(z)}n.remove(R)}function M(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let z=R.source,K=d.get(z);delete K[S.__cacheKey],o.memory.textures--}function b(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ne=0;ne<S.__webglFramebuffer[K].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[K][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=R.textures;for(let K=0,ne=z.length;K<ne;K++){let j=n.get(z[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(R)}let I=0;function F(){I=0}function B(){let R=I;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function H(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function V(R,S){let z=n.get(R);if(R.isVideoTexture&&se(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,R,S);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function O(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){J(z,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function $(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){J(z,R,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function k(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){le(z,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let ee={[Qt]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Ws]:i.MIRRORED_REPEAT},re={[en]:i.NEAREST,[gh]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},fe={[_h]:i.NEVER,[wh]:i.ALWAYS,[bh]:i.LESS,[Al]:i.LEQUAL,[Mh]:i.EQUAL,[Eh]:i.GEQUAL,[Sh]:i.GREATER,[Th]:i.NOTEQUAL};function Pe(R,S){if(S.type===Cn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===un||S.magFilter===wa||S.magFilter===jr||S.magFilter===ni||S.minFilter===un||S.minFilter===wa||S.minFilter===jr||S.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ee[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ee[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ee[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,re[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==jr&&S.minFilter!==ni||S.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xe(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let K=S.source,ne=d.get(K);ne===void 0&&(ne={},d.set(K,ne));let j=H(S);if(j!==R.__cacheKey){ne[j]===void 0&&(ne[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[j].usedTimes++;let Ce=ne[R.__cacheKey];Ce!==void 0&&(ne[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(S)),R.__cacheKey=j,R.__webglTexture=ne[j].texture}return z}function J(R,S,z){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let ne=Xe(R,S),j=S.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+z);let Ce=n.get(j);if(j.version!==Ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+z);let pe=Ke.getPrimaries(Ke.workingColorSpace),be=S.colorSpace===mn?null:Ke.getPrimaries(S.colorSpace),Ye=S.colorSpace===mn||pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ce=y(S.image,!1,r.maxTextureSize);ce=Ie(S,ce);let Te=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),Ne=v(S.internalFormat,Te,Fe,S.colorSpace,S.isVideoTexture);Pe(K,S);let Ee,$e=S.mipmaps,Ge=S.isVideoTexture!==!0,ct=Ce.__version===void 0||ne===!0,D=j.dataReady,ge=T(S,ce);if(S.isDepthTexture)Ne=_(S.format===gi,S.type),ct&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Ne,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ce.width,ce.height,0,Te,Fe,null));else if(S.isDataTexture)if($e.length>0){Ge&&ct&&t.texStorage2D(i.TEXTURE_2D,ge,Ne,$e[0].width,$e[0].height);for(let Y=0,te=$e.length;Y<te;Y++)Ee=$e[Y],Ge?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ee.width,Ee.height,Te,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,Y,Ne,Ee.width,Ee.height,0,Te,Fe,Ee.data);S.generateMipmaps=!1}else Ge?(ct&&t.texStorage2D(i.TEXTURE_2D,ge,Ne,ce.width,ce.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Te,Fe,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,ce.width,ce.height,0,Te,Fe,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ne,$e[0].width,$e[0].height,ce.depth);for(let Y=0,te=$e.length;Y<te;Y++)if(Ee=$e[Y],S.format!==nn)if(Te!==null)if(Ge){if(D)if(S.layerUpdates.size>0){let ye=Nl(Ee.width,Ee.height,S.format,S.type);for(let xe of S.layerUpdates){let He=Ee.data.subarray(xe*ye/Ee.data.BYTES_PER_ELEMENT,(xe+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,xe,Ee.width,Ee.height,1,Te,He)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ee.width,Ee.height,ce.depth,Te,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ne,Ee.width,Ee.height,ce.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ee.width,Ee.height,ce.depth,Te,Fe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ne,Ee.width,Ee.height,ce.depth,0,Te,Fe,Ee.data)}else{Ge&&ct&&t.texStorage2D(i.TEXTURE_2D,ge,Ne,$e[0].width,$e[0].height);for(let Y=0,te=$e.length;Y<te;Y++)Ee=$e[Y],S.format!==nn?Te!==null?Ge?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Ne,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ee.width,Ee.height,Te,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,Y,Ne,Ee.width,Ee.height,0,Te,Fe,Ee.data)}else if(S.isDataArrayTexture)if(Ge){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ne,ce.width,ce.height,ce.depth),D)if(S.layerUpdates.size>0){let Y=Nl(ce.width,ce.height,S.format,S.type);for(let te of S.layerUpdates){let ye=ce.data.subarray(te*Y/ce.data.BYTES_PER_ELEMENT,(te+1)*Y/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,Te,Fe,ye)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Te,Fe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ce.width,ce.height,ce.depth,0,Te,Fe,ce.data);else if(S.isData3DTexture)Ge?(ct&&t.texStorage3D(i.TEXTURE_3D,ge,Ne,ce.width,ce.height,ce.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Te,Fe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ce.width,ce.height,ce.depth,0,Te,Fe,ce.data);else if(S.isFramebufferTexture){if(ct)if(Ge)t.texStorage2D(i.TEXTURE_2D,ge,Ne,ce.width,ce.height);else{let Y=ce.width,te=ce.height;for(let ye=0;ye<ge;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ne,Y,te,0,Te,Fe,null),Y>>=1,te>>=1}}else if($e.length>0){if(Ge&&ct){let Y=me($e[0]);t.texStorage2D(i.TEXTURE_2D,ge,Ne,Y.width,Y.height)}for(let Y=0,te=$e.length;Y<te;Y++)Ee=$e[Y],Ge?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Te,Fe,Ee):t.texImage2D(i.TEXTURE_2D,Y,Ne,Te,Fe,Ee);S.generateMipmaps=!1}else if(Ge){if(ct){let Y=me(ce);t.texStorage2D(i.TEXTURE_2D,ge,Ne,Y.width,Y.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Fe,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Te,Fe,ce);m(S)&&p(K),Ce.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function le(R,S,z){if(S.image.length!==6)return;let K=Xe(R,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let j=n.get(ne);if(ne.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let Ce=Ke.getPrimaries(Ke.workingColorSpace),pe=S.colorSpace===mn?null:Ke.getPrimaries(S.colorSpace),be=S.colorSpace===mn||Ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ye=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let te=0;te<6;te++)!Ye&&!ce?Te[te]=y(S.image[te],!0,r.maxCubemapSize):Te[te]=ce?S.image[te].image:S.image[te],Te[te]=Ie(S,Te[te]);let Fe=Te[0],Ne=s.convert(S.format,S.colorSpace),Ee=s.convert(S.type),$e=v(S.internalFormat,Ne,Ee,S.colorSpace),Ge=S.isVideoTexture!==!0,ct=j.__version===void 0||K===!0,D=ne.dataReady,ge=T(S,Fe);Pe(i.TEXTURE_CUBE_MAP,S);let Y;if(Ye){Ge&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,$e,Fe.width,Fe.height);for(let te=0;te<6;te++){Y=Te[te].mipmaps;for(let ye=0;ye<Y.length;ye++){let xe=Y[ye];S.format!==nn?Ne!==null?Ge?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,xe.width,xe.height,Ne,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,$e,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,xe.width,xe.height,Ne,Ee,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,$e,xe.width,xe.height,0,Ne,Ee,xe.data)}}}else{if(Y=S.mipmaps,Ge&&ct){Y.length>0&&ge++;let te=me(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,$e,te.width,te.height)}for(let te=0;te<6;te++)if(ce){Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Te[te].width,Te[te].height,Ne,Ee,Te[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,$e,Te[te].width,Te[te].height,0,Ne,Ee,Te[te].data);for(let ye=0;ye<Y.length;ye++){let He=Y[ye].image[te].image;Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,He.width,He.height,Ne,Ee,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,$e,He.width,He.height,0,Ne,Ee,He.data)}}else{Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ne,Ee,Te[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,$e,Ne,Ee,Te[te]);for(let ye=0;ye<Y.length;ye++){let xe=Y[ye];Ge?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,Ne,Ee,xe.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,$e,Ne,Ee,xe.image[te])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=ne.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Se(R,S,z,K,ne,j){let Ce=s.convert(z.format,z.colorSpace),pe=s.convert(z.type),be=v(z.internalFormat,Ce,pe,z.colorSpace),Ye=n.get(S),ce=n.get(z);if(ce.__renderTarget=S,!Ye.__hasExternalTextures){let Te=Math.max(1,S.width>>j),Fe=Math.max(1,S.height>>j);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,be,Te,Fe,S.depth,0,Ce,pe,null):t.texImage2D(ne,j,be,Te,Fe,0,Ce,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ne,ce.__webglTexture,0,Q(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ne,ce.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let K=S.depthTexture,ne=K&&K.isDepthTexture?K.type:null,j=_(S.stencilBuffer,ne),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Q(S);ue(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,j,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{let K=S.textures;for(let ne=0;ne<K.length;ne++){let j=K[ne],Ce=s.convert(j.format,j.colorSpace),pe=s.convert(j.type),be=v(j.internalFormat,Ce,pe,j.colorSpace),Ye=Q(S);z&&ue(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,be,S.width,S.height):ue(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye,be,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,be,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let ne=K.__webglTexture,j=Q(S);if(S.depthTexture.format===fi)ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===gi)ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ue(R){let S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ae(S.__webglFramebuffer,R)}else if(z){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),ae(S.__webglDepthbuffer[K],R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ae(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,S,z){let K=n.get(R);S!==void 0&&Se(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ue(R)}function ze(R){let S=R.texture,z=n.get(R),K=n.get(S);R.addEventListener("dispose",A);let ne=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,o.memory.textures++),j){z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[pe]=[];for(let be=0;be<S.mipmaps.length;be++)z.__webglFramebuffer[pe][be]=i.createFramebuffer()}else z.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)z.__webglFramebuffer[pe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let pe=0,be=ne.length;pe<be;pe++){let Ye=n.get(ne[pe]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ue(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pe=0;pe<ne.length;pe++){let be=ne[pe];z.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[pe]);let Ye=s.convert(be.format,be.colorSpace),ce=s.convert(be.type),Te=v(be.internalFormat,Ye,ce,be.colorSpace,R.isXRRenderTarget===!0),Fe=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Te,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,z.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)Se(z.__webglFramebuffer[pe][be],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be);else Se(z.__webglFramebuffer[pe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,be=ne.length;pe<be;pe++){let Ye=ne[pe],ce=n.get(Ye);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),Pe(i.TEXTURE_2D,Ye),Se(z.__webglFramebuffer,R,Ye,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m(Ye)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,K.__webglTexture),Pe(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)Se(z.__webglFramebuffer[be],R,S,i.COLOR_ATTACHMENT0,pe,be);else Se(z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,pe,0);m(S)&&p(pe),t.unbindTexture()}R.depthBuffer&&Ue(R)}function q(R){let S=R.textures;for(let z=0,K=S.length;z<K;z++){let ne=S[z];if(m(ne)){let j=x(R),Ce=n.get(ne).__webglTexture;t.bindTexture(j,Ce),p(j),t.unbindTexture()}}}let G=[],C=[];function ie(R){if(R.samples>0){if(ue(R)===!1){let S=R.textures,z=R.width,K=R.height,ne=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),pe=S.length>1;if(pe)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let be=0;be<S.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[be]);let Ye=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,ne,i.NEAREST),c===!0&&(G.length=0,C.length=0,G.push(i.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(G.push(j),C.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[be]);let Ye=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Q(R){return Math.min(r.maxSamples,R.samples)}function ue(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function se(R){let S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Ie(R,S){let z=R.colorSpace,K=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==vi&&z!==mn&&(Ke.getTransfer(z)===rt?(K!==nn||ne!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function me(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=Re,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ue}function Lg(i,e){function t(n,r=mn){let s,o=Ke.getTransfer(r);if(n===wn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return i.BYTE;if(n===xl)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===_l)return i.ALPHA;if(n===bl)return i.RGB;if(n===nn)return i.RGBA;if(n===Ml)return i.LUMINANCE;if(n===Sl)return i.LUMINANCE_ALPHA;if(n===fi)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Tl)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===El)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===La)return i.RGBA_INTEGER;if(n===Qr||n===es||n===ts||n===ns)if(o===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===es)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ts)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ns)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ua||n===Fa||n===Na)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Da)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===Oa||n===ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===Oa)return o===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ka)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===za||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Ja||n===$a||n===Za||n===Ka||n===ja||n===Qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ha)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===is||n===eo||n===to)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===is)return o===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===no||n===io||n===ro)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===is)return s.COMPRESSED_RED_RGTC1_EXT;if(n===no)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dg={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new kt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:Ug,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends On{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,y=new $l,m=t.getContextAttributes(),p=null,x=null,v=[],_=[],T=new he,E=null,A=new Mt;A.viewport=new it;let P=new Mt;P.viewport=new it;let M=[A,P],b=new ga,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=v[J];return le===void 0&&(le=new as,v[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=v[J];return le===void 0&&(le=new as,v[J]=le),le.getGripSpace()},this.getHand=function(J){let le=v[J];return le===void 0&&(le=new as,v[J]=le),le.getHandSpace()};function B(J){let le=_.indexOf(J.inputSource);if(le===-1)return;let Se=v[le];Se!==void 0&&(Se.update(J.inputSource,J.frame,l||o),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",V);for(let J=0;J<v.length;J++){let le=_[J];le!==null&&(_[J]=null,v[J].disconnect(le))}I=null,F=null,y.reset(),e.setRenderTarget(p),f=null,d=null,h=null,r=null,x=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",H),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new yn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,Se=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?gi:fi,Se=m.stencil?Ai:ii);let Ae={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Ae),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new yn(d.textureWidth,d.textureHeight,{format:nn,type:wn,depthTexture:new zr(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Xe.setContext(r),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(J){for(let le=0;le<J.removed.length;le++){let Se=J.removed[le],ae=_.indexOf(Se);ae>=0&&(_[ae]=null,v[ae].disconnect(Se))}for(let le=0;le<J.added.length;le++){let Se=J.added[le],ae=_.indexOf(Se);if(ae===-1){for(let Ue=0;Ue<v.length;Ue++)if(Ue>=_.length){_.push(Se),ae=Ue;break}else if(_[Ue]===null){_[Ue]=Se,ae=Ue;break}if(ae===-1)break}let Ae=v[ae];Ae&&Ae.connect(Se)}}let O=new L,$=new L;function k(J,le,Se){O.setFromMatrixPosition(le.matrixWorld),$.setFromMatrixPosition(Se.matrixWorld);let ae=O.distanceTo($),Ae=le.projectionMatrix.elements,Ue=Se.projectionMatrix.elements,Re=Ae[14]/(Ae[10]-1),ze=Ae[14]/(Ae[10]+1),q=(Ae[9]+1)/Ae[5],G=(Ae[9]-1)/Ae[5],C=(Ae[8]-1)/Ae[0],ie=(Ue[8]+1)/Ue[0],Q=Re*C,ue=Re*ie,se=ae/(-C+ie),Ie=se*-C;if(le.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ie),J.translateZ(se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ae[10]===-1)J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let me=Re+se,R=ze+se,S=Q-Ie,z=ue+(ae-Ie),K=q*ze/R*me,ne=G*ze/R*me;J.projectionMatrix.makePerspective(S,z,K,ne,me,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ee(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let le=J.near,Se=J.far;y.texture!==null&&(y.depthNear>0&&(le=y.depthNear),y.depthFar>0&&(Se=y.depthFar)),b.near=P.near=A.near=le,b.far=P.far=A.far=Se,(I!==b.near||F!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,F=b.far),A.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,b.layers.mask=A.layers.mask|P.layers.mask;let ae=J.parent,Ae=b.cameras;ee(b,ae);for(let Ue=0;Ue<Ae.length;Ue++)ee(Ae[Ue],ae);Ae.length===2?k(b,A,P):b.projectionMatrix.copy(A.projectionMatrix),re(J,b,ae)};function re(J,le,Se){Se===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ir*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let fe=null;function Pe(J,le){if(u=le.getViewerPose(l||o),g=le,u!==null){let Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ae=!1;Se.length!==b.cameras.length&&(b.cameras.length=0,ae=!0);for(let Ue=0;Ue<Se.length;Ue++){let Re=Se[Ue],ze=null;if(f!==null)ze=f.getViewport(Re);else{let G=h.getViewSubImage(d,Re);ze=G.viewport,Ue===0&&(e.setRenderTargetTextures(x,G.colorTexture,d.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(x))}let q=M[Ue];q===void 0&&(q=new Mt,q.layers.enable(Ue),q.viewport=new it,M[Ue]=q),q.matrix.fromArray(Re.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Re.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(ze.x,ze.y,ze.width,ze.height),Ue===0&&(b.matrix.copy(q.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ae===!0&&b.cameras.push(q)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let Ue=h.getDepthInformation(Se[0]);Ue&&Ue.isValid&&Ue.texture&&y.init(e,Ue,r.renderState)}}for(let Se=0;Se<v.length;Se++){let ae=_[Se],Ae=v[Se];ae!==null&&Ae!==void 0&&Ae.update(ae,le,l||o)}fe&&fe(J,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let Xe=new au;Xe.setAnimationLoop(Pe),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}},Di=new dn,Ng=new dt;function Bg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ll(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Di)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Og(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=r[x.id];_===void 0&&(g(x),_=u(x),r[x.id]=_,x.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(x,T);let E=e.render.frame;s[x.id]!==E&&(d(x),s[x.id]=E)}function u(x){let v=h();x.__bindingPointIndex=v;let _=i.createBuffer(),T=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=r[x.id],_=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){let P=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,b=P.length;M<b;M++){let I=P[M];if(f(I,E,M,T)===!0){let F=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],H=0;for(let V=0;V<B.length;V++){let O=B[V],$=y(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+H,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,v,_,T){let E=x.value,A=v+"_"+_;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(x){let v=x.uniforms,_=0,T=16;for(let A=0,P=v.length;A<P;A++){let M=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,I=M.length;b<I;b++){let F=M[b],B=Array.isArray(F.value)?F.value:[F.value];for(let H=0,V=B.length;H<V;H++){let O=B[H],$=y(O),k=_%T,ee=k%$.boundary,re=k+ee;_+=ee,re!==0&&T-re<$.storage&&(_+=T-re),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=$.storage}}}let E=_%T;return E>0&&(_+=T-E),x.__size=_,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var pr=class{constructor(e={}){let{canvas:t=Ch(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=Gn,this.toneMappingExposure=1;let _=this,T=!1,E=0,A=0,P=null,M=-1,b=null,I=new it,F=new it,B=null,H=new _e(0),V=0,O=t.width,$=t.height,k=1,ee=null,re=null,fe=new it(0,0,O,$),Pe=new it(0,0,O,$),Xe=!1,J=new rr,le=!1,Se=!1,ae=new dt,Ae=new dt,Ue=new L,Re=new it,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function G(){return P===null?k:1}let C=n;function ie(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),C===null){let U="webgl2";if(C=ie(U,w),C===null)throw ie(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,ue,se,Ie,me,R,S,z,K,ne,j,Ce,pe,be,Ye,ce,Te,Fe,Ne,Ee,$e,Ge,ct,D;function ge(){Q=new tm(C),Q.init(),Ge=new Lg(C,Q),ue=new $0(C,Q,e,Ge),se=new Pg(C,Q),ue.reverseDepthBuffer&&d&&se.buffers.depth.setReversed(!0),Ie=new rm(C),me=new vg,R=new Ig(C,Q,se,me,ue,Ge,Ie),S=new K0(_),z=new em(_),K=new uf(C),ct=new Y0(C,K),ne=new nm(C,K,Ie,ct),j=new am(C,ne,K,Ie),Ne=new sm(C,ue,R),ce=new Z0(me),Ce=new gg(_,S,z,Q,ue,ct,ce),pe=new Bg(_,me),be=new yg,Ye=new Eg(Q),Fe=new q0(_,S,z,se,j,f,c),Te=new Ag(_,j,ue),D=new Og(C,Ie,ue,se),Ee=new J0(C,Q,Ie),$e=new im(C,Q,Ie),Ie.programs=Ce.programs,_.capabilities=ue,_.extensions=Q,_.properties=me,_.renderLists=be,_.shadowMap=Te,_.state=se,_.info=Ie}ge();let Y=new Zl(_,C);this.xr=Y,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(O,$,!1))},this.getSize=function(w){return w.set(O,$)},this.setSize=function(w,U,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,$=U,t.width=Math.floor(w*k),t.height=Math.floor(U*k),W===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(O*k,$*k).floor()},this.setDrawingBufferSize=function(w,U,W){O=w,$=U,k=W,t.width=Math.floor(w*W),t.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(fe)},this.setViewport=function(w,U,W,X){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,U,W,X),se.viewport(I.copy(fe).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,U,W,X){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,U,W,X),se.scissor(F.copy(Pe).multiplyScalar(k).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(w){se.setScissorTest(Xe=w)},this.setOpaqueSort=function(w){ee=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(w=!0,U=!0,W=!0){let X=0;if(w){let N=!1;if(P!==null){let oe=P.texture.format;N=oe===La||oe===Ia||oe===Pa}if(N){let oe=P.texture.type,ve=oe===wn||oe===ii||oe===cr||oe===Ai||oe===Aa||oe===Ra,Me=Fe.getClearColor(),we=Fe.getClearAlpha(),Be=Me.r,Oe=Me.g,Le=Me.b;ve?(g[0]=Be,g[1]=Oe,g[2]=Le,g[3]=we,C.clearBufferuiv(C.COLOR,0,g)):(y[0]=Be,y[1]=Oe,y[2]=Le,y[3]=we,C.clearBufferiv(C.COLOR,0,y))}else X|=C.COLOR_BUFFER_BIT}U&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe.dispose(),be.dispose(),Ye.dispose(),me.dispose(),S.dispose(),z.dispose(),j.dispose(),ct.dispose(),D.dispose(),Ce.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ac),Y.removeEventListener("sessionend",oc),ai.stop()};function te(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ie.autoReset,U=Te.enabled,W=Te.autoUpdate,X=Te.needsUpdate,N=Te.type;ge(),Ie.autoReset=w,Te.enabled=U,Te.autoUpdate=W,Te.needsUpdate=X,Te.type=N}function xe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){let U=w.target;U.removeEventListener("dispose",He),mt(U)}function mt(w){At(w),me.remove(w)}function At(w){let U=me.get(w).programs;U!==void 0&&(U.forEach(function(W){Ce.releaseProgram(W)}),w.isShaderMaterial&&Ce.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,X,N,oe){U===null&&(U=ze);let ve=N.isMesh&&N.matrixWorld.determinant()<0,Me=ku(w,U,W,X,N);se.setMaterial(X,ve);let we=W.index,Be=1;if(X.wireframe===!0){if(we=ne.getWireframeAttribute(W),we===void 0)return;Be=2}let Oe=W.drawRange,Le=W.attributes.position,Ze=Oe.start*Be,et=(Oe.start+Oe.count)*Be;oe!==null&&(Ze=Math.max(Ze,oe.start*Be),et=Math.min(et,(oe.start+oe.count)*Be)),we!==null?(Ze=Math.max(Ze,0),et=Math.min(et,we.count)):Le!=null&&(Ze=Math.max(Ze,0),et=Math.min(et,Le.count));let yt=et-Ze;if(yt<0||yt===1/0)return;ct.setup(N,X,Me,W,we);let gt,je=Ee;if(we!==null&&(gt=K.get(we),je=$e,je.setIndex(gt)),N.isMesh)X.wireframe===!0?(se.setLineWidth(X.wireframeLinewidth*G()),je.setMode(C.LINES)):je.setMode(C.TRIANGLES);else if(N.isLine){let De=X.linewidth;De===void 0&&(De=1),se.setLineWidth(De*G()),N.isLineSegments?je.setMode(C.LINES):N.isLineLoop?je.setMode(C.LINE_LOOP):je.setMode(C.LINE_STRIP)}else N.isPoints?je.setMode(C.POINTS):N.isSprite&&je.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)je.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))je.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let De=N._multiDrawStarts,wt=N._multiDrawCounts,tt=N._multiDrawCount,on=we?K.get(we).bytesPerElement:1,zi=me.get(X).currentProgram.getUniforms();for(let Gt=0;Gt<tt;Gt++)zi.setValue(C,"_gl_DrawID",Gt),je.render(De[Gt]/on,wt[Gt])}else if(N.isInstancedMesh)je.renderInstances(Ze,yt,N.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,De);je.renderInstances(Ze,yt,wt)}else je.render(Ze,yt)};function nt(w,U,W){w.transparent===!0&&w.side===zt&&w.forceSinglePass===!1?(w.side=Nt,w.needsUpdate=!0,vs(w,U,W),w.side=Bn,w.needsUpdate=!0,vs(w,U,W),w.side=zt):vs(w,U,W)}this.compile=function(w,U,W=null){W===null&&(W=w),p=Ye.get(W),p.init(U),v.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==W&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let X=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let oe=N.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Me=oe[ve];nt(Me,W,N),X.add(Me)}else nt(oe,W,N),X.add(oe)}),v.pop(),p=null,X},this.compileAsync=function(w,U,W=null){let X=this.compile(w,U,W);return new Promise(N=>{function oe(){if(X.forEach(function(ve){me.get(ve).currentProgram.isReady()&&X.delete(ve)}),X.size===0){N(w);return}setTimeout(oe,10)}Q.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let an=null;function Rn(w){an&&an(w)}function ac(){ai.stop()}function oc(){ai.start()}let ai=new au;ai.setAnimationLoop(Rn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(w){an=w,Y.setAnimationLoop(w),w===null?ai.stop():ai.start()},Y.addEventListener("sessionstart",ac),Y.addEventListener("sessionend",oc),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,P),p=Ye.get(w,v.length),p.init(U),v.push(p),Ae.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(Ae),Se=this.localClippingEnabled,le=ce.init(this.clippingPlanes,Se),m=be.get(w,x.length),m.init(),x.push(m),Y.enabled===!0&&Y.isPresenting===!0){let oe=_.xr.getDepthSensingMesh();oe!==null&&wo(oe,U,-1/0,_.sortObjects)}wo(w,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ee,re),q=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,q&&Fe.addToRenderList(m,w),this.info.render.frame++,le===!0&&ce.beginShadows();let W=p.state.shadowsArray;Te.render(W,w,U),le===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let oe=U.cameras;if(N.length>0)for(let ve=0,Me=oe.length;ve<Me;ve++){let we=oe[ve];cc(X,N,w,we)}q&&Fe.render(w);for(let ve=0,Me=oe.length;ve<Me;ve++){let we=oe[ve];lc(m,w,we,we.viewport)}}else N.length>0&&cc(X,N,w,U),q&&Fe.render(w),lc(m,w,U);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,U),ct.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],le===!0&&ce.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function wo(w,U,W,X){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){X&&Re.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ae);let ve=j.update(w),Me=w.material;Me.visible&&m.push(w,ve,Me,W,Re.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let ve=j.update(w),Me=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Re.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Re.copy(ve.boundingSphere.center)),Re.applyMatrix4(w.matrixWorld).applyMatrix4(Ae)),Array.isArray(Me)){let we=ve.groups;for(let Be=0,Oe=we.length;Be<Oe;Be++){let Le=we[Be],Ze=Me[Le.materialIndex];Ze&&Ze.visible&&m.push(w,ve,Ze,W,Re.z,Le)}}else Me.visible&&m.push(w,ve,Me,W,Re.z,null)}}let oe=w.children;for(let ve=0,Me=oe.length;ve<Me;ve++)wo(oe[ve],U,W,X)}function lc(w,U,W,X){let N=w.opaque,oe=w.transmissive,ve=w.transparent;p.setupLightsView(W),le===!0&&ce.setGlobalState(_.clippingPlanes,W),X&&se.viewport(I.copy(X)),N.length>0&&gs(N,U,W),oe.length>0&&gs(oe,U,W),ve.length>0&&gs(ve,U,W),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function cc(w,U,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new yn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?hr:wn,minFilter:ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let oe=p.state.transmissionRenderTarget[X.id],ve=X.viewport||I;oe.setSize(ve.z,ve.w);let Me=_.getRenderTarget();_.setRenderTarget(oe),_.getClearColor(H),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),q&&Fe.render(W);let we=_.toneMapping;_.toneMapping=Gn;let Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),le===!0&&ce.setGlobalState(_.clippingPlanes,X),gs(w,W,X),R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Le=0,Ze=U.length;Le<Ze;Le++){let et=U[Le],yt=et.object,gt=et.geometry,je=et.material,De=et.group;if(je.side===zt&&yt.layers.test(X.layers)){let wt=je.side;je.side=Nt,je.needsUpdate=!0,hc(yt,W,X,gt,je,De),je.side=wt,je.needsUpdate=!0,Oe=!0}}Oe===!0&&(R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe))}_.setRenderTarget(Me),_.setClearColor(H,V),Be!==void 0&&(X.viewport=Be),_.toneMapping=we}function gs(w,U,W){let X=U.isScene===!0?U.overrideMaterial:null;for(let N=0,oe=w.length;N<oe;N++){let ve=w[N],Me=ve.object,we=ve.geometry,Be=X===null?ve.material:X,Oe=ve.group;Me.layers.test(W.layers)&&hc(Me,U,W,we,Be,Oe)}}function hc(w,U,W,X,N,oe){w.onBeforeRender(_,U,W,X,N,oe),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(_,U,W,X,w,oe),N.transparent===!0&&N.side===zt&&N.forceSinglePass===!1?(N.side=Nt,N.needsUpdate=!0,_.renderBufferDirect(W,U,X,N,w,oe),N.side=Bn,N.needsUpdate=!0,_.renderBufferDirect(W,U,X,N,w,oe),N.side=zt):_.renderBufferDirect(W,U,X,N,w,oe),w.onAfterRender(_,U,W,X,N,oe)}function vs(w,U,W){U.isScene!==!0&&(U=ze);let X=me.get(w),N=p.state.lights,oe=p.state.shadowsArray,ve=N.state.version,Me=Ce.getParameters(w,N.state,oe,U,W),we=Ce.getProgramCacheKey(Me),Be=X.programs;X.environment=w.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",He),Be=new Map,X.programs=Be);let Oe=Be.get(we);if(Oe!==void 0){if(X.currentProgram===Oe&&X.lightsStateVersion===ve)return dc(w,Me),Oe}else Me.uniforms=Ce.getUniforms(w),w.onBeforeCompile(Me,_),Oe=Ce.acquireProgram(Me,we),Be.set(we,Oe),X.uniforms=Me.uniforms;let Le=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Le.clippingPlanes=ce.uniform),dc(w,Me),X.needsLights=zu(w),X.lightsStateVersion=ve,X.needsLights&&(Le.ambientLightColor.value=N.state.ambient,Le.lightProbe.value=N.state.probe,Le.directionalLights.value=N.state.directional,Le.directionalLightShadows.value=N.state.directionalShadow,Le.spotLights.value=N.state.spot,Le.spotLightShadows.value=N.state.spotShadow,Le.rectAreaLights.value=N.state.rectArea,Le.ltc_1.value=N.state.rectAreaLTC1,Le.ltc_2.value=N.state.rectAreaLTC2,Le.pointLights.value=N.state.point,Le.pointLightShadows.value=N.state.pointShadow,Le.hemisphereLights.value=N.state.hemi,Le.directionalShadowMap.value=N.state.directionalShadowMap,Le.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Le.spotShadowMap.value=N.state.spotShadowMap,Le.spotLightMatrix.value=N.state.spotLightMatrix,Le.spotLightMap.value=N.state.spotLightMap,Le.pointShadowMap.value=N.state.pointShadowMap,Le.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Oe,X.uniformsList=null,Oe}function uc(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=fr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function dc(w,U){let W=me.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function ku(w,U,W,X,N){U.isScene!==!0&&(U=ze),R.resetTextureUnits();let oe=U.fog,ve=X.isMeshStandardMaterial?U.environment:null,Me=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vi,we=(X.isMeshStandardMaterial?z:S).get(X.envMap||ve),Be=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!W.morphAttributes.position,Ze=!!W.morphAttributes.normal,et=!!W.morphAttributes.color,yt=Gn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(yt=_.toneMapping);let gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,je=gt!==void 0?gt.length:0,De=me.get(X),wt=p.state.lights;if(le===!0&&(Se===!0||w!==b)){let Dt=w===b&&X.id===M;ce.setState(X,w,Dt)}let tt=!1;X.version===De.__version?(De.needsLights&&De.lightsStateVersion!==wt.state.version||De.outputColorSpace!==Me||N.isBatchedMesh&&De.batching===!1||!N.isBatchedMesh&&De.batching===!0||N.isBatchedMesh&&De.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&De.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&De.instancing===!1||!N.isInstancedMesh&&De.instancing===!0||N.isSkinnedMesh&&De.skinning===!1||!N.isSkinnedMesh&&De.skinning===!0||N.isInstancedMesh&&De.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&De.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&De.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&De.instancingMorph===!1&&N.morphTexture!==null||De.envMap!==we||X.fog===!0&&De.fog!==oe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ce.numPlanes||De.numIntersection!==ce.numIntersection)||De.vertexAlphas!==Be||De.vertexTangents!==Oe||De.morphTargets!==Le||De.morphNormals!==Ze||De.morphColors!==et||De.toneMapping!==yt||De.morphTargetsCount!==je)&&(tt=!0):(tt=!0,De.__version=X.version);let on=De.currentProgram;tt===!0&&(on=vs(X,U,N));let zi=!1,Gt=!1,xr=!1,ft=on.getUniforms(),Zt=De.uniforms;if(se.useProgram(on.program)&&(zi=!0,Gt=!0,xr=!0),X.id!==M&&(M=X.id,Gt=!0),zi||b!==w){se.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),Rh(ae),Ph(ae),ft.setValue(C,"projectionMatrix",ae)):ft.setValue(C,"projectionMatrix",w.projectionMatrix),ft.setValue(C,"viewMatrix",w.matrixWorldInverse);let Ot=ft.map.cameraPosition;Ot!==void 0&&Ot.setValue(C,Ue.setFromMatrixPosition(w.matrixWorld)),ue.logarithmicDepthBuffer&&ft.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ft.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Gt=!0,xr=!0)}if(N.isSkinnedMesh){ft.setOptional(C,N,"bindMatrix"),ft.setOptional(C,N,"bindMatrixInverse");let Dt=N.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ft.setValue(C,"boneTexture",Dt.boneTexture,R))}N.isBatchedMesh&&(ft.setOptional(C,N,"batchingTexture"),ft.setValue(C,"batchingTexture",N._matricesTexture,R),ft.setOptional(C,N,"batchingIdTexture"),ft.setValue(C,"batchingIdTexture",N._indirectTexture,R),ft.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ft.setValue(C,"batchingColorTexture",N._colorsTexture,R));let Kt=W.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&Ne.update(N,W,on),(Gt||De.receiveShadow!==N.receiveShadow)&&(De.receiveShadow=N.receiveShadow,ft.setValue(C,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Zt.envMap.value=we,Zt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(Zt.envMapIntensity.value=U.environmentIntensity),Gt&&(ft.setValue(C,"toneMappingExposure",_.toneMappingExposure),De.needsLights&&Hu(Zt,xr),oe&&X.fog===!0&&pe.refreshFogUniforms(Zt,oe),pe.refreshMaterialUniforms(Zt,X,k,$,p.state.transmissionRenderTarget[w.id]),fr.upload(C,uc(De),Zt,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(fr.upload(C,uc(De),Zt,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ft.setValue(C,"center",N.center),ft.setValue(C,"modelViewMatrix",N.modelViewMatrix),ft.setValue(C,"normalMatrix",N.normalMatrix),ft.setValue(C,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Dt=X.uniformsGroups;for(let Ot=0,Co=Dt.length;Ot<Co;Ot++){let oi=Dt[Ot];D.update(oi,on),D.bind(oi,on)}}return on}function Hu(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function zu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,U,W){me.get(w.texture).__webglTexture=U,me.get(w.depthTexture).__webglTexture=W;let X=me.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let W=me.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){P=w,E=U,A=W;let X=!0,N=null,oe=!1,ve=!1;if(w){let we=me.get(w);if(we.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(we.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(we.__hasExternalTextures)R.rebindTextures(w,me.get(w.texture).__webglTexture,me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Le=w.depthTexture;if(we.__boundDepthTexture!==Le){if(Le!==null&&me.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ve=!0);let Oe=me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?N=Oe[U][W]:N=Oe[U],oe=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?N=me.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?N=Oe[W]:N=Oe,I.copy(w.viewport),F.copy(w.scissor),B=w.scissorTest}else I.copy(fe).multiplyScalar(k).floor(),F.copy(Pe).multiplyScalar(k).floor(),B=Xe;if(se.bindFramebuffer(C.FRAMEBUFFER,N)&&X&&se.drawBuffers(w,N),se.viewport(I),se.scissor(F),se.setScissorTest(B),oe){let we=me.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,W)}else if(ve){let we=me.get(w.texture),Be=U||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.__webglTexture,W||0,Be)}M=-1},this.readRenderTargetPixels=function(w,U,W,X,N,oe,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me){se.bindFramebuffer(C.FRAMEBUFFER,Me);try{let we=w.texture,Be=we.format,Oe=we.type;if(!ue.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-X&&W>=0&&W<=w.height-N&&C.readPixels(U,W,X,N,Ge.convert(Be),Ge.convert(Oe),oe)}finally{let we=P!==null?me.get(P).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,X,N,oe,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me){let we=w.texture,Be=we.format,Oe=we.type;if(!ue.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-X&&W>=0&&W<=w.height-N){se.bindFramebuffer(C.FRAMEBUFFER,Me);let Le=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(U,W,X,N,Ge.convert(Be),Ge.convert(Oe),0);let Ze=P!==null?me.get(P).__webglFramebuffer:null;se.bindFramebuffer(C.FRAMEBUFFER,Ze);let et=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ah(C,et,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(Le),C.deleteSync(et),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,W=0){w.isTexture!==!0&&(Pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),N=Math.floor(w.image.width*X),oe=Math.floor(w.image.height*X),ve=U!==null?U.x:0,Me=U!==null?U.y:0;R.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,ve,Me,N,oe),se.unbindTexture()};let Gu=C.createFramebuffer(),Vu=C.createFramebuffer();this.copyTextureToTexture=function(w,U,W=null,X=null,N=0,oe=null){w.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],U=arguments[2],oe=arguments[3]||0,W=null),oe===null&&(N!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=N,N=0):oe=0);let ve,Me,we,Be,Oe,Le,Ze,et,yt,gt=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(W!==null)ve=W.max.x-W.min.x,Me=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,Oe=W.min.y,Le=W.isBox3?W.min.z:0;else{let Kt=Math.pow(2,-N);ve=Math.floor(gt.width*Kt),Me=Math.floor(gt.height*Kt),w.isDataArrayTexture?we=gt.depth:w.isData3DTexture?we=Math.floor(gt.depth*Kt):we=1,Be=0,Oe=0,Le=0}X!==null?(Ze=X.x,et=X.y,yt=X.z):(Ze=0,et=0,yt=0);let je=Ge.convert(U.format),De=Ge.convert(U.type),wt;U.isData3DTexture?(R.setTexture3D(U,0),wt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),wt=C.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),wt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let tt=C.getParameter(C.UNPACK_ROW_LENGTH),on=C.getParameter(C.UNPACK_IMAGE_HEIGHT),zi=C.getParameter(C.UNPACK_SKIP_PIXELS),Gt=C.getParameter(C.UNPACK_SKIP_ROWS),xr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,gt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(C.UNPACK_SKIP_ROWS,Oe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Le);let ft=w.isDataArrayTexture||w.isData3DTexture,Zt=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Kt=me.get(w),Dt=me.get(U),Ot=me.get(Kt.__renderTarget),Co=me.get(Dt.__renderTarget);se.bindFramebuffer(C.READ_FRAMEBUFFER,Ot.__webglFramebuffer),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,Co.__webglFramebuffer);for(let oi=0;oi<we;oi++)ft&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,me.get(w).__webglTexture,N,Le+oi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,me.get(U).__webglTexture,oe,yt+oi)),C.blitFramebuffer(Be,Oe,ve,Me,Ze,et,ve,Me,C.DEPTH_BUFFER_BIT,C.NEAREST);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||w.isRenderTargetTexture||me.has(w)){let Kt=me.get(w),Dt=me.get(U);se.bindFramebuffer(C.READ_FRAMEBUFFER,Gu),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,Vu);for(let Ot=0;Ot<we;Ot++)ft?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,N,Le+Ot):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,N),Zt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.__webglTexture,oe,yt+Ot):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Dt.__webglTexture,oe),N!==0?C.blitFramebuffer(Be,Oe,ve,Me,Ze,et,ve,Me,C.COLOR_BUFFER_BIT,C.NEAREST):Zt?C.copyTexSubImage3D(wt,oe,Ze,et,yt+Ot,Be,Oe,ve,Me):C.copyTexSubImage2D(wt,oe,Ze,et,Be,Oe,ve,Me);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Zt?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(wt,oe,Ze,et,yt,ve,Me,we,je,De,gt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(wt,oe,Ze,et,yt,ve,Me,we,je,gt.data):C.texSubImage3D(wt,oe,Ze,et,yt,ve,Me,we,je,De,gt):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,Ze,et,ve,Me,je,De,gt.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,Ze,et,gt.width,gt.height,je,gt.data):C.texSubImage2D(C.TEXTURE_2D,oe,Ze,et,ve,Me,je,De,gt);C.pixelStorei(C.UNPACK_ROW_LENGTH,tt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,on),C.pixelStorei(C.UNPACK_SKIP_PIXELS,zi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Gt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,xr),oe===0&&U.generateMipmaps&&C.generateMipmap(wt),se.unbindTexture()},this.copyTextureToTexture3D=function(w,U,W=null,X=null,N=0){return w.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),Pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,W,X,N)},this.initRenderTarget=function(w){me.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),se.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,se.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var kg={matches:"Match Entries","dedicated-servers":"Dedicated Servers","standard-mints":"Copper, Silver & Jade Coin","all-mints":"Rose, Platinum & Gold Mints","amber-jade":"Amber, Jade & Hex Jade","all-gems":"Sapphire, Ruby & Opal","skins-common":"Common & Rare Wraps","skins-epic":"Epic Wraps & Rims","skins-legendary":"Legendary & Prism Wraps","cars-street":"Basic Street Cars","cars-sport":"Sport Coupes","cars-raid":"Raid & Off-Road Builds","cars-super":"Supercars","cars-hyper":"Hypercars","founder-vault":"Founder Editions"},uu=Object.keys(kg),Hg=[{id:"stealth-core",name:"Core Stealth",subtitle:"Free Standard \xB7 Basic Access",tierLabel:"TIER 0 \xB7 FREE",tierRank:0,orientation:"landscape",monthlyPxc:0,defaultDailyLimitPxc:120,maxDailyLimitPxc:250,swapFeePct:.02,bonusDailyMatches:0,matchPriceMultiplier:1,matchRewardMultiplier:1,serverTier:"P2P Relay",dedicatedServers:!1,matchQualityLabel:"Basic \xB7 30 Hz Open",carAccessLabel:"Basic Street",cashbackPct:0,monthlyStipend:{},rights:["matches","standard-mints","amber-jade","skins-common","cars-street"],restrictionNote:"Free tier: basic Street cars and standard P2P Relay matches only. Upgrade for Sport/Supercars & dedicated servers.",perks:["Clean bead-blasted matte satin obsidian finish with brushed silver edge","1.0\xD7 base match entry rate on P2P Relay (30 Hz) queues","Includes basic Street car access & 3 free daily login matches","Up to 250 PXC/day cap \xB7 2% fixed swap fee"],last4:"5510",holderDefault:"PILOT \xB7 01",expiry:"12/29",finishes:[{id:"stealth-matte",label:"Satin Obsidian",swatch:"#20232a",aura:"rgba(130, 145, 175, 0.2)",auraSecondary:"rgba(35, 38, 48, 0.2)"}],defaultFinish:"stealth-matte",stageProp:"none"},{id:"ember-pocket",name:"Ember Pocket",subtitle:"Free Match-Budget Sleeve Card",tierLabel:"TIER 0 \xB7 MATCH ONLY",tierRank:0,orientation:"landscape",monthlyPxc:0,defaultDailyLimitPxc:60,maxDailyLimitPxc:150,swapFeePct:.015,bonusDailyMatches:0,matchPriceMultiplier:1,matchRewardMultiplier:1,serverTier:"P2P Relay",dedicatedServers:!1,matchQualityLabel:"Basic \xB7 30 Hz Open",carAccessLabel:"Matches Only",cashbackPct:0,monthlyStipend:{},rights:["matches","amber-jade"],restrictionNote:"Prepaid free budget card locked to basic P2P matches & Amber/Jade. Cannot purchase cars or higher mints.",perks:["Smoked ember sleeve dock for disciplined session budgets","1.0\xD7 base match entry rate on P2P Relay queues","1-tap instant freeze & per-day allowance slider","1.5% fixed swap fee on conversions"],last4:"4784",holderDefault:"CIRCUIT PASS",expiry:"08/29",finishes:[{id:"ember-glass",label:"Ember Carbon",swatch:"#f97316",aura:"rgba(255, 118, 32, 0.3)",auraSecondary:"rgba(255, 188, 66, 0.2)"}],defaultFinish:"ember-glass",stageProp:"sleeve-glow"},{id:"carbon-sport",name:"Carbon Fiber",subtitle:"Woven 2\xD72 Twill \xB7 Sport Tier",tierLabel:"TIER 1 \xB7 CARBON",tierRank:1,orientation:"landscape",monthlyPxc:10,defaultDailyLimitPxc:280,maxDailyLimitPxc:500,swapFeePct:.01,bonusDailyMatches:1,matchPriceMultiplier:1.25,matchRewardMultiplier:1.35,serverTier:"Priority Relay",dedicatedServers:!1,matchQualityLabel:"Enhanced \xB7 45 Hz Balanced",carAccessLabel:"Street + Sport",cashbackPct:.005,monthlyStipend:{PXC:8,CPM:3},rights:["matches","standard-mints","amber-jade","skins-common","skins-epic","cars-street","cars-sport"],restrictionNote:"Unlocks Sport coupes, Epic wraps & Pro Stakes queues. Dedicated servers & Raid/Supercars start at Imperial Jade.",perks:["Woven 2\xD72 twill carbon fiber or forged carbon clearcoat finish","Unlocks Sport coupes & Priority Relay (45 Hz) balanced matchmaking","1.25\xD7 price per match for enhanced queues (1.35\xD7 payout stakes)","Monthly drop: 8 PXC + 3 Copper Mint \xB7 1% swap fee"],last4:"3108",holderDefault:"CARBON MEMBER",expiry:"03/30",finishes:[{id:"carbon-weave",label:"2\xD72 Twill",swatch:"#2b303a",aura:"rgba(148, 163, 184, 0.26)",auraSecondary:"rgba(51, 65, 85, 0.2)"},{id:"carbon-forge",label:"Forged Carbon",swatch:"#1b1e24",aura:"rgba(160, 174, 192, 0.22)",auraSecondary:"rgba(30, 34, 42, 0.2)"}],defaultFinish:"carbon-weave",stageProp:"none"},{id:"jade-premier",name:"Imperial Jade",subtitle:"Translucent Carved Jade \xB7 Dedicated",tierLabel:"TIER 2 \xB7 JADE",tierRank:2,orientation:"landscape",monthlyPxc:18,defaultDailyLimitPxc:450,maxDailyLimitPxc:850,swapFeePct:.005,bonusDailyMatches:1,matchPriceMultiplier:1.5,matchRewardMultiplier:1.7,serverTier:"Dedicated 60 Hz",dedicatedServers:!0,matchQualityLabel:"Pro \xB7 60 Hz Strict ELO",carAccessLabel:"Up to Raid",cashbackPct:.01,monthlyStipend:{PXC:10,JDC:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","skins-common","skins-epic","cars-street","cars-sport","cars-raid"],restrictionNote:"First Dedicated Server tier. Unlocks Raid builds & all Mints. Supercars & Sapphire/Ruby/Opal require Radial Metal.",perks:["Translucent polished imperial jade slab with veining & subsurface glow (or Aurora)","Dedicated 60 Hz regional servers with strict ELO matchmaking","1.5\xD7 price per match covering dedicated hosting (1.7\xD7 payout stakes)","Monthly drop: 10 PXC + 1 Jade Coin \xB7 0.5% swap fee"],last4:"8656",holderDefault:"JADE PREMIER",expiry:"05/30",finishes:[{id:"jade-stone",label:"Translucent Jade",swatch:"#14b872",aura:"rgba(20, 184, 114, 0.34)",auraSecondary:"rgba(16, 128, 86, 0.22)"},{id:"jade-aurora",label:"Jade Aurora",swatch:"#10e88a",aura:"rgba(16, 232, 138, 0.34)",auraSecondary:"rgba(20, 184, 166, 0.22)"}],defaultFinish:"jade-stone",stageProp:"none"},{id:"spun-metal",name:"Radial Metal",subtitle:"3 Spun-Metal Finishes \xB7 Supercars",tierLabel:"TIER 3 \xB7 METAL",tierRank:3,orientation:"landscape",monthlyPxc:28,defaultDailyLimitPxc:900,maxDailyLimitPxc:1600,swapFeePct:0,bonusDailyMatches:2,matchPriceMultiplier:2,matchRewardMultiplier:2.3,serverTier:"Dedicated 90 Hz",dedicatedServers:!0,matchQualityLabel:"Elite \xB7 90 Hz Strict ELO",carAccessLabel:"Up to Supercars",cashbackPct:.02,monthlyStipend:{PXC:12,JDX:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","cars-street","cars-sport","cars-raid","cars-super"],restrictionNote:"Unlocks Supercars, Dedicated 90 Hz servers & all Gemstones. Hypercars require Tungsten Core or higher.",perks:["Conical radial-brushed steel \u2014 switch Titanium, Solar Gold or Rose live","Dedicated 90 Hz low-latency servers & Elite skill matchmaking","2.0\xD7 price per match for high-tick Elite lobbies (2.3\xD7 payout stakes)","0% swap fees across all 13 currencies \xB7 Monthly: 12 PXC + 1 Hex Jade Coin"],last4:"9042",holderDefault:"METAL ELITE",expiry:"11/30",finishes:[{id:"metal-silver",label:"Titanium",swatch:"#c4c9d0",aura:"rgba(205, 214, 226, 0.28)",auraSecondary:"rgba(120, 132, 150, 0.2)"},{id:"metal-gold",label:"Solar Gold",swatch:"#d8be6b",aura:"rgba(226, 194, 96, 0.3)",auraSecondary:"rgba(145, 114, 42, 0.2)"},{id:"metal-rose",label:"Rose Alloy",swatch:"#d19b86",aura:"rgba(218, 150, 128, 0.3)",auraSecondary:"rgba(140, 82, 72, 0.2)"}],defaultFinish:"metal-gold",stageProp:"none"},{id:"tungsten-pro",name:"Tungsten Core",subtitle:"Heavy Machined W-74 \xB7 120 Hz",tierLabel:"TIER 4 \xB7 TUNGSTEN",tierRank:4,orientation:"landscape",monthlyPxc:42,defaultDailyLimitPxc:1500,maxDailyLimitPxc:2800,swapFeePct:0,bonusDailyMatches:3,matchPriceMultiplier:2.5,matchRewardMultiplier:2.9,serverTier:"Dedicated 120 Hz",dedicatedServers:!0,matchQualityLabel:"Master \xB7 120 Hz Zero-Jitter",carAccessLabel:"Up to Hypercars",cashbackPct:.03,monthlyStipend:{PXC:18,PTM:1,JDC:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","cars-street","cars-sport","cars-raid","cars-super","cars-hyper"],restrictionNote:"Unlocks Hypercars, Dedicated 120 Hz servers & Tungsten GP. Legendary Prism wraps & Founder cars require Aurum/Apex.",perks:["Dense CNC-brushed tungsten-carbide slab with bright laser-chamfered rails","Dedicated 120 Hz zero-jitter tournament servers + Tungsten 120 Hz GP","2.5\xD7 price per match for Master 120 Hz lobbies (2.9\xD7 payout stakes)","Unlocks Hypercars \xB7 0% swap fees \xB7 3% Garage cashback"],last4:"7418",holderDefault:"TUNGSTEN \xB7 W74",expiry:"01/31",finishes:[{id:"tungsten-brushed",label:"Raw Tungsten",swatch:"#59606d",aura:"rgba(130, 142, 162, 0.3)",auraSecondary:"rgba(65, 72, 86, 0.2)"},{id:"tungsten-dlc",label:"DLC Gunmetal",swatch:"#353a44",aura:"rgba(100, 112, 130, 0.28)",auraSecondary:"rgba(42, 46, 56, 0.2)"}],defaultFinish:"tungsten-brushed",stageProp:"none"},{id:"aurum-vertical",name:"Aurum Vertical",subtitle:"Twin Portrait Bullion \xB7 120 Hz Pro",tierLabel:"TIER 5 \xB7 AURUM",tierRank:5,orientation:"portrait",monthlyPxc:58,defaultDailyLimitPxc:2400,maxDailyLimitPxc:4500,swapFeePct:0,bonusDailyMatches:4,matchPriceMultiplier:3,matchRewardMultiplier:3.6,serverTier:"Dedicated 120 Hz Pro",dedicatedServers:!0,matchQualityLabel:"Premier \xB7 120 Hz + Telemetry",carAccessLabel:"Full Hypercars",cashbackPct:.04,monthlyStipend:{PXC:24,PTM:1,JDX:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","skins-legendary","cars-street","cars-sport","cars-raid","cars-super","cars-hyper"],restrictionNote:"Full Hypercar, Legendary wrap & Sovereign GP access. Only Founder 001 exclusives require Obsidian Apex.",perks:["Portrait 24K brushed-gold & carbon twin card pair on stone plinth","Dedicated 120 Hz Pro servers with priority seating & telemetry replay","3.0\xD7 price per match for Premier high-stakes lobbies (3.6\xD7 payout stakes)","Monthly drop: 24 PXC + 1 Platinum Mint + 1 Hex Jade Coin \xB7 4% cashback"],last4:"2400",holderDefault:"AURUM RESERVE",expiry:"03/31",finishes:[{id:"aurum-gold",label:"24K Brushed",swatch:"#d9a42e",aura:"rgba(235, 178, 52, 0.34)",auraSecondary:"rgba(180, 110, 18, 0.2)"},{id:"aurum-carbon",label:"Carbon Ember",swatch:"#202024",aura:"rgba(249, 115, 22, 0.28)",auraSecondary:"rgba(70, 72, 82, 0.2)"}],defaultFinish:"aurum-gold",stageProp:"pedestal"},{id:"obsidian-apex",name:"Obsidian Apex",subtitle:"Founder Monolith \xB7 240 Hz Private",tierLabel:"TIER 6 \xB7 APEX",tierRank:6,orientation:"landscape",monthlyPxc:88,defaultDailyLimitPxc:null,maxDailyLimitPxc:1e4,swapFeePct:0,bonusDailyMatches:6,matchPriceMultiplier:4,matchRewardMultiplier:4.8,serverTier:"Dedicated 240 Hz",dedicatedServers:!0,matchQualityLabel:"Apex \xB7 240 Hz Bare-Metal",carAccessLabel:"All + Founder 001",cashbackPct:.06,monthlyStipend:{GDM:1,SPH:1,JDX:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","skins-legendary","cars-street","cars-sport","cars-raid","cars-super","cars-hyper","founder-vault"],restrictionNote:"Unrestricted access across every car, skin, currency, 240 Hz bare-metal dedicated server & Founder drop.",perks:["Mirror-obsidian finish with milled silver edge & 4-petal star","Private 240 Hz bare-metal dedicated servers with direct low-ping routing","4.0\xD7 price per match for Apex sovereign stakes (4.8\xD7 payout stakes)","Unrestricted Founder Vault \xB7 Unlimited daily spend \xB7 6% cashback"],last4:"0001",holderDefault:"APEX FOUNDER",expiry:"12/32",finishes:[{id:"apex-monolith",label:"Monolith Obsidian",swatch:"#e5e7eb",aura:"rgba(232, 236, 244, 0.24)",auraSecondary:"rgba(92, 98, 114, 0.2)"}],defaultFinish:"apex-monolith",stageProp:"monoliths"}],jl=Object.fromEntries(Hg.map(i=>[i.id,i]));var du=[{id:"PXC",name:"Pixel Coin",shortName:"Pixel",category:"base",pxcRate:1,color:"#d9b563",glow:"#f3d487",grade:"BASE ANCHOR \xB7 BRASS-AU",spec:"8.4 g \xB7 Square-Bore",unitForm:"coin",barBundleSize:null,visualForm:"square-coin",accessTier:"open",tagline:"Universal anchor coin with cast square-bore aperture and raised rim relief."},{id:"CPM",name:"Copper Mint",shortName:"Copper",category:"mint",pxcRate:2,color:"#c97c63",glow:"#e5a089",grade:"CU 999 \xB7 HEX CHIP",spec:"12.0 g \xB7 Milled Hex",unitForm:"token",barBundleSize:25,barLabel:"Copper Ingot",visualForm:"hex-token",accessTier:"standard",tagline:"Chamfered hexagonal copper credit chip used for stakes, wraps & base tuning."},{id:"SVM",name:"Silver Mint",shortName:"Silver",category:"mint",pxcRate:10,color:"#c6cdd6",glow:"#eef3f9",grade:"AG 999.9 \xB7 FINE",spec:"15.5 g \xB7 Hex & Bar",unitForm:"token",barBundleSize:10,barLabel:"Silver Bullion Bar",visualForm:"hex-token",accessTier:"standard",tagline:"Brushed fine-silver hexagonal credit chip; bundles into 100 PXC bullion bars."},{id:"JDC",name:"Jade Coin",shortName:"Jade Coin",category:"mint",pxcRate:16,color:"#18c47a",glow:"#7cf5bf",grade:"IMPERIAL JADE \xB7 CARVED",spec:"14.2 g \xB7 Pierced Bi-Disc",unitForm:"coin",barBundleSize:null,visualForm:"jade-coin",accessTier:"standard",tagline:"Translucent carved imperial jade coin with pierced square bore, mottled veining & celadon glow."},{id:"RSM",name:"Rose Alloy",shortName:"Rose",category:"mint",pxcRate:25,color:"#d6a48e",glow:"#f0c7b4",grade:"AU-CU 750 \xB7 ROSE",spec:"18.0 g \xB7 Champagne Hex",unitForm:"token",barBundleSize:10,barLabel:"Rose Foil Note",visualForm:"hex-token",accessTier:"premier",tagline:"Warm rose-champagne alloy mint prized for bespoke wraps & raid builds."},{id:"JDX",name:"Hex Jade Coin",shortName:"Hex Jade",category:"mint",pxcRate:32,color:"#24d990",glow:"#9dfad4",grade:"JADEITE \xB7 HEX SLAB",spec:"19.5 g \xB7 Relief Hex",unitForm:"token",barBundleSize:null,visualForm:"hex-jade",accessTier:"premier",tagline:"Elongated beveled hexagonal jadeite slab with double recessed border & raised spire-arc relief."},{id:"PTM",name:"Platinum Mint",shortName:"Platinum",category:"mint",pxcRate:50,color:"#dce2e8",glow:"#ffffff",grade:"PT 999.5 \xB7 PROOF",spec:"1.0 g Eq \xB7 Proof Strike",unitForm:"coin",barBundleSize:10,barLabel:"Platinum Assay Bar",visualForm:"proof-coin",accessTier:"metal",tagline:"Radial-brushed proof platinum strike calibrated to Dec 2026 bullion parity."},{id:"GDM",name:"Gold Mint",shortName:"Gold",category:"mint",pxcRate:100,color:"#e5b94c",glow:"#ffe08a",grade:"AU 999.9 \xB7 24 KARAT",spec:"500 PXC / Foil Note",unitForm:"coin",barBundleSize:5,barLabel:"24K Gold Foil Bar",visualForm:"proof-coin",accessTier:"metal",tagline:"Precision 24K proof gold strike; every 5 coins mint into a 500 PXC Gold Foil Bar."},{id:"AMB",name:"Amber",shortName:"Amber",category:"gem",pxcRate:12,color:"#f29224",glow:"#ffc168",grade:"BALTIC HONEY \xB7 GRADE A",spec:"4.2 ct \xB7 Cushion Cut",unitForm:"gem",barBundleSize:null,visualForm:"gem-cushion",accessTier:"open",tagline:"Luminous honey-amber gemstone fueling Ember circuits, wraps & street builds."},{id:"JDE",name:"Jade",shortName:"Jade",category:"gem",pxcRate:24,color:"#22d38a",glow:"#7af4c0",grade:"IMPERIAL JADEITE",spec:"3.6 ct \xB7 Stepped Cabochon",unitForm:"gem",barBundleSize:null,visualForm:"gem-jade",accessTier:"premier",tagline:"Translucent imperial jadeite cabochon with mottled celadon veining & subsurface glow."},{id:"SPH",name:"Sapphire",shortName:"Sapphire",category:"gem",pxcRate:60,color:"#3b82f6",glow:"#8ec0ff",grade:"ROYAL CORUNDUM \xB7 VVS",spec:"2.4 ct \xB7 Emerald Step",unitForm:"gem",barBundleSize:null,visualForm:"gem-emerald-cut",accessTier:"metal",tagline:"Deep royal-blue step-cut sapphire required for supercar allocations."},{id:"RBY",name:"Ruby",shortName:"Ruby",category:"gem",pxcRate:120,color:"#ef3352",glow:"#ff8297",grade:"CRIMSON \xB7 AAA",spec:"1.8 ct \xB7 Brilliant Oval",unitForm:"gem",barBundleSize:null,visualForm:"gem-oval",accessTier:"aurum",tagline:"High-clarity crimson ruby reserved for hypercar forging and elite liveries."},{id:"OPL",name:"Opal Prism",shortName:"Opal",category:"gem",pxcRate:250,color:"#a88bff",glow:"#6ef3e8",grade:"PRISM 8-GEM \xB7 MASTER",spec:"Reeded Halo \xB7 Thin-Film",unitForm:"coin",barBundleSize:null,visualForm:"prism-coin",accessTier:"aurum",tagline:"Iridescent holographic master coin ringed with eight inset emerald studs."}],os=Object.fromEntries(du.map(i=>[i.id,i])),r_=du.map(i=>i.id);function fu(i){let e=new ri(i);e.compileEquirectangularShader();let t=new bn;t.background=new _e(0);let n=(s,o,a,c,l,u=[0,0,0])=>{let h=new pn(s,o),d=new _e(a).multiplyScalar(c),f=new Xt({color:d,side:zt,toneMapped:!1}),g=new Z(h,f);g.position.set(l[0],l[1],l[2]),g.lookAt(u[0],u[1],u[2]),t.add(g)};n(16,3.4,16775406,3.4,[0,9.5,2.5]),n(12,2,14412542,2,[-3,9.2,-5.5]),n(2.4,14,16770232,3.2,[-10.5,1.5,3]),n(2.6,14,15266303,3.4,[10.5,1.5,2]),n(8,6,15987958,1.35,[-6.5,3,10.5]),n(7,5,16766366,1.15,[6.8,-1.5,10]),n(14,4.5,16777215,2.6,[0,4,-11]),n(12,12,2764086,.75,[0,-8.5,2]),n(.9,.9,16777215,6.5,[4.5,6.2,6]),n(.8,.8,16771266,6,[-5,5.8,5.5]),n(.7,.7,12248829,5.8,[2.2,7.5,-4.5]),n(.8,.8,16708551,5.5,[-2.8,2,-8]);let r=e.fromScene(t,.035);return t.traverse(s=>{s instanceof Z&&(s.geometry.dispose(),s.material instanceof fn&&s.material.dispose())}),e.dispose(),r.texture}function pu(){return new xt({uniforms:{uTime:{value:0},uActivity:{value:.55},uTilt:{value:new he(0,0)},uFrozen:{value:0},uAuraBoost:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform float uActivity;
      uniform vec2 uTilt;
      uniform float uFrozen;
      uniform float uAuraBoost;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec2 uv = vUv;
        float t = uTime * 0.42;
        float act = clamp(uActivity, 0.1, 1.0);

        // Deep obsidian-teal base (darker at lower spend, richer emerald-black at higher)
        vec3 baseDark = mix(vec3(0.015, 0.028, 0.028), vec3(0.018, 0.055, 0.052), act);
        vec3 baseMid = mix(vec3(0.03, 0.08, 0.075), vec3(0.04, 0.16, 0.14), act);
        vec3 col = mix(baseDark, baseMid, smoothstep(0.0, 1.0, uv.y * 0.7 + uv.x * 0.3));

        // 3 drifting luminous aurora orbs with gentle parallax from card tilt
        vec2 p1 = vec2(0.56 + sin(t * 0.9) * 0.10 + uTilt.x * 0.08, 0.48 + cos(t * 0.7) * 0.08 + uTilt.y * 0.08);
        vec2 p2 = vec2(0.78 + cos(t * 0.65 + 1.4) * 0.09 - uTilt.x * 0.06, 0.30 + sin(t * 0.8 + 0.6) * 0.07 + uTilt.y * 0.05);
        vec2 p3 = vec2(0.32 + sin(t * 0.55 + 2.6) * 0.11 + uTilt.x * 0.05, 0.24 + cos(t * 0.6 + 1.1) * 0.07 - uTilt.y * 0.06);

        // Aspect-corrected distance (landscape card ~1.586:1)
        vec2 asp = vec2(1.586, 1.0);
        float d1 = length((uv - p1) * asp);
        float d2 = length((uv - p2) * asp);
        float d3 = length((uv - p3) * asp);

        float r1 = mix(0.34, 0.56, act);
        float r2 = mix(0.28, 0.48, act);
        float r3 = mix(0.24, 0.40, act);

        float g1 = exp(-(d1 * d1) / max(1e-4, r1 * r1 * 0.48));
        float g2 = exp(-(d2 * d2) / max(1e-4, r2 * r2 * 0.50));
        float g3 = exp(-(d3 * d3) / max(1e-4, r3 * r3 * 0.55));

        vec3 jadeNeon = vec3(0.08, 0.96, 0.56);
        vec3 mintHot = vec3(0.42, 1.0, 0.74);
        vec3 cyanDeep = vec3(0.04, 0.58, 0.64);
        vec3 tealSoft = vec3(0.06, 0.42, 0.38);

        float power = mix(0.48, 1.12, act) * clamp(uAuraBoost, 0.35, 1.45);
        col += jadeNeon * g1 * 0.72 * power;
        col += mintHot * (g1 * g1) * 0.46 * power * act;
        col += cyanDeep * g2 * 0.58 * power;
        col += tealSoft * g3 * 0.45 * power;

        // Subtle sweeping silk specular highlight linked to pointer tilt (zero-length guarded)
        vec2 tiltDir = vec2(0.75 + uTilt.x * 0.35, 0.65 - uTilt.y * 0.35);
        tiltDir /= max(1e-4, length(tiltDir));
        float sweep = dot(uv - 0.5, tiltDir);
        float ds = sweep - sin(t * 0.5) * 0.12 - uTilt.x * 0.2;
        float sheen = exp(-(ds * ds) * 18.0);
        col += vec3(0.55, 0.98, 0.84) * sheen * 0.14;

        // Whisper-fine metallic anodized grain
        float grain = (hash21(uv * 380.0) - 0.5) * 0.022;
        col += grain;

        // Soft edge vignette & crisp luminous top-edge rim
        float edge = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
        col *= smoothstep(0.0, 0.08, edge) * 0.22 + 0.78;
        float rim = (1.0 - smoothstep(0.0, 0.025, edge)) * 0.26 * power;
        col += mix(jadeNeon, cyanDeep, uv.x) * rim;

        // Subtle icy desaturation when card is frozen
        if (uFrozen > 0.01) {
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          vec3 ice = mix(vec3(lum), vec3(0.58, 0.82, 0.96), 0.52);
          col = mix(col, ice, uFrozen * 0.75);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function rn(i={}){return new xt({uniforms:{uTime:{value:0},uGlow:{value:1},uFrozen:{value:i.frozen?1:0},uTilt:{value:new he(0,0)},uDeepColor:{value:new _e(i.deepColor??339486)},uMidColor:{value:new _e(i.midColor??959587)},uGlowColor:{value:new _e(i.glowColor??5173926)},uVeinColor:{value:new _e(i.veinColor??13040868)},uVeinScale:{value:i.veinScale??2.35},uEdgeBoost:{value:i.edgeBoost??1},uRoughness:{value:i.roughness??.14},uIsEdge:{value:i.isEdge?1:0},uHasDetail:{value:i.detailMap?1:0},uDetailMap:{value:i.detailMap??null}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vUv = uv;
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      uniform float uTime;
      uniform float uGlow;
      uniform float uFrozen;
      uniform vec2 uTilt;
      uniform vec3 uDeepColor;
      uniform vec3 uMidColor;
      uniform vec3 uGlowColor;
      uniform vec3 uVeinColor;
      uniform float uVeinScale;
      uniform float uEdgeBoost;
      uniform float uRoughness;
      uniform float uIsEdge;
      uniform float uHasDetail;
      uniform sampler2D uDetailMap;

      vec3 safeNorm(vec3 v) {
        float l = length(v);
        return l > 0.00001 ? v / l : vec3(0.0, 0.0, 1.0);
      }

      float hash31(vec3 p) {
        p = fract(p * vec3(443.8975, 397.2973, 491.1871));
        p += dot(p, p.yxz + 19.19);
        return fract((p.x + p.y) * p.z);
      }

      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
        float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
        float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
        float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
        float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
        float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
        float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
        float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
        float nx00 = mix(n000, n100, f.x);
        float nx10 = mix(n010, n110, f.x);
        float nx01 = mix(n001, n101, f.x);
        float nx11 = mix(n011, n111, f.x);
        float nxy0 = mix(nx00, nx10, f.y);
        float nxy1 = mix(nx01, nx11, f.y);
        return mix(nxy0, nxy1, f.z);
      }

      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        for (int i = 0; i < 4; i++) {
          v += a * noise3(p);
          p = p * 2.07 + vec3(13.1, 7.7, 5.3);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 N = safeNorm(vWorldNormal);
        vec3 V = safeNorm(cameraPosition - vWorldPos);
        if (dot(N, V) < 0.0) N = -N;
        float ndotv = clamp(dot(N, V), 0.0, 1.0);

        // Optional carved relief detail map (R = height/thinness, G = frosted roughness, B = recessed mask)
        float reliefH = 0.5;
        float frostR = uRoughness;
        float recess = 0.0;
        if (uHasDetail > 0.5) {
          vec3 dm = texture2D(uDetailMap, vUv).rgb;
          reliefH = dm.r;
          frostR = mix(uRoughness, 0.44, dm.g);
          recess = dm.b;
          // Tangent-aligned subtle relief normal perturbation from detail height
          float e = 0.0028;
          float hx = texture2D(uDetailMap, vUv + vec2(e, 0.0)).r - reliefH;
          float hy = texture2D(uDetailMap, vUv + vec2(0.0, e)).r - reliefH;
          vec3 refUp = abs(N.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 T = safeNorm(cross(refUp, N));
          vec3 B = safeNorm(cross(N, T));
          N = safeNorm(N - T * (hx * 1.45) - B * (hy * 1.45));
          ndotv = clamp(dot(N, V), 0.0, 1.0);
        }

        // Dual-depth refracted parallax sampling for optical jade cloudiness
        vec3 p0 = vLocalPos * uVeinScale + vec3(0.4, -0.2, 0.8);
        vec3 refractShift = -V * 0.24;
        float cloudOuter = fbm(p0 + vec3(fbm(p0 * 1.35) * 0.65));
        float cloudInner = fbm(p0 * 1.45 + refractShift + vec3(2.4, -1.7, 0.9));
        float cloudMix = mix(cloudOuter, cloudInner, 0.52);

        // Wispy pale celadon mineral veins & rare mossy dark flecks
        float warp = fbm(p0 * 1.9 + vec3(cloudInner * 1.25));
        float ridge = 1.0 - abs(warp * 2.0 - 1.0);
        float vein = pow(max(ridge, 0.0), 4.6);
        float fineVein = pow(max(1.0 - abs(fbm(p0 * 4.4 - refractShift * 1.5) * 2.0 - 1.0), 0.0), 6.5);
        float fleck = smoothstep(0.68, 0.83, fbm(p0 * 5.2 + vec3(9.1)));

        // Gently animated studio lighting directions for living gemstone sheen
        float sw = uTime * 0.35;
        vec3 Lkey = safeNorm(vec3(0.48 + sin(sw) * 0.22 + uTilt.x * 0.3, 0.68 + uTilt.y * 0.2, 0.62));
        vec3 Lfill = safeNorm(vec3(-0.68, 0.32, 0.56));
        vec3 Lrim = safeNorm(vec3(0.08 - sin(sw) * 0.18, 0.52, -0.85));
        vec3 Lback = safeNorm(vec3(-0.28, -0.35, -0.88));

        // Base mottled nephrite/jadeite body tone
        vec3 deepC = uDeepColor * mix(1.0, 0.58, fleck);
        vec3 body = mix(deepC, uMidColor, smoothstep(0.24, 0.78, cloudMix));
        // Milky-celadon cloudy subsurface pockets inside the stone
        float milky = smoothstep(0.56, 0.86, cloudInner);
        body = mix(body, uGlowColor * 0.88, milky * 0.34);
        // Pale translucent celadon veins
        body = mix(body, uVeinColor, clamp(vein * 0.42 + fineVein * 0.26, 0.0, 0.55));

        // Slightly frost recessed engraved fields (pale satin matte jade)
        body = mix(body, mix(uMidColor, uVeinColor, 0.42) * 0.78, recess * 0.36);

        // Wrapped subsurface diffuse lighting (soft waxy-mineral penetration)
        float wrapKey = clamp((dot(N, Lkey) + 0.72) / 1.72, 0.0, 1.0);
        float wrapFill = clamp((dot(N, Lfill) + 0.65) / 1.65, 0.0, 1.0);
        float wrapRim = clamp((dot(N, Lrim) + 0.55) / 1.55, 0.0, 1.0);

        // Subsurface back-scattering & thin-edge luminous emerald transmittance
        vec3 Hback = safeNorm(Lback + N * 0.45);
        float sssBack = pow(clamp(dot(V, -Hback), 0.0, 1.0), 2.2);
        float fresnel = pow(max(1.0 - ndotv, 0.0), 2.35);
        float sharpFresnel = pow(max(1.0 - ndotv, 0.0), 4.5);

        // Edge-thinness factor (brighter around bevels, card perimeter, raised relief ridges)
        float uvEdge = clamp(min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)), 0.0, 1.0);
        float perimGlow = (1.0 - smoothstep(0.0, 0.22, uvEdge)) * (uHasDetail > 0.5 ? 1.0 : 0.45);
        float thickness = mix(0.55, 1.15, clamp(reliefH, 0.0, 1.0));
        float trans = (0.34 + 0.46 * sssBack + 0.58 * fresnel * uEdgeBoost + 0.32 * perimGlow * uEdgeBoost + 0.48 * uIsEdge) * thickness;
        trans *= mix(0.82, 1.24, cloudInner);

        // Assemble lit translucent jade
        vec3 lit = body * (0.28 + 0.68 * wrapKey + 0.36 * wrapFill + 0.28 * wrapRim);
        vec3 scatterCol = mix(uMidColor, uGlowColor, clamp(0.38 + fresnel * 0.45 + milky * 0.3, 0.0, 1.0));
        lit += scatterCol * trans * 0.46 * uGlow;

        // Luminous glowing internal core pools (slow breathing optical glow)
        float coreWave = 0.5 + 0.5 * sin(uTime * 0.65 + cloudInner * 4.5);
        float innerPool = smoothstep(0.45, 0.88, cloudOuter * 0.65 + (1.0 - uvEdge) * 0.25);
        lit += uGlowColor * innerPool * (0.09 + 0.06 * coreWave) * uGlow;

        // Bright crisp celadon catch on raised carved relief rims
        float reliefRim = smoothstep(0.62, 0.92, reliefH);
        lit += uVeinColor * reliefRim * (0.14 + 0.16 * wrapKey) * uGlow;

        // Wet-polished waxy + glass clearcoat specular highlights
        vec3 Hkey = safeNorm(Lkey + V);
        vec3 Hfill = safeNorm(Lfill + V);
        vec3 Hrim = safeNorm(Lrim + V);
        float shinBroad = mix(58.0, 16.0, clamp(frostR * 2.0, 0.0, 1.0));
        float shinSharp = mix(240.0, 48.0, clamp(frostR * 2.0, 0.0, 1.0));
        float specKeyBroad = pow(max(dot(N, Hkey), 0.0), shinBroad);
        float specKeySharp = pow(max(dot(N, Hkey), 0.0), shinSharp);
        float specFill = pow(max(dot(N, Hfill), 0.0), 64.0);
        float specRim = pow(max(dot(N, Hrim), 0.0), 96.0);

        float specScale = mix(1.0, 0.38, recess);
        lit += vec3(0.78, 0.99, 0.9) * specKeyBroad * 0.28 * specScale;
        lit += vec3(0.96, 1.0, 0.98) * specKeySharp * 0.85 * specScale;
        lit += vec3(0.82, 0.94, 1.0) * specFill * 0.24 * specScale;
        lit += vec3(0.86, 1.0, 0.94) * specRim * 0.55;

        // Studio softbox Schlick clearcoat rim reflection (keeps silhouette crisp on #000)
        float F0 = 0.045;
        float schlick = F0 + (1.0 - F0) * sharpFresnel;
        lit += vec3(0.68, 0.98, 0.86) * schlick * (0.72 + 0.35 * uIsEdge);

        // Frozen blue-ice tint if card is frozen
        if (uFrozen > 0.5) {
          float lum = dot(lit, vec3(0.299, 0.587, 0.114));
          lit = mix(lit, vec3(lum * 0.55, lum * 0.88, lum * 1.18) + vec3(0.06, 0.14, 0.22), 0.65);
        }

        gl_FragColor = vec4(max(lit, vec3(0.0)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function ho(i=16777215,e=!1){return new xt({transparent:!0,depthWrite:!1,blending:Ei,uniforms:{uTime:{value:0},uTilt:{value:new he(0,0)},uTint:{value:new _e(i)},uIntensity:{value:1},uPortrait:{value:e?1:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uTilt;
      uniform vec3 uTint;
      uniform float uIntensity;
      uniform float uPortrait;

      void main() {
        // Periodic luxury diagonal glint sweep across the full card face every ~3.8s
        float cycle = fract(uTime * 0.26);
        float sweepPos = -0.45 + cycle * 2.15;
        float diag = vUv.x * 0.88 + vUv.y * 0.42;
        float dist = abs(diag - sweepPos);
        float broad = exp(-dist * dist * 46.0);
        float crisp = exp(-dist * dist * 520.0);
        float windowFade = smoothstep(0.0, 0.08, cycle) * (1.0 - smoothstep(0.62, 0.78, cycle));
        float sweep = (broad * 0.14 + crisp * 0.28) * windowFade;

        // Interactive tilt specular reflection band
        float tiltPos = 0.58 + uTilt.x * 0.34 - uTilt.y * 0.18;
        float tDist = abs((vUv.x * 0.75 + vUv.y * 0.35) - tiltPos);
        float tiltBand = exp(-tDist * tDist * 28.0) * 0.09;

        // Focused animated AUREX wordmark glint region (top-left on landscape, top-right on portrait)
        vec2 wordCenter = uPortrait > 0.5 ? vec2(0.76, 0.86) : vec2(0.16, 0.83);
        vec2 wd = (vUv - wordCenter) * vec2(uPortrait > 0.5 ? 5.2 : 4.2, 12.0);
        float wordMask = exp(-dot(wd, wd) * 1.4);
        float wCycle = fract(uTime * 0.42 + 0.18);
        float wPos = (wordCenter.x - 0.16) + wCycle * 0.36;
        float wDx = vUv.x - wPos;
        float wBeam = exp(-(wDx * wDx) * 900.0);
        float wFade = smoothstep(0.0, 0.15, wCycle) * (1.0 - smoothstep(0.7, 0.92, wCycle));
        float wordGlint = wordMask * wBeam * wFade * 0.65;

        // Razor-thin traveling edge-border sparkle pulse
        float edgeD = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float borderLine = 1.0 - smoothstep(0.004, 0.014, edgeD);
        float borderWave = 0.5 + 0.5 * sin(uTime * 1.8 + vUv.x * 5.0 - vUv.y * 4.0);
        float borderGlow = borderLine * pow(max(borderWave, 0.0), 4.0) * 0.22;

        float total = (sweep + tiltBand + wordGlint + borderGlow) * uIntensity;
        vec3 col = mix(uTint, vec3(1.0, 0.98, 0.94), clamp(crisp + wordGlint, 0.0, 0.8));
        gl_FragColor = vec4(col * total, clamp(total, 0.0, 0.85));
      }
    `})}var vt=new Map,uo=null,fo=null,po=null,mo=null;function st(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");return[t,n]}function ot(i,e,t=!1){let n=new Ft(i);return n.colorSpace=e?ut:mn,n.anisotropy=8,t&&(n.wrapS=Qt,n.wrapT=Qt),n.needsUpdate=!0,n}function gn(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function cs(){if(uo)return uo;let i=512,[e,t]=st(i,i),n=t.createImageData(i,i),r=n.data;for(let s=0;s<i;s++)for(let o=0;o<i;o++){let a=o/i-.5,c=.5-s/i,l=Math.hypot(a,c),u=l>1e-4?-c/l:1,h=l>1e-4?a/l:0,d=(s*i+o)*4;r[d]=Math.round((u*.5+.5)*255),r[d+1]=Math.round((h*.5+.5)*255),r[d+2]=Math.round(Math.min(1,l*6)*255),r[d+3]=255}return t.putImageData(n,0,0),uo=ot(e,!1),uo}function hs(){if(fo)return fo;let i=512,[e,t]=st(i,i);t.fillStyle="#808080",t.fillRect(0,0,i,i);let n=gn(4049);for(let r=2;r<i*.72;r+=.85){let s=Math.round(108+n()*44);t.strokeStyle=`rgb(${s},${s},${s})`,t.lineWidth=.85,t.beginPath(),t.arc(i/2,i/2,r,0,Math.PI*2),t.stroke()}return fo=ot(e,!1),fo}function vo(){if(mo)return mo;let[i,e]=st(512,512);e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=gn(8191);for(let n=0;n<512;n++){let r=Math.round(98+t()*60);e.fillStyle=`rgb(${r},${r},${r})`,e.fillRect(0,n,512,1)}for(let n=0;n<420;n++){let r=t()*512,s=t()*512,o=30+t()*140,a=t()>.5?168:88;e.fillStyle=`rgba(${a},${a},${a},0.35)`,e.fillRect(s,r,o,1)}return mo=ot(i,!1,!0),mo}function Ql(){if(po)return po;let[i,e]=st(512,64),t=e.createImageData(512,64);for(let n=0;n<512;n++){let r=Math.sin(n/512*Math.PI*2*140)*.5+.5,s=Math.round(r*255);for(let o=0;o<64;o++){let a=(o*512+n)*4;t.data[a]=s,t.data[a+1]=s,t.data[a+2]=s,t.data[a+3]=255}}return e.putImageData(t,0,0),po=ot(i,!1,!0),po}function Bi(i,e,t,n,r){i.save(),i.strokeStyle=r,i.lineCap="round",i.lineWidth=n*.14;for(let s=0;s<3;s++)i.beginPath(),i.arc(e,t,n*(.38+s*.3),-Math.PI*.28,Math.PI*.28),i.stroke();i.restore()}function Oi(i,e,t,n,r,s){i.save();let o=n*.58;r==="stroke"?(i.strokeStyle=s,i.lineWidth=Math.max(2,n*.085),i.beginPath(),i.arc(e-o,t,n,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(e+o,t,n,0,Math.PI*2),i.stroke()):(i.fillStyle=s,i.beginPath(),i.arc(e-o,t,n,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(e+o,t,n,0,Math.PI*2),i.fill()),i.restore()}function zg(i,e,t,n,r){i.save(),i.fillStyle=r,i.beginPath(),i.arc(e-n*.24,t+n*.12,n*.24,0,Math.PI*2),i.arc(e+n*.24,t+n*.12,n*.24,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(e-n*.48,t+n*.12),i.quadraticCurveTo(e,t-n*.72,e+n*.48,t+n*.12),i.quadraticCurveTo(e,t-n*.18,e-n*.48,t+n*.12),i.fill(),i.restore()}function ls(i,e,t,n,r){i.save(),i.fillStyle=r,i.beginPath();let s=4;for(let o=0;o<s*2;o++){let a=o*Math.PI/s-Math.PI/2,c=o%2===0?n:n*.16,l=e+Math.cos(a)*c,u=t+Math.sin(a)*c;o===0?i.moveTo(l,u):i.quadraticCurveTo(e,t,l,u)}i.closePath(),i.fill(),i.restore()}function mu(i,e,t,n,r){i.save(),i.strokeStyle=r,i.lineWidth=n*.16,i.lineCap="square",i.lineJoin="miter",i.beginPath(),i.moveTo(e-n*.42,t+n*.1),i.lineTo(e,t-n*.36),i.lineTo(e+n*.42,t+n*.1),i.stroke(),i.beginPath(),i.moveTo(e-n*.24,t+n*.42),i.lineTo(e,t+n*.12),i.lineTo(e+n*.24,t+n*.42),i.stroke(),i.restore()}function gu(i){let e=`emv-${i?"g":"s"}`,t=vt.get(e);if(t)return t.map;let[n,r]=st(256,200),s=r.createLinearGradient(0,0,256,200);i?(s.addColorStop(0,"#f3d479"),s.addColorStop(.5,"#d1a137"),s.addColorStop(1,"#f7df94")):(s.addColorStop(0,"#eef1f5"),s.addColorStop(.5,"#b6bcc6"),s.addColorStop(1,"#e4e8ee")),r.fillStyle=s,r.fillRect(0,0,256,200),r.strokeStyle=i?"rgba(92,62,10,0.68)":"rgba(42,46,54,0.62)",r.lineWidth=6,r.strokeRect(10,10,236,180),r.beginPath(),r.roundRect(78,52,100,96,18),r.stroke(),r.beginPath(),r.moveTo(10,68),r.lineTo(78,68),r.moveTo(10,132),r.lineTo(78,132),r.moveTo(178,68),r.lineTo(246,68),r.moveTo(178,132),r.lineTo(246,132),r.moveTo(128,10),r.lineTo(128,52),r.moveTo(128,148),r.lineTo(128,190),r.stroke();let o=ot(n,!0);return vt.set(e,{map:o}),o}function ec(i,e,t){let n=`card-f-${i.id}-${e}-${t?"r":"m"}`,r=vt.get(n);if(r)return r;let s=i.orientation==="portrait",o=s?646:1024,a=s?1024:646,[c,l]=st(o,a),[u,h]=st(o,a),[d,f]=st(o,a);h.fillStyle="#909090",h.fillRect(0,0,o,a),f.fillStyle="#808080",f.fillRect(0,0,o,a);let g=`\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  ${i.last4}`,y=`4820  9104  ${i.last4.slice(0,2)}78  ${i.last4}`,m=t?y:g;if(e==="stealth-matte"){let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"#1c1f26"),x.addColorStop(.45,"#13151a"),x.addColorStop(1,"#171920"),l.fillStyle=x,l.fillRect(0,0,o,a);let v=l.createRadialGradient(o*.42,a*.28,30,o*.5,a*.5,o*.68);v.addColorStop(0,"rgba(255,255,255,0.045)"),v.addColorStop(.55,"rgba(255,255,255,0.008)"),v.addColorStop(1,"rgba(0,0,0,0.18)"),l.fillStyle=v,l.fillRect(0,0,o,a),h.fillStyle="#a8a8a8",h.fillRect(0,0,o,a);let _=gn(101);for(let E=0;E<14e3;E++){let A=_()*o,P=_()*a,M=_()>.5;l.fillStyle=M?"rgba(255,255,255,0.018)":"rgba(0,0,0,0.032)",l.fillRect(A,P,1.4,1.4),E%3===0&&(f.fillStyle=M?"#898989":"#777777",f.fillRect(A,P,1.5,1.5))}l.strokeStyle="rgba(220,226,236,0.22)",l.lineWidth=2.5,l.beginPath(),l.roundRect(14,14,o-28,a-28,42),l.stroke();let T=l.createLinearGradient(o-210,a*.24,o-110,a*.52);T.addColorStop(0,"rgba(226,232,240,0.18)"),T.addColorStop(1,"rgba(148,163,184,0.07)"),ls(l,o-156,a*.42,46,T),ls(h,o-156,a*.42,46,"#484848"),l.fillStyle="rgba(242,245,250,0.94)",l.font="700 44px Inter, system-ui, sans-serif",l.fillText("AUREX",72,112),l.fillStyle="rgba(186,193,206,0.68)",l.font="600 19px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText("CORE STEALTH \xB7 STANDARD",o-72,102),l.textAlign="left",Bi(l,212,294,30,"rgba(218,224,234,0.62)"),l.fillStyle="rgba(234,238,244,0.9)",l.font='500 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(m,72,468),l.fillStyle="rgba(176,182,194,0.74)",l.font="600 21px Inter, system-ui, sans-serif",l.fillText(i.holderDefault,72,548),l.fillText(`EXP ${i.expiry}`,375,548),zg(l,o-122,a-108,90,"rgba(225,229,238,0.88)")}else if(e==="carbon-weave"||e==="carbon-forge"){let x=e==="carbon-forge";if(l.fillStyle="#0d0f13",l.fillRect(0,0,o,a),h.fillStyle="#404040",h.fillRect(0,0,o,a),f.fillStyle="#808080",f.fillRect(0,0,o,a),x){let _=gn(4207);for(let T=0;T<620;T++){let E=_()*o,A=_()*a,P=22+_()*68,M=10+_()*34,b=_()*Math.PI,I=Math.round(16+_()*44),F=Math.round(38+_()*78),B=Math.round(104+_()*48);l.save(),l.translate(E,A),l.rotate(b),l.fillStyle=`rgb(${I},${I+2},${I+6})`,l.beginPath(),l.moveTo(-P*.5,-M*.35),l.lineTo(P*.35,-M*.5),l.lineTo(P*.52,M*.25),l.lineTo(-P*.32,M*.5),l.closePath(),l.fill(),l.strokeStyle="rgba(255,255,255,0.035)",l.lineWidth=1,l.stroke(),l.restore(),h.save(),h.translate(E,A),h.rotate(b),h.fillStyle=`rgb(${F},${F},${F})`,h.fillRect(-P*.45,-M*.4,P*.9,M*.8),h.restore(),f.save(),f.translate(E,A),f.rotate(b),f.fillStyle=`rgb(${B},${B},${B})`,f.fillRect(-P*.45,-M*.4,P*.9,M*.8),f.restore()}}else{let[T,E]=st(48,48),[A,P]=st(48,48),[M,b]=st(48,48);for(let H=0;H<4;H++)for(let V=0;V<4;V++){let O=(V+H&3)<2,$=V*12,k=H*12;if(O){let ee=E.createLinearGradient($,k,$,k+12);ee.addColorStop(0,"#14171c"),ee.addColorStop(.5,"#3a404c"),ee.addColorStop(1,"#161920"),E.fillStyle=ee,P.fillStyle="#363636",b.fillStyle="#a8a8a8"}else{let ee=E.createLinearGradient($,k,$+12,k);ee.addColorStop(0,"#0f1116"),ee.addColorStop(.5,"#262b34"),ee.addColorStop(1,"#111419"),E.fillStyle=ee,P.fillStyle="#626262",b.fillStyle="#646464"}E.fillRect($,k,12,12),P.fillRect($,k,12,12),b.fillRect($,k,12,12),E.fillStyle=O?"rgba(255,255,255,0.08)":"rgba(255,255,255,0.05)";for(let ee=2;ee<12;ee+=3)O?E.fillRect($+ee,k,1,12):E.fillRect($,k+ee,12,1);E.strokeStyle="rgba(0,0,0,0.45)",E.lineWidth=.8,E.strokeRect($+.4,k+.4,12-.8,12-.8),b.strokeStyle="#383838",b.lineWidth=1,b.strokeRect($+.5,k+.5,11,11)}let I=l.createPattern(T,"repeat"),F=h.createPattern(A,"repeat"),B=f.createPattern(M,"repeat");I&&(l.fillStyle=I,l.fillRect(0,0,o,a)),F&&(h.fillStyle=F,h.fillRect(0,0,o,a)),B&&(f.fillStyle=B,f.fillRect(0,0,o,a))}let v=l.createLinearGradient(0,0,o,a);v.addColorStop(0,"rgba(255,255,255,0.06)"),v.addColorStop(.5,"rgba(0,0,0,0.18)"),v.addColorStop(1,"rgba(0,0,0,0.44)"),l.fillStyle=v,l.fillRect(0,0,o,a),l.strokeStyle="rgba(203,213,225,0.34)",l.lineWidth=3,l.beginPath(),l.roundRect(14,14,o-28,a-28,42),l.stroke(),l.strokeStyle="rgba(148,163,184,0.35)",l.lineWidth=3,l.beginPath(),l.moveTo(72,134),l.lineTo(232,134),l.stroke(),l.fillStyle="rgba(244,247,252,0.96)",l.font="800 44px Inter, system-ui, sans-serif",l.fillText("AUREX",72,112),l.fillStyle="rgba(203,213,225,0.82)",l.font="700 19px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText(x?"FORGED CARBON \xB7 3K":"CARBON \xB7 2\xD72 TWILL",o-72,102),l.textAlign="left",Bi(l,212,294,30,"rgba(226,232,240,0.68)"),l.fillStyle="rgba(241,245,249,0.94)",l.font='600 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(m,72,468),l.fillStyle="rgba(203,213,225,0.78)",l.font="600 20px Inter, system-ui, sans-serif",l.fillText(i.holderDefault,72,548),l.fillText(`EXP ${i.expiry}`,375,548),Oi(l,o-126,a-112,40,"stroke","rgba(226,232,240,0.82)")}else if(e==="tungsten-brushed"||e==="tungsten-dlc"){let x=e==="tungsten-dlc",v=l.createLinearGradient(0,0,o,a);x?(v.addColorStop(0,"#2c313b"),v.addColorStop(.32,"#1f232b"),v.addColorStop(.62,"#343a46"),v.addColorStop(1,"#1b1e25")):(v.addColorStop(0,"#4f5765"),v.addColorStop(.3,"#3b414d"),v.addColorStop(.58,"#5f6878"),v.addColorStop(.84,"#414855"),v.addColorStop(1,"#525a68")),l.fillStyle=v,l.fillRect(0,0,o,a);let _=gn(x?7402:7401);for(let P=0;P<a;P+=1.5){let M=.03+_()*.055;l.fillStyle=_()>.48?`rgba(240,245,255,${M})`:`rgba(8,10,14,${M})`,l.fillRect(0,P,o,1.2)}for(let P=0;P<650;P++){let M=_()*o,b=_()*a,I=60+_()*260;l.fillStyle=_()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.07)",l.fillRect(M,b,I,1.2)}h.fillStyle=x?"#525252":"#424242",h.fillRect(0,0,o,a),f.drawImage(vo().image,0,0,o,a),l.strokeStyle=x?"rgba(203,213,225,0.42)":"rgba(241,245,249,0.58)",l.lineWidth=4,l.beginPath(),l.roundRect(14,14,o-28,a-28,42),l.stroke(),l.strokeStyle="rgba(10,12,16,0.55)",l.lineWidth=2,l.beginPath(),l.roundRect(24,24,o-48,a-48,34),l.stroke(),f.strokeStyle="#d8d8d8",f.lineWidth=6,f.beginPath(),f.roundRect(14,14,o-28,a-28,42),f.stroke();let T=o-208,E=62;l.fillStyle=x?"rgba(10,12,16,0.55)":"rgba(16,19,25,0.48)",l.beginPath(),l.roundRect(T,E,142,118,12),l.fill(),l.strokeStyle="rgba(226,232,240,0.42)",l.lineWidth=2,l.stroke(),l.fillStyle="rgba(241,245,249,0.92)",l.font="800 44px Inter, system-ui, sans-serif",l.fillText("W",T+18,E+62),l.font='600 18px "JetBrains Mono", monospace',l.fillStyle="rgba(203,213,225,0.78)",l.fillText("74",T+92,E+38),l.font='600 15px "JetBrains Mono", monospace',l.fillText("183.84 u",T+18,E+98);let A=(P,M)=>{l.fillStyle="rgba(15,18,24,0.68)",l.beginPath(),l.arc(P,M,7,0,Math.PI*2),l.fill(),l.strokeStyle="rgba(226,232,240,0.48)",l.lineWidth=1.5,l.stroke(),f.fillStyle="#383838",f.beginPath(),f.arc(P,M,7,0,Math.PI*2),f.fill()};A(46,46),A(o-46,46),A(46,a-46),A(o-46,a-46),l.strokeStyle="rgba(226,232,240,0.22)",l.lineWidth=1.5,l.beginPath(),l.moveTo(72,412),l.lineTo(o-72,412),l.stroke(),l.fillStyle="rgba(8,10,14,0.5)",l.font="800 48px Inter, system-ui, sans-serif",l.fillText("AUREX",74,118),l.fillStyle="rgba(244,247,252,0.95)",l.fillText("AUREX",72,116),l.fillStyle="rgba(226,232,240,0.72)",l.font='700 17px "JetBrains Mono", monospace',l.fillText("TUNGSTEN CARBIDE \xB7 120 HZ",72,150),Bi(l,212,294,30,"rgba(226,232,240,0.68)"),l.fillStyle="rgba(244,247,252,0.94)",l.font='600 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(m,72,474),l.fillStyle="rgba(214,222,234,0.8)",l.font="600 20px Inter, system-ui, sans-serif",l.fillText(i.holderDefault,72,548),l.fillText(`EXP ${i.expiry}`,375,548),Oi(l,o-126,a-110,40,"stroke","rgba(241,245,249,0.86)")}else if(e==="jade-stone"){l.clearRect(0,0,o,a);let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"rgba(248,224,152,0.62)"),x.addColorStop(.5,"rgba(220,255,240,0.34)"),x.addColorStop(1,"rgba(232,192,98,0.58)"),l.strokeStyle=x,l.lineWidth=2.6,l.beginPath(),l.roundRect(18,18,o-36,a-36,40),l.stroke(),l.strokeStyle="rgba(248,226,158,0.65)",l.lineWidth=3;let v=(A,P,M,b)=>{l.beginPath(),l.moveTo(A+M*30,P),l.lineTo(A,P),l.lineTo(A,P+b*30),l.stroke()};v(38,38,1,1),v(o-38,38,-1,1),v(38,a-38,1,-1),v(o-38,a-38,-1,-1),l.shadowColor="rgba(2, 26, 16, 0.72)",l.shadowBlur=10,l.shadowOffsetY=2;let _=l.createLinearGradient(72,70,320,130);_.addColorStop(0,"#fffdf5"),_.addColorStop(.55,"#f6de9c"),_.addColorStop(1,"#ffffff"),l.fillStyle=_,l.font="800 48px Inter, system-ui, sans-serif",l.fillText("AUREX",74,118),l.fillStyle="rgba(246,232,188,0.92)",l.font="600 22px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText("IMPERIAL JADE",o-74,110),l.textAlign="left",Bi(l,214,294,28,"rgba(245,255,250,0.82)"),l.fillStyle="rgba(250,255,252,0.96)",l.font='600 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?y:`\u2022\u2022 ${i.last4}`,74,540),t&&(l.font="600 21px Inter, system-ui, sans-serif",l.fillStyle="rgba(240,255,246,0.88)",l.fillText(`EXP ${i.expiry}`,74,480)),Oi(l,o-128,526,40,"stroke","rgba(248,228,166,0.9)"),l.shadowBlur=0;let E={map:ot(c,!0)};return vt.set(n,E),E}else if(e==="ember-glass"){let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"#181412"),x.addColorStop(.55,"#0f0d0c"),x.addColorStop(1,"#1c120b"),l.fillStyle=x,l.fillRect(0,0,o,a),l.strokeStyle="rgba(255,255,255,0.032)",l.lineWidth=2;for(let _=-a;_<o+a;_+=18)l.beginPath(),l.moveTo(_,0),l.lineTo(_+a,a),l.stroke();let v=l.createRadialGradient(o*.5,a*1.05,40,o*.5,a*.9,o*.72);v.addColorStop(0,"rgba(255,118,32,0.52)"),v.addColorStop(.5,"rgba(255,165,48,0.16)"),v.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=v,l.fillRect(0,0,o,a),l.strokeStyle="rgba(255,148,56,0.45)",l.lineWidth=4,l.strokeRect(20,20,o-40,a-40),h.fillStyle="#555555",h.fillRect(0,0,o,a),l.fillStyle="rgba(255,244,232,0.92)",l.font="700 40px Inter, system-ui, sans-serif",l.fillText("AUREX",72,110),l.fillStyle="#fb923c",l.font="700 20px Inter, system-ui, sans-serif",l.fillText("EMBER \xB7 MATCH ONLY",o-308,102),l.fillStyle="rgba(255,255,255,0.92)",l.font='500 36px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?y:`****  ${i.last4}`,72,540),Bi(l,o-110,198,28,"rgba(255,188,120,0.68)"),Oi(l,o-130,528,38,"frosted","rgba(255,255,255,0.34)")}else if(e==="jade-aurora"){l.clearRect(0,0,o,a),l.fillStyle="rgba(248,255,252,0.96)",l.font="700 46px Inter, system-ui, sans-serif",l.fillText("AUREX",74,114),l.fillStyle="rgba(232,255,245,0.88)",l.font="500 36px Inter, system-ui, sans-serif",l.fillText("Premier",o-210,112),Bi(l,214,294,28,"rgba(230,255,246,0.66)"),l.fillStyle="rgba(242,255,250,0.94)",l.font='600 34px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?y:`\u2022\u2022 ${i.last4}`,74,540),t&&(l.font="500 22px Inter, system-ui, sans-serif",l.fillStyle="rgba(210,255,238,0.8)",l.fillText(`EXP ${i.expiry}`,74,480)),Oi(l,o-128,528,42,"stroke","rgba(240,255,250,0.88)");let v={map:ot(c,!0)};return vt.set(n,v),v}else if(e==="metal-silver"||e==="metal-gold"||e==="metal-rose"){let x=e==="metal-silver"?{c0:"#c7ccd4",c1:"#e6eaf0",c2:"#9da4af",ink:"rgba(255,255,255,0.72)"}:e==="metal-gold"?{c0:"#cfb565",c1:"#ebd892",c2:"#a88c3c",ink:"rgba(255,250,235,0.72)"}:{c0:"#c8927c",c1:"#e6b8a6",c2:"#9f6b58",ink:"rgba(255,244,238,0.74)"},v=l.createConicGradient(-.35,o/2,a/2);v.addColorStop(0,x.c1),v.addColorStop(.18,x.c2),v.addColorStop(.38,x.c0),v.addColorStop(.5,x.c1),v.addColorStop(.68,x.c2),v.addColorStop(.86,x.c0),v.addColorStop(1,x.c1),l.fillStyle=v,l.fillRect(0,0,o,a);let _=gn(e==="metal-silver"?7:e==="metal-gold"?19:31);for(let T=6;T<o*.7;T+=2.2){let E=.03+_()*.05;l.strokeStyle=_()>.5?`rgba(255,255,255,${E})`:`rgba(20,18,16,${E})`,l.lineWidth=1.2,l.beginPath(),l.arc(o/2,a/2,T,0,Math.PI*2),l.stroke()}h.fillStyle="#484848",h.fillRect(0,0,o,a),l.fillStyle=x.ink,l.font="700 50px Inter, system-ui, sans-serif",l.fillText("AUREX",72,114),l.fillStyle=x.ink,l.font="600 22px Inter, system-ui, sans-serif",l.fillText("METAL",o-154,106),t&&(l.fillStyle="rgba(255,255,255,0.84)",l.font='600 30px "JetBrains Mono", ui-monospace, monospace',l.fillText(y,72,540)),Oi(l,o-132,526,44,"frosted","rgba(255,255,255,0.28)"),f.drawImage(hs().image,0,0,o,a)}else if(e==="aurum-gold"||e==="aurum-carbon"){let x=e==="aurum-gold",v=l.createLinearGradient(0,0,o,a);x?(v.addColorStop(0,"#c7921e"),v.addColorStop(.35,"#e6bd4e"),v.addColorStop(.68,"#b98316"),v.addColorStop(1,"#d9ab38")):(v.addColorStop(0,"#17171a"),v.addColorStop(.5,"#101013"),v.addColorStop(1,"#19191d")),l.fillStyle=v,l.fillRect(0,0,o,a);let _=gn(x?2400:2401);for(let T=0;T<a;T+=2){let E=x?.04+_()*.06:.015+_()*.025;l.fillStyle=_()>.5?`rgba(255,255,255,${E})`:`rgba(0,0,0,${E})`,l.fillRect(0,T,o,1.4)}h.fillStyle=x?"#585858":"#b8b8b8",h.fillRect(0,0,o,a),f.drawImage(vo().image,0,0,o,a),mu(l,118,128,76,x?"#4a3204":"#f97316"),mu(f,118,128,76,"#b8b8b8"),l.fillStyle=x?"rgba(58,38,4,0.88)":"rgba(240,242,246,0.9)",l.font="700 34px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText("AUREX",o-72,136),l.textAlign="left",Bi(l,o-110,460,30,x?"rgba(66,44,6,0.55)":"rgba(220,224,232,0.5)"),l.fillStyle=x?"rgba(58,38,4,0.8)":"rgba(228,232,238,0.82)",l.font="600 22px Inter, system-ui, sans-serif",l.fillText("AURUM VERTICAL",76,a-186),l.font='600 28px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?"4820 9104":"\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022",76,a-134),l.fillText(t?`2478 ${i.last4}`:`\u2022\u2022\u2022\u2022  ${i.last4}`,76,a-96),Oi(l,o-122,a-114,34,"stroke",x?"rgba(58,38,4,0.68)":"rgba(249,115,22,0.75)")}else{let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"#0a0b0d"),x.addColorStop(.45,"#16181d"),x.addColorStop(.55,"#0d0e11"),x.addColorStop(1,"#08090b"),l.fillStyle=x,l.fillRect(0,0,o,a),h.fillStyle="#383838",h.fillRect(0,0,o,a),h.fillStyle="#181818",h.beginPath(),h.moveTo(0,0),h.lineTo(o*.62,0),h.lineTo(o*.34,a),h.lineTo(0,a),h.closePath(),h.fill(),l.strokeStyle="rgba(255,255,255,0.06)",l.lineWidth=2,l.beginPath(),l.arc(o/2,a/2,168,0,Math.PI*2),l.stroke();let v=l.createLinearGradient(o/2-120,a/2-120,o/2+120,a/2+120);v.addColorStop(0,"#ffffff"),v.addColorStop(.45,"#b8bec8"),v.addColorStop(1,"#f3f5f8"),ls(l,o/2,a/2,128,v),ls(f,o/2,a/2,128,"#e8e8e8"),ls(h,o/2,a/2,128,"#101010"),l.fillStyle="rgba(220,225,234,0.48)",l.font="600 22px Inter, system-ui, sans-serif",l.fillText("AUREX",68,96),l.textAlign="right",l.fillText("APEX \xB7 0001",o-68,a-64),l.textAlign="left",t&&(l.fillStyle="rgba(240,244,250,0.88)",l.font='500 28px "JetBrains Mono", ui-monospace, monospace',l.fillText(y,68,a-64)),l.strokeStyle="rgba(235,240,248,0.35)",l.lineWidth=3,l.strokeRect(10,10,o-20,a-20)}let p={map:ot(c,!0),roughnessMap:ot(u,!1),bumpMap:ot(d,!1)};return vt.set(n,p),p}function vu(i,e,t){let n=`card-b-${i.id}-${e}-${t?"r":"m"}`,r=vt.get(n);if(r)return r.map;let s=i.orientation==="portrait",o=s?646:1024,a=s?1024:646,[c,l]=st(o,a),u=e==="aurum-gold"||e==="metal-gold",h=e==="metal-silver",d=e==="metal-rose",f=e==="jade-stone",g=e==="tungsten-brushed"||e==="tungsten-dlc",y=e==="carbon-weave"||e==="carbon-forge";if(f)l.clearRect(0,0,o,a),l.fillStyle="rgba(4, 24, 16, 0.36)",l.fillRect(0,0,o,a);else{let E=u?"#9e761e":h?"#8d949f":d?"#946554":g?e==="tungsten-dlc"?"#1f232b":"#3a404c":y?"#111318":"#0f1014";l.fillStyle=E,l.fillRect(0,0,o,a)}l.fillStyle=f?"rgba(4,16,11,0.82)":"#060608",l.fillRect(0,s?92:68,o,s?96:104);let m=u||h||d?"rgba(20,16,10,0.84)":"rgba(224,228,236,0.86)",p=u||h||d?"rgba(30,22,12,0.58)":"rgba(148,154,168,0.65)",x=s?250:228;l.fillStyle="rgba(240,242,246,0.88)",l.fillRect(68,x,o-260,68),l.fillStyle="#18181b",l.font="italic 600 28px Georgia, serif",l.fillText(i.holderDefault,90,x+44),l.fillStyle="rgba(255,255,255,0.96)",l.fillRect(o-180,x,112,68),l.fillStyle="#09090b",l.font='700 28px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?"842":"\u2022\u2022\u2022",o-154,x+44),l.fillStyle=p,l.font="600 18px Inter, system-ui, sans-serif",l.fillText("AUTHORIZED SIGNATURE",68,x-10),l.fillText("CVV",o-154,x-10);let v=x+130;l.fillStyle=m,l.font='600 26px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?`4820  9104  ${i.last4.slice(0,2)}78  ${i.last4}`:`\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  ${i.last4}`,68,v),l.fillStyle=p,l.font="600 20px Inter, system-ui, sans-serif",l.fillText(`TIER: ${i.tierLabel}   \xB7   EXP: ${i.expiry}`,68,v+44),l.fillText(`RIGHTS: ${i.rights.length}/${uu.length}   \xB7   ${i.serverTier.toUpperCase()}`,68,v+78),l.fillText("AUREX FIXED-RATE RESERVE \xB7 ISSUED FOR VIRTUAL PLAY",68,a-64);let _=l.createLinearGradient(o-190,a-180,o-70,a-90);_.addColorStop(0,"#67e8f9"),_.addColorStop(.35,"#a7f3d0"),_.addColorStop(.7,"#fde68a"),_.addColorStop(1,"#f0abfc"),l.fillStyle=_,l.fillRect(o-190,a-165,120,74);let T=ot(c,!0);return vt.set(n,{map:T}),T}function tc(i){let e=`sqcoin-${i}`,t=vt.get(e);if(t)return t;let n=512,r=n/2,s=n/2,[o,a]=st(n,n),[c,l]=st(n,n),[u,h]=st(n,n),d=a.createRadialGradient(r-40,s-40,30,r,s,n*.5);d.addColorStop(0,"#d8b460"),d.addColorStop(.65,"#b68e3b"),d.addColorStop(1,"#8c6924"),a.fillStyle=d,a.fillRect(0,0,n,n),h.fillStyle="#a6a6a6",h.fillRect(0,0,n,n),l.fillStyle="#686868",l.fillRect(0,0,n,n);let f=gn(i==="front"?303:304);for(let p=0;p<6e3;p++){let x=f()*Math.PI*2,v=90+f()*124,_=r+Math.cos(x)*v,T=s+Math.sin(x)*v,E=f()>.45;a.fillStyle=E?"rgba(62,42,8,0.22)":"rgba(255,232,165,0.16)",a.fillRect(_,T,2.2,2.2),l.fillStyle=E?"#525252":"#808080",l.fillRect(_,T,2.2,2.2)}let g=(p,x,v,_)=>{p.strokeStyle=_,p.lineWidth=v,p.beginPath(),p.arc(r,s,x,0,Math.PI*2),p.stroke()};g(a,234,42,"#e3c372"),g(a,212,4,"#6e4e14"),g(l,234,42,"#e8e8e8"),g(h,234,42,"#4c4c4c");let y=166;if(a.strokeStyle="#e6c879",a.lineWidth=18,a.strokeRect(r-y/2,s-y/2,y,y),a.strokeStyle="#6c4d14",a.lineWidth=3,a.strokeRect(r-y/2-10,s-y/2-10,y+20,y+20),l.strokeStyle="#e4e4e4",l.lineWidth=18,l.strokeRect(r-y/2,s-y/2,y,y),h.strokeStyle="#4e4e4e",h.lineWidth=18,h.strokeRect(r-y/2,s-y/2,y,y),i==="front"){let p=(v,_,T,E,A)=>{v.save(),v.translate(_,T),v.strokeStyle=A,v.lineWidth=10,v.lineCap="square",v.lineJoin="miter",E===0?(v.strokeRect(-22,-22,44,24),v.beginPath(),v.moveTo(-22,2),v.lineTo(-22,26),v.moveTo(-4,14),v.lineTo(22,14),v.stroke()):E===1?(v.beginPath(),v.moveTo(0,-26),v.lineTo(24,0),v.lineTo(0,26),v.lineTo(-24,0),v.closePath(),v.stroke(),v.beginPath(),v.moveTo(-10,0),v.lineTo(10,0),v.stroke()):E===2?(v.beginPath(),v.moveTo(-26,-16),v.lineTo(26,-16),v.moveTo(-16,4),v.lineTo(16,4),v.moveTo(0,-24),v.lineTo(0,26),v.stroke()):(v.beginPath(),v.moveTo(-22,24),v.lineTo(-22,-20),v.lineTo(22,-20),v.lineTo(22,24),v.moveTo(0,-20),v.lineTo(0,24),v.stroke()),v.restore()};[[r,108],[n-108,s],[r,n-108],[108,s]].forEach(([v,_],T)=>{p(a,v+2,_+2,T,"rgba(62,42,8,0.55)"),p(a,v,_,T,"#f0d78c"),p(l,v,_,T,"#f2f2f2"),p(h,v,_,T,"#383838")})}else{let p=(x,v,_)=>{x.strokeStyle=v,x.lineWidth=_,x.lineCap="round";for(let T of[0,Math.PI])x.beginPath(),x.arc(r,s,152,T-1.15,T+1.05),x.stroke(),x.beginPath(),x.arc(r,s,174,T-.72,T+.65),x.stroke()};p(a,"rgba(62,42,8,0.55)",18),p(a,"#ecd084",12),p(l,"#ececec",16),p(h,"#3e3e3e",16)}let m={map:ot(o,!0),bumpMap:ot(c,!1),roughnessMap:ot(u,!1)};return vt.set(e,m),m}function xu(i){let e=`proof-${i}`,t=vt.get(e);if(t)return t;let n=512,r=n/2,s=n/2,[o,a]=st(n,n),[c,l]=st(n,n),[u,h]=st(n,n),d=i==="gold",f=a.createConicGradient(.4,r,s);d?(f.addColorStop(0,"#f3d26c"),f.addColorStop(.25,"#c49222"),f.addColorStop(.5,"#fae08a"),f.addColorStop(.75,"#b88318"),f.addColorStop(1,"#f3d26c")):(f.addColorStop(0,"#eef2f6"),f.addColorStop(.25,"#a8b0bc"),f.addColorStop(.5,"#ffffff"),f.addColorStop(.75,"#9ea7b4"),f.addColorStop(1,"#eef2f6")),a.fillStyle=f,a.fillRect(0,0,n,n);let g=gn(d?701:702);for(let x=0;x<420;x++){let v=x/420*Math.PI*2;a.strokeStyle=g()>.5?"rgba(255,255,255,0.08)":"rgba(20,16,8,0.08)",a.lineWidth=1.2,a.beginPath(),a.moveTo(r,s),a.lineTo(r+Math.cos(v)*248,s+Math.sin(v)*248),a.stroke()}h.fillStyle="#5c5c5c",h.fillRect(0,0,n,n),l.fillStyle="#787878",l.fillRect(0,0,n,n),a.strokeStyle=d?"#ffe79a":"#ffffff",a.lineWidth=22,a.beginPath(),a.arc(r,s,240,0,Math.PI*2),a.stroke(),h.strokeStyle="#181818",h.lineWidth=22,h.beginPath(),h.arc(r,s,240,0,Math.PI*2),h.stroke(),l.strokeStyle="#e8e8e8",l.lineWidth=22,l.beginPath(),l.arc(r,s,240,0,Math.PI*2),l.stroke(),a.strokeStyle=d?"#8f1d1d":"#2563eb",a.lineWidth=4,a.beginPath(),a.arc(r,s,212,0,Math.PI*2),a.stroke(),l.strokeStyle="#202020",l.lineWidth=4,l.beginPath(),l.arc(r,s,212,0,Math.PI*2),l.stroke(),a.strokeStyle=d?"#7a540b":"#4b5563",a.lineWidth=3,a.beginPath(),a.arc(r,s,174,0,Math.PI*2),a.stroke();let y=(x,v)=>{x.fillStyle=v,x.beginPath(),x.moveTo(r,s-102),x.lineTo(r+88,s+16),x.lineTo(r+52,s+16),x.lineTo(r,s-52),x.lineTo(r-52,s+16),x.lineTo(r-88,s+16),x.closePath(),x.fill(),x.beginPath(),x.moveTo(r,s-2),x.lineTo(r+58,s+78),x.lineTo(r+24,s+78),x.lineTo(r,s+44),x.lineTo(r-24,s+78),x.lineTo(r-58,s+78),x.closePath(),x.fill()};y(a,d?"rgba(82,54,4,0.45)":"rgba(30,36,44,0.4)"),a.save(),a.translate(-2,-2),y(a,d?"#fff0b2":"#ffffff"),a.restore(),y(l,"#f8f8f8"),y(h,"#141414");let m=(x,v,_,T=!1)=>{a.save(),a.translate(r,s),a.fillStyle=d?"rgba(72,48,6,0.88)":"rgba(38,44,54,0.86)",a.font="700 20px Inter, system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle";let E=(T?-1:1)*.118,A=E*(x.length-1);for(let P=0;P<x.length;P++){let M=_-A/2+P*E;a.save(),a.rotate(M),a.translate(0,T?v:-v),a.fillText(x[P],0,0),a.restore()}a.restore()};m(d?"AUREX 24K GOLD":"AUREX PLATINUM",193,0,!1),m(d?"999.9 \xB7 100 PXC":"999.5 \xB7 50 PXC",193,0,!0);let p={map:ot(o,!0),bumpMap:ot(c,!1),roughnessMap:ot(u,!1)};return vt.set(e,p),p}function yu(){let i="prism-coin",e=vt.get(i);if(e)return e;let t=512,n=t/2,r=t/2,[s,o]=st(t,t),[a,c]=st(t,t),[l,u]=st(t,t),h=o.createLinearGradient(0,0,t,t);h.addColorStop(0,"#1e293b"),h.addColorStop(.22,"#134e4a"),h.addColorStop(.45,"#3b0764"),h.addColorStop(.68,"#1e3a8a"),h.addColorStop(.88,"#4c1d95"),h.addColorStop(1,"#111827"),o.fillStyle=h,o.fillRect(0,0,t,t);let d=u.createLinearGradient(0,0,t,t);d.addColorStop(0,"#202020"),d.addColorStop(.25,"#a8a8a8"),d.addColorStop(.5,"#f4f4f4"),d.addColorStop(.75,"#686868"),d.addColorStop(1,"#d8d8d8"),u.fillStyle=d,u.fillRect(0,0,t,t);for(let y=0;y<360;y++){let m=y/360*Math.PI*2;o.strokeStyle=`hsla(${y*2%360}, 85%, 72%, 0.14)`,o.lineWidth=1.6,o.beginPath(),o.moveTo(n,r),o.lineTo(n+Math.cos(m)*195,r+Math.sin(m)*195),o.stroke()}c.fillStyle="#707070",c.fillRect(0,0,t,t);let f=(y,m,p,x)=>{y.strokeStyle=p,y.lineWidth=x,y.beginPath();for(let v=0;v<6;v++){let _=v*Math.PI/3-Math.PI/6,T=n+Math.cos(_)*m,E=r+Math.sin(_)*m;v===0?y.moveTo(T,E):y.lineTo(T,E)}y.closePath(),y.stroke()};f(o,118,"#f0d894",10),f(o,88,"rgba(186,230,253,0.75)",4),f(c,118,"#f0f0f0",12),o.fillStyle="#fde68a",o.beginPath(),o.moveTo(n,r-64),o.lineTo(n+48,r),o.lineTo(n,r+64),o.lineTo(n-48,r),o.closePath(),o.fill(),o.fillStyle="#0f172a",o.beginPath(),o.moveTo(n,r-30),o.lineTo(n+22,r),o.lineTo(n,r+30),o.lineTo(n-22,r),o.closePath(),o.fill(),c.fillStyle="#ffffff",c.beginPath(),c.moveTo(n,r-64),c.lineTo(n+48,r),c.lineTo(n,r+64),c.lineTo(n-48,r),c.closePath(),c.fill(),o.strokeStyle="#e5c675",o.lineWidth=66,o.beginPath(),o.arc(n,r,224,0,Math.PI*2),o.stroke(),o.strokeStyle="#785a18",o.lineWidth=3,o.beginPath(),o.arc(n,r,190,0,Math.PI*2),o.stroke(),c.strokeStyle="#d8d8d8",c.lineWidth=66,c.beginPath(),c.arc(n,r,224,0,Math.PI*2),c.stroke();let g={map:ot(s,!0),bumpMap:ot(a,!1),iridescenceThicknessMap:ot(l,!1)};return vt.set(i,g),g}function nc(i,e){let t=`bar-${i}-${e}`,n=vt.get(t);if(n)return n;let r=512,s=1024,[o,a]=st(r,s),[c,l]=st(r,s),[u,h]=st(r,s),d={GDM:{hi:"#fae084",mid:"#d4a12a",lo:"#93680e",ink:"#3b2602",sym:"AU",num:"79",mass:"196.97",denom:"500",pure:"999.9 FINE \xB7 24K"},PTM:{hi:"#f4f7fb",mid:"#bcc4cf",lo:"#7d8694",ink:"#1e242c",sym:"PT",num:"78",mass:"195.08",denom:"500",pure:"999.5 FINE \xB7 PT"},RSM:{hi:"#f3cab8",mid:"#c68f78",lo:"#8c5a46",ink:"#361d14",sym:"AR",num:"29/79",mass:"ALLOY",denom:"250",pure:"750 ROSE ALLOY"},SVM:{hi:"#eef2f6",mid:"#b9c1cc",lo:"#78808c",ink:"#1f252e",sym:"AG",num:"47",mass:"107.87",denom:"100",pure:"999.9 FINE \xB7 AG"},CPM:{hi:"#eba68c",mid:"#be7258",lo:"#7c412d",ink:"#2e140b",sym:"CU",num:"29",mass:"63.55",denom:"50",pure:"999.0 FINE \xB7 CU"}},f=d[i]||d.GDM,g=a.createLinearGradient(0,0,r,s);g.addColorStop(0,f.mid),g.addColorStop(.28,f.hi),g.addColorStop(.55,f.mid),g.addColorStop(.82,f.hi),g.addColorStop(1,f.lo),a.fillStyle=g,a.fillRect(0,0,r,s),h.fillStyle="#424242",h.fillRect(0,0,r,s),l.fillStyle="#787878",l.fillRect(0,0,r,s),a.strokeStyle=f.ink,a.lineWidth=4,a.strokeRect(20,20,r-40,s-40),a.lineWidth=1.6,a.strokeRect(32,32,r-64,s-64);let y=r/2,m=s*.44;if(e==="front"){a.save(),a.beginPath(),a.rect(36,36,r-72,s-72),a.clip();for(let v=0;v<64;v++){let _=v/64*Math.PI*2;a.strokeStyle=v%2===0?"rgba(255,255,255,0.24)":"rgba(30,18,2,0.16)",a.lineWidth=v%4===0?2.2:1,a.beginPath(),a.moveTo(y,m),a.lineTo(y+Math.cos(_)*680,m+Math.sin(_)*680),a.stroke(),l.strokeStyle=v%2===0?"#a8a8a8":"#585858",l.lineWidth=1.2,l.beginPath(),l.moveTo(y,m),l.lineTo(y+Math.cos(_)*680,m+Math.sin(_)*680),l.stroke()}for(let v=80;v<=340;v+=34)a.strokeStyle=v%68===0?"rgba(35,22,2,0.28)":"rgba(255,255,255,0.22)",a.lineWidth=1.8,a.beginPath(),a.arc(y,m,v,0,Math.PI*2),a.stroke();let x=(v,_,T,E,A,P)=>{v.strokeStyle=A,v.lineWidth=P,v.beginPath();for(let M=0;M<T;M++){let b=M*Math.PI*2/T+E,I=y+Math.cos(b)*_,F=m+Math.sin(b)*_;M===0?v.moveTo(I,F):v.lineTo(I,F)}v.closePath(),v.stroke()};x(a,186,6,-Math.PI/2,f.ink,4),x(a,162,6,-Math.PI/2,f.hi,3),x(a,134,6,0,f.ink,2.5),x(a,162,3,-Math.PI/2,f.ink,2.2),x(a,162,3,Math.PI/2,f.ink,2.2),x(l,186,6,-Math.PI/2,"#f0f0f0",5),x(l,134,6,0,"#e4e4e4",4),a.fillStyle="#0d0c0a",a.beginPath(),a.moveTo(y,m-86),a.lineTo(y+76,m+50),a.lineTo(y-76,m+50),a.closePath(),a.fill(),a.strokeStyle=f.hi,a.lineWidth=4,a.stroke(),a.strokeStyle=f.hi,a.lineWidth=2,a.beginPath(),a.moveTo(y,m+28),a.lineTo(y+28,m-22),a.lineTo(y-28,m-22),a.closePath(),a.stroke(),a.restore(),a.fillStyle=f.ink,a.font="800 32px Inter, system-ui, sans-serif",a.textAlign="center",a.fillText("AUREX RESERVE",y,98),a.font="600 18px Inter, system-ui, sans-serif",a.fillText(f.pure,y,130),a.textAlign="left",a.fillStyle="rgba(20,14,4,0.86)",a.fillRect(52,s-300,124,210),a.fillStyle=f.hi,a.font="800 44px Inter, system-ui, sans-serif",a.fillText(f.sym,72,s-238),a.font='600 20px "JetBrains Mono", monospace',a.fillText(`NO. ${f.num}`,72,s-196),a.fillText(f.mass,72,s-166),a.font="600 15px Inter, system-ui, sans-serif",a.fillText("ASSAYED",72,s-126),a.fillText("2026",72,s-106),a.textAlign="right",a.fillStyle=f.ink,a.font="900 112px Inter, system-ui, sans-serif",a.fillText(f.denom,r-52,s-168),a.font="700 24px Inter, system-ui, sans-serif",a.fillText("PIXEL COIN EQ.",r-54,s-124),a.font='600 18px "JetBrains Mono", monospace',a.fillText(`SN\xB7AX-${i}-0042`,r-54,s-94),a.textAlign="left"}else{h.fillStyle="#7c7c7c",h.fillRect(0,0,r,s),a.strokeStyle="rgba(28,18,4,0.22)",a.lineWidth=2;for(let x=-s;x<r+s;x+=24)a.beginPath(),a.moveTo(x,36),a.lineTo(x+s,s-36),a.stroke(),a.beginPath(),a.moveTo(x,s-36),a.lineTo(x+s,36),a.stroke();a.fillStyle="#12100d",a.fillRect(96,s/2-140,r-192,280),a.strokeStyle=f.hi,a.lineWidth=4,a.strokeRect(96,s/2-140,r-192,280),a.fillStyle=f.hi,a.textAlign="center",a.font="800 32px Inter, system-ui, sans-serif",a.fillText("ASSAY CERT",y,s/2-64),a.font='600 20px "JetBrains Mono", monospace',a.fillText(f.pure,y,s/2-16),a.fillText(`${os[i].barBundleSize??5} \xD7 ${i} = ${f.denom} PXC`,y,s/2+24),a.fillText("FIXED RESERVE",y,s/2+68),a.fillText("VERIFIED \xB7 2026",y,s/2+104),a.textAlign="left"}let p={map:ot(o,!0),bumpMap:ot(c,!1),roughnessMap:ot(u,!1)};return vt.set(t,p),p}function _u(i){let e=`hex-${i}`,t=vt.get(e);if(t)return t;let n=512,r=n/2,s=n/2,[o,a]=st(n,n),[c,l]=st(n,n),[u,h]=st(n,n),d=i==="CPM"?{hi:"#e39a82",mid:"#ba7058",lo:"#7d4330",ink:"#462115"}:i==="SVM"?{hi:"#edf1f6",mid:"#b7c0cc",lo:"#7a838f",ink:"#2d333c"}:{hi:"#efd2b0",mid:"#cbb08c",lo:"#8c7455",ink:"#42331f"},f=a.createLinearGradient(0,0,n,n);f.addColorStop(0,d.hi),f.addColorStop(.5,d.mid),f.addColorStop(1,d.lo),a.fillStyle=f,a.fillRect(0,0,n,n);let g=gn(i.charCodeAt(0)*97);for(let x=0;x<600;x++){let v=g()*n;a.fillStyle=g()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",a.fillRect(0,v,n,1.5)}h.fillStyle="#5c5c5c",h.fillRect(0,0,n,n),l.fillStyle="#6c6c6c",l.fillRect(0,0,n,n);let y=(x,v,_,T,E)=>{x.strokeStyle=T,x.lineWidth=E,x.beginPath(),[[r-v*.54,s-_],[r+v*.54,s-_],[r+v,s],[r+v*.54,s+_],[r-v*.54,s+_],[r-v,s]].forEach(([P,M],b)=>b===0?x.moveTo(P,M):x.lineTo(P,M)),x.closePath(),x.stroke()};y(a,214,178,d.hi,18),y(a,194,160,d.ink,5),y(a,172,140,d.hi,3),y(l,214,178,"#f0f0f0",22),y(h,214,178,"#282828",20);let m=(x,v)=>{x.fillStyle=v,x.fillRect(r-58,s-62,18,124),x.fillRect(r-9,s-78,18,156),x.fillRect(r+40,s-62,18,124),x.strokeStyle=v,x.lineWidth=14,x.beginPath(),x.arc(r,s,44,0,Math.PI*2),x.stroke()};m(a,"rgba(20,12,8,0.42)"),a.save(),a.translate(-3,-3),m(a,d.hi),a.restore(),m(l,"#ffffff"),m(h,"#1e1e1e");let p={map:ot(o,!0),bumpMap:ot(c,!1),roughnessMap:ot(u,!1)};return vt.set(e,p),p}var xo=[[-.3,.98],[.52,.98],[1,.34],[.3,-.98],[-.52,-.98],[-1,-.34]];function go(i,e,t,n,r,s){let o=xo.map(([c,l])=>[e+c*n,t-l*r]),a=o.length;i.beginPath();for(let c=0;c<a;c++){let l=o[(c+a-1)%a],u=o[c],h=o[(c+1)%a],d=l[0]-u[0],f=l[1]-u[1],g=Math.hypot(d,f)||1,y=h[0]-u[0],m=h[1]-u[1],p=Math.hypot(y,m)||1,x=u[0]+d/g*s,v=u[1]+f/g*s,_=u[0]+y/p*s,T=u[1]+m/p*s;c===0?i.moveTo(x,v):i.lineTo(x,v),i.quadraticCurveTo(u[0],u[1],_,T)}i.closePath()}function ic(i){let e=`jade-coin-detail-${i}`,t=vt.get(e);if(t)return t.map;let n=512,r=n/2,s=n/2,[o,a]=st(n,n);a.fillStyle="rgb(96, 175, 195)",a.fillRect(0,0,n,n);let c=gn(i==="front"?911:912);for(let h=0;h<4200;h++){let d=c()*Math.PI*2,f=88+c()*124;a.fillStyle=c()>.5?"rgba(130,190,200,0.22)":"rgba(72,150,180,0.22)",a.fillRect(r+Math.cos(d)*f,s+Math.sin(d)*f,2,2)}a.strokeStyle="rgb(238, 18, 0)",a.lineWidth=44,a.beginPath(),a.arc(r,s,232,0,Math.PI*2),a.stroke(),a.strokeStyle="rgb(34, 210, 235)",a.lineWidth=8,a.beginPath(),a.arc(r,s,206,0,Math.PI*2),a.stroke(),a.strokeStyle="rgb(218, 28, 0)",a.lineWidth=6,a.beginPath(),a.arc(r,s,192,0,Math.PI*2),a.stroke();let l=164;if(a.strokeStyle="rgb(240, 18, 0)",a.lineWidth=20,a.strokeRect(r-l/2,s-l/2,l,l),a.strokeStyle="rgb(38, 200, 225)",a.lineWidth=5,a.strokeRect(r-l/2-12,s-l/2-12,l+24,l+24),i==="front"){let h=(d,f,g)=>{a.save(),a.translate(d,f),a.strokeStyle="rgb(248, 12, 0)",a.lineWidth=10,a.lineCap="square",a.lineJoin="miter",g===0?(a.beginPath(),a.moveTo(-22,-14),a.lineTo(0,-28),a.lineTo(22,-14),a.moveTo(-18,8),a.lineTo(18,8),a.moveTo(0,-26),a.lineTo(0,24),a.stroke()):g===1?(a.strokeRect(-20,-20,40,40),a.beginPath(),a.moveTo(-8,0),a.lineTo(8,0),a.moveTo(0,-8),a.lineTo(0,8),a.stroke()):g===2?(a.beginPath(),a.moveTo(-22,-18),a.lineTo(22,-18),a.moveTo(-14,0),a.lineTo(14,0),a.moveTo(-24,18),a.lineTo(24,18),a.stroke()):(a.beginPath(),a.arc(0,0,20,0,Math.PI*2),a.moveTo(0,-20),a.lineTo(0,20),a.stroke()),a.restore()};h(r,114,0),h(n-114,s,1),h(r,n-114,2),h(114,s,3)}else{a.strokeStyle="rgb(242, 16, 0)",a.lineWidth=12,a.lineCap="round";for(let h of[0,Math.PI])a.beginPath(),a.arc(r,s,142,h-1.05,h+.95),a.stroke(),a.beginPath(),a.arc(r,s,164,h-.62,h+.58),a.stroke()}let u=ot(o,!1);return vt.set(e,{map:u}),u}function bu(){let i="hex-jade-detail",e=vt.get(i);if(e)return e.map;let t=512,n=680,r=t/2,s=n/2,o=250,a=332,[c,l]=st(t,n);l.fillStyle="rgb(232, 18, 0)",l.fillRect(0,0,t,n),go(l,r,s,o*.91,a*.92,24),l.fillStyle="rgb(38, 200, 228)",l.fill(),go(l,r,s,o*.875,a*.89,21),l.fillStyle="rgb(228, 20, 0)",l.fill(),go(l,r,s,o*.835,a*.855,18),l.fillStyle="rgb(88, 186, 205)",l.fill(),l.save(),go(l,r,s,o*.83,a*.85,17),l.clip(),l.strokeStyle="rgba(118, 202, 216, 0.22)",l.lineWidth=1.4;for(let f=-n;f<t+n;f+=9)l.beginPath(),l.moveTo(f,0),l.lineTo(f+n*.45,n),l.stroke(),l.beginPath(),l.moveTo(f,n),l.lineTo(f+n*.45,0),l.stroke();l.restore(),l.save(),l.strokeStyle="rgb(248, 10, 0)",l.lineWidth=8,l.lineCap="square",l.lineJoin="miter";let u=s-a*.72,h=r-o*.22;l.beginPath(),l.moveTo(h,u+16),l.lineTo(h+16,u-14),l.lineTo(h+32,u+16),l.moveTo(h+46,u-14),l.lineTo(h+46,u+14),l.lineTo(h+72,u+14),l.lineTo(h+72,u-14),l.moveTo(h+88,u-14),l.lineTo(h+114,u-14),l.lineTo(h+100,u+16),l.moveTo(h+128,u-14),l.lineTo(h+128,u+16),l.moveTo(h+128,u),l.lineTo(h+150,u),l.moveTo(h+162,u-14),l.lineTo(h+186,u+16),l.moveTo(h+186,u-14),l.lineTo(h+162,u+16),l.stroke(),l.restore(),l.save(),l.translate(r+o*.56,s-a*.08),l.rotate(Math.atan2(a*1.32,-o*.7)-Math.PI*.5),l.strokeStyle="rgb(248, 10, 0)",l.lineWidth=9,l.lineCap="square",l.lineJoin="miter",l.beginPath(),l.moveTo(-24,-76),l.lineTo(24,-76),l.lineTo(0,-34),l.closePath(),l.stroke(),l.beginPath(),l.moveTo(-22,-16),l.lineTo(22,-16),l.lineTo(10,18),l.lineTo(-10,18),l.closePath(),l.stroke(),l.beginPath(),l.moveTo(-20,42),l.lineTo(22,42),l.moveTo(-14,62),l.lineTo(16,62),l.moveTo(-20,82),l.lineTo(22,82),l.moveTo(-20,42),l.lineTo(-20,82),l.stroke(),l.restore();let d=ot(c,!1);return vt.set(i,{map:d}),d}function yo(i,e,t){let n=new at,r=-i/2,s=-e/2,o=Math.min(t,i/2,e/2);return n.moveTo(r+o,s),n.lineTo(r+i-o,s),n.quadraticCurveTo(r+i,s,r+i,s+o),n.lineTo(r+i,s+e-o),n.quadraticCurveTo(r+i,s+e,r+i-o,s+e),n.lineTo(r+o,s+e),n.quadraticCurveTo(r,s+e,r,s+e-o),n.lineTo(r,s+o),n.quadraticCurveTo(r,s,r+o,s),n}function gr(i,e,t){let n=i.attributes.position,r=new Float32Array(n.count*2);for(let s=0;s<n.count;s++)r[s*2]=n.getX(s)/e+.5,r[s*2+1]=n.getY(s)/t+.5;i.setAttribute("uv",new bt(r,2))}function Gg(i,e,t=.045){let n=[[-i*.54,-e],[i*.54,-e],[i,0],[i*.54,e],[-i*.54,e],[-i,0]],r=new at,s=n.length;for(let o=0;o<s;o++){let a=n[(o+s-1)%s],c=n[o],l=n[(o+1)%s],u=a[0]-c[0],h=a[1]-c[1],d=Math.hypot(u,h)||1,f=l[0]-c[0],g=l[1]-c[1],y=Math.hypot(f,g)||1,m=c[0]+u/d*t,p=c[1]+h/d*t,x=c[0]+f/y*t,v=c[1]+g/y*t;o===0?r.moveTo(m,p):r.lineTo(m,p),r.quadraticCurveTo(c[0],c[1],x,v)}return r.closePath(),r}function Tu(i,e,t={}){let n=new Qe,r=i.orientation==="portrait",s=r?2.12:3.37,o=r?3.37:2.12,a=.16,c=e==="tungsten-brushed"||e==="tungsten-dlc",l=e==="carbon-weave"||e==="carbon-forge",u=e==="jade-stone",h=c?.056:u?.048:.044,d=c?.015:.012,f=c?.014:.012,g=!!t.revealed,y=!!t.frozen,m=e==="apex-monolith"?15265269:e==="tungsten-brushed"?13357788:e==="tungsten-dlc"?8160660:e==="stealth-matte"?9213347:l?6779522:e==="aurum-gold"?15055180:e==="metal-gold"?14468214:e==="metal-silver"?13949666:e==="metal-rose"?14132110:e==="ember-glass"?11029530:e==="jade-aurora"?1483630:4541012,p=yo(s-d*2,o-d*2,a),x=new Je(p,{depth:h,bevelEnabled:!0,bevelThickness:f,bevelSize:d,bevelSegments:u?4:3,curveSegments:16});x.translate(0,0,-h/2);let v;if(u){let V=rn({isEdge:!0,veinScale:1.7,edgeBoost:1.35,roughness:.1,frozen:y});V.userData.isJadeShader=!0,v=V}else v=new qe({color:m,metalness:e==="apex-monolith"||e.startsWith("metal-")||e==="aurum-gold"||c||e==="stealth-matte"?.95:.82,roughness:e==="apex-monolith"||e==="tungsten-brushed"?.15:.25,clearcoat:.42});let _=new Z(x,v);_.castShadow=!0,_.receiveShadow=!0,n.add(_);let T=h/2+f+.002,E=yo(s-.018,o-.018,a-.008),A=new Ht(E,18);gr(A,s-.018,o-.018);let P;if(e==="jade-aurora"||u){if(u){let re=rn({veinScale:1.55,edgeBoost:1.18,roughness:.11,frozen:y});re.userData.isJadeShader=!0;let fe=new Z(A,re);fe.position.z=T,n.add(fe)}else{P=pu(),P.uniforms.uFrozen.value=y?1:0;let re=new Z(A,P);re.position.z=T,n.add(re)}let V=new qe({color:16777215,transparent:!0,opacity:u?.1:.08,metalness:.08,roughness:.06,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1}),O=new Z(A.clone(),V);O.position.z=T+.0012,O.renderOrder=1,n.add(O);let $=ec(i,e,g),k=new Xt({map:$.map,transparent:!0,depthWrite:!1}),ee=new Z(A.clone(),k);ee.position.z=T+.0024,ee.renderOrder=2,n.add(ee)}else{let V=ec(i,e,g),O=e.startsWith("metal-"),$=e==="aurum-gold",k=e==="apex-monolith",ee=e==="stealth-matte",re=new qe({map:V.map,roughnessMap:V.roughnessMap,bumpMap:V.bumpMap,bumpScale:l?e==="carbon-weave"?.011:.008:c?.007:O?.004:ee?.0028:k?.01:.003,metalness:O||c?.94:$?.92:k?.65:l?.44:ee?.36:.35,roughness:O?.28:c?e==="tungsten-dlc"?.3:.24:$?.32:l?.42:ee?.68:k?.35:.65,clearcoat:l?1:k?.95:e==="ember-glass"?.85:O?.25:c?.2:.14,clearcoatRoughness:l?.05:k?.06:ee?.32:.14,color:y?10868991:16777215});O?(re.anisotropy=.95,re.anisotropyMap=cs(),re.bumpMap=hs()):$||e==="aurum-carbon"||c?(re.anisotropy=c?.82:$?.65:.2,re.bumpMap=vo()):l&&e==="carbon-weave"&&(re.anisotropy=.35);let fe=new Z(A,re);fe.position.z=T,n.add(fe)}let b=ho(u||e==="jade-aurora"?8320452:e==="aurum-gold"||e==="metal-gold"?16244628:e==="metal-rose"?15909552:e==="ember-glass"?16754260:15134456,r),I=new Z(A.clone(),b);I.position.z=T+.0034,I.renderOrder=3,n.add(I);let F=new Ht(E,18);gr(F,s-.018,o-.018),F.rotateY(Math.PI);let B=vu(i,e,g);if(u){let V=rn({veinScale:1.55,edgeBoost:1.15,roughness:.12,frozen:y});V.userData.isJadeShader=!0;let O=new Z(F,V);O.position.z=-T,n.add(O);let $=new Xt({map:B,transparent:!0,depthWrite:!1}),k=new Z(F.clone(),$);k.position.z=-T-.0018,k.renderOrder=2,n.add(k)}else{let V=new qe({map:B,metalness:e.startsWith("metal-")||e==="aurum-gold"||c?.72:.34,roughness:.44,clearcoat:l?.75:.25,color:y?10868991:16777215}),O=new Z(F,V);O.position.z=-T,n.add(O)}if(e==="stealth-matte"||e==="jade-aurora"||u||l||c||e==="aurum-gold"||e==="aurum-carbon"){let V=u||e==="aurum-gold"||e==="aurum-carbon",O=.42,$=.32,k=new qt(O,$,.012),ee=new qe({map:gu(V),metalness:.94,roughness:.24,clearcoat:.3}),re=new Z(k,ee);r?re.position.set(0,.18,T+.008):re.position.set(-1.14,.11,T+.008),n.add(re)}if(y){let V=new Xt({color:8246268,transparent:!0,opacity:.22,wireframe:!1}),O=new Z(A.clone(),V);O.position.z=T+.005,n.add(O)}return{group:n,auroraMaterial:P,sheenMaterial:b}}function Vg(i=.42,e=.085){let t=new Qe,n=i*.305,r=new at;r.absarc(0,0,i,0,Math.PI*2,!1);let s=new Jt;s.moveTo(-n,-n),s.lineTo(n,-n),s.lineTo(n,n),s.lineTo(-n,n),s.closePath(),r.holes.push(s);let o=e*.18,a=Math.max(.01,e-o*2),c=new Je(r,{depth:a,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.8,bevelSegments:2,curveSegments:40});c.translate(0,0,-a/2);let l=new qe({color:14267740,metalness:.9,roughness:.32}),u=new Z(c,l);u.rotation.x=-Math.PI/2,t.add(u);let h=tc("front"),d=tc("back"),f=new Ht(r,40);gr(f,i*2,i*2);let g=f.clone();g.rotateY(Math.PI);let y=x=>new qe({map:x.map,bumpMap:x.bumpMap,bumpScale:.018,roughnessMap:x.roughnessMap,metalness:.88,roughness:.42}),m=new Z(f,y(h));m.rotation.x=-Math.PI/2,m.position.y=e/2+.002,t.add(m);let p=new Z(g,y(d));return p.rotation.x=-Math.PI/2,p.position.y=-e/2-.002,t.add(p),t}function Mu(i,e=.48,t=.092){let n=new Qe,r=i==="gold",s=xu(i),o=new $t(e,e,t,64,1,!0),a=new qe({color:r?15911260:15067632,metalness:.96,roughness:.22,bumpMap:Ql(),bumpScale:.022});n.add(new Z(o,a));let c=new Mn(e-.016,.018,10,64),l=new qe({color:r?16769154:16777215,metalness:.98,roughness:.1}),u=new Z(c,l);u.rotation.x=Math.PI/2,u.position.y=t/2,n.add(u);let h=u.clone();h.position.y=-t/2,n.add(h);let d=new Hn(e-.006,64),f=new qe({map:s.map,bumpMap:s.bumpMap,bumpScale:.022,roughnessMap:s.roughnessMap,metalness:.95,roughness:.26,anisotropy:.85,anisotropyMap:cs()}),g=new Z(d,f);g.rotation.x=-Math.PI/2,g.position.y=t/2+.001,n.add(g);let y=new Z(d.clone(),f);return y.rotation.x=Math.PI/2,y.position.y=-t/2-.001,n.add(y),n}function Wg(i=.52,e=.1){let t=new Qe,n=yu(),r=new $t(i,i,e,64,1,!0),s=new qe({color:15190134,metalness:.95,roughness:.22,bumpMap:Ql(),bumpScale:.024});t.add(new Z(r,s));let o=new Mn(i-.014,.018,10,64),a=new qe({color:15915410,metalness:.96,roughness:.16}),c=new Z(o,a);c.rotation.x=Math.PI/2,c.position.y=e/2,t.add(c);let l=c.clone();l.position.y=-e/2,t.add(l);let u=new Hn(i-.005,64),h=new qe({map:n.map,bumpMap:n.bumpMap,bumpScale:.02,metalness:.92,roughness:.14,clearcoat:1,clearcoatRoughness:.03,iridescence:1,iridescenceIOR:1.42,iridescenceThicknessRange:[180,740],iridescenceThicknessMap:n.iridescenceThicknessMap}),d=new Z(u,h);d.rotation.x=-Math.PI/2,d.position.y=e/2+.001,t.add(d);let f=new Z(u.clone(),h);f.rotation.x=Math.PI/2,f.position.y=-e/2-.001,t.add(f);let g=new Qn(i*.068,0),y=new qe({color:1108090,emissive:351794,emissiveIntensity:.8,metalness:.1,roughness:.05,clearcoat:1,flatShading:!0}),m=i*.875;for(let p=0;p<8;p++){let x=p/8*Math.PI*2,v=Math.cos(x)*m,_=Math.sin(x)*m,T=new Z(g,y);T.position.set(v,e/2+.012,_),T.scale.set(1,.55,1),t.add(T);let E=T.clone();E.position.y=-e/2-.012,t.add(E)}return t}function Xg(i,e=.72,t=1.44,n=.065){let r=new Qe,s=yo(e-.02,t-.02,.035),o=.014,a=new Je(s,{depth:Math.max(.01,n-o*2),bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:8});a.translate(0,0,-(n-o*2)/2);let c=os[i],l=new qe({color:new _e(c.color).offsetHSL(0,.06,.1),metalness:.96,roughness:.16});r.add(new Z(a,l));let u=nc(i,"front"),h=nc(i,"back"),d=new pn(e-.018,t-.018),f=new qe({map:u.map,bumpMap:u.bumpMap,bumpScale:.016,roughnessMap:u.roughnessMap,metalness:.94,roughness:.24,clearcoat:.45,clearcoatRoughness:.12}),g=new Z(d,f);g.position.z=n/2+.002,r.add(g);let y=new qe({map:h.map,bumpMap:h.bumpMap,bumpScale:.012,roughnessMap:h.roughnessMap,metalness:.9,roughness:.34}),m=new Z(d.clone(),y);return m.rotation.y=Math.PI,m.position.z=-n/2-.002,r.add(m),r}function Su(i,e,t=.048){let n=xo.map(([o,a])=>[o*i,a*e]),r=new at,s=n.length;for(let o=0;o<s;o++){let a=n[(o+s-1)%s],c=n[o],l=n[(o+1)%s],u=a[0]-c[0],h=a[1]-c[1],d=Math.hypot(u,h)||1,f=l[0]-c[0],g=l[1]-c[1],y=Math.hypot(f,g)||1,m=c[0]+u/d*t,p=c[1]+h/d*t,x=c[0]+f/y*t,v=c[1]+g/y*t;o===0?r.moveTo(m,p):r.lineTo(m,p),r.quadraticCurveTo(c[0],c[1],x,v)}return r.closePath(),r}function qg(i=.45,e=.105){let t=new Qe,n=i*.295,r=new at;r.absarc(0,0,i,0,Math.PI*2,!1);let s=new Jt;s.moveTo(-n,-n),s.lineTo(n,-n),s.lineTo(n,n),s.lineTo(-n,n),s.closePath(),r.holes.push(s);let o=e*.22,a=Math.max(.012,e-o*2),c=new Je(r,{depth:a,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.88,bevelSegments:4,curveSegments:44});c.translate(0,0,-a/2);let l=rn({isEdge:!0,veinScale:4.1,edgeBoost:1.38,roughness:.1});l.userData.isJadeShader=!0;let u=new Z(c,l);u.rotation.x=-Math.PI/2,t.add(u);let h=new Ht(r,44);gr(h,i*2,i*2);let d=h.clone();d.rotateY(Math.PI);let f=rn({detailMap:ic("front"),veinScale:4.1,edgeBoost:1.24,roughness:.11});f.userData.isJadeShader=!0;let g=new Z(h,f);g.rotation.x=-Math.PI/2,g.position.y=e/2+.002,t.add(g);let y=rn({detailMap:ic("back"),veinScale:4.1,edgeBoost:1.24,roughness:.11});y.userData.isJadeShader=!0;let m=new Z(d,y);m.rotation.x=-Math.PI/2,m.position.y=-e/2-.002,t.add(m);let p=rn({isEdge:!0,veinScale:4.5,edgeBoost:1.48,roughness:.07,midColor:1489010,glowColor:6485940});p.userData.isJadeShader=!0;let x=new Mn(i*.905,.022,10,56),v=yo(n*2.38,n*2.38,.02),_=new Jt,T=n*1.98;_.moveTo(-T/2,-T/2),_.lineTo(T/2,-T/2),_.lineTo(T/2,T/2),_.lineTo(-T/2,T/2),_.closePath(),v.holes.push(_);let E=new Je(v,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2});for(let A of[1,-1]){let P=new Z(x,p);P.rotation.x=Math.PI/2,P.position.y=A*(e/2+.006),t.add(P);let M=new Z(E,p);M.rotation.x=-Math.PI/2,M.position.y=A>0?e/2:-e/2-.012,t.add(M)}return t}function Yg(i=.39,e=.52,t=.115){let n=new Qe,r=Su(i,e,.048),s=.026,o=Math.max(.014,t-s*2),a=new Je(r,{depth:o,bevelEnabled:!0,bevelThickness:s,bevelSize:s*.92,bevelSegments:3,curveSegments:10});a.translate(0,0,-o/2);let c=rn({isEdge:!0,veinScale:3.6,edgeBoost:1.42,roughness:.09,deepColor:407590,midColor:1225326,glowColor:6289330});c.userData.isJadeShader=!0;let l=new Z(a,c);l.rotation.x=-Math.PI/2,n.add(l);let u=new Ht(r,10);gr(u,i*2,e*2);let h=u.clone(),d=h.getIndex();if(d){for(let q=0;q<d.count;q+=3){let G=d.getX(q+1);d.setX(q+1,d.getX(q+2)),d.setX(q+2,G)}d.needsUpdate=!0}let f=h.attributes.normal;for(let q=0;q<f.count;q++)f.setXYZ(q,-f.getX(q),-f.getY(q),-f.getZ(q));f.needsUpdate=!0;let g=rn({detailMap:bu(),veinScale:3.4,edgeBoost:1.25,roughness:.13,deepColor:407076,midColor:1091687,glowColor:5698989});g.userData.isJadeShader=!0;let y=new Z(u,g);y.rotation.x=-Math.PI/2,y.position.y=t/2+.002,n.add(y);let m=new Z(h,g);m.rotation.x=-Math.PI/2,m.position.y=-t/2-.002,n.add(m);let p=rn({isEdge:!0,veinScale:4,edgeBoost:1.52,roughness:.07,deepColor:675124,midColor:1754234,glowColor:7797182,veinColor:14221296});p.userData.isJadeShader=!0;let x={depth:.011,bevelEnabled:!0,bevelThickness:.005,bevelSize:.004,bevelSegments:2,curveSegments:16},v=Su(i*.96,e*.965,.042),_=xo.map(([q,G])=>[q*i*.875,G*e*.89]),T=new Jt;for(let q=0;q<_.length;q++){let G=_[(q+5)%6],C=_[q],ie=_[(q+1)%6],Q=Math.hypot(G[0]-C[0],G[1]-C[1])||1,ue=Math.hypot(ie[0]-C[0],ie[1]-C[1])||1,se=.032,Ie=C[0]+(G[0]-C[0])/Q*se,me=C[1]+(G[1]-C[1])/Q*se,R=C[0]+(ie[0]-C[0])/ue*se,S=C[1]+(ie[1]-C[1])/ue*se;q===0?T.moveTo(Ie,me):T.lineTo(Ie,me),T.quadraticCurveTo(C[0],C[1],R,S)}T.closePath(),v.holes.push(T);let E=new Je(v,x),A=Math.atan2(1.32*e,.7*i)-Math.PI/2,P=(q,G,C,ie,Q)=>{let ue=new at;return ue.moveTo(q,C),ue.lineTo(q+G,C),ue.lineTo(q+G,ie+Q),ue.lineTo(q+G*.52,ie+Math.max(Q,.032)),ue.lineTo(q,ie-Q*.65),ue.closePath(),ue},M=new Je(P(-.185,.048,-.22,.145,.022),x),b=new Je(P(-.108,.052,-.22,.255,.028),x),I=new Je(P(-.028,.044,-.22,.075,-.026),x),F=new at;F.moveTo(-.265,-.225),F.lineTo(.21,-.225),F.lineTo(.21,-.188),F.lineTo(-.245,-.188),F.closePath();let B=new Je(F,x),H=new at,V=.258,O=.228,$=-.07,k=-.295,ee=Math.PI*.78,re=Math.PI*.22;H.absarc($,k,V,ee,re,!0),H.absarc($,k,O,re,ee,!1),H.closePath();let fe=new Je(H,x),Pe=.125,Xe=-.082,J=new at;J.absarc(Pe,Xe,.078,0,Math.PI*2,!1);let le=new Jt;le.absarc(Pe,Xe,.048,0,Math.PI*2,!0),J.holes.push(le);let Se=new Je(J,x),ae=new at;ae.moveTo(Pe-.018,-.205),ae.lineTo(Pe+.018,-.205),ae.lineTo(Pe+.018,Xe-.068),ae.lineTo(Pe-.018,Xe-.068),ae.closePath();let Ae=new Je(ae,x),Ue=()=>{let q=new Qe;q.add(new Z(E,p));let G=new Qe;return G.rotation.z=A,G.position.set(.01,-.025,0),G.add(new Z(M,p)),G.add(new Z(b,p)),G.add(new Z(I,p)),G.add(new Z(B,p)),G.add(new Z(fe,p)),G.add(new Z(Se,p)),G.add(new Z(Ae,p)),q.add(G),q},Re=Ue();Re.rotation.x=-Math.PI/2,Re.position.y=t/2+.002,n.add(Re);let ze=Ue();return ze.rotation.x=-Math.PI/2,ze.position.y=-t/2-.013,n.add(ze),n}function Jg(i,e=.48,t=.39,n=.095){let r=new Qe,s=Gg(e,t,.045),o=.022,a=new Je(s,{depth:Math.max(.01,n-o*2),bevelEnabled:!0,bevelThickness:o,bevelSize:o*.9,bevelSegments:2,curveSegments:8});a.translate(0,0,-(n-o*2)/2);let c=i==="CPM"?13138528:i==="SVM"?13160666:14072469,l=new qe({color:c,metalness:.92,roughness:.28}),u=new Z(a,l);u.rotation.x=-Math.PI/2,r.add(u);let h=_u(i),d=new Ht(s,8);gr(d,e*2,t*2);let f=new qe({map:h.map,bumpMap:h.bumpMap,bumpScale:.022,roughnessMap:h.roughnessMap,metalness:.92,roughness:.3}),g=new Z(d,f);g.rotation.x=-Math.PI/2,g.position.y=n/2+.002,r.add(g);let y=new Z(d.clone(),f);return y.rotation.x=Math.PI/2,y.position.y=-n/2-.002,r.add(y),r}function $g(i,e=.42){let t=new Qe,n,r=15897124,s=9058304,o=.06,a=.1,c=.25;if(i==="AMB")n=new Qn(e,1),n.scale(1.05,.72,.92),r=16751135,s=10239488,o=.07,c=.18;else if(i==="JDE"){let h=new $t(e*.62,e*.98,e*.52,8),d=new yi(e*.98,e*.42,8);d.rotateX(Math.PI),d.translate(0,-e*.47,0);let f=rn({veinScale:5.2,edgeBoost:1.4,roughness:.09});return f.userData.isJadeShader=!0,t.add(new Z(h,f)),t.add(new Z(d,f)),t}else if(i==="SPH")n=new $t(e*.68,e*.96,e*.68,8),n.scale(.88,1,1.18),r=2450411,s=730478,o=.04,a=.14,c=.35;else{let h=new $t(e*.58,e*.98,e*.34,10);h.translate(0,e*.17,0);let d=new yi(e*.98,e*.66,10);d.rotateX(Math.PI),d.translate(0,-e*.33,0);let f=new qe({color:15736388,emissive:7341594,emissiveIntensity:.72,metalness:.12,roughness:.04,clearcoat:1,clearcoatRoughness:.015,reflectivity:1,ior:1.77,iridescence:.32,flatShading:!0});return t.add(new Z(h,f)),t.add(new Z(d,f)),t}let l=new qe({color:r,emissive:s,emissiveIntensity:.68,metalness:a,roughness:o,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,ior:1.72,iridescence:c,flatShading:!0}),u=new Z(n,l);if(t.add(u),i==="SPH"){let h=new yi(e*.98,e*.42,8);h.rotateX(Math.PI),h.scale(.88,1,1.18),h.translate(0,-e*.54,0),t.add(new Z(h,l))}return t}function ki(i,e=!1,t=1){let n;if(e&&os[i].barBundleSize)n=Xg(i);else switch(i){case"PXC":n=Vg();break;case"JDC":n=qg();break;case"JDX":n=Yg();break;case"CPM":case"SVM":case"RSM":n=Jg(i);break;case"PTM":n=Mu("platinum");break;case"GDM":n=Mu("gold");break;case"OPL":n=Wg();break;default:n=$g(i);break}return n.scale.setScalar(t),n}function Eu(i){let e=new Set,t=new Set;i.traverse(n=>{if(n instanceof Z){n.geometry&&!e.has(n.geometry)&&(e.add(n.geometry),n.geometry.dispose());let r=Array.isArray(n.material)?n.material:[n.material];for(let s of r)s&&!t.has(s)&&(t.add(s),s.dispose())}})}var Zg=[{id:"chip-jade-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:0,category:"hex-chips",name:"Jade Hex Chip",shortName:"Jade Hex",subtitle:"Imperial Nephrite \xB7 Gold Hex Frame",gemFormula:"NaAlSi\u2082O\u2086",pxValue:150,usdPrice:1.5,badge:"150 PX",serial:"HX-JD15",accentHex:"#47e39c",ambientHex:"#25a86d",rimHex:"#dfc172",inkHex:"rgba(255, 240, 196, 0.92)",swatchCss:"radial-gradient(circle at 32% 30%, #8bf2bc 0%, #248056 54%, #0d3624 100%)",specLine:"150 PX Value \xB7 Chamfered Hex Ingot \xB7 Translucent Imperial Jade & 24K Gold Frame",description:"Elongated chamfered hexagonal credit ingot carved from translucent imperial nephrite jade with milky celadon mineral veining and a 24K gold bevel collar.",highlights:[{label:"Unit Value",value:"150 PX ($1.50)"},{label:"Gemstone Core",value:"Imperial Nephrite Jade (NaAlSi\u2082O\u2086)"},{label:"Form Factor",value:"Chamfered Hexagonal Ingot \xB7 Gold Rim"},{label:"Vault Stacking",value:"Interlocking Gem Hex Columns"}]},{id:"chip-emerald-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:1,category:"hex-chips",name:"Emerald Hex Chip",shortName:"Emerald Hex",subtitle:"Refractive Beryl \xB7 IOR 1.58 Crystal",gemFormula:"Be\u2083Al\u2082Si\u2086O\u2081\u2088",pxValue:300,usdPrice:3,badge:"300 PX",serial:"HX-EM30",accentHex:"#18e67e",ambientHex:"#0cc969",rimHex:"#68e8a8",inkHex:"rgba(232, 255, 244, 0.94)",swatchCss:"linear-gradient(135deg, #052e1a 0%, #0db860 36%, #033d20 64%, #39ff9c 100%)",specLine:"300 PX Value \xB7 Chamfered Hex Ingot \xB7 Optical Snell-Refractive Beryl Emerald",description:"Precision-cut hexagonal emerald ingot displaying multi-depth internal step-cut refraction planes, Beer-Lambert optical absorption, and vitreous mirror clearcoat.",highlights:[{label:"Unit Value",value:"300 PX ($3.00)"},{label:"Gemstone Core",value:"Refractive Beryl Emerald (Be\u2083Al\u2082Si\u2086O\u2081\u2088)"},{label:"Optics",value:"IOR 1.58 Snell Dispersion & Pavilion Depth"},{label:"Vault Stacking",value:"Interlocking Gem Hex Columns"}]},{id:"chip-ruby-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:2,category:"hex-chips",name:"Ruby Hex Chip",shortName:"Ruby Hex",subtitle:"Pigeon-Blood Corundum \xB7 IOR 1.77",gemFormula:"Al\u2082O\u2083:Cr",pxValue:750,usdPrice:7.5,badge:"750 PX",serial:"HX-RB75",accentHex:"#ff3b5c",ambientHex:"#c9183a",rimHex:"#e3a698",inkHex:"rgba(255, 232, 236, 0.94)",swatchCss:"linear-gradient(135deg, #3b0410 0%, #d9163d 42%, #4a0513 70%, #ff5c78 100%)",specLine:"750 PX Value \xB7 Chamfered Hex Ingot \xB7 Refractive Pigeon-Blood Corundum Ruby",description:"High-value crimson corundum hexagonal ingot engineered with high-IOR Snell refraction, deep ruby Beer-Lambert absorption, and incandescent scarlet internal fire.",highlights:[{label:"Unit Value",value:"750 PX ($7.50)"},{label:"Gemstone Core",value:"Pigeon-Blood Ruby (Al\u2082O\u2083:Cr \xB7 9.0 Mohs)"},{label:"Optics",value:"IOR 1.77 Crimson Internal Pavilion Flash"},{label:"Vault Stacking",value:"High-Tier Trade Ingot Column"}]},{id:"chip-sapphire-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:3,category:"hex-chips",name:"Sapphire Hex Chip",shortName:"Sapphire Hex",subtitle:"Kashmir Corundum \xB7 IOR 1.77",gemFormula:"Al\u2082O\u2083:Fe,Ti",pxValue:1500,usdPrice:15,badge:"1,500 PX",serial:"HX-SP15",accentHex:"#3b8eff",ambientHex:"#1859d9",rimHex:"#b4ccf0",inkHex:"rgba(232, 244, 255, 0.94)",swatchCss:"linear-gradient(135deg, #061542 0%, #1d64e8 42%, #081c57 70%, #6cb2ff 100%)",specLine:"1,500 PX Value \xB7 Chamfered Hex Ingot \xB7 Refractive Royal Kashmir Sapphire",description:"Velvety midnight-to-cornflower blue corundum hexagonal ingot framed in polished palladium-titanium with deep internal sapphire crystal refraction.",highlights:[{label:"Unit Value",value:"1,500 PX ($15.00)"},{label:"Gemstone Core",value:"Kashmir Sapphire (Al\u2082O\u2083:Fe,Ti \xB7 9.0 Mohs)"},{label:"Optics",value:"IOR 1.77 Royal Blue Internal Caustics"},{label:"Vault Stacking",value:"Private Reserve Hex Column"}]},{id:"chip-opal-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:4,category:"hex-chips",name:"Black Opal Hex Chip",shortName:"Opal Hex",subtitle:"Lightning Ridge Silica \xB7 Silk Fire",gemFormula:"SiO\u2082\xB7nH\u2082O",pxValue:3e3,usdPrice:30,badge:"3,000 PX",serial:"HX-OP30",accentHex:"#28f5d6",ambientHex:"#15b8b0",rimHex:"#5eead4",inkHex:"rgba(236, 255, 252, 0.94)",swatchCss:"radial-gradient(circle at 30% 35%, #20ffc8 0%, #0a141c 42%, #8338ec 74%, #06080c 100%)",specLine:"3,000 PX Value \xB7 Chamfered Hex Ingot \xB7 Smooth Silky Opalescent Spectral Fire",description:"Rare sovereign hexagonal ingot cut from Lightning Ridge black opal gliding with smooth continuous iridescent emerald, aqua, and violet spectral clouds.",highlights:[{label:"Unit Value",value:"3,000 PX ($30.00)"},{label:"Gemstone Core",value:"Lightning Ridge Black Opal (SiO\u2082\xB7nH\u2082O)"},{label:"Optics",value:"Smooth Parallax Spectral Diffraction Clouds"},{label:"Vault Stacking",value:"Sovereign Gemstone Hex Column"}]},{id:"coin-square-hole",kind:"currency",meshType:"square-hole",category:"coins",name:"Dynasty Cash Coin",shortName:"Square-Hole",subtitle:"Circular Coin \xB7 Hollow Square Core",pxValue:100,usdPrice:1,badge:"100 PX",serial:"DY-0100",accentHex:"#e3c068",ambientHex:"#c89e40",rimHex:"#dfc071",swatchCss:"radial-gradient(circle, #06080b 24%, #8d6e26 26%, #e7cc7e 65%, #7d5d1a 100%)",specLine:"100 PX Value \xB7 Physical Square Center Cutout \xB7 Stippled Antique Brass Field",description:"Heritage dynasty trade coin pierced with a physical square center aperture, raised inner & outer bevels, stippled antique field, and four-quadrant relief seals.",vaultHeight:.16,highlights:[{label:"Unit Value",value:"100 PX ($1.00)"},{label:"Geometry",value:"Round Coin + True Square Center Hole"},{label:"Surface",value:"Stippled Recessed Field + Raised Rim"},{label:"Banking Role",value:"Standard Guild & Market Circulation"}]},{id:"coin-jade-disc",kind:"currency",meshType:"jade-coin",category:"coins",name:"Imperial Jade Coin",shortName:"Jade Coin",subtitle:"Carved Nephrite Disc \xB7 Gold Rim Inlay",pxValue:250,usdPrice:2.5,badge:"250 PX",serial:"JD-0250",accentHex:"#35d48a",ambientHex:"#1fa368",rimHex:"#d9b86c",swatchCss:"radial-gradient(circle at 38% 34%, #82f0b4 0%, #1d8a56 54%, #0c472c 100%)",specLine:"250 PX Value \xB7 Translucent Imperial Jade \xB7 Subsurface Glow & Gold Collar",description:"Carved imperial nephrite medallion featuring waxy translucent subsurface glow, pale mineral veining, a recessed jade seal ring, and a fine gold outer bezel.",vaultHeight:.18,highlights:[{label:"Unit Value",value:"250 PX ($2.50)"},{label:"Material",value:"Translucent Imperial Nephrite Jade"},{label:"Rim Craft",value:"24K Micro-Chamfered Gold Collar"},{label:"Banking Role",value:"Preferred Tribute & Guild Staking Coin"}]},{id:"coin-bullion",kind:"currency",meshType:"round-bullion",category:"coins",name:"Pixel Coin \xB7 Bullion",shortName:"Fine Bullion",subtitle:"Concentric Brushed \xB7 999.9 Mint",pxValue:500,usdPrice:5,badge:"500 PX",serial:"PX-0500",accentHex:"#e8c46a",ambientHex:"#c99c3c",rimHex:"#dbb65d",swatchCss:"conic-gradient(from 0deg, #8b6822, #f5dc93, #967329, #f7e4a5, #7b5b1d, #e8c56d, #8b6822)",specLine:"500 PX Value \xB7 Concentric Lathe-Brushed Bullion \xB7 Stepped Pixel Chevron",description:"Primary PixelCoin bullion strike featuring concentric radial spun luster, precision stepped collar, laser-engraved 999.9 purity legend, and 3D pixel-chevron crest.",vaultHeight:.2,highlights:[{label:"Unit Value",value:"500 PX ($5.00)"},{label:"Mint Finish",value:"Concentric Radial Brushed 999.9 Alloy"},{label:"Center Relief",value:"3D Stepped Diamond-Cut Pixel Chevron"},{label:"Banking Role",value:"Core Reserve Parity Currency"}]},{id:"coin-iridescent",kind:"currency",meshType:"round-iridescent",category:"coins",name:"Pixel Coin \xB7 Prismatic",shortName:"Iridescent",subtitle:"Holographic Well \xB7 8 Emerald Studs",pxValue:1e3,usdPrice:10,badge:"1,000 PX",serial:"PR-1000",accentHex:"#5ce8c6",ambientHex:"#33cfa8",rimHex:"#ddd1bf",swatchCss:"conic-gradient(from 40deg, #e5d8c5, #6cf5d4, #a78bfa, #f472b6, #fde08d, #e5d8c5)",specLine:"1,000 PX Value \xB7 120-Flute Reeded Rim \xB7 Holographic Mirror + 8 Emerald Studs",description:"High-denomination collector mint coin struck with a holographic diffraction mirror disk, 3D raised iridescent PX hex monogram, and eight inlaid emerald bezel gems.",vaultHeight:.21,highlights:[{label:"Unit Value",value:"1,000 PX ($10.00)"},{label:"Edge Profile",value:"120-Flute Milled Security Reeding"},{label:"Inlays",value:"8 Faceted Emerald Bezel Gem Studs"},{label:"Banking Role",value:"High-Value Vault Settlement Coin"}]},{id:"bar-gold-mint",kind:"currency",meshType:"gold-bar-guilloche",category:"bars",name:"Gold Minted Bar \xB7 500g",shortName:"Gold Bar 5K",subtitle:"24K Guilloch\xE9 Ingot \xB7 999.9 Pure",pxValue:5e3,usdPrice:50,badge:"5,000 PX",serial:"AU-5000",accentHex:"#f5c851",ambientHex:"#d49e26",rimHex:"#f0c453",swatchCss:"linear-gradient(155deg, #fff1b8 0%, #e0ae3c 38%, #8f6314 72%, #f4cf6a 100%)",specLine:"5,000 PX Value \xB7 24K Stamped Bullion Bar \xB7 Guilloch\xE9 Rayburst & Atomic Assay",description:"Precision-minted 24-karat gold bullion bar engraved with sacred-geometry rayburst guilloch\xE9, concentric atomic orbital rings, recessed prism core, and certified assay back.",vaultHeight:.24,highlights:[{label:"Unit Value",value:"5,000 PX ($50.00)"},{label:"Purity & Spec",value:"24K \xB7 999.9 PURE \xB7 Au 79 (196.9)"},{label:"Engraving",value:"Micro-Guilloch\xE9 Rayburst + Orbital Assay"},{label:"Vault Display",value:"Stacked Upright or Tiered Gold Ingots"}]},{id:"bar-sovereign-kg",kind:"currency",meshType:"gold-bar-sovereign",category:"bars",name:"Sovereign Bullion \xB7 1kg",shortName:"1kg Bar 25K",subtitle:"Stepped Vault Reserve Ingot \xB7 999.9",pxValue:25e3,usdPrice:250,badge:"25,000 PX",serial:"SV-0001",accentHex:"#ffcf5c",ambientHex:"#c98e1a",rimHex:"#f2c14e",swatchCss:"linear-gradient(140deg, #b8841c 0%, #ffe699 45%, #7a520d 78%, #e8b948 100%)",specLine:"25,000 PX Value \xB7 Heavy Chamfered 1kg Reserve Bar \xB7 Deep Stamped Hallmark",description:"Institutional treasury bullion bar cast and precision-beveled with brushed directional gold grain, deep-struck vault serial hallmark, and zero-fee escrow privilege.",vaultHeight:.34,highlights:[{label:"Unit Value",value:"25,000 PX ($250.00)"},{label:"Mass & Form",value:"1,000g Heavy Chamfered Reserve Ingot"},{label:"Hallmark",value:"Deep-Struck FRONTIER 999.9 Assay Seal"},{label:"Vault Prestige",value:"Centerpiece Treasury Bar Stack"}]}],wu=[{id:"amber-ignition",kind:"card",category:"amber",familyLabel:"Animated Fire",name:"Amber",edition:"IGNITION",badge:"LIVE FIRE",shaderFamily:"amber",shaderVariant:0,monthlyUsd:24.99,monthlyPxDrip:3200,topUpBonusPct:25,cashbackPct:8,last4:"4091",codeLine:"880 412 904 091",accentHex:"#ff6a1a",ambientHex:"#ff520d",rimHex:"#ff7b24",chipTone:"warm",walletGradient:"linear-gradient(135deg, #140803 0%, #611a05 46%, #e8550c 82%, #ff8b2b 100%)",swatchCss:"radial-gradient(circle at 18% 18%, #ff6a14 0%, #2a0c04 45%, #090605 68%, #ff5a0a 100%)",specLine:"Obsidian Core \xB7 Live Volumetric GLSL Fire \xB7 Rising Incandescent Embers",description:"Charred obsidian core ignited with real-time animated glowing fire, molten plasma tongues, and drifting ember sparks along the beveled edge.",perks:[{title:"Monthly Pixel Coin Drip",value:"+3,200 PX / mo",detail:"Auto-deposited into your bank account every renewal cycle."},{title:"Ignition Top-Up Multiplier",value:"+25% Bonus PX",detail:"Applies on top of every coin, bar, and balance deposit."},{title:"Arena Heat Cashback",value:"8% Instant Rebate",detail:"Automatic PX return on tournament entries & store drops."},{title:"Animated Molten Aura",value:"Live Lobby VFX",detail:"Equips glowing amber ember trail & animated nameplate."},{title:"Zero Forge Tax",value:"0% Listing Fee",detail:"Waives all marketplace crafting & resale commissions."}]},{id:"metal-titanium",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 22 Ti",name:"Titanium",edition:"GRADE-5",badge:"22 Ti",atomicNumber:"22",atomicSymbol:"Ti",atomicMass:"47.867 u",shaderFamily:"metal",shaderVariant:0,monthlyUsd:11.99,monthlyPxDrip:1400,topUpBonusPct:10,cashbackPct:3,last4:"2205",codeLine:"022 478 670 205",accentHex:"#8aa2be",ambientHex:"#5a728e",rimHex:"#9cb0c4",chipTone:"palladium",walletGradient:"linear-gradient(135deg, #161c24 0%, #2a3443 52%, #4c5c73 100%)",swatchCss:"linear-gradient(135deg, #1e2530 0%, #3a4658 50%, #1a2029 100%)",specLine:"Element 22 \xB7 Titanium (47.867 u) \xB7 Bead-Blasted Matte Slate Anodized",description:"Aerospace Grade-5 matte bead-blasted dark-slate titanium with crisp laser-etched telemetry markings and subtle anodized sheen.",perks:[{title:"Monthly Pixel Coin Drip",value:"+1,400 PX / mo",detail:"Reliable monthly supply credited on billing day."},{title:"Alloy Top-Up Boost",value:"+10% Bonus PX",detail:"Added automatically to every balance deposit."},{title:"Zero-Fee Bank Transfers",value:"5,000 PX / mo",detail:"Send Pixel Coins to contacts with zero transfer fee."},{title:"Garage Repair Shield",value:"-25% Tuning Cost",detail:"Permanent discount on vehicle & gear maintenance."},{title:"Anodized Slate Callsign",value:"Matte Ti Emblem",detail:"Unlocks Grade-5 Titanium profile crest & HUD border."}]},{id:"metal-cobalt",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 27 Co",name:"Cobalt",edition:"RADIAL SPUN",badge:"27 Co",atomicNumber:"27",atomicSymbol:"Co",atomicMass:"58.933 u",shaderFamily:"metal",shaderVariant:1,monthlyUsd:15.99,monthlyPxDrip:1950,topUpBonusPct:14,cashbackPct:4,last4:"3040",codeLine:"027 589 330 040",accentHex:"#2f8cff",ambientHex:"#1864f0",rimHex:"#63abff",chipTone:"palladium",walletGradient:"linear-gradient(135deg, #06184a 0%, #0d3db8 50%, #00a8e8 100%)",swatchCss:"conic-gradient(from 30deg, #0a2468, #2d8cff, #071949, #54b8ff, #0a2468)",specLine:"Element 27 \xB7 Cobalt (58.933 u) \xB7 Conical Radial Anisotropic Sunburst",description:"Ferromagnetic deep-cobalt alloy lathe-finished with a razor-sharp conical radial sunburst reflection that sweeps dynamically with light.",perks:[{title:"Monthly Pixel Coin Drip",value:"+1,950 PX / mo",detail:"Credited monthly directly into your Cobalt account."},{title:"Cobalt Top-Up Boost",value:"+14% Bonus PX",detail:"Instant extra Pixel Coins on all deposits."},{title:"Overdrive Session Multiplier",value:"+20% Match XP",detail:"Boosts telemetry progression & match rewards."},{title:"Squad Bonus Echo",value:"5% Team Share",detail:"Mirrors 5% of your deposit bonus to 3 squadmates."},{title:"Sapphire Telemetry Theme",value:"Cobalt UI Accent",detail:"Unlocks deep electric-cobalt cockpit & lobby theme."}]},{id:"metal-tungsten",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 74 W",name:"Tungsten",edition:"FACETED CARBIDE",badge:"74 W",atomicNumber:"74",atomicSymbol:"W",atomicMass:"183.84 u",shaderFamily:"metal",shaderVariant:2,monthlyUsd:19.99,monthlyPxDrip:2500,topUpBonusPct:18,cashbackPct:6,last4:"5510",codeLine:"000 730 705 510",accentHex:"#a8b2bf",ambientHex:"#505864",rimHex:"#8b95a3",chipTone:"gunmetal",walletGradient:"linear-gradient(135deg, #07090c 0%, #171c22 50%, #2d343e 100%)",swatchCss:"conic-gradient(from 25deg at 52% 48%, #07080a 0deg, #272c34 55deg, #090b0e 115deg, #323944 180deg, #0b0d11 245deg, #232830 305deg, #07080a 360deg)",specLine:"Element 74 \xB7 Tungsten (183.84 u) \xB7 Animated Noise-Driven Black Geometric Relief Lattice",description:"Ultra-dense sintered black tungsten carbide embossed with an animated noise-driven matrix of chamfered geometric diamonds that grow, shrink, and catch sharp gunmetal highlights in real time.",perks:[{title:"Monthly Pixel Coin Drip",value:"+2,500 PX / mo",detail:"Heavyweight monthly Pixel Coin reserve allocation."},{title:"Carbide Top-Up Boost",value:"+18% Bonus PX",detail:"Generous bonus PX applied to every balance reload."},{title:"Escrow Vault Capacity",value:"3x Auction Limit",detail:"Triples daily high-value marketplace bidding caps."},{title:"Buy-In Armor Refund",value:"1x Weekly Shield",detail:"Full PX refund on one failed tournament buy-in."},{title:"Stealth Gloss Livery",value:"Matte/Gloss Pack",detail:"Unlocks black matte-and-ribbon shader in customization."}]},{id:"metal-bismuth",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 83 Bi",name:"Bismuth",edition:"OXIDE HOPPER",badge:"83 Bi",atomicNumber:"83",atomicSymbol:"Bi",atomicMass:"208.98 u",shaderFamily:"metal",shaderVariant:3,monthlyUsd:27.99,monthlyPxDrip:3600,topUpBonusPct:28,cashbackPct:8,last4:"8320",codeLine:"083 208 980 320",accentHex:"#b48bff",ambientHex:"#7d5cff",rimHex:"#c8a6ff",chipTone:"iridescent",walletGradient:"linear-gradient(135deg, #1b1635 0%, #3e2b7a 36%, #188c99 72%, #c99244 100%)",swatchCss:"linear-gradient(135deg, #27d3c3 0%, #7d5cff 38%, #e855a8 70%, #f5c962 100%)",specLine:"Element 83 \xB7 Bismuth (208.98 u) \xB7 Stepped Hopper Facets + Thin-Film Iridescence",description:"Crystallized bismuth surface displaying stepped geometric hopper micro-normals and view-dependent thin-film oxide rainbow interference.",perks:[{title:"Monthly Pixel Coin Drip",value:"+3,600 PX / mo",detail:"Minted directly as Prismatic Pixel Coins every month."},{title:"Prismatic Top-Up Boost",value:"+28% Bonus PX",detail:"High-yield multiplier across all deposits."},{title:"Crate Luck Weighting",value:"+15% Rare Odds",detail:"Elevates drop probability on seasonal blueprint crates."},{title:"Zero Conversion Spread",value:"1:1 Token Swap",detail:"Convert Pixel Coins & seasonal tokens with zero fee."},{title:"Thin-Film Oxide Shader",value:"Studio Material",detail:"Unlocks live Bismuth iridescence shader across profiles."}]},{id:"metal-carbon",kind:"card",category:"metals",familyLabel:"Normal \xB7 One-Time Fee \xB7 6 C",name:"Carbon",edition:"3K STANDARD",badge:"6 C \xB7 ONCE",atomicNumber:"6",atomicSymbol:"C",atomicMass:"12.011 u",shaderFamily:"metal",shaderVariant:4,isOneTime:!0,oneTimeUsd:14.99,monthlyUsd:0,monthlyPxDrip:0,topUpBonusPct:8,cashbackPct:2,last4:"0612",codeLine:"006 120 110 612",accentHex:"#cbd5e1",ambientHex:"#64748b",rimHex:"#9aa8ba",chipTone:"gunmetal",walletGradient:"linear-gradient(135deg, #07090c 0%, #171c24 52%, #2b3340 100%)",swatchCss:"repeating-linear-gradient(45deg, #101318 0px, #101318 4px, #232833 4px, #232833 8px)",specLine:"Element 6 \xB7 Carbon (12.011 u) \xB7 Normal Tier \xB7 One-Time Issuance Fee (No Monthly Subscription)",description:"Everyday autoclave 3K twill carbon fiber card issued for a single one-time fee with zero monthly subscription, permanent top-up bonus, and full balance portability.",perks:[{title:"One-Time Issuance Fee",value:"$14.99 Once",detail:"Pay once and keep permanently with zero monthly billing."},{title:"Standard Top-Up Boost",value:"+8% Bonus PX",detail:"Permanent bonus Pixel Coins on every balance deposit."},{title:"Everyday Store Cashback",value:"2% Instant Rebate",detail:"Automatic 2% PX return on standard Frontier store items."},{title:"Zero-Fee Contact Transfers",value:"2,500 PX / mo",detail:"Send Pixel Coins to friends with zero transfer commission."},{title:"3K Carbon Callsign",value:"Weave Finish",detail:"Unlocks clean 3K twill carbon badge & dark cockpit accent."}]},{id:"gem-emerald",kind:"card",category:"gemstones",familyLabel:"Gemstone \xB7 Colombian Beryl",name:"Emerald",edition:"MUZO CRYSTAL",badge:"EMERALD",gemFormula:"Be\u2083Al\u2082Si\u2086O\u2081\u2088",gemHardness:"8.0 Mohs",shaderFamily:"gemstone",shaderVariant:0,monthlyUsd:29.99,monthlyPxDrip:4e3,topUpBonusPct:26,cashbackPct:9,last4:"8656",codeLine:"308 865 600 8656",accentHex:"#18e67e",ambientHex:"#0cc969",rimHex:"#2af08d",chipTone:"emerald",walletGradient:"linear-gradient(135deg, #041d11 0%, #0b5231 50%, #16c76d 100%)",swatchCss:"linear-gradient(135deg, #052e1a 0%, #0db860 36%, #033d20 62%, #39ff9c 100%)",specLine:"Be\u2083Al\u2082Si\u2086O\u2081\u2088 \xB7 Physical 3D Cut Emerald \xB7 IOR 1.58 Transmission, Internal Facets & Natural Jardin",description:"Physically simulated cut beryl crystal featuring real WebGL optical transmission (IOR 1.58), volumetric Beer-Lambert emerald depth, 3D internal pavilion facets, and natural jardin mineral silk.",perks:[{title:"Monthly Pixel Coin Drip",value:"+4,000 PX / mo",detail:"Fresh Pixel Coin allocation minted each renewal cycle."},{title:"Activity Bonus Scaling",value:"+26% to +40% PX",detail:"Top-up bonus scales higher as your vault activity grows."},{title:"Zero-Fee Vault Storage",value:"Free Gem Assay",detail:"Complimentary 3D vault custody & priority gemstone hex minting."},{title:"Premier Ranked Pass",value:"Free Cup Entry",detail:"Complimentary entry to all weekly Frontier Ranked Cups."},{title:"Muzo Emerald Finish",value:"Optical Crystal",detail:"Real-time refractive Colombian emerald card & profile shader."}]},{id:"gem-jade",kind:"card",category:"gemstones",familyLabel:"Gemstone \xB7 Imperial Nephrite",name:"Jade",edition:"DYNASTY",badge:"JADE",gemFormula:"NaAlSi\u2082O\u2086",gemHardness:"7.0 Mohs",shaderFamily:"gemstone",shaderVariant:1,monthlyUsd:26.99,monthlyPxDrip:3500,topUpBonusPct:24,cashbackPct:8,last4:"7188",codeLine:"718 800 250 7188",accentHex:"#47e39c",ambientHex:"#25a86d",rimHex:"#dfc172",chipTone:"warm",walletGradient:"linear-gradient(135deg, #0b261b 0%, #1d6b4b 48%, #58c991 100%)",swatchCss:"radial-gradient(circle at 30% 30%, #8bf2bc 0%, #248056 50%, #0d3624 100%)",specLine:"NaAlSi\u2082O\u2086 \xB7 Translucent Subsurface Scattering \xB7 Milky Celadon Mineral Veins & Gold Bevel",description:"Carved imperial jade slab exhibiting creamy subsurface translucency, organic pale-celadon mineral veining, vitreous waxy polish, and warm 24K gold bevel rim.",perks:[{title:"Monthly Pixel Coin Drip",value:"+3,500 PX / mo",detail:"Credited monthly alongside a complimentary Jade Coin."},{title:"Dynasty Mint Bonus",value:"+24% Bonus PX",detail:"Plus automatic +1 free Jade Coin on 5,000+ PX deposits."},{title:"Harmony Transfer Waiver",value:"0% Global Wire",detail:"Unlimited zero-fee bank wires to any player or guild."},{title:"Treasury Vault Insurance",value:"100% Escrow Guard",detail:"Protects trades & marketplace settlements automatically."},{title:"Imperial Jade Crest",value:"Gold-Inlaid Seal",detail:"Unlocks translucent jade & gold dynasty emblem in lobbies."}]},{id:"gem-black-opal",kind:"card",category:"gemstones",familyLabel:"Gemstone \xB7 Sovereign",name:"Black Opal",edition:"SILK FIRE",badge:"OPAL",gemFormula:"SiO\u2082\xB7nH\u2082O",gemHardness:"6.5 Mohs",shaderFamily:"gemstone",shaderVariant:2,monthlyUsd:39.99,monthlyPxDrip:5600,topUpBonusPct:42,cashbackPct:12,last4:"9901",codeLine:"990 142 880 901",accentHex:"#28f5d6",ambientHex:"#15b8b0",rimHex:"#4ef8df",chipTone:"emerald",walletGradient:"linear-gradient(135deg, #05080d 0%, #09353a 42%, #18b89b 75%, #8942ff 100%)",swatchCss:"radial-gradient(circle at 30% 35%, #20ffc8 0%, #0a141c 40%, #8338ec 72%, #06080c 100%)",specLine:"SiO\u2082\xB7nH\u2082O \xB7 Smooth Continuous Spectral Play-of-Color \xB7 Deep Translucent Black Silica",description:"Sovereign Lightning Ridge black opal gliding with silky, continuous multi-layer iridescent spectral clouds floating beneath deep glassy silica \u2014 zero harsh faceting.",perks:[{title:"Monthly Pixel Coin Drip",value:"+5,600 PX / mo",detail:"Largest monthly Pixel Coin allocation in the Bank."},{title:"Sovereign Top-Up Boost",value:"+42% Maximum PX",detail:"Highest permanent bonus multiplier on all deposits."},{title:"Sovereign Cashback",value:"12% Instant PX",detail:"12% instant return on store, auction & guild spend."},{title:"Guild Bounty Treasury",value:"0% Mint Fee",detail:"Issue custom Pixel Coin bounties & gold bar rewards free."},{title:"Play-of-Color Crown",value:"Legendary Aura",detail:"Equips silky animated opalescent crown across Frontier."}]}],Kg=[...wu,...Zg];function Bt(i){return Kg.find(e=>e.id===i)||wu[0]}var us=`
    varying vec2 vUv;
    varying vec3 vWorldNormal;
    varying vec3 vWorldPos;
    varying vec3 vLocalView;

    void main()
    {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);

        // GLSL ES 1.00 safe local-space view direction for accurate parallax crystal refraction
        vec3 viewWorld = cameraPosition - worldPos.xyz;
        vec3 axisX = normalize(modelMatrix[0].xyz);
        vec3 axisY = normalize(modelMatrix[1].xyz);
        vec3 axisZ = normalize(modelMatrix[2].xyz);
        vLocalView = normalize(vec3(
            dot(viewWorld, axisX),
            dot(viewWorld, axisY),
            dot(viewWorld, axisZ)
        ));

        gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
`,ds=`
    float Hash21(vec2 p)
    {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
    }

    float ValueNoise(vec2 p)
    {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = Hash21(i);
        float b = Hash21(i + vec2(1.0, 0.0));
        float c = Hash21(i + vec2(0.0, 1.0));
        float d = Hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float Fbm(vec2 p)
    {
        float value = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 5; i++)
        {
            value += amp * ValueNoise(p);
            p = rot * p * 2.04 + vec2(13.7, 9.2);
            amp *= 0.5;
        }
        return value;
    }

    vec3 ThinFilmSpectrum(float phase)
    {
        return 0.5 + 0.5 * cos(6.28318 * (phase + vec3(0.00, 0.33, 0.67)));
    }
`;function _o(i){return new xt({uniforms:{uTime:{value:0},uFlameIntensity:{value:1.05},uOverlay:{value:i},uOverlayStrength:{value:1},uBurst:{value:0}},vertexShader:us,fragmentShader:`
            uniform float uTime;
            uniform float uFlameIntensity;
            uniform sampler2D uOverlay;
            uniform float uOverlayStrength;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;

            ${ds}

            void main()
            {
                vec3 N = normalize(vWorldNormal);
                vec3 V = normalize(cameraPosition - vWorldPos);
                float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
                float fresnel = pow(1.0 - ndotv, 2.6);

                vec2 uv = vUv;
                float t = uTime * (0.85 + 0.45 * uFlameIntensity);

                vec2 q = vec2(
                    Fbm(uv * vec2(3.6, 2.6) + vec2(0.0, -t * 0.72)),
                    Fbm(uv * vec2(3.6, 2.6) + vec2(4.2, -t * 1.08))
                );
                float flameNoise = Fbm(uv * vec2(4.2, 3.2) + q * 1.85 + vec2(0.0, -t * 1.35));
                float fineTongues = Fbm(uv * vec2(9.0, 6.0) + q * 2.2 + vec2(1.4, -t * 2.1));

                float cornerTL = smoothstep(0.95, 0.05, length((uv - vec2(0.06, 0.94)) * vec2(1.15, 1.35)));
                float cornerBR = smoothstep(1.02, 0.05, length((uv - vec2(0.96, 0.04)) * vec2(1.15, 1.35)));
                float rimDist = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
                float hotRim = smoothstep(0.14, 0.0, rimDist);

                float heatField = (cornerTL * 0.95 + cornerBR * 1.08 + hotRim * 0.42);
                heatField = heatField * (0.62 + 0.75 * flameNoise + 0.28 * fineTongues) * uFlameIntensity;
                heatField += uBurst * 0.65;

                vec3 obsidian = vec3(0.025, 0.015, 0.013);
                vec3 deepCrimson = vec3(0.46, 0.055, 0.008);
                vec3 moltenAmber = vec3(0.98, 0.30, 0.025);
                vec3 incandescentGold = vec3(1.0, 0.74, 0.22);
                vec3 whiteCore = vec3(1.0, 0.96, 0.84);

                vec3 col = obsidian;
                col = mix(col, deepCrimson, smoothstep(0.14, 0.44, heatField));
                col = mix(col, moltenAmber, smoothstep(0.36, 0.76, heatField));
                col = mix(col, incandescentGold, smoothstep(0.72, 1.15, heatField));
                col = mix(col, whiteCore, smoothstep(1.12, 1.55, heatField));

                float embers = 0.0;
                for (int i = 0; i < 3; i++)
                {
                    float fi = float(i);
                    float scale = 14.0 + fi * 11.0;
                    vec2 sparkUv = uv * vec2(scale, scale * 0.62);
                    sparkUv.y -= t * (1.25 + fi * 0.55);
                    sparkUv.x += sin(sparkUv.y * 0.65 + t + fi * 2.1) * 0.42;
                    vec2 cell = floor(sparkUv);
                    vec2 local = fract(sparkUv) - 0.5;
                    float rnd = Hash21(cell + fi * 31.7);
                    vec2 jitter = (vec2(Hash21(cell * 1.7 + fi), Hash21(cell * 2.9 + fi)) - 0.5) * 0.55;
                    float d = length(local - jitter);
                    float sparkMask = step(0.84, rnd);
                    float flicker = 0.55 + 0.45 * sin(t * 9.0 + rnd * 40.0);
                    embers += sparkMask * smoothstep(0.16, 0.015, d) * flicker;
                }
                col += vec3(1.0, 0.62, 0.16) * embers * (0.45 + 0.55 * heatField) * uFlameIntensity;

                vec3 L1 = normalize(vec3(2.2, 3.0, 4.0));
                vec3 H1 = normalize(L1 + V);
                float spec = pow(max(dot(N, H1), 0.0), 42.0);
                col += vec3(1.0, 0.64, 0.36) * spec * 0.24;
                col += vec3(1.0, 0.42, 0.08) * fresnel * (0.38 + 0.45 * uFlameIntensity);

                vec4 ov = texture2D(uOverlay, uv);
                vec3 ovLit = ov.rgb * (0.92 + 0.32 * spec);
                col = mix(col, ovLit, ov.a * uOverlayStrength);

                gl_FragColor = vec4(col, 1.0);
            }
        `})}function bo(i,e){return new xt({uniforms:{uTime:{value:0},uVariant:{value:i},uOverlay:{value:e},uOverlayStrength:{value:1},uBurst:{value:0}},vertexShader:us,fragmentShader:`
            uniform float uTime;
            uniform int uVariant;
            uniform sampler2D uOverlay;
            uniform float uOverlayStrength;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            varying vec3 vLocalView;

            ${ds}

            void main()
            {
                vec3 N = normalize(vWorldNormal);
                vec3 V = normalize(cameraPosition - vWorldPos);
                vec3 L1 = normalize(vec3(2.8, 3.2, 4.2));
                vec3 L2 = normalize(vec3(-3.2, -1.6, 2.8));
                vec3 H1 = normalize(L1 + V);
                vec3 H2 = normalize(L2 + V);

                float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
                float fresnel = pow(1.0 - ndotv, 3.0);
                float spec1 = pow(max(dot(N, H1), 0.0), 48.0);
                float spec2 = pow(max(dot(N, H2), 0.0), 22.0);

                vec2 uv = vUv;
                vec2 centered = (uv - 0.5) * vec2(1.586, 1.0);
                float angle = atan(centered.y, centered.x);
                float radius = length(centered);

                float viewAngle = atan(V.y, V.x) + uTime * 0.14;
                float radialLobe = pow(abs(cos((angle - viewAngle) * 2.0)), 3.2);
                float radialFine = 0.5 + 0.5 * sin(angle * 220.0 + Hash21(vec2(floor(angle * 90.0), 1.0)) * 6.0);
                float concentricMicro = 0.5 + 0.5 * sin(radius * 260.0);

                vec3 col = vec3(0.08);
                float edgeDist = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
                float bevelGlint = smoothstep(0.022, 0.0, edgeDist);

                if (uVariant == 0)
                {
                    // 22 Ti Titanium \u2014 Bead-blasted matte dark-slate anodized
                    float bead = (Hash21(floor(uv * 640.0)) - 0.5) * 0.045;
                    vec3 slateDark = vec3(0.105, 0.125, 0.160);
                    vec3 slateLight = vec3(0.245, 0.285, 0.350);
                    float diagSweep = smoothstep(-0.3, 0.9, dot(uv - 0.5, normalize(vec2(0.7, 0.6))) + V.x * 0.35);
                    col = mix(slateDark, slateLight, diagSweep * 0.65 + radialLobe * 0.18);
                    col += vec3(0.55, 0.64, 0.76) * (spec1 * 0.28 + spec2 * 0.12);
                    col += vec3(0.72, 0.80, 0.90) * bevelGlint * 0.28;
                    col += bead;
                }
                else if (uVariant == 1)
                {
                    // 27 Co Cobalt \u2014 Conical radial anisotropic sunburst
                    vec3 cobaltDeep = vec3(0.022, 0.085, 0.260);
                    vec3 cobaltMid = vec3(0.075, 0.290, 0.720);
                    vec3 cobaltPeak = vec3(0.420, 0.780, 1.000);

                    float spun = radialLobe * (0.78 + 0.22 * radialFine) * (0.85 + 0.15 * concentricMicro);
                    col = mix(cobaltDeep, cobaltMid, 0.35 + 0.65 * spun);
                    col = mix(col, cobaltPeak, pow(spun, 2.6) * 0.85);
                    col += vec3(0.55, 0.84, 1.0) * (spec1 * 0.48 + fresnel * 0.35);
                    col += vec3(0.75, 0.92, 1.0) * bevelGlint * 0.40;
                }
                else if (uVariant == 2)
                {
                    // 74 W Tungsten Carbide \u2014 Animated Noise-Shaped Black Geometric Relief Lattice
                    // Crisp staggered chamfered diamonds whose size & 3D dent depth breathe organically with flowing noise
                    vec2 aspectUv = uv * vec2(17.5, 11.0);
                    float rowIdx = floor(aspectUv.y);
                    // Half-cell brick stagger creates a sleek interlocking diamond/hex geometric grid
                    vec2 gridPos = vec2(aspectUv.x + mod(rowIdx, 2.0) * 0.5, aspectUv.y);
                    vec2 cellId = floor(gridPos);
                    vec2 local = fract(gridPos) - 0.5;

                    // Flowing organic 2D FBM noise wave shaping each geometric facet's size over time
                    float t = uTime * 0.36;
                    vec2 noiseCoord = cellId * 0.19;
                    float wave1 = Fbm(noiseCoord + vec2(t * 0.75, -t * 0.45));
                    float wave2 = Fbm(noiseCoord * 1.45 - vec2(t * 0.42, t * 0.62) + vec2(4.2, 1.7));
                    float sizeField = clamp(wave1 * 0.68 + wave2 * 0.42, 0.0, 1.0);

                    // Dynamic geometric radius swells smoothly from crisp micro-points to bold interlocking diamonds
                    float shapeRadius = mix(0.09, 0.45, smoothstep(0.18, 0.88, sizeField));

                    // Crisp geometric chamfered diamond / octagon SDF inside each cell
                    vec2 a = abs(local);
                    float diamondD = (a.x + a.y) * 0.78;
                    float boxD = max(a.x, a.y) * 0.96;
                    float geoDist = max(diamondD, boxD * 0.86) - shapeRadius;

                    // Smooth 3D CNC-dented bevel profile & analytical bevel slope normal
                    float insideMask = smoothstep(0.035, -0.028, geoDist);
                    float bevelBand = smoothstep(0.055, 0.0, abs(geoDist));
                    vec2 gradDir = normalize(sign(local) * mix(vec2(0.707), step(a.yx, a.xy), 0.35) + vec2(1e-4));
                    float dentSlope = bevelBand * (0.48 + 0.32 * sizeField);
                    vec3 geoN = normalize(N + vec3(gradDir.x * dentSlope, gradDir.y * dentSlope, 0.0));

                    // Lighting on recessed black geometric facets vs matte sintered obsidian substrate
                    float gDiff = max(dot(geoN, L1), 0.0);
                    float gSpec1 = pow(max(dot(geoN, H1), 0.0), 38.0);
                    float gSpec2 = pow(max(dot(geoN, H2), 0.0), 20.0);

                    vec3 obsidianBase = vec3(0.014, 0.016, 0.020);
                    vec3 dentedCore = vec3(0.045, 0.051, 0.062) * (0.65 + 0.70 * sizeField);
                    vec3 bevelMetal = vec3(0.54, 0.60, 0.70);

                    col = mix(obsidianBase, dentedCore, insideMask);
                    col *= (0.72 + 0.45 * gDiff);
                    // Razor-sharp machined bevel highlight ringing every animated geometric facet
                    col += bevelMetal * (bevelBand * (0.14 + 0.48 * gSpec1) + gSpec1 * 0.42 + gSpec2 * 0.20);

                    // Subtle recessed dark trench immediately around each geometric shape
                    float trench = smoothstep(0.08, 0.01, geoDist) * (1.0 - insideMask);
                    col *= (1.0 - trench * 0.55);

                    float fineMatte = (Hash21(floor(uv * 720.0)) - 0.5) * 0.022;
                    col += fineMatte + vec3(0.62, 0.70, 0.80) * (fresnel * 0.24 + bevelGlint * 0.38);
                }
                else if (uVariant == 3)
                {
                    // 83 Bi Bismuth \u2014 Stepped hopper crystal + thin-film oxide iridescence
                    vec2 stepped = floor(uv * vec2(22.0, 14.0)) / vec2(22.0, 14.0);
                    float hopperRing = abs(sin((max(abs(stepped.x - 0.5) * 1.4, abs(stepped.y - 0.5))) * 34.0));
                    float microStep = Hash21(floor(uv * vec2(32.0, 20.0)));
                    float thickness = 0.65 + 0.55 * ndotv + 0.38 * radialLobe + 0.22 * hopperRing + 0.15 * microStep + uTime * 0.05;
                    vec3 oxide = ThinFilmSpectrum(thickness);

                    vec3 metallicBase = vec3(0.11, 0.10, 0.16);
                    col = mix(metallicBase, oxide * 0.92, 0.62 + 0.28 * radialLobe);
                    col += oxide * spec1 * 0.68;
                    col += vec3(0.90, 0.85, 1.0) * fresnel * 0.34;
                    col += oxide * bevelGlint * 0.45;
                }
                else
                {
                    // 6 C CARBON \u2014 Autoclave 3K 2x2 Twill Carbon Fiber Weave + Satin Clearcoat
                    vec2 weaveUv = uv * vec2(74.0, 46.0);
                    vec2 cell = floor(weaveUv);
                    vec2 f = fract(weaveUv);

                    // 2x2 diagonal twill pattern: alternates warp (horizontal) and weft (vertical) tows
                    float twillIdx = mod(cell.x + cell.y, 4.0);
                    float isWarp = step(2.0, twillIdx);

                    // Curved cylindrical fiber bundle profile across each tow
                    float profile = isWarp > 0.5 ? sin(f.y * 3.14159) : sin(f.x * 3.14159);
                    float strandLines = isWarp > 0.5
                        ? (0.86 + 0.14 * sin(f.y * 28.0))
                        : (0.86 + 0.14 * sin(f.x * 28.0));
                    float towShadow = smoothstep(0.0, 0.18, isWarp > 0.5 ? f.x : f.y)
                                    * smoothstep(1.0, 0.82, isWarp > 0.5 ? f.x : f.y);

                    // Anisotropic view-dependent reflection shifts between warp & weft bundles
                    vec2 tangent = isWarp > 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                    vec3 fiberNormal = normalize(N + vec3((isWarp > 0.5 ? 0.0 : (f.x - 0.5) * 0.45), (isWarp > 0.5 ? (f.y - 0.5) * 0.45 : 0.0), 0.0));
                    float anisoHighlight = pow(max(dot(fiberNormal, H1), 0.0), 22.0);
                    float warpWeftContrast = mix(
                        0.32 + 0.68 * clamp(dot(normalize(vLocalView.xy + vec2(0.2, 0.3)), tangent) * 0.5 + 0.5, 0.0, 1.0),
                        0.85,
                        0.25
                    );

                    vec3 carbonDark = vec3(0.022, 0.026, 0.032);
                    vec3 carbonSheen = vec3(0.21, 0.23, 0.27);

                    float weaveLight = profile * strandLines * (0.45 + 0.55 * towShadow) * warpWeftContrast;
                    col = mix(carbonDark, carbonSheen, weaveLight * (0.55 + 0.65 * anisoHighlight));

                    // Satin autoclave clearcoat layer gliding over the woven carbon
                    float clearcoat = pow(max(dot(N, H1), 0.0), 96.0);
                    col += vec3(0.84, 0.90, 0.98) * clearcoat * 0.58;
                    col += vec3(0.55, 0.64, 0.76) * spec2 * 0.14;
                    col += vec3(0.75, 0.82, 0.92) * (fresnel * 0.28 + bevelGlint * 0.42);
                }

                col += vec3(0.65, 0.80, 1.0) * uBurst * 0.35;

                vec4 ov = texture2D(uOverlay, uv);
                vec3 ovLit = ov.rgb * (0.94 + 0.30 * spec1);
                col = mix(col, ovLit, ov.a * uOverlayStrength);

                gl_FragColor = vec4(col, 1.0);
            }
        `})}function Mo(i,e){return new xt({uniforms:{uTime:{value:0},uVariant:{value:i},uSpendDepth:{value:.52},uUsageFrequency:{value:.68},uOverlay:{value:e},uOverlayStrength:{value:1},uBurst:{value:0}},vertexShader:us,fragmentShader:`
            uniform float uTime;
            uniform int uVariant;
            uniform float uSpendDepth;
            uniform float uUsageFrequency;
            uniform sampler2D uOverlay;
            uniform float uOverlayStrength;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            varying vec3 vLocalView;

            ${ds}

            // Analytical emerald step-cut internal facet height & slope field
            vec3 EmeraldStepCutSample(vec2 p)
            {
                // Concentric chamfered emerald-cut octagon rings + angled pavilion facets
                vec2 q = abs(p);
                float octDist = max(max(q.x * 1.05, q.y * 1.38), (q.x * 0.78 + q.y * 0.98));
                float stepTier = fract(octDist * 4.2);
                float facetBand = smoothstep(0.0, 0.12, stepTier) * smoothstep(1.0, 0.86, stepTier);

                // Angled pavilion facet reflection sectors (4 diagonal & 4 cardinal bevels)
                float sector = floor((atan(p.y, p.x) + 3.14159) / 0.785398);
                float sectorTilt = sin(sector * 2.1 + octDist * 5.0);

                // Subtle natural emerald "jardin" internal crystal feathering
                float jardin = Fbm(p * 7.5 + vec2(2.3, -1.7));

                return vec3(octDist, facetBand * (0.5 + 0.5 * sectorTilt), jardin);
            }

            void main()
            {
                vec3 N = normalize(vWorldNormal);
                vec3 V = normalize(cameraPosition - vWorldPos);
                vec3 L1 = normalize(vec3(2.6, 3.6, 4.4));
                vec3 L2 = normalize(vec3(-3.0, -1.8, 3.2));
                vec3 H1 = normalize(L1 + V);
                vec3 H2 = normalize(L2 + V);

                float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
                float fresnel = pow(1.0 - ndotv, 3.2);
                float spec = pow(max(dot(N, H1), 0.0), 110.0);
                float specBroad = pow(max(dot(N, H2), 0.0), 28.0);

                vec2 uv = vUv;
                vec2 centered = (uv - 0.5) * vec2(1.586, 1.0);
                vec3 col = vec3(0.0);

                if (uVariant == 0)
                {
                    // PROPER REFRACTIVE EMERALD CRYSTAL (Beryl IOR = 1.58)
                    vec3 localV = normalize(vLocalView);
                    // Snell refraction ray inside Beryl crystal (RGB slight dispersion)
                    vec3 refrR = refract(-localV, vec3(0.0, 0.0, 1.0), 1.0 / 1.572);
                    vec3 refrG = refract(-localV, vec3(0.0, 0.0, 1.0), 1.0 / 1.580);
                    vec3 refrB = refract(-localV, vec3(0.0, 0.0, 1.0), 1.0 / 1.592);

                    vec2 shiftR = refrR.xy * 0.14;
                    vec2 shiftG = refrG.xy * 0.14;
                    vec2 shiftB = refrB.xy * 0.14;

                    // Multi-depth internal crystal pavilion parallax layers
                    vec3 layer1G = EmeraldStepCutSample(centered + shiftG * 0.65);
                    vec3 layer2G = EmeraldStepCutSample(centered * 1.18 + shiftG * 1.45);
                    vec3 layer3G = EmeraldStepCutSample(centered * 0.85 + shiftG * 2.25);

                    float facetR = EmeraldStepCutSample(centered * 1.18 + shiftR * 1.45).y;
                    float facetB = EmeraldStepCutSample(centered * 1.18 + shiftB * 1.45).y;

                    // Beer-Lambert Colombian Muzo Emerald optical absorption (deep rich bluish-emerald, zero muddy olive)
                    float opticalDepth = (0.36 + 0.56 * layer1G.x + 0.38 * uSpendDepth) / max(ndotv, 0.32);
                    vec3 absorption = exp(-opticalDepth * vec3(4.8, 0.22, 0.92));

                    // Internal refracted studio light bounce off deep step-cut crystal pavilion
                    float t = uTime * (0.28 + 0.45 * uUsageFrequency);
                    vec2 causticUv = centered * 3.0 + shiftG * 2.6 + vec2(sin(t * 0.4) * 0.16, cos(t * 0.35) * 0.16);
                    float internalCaustic = pow(Fbm(causticUv), 1.35) * (0.88 + 0.58 * uUsageFrequency);

                    // Sharp crisp internal step-cut reflection flashes
                    float pavilionFlash = pow(clamp(layer1G.y * 0.58 + layer2G.y * 0.78 + layer3G.y * 0.42, 0.0, 1.0), 1.35);
                    vec3 dispersedFlash = vec3(
                        pow(clamp(facetR, 0.0, 1.0), 1.9) * 0.12,
                        pavilionFlash * 1.28,
                        pow(clamp(facetB, 0.0, 1.0), 1.4) * 0.82
                    );

                    // Subtle natural emerald jardin silk inside the crystal
                    float jardinMask = smoothstep(0.42, 0.78, layer2G.z) * 0.24;

                    // Luminous Colombian Muzo emerald core + vivid blue-green crystal fire
                    vec3 deepMuzoCore = vec3(0.004, 0.18, 0.115) * (1.25 - 0.35 * uSpendDepth);
                    vec3 muzoMid = vec3(0.00, 0.78, 0.48);
                    vec3 refractedLight = (muzoMid * internalCaustic + dispersedFlash * 0.96) * absorption;

                    col = deepMuzoCore + refractedLight + vec3(0.08, 0.96, 0.68) * jardinMask * absorption;

                    // Crisp step-cut outer crystal chamfer highlight
                    float outerStep = smoothstep(0.065, 0.0, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
                    col += vec3(0.18, 1.0, 0.74) * outerStep * (0.38 + 0.48 * fresnel);

                    // High-IOR glassy vitreous mirror clearcoat + cool emerald Fresnel rim
                    col += vec3(0.84, 1.0, 0.95) * spec * 0.92;
                    col += vec3(0.12, 0.96, 0.68) * (specBroad * 0.24 + fresnel * 0.50);
                }
                else if (uVariant == 1)
                {
                    // IMPERIAL JADE (Translucent Nephrite / Jadeite Subsurface Scattering)
                    vec3 localV = normalize(vLocalView);
                    vec2 sssShift = localV.xy * 0.055;

                    // Creamy organic celadon-to-deep-emerald mineral clouds & delicate veins
                    float cloud1 = Fbm(uv * vec2(3.2, 2.2) + vec2(1.1, 0.4));
                    float cloud2 = Fbm(uv * vec2(6.4, 4.4) + sssShift + cloud1 * 1.15);
                    float fineVein = smoothstep(0.46, 0.52, abs(Fbm(uv * vec2(5.0, 3.8) + cloud1 * 1.6) - 0.5));

                    vec3 deepJade = vec3(0.032, 0.19, 0.115);
                    vec3 midImperial = vec3(0.11, 0.46, 0.285);
                    vec3 milkyCeladon = vec3(0.44, 0.78, 0.58);

                    col = mix(deepJade, midImperial, smoothstep(0.22, 0.78, cloud1));
                    col = mix(col, milkyCeladon, smoothstep(0.48, 0.86, cloud2) * 0.55);
                    col = mix(col, vec3(0.66, 0.88, 0.72), (1.0 - fineVein) * 0.28);

                    // Warm backlit waxy subsurface translucency (stronger near thinner card edges & grazing angles)
                    float edgeThinness = smoothstep(0.42, 0.0, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
                    float wrapLight = clamp((dot(N, L1) + 0.55) / 1.55, 0.0, 1.0);
                    float backlit = pow(clamp(dot(-L1, V) * 0.5 + 0.5, 0.0, 1.0), 2.0);
                    vec3 sssGlow = vec3(0.22, 0.86, 0.52) * (0.26 * wrapLight + 0.34 * edgeThinness * (0.5 + 0.5 * backlit));
                    col += sssGlow;

                    // Waxy vitreous polish + fine 24K gold inlay hairline near perimeter
                    float edgeDist = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
                    float goldInlay = smoothstep(0.008, 0.002, abs(edgeDist - 0.032));
                    col = mix(col, vec3(0.92, 0.78, 0.42) * (0.85 + 0.5 * specBroad), goldInlay * 0.82);

                    col += vec3(0.88, 1.0, 0.92) * pow(max(dot(N, H1), 0.0), 54.0) * 0.42;
                    col += vec3(0.55, 0.95, 0.74) * fresnel * 0.34;
                }
                else
                {
                    // SMOOTH SILKY BLACK OPAL (Zero Voronoi / Zero Cells \u2014 Pure Continuous Spectral Clouds)
                    vec3 localV = normalize(vLocalView);
                    float t = uTime * 0.22;

                    // Deep translucent obsidian silica matrix
                    vec3 colBase = vec3(0.012, 0.018, 0.026);

                    // 3 parallax-separated continuous domain-warped spectral wisps
                    vec2 p1 = uv * vec2(2.6, 1.9) + localV.xy * 0.08;
                    vec2 warp1 = vec2(
                        Fbm(p1 + vec2(t * 0.45, -t * 0.32)),
                        Fbm(p1 + vec2(-t * 0.36, t * 0.41) + vec2(3.7, 1.9))
                    );
                    float cloudA = Fbm(p1 + warp1 * 1.45);

                    vec2 p2 = uv * vec2(3.8, 2.8) + localV.xy * 0.16 + vec2(5.2, 2.4);
                    float cloudB = Fbm(p2 + warp1 * 1.15 - vec2(t * 0.3, -t * 0.22));

                    // Smooth directional sheen modulating spectral phase with view angle
                    float phaseA = cloudA * 1.45 + dot(V.xy, vec2(0.75, 0.55)) + ndotv * 0.85 + t * 0.18;
                    float phaseB = cloudB * 1.85 - dot(V.xy, vec2(0.55, 0.80)) + ndotv * 0.65 - t * 0.14;

                    vec3 spectrumA = ThinFilmSpectrum(phaseA);
                    vec3 spectrumB = ThinFilmSpectrum(phaseB + 0.35);

                    // Keep palette rich opalescent aqua / emerald / violet / soft gold flashes
                    vec3 silkGlowA = mix(spectrumA, vec3(0.08, 0.96, 0.78), 0.28);
                    vec3 silkGlowB = mix(spectrumB, vec3(0.58, 0.26, 0.98), 0.26);

                    float veilA = smoothstep(0.36, 0.76, cloudA);
                    float veilB = smoothstep(0.42, 0.82, cloudB);

                    col = colBase;
                    col += silkGlowA * veilA * 0.62;
                    col += silkGlowB * veilB * 0.46;

                    // Soft internal silky highlight ribbons (smooth, zero hard cell boundaries)
                    float ribbon = pow(smoothstep(0.45, 0.92, sin((cloudA + cloudB) * 5.2 + dot(V.xy, vec2(2.4, 1.8))) * 0.5 + 0.5), 2.5);
                    col += mix(silkGlowA, vec3(0.95, 0.98, 1.0), 0.28) * ribbon * 0.28;

                    // Deep glossy cabochon silica clearcoat
                    col += vec3(0.86, 0.98, 1.0) * spec * 0.78;
                    col += vec3(0.28, 0.92, 0.86) * (specBroad * 0.18 + fresnel * 0.46);
                }

                col += vec3(0.35, 1.0, 0.72) * uBurst * 0.35;

                vec4 ov = texture2D(uOverlay, uv);
                if (uVariant == 2)
                {
                    // Black Opal: emissive flowing luminous white shimmer + soft white glow halo across lettering
                    float flowWave = 0.5 + 0.5 * sin(uv.x * 6.5 - uTime * 2.2 + uv.y * 2.6 + Fbm(uv * 3.4 + uTime * 0.25) * 2.2);
                    float brightSweep = pow(flowWave, 2.0);
                    float whiteTextMask = smoothstep(0.60, 0.92, min(ov.r, min(ov.g, ov.b)));

                    vec3 emissiveFlow = mix(vec3(0.95, 0.98, 1.0), vec3(1.52, 1.58, 1.66), brightSweep);
                    vec3 ovLit = mix(ov.rgb * (0.94 + 0.26 * spec), emissiveFlow, whiteTextMask);

                    vec2 px = vec2(0.0024, 0.0036);
                    float haloAlpha = (
                        texture2D(uOverlay, uv + vec2(px.x, 0.0)).a +
                        texture2D(uOverlay, uv - vec2(px.x, 0.0)).a +
                        texture2D(uOverlay, uv + vec2(0.0, px.y)).a +
                        texture2D(uOverlay, uv - vec2(0.0, px.y)).a
                    ) * 0.25;
                    col += vec3(0.78, 0.94, 1.0) * haloAlpha * (0.14 + 0.30 * brightSweep) * uOverlayStrength;
                    col = mix(col, ovLit, ov.a * uOverlayStrength);
                }
                else
                {
                    // Rich foil glint on Jade 24K Gold & Emerald Champagne-Gold text
                    vec3 ovLit = ov.rgb * (0.98 + 0.34 * spec);
                    col = mix(col, ovLit, ov.a * uOverlayStrength);
                }

                gl_FragColor = vec4(col, 1.0);
            }
        `})}function Vn(i,e){return new xt({uniforms:{uTime:{value:0},uMode:{value:i},uOverlay:{value:e},uBurst:{value:0}},vertexShader:us,fragmentShader:`
            uniform float uTime;
            uniform int uMode;
            uniform sampler2D uOverlay;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            varying vec3 vLocalView;

            ${ds}

            void main()
            {
                vec3 N = normalize(vWorldNormal);
                vec3 V = normalize(cameraPosition - vWorldPos);
                vec3 L1 = normalize(vec3(2.4, 3.4, 4.2));
                vec3 L2 = normalize(vec3(-2.8, -1.8, 3.0));
                vec3 H1 = normalize(L1 + V);
                vec3 H2 = normalize(L2 + V);

                float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
                float fresnel = pow(1.0 - ndotv, 2.8);
                float spec1 = pow(max(dot(N, H1), 0.0), 58.0);
                float spec2 = pow(max(dot(N, H2), 0.0), 22.0);

                vec2 centered = (vUv - 0.5) * 2.0;
                float r = length(centered);
                float angle = atan(centered.y, centered.x);
                float viewAngle = atan(V.y, V.x) + uTime * 0.22;

                float sunburst = pow(abs(cos((angle - viewAngle) * 2.0)), 2.5);
                float latheLines = 0.5 + 0.5 * sin(r * 340.0);

                vec3 col = vec3(0.15);

                if (uMode == 0)
                {
                    // Iridescent Mint Pixel Coin (1,000 PX)
                    float innerMask = smoothstep(0.71, 0.675, r);
                    float stepGroove = exp(-pow((r - 0.695) * 48.0, 2.0));

                    vec3 rimCol = mix(vec3(0.56, 0.50, 0.43), vec3(0.95, 0.90, 0.83), 0.35 + 0.55 * sunburst);
                    float holoPhase = centered.y * 0.82 - centered.x * 0.45 + dot(V.xy, vec2(0.85, 0.55)) + uTime * 0.08;
                    vec3 rainbow = ThinFilmSpectrum(holoPhase);
                    vec3 mirrorBase = mix(vec3(0.08, 0.10, 0.14), vec3(0.88, 0.92, 0.98), 0.32 + 0.48 * spec1);
                    vec3 holoWell = mix(mirrorBase, rainbow, 0.54 + 0.26 * (1.0 - ndotv));
                    holoWell += vec3(0.95, 0.98, 1.0) * spec1 * 0.55;

                    col = mix(rimCol, holoWell, innerMask) * (1.0 - 0.38 * stepGroove);
                    col += vec3(0.96, 0.98, 1.0) * fresnel * 0.28;
                }
                else if (uMode == 1)
                {
                    // Fine Bullion Pixel Coin (500 PX)
                    float innerMask = smoothstep(0.68, 0.65, r);
                    float stepGroove = exp(-pow((r - 0.668) * 52.0, 2.0));

                    vec3 shadow = vec3(0.42, 0.30, 0.11);
                    vec3 mid = vec3(0.76, 0.59, 0.25);
                    vec3 hi = vec3(0.99, 0.89, 0.58);
                    float radialShine = sunburst * (0.86 + 0.14 * latheLines);

                    vec3 rimMetal = mix(shadow, hi, 0.34 + 0.60 * radialShine);
                    vec3 innerMetal = mix(mix(shadow, mid, 0.38 + 0.52 * radialShine), hi, pow(radialShine, 2.2) * 0.72);

                    col = mix(rimMetal, innerMetal, innerMask) * (1.0 - 0.44 * stepGroove);
                    col += vec3(1.0, 0.93, 0.72) * (spec1 * 0.48 + spec2 * 0.18 + fresnel * 0.24);
                }
                else if (uMode == 2)
                {
                    // Dynasty Square-Hole Coin (100 PX \u2014 New Ref #3)
                    float outerRim = smoothstep(0.74, 0.79, r);
                    float sqBox = max(abs(centered.x), abs(centered.y));
                    float innerRim = smoothstep(0.36, 0.30, sqBox);
                    float rimMask = clamp(outerRim + innerRim, 0.0, 1.0);

                    // Stippled antique brass recessed field
                    float stipple = Hash21(floor(vUv * 185.0));
                    float patina = Fbm(vUv * 12.0);
                    vec3 fieldDark = vec3(0.28, 0.21, 0.07);
                    vec3 fieldGold = vec3(0.66, 0.53, 0.21);
                    vec3 fieldCol = mix(fieldDark, fieldGold, 0.40 + 0.35 * patina + 0.25 * stipple);

                    vec3 rimBright = mix(vec3(0.62, 0.49, 0.18), vec3(0.98, 0.89, 0.56), 0.38 + 0.55 * sunburst);
                    col = mix(fieldCol, rimBright, rimMask);
                    col += vec3(1.0, 0.94, 0.72) * (spec1 * (0.28 + 0.42 * rimMask) + fresnel * 0.22);
                }
                else if (uMode == 3)
                {
                    // Imperial Jade Coin (250 PX)
                    float goldRim = smoothstep(0.84, 0.89, r);
                    float cloud = Fbm(vUv * 4.5 + vLocalView.xy * 0.06);
                    float cloud2 = Fbm(vUv * 9.0 + cloud * 1.2);

                    vec3 jadeCol = mix(vec3(0.05, 0.28, 0.17), vec3(0.18, 0.62, 0.39), cloud);
                    jadeCol = mix(jadeCol, vec3(0.55, 0.88, 0.68), smoothstep(0.52, 0.86, cloud2) * 0.52);
                    jadeCol += vec3(0.25, 0.90, 0.56) * (0.22 + 0.35 * (1.0 - r * 0.5)) * (0.4 + 0.6 * ndotv);

                    vec3 goldBezel = mix(vec3(0.54, 0.40, 0.14), vec3(0.98, 0.87, 0.52), 0.40 + 0.55 * sunburst);
                    col = mix(jadeCol, goldBezel, goldRim);
                    col += vec3(0.90, 1.0, 0.93) * (spec1 * 0.55 + fresnel * 0.34);
                }
                else if (uMode == 4)
                {
                    // Hex Credit Chip (50 PX \u2014 New Ref #2 brushed copper-bronze alloy)
                    float brushed = (Hash21(vec2(floor(vUv.y * 420.0), floor(vUv.x * 16.0))) - 0.5) * 0.08;
                    float diag = smoothstep(-0.6, 0.9, dot(vUv - 0.5, normalize(vec2(0.8, 0.6))) + V.x * 0.35);
                    vec3 copperDark = vec3(0.32, 0.18, 0.14);
                    vec3 copperMid = vec3(0.68, 0.43, 0.35);
                    vec3 copperPeak = vec3(0.96, 0.78, 0.70);

                    col = mix(copperDark, copperMid, 0.35 + 0.65 * diag);
                    col = mix(col, copperPeak, pow(spec1, 0.8) * 0.65);
                    col += brushed + vec3(1.0, 0.82, 0.74) * (spec2 * 0.20 + fresnel * 0.26);
                }
                else
                {
                    // Gold Minted Bar (5,000 PX MetalMark & 25,000 PX 1kg Sovereign)
                    float microGrain = (Hash21(vec2(floor(vUv.x * 520.0), floor(vUv.y * 18.0))) - 0.5) * 0.035;
                    float diagLight = smoothstep(-0.5, 0.95, dot(vUv - 0.5, normalize(vec2(0.65, 0.75))) + V.x * 0.42);
                    float rayGlint = pow(abs(cos((angle - viewAngle) * 3.0)), 3.0) * smoothstep(1.1, 0.0, r);

                    vec3 goldDeep = vec3(0.48, 0.33, 0.08);
                    vec3 goldRich = vec3(0.88, 0.68, 0.22);
                    vec3 goldSpecular = vec3(1.0, 0.93, 0.62);

                    col = mix(goldDeep, goldRich, 0.38 + 0.62 * diagLight);
                    col = mix(col, goldSpecular, clamp(rayGlint * 0.55 + spec1 * 0.72, 0.0, 0.92));
                    col += vec3(1.0, 0.94, 0.70) * (spec2 * 0.22 + fresnel * 0.30) + microGrain;
                }

                col += vec3(0.85, 0.98, 0.85) * uBurst * 0.35;

                vec4 ov = texture2D(uOverlay, vUv);
                vec3 ovLit = ov.rgb * (0.94 + 0.25 * spec1);
                col = mix(col, ovLit, ov.a);

                gl_FragColor = vec4(col, 1.0);
            }
        `})}function rc(i,e){return new xt({uniforms:{uTime:{value:0},uGemVariant:{value:i},uOverlay:{value:e},uBurst:{value:0}},vertexShader:us,fragmentShader:`
            uniform float uTime;
            uniform int uGemVariant;
            uniform sampler2D uOverlay;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            varying vec3 vLocalView;

            ${ds}

            vec3 HexPavilionSample(vec2 p)
            {
                vec2 q = abs(p);
                float hexDist = max(q.x * 1.18, q.x * 0.58 + q.y * 0.88);
                float stepTier = fract(hexDist * 4.4);
                float facetBand = smoothstep(0.0, 0.14, stepTier) * smoothstep(1.0, 0.84, stepTier);
                float sector = floor((atan(p.y, p.x) + 3.14159) / 0.523599);
                float sectorTilt = sin(sector * 2.3 + hexDist * 5.2);
                float inclusion = Fbm(p * 7.2 + vec2(1.9, -2.1));
                return vec3(hexDist, facetBand * (0.5 + 0.5 * sectorTilt), inclusion);
            }

            void main()
            {
                vec3 N = normalize(vWorldNormal);
                vec3 V = normalize(cameraPosition - vWorldPos);
                vec3 L1 = normalize(vec3(2.6, 3.6, 4.4));
                vec3 L2 = normalize(vec3(-3.0, -1.8, 3.2));
                vec3 H1 = normalize(L1 + V);
                vec3 H2 = normalize(L2 + V);

                float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
                float fresnel = pow(1.0 - ndotv, 3.0);
                float spec = pow(max(dot(N, H1), 0.0), 115.0);
                float specBroad = pow(max(dot(N, H2), 0.0), 26.0);

                vec2 uv = vUv;
                vec2 centered = (uv - 0.5) * vec2(1.0, 1.40);
                vec3 localV = normalize(vLocalView);
                vec3 col = vec3(0.0);

                if (uGemVariant == 0)
                {
                    // IMPERIAL JADE HEX CHIP (Translucent Nephrite + Celadon Veining + Subsurface Glow)
                    vec2 sssShift = localV.xy * 0.055;
                    float cloud1 = Fbm(uv * vec2(3.0, 4.2) + vec2(0.8, 0.5));
                    float cloud2 = Fbm(uv * vec2(6.0, 8.2) + sssShift + cloud1 * 1.15);
                    float fineVein = smoothstep(0.46, 0.52, abs(Fbm(uv * vec2(4.6, 6.4) + cloud1 * 1.6) - 0.5));

                    vec3 deepJade = vec3(0.032, 0.20, 0.12);
                    vec3 midImperial = vec3(0.12, 0.49, 0.30);
                    vec3 milkyCeladon = vec3(0.46, 0.80, 0.60);

                    col = mix(deepJade, midImperial, smoothstep(0.22, 0.78, cloud1));
                    col = mix(col, milkyCeladon, smoothstep(0.48, 0.86, cloud2) * 0.55);
                    col = mix(col, vec3(0.70, 0.90, 0.76), (1.0 - fineVein) * 0.30);

                    float hexEdge = max(abs(centered.x) * 1.18, abs(centered.x) * 0.58 + abs(centered.y) * 0.88);
                    float edgeThin = smoothstep(0.32, 0.64, hexEdge);
                    float wrapLight = clamp((dot(N, L1) + 0.55) / 1.55, 0.0, 1.0);
                    col += vec3(0.24, 0.88, 0.54) * (0.26 * wrapLight + 0.36 * edgeThin);
                    col += vec3(0.92, 1.0, 0.94) * pow(max(dot(N, H1), 0.0), 58.0) * 0.48;
                    col += vec3(0.58, 0.96, 0.76) * fresnel * 0.36;
                }
                else if (uGemVariant == 1 || uGemVariant == 2 || uGemVariant == 3)
                {
                    // REFRACTIVE CRYSTAL HEX CHIPS: 1 = Emerald (IOR 1.58), 2 = Ruby (IOR 1.77), 3 = Sapphire (IOR 1.77)
                    float baseIor = (uGemVariant == 1) ? 1.58 : 1.77;
                    vec3 refrR = refract(-localV, vec3(0.0, 0.0, 1.0), 1.0 / (baseIor - 0.010));
                    vec3 refrG = refract(-localV, vec3(0.0, 0.0, 1.0), 1.0 / baseIor);
                    vec3 refrB = refract(-localV, vec3(0.0, 0.0, 1.0), 1.0 / (baseIor + 0.014));

                    vec2 shiftR = refrR.xy * 0.14;
                    vec2 shiftG = refrG.xy * 0.14;
                    vec2 shiftB = refrB.xy * 0.14;

                    vec3 l1 = HexPavilionSample(centered + shiftG * 0.65);
                    vec3 l2 = HexPavilionSample(centered * 1.18 + shiftG * 1.45);
                    vec3 l3 = HexPavilionSample(centered * 0.85 + shiftG * 2.25);

                    float fR = HexPavilionSample(centered * 1.18 + shiftR * 1.45).y;
                    float fB = HexPavilionSample(centered * 1.18 + shiftB * 1.45).y;

                    float opticalDepth = (0.36 + 0.58 * l1.x) / max(ndotv, 0.32);
                    vec3 absorbCoeff = (uGemVariant == 1)
                        ? vec3(4.8, 0.22, 0.92)
                        : (uGemVariant == 2)
                            ? vec3(0.32, 4.4, 3.3)
                            : vec3(3.8, 1.75, 0.28);

                    vec3 absorption = exp(-opticalDepth * absorbCoeff);

                    float t = uTime * 0.35;
                    float caustic = pow(Fbm(centered * 3.2 + shiftG * 2.6 + vec2(sin(t * 0.4) * 0.16, cos(t * 0.35) * 0.16)), 1.4);
                    float pavFlash = pow(clamp(l1.y * 0.58 + l2.y * 0.76 + l3.y * 0.40, 0.0, 1.0), 1.35);

                    vec3 gemCore = (uGemVariant == 1)
                        ? vec3(0.004, 0.17, 0.11)
                        : (uGemVariant == 2)
                            ? vec3(0.14, 0.006, 0.024)
                            : vec3(0.008, 0.032, 0.15);

                    vec3 gemCausticCol = (uGemVariant == 1)
                        ? vec3(0.02, 0.88, 0.56)
                        : (uGemVariant == 2)
                            ? vec3(1.0, 0.14, 0.28)
                            : vec3(0.20, 0.56, 1.0);

                    vec3 dispersed = vec3(
                        pow(clamp(fR, 0.0, 1.0), 1.7) * (uGemVariant == 2 ? 1.25 : 0.16),
                        pavFlash * (uGemVariant == 1 ? 1.28 : 0.55),
                        pow(clamp(fB, 0.0, 1.0), 1.4) * (uGemVariant == 3 ? 1.30 : 0.78)
                    );

                    col = gemCore + (gemCausticCol * caustic + dispersed * 0.90) * absorption;
                    col += gemCausticCol * smoothstep(0.45, 0.80, l2.z) * 0.20 * absorption;

                    col += vec3(0.95, 0.98, 1.0) * spec * 0.92;
                    col += gemCausticCol * (specBroad * 0.25 + fresnel * 0.52);
                }
                else
                {
                    // SMOOTH SILKY BLACK OPAL HEX CHIP (Zero Voronoi / Continuous Iridescent Clouds)
                    float t = uTime * 0.24;
                    vec3 colBase = vec3(0.012, 0.018, 0.026);
                    vec2 p1 = uv * vec2(2.4, 3.2) + localV.xy * 0.08;
                    vec2 warp = vec2(
                        Fbm(p1 + vec2(t * 0.45, -t * 0.32)),
                        Fbm(p1 + vec2(-t * 0.36, t * 0.41) + vec2(3.7, 1.9))
                    );
                    float cA = Fbm(p1 + warp * 1.45);
                    float cB = Fbm(uv * vec2(3.4, 4.6) + localV.xy * 0.15 + warp * 1.1 - vec2(t * 0.28, -t * 0.22));

                    vec3 specA = mix(ThinFilmSpectrum(cA * 1.45 + dot(V.xy, vec2(0.75, 0.55)) + ndotv * 0.85 + t * 0.18), vec3(0.08, 0.96, 0.78), 0.28);
                    vec3 specB = mix(ThinFilmSpectrum(cB * 1.85 - dot(V.xy, vec2(0.55, 0.80)) + ndotv * 0.65 - t * 0.14 + 0.35), vec3(0.58, 0.26, 0.98), 0.26);

                    col = colBase + specA * smoothstep(0.36, 0.76, cA) * 0.65 + specB * smoothstep(0.42, 0.82, cB) * 0.48;
                    col += vec3(0.90, 0.98, 1.0) * spec * 0.85;
                    col += vec3(0.28, 0.94, 0.88) * (specBroad * 0.20 + fresnel * 0.48);
                }

                col += vec3(0.9, 1.0, 0.95) * uBurst * 0.35;

                vec4 ov = texture2D(uOverlay, uv);
                if (uGemVariant == 4)
                {
                    float flowWave = 0.5 + 0.5 * sin(uv.y * 6.8 - uTime * 2.3 + uv.x * 3.0 + Fbm(uv * 3.6 + uTime * 0.25) * 2.0);
                    float brightSweep = pow(flowWave, 2.0);
                    vec3 emissiveFlow = mix(vec3(0.95, 0.99, 1.0), vec3(1.52, 1.58, 1.66), brightSweep);
                    col = mix(col, emissiveFlow, ov.a);
                }
                else
                {
                    vec3 ovLit = ov.rgb * (0.98 + 0.30 * spec);
                    col = mix(col, ovLit, ov.a);
                }

                gl_FragColor = vec4(col, 1.0);
            }
        `})}function vr(i,e,t,n,r,s){i.beginPath(),i.moveTo(e+s,t),i.lineTo(e+n-s,t),i.quadraticCurveTo(e+n,t,e+n,t+s),i.lineTo(e+n,t+r-s),i.quadraticCurveTo(e+n,t+r,e+n-s,t+r),i.lineTo(e+s,t+r),i.quadraticCurveTo(e,t+r,e,t+r-s),i.lineTo(e,t+s),i.quadraticCurveTo(e,t,e+s,t),i.closePath()}function Cu(i,e,t,n,r,s){i.save(),vr(i,e,t,n,r,14);let o=i.createLinearGradient(e,t,e+n,t+r);s==="warm"?(o.addColorStop(0,"#f3d49b"),o.addColorStop(.45,"#c49652"),o.addColorStop(.7,"#f7dfb1"),o.addColorStop(1,"#966c32")):s==="gunmetal"?(o.addColorStop(0,"#a4adb8"),o.addColorStop(.45,"#66707c"),o.addColorStop(.7,"#b8c0ca"),o.addColorStop(1,"#4f5761")):s==="emerald"?(o.addColorStop(0,"#d8f5e5"),o.addColorStop(.45,"#8abca2"),o.addColorStop(.7,"#e2faec"),o.addColorStop(1,"#629078")):s==="iridescent"?(o.addColorStop(0,"#d9f2ff"),o.addColorStop(.35,"#bfa8f8"),o.addColorStop(.7,"#f5d6b0"),o.addColorStop(1,"#8ddbd4")):(o.addColorStop(0,"#eef2f7"),o.addColorStop(.45,"#aeb8c6"),o.addColorStop(.7,"#f4f7fb"),o.addColorStop(1,"#828e9e")),i.fillStyle=o,i.fill(),i.lineWidth=2.2,i.strokeStyle="rgba(10, 12, 16, 0.55)",i.stroke(),i.strokeStyle="rgba(18, 22, 28, 0.52)",i.lineWidth=2;let a=e+n*.5,c=t+r*.5,l=n*.34,u=r*.42;vr(i,a-l*.5,c-u*.5,l,u,8),i.stroke(),i.beginPath(),i.moveTo(e+6,t+r*.33),i.lineTo(a-l*.5,t+r*.33),i.moveTo(e+6,t+r*.67),i.lineTo(a-l*.5,t+r*.67),i.moveTo(a+l*.5,t+r*.33),i.lineTo(e+n-6,t+r*.33),i.moveTo(a+l*.5,t+r*.67),i.lineTo(e+n-6,t+r*.67),i.moveTo(a,t+5),i.lineTo(a,c-u*.5),i.moveTo(a,c+u*.5),i.lineTo(a,t+r-5),i.stroke(),i.restore()}function Au(i,e,t,n,r){i.save(),i.strokeStyle=r,i.lineWidth=3.2*n,i.lineCap="round";for(let s=1;s<=4;s++)i.beginPath(),i.arc(e,t,s*9.5*n,-.58,.58),i.stroke();i.restore()}function jg(i,e,t,n,r){i.save(),i.translate(e,t),i.fillStyle=r;for(let s=0;s<4;s++)i.save(),i.rotate(s*Math.PI/2),i.beginPath(),i.moveTo(0,-4),i.quadraticCurveTo(n*.24,-n*.52,0,-n),i.quadraticCurveTo(-n*.24,-n*.52,0,-4),i.closePath(),i.fill(),i.restore();i.restore()}function So(i,e,t,n,r){i.save(),i.translate(e,t),i.fillStyle=r,i.beginPath(),i.moveTo(-n*.7,n*.45),i.lineTo(0,-n*.55),i.lineTo(n*.7,n*.45),i.lineTo(n*.36,n*.45),i.lineTo(0,-n*.08),i.lineTo(-n*.36,n*.45),i.closePath(),i.fill(),i.beginPath(),i.moveTo(0,n*.14),i.lineTo(n*.22,n*.45),i.lineTo(0,n*.76),i.lineTo(-n*.22,n*.45),i.closePath(),i.fill(),i.restore()}function Ru(i,e,t,n,r,s){i.save(),s==="filled"?(i.fillStyle="rgba(255, 255, 255, 0.32)",i.beginPath(),i.arc(e-n*.58,t,n,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.62)",i.beginPath(),i.arc(e+n*.58,t,n,0,Math.PI*2),i.fill()):(i.strokeStyle=r,i.lineWidth=2.6,i.beginPath(),i.arc(e-n*.58,t,n,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(e+n*.58,t,n,0,Math.PI*2),i.stroke()),i.restore()}function Iu(i){switch(i.id){case"gem-jade":return{primary:"#ffe484",subtle:"#f2c65a",accent:"#ffd866",shadow:"rgba(2, 20, 12, 0.90)",shadowBlur:6,tileBg:"rgba(4, 24, 15, 0.52)"};case"metal-tungsten":return{primary:"#f9db82",subtle:"#dcb658",accent:"#ffdf85",shadow:"rgba(0, 0, 0, 0.94)",shadowBlur:7,tileBg:"rgba(4, 5, 8, 0.68)"};case"metal-carbon":return{primary:"#f4f8ff",subtle:"#c8d4e6",accent:"#e2ecff",shadow:"rgba(0, 0, 0, 0.94)",shadowBlur:6,tileBg:"rgba(6, 8, 12, 0.66)"};case"gem-black-opal":return{primary:"#ffffff",subtle:"#eef8ff",accent:"#ffffff",shadow:"rgba(210, 246, 255, 0.78)",shadowBlur:10,tileBg:"rgba(4, 8, 14, 0.52)"};case"gem-emerald":return{primary:"#f4fff8",subtle:"#c8f0da",accent:"#e2ffef",shadow:"rgba(1, 20, 10, 0.92)",shadowBlur:7,tileBg:"rgba(1, 24, 14, 0.52)"};case"amber-ignition":return{primary:"#fff7e6",subtle:"#ffd58a",accent:"#ff8a2a",shadow:"rgba(22, 5, 0, 0.96)",shadowBlur:8,tileBg:"rgba(26, 8, 0, 0.55)"};case"metal-cobalt":return{primary:"#f4f9ff",subtle:"#bcdfff",accent:"#e0f0ff",shadow:"rgba(2, 8, 28, 0.92)",shadowBlur:6,tileBg:"rgba(4, 14, 38, 0.58)"};case"metal-bismuth":return{primary:"#ffffff",subtle:"#eaf3ff",accent:"#ffffff",shadow:"rgba(3, 5, 12, 0.98)",shadowBlur:9,tileBg:"rgba(6, 8, 16, 0.66)"};case"metal-titanium":default:return{primary:"#ffffff",subtle:"#d8e4f5",accent:"#eef5ff",shadow:"rgba(4, 9, 18, 0.90)",shadowBlur:6,tileBg:"rgba(8, 12, 20, 0.54)"}}}function Hi(i,e){i.shadowColor=e.shadow,i.shadowBlur=e.shadowBlur,i.shadowOffsetX=0,i.shadowOffsetY=e.shadowBlur>=9?0:2}function fs(i){i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetX=0,i.shadowOffsetY=0}function Pu(i,e,t,n,r,s,o){i.save(),vr(i,e,t,n,n*1.12,12),i.fillStyle=o||"rgba(8, 12, 18, 0.52)",i.fill(),i.lineWidth=2.2,i.strokeStyle=s,i.stroke(),i.fillStyle=s,i.font='600 18px "Inter", "Segoe UI", system-ui, sans-serif',i.textAlign="left",i.fillText(r.atomicNumber,e+12,t+26),i.font='700 44px "Space Grotesk", "Inter", system-ui, sans-serif',i.textAlign="center",i.fillText(r.atomicSymbol,e+n*.5,t+72),i.font='500 13px "JetBrains Mono", "Consolas", monospace',i.fillText(r.atomicMass,e+n*.5,t+96),i.restore()}function si(i,e,t,n,r,s,o,a,c,l){i.save(),i.font=c,i.fillStyle=l,i.textAlign="center",i.textBaseline="middle";let u=Array.from(e),h=Math.max(u.length-1,1);for(let d=0;d<u.length;d++){let f=u.length===1?.5:d/h,g=s+(o-s)*f;i.save(),i.translate(t+Math.cos(g)*r,n+Math.sin(g)*r),i.rotate(a?g-Math.PI*.5:g+Math.PI*.5),i.fillText(u[d],0,0),i.restore()}i.restore()}function Lu(i,e,t){let n=t?646:1024,r=t?1024:646,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d");o.clearRect(0,0,n,r);let a=(e||"SULTAN ALADIN").trim().toUpperCase().slice(0,22),c=Iu(i),l=c.primary,u=c.subtle;t?(Hi(o,c),So(o,94,96,30,i.shaderFamily==="amber"?c.accent:l),Au(o,n-108,96,1.05,l),fs(o),Cu(o,n*.5-56,224,112,86,i.chipTone),i.shaderFamily==="metal"?(Pu(o,n*.5-54,370,108,i,l,c.tileBg),Hi(o,c)):(Hi(o,c),o.fillStyle=l,o.font='600 40px "Space Grotesk", "Inter", system-ui, sans-serif',o.textAlign="center",o.fillText(i.name.toUpperCase(),n*.5,434),o.fillStyle=u,o.font='500 18px "JetBrains Mono", "Consolas", monospace',o.fillText(i.edition,n*.5,468),o.textAlign="left"),o.fillStyle=u,o.font='500 22px "JetBrains Mono", "Consolas", monospace',o.fillText(`\u2022\u2022 ${i.last4}   12/29`,66,744),o.fillStyle=l,o.font='600 32px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(a,66,804),o.fillStyle=u,o.font='500 18px "JetBrains Mono", "Consolas", monospace',o.fillText(i.isOneTime?"ONE-TIME \xB7 NO MONTHLY FEE":`+${i.monthlyPxDrip.toLocaleString()} PX / MO`,66,848),o.fillStyle=u,o.font='500 17px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(`${i.name} Private Card`,66,946),Ru(o,n-110,934,32,l,"filled"),fs(o)):(Hi(o,c),i.shaderFamily==="gemstone"?(o.save(),o.strokeStyle=l,o.lineWidth=3.8,o.beginPath(),o.arc(88,86,25,-.35,Math.PI*1.65),o.stroke(),o.beginPath(),o.moveTo(78,86),o.lineTo(86,94),o.lineTo(105,75),o.stroke(),o.restore(),o.fillStyle=l,o.font='600 28px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(i.name.toUpperCase(),132,86),o.fillStyle=u,o.font='500 15px "JetBrains Mono", "Consolas", monospace',o.fillText(`${i.gemFormula} \xB7 ${i.edition}`,132,110)):i.shaderFamily==="amber"?(o.fillStyle=l,o.font='600 40px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText("Amber",72,102),o.fillStyle=u,o.font='600 14px "JetBrains Mono", "Consolas", monospace',o.fillText("IGNITION \xB7 ANIMATED FIRE",74,128)):(o.fillStyle=l,o.font='600 32px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText("PIXELCOIN",72,92),o.fillStyle=u,o.font='500 16px "JetBrains Mono", "Consolas", monospace',o.fillText(`${i.name.toUpperCase()} \xB7 ${i.edition}`,72,120)),i.shaderFamily==="metal"?(fs(o),Pu(o,n-156,56,94,i,l,c.tileBg),Hi(o,c)):i.shaderFamily==="amber"?So(o,n-104,96,36,c.accent):jg(o,n-98,92,30,l),fs(o),Cu(o,74,248,114,86,i.chipTone),Hi(o,c),Au(o,214,291,1,l),i.id==="metal-tungsten"||i.id==="metal-carbon"?(o.fillStyle=u,o.font='500 15px "JetBrains Mono", "Consolas", monospace',o.fillText("BANK SERIAL",74,396),o.fillStyle=l,o.font='500 32px "JetBrains Mono", "Consolas", monospace',o.fillText(i.codeLine,74,434)):(o.fillStyle=u,o.font='500 22px "JetBrains Mono", "Consolas", monospace',o.fillText(`\u2022\u2022 ${i.last4}`,74,474)),o.fillStyle=l,o.font='600 23px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(a,74,558),o.fillStyle=u,o.font='500 17px "JetBrains Mono", "Consolas", monospace',o.fillText("EXP 12/29",430,558),o.fillStyle=u,o.font='500 14px "JetBrains Mono", "Consolas", monospace',o.fillText(`+${i.topUpBonusPct}% PX BONUS \xB7 ${i.cashbackPct}% CASHBACK`,74,588),Ru(o,n-118,536,34,l,i.shaderFamily==="gemstone"?"stroke":"filled"),o.fillStyle=u,o.font='600 13px "Space Grotesk", "Inter", system-ui, sans-serif',o.textAlign="center",o.fillText("PIXEL BANK",n-118,594),o.textAlign="left",fs(o));let h=new Ft(s);return h.colorSpace=ut,h.anisotropy=8,h.needsUpdate=!0,h}function Du(i,e,t){let n=t?646:1024,r=t?1024:646,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d");o.clearRect(0,0,n,r);let a=Iu(i),c=a.primary,l=a.subtle;if(Hi(o,a),t)o.fillStyle="rgba(4, 6, 9, 0.86)",o.fillRect(n-140,0,86,r),o.fillStyle=c,o.font='600 22px "Space Grotesk", "Inter", sans-serif',o.fillText(`UNIQUE ${i.name.toUpperCase()} PERKS`,52,110),i.perks.slice(0,5).forEach((h,d)=>{let f=186+d*108;o.fillStyle=c,o.font='600 20px "JetBrains Mono", monospace',o.fillText(h.value,52,f),o.fillStyle=l,o.font='500 17px "Inter", system-ui, sans-serif',o.fillText(h.title,52,f+30)}),o.fillStyle=l,o.font='500 15px "JetBrains Mono", monospace',o.fillText(`SERIAL ${i.codeLine}`,52,956);else{o.fillStyle="rgba(4, 6, 9, 0.86)",o.fillRect(0,62,n,96),vr(o,64,198,480,56,8),o.fillStyle="rgba(255, 255, 255, 0.08)",o.fill(),o.strokeStyle="rgba(255, 255, 255, 0.22)",o.lineWidth=1.6,o.stroke(),o.fillStyle=l,o.font='italic 500 22px "Georgia", serif',o.fillText((e||"Sultan Aladin").trim().slice(0,22),84,234);let h=o.createLinearGradient(572,198,672,254);h.addColorStop(0,"rgba(90, 240, 200, 0.72)"),h.addColorStop(.5,"rgba(180, 140, 255, 0.78)"),h.addColorStop(1,"rgba(255, 210, 130, 0.72)"),vr(o,572,198,108,56,8),o.fillStyle=h,o.fill(),o.fillStyle="rgba(10, 14, 22, 0.85)",o.font='700 18px "JetBrains Mono", monospace',o.fillText("PX 999",592,233),o.fillStyle=c,o.font='600 17px "Space Grotesk", "Inter", sans-serif',o.fillText(`UNIQUE ${i.name.toUpperCase()} PERKS`,64,308),o.strokeStyle="rgba(255, 255, 255, 0.16)",o.lineWidth=1.2,o.beginPath(),o.moveTo(64,322),o.lineTo(n-64,322),o.stroke(),i.perks.slice(0,5).forEach((d,f)=>{let g=362+f*46;o.fillStyle=l,o.font='500 18px "Inter", system-ui, sans-serif',o.fillText(`\u2022 ${d.title}`,64,g),o.fillStyle=c,o.font='600 18px "JetBrains Mono", monospace',o.textAlign="right",o.fillText(d.value,n-64,g),o.textAlign="left"}),o.fillStyle=l,o.font='500 14px "JetBrains Mono", monospace',o.fillText(`PIXELCOIN BANK \xB7 SERIAL ${i.codeLine} \xB7 CVV 842`,64,608)}let u=new Ft(s);return u.colorSpace=ut,u.anisotropy=8,u.needsUpdate=!0,u}function sc(i,e){let t=i.meshType==="gold-bar-guilloche"||i.meshType==="gold-bar-sovereign",n=i.meshType==="hex-chip",r=t?680:n?768:1024,s=t?1360:1024,o=document.createElement("canvas");o.width=r,o.height=s;let a=o.getContext("2d");a.clearRect(0,0,r,s);let c=r*.5,l=s*.5;if(i.meshType==="round-iridescent"){let h="rgba(26, 22, 18, 0.88)",d="rgba(250, 252, 255, 0.95)";a.strokeStyle="rgba(30, 26, 20, 0.42)",a.lineWidth=4,a.beginPath(),a.arc(c,l,354,0,Math.PI*2),a.stroke(),si(a,e?"PIXELCOIN BANK":"PIXEL COIN",c,l,422,-Math.PI*.72,-Math.PI*.28,!1,'600 50px "Space Grotesk", serif',h),si(a,e?"PRISMATIC 2026":"FRONTIER MINT",c,l,422,Math.PI*.74,Math.PI*.26,!0,'600 34px "Space Grotesk", sans-serif',h),a.fillStyle=d,a.textAlign="center",a.font='italic 600 52px "Georgia", serif',a.fillText(e?"Frontier":"PixelCoin",c,l+166),a.font='700 40px "JetBrains Mono", monospace',a.fillText(`${i.pxValue.toLocaleString()} PX`,c,l+224)}else if(i.meshType==="round-bullion"){let h="rgba(72, 50, 14, 0.78)",d="rgba(255, 245, 212, 0.88)";a.strokeStyle="rgba(84, 58, 16, 0.56)",a.lineWidth=6,a.beginPath(),a.arc(c,l,344,0,Math.PI*2),a.stroke(),si(a,e?"PIXELCOIN TREASURY 999.9":"PIXEL COIN  FINE MINT  999.9",c,l,416,-Math.PI*.92,-Math.PI*.08,!1,'600 44px "Space Grotesk", sans-serif',d),si(a,"2026",c,l,422,Math.PI*.59,Math.PI*.41,!0,'600 46px "Space Grotesk", sans-serif',d),a.textAlign="center",a.font='700 60px "Space Grotesk", sans-serif',a.fillStyle=h,a.fillText("PixelCoin",c+2,l+92),a.fillStyle=d,a.fillText("PixelCoin",c,l+90),a.font='600 30px "JetBrains Mono", monospace',a.fillText(`\u2116 ${i.serial}`,c,l+144),a.font='600 58px "Space Grotesk", sans-serif',a.fillStyle=h,a.fillText(`${i.pxValue.toLocaleString()} PX`,c+2,l+224),a.fillStyle=d,a.fillText(`${i.pxValue.toLocaleString()} PX`,c,l+222)}else if(i.meshType==="square-hole")if(a.strokeStyle="rgba(60, 42, 10, 0.65)",a.lineWidth=10,a.beginPath(),a.arc(c,l,392,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 245, 200, 0.88)",a.lineWidth=12,a.strokeRect(c-148,l-148,296,296),a.strokeStyle="rgba(56, 38, 10, 0.72)",a.lineWidth=4,a.strokeRect(c-158,l-158,316,316),e){a.save(),a.strokeStyle="rgba(255, 242, 190, 0.88)",a.lineWidth=7;for(let h=0;h<8;h++){let d=h/8*Math.PI*2;a.beginPath(),a.arc(c+Math.cos(d)*268,l+Math.sin(d)*268,42,d-1.2,d+1.8),a.stroke()}a.restore(),si(a,"FRONTIER CASH \xB7 100 PX",c,l,444,-Math.PI*.72,-Math.PI*.28,!1,'600 28px "JetBrains Mono", monospace',"rgba(60, 40, 10, 0.85)")}else{let h=[{ch:"\u6C38",x:c,y:l-266},{ch:"\u901A",x:c+272,y:l+6},{ch:"\u6B63",x:c,y:l+278},{ch:"\u5BF6",x:c-272,y:l+6}];a.textAlign="center",a.textBaseline="middle",a.font='700 132px "Noto Serif SC", "Songti SC", "Georgia", serif',h.forEach(d=>{a.fillStyle="rgba(42, 28, 6, 0.76)",a.fillText(d.ch,d.x+5,d.y+5),a.fillStyle="rgba(255, 244, 198, 0.94)",a.fillText(d.ch,d.x,d.y)}),si(a,"100 PX \xB7 PIXEL DYNASTY",c,l,444,-Math.PI*.68,-Math.PI*.32,!1,'600 28px "JetBrains Mono", monospace',"rgba(60, 40, 10, 0.85)")}else if(i.meshType==="jade-coin"){let h="rgba(255, 232, 152, 0.92)",d="rgba(245, 212, 122, 0.56)";a.strokeStyle=h,a.lineWidth=7,a.beginPath(),a.arc(c,l,384,0,Math.PI*2),a.stroke(),a.strokeStyle=d,a.lineWidth=3,a.beginPath(),a.arc(c,l,240,0,Math.PI*2),a.stroke();for(let f=0;f<24;f++){let g=f/24*Math.PI*2;a.strokeStyle=d,a.lineWidth=3,a.beginPath(),a.moveTo(c+Math.cos(g)*255,l+Math.sin(g)*255),a.lineTo(c+Math.cos(g)*282,l+Math.sin(g)*282),a.stroke()}si(a,e?"FRONTIER IMPERIAL TREASURY":"IMPERIAL JADE \xB7 PIXEL COIN",c,l,336,-Math.PI*.86,-Math.PI*.14,!1,'600 34px "Space Grotesk", serif',h),si(a,"250 PX \xB7 NEPHRITE",c,l,338,Math.PI*.78,Math.PI*.22,!0,'600 32px "JetBrains Mono", monospace',h),a.textAlign="center",a.fillStyle=h,a.font='700 108px "Noto Serif SC", "Georgia", serif',a.fillText(e?"\u798F":"\u7389",c,l+20),a.font='600 34px "JetBrains Mono", monospace',a.fillText("250 PX",c,l+114)}else if(i.meshType==="hex-chip"){let h=i.inkHex||"rgba(244, 250, 255, 0.92)",d="rgba(4, 8, 10, 0.62)",f=[[c,74],[r-82,210],[r-82,s-210],[c,s-74],[82,s-210],[82,210]];a.beginPath(),f.forEach((g,y)=>y===0?a.moveTo(g[0],g[1]):a.lineTo(g[0],g[1])),a.closePath(),a.lineWidth=14,a.strokeStyle=d,a.stroke(),a.lineWidth=4.5,a.strokeStyle=h,a.stroke(),a.textAlign="center",a.fillStyle=h,a.font='700 40px "Space Grotesk", "Inter", sans-serif',a.fillText(e?"PIXELCOIN":i.shortName.toUpperCase(),c,190),a.font='500 22px "JetBrains Mono", monospace',a.fillStyle="rgba(255, 255, 255, 0.72)",a.fillText(e?i.serial:i.gemFormula||"GEM INGOT",c,228),a.fillStyle="rgba(6, 12, 14, 0.34)",a.fillRect(c-170,448,46,290),a.fillRect(c-94,352,50,386),a.fillRect(c-12,292,54,446),a.strokeStyle=h,a.lineWidth=8.5,a.strokeRect(c-170,448,46,290),a.strokeRect(c-94,352,50,386),a.strokeRect(c-12,292,54,446),a.beginPath(),a.arc(c-50,738,218,-Math.PI*.85,-Math.PI*.08),a.stroke(),a.beginPath(),a.arc(c+135,650,54,0,Math.PI*2),a.fillStyle="rgba(6, 12, 14, 0.42)",a.fill(),a.stroke(),a.save(),a.translate(r-144,430),a.rotate(Math.PI*.5),a.fillStyle=h,a.font='700 42px "JetBrains Mono", monospace',a.fillText(`${i.pxValue.toLocaleString()} PX`,0,0),a.restore()}else if(i.meshType==="gold-bar-guilloche"){let h="rgba(78, 50, 8, 0.86)",d="rgba(255, 246, 206, 0.90)";a.strokeStyle=h,a.lineWidth=4,a.strokeRect(26,26,r-52,s-52),a.strokeStyle=d,a.lineWidth=1.5,a.strokeRect(36,36,r-72,s-72),a.fillStyle=h,a.font='700 28px "Space Grotesk", sans-serif',a.textAlign="left",a.fillText("PixelMark",54,82),a.textAlign="right",a.font='700 44px "Space Grotesk", sans-serif',a.fillText("5000",r-54,86);let f=550;a.save(),a.translate(c,f),a.strokeStyle="rgba(110, 74, 14, 0.34)",a.lineWidth=1.4;for(let m=0;m<64;m++){let p=m/64*Math.PI*2,x=m%2===0?285:220;a.beginPath(),a.moveTo(Math.cos(p)*62,Math.sin(p)*62),a.lineTo(Math.cos(p)*x,Math.sin(p)*x),a.stroke()}let g=(m,p,x)=>{a.beginPath();for(let v=0;v<=x;v++){let _=p+v/x*Math.PI*2,T=Math.cos(_)*m,E=Math.sin(_)*m;v===0?a.moveTo(T,E):a.lineTo(T,E)}a.stroke()};a.strokeStyle=h,a.lineWidth=2.6,g(245,-Math.PI*.5,6),g(245,-Math.PI*.5,3),g(245,Math.PI*.5,3);for(let m=1;m<=4;m++){let p=58+m*26;a.strokeStyle="rgba(84, 54, 10, 0.62)",a.lineWidth=1.5,a.beginPath(),a.arc(0,0,p,0,Math.PI*2),a.stroke();let x=m*4;a.fillStyle=h;for(let v=0;v<x;v++){let _=v/x*Math.PI*2+m*.4;a.beginPath(),a.arc(Math.cos(_)*p,Math.sin(_)*p,3.2,0,Math.PI*2),a.fill()}}a.fillStyle="rgba(54, 34, 6, 0.92)",a.beginPath(),a.moveTo(0,-48),a.lineTo(44,32),a.lineTo(-44,32),a.closePath(),a.fill(),a.fillStyle=d,a.beginPath(),a.arc(0,4,8,0,Math.PI*2),a.fill(),a.restore(),a.textAlign="left",a.fillStyle=h,a.font='700 62px "Space Grotesk", sans-serif',a.fillText("AU",54,905),a.fillText("RU",54,962),a.fillText("M",54,1019),a.font='600 17px "JetBrains Mono", monospace',[["SYM","Au"],["NUM","79"],["MASS","196.9"],["PURE","999.9"],["VAL","5000 PX"]].forEach((m,p)=>{let x=875+p*34;a.textAlign="right",a.fillStyle="rgba(92, 60, 12, 0.72)",a.fillText(m[0],r-148,x),a.fillStyle=h,a.fillText(m[1],r-54,x)}),a.textAlign="left",a.fillStyle=h,a.font='700 84px "Space Grotesk", sans-serif',a.fillText("5,000",54,1140),a.font='600 22px "Space Grotesk", sans-serif',a.fillText(e?"CERTIFIED ASSAY \xB7 FRONTIER BANK":"24 KARAT GOLD \xB7 500G MINTED BAR",54,1185),a.font='600 18px "JetBrains Mono", monospace',a.fillText(`999.9 PURE \xB7 SERIAL ${i.serial} \xB7 PIXELCOIN`,54,1220),a.strokeStyle="rgba(94, 62, 12, 0.42)",a.lineWidth=1.4;for(let m=0;m<9;m++){a.beginPath();for(let p=44;p<=r-44;p+=12){let x=1265+m*6+Math.sin(p*.025+m*.35)*9;p===44?a.moveTo(p,x):a.lineTo(p,x)}a.stroke()}}else{let h="rgba(68, 44, 6, 0.90)",d="rgba(255, 248, 212, 0.88)";vr(a,44,44,r-88,s-88,24),a.lineWidth=8,a.strokeStyle=h,a.stroke(),a.textAlign="center",a.fillStyle=h,a.font='700 44px "Space Grotesk", sans-serif',a.fillText("FRONTIER",c,175),a.font='600 22px "JetBrains Mono", monospace',a.fillText("SOVEREIGN TREASURY",c,218),So(a,c,420,96,h),So(a,c-3,417,96,d),a.fillStyle=h,a.font='700 58px "Space Grotesk", sans-serif',a.fillText("1000g",c,670),a.font='600 32px "Space Grotesk", sans-serif',a.fillText("FINE GOLD",c,730),a.font='700 52px "JetBrains Mono", monospace',a.fillText("999.9",c,805),a.strokeStyle=h,a.lineWidth=3,a.beginPath(),a.moveTo(140,880),a.lineTo(r-140,880),a.stroke(),a.font='700 68px "Space Grotesk", sans-serif',a.fillText("25,000 PX",c,985),a.font='600 26px "JetBrains Mono", monospace',a.fillText(`ASSAY \u2116 ${i.serial}`,c,1185)}let u=new Ft(o);return u.colorSpace=ut,u.anisotropy=8,u.needsUpdate=!0,u}function To(i,e,t){let n=i*.5,r=e*.5,s=Math.min(t,n,r),o=new at;return o.moveTo(-n+s,-r),o.lineTo(n-s,-r),o.quadraticCurveTo(n,-r,n,-r+s),o.lineTo(n,r-s),o.quadraticCurveTo(n,r,n-s,r),o.lineTo(-n+s,r),o.quadraticCurveTo(-n,r,-n,r-s),o.lineTo(-n,-r+s),o.quadraticCurveTo(-n,-r,-n+s,-r),o}function Eo(i,e){let t=i*.5,n=e*.5,r=n*.58,s=new at;return s.moveTo(0,n),s.lineTo(t,r),s.lineTo(t,-r),s.lineTo(0,-n),s.lineTo(-t,-r),s.lineTo(-t,r),s.closePath(),s}function Qg(i,e){let t=new at;t.absarc(0,0,i,0,Math.PI*2,!1);let n=new Jt;return n.moveTo(-e,-e),n.lineTo(e,-e),n.lineTo(e,e),n.lineTo(-e,e),n.closePath(),t.holes.push(n),t}function ps(i,e,t,n){let r=new Ht(i,n),s=r.attributes.position,o=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)o[a*2]=s.getX(a)/e+.5,o[a*2+1]=s.getY(a)/t+.5;return r.setAttribute("uv",new bt(o,2)),r}function ev(i,e,t,n){let r=new $t(i,i,e,n,2,!0),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o),c=s.getZ(o),l=Math.atan2(c,a),u=Math.sin(l*t)*.017,h=(i+u)/i;s.setX(o,a*h),s.setZ(o,c*h)}return r.computeVertexNormals(),r.rotateX(Math.PI*.5),r}function tv(i){let e=new at,t=.48,n=.25,r=[];for(let h=0;h<6;h++){let d=h*Math.PI/3-Math.PI/6;r.push([Math.cos(d),Math.sin(d)])}e.moveTo(r[1][0]*t,r[1][1]*t),e.lineTo(r[2][0]*t,r[2][1]*t),e.lineTo(r[3][0]*t,r[3][1]*t),e.lineTo(r[4][0]*t,r[4][1]*t),e.lineTo(r[5][0]*t,r[5][1]*t),e.lineTo(r[5][0]*n,r[5][1]*n),e.lineTo(r[4][0]*n,r[4][1]*n),e.lineTo(r[3][0]*n,r[3][1]*n),e.lineTo(r[2][0]*n,r[2][1]*n),e.lineTo(r[1][0]*n,r[1][1]*n),e.closePath();let s={depth:.055,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.018,bevelThickness:.018},o=new Qe,a=new Je(e,s);a.center(),o.add(new Z(a,i));let c=new at;c.moveTo(.26,.12),c.lineTo(.39,0),c.lineTo(.26,-.12),c.lineTo(.13,0),c.closePath();let l=new Je(c,{depth:.05,bevelEnabled:!0,bevelSegments:2,bevelSize:.012,bevelThickness:.012}),u=new Z(l,i);return u.position.z=-.025,o.add(u),o}function nv(i){let e=new Qe,t={depth:.042,bevelEnabled:!0,bevelSegments:2,bevelSize:.011,bevelThickness:.011},n=new at;n.moveTo(-.46,-.02),n.lineTo(-.14,.3),n.lineTo(.12,.04),n.lineTo(.01,-.07),n.lineTo(-.14,.08),n.lineTo(-.35,-.13),n.closePath(),e.add(new Z(new Je(n,t),i));let r=new at;r.moveTo(.02,.18),r.lineTo(.32,.48),r.lineTo(.43,.37),r.lineTo(.24,.18),r.lineTo(.43,-.01),r.lineTo(.32,-.12),r.closePath(),e.add(new Z(new Je(r,t),i));let s=new at;s.moveTo(0,.09),s.lineTo(.09,0),s.lineTo(0,-.09),s.lineTo(-.09,0),s.closePath();let o=new Je(s,t),a=new Z(o,i);a.position.set(-.14,-.08,0),e.add(a);let c=new Z(o,i);return c.position.set(.38,.18,0),e.add(c),e.position.set(0,.14,-.01),e}function iv(i){let e=new ri(i),t=new bn;t.background=new _e(197894);let n=(s,o,a,c,l,u,h,d)=>{let f=new Xt({side:zt});f.color.setRGB(a,c,l);let g=new Z(new pn(s,o),f);g.position.set(u,h,d),g.lookAt(0,0,0),t.add(g)};n(10,2.8,3.8,3.9,4,4.5,7.5,5.5),n(8,1.6,3.2,3.5,3.4,-6.5,4.5,4),n(12,1.4,2.6,2.8,2.9,0,8.5,-2.5),n(6,2,1.6,2.4,2,-5.5,-2.5,5.5),n(7,1.8,2.2,2,1.7,6,-3,-4),n(11,2.2,1.8,2.1,2,0,-6,4.5),n(1.2,1.2,6.5,6.8,7,2.2,5.2,6.8),n(1,1,5.5,6.2,5.8,-3.8,5.8,6.2);let r=e.fromScene(t,.018);return e.dispose(),r.texture}function rv(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d"),s=t.createLinearGradient(0,0,512,512);s.addColorStop(0,"#022613"),s.addColorStop(.32,"#065c2e"),s.addColorStop(.58,"#03381b"),s.addColorStop(.82,"#09753b"),s.addColorStop(1,"#022110"),t.fillStyle=s,t.fillRect(0,0,512,512),r.fillStyle="#808080",r.fillRect(0,0,512,512);let o=41809,a=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let u=0;u<24;u++){let h=a()*512,d=a()*512,f=80+a()*260,g=Math.floor(a()*6)*Math.PI/6+(a()-.5)*.08,y=h+Math.cos(g)*f,m=d+Math.sin(g)*f,p=t.createLinearGradient(h,d,y,m),x=a()>.45;p.addColorStop(0,"rgba(0, 0, 0, 0)"),p.addColorStop(.5,x?"rgba(28, 224, 118, 0.24)":"rgba(1, 20, 10, 0.48)"),p.addColorStop(1,"rgba(0, 0, 0, 0)"),t.strokeStyle=p,t.lineWidth=10+a()*34,t.beginPath(),t.moveTo(h,d),t.lineTo(y,m),t.stroke(),r.strokeStyle=x?"rgba(215, 215, 215, 0.30)":"rgba(40, 40, 40, 0.35)",r.lineWidth=8+a()*26,r.beginPath(),r.moveTo(h,d),r.lineTo(y,m),r.stroke()}for(let u=0;u<55;u++){let h=a()*512,d=a()*512,f=16+a()*62,g=t.createRadialGradient(h,d,1,h,d,f);g.addColorStop(0,"rgba(115, 255, 178, 0.16)"),g.addColorStop(.45,"rgba(22, 168, 86, 0.09)"),g.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=g,t.beginPath(),t.arc(h,d,f,0,Math.PI*2),t.fill()}for(let u=0;u<90;u++){let h=a()*512,d=a()*512,f=14+a()*58,g=a()*Math.PI*2;t.strokeStyle=a()>.35?"rgba(150, 255, 198, 0.18)":"rgba(2, 24, 12, 0.32)",t.lineWidth=.8+a()*1.6,t.beginPath(),t.moveTo(h,d),t.quadraticCurveTo(h+Math.cos(g+.35)*f*.5,d+Math.sin(g+.35)*f*.5,h+Math.cos(g)*f,d+Math.sin(g)*f),t.stroke(),r.strokeStyle="rgba(235, 235, 235, 0.25)",r.lineWidth=1.1,r.beginPath(),r.moveTo(h,d),r.lineTo(h+Math.cos(g)*f,d+Math.sin(g)*f),r.stroke()}let c=new Ft(e);c.colorSpace=ut,c.wrapS=Qt,c.wrapT=Qt,c.anisotropy=8;let l=new Ft(n);return l.wrapS=Qt,l.wrapT=Qt,l.anisotropy=8,{colorMap:c,bumpMap:l}}function Uu(i,e,t){let n=i*.5,r=e*.5,s=Math.min(t,n*.4,r*.4),o=new at;return o.moveTo(-n+s,-r),o.lineTo(n-s,-r),o.lineTo(n,-r+s),o.lineTo(n,r-s),o.lineTo(n-s,r),o.lineTo(-n+s,r),o.lineTo(-n,r-s),o.lineTo(-n,-r+s),o.closePath(),o}var sn=class{constructor(e){this.mountNode=e,this.scene=new bn,this.scene.background=new _e(0),this.camera=new Mt(34,1,.1,80),this.camera.position.set(0,.28,7.1),this.renderer=new pr({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=lr,this.renderer.toneMappingExposure=1.14,this.mountNode.appendChild(this.renderer.domElement),this.scene.environment=iv(this.renderer),this.ambientLight=new Si(14477045,.62),this.scene.add(this.ambientLight),this.keyLight=new Tn(16777215,2.35),this.keyLight.position.set(4.5,6.8,6),this.scene.add(this.keyLight),this.rimLight=new Tn(8970436,1.45),this.rimLight.position.set(-5,2.5,-4.5),this.scene.add(this.rimLight),this.accentPointLight=new Mi(1631870,3,14,1.5),this.accentPointLight.position.set(0,-1.6,1.8),this.scene.add(this.accentPointLight),this.BuildArchitecturalStudio(),this.heroPivot=new Qe,this.heroPivot.position.set(0,.34,0),this.scene.add(this.heroPivot),this.BuildAmbientParticles(),this.viewMode="single",this.activeEntry=null,this.activeShaders=[],this.physicalEmeraldShells=[],this.physicalEmeraldCores=[],this.emeraldMaps=rv(),this.disposableTextures=[],this.cardholderName="SULTAN ALADIN",this.isPortrait=!1,this.autoSpin=!1,this.flameIntensity=1.05,this.spendDepth=.52,this.usageFrequency=.68,this.targetYaw=.22,this.targetPitch=-.06,this.currentYaw=.22,this.currentPitch=-.06,this.targetCamZ=7.1,this.targetCamY=.28,this.framingOffsetX=0,this.framingZoom=1,this.hoverYaw=0,this.hoverPitch=0,this.burstAmount=0,this.isDragging=!1,this.lastPointerX=0,this.lastPointerY=0,this.clock=new Ti,this.BindPointerControls(),this.HandleResize(),window.addEventListener("resize",()=>this.HandleResize()),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.HandleResize()),this.resizeObserver.observe(this.mountNode)),this.Animate()}BuildArchitecturalStudio(){this.pedestalGroup=new Qe,this.plinthRingMat={color:new _e(1631870)}}BuildAmbientParticles(){let t=new Float32Array(240),n=new Float32Array(80);for(let s=0;s<80;s++)t[s*3]=(Math.random()-.5)*4.8,t[s*3+1]=(Math.random()-.5)*3.4,t[s*3+2]=(Math.random()-.5)*1.8,n[s]=.32+Math.random()*.78;let r=new Ct;r.setAttribute("position",new bt(t,3)),this.particleMat=new sr({color:1631870,size:.044,transparent:!0,opacity:.42,blending:Ei,depthWrite:!1}),this.particles=new Hr(r,this.particleMat),this.particleSpeeds=n,this.scene.add(this.particles)}BindPointerControls(){let e=this.renderer.domElement;e.style.cursor="grab",e.addEventListener("pointerdown",n=>{this.isDragging=!0,this.lastPointerX=n.clientX,this.lastPointerY=n.clientY,e.style.cursor="grabbing",e.setPointerCapture(n.pointerId)}),e.addEventListener("pointermove",n=>{let r=e.getBoundingClientRect(),s=(n.clientX-r.left)/Math.max(r.width,1)*2-1,o=(n.clientY-r.top)/Math.max(r.height,1)*2-1;if(this.isDragging){let a=n.clientX-this.lastPointerX,c=n.clientY-this.lastPointerY;this.lastPointerX=n.clientX,this.lastPointerY=n.clientY,this.targetYaw+=a*.011;let l=this.viewMode==="vault"?-.15:-.82,u=this.viewMode==="vault"?.92:.82;this.targetPitch=rs.clamp(this.targetPitch+c*.0085,l,u)}else this.hoverYaw=s*(this.viewMode==="vault"?.14:.22),this.hoverPitch=o*(this.viewMode==="vault"?.06:.12)});let t=()=>{this.isDragging=!1,e.style.cursor="grab"};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("pointerleave",()=>{this.hoverYaw=0,this.hoverPitch=0,t()})}ClearHeroMeshes(){for(;this.heroPivot.children.length>0;){let e=this.heroPivot.children[0];this.heroPivot.remove(e),e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(n=>n.dispose()):t.material.dispose())})}this.disposableTextures.forEach(e=>e.dispose()),this.disposableTextures=[],this.activeShaders=[],this.physicalEmeraldShells=[],this.physicalEmeraldCores=[]}DisplayEntry(e){this.viewMode="single",this.activeEntry=e,this.pedestalGroup.visible=!0,this.heroPivot.position.set(0,.3,0),this.targetCamZ=7.1,this.targetCamY=.28,this.ClearHeroMeshes();let t=new _e(e.accentHex),n=new _e(e.ambientHex||e.accentHex);if(this.accentPointLight.color.copy(n),this.plinthRingMat.color.copy(t),this.particleMat.color.copy(t),this.particleMat.opacity=e.shaderFamily==="amber"?.88:.38,e.kind==="currency"){let r=this.CreateCurrencyObject(e,!0);this.heroPivot.add(r),this.targetYaw=.3,this.targetPitch=-.05}else{let r=this.CreateCardObject(e,this.isPortrait);this.heroPivot.add(r),this.targetYaw=.2,this.targetPitch=-.06}}DisplayPersonalVault(e,t){this.viewMode="vault",this.activeEntry=null,this.pedestalGroup.visible=!1,this.heroPivot.position.set(0,-.35,0),this.targetCamZ=8.8,this.targetCamY=1.65,this.targetYaw=-.28,this.targetPitch=.34,this.ClearHeroMeshes(),this.accentPointLight.color.set("#f5c851"),this.particleMat.color.set("#f5c851"),this.particleMat.opacity=.32;let n=new Qe,r=new Sn({color:592913,roughness:.3,metalness:.78}),s=new Sn({color:14267225,roughness:.24,metalness:.94}),o=new Sn({color:726803,roughness:.88,metalness:.08}),a=new Z(new qt(6.8,.28,4.4),r);a.position.y=-.14,n.add(a);let c=new Z(new qt(6.35,.04,3.95),o);c.position.y=.02,n.add(c);let l=new Z(new qt(6.86,.05,4.46),s);l.position.y=-.01,n.add(l);let u=new Z(new qt(6.1,.26,1.35),r);u.position.set(0,.15,-1.25),n.add(u);let h=[{id:"chip-jade-hex",x:-2.4,z:1.32,scale:.34},{id:"chip-emerald-hex",x:-1.2,z:1.32,scale:.34},{id:"chip-ruby-hex",x:0,z:1.32,scale:.34},{id:"chip-sapphire-hex",x:1.2,z:1.32,scale:.34},{id:"chip-opal-hex",x:2.4,z:1.32,scale:.34}],d=[{id:"coin-square-hole",x:-2.05,z:.32,scale:.38},{id:"coin-jade-disc",x:-.68,z:.32,scale:.38},{id:"coin-bullion",x:.68,z:.32,scale:.38},{id:"coin-iridescent",x:2.05,z:.32,scale:.38}];[...h,...d].forEach(y=>{let m=e[y.id]||0;if(m<=0)return;let p=Bt(y.id),x=Math.min(m,16),v=.095,_=this.CreateCurrencyObject(p,!1);for(let T=0;T<x;T++){let E=Math.floor(T/8),A=T%8,P=_.clone();P.scale.setScalar(y.scale),P.rotation.x=-Math.PI*.5,P.rotation.z=p.meshType==="hex-chip"?Math.sin(T*1.4)*.08:T*.23+E*.6;let M=Math.sin(T*3.1)*.015+(E===1?.5:0),b=Math.cos(T*2.7)*.015-(E===1?.36:0);P.position.set(y.x+M,.085+A*v,y.z+b),n.add(P)}}),[{id:"bar-gold-mint",x:-1.45,z:-.52,scale:.42,stepY:.095},{id:"bar-sovereign-kg",x:1.45,z:-.52,scale:.44,stepY:.175}].forEach(y=>{let m=e[y.id]||0;if(m<=0)return;let p=Bt(y.id),x=Math.min(m,10),v=this.CreateCurrencyObject(p,!1);for(let _=0;_<x;_++){let T=Math.floor(_/2),E=_%2,A=v.clone();A.scale.setScalar(y.scale),A.rotation.x=-Math.PI*.5,A.rotation.z=Math.PI*.5+(T%2===1?.06:-.04),A.position.set(y.x+(E===0?-.45:.45),.1+T*y.stepY,y.z+(E===0?.08:-.08)),n.add(A)}});let g=t.slice(0,5);g.forEach((y,m)=>{let p=Bt(y),x=this.CreateCardObject(p,!1);x.scale.setScalar(.38);let v=g.length===1?0:(m/(g.length-1)-.5)*Math.min(4.6,g.length*1.45);x.position.set(v,.72,-1.25),x.rotation.x=-.18,n.add(x)}),this.heroPivot.add(n)}BuildPhysicalEmeraldAssembly(e,t,n,r,s,o,a,c,l,u){let h=new Qe,d=new Je(t,{depth:s*.24,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:u?.012:o*.95,bevelThickness:u?.012:a*.55,curveSegments:8});d.translate(0,0,-s*.12);let f=new qe({color:new _e("#0c7c41"),map:this.emeraldMaps.colorMap,bumpMap:this.emeraldMaps.bumpMap,bumpScale:.042,metalness:.34,roughness:.14,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:2+this.usageFrequency*1.1});this.physicalEmeraldCores.push(f),h.add(new Z(d,f));let g=new qe({color:new _e("#0ea856"),bumpMap:this.emeraldMaps.bumpMap,bumpScale:.018,metalness:.72,roughness:.08,clearcoat:1,envMapIntensity:2.6+this.usageFrequency*1});this.physicalEmeraldCores.push(g),(u?[.7,.48]:[.82,.62]).forEach((P,M)=>{let b=n*P,I=r*P,F=u?Eo(b,I):Uu(b,I,Math.min(b,I)*.16),B=u?Eo(b*.84,I*.86):Uu(b*.88,I*.88,Math.min(b,I)*.14);F.holes.push(B);let H=new Je(F,{depth:s*(.34+M*.08),bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:u?.008:.016,bevelThickness:u?.008:.014,curveSegments:4});H.translate(0,0,-s*(.17+M*.04)),h.add(new Z(H,g))});let m=new Je(e,{depth:s,bevelEnabled:!0,bevelSegments:u?4:2,steps:1,bevelSize:o,bevelThickness:a,curveSegments:u?8:16});m.translate(0,0,-s*.5);let p=new qe({color:new _e("#e8fff2"),transmission:.96,transparent:!1,opacity:1,ior:1.58,thickness:s*9.5,attenuationColor:new _e("#058840"),attenuationDistance:.58-this.spendDepth*.26,roughness:.025,metalness:0,clearcoat:1,clearcoatRoughness:.02,specularIntensity:1,specularColor:new _e("#ffffff"),bumpMap:this.emeraldMaps.bumpMap,bumpScale:.0018,envMapIntensity:2.8});this.physicalEmeraldShells.push(p),h.add(new Z(m,p));let x=ps(e,n,r,16),v=new Sn({map:c,transparent:!0,depthWrite:!1,roughness:.2,metalness:.72,envMapIntensity:1.7}),_=new Sn({map:l,transparent:!0,depthWrite:!1,roughness:.2,metalness:.72,envMapIntensity:1.7}),T=s*.5+a+.003,E=new Z(x,v);E.position.z=T,h.add(E);let A=new Z(x.clone(),_);return A.position.z=-T,A.rotation.y=Math.PI,h.add(A),h}CreateCardObject(e,t){let n=t?2.125:3.37,r=t?3.37:2.125,s=Lu(e,this.cardholderName,t),o=Du(e,this.cardholderName,t);if(this.disposableTextures.push(s,o),e.id==="gem-emerald"){let T=To(n,r,.145),E=To(n*.92,r*.92,.115);return this.BuildPhysicalEmeraldAssembly(T,E,n,r,.082,.024,.022,s,o,!1)}let a=new Qe,c=.145,l=.052,u=To(n,r,c),h=new Je(u,{depth:l,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.014,bevelThickness:.014,curveSegments:24});h.translate(0,0,-l*.5);let d=new _e(e.rimHex||"#9aa8ba"),f=new qe({color:d,metalness:e.shaderFamily==="gemstone"?.55:.94,roughness:.22,clearcoat:e.shaderFamily==="gemstone"?1:.45,clearcoatRoughness:.1,iridescence:e.id==="metal-bismuth"||e.id==="gem-black-opal"?1:0,iridescenceIOR:1.45,iridescenceThicknessRange:[160,560],emissive:e.shaderFamily==="amber"?new _e(16730632):new _e(0),emissiveIntensity:e.shaderFamily==="amber"?.72:0});a.add(new Z(h,f));let g=T=>{let E;return e.shaderFamily==="amber"?(E=_o(T),E.uniforms.uFlameIntensity.value=this.flameIntensity):e.shaderFamily==="metal"?E=bo(e.shaderVariant,T):(E=Mo(e.shaderVariant,T),E.uniforms.uSpendDepth.value=this.spendDepth,E.uniforms.uUsageFrequency.value=this.usageFrequency),E},y=ps(u,n,r,24),m=g(s),p=g(o);this.activeShaders.push(m,p);let x=l*.5+.0155,v=new Z(y,m);v.position.z=x,a.add(v);let _=new Z(y.clone(),p);return _.position.z=-x,_.rotation.y=Math.PI,a.add(_),a}CreateCurrencyObject(e,t){let n=new Qe,r=new _e(e.rimHex),s=new qe({color:r,metalness:e.meshType==="jade-coin"?.92:.96,roughness:.18,clearcoat:.65}),o=sc(e,!1),a=sc(e,!0);if(this.disposableTextures.push(o,a),e.meshType==="round-iridescent"||e.meshType==="round-bullion"){let u=e.meshType==="round-iridescent"?0:1,h=ev(1.46,.21,t?120:48,t?220:72);n.add(new Z(h,s));let d=new Mn(1.46-.025,.038,12,t?80:36),f=new Z(d,s);f.position.z=.21*.5-.008,n.add(f);let g=new Z(d,s);g.position.z=-.21*.5+.008,n.add(g);let y=Vn(u,o),m=Vn(u,a);this.activeShaders.push(y,m);let p=new Hn(1.46-.015,t?80:36),x=new Z(p,y);x.position.z=.21*.5+.003,n.add(x);let v=new Z(p,m);if(v.position.z=-.21*.5-.003,v.rotation.y=Math.PI,n.add(v),t){let _=new qe({color:u===1?15913858:16184302,metalness:.96,roughness:.1,clearcoat:.85,iridescence:u===0?1:0,iridescenceIOR:1.42,iridescenceThicknessRange:[180,580]});[1,-1].forEach(T=>{if(u===0){let E=tv(_);E.position.set(0,.08,T*(.21*.5+.026)),T<0&&(E.rotation.y=Math.PI),n.add(E);let A=new qe({color:2025594,emissive:413480,emissiveIntensity:.62,metalness:.12,roughness:.06,clearcoat:1}),P=new Qn(.062,0);[-.88,-.44,0,.44,Math.PI-.44,Math.PI,Math.PI+.44,Math.PI+.88].forEach(M=>{let b=new Z(P,A);b.position.set(Math.cos(M)*1.22,Math.sin(M)*1.22,T*(.21*.5+.028)),b.scale.set(1,1,.55),n.add(b)})}else{let E=nv(_);E.position.z=T*(.21*.5+.012),T<0&&(E.rotation.y=Math.PI),n.add(E)}})}}else if(e.meshType==="square-hole"){let h=Qg(1.44,.41),d=new Je(h,{depth:.16,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.028,bevelThickness:.028,curveSegments:t?64:32});d.translate(0,0,-.16*.5),n.add(new Z(d,s));let f=ps(h,1.44*2,1.44*2,t?64:32),g=Vn(2,o),y=Vn(2,a);this.activeShaders.push(g,y);let m=.16*.5+.03,p=new Z(f,g);p.position.z=m,n.add(p);let x=new Z(f.clone(),y);x.position.z=-m,x.rotation.y=Math.PI,n.add(x)}else if(e.meshType==="jade-coin"){let u=new $t(1.44,1.44,.19,t?80:36,1,!0);u.rotateX(Math.PI*.5),n.add(new Z(u,s));let h=new Mn(1.44-.02,.042,12,t?72:32),d=new Z(h,s);d.position.z=.19*.5-.01,n.add(d);let f=new Z(h,s);f.position.z=-.19*.5+.01,n.add(f);let g=Vn(3,o),y=Vn(3,a);this.activeShaders.push(g,y);let m=new Hn(1.44-.02,t?72:32),p=new Z(m,g);p.position.z=.19*.5+.004,n.add(p);let x=new Z(m,y);x.position.z=-.19*.5-.004,x.rotation.y=Math.PI,n.add(x)}else if(e.meshType==="hex-chip"){let h=Eo(1.92,2.68);if(e.gemChipVariant===1){let T=Eo(1.4592,2.0904000000000003);return this.BuildPhysicalEmeraldAssembly(h,T,1.92,2.68,.2,.038,.034,o,a,!0)}let d=new Je(h,{depth:.2,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.04,bevelThickness:.036});d.translate(0,0,-.2*.5);let f=new qe({color:r,metalness:e.gemChipVariant===0?.94:.72,roughness:.12,clearcoat:1,clearcoatRoughness:.08,iridescence:e.gemChipVariant===4?1:0,iridescenceIOR:1.45,iridescenceThicknessRange:[180,560]});n.add(new Z(d,f));let g=ps(h,1.92,2.68,8),y=e.gemChipVariant!==void 0?e.gemChipVariant:1,m=rc(y,o),p=rc(y,a);this.activeShaders.push(m,p);let x=.2*.5+.038,v=new Z(g,m);v.position.z=x,n.add(v);let _=new Z(g.clone(),p);_.position.z=-x,_.rotation.y=Math.PI,n.add(_)}else{let c=e.meshType==="gold-bar-sovereign",l=c?1.54:1.58,u=c?2.94:3.16,h=c?.34:.14,f=To(l,u,c?.12:.04),g=new Je(f,{depth:h,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:c?.075:.025,bevelThickness:c?.065:.022,curveSegments:16});g.translate(0,0,-h*.5),n.add(new Z(g,s));let y=ps(f,l,u,16),m=Vn(5,o),p=Vn(5,a);this.activeShaders.push(m,p);let x=h*.5+(c?.067:.024),v=new Z(y,m);v.position.z=x,n.add(v);let _=new Z(y.clone(),p);_.position.z=-x,_.rotation.y=Math.PI,n.add(_)}return n}UpdateCardholderName(e){this.cardholderName=e,this.viewMode==="single"&&this.activeEntry&&this.activeEntry.kind==="card"&&this.DisplayEntry(this.activeEntry)}SetPortrait(e){this.isPortrait=e,this.viewMode==="single"&&this.activeEntry&&this.activeEntry.kind==="card"&&this.DisplayEntry(this.activeEntry)}ToggleFlip(){this.targetYaw+=Math.PI}SetAutoSpin(e){this.autoSpin=e}SetFlameIntensity(e){this.flameIntensity=e,this.activeShaders.forEach(t=>{t.uniforms.uFlameIntensity&&(t.uniforms.uFlameIntensity.value=e)})}SetEmeraldReactivity(e,t){this.spendDepth=e,this.usageFrequency=t,this.activeShaders.forEach(n=>{n.uniforms.uSpendDepth&&(n.uniforms.uSpendDepth.value=e),n.uniforms.uUsageFrequency&&(n.uniforms.uUsageFrequency.value=t)}),this.physicalEmeraldShells.forEach(n=>{n.attenuationDistance=.58-e*.26}),this.physicalEmeraldCores.forEach(n=>{n.envMapIntensity=2+t*1.1})}TriggerCelebrationBurst(){this.burstAmount=1,this.viewMode==="single"&&(this.targetYaw+=Math.PI*2)}SetStageFraming(e,t){this.framingOffsetX=e||0,this.framingZoom=t||1}HandleResize(){let e=this.mountNode.getBoundingClientRect(),t=Math.max(e.width,160),n=Math.max(e.height,160);this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}Animate(){requestAnimationFrame(()=>this.Animate());let e=Math.min(this.clock.getDelta(),.05),t=this.clock.getElapsedTime();this.autoSpin&&!this.isDragging&&(this.targetYaw+=e*(this.viewMode==="vault"?.35:.72)),this.burstAmount>.001&&(this.burstAmount=Math.max(0,this.burstAmount-e*1.45));let n=this.camera.aspect<1.25?1.25/Math.max(this.camera.aspect,.56):1,r=this.targetCamZ*n*this.framingZoom;this.camera.position.x+=(this.framingOffsetX-this.camera.position.x)*Math.min(1,e*6),this.camera.position.z+=(r-this.camera.position.z)*Math.min(1,e*6),this.camera.position.y+=(this.targetCamY-this.camera.position.y)*Math.min(1,e*6),this.camera.lookAt(this.framingOffsetX,this.viewMode==="vault"?-.1:.18,0);let s=this.targetYaw+(this.isDragging?0:this.hoverYaw),o=this.targetPitch+(this.isDragging?0:this.hoverPitch);if(this.currentYaw+=(s-this.currentYaw)*Math.min(1,e*8),this.currentPitch+=(o-this.currentPitch)*Math.min(1,e*8),this.heroPivot.rotation.y=this.currentYaw,this.heroPivot.rotation.x=this.currentPitch,this.viewMode==="single"&&(this.heroPivot.position.y=.3+Math.sin(t*1.45)*.06),this.activeEntry&&this.activeEntry.shaderFamily==="amber"){let l=.85+.25*Math.sin(t*11.3)*Math.cos(t*6.7);this.accentPointLight.intensity=(2.8+this.flameIntensity*1.8)*l+this.burstAmount*3}else this.accentPointLight.intensity=2.6+this.burstAmount*3;for(let l of this.activeShaders)l.uniforms.uTime&&(l.uniforms.uTime.value=t),l.uniforms.uBurst&&(l.uniforms.uBurst.value=this.burstAmount);let a=this.particles.geometry.attributes.position,c=this.activeEntry&&this.activeEntry.shaderFamily==="amber"?.75*this.flameIntensity:.18;for(let l=0;l<this.particleSpeeds.length;l++){let u=a.getY(l)+e*this.particleSpeeds[l]*c;u>2.2&&(u=-1.6);let h=a.getX(l)+Math.sin(t*1.4+l)*e*.08;a.setXY(l,h,u)}a.needsUpdate=!0,this.renderer.render(this.scene,this.camera)}};var A_=[{id:"aurex-jade-coin",name:"Jade Coin",shortName:"Jade Coin",source:"AUREX",group:"aurex",kind:"coin",material:"Carved Imperial Jadeite",subtitle:"Pierced square-bore bi-disc \xB7 celadon veining & subsurface glow",accent:"#18c47a",swatch:"radial-gradient(circle at 32% 30%, #7cf5bf 0%, #18c47a 46%, #0b4a30 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.2,tag:"Unassigned"},{id:"aurex-gold-coin",name:"Gold Coin",shortName:"Gold Coin",source:"AUREX",group:"aurex",kind:"coin",material:"AU 999.9 \xB7 24K Proof",subtitle:"Radial-brushed proof gold strike with stepped bezel relief",accent:"#e5b94c",swatch:"conic-gradient(from 0deg, #8b6822, #ffe08a, #9c7524, #f5dc93, #7a5818, #e5b94c)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.2,tag:"Unassigned"},{id:"aurex-silver-bar",name:"Silver Bar",shortName:"Silver Bar",source:"AUREX",group:"aurex",kind:"bar",material:"AG 999.9 \xB7 Fine Silver",subtitle:"Brushed fine-silver bullion foil bar with milled edges",accent:"#c6cdd6",swatch:"linear-gradient(155deg, #f3f6fa 0%, #bcc5d0 42%, #677280 76%, #e4e9ef 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"},{id:"aurex-gold-bar",name:"Gold Bar",shortName:"Gold Bar",source:"AUREX",group:"aurex",kind:"bar",material:"AU 999.9 \xB7 24K Foil Bar",subtitle:"Stamped 24K gold foil bullion bar with specular luster",accent:"#e5b94c",swatch:"linear-gradient(155deg, #fff1b8 0%, #e5b94c 40%, #8f6314 74%, #f4cf6a 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"},{id:"aurex-platinum",name:"Platinum",shortName:"Platinum",source:"AUREX",group:"aurex",kind:"coin",material:"PT 999.5 \xB7 Proof / Assay Bar",subtitle:"Conical radial-brushed proof platinum strike (toggle Coin / Assay Bar)",accent:"#dce2e8",swatch:"conic-gradient(from 25deg, #7e8996, #ffffff, #98a2ae, #e9eef3, #6d7784, #dce2e8)",supportsPortrait:!1,supportsBarToggle:!0,defaultCamZ:5.3,tag:"Unassigned"},{id:"aurex-gold-card",name:"Radial Metal \u2014 Solar Gold",shortName:"Solar Gold",source:"AUREX",group:"aurex",kind:"card",material:"Spun-Metal Steel \xB7 Solar Gold",subtitle:"Conical radial-brushed landscape gold card with glowing curved light rings",accent:"#d8be6b",swatch:"conic-gradient(from 40deg, #3c3012, #f5dc82, #1e1808, #d8be6b, #5a4618, #ffeaa0, #3c3012)",supportsPortrait:!1,supportsBarToggle:!1,supportsCardVariant:!0,defaultCamZ:6.7,tag:"Unassigned"},{id:"vault-amber",name:"Amber",shortName:"Amber",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"Volumetric GLSL Fire",subtitle:"Charred obsidian core with live molten fire shader on card surface",accent:"#ff6a1a",swatch:"radial-gradient(circle at 22% 20%, #ff7b24 0%, #5e1704 48%, #0a0605 78%, #ff520d 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-cobalt",name:"Cobalt",shortName:"Cobalt",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"Element 27 \xB7 Co (58.933 u)",subtitle:"Ferromagnetic deep-cobalt alloy with conical radial sunburst sweep",accent:"#2f8cff",swatch:"conic-gradient(from 30deg, #0a2468, #2d8cff, #071949, #54b8ff, #0a2468)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-bismuth",name:"Bismuth",shortName:"Bismuth",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"Element 83 \xB7 Bi (208.98 u)",subtitle:"Stepped hopper crystal micro-normals & thin-film oxide iridescence",accent:"#b48bff",swatch:"linear-gradient(135deg, #27d3c3 0%, #7d5cff 38%, #e855a8 70%, #f5c962 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-black-opal",name:"Black Opal",shortName:"Black Opal",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"SiO\u2082\xB7nH\u2082O \xB7 Play-of-Color",subtitle:"Silky continuous iridescent spectral clouds beneath glassy black silica",accent:"#28f5d6",swatch:"radial-gradient(circle at 30% 35%, #20ffc8 0%, #0a141c 42%, #8338ec 74%, #06080c 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-jade-card",name:"Jade",shortName:"Jade Card",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"NaAlSi\u2082O\u2086 \xB7 Imperial Nephrite",subtitle:"Translucent subsurface celadon veining framed in 24K gold bevel",accent:"#47e39c",swatch:"radial-gradient(circle at 30% 30%, #8bf2bc 0%, #248056 50%, #0d3624 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-square-hole",name:"Square-Hole Coin",shortName:"Square-Hole",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"Antique Brass \xB7 Pierced",subtitle:"Dynasty cash coin with true square center aperture & stippled field",accent:"#e3c068",swatch:"radial-gradient(circle, #06080b 24%, #8d6e26 26%, #e7cc7e 65%, #7d5d1a 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.5,tag:"Unassigned"},{id:"vault-jade-coin",name:"Jade Coin",shortName:"Jade Disc",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"Carved Nephrite \xB7 Gold Rim",subtitle:"Imperial jade disc coin with waxy subsurface glow & 24K gold collar",accent:"#35d48a",swatch:"radial-gradient(circle at 38% 34%, #82f0b4 0%, #1d8a56 54%, #0c472c 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.5,tag:"Unassigned"},{id:"vault-fine-bullion",name:"Fine Bullion",shortName:"Fine Bullion",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"999.9 Concentric Brushed",subtitle:"Lathe-brushed bullion coin with 3D stepped diamond-cut pixel chevron",accent:"#e8c46a",swatch:"conic-gradient(from 0deg, #8b6822, #f5dc93, #967329, #f7e4a5, #7b5b1d, #e8c56d)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"},{id:"vault-iridescent",name:"Iridescent Coin",shortName:"Iridescent",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"Holographic \xB7 8 Emerald Studs",subtitle:"120-flute reeded rim, diffraction mirror well & 8 inlaid emerald gems",accent:"#5ce8c6",swatch:"conic-gradient(from 40deg, #e5d8c5, #6cf5d4, #a78bfa, #f472b6, #fde08d, #e5d8c5)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"}];function sv(i,e){i.traverse(t=>{let n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let r of n)r&&r.isShaderMaterial&&r.uniforms&&!e.includes(r)&&e.push(r)})}function av(i,e,t,n,r){let s=n/28;i.save(),i.translate(e,t),i.scale(s,s),i.fillStyle=r,i.beginPath(),i.moveTo(3,2),i.lineTo(17,2),i.lineTo(23,8),i.lineTo(23,14),i.lineTo(17,20),i.lineTo(11,20),i.lineTo(11,14),i.lineTo(15,14),i.lineTo(17,12),i.lineTo(17,10),i.lineTo(15,8),i.lineTo(9,8),i.lineTo(9,26),i.lineTo(3,26),i.closePath(),i.rect(13,22,6,4),i.fill(),i.restore()}function Nu(i,e,t,n,r={}){let s=r.lightInk!==!1,o=s?"rgba(248, 248, 250, 0.96)":"rgba(20, 20, 22, 0.92)",a=s?"rgba(248, 248, 250, 0.72)":"rgba(20, 20, 22, 0.65)",c=Math.round(e*.068),l=Math.round(t*.088);i.save(),i.shadowColor="rgba(0, 0, 0, 0.58)",i.shadowBlur=10,i.shadowOffsetY=2,av(i,c,l,44,o),i.fillStyle=o,i.font='600 40px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',i.textBaseline="middle",i.textAlign="left",i.fillText("Pixel",c+58,l+23),i.fillStyle=a,i.font='500 28px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',i.textAlign="right",i.fillText(String(n||"Reserve"),e-c,l+23);let u=c,h=Math.round(t*.4),d=96,f=72;i.shadowBlur=6;let g=i.createLinearGradient(u,h,u+d,h+f);g.addColorStop(0,"#e8d8ad"),g.addColorStop(.5,"#b69856"),g.addColorStop(1,"#f3e5bf"),i.fillStyle=g,i.beginPath(),i.roundRect(u,h,d,f,12),i.fill(),i.shadowBlur=0,i.strokeStyle="rgba(35, 28, 12, 0.48)",i.lineWidth=2.5,i.strokeRect(u+18,h+16,d-36,f-32),i.beginPath(),i.moveTo(u,h+f*.5),i.lineTo(u+18,h+f*.5),i.moveTo(u+d-18,h+f*.5),i.lineTo(u+d,h+f*.5),i.moveTo(u+d*.5,h),i.lineTo(u+d*.5,h+16),i.moveTo(u+d*.5,h+f-16),i.lineTo(u+d*.5,h+f),i.stroke(),i.shadowBlur=12,i.fillStyle=o,i.font='500 38px "SF Mono", "JetBrains Mono", Menlo, monospace',i.textAlign="left",i.textBaseline="middle",i.fillText("PX  0428  9173  0061",c,Math.round(t*.72)),i.fillStyle=a,i.font='500 26px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',i.textAlign="left",i.fillText("Reserve member",c,t-l),i.textAlign="right",i.fillText("Series 01",e-c,t-l),i.restore()}function Fu(i,e=!1){let r=document.createElement("canvas");r.width=1024,r.height=646;let s=r.getContext("2d");s.clearRect(0,0,1024,646),e?(s.fillStyle="rgba(10, 10, 12, 0.86)",s.fillRect(0,Math.round(646*.14),1024,Math.round(646*.17)),s.fillStyle="rgba(248, 248, 250, 0.72)",s.font='500 26px "SF Mono", Menlo, monospace',s.textAlign="left",s.fillText("PX  0428  9173  0061",70,Math.round(646*.56)),s.fillStyle="rgba(248, 248, 250, 0.58)",s.font='500 24px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',s.fillText("Reserve member \xB7 Series 01",70,586),s.textAlign="right",s.fillText(String(i||"Reserve"),954,586)):Nu(s,1024,646,i);let o=new Ft(r);return o.colorSpace=ut,o.anisotropy=4,o.needsUpdate=!0,o}function Bu(i,e,t){let n=i*.5,r=e*.5,s=Math.min(t,n,r),o=new at;return o.moveTo(-n+s,-r),o.lineTo(n-s,-r),o.quadraticCurveTo(n,-r,n,-r+s),o.lineTo(n,r-s),o.quadraticCurveTo(n,r,n-s,r),o.lineTo(-n+s,r),o.quadraticCurveTo(-n,r,-n,r-s),o.lineTo(-n,-r+s),o.quadraticCurveTo(-n,-r,-n+s,-r),o}function Ou(i,e,t){let n=new Ht(i,24),r=n.attributes.position,s=new Float32Array(r.count*2);for(let o=0;o<r.count;o++)s[o*2]=(r.getX(o)+e*.5)/e,s[o*2+1]=(r.getY(o)+t*.5)/t;return n.setAttribute("uv",new bt(s,2)),n}function ov(i,e,t){let o=Bu(3.37,2.125,.145),a=new Qe,c=new Je(o,{depth:.048,bevelEnabled:!0,bevelSegments:3,bevelSize:.012,bevelThickness:.012,curveSegments:16});c.translate(0,0,-.048*.5);let l=new qe({color:14468214,metalness:.95,roughness:.22,clearcoat:.45});a.add(new Z(c,l));function u(_){let T=document.createElement("canvas");T.width=1024,T.height=646;let E=T.getContext("2d"),A=E.createConicGradient(-.35,T.width/2,T.height/2);A.addColorStop(0,"#ebd892"),A.addColorStop(.18,"#a88c3c"),A.addColorStop(.38,"#cfb565"),A.addColorStop(.5,"#ebd892"),A.addColorStop(.68,"#a88c3c"),A.addColorStop(.86,"#cfb565"),A.addColorStop(1,"#ebd892"),E.fillStyle=A,E.fillRect(0,0,T.width,T.height);let P=19,M=()=>(P=P*1664525+1013904223>>>0,P/4294967296);for(let I=6;I<T.width*.7;I+=2.2){let F=.03+M()*.05;E.strokeStyle=M()>.5?`rgba(255,255,255,${F})`:`rgba(20,18,16,${F})`,E.lineWidth=1.2,E.beginPath(),E.arc(T.width/2,T.height/2,I,0,Math.PI*2),E.stroke()}_?(E.fillStyle="rgba(10, 10, 12, 0.88)",E.fillRect(0,Math.round(T.height*.14),T.width,Math.round(T.height*.17)),E.fillStyle="rgba(248, 248, 250, 0.82)",E.font='500 26px "SF Mono", Menlo, monospace',E.textAlign="left",E.fillText("PX  0428  9173  0061",70,Math.round(T.height*.56)),E.fillStyle="rgba(248, 248, 250, 0.72)",E.font='500 24px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',E.fillText("Reserve member \xB7 Series 01",70,T.height-60),E.textAlign="right",E.fillText(String(i||"Gold"),T.width-70,T.height-60)):Nu(E,T.width,T.height,i);let b=new Ft(T);return b.colorSpace=ut,b.anisotropy=4,e.push(b),b}let h=Ou(o,3.37,2.125),d=u(!1),f=u(!0),g=_=>new qe({map:_,metalness:.9,roughness:.28,clearcoat:.35,anisotropy:.95,anisotropyMap:cs(),bumpMap:hs(),bumpScale:.004}),y=.048*.5+.0135,m=new Z(h,g(d));m.position.z=y,a.add(m);let p=new Z(h.clone(),g(f));p.position.z=-y,p.rotation.y=Math.PI,a.add(p);let x=ho(16244628,!1);t.push(x);let v=new Z(h.clone(),x);return v.position.z=y+.002,a.add(v),a}function ms(i,e,t,n,r){let s=Bt(i),o=t?2.125:3.37,a=t?3.37:2.125,c=.052,l=Bu(o,a,.145),u=new Qe,h=new Je(l,{depth:c,bevelEnabled:!0,bevelSegments:4,bevelSize:.014,bevelThickness:.014,curveSegments:24});h.translate(0,0,-c*.5);let d=new qe({color:new _e(s.rimHex||"#9aa8ba"),metalness:s.shaderFamily==="gemstone"?.55:.94,roughness:.22,clearcoat:s.shaderFamily==="gemstone"?1:.45,clearcoatRoughness:.1,iridescence:s.id==="metal-bismuth"||s.id==="gem-black-opal"?1:0,iridescenceIOR:1.45,iridescenceThicknessRange:[160,560],emissive:s.shaderFamily==="amber"?new _e(16730632):new _e(0),emissiveIntensity:s.shaderFamily==="amber"?.72:0});u.add(new Z(h,d));let f=Fu(e,!1),g=Fu(e,!0);n.push(f,g);let y=E=>{if(s.shaderFamily==="amber"){let P=_o(E);return P.uniforms.uFlameIntensity.value=1.12,P}if(s.shaderFamily==="metal")return bo(s.shaderVariant,E);let A=Mo(s.shaderVariant,E);return A.uniforms.uSpendDepth.value=.58,A.uniforms.uUsageFrequency.value=.72,A},m=Ou(l,o,a),p=y(f),x=y(g);r.push(p,x);let v=c*.5+.0155,_=new Z(m,p);_.position.z=v,u.add(_);let T=new Z(m.clone(),x);return T.position.z=-v,T.rotation.y=Math.PI,u.add(T),{group:u,isAmber:s.shaderFamily==="amber",accentHex:new _e(s.accentHex).getHex()}}function lv(i,e){let t=!!e.portrait,n=!!e.asBar,r=!!e.verticalGold,s=e.reserveTierName||null,o=[],a=[],c={cardholderName:"PIXEL RESERVE",disposableTextures:a,activeShaders:o,flameIntensity:1.12,spendDepth:.58,usageFrequency:.72},l,u=!1,h=15060381,d=6.2;switch(i){case"aurex-jade-coin":l=ki("JDC",!1,2.35),l.rotation.x=Math.PI/2,h=1623162,d=5.6;break;case"aurex-gold-coin":l=ki("GDM",!1,2.35),l.rotation.x=Math.PI/2,h=15055180,d=5.6;break;case"aurex-silver-bar":l=ki("SVM",!0,1.85),h=13028822,d=5.9;break;case"aurex-gold-bar":l=ki("GDM",!0,1.85),h=15055180,d=5.9;break;case"aurex-platinum":l=ki("PTM",n,n?1.85:2.35),n||(l.rotation.x=Math.PI/2),h=14476008,d=n?5.9:5.6;break;case"aurex-gold-card":{if(s&&!r)l=ov(s,a,o),h=14204523,d=6.2;else{let f=r?jl["aurum-vertical"]:jl["spun-metal"];l=Tu(f,r?"aurum-gold":"metal-gold",{revealed:!1,frozen:!1}).group,h=r?14263342:14204523,d=r?7.2:6.7}break}case"vault-amber":if(s){let f=ms("amber-ignition",s,t,a,o);l=f.group,u=f.isAmber,h=f.accentHex,d=6.2}else l=sn.prototype.CreateCardObject.call(c,Bt("amber-ignition"),t),u=!0,h=16738842,d=t?7.2:6.7;break;case"vault-cobalt":if(s){let f=ms("metal-cobalt",s,t,a,o);l=f.group,h=f.accentHex,d=6.2}else l=sn.prototype.CreateCardObject.call(c,Bt("metal-cobalt"),t),h=3116287,d=t?7.2:6.7;break;case"vault-bismuth":if(s){let f=ms("metal-bismuth",s,t,a,o);l=f.group,h=f.accentHex,d=6.2}else l=sn.prototype.CreateCardObject.call(c,Bt("metal-bismuth"),t),h=11832319,d=t?7.2:6.7;break;case"vault-black-opal":if(s){let f=ms("gem-black-opal",s,t,a,o);l=f.group,h=f.accentHex,d=6.2}else l=sn.prototype.CreateCardObject.call(c,Bt("gem-black-opal"),t),h=2684374,d=t?7.2:6.7;break;case"vault-jade-card":if(s){let f=ms("gem-jade",s,t,a,o);l=f.group,h=f.accentHex,d=6.2}else l=sn.prototype.CreateCardObject.call(c,Bt("gem-jade"),t),h=4711324,d=t?7.2:6.7;break;case"vault-square-hole":l=sn.prototype.CreateCurrencyObject.call(c,Bt("coin-square-hole"),!0),h=14925928,d=6.2;break;case"vault-jade-coin":l=sn.prototype.CreateCurrencyObject.call(c,Bt("coin-jade-disc"),!0),h=3527818,d=6.2;break;case"vault-fine-bullion":l=sn.prototype.CreateCurrencyObject.call(c,Bt("coin-bullion"),!0),h=15254634,d=6.2;break;case"vault-iridescent":l=sn.prototype.CreateCurrencyObject.call(c,Bt("coin-iridescent"),!0),h=6088902,d=6.2;break;default:l=ki("JDC",!1,2.35),h=1623162,d=4.9;break}return sv(l,o),{mesh:l,activeShaders:o,disposableTextures:a,isAmber:u,accentHex:h,defaultCamZ:d}}function R_(i,e="aurex-jade-coin",t={}){let n=!!t.transparent,r=t.interactive!==!1,s=!!t.fillFrame,o=t.idleMode==="sway"?"sway":"spin",a=new bn;a.background=n?null:new _e(723725);let c=new Mt(34,1,.1,80);c.position.set(0,0,6.2);let l=new pr({antialias:!0,alpha:n,premultipliedAlpha:!0,powerPreference:"high-performance"});n&&(l.setClearColor(0,0),l.domElement.style.background="transparent"),l.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.toneMapping=lr,l.toneMappingExposure=1.16,l.outputColorSpace=ut,l.domElement.style.display="block",l.domElement.style.width="100%",l.domElement.style.height="100%",l.domElement.style.touchAction=r?"none":"pan-y",l.domElement.style.cursor=r?"grab":"default",l.domElement.style.pointerEvents=r?"auto":"none",i.innerHTML="",i.appendChild(l.domElement);let u=null;try{u=fu(l),a.environment=u}catch{u=null}let h=new Si(15002356,.65);a.add(h);let d=new Tn(16777215,2.5);d.position.set(4.6,6.5,6),a.add(d);let f=new Tn(12375800,1.05);f.position.set(-5,-1.5,4),a.add(f);let g=new Tn(8970436,1.45);g.position.set(-4.5,3,-4.5),a.add(g);let y=new Mi(1623162,3,16,1.4);y.position.set(0,-1.6,2),a.add(y);let m=new Qe;a.add(m);let p=e,x=!1,v=!1,_=!1,T=t.reserveTierName||null,E=!!t.autoSpin,A=null,P=!1,M=0,b=s?0:.28,I=s?0:-.06,F=b,B=I,H=6.2,V=6.2,O=!1,$=0,k=0,ee=new _n,re=new L;function fe(){if(!A||!A.mesh)return V;A.mesh.updateMatrixWorld(!0),ee.setFromObject(A.mesh),ee.getSize(re);let G=Math.max(re.x*.5,.5),C=Math.max(re.y*.5,.5),ie=Math.max(re.z*.5,.02),Q=Math.tan(rs.degToRad(c.fov*.5)),ue=Math.max(c.aspect,.5),se=C/Q,Ie=G/(Q*ue);return Math.max(se,Ie)*1.008+ie}function Pe(){if(P)return;let G=Math.max(i.clientWidth,1),C=Math.max(i.clientHeight,1);c.aspect=G/C,c.updateProjectionMatrix(),l.setSize(G,C,!1),s&&A&&(V=fe(),H=V,c.position.z=V)}function Xe(){if(A){m.remove(A.mesh),Eu(A.mesh);for(let G of A.disposableTextures)try{G.dispose()}catch{}A=null}}function J(G,C={}){if(!P){if(p=G||p,typeof C.portrait=="boolean"&&(x=C.portrait),typeof C.asBar=="boolean"&&(v=C.asBar),typeof C.verticalGold=="boolean"&&(_=C.verticalGold),C.reserveTierName!==void 0&&(T=C.reserveTierName),Xe(),A=lv(p,{portrait:x,asBar:v,verticalGold:_,reserveTierName:T}),m.add(A.mesh),y.color.setHex(A.accentHex),g.color.setHex(A.isAmber?16742958:10872530),V=s?fe():A.defaultCamZ,H=V,s)c.position.z=V;else{let ie=c.aspect<1.25?1.25/Math.max(c.aspect,.58):1;c.position.z=H*ie}if(C.resetAngle!==!1){let ie=o==="sway"||s?0:.22,Q=o==="sway"||s?0:-.05;b=ie,I=Q,F=ie,B=Q}}}let le=G=>{O=!0,$=G.clientX,k=G.clientY,l.domElement.style.cursor="grabbing";try{l.domElement.setPointerCapture(G.pointerId)}catch{}},Se=G=>{if(!O)return;let C=G.clientX-$,ie=G.clientY-k;$=G.clientX,k=G.clientY,b+=C*.011,I=Math.max(-1.15,Math.min(1.15,I+ie*.009))},ae=()=>{O=!1,l.domElement.style.cursor="grab"},Ae=G=>{G.preventDefault(),H=Math.max(3.2,Math.min(10.5,H+G.deltaY*.0045))},Ue=()=>{b=s?0:.24,I=s?0:-.05,H=V};r&&(l.domElement.addEventListener("pointerdown",le),l.domElement.addEventListener("pointermove",Se),l.domElement.addEventListener("pointerup",ae),l.domElement.addEventListener("pointercancel",ae),s||l.domElement.addEventListener("wheel",Ae,{passive:!1}),l.domElement.addEventListener("dblclick",Ue));let Re=typeof ResizeObserver<"u"?new ResizeObserver(Pe):null;Re&&Re.observe(i),window.addEventListener("resize",Pe),Pe(),J(e,{portrait:x,asBar:v});let ze=new Ti;function q(){if(P)return;M=requestAnimationFrame(q);let G=Math.min(ze.getDelta(),.05),C=ze.getElapsedTime();if(o==="sway"){let ie=Math.PI*2/5.4,Q=Math.sin(C*ie)*.2,ue=Math.sin(C*ie*.5)*.035,se=Math.sin(C*ie)*.06;m.rotation.y=Q,m.rotation.x=ue,m.position.y=se,F=Q,B=ue}else E&&!O&&(b+=G*.58),F+=(b-F)*Math.min(1,G*8.5),B+=(I-B)*Math.min(1,G*8.5),m.rotation.y=F,m.rotation.x=B,m.position.y=s?0:Math.sin(C*(Math.PI*2/5.4))*.055;if(s){let ie=Math.abs(Math.sin(F))*1.95+Math.abs(Math.sin(B))*1.25,Q=V+ie;c.position.z+=(Q-c.position.z)*Math.min(1,G*10)}else{let ie=c.aspect<1.25?1.25/Math.max(c.aspect,.58):1,Q=H*ie;c.position.z+=(Q-c.position.z)*Math.min(1,G*6.5)}if(c.lookAt(0,0,0),A){if(A.isAmber){let ie=.86+.16*Math.sin(C*10.7)*Math.cos(C*6.3);y.intensity=2.6*ie}else y.intensity=2.85;for(let ie of A.activeShaders)ie.uniforms.uTime&&(ie.uniforms.uTime.value=C),ie.uniforms.uViewTime&&(ie.uniforms.uViewTime.value=C),ie.uniforms.uTilt&&ie.uniforms.uTilt.value.set(F,B),ie.uniforms.uBurst&&(ie.uniforms.uBurst.value=0),ie.uniforms.uHover&&(ie.uniforms.uHover.value=O?1:.4)}l.render(a,c)}return q(),{setAsset:J,flip(){b+=Math.PI},setAutoSpin(G){E=!!G},setPortrait(G){x=!!G,J(p,{portrait:x,resetAngle:!1})},setBarMode(G){v=!!G,J(p,{asBar:v,resetAngle:!1})},setVerticalGold(G){_=!!G,J(p,{verticalGold:_,resetAngle:!0})},resetView(){b=s?0:.24,I=s?0:-.05,H=V},dispose(){P=!0,cancelAnimationFrame(M),Re&&Re.disconnect(),window.removeEventListener("resize",Pe),Xe(),u&&u.dispose(),l.dispose(),l.domElement.remove()}}}export{A_ as RESERVE_ASSET_CATALOG,R_ as mountReserveStage};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
