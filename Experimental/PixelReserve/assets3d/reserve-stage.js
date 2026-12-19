var Wc=0,fl=1,Xc=2;var pl=1,qc=2,wn=3,Hn=0,Gt=1,Jt=2,Vn=0,vi=1,Ti=2,ml=3,gl=4,Yc=5,Qn=100,Jc=101,$c=102,Zc=103,Kc=104,jc=200,Qc=201,eh=202,th=203,Vr=204,Wr=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,ch=213,hh=214,xa=0,ya=1,ba=2,xi=3,_a=4,Ma=5,Sa=6,Ea=7,vl=0,uh=1,dh=2,Wn=0,fh=1,ph=2,mh=3,wi=4,gh=5,vh=6,xh=7;var xl=300,Ri=301,Ci=302,Ta=303,wa=304,js=306,Xt=1e3,Mn=1001,Xr=1002,sn=1003,yh=1004;var Qs=1005;var mn=1006,Ra=1007;var ai=1008;var Rn=1009,yl=1010,bl=1011,us=1012,Ca=1013,oi=1014,Cn=1015,ds=1016,Aa=1017,Pa=1018,Ai=1020,_l=35902,Ml=1021,Sl=1022,on=1023,El=1024,Tl=1025,gi=1026,yi=1027,wl=1028,Ia=1029,Rl=1030,La=1031;var Da=1033,er=33776,tr=33777,nr=33778,ir=33779,Ua=35840,Fa=35841,Na=35842,Ba=35843,ka=36196,Ha=37492,Oa=37496,za=37808,Ga=37809,Va=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Ja=37815,$a=37816,Za=37817,Ka=37818,ja=37819,Qa=37820,eo=37821,sr=36492,to=36494,no=36495,Cl=36283,io=36284,so=36285,ro=36286;var As=2300,qr=2301,Gr=2302,tl=2400,nl=2401,il=2402;var bh=3200,_h=3201;var Al=0,Mh=1,yn="",ot="srgb",bi="srgb-linear",Ps="linear",st="srgb";var mi=7680;var sl=519,Sh=512,Eh=513,Th=514,Pl=515,wh=516,Rh=517,Ch=518,Ah=519,rl=35044;var Il="300 es",Sn=2e3,Is=2001,On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gc=1234567,Ts=Math.PI/180,as=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Ll(i,e){return(i%e+e)%e}function Ju(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $u(i,e,t){return i!==e?(t-i)/(e-i):0}function ws(i,e,t){return(1-t)*i+t*e}function Zu(i,e,t,n){return ws(i,e,1-Math.exp(-t*n))}function Ku(i,e=1){return e-Math.abs(Ll(i,e*2)-e)}function ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ed(i,e){return i+Math.floor(Math.random()*(e-i+1))}function td(i,e){return i+Math.random()*(e-i)}function nd(i){return i*(.5-Math.random())}function id(i){i!==void 0&&(gc=i);let e=gc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sd(i){return i*Ts}function rd(i){return i*as}function ad(i){return(i&i-1)===0&&i!==0}function od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rr={DEG2RAD:Ts,RAD2DEG:as,generateUUID:Pi,clamp:qe,euclideanModulo:Ll,mapLinear:Ju,inverseLerp:$u,lerp:ws,damp:Zu,pingpong:Ku,smoothstep:ju,smootherstep:Qu,randInt:ed,randFloat:td,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:ad,ceilPowerOfTwo:od,floorPowerOfTwo:ld,setQuaternionFromProperEuler:cd,normalize:kt,denormalize:is},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],b=s[0],m=s[3],p=s[6],x=s[1],v=s[4],y=s[7],M=s[2],E=s[5],A=s[8];return r[0]=o*b+a*x+c*M,r[3]=o*m+a*v+c*E,r[6]=o*p+a*y+c*A,r[1]=l*b+h*x+u*M,r[4]=l*m+h*v+u*E,r[7]=l*p+h*y+u*A,r[2]=d*b+f*x+g*M,r[5]=d*m+f*v+g*E,r[8]=d*p+f*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Po.makeScale(e,t)),this}rotate(e){return this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Po=new Ge;function Dl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){let i=Ls("canvas");return i.style.display="block",i}var vc={};function Ii(i){i in vc||(vc[i]=!0,console.warn(i))}function Ih(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===st&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?Ps:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:xc,fromXYZ:yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:e,whitePoint:n,transfer:st,toXYZ:xc,fromXYZ:yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),i}var je=hd();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,Yr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xi===void 0&&(Xi=Ls("canvas")),Xi.width=e.width,Xi.height=e.height;let n=Xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ud=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Io(s[o].image)):r.push(Io(s[o]))}else r=Io(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dd=0,qt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=mn,o=ai,a=on,c=Rn,l=i.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Pi(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xt:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xt:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=xl;qt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,M=(p+1)/2,E=(h+d)/4,A=(u+b)/4,C=(g+m)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=A/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=A/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jr=class extends On{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ds(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Jr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Us=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $r=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*b,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),E=Math.atan2(M,p*x);m=Math.sin(m*E)/M,a=Math.sin(a*E)/M}let y=a*x;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+b*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lo=new D,bc=new zn,Tn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),br.subVectors(this.max,bs),qi.subVectors(e.a,bs),Yi.subVectors(e.b,bs),Ji.subVectors(e.c,bs),qn.subVectors(Yi,qi),Yn.subVectors(Ji,Yi),ui.subVectors(qi,Ji);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ui.z,ui.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ui.z,0,-ui.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ui.y,ui.x,0];return!Do(t,qi,Yi,Ji,br)||(t=[1,0,0,0,1,0,0,0,1],!Do(t,qi,Yi,Ji,br))?!1:(_r.crossVectors(qn,Yn),t=[_r.x,_r.y,_r.z],Do(t,qi,Yi,Ji,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ln=[new D,new D,new D,new D,new D,new D,new D,new D],dn=new D,yr=new Tn,qi=new D,Yi=new D,Ji=new D,qn=new D,Yn=new D,ui=new D,bs=new D,br=new D,_r=new D,di=new D;function Do(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=e.dot(di),l=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var fd=new Tn,_s=new D,Uo=new D,_i=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Uo)),this.expandByPoint(_s.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new D,Fo=new D,Mr=new D,Jn=new D,No=new D,Sr=new D,Bo=new D,Fs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fo.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(Fo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Mr),a=Jn.dot(this.direction),c=-Jn.dot(Mr),l=Jn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fo).addScaledVector(Mr,d),f}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,s,r){No.subVectors(t,e),Sr.subVectors(n,e),Bo.crossVectors(No,Sr);let o=this.direction.dot(Bo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);let c=a*this.direction.dot(Sr.crossVectors(Jn,Sr));if(c<0)return null;let l=a*this.direction.dot(No.cross(Jn));if(l<0||c+l>o)return null;let h=-a*Jn.dot(Bo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,b,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),o=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,b=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-a*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d+b*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=b+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d-b*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,b=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,b=a*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,b=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pd,e,md)}lookAt(e,t,n){let s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),$n.crossVectors(n,Zt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),$n.crossVectors(n,Zt)),$n.normalize(),Er.crossVectors(Zt,$n),s[0]=$n.x,s[4]=Er.x,s[8]=Zt.x,s[1]=$n.y,s[5]=Er.y,s[9]=Zt.y,s[2]=$n.z,s[6]=Er.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],v=n[7],y=n[11],M=n[15],E=s[0],A=s[4],C=s[8],S=s[12],_=s[1],P=s[5],U=s[9],F=s[13],G=s[2],V=s[6],B=s[10],Z=s[14],L=s[3],O=s[7],H=s[11],Q=s[15];return r[0]=o*E+a*_+c*G+l*L,r[4]=o*A+a*P+c*V+l*O,r[8]=o*C+a*U+c*B+l*H,r[12]=o*S+a*F+c*Z+l*Q,r[1]=h*E+u*_+d*G+f*L,r[5]=h*A+u*P+d*V+f*O,r[9]=h*C+u*U+d*B+f*H,r[13]=h*S+u*F+d*Z+f*Q,r[2]=g*E+b*_+m*G+p*L,r[6]=g*A+b*P+m*V+p*O,r[10]=g*C+b*U+m*B+p*H,r[14]=g*S+b*F+m*Z+p*Q,r[3]=x*E+v*_+y*G+M*L,r[7]=x*A+v*P+y*V+M*O,r[11]=x*C+v*U+y*B+M*H,r[15]=x*S+v*F+y*Z+M*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+b*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=u*m*l-b*d*l+b*c*f-a*m*f-u*c*p+a*d*p,v=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*b*l-g*u*l+g*a*f-o*b*f-h*a*p+o*u*p,M=g*u*c-h*b*c-g*a*d+o*b*d+h*a*m-o*u*m,E=t*x+n*v+s*y+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=x*A,e[1]=(b*d*r-u*m*r-b*s*f+n*m*f+u*s*p-n*d*p)*A,e[2]=(a*m*r-b*c*r+b*s*l-n*m*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*A,e[4]=v*A,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*A,e[8]=y*A,e[9]=(g*u*r-h*b*r-g*n*f+t*b*f+h*n*p-t*u*p)*A,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=M*A,e[13]=(h*b*s-g*u*s+g*n*d-t*b*d-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*b*s-g*n*c+t*b*c+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,b=o*h,m=o*u,p=a*u,x=c*l,v=c*h,y=c*u,M=n.x,E=n.y,A=n.z;return s[0]=(1-(b+p))*M,s[1]=(f+y)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+v)*A,s[9]=(m-x)*A,s[10]=(1-(d+b))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),a=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fn.copy(this);let l=1/r,h=1/o,u=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Sn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(a===Sn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Is)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,g,b;if(a===Sn)g=(o+r)*u,b=-2*u;else if(a===Is)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new D,fn=new dt,pd=new D(0,0,0),md=new D(1,1,1),$n=new D,Er=new D,Zt=new D,_c=new dt,Mc=new zn,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gd=0,Sc=new D,Zi=new zn,Un=new dt,Tr=new D,Ms=new D,vd=new D,xd=new zn,Ec=new D(1,0,0),Tc=new D(0,1,0),wc=new D(0,0,1),Rc={type:"added"},yd={type:"removed"},Ki={type:"childadded",child:null},ko={type:"childremoved",child:null},Ft=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new gn,n=new zn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ge}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return Sc.copy(e).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ms,Tr,this.up):Un.lookAt(Tr,Ms,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Un),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yd),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new D(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new D,Fn=new D,Ho=new D,Nn=new D,ji=new D,Qi=new D,Cc=new D,Oo=new D,zo=new D,Go=new D,Vo=new it,Wo=new it,Xo=new it,jn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),Fn.subVectors(n,t),Ho.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(Fn),c=pn.dot(Ho),l=Fn.dot(Fn),h=Fn.dot(Ho),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vo.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Vo.fromBufferAttribute(e,t),Wo.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vo,r.x),o.addScaledVector(Wo,r.y),o.addScaledVector(Xo,r.z),o}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),Fn.subVectors(e,t),pn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),pn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ji.subVectors(s,n),Qi.subVectors(r,n),Oo.subVectors(e,n);let c=ji.dot(Oo),l=Qi.dot(Oo);if(c<=0&&l<=0)return t.copy(n);zo.subVectors(e,s);let h=ji.dot(zo),u=Qi.dot(zo);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ji,o);Go.subVectors(e,r);let f=ji.dot(Go),g=Qi.dot(Go);if(g>=0&&f<=g)return t.copy(r);let b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Qi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Cc,a);let p=1/(m+b+d);return o=b*p,a=d*p,t.copy(n).addScaledVector(ji,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},wr={h:0,s:0,l:0};function qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Ll(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qo(o,r,e+1/3),this.g=qo(o,r,e),this.b=qo(o,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return je.fromWorkingColorSpace(Ut.copy(this),e),Math.round(qe(Ut.r*255,0,255))*65536+Math.round(qe(Ut.g*255,0,255))*256+Math.round(qe(Ut.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Ut.copy(this),t);let n=Ut.r,s=Ut.g,r=Ut.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=ot){je.fromWorkingColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,s=Ut.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(wr);let n=ws(Zn.h,wr.h,t),s=ws(Zn.s,wr.s,t),r=ws(Zn.l,wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new pe;pe.NAMES=Uh;var bd=0,vn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=vi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vr,this.blendDst=Wr,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vr&&(n.blendSrc=this.blendSrc),this.blendDst!==Wr&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new D,Rr=new de,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=is(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rl&&(e.usage=this.usage),e}};var Bs=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=0,nn=new dt,Yo=new Ft,es=new D,Kt=new Tn,Ss=new Tn,Ct=new D,Pt=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dl(e)?ks:Bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Yo.lookAt(e),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(Kt.min,Ss.min),Kt.expandByPoint(Ct),Ct.addVectors(Kt.max,Ss.max),Kt.expandByPoint(Ct)):(Kt.expandByPoint(Ss.min),Kt.expandByPoint(Ss.max))}Kt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ct.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(e,l),Ct.add(es)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new D,c[C]=new D;let l=new D,h=new D,u=new D,d=new de,f=new de,g=new de,b=new D,m=new D;function p(C,S,_){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(b),a[S].add(b),a[_].add(b),c[C].add(m),c[S].add(m),c[_].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,S=x.length;C<S;++C){let _=x[C],P=_.start,U=_.count;for(let F=P,G=P+U;F<G;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new D,y=new D,M=new D,E=new D;function A(C){M.fromBufferAttribute(s,C),E.copy(M);let S=a[C];v.copy(S),v.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(E,S);let P=y.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,S=x.length;C<S;++C){let _=x[C],P=_.start,U=_.count;for(let F=P,G=P+U;F<G;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?f=c[b]*a.data.stride+a.offset:f=c[b]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new dt,fi=new Fs,Cr=new _i,Pc=new D,Ar=new D,Pr=new D,Ir=new D,Jo=new D,Lr=new D,Ic=new D,Dr=new D,q=class extends Ft{constructor(e=new Pt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Jo.fromBufferAttribute(u,e),o?Lr.addScaledVector(Jo,h):Lr.addScaledVector(Jo.sub(t),h))}t.add(Lr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(Cr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Cr,Pc)===null||fi.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Ac.copy(r).invert(),fi.copy(e.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,M=v;y<M;y+=3){let E=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=Ur(this,p,e,n,l,h,u,E,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let x=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Ur(this,o,e,n,l,h,u,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,M=v;y<M;y+=3){let E=y,A=y+1,C=y+2;s=Ur(this,p,e,n,l,h,u,E,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let x=m,v=m+1,y=m+2;s=Ur(this,o,e,n,l,h,u,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Md(i,e,t,n,s,r,o,a){let c;if(e.side===Gt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hn,a),c===null)return null;Dr.copy(a),Dr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Dr);return l<t.near||l>t.far?null:{distance:l,point:Dr.clone(),object:i}}function Ur(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ar),i.getVertexPosition(c,Pr),i.getVertexPosition(l,Ir);let h=Md(i,e,t,n,Ar,Pr,Ir,Ic);if(h){let u=new D;jn.getBarycoord(Ic,Ar,Pr,Ir,u),s&&(h.uv=jn.getInterpolatedAttribute(s,a,c,l,u,new de)),r&&(h.uv1=jn.getInterpolatedAttribute(r,a,c,l,u,new de)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};jn.getNormal(Ar,Pr,Ir,d.normal),h.face=d,h.barycoord=u}return h}var yt=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(b,m,p,x,v,y,M,E,A,C,S){let _=y/A,P=M/C,U=y/2,F=M/2,G=E/2,V=A+1,B=C+1,Z=0,L=0,O=new D;for(let H=0;H<B;H++){let Q=H*P-F;for(let fe=0;fe<V;fe++){let Pe=fe*_-U;O[b]=Pe*x,O[m]=Q*v,O[p]=G,l.push(O.x,O.y,O.z),O[b]=0,O[m]=0,O[p]=E>0?1:-1,h.push(O.x,O.y,O.z),u.push(fe/A),u.push(1-H/C),Z+=1}}for(let H=0;H<C;H++)for(let Q=0;Q<A;Q++){let fe=d+Q+V*H,Pe=d+Q+V*(H+1),K=d+(Q+1)+V*(H+1),ie=d+(Q+1)+V*H;c.push(fe,Pe,ie),c.push(Pe,K,ie),L+=6}a.addGroup(f,L,S),f+=L,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Li(i[t]);for(let s in n)e[s]=n[s]}return e}function Sd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ul(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Fh={clone:Li,merge:Nt},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hs=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Sn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new D,Lc=new de,Dc=new de,St=class extends Hs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Dc),t.subVectors(Dc,Lc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ts=-90,ns=1,Zr=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(ts,ns,e,t);s.layers=this.layers,this.add(s);let r=new St(ts,ns,e,t);r.layers=this.layers,this.add(r);let o=new St(ts,ns,e,t);o.layers=this.layers,this.add(o);let a=new St(ts,ns,e,t);a.layers=this.layers,this.add(a);let c=new St(ts,ns,e,t);c.layers=this.layers,this.add(c);let l=new St(ts,ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Os=class extends qt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ri,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kr=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yt(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Vn});r.uniforms.tEquirect.value=t;let o=new q(s,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=mn),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var xn=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $o=new D,wd=new D,Rd=new Ge,_n=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$o.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),s=this.coplanarPoint($o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new _i,Fr=new D,os=class{constructor(e=new _n,t=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],b=s[10],m=s[11],p=s[12],x=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+h,m+g,y+x).normalize(),n[3].setComponents(c-o,d-h,m-g,y-x).normalize(),n[4].setComponents(c-a,d-u,m-b,y-v).normalize(),t===Sn)n[5].setComponents(c+a,d+u,m+b,y+v).normalize();else if(t===Is)n[5].setComponents(a,u,b,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fr.x=s.normal.x>0?e.max.x:e.min.x,Fr.y=s.normal.y>0?e.max.y:e.min.y,Fr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ls=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uc=new dt,al=new Fs,Nr=new _i,Br=new D,zs=class extends Ft{constructor(e=new Pt,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;Uc.copy(s).invert(),al.copy(e.ray).applyMatrix4(Uc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,b=f;g<b;g++){let m=l.getX(g);Br.fromBufferAttribute(u,m),Fc(Br,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,b=f;g<b;g++)Br.fromBufferAttribute(u,g),Fc(Br,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fc(i,e,t,n,s,r,o){let a=al.distanceSqToPoint(i);if(a<t){let c=new D;al.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ye=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Tt=class extends qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends qt{constructor(e,t,n,s,r,o,a,c,l,h=gi){if(h!==gi&&h!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gi&&(n=oi),n===void 0&&h===yi&&(n=Ai),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,c=new dt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cs=class extends jt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jr=class extends cs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var kr=new D,Zo=new Fl,Ko=new Fl,jo=new Fl,Qr=class extends jt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(kr.subVectors(s[0],s[1]).add(s[0]),l=kr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Zo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,b,m),Ko.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,b,m),jo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ko.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),jo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zo.calc(c),Ko.calc(c),jo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Cd(i,e){let t=1-i;return t*t*e}function Ad(i,e){return 2*(1-i)*i*e}function Pd(i,e){return i*i*e}function Rs(i,e,t,n){return Cd(i,e)+Ad(i,t)+Pd(i,n)}function Id(i,e){let t=1-i;return t*t*t*e}function Ld(i,e){let t=1-i;return 3*t*t*i*e}function Dd(i,e){return 3*(1-i)*i*i*e}function Ud(i,e){return i*i*i*e}function Cs(i,e,t,n,s){return Id(i,e)+Ld(i,t)+Dd(i,n)+Ud(i,s)}var Vs=class extends jt{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cs(e,s.x,r.x,o.x,a.x),Cs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends jt{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cs(e,s.x,r.x,o.x,a.x),Cs(e,s.y,r.y,o.y,a.y),Cs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ws=class extends jt{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends jt{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends jt{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Rs(e,s.x,r.x,o.x),Rs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends jt{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Rs(e,s.x,r.x,o.x),Rs(e,s.y,r.y,o.y),Rs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nc(a,c.x,l.x,h.x,u.x),Nc(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:jr,CatmullRomCurve3:Qr,CubicBezierCurve:Vs,CubicBezierCurve3:ea,EllipseCurve:cs,LineCurve:Ws,LineCurve3:ta,QuadraticBezierCurve:Xs,QuadraticBezierCurve3:na,SplineCurve:qs}),ia=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ol[s.type]().fromJSON(s))}return this}},Ot=class extends ia{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ws(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xs(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Vs(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new cs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Gn=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,h=new de;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mt=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,b=[],m=n/2,p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function x(){let y=new D,M=new D,E=0,A=(t-e)/n;for(let C=0;C<=r;C++){let S=[],_=C/r,P=_*(t-e)+e;for(let U=0;U<=s;U++){let F=U/s,G=F*c+a,V=Math.sin(G),B=Math.cos(G);M.x=P*V,M.y=-_*n+m,M.z=P*B,u.push(M.x,M.y,M.z),y.set(V,A,B).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-_),S.push(g++)}b.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let _=b[S][C],P=b[S+1][C],U=b[S+1][C+1],F=b[S][C+1];(e>0||S!==0)&&(h.push(_,P,F),E+=3),(t>0||S!==r-1)&&(h.push(P,U,F),E+=3)}l.addGroup(p,E,0),p+=E}function v(y){let M=g,E=new de,A=new D,C=0,S=y===!0?e:t,_=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let G=U/s*c+a,V=Math.cos(G),B=Math.sin(G);A.x=S*B,A.y=m*_,A.z=S*V,u.push(A.x,A.y,A.z),d.push(0,_,0),E.x=V*.5+.5,E.y=B*.5*_+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let F=M+U,G=P+U;y===!0?h.push(G,G+1,F):h.push(G+1,G,F),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mi=class i extends mt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sa=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new D,y=new D,M=new D;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],y),f(t[E+2],M),c(v,y,M,x)}function c(x,v,y,M){let E=M+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let S=x.clone().lerp(y,C/E),_=v.clone().lerp(y,C/E),P=E-C;for(let U=0;U<=P;U++)U===0&&C===E?A[C][U]=S:A[C][U]=S.clone().lerp(_,U/P)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){let _=Math.floor(S/2);S%2===0?(d(A[C][_+1]),d(A[C+1][_]),d(A[C][_])):(d(A[C][_+1]),d(A[C+1][_+1]),d(A[C+1][_]))}}function l(x){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let x=new D;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=m(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;o.push(y,1-M)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let v=o[x+0],y=o[x+2],M=o[x+4],E=Math.max(v,y,M),A=Math.min(v,y,M);E>.9&&A<.1&&(v<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,v){let y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let x=new D,v=new D,y=new D,M=new D,E=new de,A=new de,C=new de;for(let S=0,_=0;S<r.length;S+=9,_+=6){x.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),E.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),M.copy(x).add(v).add(y).divideScalar(3);let P=m(M);b(E,_+0,x,P),b(A,_+2,v,P),b(C,_+4,y,P)}}function b(x,v,y,M){M<0&&x.x===1&&(o[v]=x.x-1),y.x===0&&y.z===0&&(o[v]=M/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var rt=class extends Ot{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ot().fromJSON(s))}return this}},Fd={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=Od(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Ys(r,o,t,a,c,f,0),o}};function Nh(i,e,t,n,s){let r,o;if(s===Kd(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Bc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Bc(r,i[r],i[r+1],o);return o&&ao(o,o.next)&&($s(o),o=o.next),o}function Si(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ao(t,t.next)||pt(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ys(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Xd(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Bd(i,n,s,r):Nd(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),$s(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=kd(Si(i),e,t),Ys(i,e,t,n,s,r,2)):o===2&&Hd(i,e,t,n,s,r):Ys(Si(i),e,t,n,s,r,1);break}}}function Nd(i){let e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ss(s,a,r,c,o,l,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(pt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,b=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=ll(f,g,e,t,n),x=ll(b,m,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=x;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ss(a,h,c,u,l,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=b&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ss(a,h,c,u,l,d,y.x,y.y)&&pt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ss(a,h,c,u,l,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ss(a,h,c,u,l,d,y.x,y.y)&&pt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function kd(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ao(s,r)&&Bh(s,n,n.next,r)&&Js(s,r)&&Js(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),$s(n),$s(n.next),n=i=r),n=n.next}while(n!==i);return Si(n)}function Hd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jd(o,a)){let c=kh(o,a);o=Si(o,o.next),c=Si(c,c.next),Ys(o,e,t,n,s,r,0),Ys(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Od(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Nh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Yd(l));for(s.sort(zd),r=0;r<s.length;r++)t=Gd(s[r],t);return t}function zd(i,e){return i.x-e.x}function Gd(i,e){let t=Vd(i,e);if(!t)return e;let n=kh(t,i);return Si(n,n.next),Si(t,t.next)}function Vd(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&ss(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Js(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Wd(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Wd(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function Xd(i,e,t,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qd(s)}function qd(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function ll(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ss(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Jd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$d(i,e)&&(Js(i,e)&&Js(e,i)&&Zd(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||ao(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ao(i,e){return i.x===e.x&&i.y===e.y}function Bh(i,e,t,n){let s=Or(pt(i,e,t)),r=Or(pt(i,e,n)),o=Or(pt(t,n,i)),a=Or(pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Hr(i,t,e)||r===0&&Hr(i,n,e)||o===0&&Hr(t,i,n)||a===0&&Hr(t,e,n))}function Hr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Or(i){return i>0?1:i<0?-1:0}function $d(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Js(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function Zd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kh(i,e){let t=new cl(i.i,i.x,i.y),n=new cl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bc(i,e,t,n){let s=new cl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Kd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var kn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kc(e),Hc(n,e);let o=e.length;t.forEach(kc);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Hc(n,t[c]);let a=Fd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Je=class i extends Pt{constructor(e=new rt([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:jd,v,y=!1,M,E,A,C;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,M=p.computeFrenetFrames(h,!1),E=new D,A=new D,C=new D),d||(m=0,f=0,g=0,b=0);let S=a.extractPoints(l),_=S.shape,P=S.holes;if(!kn.isClockWise(_)){_=_.reverse();for(let X=0,ee=P.length;X<ee;X++){let R=P[X];kn.isClockWise(R)&&(P[X]=R.reverse())}}let F=kn.triangulateShape(_,P),G=_;for(let X=0,ee=P.length;X<ee;X++){let R=P[X];_=_.concat(R)}function V(X,ee,R){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ee,R)}let B=_.length,Z=F.length;function L(X,ee,R){let re,$,ce,le=X.x-ee.x,Le=X.y-ee.y,ge=R.x-X.x,I=R.y-X.y,T=le*le+Le*Le,W=le*I-Le*ge;if(Math.abs(W)>Number.EPSILON){let te=Math.sqrt(T),ae=Math.sqrt(ge*ge+I*I),ne=ee.x-Le/te,Ae=ee.y+le/te,ve=R.x-I/ae,Se=R.y+ge/ae,$e=((ve-ne)*I-(Se-Ae)*ge)/(le*I-Le*ge);re=ne+le*$e-X.x,$=Ae+Le*$e-X.y;let ue=re*re+$*$;if(ue<=2)return new de(re,$);ce=Math.sqrt(ue/2)}else{let te=!1;le>Number.EPSILON?ge>Number.EPSILON&&(te=!0):le<-Number.EPSILON?ge<-Number.EPSILON&&(te=!0):Math.sign(Le)===Math.sign(I)&&(te=!0),te?(re=-Le,$=le,ce=Math.sqrt(T)):(re=le,$=Le,ce=Math.sqrt(T/2))}return new de(re/ce,$/ce)}let O=[];for(let X=0,ee=G.length,R=ee-1,re=X+1;X<ee;X++,R++,re++)R===ee&&(R=0),re===ee&&(re=0),O[X]=L(G[X],G[R],G[re]);let H=[],Q,fe=O.concat();for(let X=0,ee=P.length;X<ee;X++){let R=P[X];Q=[];for(let re=0,$=R.length,ce=$-1,le=re+1;re<$;re++,ce++,le++)ce===$&&(ce=0),le===$&&(le=0),Q[re]=L(R[re],R[ce],R[le]);H.push(Q),fe=fe.concat(Q)}for(let X=0;X<m;X++){let ee=X/m,R=f*Math.cos(ee*Math.PI/2),re=g*Math.sin(ee*Math.PI/2)+b;for(let $=0,ce=G.length;$<ce;$++){let le=V(G[$],O[$],re);oe(le.x,le.y,-R)}for(let $=0,ce=P.length;$<ce;$++){let le=P[$];Q=H[$];for(let Le=0,ge=le.length;Le<ge;Le++){let I=V(le[Le],Q[Le],re);oe(I.x,I.y,-R)}}}let Pe=g+b;for(let X=0;X<B;X++){let ee=d?V(_[X],fe[X],Pe):_[X];y?(A.copy(M.normals[0]).multiplyScalar(ee.x),E.copy(M.binormals[0]).multiplyScalar(ee.y),C.copy(v[0]).add(A).add(E),oe(C.x,C.y,C.z)):oe(ee.x,ee.y,0)}for(let X=1;X<=h;X++)for(let ee=0;ee<B;ee++){let R=d?V(_[ee],fe[ee],Pe):_[ee];y?(A.copy(M.normals[X]).multiplyScalar(R.x),E.copy(M.binormals[X]).multiplyScalar(R.y),C.copy(v[X]).add(A).add(E),oe(C.x,C.y,C.z)):oe(R.x,R.y,u/h*X)}for(let X=m-1;X>=0;X--){let ee=X/m,R=f*Math.cos(ee*Math.PI/2),re=g*Math.sin(ee*Math.PI/2)+b;for(let $=0,ce=G.length;$<ce;$++){let le=V(G[$],O[$],re);oe(le.x,le.y,u+R)}for(let $=0,ce=P.length;$<ce;$++){let le=P[$];Q=H[$];for(let Le=0,ge=le.length;Le<ge;Le++){let I=V(le[Le],Q[Le],re);y?oe(I.x,I.y+v[h-1].y,v[h-1].x+R):oe(I.x,I.y,u+R)}}}K(),ie();function K(){let X=s.length/3;if(d){let ee=0,R=B*ee;for(let re=0;re<Z;re++){let $=F[re];Ce($[2]+R,$[1]+R,$[0]+R)}ee=h+m*2,R=B*ee;for(let re=0;re<Z;re++){let $=F[re];Ce($[0]+R,$[1]+R,$[2]+R)}}else{for(let ee=0;ee<Z;ee++){let R=F[ee];Ce(R[2],R[1],R[0])}for(let ee=0;ee<Z;ee++){let R=F[ee];Ce(R[0]+B*h,R[1]+B*h,R[2]+B*h)}}n.addGroup(X,s.length/3-X,0)}function ie(){let X=s.length/3,ee=0;_e(G,ee),ee+=G.length;for(let R=0,re=P.length;R<re;R++){let $=P[R];_e($,ee),ee+=$.length}n.addGroup(X,s.length/3-X,1)}function _e(X,ee){let R=X.length;for(;--R>=0;){let re=R,$=R-1;$<0&&($=X.length-1);for(let ce=0,le=h+m*2;ce<le;ce++){let Le=B*ce,ge=B*(ce+1),I=ee+re+Le,T=ee+$+Le,W=ee+$+ge,te=ee+re+ge;De(I,T,W,te)}}}function oe(X,ee,R){c.push(X),c.push(ee),c.push(R)}function Ce(X,ee,R){Ie(X),Ie(ee),Ie(R);let re=s.length/3,$=x.generateTopUV(n,s,re-3,re-2,re-1);ke($[0]),ke($[1]),ke($[2])}function De(X,ee,R,re){Ie(X),Ie(ee),Ie(re),Ie(ee),Ie(R),Ie(re);let $=s.length/3,ce=x.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);ke(ce[0]),ke(ce[1]),ke(ce[3]),ke(ce[1]),ke(ce[2]),ke(ce[3])}function Ie(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function ke(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ol[s.type]().fromJSON(s)),new i(n,e.options)}},jd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new de(o,1-c),new de(l,1-u),new de(d,1-g),new de(b,1-p)]:[new de(a,1-c),new de(h,1-u),new de(f,1-g),new de(m,1-p)]}};function Qd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ei=class i extends sa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qt=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;g.push(y,-x,0),b.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let v=x+l*p,y=x+l*(p+1),M=x+1+l*(p+1),E=x+1+l*p;f.push(v,y,E),f.push(y,M,E)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class i extends Pt{constructor(e=new rt([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;kn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];kn.isClockWise(x)===!0&&(g[m]=x.reverse())}let b=kn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){let x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=b.length;m<p;m++){let x=b[m],v=x[0]+u,y=x[1]+u,M=x[2]+u;n.push(v,y,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ef(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function ef(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let b=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let b=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(b,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yt=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ne=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ra=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oa=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tl,endingEnd:tl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nl:r=e,a=2*t-n;break;case il:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nl:o=e,c=2*n-t;break;case il:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,x=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*b+.5*g,y=f*m-f*b;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+x*o[l+M]+v*o[c+M]+y*o[u+M];return r}},la=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ca=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Gr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=qr;var ti=class extends rn{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=As;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends rn{};ha.prototype.ValueTypeName="color";var ua=class extends rn{};ua.prototype.ValueTypeName="number";var da=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zs=class extends rn{InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends rn{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=As;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends rn{};fa.prototype.ValueTypeName="vector";var pa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Hh=new pa,ma=class{constructor(e){this.manager=e!==void 0?e:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Qo=new dt,Oc=new D,zc=new D,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),Qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gc=new dt,Es=new D,el=new D,hl=class extends ga{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Es.setFromMatrixPosition(e.matrixWorld),n.position.copy(Es),el.copy(n.position),el.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(el),n.updateMatrixWorld(),s.makeTranslation(-Es.x,-Es.y,-Es.z),Gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc)}},ii=class extends hs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ks=class extends Hs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ul=class extends ga{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},an=class extends hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new ul}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},si=class extends hs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var va=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ri=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vc(){return performance.now()}var Nl="\\[\\]\\.:\\/",nf=new RegExp("["+Nl+"]","g"),Bl="[^"+Nl+"]",sf="[^"+Nl.replace("\\.","")+"]",rf=/((?:WC+[\/:])*)/.source.replace("WC",Bl),af=/(WCOD+)?/.source.replace("WCOD",sf),of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),cf=new RegExp("^"+rf+af+of+lf+"$"),hf=["material","materials","bones","map"],dl=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nf,"")}static parseTrackName(e){let t=cf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=dl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);function kl(i,e,t,n){let s=uf(n);switch(t){case Ml:return i*e;case El:return i*e;case Tl:return i*e*2;case wl:return i*e/s.components*s.byteLength;case Ia:return i*e/s.components*s.byteLength;case Rl:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case Ua:case Na:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sr:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cl:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uf(i){switch(i){case Rn:case yl:return{byteLength:1,components:1};case us:case bl:case ds:return{byteLength:2,components:1};case Aa:case Pa:return{byteLength:2,components:4};case oi:case Ca:case Cn:return{byteLength:4,components:1};case _l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function cu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],b=u[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let b=u[f];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Af=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`struct PhysicalMaterial {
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,G0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:gf,alphahash_pars_fragment:vf,alphamap_fragment:xf,alphamap_pars_fragment:yf,alphatest_fragment:bf,alphatest_pars_fragment:_f,aomap_fragment:Mf,aomap_pars_fragment:Sf,batching_pars_vertex:Ef,batching_vertex:Tf,begin_vertex:wf,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:Af,bumpmap_pars_fragment:Pf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Nf,color_pars_vertex:Bf,color_vertex:kf,common:Hf,cube_uv_reflection_fragment:Of,defaultnormal_vertex:zf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Jf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Zf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:ep,fog_fragment:tp,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:vp,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:_p,map_fragment:Mp,map_pars_fragment:Sp,map_particle_fragment:Ep,map_particle_pars_fragment:Tp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Ap,morphnormal_vertex:Pp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Up,normal_pars_fragment:Fp,normal_pars_vertex:Np,normal_vertex:Bp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Gp,opaque_fragment:Vp,packing:Wp,premultiplied_alpha_fragment:Xp,project_vertex:qp,dithering_fragment:Yp,dithering_pars_fragment:Jp,roughnessmap_fragment:$p,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:jp,shadowmap_vertex:Qp,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:d0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:v0,backgroundCube_frag:x0,cube_vert:y0,cube_frag:b0,depth_vert:_0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:E0,equirect_vert:T0,equirect_frag:w0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:A0,meshbasic_frag:P0,meshlambert_vert:I0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:N0,meshphong_vert:B0,meshphong_frag:k0,meshphysical_vert:H0,meshphysical_frag:O0,meshtoon_vert:z0,meshtoon_frag:G0,points_vert:V0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:J0},me={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},An={basic:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new pe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Nt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Nt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new pe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Nt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Nt([me.points,me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Nt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Nt([me.common,me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Nt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Nt([me.sprite,me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Nt([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Nt([me.lights,me.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};An.physical={uniforms:Nt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var oo={r:0,b:0,g:0},Di=new gn,$0=new dt;function Z0(i,e,t,n,s,r,o){let a=new pe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function b(v){let y=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===js)?(h===void 0&&(h=new q(new yt(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Li(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(y.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Di)),h.material.toneMapped=je.getTransfer(M.colorSpace)!==st,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new q(new Qt(2,2),new bt({name:"BackgroundMaterial",uniforms:Li(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=je.getTransfer(M.colorSpace)!==st,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(oo,Ul(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:b,addToRenderList:m,dispose:x}}function K0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,P,U,F,G){let V=!1,B=u(F,U,P);r!==B&&(r=B,l(r.object)),V=f(_,F,U,G),V&&g(_,F,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(_,P,U,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,P,U){let F=U.wireframe===!0,G=n[_.id];G===void 0&&(G={},n[_.id]=G);let V=G[P.id];V===void 0&&(V={},G[P.id]=V);let B=V[F];return B===void 0&&(B=d(c()),V[F]=B),B}function d(_){let P=[],U=[],F=[];for(let G=0;G<t;G++)P[G]=0,U[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,P,U,F){let G=r.attributes,V=P.attributes,B=0,Z=U.getAttributes();for(let L in Z)if(Z[L].location>=0){let H=G[L],Q=V[L];if(Q===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),H===void 0||H.attribute!==Q||Q&&H.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(_,P,U,F){let G={},V=P.attributes,B=0,Z=U.getAttributes();for(let L in Z)if(Z[L].location>=0){let H=V[L];H===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let Q={};Q.attribute=H,H&&H.data&&(Q.data=H.data),G[L]=Q,B++}r.attributes=G,r.attributesNum=B,r.index=F}function b(){let _=r.newAttributes;for(let P=0,U=_.length;P<U;P++)_[P]=0}function m(_){p(_,0)}function p(_,P){let U=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;U[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),G[_]!==P&&(i.vertexAttribDivisor(_,P),G[_]=P)}function x(){let _=r.newAttributes,P=r.enabledAttributes;for(let U=0,F=P.length;U<F;U++)P[U]!==_[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(_,P,U,F,G,V,B){B===!0?i.vertexAttribIPointer(_,P,U,G,V):i.vertexAttribPointer(_,P,U,F,G,V)}function y(_,P,U,F){b();let G=F.attributes,V=U.getAttributes(),B=P.defaultAttributeValues;for(let Z in V){let L=V[Z];if(L.location>=0){let O=G[Z];if(O===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(O=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(O=_.instanceColor)),O!==void 0){let H=O.normalized,Q=O.itemSize,fe=e.get(O);if(fe===void 0)continue;let Pe=fe.buffer,K=fe.type,ie=fe.bytesPerElement,_e=K===i.INT||K===i.UNSIGNED_INT||O.gpuType===Ca;if(O.isInterleavedBufferAttribute){let oe=O.data,Ce=oe.stride,De=O.offset;if(oe.isInstancedInterleavedBuffer){for(let Ie=0;Ie<L.locationSize;Ie++)p(L.location+Ie,oe.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ie=0;Ie<L.locationSize;Ie++)m(L.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Ie=0;Ie<L.locationSize;Ie++)v(L.location+Ie,Q/L.locationSize,K,H,Ce*ie,(De+Q/L.locationSize*Ie)*ie,_e)}else{if(O.isInstancedBufferAttribute){for(let oe=0;oe<L.locationSize;oe++)p(L.location+oe,O.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let oe=0;oe<L.locationSize;oe++)m(L.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let oe=0;oe<L.locationSize;oe++)v(L.location+oe,Q/L.locationSize,K,H,Q*ie,Q/L.locationSize*oe*ie,_e)}}else if(B!==void 0){let H=B[Z];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(L.location,H);break;case 3:i.vertexAttrib3fv(L.location,H);break;case 4:i.vertexAttrib4fv(L.location,H);break;default:i.vertexAttrib1fv(L.location,H)}}}}x()}function M(){C();for(let _ in n){let P=n[_];for(let U in P){let F=P[U];for(let G in F)h(F[G].object),delete F[G];delete P[U]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let U in P){let F=P[U];for(let G in F)h(F[G].object),delete F[G];delete P[U]}delete n[_.id]}function A(_){for(let P in n){let U=n[P];if(U[_.id]===void 0)continue;let F=U[_.id];for(let G in F)h(F[G].object),delete F[G];delete U[_.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function j0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Q0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:E}}function em(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _n,a=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,v=x*4,y=p.clippingState||null;c.value=y,y=h(g,d,v,f);for(let M=0;M!==v;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=f+b*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==b;++v,y+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function tm(i){let e=new WeakMap;function t(o,a){return a===Ta?o.mapping=Ri:a===wa&&(o.mapping=Ci),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ta||a===wa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kr(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ps=4,Oh=[.125,.215,.35,.446,.526,.582],Ni=20,Hl=new Ks,zh=new pe,Ol=null,zl=0,Gl=0,Vl=!1,Fi=(1+Math.sqrt(5))/2,fs=1/Fi,Gh=[new D(-Fi,fs,0),new D(Fi,fs,0),new D(-fs,0,Fi),new D(fs,0,Fi),new D(0,Fi,-fs),new D(0,Fi,fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Pn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ol=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,zl,Gl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:ds,format:on,colorSpace:bi,depthBuffer:!1},s=Vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nm(r)),this._blurMaterial=im(r,e,t)}return s}_compileMaterial(e){let t=new q(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,s){let a=new St(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(zh),h.toneMapping=Wn,h.autoClear=!1;let f=new Ht({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new q(new yt,f),b=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,b=!0):(f.color.copy(zh),b=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;lo(s,x*v,p>2?v:0,v,v),h.setRenderTarget(s),b&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ri||e.mapping===Ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new q(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;lo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gh[(s-r-1)%Gh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new q(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let p=[],x=0;for(let A=0;A<Ni;++A){let C=A/b,S=Math.exp(-C*C/2);p.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[s],M=3*y*(s>v-ps?s-v+ps:0),E=4*(this._cubeSize-y);lo(t,M,E,3*y,2*y),c.setRenderTarget(t),c.render(u,Hl)}};function nm(i){let e=[],t=[],n=[],s=i,r=i-ps+1+Oh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ps?c=Oh[o-i+ps-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,b=3,m=2,p=1,x=new Float32Array(b*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,C=E>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(S,b*g*E),v.set(d,m*g*E);let _=[E,E,E,E,E,E];y.set(_,p*g*E)}let M=new Pt;M.setAttribute("position",new Et(x,b)),M.setAttribute("uv",new Et(v,m)),M.setAttribute("faceIndex",new Et(y,p)),e.push(M),s>ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vh(i,e,t){let n=new En(i,e,t);return n.texture.mapping=js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function im(i,e,t){let n=new Float32Array(Ni),s=new D(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Wh(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Xh(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function sm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ta||c===wa,h=c===Ri||c===Ci;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pn(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Pn(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ii("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function am(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,b=0;if(f!==null){let x=f.array;b=f.version;for(let v=0,y=x.length;v<y;v+=3){let M=x[v+0],E=x[v+1],A=x[v+2];d.push(M,E,E,A,A,M)}}else if(g!==void 0){let x=g.array;b=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let M=v+0,E=v+1,A=v+2;d.push(M,E,E,A,A,M)}}else return;let m=new(Dl(d)?ks:Bs)(d,1);m.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function om(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*b[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cm(i,e,t){let n=new WeakMap,s=new it;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*M*4*u),A=new Us(E,y,M,u);A.type=Cn,A.needsUpdate=!0;let C=v*4;for(let _=0;_<u;_++){let P=m[_],U=p[_],F=x[_],G=y*M*4*_;for(let V=0;V<P.count;V++){let B=V*C;f===!0&&(s.fromBufferAttribute(P,V),E[G+B+0]=s.x,E[G+B+1]=s.y,E[G+B+2]=s.z,E[G+B+3]=0),g===!0&&(s.fromBufferAttribute(U,V),E[G+B+4]=s.x,E[G+B+5]=s.y,E[G+B+6]=s.z,E[G+B+7]=0),b===!0&&(s.fromBufferAttribute(F,V),E[G+B+8]=s.x,E[G+B+9]=s.y,E[G+B+10]=s.z,E[G+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new de(y,M)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var hu=new qt,qh=new Gs(1,1),uu=new Us,du=new $r,fu=new Os,Yh=[],Jh=[],$h=new Float32Array(16),Zh=new Float32Array(9),Kh=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ho(i,e){let t=Jh[e];t===void 0&&(t=new Int32Array(e),Jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),Rt(t,n)}}function gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),Rt(t,n)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),Rt(t,n)}}function xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qh.compareFunction=Pl,r=qh):r=hu,t.setTexture2D(e||r,s)}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||du,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fu,s)}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uu,s)}function Pm(i){switch(i){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return vm;case 5124:case 35670:return xm;case 35667:case 35671:return ym;case 35668:case 35672:return bm;case 35669:case 35673:return _m;case 5125:return Mm;case 36294:return Sm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Am}}function Im(i,e){i.uniform1fv(this.addr,e)}function Lm(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Dm(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Um(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Fm(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nm(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bm(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function km(i,e){i.uniform1iv(this.addr,e)}function Hm(i,e){i.uniform2iv(this.addr,e)}function Om(i,e){i.uniform3iv(this.addr,e)}function zm(i,e){i.uniform4iv(this.addr,e)}function Gm(i,e){i.uniform1uiv(this.addr,e)}function Vm(i,e){i.uniform2uiv(this.addr,e)}function Wm(i,e){i.uniform3uiv(this.addr,e)}function Xm(i,e){i.uniform4uiv(this.addr,e)}function qm(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hu,r[o])}function Ym(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||du,r[o])}function Jm(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fu,r[o])}function $m(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||uu,r[o])}function Zm(i){switch(i){case 5126:return Im;case 35664:return Lm;case 35665:return Dm;case 35666:return Um;case 35674:return Fm;case 35675:return Nm;case 35676:return Bm;case 5124:case 35670:return km;case 35667:case 35671:return Hm;case 35668:case 35672:return Om;case 35669:case 35673:return zm;case 5125:return Gm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return $m}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pm(t.type)}},ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zm(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function jh(i,e){i.seq.push(e),i.map[e.id]=e}function Km(i,e,t){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){jh(t,l===void 0?new Xl(a,i,e):new ql(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Yl(a),jh(t,u)),t=u}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Km(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jm=37297,Qm=0;function eg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var eu=new Ge;function tg(i){je._getMatrix(eu,je.workingColorSpace,i);let e=`mat3( ${eu.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ps:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+eg(i.getShaderSource(e),o)}else return s}function ng(i,e){let t=tg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ig(i,e){let t;switch(e){case fh:t="Linear";break;case ph:t="Reinhard";break;case mh:t="Cineon";break;case wi:t="ACESFilmic";break;case vh:t="AgX";break;case xh:t="Neutral";break;case gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var co=new D;function sg(){je.getLuminanceCoefficients(co);let i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function og(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ar(i){return i!==""}function nu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(lg,hg)}var cg=new Map;function hg(i,e){let t=Xe[e];if(t===void 0){let n=cg.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jl(t)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(i){return i.replace(ug,dg)}function dg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function fg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function pg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ri:case Ci:e="ENVMAP_TYPE_CUBE";break;case js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ci:e="ENVMAP_MODE_REFRACTION";break}return e}function gg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vl:e="ENVMAP_BLENDING_MULTIPLY";break;case uh:e="ENVMAP_BLENDING_MIX";break;case dh:e="ENVMAP_BLENDING_ADD";break}return e}function vg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=fg(t),l=pg(t),h=mg(t),u=gg(t),d=vg(t),f=rg(t),g=ag(r),b=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(m=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Wn?ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,ng("linearToOutputTexel",t.outputColorSpace),sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),o=Jl(o),o=nu(o,t),o=iu(o,t),a=Jl(a),a=nu(a,t),a=iu(a,t),o=su(o),a=su(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+o,y=x+p+a,M=Qh(s,s.VERTEX_SHADER,v),E=Qh(s,s.FRAGMENT_SHADER,y);s.attachShader(b,M),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(b).trim(),F=s.getShaderInfoLog(M).trim(),G=s.getShaderInfoLog(E).trim(),V=!0,B=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,M,E);else{let Z=tu(s,M,"vertex"),L=tu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+Z+`
`+L)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||G==="")&&(B=!1);B&&(P.diagnostics={runnable:V,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(M),s.deleteShader(E),C=new ms(s,b),S=og(s,b)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,jm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qm++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=E,this}var yg=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zl(e),t.set(e,n)),n}},Zl=class{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}};function bg(i,e,t,n,s,r,o){let a=new Ns,c=new $l,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,P,U,F){let G=U.fog,V=F.geometry,B=S.isMeshStandardMaterial?U.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),L=Z&&Z.mapping===js?Z.image.height:null,O=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let H=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=H!==void 0?H.length:0,fe=0;V.morphAttributes.position!==void 0&&(fe=1),V.morphAttributes.normal!==void 0&&(fe=2),V.morphAttributes.color!==void 0&&(fe=3);let Pe,K,ie,_e;if(O){let nt=An[O];Pe=nt.vertexShader,K=nt.fragmentShader}else Pe=S.vertexShader,K=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),_e=c.getFragmentShaderID(S);let oe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),De=F.isInstancedMesh===!0,Ie=F.isBatchedMesh===!0,ke=!!S.map,X=!!S.matcap,ee=!!Z,R=!!S.aoMap,re=!!S.lightMap,$=!!S.bumpMap,ce=!!S.normalMap,le=!!S.displacementMap,Le=!!S.emissiveMap,ge=!!S.metalnessMap,I=!!S.roughnessMap,T=S.anisotropy>0,W=S.clearcoat>0,te=S.dispersion>0,ae=S.iridescence>0,ne=S.sheen>0,Ae=S.transmission>0,ve=T&&!!S.anisotropyMap,Se=W&&!!S.clearcoatMap,$e=W&&!!S.clearcoatNormalMap,ue=W&&!!S.clearcoatRoughnessMap,Te=ae&&!!S.iridescenceMap,Be=ae&&!!S.iridescenceThicknessMap,He=ne&&!!S.sheenColorMap,we=ne&&!!S.sheenRoughnessMap,Ze=!!S.specularMap,We=!!S.specularColorMap,ht=!!S.specularIntensityMap,N=Ae&&!!S.transmissionMap,xe=Ae&&!!S.thicknessMap,j=!!S.gradientMap,se=!!S.alphaMap,Me=S.alphaTest>0,be=!!S.alphaHash,Ve=!!S.extensions,gt=Wn;S.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Lt={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:Pe,fragmentShader:K,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:_e,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ie,batchingColor:Ie&&F._colorsTexture!==null,instancing:De,instancingColor:De&&F.instanceColor!==null,instancingMorph:De&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:bi,alphaToCoverage:!!S.alphaToCoverage,map:ke,matcap:X,envMap:ee,envMapMode:ee&&Z.mapping,envMapCubeUVHeight:L,aoMap:R,lightMap:re,bumpMap:$,normalMap:ce,displacementMap:d&&le,emissiveMap:Le,normalMapObjectSpace:ce&&S.normalMapType===Mh,normalMapTangentSpace:ce&&S.normalMapType===Al,metalnessMap:ge,roughnessMap:I,anisotropy:T,anisotropyMap:ve,clearcoat:W,clearcoatMap:Se,clearcoatNormalMap:$e,clearcoatRoughnessMap:ue,dispersion:te,iridescence:ae,iridescenceMap:Te,iridescenceThicknessMap:Be,sheen:ne,sheenColorMap:He,sheenRoughnessMap:we,specularMap:Ze,specularColorMap:We,specularIntensityMap:ht,transmission:Ae,transmissionMap:N,thicknessMap:xe,gradientMap:j,opaque:S.transparent===!1&&S.blending===vi&&S.alphaToCoverage===!1,alphaMap:se,alphaTest:Me,alphaHash:be,combine:S.combine,mapUv:ke&&b(S.map.channel),aoMapUv:R&&b(S.aoMap.channel),lightMapUv:re&&b(S.lightMap.channel),bumpMapUv:$&&b(S.bumpMap.channel),normalMapUv:ce&&b(S.normalMap.channel),displacementMapUv:le&&b(S.displacementMap.channel),emissiveMapUv:Le&&b(S.emissiveMap.channel),metalnessMapUv:ge&&b(S.metalnessMap.channel),roughnessMapUv:I&&b(S.roughnessMap.channel),anisotropyMapUv:ve&&b(S.anisotropyMap.channel),clearcoatMapUv:Se&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:$e&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:He&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&b(S.sheenRoughnessMap.channel),specularMapUv:Ze&&b(S.specularMap.channel),specularColorMapUv:We&&b(S.specularColorMap.channel),specularIntensityMapUv:ht&&b(S.specularIntensityMap.channel),transmissionMapUv:N&&b(S.transmissionMap.channel),thicknessMapUv:xe&&b(S.thicknessMap.channel),alphaMapUv:se&&b(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ce||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(ke||se),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:ke&&S.map.isVideoTexture===!0&&je.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:Le&&S.emissiveMap.isVideoTexture===!0&&je.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Jt,flipSided:S.side===Gt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ve&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&S.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)_.push(P),_.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(_,S),v(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function x(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let _=g[S.type],P;if(_){let U=An[_];P=Fh.clone(U.uniforms)}else P=S.uniforms;return P}function M(S,_){let P;for(let U=0,F=h.length;U<F;U++){let G=h[U];if(G.cacheKey===_){P=G,++P.usedTimes;break}}return P===void 0&&(P=new xg(i,_,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function _g(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ou(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,b,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function a(u,d,f,g,b,m){let p=o(u,d,f,g,b,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,b,m){let p=o(u,d,f,g,b,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Mg),n.length>1&&n.sort(d||au),s.length>1&&s.sort(d||au)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Sg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ou,i.set(n,[o])):s>=r.length?(o=new ou,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new pe};break;case"SpotLight":t={position:new D,direction:new D,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wg=0;function Rg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cg(i){let e=new Eg,t=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new dt,o=new dt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,x=0,v=0,y=0,M=0,E=0,A=0;l.sort(Rg);for(let S=0,_=l.length;S<_;S++){let P=l[S],U=P.color,F=P.intensity,G=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*F,u+=U.g*F,d+=U.b*F;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],F);A++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,L=t.get(P);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=B,f++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(U).multiplyScalar(F),B.distance=G,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[b]=B;let Z=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,Z.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[b]=Z.matrix,P.castShadow){let L=t.get(P);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,n.spotShadow[b]=L,n.spotShadowMap[b]=V,y++}b++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(U).multiplyScalar(F),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let Z=P.shadow,L=t.get(P);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,L.shadowCameraNear=Z.camera.near,L.shadowCameraFar=Z.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(F),B.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=b,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=A,n.version=wg++)}function c(l,h){let u=0,d=0,f=0,g=0,b=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function lu(i){let e=new Cg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ag(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lu(i),e.set(s,[a])):r>=o.length?(a=new lu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Lg(i,e,t){let n=new os,s=new de,r=new de,o=new it,a=new ra({depthPacking:_h}),c=new aa,l={},h=t.maxTextureSize,u={[Hn]:Gt,[Gt]:Hn,[Jt]:Jt},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Pg,fragmentShader:Ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new q(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let p=this.type;this.render=function(E,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Vn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=p!==wn&&this.type===wn,G=p===wn&&this.type!==wn;for(let V=0,B=E.length;V<B;V++){let Z=E[V],L=Z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let O=L.getFrameExtents();if(s.multiply(O),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,L.mapSize.y=r.y)),L.map===null||F===!0||G===!0){let Q=this.type!==wn?{minFilter:sn,magFilter:sn}:{};L.map!==null&&L.map.dispose(),L.map=new En(s.x,s.y,Q),L.map.texture.name=Z.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let H=L.getViewportCount();for(let Q=0;Q<H;Q++){let fe=L.getViewport(Q);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),U.viewport(o),L.updateMatrices(Z,Q),n=L.getFrustum(),y(A,C,L.camera,Z,this.type)}L.isPointLightShadow!==!0&&this.type===wn&&x(L,C),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,P)};function x(E,A){let C=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,f,b,null)}function v(E,A,C,S){let _=null,P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)_=P;else if(_=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let U=_.uuid,F=A.uuid,G=l[U];G===void 0&&(G={},l[U]=G);let V=G[F];V===void 0&&(V=_.clone(),G[F]=V,A.addEventListener("dispose",M)),_=V}if(_.visible=A.visible,_.wireframe=A.wireframe,S===wn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=i.properties.get(_);U.light=C}return _}function y(E,A,C,S,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let F=e.update(E),G=E.material;if(Array.isArray(G)){let V=F.groups;for(let B=0,Z=V.length;B<Z;B++){let L=V[B],O=G[L.materialIndex];if(O&&O.visible){let H=v(E,O,S,_);E.onBeforeShadow(i,E,A,C,F,H,L),i.renderBufferDirect(C,null,F,H,E,L),E.onAfterShadow(i,E,A,C,F,H,L)}}}else if(G.visible){let V=v(E,G,S,_);E.onBeforeShadow(i,E,A,C,F,V,null),i.renderBufferDirect(C,null,F,V,E,null),E.onAfterShadow(i,E,A,C,F,V,null)}}let U=E.children;for(let F=0,G=U.length;F<G;F++)y(U[F],A,C,S,_)}function M(E){E.target.removeEventListener("dispose",M);for(let C in l){let S=l[C],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var Dg={[xa]:ya,[ba]:Sa,[_a]:Ea,[xi]:Ma,[ya]:xa,[Sa]:ba,[Ea]:_a,[Ma]:xi};function Ug(i,e){function t(){let N=!1,xe=new it,j=null,se=new it(0,0,0,0);return{setMask:function(Me){j!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),j=Me)},setLocked:function(Me){N=Me},setClear:function(Me,be,Ve,gt,Lt){Lt===!0&&(Me*=gt,be*=gt,Ve*=gt),xe.set(Me,be,Ve,gt),se.equals(xe)===!1&&(i.clearColor(Me,be,Ve,gt),se.copy(xe))},reset:function(){N=!1,j=null,se.set(-1,0,0,0)}}}function n(){let N=!1,xe=!1,j=null,se=null,Me=null;return{setReversed:function(be){if(xe!==be){let Ve=e.get("EXT_clip_control");xe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let gt=Me;Me=null,this.setClear(gt)}xe=be},getReversed:function(){return xe},setTest:function(be){be?oe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(be){j!==be&&!N&&(i.depthMask(be),j=be)},setFunc:function(be){if(xe&&(be=Dg[be]),se!==be){switch(be){case xa:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case Sa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=be}},setLocked:function(be){N=be},setClear:function(be){Me!==be&&(xe&&(be=1-be),i.clearDepth(be),Me=be)},reset:function(){N=!1,j=null,se=null,Me=null,xe=!1}}}function s(){let N=!1,xe=null,j=null,se=null,Me=null,be=null,Ve=null,gt=null,Lt=null;return{setTest:function(nt){N||(nt?oe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(nt){xe!==nt&&!N&&(i.stencilMask(nt),xe=nt)},setFunc:function(nt,hn,In){(j!==nt||se!==hn||Me!==In)&&(i.stencilFunc(nt,hn,In),j=nt,se=hn,Me=In)},setOp:function(nt,hn,In){(be!==nt||Ve!==hn||gt!==In)&&(i.stencilOp(nt,hn,In),be=nt,Ve=hn,gt=In)},setLocked:function(nt){N=nt},setClear:function(nt){Lt!==nt&&(i.clearStencil(nt),Lt=nt)},reset:function(){N=!1,xe=null,j=null,se=null,Me=null,be=null,Ve=null,gt=null,Lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,x=null,v=null,y=null,M=null,E=null,A=new pe(0,0,0),C=0,S=!1,_=null,P=null,U=null,F=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=Z>=1):L.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=Z>=2);let O=null,H={},Q=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Pe=new it().fromArray(Q),K=new it().fromArray(fe);function ie(N,xe,j,se){let Me=new Uint8Array(4),be=i.createTexture();i.bindTexture(N,be),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<j;Ve++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(xe+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return be}let _e={};_e[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(xi),$(!1),ce(fl),oe(i.CULL_FACE),R(Vn);function oe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ce(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function De(N,xe){return u[N]!==xe?(i.bindFramebuffer(N,xe),u[N]=xe,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ie(N,xe){let j=f,se=!1;if(N){j=d.get(xe),j===void 0&&(j=[],d.set(xe,j));let Me=N.textures;if(j.length!==Me.length||j[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ve=Me.length;be<Ve;be++)j[be]=i.COLOR_ATTACHMENT0+be;j.length=Me.length,se=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,se=!0);se&&i.drawBuffers(j)}function ke(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let X={[Qn]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};X[Zc]=i.MIN,X[Kc]=i.MAX;let ee={[jc]:i.ZERO,[Qc]:i.ONE,[eh]:i.SRC_COLOR,[Vr]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[Wr]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function R(N,xe,j,se,Me,be,Ve,gt,Lt,nt){if(N===Vn){b===!0&&(Ce(i.BLEND),b=!1);return}if(b===!1&&(oe(i.BLEND),b=!0),N!==Yc){if(N!==m||nt!==S){if((p!==Qn||y!==Qn)&&(i.blendEquation(i.FUNC_ADD),p=Qn,y=Qn),nt)switch(N){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ti:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ti:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,v=null,M=null,E=null,A.set(0,0,0),C=0,m=N,S=nt}return}Me=Me||xe,be=be||j,Ve=Ve||se,(xe!==p||Me!==y)&&(i.blendEquationSeparate(X[xe],X[Me]),p=xe,y=Me),(j!==x||se!==v||be!==M||Ve!==E)&&(i.blendFuncSeparate(ee[j],ee[se],ee[be],ee[Ve]),x=j,v=se,M=be,E=Ve),(gt.equals(A)===!1||Lt!==C)&&(i.blendColor(gt.r,gt.g,gt.b,Lt),A.copy(gt),C=Lt),m=N,S=!1}function re(N,xe){N.side===Jt?Ce(i.CULL_FACE):oe(i.CULL_FACE);let j=N.side===Gt;xe&&(j=!j),$(j),N.blending===vi&&N.transparent===!1?R(Vn):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let se=N.stencilWrite;a.setTest(se),se&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Le(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function ce(N){N!==Wc?(oe(i.CULL_FACE),N!==P&&(N===fl?i.cullFace(i.BACK):N===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),P=N}function le(N){N!==U&&(B&&i.lineWidth(N),U=N)}function Le(N,xe,j){N?(oe(i.POLYGON_OFFSET_FILL),(F!==xe||G!==j)&&(i.polygonOffset(xe,j),F=xe,G=j)):Ce(i.POLYGON_OFFSET_FILL)}function ge(N){N?oe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function I(N){N===void 0&&(N=i.TEXTURE0+V-1),O!==N&&(i.activeTexture(N),O=N)}function T(N,xe,j){j===void 0&&(O===null?j=i.TEXTURE0+V-1:j=O);let se=H[j];se===void 0&&(se={type:void 0,texture:void 0},H[j]=se),(se.type!==N||se.texture!==xe)&&(O!==j&&(i.activeTexture(j),O=j),i.bindTexture(N,xe||_e[N]),se.type=N,se.texture=xe)}function W(){let N=H[O];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(N){Pe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Pe.copy(N))}function we(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Ze(N,xe){let j=l.get(xe);j===void 0&&(j=new WeakMap,l.set(xe,j));let se=j.get(N);se===void 0&&(se=i.getUniformBlockIndex(xe,N.name),j.set(N,se))}function We(N,xe){let se=l.get(xe).get(N);c.get(xe)!==se&&(i.uniformBlockBinding(xe,se,N.__bindingPointIndex),c.set(xe,se))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,H={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,x=null,v=null,y=null,M=null,E=null,A=new pe(0,0,0),C=0,S=!1,_=null,P=null,U=null,F=null,G=null,Pe.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Ce,bindFramebuffer:De,drawBuffers:Ie,useProgram:ke,setBlending:R,setMaterial:re,setFlipSided:$,setCullFace:ce,setLineWidth:le,setPolygonOffset:Le,setScissorTest:ge,activeTexture:I,bindTexture:T,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:ae,texImage2D:Te,texImage3D:Be,updateUBOMapping:Ze,uniformBlockBinding:We,texStorage2D:$e,texStorage3D:ue,texSubImage2D:ne,texSubImage3D:Ae,compressedTexSubImage2D:ve,compressedTexSubImage3D:Se,scissor:He,viewport:we,reset:ht}}function Fg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):Ls("canvas")}function b(I,T,W){let te=1,ae=ge(I);if((ae.width>W||ae.height>W)&&(te=W/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ne=Math.floor(te*ae.width),Ae=Math.floor(te*ae.height);u===void 0&&(u=g(ne,Ae));let ve=T?g(ne,Ae):u;return ve.width=ne,ve.height=Ae,ve.getContext("2d").drawImage(I,0,0,ne,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Ae+")."),ve}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,T,W,te,ae=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=T;if(T===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),T===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),T===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),T===i.RGBA){let Ae=ae?Ps:je.getTransfer(te);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=Ae===st?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(I,T){let W;return I?T===null||T===oi||T===Ai?W=i.DEPTH24_STENCIL8:T===Cn?W=i.DEPTH32F_STENCIL8:T===us&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===Ai?W=i.DEPTH_COMPONENT24:T===Cn?W=i.DEPTH_COMPONENT32F:T===us&&(W=i.DEPTH_COMPONENT16),W}function M(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function E(I){let T=I.target;T.removeEventListener("dispose",E),C(T),T.isVideoTexture&&h.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),_(T)}function C(I){let T=n.get(I);if(T.__webglInit===void 0)return;let W=I.source,te=d.get(W);if(te){let ae=te[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(I),Object.keys(te).length===0&&d.delete(W)}n.remove(I)}function S(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let W=I.source,te=d.get(W);delete te[T.__cacheKey],o.memory.textures--}function _(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ae=0;ae<T.__webglFramebuffer[te].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[te][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=I.textures;for(let te=0,ae=W.length;te<ae;te++){let ne=n.get(W[te]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(W[te])}n.remove(I)}let P=0;function U(){P=0}function F(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function G(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function V(I,T){let W=n.get(I);if(I.isVideoTexture&&le(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,I,T);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function B(I,T){let W=n.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Z(I,T){let W=n.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function L(I,T){let W=n.get(I);if(I.version>0&&W.__version!==I.version){ie(W,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let O={[Xt]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},H={[sn]:i.NEAREST,[yh]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Q={[Sh]:i.NEVER,[Ah]:i.ALWAYS,[Eh]:i.LESS,[Pl]:i.LEQUAL,[Th]:i.EQUAL,[Ch]:i.GEQUAL,[wh]:i.GREATER,[Rh]:i.NOTEQUAL};function fe(I,T){if(T.type===Cn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===Ra||T.magFilter===Qs||T.magFilter===ai||T.minFilter===mn||T.minFilter===Ra||T.minFilter===Qs||T.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,O[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,O[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,O[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,H[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==Qs&&T.minFilter!==ai||T.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Pe(I,T){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",E));let te=T.source,ae=d.get(te);ae===void 0&&(ae={},d.set(te,ae));let ne=G(T);if(ne!==I.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ae[ne].usedTimes++;let Ae=ae[I.__cacheKey];Ae!==void 0&&(ae[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(T)),I.__cacheKey=ne,I.__webglTexture=ae[ne].texture}return W}function K(I,T,W){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let ae=Pe(I,T),ne=T.source;t.bindTexture(te,I.__webglTexture,i.TEXTURE0+W);let Ae=n.get(ne);if(ne.version!==Ae.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let ve=je.getPrimaries(je.workingColorSpace),Se=T.colorSpace===yn?null:je.getPrimaries(T.colorSpace),$e=T.colorSpace===yn||ve===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ue=b(T.image,!1,s.maxTextureSize);ue=Le(T,ue);let Te=r.convert(T.format,T.colorSpace),Be=r.convert(T.type),He=v(T.internalFormat,Te,Be,T.colorSpace,T.isVideoTexture);fe(te,T);let we,Ze=T.mipmaps,We=T.isVideoTexture!==!0,ht=Ae.__version===void 0||ae===!0,N=ne.dataReady,xe=M(T,ue);if(T.isDepthTexture)He=y(T.format===yi,T.type),ht&&(We?t.texStorage2D(i.TEXTURE_2D,1,He,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,He,ue.width,ue.height,0,Te,Be,null));else if(T.isDataTexture)if(Ze.length>0){We&&ht&&t.texStorage2D(i.TEXTURE_2D,xe,He,Ze[0].width,Ze[0].height);for(let j=0,se=Ze.length;j<se;j++)we=Ze[j],We?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,we.width,we.height,Te,Be,we.data):t.texImage2D(i.TEXTURE_2D,j,He,we.width,we.height,0,Te,Be,we.data);T.generateMipmaps=!1}else We?(ht&&t.texStorage2D(i.TEXTURE_2D,xe,He,ue.width,ue.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Te,Be,ue.data)):t.texImage2D(i.TEXTURE_2D,0,He,ue.width,ue.height,0,Te,Be,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){We&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,He,Ze[0].width,Ze[0].height,ue.depth);for(let j=0,se=Ze.length;j<se;j++)if(we=Ze[j],T.format!==on)if(Te!==null)if(We){if(N)if(T.layerUpdates.size>0){let Me=kl(we.width,we.height,T.format,T.type);for(let be of T.layerUpdates){let Ve=we.data.subarray(be*Me/we.data.BYTES_PER_ELEMENT,(be+1)*Me/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,be,we.width,we.height,1,Te,Ve)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,we.width,we.height,ue.depth,Te,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,He,we.width,we.height,ue.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,we.width,we.height,ue.depth,Te,Be,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,He,we.width,we.height,ue.depth,0,Te,Be,we.data)}else{We&&ht&&t.texStorage2D(i.TEXTURE_2D,xe,He,Ze[0].width,Ze[0].height);for(let j=0,se=Ze.length;j<se;j++)we=Ze[j],T.format!==on?Te!==null?We?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(i.TEXTURE_2D,j,He,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,we.width,we.height,Te,Be,we.data):t.texImage2D(i.TEXTURE_2D,j,He,we.width,we.height,0,Te,Be,we.data)}else if(T.isDataArrayTexture)if(We){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,He,ue.width,ue.height,ue.depth),N)if(T.layerUpdates.size>0){let j=kl(ue.width,ue.height,T.format,T.type);for(let se of T.layerUpdates){let Me=ue.data.subarray(se*j/ue.data.BYTES_PER_ELEMENT,(se+1)*j/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,Te,Be,Me)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Te,Be,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,ue.width,ue.height,ue.depth,0,Te,Be,ue.data);else if(T.isData3DTexture)We?(ht&&t.texStorage3D(i.TEXTURE_3D,xe,He,ue.width,ue.height,ue.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Te,Be,ue.data)):t.texImage3D(i.TEXTURE_3D,0,He,ue.width,ue.height,ue.depth,0,Te,Be,ue.data);else if(T.isFramebufferTexture){if(ht)if(We)t.texStorage2D(i.TEXTURE_2D,xe,He,ue.width,ue.height);else{let j=ue.width,se=ue.height;for(let Me=0;Me<xe;Me++)t.texImage2D(i.TEXTURE_2D,Me,He,j,se,0,Te,Be,null),j>>=1,se>>=1}}else if(Ze.length>0){if(We&&ht){let j=ge(Ze[0]);t.texStorage2D(i.TEXTURE_2D,xe,He,j.width,j.height)}for(let j=0,se=Ze.length;j<se;j++)we=Ze[j],We?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Te,Be,we):t.texImage2D(i.TEXTURE_2D,j,He,Te,Be,we);T.generateMipmaps=!1}else if(We){if(ht){let j=ge(ue);t.texStorage2D(i.TEXTURE_2D,xe,He,j.width,j.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Be,ue)}else t.texImage2D(i.TEXTURE_2D,0,He,Te,Be,ue);m(T)&&p(te),Ae.__version=ne.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ie(I,T,W){if(T.image.length!==6)return;let te=Pe(I,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let ne=n.get(ae);if(ae.version!==ne.__version||te===!0){t.activeTexture(i.TEXTURE0+W);let Ae=je.getPrimaries(je.workingColorSpace),ve=T.colorSpace===yn?null:je.getPrimaries(T.colorSpace),Se=T.colorSpace===yn||Ae===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let $e=T.isCompressedTexture||T.image[0].isCompressedTexture,ue=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let se=0;se<6;se++)!$e&&!ue?Te[se]=b(T.image[se],!0,s.maxCubemapSize):Te[se]=ue?T.image[se].image:T.image[se],Te[se]=Le(T,Te[se]);let Be=Te[0],He=r.convert(T.format,T.colorSpace),we=r.convert(T.type),Ze=v(T.internalFormat,He,we,T.colorSpace),We=T.isVideoTexture!==!0,ht=ne.__version===void 0||te===!0,N=ae.dataReady,xe=M(T,Be);fe(i.TEXTURE_CUBE_MAP,T);let j;if($e){We&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ze,Be.width,Be.height);for(let se=0;se<6;se++){j=Te[se].mipmaps;for(let Me=0;Me<j.length;Me++){let be=j[Me];T.format!==on?He!==null?We?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,be.width,be.height,He,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,Ze,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,be.width,be.height,He,we,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,Ze,be.width,be.height,0,He,we,be.data)}}}else{if(j=T.mipmaps,We&&ht){j.length>0&&xe++;let se=ge(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ze,se.width,se.height)}for(let se=0;se<6;se++)if(ue){We?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Te[se].width,Te[se].height,He,we,Te[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ze,Te[se].width,Te[se].height,0,He,we,Te[se].data);for(let Me=0;Me<j.length;Me++){let Ve=j[Me].image[se].image;We?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,Ve.width,Ve.height,He,we,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,Ze,Ve.width,Ve.height,0,He,we,Ve.data)}}else{We?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,He,we,Te[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ze,He,we,Te[se]);for(let Me=0;Me<j.length;Me++){let be=j[Me];We?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,He,we,be.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,Ze,He,we,be.image[se])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _e(I,T,W,te,ae,ne){let Ae=r.convert(W.format,W.colorSpace),ve=r.convert(W.type),Se=v(W.internalFormat,Ae,ve,W.colorSpace),$e=n.get(T),ue=n.get(W);if(ue.__renderTarget=T,!$e.__hasExternalTextures){let Te=Math.max(1,T.width>>ne),Be=Math.max(1,T.height>>ne);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Se,Te,Be,T.depth,0,Ae,ve,null):t.texImage2D(ae,ne,Se,Te,Be,0,Ae,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ae,ue.__webglTexture,0,$(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ae,ue.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(I,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let te=T.depthTexture,ae=te&&te.isDepthTexture?te.type:null,ne=y(T.stencilBuffer,ae),Ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=$(T);ce(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ne,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ne,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,I)}else{let te=T.textures;for(let ae=0;ae<te.length;ae++){let ne=te[ae],Ae=r.convert(ne.format,ne.colorSpace),ve=r.convert(ne.type),Se=v(ne.internalFormat,Ae,ve,ne.colorSpace),$e=$(T);W&&ce(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Se,T.width,T.height):ce(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,Se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let ae=te.__webglTexture,ne=$(T);if(T.depthTexture.format===gi)ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(T.depthTexture.format===yi)ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function De(I){let T=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=te}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ce(T.__webglFramebuffer,I)}else if(W){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),oe(T.__webglDepthbuffer[te],I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),oe(T.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,T,W){let te=n.get(I);T!==void 0&&_e(te.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&De(I)}function ke(I){let T=I.texture,W=n.get(I),te=n.get(T);I.addEventListener("dispose",A);let ae=I.textures,ne=I.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),ne){W.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[ve]=[];for(let Se=0;Se<T.mipmaps.length;Se++)W.__webglFramebuffer[ve][Se]=i.createFramebuffer()}else W.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)W.__webglFramebuffer[ve]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ve=0,Se=ae.length;ve<Se;ve++){let $e=n.get(ae[ve]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ce(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ve=0;ve<ae.length;ve++){let Se=ae[ve];W.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ve]);let $e=r.convert(Se.format,Se.colorSpace),ue=r.convert(Se.type),Te=v(Se.internalFormat,$e,ue,Se.colorSpace,I.isXRRenderTarget===!0),Be=$(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Te,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,W.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),fe(i.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)_e(W.__webglFramebuffer[ve][Se],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Se);else _e(W.__webglFramebuffer[ve],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ve=0,Se=ae.length;ve<Se;ve++){let $e=ae[ve],ue=n.get($e);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),fe(i.TEXTURE_2D,$e),_e(W.__webglFramebuffer,I,$e,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m($e)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ve=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,te.__webglTexture),fe(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)_e(W.__webglFramebuffer[Se],I,T,i.COLOR_ATTACHMENT0,ve,Se);else _e(W.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ve,0);m(T)&&p(ve),t.unbindTexture()}I.depthBuffer&&De(I)}function X(I){let T=I.textures;for(let W=0,te=T.length;W<te;W++){let ae=T[W];if(m(ae)){let ne=x(I),Ae=n.get(ae).__webglTexture;t.bindTexture(ne,Ae),p(ne),t.unbindTexture()}}}let ee=[],R=[];function re(I){if(I.samples>0){if(ce(I)===!1){let T=I.textures,W=I.width,te=I.height,ae=i.COLOR_BUFFER_BIT,ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(I),ve=T.length>1;if(ve)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let $e=n.get(T[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,W,te,0,0,W,te,ae,i.NEAREST),c===!0&&(ee.length=0,R.length=0,ee.push(i.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ee.push(ne),R.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let $e=n.get(T[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function $(I){return Math.min(s.maxSamples,I.samples)}function ce(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Le(I,T){let W=I.colorSpace,te=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==bi&&W!==yn&&(je.getTransfer(W)===st?(te!==on||ae!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=L,this.rebindTextures=Ie,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ce}function Ng(i,e){function t(n,s=yn){let r,o=je.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.BYTE;if(n===bl)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===ds)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===on)return i.RGBA;if(n===El)return i.LUMINANCE;if(n===Tl)return i.LUMINANCE_ALPHA;if(n===gi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Ia)return i.RED_INTEGER;if(n===Rl)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Fa||n===Na||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ha||n===Oa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ha)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Ja||n===$a||n===Za||n===Ka||n===ja||n===Qa||n===eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sr||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sr)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===io||n===so||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bg={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:kg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends On{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,b=new Kl,m=t.getContextAttributes(),p=null,x=null,v=[],y=[],M=new de,E=null,A=new St;A.viewport=new it;let C=new St;C.viewport=new it;let S=[A,C],_=new va,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=v[K];return ie===void 0&&(ie=new or,v[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=v[K];return ie===void 0&&(ie=new or,v[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=v[K];return ie===void 0&&(ie=new or,v[K]=ie),ie.getHandSpace()};function F(K){let ie=y.indexOf(K.inputSource);if(ie===-1)return;let _e=v[ie];_e!==void 0&&(_e.update(K.inputSource,K.frame,l||o),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let K=0;K<v.length;K++){let ie=y[K];ie!==null&&(y[K]=null,v[K].disconnect(ie))}P=null,U=null,b.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new En(f.framebufferWidth,f.framebufferHeight,{format:on,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,_e=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?yi:gi,_e=m.stencil?Ai:oi);let Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new En(d.textureWidth,d.textureHeight,{format:on,type:Rn,depthTexture:new Gs(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function V(K){for(let ie=0;ie<K.removed.length;ie++){let _e=K.removed[ie],oe=y.indexOf(_e);oe>=0&&(y[oe]=null,v[oe].disconnect(_e))}for(let ie=0;ie<K.added.length;ie++){let _e=K.added[ie],oe=y.indexOf(_e);if(oe===-1){for(let De=0;De<v.length;De++)if(De>=y.length){y.push(_e),oe=De;break}else if(y[De]===null){y[De]=_e,oe=De;break}if(oe===-1)break}let Ce=v[oe];Ce&&Ce.connect(_e)}}let B=new D,Z=new D;function L(K,ie,_e){B.setFromMatrixPosition(ie.matrixWorld),Z.setFromMatrixPosition(_e.matrixWorld);let oe=B.distanceTo(Z),Ce=ie.projectionMatrix.elements,De=_e.projectionMatrix.elements,Ie=Ce[14]/(Ce[10]-1),ke=Ce[14]/(Ce[10]+1),X=(Ce[9]+1)/Ce[5],ee=(Ce[9]-1)/Ce[5],R=(Ce[8]-1)/Ce[0],re=(De[8]+1)/De[0],$=Ie*R,ce=Ie*re,le=oe/(-R+re),Le=le*-R;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Le),K.translateZ(le),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let ge=Ie+le,I=ke+le,T=$-Le,W=ce+(oe-Le),te=X*ke/I*ge,ae=ee*ke/I*ge;K.projectionMatrix.makePerspective(T,W,te,ae,ge,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function O(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ie=K.near,_e=K.far;b.texture!==null&&(b.depthNear>0&&(ie=b.depthNear),b.depthFar>0&&(_e=b.depthFar)),_.near=C.near=A.near=ie,_.far=C.far=A.far=_e,(P!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,U=_.far),A.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,_.layers.mask=A.layers.mask|C.layers.mask;let oe=K.parent,Ce=_.cameras;O(_,oe);for(let De=0;De<Ce.length;De++)O(Ce[De],oe);Ce.length===2?L(_,A,C):_.projectionMatrix.copy(A.projectionMatrix),H(K,_,oe)};function H(K,ie,_e){_e===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=as*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let Q=null;function fe(K,ie){if(h=ie.getViewerPose(l||o),g=ie,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let oe=!1;_e.length!==_.cameras.length&&(_.cameras.length=0,oe=!0);for(let De=0;De<_e.length;De++){let Ie=_e[De],ke=null;if(f!==null)ke=f.getViewport(Ie);else{let ee=u.getViewSubImage(d,Ie);ke=ee.viewport,De===0&&(e.setRenderTargetTextures(x,ee.colorTexture,d.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(x))}let X=S[De];X===void 0&&(X=new St,X.layers.enable(De),X.viewport=new it,S[De]=X),X.matrix.fromArray(Ie.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Ie.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ke.x,ke.y,ke.width,ke.height),De===0&&(_.matrix.copy(X.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),oe===!0&&_.cameras.push(X)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let De=u.getDepthInformation(_e[0]);De&&De.isValid&&De.texture&&b.init(e,De,s.renderState)}}for(let _e=0;_e<v.length;_e++){let oe=y[_e],Ce=v[_e];oe!==null&&Ce!==void 0&&Ce.update(oe,ie,l||o)}Q&&Q(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Pe=new cu;Pe.setAnimationLoop(fe),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},Ui=new gn,Og=new dt;function zg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ul(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,Ui.copy(y),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ui)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function l(x,v){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(x,M);let E=e.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let v=u();x.__bindingPointIndex=v;let y=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],y=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=y.length;E<A;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,_=C.length;S<_;S++){let P=C[S];if(f(P,E,S,M)===!0){let U=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],G=0;for(let V=0;V<F.length;V++){let B=F[V],Z=b(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+G,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,v,y,M){let E=x.value,A=v+"_"+y;if(M[A]===void 0)return typeof E=="number"||typeof E=="boolean"?M[A]=E:M[A]=E.clone(),!0;{let C=M[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(x){let v=x.uniforms,y=0,M=16;for(let A=0,C=v.length;A<C;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,P=S.length;_<P;_++){let U=S[_],F=Array.isArray(U.value)?U.value:[U.value];for(let G=0,V=F.length;G<V;G++){let B=F[G],Z=b(B),L=y%M,O=L%Z.boundary,H=L+O;y+=O,H!==0&&M-H<Z.storage&&(y+=M-H),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Z.storage}}}let E=y%M;return E>0&&(y+=M-E),x.__size=y,x.__cache={},this}function b(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Bi=class{constructor(e={}){let{canvas:t=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ot,this.toneMapping=Wn,this.toneMappingExposure=1;let y=this,M=!1,E=0,A=0,C=null,S=-1,_=null,P=new it,U=new it,F=null,G=new pe(0),V=0,B=t.width,Z=t.height,L=1,O=null,H=null,Q=new it(0,0,B,Z),fe=new it(0,0,B,Z),Pe=!1,K=new os,ie=!1,_e=!1,oe=new dt,Ce=new dt,De=new D,Ie=new it,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function ee(){return C===null?L:1}let R=n;function re(w,k){return t.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",be,!1),R===null){let k="webgl2";if(R=re(k,w),R===null)throw re(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,ce,le,Le,ge,I,T,W,te,ae,ne,Ae,ve,Se,$e,ue,Te,Be,He,we,Ze,We,ht,N;function xe(){$=new rm(R),$.init(),We=new Ng(R,$),ce=new Q0(R,$,e,We),le=new Ug(R,$),ce.reverseDepthBuffer&&d&&le.buffers.depth.setReversed(!0),Le=new lm(R),ge=new _g,I=new Fg(R,$,le,ge,ce,We,Le),T=new tm(y),W=new sm(y),te=new mf(R),ht=new K0(R,te),ae=new am(R,te,Le,ht),ne=new hm(R,ae,te,Le),He=new cm(R,ce,I),ue=new em(ge),Ae=new bg(y,T,W,$,ce,ht,ue),ve=new zg(y,ge),Se=new Sg,$e=new Ag($),Be=new Z0(y,T,W,le,ne,f,c),Te=new Lg(y,ne,ce),N=new Gg(R,Le,ce,le),we=new j0(R,$,Le),Ze=new om(R,$,Le),Le.programs=Ae.programs,y.capabilities=ce,y.extensions=$,y.properties=ge,y.renderLists=Se,y.shadowMap=Te,y.state=le,y.info=Le}xe();let j=new jl(y,R);this.xr=j,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(w){w!==void 0&&(L=w,this.setSize(B,Z,!1))},this.getSize=function(w){return w.set(B,Z)},this.setSize=function(w,k,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,Z=k,t.width=Math.floor(w*L),t.height=Math.floor(k*L),Y===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(B*L,Z*L).floor()},this.setDrawingBufferSize=function(w,k,Y){B=w,Z=k,L=Y,t.width=Math.floor(w*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,k,Y,J){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,k,Y,J),le.viewport(P.copy(Q).multiplyScalar(L).round())},this.getScissor=function(w){return w.copy(fe)},this.setScissor=function(w,k,Y,J){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,k,Y,J),le.scissor(U.copy(fe).multiplyScalar(L).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(w){le.setScissorTest(Pe=w)},this.setOpaqueSort=function(w){O=w},this.setTransparentSort=function(w){H=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(w=!0,k=!0,Y=!0){let J=0;if(w){let z=!1;if(C!==null){let he=C.texture.format;z=he===Da||he===La||he===Ia}if(z){let he=C.texture.type,ye=he===Rn||he===oi||he===us||he===Ai||he===Aa||he===Pa,Ee=Be.getClearColor(),Re=Be.getClearAlpha(),Oe=Ee.r,ze=Ee.g,Ue=Ee.b;ye?(g[0]=Oe,g[1]=ze,g[2]=Ue,g[3]=Re,R.clearBufferuiv(R.COLOR,0,g)):(b[0]=Oe,b[1]=ze,b[2]=Ue,b[3]=Re,R.clearBufferiv(R.COLOR,0,b))}else J|=R.COLOR_BUFFER_BIT}k&&(J|=R.DEPTH_BUFFER_BIT),Y&&(J|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be.dispose(),Se.dispose(),$e.dispose(),ge.dispose(),T.dispose(),W.dispose(),ne.dispose(),ht.dispose(),N.dispose(),Ae.dispose(),j.dispose(),j.removeEventListener("sessionstart",cc),j.removeEventListener("sessionend",hc),ci.stop()};function se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let w=Le.autoReset,k=Te.enabled,Y=Te.autoUpdate,J=Te.needsUpdate,z=Te.type;xe(),Le.autoReset=w,Te.enabled=k,Te.autoUpdate=Y,Te.needsUpdate=J,Te.type=z}function be(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ve(w){let k=w.target;k.removeEventListener("dispose",Ve),gt(k)}function gt(w){Lt(w),ge.remove(w)}function Lt(w){let k=ge.get(w).programs;k!==void 0&&(k.forEach(function(Y){Ae.releaseProgram(Y)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Y,J,z,he){k===null&&(k=ke);let ye=z.isMesh&&z.matrixWorld.determinant()<0,Ee=Vu(w,k,Y,J,z);le.setMaterial(J,ye);let Re=Y.index,Oe=1;if(J.wireframe===!0){if(Re=ae.getWireframeAttribute(Y),Re===void 0)return;Oe=2}let ze=Y.drawRange,Ue=Y.attributes.position,Ke=ze.start*Oe,et=(ze.start+ze.count)*Oe;he!==null&&(Ke=Math.max(Ke,he.start*Oe),et=Math.min(et,(he.start+he.count)*Oe)),Re!==null?(Ke=Math.max(Ke,0),et=Math.min(et,Re.count)):Ue!=null&&(Ke=Math.max(Ke,0),et=Math.min(et,Ue.count));let _t=et-Ke;if(_t<0||_t===1/0)return;ht.setup(z,J,Ee,Y,Re);let vt,Qe=we;if(Re!==null&&(vt=te.get(Re),Qe=Ze,Qe.setIndex(vt)),z.isMesh)J.wireframe===!0?(le.setLineWidth(J.wireframeLinewidth*ee()),Qe.setMode(R.LINES)):Qe.setMode(R.TRIANGLES);else if(z.isLine){let Fe=J.linewidth;Fe===void 0&&(Fe=1),le.setLineWidth(Fe*ee()),z.isLineSegments?Qe.setMode(R.LINES):z.isLineLoop?Qe.setMode(R.LINE_LOOP):Qe.setMode(R.LINE_STRIP)}else z.isPoints?Qe.setMode(R.POINTS):z.isSprite&&Qe.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Qe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Fe=z._multiDrawStarts,At=z._multiDrawCounts,tt=z._multiDrawCount,un=Re?te.get(Re).bytesPerElement:1,Wi=ge.get(J).currentProgram.getUniforms();for(let $t=0;$t<tt;$t++)Wi.setValue(R,"_gl_DrawID",$t),Qe.render(Fe[$t]/un,At[$t])}else if(z.isInstancedMesh)Qe.renderInstances(Ke,_t,z.count);else if(Y.isInstancedBufferGeometry){let Fe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,Fe);Qe.renderInstances(Ke,_t,At)}else Qe.render(Ke,_t)};function nt(w,k,Y){w.transparent===!0&&w.side===Jt&&w.forceSinglePass===!1?(w.side=Gt,w.needsUpdate=!0,xr(w,k,Y),w.side=Hn,w.needsUpdate=!0,xr(w,k,Y),w.side=Jt):xr(w,k,Y)}this.compile=function(w,k,Y=null){Y===null&&(Y=w),p=$e.get(Y),p.init(k),v.push(p),Y.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==Y&&w.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let J=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let he=z.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let Ee=he[ye];nt(Ee,Y,z),J.add(Ee)}else nt(he,Y,z),J.add(he)}),v.pop(),p=null,J},this.compileAsync=function(w,k,Y=null){let J=this.compile(w,k,Y);return new Promise(z=>{function he(){if(J.forEach(function(ye){ge.get(ye).currentProgram.isReady()&&J.delete(ye)}),J.size===0){z(w);return}setTimeout(he,10)}$.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let hn=null;function In(w){hn&&hn(w)}function cc(){ci.stop()}function hc(){ci.start()}let ci=new cu;ci.setAnimationLoop(In),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(w){hn=w,j.setAnimationLoop(w),w===null?ci.stop():ci.start()},j.addEventListener("sessionstart",cc),j.addEventListener("sessionend",hc),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,k,C),p=$e.get(w,v.length),p.init(k),v.push(p),Ce.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(Ce),_e=this.localClippingEnabled,ie=ue.init(this.clippingPlanes,_e),m=Se.get(w,x.length),m.init(),x.push(m),j.enabled===!0&&j.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Co(he,k,-1/0,y.sortObjects)}Co(w,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(O,H),X=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,X&&Be.addToRenderList(m,w),this.info.render.frame++,ie===!0&&ue.beginShadows();let Y=p.state.shadowsArray;Te.render(Y,w,k),ie===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,z=m.transmissive;if(p.setupLights(),k.isArrayCamera){let he=k.cameras;if(z.length>0)for(let ye=0,Ee=he.length;ye<Ee;ye++){let Re=he[ye];dc(J,z,w,Re)}X&&Be.render(w);for(let ye=0,Ee=he.length;ye<Ee;ye++){let Re=he[ye];uc(m,w,Re,Re.viewport)}}else z.length>0&&dc(J,z,w,k),X&&Be.render(w),uc(m,w,k);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,k),ht.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],ie===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Co(w,k,Y,J){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){J&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let ye=ne.update(w),Ee=w.material;Ee.visible&&m.push(w,ye,Ee,Y,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let ye=ne.update(w),Ee=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ie.copy(ye.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ee)){let Re=ye.groups;for(let Oe=0,ze=Re.length;Oe<ze;Oe++){let Ue=Re[Oe],Ke=Ee[Ue.materialIndex];Ke&&Ke.visible&&m.push(w,ye,Ke,Y,Ie.z,Ue)}}else Ee.visible&&m.push(w,ye,Ee,Y,Ie.z,null)}}let he=w.children;for(let ye=0,Ee=he.length;ye<Ee;ye++)Co(he[ye],k,Y,J)}function uc(w,k,Y,J){let z=w.opaque,he=w.transmissive,ye=w.transparent;p.setupLightsView(Y),ie===!0&&ue.setGlobalState(y.clippingPlanes,Y),J&&le.viewport(P.copy(J)),z.length>0&&vr(z,k,Y),he.length>0&&vr(he,k,Y),ye.length>0&&vr(ye,k,Y),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function dc(w,k,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new En(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?ds:Rn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let he=p.state.transmissionRenderTarget[J.id],ye=J.viewport||P;he.setSize(ye.z,ye.w);let Ee=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(G),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),X&&Be.render(Y);let Re=y.toneMapping;y.toneMapping=Wn;let Oe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ie===!0&&ue.setGlobalState(y.clippingPlanes,J),vr(w,Y,J),I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he),$.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ue=0,Ke=k.length;Ue<Ke;Ue++){let et=k[Ue],_t=et.object,vt=et.geometry,Qe=et.material,Fe=et.group;if(Qe.side===Jt&&_t.layers.test(J.layers)){let At=Qe.side;Qe.side=Gt,Qe.needsUpdate=!0,fc(_t,Y,J,vt,Qe,Fe),Qe.side=At,Qe.needsUpdate=!0,ze=!0}}ze===!0&&(I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he))}y.setRenderTarget(Ee),y.setClearColor(G,V),Oe!==void 0&&(J.viewport=Oe),y.toneMapping=Re}function vr(w,k,Y){let J=k.isScene===!0?k.overrideMaterial:null;for(let z=0,he=w.length;z<he;z++){let ye=w[z],Ee=ye.object,Re=ye.geometry,Oe=J===null?ye.material:J,ze=ye.group;Ee.layers.test(Y.layers)&&fc(Ee,k,Y,Re,Oe,ze)}}function fc(w,k,Y,J,z,he){w.onBeforeRender(y,k,Y,J,z,he),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,k,Y,J,w,he),z.transparent===!0&&z.side===Jt&&z.forceSinglePass===!1?(z.side=Gt,z.needsUpdate=!0,y.renderBufferDirect(Y,k,J,z,w,he),z.side=Hn,z.needsUpdate=!0,y.renderBufferDirect(Y,k,J,z,w,he),z.side=Jt):y.renderBufferDirect(Y,k,J,z,w,he),w.onAfterRender(y,k,Y,J,z,he)}function xr(w,k,Y){k.isScene!==!0&&(k=ke);let J=ge.get(w),z=p.state.lights,he=p.state.shadowsArray,ye=z.state.version,Ee=Ae.getParameters(w,z.state,he,k,Y),Re=Ae.getProgramCacheKey(Ee),Oe=J.programs;J.environment=w.isMeshStandardMaterial?k.environment:null,J.fog=k.fog,J.envMap=(w.isMeshStandardMaterial?W:T).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Ve),Oe=new Map,J.programs=Oe);let ze=Oe.get(Re);if(ze!==void 0){if(J.currentProgram===ze&&J.lightsStateVersion===ye)return mc(w,Ee),ze}else Ee.uniforms=Ae.getUniforms(w),w.onBeforeCompile(Ee,y),ze=Ae.acquireProgram(Ee,Re),Oe.set(Re,ze),J.uniforms=Ee.uniforms;let Ue=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),mc(w,Ee),J.needsLights=Xu(w),J.lightsStateVersion=ye,J.needsLights&&(Ue.ambientLightColor.value=z.state.ambient,Ue.lightProbe.value=z.state.probe,Ue.directionalLights.value=z.state.directional,Ue.directionalLightShadows.value=z.state.directionalShadow,Ue.spotLights.value=z.state.spot,Ue.spotLightShadows.value=z.state.spotShadow,Ue.rectAreaLights.value=z.state.rectArea,Ue.ltc_1.value=z.state.rectAreaLTC1,Ue.ltc_2.value=z.state.rectAreaLTC2,Ue.pointLights.value=z.state.point,Ue.pointLightShadows.value=z.state.pointShadow,Ue.hemisphereLights.value=z.state.hemi,Ue.directionalShadowMap.value=z.state.directionalShadowMap,Ue.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ue.spotShadowMap.value=z.state.spotShadowMap,Ue.spotLightMatrix.value=z.state.spotLightMatrix,Ue.spotLightMap.value=z.state.spotLightMap,Ue.pointShadowMap.value=z.state.pointShadowMap,Ue.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=ze,J.uniformsList=null,ze}function pc(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=ms.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function mc(w,k){let Y=ge.get(w);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Vu(w,k,Y,J,z){k.isScene!==!0&&(k=ke),I.resetTextureUnits();let he=k.fog,ye=J.isMeshStandardMaterial?k.environment:null,Ee=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bi,Re=(J.isMeshStandardMaterial?W:T).get(J.envMap||ye),Oe=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ze=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ue=!!Y.morphAttributes.position,Ke=!!Y.morphAttributes.normal,et=!!Y.morphAttributes.color,_t=Wn;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=y.toneMapping);let vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qe=vt!==void 0?vt.length:0,Fe=ge.get(J),At=p.state.lights;if(ie===!0&&(_e===!0||w!==_)){let Bt=w===_&&J.id===S;ue.setState(J,w,Bt)}let tt=!1;J.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==At.state.version||Fe.outputColorSpace!==Ee||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==Re||J.fog===!0&&Fe.fog!==he||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ue.numPlanes||Fe.numIntersection!==ue.numIntersection)||Fe.vertexAlphas!==Oe||Fe.vertexTangents!==ze||Fe.morphTargets!==Ue||Fe.morphNormals!==Ke||Fe.morphColors!==et||Fe.toneMapping!==_t||Fe.morphTargetsCount!==Qe)&&(tt=!0):(tt=!0,Fe.__version=J.version);let un=Fe.currentProgram;tt===!0&&(un=xr(J,k,z));let Wi=!1,$t=!1,ys=!1,ft=un.getUniforms(),en=Fe.uniforms;if(le.useProgram(un.program)&&(Wi=!0,$t=!0,ys=!0),J.id!==S&&(S=J.id,$t=!0),Wi||_!==w){le.buffers.depth.getReversed()?(oe.copy(w.projectionMatrix),Lh(oe),Dh(oe),ft.setValue(R,"projectionMatrix",oe)):ft.setValue(R,"projectionMatrix",w.projectionMatrix),ft.setValue(R,"viewMatrix",w.matrixWorldInverse);let Wt=ft.map.cameraPosition;Wt!==void 0&&Wt.setValue(R,De.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&ft.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ft.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,$t=!0,ys=!0)}if(z.isSkinnedMesh){ft.setOptional(R,z,"bindMatrix"),ft.setOptional(R,z,"bindMatrixInverse");let Bt=z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ft.setValue(R,"boneTexture",Bt.boneTexture,I))}z.isBatchedMesh&&(ft.setOptional(R,z,"batchingTexture"),ft.setValue(R,"batchingTexture",z._matricesTexture,I),ft.setOptional(R,z,"batchingIdTexture"),ft.setValue(R,"batchingIdTexture",z._indirectTexture,I),ft.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&ft.setValue(R,"batchingColorTexture",z._colorsTexture,I));let tn=Y.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&He.update(z,Y,un),($t||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,ft.setValue(R,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(en.envMap.value=Re,en.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&k.environment!==null&&(en.envMapIntensity.value=k.environmentIntensity),$t&&(ft.setValue(R,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&Wu(en,ys),he&&J.fog===!0&&ve.refreshFogUniforms(en,he),ve.refreshMaterialUniforms(en,J,L,Z,p.state.transmissionRenderTarget[w.id]),ms.upload(R,pc(Fe),en,I)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ms.upload(R,pc(Fe),en,I),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ft.setValue(R,"center",z.center),ft.setValue(R,"modelViewMatrix",z.modelViewMatrix),ft.setValue(R,"normalMatrix",z.normalMatrix),ft.setValue(R,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Bt=J.uniformsGroups;for(let Wt=0,Ao=Bt.length;Wt<Ao;Wt++){let hi=Bt[Wt];N.update(hi,un),N.bind(hi,un)}}return un}function Wu(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Xu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,k,Y){ge.get(w.texture).__webglTexture=k,ge.get(w.depthTexture).__webglTexture=Y;let J=ge.get(w);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let Y=ge.get(w);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,Y=0){C=w,E=k,A=Y;let J=!0,z=null,he=!1,ye=!1;if(w){let Re=ge.get(w);if(Re.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(R.FRAMEBUFFER,null),J=!1;else if(Re.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Re.__hasExternalTextures)I.rebindTextures(w,ge.get(w.texture).__webglTexture,ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ue=w.depthTexture;if(Re.__boundDepthTexture!==Ue){if(Ue!==null&&ge.has(Ue)&&(w.width!==Ue.image.width||w.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ye=!0);let ze=ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?z=ze[k][Y]:z=ze[k],he=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?z=ge.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[Y]:z=ze,P.copy(w.viewport),U.copy(w.scissor),F=w.scissorTest}else P.copy(Q).multiplyScalar(L).floor(),U.copy(fe).multiplyScalar(L).floor(),F=Pe;if(le.bindFramebuffer(R.FRAMEBUFFER,z)&&J&&le.drawBuffers(w,z),le.viewport(P),le.scissor(U),le.setScissorTest(F),he){let Re=ge.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,Y)}else if(ye){let Re=ge.get(w.texture),Oe=k||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.__webglTexture,Y||0,Oe)}S=-1},this.readRenderTargetPixels=function(w,k,Y,J,z,he,ye){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){le.bindFramebuffer(R.FRAMEBUFFER,Ee);try{let Re=w.texture,Oe=Re.format,ze=Re.type;if(!ce.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-J&&Y>=0&&Y<=w.height-z&&R.readPixels(k,Y,J,z,We.convert(Oe),We.convert(ze),he)}finally{let Re=C!==null?ge.get(C).__webglFramebuffer:null;le.bindFramebuffer(R.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,k,Y,J,z,he,ye){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){let Re=w.texture,Oe=Re.format,ze=Re.type;if(!ce.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-J&&Y>=0&&Y<=w.height-z){le.bindFramebuffer(R.FRAMEBUFFER,Ee);let Ue=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ue),R.bufferData(R.PIXEL_PACK_BUFFER,he.byteLength,R.STREAM_READ),R.readPixels(k,Y,J,z,We.convert(Oe),We.convert(ze),0);let Ke=C!==null?ge.get(C).__webglFramebuffer:null;le.bindFramebuffer(R.FRAMEBUFFER,Ke);let et=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ih(R,et,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ue),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,he),R.deleteBuffer(Ue),R.deleteSync(et),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,Y=0){w.isTexture!==!0&&(Ii("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let J=Math.pow(2,-Y),z=Math.floor(w.image.width*J),he=Math.floor(w.image.height*J),ye=k!==null?k.x:0,Ee=k!==null?k.y:0;I.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,ye,Ee,z,he),le.unbindTexture()};let qu=R.createFramebuffer(),Yu=R.createFramebuffer();this.copyTextureToTexture=function(w,k,Y=null,J=null,z=0,he=null){w.isTexture!==!0&&(Ii("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,w=arguments[1],k=arguments[2],he=arguments[3]||0,Y=null),he===null&&(z!==0?(Ii("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=z,z=0):he=0);let ye,Ee,Re,Oe,ze,Ue,Ke,et,_t,vt=w.isCompressedTexture?w.mipmaps[he]:w.image;if(Y!==null)ye=Y.max.x-Y.min.x,Ee=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,ze=Y.min.y,Ue=Y.isBox3?Y.min.z:0;else{let tn=Math.pow(2,-z);ye=Math.floor(vt.width*tn),Ee=Math.floor(vt.height*tn),w.isDataArrayTexture?Re=vt.depth:w.isData3DTexture?Re=Math.floor(vt.depth*tn):Re=1,Oe=0,ze=0,Ue=0}J!==null?(Ke=J.x,et=J.y,_t=J.z):(Ke=0,et=0,_t=0);let Qe=We.convert(k.format),Fe=We.convert(k.type),At;k.isData3DTexture?(I.setTexture3D(k,0),At=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(I.setTexture2DArray(k,0),At=R.TEXTURE_2D_ARRAY):(I.setTexture2D(k,0),At=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let tt=R.getParameter(R.UNPACK_ROW_LENGTH),un=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Wi=R.getParameter(R.UNPACK_SKIP_PIXELS),$t=R.getParameter(R.UNPACK_SKIP_ROWS),ys=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,vt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Oe),R.pixelStorei(R.UNPACK_SKIP_ROWS,ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ue);let ft=w.isDataArrayTexture||w.isData3DTexture,en=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let tn=ge.get(w),Bt=ge.get(k),Wt=ge.get(tn.__renderTarget),Ao=ge.get(Bt.__renderTarget);le.bindFramebuffer(R.READ_FRAMEBUFFER,Wt.__webglFramebuffer),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ao.__webglFramebuffer);for(let hi=0;hi<Re;hi++)ft&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(w).__webglTexture,z,Ue+hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(k).__webglTexture,he,_t+hi)),R.blitFramebuffer(Oe,ze,ye,Ee,Ke,et,ye,Ee,R.DEPTH_BUFFER_BIT,R.NEAREST);le.bindFramebuffer(R.READ_FRAMEBUFFER,null),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||ge.has(w)){let tn=ge.get(w),Bt=ge.get(k);le.bindFramebuffer(R.READ_FRAMEBUFFER,qu),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,Yu);for(let Wt=0;Wt<Re;Wt++)ft?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tn.__webglTexture,z,Ue+Wt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,tn.__webglTexture,z),en?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Bt.__webglTexture,he,_t+Wt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,he),z!==0?R.blitFramebuffer(Oe,ze,ye,Ee,Ke,et,ye,Ee,R.COLOR_BUFFER_BIT,R.NEAREST):en?R.copyTexSubImage3D(At,he,Ke,et,_t+Wt,Oe,ze,ye,Ee):R.copyTexSubImage2D(At,he,Ke,et,Oe,ze,ye,Ee);le.bindFramebuffer(R.READ_FRAMEBUFFER,null),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else en?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(At,he,Ke,et,_t,ye,Ee,Re,Qe,Fe,vt.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(At,he,Ke,et,_t,ye,Ee,Re,Qe,vt.data):R.texSubImage3D(At,he,Ke,et,_t,ye,Ee,Re,Qe,Fe,vt):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,he,Ke,et,ye,Ee,Qe,Fe,vt.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,he,Ke,et,vt.width,vt.height,Qe,vt.data):R.texSubImage2D(R.TEXTURE_2D,he,Ke,et,ye,Ee,Qe,Fe,vt);R.pixelStorei(R.UNPACK_ROW_LENGTH,tt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,un),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wi),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ys),he===0&&k.generateMipmaps&&R.generateMipmap(At),le.unbindTexture()},this.copyTextureToTexture3D=function(w,k,Y=null,J=null,z=0){return w.isTexture!==!0&&(Ii("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,J=arguments[1]||null,w=arguments[2],k=arguments[3],z=arguments[4]||0),Ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,Y,J,z)},this.initRenderTarget=function(w){ge.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,le.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Vg={matches:"Match Entries","dedicated-servers":"Dedicated Servers","standard-mints":"Copper, Silver & Jade Coin","all-mints":"Rose, Platinum & Gold Mints","amber-jade":"Amber, Jade & Hex Jade","all-gems":"Sapphire, Ruby & Opal","skins-common":"Common & Rare Wraps","skins-epic":"Epic Wraps & Rims","skins-legendary":"Legendary & Prism Wraps","cars-street":"Basic Street Cars","cars-sport":"Sport Coupes","cars-raid":"Raid & Off-Road Builds","cars-super":"Supercars","cars-hyper":"Hypercars","founder-vault":"Founder Editions"},pu=Object.keys(Vg),Wg=[{id:"stealth-core",name:"Core Stealth",subtitle:"Free Standard \xB7 Basic Access",tierLabel:"TIER 0 \xB7 FREE",tierRank:0,orientation:"landscape",monthlyPxc:0,defaultDailyLimitPxc:120,maxDailyLimitPxc:250,swapFeePct:.02,bonusDailyMatches:0,matchPriceMultiplier:1,matchRewardMultiplier:1,serverTier:"P2P Relay",dedicatedServers:!1,matchQualityLabel:"Basic \xB7 30 Hz Open",carAccessLabel:"Basic Street",cashbackPct:0,monthlyStipend:{},rights:["matches","standard-mints","amber-jade","skins-common","cars-street"],restrictionNote:"Free tier: basic Street cars and standard P2P Relay matches only. Upgrade for Sport/Supercars & dedicated servers.",perks:["Clean bead-blasted matte satin obsidian finish with brushed silver edge","1.0\xD7 base match entry rate on P2P Relay (30 Hz) queues","Includes basic Street car access & 3 free daily login matches","Up to 250 PXC/day cap \xB7 2% fixed swap fee"],last4:"5510",holderDefault:"PILOT \xB7 01",expiry:"12/29",finishes:[{id:"stealth-matte",label:"Satin Obsidian",swatch:"#20232a",aura:"rgba(130, 145, 175, 0.2)",auraSecondary:"rgba(35, 38, 48, 0.2)"}],defaultFinish:"stealth-matte",stageProp:"none"},{id:"ember-pocket",name:"Ember Pocket",subtitle:"Free Match-Budget Sleeve Card",tierLabel:"TIER 0 \xB7 MATCH ONLY",tierRank:0,orientation:"landscape",monthlyPxc:0,defaultDailyLimitPxc:60,maxDailyLimitPxc:150,swapFeePct:.015,bonusDailyMatches:0,matchPriceMultiplier:1,matchRewardMultiplier:1,serverTier:"P2P Relay",dedicatedServers:!1,matchQualityLabel:"Basic \xB7 30 Hz Open",carAccessLabel:"Matches Only",cashbackPct:0,monthlyStipend:{},rights:["matches","amber-jade"],restrictionNote:"Prepaid free budget card locked to basic P2P matches & Amber/Jade. Cannot purchase cars or higher mints.",perks:["Smoked ember sleeve dock for disciplined session budgets","1.0\xD7 base match entry rate on P2P Relay queues","1-tap instant freeze & per-day allowance slider","1.5% fixed swap fee on conversions"],last4:"4784",holderDefault:"CIRCUIT PASS",expiry:"08/29",finishes:[{id:"ember-glass",label:"Ember Carbon",swatch:"#f97316",aura:"rgba(255, 118, 32, 0.3)",auraSecondary:"rgba(255, 188, 66, 0.2)"}],defaultFinish:"ember-glass",stageProp:"sleeve-glow"},{id:"carbon-sport",name:"Carbon Fiber",subtitle:"Woven 2\xD72 Twill \xB7 Sport Tier",tierLabel:"TIER 1 \xB7 CARBON",tierRank:1,orientation:"landscape",monthlyPxc:10,defaultDailyLimitPxc:280,maxDailyLimitPxc:500,swapFeePct:.01,bonusDailyMatches:1,matchPriceMultiplier:1.25,matchRewardMultiplier:1.35,serverTier:"Priority Relay",dedicatedServers:!1,matchQualityLabel:"Enhanced \xB7 45 Hz Balanced",carAccessLabel:"Street + Sport",cashbackPct:.005,monthlyStipend:{PXC:8,CPM:3},rights:["matches","standard-mints","amber-jade","skins-common","skins-epic","cars-street","cars-sport"],restrictionNote:"Unlocks Sport coupes, Epic wraps & Pro Stakes queues. Dedicated servers & Raid/Supercars start at Imperial Jade.",perks:["Woven 2\xD72 twill carbon fiber or forged carbon clearcoat finish","Unlocks Sport coupes & Priority Relay (45 Hz) balanced matchmaking","1.25\xD7 price per match for enhanced queues (1.35\xD7 payout stakes)","Monthly drop: 8 PXC + 3 Copper Mint \xB7 1% swap fee"],last4:"3108",holderDefault:"CARBON MEMBER",expiry:"03/30",finishes:[{id:"carbon-weave",label:"2\xD72 Twill",swatch:"#2b303a",aura:"rgba(148, 163, 184, 0.26)",auraSecondary:"rgba(51, 65, 85, 0.2)"},{id:"carbon-forge",label:"Forged Carbon",swatch:"#1b1e24",aura:"rgba(160, 174, 192, 0.22)",auraSecondary:"rgba(30, 34, 42, 0.2)"}],defaultFinish:"carbon-weave",stageProp:"none"},{id:"jade-premier",name:"Imperial Jade",subtitle:"Translucent Carved Jade \xB7 Dedicated",tierLabel:"TIER 2 \xB7 JADE",tierRank:2,orientation:"landscape",monthlyPxc:18,defaultDailyLimitPxc:450,maxDailyLimitPxc:850,swapFeePct:.005,bonusDailyMatches:1,matchPriceMultiplier:1.5,matchRewardMultiplier:1.7,serverTier:"Dedicated 60 Hz",dedicatedServers:!0,matchQualityLabel:"Pro \xB7 60 Hz Strict ELO",carAccessLabel:"Up to Raid",cashbackPct:.01,monthlyStipend:{PXC:10,JDC:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","skins-common","skins-epic","cars-street","cars-sport","cars-raid"],restrictionNote:"First Dedicated Server tier. Unlocks Raid builds & all Mints. Supercars & Sapphire/Ruby/Opal require Radial Metal.",perks:["Translucent polished imperial jade slab with veining & subsurface glow (or Aurora)","Dedicated 60 Hz regional servers with strict ELO matchmaking","1.5\xD7 price per match covering dedicated hosting (1.7\xD7 payout stakes)","Monthly drop: 10 PXC + 1 Jade Coin \xB7 0.5% swap fee"],last4:"8656",holderDefault:"JADE PREMIER",expiry:"05/30",finishes:[{id:"jade-stone",label:"Translucent Jade",swatch:"#14b872",aura:"rgba(20, 184, 114, 0.34)",auraSecondary:"rgba(16, 128, 86, 0.22)"},{id:"jade-aurora",label:"Jade Aurora",swatch:"#10e88a",aura:"rgba(16, 232, 138, 0.34)",auraSecondary:"rgba(20, 184, 166, 0.22)"}],defaultFinish:"jade-stone",stageProp:"none"},{id:"spun-metal",name:"Radial Metal",subtitle:"3 Spun-Metal Finishes \xB7 Supercars",tierLabel:"TIER 3 \xB7 METAL",tierRank:3,orientation:"landscape",monthlyPxc:28,defaultDailyLimitPxc:900,maxDailyLimitPxc:1600,swapFeePct:0,bonusDailyMatches:2,matchPriceMultiplier:2,matchRewardMultiplier:2.3,serverTier:"Dedicated 90 Hz",dedicatedServers:!0,matchQualityLabel:"Elite \xB7 90 Hz Strict ELO",carAccessLabel:"Up to Supercars",cashbackPct:.02,monthlyStipend:{PXC:12,JDX:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","cars-street","cars-sport","cars-raid","cars-super"],restrictionNote:"Unlocks Supercars, Dedicated 90 Hz servers & all Gemstones. Hypercars require Tungsten Core or higher.",perks:["Conical radial-brushed steel \u2014 switch Titanium, Solar Gold or Rose live","Dedicated 90 Hz low-latency servers & Elite skill matchmaking","2.0\xD7 price per match for high-tick Elite lobbies (2.3\xD7 payout stakes)","0% swap fees across all 13 currencies \xB7 Monthly: 12 PXC + 1 Hex Jade Coin"],last4:"9042",holderDefault:"METAL ELITE",expiry:"11/30",finishes:[{id:"metal-silver",label:"Titanium",swatch:"#c4c9d0",aura:"rgba(205, 214, 226, 0.28)",auraSecondary:"rgba(120, 132, 150, 0.2)"},{id:"metal-gold",label:"Solar Gold",swatch:"#d8be6b",aura:"rgba(226, 194, 96, 0.3)",auraSecondary:"rgba(145, 114, 42, 0.2)"},{id:"metal-rose",label:"Rose Alloy",swatch:"#d19b86",aura:"rgba(218, 150, 128, 0.3)",auraSecondary:"rgba(140, 82, 72, 0.2)"}],defaultFinish:"metal-gold",stageProp:"none"},{id:"tungsten-pro",name:"Tungsten Core",subtitle:"Heavy Machined W-74 \xB7 120 Hz",tierLabel:"TIER 4 \xB7 TUNGSTEN",tierRank:4,orientation:"landscape",monthlyPxc:42,defaultDailyLimitPxc:1500,maxDailyLimitPxc:2800,swapFeePct:0,bonusDailyMatches:3,matchPriceMultiplier:2.5,matchRewardMultiplier:2.9,serverTier:"Dedicated 120 Hz",dedicatedServers:!0,matchQualityLabel:"Master \xB7 120 Hz Zero-Jitter",carAccessLabel:"Up to Hypercars",cashbackPct:.03,monthlyStipend:{PXC:18,PTM:1,JDC:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","cars-street","cars-sport","cars-raid","cars-super","cars-hyper"],restrictionNote:"Unlocks Hypercars, Dedicated 120 Hz servers & Tungsten GP. Legendary Prism wraps & Founder cars require Aurum/Apex.",perks:["Dense CNC-brushed tungsten-carbide slab with bright laser-chamfered rails","Dedicated 120 Hz zero-jitter tournament servers + Tungsten 120 Hz GP","2.5\xD7 price per match for Master 120 Hz lobbies (2.9\xD7 payout stakes)","Unlocks Hypercars \xB7 0% swap fees \xB7 3% Garage cashback"],last4:"7418",holderDefault:"TUNGSTEN \xB7 W74",expiry:"01/31",finishes:[{id:"tungsten-brushed",label:"Raw Tungsten",swatch:"#59606d",aura:"rgba(130, 142, 162, 0.3)",auraSecondary:"rgba(65, 72, 86, 0.2)"},{id:"tungsten-dlc",label:"DLC Gunmetal",swatch:"#353a44",aura:"rgba(100, 112, 130, 0.28)",auraSecondary:"rgba(42, 46, 56, 0.2)"}],defaultFinish:"tungsten-brushed",stageProp:"none"},{id:"aurum-vertical",name:"Aurum Vertical",subtitle:"Twin Portrait Bullion \xB7 120 Hz Pro",tierLabel:"TIER 5 \xB7 AURUM",tierRank:5,orientation:"portrait",monthlyPxc:58,defaultDailyLimitPxc:2400,maxDailyLimitPxc:4500,swapFeePct:0,bonusDailyMatches:4,matchPriceMultiplier:3,matchRewardMultiplier:3.6,serverTier:"Dedicated 120 Hz Pro",dedicatedServers:!0,matchQualityLabel:"Premier \xB7 120 Hz + Telemetry",carAccessLabel:"Full Hypercars",cashbackPct:.04,monthlyStipend:{PXC:24,PTM:1,JDX:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","skins-legendary","cars-street","cars-sport","cars-raid","cars-super","cars-hyper"],restrictionNote:"Full Hypercar, Legendary wrap & Sovereign GP access. Only Founder 001 exclusives require Obsidian Apex.",perks:["Portrait 24K brushed-gold & carbon twin card pair on stone plinth","Dedicated 120 Hz Pro servers with priority seating & telemetry replay","3.0\xD7 price per match for Premier high-stakes lobbies (3.6\xD7 payout stakes)","Monthly drop: 24 PXC + 1 Platinum Mint + 1 Hex Jade Coin \xB7 4% cashback"],last4:"2400",holderDefault:"AURUM RESERVE",expiry:"03/31",finishes:[{id:"aurum-gold",label:"24K Brushed",swatch:"#d9a42e",aura:"rgba(235, 178, 52, 0.34)",auraSecondary:"rgba(180, 110, 18, 0.2)"},{id:"aurum-carbon",label:"Carbon Ember",swatch:"#202024",aura:"rgba(249, 115, 22, 0.28)",auraSecondary:"rgba(70, 72, 82, 0.2)"}],defaultFinish:"aurum-gold",stageProp:"pedestal"},{id:"obsidian-apex",name:"Obsidian Apex",subtitle:"Founder Monolith \xB7 240 Hz Private",tierLabel:"TIER 6 \xB7 APEX",tierRank:6,orientation:"landscape",monthlyPxc:88,defaultDailyLimitPxc:null,maxDailyLimitPxc:1e4,swapFeePct:0,bonusDailyMatches:6,matchPriceMultiplier:4,matchRewardMultiplier:4.8,serverTier:"Dedicated 240 Hz",dedicatedServers:!0,matchQualityLabel:"Apex \xB7 240 Hz Bare-Metal",carAccessLabel:"All + Founder 001",cashbackPct:.06,monthlyStipend:{GDM:1,SPH:1,JDX:1},rights:["matches","dedicated-servers","standard-mints","all-mints","amber-jade","all-gems","skins-common","skins-epic","skins-legendary","cars-street","cars-sport","cars-raid","cars-super","cars-hyper","founder-vault"],restrictionNote:"Unrestricted access across every car, skin, currency, 240 Hz bare-metal dedicated server & Founder drop.",perks:["Mirror-obsidian finish with milled silver edge & 4-petal star","Private 240 Hz bare-metal dedicated servers with direct low-ping routing","4.0\xD7 price per match for Apex sovereign stakes (4.8\xD7 payout stakes)","Unrestricted Founder Vault \xB7 Unlimited daily spend \xB7 6% cashback"],last4:"0001",holderDefault:"APEX FOUNDER",expiry:"12/32",finishes:[{id:"apex-monolith",label:"Monolith Obsidian",swatch:"#e5e7eb",aura:"rgba(232, 236, 244, 0.24)",auraSecondary:"rgba(92, 98, 114, 0.2)"}],defaultFinish:"apex-monolith",stageProp:"monoliths"}],ec=Object.fromEntries(Wg.map(i=>[i.id,i]));var mu=[{id:"PXC",name:"Pixel Coin",shortName:"Pixel",category:"base",pxcRate:1,color:"#d9b563",glow:"#f3d487",grade:"BASE ANCHOR \xB7 BRASS-AU",spec:"8.4 g \xB7 Square-Bore",unitForm:"coin",barBundleSize:null,visualForm:"square-coin",accessTier:"open",tagline:"Universal anchor coin with cast square-bore aperture and raised rim relief."},{id:"CPM",name:"Copper Mint",shortName:"Copper",category:"mint",pxcRate:2,color:"#c97c63",glow:"#e5a089",grade:"CU 999 \xB7 HEX CHIP",spec:"12.0 g \xB7 Milled Hex",unitForm:"token",barBundleSize:25,barLabel:"Copper Ingot",visualForm:"hex-token",accessTier:"standard",tagline:"Chamfered hexagonal copper credit chip used for stakes, wraps & base tuning."},{id:"SVM",name:"Silver Mint",shortName:"Silver",category:"mint",pxcRate:10,color:"#c6cdd6",glow:"#eef3f9",grade:"AG 999.9 \xB7 FINE",spec:"15.5 g \xB7 Hex & Bar",unitForm:"token",barBundleSize:10,barLabel:"Silver Bullion Bar",visualForm:"hex-token",accessTier:"standard",tagline:"Brushed fine-silver hexagonal credit chip; bundles into 100 PXC bullion bars."},{id:"JDC",name:"Jade Coin",shortName:"Jade Coin",category:"mint",pxcRate:16,color:"#18c47a",glow:"#7cf5bf",grade:"IMPERIAL JADE \xB7 CARVED",spec:"14.2 g \xB7 Pierced Bi-Disc",unitForm:"coin",barBundleSize:null,visualForm:"jade-coin",accessTier:"standard",tagline:"Translucent carved imperial jade coin with pierced square bore, mottled veining & celadon glow."},{id:"RSM",name:"Rose Alloy",shortName:"Rose",category:"mint",pxcRate:25,color:"#d6a48e",glow:"#f0c7b4",grade:"AU-CU 750 \xB7 ROSE",spec:"18.0 g \xB7 Champagne Hex",unitForm:"token",barBundleSize:10,barLabel:"Rose Foil Note",visualForm:"hex-token",accessTier:"premier",tagline:"Warm rose-champagne alloy mint prized for bespoke wraps & raid builds."},{id:"JDX",name:"Hex Jade Coin",shortName:"Hex Jade",category:"mint",pxcRate:32,color:"#24d990",glow:"#9dfad4",grade:"JADEITE \xB7 HEX SLAB",spec:"19.5 g \xB7 Relief Hex",unitForm:"token",barBundleSize:null,visualForm:"hex-jade",accessTier:"premier",tagline:"Elongated beveled hexagonal jadeite slab with double recessed border & raised spire-arc relief."},{id:"PTM",name:"Platinum Mint",shortName:"Platinum",category:"mint",pxcRate:50,color:"#dce2e8",glow:"#ffffff",grade:"PT 999.5 \xB7 PROOF",spec:"1.0 g Eq \xB7 Proof Strike",unitForm:"coin",barBundleSize:10,barLabel:"Platinum Assay Bar",visualForm:"proof-coin",accessTier:"metal",tagline:"Radial-brushed proof platinum strike calibrated to Dec 2026 bullion parity."},{id:"GDM",name:"Gold Mint",shortName:"Gold",category:"mint",pxcRate:100,color:"#e5b94c",glow:"#ffe08a",grade:"AU 999.9 \xB7 24 KARAT",spec:"500 PXC / Foil Note",unitForm:"coin",barBundleSize:5,barLabel:"24K Gold Foil Bar",visualForm:"proof-coin",accessTier:"metal",tagline:"Precision 24K proof gold strike; every 5 coins mint into a 500 PXC Gold Foil Bar."},{id:"AMB",name:"Amber",shortName:"Amber",category:"gem",pxcRate:12,color:"#f29224",glow:"#ffc168",grade:"BALTIC HONEY \xB7 GRADE A",spec:"4.2 ct \xB7 Cushion Cut",unitForm:"gem",barBundleSize:null,visualForm:"gem-cushion",accessTier:"open",tagline:"Luminous honey-amber gemstone fueling Ember circuits, wraps & street builds."},{id:"JDE",name:"Jade",shortName:"Jade",category:"gem",pxcRate:24,color:"#22d38a",glow:"#7af4c0",grade:"IMPERIAL JADEITE",spec:"3.6 ct \xB7 Stepped Cabochon",unitForm:"gem",barBundleSize:null,visualForm:"gem-jade",accessTier:"premier",tagline:"Translucent imperial jadeite cabochon with mottled celadon veining & subsurface glow."},{id:"SPH",name:"Sapphire",shortName:"Sapphire",category:"gem",pxcRate:60,color:"#3b82f6",glow:"#8ec0ff",grade:"ROYAL CORUNDUM \xB7 VVS",spec:"2.4 ct \xB7 Emerald Step",unitForm:"gem",barBundleSize:null,visualForm:"gem-emerald-cut",accessTier:"metal",tagline:"Deep royal-blue step-cut sapphire required for supercar allocations."},{id:"RBY",name:"Ruby",shortName:"Ruby",category:"gem",pxcRate:120,color:"#ef3352",glow:"#ff8297",grade:"CRIMSON \xB7 AAA",spec:"1.8 ct \xB7 Brilliant Oval",unitForm:"gem",barBundleSize:null,visualForm:"gem-oval",accessTier:"aurum",tagline:"High-clarity crimson ruby reserved for hypercar forging and elite liveries."},{id:"OPL",name:"Opal Prism",shortName:"Opal",category:"gem",pxcRate:250,color:"#a88bff",glow:"#6ef3e8",grade:"PRISM 8-GEM \xB7 MASTER",spec:"Reeded Halo \xB7 Thin-Film",unitForm:"coin",barBundleSize:null,visualForm:"prism-coin",accessTier:"aurum",tagline:"Iridescent holographic master coin ringed with eight inset emerald studs."}],lr=Object.fromEntries(mu.map(i=>[i.id,i])),g1=mu.map(i=>i.id);function gu(i){let e=new Pn(i);e.compileEquirectangularShader();let t=new xn;t.background=new pe(0);let n=(r,o,a,c,l,h=[0,0,0])=>{let u=new Qt(r,o),d=new pe(a).multiplyScalar(c),f=new Ht({color:d,side:Jt,toneMapped:!1}),g=new q(u,f);g.position.set(l[0],l[1],l[2]),g.lookAt(h[0],h[1],h[2]),t.add(g)};n(16,3.4,16775406,3.4,[0,9.5,2.5]),n(12,2,14412542,2,[-3,9.2,-5.5]),n(2.4,14,16770232,3.2,[-10.5,1.5,3]),n(2.6,14,15266303,3.4,[10.5,1.5,2]),n(8,6,15987958,1.35,[-6.5,3,10.5]),n(7,5,16766366,1.15,[6.8,-1.5,10]),n(14,4.5,16777215,2.6,[0,4,-11]),n(12,12,2764086,.75,[0,-8.5,2]),n(.9,.9,16777215,6.5,[4.5,6.2,6]),n(.8,.8,16771266,6,[-5,5.8,5.5]),n(.7,.7,12248829,5.8,[2.2,7.5,-4.5]),n(.8,.8,16708551,5.5,[-2.8,2,-8]);let s=e.fromScene(t,.035);return t.traverse(r=>{r instanceof q&&(r.geometry.dispose(),r.material instanceof vn&&r.material.dispose())}),e.dispose(),s.texture}function vu(){return new bt({uniforms:{uTime:{value:0},uActivity:{value:.55},uTilt:{value:new de(0,0)},uFrozen:{value:0},uAuraBoost:{value:1}},vertexShader:`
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
    `})}function ln(i={}){return new bt({uniforms:{uTime:{value:0},uGlow:{value:1},uFrozen:{value:i.frozen?1:0},uTilt:{value:new de(0,0)},uDeepColor:{value:new pe(i.deepColor??339486)},uMidColor:{value:new pe(i.midColor??959587)},uGlowColor:{value:new pe(i.glowColor??5173926)},uVeinColor:{value:new pe(i.veinColor??13040868)},uVeinScale:{value:i.veinScale??2.35},uEdgeBoost:{value:i.edgeBoost??1},uRoughness:{value:i.roughness??.14},uIsEdge:{value:i.isEdge?1:0},uHasDetail:{value:i.detailMap?1:0},uDetailMap:{value:i.detailMap??null}},vertexShader:`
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
    `})}function uo(i=16777215,e=!1){return new bt({transparent:!0,depthWrite:!1,blending:Ti,uniforms:{uTime:{value:0},uTilt:{value:new de(0,0)},uTint:{value:new pe(i)},uIntensity:{value:1},uPortrait:{value:e?1:0}},vertexShader:`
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
    `})}var xt=new Map,fo=null,po=null,mo=null,go=null;function at(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");return[t,n]}function lt(i,e,t=!1){let n=new Tt(i);return n.colorSpace=e?ot:yn,n.anisotropy=8,t&&(n.wrapS=Xt,n.wrapT=Xt),n.needsUpdate=!0,n}function bn(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function hr(){if(fo)return fo;let i=512,[e,t]=at(i,i),n=t.createImageData(i,i),s=n.data;for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i-.5,c=.5-r/i,l=Math.hypot(a,c),h=l>1e-4?-c/l:1,u=l>1e-4?a/l:0,d=(r*i+o)*4;s[d]=Math.round((h*.5+.5)*255),s[d+1]=Math.round((u*.5+.5)*255),s[d+2]=Math.round(Math.min(1,l*6)*255),s[d+3]=255}return t.putImageData(n,0,0),fo=lt(e,!1),fo}function ur(){if(po)return po;let i=512,[e,t]=at(i,i);t.fillStyle="#808080",t.fillRect(0,0,i,i);let n=bn(4049);for(let s=2;s<i*.72;s+=.85){let r=Math.round(108+n()*44);t.strokeStyle=`rgb(${r},${r},${r})`,t.lineWidth=.85,t.beginPath(),t.arc(i/2,i/2,s,0,Math.PI*2),t.stroke()}return po=lt(e,!1),po}function xo(){if(go)return go;let[i,e]=at(512,512);e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=bn(8191);for(let n=0;n<512;n++){let s=Math.round(98+t()*60);e.fillStyle=`rgb(${s},${s},${s})`,e.fillRect(0,n,512,1)}for(let n=0;n<420;n++){let s=t()*512,r=t()*512,o=30+t()*140,a=t()>.5?168:88;e.fillStyle=`rgba(${a},${a},${a},0.35)`,e.fillRect(r,s,o,1)}return go=lt(i,!1,!0),go}function tc(){if(mo)return mo;let[i,e]=at(512,64),t=e.createImageData(512,64);for(let n=0;n<512;n++){let s=Math.sin(n/512*Math.PI*2*140)*.5+.5,r=Math.round(s*255);for(let o=0;o<64;o++){let a=(o*512+n)*4;t.data[a]=r,t.data[a+1]=r,t.data[a+2]=r,t.data[a+3]=255}}return e.putImageData(t,0,0),mo=lt(i,!1,!0),mo}function Hi(i,e,t,n,s){i.save(),i.strokeStyle=s,i.lineCap="round",i.lineWidth=n*.14;for(let r=0;r<3;r++)i.beginPath(),i.arc(e,t,n*(.38+r*.3),-Math.PI*.28,Math.PI*.28),i.stroke();i.restore()}function Oi(i,e,t,n,s,r){i.save();let o=n*.58;s==="stroke"?(i.strokeStyle=r,i.lineWidth=Math.max(2,n*.085),i.beginPath(),i.arc(e-o,t,n,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(e+o,t,n,0,Math.PI*2),i.stroke()):(i.fillStyle=r,i.beginPath(),i.arc(e-o,t,n,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(e+o,t,n,0,Math.PI*2),i.fill()),i.restore()}function Xg(i,e,t,n,s){i.save(),i.fillStyle=s,i.beginPath(),i.arc(e-n*.24,t+n*.12,n*.24,0,Math.PI*2),i.arc(e+n*.24,t+n*.12,n*.24,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(e-n*.48,t+n*.12),i.quadraticCurveTo(e,t-n*.72,e+n*.48,t+n*.12),i.quadraticCurveTo(e,t-n*.18,e-n*.48,t+n*.12),i.fill(),i.restore()}function cr(i,e,t,n,s){i.save(),i.fillStyle=s,i.beginPath();let r=4;for(let o=0;o<r*2;o++){let a=o*Math.PI/r-Math.PI/2,c=o%2===0?n:n*.16,l=e+Math.cos(a)*c,h=t+Math.sin(a)*c;o===0?i.moveTo(l,h):i.quadraticCurveTo(e,t,l,h)}i.closePath(),i.fill(),i.restore()}function xu(i,e,t,n,s){i.save(),i.strokeStyle=s,i.lineWidth=n*.16,i.lineCap="square",i.lineJoin="miter",i.beginPath(),i.moveTo(e-n*.42,t+n*.1),i.lineTo(e,t-n*.36),i.lineTo(e+n*.42,t+n*.1),i.stroke(),i.beginPath(),i.moveTo(e-n*.24,t+n*.42),i.lineTo(e,t+n*.12),i.lineTo(e+n*.24,t+n*.42),i.stroke(),i.restore()}function yu(i){let e=`emv-${i?"g":"s"}`,t=xt.get(e);if(t)return t.map;let[n,s]=at(256,200),r=s.createLinearGradient(0,0,256,200);i?(r.addColorStop(0,"#f3d479"),r.addColorStop(.5,"#d1a137"),r.addColorStop(1,"#f7df94")):(r.addColorStop(0,"#eef1f5"),r.addColorStop(.5,"#b6bcc6"),r.addColorStop(1,"#e4e8ee")),s.fillStyle=r,s.fillRect(0,0,256,200),s.strokeStyle=i?"rgba(92,62,10,0.68)":"rgba(42,46,54,0.62)",s.lineWidth=6,s.strokeRect(10,10,236,180),s.beginPath(),s.roundRect(78,52,100,96,18),s.stroke(),s.beginPath(),s.moveTo(10,68),s.lineTo(78,68),s.moveTo(10,132),s.lineTo(78,132),s.moveTo(178,68),s.lineTo(246,68),s.moveTo(178,132),s.lineTo(246,132),s.moveTo(128,10),s.lineTo(128,52),s.moveTo(128,148),s.lineTo(128,190),s.stroke();let o=lt(n,!0);return xt.set(e,{map:o}),o}function nc(i,e,t){let n=`card-f-${i.id}-${e}-${t?"r":"m"}`,s=xt.get(n);if(s)return s;let r=i.orientation==="portrait",o=r?646:1024,a=r?1024:646,[c,l]=at(o,a),[h,u]=at(o,a),[d,f]=at(o,a);u.fillStyle="#909090",u.fillRect(0,0,o,a),f.fillStyle="#808080",f.fillRect(0,0,o,a);let g=`\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  ${i.last4}`,b=`4820  9104  ${i.last4.slice(0,2)}78  ${i.last4}`,m=t?b:g;if(e==="stealth-matte"){let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"#1c1f26"),x.addColorStop(.45,"#13151a"),x.addColorStop(1,"#171920"),l.fillStyle=x,l.fillRect(0,0,o,a);let v=l.createRadialGradient(o*.42,a*.28,30,o*.5,a*.5,o*.68);v.addColorStop(0,"rgba(255,255,255,0.045)"),v.addColorStop(.55,"rgba(255,255,255,0.008)"),v.addColorStop(1,"rgba(0,0,0,0.18)"),l.fillStyle=v,l.fillRect(0,0,o,a),u.fillStyle="#a8a8a8",u.fillRect(0,0,o,a);let y=bn(101);for(let E=0;E<14e3;E++){let A=y()*o,C=y()*a,S=y()>.5;l.fillStyle=S?"rgba(255,255,255,0.018)":"rgba(0,0,0,0.032)",l.fillRect(A,C,1.4,1.4),E%3===0&&(f.fillStyle=S?"#898989":"#777777",f.fillRect(A,C,1.5,1.5))}l.strokeStyle="rgba(220,226,236,0.22)",l.lineWidth=2.5,l.beginPath(),l.roundRect(14,14,o-28,a-28,42),l.stroke();let M=l.createLinearGradient(o-210,a*.24,o-110,a*.52);M.addColorStop(0,"rgba(226,232,240,0.18)"),M.addColorStop(1,"rgba(148,163,184,0.07)"),cr(l,o-156,a*.42,46,M),cr(u,o-156,a*.42,46,"#484848"),l.fillStyle="rgba(242,245,250,0.94)",l.font="700 44px Inter, system-ui, sans-serif",l.fillText("AUREX",72,112),l.fillStyle="rgba(186,193,206,0.68)",l.font="600 19px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText("CORE STEALTH \xB7 STANDARD",o-72,102),l.textAlign="left",Hi(l,212,294,30,"rgba(218,224,234,0.62)"),l.fillStyle="rgba(234,238,244,0.9)",l.font='500 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(m,72,468),l.fillStyle="rgba(176,182,194,0.74)",l.font="600 21px Inter, system-ui, sans-serif",l.fillText(i.holderDefault,72,548),l.fillText(`EXP ${i.expiry}`,375,548),Xg(l,o-122,a-108,90,"rgba(225,229,238,0.88)")}else if(e==="carbon-weave"||e==="carbon-forge"){let x=e==="carbon-forge";if(l.fillStyle="#0d0f13",l.fillRect(0,0,o,a),u.fillStyle="#404040",u.fillRect(0,0,o,a),f.fillStyle="#808080",f.fillRect(0,0,o,a),x){let y=bn(4207);for(let M=0;M<620;M++){let E=y()*o,A=y()*a,C=22+y()*68,S=10+y()*34,_=y()*Math.PI,P=Math.round(16+y()*44),U=Math.round(38+y()*78),F=Math.round(104+y()*48);l.save(),l.translate(E,A),l.rotate(_),l.fillStyle=`rgb(${P},${P+2},${P+6})`,l.beginPath(),l.moveTo(-C*.5,-S*.35),l.lineTo(C*.35,-S*.5),l.lineTo(C*.52,S*.25),l.lineTo(-C*.32,S*.5),l.closePath(),l.fill(),l.strokeStyle="rgba(255,255,255,0.035)",l.lineWidth=1,l.stroke(),l.restore(),u.save(),u.translate(E,A),u.rotate(_),u.fillStyle=`rgb(${U},${U},${U})`,u.fillRect(-C*.45,-S*.4,C*.9,S*.8),u.restore(),f.save(),f.translate(E,A),f.rotate(_),f.fillStyle=`rgb(${F},${F},${F})`,f.fillRect(-C*.45,-S*.4,C*.9,S*.8),f.restore()}}else{let[M,E]=at(48,48),[A,C]=at(48,48),[S,_]=at(48,48);for(let G=0;G<4;G++)for(let V=0;V<4;V++){let B=(V+G&3)<2,Z=V*12,L=G*12;if(B){let O=E.createLinearGradient(Z,L,Z,L+12);O.addColorStop(0,"#14171c"),O.addColorStop(.5,"#3a404c"),O.addColorStop(1,"#161920"),E.fillStyle=O,C.fillStyle="#363636",_.fillStyle="#a8a8a8"}else{let O=E.createLinearGradient(Z,L,Z+12,L);O.addColorStop(0,"#0f1116"),O.addColorStop(.5,"#262b34"),O.addColorStop(1,"#111419"),E.fillStyle=O,C.fillStyle="#626262",_.fillStyle="#646464"}E.fillRect(Z,L,12,12),C.fillRect(Z,L,12,12),_.fillRect(Z,L,12,12),E.fillStyle=B?"rgba(255,255,255,0.08)":"rgba(255,255,255,0.05)";for(let O=2;O<12;O+=3)B?E.fillRect(Z+O,L,1,12):E.fillRect(Z,L+O,12,1);E.strokeStyle="rgba(0,0,0,0.45)",E.lineWidth=.8,E.strokeRect(Z+.4,L+.4,12-.8,12-.8),_.strokeStyle="#383838",_.lineWidth=1,_.strokeRect(Z+.5,L+.5,11,11)}let P=l.createPattern(M,"repeat"),U=u.createPattern(A,"repeat"),F=f.createPattern(S,"repeat");P&&(l.fillStyle=P,l.fillRect(0,0,o,a)),U&&(u.fillStyle=U,u.fillRect(0,0,o,a)),F&&(f.fillStyle=F,f.fillRect(0,0,o,a))}let v=l.createLinearGradient(0,0,o,a);v.addColorStop(0,"rgba(255,255,255,0.06)"),v.addColorStop(.5,"rgba(0,0,0,0.18)"),v.addColorStop(1,"rgba(0,0,0,0.44)"),l.fillStyle=v,l.fillRect(0,0,o,a),l.strokeStyle="rgba(203,213,225,0.34)",l.lineWidth=3,l.beginPath(),l.roundRect(14,14,o-28,a-28,42),l.stroke(),l.strokeStyle="rgba(148,163,184,0.35)",l.lineWidth=3,l.beginPath(),l.moveTo(72,134),l.lineTo(232,134),l.stroke(),l.fillStyle="rgba(244,247,252,0.96)",l.font="800 44px Inter, system-ui, sans-serif",l.fillText("AUREX",72,112),l.fillStyle="rgba(203,213,225,0.82)",l.font="700 19px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText(x?"FORGED CARBON \xB7 3K":"CARBON \xB7 2\xD72 TWILL",o-72,102),l.textAlign="left",Hi(l,212,294,30,"rgba(226,232,240,0.68)"),l.fillStyle="rgba(241,245,249,0.94)",l.font='600 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(m,72,468),l.fillStyle="rgba(203,213,225,0.78)",l.font="600 20px Inter, system-ui, sans-serif",l.fillText(i.holderDefault,72,548),l.fillText(`EXP ${i.expiry}`,375,548),Oi(l,o-126,a-112,40,"stroke","rgba(226,232,240,0.82)")}else if(e==="tungsten-brushed"||e==="tungsten-dlc"){let x=e==="tungsten-dlc",v=l.createLinearGradient(0,0,o,a);x?(v.addColorStop(0,"#2c313b"),v.addColorStop(.32,"#1f232b"),v.addColorStop(.62,"#343a46"),v.addColorStop(1,"#1b1e25")):(v.addColorStop(0,"#4f5765"),v.addColorStop(.3,"#3b414d"),v.addColorStop(.58,"#5f6878"),v.addColorStop(.84,"#414855"),v.addColorStop(1,"#525a68")),l.fillStyle=v,l.fillRect(0,0,o,a);let y=bn(x?7402:7401);for(let C=0;C<a;C+=1.5){let S=.03+y()*.055;l.fillStyle=y()>.48?`rgba(240,245,255,${S})`:`rgba(8,10,14,${S})`,l.fillRect(0,C,o,1.2)}for(let C=0;C<650;C++){let S=y()*o,_=y()*a,P=60+y()*260;l.fillStyle=y()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.07)",l.fillRect(S,_,P,1.2)}u.fillStyle=x?"#525252":"#424242",u.fillRect(0,0,o,a),f.drawImage(xo().image,0,0,o,a),l.strokeStyle=x?"rgba(203,213,225,0.42)":"rgba(241,245,249,0.58)",l.lineWidth=4,l.beginPath(),l.roundRect(14,14,o-28,a-28,42),l.stroke(),l.strokeStyle="rgba(10,12,16,0.55)",l.lineWidth=2,l.beginPath(),l.roundRect(24,24,o-48,a-48,34),l.stroke(),f.strokeStyle="#d8d8d8",f.lineWidth=6,f.beginPath(),f.roundRect(14,14,o-28,a-28,42),f.stroke();let M=o-208,E=62;l.fillStyle=x?"rgba(10,12,16,0.55)":"rgba(16,19,25,0.48)",l.beginPath(),l.roundRect(M,E,142,118,12),l.fill(),l.strokeStyle="rgba(226,232,240,0.42)",l.lineWidth=2,l.stroke(),l.fillStyle="rgba(241,245,249,0.92)",l.font="800 44px Inter, system-ui, sans-serif",l.fillText("W",M+18,E+62),l.font='600 18px "JetBrains Mono", monospace',l.fillStyle="rgba(203,213,225,0.78)",l.fillText("74",M+92,E+38),l.font='600 15px "JetBrains Mono", monospace',l.fillText("183.84 u",M+18,E+98);let A=(C,S)=>{l.fillStyle="rgba(15,18,24,0.68)",l.beginPath(),l.arc(C,S,7,0,Math.PI*2),l.fill(),l.strokeStyle="rgba(226,232,240,0.48)",l.lineWidth=1.5,l.stroke(),f.fillStyle="#383838",f.beginPath(),f.arc(C,S,7,0,Math.PI*2),f.fill()};A(46,46),A(o-46,46),A(46,a-46),A(o-46,a-46),l.strokeStyle="rgba(226,232,240,0.22)",l.lineWidth=1.5,l.beginPath(),l.moveTo(72,412),l.lineTo(o-72,412),l.stroke(),l.fillStyle="rgba(8,10,14,0.5)",l.font="800 48px Inter, system-ui, sans-serif",l.fillText("AUREX",74,118),l.fillStyle="rgba(244,247,252,0.95)",l.fillText("AUREX",72,116),l.fillStyle="rgba(226,232,240,0.72)",l.font='700 17px "JetBrains Mono", monospace',l.fillText("TUNGSTEN CARBIDE \xB7 120 HZ",72,150),Hi(l,212,294,30,"rgba(226,232,240,0.68)"),l.fillStyle="rgba(244,247,252,0.94)",l.font='600 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(m,72,474),l.fillStyle="rgba(214,222,234,0.8)",l.font="600 20px Inter, system-ui, sans-serif",l.fillText(i.holderDefault,72,548),l.fillText(`EXP ${i.expiry}`,375,548),Oi(l,o-126,a-110,40,"stroke","rgba(241,245,249,0.86)")}else if(e==="jade-stone"){l.clearRect(0,0,o,a);let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"rgba(248,224,152,0.62)"),x.addColorStop(.5,"rgba(220,255,240,0.34)"),x.addColorStop(1,"rgba(232,192,98,0.58)"),l.strokeStyle=x,l.lineWidth=2.6,l.beginPath(),l.roundRect(18,18,o-36,a-36,40),l.stroke(),l.strokeStyle="rgba(248,226,158,0.65)",l.lineWidth=3;let v=(A,C,S,_)=>{l.beginPath(),l.moveTo(A+S*30,C),l.lineTo(A,C),l.lineTo(A,C+_*30),l.stroke()};v(38,38,1,1),v(o-38,38,-1,1),v(38,a-38,1,-1),v(o-38,a-38,-1,-1),l.shadowColor="rgba(2, 26, 16, 0.72)",l.shadowBlur=10,l.shadowOffsetY=2;let y=l.createLinearGradient(72,70,320,130);y.addColorStop(0,"#fffdf5"),y.addColorStop(.55,"#f6de9c"),y.addColorStop(1,"#ffffff"),l.fillStyle=y,l.font="800 48px Inter, system-ui, sans-serif",l.fillText("AUREX",74,118),l.fillStyle="rgba(246,232,188,0.92)",l.font="600 22px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText("IMPERIAL JADE",o-74,110),l.textAlign="left",Hi(l,214,294,28,"rgba(245,255,250,0.82)"),l.fillStyle="rgba(250,255,252,0.96)",l.font='600 32px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?b:`\u2022\u2022 ${i.last4}`,74,540),t&&(l.font="600 21px Inter, system-ui, sans-serif",l.fillStyle="rgba(240,255,246,0.88)",l.fillText(`EXP ${i.expiry}`,74,480)),Oi(l,o-128,526,40,"stroke","rgba(248,228,166,0.9)"),l.shadowBlur=0;let E={map:lt(c,!0)};return xt.set(n,E),E}else if(e==="ember-glass"){let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"#181412"),x.addColorStop(.55,"#0f0d0c"),x.addColorStop(1,"#1c120b"),l.fillStyle=x,l.fillRect(0,0,o,a),l.strokeStyle="rgba(255,255,255,0.032)",l.lineWidth=2;for(let y=-a;y<o+a;y+=18)l.beginPath(),l.moveTo(y,0),l.lineTo(y+a,a),l.stroke();let v=l.createRadialGradient(o*.5,a*1.05,40,o*.5,a*.9,o*.72);v.addColorStop(0,"rgba(255,118,32,0.52)"),v.addColorStop(.5,"rgba(255,165,48,0.16)"),v.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=v,l.fillRect(0,0,o,a),l.strokeStyle="rgba(255,148,56,0.45)",l.lineWidth=4,l.strokeRect(20,20,o-40,a-40),u.fillStyle="#555555",u.fillRect(0,0,o,a),l.fillStyle="rgba(255,244,232,0.92)",l.font="700 40px Inter, system-ui, sans-serif",l.fillText("AUREX",72,110),l.fillStyle="#fb923c",l.font="700 20px Inter, system-ui, sans-serif",l.fillText("EMBER \xB7 MATCH ONLY",o-308,102),l.fillStyle="rgba(255,255,255,0.92)",l.font='500 36px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?b:`****  ${i.last4}`,72,540),Hi(l,o-110,198,28,"rgba(255,188,120,0.68)"),Oi(l,o-130,528,38,"frosted","rgba(255,255,255,0.34)")}else if(e==="jade-aurora"){l.clearRect(0,0,o,a),l.fillStyle="rgba(248,255,252,0.96)",l.font="700 46px Inter, system-ui, sans-serif",l.fillText("AUREX",74,114),l.fillStyle="rgba(232,255,245,0.88)",l.font="500 36px Inter, system-ui, sans-serif",l.fillText("Premier",o-210,112),Hi(l,214,294,28,"rgba(230,255,246,0.66)"),l.fillStyle="rgba(242,255,250,0.94)",l.font='600 34px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?b:`\u2022\u2022 ${i.last4}`,74,540),t&&(l.font="500 22px Inter, system-ui, sans-serif",l.fillStyle="rgba(210,255,238,0.8)",l.fillText(`EXP ${i.expiry}`,74,480)),Oi(l,o-128,528,42,"stroke","rgba(240,255,250,0.88)");let v={map:lt(c,!0)};return xt.set(n,v),v}else if(e==="metal-silver"||e==="metal-gold"||e==="metal-rose"){let x=e==="metal-silver"?{c0:"#c7ccd4",c1:"#e6eaf0",c2:"#9da4af",ink:"rgba(255,255,255,0.72)"}:e==="metal-gold"?{c0:"#cfb565",c1:"#ebd892",c2:"#a88c3c",ink:"rgba(255,250,235,0.72)"}:{c0:"#c8927c",c1:"#e6b8a6",c2:"#9f6b58",ink:"rgba(255,244,238,0.74)"},v=l.createConicGradient(-.35,o/2,a/2);v.addColorStop(0,x.c1),v.addColorStop(.18,x.c2),v.addColorStop(.38,x.c0),v.addColorStop(.5,x.c1),v.addColorStop(.68,x.c2),v.addColorStop(.86,x.c0),v.addColorStop(1,x.c1),l.fillStyle=v,l.fillRect(0,0,o,a);let y=bn(e==="metal-silver"?7:e==="metal-gold"?19:31);for(let M=6;M<o*.7;M+=2.2){let E=.03+y()*.05;l.strokeStyle=y()>.5?`rgba(255,255,255,${E})`:`rgba(20,18,16,${E})`,l.lineWidth=1.2,l.beginPath(),l.arc(o/2,a/2,M,0,Math.PI*2),l.stroke()}u.fillStyle="#484848",u.fillRect(0,0,o,a),l.fillStyle=x.ink,l.font="700 50px Inter, system-ui, sans-serif",l.fillText("AUREX",72,114),l.fillStyle=x.ink,l.font="600 22px Inter, system-ui, sans-serif",l.fillText("METAL",o-154,106),t&&(l.fillStyle="rgba(255,255,255,0.84)",l.font='600 30px "JetBrains Mono", ui-monospace, monospace',l.fillText(b,72,540)),Oi(l,o-132,526,44,"frosted","rgba(255,255,255,0.28)"),f.drawImage(ur().image,0,0,o,a)}else if(e==="aurum-gold"||e==="aurum-carbon"){let x=e==="aurum-gold",v=l.createLinearGradient(0,0,o,a);x?(v.addColorStop(0,"#c7921e"),v.addColorStop(.35,"#e6bd4e"),v.addColorStop(.68,"#b98316"),v.addColorStop(1,"#d9ab38")):(v.addColorStop(0,"#17171a"),v.addColorStop(.5,"#101013"),v.addColorStop(1,"#19191d")),l.fillStyle=v,l.fillRect(0,0,o,a);let y=bn(x?2400:2401);for(let M=0;M<a;M+=2){let E=x?.04+y()*.06:.015+y()*.025;l.fillStyle=y()>.5?`rgba(255,255,255,${E})`:`rgba(0,0,0,${E})`,l.fillRect(0,M,o,1.4)}u.fillStyle=x?"#585858":"#b8b8b8",u.fillRect(0,0,o,a),f.drawImage(xo().image,0,0,o,a),xu(l,118,128,76,x?"#4a3204":"#f97316"),xu(f,118,128,76,"#b8b8b8"),l.fillStyle=x?"rgba(58,38,4,0.88)":"rgba(240,242,246,0.9)",l.font="700 34px Inter, system-ui, sans-serif",l.textAlign="right",l.fillText("AUREX",o-72,136),l.textAlign="left",Hi(l,o-110,460,30,x?"rgba(66,44,6,0.55)":"rgba(220,224,232,0.5)"),l.fillStyle=x?"rgba(58,38,4,0.8)":"rgba(228,232,238,0.82)",l.font="600 22px Inter, system-ui, sans-serif",l.fillText("AURUM VERTICAL",76,a-186),l.font='600 28px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?"4820 9104":"\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022",76,a-134),l.fillText(t?`2478 ${i.last4}`:`\u2022\u2022\u2022\u2022  ${i.last4}`,76,a-96),Oi(l,o-122,a-114,34,"stroke",x?"rgba(58,38,4,0.68)":"rgba(249,115,22,0.75)")}else{let x=l.createLinearGradient(0,0,o,a);x.addColorStop(0,"#0a0b0d"),x.addColorStop(.45,"#16181d"),x.addColorStop(.55,"#0d0e11"),x.addColorStop(1,"#08090b"),l.fillStyle=x,l.fillRect(0,0,o,a),u.fillStyle="#383838",u.fillRect(0,0,o,a),u.fillStyle="#181818",u.beginPath(),u.moveTo(0,0),u.lineTo(o*.62,0),u.lineTo(o*.34,a),u.lineTo(0,a),u.closePath(),u.fill(),l.strokeStyle="rgba(255,255,255,0.06)",l.lineWidth=2,l.beginPath(),l.arc(o/2,a/2,168,0,Math.PI*2),l.stroke();let v=l.createLinearGradient(o/2-120,a/2-120,o/2+120,a/2+120);v.addColorStop(0,"#ffffff"),v.addColorStop(.45,"#b8bec8"),v.addColorStop(1,"#f3f5f8"),cr(l,o/2,a/2,128,v),cr(f,o/2,a/2,128,"#e8e8e8"),cr(u,o/2,a/2,128,"#101010"),l.fillStyle="rgba(220,225,234,0.48)",l.font="600 22px Inter, system-ui, sans-serif",l.fillText("AUREX",68,96),l.textAlign="right",l.fillText("APEX \xB7 0001",o-68,a-64),l.textAlign="left",t&&(l.fillStyle="rgba(240,244,250,0.88)",l.font='500 28px "JetBrains Mono", ui-monospace, monospace',l.fillText(b,68,a-64)),l.strokeStyle="rgba(235,240,248,0.35)",l.lineWidth=3,l.strokeRect(10,10,o-20,a-20)}let p={map:lt(c,!0),roughnessMap:lt(h,!1),bumpMap:lt(d,!1)};return xt.set(n,p),p}function bu(i,e,t){let n=`card-b-${i.id}-${e}-${t?"r":"m"}`,s=xt.get(n);if(s)return s.map;let r=i.orientation==="portrait",o=r?646:1024,a=r?1024:646,[c,l]=at(o,a),h=e==="aurum-gold"||e==="metal-gold",u=e==="metal-silver",d=e==="metal-rose",f=e==="jade-stone",g=e==="tungsten-brushed"||e==="tungsten-dlc",b=e==="carbon-weave"||e==="carbon-forge";if(f)l.clearRect(0,0,o,a),l.fillStyle="rgba(4, 24, 16, 0.36)",l.fillRect(0,0,o,a);else{let E=h?"#9e761e":u?"#8d949f":d?"#946554":g?e==="tungsten-dlc"?"#1f232b":"#3a404c":b?"#111318":"#0f1014";l.fillStyle=E,l.fillRect(0,0,o,a)}l.fillStyle=f?"rgba(4,16,11,0.82)":"#060608",l.fillRect(0,r?92:68,o,r?96:104);let m=h||u||d?"rgba(20,16,10,0.84)":"rgba(224,228,236,0.86)",p=h||u||d?"rgba(30,22,12,0.58)":"rgba(148,154,168,0.65)",x=r?250:228;l.fillStyle="rgba(240,242,246,0.88)",l.fillRect(68,x,o-260,68),l.fillStyle="#18181b",l.font="italic 600 28px Georgia, serif",l.fillText(i.holderDefault,90,x+44),l.fillStyle="rgba(255,255,255,0.96)",l.fillRect(o-180,x,112,68),l.fillStyle="#09090b",l.font='700 28px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?"842":"\u2022\u2022\u2022",o-154,x+44),l.fillStyle=p,l.font="600 18px Inter, system-ui, sans-serif",l.fillText("AUTHORIZED SIGNATURE",68,x-10),l.fillText("CVV",o-154,x-10);let v=x+130;l.fillStyle=m,l.font='600 26px "JetBrains Mono", ui-monospace, monospace',l.fillText(t?`4820  9104  ${i.last4.slice(0,2)}78  ${i.last4}`:`\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  ${i.last4}`,68,v),l.fillStyle=p,l.font="600 20px Inter, system-ui, sans-serif",l.fillText(`TIER: ${i.tierLabel}   \xB7   EXP: ${i.expiry}`,68,v+44),l.fillText(`RIGHTS: ${i.rights.length}/${pu.length}   \xB7   ${i.serverTier.toUpperCase()}`,68,v+78),l.fillText("AUREX FIXED-RATE RESERVE \xB7 ISSUED FOR VIRTUAL PLAY",68,a-64);let y=l.createLinearGradient(o-190,a-180,o-70,a-90);y.addColorStop(0,"#67e8f9"),y.addColorStop(.35,"#a7f3d0"),y.addColorStop(.7,"#fde68a"),y.addColorStop(1,"#f0abfc"),l.fillStyle=y,l.fillRect(o-190,a-165,120,74);let M=lt(c,!0);return xt.set(n,{map:M}),M}function ic(i){let e=`sqcoin-${i}`,t=xt.get(e);if(t)return t;let n=512,s=n/2,r=n/2,[o,a]=at(n,n),[c,l]=at(n,n),[h,u]=at(n,n),d=a.createRadialGradient(s-40,r-40,30,s,r,n*.5);d.addColorStop(0,"#d8b460"),d.addColorStop(.65,"#b68e3b"),d.addColorStop(1,"#8c6924"),a.fillStyle=d,a.fillRect(0,0,n,n),u.fillStyle="#a6a6a6",u.fillRect(0,0,n,n),l.fillStyle="#686868",l.fillRect(0,0,n,n);let f=bn(i==="front"?303:304);for(let p=0;p<6e3;p++){let x=f()*Math.PI*2,v=90+f()*124,y=s+Math.cos(x)*v,M=r+Math.sin(x)*v,E=f()>.45;a.fillStyle=E?"rgba(62,42,8,0.22)":"rgba(255,232,165,0.16)",a.fillRect(y,M,2.2,2.2),l.fillStyle=E?"#525252":"#808080",l.fillRect(y,M,2.2,2.2)}let g=(p,x,v,y)=>{p.strokeStyle=y,p.lineWidth=v,p.beginPath(),p.arc(s,r,x,0,Math.PI*2),p.stroke()};g(a,234,42,"#e3c372"),g(a,212,4,"#6e4e14"),g(l,234,42,"#e8e8e8"),g(u,234,42,"#4c4c4c");let b=166;if(a.strokeStyle="#e6c879",a.lineWidth=18,a.strokeRect(s-b/2,r-b/2,b,b),a.strokeStyle="#6c4d14",a.lineWidth=3,a.strokeRect(s-b/2-10,r-b/2-10,b+20,b+20),l.strokeStyle="#e4e4e4",l.lineWidth=18,l.strokeRect(s-b/2,r-b/2,b,b),u.strokeStyle="#4e4e4e",u.lineWidth=18,u.strokeRect(s-b/2,r-b/2,b,b),i==="front"){let p=(v,y,M,E,A)=>{v.save(),v.translate(y,M),v.strokeStyle=A,v.lineWidth=10,v.lineCap="square",v.lineJoin="miter",E===0?(v.strokeRect(-22,-22,44,24),v.beginPath(),v.moveTo(-22,2),v.lineTo(-22,26),v.moveTo(-4,14),v.lineTo(22,14),v.stroke()):E===1?(v.beginPath(),v.moveTo(0,-26),v.lineTo(24,0),v.lineTo(0,26),v.lineTo(-24,0),v.closePath(),v.stroke(),v.beginPath(),v.moveTo(-10,0),v.lineTo(10,0),v.stroke()):E===2?(v.beginPath(),v.moveTo(-26,-16),v.lineTo(26,-16),v.moveTo(-16,4),v.lineTo(16,4),v.moveTo(0,-24),v.lineTo(0,26),v.stroke()):(v.beginPath(),v.moveTo(-22,24),v.lineTo(-22,-20),v.lineTo(22,-20),v.lineTo(22,24),v.moveTo(0,-20),v.lineTo(0,24),v.stroke()),v.restore()};[[s,108],[n-108,r],[s,n-108],[108,r]].forEach(([v,y],M)=>{p(a,v+2,y+2,M,"rgba(62,42,8,0.55)"),p(a,v,y,M,"#f0d78c"),p(l,v,y,M,"#f2f2f2"),p(u,v,y,M,"#383838")})}else{let p=(x,v,y)=>{x.strokeStyle=v,x.lineWidth=y,x.lineCap="round";for(let M of[0,Math.PI])x.beginPath(),x.arc(s,r,152,M-1.15,M+1.05),x.stroke(),x.beginPath(),x.arc(s,r,174,M-.72,M+.65),x.stroke()};p(a,"rgba(62,42,8,0.55)",18),p(a,"#ecd084",12),p(l,"#ececec",16),p(u,"#3e3e3e",16)}let m={map:lt(o,!0),bumpMap:lt(c,!1),roughnessMap:lt(h,!1)};return xt.set(e,m),m}function _u(i){let e=`proof-${i}`,t=xt.get(e);if(t)return t;let n=512,s=n/2,r=n/2,[o,a]=at(n,n),[c,l]=at(n,n),[h,u]=at(n,n),d=i==="gold",f=a.createConicGradient(.4,s,r);d?(f.addColorStop(0,"#f3d26c"),f.addColorStop(.25,"#c49222"),f.addColorStop(.5,"#fae08a"),f.addColorStop(.75,"#b88318"),f.addColorStop(1,"#f3d26c")):(f.addColorStop(0,"#eef2f6"),f.addColorStop(.25,"#a8b0bc"),f.addColorStop(.5,"#ffffff"),f.addColorStop(.75,"#9ea7b4"),f.addColorStop(1,"#eef2f6")),a.fillStyle=f,a.fillRect(0,0,n,n);let g=bn(d?701:702);for(let x=0;x<420;x++){let v=x/420*Math.PI*2;a.strokeStyle=g()>.5?"rgba(255,255,255,0.08)":"rgba(20,16,8,0.08)",a.lineWidth=1.2,a.beginPath(),a.moveTo(s,r),a.lineTo(s+Math.cos(v)*248,r+Math.sin(v)*248),a.stroke()}u.fillStyle="#5c5c5c",u.fillRect(0,0,n,n),l.fillStyle="#787878",l.fillRect(0,0,n,n),a.strokeStyle=d?"#ffe79a":"#ffffff",a.lineWidth=22,a.beginPath(),a.arc(s,r,240,0,Math.PI*2),a.stroke(),u.strokeStyle="#181818",u.lineWidth=22,u.beginPath(),u.arc(s,r,240,0,Math.PI*2),u.stroke(),l.strokeStyle="#e8e8e8",l.lineWidth=22,l.beginPath(),l.arc(s,r,240,0,Math.PI*2),l.stroke(),a.strokeStyle=d?"#8f1d1d":"#2563eb",a.lineWidth=4,a.beginPath(),a.arc(s,r,212,0,Math.PI*2),a.stroke(),l.strokeStyle="#202020",l.lineWidth=4,l.beginPath(),l.arc(s,r,212,0,Math.PI*2),l.stroke(),a.strokeStyle=d?"#7a540b":"#4b5563",a.lineWidth=3,a.beginPath(),a.arc(s,r,174,0,Math.PI*2),a.stroke();let b=(x,v)=>{x.fillStyle=v,x.beginPath(),x.moveTo(s,r-102),x.lineTo(s+88,r+16),x.lineTo(s+52,r+16),x.lineTo(s,r-52),x.lineTo(s-52,r+16),x.lineTo(s-88,r+16),x.closePath(),x.fill(),x.beginPath(),x.moveTo(s,r-2),x.lineTo(s+58,r+78),x.lineTo(s+24,r+78),x.lineTo(s,r+44),x.lineTo(s-24,r+78),x.lineTo(s-58,r+78),x.closePath(),x.fill()};b(a,d?"rgba(82,54,4,0.45)":"rgba(30,36,44,0.4)"),a.save(),a.translate(-2,-2),b(a,d?"#fff0b2":"#ffffff"),a.restore(),b(l,"#f8f8f8"),b(u,"#141414");let m=(x,v,y,M=!1)=>{a.save(),a.translate(s,r),a.fillStyle=d?"rgba(72,48,6,0.88)":"rgba(38,44,54,0.86)",a.font="700 20px Inter, system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle";let E=(M?-1:1)*.118,A=E*(x.length-1);for(let C=0;C<x.length;C++){let S=y-A/2+C*E;a.save(),a.rotate(S),a.translate(0,M?v:-v),a.fillText(x[C],0,0),a.restore()}a.restore()};m(d?"AUREX 24K GOLD":"AUREX PLATINUM",193,0,!1),m(d?"999.9 \xB7 100 PXC":"999.5 \xB7 50 PXC",193,0,!0);let p={map:lt(o,!0),bumpMap:lt(c,!1),roughnessMap:lt(h,!1)};return xt.set(e,p),p}function Mu(){let i="prism-coin",e=xt.get(i);if(e)return e;let t=512,n=t/2,s=t/2,[r,o]=at(t,t),[a,c]=at(t,t),[l,h]=at(t,t),u=o.createLinearGradient(0,0,t,t);u.addColorStop(0,"#1e293b"),u.addColorStop(.22,"#134e4a"),u.addColorStop(.45,"#3b0764"),u.addColorStop(.68,"#1e3a8a"),u.addColorStop(.88,"#4c1d95"),u.addColorStop(1,"#111827"),o.fillStyle=u,o.fillRect(0,0,t,t);let d=h.createLinearGradient(0,0,t,t);d.addColorStop(0,"#202020"),d.addColorStop(.25,"#a8a8a8"),d.addColorStop(.5,"#f4f4f4"),d.addColorStop(.75,"#686868"),d.addColorStop(1,"#d8d8d8"),h.fillStyle=d,h.fillRect(0,0,t,t);for(let b=0;b<360;b++){let m=b/360*Math.PI*2;o.strokeStyle=`hsla(${b*2%360}, 85%, 72%, 0.14)`,o.lineWidth=1.6,o.beginPath(),o.moveTo(n,s),o.lineTo(n+Math.cos(m)*195,s+Math.sin(m)*195),o.stroke()}c.fillStyle="#707070",c.fillRect(0,0,t,t);let f=(b,m,p,x)=>{b.strokeStyle=p,b.lineWidth=x,b.beginPath();for(let v=0;v<6;v++){let y=v*Math.PI/3-Math.PI/6,M=n+Math.cos(y)*m,E=s+Math.sin(y)*m;v===0?b.moveTo(M,E):b.lineTo(M,E)}b.closePath(),b.stroke()};f(o,118,"#f0d894",10),f(o,88,"rgba(186,230,253,0.75)",4),f(c,118,"#f0f0f0",12),o.fillStyle="#fde68a",o.beginPath(),o.moveTo(n,s-64),o.lineTo(n+48,s),o.lineTo(n,s+64),o.lineTo(n-48,s),o.closePath(),o.fill(),o.fillStyle="#0f172a",o.beginPath(),o.moveTo(n,s-30),o.lineTo(n+22,s),o.lineTo(n,s+30),o.lineTo(n-22,s),o.closePath(),o.fill(),c.fillStyle="#ffffff",c.beginPath(),c.moveTo(n,s-64),c.lineTo(n+48,s),c.lineTo(n,s+64),c.lineTo(n-48,s),c.closePath(),c.fill(),o.strokeStyle="#e5c675",o.lineWidth=66,o.beginPath(),o.arc(n,s,224,0,Math.PI*2),o.stroke(),o.strokeStyle="#785a18",o.lineWidth=3,o.beginPath(),o.arc(n,s,190,0,Math.PI*2),o.stroke(),c.strokeStyle="#d8d8d8",c.lineWidth=66,c.beginPath(),c.arc(n,s,224,0,Math.PI*2),c.stroke();let g={map:lt(r,!0),bumpMap:lt(a,!1),iridescenceThicknessMap:lt(l,!1)};return xt.set(i,g),g}function sc(i,e){let t=`bar-${i}-${e}`,n=xt.get(t);if(n)return n;let s=512,r=1024,[o,a]=at(s,r),[c,l]=at(s,r),[h,u]=at(s,r),d={GDM:{hi:"#fae084",mid:"#d4a12a",lo:"#93680e",ink:"#3b2602",sym:"AU",num:"79",mass:"196.97",denom:"500",pure:"999.9 FINE \xB7 24K"},PTM:{hi:"#f4f7fb",mid:"#bcc4cf",lo:"#7d8694",ink:"#1e242c",sym:"PT",num:"78",mass:"195.08",denom:"500",pure:"999.5 FINE \xB7 PT"},RSM:{hi:"#f3cab8",mid:"#c68f78",lo:"#8c5a46",ink:"#361d14",sym:"AR",num:"29/79",mass:"ALLOY",denom:"250",pure:"750 ROSE ALLOY"},SVM:{hi:"#eef2f6",mid:"#b9c1cc",lo:"#78808c",ink:"#1f252e",sym:"AG",num:"47",mass:"107.87",denom:"100",pure:"999.9 FINE \xB7 AG"},CPM:{hi:"#eba68c",mid:"#be7258",lo:"#7c412d",ink:"#2e140b",sym:"CU",num:"29",mass:"63.55",denom:"50",pure:"999.0 FINE \xB7 CU"}},f=d[i]||d.GDM,g=a.createLinearGradient(0,0,s,r);g.addColorStop(0,f.mid),g.addColorStop(.28,f.hi),g.addColorStop(.55,f.mid),g.addColorStop(.82,f.hi),g.addColorStop(1,f.lo),a.fillStyle=g,a.fillRect(0,0,s,r),u.fillStyle="#424242",u.fillRect(0,0,s,r),l.fillStyle="#787878",l.fillRect(0,0,s,r),a.strokeStyle=f.ink,a.lineWidth=4,a.strokeRect(20,20,s-40,r-40),a.lineWidth=1.6,a.strokeRect(32,32,s-64,r-64);let b=s/2,m=r*.44;if(e==="front"){a.save(),a.beginPath(),a.rect(36,36,s-72,r-72),a.clip();for(let v=0;v<64;v++){let y=v/64*Math.PI*2;a.strokeStyle=v%2===0?"rgba(255,255,255,0.24)":"rgba(30,18,2,0.16)",a.lineWidth=v%4===0?2.2:1,a.beginPath(),a.moveTo(b,m),a.lineTo(b+Math.cos(y)*680,m+Math.sin(y)*680),a.stroke(),l.strokeStyle=v%2===0?"#a8a8a8":"#585858",l.lineWidth=1.2,l.beginPath(),l.moveTo(b,m),l.lineTo(b+Math.cos(y)*680,m+Math.sin(y)*680),l.stroke()}for(let v=80;v<=340;v+=34)a.strokeStyle=v%68===0?"rgba(35,22,2,0.28)":"rgba(255,255,255,0.22)",a.lineWidth=1.8,a.beginPath(),a.arc(b,m,v,0,Math.PI*2),a.stroke();let x=(v,y,M,E,A,C)=>{v.strokeStyle=A,v.lineWidth=C,v.beginPath();for(let S=0;S<M;S++){let _=S*Math.PI*2/M+E,P=b+Math.cos(_)*y,U=m+Math.sin(_)*y;S===0?v.moveTo(P,U):v.lineTo(P,U)}v.closePath(),v.stroke()};x(a,186,6,-Math.PI/2,f.ink,4),x(a,162,6,-Math.PI/2,f.hi,3),x(a,134,6,0,f.ink,2.5),x(a,162,3,-Math.PI/2,f.ink,2.2),x(a,162,3,Math.PI/2,f.ink,2.2),x(l,186,6,-Math.PI/2,"#f0f0f0",5),x(l,134,6,0,"#e4e4e4",4),a.fillStyle="#0d0c0a",a.beginPath(),a.moveTo(b,m-86),a.lineTo(b+76,m+50),a.lineTo(b-76,m+50),a.closePath(),a.fill(),a.strokeStyle=f.hi,a.lineWidth=4,a.stroke(),a.strokeStyle=f.hi,a.lineWidth=2,a.beginPath(),a.moveTo(b,m+28),a.lineTo(b+28,m-22),a.lineTo(b-28,m-22),a.closePath(),a.stroke(),a.restore(),a.fillStyle=f.ink,a.font="800 32px Inter, system-ui, sans-serif",a.textAlign="center",a.fillText("AUREX RESERVE",b,98),a.font="600 18px Inter, system-ui, sans-serif",a.fillText(f.pure,b,130),a.textAlign="left",a.fillStyle="rgba(20,14,4,0.86)",a.fillRect(52,r-300,124,210),a.fillStyle=f.hi,a.font="800 44px Inter, system-ui, sans-serif",a.fillText(f.sym,72,r-238),a.font='600 20px "JetBrains Mono", monospace',a.fillText(`NO. ${f.num}`,72,r-196),a.fillText(f.mass,72,r-166),a.font="600 15px Inter, system-ui, sans-serif",a.fillText("ASSAYED",72,r-126),a.fillText("2026",72,r-106),a.textAlign="right",a.fillStyle=f.ink,a.font="900 112px Inter, system-ui, sans-serif",a.fillText(f.denom,s-52,r-168),a.font="700 24px Inter, system-ui, sans-serif",a.fillText("PIXEL COIN EQ.",s-54,r-124),a.font='600 18px "JetBrains Mono", monospace',a.fillText(`SN\xB7AX-${i}-0042`,s-54,r-94),a.textAlign="left"}else{u.fillStyle="#7c7c7c",u.fillRect(0,0,s,r),a.strokeStyle="rgba(28,18,4,0.22)",a.lineWidth=2;for(let x=-r;x<s+r;x+=24)a.beginPath(),a.moveTo(x,36),a.lineTo(x+r,r-36),a.stroke(),a.beginPath(),a.moveTo(x,r-36),a.lineTo(x+r,36),a.stroke();a.fillStyle="#12100d",a.fillRect(96,r/2-140,s-192,280),a.strokeStyle=f.hi,a.lineWidth=4,a.strokeRect(96,r/2-140,s-192,280),a.fillStyle=f.hi,a.textAlign="center",a.font="800 32px Inter, system-ui, sans-serif",a.fillText("ASSAY CERT",b,r/2-64),a.font='600 20px "JetBrains Mono", monospace',a.fillText(f.pure,b,r/2-16),a.fillText(`${lr[i].barBundleSize??5} \xD7 ${i} = ${f.denom} PXC`,b,r/2+24),a.fillText("FIXED RESERVE",b,r/2+68),a.fillText("VERIFIED \xB7 2026",b,r/2+104),a.textAlign="left"}let p={map:lt(o,!0),bumpMap:lt(c,!1),roughnessMap:lt(h,!1)};return xt.set(t,p),p}function Su(i){let e=`hex-${i}`,t=xt.get(e);if(t)return t;let n=512,s=n/2,r=n/2,[o,a]=at(n,n),[c,l]=at(n,n),[h,u]=at(n,n),d=i==="CPM"?{hi:"#e39a82",mid:"#ba7058",lo:"#7d4330",ink:"#462115"}:i==="SVM"?{hi:"#edf1f6",mid:"#b7c0cc",lo:"#7a838f",ink:"#2d333c"}:{hi:"#efd2b0",mid:"#cbb08c",lo:"#8c7455",ink:"#42331f"},f=a.createLinearGradient(0,0,n,n);f.addColorStop(0,d.hi),f.addColorStop(.5,d.mid),f.addColorStop(1,d.lo),a.fillStyle=f,a.fillRect(0,0,n,n);let g=bn(i.charCodeAt(0)*97);for(let x=0;x<600;x++){let v=g()*n;a.fillStyle=g()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",a.fillRect(0,v,n,1.5)}u.fillStyle="#5c5c5c",u.fillRect(0,0,n,n),l.fillStyle="#6c6c6c",l.fillRect(0,0,n,n);let b=(x,v,y,M,E)=>{x.strokeStyle=M,x.lineWidth=E,x.beginPath(),[[s-v*.54,r-y],[s+v*.54,r-y],[s+v,r],[s+v*.54,r+y],[s-v*.54,r+y],[s-v,r]].forEach(([C,S],_)=>_===0?x.moveTo(C,S):x.lineTo(C,S)),x.closePath(),x.stroke()};b(a,214,178,d.hi,18),b(a,194,160,d.ink,5),b(a,172,140,d.hi,3),b(l,214,178,"#f0f0f0",22),b(u,214,178,"#282828",20);let m=(x,v)=>{x.fillStyle=v,x.fillRect(s-58,r-62,18,124),x.fillRect(s-9,r-78,18,156),x.fillRect(s+40,r-62,18,124),x.strokeStyle=v,x.lineWidth=14,x.beginPath(),x.arc(s,r,44,0,Math.PI*2),x.stroke()};m(a,"rgba(20,12,8,0.42)"),a.save(),a.translate(-3,-3),m(a,d.hi),a.restore(),m(l,"#ffffff"),m(u,"#1e1e1e");let p={map:lt(o,!0),bumpMap:lt(c,!1),roughnessMap:lt(h,!1)};return xt.set(e,p),p}var yo=[[-.3,.98],[.52,.98],[1,.34],[.3,-.98],[-.52,-.98],[-1,-.34]];function vo(i,e,t,n,s,r){let o=yo.map(([c,l])=>[e+c*n,t-l*s]),a=o.length;i.beginPath();for(let c=0;c<a;c++){let l=o[(c+a-1)%a],h=o[c],u=o[(c+1)%a],d=l[0]-h[0],f=l[1]-h[1],g=Math.hypot(d,f)||1,b=u[0]-h[0],m=u[1]-h[1],p=Math.hypot(b,m)||1,x=h[0]+d/g*r,v=h[1]+f/g*r,y=h[0]+b/p*r,M=h[1]+m/p*r;c===0?i.moveTo(x,v):i.lineTo(x,v),i.quadraticCurveTo(h[0],h[1],y,M)}i.closePath()}function rc(i){let e=`jade-coin-detail-${i}`,t=xt.get(e);if(t)return t.map;let n=512,s=n/2,r=n/2,[o,a]=at(n,n);a.fillStyle="rgb(96, 175, 195)",a.fillRect(0,0,n,n);let c=bn(i==="front"?911:912);for(let u=0;u<4200;u++){let d=c()*Math.PI*2,f=88+c()*124;a.fillStyle=c()>.5?"rgba(130,190,200,0.22)":"rgba(72,150,180,0.22)",a.fillRect(s+Math.cos(d)*f,r+Math.sin(d)*f,2,2)}a.strokeStyle="rgb(238, 18, 0)",a.lineWidth=44,a.beginPath(),a.arc(s,r,232,0,Math.PI*2),a.stroke(),a.strokeStyle="rgb(34, 210, 235)",a.lineWidth=8,a.beginPath(),a.arc(s,r,206,0,Math.PI*2),a.stroke(),a.strokeStyle="rgb(218, 28, 0)",a.lineWidth=6,a.beginPath(),a.arc(s,r,192,0,Math.PI*2),a.stroke();let l=164;if(a.strokeStyle="rgb(240, 18, 0)",a.lineWidth=20,a.strokeRect(s-l/2,r-l/2,l,l),a.strokeStyle="rgb(38, 200, 225)",a.lineWidth=5,a.strokeRect(s-l/2-12,r-l/2-12,l+24,l+24),i==="front"){let u=(d,f,g)=>{a.save(),a.translate(d,f),a.strokeStyle="rgb(248, 12, 0)",a.lineWidth=10,a.lineCap="square",a.lineJoin="miter",g===0?(a.beginPath(),a.moveTo(-22,-14),a.lineTo(0,-28),a.lineTo(22,-14),a.moveTo(-18,8),a.lineTo(18,8),a.moveTo(0,-26),a.lineTo(0,24),a.stroke()):g===1?(a.strokeRect(-20,-20,40,40),a.beginPath(),a.moveTo(-8,0),a.lineTo(8,0),a.moveTo(0,-8),a.lineTo(0,8),a.stroke()):g===2?(a.beginPath(),a.moveTo(-22,-18),a.lineTo(22,-18),a.moveTo(-14,0),a.lineTo(14,0),a.moveTo(-24,18),a.lineTo(24,18),a.stroke()):(a.beginPath(),a.arc(0,0,20,0,Math.PI*2),a.moveTo(0,-20),a.lineTo(0,20),a.stroke()),a.restore()};u(s,114,0),u(n-114,r,1),u(s,n-114,2),u(114,r,3)}else{a.strokeStyle="rgb(242, 16, 0)",a.lineWidth=12,a.lineCap="round";for(let u of[0,Math.PI])a.beginPath(),a.arc(s,r,142,u-1.05,u+.95),a.stroke(),a.beginPath(),a.arc(s,r,164,u-.62,u+.58),a.stroke()}let h=lt(o,!1);return xt.set(e,{map:h}),h}function Eu(){let i="hex-jade-detail",e=xt.get(i);if(e)return e.map;let t=512,n=680,s=t/2,r=n/2,o=250,a=332,[c,l]=at(t,n);l.fillStyle="rgb(232, 18, 0)",l.fillRect(0,0,t,n),vo(l,s,r,o*.91,a*.92,24),l.fillStyle="rgb(38, 200, 228)",l.fill(),vo(l,s,r,o*.875,a*.89,21),l.fillStyle="rgb(228, 20, 0)",l.fill(),vo(l,s,r,o*.835,a*.855,18),l.fillStyle="rgb(88, 186, 205)",l.fill(),l.save(),vo(l,s,r,o*.83,a*.85,17),l.clip(),l.strokeStyle="rgba(118, 202, 216, 0.22)",l.lineWidth=1.4;for(let f=-n;f<t+n;f+=9)l.beginPath(),l.moveTo(f,0),l.lineTo(f+n*.45,n),l.stroke(),l.beginPath(),l.moveTo(f,n),l.lineTo(f+n*.45,0),l.stroke();l.restore(),l.save(),l.strokeStyle="rgb(248, 10, 0)",l.lineWidth=8,l.lineCap="square",l.lineJoin="miter";let h=r-a*.72,u=s-o*.22;l.beginPath(),l.moveTo(u,h+16),l.lineTo(u+16,h-14),l.lineTo(u+32,h+16),l.moveTo(u+46,h-14),l.lineTo(u+46,h+14),l.lineTo(u+72,h+14),l.lineTo(u+72,h-14),l.moveTo(u+88,h-14),l.lineTo(u+114,h-14),l.lineTo(u+100,h+16),l.moveTo(u+128,h-14),l.lineTo(u+128,h+16),l.moveTo(u+128,h),l.lineTo(u+150,h),l.moveTo(u+162,h-14),l.lineTo(u+186,h+16),l.moveTo(u+186,h-14),l.lineTo(u+162,h+16),l.stroke(),l.restore(),l.save(),l.translate(s+o*.56,r-a*.08),l.rotate(Math.atan2(a*1.32,-o*.7)-Math.PI*.5),l.strokeStyle="rgb(248, 10, 0)",l.lineWidth=9,l.lineCap="square",l.lineJoin="miter",l.beginPath(),l.moveTo(-24,-76),l.lineTo(24,-76),l.lineTo(0,-34),l.closePath(),l.stroke(),l.beginPath(),l.moveTo(-22,-16),l.lineTo(22,-16),l.lineTo(10,18),l.lineTo(-10,18),l.closePath(),l.stroke(),l.beginPath(),l.moveTo(-20,42),l.lineTo(22,42),l.moveTo(-14,62),l.lineTo(16,62),l.moveTo(-20,82),l.lineTo(22,82),l.moveTo(-20,42),l.lineTo(-20,82),l.stroke(),l.restore();let d=lt(c,!1);return xt.set(i,{map:d}),d}function bo(i,e,t){let n=new rt,s=-i/2,r=-e/2,o=Math.min(t,i/2,e/2);return n.moveTo(s+o,r),n.lineTo(s+i-o,r),n.quadraticCurveTo(s+i,r,s+i,r+o),n.lineTo(s+i,r+e-o),n.quadraticCurveTo(s+i,r+e,s+i-o,r+e),n.lineTo(s+o,r+e),n.quadraticCurveTo(s,r+e,s,r+e-o),n.lineTo(s,r+o),n.quadraticCurveTo(s,r,s+o,r),n}function vs(i,e,t){let n=i.attributes.position,s=new Float32Array(n.count*2);for(let r=0;r<n.count;r++)s[r*2]=n.getX(r)/e+.5,s[r*2+1]=n.getY(r)/t+.5;i.setAttribute("uv",new Et(s,2))}function qg(i,e,t=.045){let n=[[-i*.54,-e],[i*.54,-e],[i,0],[i*.54,e],[-i*.54,e],[-i,0]],s=new rt,r=n.length;for(let o=0;o<r;o++){let a=n[(o+r-1)%r],c=n[o],l=n[(o+1)%r],h=a[0]-c[0],u=a[1]-c[1],d=Math.hypot(h,u)||1,f=l[0]-c[0],g=l[1]-c[1],b=Math.hypot(f,g)||1,m=c[0]+h/d*t,p=c[1]+u/d*t,x=c[0]+f/b*t,v=c[1]+g/b*t;o===0?s.moveTo(m,p):s.lineTo(m,p),s.quadraticCurveTo(c[0],c[1],x,v)}return s.closePath(),s}function Ru(i,e,t={}){let n=new Ye,s=i.orientation==="portrait",r=s?2.12:3.37,o=s?3.37:2.12,a=.16,c=e==="tungsten-brushed"||e==="tungsten-dlc",l=e==="carbon-weave"||e==="carbon-forge",h=e==="jade-stone",u=c?.056:h?.048:.044,d=c?.015:.012,f=c?.014:.012,g=!!t.revealed,b=!!t.frozen,m=e==="apex-monolith"?15265269:e==="tungsten-brushed"?13357788:e==="tungsten-dlc"?8160660:e==="stealth-matte"?9213347:l?6779522:e==="aurum-gold"?15055180:e==="metal-gold"?14468214:e==="metal-silver"?13949666:e==="metal-rose"?14132110:e==="ember-glass"?11029530:e==="jade-aurora"?1483630:4541012,p=bo(r-d*2,o-d*2,a),x=new Je(p,{depth:u,bevelEnabled:!0,bevelThickness:f,bevelSize:d,bevelSegments:h?4:3,curveSegments:16});x.translate(0,0,-u/2);let v;if(h){let V=ln({isEdge:!0,veinScale:1.7,edgeBoost:1.35,roughness:.1,frozen:b});V.userData.isJadeShader=!0,v=V}else v=new Ne({color:m,metalness:e==="apex-monolith"||e.startsWith("metal-")||e==="aurum-gold"||c||e==="stealth-matte"?.95:.82,roughness:e==="apex-monolith"||e==="tungsten-brushed"?.15:.25,clearcoat:.42});let y=new q(x,v);y.castShadow=!0,y.receiveShadow=!0,n.add(y);let M=u/2+f+.002,E=bo(r-.018,o-.018,a-.008),A=new zt(E,18);vs(A,r-.018,o-.018);let C;if(e==="jade-aurora"||h){if(h){let H=ln({veinScale:1.55,edgeBoost:1.18,roughness:.11,frozen:b});H.userData.isJadeShader=!0;let Q=new q(A,H);Q.position.z=M,n.add(Q)}else{C=vu(),C.uniforms.uFrozen.value=b?1:0;let H=new q(A,C);H.position.z=M,n.add(H)}let V=new Ne({color:16777215,transparent:!0,opacity:h?.1:.08,metalness:.08,roughness:.06,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1}),B=new q(A.clone(),V);B.position.z=M+.0012,B.renderOrder=1,n.add(B);let Z=nc(i,e,g),L=new Ht({map:Z.map,transparent:!0,depthWrite:!1}),O=new q(A.clone(),L);O.position.z=M+.0024,O.renderOrder=2,n.add(O)}else{let V=nc(i,e,g),B=e.startsWith("metal-"),Z=e==="aurum-gold",L=e==="apex-monolith",O=e==="stealth-matte",H=new Ne({map:V.map,roughnessMap:V.roughnessMap,bumpMap:V.bumpMap,bumpScale:l?e==="carbon-weave"?.011:.008:c?.007:B?.004:O?.0028:L?.01:.003,metalness:B||c?.94:Z?.92:L?.65:l?.44:O?.36:.35,roughness:B?.28:c?e==="tungsten-dlc"?.3:.24:Z?.32:l?.42:O?.68:L?.35:.65,clearcoat:l?1:L?.95:e==="ember-glass"?.85:B?.25:c?.2:.14,clearcoatRoughness:l?.05:L?.06:O?.32:.14,color:b?10868991:16777215});B?(H.anisotropy=.95,H.anisotropyMap=hr(),H.bumpMap=ur()):Z||e==="aurum-carbon"||c?(H.anisotropy=c?.82:Z?.65:.2,H.bumpMap=xo()):l&&e==="carbon-weave"&&(H.anisotropy=.35);let Q=new q(A,H);Q.position.z=M,n.add(Q)}let _=uo(h||e==="jade-aurora"?8320452:e==="aurum-gold"||e==="metal-gold"?16244628:e==="metal-rose"?15909552:e==="ember-glass"?16754260:15134456,s),P=new q(A.clone(),_);P.position.z=M+.0034,P.renderOrder=3,n.add(P);let U=new zt(E,18);vs(U,r-.018,o-.018),U.rotateY(Math.PI);let F=bu(i,e,g);if(h){let V=ln({veinScale:1.55,edgeBoost:1.15,roughness:.12,frozen:b});V.userData.isJadeShader=!0;let B=new q(U,V);B.position.z=-M,n.add(B);let Z=new Ht({map:F,transparent:!0,depthWrite:!1}),L=new q(U.clone(),Z);L.position.z=-M-.0018,L.renderOrder=2,n.add(L)}else{let V=new Ne({map:F,metalness:e.startsWith("metal-")||e==="aurum-gold"||c?.72:.34,roughness:.44,clearcoat:l?.75:.25,color:b?10868991:16777215}),B=new q(U,V);B.position.z=-M,n.add(B)}if(e==="stealth-matte"||e==="jade-aurora"||h||l||c||e==="aurum-gold"||e==="aurum-carbon"){let V=h||e==="aurum-gold"||e==="aurum-carbon",B=.42,Z=.32,L=new yt(B,Z,.012),O=new Ne({map:yu(V),metalness:.94,roughness:.24,clearcoat:.3}),H=new q(L,O);s?H.position.set(0,.18,M+.008):H.position.set(-1.14,.11,M+.008),n.add(H)}if(b){let V=new Ht({color:8246268,transparent:!0,opacity:.22,wireframe:!1}),B=new q(A.clone(),V);B.position.z=M+.005,n.add(B)}return{group:n,auroraMaterial:C,sheenMaterial:_}}function Yg(i=.42,e=.085){let t=new Ye,n=i*.305,s=new rt;s.absarc(0,0,i,0,Math.PI*2,!1);let r=new Ot;r.moveTo(-n,-n),r.lineTo(n,-n),r.lineTo(n,n),r.lineTo(-n,n),r.closePath(),s.holes.push(r);let o=e*.18,a=Math.max(.01,e-o*2),c=new Je(s,{depth:a,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.8,bevelSegments:2,curveSegments:40});c.translate(0,0,-a/2);let l=new Ne({color:14267740,metalness:.9,roughness:.32}),h=new q(c,l);h.rotation.x=-Math.PI/2,t.add(h);let u=ic("front"),d=ic("back"),f=new zt(s,40);vs(f,i*2,i*2);let g=f.clone();g.rotateY(Math.PI);let b=x=>new Ne({map:x.map,bumpMap:x.bumpMap,bumpScale:.018,roughnessMap:x.roughnessMap,metalness:.88,roughness:.42}),m=new q(f,b(u));m.rotation.x=-Math.PI/2,m.position.y=e/2+.002,t.add(m);let p=new q(g,b(d));return p.rotation.x=-Math.PI/2,p.position.y=-e/2-.002,t.add(p),t}function Tu(i,e=.48,t=.092){let n=new Ye,s=i==="gold",r=_u(i),o=new mt(e,e,t,64,1,!0),a=new Ne({color:s?15911260:15067632,metalness:.96,roughness:.22,bumpMap:tc(),bumpScale:.022});n.add(new q(o,a));let c=new It(e-.016,.018,10,64),l=new Ne({color:s?16769154:16777215,metalness:.98,roughness:.1}),h=new q(c,l);h.rotation.x=Math.PI/2,h.position.y=t/2,n.add(h);let u=h.clone();u.position.y=-t/2,n.add(u);let d=new Gn(e-.006,64),f=new Ne({map:r.map,bumpMap:r.bumpMap,bumpScale:.022,roughnessMap:r.roughnessMap,metalness:.95,roughness:.26,anisotropy:.85,anisotropyMap:hr()}),g=new q(d,f);g.rotation.x=-Math.PI/2,g.position.y=t/2+.001,n.add(g);let b=new q(d.clone(),f);return b.rotation.x=Math.PI/2,b.position.y=-t/2-.001,n.add(b),n}function Jg(i=.52,e=.1){let t=new Ye,n=Mu(),s=new mt(i,i,e,64,1,!0),r=new Ne({color:15190134,metalness:.95,roughness:.22,bumpMap:tc(),bumpScale:.024});t.add(new q(s,r));let o=new It(i-.014,.018,10,64),a=new Ne({color:15915410,metalness:.96,roughness:.16}),c=new q(o,a);c.rotation.x=Math.PI/2,c.position.y=e/2,t.add(c);let l=c.clone();l.position.y=-e/2,t.add(l);let h=new Gn(i-.005,64),u=new Ne({map:n.map,bumpMap:n.bumpMap,bumpScale:.02,metalness:.92,roughness:.14,clearcoat:1,clearcoatRoughness:.03,iridescence:1,iridescenceIOR:1.42,iridescenceThicknessRange:[180,740],iridescenceThicknessMap:n.iridescenceThicknessMap}),d=new q(h,u);d.rotation.x=-Math.PI/2,d.position.y=e/2+.001,t.add(d);let f=new q(h.clone(),u);f.rotation.x=Math.PI/2,f.position.y=-e/2-.001,t.add(f);let g=new ei(i*.068,0),b=new Ne({color:1108090,emissive:351794,emissiveIntensity:.8,metalness:.1,roughness:.05,clearcoat:1,flatShading:!0}),m=i*.875;for(let p=0;p<8;p++){let x=p/8*Math.PI*2,v=Math.cos(x)*m,y=Math.sin(x)*m,M=new q(g,b);M.position.set(v,e/2+.012,y),M.scale.set(1,.55,1),t.add(M);let E=M.clone();E.position.y=-e/2-.012,t.add(E)}return t}function $g(i,e=.72,t=1.44,n=.065){let s=new Ye,r=bo(e-.02,t-.02,.035),o=.014,a=new Je(r,{depth:Math.max(.01,n-o*2),bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:8});a.translate(0,0,-(n-o*2)/2);let c=lr[i],l=new Ne({color:new pe(c.color).offsetHSL(0,.06,.1),metalness:.96,roughness:.16});s.add(new q(a,l));let h=sc(i,"front"),u=sc(i,"back"),d=new Qt(e-.018,t-.018),f=new Ne({map:h.map,bumpMap:h.bumpMap,bumpScale:.016,roughnessMap:h.roughnessMap,metalness:.94,roughness:.24,clearcoat:.45,clearcoatRoughness:.12}),g=new q(d,f);g.position.z=n/2+.002,s.add(g);let b=new Ne({map:u.map,bumpMap:u.bumpMap,bumpScale:.012,roughnessMap:u.roughnessMap,metalness:.9,roughness:.34}),m=new q(d.clone(),b);return m.rotation.y=Math.PI,m.position.z=-n/2-.002,s.add(m),s}function wu(i,e,t=.048){let n=yo.map(([o,a])=>[o*i,a*e]),s=new rt,r=n.length;for(let o=0;o<r;o++){let a=n[(o+r-1)%r],c=n[o],l=n[(o+1)%r],h=a[0]-c[0],u=a[1]-c[1],d=Math.hypot(h,u)||1,f=l[0]-c[0],g=l[1]-c[1],b=Math.hypot(f,g)||1,m=c[0]+h/d*t,p=c[1]+u/d*t,x=c[0]+f/b*t,v=c[1]+g/b*t;o===0?s.moveTo(m,p):s.lineTo(m,p),s.quadraticCurveTo(c[0],c[1],x,v)}return s.closePath(),s}function Zg(i=.45,e=.105){let t=new Ye,n=i*.295,s=new rt;s.absarc(0,0,i,0,Math.PI*2,!1);let r=new Ot;r.moveTo(-n,-n),r.lineTo(n,-n),r.lineTo(n,n),r.lineTo(-n,n),r.closePath(),s.holes.push(r);let o=e*.22,a=Math.max(.012,e-o*2),c=new Je(s,{depth:a,bevelEnabled:!0,bevelThickness:o,bevelSize:o*.88,bevelSegments:4,curveSegments:44});c.translate(0,0,-a/2);let l=ln({isEdge:!0,veinScale:4.1,edgeBoost:1.38,roughness:.1});l.userData.isJadeShader=!0;let h=new q(c,l);h.rotation.x=-Math.PI/2,t.add(h);let u=new zt(s,44);vs(u,i*2,i*2);let d=u.clone();d.rotateY(Math.PI);let f=ln({detailMap:rc("front"),veinScale:4.1,edgeBoost:1.24,roughness:.11});f.userData.isJadeShader=!0;let g=new q(u,f);g.rotation.x=-Math.PI/2,g.position.y=e/2+.002,t.add(g);let b=ln({detailMap:rc("back"),veinScale:4.1,edgeBoost:1.24,roughness:.11});b.userData.isJadeShader=!0;let m=new q(d,b);m.rotation.x=-Math.PI/2,m.position.y=-e/2-.002,t.add(m);let p=ln({isEdge:!0,veinScale:4.5,edgeBoost:1.48,roughness:.07,midColor:1489010,glowColor:6485940});p.userData.isJadeShader=!0;let x=new It(i*.905,.022,10,56),v=bo(n*2.38,n*2.38,.02),y=new Ot,M=n*1.98;y.moveTo(-M/2,-M/2),y.lineTo(M/2,-M/2),y.lineTo(M/2,M/2),y.lineTo(-M/2,M/2),y.closePath(),v.holes.push(y);let E=new Je(v,{depth:.012,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2});for(let A of[1,-1]){let C=new q(x,p);C.rotation.x=Math.PI/2,C.position.y=A*(e/2+.006),t.add(C);let S=new q(E,p);S.rotation.x=-Math.PI/2,S.position.y=A>0?e/2:-e/2-.012,t.add(S)}return t}function Kg(i=.39,e=.52,t=.115){let n=new Ye,s=wu(i,e,.048),r=.026,o=Math.max(.014,t-r*2),a=new Je(s,{depth:o,bevelEnabled:!0,bevelThickness:r,bevelSize:r*.92,bevelSegments:3,curveSegments:10});a.translate(0,0,-o/2);let c=ln({isEdge:!0,veinScale:3.6,edgeBoost:1.42,roughness:.09,deepColor:407590,midColor:1225326,glowColor:6289330});c.userData.isJadeShader=!0;let l=new q(a,c);l.rotation.x=-Math.PI/2,n.add(l);let h=new zt(s,10);vs(h,i*2,e*2);let u=h.clone(),d=u.getIndex();if(d){for(let X=0;X<d.count;X+=3){let ee=d.getX(X+1);d.setX(X+1,d.getX(X+2)),d.setX(X+2,ee)}d.needsUpdate=!0}let f=u.attributes.normal;for(let X=0;X<f.count;X++)f.setXYZ(X,-f.getX(X),-f.getY(X),-f.getZ(X));f.needsUpdate=!0;let g=ln({detailMap:Eu(),veinScale:3.4,edgeBoost:1.25,roughness:.13,deepColor:407076,midColor:1091687,glowColor:5698989});g.userData.isJadeShader=!0;let b=new q(h,g);b.rotation.x=-Math.PI/2,b.position.y=t/2+.002,n.add(b);let m=new q(u,g);m.rotation.x=-Math.PI/2,m.position.y=-t/2-.002,n.add(m);let p=ln({isEdge:!0,veinScale:4,edgeBoost:1.52,roughness:.07,deepColor:675124,midColor:1754234,glowColor:7797182,veinColor:14221296});p.userData.isJadeShader=!0;let x={depth:.011,bevelEnabled:!0,bevelThickness:.005,bevelSize:.004,bevelSegments:2,curveSegments:16},v=wu(i*.96,e*.965,.042),y=yo.map(([X,ee])=>[X*i*.875,ee*e*.89]),M=new Ot;for(let X=0;X<y.length;X++){let ee=y[(X+5)%6],R=y[X],re=y[(X+1)%6],$=Math.hypot(ee[0]-R[0],ee[1]-R[1])||1,ce=Math.hypot(re[0]-R[0],re[1]-R[1])||1,le=.032,Le=R[0]+(ee[0]-R[0])/$*le,ge=R[1]+(ee[1]-R[1])/$*le,I=R[0]+(re[0]-R[0])/ce*le,T=R[1]+(re[1]-R[1])/ce*le;X===0?M.moveTo(Le,ge):M.lineTo(Le,ge),M.quadraticCurveTo(R[0],R[1],I,T)}M.closePath(),v.holes.push(M);let E=new Je(v,x),A=Math.atan2(1.32*e,.7*i)-Math.PI/2,C=(X,ee,R,re,$)=>{let ce=new rt;return ce.moveTo(X,R),ce.lineTo(X+ee,R),ce.lineTo(X+ee,re+$),ce.lineTo(X+ee*.52,re+Math.max($,.032)),ce.lineTo(X,re-$*.65),ce.closePath(),ce},S=new Je(C(-.185,.048,-.22,.145,.022),x),_=new Je(C(-.108,.052,-.22,.255,.028),x),P=new Je(C(-.028,.044,-.22,.075,-.026),x),U=new rt;U.moveTo(-.265,-.225),U.lineTo(.21,-.225),U.lineTo(.21,-.188),U.lineTo(-.245,-.188),U.closePath();let F=new Je(U,x),G=new rt,V=.258,B=.228,Z=-.07,L=-.295,O=Math.PI*.78,H=Math.PI*.22;G.absarc(Z,L,V,O,H,!0),G.absarc(Z,L,B,H,O,!1),G.closePath();let Q=new Je(G,x),fe=.125,Pe=-.082,K=new rt;K.absarc(fe,Pe,.078,0,Math.PI*2,!1);let ie=new Ot;ie.absarc(fe,Pe,.048,0,Math.PI*2,!0),K.holes.push(ie);let _e=new Je(K,x),oe=new rt;oe.moveTo(fe-.018,-.205),oe.lineTo(fe+.018,-.205),oe.lineTo(fe+.018,Pe-.068),oe.lineTo(fe-.018,Pe-.068),oe.closePath();let Ce=new Je(oe,x),De=()=>{let X=new Ye;X.add(new q(E,p));let ee=new Ye;return ee.rotation.z=A,ee.position.set(.01,-.025,0),ee.add(new q(S,p)),ee.add(new q(_,p)),ee.add(new q(P,p)),ee.add(new q(F,p)),ee.add(new q(Q,p)),ee.add(new q(_e,p)),ee.add(new q(Ce,p)),X.add(ee),X},Ie=De();Ie.rotation.x=-Math.PI/2,Ie.position.y=t/2+.002,n.add(Ie);let ke=De();return ke.rotation.x=-Math.PI/2,ke.position.y=-t/2-.013,n.add(ke),n}function jg(i,e=.48,t=.39,n=.095){let s=new Ye,r=qg(e,t,.045),o=.022,a=new Je(r,{depth:Math.max(.01,n-o*2),bevelEnabled:!0,bevelThickness:o,bevelSize:o*.9,bevelSegments:2,curveSegments:8});a.translate(0,0,-(n-o*2)/2);let c=i==="CPM"?13138528:i==="SVM"?13160666:14072469,l=new Ne({color:c,metalness:.92,roughness:.28}),h=new q(a,l);h.rotation.x=-Math.PI/2,s.add(h);let u=Su(i),d=new zt(r,8);vs(d,e*2,t*2);let f=new Ne({map:u.map,bumpMap:u.bumpMap,bumpScale:.022,roughnessMap:u.roughnessMap,metalness:.92,roughness:.3}),g=new q(d,f);g.rotation.x=-Math.PI/2,g.position.y=n/2+.002,s.add(g);let b=new q(d.clone(),f);return b.rotation.x=Math.PI/2,b.position.y=-n/2-.002,s.add(b),s}function Qg(i,e=.42){let t=new Ye,n,s=15897124,r=9058304,o=.06,a=.1,c=.25;if(i==="AMB")n=new ei(e,1),n.scale(1.05,.72,.92),s=16751135,r=10239488,o=.07,c=.18;else if(i==="JDE"){let u=new mt(e*.62,e*.98,e*.52,8),d=new Mi(e*.98,e*.42,8);d.rotateX(Math.PI),d.translate(0,-e*.47,0);let f=ln({veinScale:5.2,edgeBoost:1.4,roughness:.09});return f.userData.isJadeShader=!0,t.add(new q(u,f)),t.add(new q(d,f)),t}else if(i==="SPH")n=new mt(e*.68,e*.96,e*.68,8),n.scale(.88,1,1.18),s=2450411,r=730478,o=.04,a=.14,c=.35;else{let u=new mt(e*.58,e*.98,e*.34,10);u.translate(0,e*.17,0);let d=new Mi(e*.98,e*.66,10);d.rotateX(Math.PI),d.translate(0,-e*.33,0);let f=new Ne({color:15736388,emissive:7341594,emissiveIntensity:.72,metalness:.12,roughness:.04,clearcoat:1,clearcoatRoughness:.015,reflectivity:1,ior:1.77,iridescence:.32,flatShading:!0});return t.add(new q(u,f)),t.add(new q(d,f)),t}let l=new Ne({color:s,emissive:r,emissiveIntensity:.68,metalness:a,roughness:o,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,ior:1.72,iridescence:c,flatShading:!0}),h=new q(n,l);if(t.add(h),i==="SPH"){let u=new Mi(e*.98,e*.42,8);u.rotateX(Math.PI),u.scale(.88,1,1.18),u.translate(0,-e*.54,0),t.add(new q(u,l))}return t}function zi(i,e=!1,t=1){let n;if(e&&lr[i].barBundleSize)n=$g(i);else switch(i){case"PXC":n=Yg();break;case"JDC":n=Zg();break;case"JDX":n=Kg();break;case"CPM":case"SVM":case"RSM":n=jg(i);break;case"PTM":n=Tu("platinum");break;case"GDM":n=Tu("gold");break;case"OPL":n=Jg();break;default:n=Qg(i);break}return n.scale.setScalar(t),n}function ac(i){let e=new Set,t=new Set;i.traverse(n=>{if(n instanceof q){n.geometry&&!e.has(n.geometry)&&(e.add(n.geometry),n.geometry.dispose());let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)r&&!t.has(r)&&(t.add(r),r.dispose())}})}var ev=[{id:"chip-jade-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:0,category:"hex-chips",name:"Jade Hex Chip",shortName:"Jade Hex",subtitle:"Imperial Nephrite \xB7 Gold Hex Frame",gemFormula:"NaAlSi\u2082O\u2086",pxValue:150,usdPrice:1.5,badge:"150 PX",serial:"HX-JD15",accentHex:"#47e39c",ambientHex:"#25a86d",rimHex:"#dfc172",inkHex:"rgba(255, 240, 196, 0.92)",swatchCss:"radial-gradient(circle at 32% 30%, #8bf2bc 0%, #248056 54%, #0d3624 100%)",specLine:"150 PX Value \xB7 Chamfered Hex Ingot \xB7 Translucent Imperial Jade & 24K Gold Frame",description:"Elongated chamfered hexagonal credit ingot carved from translucent imperial nephrite jade with milky celadon mineral veining and a 24K gold bevel collar.",highlights:[{label:"Unit Value",value:"150 PX ($1.50)"},{label:"Gemstone Core",value:"Imperial Nephrite Jade (NaAlSi\u2082O\u2086)"},{label:"Form Factor",value:"Chamfered Hexagonal Ingot \xB7 Gold Rim"},{label:"Vault Stacking",value:"Interlocking Gem Hex Columns"}]},{id:"chip-emerald-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:1,category:"hex-chips",name:"Emerald Hex Chip",shortName:"Emerald Hex",subtitle:"Refractive Beryl \xB7 IOR 1.58 Crystal",gemFormula:"Be\u2083Al\u2082Si\u2086O\u2081\u2088",pxValue:300,usdPrice:3,badge:"300 PX",serial:"HX-EM30",accentHex:"#18e67e",ambientHex:"#0cc969",rimHex:"#68e8a8",inkHex:"rgba(232, 255, 244, 0.94)",swatchCss:"linear-gradient(135deg, #052e1a 0%, #0db860 36%, #033d20 64%, #39ff9c 100%)",specLine:"300 PX Value \xB7 Chamfered Hex Ingot \xB7 Optical Snell-Refractive Beryl Emerald",description:"Precision-cut hexagonal emerald ingot displaying multi-depth internal step-cut refraction planes, Beer-Lambert optical absorption, and vitreous mirror clearcoat.",highlights:[{label:"Unit Value",value:"300 PX ($3.00)"},{label:"Gemstone Core",value:"Refractive Beryl Emerald (Be\u2083Al\u2082Si\u2086O\u2081\u2088)"},{label:"Optics",value:"IOR 1.58 Snell Dispersion & Pavilion Depth"},{label:"Vault Stacking",value:"Interlocking Gem Hex Columns"}]},{id:"chip-ruby-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:2,category:"hex-chips",name:"Ruby Hex Chip",shortName:"Ruby Hex",subtitle:"Pigeon-Blood Corundum \xB7 IOR 1.77",gemFormula:"Al\u2082O\u2083:Cr",pxValue:750,usdPrice:7.5,badge:"750 PX",serial:"HX-RB75",accentHex:"#ff3b5c",ambientHex:"#c9183a",rimHex:"#e3a698",inkHex:"rgba(255, 232, 236, 0.94)",swatchCss:"linear-gradient(135deg, #3b0410 0%, #d9163d 42%, #4a0513 70%, #ff5c78 100%)",specLine:"750 PX Value \xB7 Chamfered Hex Ingot \xB7 Refractive Pigeon-Blood Corundum Ruby",description:"High-value crimson corundum hexagonal ingot engineered with high-IOR Snell refraction, deep ruby Beer-Lambert absorption, and incandescent scarlet internal fire.",highlights:[{label:"Unit Value",value:"750 PX ($7.50)"},{label:"Gemstone Core",value:"Pigeon-Blood Ruby (Al\u2082O\u2083:Cr \xB7 9.0 Mohs)"},{label:"Optics",value:"IOR 1.77 Crimson Internal Pavilion Flash"},{label:"Vault Stacking",value:"High-Tier Trade Ingot Column"}]},{id:"chip-sapphire-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:3,category:"hex-chips",name:"Sapphire Hex Chip",shortName:"Sapphire Hex",subtitle:"Kashmir Corundum \xB7 IOR 1.77",gemFormula:"Al\u2082O\u2083:Fe,Ti",pxValue:1500,usdPrice:15,badge:"1,500 PX",serial:"HX-SP15",accentHex:"#3b8eff",ambientHex:"#1859d9",rimHex:"#b4ccf0",inkHex:"rgba(232, 244, 255, 0.94)",swatchCss:"linear-gradient(135deg, #061542 0%, #1d64e8 42%, #081c57 70%, #6cb2ff 100%)",specLine:"1,500 PX Value \xB7 Chamfered Hex Ingot \xB7 Refractive Royal Kashmir Sapphire",description:"Velvety midnight-to-cornflower blue corundum hexagonal ingot framed in polished palladium-titanium with deep internal sapphire crystal refraction.",highlights:[{label:"Unit Value",value:"1,500 PX ($15.00)"},{label:"Gemstone Core",value:"Kashmir Sapphire (Al\u2082O\u2083:Fe,Ti \xB7 9.0 Mohs)"},{label:"Optics",value:"IOR 1.77 Royal Blue Internal Caustics"},{label:"Vault Stacking",value:"Private Reserve Hex Column"}]},{id:"chip-opal-hex",kind:"currency",meshType:"hex-chip",gemChipVariant:4,category:"hex-chips",name:"Black Opal Hex Chip",shortName:"Opal Hex",subtitle:"Lightning Ridge Silica \xB7 Silk Fire",gemFormula:"SiO\u2082\xB7nH\u2082O",pxValue:3e3,usdPrice:30,badge:"3,000 PX",serial:"HX-OP30",accentHex:"#28f5d6",ambientHex:"#15b8b0",rimHex:"#5eead4",inkHex:"rgba(236, 255, 252, 0.94)",swatchCss:"radial-gradient(circle at 30% 35%, #20ffc8 0%, #0a141c 42%, #8338ec 74%, #06080c 100%)",specLine:"3,000 PX Value \xB7 Chamfered Hex Ingot \xB7 Smooth Silky Opalescent Spectral Fire",description:"Rare sovereign hexagonal ingot cut from Lightning Ridge black opal gliding with smooth continuous iridescent emerald, aqua, and violet spectral clouds.",highlights:[{label:"Unit Value",value:"3,000 PX ($30.00)"},{label:"Gemstone Core",value:"Lightning Ridge Black Opal (SiO\u2082\xB7nH\u2082O)"},{label:"Optics",value:"Smooth Parallax Spectral Diffraction Clouds"},{label:"Vault Stacking",value:"Sovereign Gemstone Hex Column"}]},{id:"coin-square-hole",kind:"currency",meshType:"square-hole",category:"coins",name:"Dynasty Cash Coin",shortName:"Square-Hole",subtitle:"Circular Coin \xB7 Hollow Square Core",pxValue:100,usdPrice:1,badge:"100 PX",serial:"DY-0100",accentHex:"#e3c068",ambientHex:"#c89e40",rimHex:"#dfc071",swatchCss:"radial-gradient(circle, #06080b 24%, #8d6e26 26%, #e7cc7e 65%, #7d5d1a 100%)",specLine:"100 PX Value \xB7 Physical Square Center Cutout \xB7 Stippled Antique Brass Field",description:"Heritage dynasty trade coin pierced with a physical square center aperture, raised inner & outer bevels, stippled antique field, and four-quadrant relief seals.",vaultHeight:.16,highlights:[{label:"Unit Value",value:"100 PX ($1.00)"},{label:"Geometry",value:"Round Coin + True Square Center Hole"},{label:"Surface",value:"Stippled Recessed Field + Raised Rim"},{label:"Banking Role",value:"Standard Guild & Market Circulation"}]},{id:"coin-jade-disc",kind:"currency",meshType:"jade-coin",category:"coins",name:"Imperial Jade Coin",shortName:"Jade Coin",subtitle:"Carved Nephrite Disc \xB7 Gold Rim Inlay",pxValue:250,usdPrice:2.5,badge:"250 PX",serial:"JD-0250",accentHex:"#35d48a",ambientHex:"#1fa368",rimHex:"#d9b86c",swatchCss:"radial-gradient(circle at 38% 34%, #82f0b4 0%, #1d8a56 54%, #0c472c 100%)",specLine:"250 PX Value \xB7 Translucent Imperial Jade \xB7 Subsurface Glow & Gold Collar",description:"Carved imperial nephrite medallion featuring waxy translucent subsurface glow, pale mineral veining, a recessed jade seal ring, and a fine gold outer bezel.",vaultHeight:.18,highlights:[{label:"Unit Value",value:"250 PX ($2.50)"},{label:"Material",value:"Translucent Imperial Nephrite Jade"},{label:"Rim Craft",value:"24K Micro-Chamfered Gold Collar"},{label:"Banking Role",value:"Preferred Tribute & Guild Staking Coin"}]},{id:"coin-bullion",kind:"currency",meshType:"round-bullion",category:"coins",name:"Pixel Coin \xB7 Bullion",shortName:"Fine Bullion",subtitle:"Concentric Brushed \xB7 999.9 Mint",pxValue:500,usdPrice:5,badge:"500 PX",serial:"PX-0500",accentHex:"#e8c46a",ambientHex:"#c99c3c",rimHex:"#dbb65d",swatchCss:"conic-gradient(from 0deg, #8b6822, #f5dc93, #967329, #f7e4a5, #7b5b1d, #e8c56d, #8b6822)",specLine:"500 PX Value \xB7 Concentric Lathe-Brushed Bullion \xB7 Stepped Pixel Chevron",description:"Primary PixelCoin bullion strike featuring concentric radial spun luster, precision stepped collar, laser-engraved 999.9 purity legend, and 3D pixel-chevron crest.",vaultHeight:.2,highlights:[{label:"Unit Value",value:"500 PX ($5.00)"},{label:"Mint Finish",value:"Concentric Radial Brushed 999.9 Alloy"},{label:"Center Relief",value:"3D Stepped Diamond-Cut Pixel Chevron"},{label:"Banking Role",value:"Core Reserve Parity Currency"}]},{id:"coin-iridescent",kind:"currency",meshType:"round-iridescent",category:"coins",name:"Pixel Coin \xB7 Prismatic",shortName:"Iridescent",subtitle:"Holographic Well \xB7 8 Emerald Studs",pxValue:1e3,usdPrice:10,badge:"1,000 PX",serial:"PR-1000",accentHex:"#5ce8c6",ambientHex:"#33cfa8",rimHex:"#ddd1bf",swatchCss:"conic-gradient(from 40deg, #e5d8c5, #6cf5d4, #a78bfa, #f472b6, #fde08d, #e5d8c5)",specLine:"1,000 PX Value \xB7 120-Flute Reeded Rim \xB7 Holographic Mirror + 8 Emerald Studs",description:"High-denomination collector mint coin struck with a holographic diffraction mirror disk, 3D raised iridescent PX hex monogram, and eight inlaid emerald bezel gems.",vaultHeight:.21,highlights:[{label:"Unit Value",value:"1,000 PX ($10.00)"},{label:"Edge Profile",value:"120-Flute Milled Security Reeding"},{label:"Inlays",value:"8 Faceted Emerald Bezel Gem Studs"},{label:"Banking Role",value:"High-Value Vault Settlement Coin"}]},{id:"bar-gold-mint",kind:"currency",meshType:"gold-bar-guilloche",category:"bars",name:"Gold Minted Bar \xB7 500g",shortName:"Gold Bar 5K",subtitle:"24K Guilloch\xE9 Ingot \xB7 999.9 Pure",pxValue:5e3,usdPrice:50,badge:"5,000 PX",serial:"AU-5000",accentHex:"#f5c851",ambientHex:"#d49e26",rimHex:"#f0c453",swatchCss:"linear-gradient(155deg, #fff1b8 0%, #e0ae3c 38%, #8f6314 72%, #f4cf6a 100%)",specLine:"5,000 PX Value \xB7 24K Stamped Bullion Bar \xB7 Guilloch\xE9 Rayburst & Atomic Assay",description:"Precision-minted 24-karat gold bullion bar engraved with sacred-geometry rayburst guilloch\xE9, concentric atomic orbital rings, recessed prism core, and certified assay back.",vaultHeight:.24,highlights:[{label:"Unit Value",value:"5,000 PX ($50.00)"},{label:"Purity & Spec",value:"24K \xB7 999.9 PURE \xB7 Au 79 (196.9)"},{label:"Engraving",value:"Micro-Guilloch\xE9 Rayburst + Orbital Assay"},{label:"Vault Display",value:"Stacked Upright or Tiered Gold Ingots"}]},{id:"bar-sovereign-kg",kind:"currency",meshType:"gold-bar-sovereign",category:"bars",name:"Sovereign Bullion \xB7 1kg",shortName:"1kg Bar 25K",subtitle:"Stepped Vault Reserve Ingot \xB7 999.9",pxValue:25e3,usdPrice:250,badge:"25,000 PX",serial:"SV-0001",accentHex:"#ffcf5c",ambientHex:"#c98e1a",rimHex:"#f2c14e",swatchCss:"linear-gradient(140deg, #b8841c 0%, #ffe699 45%, #7a520d 78%, #e8b948 100%)",specLine:"25,000 PX Value \xB7 Heavy Chamfered 1kg Reserve Bar \xB7 Deep Stamped Hallmark",description:"Institutional treasury bullion bar cast and precision-beveled with brushed directional gold grain, deep-struck vault serial hallmark, and zero-fee escrow privilege.",vaultHeight:.34,highlights:[{label:"Unit Value",value:"25,000 PX ($250.00)"},{label:"Mass & Form",value:"1,000g Heavy Chamfered Reserve Ingot"},{label:"Hallmark",value:"Deep-Struck FRONTIER 999.9 Assay Seal"},{label:"Vault Prestige",value:"Centerpiece Treasury Bar Stack"}]}],Cu=[{id:"amber-ignition",kind:"card",category:"amber",familyLabel:"Animated Fire",name:"Amber",edition:"IGNITION",badge:"LIVE FIRE",shaderFamily:"amber",shaderVariant:0,monthlyUsd:24.99,monthlyPxDrip:3200,topUpBonusPct:25,cashbackPct:8,last4:"4091",codeLine:"880 412 904 091",accentHex:"#ff6a1a",ambientHex:"#ff520d",rimHex:"#ff7b24",chipTone:"warm",walletGradient:"linear-gradient(135deg, #140803 0%, #611a05 46%, #e8550c 82%, #ff8b2b 100%)",swatchCss:"radial-gradient(circle at 18% 18%, #ff6a14 0%, #2a0c04 45%, #090605 68%, #ff5a0a 100%)",specLine:"Obsidian Core \xB7 Live Volumetric GLSL Fire \xB7 Rising Incandescent Embers",description:"Charred obsidian core ignited with real-time animated glowing fire, molten plasma tongues, and drifting ember sparks along the beveled edge.",perks:[{title:"Monthly Pixel Coin Drip",value:"+3,200 PX / mo",detail:"Auto-deposited into your bank account every renewal cycle."},{title:"Ignition Top-Up Multiplier",value:"+25% Bonus PX",detail:"Applies on top of every coin, bar, and balance deposit."},{title:"Arena Heat Cashback",value:"8% Instant Rebate",detail:"Automatic PX return on tournament entries & store drops."},{title:"Animated Molten Aura",value:"Live Lobby VFX",detail:"Equips glowing amber ember trail & animated nameplate."},{title:"Zero Forge Tax",value:"0% Listing Fee",detail:"Waives all marketplace crafting & resale commissions."}]},{id:"metal-titanium",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 22 Ti",name:"Titanium",edition:"GRADE-5",badge:"22 Ti",atomicNumber:"22",atomicSymbol:"Ti",atomicMass:"47.867 u",shaderFamily:"metal",shaderVariant:0,monthlyUsd:11.99,monthlyPxDrip:1400,topUpBonusPct:10,cashbackPct:3,last4:"2205",codeLine:"022 478 670 205",accentHex:"#8aa2be",ambientHex:"#5a728e",rimHex:"#9cb0c4",chipTone:"palladium",walletGradient:"linear-gradient(135deg, #161c24 0%, #2a3443 52%, #4c5c73 100%)",swatchCss:"linear-gradient(135deg, #1e2530 0%, #3a4658 50%, #1a2029 100%)",specLine:"Element 22 \xB7 Titanium (47.867 u) \xB7 Bead-Blasted Matte Slate Anodized",description:"Aerospace Grade-5 matte bead-blasted dark-slate titanium with crisp laser-etched telemetry markings and subtle anodized sheen.",perks:[{title:"Monthly Pixel Coin Drip",value:"+1,400 PX / mo",detail:"Reliable monthly supply credited on billing day."},{title:"Alloy Top-Up Boost",value:"+10% Bonus PX",detail:"Added automatically to every balance deposit."},{title:"Zero-Fee Bank Transfers",value:"5,000 PX / mo",detail:"Send Pixel Coins to contacts with zero transfer fee."},{title:"Garage Repair Shield",value:"-25% Tuning Cost",detail:"Permanent discount on vehicle & gear maintenance."},{title:"Anodized Slate Callsign",value:"Matte Ti Emblem",detail:"Unlocks Grade-5 Titanium profile crest & HUD border."}]},{id:"metal-cobalt",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 27 Co",name:"Cobalt",edition:"RADIAL SPUN",badge:"27 Co",atomicNumber:"27",atomicSymbol:"Co",atomicMass:"58.933 u",shaderFamily:"metal",shaderVariant:1,monthlyUsd:15.99,monthlyPxDrip:1950,topUpBonusPct:14,cashbackPct:4,last4:"3040",codeLine:"027 589 330 040",accentHex:"#2f8cff",ambientHex:"#1864f0",rimHex:"#63abff",chipTone:"palladium",walletGradient:"linear-gradient(135deg, #06184a 0%, #0d3db8 50%, #00a8e8 100%)",swatchCss:"conic-gradient(from 30deg, #0a2468, #2d8cff, #071949, #54b8ff, #0a2468)",specLine:"Element 27 \xB7 Cobalt (58.933 u) \xB7 Conical Radial Anisotropic Sunburst",description:"Ferromagnetic deep-cobalt alloy lathe-finished with a razor-sharp conical radial sunburst reflection that sweeps dynamically with light.",perks:[{title:"Monthly Pixel Coin Drip",value:"+1,950 PX / mo",detail:"Credited monthly directly into your Cobalt account."},{title:"Cobalt Top-Up Boost",value:"+14% Bonus PX",detail:"Instant extra Pixel Coins on all deposits."},{title:"Overdrive Session Multiplier",value:"+20% Match XP",detail:"Boosts telemetry progression & match rewards."},{title:"Squad Bonus Echo",value:"5% Team Share",detail:"Mirrors 5% of your deposit bonus to 3 squadmates."},{title:"Sapphire Telemetry Theme",value:"Cobalt UI Accent",detail:"Unlocks deep electric-cobalt cockpit & lobby theme."}]},{id:"metal-tungsten",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 74 W",name:"Tungsten",edition:"FACETED CARBIDE",badge:"74 W",atomicNumber:"74",atomicSymbol:"W",atomicMass:"183.84 u",shaderFamily:"metal",shaderVariant:2,monthlyUsd:19.99,monthlyPxDrip:2500,topUpBonusPct:18,cashbackPct:6,last4:"5510",codeLine:"000 730 705 510",accentHex:"#a8b2bf",ambientHex:"#505864",rimHex:"#8b95a3",chipTone:"gunmetal",walletGradient:"linear-gradient(135deg, #07090c 0%, #171c22 50%, #2d343e 100%)",swatchCss:"conic-gradient(from 25deg at 52% 48%, #07080a 0deg, #272c34 55deg, #090b0e 115deg, #323944 180deg, #0b0d11 245deg, #232830 305deg, #07080a 360deg)",specLine:"Element 74 \xB7 Tungsten (183.84 u) \xB7 Animated Noise-Driven Black Geometric Relief Lattice",description:"Ultra-dense sintered black tungsten carbide embossed with an animated noise-driven matrix of chamfered geometric diamonds that grow, shrink, and catch sharp gunmetal highlights in real time.",perks:[{title:"Monthly Pixel Coin Drip",value:"+2,500 PX / mo",detail:"Heavyweight monthly Pixel Coin reserve allocation."},{title:"Carbide Top-Up Boost",value:"+18% Bonus PX",detail:"Generous bonus PX applied to every balance reload."},{title:"Escrow Vault Capacity",value:"3x Auction Limit",detail:"Triples daily high-value marketplace bidding caps."},{title:"Buy-In Armor Refund",value:"1x Weekly Shield",detail:"Full PX refund on one failed tournament buy-in."},{title:"Stealth Gloss Livery",value:"Matte/Gloss Pack",detail:"Unlocks black matte-and-ribbon shader in customization."}]},{id:"metal-bismuth",kind:"card",category:"metals",familyLabel:"Periodic Metal \xB7 83 Bi",name:"Bismuth",edition:"OXIDE HOPPER",badge:"83 Bi",atomicNumber:"83",atomicSymbol:"Bi",atomicMass:"208.98 u",shaderFamily:"metal",shaderVariant:3,monthlyUsd:27.99,monthlyPxDrip:3600,topUpBonusPct:28,cashbackPct:8,last4:"8320",codeLine:"083 208 980 320",accentHex:"#b48bff",ambientHex:"#7d5cff",rimHex:"#c8a6ff",chipTone:"iridescent",walletGradient:"linear-gradient(135deg, #1b1635 0%, #3e2b7a 36%, #188c99 72%, #c99244 100%)",swatchCss:"linear-gradient(135deg, #27d3c3 0%, #7d5cff 38%, #e855a8 70%, #f5c962 100%)",specLine:"Element 83 \xB7 Bismuth (208.98 u) \xB7 Stepped Hopper Facets + Thin-Film Iridescence",description:"Crystallized bismuth surface displaying stepped geometric hopper micro-normals and view-dependent thin-film oxide rainbow interference.",perks:[{title:"Monthly Pixel Coin Drip",value:"+3,600 PX / mo",detail:"Minted directly as Prismatic Pixel Coins every month."},{title:"Prismatic Top-Up Boost",value:"+28% Bonus PX",detail:"High-yield multiplier across all deposits."},{title:"Crate Luck Weighting",value:"+15% Rare Odds",detail:"Elevates drop probability on seasonal blueprint crates."},{title:"Zero Conversion Spread",value:"1:1 Token Swap",detail:"Convert Pixel Coins & seasonal tokens with zero fee."},{title:"Thin-Film Oxide Shader",value:"Studio Material",detail:"Unlocks live Bismuth iridescence shader across profiles."}]},{id:"metal-carbon",kind:"card",category:"metals",familyLabel:"Normal \xB7 One-Time Fee \xB7 6 C",name:"Carbon",edition:"3K STANDARD",badge:"6 C \xB7 ONCE",atomicNumber:"6",atomicSymbol:"C",atomicMass:"12.011 u",shaderFamily:"metal",shaderVariant:4,isOneTime:!0,oneTimeUsd:14.99,monthlyUsd:0,monthlyPxDrip:0,topUpBonusPct:8,cashbackPct:2,last4:"0612",codeLine:"006 120 110 612",accentHex:"#cbd5e1",ambientHex:"#64748b",rimHex:"#9aa8ba",chipTone:"gunmetal",walletGradient:"linear-gradient(135deg, #07090c 0%, #171c24 52%, #2b3340 100%)",swatchCss:"repeating-linear-gradient(45deg, #101318 0px, #101318 4px, #232833 4px, #232833 8px)",specLine:"Element 6 \xB7 Carbon (12.011 u) \xB7 Normal Tier \xB7 One-Time Issuance Fee (No Monthly Subscription)",description:"Everyday autoclave 3K twill carbon fiber card issued for a single one-time fee with zero monthly subscription, permanent top-up bonus, and full balance portability.",perks:[{title:"One-Time Issuance Fee",value:"$14.99 Once",detail:"Pay once and keep permanently with zero monthly billing."},{title:"Standard Top-Up Boost",value:"+8% Bonus PX",detail:"Permanent bonus Pixel Coins on every balance deposit."},{title:"Everyday Store Cashback",value:"2% Instant Rebate",detail:"Automatic 2% PX return on standard Frontier store items."},{title:"Zero-Fee Contact Transfers",value:"2,500 PX / mo",detail:"Send Pixel Coins to friends with zero transfer commission."},{title:"3K Carbon Callsign",value:"Weave Finish",detail:"Unlocks clean 3K twill carbon badge & dark cockpit accent."}]},{id:"gem-emerald",kind:"card",category:"gemstones",familyLabel:"Gemstone \xB7 Colombian Beryl",name:"Emerald",edition:"MUZO CRYSTAL",badge:"EMERALD",gemFormula:"Be\u2083Al\u2082Si\u2086O\u2081\u2088",gemHardness:"8.0 Mohs",shaderFamily:"gemstone",shaderVariant:0,monthlyUsd:29.99,monthlyPxDrip:4e3,topUpBonusPct:26,cashbackPct:9,last4:"8656",codeLine:"308 865 600 8656",accentHex:"#18e67e",ambientHex:"#0cc969",rimHex:"#2af08d",chipTone:"emerald",walletGradient:"linear-gradient(135deg, #041d11 0%, #0b5231 50%, #16c76d 100%)",swatchCss:"linear-gradient(135deg, #052e1a 0%, #0db860 36%, #033d20 62%, #39ff9c 100%)",specLine:"Be\u2083Al\u2082Si\u2086O\u2081\u2088 \xB7 Physical 3D Cut Emerald \xB7 IOR 1.58 Transmission, Internal Facets & Natural Jardin",description:"Physically simulated cut beryl crystal featuring real WebGL optical transmission (IOR 1.58), volumetric Beer-Lambert emerald depth, 3D internal pavilion facets, and natural jardin mineral silk.",perks:[{title:"Monthly Pixel Coin Drip",value:"+4,000 PX / mo",detail:"Fresh Pixel Coin allocation minted each renewal cycle."},{title:"Activity Bonus Scaling",value:"+26% to +40% PX",detail:"Top-up bonus scales higher as your vault activity grows."},{title:"Zero-Fee Vault Storage",value:"Free Gem Assay",detail:"Complimentary 3D vault custody & priority gemstone hex minting."},{title:"Premier Ranked Pass",value:"Free Cup Entry",detail:"Complimentary entry to all weekly Frontier Ranked Cups."},{title:"Muzo Emerald Finish",value:"Optical Crystal",detail:"Real-time refractive Colombian emerald card & profile shader."}]},{id:"gem-jade",kind:"card",category:"gemstones",familyLabel:"Gemstone \xB7 Imperial Nephrite",name:"Jade",edition:"DYNASTY",badge:"JADE",gemFormula:"NaAlSi\u2082O\u2086",gemHardness:"7.0 Mohs",shaderFamily:"gemstone",shaderVariant:1,monthlyUsd:26.99,monthlyPxDrip:3500,topUpBonusPct:24,cashbackPct:8,last4:"7188",codeLine:"718 800 250 7188",accentHex:"#47e39c",ambientHex:"#25a86d",rimHex:"#dfc172",chipTone:"warm",walletGradient:"linear-gradient(135deg, #0b261b 0%, #1d6b4b 48%, #58c991 100%)",swatchCss:"radial-gradient(circle at 30% 30%, #8bf2bc 0%, #248056 50%, #0d3624 100%)",specLine:"NaAlSi\u2082O\u2086 \xB7 Translucent Subsurface Scattering \xB7 Milky Celadon Mineral Veins & Gold Bevel",description:"Carved imperial jade slab exhibiting creamy subsurface translucency, organic pale-celadon mineral veining, vitreous waxy polish, and warm 24K gold bevel rim.",perks:[{title:"Monthly Pixel Coin Drip",value:"+3,500 PX / mo",detail:"Credited monthly alongside a complimentary Jade Coin."},{title:"Dynasty Mint Bonus",value:"+24% Bonus PX",detail:"Plus automatic +1 free Jade Coin on 5,000+ PX deposits."},{title:"Harmony Transfer Waiver",value:"0% Global Wire",detail:"Unlimited zero-fee bank wires to any player or guild."},{title:"Treasury Vault Insurance",value:"100% Escrow Guard",detail:"Protects trades & marketplace settlements automatically."},{title:"Imperial Jade Crest",value:"Gold-Inlaid Seal",detail:"Unlocks translucent jade & gold dynasty emblem in lobbies."}]},{id:"gem-black-opal",kind:"card",category:"gemstones",familyLabel:"Gemstone \xB7 Sovereign",name:"Black Opal",edition:"SILK FIRE",badge:"OPAL",gemFormula:"SiO\u2082\xB7nH\u2082O",gemHardness:"6.5 Mohs",shaderFamily:"gemstone",shaderVariant:2,monthlyUsd:39.99,monthlyPxDrip:5600,topUpBonusPct:42,cashbackPct:12,last4:"9901",codeLine:"990 142 880 901",accentHex:"#28f5d6",ambientHex:"#15b8b0",rimHex:"#4ef8df",chipTone:"emerald",walletGradient:"linear-gradient(135deg, #05080d 0%, #09353a 42%, #18b89b 75%, #8942ff 100%)",swatchCss:"radial-gradient(circle at 30% 35%, #20ffc8 0%, #0a141c 40%, #8338ec 72%, #06080c 100%)",specLine:"SiO\u2082\xB7nH\u2082O \xB7 Smooth Continuous Spectral Play-of-Color \xB7 Deep Translucent Black Silica",description:"Sovereign Lightning Ridge black opal gliding with silky, continuous multi-layer iridescent spectral clouds floating beneath deep glassy silica \u2014 zero harsh faceting.",perks:[{title:"Monthly Pixel Coin Drip",value:"+5,600 PX / mo",detail:"Largest monthly Pixel Coin allocation in the Bank."},{title:"Sovereign Top-Up Boost",value:"+42% Maximum PX",detail:"Highest permanent bonus multiplier on all deposits."},{title:"Sovereign Cashback",value:"12% Instant PX",detail:"12% instant return on store, auction & guild spend."},{title:"Guild Bounty Treasury",value:"0% Mint Fee",detail:"Issue custom Pixel Coin bounties & gold bar rewards free."},{title:"Play-of-Color Crown",value:"Legendary Aura",detail:"Equips silky animated opalescent crown across Frontier."}]}],tv=[...Cu,...ev];function Vt(i){return tv.find(e=>e.id===i)||Cu[0]}var dr=`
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
`,fr=`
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
`;function _o(i){return new bt({uniforms:{uTime:{value:0},uFlameIntensity:{value:1.05},uOverlay:{value:i},uOverlayStrength:{value:1},uBurst:{value:0}},vertexShader:dr,fragmentShader:`
            uniform float uTime;
            uniform float uFlameIntensity;
            uniform sampler2D uOverlay;
            uniform float uOverlayStrength;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;

            ${fr}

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
        `})}function Mo(i,e){return new bt({uniforms:{uTime:{value:0},uVariant:{value:i},uOverlay:{value:e},uOverlayStrength:{value:1},uBurst:{value:0}},vertexShader:dr,fragmentShader:`
            uniform float uTime;
            uniform int uVariant;
            uniform sampler2D uOverlay;
            uniform float uOverlayStrength;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            varying vec3 vLocalView;

            ${fr}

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
        `})}function So(i,e){return new bt({uniforms:{uTime:{value:0},uVariant:{value:i},uSpendDepth:{value:.52},uUsageFrequency:{value:.68},uOverlay:{value:e},uOverlayStrength:{value:1},uBurst:{value:0}},vertexShader:dr,fragmentShader:`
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

            ${fr}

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
        `})}function Xn(i,e){return new bt({uniforms:{uTime:{value:0},uMode:{value:i},uOverlay:{value:e},uBurst:{value:0}},vertexShader:dr,fragmentShader:`
            uniform float uTime;
            uniform int uMode;
            uniform sampler2D uOverlay;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            varying vec3 vLocalView;

            ${fr}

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
        `})}function oc(i,e){return new bt({uniforms:{uTime:{value:0},uGemVariant:{value:i},uOverlay:{value:e},uBurst:{value:0}},vertexShader:dr,fragmentShader:`
            uniform float uTime;
            uniform int uGemVariant;
            uniform sampler2D uOverlay;
            uniform float uBurst;

            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            varying vec3 vLocalView;

            ${fr}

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
        `})}function xs(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t),i.closePath()}function Au(i,e,t,n,s,r){i.save(),xs(i,e,t,n,s,14);let o=i.createLinearGradient(e,t,e+n,t+s);r==="warm"?(o.addColorStop(0,"#f3d49b"),o.addColorStop(.45,"#c49652"),o.addColorStop(.7,"#f7dfb1"),o.addColorStop(1,"#966c32")):r==="gunmetal"?(o.addColorStop(0,"#a4adb8"),o.addColorStop(.45,"#66707c"),o.addColorStop(.7,"#b8c0ca"),o.addColorStop(1,"#4f5761")):r==="emerald"?(o.addColorStop(0,"#d8f5e5"),o.addColorStop(.45,"#8abca2"),o.addColorStop(.7,"#e2faec"),o.addColorStop(1,"#629078")):r==="iridescent"?(o.addColorStop(0,"#d9f2ff"),o.addColorStop(.35,"#bfa8f8"),o.addColorStop(.7,"#f5d6b0"),o.addColorStop(1,"#8ddbd4")):(o.addColorStop(0,"#eef2f7"),o.addColorStop(.45,"#aeb8c6"),o.addColorStop(.7,"#f4f7fb"),o.addColorStop(1,"#828e9e")),i.fillStyle=o,i.fill(),i.lineWidth=2.2,i.strokeStyle="rgba(10, 12, 16, 0.55)",i.stroke(),i.strokeStyle="rgba(18, 22, 28, 0.52)",i.lineWidth=2;let a=e+n*.5,c=t+s*.5,l=n*.34,h=s*.42;xs(i,a-l*.5,c-h*.5,l,h,8),i.stroke(),i.beginPath(),i.moveTo(e+6,t+s*.33),i.lineTo(a-l*.5,t+s*.33),i.moveTo(e+6,t+s*.67),i.lineTo(a-l*.5,t+s*.67),i.moveTo(a+l*.5,t+s*.33),i.lineTo(e+n-6,t+s*.33),i.moveTo(a+l*.5,t+s*.67),i.lineTo(e+n-6,t+s*.67),i.moveTo(a,t+5),i.lineTo(a,c-h*.5),i.moveTo(a,c+h*.5),i.lineTo(a,t+s-5),i.stroke(),i.restore()}function Pu(i,e,t,n,s){i.save(),i.strokeStyle=s,i.lineWidth=3.2*n,i.lineCap="round";for(let r=1;r<=4;r++)i.beginPath(),i.arc(e,t,r*9.5*n,-.58,.58),i.stroke();i.restore()}function nv(i,e,t,n,s){i.save(),i.translate(e,t),i.fillStyle=s;for(let r=0;r<4;r++)i.save(),i.rotate(r*Math.PI/2),i.beginPath(),i.moveTo(0,-4),i.quadraticCurveTo(n*.24,-n*.52,0,-n),i.quadraticCurveTo(-n*.24,-n*.52,0,-4),i.closePath(),i.fill(),i.restore();i.restore()}function Eo(i,e,t,n,s){i.save(),i.translate(e,t),i.fillStyle=s,i.beginPath(),i.moveTo(-n*.7,n*.45),i.lineTo(0,-n*.55),i.lineTo(n*.7,n*.45),i.lineTo(n*.36,n*.45),i.lineTo(0,-n*.08),i.lineTo(-n*.36,n*.45),i.closePath(),i.fill(),i.beginPath(),i.moveTo(0,n*.14),i.lineTo(n*.22,n*.45),i.lineTo(0,n*.76),i.lineTo(-n*.22,n*.45),i.closePath(),i.fill(),i.restore()}function Iu(i,e,t,n,s,r){i.save(),r==="filled"?(i.fillStyle="rgba(255, 255, 255, 0.32)",i.beginPath(),i.arc(e-n*.58,t,n,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.62)",i.beginPath(),i.arc(e+n*.58,t,n,0,Math.PI*2),i.fill()):(i.strokeStyle=s,i.lineWidth=2.6,i.beginPath(),i.arc(e-n*.58,t,n,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(e+n*.58,t,n,0,Math.PI*2),i.stroke()),i.restore()}function Du(i){switch(i.id){case"gem-jade":return{primary:"#ffe484",subtle:"#f2c65a",accent:"#ffd866",shadow:"rgba(2, 20, 12, 0.90)",shadowBlur:6,tileBg:"rgba(4, 24, 15, 0.52)"};case"metal-tungsten":return{primary:"#f9db82",subtle:"#dcb658",accent:"#ffdf85",shadow:"rgba(0, 0, 0, 0.94)",shadowBlur:7,tileBg:"rgba(4, 5, 8, 0.68)"};case"metal-carbon":return{primary:"#f4f8ff",subtle:"#c8d4e6",accent:"#e2ecff",shadow:"rgba(0, 0, 0, 0.94)",shadowBlur:6,tileBg:"rgba(6, 8, 12, 0.66)"};case"gem-black-opal":return{primary:"#ffffff",subtle:"#eef8ff",accent:"#ffffff",shadow:"rgba(210, 246, 255, 0.78)",shadowBlur:10,tileBg:"rgba(4, 8, 14, 0.52)"};case"gem-emerald":return{primary:"#f4fff8",subtle:"#c8f0da",accent:"#e2ffef",shadow:"rgba(1, 20, 10, 0.92)",shadowBlur:7,tileBg:"rgba(1, 24, 14, 0.52)"};case"amber-ignition":return{primary:"#fff7e6",subtle:"#ffd58a",accent:"#ff8a2a",shadow:"rgba(22, 5, 0, 0.96)",shadowBlur:8,tileBg:"rgba(26, 8, 0, 0.55)"};case"metal-cobalt":return{primary:"#f4f9ff",subtle:"#bcdfff",accent:"#e0f0ff",shadow:"rgba(2, 8, 28, 0.92)",shadowBlur:6,tileBg:"rgba(4, 14, 38, 0.58)"};case"metal-bismuth":return{primary:"#ffffff",subtle:"#eaf3ff",accent:"#ffffff",shadow:"rgba(3, 5, 12, 0.98)",shadowBlur:9,tileBg:"rgba(6, 8, 16, 0.66)"};case"metal-titanium":default:return{primary:"#ffffff",subtle:"#d8e4f5",accent:"#eef5ff",shadow:"rgba(4, 9, 18, 0.90)",shadowBlur:6,tileBg:"rgba(8, 12, 20, 0.54)"}}}function Gi(i,e){i.shadowColor=e.shadow,i.shadowBlur=e.shadowBlur,i.shadowOffsetX=0,i.shadowOffsetY=e.shadowBlur>=9?0:2}function pr(i){i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetX=0,i.shadowOffsetY=0}function Lu(i,e,t,n,s,r,o){i.save(),xs(i,e,t,n,n*1.12,12),i.fillStyle=o||"rgba(8, 12, 18, 0.52)",i.fill(),i.lineWidth=2.2,i.strokeStyle=r,i.stroke(),i.fillStyle=r,i.font='600 18px "Inter", "Segoe UI", system-ui, sans-serif',i.textAlign="left",i.fillText(s.atomicNumber,e+12,t+26),i.font='700 44px "Space Grotesk", "Inter", system-ui, sans-serif',i.textAlign="center",i.fillText(s.atomicSymbol,e+n*.5,t+72),i.font='500 13px "JetBrains Mono", "Consolas", monospace',i.fillText(s.atomicMass,e+n*.5,t+96),i.restore()}function li(i,e,t,n,s,r,o,a,c,l){i.save(),i.font=c,i.fillStyle=l,i.textAlign="center",i.textBaseline="middle";let h=Array.from(e),u=Math.max(h.length-1,1);for(let d=0;d<h.length;d++){let f=h.length===1?.5:d/u,g=r+(o-r)*f;i.save(),i.translate(t+Math.cos(g)*s,n+Math.sin(g)*s),i.rotate(a?g-Math.PI*.5:g+Math.PI*.5),i.fillText(h[d],0,0),i.restore()}i.restore()}function Uu(i,e,t){let n=t?646:1024,s=t?1024:646,r=document.createElement("canvas");r.width=n,r.height=s;let o=r.getContext("2d");o.clearRect(0,0,n,s);let a=(e||"SULTAN ALADIN").trim().toUpperCase().slice(0,22),c=Du(i),l=c.primary,h=c.subtle;t?(Gi(o,c),Eo(o,94,96,30,i.shaderFamily==="amber"?c.accent:l),Pu(o,n-108,96,1.05,l),pr(o),Au(o,n*.5-56,224,112,86,i.chipTone),i.shaderFamily==="metal"?(Lu(o,n*.5-54,370,108,i,l,c.tileBg),Gi(o,c)):(Gi(o,c),o.fillStyle=l,o.font='600 40px "Space Grotesk", "Inter", system-ui, sans-serif',o.textAlign="center",o.fillText(i.name.toUpperCase(),n*.5,434),o.fillStyle=h,o.font='500 18px "JetBrains Mono", "Consolas", monospace',o.fillText(i.edition,n*.5,468),o.textAlign="left"),o.fillStyle=h,o.font='500 22px "JetBrains Mono", "Consolas", monospace',o.fillText(`\u2022\u2022 ${i.last4}   12/29`,66,744),o.fillStyle=l,o.font='600 32px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(a,66,804),o.fillStyle=h,o.font='500 18px "JetBrains Mono", "Consolas", monospace',o.fillText(i.isOneTime?"ONE-TIME \xB7 NO MONTHLY FEE":`+${i.monthlyPxDrip.toLocaleString()} PX / MO`,66,848),o.fillStyle=h,o.font='500 17px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(`${i.name} Private Card`,66,946),Iu(o,n-110,934,32,l,"filled"),pr(o)):(Gi(o,c),i.shaderFamily==="gemstone"?(o.save(),o.strokeStyle=l,o.lineWidth=3.8,o.beginPath(),o.arc(88,86,25,-.35,Math.PI*1.65),o.stroke(),o.beginPath(),o.moveTo(78,86),o.lineTo(86,94),o.lineTo(105,75),o.stroke(),o.restore(),o.fillStyle=l,o.font='600 28px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(i.name.toUpperCase(),132,86),o.fillStyle=h,o.font='500 15px "JetBrains Mono", "Consolas", monospace',o.fillText(`${i.gemFormula} \xB7 ${i.edition}`,132,110)):i.shaderFamily==="amber"?(o.fillStyle=l,o.font='600 40px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText("Amber",72,102),o.fillStyle=h,o.font='600 14px "JetBrains Mono", "Consolas", monospace',o.fillText("IGNITION \xB7 ANIMATED FIRE",74,128)):(o.fillStyle=l,o.font='600 32px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText("PIXELCOIN",72,92),o.fillStyle=h,o.font='500 16px "JetBrains Mono", "Consolas", monospace',o.fillText(`${i.name.toUpperCase()} \xB7 ${i.edition}`,72,120)),i.shaderFamily==="metal"?(pr(o),Lu(o,n-156,56,94,i,l,c.tileBg),Gi(o,c)):i.shaderFamily==="amber"?Eo(o,n-104,96,36,c.accent):nv(o,n-98,92,30,l),pr(o),Au(o,74,248,114,86,i.chipTone),Gi(o,c),Pu(o,214,291,1,l),i.id==="metal-tungsten"||i.id==="metal-carbon"?(o.fillStyle=h,o.font='500 15px "JetBrains Mono", "Consolas", monospace',o.fillText("BANK SERIAL",74,396),o.fillStyle=l,o.font='500 32px "JetBrains Mono", "Consolas", monospace',o.fillText(i.codeLine,74,434)):(o.fillStyle=h,o.font='500 22px "JetBrains Mono", "Consolas", monospace',o.fillText(`\u2022\u2022 ${i.last4}`,74,474)),o.fillStyle=l,o.font='600 23px "Space Grotesk", "Inter", system-ui, sans-serif',o.fillText(a,74,558),o.fillStyle=h,o.font='500 17px "JetBrains Mono", "Consolas", monospace',o.fillText("EXP 12/29",430,558),o.fillStyle=h,o.font='500 14px "JetBrains Mono", "Consolas", monospace',o.fillText(`+${i.topUpBonusPct}% PX BONUS \xB7 ${i.cashbackPct}% CASHBACK`,74,588),Iu(o,n-118,536,34,l,i.shaderFamily==="gemstone"?"stroke":"filled"),o.fillStyle=h,o.font='600 13px "Space Grotesk", "Inter", system-ui, sans-serif',o.textAlign="center",o.fillText("PIXEL BANK",n-118,594),o.textAlign="left",pr(o));let u=new Tt(r);return u.colorSpace=ot,u.anisotropy=8,u.needsUpdate=!0,u}function Fu(i,e,t){let n=t?646:1024,s=t?1024:646,r=document.createElement("canvas");r.width=n,r.height=s;let o=r.getContext("2d");o.clearRect(0,0,n,s);let a=Du(i),c=a.primary,l=a.subtle;if(Gi(o,a),t)o.fillStyle="rgba(4, 6, 9, 0.86)",o.fillRect(n-140,0,86,s),o.fillStyle=c,o.font='600 22px "Space Grotesk", "Inter", sans-serif',o.fillText(`UNIQUE ${i.name.toUpperCase()} PERKS`,52,110),i.perks.slice(0,5).forEach((u,d)=>{let f=186+d*108;o.fillStyle=c,o.font='600 20px "JetBrains Mono", monospace',o.fillText(u.value,52,f),o.fillStyle=l,o.font='500 17px "Inter", system-ui, sans-serif',o.fillText(u.title,52,f+30)}),o.fillStyle=l,o.font='500 15px "JetBrains Mono", monospace',o.fillText(`SERIAL ${i.codeLine}`,52,956);else{o.fillStyle="rgba(4, 6, 9, 0.86)",o.fillRect(0,62,n,96),xs(o,64,198,480,56,8),o.fillStyle="rgba(255, 255, 255, 0.08)",o.fill(),o.strokeStyle="rgba(255, 255, 255, 0.22)",o.lineWidth=1.6,o.stroke(),o.fillStyle=l,o.font='italic 500 22px "Georgia", serif',o.fillText((e||"Sultan Aladin").trim().slice(0,22),84,234);let u=o.createLinearGradient(572,198,672,254);u.addColorStop(0,"rgba(90, 240, 200, 0.72)"),u.addColorStop(.5,"rgba(180, 140, 255, 0.78)"),u.addColorStop(1,"rgba(255, 210, 130, 0.72)"),xs(o,572,198,108,56,8),o.fillStyle=u,o.fill(),o.fillStyle="rgba(10, 14, 22, 0.85)",o.font='700 18px "JetBrains Mono", monospace',o.fillText("PX 999",592,233),o.fillStyle=c,o.font='600 17px "Space Grotesk", "Inter", sans-serif',o.fillText(`UNIQUE ${i.name.toUpperCase()} PERKS`,64,308),o.strokeStyle="rgba(255, 255, 255, 0.16)",o.lineWidth=1.2,o.beginPath(),o.moveTo(64,322),o.lineTo(n-64,322),o.stroke(),i.perks.slice(0,5).forEach((d,f)=>{let g=362+f*46;o.fillStyle=l,o.font='500 18px "Inter", system-ui, sans-serif',o.fillText(`\u2022 ${d.title}`,64,g),o.fillStyle=c,o.font='600 18px "JetBrains Mono", monospace',o.textAlign="right",o.fillText(d.value,n-64,g),o.textAlign="left"}),o.fillStyle=l,o.font='500 14px "JetBrains Mono", monospace',o.fillText(`PIXELCOIN BANK \xB7 SERIAL ${i.codeLine} \xB7 CVV 842`,64,608)}let h=new Tt(r);return h.colorSpace=ot,h.anisotropy=8,h.needsUpdate=!0,h}function lc(i,e){let t=i.meshType==="gold-bar-guilloche"||i.meshType==="gold-bar-sovereign",n=i.meshType==="hex-chip",s=t?680:n?768:1024,r=t?1360:1024,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d");a.clearRect(0,0,s,r);let c=s*.5,l=r*.5;if(i.meshType==="round-iridescent"){let u="rgba(26, 22, 18, 0.88)",d="rgba(250, 252, 255, 0.95)";a.strokeStyle="rgba(30, 26, 20, 0.42)",a.lineWidth=4,a.beginPath(),a.arc(c,l,354,0,Math.PI*2),a.stroke(),li(a,e?"PIXELCOIN BANK":"PIXEL COIN",c,l,422,-Math.PI*.72,-Math.PI*.28,!1,'600 50px "Space Grotesk", serif',u),li(a,e?"PRISMATIC 2026":"FRONTIER MINT",c,l,422,Math.PI*.74,Math.PI*.26,!0,'600 34px "Space Grotesk", sans-serif',u),a.fillStyle=d,a.textAlign="center",a.font='italic 600 52px "Georgia", serif',a.fillText(e?"Frontier":"PixelCoin",c,l+166),a.font='700 40px "JetBrains Mono", monospace',a.fillText(`${i.pxValue.toLocaleString()} PX`,c,l+224)}else if(i.meshType==="round-bullion"){let u="rgba(72, 50, 14, 0.78)",d="rgba(255, 245, 212, 0.88)";a.strokeStyle="rgba(84, 58, 16, 0.56)",a.lineWidth=6,a.beginPath(),a.arc(c,l,344,0,Math.PI*2),a.stroke(),li(a,e?"PIXELCOIN TREASURY 999.9":"PIXEL COIN  FINE MINT  999.9",c,l,416,-Math.PI*.92,-Math.PI*.08,!1,'600 44px "Space Grotesk", sans-serif',d),li(a,"2026",c,l,422,Math.PI*.59,Math.PI*.41,!0,'600 46px "Space Grotesk", sans-serif',d),a.textAlign="center",a.font='700 60px "Space Grotesk", sans-serif',a.fillStyle=u,a.fillText("PixelCoin",c+2,l+92),a.fillStyle=d,a.fillText("PixelCoin",c,l+90),a.font='600 30px "JetBrains Mono", monospace',a.fillText(`\u2116 ${i.serial}`,c,l+144),a.font='600 58px "Space Grotesk", sans-serif',a.fillStyle=u,a.fillText(`${i.pxValue.toLocaleString()} PX`,c+2,l+224),a.fillStyle=d,a.fillText(`${i.pxValue.toLocaleString()} PX`,c,l+222)}else if(i.meshType==="square-hole")if(a.strokeStyle="rgba(60, 42, 10, 0.65)",a.lineWidth=10,a.beginPath(),a.arc(c,l,392,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 245, 200, 0.88)",a.lineWidth=12,a.strokeRect(c-148,l-148,296,296),a.strokeStyle="rgba(56, 38, 10, 0.72)",a.lineWidth=4,a.strokeRect(c-158,l-158,316,316),e){a.save(),a.strokeStyle="rgba(255, 242, 190, 0.88)",a.lineWidth=7;for(let u=0;u<8;u++){let d=u/8*Math.PI*2;a.beginPath(),a.arc(c+Math.cos(d)*268,l+Math.sin(d)*268,42,d-1.2,d+1.8),a.stroke()}a.restore(),li(a,"FRONTIER CASH \xB7 100 PX",c,l,444,-Math.PI*.72,-Math.PI*.28,!1,'600 28px "JetBrains Mono", monospace',"rgba(60, 40, 10, 0.85)")}else{let u=[{ch:"\u6C38",x:c,y:l-266},{ch:"\u901A",x:c+272,y:l+6},{ch:"\u6B63",x:c,y:l+278},{ch:"\u5BF6",x:c-272,y:l+6}];a.textAlign="center",a.textBaseline="middle",a.font='700 132px "Noto Serif SC", "Songti SC", "Georgia", serif',u.forEach(d=>{a.fillStyle="rgba(42, 28, 6, 0.76)",a.fillText(d.ch,d.x+5,d.y+5),a.fillStyle="rgba(255, 244, 198, 0.94)",a.fillText(d.ch,d.x,d.y)}),li(a,"100 PX \xB7 PIXEL DYNASTY",c,l,444,-Math.PI*.68,-Math.PI*.32,!1,'600 28px "JetBrains Mono", monospace',"rgba(60, 40, 10, 0.85)")}else if(i.meshType==="jade-coin"){let u="rgba(255, 232, 152, 0.92)",d="rgba(245, 212, 122, 0.56)";a.strokeStyle=u,a.lineWidth=7,a.beginPath(),a.arc(c,l,384,0,Math.PI*2),a.stroke(),a.strokeStyle=d,a.lineWidth=3,a.beginPath(),a.arc(c,l,240,0,Math.PI*2),a.stroke();for(let f=0;f<24;f++){let g=f/24*Math.PI*2;a.strokeStyle=d,a.lineWidth=3,a.beginPath(),a.moveTo(c+Math.cos(g)*255,l+Math.sin(g)*255),a.lineTo(c+Math.cos(g)*282,l+Math.sin(g)*282),a.stroke()}li(a,e?"FRONTIER IMPERIAL TREASURY":"IMPERIAL JADE \xB7 PIXEL COIN",c,l,336,-Math.PI*.86,-Math.PI*.14,!1,'600 34px "Space Grotesk", serif',u),li(a,"250 PX \xB7 NEPHRITE",c,l,338,Math.PI*.78,Math.PI*.22,!0,'600 32px "JetBrains Mono", monospace',u),a.textAlign="center",a.fillStyle=u,a.font='700 108px "Noto Serif SC", "Georgia", serif',a.fillText(e?"\u798F":"\u7389",c,l+20),a.font='600 34px "JetBrains Mono", monospace',a.fillText("250 PX",c,l+114)}else if(i.meshType==="hex-chip"){let u=i.inkHex||"rgba(244, 250, 255, 0.92)",d="rgba(4, 8, 10, 0.62)",f=[[c,74],[s-82,210],[s-82,r-210],[c,r-74],[82,r-210],[82,210]];a.beginPath(),f.forEach((g,b)=>b===0?a.moveTo(g[0],g[1]):a.lineTo(g[0],g[1])),a.closePath(),a.lineWidth=14,a.strokeStyle=d,a.stroke(),a.lineWidth=4.5,a.strokeStyle=u,a.stroke(),a.textAlign="center",a.fillStyle=u,a.font='700 40px "Space Grotesk", "Inter", sans-serif',a.fillText(e?"PIXELCOIN":i.shortName.toUpperCase(),c,190),a.font='500 22px "JetBrains Mono", monospace',a.fillStyle="rgba(255, 255, 255, 0.72)",a.fillText(e?i.serial:i.gemFormula||"GEM INGOT",c,228),a.fillStyle="rgba(6, 12, 14, 0.34)",a.fillRect(c-170,448,46,290),a.fillRect(c-94,352,50,386),a.fillRect(c-12,292,54,446),a.strokeStyle=u,a.lineWidth=8.5,a.strokeRect(c-170,448,46,290),a.strokeRect(c-94,352,50,386),a.strokeRect(c-12,292,54,446),a.beginPath(),a.arc(c-50,738,218,-Math.PI*.85,-Math.PI*.08),a.stroke(),a.beginPath(),a.arc(c+135,650,54,0,Math.PI*2),a.fillStyle="rgba(6, 12, 14, 0.42)",a.fill(),a.stroke(),a.save(),a.translate(s-144,430),a.rotate(Math.PI*.5),a.fillStyle=u,a.font='700 42px "JetBrains Mono", monospace',a.fillText(`${i.pxValue.toLocaleString()} PX`,0,0),a.restore()}else if(i.meshType==="gold-bar-guilloche"){let u="rgba(78, 50, 8, 0.86)",d="rgba(255, 246, 206, 0.90)";a.strokeStyle=u,a.lineWidth=4,a.strokeRect(26,26,s-52,r-52),a.strokeStyle=d,a.lineWidth=1.5,a.strokeRect(36,36,s-72,r-72),a.fillStyle=u,a.font='700 28px "Space Grotesk", sans-serif',a.textAlign="left",a.fillText("PixelMark",54,82),a.textAlign="right",a.font='700 44px "Space Grotesk", sans-serif',a.fillText("5000",s-54,86);let f=550;a.save(),a.translate(c,f),a.strokeStyle="rgba(110, 74, 14, 0.34)",a.lineWidth=1.4;for(let m=0;m<64;m++){let p=m/64*Math.PI*2,x=m%2===0?285:220;a.beginPath(),a.moveTo(Math.cos(p)*62,Math.sin(p)*62),a.lineTo(Math.cos(p)*x,Math.sin(p)*x),a.stroke()}let g=(m,p,x)=>{a.beginPath();for(let v=0;v<=x;v++){let y=p+v/x*Math.PI*2,M=Math.cos(y)*m,E=Math.sin(y)*m;v===0?a.moveTo(M,E):a.lineTo(M,E)}a.stroke()};a.strokeStyle=u,a.lineWidth=2.6,g(245,-Math.PI*.5,6),g(245,-Math.PI*.5,3),g(245,Math.PI*.5,3);for(let m=1;m<=4;m++){let p=58+m*26;a.strokeStyle="rgba(84, 54, 10, 0.62)",a.lineWidth=1.5,a.beginPath(),a.arc(0,0,p,0,Math.PI*2),a.stroke();let x=m*4;a.fillStyle=u;for(let v=0;v<x;v++){let y=v/x*Math.PI*2+m*.4;a.beginPath(),a.arc(Math.cos(y)*p,Math.sin(y)*p,3.2,0,Math.PI*2),a.fill()}}a.fillStyle="rgba(54, 34, 6, 0.92)",a.beginPath(),a.moveTo(0,-48),a.lineTo(44,32),a.lineTo(-44,32),a.closePath(),a.fill(),a.fillStyle=d,a.beginPath(),a.arc(0,4,8,0,Math.PI*2),a.fill(),a.restore(),a.textAlign="left",a.fillStyle=u,a.font='700 62px "Space Grotesk", sans-serif',a.fillText("AU",54,905),a.fillText("RU",54,962),a.fillText("M",54,1019),a.font='600 17px "JetBrains Mono", monospace',[["SYM","Au"],["NUM","79"],["MASS","196.9"],["PURE","999.9"],["VAL","5000 PX"]].forEach((m,p)=>{let x=875+p*34;a.textAlign="right",a.fillStyle="rgba(92, 60, 12, 0.72)",a.fillText(m[0],s-148,x),a.fillStyle=u,a.fillText(m[1],s-54,x)}),a.textAlign="left",a.fillStyle=u,a.font='700 84px "Space Grotesk", sans-serif',a.fillText("5,000",54,1140),a.font='600 22px "Space Grotesk", sans-serif',a.fillText(e?"CERTIFIED ASSAY \xB7 FRONTIER BANK":"24 KARAT GOLD \xB7 500G MINTED BAR",54,1185),a.font='600 18px "JetBrains Mono", monospace',a.fillText(`999.9 PURE \xB7 SERIAL ${i.serial} \xB7 PIXELCOIN`,54,1220),a.strokeStyle="rgba(94, 62, 12, 0.42)",a.lineWidth=1.4;for(let m=0;m<9;m++){a.beginPath();for(let p=44;p<=s-44;p+=12){let x=1265+m*6+Math.sin(p*.025+m*.35)*9;p===44?a.moveTo(p,x):a.lineTo(p,x)}a.stroke()}}else{let u="rgba(68, 44, 6, 0.90)",d="rgba(255, 248, 212, 0.88)";xs(a,44,44,s-88,r-88,24),a.lineWidth=8,a.strokeStyle=u,a.stroke(),a.textAlign="center",a.fillStyle=u,a.font='700 44px "Space Grotesk", sans-serif',a.fillText("FRONTIER",c,175),a.font='600 22px "JetBrains Mono", monospace',a.fillText("SOVEREIGN TREASURY",c,218),Eo(a,c,420,96,u),Eo(a,c-3,417,96,d),a.fillStyle=u,a.font='700 58px "Space Grotesk", sans-serif',a.fillText("1000g",c,670),a.font='600 32px "Space Grotesk", sans-serif',a.fillText("FINE GOLD",c,730),a.font='700 52px "JetBrains Mono", monospace',a.fillText("999.9",c,805),a.strokeStyle=u,a.lineWidth=3,a.beginPath(),a.moveTo(140,880),a.lineTo(s-140,880),a.stroke(),a.font='700 68px "Space Grotesk", sans-serif',a.fillText("25,000 PX",c,985),a.font='600 26px "JetBrains Mono", monospace',a.fillText(`ASSAY \u2116 ${i.serial}`,c,1185)}let h=new Tt(o);return h.colorSpace=ot,h.anisotropy=8,h.needsUpdate=!0,h}function To(i,e,t){let n=i*.5,s=e*.5,r=Math.min(t,n,s),o=new rt;return o.moveTo(-n+r,-s),o.lineTo(n-r,-s),o.quadraticCurveTo(n,-s,n,-s+r),o.lineTo(n,s-r),o.quadraticCurveTo(n,s,n-r,s),o.lineTo(-n+r,s),o.quadraticCurveTo(-n,s,-n,s-r),o.lineTo(-n,-s+r),o.quadraticCurveTo(-n,-s,-n+r,-s),o}function wo(i,e){let t=i*.5,n=e*.5,s=n*.58,r=new rt;return r.moveTo(0,n),r.lineTo(t,s),r.lineTo(t,-s),r.lineTo(0,-n),r.lineTo(-t,-s),r.lineTo(-t,s),r.closePath(),r}function iv(i,e){let t=new rt;t.absarc(0,0,i,0,Math.PI*2,!1);let n=new Ot;return n.moveTo(-e,-e),n.lineTo(e,-e),n.lineTo(e,e),n.lineTo(-e,e),n.closePath(),t.holes.push(n),t}function mr(i,e,t,n){let s=new zt(i,n),r=s.attributes.position,o=new Float32Array(r.count*2);for(let a=0;a<r.count;a++)o[a*2]=r.getX(a)/e+.5,o[a*2+1]=r.getY(a)/t+.5;return s.setAttribute("uv",new Et(o,2)),s}function sv(i,e,t,n){let s=new mt(i,i,e,n,2,!0),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getZ(o),l=Math.atan2(c,a),h=Math.sin(l*t)*.017,u=(i+h)/i;r.setX(o,a*u),r.setZ(o,c*u)}return s.computeVertexNormals(),s.rotateX(Math.PI*.5),s}function rv(i){let e=new rt,t=.48,n=.25,s=[];for(let u=0;u<6;u++){let d=u*Math.PI/3-Math.PI/6;s.push([Math.cos(d),Math.sin(d)])}e.moveTo(s[1][0]*t,s[1][1]*t),e.lineTo(s[2][0]*t,s[2][1]*t),e.lineTo(s[3][0]*t,s[3][1]*t),e.lineTo(s[4][0]*t,s[4][1]*t),e.lineTo(s[5][0]*t,s[5][1]*t),e.lineTo(s[5][0]*n,s[5][1]*n),e.lineTo(s[4][0]*n,s[4][1]*n),e.lineTo(s[3][0]*n,s[3][1]*n),e.lineTo(s[2][0]*n,s[2][1]*n),e.lineTo(s[1][0]*n,s[1][1]*n),e.closePath();let r={depth:.055,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.018,bevelThickness:.018},o=new Ye,a=new Je(e,r);a.center(),o.add(new q(a,i));let c=new rt;c.moveTo(.26,.12),c.lineTo(.39,0),c.lineTo(.26,-.12),c.lineTo(.13,0),c.closePath();let l=new Je(c,{depth:.05,bevelEnabled:!0,bevelSegments:2,bevelSize:.012,bevelThickness:.012}),h=new q(l,i);return h.position.z=-.025,o.add(h),o}function av(i){let e=new Ye,t={depth:.042,bevelEnabled:!0,bevelSegments:2,bevelSize:.011,bevelThickness:.011},n=new rt;n.moveTo(-.46,-.02),n.lineTo(-.14,.3),n.lineTo(.12,.04),n.lineTo(.01,-.07),n.lineTo(-.14,.08),n.lineTo(-.35,-.13),n.closePath(),e.add(new q(new Je(n,t),i));let s=new rt;s.moveTo(.02,.18),s.lineTo(.32,.48),s.lineTo(.43,.37),s.lineTo(.24,.18),s.lineTo(.43,-.01),s.lineTo(.32,-.12),s.closePath(),e.add(new q(new Je(s,t),i));let r=new rt;r.moveTo(0,.09),r.lineTo(.09,0),r.lineTo(0,-.09),r.lineTo(-.09,0),r.closePath();let o=new Je(r,t),a=new q(o,i);a.position.set(-.14,-.08,0),e.add(a);let c=new q(o,i);return c.position.set(.38,.18,0),e.add(c),e.position.set(0,.14,-.01),e}function ov(i){let e=new Pn(i),t=new xn;t.background=new pe(197894);let n=(r,o,a,c,l,h,u,d)=>{let f=new Ht({side:Jt});f.color.setRGB(a,c,l);let g=new q(new Qt(r,o),f);g.position.set(h,u,d),g.lookAt(0,0,0),t.add(g)};n(10,2.8,3.8,3.9,4,4.5,7.5,5.5),n(8,1.6,3.2,3.5,3.4,-6.5,4.5,4),n(12,1.4,2.6,2.8,2.9,0,8.5,-2.5),n(6,2,1.6,2.4,2,-5.5,-2.5,5.5),n(7,1.8,2.2,2,1.7,6,-3,-4),n(11,2.2,1.8,2.1,2,0,-6,4.5),n(1.2,1.2,6.5,6.8,7,2.2,5.2,6.8),n(1,1,5.5,6.2,5.8,-3.8,5.8,6.2);let s=e.fromScene(t,.018);return e.dispose(),s.texture}function lv(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;let s=n.getContext("2d"),r=t.createLinearGradient(0,0,512,512);r.addColorStop(0,"#022613"),r.addColorStop(.32,"#065c2e"),r.addColorStop(.58,"#03381b"),r.addColorStop(.82,"#09753b"),r.addColorStop(1,"#022110"),t.fillStyle=r,t.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);let o=41809,a=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let h=0;h<24;h++){let u=a()*512,d=a()*512,f=80+a()*260,g=Math.floor(a()*6)*Math.PI/6+(a()-.5)*.08,b=u+Math.cos(g)*f,m=d+Math.sin(g)*f,p=t.createLinearGradient(u,d,b,m),x=a()>.45;p.addColorStop(0,"rgba(0, 0, 0, 0)"),p.addColorStop(.5,x?"rgba(28, 224, 118, 0.24)":"rgba(1, 20, 10, 0.48)"),p.addColorStop(1,"rgba(0, 0, 0, 0)"),t.strokeStyle=p,t.lineWidth=10+a()*34,t.beginPath(),t.moveTo(u,d),t.lineTo(b,m),t.stroke(),s.strokeStyle=x?"rgba(215, 215, 215, 0.30)":"rgba(40, 40, 40, 0.35)",s.lineWidth=8+a()*26,s.beginPath(),s.moveTo(u,d),s.lineTo(b,m),s.stroke()}for(let h=0;h<55;h++){let u=a()*512,d=a()*512,f=16+a()*62,g=t.createRadialGradient(u,d,1,u,d,f);g.addColorStop(0,"rgba(115, 255, 178, 0.16)"),g.addColorStop(.45,"rgba(22, 168, 86, 0.09)"),g.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=g,t.beginPath(),t.arc(u,d,f,0,Math.PI*2),t.fill()}for(let h=0;h<90;h++){let u=a()*512,d=a()*512,f=14+a()*58,g=a()*Math.PI*2;t.strokeStyle=a()>.35?"rgba(150, 255, 198, 0.18)":"rgba(2, 24, 12, 0.32)",t.lineWidth=.8+a()*1.6,t.beginPath(),t.moveTo(u,d),t.quadraticCurveTo(u+Math.cos(g+.35)*f*.5,d+Math.sin(g+.35)*f*.5,u+Math.cos(g)*f,d+Math.sin(g)*f),t.stroke(),s.strokeStyle="rgba(235, 235, 235, 0.25)",s.lineWidth=1.1,s.beginPath(),s.moveTo(u,d),s.lineTo(u+Math.cos(g)*f,d+Math.sin(g)*f),s.stroke()}let c=new Tt(e);c.colorSpace=ot,c.wrapS=Xt,c.wrapT=Xt,c.anisotropy=8;let l=new Tt(n);return l.wrapS=Xt,l.wrapT=Xt,l.anisotropy=8,{colorMap:c,bumpMap:l}}function Nu(i,e,t){let n=i*.5,s=e*.5,r=Math.min(t,n*.4,s*.4),o=new rt;return o.moveTo(-n+r,-s),o.lineTo(n-r,-s),o.lineTo(n,-s+r),o.lineTo(n,s-r),o.lineTo(n-r,s),o.lineTo(-n+r,s),o.lineTo(-n,s-r),o.lineTo(-n,-s+r),o.closePath(),o}var cn=class{constructor(e){this.mountNode=e,this.scene=new xn,this.scene.background=new pe(0),this.camera=new St(34,1,.1,80),this.camera.position.set(0,.28,7.1),this.renderer=new Bi({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=wi,this.renderer.toneMappingExposure=1.14,this.mountNode.appendChild(this.renderer.domElement),this.scene.environment=ov(this.renderer),this.ambientLight=new si(14477045,.62),this.scene.add(this.ambientLight),this.keyLight=new an(16777215,2.35),this.keyLight.position.set(4.5,6.8,6),this.scene.add(this.keyLight),this.rimLight=new an(8970436,1.45),this.rimLight.position.set(-5,2.5,-4.5),this.scene.add(this.rimLight),this.accentPointLight=new ii(1631870,3,14,1.5),this.accentPointLight.position.set(0,-1.6,1.8),this.scene.add(this.accentPointLight),this.BuildArchitecturalStudio(),this.heroPivot=new Ye,this.heroPivot.position.set(0,.34,0),this.scene.add(this.heroPivot),this.BuildAmbientParticles(),this.viewMode="single",this.activeEntry=null,this.activeShaders=[],this.physicalEmeraldShells=[],this.physicalEmeraldCores=[],this.emeraldMaps=lv(),this.disposableTextures=[],this.cardholderName="SULTAN ALADIN",this.isPortrait=!1,this.autoSpin=!1,this.flameIntensity=1.05,this.spendDepth=.52,this.usageFrequency=.68,this.targetYaw=.22,this.targetPitch=-.06,this.currentYaw=.22,this.currentPitch=-.06,this.targetCamZ=7.1,this.targetCamY=.28,this.framingOffsetX=0,this.framingZoom=1,this.hoverYaw=0,this.hoverPitch=0,this.burstAmount=0,this.isDragging=!1,this.lastPointerX=0,this.lastPointerY=0,this.clock=new ri,this.BindPointerControls(),this.HandleResize(),window.addEventListener("resize",()=>this.HandleResize()),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.HandleResize()),this.resizeObserver.observe(this.mountNode)),this.Animate()}BuildArchitecturalStudio(){this.pedestalGroup=new Ye,this.plinthRingMat={color:new pe(1631870)}}BuildAmbientParticles(){let t=new Float32Array(240),n=new Float32Array(80);for(let r=0;r<80;r++)t[r*3]=(Math.random()-.5)*4.8,t[r*3+1]=(Math.random()-.5)*3.4,t[r*3+2]=(Math.random()-.5)*1.8,n[r]=.32+Math.random()*.78;let s=new Pt;s.setAttribute("position",new Et(t,3)),this.particleMat=new ls({color:1631870,size:.044,transparent:!0,opacity:.42,blending:Ti,depthWrite:!1}),this.particles=new zs(s,this.particleMat),this.particleSpeeds=n,this.scene.add(this.particles)}BindPointerControls(){let e=this.renderer.domElement;e.style.cursor="grab",e.addEventListener("pointerdown",n=>{this.isDragging=!0,this.lastPointerX=n.clientX,this.lastPointerY=n.clientY,e.style.cursor="grabbing",e.setPointerCapture(n.pointerId)}),e.addEventListener("pointermove",n=>{let s=e.getBoundingClientRect(),r=(n.clientX-s.left)/Math.max(s.width,1)*2-1,o=(n.clientY-s.top)/Math.max(s.height,1)*2-1;if(this.isDragging){let a=n.clientX-this.lastPointerX,c=n.clientY-this.lastPointerY;this.lastPointerX=n.clientX,this.lastPointerY=n.clientY,this.targetYaw+=a*.011;let l=this.viewMode==="vault"?-.15:-.82,h=this.viewMode==="vault"?.92:.82;this.targetPitch=rr.clamp(this.targetPitch+c*.0085,l,h)}else this.hoverYaw=r*(this.viewMode==="vault"?.14:.22),this.hoverPitch=o*(this.viewMode==="vault"?.06:.12)});let t=()=>{this.isDragging=!1,e.style.cursor="grab"};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("pointerleave",()=>{this.hoverYaw=0,this.hoverPitch=0,t()})}ClearHeroMeshes(){for(;this.heroPivot.children.length>0;){let e=this.heroPivot.children[0];this.heroPivot.remove(e),e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(n=>n.dispose()):t.material.dispose())})}this.disposableTextures.forEach(e=>e.dispose()),this.disposableTextures=[],this.activeShaders=[],this.physicalEmeraldShells=[],this.physicalEmeraldCores=[]}DisplayEntry(e){this.viewMode="single",this.activeEntry=e,this.pedestalGroup.visible=!0,this.heroPivot.position.set(0,.3,0),this.targetCamZ=7.1,this.targetCamY=.28,this.ClearHeroMeshes();let t=new pe(e.accentHex),n=new pe(e.ambientHex||e.accentHex);if(this.accentPointLight.color.copy(n),this.plinthRingMat.color.copy(t),this.particleMat.color.copy(t),this.particleMat.opacity=e.shaderFamily==="amber"?.88:.38,e.kind==="currency"){let s=this.CreateCurrencyObject(e,!0);this.heroPivot.add(s),this.targetYaw=.3,this.targetPitch=-.05}else{let s=this.CreateCardObject(e,this.isPortrait);this.heroPivot.add(s),this.targetYaw=.2,this.targetPitch=-.06}}DisplayPersonalVault(e,t){this.viewMode="vault",this.activeEntry=null,this.pedestalGroup.visible=!1,this.heroPivot.position.set(0,-.35,0),this.targetCamZ=8.8,this.targetCamY=1.65,this.targetYaw=-.28,this.targetPitch=.34,this.ClearHeroMeshes(),this.accentPointLight.color.set("#f5c851"),this.particleMat.color.set("#f5c851"),this.particleMat.opacity=.32;let n=new Ye,s=new Yt({color:592913,roughness:.3,metalness:.78}),r=new Yt({color:14267225,roughness:.24,metalness:.94}),o=new Yt({color:726803,roughness:.88,metalness:.08}),a=new q(new yt(6.8,.28,4.4),s);a.position.y=-.14,n.add(a);let c=new q(new yt(6.35,.04,3.95),o);c.position.y=.02,n.add(c);let l=new q(new yt(6.86,.05,4.46),r);l.position.y=-.01,n.add(l);let h=new q(new yt(6.1,.26,1.35),s);h.position.set(0,.15,-1.25),n.add(h);let u=[{id:"chip-jade-hex",x:-2.4,z:1.32,scale:.34},{id:"chip-emerald-hex",x:-1.2,z:1.32,scale:.34},{id:"chip-ruby-hex",x:0,z:1.32,scale:.34},{id:"chip-sapphire-hex",x:1.2,z:1.32,scale:.34},{id:"chip-opal-hex",x:2.4,z:1.32,scale:.34}],d=[{id:"coin-square-hole",x:-2.05,z:.32,scale:.38},{id:"coin-jade-disc",x:-.68,z:.32,scale:.38},{id:"coin-bullion",x:.68,z:.32,scale:.38},{id:"coin-iridescent",x:2.05,z:.32,scale:.38}];[...u,...d].forEach(b=>{let m=e[b.id]||0;if(m<=0)return;let p=Vt(b.id),x=Math.min(m,16),v=.095,y=this.CreateCurrencyObject(p,!1);for(let M=0;M<x;M++){let E=Math.floor(M/8),A=M%8,C=y.clone();C.scale.setScalar(b.scale),C.rotation.x=-Math.PI*.5,C.rotation.z=p.meshType==="hex-chip"?Math.sin(M*1.4)*.08:M*.23+E*.6;let S=Math.sin(M*3.1)*.015+(E===1?.5:0),_=Math.cos(M*2.7)*.015-(E===1?.36:0);C.position.set(b.x+S,.085+A*v,b.z+_),n.add(C)}}),[{id:"bar-gold-mint",x:-1.45,z:-.52,scale:.42,stepY:.095},{id:"bar-sovereign-kg",x:1.45,z:-.52,scale:.44,stepY:.175}].forEach(b=>{let m=e[b.id]||0;if(m<=0)return;let p=Vt(b.id),x=Math.min(m,10),v=this.CreateCurrencyObject(p,!1);for(let y=0;y<x;y++){let M=Math.floor(y/2),E=y%2,A=v.clone();A.scale.setScalar(b.scale),A.rotation.x=-Math.PI*.5,A.rotation.z=Math.PI*.5+(M%2===1?.06:-.04),A.position.set(b.x+(E===0?-.45:.45),.1+M*b.stepY,b.z+(E===0?.08:-.08)),n.add(A)}});let g=t.slice(0,5);g.forEach((b,m)=>{let p=Vt(b),x=this.CreateCardObject(p,!1);x.scale.setScalar(.38);let v=g.length===1?0:(m/(g.length-1)-.5)*Math.min(4.6,g.length*1.45);x.position.set(v,.72,-1.25),x.rotation.x=-.18,n.add(x)}),this.heroPivot.add(n)}BuildPhysicalEmeraldAssembly(e,t,n,s,r,o,a,c,l,h){let u=new Ye,d=new Je(t,{depth:r*.24,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:h?.012:o*.95,bevelThickness:h?.012:a*.55,curveSegments:8});d.translate(0,0,-r*.12);let f=new Ne({color:new pe("#0c7c41"),map:this.emeraldMaps.colorMap,bumpMap:this.emeraldMaps.bumpMap,bumpScale:.042,metalness:.34,roughness:.14,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:2+this.usageFrequency*1.1});this.physicalEmeraldCores.push(f),u.add(new q(d,f));let g=new Ne({color:new pe("#0ea856"),bumpMap:this.emeraldMaps.bumpMap,bumpScale:.018,metalness:.72,roughness:.08,clearcoat:1,envMapIntensity:2.6+this.usageFrequency*1});this.physicalEmeraldCores.push(g),(h?[.7,.48]:[.82,.62]).forEach((C,S)=>{let _=n*C,P=s*C,U=h?wo(_,P):Nu(_,P,Math.min(_,P)*.16),F=h?wo(_*.84,P*.86):Nu(_*.88,P*.88,Math.min(_,P)*.14);U.holes.push(F);let G=new Je(U,{depth:r*(.34+S*.08),bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:h?.008:.016,bevelThickness:h?.008:.014,curveSegments:4});G.translate(0,0,-r*(.17+S*.04)),u.add(new q(G,g))});let m=new Je(e,{depth:r,bevelEnabled:!0,bevelSegments:h?4:2,steps:1,bevelSize:o,bevelThickness:a,curveSegments:h?8:16});m.translate(0,0,-r*.5);let p=new Ne({color:new pe("#e8fff2"),transmission:.96,transparent:!1,opacity:1,ior:1.58,thickness:r*9.5,attenuationColor:new pe("#058840"),attenuationDistance:.58-this.spendDepth*.26,roughness:.025,metalness:0,clearcoat:1,clearcoatRoughness:.02,specularIntensity:1,specularColor:new pe("#ffffff"),bumpMap:this.emeraldMaps.bumpMap,bumpScale:.0018,envMapIntensity:2.8});this.physicalEmeraldShells.push(p),u.add(new q(m,p));let x=mr(e,n,s,16),v=new Yt({map:c,transparent:!0,depthWrite:!1,roughness:.2,metalness:.72,envMapIntensity:1.7}),y=new Yt({map:l,transparent:!0,depthWrite:!1,roughness:.2,metalness:.72,envMapIntensity:1.7}),M=r*.5+a+.003,E=new q(x,v);E.position.z=M,u.add(E);let A=new q(x.clone(),y);return A.position.z=-M,A.rotation.y=Math.PI,u.add(A),u}CreateCardObject(e,t){let n=t?2.125:3.37,s=t?3.37:2.125,r=Uu(e,this.cardholderName,t),o=Fu(e,this.cardholderName,t);if(this.disposableTextures.push(r,o),e.id==="gem-emerald"){let M=To(n,s,.145),E=To(n*.92,s*.92,.115);return this.BuildPhysicalEmeraldAssembly(M,E,n,s,.082,.024,.022,r,o,!1)}let a=new Ye,c=.145,l=.052,h=To(n,s,c),u=new Je(h,{depth:l,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.014,bevelThickness:.014,curveSegments:24});u.translate(0,0,-l*.5);let d=new pe(e.rimHex||"#9aa8ba"),f=new Ne({color:d,metalness:e.shaderFamily==="gemstone"?.55:.94,roughness:.22,clearcoat:e.shaderFamily==="gemstone"?1:.45,clearcoatRoughness:.1,iridescence:e.id==="metal-bismuth"||e.id==="gem-black-opal"?1:0,iridescenceIOR:1.45,iridescenceThicknessRange:[160,560],emissive:e.shaderFamily==="amber"?new pe(16730632):new pe(0),emissiveIntensity:e.shaderFamily==="amber"?.72:0});a.add(new q(u,f));let g=M=>{let E;return e.shaderFamily==="amber"?(E=_o(M),E.uniforms.uFlameIntensity.value=this.flameIntensity):e.shaderFamily==="metal"?E=Mo(e.shaderVariant,M):(E=So(e.shaderVariant,M),E.uniforms.uSpendDepth.value=this.spendDepth,E.uniforms.uUsageFrequency.value=this.usageFrequency),E},b=mr(h,n,s,24),m=g(r),p=g(o);this.activeShaders.push(m,p);let x=l*.5+.0155,v=new q(b,m);v.position.z=x,a.add(v);let y=new q(b.clone(),p);return y.position.z=-x,y.rotation.y=Math.PI,a.add(y),a}CreateCurrencyObject(e,t){let n=new Ye,s=new pe(e.rimHex),r=new Ne({color:s,metalness:e.meshType==="jade-coin"?.92:.96,roughness:.18,clearcoat:.65}),o=lc(e,!1),a=lc(e,!0);if(this.disposableTextures.push(o,a),e.meshType==="round-iridescent"||e.meshType==="round-bullion"){let h=e.meshType==="round-iridescent"?0:1,u=sv(1.46,.21,t?120:48,t?220:72);n.add(new q(u,r));let d=new It(1.46-.025,.038,12,t?80:36),f=new q(d,r);f.position.z=.21*.5-.008,n.add(f);let g=new q(d,r);g.position.z=-.21*.5+.008,n.add(g);let b=Xn(h,o),m=Xn(h,a);this.activeShaders.push(b,m);let p=new Gn(1.46-.015,t?80:36),x=new q(p,b);x.position.z=.21*.5+.003,n.add(x);let v=new q(p,m);if(v.position.z=-.21*.5-.003,v.rotation.y=Math.PI,n.add(v),t){let y=new Ne({color:h===1?15913858:16184302,metalness:.96,roughness:.1,clearcoat:.85,iridescence:h===0?1:0,iridescenceIOR:1.42,iridescenceThicknessRange:[180,580]});[1,-1].forEach(M=>{if(h===0){let E=rv(y);E.position.set(0,.08,M*(.21*.5+.026)),M<0&&(E.rotation.y=Math.PI),n.add(E);let A=new Ne({color:2025594,emissive:413480,emissiveIntensity:.62,metalness:.12,roughness:.06,clearcoat:1}),C=new ei(.062,0);[-.88,-.44,0,.44,Math.PI-.44,Math.PI,Math.PI+.44,Math.PI+.88].forEach(S=>{let _=new q(C,A);_.position.set(Math.cos(S)*1.22,Math.sin(S)*1.22,M*(.21*.5+.028)),_.scale.set(1,1,.55),n.add(_)})}else{let E=av(y);E.position.z=M*(.21*.5+.012),M<0&&(E.rotation.y=Math.PI),n.add(E)}})}}else if(e.meshType==="square-hole"){let u=iv(1.44,.41),d=new Je(u,{depth:.16,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.028,bevelThickness:.028,curveSegments:t?64:32});d.translate(0,0,-.16*.5),n.add(new q(d,r));let f=mr(u,1.44*2,1.44*2,t?64:32),g=Xn(2,o),b=Xn(2,a);this.activeShaders.push(g,b);let m=.16*.5+.03,p=new q(f,g);p.position.z=m,n.add(p);let x=new q(f.clone(),b);x.position.z=-m,x.rotation.y=Math.PI,n.add(x)}else if(e.meshType==="jade-coin"){let h=new mt(1.44,1.44,.19,t?80:36,1,!0);h.rotateX(Math.PI*.5),n.add(new q(h,r));let u=new It(1.44-.02,.042,12,t?72:32),d=new q(u,r);d.position.z=.19*.5-.01,n.add(d);let f=new q(u,r);f.position.z=-.19*.5+.01,n.add(f);let g=Xn(3,o),b=Xn(3,a);this.activeShaders.push(g,b);let m=new Gn(1.44-.02,t?72:32),p=new q(m,g);p.position.z=.19*.5+.004,n.add(p);let x=new q(m,b);x.position.z=-.19*.5-.004,x.rotation.y=Math.PI,n.add(x)}else if(e.meshType==="hex-chip"){let u=wo(1.92,2.68);if(e.gemChipVariant===1){let M=wo(1.4592,2.0904000000000003);return this.BuildPhysicalEmeraldAssembly(u,M,1.92,2.68,.2,.038,.034,o,a,!0)}let d=new Je(u,{depth:.2,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.04,bevelThickness:.036});d.translate(0,0,-.2*.5);let f=new Ne({color:s,metalness:e.gemChipVariant===0?.94:.72,roughness:.12,clearcoat:1,clearcoatRoughness:.08,iridescence:e.gemChipVariant===4?1:0,iridescenceIOR:1.45,iridescenceThicknessRange:[180,560]});n.add(new q(d,f));let g=mr(u,1.92,2.68,8),b=e.gemChipVariant!==void 0?e.gemChipVariant:1,m=oc(b,o),p=oc(b,a);this.activeShaders.push(m,p);let x=.2*.5+.038,v=new q(g,m);v.position.z=x,n.add(v);let y=new q(g.clone(),p);y.position.z=-x,y.rotation.y=Math.PI,n.add(y)}else{let c=e.meshType==="gold-bar-sovereign",l=c?1.54:1.58,h=c?2.94:3.16,u=c?.34:.14,f=To(l,h,c?.12:.04),g=new Je(f,{depth:u,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:c?.075:.025,bevelThickness:c?.065:.022,curveSegments:16});g.translate(0,0,-u*.5),n.add(new q(g,r));let b=mr(f,l,h,16),m=Xn(5,o),p=Xn(5,a);this.activeShaders.push(m,p);let x=u*.5+(c?.067:.024),v=new q(b,m);v.position.z=x,n.add(v);let y=new q(b.clone(),p);y.position.z=-x,y.rotation.y=Math.PI,n.add(y)}return n}UpdateCardholderName(e){this.cardholderName=e,this.viewMode==="single"&&this.activeEntry&&this.activeEntry.kind==="card"&&this.DisplayEntry(this.activeEntry)}SetPortrait(e){this.isPortrait=e,this.viewMode==="single"&&this.activeEntry&&this.activeEntry.kind==="card"&&this.DisplayEntry(this.activeEntry)}ToggleFlip(){this.targetYaw+=Math.PI}SetAutoSpin(e){this.autoSpin=e}SetFlameIntensity(e){this.flameIntensity=e,this.activeShaders.forEach(t=>{t.uniforms.uFlameIntensity&&(t.uniforms.uFlameIntensity.value=e)})}SetEmeraldReactivity(e,t){this.spendDepth=e,this.usageFrequency=t,this.activeShaders.forEach(n=>{n.uniforms.uSpendDepth&&(n.uniforms.uSpendDepth.value=e),n.uniforms.uUsageFrequency&&(n.uniforms.uUsageFrequency.value=t)}),this.physicalEmeraldShells.forEach(n=>{n.attenuationDistance=.58-e*.26}),this.physicalEmeraldCores.forEach(n=>{n.envMapIntensity=2+t*1.1})}TriggerCelebrationBurst(){this.burstAmount=1,this.viewMode==="single"&&(this.targetYaw+=Math.PI*2)}SetStageFraming(e,t){this.framingOffsetX=e||0,this.framingZoom=t||1}HandleResize(){let e=this.mountNode.getBoundingClientRect(),t=Math.max(e.width,160),n=Math.max(e.height,160);this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}Animate(){requestAnimationFrame(()=>this.Animate());let e=Math.min(this.clock.getDelta(),.05),t=this.clock.getElapsedTime();this.autoSpin&&!this.isDragging&&(this.targetYaw+=e*(this.viewMode==="vault"?.35:.72)),this.burstAmount>.001&&(this.burstAmount=Math.max(0,this.burstAmount-e*1.45));let n=this.camera.aspect<1.25?1.25/Math.max(this.camera.aspect,.56):1,s=this.targetCamZ*n*this.framingZoom;this.camera.position.x+=(this.framingOffsetX-this.camera.position.x)*Math.min(1,e*6),this.camera.position.z+=(s-this.camera.position.z)*Math.min(1,e*6),this.camera.position.y+=(this.targetCamY-this.camera.position.y)*Math.min(1,e*6),this.camera.lookAt(this.framingOffsetX,this.viewMode==="vault"?-.1:.18,0);let r=this.targetYaw+(this.isDragging?0:this.hoverYaw),o=this.targetPitch+(this.isDragging?0:this.hoverPitch);if(this.currentYaw+=(r-this.currentYaw)*Math.min(1,e*8),this.currentPitch+=(o-this.currentPitch)*Math.min(1,e*8),this.heroPivot.rotation.y=this.currentYaw,this.heroPivot.rotation.x=this.currentPitch,this.viewMode==="single"&&(this.heroPivot.position.y=.3+Math.sin(t*1.45)*.06),this.activeEntry&&this.activeEntry.shaderFamily==="amber"){let l=.85+.25*Math.sin(t*11.3)*Math.cos(t*6.7);this.accentPointLight.intensity=(2.8+this.flameIntensity*1.8)*l+this.burstAmount*3}else this.accentPointLight.intensity=2.6+this.burstAmount*3;for(let l of this.activeShaders)l.uniforms.uTime&&(l.uniforms.uTime.value=t),l.uniforms.uBurst&&(l.uniforms.uBurst.value=this.burstAmount);let a=this.particles.geometry.attributes.position,c=this.activeEntry&&this.activeEntry.shaderFamily==="amber"?.75*this.flameIntensity:.18;for(let l=0;l<this.particleSpeeds.length;l++){let h=a.getY(l)+e*this.particleSpeeds[l]*c;h>2.2&&(h=-1.6);let u=a.getX(l)+Math.sin(t*1.4+l)*e*.08;a.setXY(l,u,h)}a.needsUpdate=!0,this.renderer.render(this.scene,this.camera)}};var O1=[{id:"aurex-jade-coin",name:"Jade Coin",shortName:"Jade Coin",source:"AUREX",group:"aurex",kind:"coin",material:"Carved Imperial Jadeite",subtitle:"Pierced square-bore bi-disc \xB7 celadon veining & subsurface glow",accent:"#18c47a",swatch:"radial-gradient(circle at 32% 30%, #7cf5bf 0%, #18c47a 46%, #0b4a30 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.2,tag:"Unassigned"},{id:"aurex-gold-coin",name:"Gold Coin",shortName:"Gold Coin",source:"AUREX",group:"aurex",kind:"coin",material:"AU 999.9 \xB7 24K Proof",subtitle:"Radial-brushed proof gold strike with stepped bezel relief",accent:"#e5b94c",swatch:"conic-gradient(from 0deg, #8b6822, #ffe08a, #9c7524, #f5dc93, #7a5818, #e5b94c)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.2,tag:"Unassigned"},{id:"aurex-silver-bar",name:"Silver Bar",shortName:"Silver Bar",source:"AUREX",group:"aurex",kind:"bar",material:"AG 999.9 \xB7 Fine Silver",subtitle:"Brushed fine-silver bullion foil bar with milled edges",accent:"#c6cdd6",swatch:"linear-gradient(155deg, #f3f6fa 0%, #bcc5d0 42%, #677280 76%, #e4e9ef 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"},{id:"aurex-gold-bar",name:"Gold Bar",shortName:"Gold Bar",source:"AUREX",group:"aurex",kind:"bar",material:"AU 999.9 \xB7 24K Foil Bar",subtitle:"Stamped 24K gold foil bullion bar with specular luster",accent:"#e5b94c",swatch:"linear-gradient(155deg, #fff1b8 0%, #e5b94c 40%, #8f6314 74%, #f4cf6a 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"},{id:"aurex-platinum",name:"Platinum",shortName:"Platinum",source:"AUREX",group:"aurex",kind:"coin",material:"PT 999.5 \xB7 Proof / Assay Bar",subtitle:"Conical radial-brushed proof platinum strike (toggle Coin / Assay Bar)",accent:"#dce2e8",swatch:"conic-gradient(from 25deg, #7e8996, #ffffff, #98a2ae, #e9eef3, #6d7784, #dce2e8)",supportsPortrait:!1,supportsBarToggle:!0,defaultCamZ:5.3,tag:"Unassigned"},{id:"aurex-gold-card",name:"Radial Metal \u2014 Solar Gold",shortName:"Solar Gold",source:"AUREX",group:"aurex",kind:"card",material:"Spun-Metal Steel \xB7 Solar Gold",subtitle:"Conical radial-brushed landscape gold card with glowing curved light rings",accent:"#d8be6b",swatch:"conic-gradient(from 40deg, #3c3012, #f5dc82, #1e1808, #d8be6b, #5a4618, #ffeaa0, #3c3012)",supportsPortrait:!1,supportsBarToggle:!1,supportsCardVariant:!0,defaultCamZ:6.7,tag:"Unassigned"},{id:"vault-amber",name:"Amber",shortName:"Amber",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"Volumetric GLSL Fire",subtitle:"Charred obsidian core with live molten fire shader on card surface",accent:"#ff6a1a",swatch:"radial-gradient(circle at 22% 20%, #ff7b24 0%, #5e1704 48%, #0a0605 78%, #ff520d 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-cobalt",name:"Cobalt",shortName:"Cobalt",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"Element 27 \xB7 Co (58.933 u)",subtitle:"Ferromagnetic deep-cobalt alloy with conical radial sunburst sweep",accent:"#2f8cff",swatch:"conic-gradient(from 30deg, #0a2468, #2d8cff, #071949, #54b8ff, #0a2468)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-bismuth",name:"Bismuth",shortName:"Bismuth",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"Element 83 \xB7 Bi (208.98 u)",subtitle:"Stepped hopper crystal micro-normals & thin-film oxide iridescence",accent:"#b48bff",swatch:"linear-gradient(135deg, #27d3c3 0%, #7d5cff 38%, #e855a8 70%, #f5c962 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-black-opal",name:"Black Opal",shortName:"Black Opal",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"SiO\u2082\xB7nH\u2082O \xB7 Play-of-Color",subtitle:"Silky continuous iridescent spectral clouds beneath glassy black silica",accent:"#28f5d6",swatch:"radial-gradient(circle at 30% 35%, #20ffc8 0%, #0a141c 42%, #8338ec 74%, #06080c 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-jade-card",name:"Jade",shortName:"Jade Card",source:"PixelCoinVault",group:"vault-cards",kind:"card",material:"NaAlSi\u2082O\u2086 \xB7 Imperial Nephrite",subtitle:"Translucent subsurface celadon veining framed in 24K gold bevel",accent:"#47e39c",swatch:"radial-gradient(circle at 30% 30%, #8bf2bc 0%, #248056 50%, #0d3624 100%)",supportsPortrait:!0,supportsBarToggle:!1,defaultCamZ:7,tag:"Unassigned"},{id:"vault-square-hole",name:"Square-Hole Coin",shortName:"Square-Hole",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"Antique Brass \xB7 Pierced",subtitle:"Dynasty cash coin with true square center aperture & stippled field",accent:"#e3c068",swatch:"radial-gradient(circle, #06080b 24%, #8d6e26 26%, #e7cc7e 65%, #7d5d1a 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.5,tag:"Unassigned"},{id:"vault-jade-coin",name:"Jade Coin",shortName:"Jade Disc",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"Carved Nephrite \xB7 Gold Rim",subtitle:"Imperial jade disc coin with waxy subsurface glow & 24K gold collar",accent:"#35d48a",swatch:"radial-gradient(circle at 38% 34%, #82f0b4 0%, #1d8a56 54%, #0c472c 100%)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.5,tag:"Unassigned"},{id:"vault-fine-bullion",name:"Fine Bullion",shortName:"Fine Bullion",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"999.9 Concentric Brushed",subtitle:"Lathe-brushed bullion coin with 3D stepped diamond-cut pixel chevron",accent:"#e8c46a",swatch:"conic-gradient(from 0deg, #8b6822, #f5dc93, #967329, #f7e4a5, #7b5b1d, #e8c56d)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"},{id:"vault-iridescent",name:"Iridescent Coin",shortName:"Iridescent",source:"PixelCoinVault",group:"vault-coins",kind:"coin",material:"Holographic \xB7 8 Emerald Studs",subtitle:"120-flute reeded rim, diffraction mirror well & 8 inlaid emerald gems",accent:"#5ce8c6",swatch:"conic-gradient(from 40deg, #e5d8c5, #6cf5d4, #a78bfa, #f472b6, #fde08d, #e5d8c5)",supportsPortrait:!1,supportsBarToggle:!1,defaultCamZ:5.6,tag:"Unassigned"}];function cv(i,e){i.traverse(t=>{let n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let s of n)s&&s.isShaderMaterial&&s.uniforms&&!e.includes(s)&&e.push(s)})}function hv(i,e,t,n,s){let r=n/28;i.save(),i.translate(e,t),i.scale(r,r),i.fillStyle=s,i.beginPath(),i.moveTo(3,2),i.lineTo(17,2),i.lineTo(23,8),i.lineTo(23,14),i.lineTo(17,20),i.lineTo(11,20),i.lineTo(11,14),i.lineTo(15,14),i.lineTo(17,12),i.lineTo(17,10),i.lineTo(15,8),i.lineTo(9,8),i.lineTo(9,26),i.lineTo(3,26),i.closePath(),i.rect(13,22,6,4),i.fill(),i.restore()}function Hu(i,e,t,n,s={}){let r=s.lightInk!==!1,o=r?"rgba(248, 248, 250, 0.96)":"rgba(20, 20, 22, 0.92)",a=r?"rgba(248, 248, 250, 0.72)":"rgba(20, 20, 22, 0.65)",c=Math.round(e*.068),l=Math.round(t*.088);i.save(),i.shadowColor="rgba(0, 0, 0, 0.58)",i.shadowBlur=10,i.shadowOffsetY=2,hv(i,c,l,44,o),i.fillStyle=o,i.font='600 40px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',i.textBaseline="middle",i.textAlign="left",i.fillText("Pixel",c+58,l+23),i.fillStyle=a,i.font='500 28px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',i.textAlign="right",i.fillText(String(n||"Reserve"),e-c,l+23);let h=c,u=Math.round(t*.4),d=96,f=72;i.shadowBlur=6;let g=i.createLinearGradient(h,u,h+d,u+f);g.addColorStop(0,"#e8d8ad"),g.addColorStop(.5,"#b69856"),g.addColorStop(1,"#f3e5bf"),i.fillStyle=g,i.beginPath(),i.roundRect(h,u,d,f,12),i.fill(),i.shadowBlur=0,i.strokeStyle="rgba(35, 28, 12, 0.48)",i.lineWidth=2.5,i.strokeRect(h+18,u+16,d-36,f-32),i.beginPath(),i.moveTo(h,u+f*.5),i.lineTo(h+18,u+f*.5),i.moveTo(h+d-18,u+f*.5),i.lineTo(h+d,u+f*.5),i.moveTo(h+d*.5,u),i.lineTo(h+d*.5,u+16),i.moveTo(h+d*.5,u+f-16),i.lineTo(h+d*.5,u+f),i.stroke(),i.shadowBlur=12,i.fillStyle=o,i.font='500 38px "SF Mono", "JetBrains Mono", Menlo, monospace',i.textAlign="left",i.textBaseline="middle",i.fillText("PX  0428  9173  0061",c,Math.round(t*.72)),i.fillStyle=a,i.font='500 26px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',i.textAlign="left",i.fillText("Reserve member",c,t-l),i.textAlign="right",i.fillText("Series 01",e-c,t-l),i.restore()}function Bu(i,e=!1){let s=document.createElement("canvas");s.width=1024,s.height=646;let r=s.getContext("2d");r.clearRect(0,0,1024,646),e?(r.fillStyle="rgba(10, 10, 12, 0.86)",r.fillRect(0,Math.round(646*.14),1024,Math.round(646*.17)),r.fillStyle="rgba(248, 248, 250, 0.72)",r.font='500 26px "SF Mono", Menlo, monospace',r.textAlign="left",r.fillText("PX  0428  9173  0061",70,Math.round(646*.56)),r.fillStyle="rgba(248, 248, 250, 0.58)",r.font='500 24px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',r.fillText("Reserve member \xB7 Series 01",70,586),r.textAlign="right",r.fillText(String(i||"Reserve"),954,586)):Hu(r,1024,646,i);let o=new Tt(s);return o.colorSpace=ot,o.anisotropy=4,o.needsUpdate=!0,o}function Ou(i,e,t){let n=i*.5,s=e*.5,r=Math.min(t,n,s),o=new rt;return o.moveTo(-n+r,-s),o.lineTo(n-r,-s),o.quadraticCurveTo(n,-s,n,-s+r),o.lineTo(n,s-r),o.quadraticCurveTo(n,s,n-r,s),o.lineTo(-n+r,s),o.quadraticCurveTo(-n,s,-n,s-r),o.lineTo(-n,-s+r),o.quadraticCurveTo(-n,-s,-n+r,-s),o}function zu(i,e,t){let n=new zt(i,24),s=n.attributes.position,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++)r[o*2]=(s.getX(o)+e*.5)/e,r[o*2+1]=(s.getY(o)+t*.5)/t;return n.setAttribute("uv",new Et(r,2)),n}function uv(i,e,t){let o=Ou(3.37,2.125,.145),a=new Ye,c=new Je(o,{depth:.048,bevelEnabled:!0,bevelSegments:3,bevelSize:.012,bevelThickness:.012,curveSegments:16});c.translate(0,0,-.048*.5);let l=new Ne({color:14468214,metalness:.95,roughness:.22,clearcoat:.45});a.add(new q(c,l));function h(y){let M=document.createElement("canvas");M.width=1024,M.height=646;let E=M.getContext("2d"),A=E.createConicGradient(-.35,M.width/2,M.height/2);A.addColorStop(0,"#ebd892"),A.addColorStop(.18,"#a88c3c"),A.addColorStop(.38,"#cfb565"),A.addColorStop(.5,"#ebd892"),A.addColorStop(.68,"#a88c3c"),A.addColorStop(.86,"#cfb565"),A.addColorStop(1,"#ebd892"),E.fillStyle=A,E.fillRect(0,0,M.width,M.height);let C=19,S=()=>(C=C*1664525+1013904223>>>0,C/4294967296);for(let P=6;P<M.width*.7;P+=2.2){let U=.03+S()*.05;E.strokeStyle=S()>.5?`rgba(255,255,255,${U})`:`rgba(20,18,16,${U})`,E.lineWidth=1.2,E.beginPath(),E.arc(M.width/2,M.height/2,P,0,Math.PI*2),E.stroke()}y?(E.fillStyle="rgba(10, 10, 12, 0.88)",E.fillRect(0,Math.round(M.height*.14),M.width,Math.round(M.height*.17)),E.fillStyle="rgba(248, 248, 250, 0.82)",E.font='500 26px "SF Mono", Menlo, monospace',E.textAlign="left",E.fillText("PX  0428  9173  0061",70,Math.round(M.height*.56)),E.fillStyle="rgba(248, 248, 250, 0.72)",E.font='500 24px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',E.fillText("Reserve member \xB7 Series 01",70,M.height-60),E.textAlign="right",E.fillText(String(i||"Gold"),M.width-70,M.height-60)):Hu(E,M.width,M.height,i);let _=new Tt(M);return _.colorSpace=ot,_.anisotropy=4,e.push(_),_}let u=zu(o,3.37,2.125),d=h(!1),f=h(!0),g=y=>new Ne({map:y,metalness:.9,roughness:.28,clearcoat:.35,anisotropy:.95,anisotropyMap:hr(),bumpMap:ur(),bumpScale:.004}),b=.048*.5+.0135,m=new q(u,g(d));m.position.z=b,a.add(m);let p=new q(u.clone(),g(f));p.position.z=-b,p.rotation.y=Math.PI,a.add(p);let x=uo(16244628,!1);t.push(x);let v=new q(u.clone(),x);return v.position.z=b+.002,a.add(v),a}function gr(i,e,t,n,s){let r=Vt(i),o=t?2.125:3.37,a=t?3.37:2.125,c=.052,l=Ou(o,a,.145),h=new Ye,u=new Je(l,{depth:c,bevelEnabled:!0,bevelSegments:4,bevelSize:.014,bevelThickness:.014,curveSegments:24});u.translate(0,0,-c*.5);let d=new Ne({color:new pe(r.rimHex||"#9aa8ba"),metalness:r.shaderFamily==="gemstone"?.55:.94,roughness:.22,clearcoat:r.shaderFamily==="gemstone"?1:.45,clearcoatRoughness:.1,iridescence:r.id==="metal-bismuth"||r.id==="gem-black-opal"?1:0,iridescenceIOR:1.45,iridescenceThicknessRange:[160,560],emissive:r.shaderFamily==="amber"?new pe(16730632):new pe(0),emissiveIntensity:r.shaderFamily==="amber"?.72:0});h.add(new q(u,d));let f=Bu(e,!1),g=Bu(e,!0);n.push(f,g);let b=E=>{if(r.shaderFamily==="amber"){let C=_o(E);return C.uniforms.uFlameIntensity.value=1.12,C}if(r.shaderFamily==="metal")return Mo(r.shaderVariant,E);let A=So(r.shaderVariant,E);return A.uniforms.uSpendDepth.value=.58,A.uniforms.uUsageFrequency.value=.72,A},m=zu(l,o,a),p=b(f),x=b(g);s.push(p,x);let v=c*.5+.0155,y=new q(m,p);y.position.z=v,h.add(y);let M=new q(m.clone(),x);return M.position.z=-v,M.rotation.y=Math.PI,h.add(M),{group:h,isAmber:r.shaderFamily==="amber",accentHex:new pe(r.accentHex).getHex()}}function Gu(i,e,t=0){let n=new rt;if(!i)n.absarc(0,0,e,0,Math.PI*2,!1);else{let s=[[0,e],[.739*e,.68*e],[.739*e,-.68*e],[0,-e],[-.739*e,-.68*e],[-.739*e,.68*e]],r=e*.073;n.moveTo((s[5][0]+s[0][0])/2,(s[5][1]+s[0][1])/2);for(let o=0;o<6;o++){let a=s[o],c=s[(o+1)%6],l=s[(o+2)%6],h=c[0]-a[0],u=c[1]-a[1],d=l[0]-c[0],f=l[1]-c[1],g=Math.hypot(h,u)||1,b=Math.hypot(d,f)||1,m=c[0]-h/g*r,p=c[1]-u/g*r,x=c[0]+d/b*r,v=c[1]+f/b*r;n.lineTo(m,p),n.quadraticCurveTo(c[0],c[1],x,v)}n.closePath()}if(t>0){let s=new Ot;s.absarc(0,0,t,0,Math.PI*2,!0),n.holes.push(s)}return n}function dv(i,e){let t=new zt(i,72),n=t.attributes.position,s=t.attributes.uv,r=e*2;for(let o=0;o<n.count;o++)s.setXY(o,(n.getX(o)+e)/r,(n.getY(o)+e)/r);return s.needsUpdate=!0,t}function fv(i){let e=document.createElement("canvas");e.width=1024,e.height=64;let t=e.getContext("2d");for(let s=0;s<1024;s++){let r=Math.sin(s/1024*Math.PI*2*180)*.5+.5,o=Math.round(45+r*205);t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(s,0,1,64)}let n=new Tt(e);return n.wrapS=Xt,n.wrapT=Mn,i.push(n),n}function ku(i,e,t){let s=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");s.width=s.height=r.width=r.height=o.width=o.height=1024;let a=s.getContext("2d"),c=r.getContext("2d"),l=o.getContext("2d"),h=1024/316;a.save(),c.save(),l.save(),a.translate(1024/2,1024/2),a.scale(h,h),c.translate(1024/2,1024/2),c.scale(h,h),l.translate(1024/2,1024/2),l.scale(h,h),c.fillStyle="#505050",c.fillRect(-170,-170,340,340),l.fillStyle=i.shape==="jade"||i.shape==="gem"||i.shape==="opal"?"#262626":"#585858",l.fillRect(-170,-170,340,340);let u=4907+(i.index||0)*391,d=()=>(u=u*16807%2147483647,u/2147483647),f=Math.PI*2,g=i.shape==="hex",b=i.shape==="jade",m=i.shape==="gem",p=i.shape==="opal",{dark:x,mid:v,light:y,metal:M}=i,E=L=>Number(L||0).toLocaleString("en-US"),A=(L,O=-125,H=-135,Q=110,fe=145)=>{let Pe=a.createLinearGradient(O,H,Q,fe);return L.forEach((K,ie)=>Pe.addColorStop(ie/(L.length-1),K)),Pe},C=()=>{let L=[y,M,v,x,v,M,y,v,x,M,y],O=a.createConicGradient(-.8,0,0);return L.forEach((H,Q)=>O.addColorStop(Q/(L.length-1),H)),O},S=(L,O)=>{if(L.beginPath(),!g)L.arc(0,0,O,0,f);else{let H=[[0,-O],[.739*O,-.68*O],[.739*O,.68*O],[0,O],[-.739*O,.68*O],[-.739*O,-.68*O]];L.moveTo((H[5][0]+H[0][0])/2,(H[5][1]+H[0][1])/2);for(let Q=0;Q<6;Q++)L.arcTo(H[Q][0],H[Q][1],H[(Q+1)%6][0],H[(Q+1)%6][1],O*.073)}L.closePath()},_=(L,O,H=1,Q="#e6e6e6",fe="#181818")=>{S(a,L),a.strokeStyle=O,a.lineWidth=H,a.stroke(),S(c,L),c.strokeStyle=Q,c.lineWidth=H+.8,c.stroke(),S(l,L),l.strokeStyle=fe,l.lineWidth=H+.5,l.stroke()},P=(L,O,H,Q,fe=y)=>{a.font=`600 ${Q}px Arial, Helvetica, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillStyle="rgba(0,0,0,0.45)",a.fillText(L,O+.6,H+.9),a.fillStyle=fe,a.fillText(L,O,H),c.font=`600 ${Q}px Arial, Helvetica, sans-serif`,c.textAlign="center",c.textBaseline="middle",c.fillStyle="#efefef",c.fillText(L,O,H),l.font=`600 ${Q}px Arial, Helvetica, sans-serif`,l.textAlign="center",l.textBaseline="middle",l.fillStyle="#181818",l.fillText(L,O,H)},U=(L,O,H,Q,fe=!1)=>{[...L].forEach((Pe,K)=>{let ie=(K/(L.length-1)-.5)*Q;a.save(),c.save(),l.save(),a.rotate(H+(fe?-ie:ie)),a.translate(0,-O),c.rotate(H+(fe?-ie:ie)),c.translate(0,-O),l.rotate(H+(fe?-ie:ie)),l.translate(0,-O),fe&&(a.rotate(Math.PI),c.rotate(Math.PI),l.rotate(Math.PI)),P(Pe,0,0,11.6),a.restore(),c.restore(),l.restore()})},F=b?i.index===11?A(["#855d23","#ffedb4","#c89d4c","#f5d88f"]):A(["#646c72","#edf4ef","#929c9b","#e2e8e4"]):C();if(S(a,160),a.fillStyle=F,a.fill(),_(154,F,4,"#ffffff","#141414"),_(150,"#ffffff90",.8,"#dcdcdc","#181818"),S(a,148),a.fillStyle=A([y,M,v,x,v,M]),a.fill(),a.save(),S(a,147),a.clip(),a.globalAlpha=.34,a.fillStyle=C(),a.fillRect(-160,-160,320,320),a.globalAlpha=1,b){let L=a.createRadialGradient(-40,-60,8,0,0,157);L.addColorStop(0,M),L.addColorStop(.43,v),L.addColorStop(.84,x),L.addColorStop(1,M),a.fillStyle=L,a.fillRect(-160,-160,320,320);for(let O=0;O<120;O++){let H=d()*300-150,Q=d()*300-150,fe=8+d()*55,Pe=a.createRadialGradient(H,Q,0,H,Q,fe);Pe.addColorStop(0,d()>.5?"#b7ffca2a":"#00170f38"),Pe.addColorStop(1,"#ffffff00"),a.fillStyle=Pe,a.fillRect(H-fe,Q-fe,fe*2,fe*2)}for(let O=0;O<70;O++){let H=d()*300-150,Q=d()*300-150;a.beginPath(),a.moveTo(H,Q);for(let fe=0;fe<12;fe++)H+=d()*30-10,Q+=d()*27-12,a.lineTo(H,Q);a.strokeStyle=d()>.5?"#bcffda28":"#001b1332",a.lineWidth=d()*3.5,a.stroke()}}if(m||p){let L=p?["#4ce0b1","#864caf","#4785b9","#c76d9c","#d7ac55","#154951"]:[x,v,M,y,v];for(let O=0;O<4;O++){let H=122-O*30,Q=H-30,fe=32;for(let Pe=0;Pe<fe;Pe++){let K=Pe*f/fe,ie=f/fe,_e=(ke,X)=>[Math.cos(X)*ke,Math.sin(X)*ke],oe=_e(H,K),Ce=_e(H,K+ie),De=_e(Q,K+ie/2),Ie=_e(Q,K-ie/2);for(let ke of[[oe,Ce,De],[oe,De,Ie]]){a.beginPath(),c.beginPath(),l.beginPath(),ke.forEach(([re,$],ce)=>{ce?(a.lineTo(re,$),c.lineTo(re,$),l.lineTo(re,$)):(a.moveTo(re,$),c.moveTo(re,$),l.moveTo(re,$))}),a.closePath(),c.closePath(),l.closePath();let X=a.createLinearGradient(oe[0],oe[1],De[0],De[1]);X.addColorStop(0,L[Math.floor(d()*L.length)]),X.addColorStop(1,L[Math.floor(d()*L.length)]),a.globalAlpha=.56+d()*.42,a.fillStyle=X,a.fill(),a.strokeStyle="#ffffff44",a.lineWidth=.5,a.stroke();let ee=Math.round(68+d()*115);c.fillStyle=`rgb(${ee},${ee},${ee})`,c.fill(),c.strokeStyle="#f0f0f0",c.lineWidth=.6,c.stroke();let R=Math.round(16+d()*44);l.fillStyle=`rgb(${R},${R},${R})`,l.fill()}}}a.globalAlpha=1}if(!b)for(let L=5;L<148;L+=1){let O=d()*f,H=O+.6+d()*2.2;a.beginPath(),a.arc(0,0,L,O,H),a.strokeStyle=d()>.5?"#ffffff10":"#00000010",a.lineWidth=.35,a.stroke(),c.beginPath(),c.arc(0,0,L,O,H),c.strokeStyle=d()>.5?"#66666640":"#3a3a3a40",c.lineWidth=.35,c.stroke()}a.restore();let G=g?137:120;if(_(G+2,x,1.6,"#282828","#808080"),_(G,F,1.4,"#f0f0f0","#181818"),_(G-2,y,.55,"#d8d8d8","#222222"),g?(P("P I X E L",0,-112,12),P("S E R I E S   0 1",0,111,8.2),a.save(),c.save(),l.save(),a.translate(87,0),a.rotate(Math.PI/2),c.translate(87,0),c.rotate(Math.PI/2),l.translate(87,0),l.rotate(Math.PI/2),P(i.lot,0,0,8.5),a.restore(),c.restore(),l.restore()):(U("P I X E L   R E S E R V E",134,0,2.54),U("S E R I E S   \u2022   2 0 2 5",134,Math.PI,2.48,!0)),b){let L=A(["#52432b","#e8d8ad","#a8956c","#f9efd0"]);_(49,L,5.5,"#ffffff","#121212"),e?(P(i.lot,0,-82,10.5),P(i.mass,0,83,14.5)):(P(i.index===11?"JADEITE":"NEPHRITE",0,-82,11.2),P(E(i.value)+" PXC",0,83,17));for(let O=0;O<4;O++){let H=Math.PI/4+O*Math.PI/2;a.save(),c.save(),l.save(),a.translate(Math.cos(H)*88,Math.sin(H)*88),a.rotate(H),c.translate(Math.cos(H)*88,Math.sin(H)*88),c.rotate(H),l.translate(Math.cos(H)*88,Math.sin(H)*88),l.rotate(H),a.fillStyle=F,a.fillRect(-5,-1.2,10,2.4),c.fillStyle="#f8f8f8",c.fillRect(-5,-1.2,10,2.4),l.fillStyle="#141414",l.fillRect(-5,-1.2,10,2.4),a.restore(),c.restore(),l.restore()}}else if(e){for(let L=0;L<35;L++)a.save(),c.save(),a.rotate(L*f/35),c.rotate(L*f/35),a.beginPath(),a.ellipse(0,0,g?70:90,27,0,0,f),a.strokeStyle="#ffffff40",a.lineWidth=.5,a.stroke(),c.beginPath(),c.ellipse(0,0,g?70:90,27,0,0,f),c.strokeStyle="#c8c8c8",c.lineWidth=.6,c.stroke(),a.restore(),c.restore();P(i.lot,0,-25,13),P(i.mass,0,8,21),P(i.date,0,39,10),P("PX / 01",0,79,9.2)}else{let L=new Path2D("M3 2H17L23 8V14L17 20H11V14H15L17 12V10L15 8H9V26H3ZM13 22H19V26H13Z");a.save(),c.save(),l.save(),a.translate(-47,-75),a.scale(3.7,3.7),c.translate(-47,-75),c.scale(3.7,3.7),l.translate(-47,-75),l.scale(3.7,3.7),g&&(a.transform(1,0,-.08,1,0,0),c.transform(1,0,-.08,1,0,0),l.transform(1,0,-.08,1,0,0));let O=a.createLinearGradient(0,0,25,28);O.addColorStop(0,y),O.addColorStop(.43,M),O.addColorStop(.74,y),O.addColorStop(1,M),a.fillStyle=O,a.fill(L),a.strokeStyle="#ffffff90",a.lineWidth=.28,a.stroke(L),c.fillStyle="#ffffff",c.fill(L),l.fillStyle="#121212",l.fill(L),a.restore(),c.restore(),l.restore(),g&&(a.fillStyle=y,a.fillRect(-61,40,122,2.6),c.fillStyle="#ffffff",c.fillRect(-61,40,122,2.6),l.fillStyle="#141414",l.fillRect(-61,40,122,2.6)),P(E(i.value),0,61,i.value>=1e4?23:28),P("P X C",0,87,10.2)}a.restore(),c.restore(),l.restore();let V=new Tt(s);V.colorSpace=ot,V.anisotropy=4;let B=new Tt(r);B.anisotropy=4;let Z=new Tt(o);return Z.anisotropy=4,t.push(V,B,Z),{map:V,bumpMap:B,roughnessMap:Z}}function pv(i,e){let t=i.shape==="hex",n=i.shape==="jade",s=i.shape==="gem",r=i.shape==="opal",o=1.46,a=n?.41:0,c=n?.14:.16,l=.042,h=new Ye,u=Gu(t,o,a),d=n?i.index===11?14464082:12239813:i.index===0?12745566:i.index===1?14278630:i.index===6?15134196:i.index===8?7047588:i.index===9||i.index===10?14410730:13226715,f=new Je(u,{depth:c,bevelEnabled:!0,bevelSegments:5,bevelSize:l,bevelThickness:l,curveSegments:t?18:72});f.translate(0,0,-c*.5);let g=t?null:fv(e),b=new Ne({color:d,metalness:.96,roughness:i.index===6?.12:i.index===0?.24:.18,clearcoat:.35,bumpMap:g,bumpScale:g?.018:0});if(h.add(new q(f,b)),n){let A=new Ne({color:i.index===11?15254632:14542308,metalness:.98,roughness:.15,clearcoat:.5}),C=new It(o+l*.45,.042,20,84);h.add(new q(C,A));let S=new q(new It(a-l*.35,.038,20,64),A);h.add(S)}else if(!t){let A=new q(new It(o+l*.45,.034,16,84),b);h.add(A)}let m=dv(u,o),p=ku(i,!1,e),x=ku(i,!0,e),v=A=>new Ne({map:A.map,bumpMap:A.bumpMap,bumpScale:s||r?.028:n?.018:.024,roughnessMap:A.roughnessMap,metalness:n?.08:s?.24:r?.28:.94,roughness:n?.16:s||r?.1:.22,clearcoat:n||s||r?1:.35,clearcoatRoughness:n?.08:s||r?.04:.15,iridescence:r?1:i.index===9?.68:s?.32:0,iridescenceIOR:r?1.52:i.index===9?2.1:1.4,iridescenceThicknessRange:r?[180,620]:[140,460],sheen:n?.38:0,sheenColor:n?new pe(i.light):new pe(16777215)}),y=c*.5+l+.002,M=new q(m,v(p));M.position.z=y,h.add(M);let E=new q(m.clone(),v(x));return E.position.z=-y,E.rotation.y=Math.PI,h.add(E),{group:h,accentHex:new pe(i.light||"#ffffff").getHex()}}function mv(i,e){let t=!!e.portrait,n=!!e.asBar,s=!!e.verticalGold,r=e.reserveTierName||null,o=e.coinMeta||null,a=[],c=[],l={cardholderName:"PIXEL RESERVE",disposableTextures:c,activeShaders:a,flameIntensity:1.12,spendDepth:.58,usageFrequency:.72},h,u=!1,d=15060381,f=6.2;switch(i){case"pixel-coin-3d":{let g=pv(o||{index:0,name:"Copper",value:1,shape:"hex",dark:"#422019",mid:"#ac6651",light:"#ffd8c6",metal:"#ce8d78",mass:"29.60 g",date:"14 JAN 2025",lot:"CU-2501-A04"},c);h=g.group,d=g.accentHex,f=5.6;break}case"aurex-jade-coin":h=zi("JDC",!1,2.35),h.rotation.x=Math.PI/2,d=1623162,f=5.6;break;case"aurex-gold-coin":h=zi("GDM",!1,2.35),h.rotation.x=Math.PI/2,d=15055180,f=5.6;break;case"aurex-silver-bar":h=zi("SVM",!0,1.85),d=13028822,f=5.9;break;case"aurex-gold-bar":h=zi("GDM",!0,1.85),d=15055180,f=5.9;break;case"aurex-platinum":h=zi("PTM",n,n?1.85:2.35),n||(h.rotation.x=Math.PI/2),d=14476008,f=n?5.9:5.6;break;case"aurex-gold-card":{if(r&&!s)h=uv(r,c,a),d=14204523,f=6.2;else{let g=s?ec["aurum-vertical"]:ec["spun-metal"];h=Ru(g,s?"aurum-gold":"metal-gold",{revealed:!1,frozen:!1}).group,d=s?14263342:14204523,f=s?7.2:6.7}break}case"vault-amber":if(r){let g=gr("amber-ignition",r,t,c,a);h=g.group,u=g.isAmber,d=g.accentHex,f=6.2}else h=cn.prototype.CreateCardObject.call(l,Vt("amber-ignition"),t),u=!0,d=16738842,f=t?7.2:6.7;break;case"vault-cobalt":if(r){let g=gr("metal-cobalt",r,t,c,a);h=g.group,d=g.accentHex,f=6.2}else h=cn.prototype.CreateCardObject.call(l,Vt("metal-cobalt"),t),d=3116287,f=t?7.2:6.7;break;case"vault-bismuth":if(r){let g=gr("metal-bismuth",r,t,c,a);h=g.group,d=g.accentHex,f=6.2}else h=cn.prototype.CreateCardObject.call(l,Vt("metal-bismuth"),t),d=11832319,f=t?7.2:6.7;break;case"vault-black-opal":if(r){let g=gr("gem-black-opal",r,t,c,a);h=g.group,d=g.accentHex,f=6.2}else h=cn.prototype.CreateCardObject.call(l,Vt("gem-black-opal"),t),d=2684374,f=t?7.2:6.7;break;case"vault-jade-card":if(r){let g=gr("gem-jade",r,t,c,a);h=g.group,d=g.accentHex,f=6.2}else h=cn.prototype.CreateCardObject.call(l,Vt("gem-jade"),t),d=4711324,f=t?7.2:6.7;break;case"vault-square-hole":h=cn.prototype.CreateCurrencyObject.call(l,Vt("coin-square-hole"),!0),d=14925928,f=6.2;break;case"vault-jade-coin":h=cn.prototype.CreateCurrencyObject.call(l,Vt("coin-jade-disc"),!0),d=3527818,f=6.2;break;case"vault-fine-bullion":h=cn.prototype.CreateCurrencyObject.call(l,Vt("coin-bullion"),!0),d=15254634,f=6.2;break;case"vault-iridescent":h=cn.prototype.CreateCurrencyObject.call(l,Vt("coin-iridescent"),!0),d=6088902,f=6.2;break;default:h=zi("JDC",!1,2.35),d=1623162,f=4.9;break}return cv(h,a),{mesh:h,activeShaders:a,disposableTextures:c,isAmber:u,accentHex:d,defaultCamZ:f}}function z1(i,e="aurex-jade-coin",t={}){let n=!!t.transparent,s=t.interactive!==!1,r=!!t.fillFrame,o=t.idleMode==="sway"?"sway":"spin",a=new xn;a.background=n?null:new pe(723725);let c=new St(34,1,.1,80);c.position.set(0,0,6.2);let l=new Bi({antialias:!0,alpha:n,premultipliedAlpha:!0,powerPreference:"high-performance"});n&&(l.setClearColor(0,0),l.domElement.style.background="transparent"),l.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.toneMapping=wi,l.toneMappingExposure=1.16,l.outputColorSpace=ot,l.domElement.style.display="block",l.domElement.style.width="100%",l.domElement.style.height="100%",l.domElement.style.touchAction=s?"none":"pan-y",l.domElement.style.cursor=s?"grab":"default",l.domElement.style.pointerEvents=s?"auto":"none",i.innerHTML="",i.appendChild(l.domElement);let h=null;try{h=gu(l),a.environment=h}catch{h=null}let u=new si(15002356,.65);a.add(u);let d=new an(16777215,2.5);d.position.set(4.6,6.5,6),a.add(d);let f=new an(12375800,1.05);f.position.set(-5,-1.5,4),a.add(f);let g=new an(8970436,1.45);g.position.set(-4.5,3,-4.5),a.add(g);let b=new ii(1623162,3,16,1.4);b.position.set(0,-1.6,2),a.add(b);let m=new Ye;a.add(m);let p=e,x=!1,v=!1,y=!1,M=t.reserveTierName||null,E=t.coinMeta||null,A=!!t.autoSpin,C=null,S=!1,_=0,P=r?0:.28,U=r?0:-.06,F=P,G=U,V=6.2,B=6.2,Z=!1,L=0,O=0,H=new Tn,Q=new D;function fe(){if(!C||!C.mesh)return B;C.mesh.updateMatrixWorld(!0),H.setFromObject(C.mesh),H.getSize(Q);let R=Math.max(Q.x*.5,.5),re=Math.max(Q.y*.5,.5),$=Math.max(Q.z*.5,.02),ce=Math.tan(rr.degToRad(c.fov*.5)),le=Math.max(c.aspect,.5),Le=re/ce,ge=R/(ce*le);return Math.max(Le,ge)*1.008+$}function Pe(){if(S)return;let R=Math.max(i.clientWidth,1),re=Math.max(i.clientHeight,1);c.aspect=R/re,c.updateProjectionMatrix(),l.setSize(R,re,!1),r&&C&&(B=fe(),V=B,c.position.z=B)}function K(){if(C){m.remove(C.mesh),ac(C.mesh);for(let R of C.disposableTextures)try{R.dispose()}catch{}C=null}}function ie(R,re={}){if(!S){if(p=R||p,typeof re.portrait=="boolean"&&(x=re.portrait),typeof re.asBar=="boolean"&&(v=re.asBar),typeof re.verticalGold=="boolean"&&(y=re.verticalGold),re.reserveTierName!==void 0&&(M=re.reserveTierName),re.coinMeta!==void 0&&(E=re.coinMeta),K(),C=mv(p,{portrait:x,asBar:v,verticalGold:y,reserveTierName:M,coinMeta:E}),m.add(C.mesh),b.color.setHex(C.accentHex),g.color.setHex(C.isAmber?16742958:10872530),B=r?fe():C.defaultCamZ,V=B,r)c.position.z=B;else{let $=c.aspect<1.25?1.25/Math.max(c.aspect,.58):1;c.position.z=V*$}if(re.resetAngle!==!1){let $=o==="sway"||r?0:.22,ce=o==="sway"||r?0:-.05;P=$,U=ce,F=$,G=ce}}}let _e=R=>{Z=!0,L=R.clientX,O=R.clientY,l.domElement.style.cursor="grabbing";try{l.domElement.setPointerCapture(R.pointerId)}catch{}},oe=R=>{if(!Z)return;let re=R.clientX-L,$=R.clientY-O;L=R.clientX,O=R.clientY,P+=re*.011,U=Math.max(-1.15,Math.min(1.15,U+$*.009))},Ce=()=>{Z=!1,l.domElement.style.cursor="grab"},De=R=>{R.preventDefault(),V=Math.max(3.2,Math.min(10.5,V+R.deltaY*.0045))},Ie=()=>{P=r?0:.24,U=r?0:-.05,V=B};s&&(l.domElement.addEventListener("pointerdown",_e),l.domElement.addEventListener("pointermove",oe),l.domElement.addEventListener("pointerup",Ce),l.domElement.addEventListener("pointercancel",Ce),r||l.domElement.addEventListener("wheel",De,{passive:!1}),l.domElement.addEventListener("dblclick",Ie));let ke=typeof ResizeObserver<"u"?new ResizeObserver(Pe):null;ke&&ke.observe(i),window.addEventListener("resize",Pe),Pe(),ie(e,{portrait:x,asBar:v});let X=new ri;function ee(){if(S)return;_=requestAnimationFrame(ee);let R=Math.min(X.getDelta(),.05),re=X.getElapsedTime();if(o==="sway"){let $=Math.PI*2/5.4,ce=Math.sin(re*$)*.2,le=Math.sin(re*$*.5)*.035,Le=Math.sin(re*$)*.06;m.rotation.y=ce,m.rotation.x=le,m.position.y=Le,F=ce,G=le}else A&&!Z&&(P+=R*.58),F+=(P-F)*Math.min(1,R*8.5),G+=(U-G)*Math.min(1,R*8.5),m.rotation.y=F,m.rotation.x=G,m.position.y=r?0:Math.sin(re*(Math.PI*2/5.4))*.055;if(r){let $=Math.abs(Math.sin(F))*1.95+Math.abs(Math.sin(G))*1.25,ce=B+$;c.position.z+=(ce-c.position.z)*Math.min(1,R*10)}else{let $=c.aspect<1.25?1.25/Math.max(c.aspect,.58):1,ce=V*$;c.position.z+=(ce-c.position.z)*Math.min(1,R*6.5)}if(c.lookAt(0,0,0),C){if(C.isAmber){let $=.86+.16*Math.sin(re*10.7)*Math.cos(re*6.3);b.intensity=2.6*$}else b.intensity=2.85;for(let $ of C.activeShaders)$.uniforms.uTime&&($.uniforms.uTime.value=re),$.uniforms.uViewTime&&($.uniforms.uViewTime.value=re),$.uniforms.uTilt&&$.uniforms.uTilt.value.set(F,G),$.uniforms.uBurst&&($.uniforms.uBurst.value=0),$.uniforms.uHover&&($.uniforms.uHover.value=Z?1:.4)}l.render(a,c)}return ee(),{setAsset:ie,flip(){P+=Math.PI},setAutoSpin(R){A=!!R},setPortrait(R){x=!!R,ie(p,{portrait:x,resetAngle:!1})},setBarMode(R){v=!!R,ie(p,{asBar:v,resetAngle:!1})},setVerticalGold(R){y=!!R,ie(p,{verticalGold:y,resetAngle:!0})},resetView(){P=r?0:.24,U=r?0:-.05,V=B},dispose(){S=!0,cancelAnimationFrame(_),ke&&ke.disconnect(),window.removeEventListener("resize",Pe),K(),h&&h.dispose(),l.dispose(),l.domElement.remove()}}}function Vi(i,e,t="#e8c97a",n=[]){let s=document.createElement("canvas");s.width=256,s.height=72;let r=s.getContext("2d");r.fillStyle="rgba(12, 13, 16, 0.90)",r.fillRect(0,0,s.width,s.height),r.strokeStyle="rgba(255, 255, 255, 0.14)",r.lineWidth=2,r.strokeRect(2,2,s.width-4,s.height-4),r.fillStyle="#f2f2f5",r.font='600 22px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(String(i).slice(0,14),128,25),r.fillStyle=t,r.font='600 18px "SF Mono", Menlo, monospace',r.fillText(String(e).slice(0,16),128,52);let o=new Tt(s);o.colorSpace=ot,o.anisotropy=4,n.push(o);let a=new Ht({map:o,transparent:!0}),c=new q(new Qt(.92,.26),a);return c.rotation.x=-Math.PI*.34,c}function Ro(i,e){let t=new Ye,n=new Ne({color:1382172,metalness:.72,roughness:.36,clearcoat:.2}),s=new Ne({color:13216616,metalness:.94,roughness:.24}),r=new Yt({color:855827,metalness:.05,roughness:.92}),o=new q(new yt(i,.16,e),n);o.position.y=-.08,t.add(o);let a=new q(new yt(i-.18,.03,e-.18),r);a.position.y=.015,t.add(a);let c=.1,l=.055,h=new q(new yt(i,c,l),s);h.position.set(0,.04,e*.5-l*.5);let u=h.clone();u.position.z=-e*.5+l*.5;let d=new q(new yt(l,c,e),s);d.position.set(-i*.5+l*.5,.04,0);let f=d.clone();return f.position.x=i*.5-l*.5,t.add(h,u,d,f),t}function gv(i,e,t){let n=i==="hex",r=Gu(n,e,i==="jade"?e*.28:0),o=new Je(r,{depth:t,bevelEnabled:!0,bevelSegments:2,bevelSize:.014,bevelThickness:.012,curveSegments:n?10:32});return o.rotateX(-Math.PI*.5),o}function vv(i,e,t){let n=e.coins||[],s=e.counts||[],r=[[3,1,0,6,7,8],[2,11,4,5,9,10]];i.add(Ro(7.6,3.65));let o=new Yt({color:1974827,metalness:.55,roughness:.45}),a=new Ne({color:9402955,metalness:.85,roughness:.3}),c=new mt(.45,.47,.03,32),l=new It(.45,.014,10,36);l.rotateX(Math.PI*.5);let h=new Map,u=g=>{let b=g==="hex"?"hex":g==="jade"?"jade":"round";return h.has(b)||h.set(b,gv(b,.34,.048)),h.get(b)},d=1.18,f=[-.88,.84];return r.forEach((g,b)=>{g.forEach((m,p)=>{let x=n[m];if(!x)return;let v=Math.max(0,Math.floor(Number(s[m])||0)),y=(p-2.5)*d,M=f[b],E=new q(c,o);E.position.set(y,.03,M),i.add(E);let A=new q(l,a);if(A.position.set(y,.048,M),i.add(A),v>0){let _=x.shape==="jade",P=x.shape==="gem",U=x.shape==="opal",F=x.shape==="holo",G=new Ne({color:new pe(x.mid||x.metal||"#cccccc"),metalness:_?.14:P?.38:U?.32:.96,roughness:_?.18:P||U?.1:.2,clearcoat:_||P||U||F?1:.35,clearcoatRoughness:.08,iridescence:U||F?1:P?.38:0,iridescenceIOR:U?1.52:F?1.45:1.38,iridescenceThicknessRange:U||F?[160,620]:[140,420],emissive:new pe(x.dark||"#000000"),emissiveIntensity:.22}),V=u(x.shape),B=.072,Z=Math.min(v,24);if(Z<=12)for(let L=0;L<Z;L++){let O=new q(V,G);O.position.set(y+Math.sin(L*2.4+m)*.012,.056+L*B,M+Math.cos(L*1.9+m)*.012),O.rotation.y=L*.21+m*.5,i.add(O)}else{let L=Math.ceil(Z*.55),O=Z-L;for(let H=0;H<L;H++){let Q=new q(V,G);Q.position.set(y-.16+Math.sin(H*2.1)*.008,.056+H*B,M-.06),Q.rotation.y=H*.18,i.add(Q)}for(let H=0;H<O;H++){let Q=new q(V,G);Q.position.set(y+.17+Math.cos(H*1.7)*.008,.056+H*B,M+.08),Q.rotation.y=H*.23+.4,i.add(Q)}}}let C=v>=1e3?`${(v/1e3).toFixed(1)}k`:`\xD7${v}`,S=Vi(x.name,C,x.light||"#e8c97a",t);S.position.set(y,.16,M+.62),i.add(S)})}),{camZ:7.6,targetY:.35}}function xv(i,e,t){let n=e.items||[],s=Math.max(1,Math.min(4,n.length||4)),r=Math.max(1,Math.ceil(n.length/s)),o=Math.max(5.8,s*1.55+.8),a=Math.max(2.6,r*1.65+.7);if(i.add(Ro(o,a)),!n.length){let c=Vi("Stock Bay Empty","Buy in Market","#9ea6b3",t);return c.position.set(0,.25,.4),i.add(c),{camZ:6.4,targetY:.2}}return n.forEach((c,l)=>{let h=l%s,u=Math.floor(l/s),d=(h-(s-1)*.5)*1.55,f=(u-(r-1)*.5)*1.65-.12,g=Math.max(1,Number(c.qty)||1),b=Math.max(1,Math.min(6,Math.ceil(Math.log10(g+1)*2.2))),m=new Ne({color:new pe(c.color||"#9aa3ae"),metalness:c.type==="glass"?.08:c.type==="rubber"||c.type==="pellets"||c.type==="leather"?.12:.86,roughness:c.type==="glass"?.08:c.type==="rubber"?.82:c.type==="leather"?.65:.26,transmission:c.type==="glass"?.68:0,transparent:c.type==="glass",opacity:c.type==="glass"?.62:1,clearcoat:c.type==="glass"||c.type==="carbon"?.9:.2});if(c.type==="rods"||c.type==="carbon"||c.type==="leather"){let v=new mt(.11,.11,.92,20);v.rotateZ(Math.PI*.5);for(let y=0;y<b;y++){let M=y<3?0:y<5?1:2,E=y<3?y:y<5?y-3:0,A=M===0?(E-1)*.24:M===1?(E-.5)*.24:0,C=new q(v,m);C.position.set(d,.14+M*.19,f+A),i.add(C)}}else if(c.type==="drum"||c.type==="wire"){let v=new mt(.24,.24,.56,24),y=Math.min(b,4);for(let M=0;M<y;M++){let E=new q(v,m),A=(M%2-(y>1?.5:0))*.52,C=(Math.floor(M/2)-(y>2?.5:0))*.52;E.position.set(d+A,.31,f+C),i.add(E)}}else if(c.type==="disc"||c.type==="rubber"){let v=new It(.28,c.type==="rubber"?.11:.08,14,32);v.rotateX(Math.PI*.5);for(let y=0;y<b;y++){let M=new q(v,m);M.position.set(d,.13+y*(c.type==="rubber"?.17:.11),f),i.add(M)}}else if(c.type==="glass"){let v=new yt(.86,.72,.05);for(let y=0;y<Math.min(b,5);y++){let M=new q(v,m);M.position.set(d,.4,f-.25+y*.13),M.rotation.x=-.14,i.add(M)}}else if(c.type==="sheet"){let v=new yt(.92,.06,.68);for(let y=0;y<b;y++){let M=new q(v,m);M.position.set(d,.06+y*.08,f),i.add(M)}}else{let v=new yt(.82,.17,.38);for(let y=0;y<b;y++){let M=Math.floor(y/2),E=y%2,A=new q(v,m);A.position.set(d,.12+M*.19,f+(E-.5)*.42),i.add(A)}}let p=`${g>=1e3?`${(g/1e3).toFixed(1)}k`:g} ${c.unit||""}`.trim(),x=Vi(c.name,p,c.color||"#d5dce4",t);x.position.set(d,.16,f+.62),i.add(x)}),{camZ:Math.max(6.8,o*.96),targetY:.35}}function yv(i,e,t){let n=e.items||[],s=Math.max(1,Math.min(4,n.length||4)),r=Math.max(1,Math.ceil(n.length/s)),o=Math.max(5.6,s*1.48+.9),a=Math.max(2.4,r*1.55+.6);if(i.add(Ro(o,a)),!n.length){let f=Vi("Paint Cabinet Empty","Buy in Market","#9ea6b3",t);return f.position.set(0,.25,.4),i.add(f),{camZ:6.2,targetY:.2}}let c=new Ne({color:13358044,metalness:.95,roughness:.2}),l=new mt(.24,.24,.46,28),h=new mt(.245,.245,.26,28),u=new It(.235,.018,10,28);u.rotateX(Math.PI*.5);let d=new mt(.22,.22,.04,28);return n.forEach((f,g)=>{let b=g%s,m=Math.floor(g/s),p=(b-(s-1)*.5)*1.48,x=(m-(r-1)*.5)*1.55-.1,v=Math.max(1,Number(f.qty)||1),y=Math.max(1,Math.min(6,Math.ceil(v/6))),M=f.id==="aurora",E=new Ne({color:new pe(f.color||"#888888"),metalness:M?.55:.35,roughness:.12,clearcoat:1,clearcoatRoughness:.04,iridescence:M?1:0,iridescenceIOR:1.48,iridescenceThicknessRange:[180,580]});for(let C=0;C<y;C++){let S=Math.floor(C/2),_=C%2,P=new Ye;P.add(new q(l,c)),P.add(new q(h,E));let U=new q(u,c);U.position.y=.23;let F=U.clone();F.position.y=-.22;let G=new q(d,E);G.position.y=.225,P.add(U,F,G);let V=y===1?0:(_-.5)*.54;P.position.set(p+V,.26+S*.48,x),i.add(P)}let A=Vi(f.name,`${v} L`,f.color||"#e5cd9d",t);A.position.set(p,.16,x+.56),i.add(A)}),{camZ:Math.max(6.4,o*.94),targetY:.4}}function bv(i,e,t){let n=e.items||[],s=Math.max(1,Math.min(4,n.length||4)),r=Math.max(5.6,s*1.45+.8);if(i.add(Ro(r,2.5)),!n.length){let a=Vi("Livery Rack Empty","Buy in Market","#9ea6b3",t);return a.position.set(0,.25,.4),i.add(a),{camZ:6.2,targetY:.2}}let o=new Yt({color:3880236,roughness:.85,metalness:.1});return n.forEach((a,c)=>{let l=(c-(s-1)*.5)*1.45,h=Math.max(1,Number(a.qty)||1),u=Math.max(1,Math.min(3,h)),d=new Ne({color:new pe(a.color||"#444444"),metalness:a.id==="pulse"?.5:.25,roughness:.22,clearcoat:.85,iridescence:a.id==="pulse"?1:0}),f=new Ne({color:new pe(a.stripe||"#eeeeee"),metalness:.35,roughness:.2,clearcoat:.9});for(let b=0;b<u;b++){let m=new Ye,p=new q(new mt(.18,.18,.96,28),d);p.rotation.z=Math.PI*.5;let x=new q(new mt(.184,.184,.14,28),f);x.rotation.z=Math.PI*.5;let v=new q(new mt(.09,.09,1.02,20),o);v.rotation.z=Math.PI*.5,m.add(p,x,v),m.position.set(l,.21+b*.38,-.1),i.add(m)}let g=Vi(a.name,`${h} kit${h===1?"":"s"}`,a.stripe||"#e5cd9d",t);g.position.set(l,.16,.62),i.add(g)}),{camZ:Math.max(6.2,r*.92),targetY:.35}}function G1(i,e=0,t={}){let n=new xn;n.background=null;let s=new St(34,1,.1,80),r=new Bi({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});r.setClearColor(0,0),r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.toneMapping=wi,r.toneMappingExposure=1.18,r.outputColorSpace=ot,r.domElement.style.display="block",r.domElement.style.width="100%",r.domElement.style.height="100%",r.domElement.style.touchAction="none",r.domElement.style.cursor="grab",i.innerHTML="",i.appendChild(r.domElement);let o=new Pn(r),a=o.fromScene(new RoomEnvironment,.04).texture;n.environment=a,o.dispose(),n.add(new si(14279148,.72));let c=new an(16774366,2.4);c.position.set(4,8,6),n.add(c);let l=new an(10143487,1.3);l.position.set(-5,4,-5),n.add(l);let h=new ii(16764806,1.9,18);h.position.set(0,3.2,4),n.add(h);let u=new Ye;n.add(u);let d=[],f=e===0?vv(u,t,d):e===1?xv(u,t,d):e===2?yv(u,t,d):bv(u,t,d),g=!1,b=0,m=.22,p=.56,x=m,v=p,y=f.camZ,M=y,E=f.camZ,A=f.targetY,C=!1,S=0,_=0;function P(){if(g)return;let H=Math.max(i.clientWidth,1),Q=Math.max(i.clientHeight,1);s.aspect=H/Q,s.updateProjectionMatrix(),r.setSize(H,Q,!1)}let U=H=>{C=!0,S=H.clientX,_=H.clientY,r.domElement.style.cursor="grabbing";try{r.domElement.setPointerCapture(H.pointerId)}catch{}},F=H=>{C&&(m-=(H.clientX-S)*.009,p=Math.max(.24,Math.min(1.28,p+(H.clientY-_)*.007)),S=H.clientX,_=H.clientY)},G=()=>{C=!1,r.domElement.style.cursor="grab"},V=H=>{H.preventDefault(),y=Math.max(3.6,Math.min(14.5,y+H.deltaY*.006))},B=()=>{m=.22,p=.56,y=E};r.domElement.addEventListener("pointerdown",U),r.domElement.addEventListener("pointermove",F),r.domElement.addEventListener("pointerup",G),r.domElement.addEventListener("pointercancel",G),r.domElement.addEventListener("wheel",V,{passive:!1}),r.domElement.addEventListener("dblclick",B);let Z=typeof ResizeObserver<"u"?new ResizeObserver(P):null;Z&&Z.observe(i),window.addEventListener("resize",P),P();let L=new ri;function O(){if(g)return;b=requestAnimationFrame(O);let H=Math.min(L.getDelta(),.05);x+=(m-x)*Math.min(1,H*8),v+=(p-v)*Math.min(1,H*8),M+=(y-M)*Math.min(1,H*8);let Q=s.aspect<1.35?1.35/Math.max(s.aspect,.72):1,fe=M*Q,Pe=Math.sin(v)*fe,K=Math.cos(v)*fe;s.position.set(Math.sin(x)*K,Pe+A,Math.cos(x)*K),s.lookAt(0,A,0),r.render(n,s)}return O(),{resetView(){m=.22,p=.56,y=E},dispose(){g=!0,cancelAnimationFrame(b),Z&&Z.disconnect(),window.removeEventListener("resize",P),ac(u);for(let H of d)try{H.dispose()}catch{}a&&a.dispose(),r.dispose(),r.domElement.remove()}}}export{O1 as RESERVE_ASSET_CATALOG,z1 as mountReserveStage,G1 as mountReserveVaultScene};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
