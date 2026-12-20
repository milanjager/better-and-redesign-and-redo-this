(()=>{var zl="170";var fu=0,gc=1,pu=2;var Lh=1,Ol=2,wi=3,Gi=0,Ue=1,ye=2,ui=0,Hi=1,Xe=2,xc=3,_c=4,mu=5,sn=100,gu=101,xu=102,_u=103,vu=104,yu=200,Mu=201,Su=202,Eu=203,uo=204,fo=205,bu=206,wu=207,Tu=208,Au=209,Ru=210,Cu=211,Pu=212,Iu=213,Lu=214,po=0,mo=1,go=2,Vn=3,xo=4,_o=5,vo=6,yo=7,Dh=0,Du=1,Uu=2,Vi=0,Fl=1,kl=2,Hl=3,Vs=4,Nu=5,Vl=6,Gl=7;var Uh=300,Gn=301,Wn=302,Mo=303,So=304,sa=306,Xn=1e3,on=1001,Eo=1002,We=1003,Bu=1004;var $s=1005;var ci=1006,Ia=1007;var ln=1008;var Ci=1009,Nh=1010,Bh=1011,As=1012,Wl=1013,cn=1014,hi=1015,si=1016,Xl=1017,Yl=1018,Yn=1020,zh=35902,Oh=1021,Fh=1022,ei=1023,kh=1024,Hh=1025,Fn=1026,qn=1027,ql=1028,$l=1029,Vh=1030,Zl=1031;var Kl=1033,br=33776,wr=33777,Tr=33778,Ar=33779,bo=35840,wo=35841,To=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Io=37808,Lo=37809,Do=37810,Uo=37811,No=37812,Bo=37813,zo=37814,Oo=37815,Fo=37816,ko=37817,Ho=37818,Vo=37819,Go=37820,Wo=37821,Rr=36492,Xo=36494,Yo=36495,Gh=36283,qo=36284,$o=36285,Zo=36286;var Cr=2300,Ko=2301,La=2302,vc=2400,yc=2401,Mc=2402;var zu=3200,Ou=3201;var Wh=0,Fu=1,li="",Ee="srgb",is="srgb-linear",ra="linear",ne="srgb";var Mn=7680;var Sc=519,ku=512,Hu=513,Vu=514,Xh=515,Gu=516,Wu=517,Xu=518,Yu=519,Ec=35044;var bc="300 es",Ai=2e3,Pr=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wc=1234567,Ms=Math.PI/180,$n=180/Math.PI;function xn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Le[s&255]+Le[s>>8&255]+Le[s>>16&255]+Le[s>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function Ae(s,t,e){return Math.max(t,Math.min(e,s))}function Jl(s,t){return(s%t+t)%t}function qu(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function $u(s,t,e){return s!==t?(e-s)/(t-s):0}function Ss(s,t,e){return(1-e)*s+e*t}function Zu(s,t,e,i){return Ss(s,t,1-Math.exp(-e*i))}function Ku(s,t=1){return t-Math.abs(Jl(s,t*2)-t)}function Ju(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Qu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ju(s,t){return s+Math.floor(Math.random()*(t-s+1))}function td(s,t){return s+Math.random()*(t-s)}function ed(s){return s*(.5-Math.random())}function id(s){s!==void 0&&(wc=s);let t=wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nd(s){return s*Ms}function sd(s){return s*$n}function rd(s){return(s&s-1)===0&&s!==0}function ad(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function od(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ld(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Me={DEG2RAD:Ms,RAD2DEG:$n,generateUUID:xn,clamp:Ae,euclideanModulo:Jl,mapLinear:qu,inverseLerp:$u,lerp:Ss,damp:Zu,pingpong:Ku,smoothstep:Ju,smootherstep:Qu,randInt:ju,randFloat:td,randFloatSpread:ed,seededRandom:id,degToRad:nd,radToDeg:sd,isPowerOfTwo:rd,ceilPowerOfTwo:ad,floorPowerOfTwo:od,setQuaternionFromProperEuler:ld,normalize:Be,denormalize:Bn},nt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class s{constructor(t,e,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],E=n[1],M=n[4],y=n[7],I=n[2],T=n[5],b=n[8];return r[0]=a*x+o*E+l*I,r[3]=a*g+o*M+l*T,r[6]=a*p+o*y+l*b,r[1]=c*x+h*E+d*I,r[4]=c*g+h*M+d*T,r[7]=c*p+h*y+d*b,r[2]=u*x+f*E+m*I,r[5]=u*g+f*M+m*T,r[8]=u*p+f*y+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Da=new Xt;function Yh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cd(){let s=Ir("canvas");return s.style.display="block",s}var Tc={};function vs(s){s in Tc||(Tc[s]=!0,console.warn(s))}function hd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function ud(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function dd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?ra:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function kn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ac=[.64,.33,.3,.6,.15,.06],Rc=[.2126,.7152,.0722],Cc=[.3127,.329],Pc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[is]:{primaries:Ac,whitePoint:Cc,transfer:ra,toXYZ:Pc,fromXYZ:Ic,luminanceCoefficients:Rc,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:Ac,whitePoint:Cc,transfer:ne,toXYZ:Pc,fromXYZ:Ic,luminanceCoefficients:Rc,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}});var Sn,Jo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Sn===void 0&&(Sn=Ir("canvas")),Sn.width=t.width,Sn.height=t.height;let i=Sn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Sn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ri(e[i]/255)*255):e[i]=Ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,Lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ua(n[a].image)):r.push(Ua(n[a]))}else r=Ua(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ua(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pd=0,ke=class s extends Wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=on,n=on,r=ci,a=ln,o=ei,l=Ci,c=s.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=xn(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Uh;ke.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,I=(p+1)/2,T=(h+u)/4,b=(d+x)/4,A=(m+g)/4;return M>y&&M>I?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=T/i,r=b/i):y>I?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=T/n,r=A/n):I<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(I),i=b/r,n=A/r),this.set(i,n,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(d-x)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends Wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ke(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Lr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends Qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Dr=class extends ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-o,p=l*u+c*f+h*m+d*x,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),T=Math.atan2(I,p*E);g=Math.sin(g*T)/I,o=Math.sin(o*T)/I}let y=o*E;if(l=l*g+u*y,c=c*g+f*y,h=h*g+m*y,d=d*g+x*y,g===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new C,Lc=new Xi,Pi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qe):Qe.fromBufferAttribute(r,a),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zs.copy(i.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Ks.subVectors(this.max,us),En.subVectors(t.a,us),bn.subVectors(t.b,us),wn.subVectors(t.c,us),Ni.subVectors(bn,En),Bi.subVectors(wn,bn),Ki.subVectors(En,wn);let e=[0,-Ni.z,Ni.y,0,-Bi.z,Bi.y,0,-Ki.z,Ki.y,Ni.z,0,-Ni.x,Bi.z,0,-Bi.x,Ki.z,0,-Ki.x,-Ni.y,Ni.x,0,-Bi.y,Bi.x,0,-Ki.y,Ki.x,0];return!Ba(e,En,bn,wn,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,En,bn,wn,Ks))?!1:(Js.crossVectors(Ni,Bi),e=[Js.x,Js.y,Js.z],Ba(e,En,bn,wn,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new C,new C,new C,new C,new C,new C,new C,new C],Qe=new C,Zs=new Pi,En=new C,bn=new C,wn=new C,Ni=new C,Bi=new C,Ki=new C,us=new C,Ks=new C,Js=new C,Ji=new C;function Ba(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ji.fromArray(s,r);let o=n.x*Math.abs(Ji.x)+n.y*Math.abs(Ji.y)+n.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var md=new Pi,ds=new C,za=new C,Ii=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):md.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ds,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(za)),this.expandByPoint(ds.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new C,Oa=new C,Qs=new C,zi=new C,Fa=new C,js=new C,ka=new C,Rs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Oa.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Oa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qs),o=zi.dot(this.direction),l=-zi.dot(Qs),c=zi.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Oa).addScaledVector(Qs,u),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let i=Mi.dot(this.direction),n=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,n,r){Fa.subVectors(e,t),js.subVectors(i,t),ka.crossVectors(Fa,js);let a=this.direction.dot(ka),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,t);let l=o*this.direction.dot(js.crossVectors(zi,js));if(l<0)return null;let c=o*this.direction.dot(Fa.cross(zi));if(c<0||l+c>a)return null;let h=-o*zi.dot(ka);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class s{constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,m,x,g)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Tn.setFromMatrixColumn(t,0).length(),r=1/Tn.setFromMatrixColumn(t,1).length(),a=1/Tn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,i){let n=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Oi.crossVectors(i,Ve),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Oi.crossVectors(i,Ve)),Oi.normalize(),tr.crossVectors(Ve,Oi),n[0]=Oi.x,n[4]=tr.x,n[8]=Ve.x,n[1]=Oi.y,n[5]=tr.y,n[9]=Ve.y,n[2]=Oi.z,n[6]=tr.z,n[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],E=i[3],M=i[7],y=i[11],I=i[15],T=n[0],b=n[4],A=n[8],_=n[12],v=n[1],P=n[5],z=n[9],O=n[13],k=n[2],q=n[6],G=n[10],j=n[14],W=n[3],ot=n[7],dt=n[11],K=n[15];return r[0]=a*T+o*v+l*k+c*W,r[4]=a*b+o*P+l*q+c*ot,r[8]=a*A+o*z+l*G+c*dt,r[12]=a*_+o*O+l*j+c*K,r[1]=h*T+d*v+u*k+f*W,r[5]=h*b+d*P+u*q+f*ot,r[9]=h*A+d*z+u*G+f*dt,r[13]=h*_+d*O+u*j+f*K,r[2]=m*T+x*v+g*k+p*W,r[6]=m*b+x*P+g*q+p*ot,r[10]=m*A+x*z+g*G+p*dt,r[14]=m*_+x*O+g*j+p*K,r[3]=E*T+M*v+y*k+I*W,r[7]=E*b+M*P+y*q+I*ot,r[11]=E*A+M*z+y*G+I*dt,r[15]=E*_+M*O+y*j+I*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-n*c*d-r*o*u+i*c*u+n*o*f-i*l*f)+x*(+e*l*f-e*c*u+r*a*u-n*a*f+n*c*h-r*l*h)+g*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-n*o*h-e*l*d+e*o*u+n*a*d-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],E=d*g*c-x*u*c+x*l*f-o*g*f-d*l*p+o*u*p,M=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,y=h*x*c-m*d*c+m*o*f-a*x*f-h*o*p+a*d*p,I=m*d*l-h*x*l-m*o*u+a*x*u+h*o*g-a*d*g,T=e*E+i*M+n*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return t[0]=E*b,t[1]=(x*u*r-d*g*r-x*n*f+i*g*f+d*n*p-i*u*p)*b,t[2]=(o*g*r-x*l*r+x*n*c-i*g*c-o*n*p+i*l*p)*b,t[3]=(d*l*r-o*u*r-d*n*c+i*u*c+o*n*f-i*l*f)*b,t[4]=M*b,t[5]=(h*g*r-m*u*r+m*n*f-e*g*f-h*n*p+e*u*p)*b,t[6]=(m*l*r-a*g*r-m*n*c+e*g*c+a*n*p-e*l*p)*b,t[7]=(a*u*r-h*l*r+h*n*c-e*u*c-a*n*f+e*l*f)*b,t[8]=y*b,t[9]=(m*d*r-h*x*r-m*i*f+e*x*f+h*i*p-e*d*p)*b,t[10]=(a*x*r-m*o*r+m*i*c-e*x*c-a*i*p+e*o*p)*b,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*b,t[12]=I*b,t[13]=(h*x*n-m*d*n+m*i*u-e*x*u-h*i*g+e*d*g)*b,t[14]=(m*o*n-a*x*n-m*i*l+e*x*l+a*i*g-e*o*g)*b,t[15]=(a*d*n-h*o*n+h*i*l-e*d*l-a*i*u+e*o*u)*b,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,g=a*d,p=o*d,E=l*c,M=l*h,y=l*d,I=i.x,T=i.y,b=i.z;return n[0]=(1-(x+p))*I,n[1]=(f+y)*I,n[2]=(m-M)*I,n[3]=0,n[4]=(f-y)*T,n[5]=(1-(u+p))*T,n[6]=(g+E)*T,n[7]=0,n[8]=(m+M)*b,n[9]=(g-E)*b,n[10]=(1-(u+x))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Tn.set(n[0],n[1],n[2]).length(),a=Tn.set(n[4],n[5],n[6]).length(),o=Tn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],je.copy(this);let c=1/r,h=1/a,d=1/o;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=d,je.elements[9]*=d,je.elements[10]*=d,e.setFromRotationMatrix(je),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Ai){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n),f,m;if(o===Ai)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Pr)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ai){let l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(a-r),u=(e+t)*c,f=(i+n)*h,m,x;if(o===Ai)m=(a+r)*d,x=-2*d;else if(o===Pr)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Tn=new C,je=new ae,gd=new C(0,0,0),xd=new C(1,1,1),Oi=new C,tr=new C,Ve=new C,Dc=new ae,Uc=new Xi,di=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,Nc=new C,An=new Xi,Si=new ae,er=new C,fs=new C,vd=new C,yd=new Xi,Bc=new C(1,0,0),zc=new C(0,1,0),Oc=new C(0,0,1),Fc={type:"added"},Md={type:"removed"},Rn={type:"childadded",child:null},Ha={type:"childremoved",child:null},ge=class s extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new di,i=new Xi,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ae},normalMatrix:{value:new Xt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(Bc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Nc.copy(t).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?er.copy(t):er.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(fs,er,this.up):Si.lookAt(er,fs,this.up),this.quaternion.setFromRotationMatrix(Si),n&&(Si.extractRotation(n.matrixWorld),An.setFromRotationMatrix(Si),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Rn.child=t,this.dispatchEvent(Rn),Rn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Md),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Rn.child=t,this.dispatchEvent(Rn),Rn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};ge.DEFAULT_UP=new C(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new C,Ei=new C,Va=new C,bi=new C,Cn=new C,Pn=new C,kc=new C,Ga=new C,Wa=new C,Xa=new C,Ya=new re,qa=new re,$a=new re,rn=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ti.subVectors(t,e),n.cross(ti);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ti.subVectors(n,e),Ei.subVectors(i,e),Va.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Ei),l=ti.dot(Va),c=Ei.dot(Ei),h=Ei.dot(Va),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ya.setScalar(0),qa.setScalar(0),$a.setScalar(0),Ya.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,i),$a.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ya,r.x),a.addScaledVector(qa,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(t,e,i,n){return ti.subVectors(i,e),Ei.subVectors(t,e),ti.cross(Ei).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ti.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Cn.subVectors(n,i),Pn.subVectors(r,i),Ga.subVectors(t,i);let l=Cn.dot(Ga),c=Pn.dot(Ga);if(l<=0&&c<=0)return e.copy(i);Wa.subVectors(t,n);let h=Cn.dot(Wa),d=Pn.dot(Wa);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Cn,a);Xa.subVectors(t,r);let f=Cn.dot(Xa),m=Pn.dot(Xa);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Pn,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return kc.subVectors(r,n),o=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(kc,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(Cn,a).addScaledVector(Pn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Za(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Jl(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Za(a,r,t+1/3),this.g=Za(a,r,t),this.b=Za(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ee){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let i=qh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return Kt.fromWorkingColorSpace(De.copy(this),t),Math.round(Ae(De.r*255,0,255))*65536+Math.round(Ae(De.g*255,0,255))*256+Math.round(Ae(De.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(De.copy(this),e);let i=De.r,n=De.g,r=De.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Ee){Kt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,i=De.g,n=De.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(ir);let i=Ss(Fi.h,ir.h,e),n=Ss(Fi.s,ir.s,e),r=Ss(Fi.l,ir.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Dt;Dt.NAMES=qh;var Sd=0,Li=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=xn(),this.name="",this.blending=Hi,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mn,this.stencilZFail=Mn,this.stencilZPass=Mn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uo&&(i.blendSrc=this.blendSrc),this.blendDst!==fo&&(i.blendDst=this.blendDst),this.blendEquation!==sn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new C,nr=new nt,Re=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ec,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)nr.fromBufferAttribute(this,e),nr.applyMatrix3(t),this.setXY(e,nr.x,nr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),n=Be(n,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ec&&(t.usage=this.usage),t}};var Nr=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Br=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ed=0,$e=new ae,Ka=new ge,In=new C,Ge=new Pi,ps=new Pi,Te=new C,de=class s extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?Br:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,i){return $e.makeTranslation(t,e,i),this.applyMatrix4($e),this}scale(t,e,i){return $e.makeScale(t,e,i),this.applyMatrix4($e),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(In).negate(),this.translate(In.x,In.y,In.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Ge.min,ps.min),Ge.expandByPoint(Te),Te.addVectors(Ge.max,ps.max),Ge.expandByPoint(Te)):(Ge.expandByPoint(ps.min),Ge.expandByPoint(ps.max))}Ge.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Te.fromBufferAttribute(o,c),l&&(In.fromBufferAttribute(t,c),Te.add(In)),n=Math.max(n,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new C,l[A]=new C;let c=new C,h=new C,d=new C,u=new nt,f=new nt,m=new nt,x=new C,g=new C;function p(A,_,v){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,_),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,A),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[A].add(x),o[_].add(x),o[v].add(x),l[A].add(g),l[_].add(g),l[v].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,_=E.length;A<_;++A){let v=E[A],P=v.start,z=v.count;for(let O=P,k=P+z;O<k;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new C,y=new C,I=new C,T=new C;function b(A){I.fromBufferAttribute(n,A),T.copy(I);let _=o[A];M.copy(_),M.sub(I.multiplyScalar(I.dot(_))).normalize(),y.crossVectors(T,_);let P=y.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,_=E.length;A<_;++A){let v=E[A],P=v.start,z=v.count;for(let O=P,k=P+z;O<k;O+=3)b(t.getX(O+0)),b(t.getX(O+1)),b(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Re(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=new ae,Qi=new Rs,sr=new Ii,Vc=new C,rr=new C,ar=new C,or=new C,Ja=new C,lr=new C,Gc=new C,cr=new C,D=class extends ge{constructor(t=new de,e=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Ja.fromBufferAttribute(d,t),a?lr.addScaledVector(Ja,h):lr.addScaledVector(Ja.sub(e),h))}e.add(lr)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere),sr.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(sr.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(sr,Vc)===null||Qi.origin.distanceToSquared(Vc)>(t.far-t.near)**2))&&(Hc.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Hc),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,I=M;y<I;y+=3){let T=o.getX(y),b=o.getX(y+1),A=o.getX(y+2);n=hr(this,p,t,i,c,h,d,T,b,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);n=hr(this,a,t,i,c,h,d,E,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,I=M;y<I;y+=3){let T=y,b=y+1,A=y+2;n=hr(this,p,t,i,c,h,d,T,b,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=g,M=g+1,y=g+2;n=hr(this,a,t,i,c,h,d,E,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function bd(s,t,e,i,n,r,a,o){let l;if(t.side===Ue?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Gi,o),l===null)return null;cr.copy(o),cr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:s}}function hr(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,rr),s.getVertexPosition(l,ar),s.getVertexPosition(c,or);let h=bd(s,t,e,i,rr,ar,or,Gc);if(h){let d=new C;rn.getBarycoord(Gc,rr,ar,or,d),n&&(h.uv=rn.getInterpolatedAttribute(n,o,l,c,d,new nt)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,l,c,d,new nt)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,l,c,d,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};rn.getNormal(rr,ar,or,u.normal),h.face=u,h.barycoord=d}return h}var J=class s extends de{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function m(x,g,p,E,M,y,I,T,b,A,_){let v=y/b,P=I/A,z=y/2,O=I/2,k=T/2,q=b+1,G=A+1,j=0,W=0,ot=new C;for(let dt=0;dt<G;dt++){let K=dt*P-O;for(let pt=0;pt<q;pt++){let Ot=pt*v-z;ot[x]=Ot*E,ot[g]=K*M,ot[p]=k,c.push(ot.x,ot.y,ot.z),ot[x]=0,ot[g]=0,ot[p]=T>0?1:-1,h.push(ot.x,ot.y,ot.z),d.push(pt/b),d.push(1-dt/A),j+=1}}for(let dt=0;dt<A;dt++)for(let K=0;K<b;K++){let pt=u+K+q*dt,Ot=u+K+q*(dt+1),X=u+(K+1)+q*(dt+1),it=u+(K+1)+q*dt;l.push(pt,Ot,it),l.push(Ot,X,it),W+=6}o.addGroup(f,W,_),f+=W,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ze(s){let t={};for(let e=0;e<s.length;e++){let i=Zn(s[e]);for(let n in i)t[n]=i[n]}return t}function wd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $h(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var mi={clone:Zn,merge:ze},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zn(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},zr=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new C,Wc=new nt,Xc=new nt,Pe=class extends zr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$n*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $n*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,Xc),e.subVectors(Xc,Wc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ln=-90,Dn=1,tl=class extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Pe(Ln,Dn,t,e);n.layers=this.layers,this.add(n);let r=new Pe(Ln,Dn,t,e);r.layers=this.layers,this.add(r);let a=new Pe(Ln,Dn,t,e);a.layers=this.layers,this.add(a);let o=new Pe(Ln,Dn,t,e);o.layers=this.layers,this.add(o);let l=new Pe(Ln,Dn,t,e);l.layers=this.layers,this.add(l);let c=new Pe(Ln,Dn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Or=class extends ke{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gn,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},el=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Or(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new J(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:ui});r.uniforms.tEquirect.value=e;let a=new D(n,r),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=ci),new tl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Qa=new C,Rd=new C,Cd=new Xt,Ti=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Qa.subVectors(i,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cd.getNormalMatrix(t),n=this.coplanarPoint(Qa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new Ii,ur=new C,Cs=class{constructor(t=new Ti,e=new Ti,i=new Ti,n=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai){let i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],m=n[9],x=n[10],g=n[11],p=n[12],E=n[13],M=n[14],y=n[15];if(i[0].setComponents(l-r,u-c,g-f,y-p).normalize(),i[1].setComponents(l+r,u+c,g+f,y+p).normalize(),i[2].setComponents(l+a,u+h,g+m,y+E).normalize(),i[3].setComponents(l-a,u-h,g-m,y-E).normalize(),i[4].setComponents(l-o,u-d,g-x,y-M).normalize(),e===Ai)i[5].setComponents(l+o,u+d,g+x,y+M).normalize();else if(e===Pr)i[5].setComponents(o,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ur.x=n.normal.x>0?t.max.x:t.min.x,ur.y=n.normal.y>0?t.max.y:t.min.y,ur.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zh(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pd(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var oe=class s extends de{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let E=p*u-a;for(let M=0;M<c;M++){let y=M*d-r;m.push(y,-E,0),x.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let M=E+c*p,y=E+c*(p+1),I=E+1+c*(p+1),T=E+1+c*p;f.push(M,y,T),f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,Pf=`struct PhysicalMaterial {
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
}`,If=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,Kp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Id,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:Od,batching_pars_vertex:Fd,batching_vertex:kd,begin_vertex:Hd,beginnormal_vertex:Vd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Zd,color_fragment:Kd,color_pars_fragment:Jd,color_pars_vertex:Qd,color_vertex:jd,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:af,emissivemap_pars_fragment:of,colorspace_fragment:lf,colorspace_pars_fragment:cf,envmap_fragment:hf,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:ff,envmap_physical_pars_fragment:bf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:xf,fog_pars_fragment:_f,gradientmap_pars_fragment:vf,lightmap_pars_fragment:yf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:Sf,lights_pars_begin:Ef,lights_toon_fragment:wf,lights_toon_pars_fragment:Tf,lights_phong_fragment:Af,lights_phong_pars_fragment:Rf,lights_physical_fragment:Cf,lights_physical_pars_fragment:Pf,lights_fragment_begin:If,lights_fragment_maps:Lf,lights_fragment_end:Df,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:Of,map_pars_fragment:Ff,map_particle_fragment:kf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Vf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:Yf,morphtarget_pars_vertex:qf,morphtarget_vertex:$f,normal_fragment_begin:Zf,normal_fragment_maps:Kf,normal_pars_fragment:Jf,normal_pars_vertex:Qf,normal_vertex:jf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:np,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:xp,skinning_pars_vertex:_p,skinning_vertex:vp,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:Ep,tonemapping_pars_fragment:bp,transmission_fragment:wp,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Pp,background_vert:Ip,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Bp,depth_vert:zp,depth_frag:Op,distanceRGBA_vert:Fp,distanceRGBA_frag:kp,equirect_vert:Hp,equirect_frag:Vp,linedashed_vert:Gp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:Yp,meshlambert_vert:qp,meshlambert_frag:$p,meshmatcap_vert:Zp,meshmatcap_frag:Kp,meshnormal_vert:Jp,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:im,meshtoon_vert:nm,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},ft={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},oi={basic:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ze([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ze([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ze([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ze([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ze([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ze([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ze([ft.common,ft.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ze([ft.lights,ft.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};oi.physical={uniforms:ze([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var dr={r:0,b:0,g:0},tn=new di,um=new ae;function dm(s,t,e,i,n,r,a){let o=new Dt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function x(E){let M=!1,y=m(E);y===null?p(o,l):y&&y.isColor&&(p(y,1),M=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(E,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===sa)?(h===void 0&&(h=new D(new J(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Zn(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),tn.copy(M.backgroundRotation),tn.x*=-1,tn.y*=-1,tn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(tn.y*=-1,tn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(tn)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ne,(d!==y||u!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new D(new oe(2,2),new xe({name:"BackgroundMaterial",uniforms:Zn(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,M){E.getRGB(dr,$h(s)),i.buffers.color.setClear(dr.r,dr.g,dr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:x,addToRenderList:g}}function fm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(v,P,z,O,k){let q=!1,G=d(O,z,P);r!==G&&(r=G,c(r.object)),q=f(v,O,z,k),q&&m(v,O,z,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(v,P,z,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function d(v,P,z){let O=z.wireframe===!0,k=i[v.id];k===void 0&&(k={},i[v.id]=k);let q=k[P.id];q===void 0&&(q={},k[P.id]=q);let G=q[O];return G===void 0&&(G=u(l()),q[O]=G),G}function u(v){let P=[],z=[],O=[];for(let k=0;k<e;k++)P[k]=0,z[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,P,z,O){let k=r.attributes,q=P.attributes,G=0,j=z.getAttributes();for(let W in j)if(j[W].location>=0){let dt=k[W],K=q[W];if(K===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),dt===void 0||dt.attribute!==K||K&&dt.data!==K.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function m(v,P,z,O){let k={},q=P.attributes,G=0,j=z.getAttributes();for(let W in j)if(j[W].location>=0){let dt=q[W];dt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(dt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(dt=v.instanceColor));let K={};K.attribute=dt,dt&&dt.data&&(K.data=dt.data),k[W]=K,G++}r.attributes=k,r.attributesNum=G,r.index=O}function x(){let v=r.newAttributes;for(let P=0,z=v.length;P<z;P++)v[P]=0}function g(v){p(v,0)}function p(v,P){let z=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;z[v]=1,O[v]===0&&(s.enableVertexAttribArray(v),O[v]=1),k[v]!==P&&(s.vertexAttribDivisor(v,P),k[v]=P)}function E(){let v=r.newAttributes,P=r.enabledAttributes;for(let z=0,O=P.length;z<O;z++)P[z]!==v[z]&&(s.disableVertexAttribArray(z),P[z]=0)}function M(v,P,z,O,k,q,G){G===!0?s.vertexAttribIPointer(v,P,z,k,q):s.vertexAttribPointer(v,P,z,O,k,q)}function y(v,P,z,O){x();let k=O.attributes,q=z.getAttributes(),G=P.defaultAttributeValues;for(let j in q){let W=q[j];if(W.location>=0){let ot=k[j];if(ot===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),ot!==void 0){let dt=ot.normalized,K=ot.itemSize,pt=t.get(ot);if(pt===void 0)continue;let Ot=pt.buffer,X=pt.type,it=pt.bytesPerElement,yt=X===s.INT||X===s.UNSIGNED_INT||ot.gpuType===Wl;if(ot.isInterleavedBufferAttribute){let at=ot.data,Ut=at.stride,Ht=ot.offset;if(at.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft,at.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)g(W.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,Ot);for(let Ft=0;Ft<W.locationSize;Ft++)M(W.location+Ft,K/W.locationSize,X,dt,Ut*it,(Ht+K/W.locationSize*Ft)*it,yt)}else{if(ot.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)p(W.location+at,ot.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let at=0;at<W.locationSize;at++)g(W.location+at);s.bindBuffer(s.ARRAY_BUFFER,Ot);for(let at=0;at<W.locationSize;at++)M(W.location+at,K/W.locationSize,X,dt,K*it,K/W.locationSize*at*it,yt)}}else if(G!==void 0){let dt=G[j];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(W.location,dt);break;case 3:s.vertexAttrib3fv(W.location,dt);break;case 4:s.vertexAttrib4fv(W.location,dt);break;default:s.vertexAttrib1fv(W.location,dt)}}}}E()}function I(){A();for(let v in i){let P=i[v];for(let z in P){let O=P[z];for(let k in O)h(O[k].object),delete O[k];delete P[z]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let P=i[v.id];for(let z in P){let O=P[z];for(let k in O)h(O[k].object),delete O[k];delete P[z]}delete i[v.id]}function b(v){for(let P in i){let z=i[P];if(z[v.id]===void 0)continue;let O=z[v.id];for(let k in O)h(O[k].object),delete O[k];delete z[v.id]}}function A(){_(),a=!0,r!==n&&(r=n,c(r.object))}function _(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function pm(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(b){return!(b!==ei&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let A=b===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ci&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==hi&&!A)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function gm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ti,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:i,M=E*4,y=p.clippingState||null;l.value=y,y=h(m,u,M,f);for(let I=0;I!==M;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(E,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function xm(s){let t=new WeakMap;function e(a,o){return o===Mo?a.mapping=Gn:o===So&&(a.mapping=Wn),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mo||o===So)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new el(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Kn=class extends zr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zn=4,Yc=[.125,.215,.35,.446,.526,.582],an=20,ja=new Kn,qc=new Dt,to=null,eo=0,io=0,no=!1,nn=(1+Math.sqrt(5))/2,Un=1/nn,$c=[new C(-nn,Un,0),new C(nn,Un,0),new C(-Un,0,nn),new C(Un,0,nn),new C(0,nn,-Un),new C(0,nn,Un),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Jn=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(to,eo,io),this._renderer.xr.enabled=no,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gn||t.mapping===Wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:si,format:ei,colorSpace:is,depthBuffer:!1},n=Zc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=vm(r,t,e)}return n}_compileMaterial(t){let e=new D(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,i,n){let o=new Pe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(qc),h.toneMapping=Vi,h.autoClear=!1;let f=new Nt({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),m=new D(new J,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(qc),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;fr(n,E*M,p>2?M:0,M,M),h.setRenderTarget(n),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Gn||t.mapping===Wn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new D(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;fr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ja)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$c[(n-r-1)%$c.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new D(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*an-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):an;g>an&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${an}`);let p=[],E=0;for(let b=0;b<an;++b){let A=b/x,_=Math.exp(-A*A/2);p.push(_),b===0?E+=_:b<g&&(E+=2*_)}for(let b=0;b<p.length;b++)p[b]=p[b]/E;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;let y=this._sizeLods[n],I=3*y*(n>M-zn?n-M+zn:0),T=4*(this._cubeSize-y);fr(e,I,T,3*y,2*y),l.setRenderTarget(e),l.render(d,ja)}};function _m(s){let t=[],e=[],i=[],n=s,r=s-zn+1+Yc.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-zn?l=Yc[a-s+zn-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let b=T%3*2/3-1,A=T>2?0:-1,_=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];E.set(_,x*m*T),M.set(u,g*m*T);let v=[T,T,T,T,T,T];y.set(v,p*m*T)}let I=new de;I.setAttribute("position",new Re(E,x)),I.setAttribute("uv",new Re(M,g)),I.setAttribute("faceIndex",new Re(y,p)),t.push(I),n>zn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zc(s,t,e){let i=new Oe(s,t,e);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function vm(s,t,e){let i=new Float32Array(an),n=new C(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:an,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Kc(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Jc(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function ym(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Mo||l===So,h=l===Gn||l===Wn;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Jn(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Jn(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Mm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Sm(s,t,e,i){let n={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete n[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let M=0,y=E.length;M<y;M+=3){let I=E[M+0],T=E[M+1],b=E[M+2];u.push(I,T,T,b,b,I)}}else if(m!==void 0){let E=m.array;x=m.version;for(let M=0,y=E.length/3-1;M<y;M+=3){let I=M+0,T=M+1,b=M+2;u.push(I,T,T,b,b,I)}}else return;let g=new(Yh(u)?Br:Nr)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Em(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,u*a,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*x[E];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function bm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function wm(s,t,e){let i=new WeakMap,n=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let _=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*d),b=new Dr(T,y,I,d);b.type=hi,b.needsUpdate=!0;let A=M*4;for(let v=0;v<d;v++){let P=g[v],z=p[v],O=E[v],k=y*I*4*v;for(let q=0;q<P.count;q++){let G=q*A;f===!0&&(n.fromBufferAttribute(P,q),T[k+G+0]=n.x,T[k+G+1]=n.y,T[k+G+2]=n.z,T[k+G+3]=0),m===!0&&(n.fromBufferAttribute(z,q),T[k+G+4]=n.x,T[k+G+5]=n.y,T[k+G+6]=n.z,T[k+G+7]=0),x===!0&&(n.fromBufferAttribute(O,q),T[k+G+8]=n.x,T[k+G+9]=n.y,T[k+G+10]=n.z,T[k+G+11]=O.itemSize===4?n.w:1)}}u={count:d,texture:b,size:new nt(y,I)},i.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Tm(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fr=class extends ke{constructor(t,e,i,n,r,a,o,l,c,h=Fn){if(h!==Fn&&h!==qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Fn&&(i=cn),i===void 0&&h===qn&&(i=Yn),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kh=new ke,Qc=new Fr(1,1),Jh=new Dr,Qh=new jo,jh=new Or,jc=[],th=[],eh=new Float32Array(16),ih=new Float32Array(9),nh=new Float32Array(4);function ns(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=jc[n];if(r===void 0&&(r=new Float32Array(n),jc[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function aa(s,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Am(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function Cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function Pm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function Im(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,i))return;nh.set(i),s.uniformMatrix2fv(this.addr,!1,nh),we(e,i)}}function Lm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,i))return;ih.set(i),s.uniformMatrix3fv(this.addr,!1,ih),we(e,i)}}function Dm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,i))return;eh.set(i),s.uniformMatrix4fv(this.addr,!1,eh),we(e,i)}}function Um(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Nm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function Bm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function zm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function Om(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function km(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function Hm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function Vm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Qc.compareFunction=Xh,r=Qc):r=Kh,e.setTexture2D(t||r,n)}function Gm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Qh,n)}function Wm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||jh,n)}function Xm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Jh,n)}function Ym(s){switch(s){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Im;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return Om;case 36294:return Fm;case 36295:return km;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}function qm(s,t){s.uniform1fv(this.addr,t)}function $m(s,t){let e=ns(t,this.size,2);s.uniform2fv(this.addr,e)}function Zm(s,t){let e=ns(t,this.size,3);s.uniform3fv(this.addr,e)}function Km(s,t){let e=ns(t,this.size,4);s.uniform4fv(this.addr,e)}function Jm(s,t){let e=ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qm(s,t){let e=ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jm(s,t){let e=ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function t0(s,t){s.uniform1iv(this.addr,t)}function e0(s,t){s.uniform2iv(this.addr,t)}function i0(s,t){s.uniform3iv(this.addr,t)}function n0(s,t){s.uniform4iv(this.addr,t)}function s0(s,t){s.uniform1uiv(this.addr,t)}function r0(s,t){s.uniform2uiv(this.addr,t)}function a0(s,t){s.uniform3uiv(this.addr,t)}function o0(s,t){s.uniform4uiv(this.addr,t)}function l0(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Kh,r[a])}function c0(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Qh,r[a])}function h0(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||jh,r[a])}function u0(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Jh,r[a])}function d0(s){switch(s){case 5126:return qm;case 35664:return $m;case 35665:return Zm;case 35666:return Km;case 35674:return Jm;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return i0;case 35669:case 35673:return n0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}var il=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}},nl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d0(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},so=/(\w+)(\])?(\[|\.)?/g;function sh(s,t){s.seq.push(t),s.map[t.id]=t}function f0(s,t,e){let i=s.name,n=i.length;for(so.lastIndex=0;;){let r=so.exec(i),a=so.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){sh(e,c===void 0?new il(o,s,t):new nl(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new sl(o),sh(e,d)),e=d}}}var Hn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);f0(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function rh(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var p0=37297,m0=0;function g0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ah=new Xt;function x0(s){Kt._getMatrix(ah,Kt.workingColorSpace,s);let t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case ra:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function oh(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+g0(s.getShaderSource(t),a)}else return n}function _0(s,t){let e=x0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v0(s,t){let e;switch(t){case Fl:e="Linear";break;case kl:e="Reinhard";break;case Hl:e="Cineon";break;case Vs:e="ACESFilmic";break;case Vl:e="AgX";break;case Gl:e="Neutral";break;case Nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pr=new C;function y0(){Kt.getLuminanceCoefficients(pr);let s=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function S0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function E0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ys(s){return s!==""}function lh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(s){return s.replace(b0,T0)}var w0=new Map;function T0(s,t){let e=qt[t];if(e===void 0){let i=w0.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}var A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(s){return s.replace(A0,R0)}function R0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function uh(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function P0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gn:case Wn:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Wn:t="ENVMAP_MODE_REFRACTION";break}return t}function L0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Du:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function D0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function U0(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=C0(e),c=P0(e),h=I0(e),d=L0(e),u=D0(e),f=M0(e),m=S0(r),x=n.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(g=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=rl(a),a=lh(a,e),a=ch(a,e),o=rl(o),o=lh(o,e),o=ch(o,e),a=hh(a),o=hh(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=E+g+a,y=E+p+o,I=rh(n,n.VERTEX_SHADER,M),T=rh(n,n.FRAGMENT_SHADER,y);n.attachShader(x,I),n.attachShader(x,T),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function b(P){if(s.debug.checkShaderErrors){let z=n.getProgramInfoLog(x).trim(),O=n.getShaderInfoLog(I).trim(),k=n.getShaderInfoLog(T).trim(),q=!0,G=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,I,T);else{let j=oh(n,I,"vertex"),W=oh(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+j+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||k==="")&&(G=!1);G&&(P.diagnostics={runnable:q,programLog:z,vertexShader:{log:O,prefix:g},fragmentShader:{log:k,prefix:p}})}n.deleteShader(I),n.deleteShader(T),A=new Hn(n,x),_=E0(n,x)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(x,p0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var N0=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ol(t),e.set(t,i)),i}},ol=class{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}};function B0(s,t,e,i,n,r,a){let o=new Ur,l=new al,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,v,P,z,O){let k=z.fog,q=O.geometry,G=_.isMeshStandardMaterial?z.environment:null,j=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),W=j&&j.mapping===sa?j.image.height:null,ot=m[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,K=dt!==void 0?dt.length:0,pt=0;q.morphAttributes.position!==void 0&&(pt=1),q.morphAttributes.normal!==void 0&&(pt=2),q.morphAttributes.color!==void 0&&(pt=3);let Ot,X,it,yt;if(ot){let se=oi[ot];Ot=se.vertexShader,X=se.fragmentShader}else Ot=_.vertexShader,X=_.fragmentShader,l.update(_),it=l.getVertexShaderID(_),yt=l.getFragmentShaderID(_);let at=s.getRenderTarget(),Ut=s.state.buffers.depth.getReversed(),Ht=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,jt=!!_.map,tt=!!_.matcap,lt=!!j,L=!!_.aoMap,It=!!_.lightMap,st=!!_.bumpMap,Et=!!_.normalMap,ut=!!_.displacementMap,Bt=!!_.emissiveMap,Mt=!!_.metalnessMap,R=!!_.roughnessMap,S=_.anisotropy>0,F=_.clearcoat>0,$=_.dispersion>0,et=_.iridescence>0,Z=_.sheen>0,At=_.transmission>0,mt=S&&!!_.anisotropyMap,St=F&&!!_.clearcoatMap,Zt=F&&!!_.clearcoatNormalMap,rt=F&&!!_.clearcoatRoughnessMap,bt=et&&!!_.iridescenceMap,zt=et&&!!_.iridescenceThicknessMap,kt=Z&&!!_.sheenColorMap,wt=Z&&!!_.sheenRoughnessMap,Jt=!!_.specularMap,Yt=!!_.specularColorMap,le=!!_.specularIntensityMap,U=At&&!!_.transmissionMap,gt=At&&!!_.thicknessMap,Y=!!_.gradientMap,Q=!!_.alphaMap,vt=_.alphaTest>0,xt=!!_.alphaHash,Gt=!!_.extensions,ve=Vi;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ve=s.toneMapping);let Ie={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:Ot,fragmentShader:X,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&O.instanceColor!==null,instancingMorph:Ht&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:is,alphaToCoverage:!!_.alphaToCoverage,map:jt,matcap:tt,envMap:lt,envMapMode:lt&&j.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:It,bumpMap:st,normalMap:Et,displacementMap:u&&ut,emissiveMap:Bt,normalMapObjectSpace:Et&&_.normalMapType===Fu,normalMapTangentSpace:Et&&_.normalMapType===Wh,metalnessMap:Mt,roughnessMap:R,anisotropy:S,anisotropyMap:mt,clearcoat:F,clearcoatMap:St,clearcoatNormalMap:Zt,clearcoatRoughnessMap:rt,dispersion:$,iridescence:et,iridescenceMap:bt,iridescenceThicknessMap:zt,sheen:Z,sheenColorMap:kt,sheenRoughnessMap:wt,specularMap:Jt,specularColorMap:Yt,specularIntensityMap:le,transmission:At,transmissionMap:U,thicknessMap:gt,gradientMap:Y,opaque:_.transparent===!1&&_.blending===Hi&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:vt,alphaHash:xt,combine:_.combine,mapUv:jt&&x(_.map.channel),aoMapUv:L&&x(_.aoMap.channel),lightMapUv:It&&x(_.lightMap.channel),bumpMapUv:st&&x(_.bumpMap.channel),normalMapUv:Et&&x(_.normalMap.channel),displacementMapUv:ut&&x(_.displacementMap.channel),emissiveMapUv:Bt&&x(_.emissiveMap.channel),metalnessMapUv:Mt&&x(_.metalnessMap.channel),roughnessMapUv:R&&x(_.roughnessMap.channel),anisotropyMapUv:mt&&x(_.anisotropyMap.channel),clearcoatMapUv:St&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(_.sheenRoughnessMap.channel),specularMapUv:Jt&&x(_.specularMap.channel),specularColorMapUv:Yt&&x(_.specularColorMap.channel),specularIntensityMapUv:le&&x(_.specularIntensityMap.channel),transmissionMapUv:U&&x(_.transmissionMap.channel),thicknessMapUv:gt&&x(_.thicknessMap.channel),alphaMapUv:Q&&x(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Et||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(jt||Q),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:O.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:pt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:jt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ne,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ye,flipSided:_.side===Ue,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)v.push(P),v.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(E(v,_),M(v,_),v.push(s.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function E(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function M(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let v=m[_.type],P;if(v){let z=oi[v];P=mi.clone(z.uniforms)}else P=_.uniforms;return P}function I(_,v){let P;for(let z=0,O=h.length;z<O;z++){let k=h[z];if(k.cacheKey===v){P=k,++P.usedTimes;break}}return P===void 0&&(P=new U0(s,v,_,r),h.push(P)),P}function T(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function b(_){l.remove(_)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:b,programs:h,dispose:A}}function z0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function O0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d,u,f,m,x,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function o(d,u,f,m,x,g){let p=a(d,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,m,x,g){let p=a(d,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||O0),i.length>1&&i.sort(u||dh),n.length>1&&n.sort(u||dh)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function F0(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new fh,s.set(i,[a])):n>=r.length?(a=new fh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function k0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Dt};break;case"SpotLight":e={position:new C,direction:new C,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function H0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var V0=0;function G0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function W0(s){let t=new k0,e=H0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,r=new ae,a=new ae;function o(c){let h=0,d=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,E=0,M=0,y=0,I=0,T=0,b=0;c.sort(G0);for(let _=0,v=c.length;_<v;_++){let P=c[_],z=P.color,O=P.intensity,k=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*O,d+=z.g*O,u+=z.b*O;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],O);b++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=P.shadow.matrix,E++}i.directional[f]=G,f++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(z).multiplyScalar(O),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[x]=G;let j=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,j.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=j.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=q,y++}x++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(z).multiplyScalar(O),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=G,g++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=G,m++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(O),G.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[p]=G,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==I||A.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=b,A.directionalLength=f,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=I,A.numLightProbes=b,i.version=V0++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function ph(s){let t=new W0(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function X0(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new ph(s),t.set(n,[o])):r>=a.length?(o=new ph(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ll=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function $0(s,t,e){let i=new Cs,n=new nt,r=new nt,a=new re,o=new ll({depthPacking:Ou}),l=new cl,c={},h=e.maxTextureSize,d={[Gi]:Ue,[Ue]:Gi,[ye]:ye},u=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Y0,fragmentShader:q0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new D(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let p=this.type;this.render=function(T,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=s.getRenderTarget(),v=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ui),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=p!==wi&&this.type===wi,k=p===wi&&this.type!==wi;for(let q=0,G=T.length;q<G;q++){let j=T[q],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);let ot=W.getFrameExtents();if(n.multiply(ot),r.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ot.x),n.x=r.x*ot.x,W.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ot.y),n.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||O===!0||k===!0){let K=this.type!==wi?{minFilter:We,magFilter:We}:{};W.map!==null&&W.map.dispose(),W.map=new Oe(n.x,n.y,K),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let dt=W.getViewportCount();for(let K=0;K<dt;K++){let pt=W.getViewport(K);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),z.viewport(a),W.updateMatrices(j,K),i=W.getFrustum(),y(b,A,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===wi&&E(W,A),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(_,v,P)};function E(T,b){let A=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Oe(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(b,null,A,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(b,null,A,f,x,null)}function M(T,b,A,_){let v=null,P=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)v=P;else if(v=A.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let z=v.uuid,O=b.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let q=k[O];q===void 0&&(q=v.clone(),k[O]=q,b.addEventListener("dispose",I)),v=q}if(v.visible=b.visible,v.wireframe=b.wireframe,_===wi?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:d[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=s.properties.get(v);z.light=A}return v}function y(T,b,A,_,v){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===wi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let O=t.update(T),k=T.material;if(Array.isArray(k)){let q=O.groups;for(let G=0,j=q.length;G<j;G++){let W=q[G],ot=k[W.materialIndex];if(ot&&ot.visible){let dt=M(T,ot,_,v);T.onBeforeShadow(s,T,b,A,O,dt,W),s.renderBufferDirect(A,null,O,dt,T,W),T.onAfterShadow(s,T,b,A,O,dt,W)}}}else if(k.visible){let q=M(T,k,_,v);T.onBeforeShadow(s,T,b,A,O,q,null),s.renderBufferDirect(A,null,O,q,T,null),T.onAfterShadow(s,T,b,A,O,q,null)}}let z=T.children;for(let O=0,k=z.length;O<k;O++)y(z[O],b,A,_,v)}function I(T){T.target.removeEventListener("dispose",I);for(let A in c){let _=c[A],v=T.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var Z0={[po]:mo,[go]:vo,[xo]:yo,[Vn]:_o,[mo]:po,[vo]:go,[yo]:xo,[_o]:Vn};function K0(s,t){function e(){let U=!1,gt=new re,Y=null,Q=new re(0,0,0,0);return{setMask:function(vt){Y!==vt&&!U&&(s.colorMask(vt,vt,vt,vt),Y=vt)},setLocked:function(vt){U=vt},setClear:function(vt,xt,Gt,ve,Ie){Ie===!0&&(vt*=ve,xt*=ve,Gt*=ve),gt.set(vt,xt,Gt,ve),Q.equals(gt)===!1&&(s.clearColor(vt,xt,Gt,ve),Q.copy(gt))},reset:function(){U=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let U=!1,gt=!1,Y=null,Q=null,vt=null;return{setReversed:function(xt){if(gt!==xt){let Gt=t.get("EXT_clip_control");gt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let ve=vt;vt=null,this.setClear(ve)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?at(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(xt){Y!==xt&&!U&&(s.depthMask(xt),Y=xt)},setFunc:function(xt){if(gt&&(xt=Z0[xt]),Q!==xt){switch(xt){case po:s.depthFunc(s.NEVER);break;case mo:s.depthFunc(s.ALWAYS);break;case go:s.depthFunc(s.LESS);break;case Vn:s.depthFunc(s.LEQUAL);break;case xo:s.depthFunc(s.EQUAL);break;case _o:s.depthFunc(s.GEQUAL);break;case vo:s.depthFunc(s.GREATER);break;case yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=xt}},setLocked:function(xt){U=xt},setClear:function(xt){vt!==xt&&(gt&&(xt=1-xt),s.clearDepth(xt),vt=xt)},reset:function(){U=!1,Y=null,Q=null,vt=null,gt=!1}}}function n(){let U=!1,gt=null,Y=null,Q=null,vt=null,xt=null,Gt=null,ve=null,Ie=null;return{setTest:function(se){U||(se?at(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(se){gt!==se&&!U&&(s.stencilMask(se),gt=se)},setFunc:function(se,Ke,_i){(Y!==se||Q!==Ke||vt!==_i)&&(s.stencilFunc(se,Ke,_i),Y=se,Q=Ke,vt=_i)},setOp:function(se,Ke,_i){(xt!==se||Gt!==Ke||ve!==_i)&&(s.stencilOp(se,Ke,_i),xt=se,Gt=Ke,ve=_i)},setLocked:function(se){U=se},setClear:function(se){Ie!==se&&(s.clearStencil(se),Ie=se)},reset:function(){U=!1,gt=null,Y=null,Q=null,vt=null,xt=null,Gt=null,ve=null,Ie=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,M=null,y=null,I=null,T=null,b=new Dt(0,0,0),A=0,_=!1,v=null,P=null,z=null,O=null,k=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let ot=null,dt={},K=s.getParameter(s.SCISSOR_BOX),pt=s.getParameter(s.VIEWPORT),Ot=new re().fromArray(K),X=new re().fromArray(pt);function it(U,gt,Y,Q){let vt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(U,xt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<Y;Gt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(gt+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return xt}let yt={};yt[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(Vn),st(!1),Et(gc),at(s.CULL_FACE),L(ui);function at(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ut(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ht(U,gt){return d[U]!==gt?(s.bindFramebuffer(U,gt),d[U]=gt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=gt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ft(U,gt){let Y=f,Q=!1;if(U){Y=u.get(gt),Y===void 0&&(Y=[],u.set(gt,Y));let vt=U.textures;if(Y.length!==vt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Gt=vt.length;xt<Gt;xt++)Y[xt]=s.COLOR_ATTACHMENT0+xt;Y.length=vt.length,Q=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Y)}function jt(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let tt={[sn]:s.FUNC_ADD,[gu]:s.FUNC_SUBTRACT,[xu]:s.FUNC_REVERSE_SUBTRACT};tt[_u]=s.MIN,tt[vu]=s.MAX;let lt={[yu]:s.ZERO,[Mu]:s.ONE,[Su]:s.SRC_COLOR,[uo]:s.SRC_ALPHA,[Ru]:s.SRC_ALPHA_SATURATE,[Tu]:s.DST_COLOR,[bu]:s.DST_ALPHA,[Eu]:s.ONE_MINUS_SRC_COLOR,[fo]:s.ONE_MINUS_SRC_ALPHA,[Au]:s.ONE_MINUS_DST_COLOR,[wu]:s.ONE_MINUS_DST_ALPHA,[Cu]:s.CONSTANT_COLOR,[Pu]:s.ONE_MINUS_CONSTANT_COLOR,[Iu]:s.CONSTANT_ALPHA,[Lu]:s.ONE_MINUS_CONSTANT_ALPHA};function L(U,gt,Y,Q,vt,xt,Gt,ve,Ie,se){if(U===ui){x===!0&&(Ut(s.BLEND),x=!1);return}if(x===!1&&(at(s.BLEND),x=!0),U!==mu){if(U!==g||se!==_){if((p!==sn||y!==sn)&&(s.blendEquation(s.FUNC_ADD),p=sn,y=sn),se)switch(U){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xe:s.blendFunc(s.ONE,s.ONE);break;case xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,M=null,I=null,T=null,b.set(0,0,0),A=0,g=U,_=se}return}vt=vt||gt,xt=xt||Y,Gt=Gt||Q,(gt!==p||vt!==y)&&(s.blendEquationSeparate(tt[gt],tt[vt]),p=gt,y=vt),(Y!==E||Q!==M||xt!==I||Gt!==T)&&(s.blendFuncSeparate(lt[Y],lt[Q],lt[xt],lt[Gt]),E=Y,M=Q,I=xt,T=Gt),(ve.equals(b)===!1||Ie!==A)&&(s.blendColor(ve.r,ve.g,ve.b,Ie),b.copy(ve),A=Ie),g=U,_=!1}function It(U,gt){U.side===ye?Ut(s.CULL_FACE):at(s.CULL_FACE);let Y=U.side===Ue;gt&&(Y=!Y),st(Y),U.blending===Hi&&U.transparent===!1?L(ui):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Q=U.stencilWrite;o.setTest(Q),Q&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){v!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),v=U)}function Et(U){U!==fu?(at(s.CULL_FACE),U!==P&&(U===gc?s.cullFace(s.BACK):U===pu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),P=U}function ut(U){U!==z&&(G&&s.lineWidth(U),z=U)}function Bt(U,gt,Y){U?(at(s.POLYGON_OFFSET_FILL),(O!==gt||k!==Y)&&(s.polygonOffset(gt,Y),O=gt,k=Y)):Ut(s.POLYGON_OFFSET_FILL)}function Mt(U){U?at(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function R(U){U===void 0&&(U=s.TEXTURE0+q-1),ot!==U&&(s.activeTexture(U),ot=U)}function S(U,gt,Y){Y===void 0&&(ot===null?Y=s.TEXTURE0+q-1:Y=ot);let Q=dt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},dt[Y]=Q),(Q.type!==U||Q.texture!==gt)&&(ot!==Y&&(s.activeTexture(Y),ot=Y),s.bindTexture(U,gt||yt[U]),Q.type=U,Q.texture=gt)}function F(){let U=dt[ot];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(U){Ot.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Ot.copy(U))}function wt(U){X.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function Jt(U,gt){let Y=c.get(gt);Y===void 0&&(Y=new WeakMap,c.set(gt,Y));let Q=Y.get(U);Q===void 0&&(Q=s.getUniformBlockIndex(gt,U.name),Y.set(U,Q))}function Yt(U,gt){let Q=c.get(gt).get(U);l.get(gt)!==Q&&(s.uniformBlockBinding(gt,Q,U.__bindingPointIndex),l.set(gt,Q))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ot=null,dt={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,M=null,y=null,I=null,T=null,b=new Dt(0,0,0),A=0,_=!1,v=null,P=null,z=null,O=null,k=null,Ot.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ut,bindFramebuffer:Ht,drawBuffers:Ft,useProgram:jt,setBlending:L,setMaterial:It,setFlipSided:st,setCullFace:Et,setLineWidth:ut,setPolygonOffset:Bt,setScissorTest:Mt,activeTexture:R,bindTexture:S,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:bt,texImage3D:zt,updateUBOMapping:Jt,uniformBlockBinding:Yt,texStorage2D:Zt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:At,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:kt,viewport:wt,reset:le}}function mh(s,t,e,i){let n=J0(i);switch(e){case Oh:return s*t;case kh:return s*t;case Hh:return s*t*2;case ql:return s*t/n.components*n.byteLength;case $l:return s*t/n.components*n.byteLength;case Vh:return s*t*2/n.components*n.byteLength;case Zl:return s*t*2/n.components*n.byteLength;case Fh:return s*t*3/n.components*n.byteLength;case ei:return s*t*4/n.components*n.byteLength;case Kl:return s*t*4/n.components*n.byteLength;case br:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wo:case Ao:return Math.max(s,16)*Math.max(t,8)/4;case bo:case To:return Math.max(s,8)*Math.max(t,8)/2;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Xo:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Gh:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case $o:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J0(s){switch(s){case Ci:case Nh:return{byteLength:1,components:1};case As:case Bh:case si:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case cn:case Wl:case hi:return{byteLength:4,components:1};case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Q0(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return f?new OffscreenCanvas(R,S):Ir("canvas")}function x(R,S,F){let $=1,et=Mt(R);if((et.width>F||et.height>F)&&($=F/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor($*et.width),At=Math.floor($*et.height);d===void 0&&(d=m(Z,At));let mt=S?m(Z,At):d;return mt.width=Z,mt.height=At,mt.getContext("2d").drawImage(R,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+At+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,S,F,$,et=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===s.RED&&(F===s.FLOAT&&(Z=s.R32F),F===s.HALF_FLOAT&&(Z=s.R16F),F===s.UNSIGNED_BYTE&&(Z=s.R8)),S===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.R8UI),F===s.UNSIGNED_SHORT&&(Z=s.R16UI),F===s.UNSIGNED_INT&&(Z=s.R32UI),F===s.BYTE&&(Z=s.R8I),F===s.SHORT&&(Z=s.R16I),F===s.INT&&(Z=s.R32I)),S===s.RG&&(F===s.FLOAT&&(Z=s.RG32F),F===s.HALF_FLOAT&&(Z=s.RG16F),F===s.UNSIGNED_BYTE&&(Z=s.RG8)),S===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RG8UI),F===s.UNSIGNED_SHORT&&(Z=s.RG16UI),F===s.UNSIGNED_INT&&(Z=s.RG32UI),F===s.BYTE&&(Z=s.RG8I),F===s.SHORT&&(Z=s.RG16I),F===s.INT&&(Z=s.RG32I)),S===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),F===s.UNSIGNED_INT&&(Z=s.RGB32UI),F===s.BYTE&&(Z=s.RGB8I),F===s.SHORT&&(Z=s.RGB16I),F===s.INT&&(Z=s.RGB32I)),S===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),F===s.UNSIGNED_INT&&(Z=s.RGBA32UI),F===s.BYTE&&(Z=s.RGBA8I),F===s.SHORT&&(Z=s.RGBA16I),F===s.INT&&(Z=s.RGBA32I)),S===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),S===s.RGBA){let At=et?ra:Kt.getTransfer($);F===s.FLOAT&&(Z=s.RGBA32F),F===s.HALF_FLOAT&&(Z=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Z=At===ne?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(R,S){let F;return R?S===null||S===cn||S===Yn?F=s.DEPTH24_STENCIL8:S===hi?F=s.DEPTH32F_STENCIL8:S===As&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cn||S===Yn?F=s.DEPTH_COMPONENT24:S===hi?F=s.DEPTH_COMPONENT32F:S===As&&(F=s.DEPTH_COMPONENT16),F}function I(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==ci?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){let S=R.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&h.delete(S)}function b(R){let S=R.target;S.removeEventListener("dispose",b),v(S)}function A(R){let S=i.get(R);if(S.__webglInit===void 0)return;let F=R.source,$=u.get(F);if($){let et=$[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&_(R),Object.keys($).length===0&&u.delete(F)}i.remove(R)}function _(R){let S=i.get(R);s.deleteTexture(S.__webglTexture);let F=R.source,$=u.get(F);delete $[S.__cacheKey],a.memory.textures--}function v(R){let S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let et=0;et<S.__webglFramebuffer[$].length;et++)s.deleteFramebuffer(S.__webglFramebuffer[$][et]);else s.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)s.deleteFramebuffer(S.__webglFramebuffer[$]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let F=R.textures;for(let $=0,et=F.length;$<et;$++){let Z=i.get(F[$]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(F[$])}i.remove(R)}let P=0;function z(){P=0}function O(){let R=P;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),P+=1,R}function k(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){let F=i.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,R,S);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+S)}function G(R,S){let F=i.get(R);if(R.version>0&&F.__version!==R.version){X(F,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+S)}function j(R,S){let F=i.get(R);if(R.version>0&&F.__version!==R.version){X(F,R,S);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+S)}function W(R,S){let F=i.get(R);if(R.version>0&&F.__version!==R.version){it(F,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+S)}let ot={[Xn]:s.REPEAT,[on]:s.CLAMP_TO_EDGE,[Eo]:s.MIRRORED_REPEAT},dt={[We]:s.NEAREST,[Bu]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[ci]:s.LINEAR,[Ia]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},K={[ku]:s.NEVER,[Yu]:s.ALWAYS,[Hu]:s.LESS,[Xh]:s.LEQUAL,[Vu]:s.EQUAL,[Xu]:s.GEQUAL,[Gu]:s.GREATER,[Wu]:s.NOTEQUAL};function pt(R,S){if(S.type===hi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ci||S.magFilter===Ia||S.magFilter===$s||S.magFilter===ln||S.minFilter===ci||S.minFilter===Ia||S.minFilter===$s||S.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ot[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ot[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ot[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==$s&&S.minFilter!==ln||S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ot(R,S){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));let $=S.source,et=u.get($);et===void 0&&(et={},u.set($,et));let Z=k(S);if(Z!==R.__cacheKey){et[Z]===void 0&&(et[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),et[Z].usedTimes++;let At=et[R.__cacheKey];At!==void 0&&(et[R.__cacheKey].usedTimes--,At.usedTimes===0&&_(S)),R.__cacheKey=Z,R.__webglTexture=et[Z].texture}return F}function X(R,S,F){let $=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=s.TEXTURE_3D);let et=Ot(R,S),Z=S.source;e.bindTexture($,R.__webglTexture,s.TEXTURE0+F);let At=i.get(Z);if(Z.version!==At.__version||et===!0){e.activeTexture(s.TEXTURE0+F);let mt=Kt.getPrimaries(Kt.workingColorSpace),St=S.colorSpace===li?null:Kt.getPrimaries(S.colorSpace),Zt=S.colorSpace===li||mt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let rt=x(S.image,!1,n.maxTextureSize);rt=Bt(S,rt);let bt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),kt=M(S.internalFormat,bt,zt,S.colorSpace,S.isVideoTexture);pt($,S);let wt,Jt=S.mipmaps,Yt=S.isVideoTexture!==!0,le=At.__version===void 0||et===!0,U=Z.dataReady,gt=I(S,rt);if(S.isDepthTexture)kt=y(S.format===qn,S.type),le&&(Yt?e.texStorage2D(s.TEXTURE_2D,1,kt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,kt,rt.width,rt.height,0,bt,zt,null));else if(S.isDataTexture)if(Jt.length>0){Yt&&le&&e.texStorage2D(s.TEXTURE_2D,gt,kt,Jt[0].width,Jt[0].height);for(let Y=0,Q=Jt.length;Y<Q;Y++)wt=Jt[Y],Yt?U&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,wt.width,wt.height,bt,zt,wt.data):e.texImage2D(s.TEXTURE_2D,Y,kt,wt.width,wt.height,0,bt,zt,wt.data);S.generateMipmaps=!1}else Yt?(le&&e.texStorage2D(s.TEXTURE_2D,gt,kt,rt.width,rt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,bt,zt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,kt,rt.width,rt.height,0,bt,zt,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,kt,Jt[0].width,Jt[0].height,rt.depth);for(let Y=0,Q=Jt.length;Y<Q;Y++)if(wt=Jt[Y],S.format!==ei)if(bt!==null)if(Yt){if(U)if(S.layerUpdates.size>0){let vt=mh(wt.width,wt.height,S.format,S.type);for(let xt of S.layerUpdates){let Gt=wt.data.subarray(xt*vt/wt.data.BYTES_PER_ELEMENT,(xt+1)*vt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,xt,wt.width,wt.height,1,bt,Gt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,rt.depth,bt,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,kt,wt.width,wt.height,rt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,rt.depth,bt,zt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,kt,wt.width,wt.height,rt.depth,0,bt,zt,wt.data)}else{Yt&&le&&e.texStorage2D(s.TEXTURE_2D,gt,kt,Jt[0].width,Jt[0].height);for(let Y=0,Q=Jt.length;Y<Q;Y++)wt=Jt[Y],S.format!==ei?bt!==null?Yt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,wt.width,wt.height,bt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?U&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,wt.width,wt.height,bt,zt,wt.data):e.texImage2D(s.TEXTURE_2D,Y,kt,wt.width,wt.height,0,bt,zt,wt.data)}else if(S.isDataArrayTexture)if(Yt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,kt,rt.width,rt.height,rt.depth),U)if(S.layerUpdates.size>0){let Y=mh(rt.width,rt.height,S.format,S.type);for(let Q of S.layerUpdates){let vt=rt.data.subarray(Q*Y/rt.data.BYTES_PER_ELEMENT,(Q+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,bt,zt,vt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,zt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,rt.width,rt.height,rt.depth,0,bt,zt,rt.data);else if(S.isData3DTexture)Yt?(le&&e.texStorage3D(s.TEXTURE_3D,gt,kt,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,zt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,kt,rt.width,rt.height,rt.depth,0,bt,zt,rt.data);else if(S.isFramebufferTexture){if(le)if(Yt)e.texStorage2D(s.TEXTURE_2D,gt,kt,rt.width,rt.height);else{let Y=rt.width,Q=rt.height;for(let vt=0;vt<gt;vt++)e.texImage2D(s.TEXTURE_2D,vt,kt,Y,Q,0,bt,zt,null),Y>>=1,Q>>=1}}else if(Jt.length>0){if(Yt&&le){let Y=Mt(Jt[0]);e.texStorage2D(s.TEXTURE_2D,gt,kt,Y.width,Y.height)}for(let Y=0,Q=Jt.length;Y<Q;Y++)wt=Jt[Y],Yt?U&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,bt,zt,wt):e.texImage2D(s.TEXTURE_2D,Y,kt,bt,zt,wt);S.generateMipmaps=!1}else if(Yt){if(le){let Y=Mt(rt);e.texStorage2D(s.TEXTURE_2D,gt,kt,Y.width,Y.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,zt,rt)}else e.texImage2D(s.TEXTURE_2D,0,kt,bt,zt,rt);g(S)&&p($),At.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function it(R,S,F){if(S.image.length!==6)return;let $=Ot(R,S),et=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+F);let Z=i.get(et);if(et.version!==Z.__version||$===!0){e.activeTexture(s.TEXTURE0+F);let At=Kt.getPrimaries(Kt.workingColorSpace),mt=S.colorSpace===li?null:Kt.getPrimaries(S.colorSpace),St=S.colorSpace===li||At===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let Q=0;Q<6;Q++)!Zt&&!rt?bt[Q]=x(S.image[Q],!0,n.maxCubemapSize):bt[Q]=rt?S.image[Q].image:S.image[Q],bt[Q]=Bt(S,bt[Q]);let zt=bt[0],kt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Jt=M(S.internalFormat,kt,wt,S.colorSpace),Yt=S.isVideoTexture!==!0,le=Z.__version===void 0||$===!0,U=et.dataReady,gt=I(S,zt);pt(s.TEXTURE_CUBE_MAP,S);let Y;if(Zt){Yt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Jt,zt.width,zt.height);for(let Q=0;Q<6;Q++){Y=bt[Q].mipmaps;for(let vt=0;vt<Y.length;vt++){let xt=Y[vt];S.format!==ei?kt!==null?Yt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,xt.width,xt.height,kt,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Jt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,xt.width,xt.height,kt,wt,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Jt,xt.width,xt.height,0,kt,wt,xt.data)}}}else{if(Y=S.mipmaps,Yt&&le){Y.length>0&&gt++;let Q=Mt(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Yt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt[Q].width,bt[Q].height,kt,wt,bt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,bt[Q].width,bt[Q].height,0,kt,wt,bt[Q].data);for(let vt=0;vt<Y.length;vt++){let Gt=Y[vt].image[Q].image;Yt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Gt.width,Gt.height,kt,wt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Jt,Gt.width,Gt.height,0,kt,wt,Gt.data)}}else{Yt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,kt,wt,bt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,kt,wt,bt[Q]);for(let vt=0;vt<Y.length;vt++){let xt=Y[vt];Yt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,kt,wt,xt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Jt,kt,wt,xt.image[Q])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),Z.__version=et.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function yt(R,S,F,$,et,Z){let At=r.convert(F.format,F.colorSpace),mt=r.convert(F.type),St=M(F.internalFormat,At,mt,F.colorSpace),Zt=i.get(S),rt=i.get(F);if(rt.__renderTarget=S,!Zt.__hasExternalTextures){let bt=Math.max(1,S.width>>Z),zt=Math.max(1,S.height>>Z);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,St,bt,zt,S.depth,0,At,mt,null):e.texImage2D(et,Z,St,bt,zt,0,At,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Et(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,et,rt.__webglTexture,0,st(S)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,et,rt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,S,F){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let $=S.depthTexture,et=$&&$.isDepthTexture?$.type:null,Z=y(S.stencilBuffer,et),At=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=st(S);Et(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Z,S.width,S.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Z,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Z,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,R)}else{let $=S.textures;for(let et=0;et<$.length;et++){let Z=$[et],At=r.convert(Z.format,Z.colorSpace),mt=r.convert(Z.type),St=M(Z.internalFormat,At,mt,Z.colorSpace),Zt=st(S);F&&Et(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,St,S.width,S.height):Et(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,St,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,St,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let et=$.__webglTexture,Z=st(S);if(S.depthTexture.format===Fn)Et(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(S.depthTexture.format===qn)Et(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ht(R){let S=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=$}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,R)}else if(F){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=s.createRenderbuffer(),at(S.__webglDepthbuffer[$],R,!1);else{let et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),at(S.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(R,S,F){let $=i.get(R);S!==void 0&&yt($.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Ht(R)}function jt(R){let S=R.texture,F=i.get(R),$=i.get(S);R.addEventListener("dispose",b);let et=R.textures,Z=R.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=S.version,a.memory.textures++),Z){F.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[mt]=[];for(let St=0;St<S.mipmaps.length;St++)F.__webglFramebuffer[mt][St]=s.createFramebuffer()}else F.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)F.__webglFramebuffer[mt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(At)for(let mt=0,St=et.length;mt<St;mt++){let Zt=i.get(et[mt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Et(R)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let mt=0;mt<et.length;mt++){let St=et[mt];F.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[mt]);let Zt=r.convert(St.format,St.colorSpace),rt=r.convert(St.type),bt=M(St.internalFormat,Zt,rt,St.colorSpace,R.isXRRenderTarget===!0),zt=st(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,bt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,F.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),at(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),pt(s.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)yt(F.__webglFramebuffer[mt][St],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else yt(F.__webglFramebuffer[mt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let mt=0,St=et.length;mt<St;mt++){let Zt=et[mt],rt=i.get(Zt);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),pt(s.TEXTURE_2D,Zt),yt(F.__webglFramebuffer,R,Zt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),g(Zt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,$.__webglTexture),pt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)yt(F.__webglFramebuffer[St],R,S,s.COLOR_ATTACHMENT0,mt,St);else yt(F.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,mt,0);g(S)&&p(mt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function tt(R){let S=R.textures;for(let F=0,$=S.length;F<$;F++){let et=S[F];if(g(et)){let Z=E(R),At=i.get(et).__webglTexture;e.bindTexture(Z,At),p(Z),e.unbindTexture()}}}let lt=[],L=[];function It(R){if(R.samples>0){if(Et(R)===!1){let S=R.textures,F=R.width,$=R.height,et=s.COLOR_BUFFER_BIT,Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=i.get(R),mt=S.length>1;if(mt)for(let St=0;St<S.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<S.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let Zt=i.get(S[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,et,s.NEAREST),l===!0&&(lt.length=0,L.length=0,lt.push(s.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(lt.push(Z),L.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<S.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let Zt=i.get(S[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function st(R){return Math.min(n.maxSamples,R.samples)}function Et(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Bt(R,S){let F=R.colorSpace,$=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==is&&F!==li&&(Kt.getTransfer(F)===ne?($!==ei||et!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function Mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Ft,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Et}function j0(s,t){function e(i,n=li){let r,a=Kt.getTransfer(n);if(i===Ci)return s.UNSIGNED_BYTE;if(i===Xl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return s.BYTE;if(i===Bh)return s.SHORT;if(i===As)return s.UNSIGNED_SHORT;if(i===Wl)return s.INT;if(i===cn)return s.UNSIGNED_INT;if(i===hi)return s.FLOAT;if(i===si)return s.HALF_FLOAT;if(i===Oh)return s.ALPHA;if(i===Fh)return s.RGB;if(i===ei)return s.RGBA;if(i===kh)return s.LUMINANCE;if(i===Hh)return s.LUMINANCE_ALPHA;if(i===Fn)return s.DEPTH_COMPONENT;if(i===qn)return s.DEPTH_STENCIL;if(i===ql)return s.RED;if(i===$l)return s.RED_INTEGER;if(i===Vh)return s.RG;if(i===Zl)return s.RG_INTEGER;if(i===Kl)return s.RGBA_INTEGER;if(i===br||i===wr||i===Tr||i===Ar)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bo||i===wo||i===To||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Co)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Io||i===Lo||i===Do||i===Uo||i===No||i===Bo||i===zo||i===Oo||i===Fo||i===ko||i===Ho||i===Vo||i===Go||i===Wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Io)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Do)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===No)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rr||i===Xo||i===Yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rr)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===qo||i===$o||i===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var hl=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$t=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new ke,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xe({vertexShader:eg,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends Wi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=new ul,g=e.getContextAttributes(),p=null,E=null,M=[],y=[],I=new nt,T=null,b=new Pe;b.viewport=new re;let A=new Pe;A.viewport=new re;let _=[b,A],v=new hl,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=M[X];return it===void 0&&(it=new Es,M[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=M[X];return it===void 0&&(it=new Es,M[X]=it),it.getGripSpace()},this.getHand=function(X){let it=M[X];return it===void 0&&(it=new Es,M[X]=it),it.getHandSpace()};function O(X){let it=y.indexOf(X.inputSource);if(it===-1)return;let yt=M[it];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",q);for(let X=0;X<M.length;X++){let it=y[X];it!==null&&(y[X]=null,M[X].disconnect(it))}P=null,z=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,E=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",k),n.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),n.renderState.layers===void 0){let it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Oe(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,yt=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?qn:Fn,yt=g.stencil?Yn:cn);let Ut={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Ut),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Oe(u.textureWidth,u.textureHeight,{format:ei,type:Ci,depthTexture:new Fr(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ot.setContext(n),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(X){for(let it=0;it<X.removed.length;it++){let yt=X.removed[it],at=y.indexOf(yt);at>=0&&(y[at]=null,M[at].disconnect(yt))}for(let it=0;it<X.added.length;it++){let yt=X.added[it],at=y.indexOf(yt);if(at===-1){for(let Ht=0;Ht<M.length;Ht++)if(Ht>=y.length){y.push(yt),at=Ht;break}else if(y[Ht]===null){y[Ht]=yt,at=Ht;break}if(at===-1)break}let Ut=M[at];Ut&&Ut.connect(yt)}}let G=new C,j=new C;function W(X,it,yt){G.setFromMatrixPosition(it.matrixWorld),j.setFromMatrixPosition(yt.matrixWorld);let at=G.distanceTo(j),Ut=it.projectionMatrix.elements,Ht=yt.projectionMatrix.elements,Ft=Ut[14]/(Ut[10]-1),jt=Ut[14]/(Ut[10]+1),tt=(Ut[9]+1)/Ut[5],lt=(Ut[9]-1)/Ut[5],L=(Ut[8]-1)/Ut[0],It=(Ht[8]+1)/Ht[0],st=Ft*L,Et=Ft*It,ut=at/(-L+It),Bt=ut*-L;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Bt),X.translateZ(ut),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ut[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Mt=Ft+ut,R=jt+ut,S=st-Bt,F=Et+(at-Bt),$=tt*jt/R*Mt,et=lt*jt/R*Mt;X.projectionMatrix.makePerspective(S,F,$,et,Mt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ot(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let it=X.near,yt=X.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),v.near=A.near=b.near=it,v.far=A.far=b.far=yt,(P!==v.near||z!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,z=v.far),b.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,v.layers.mask=b.layers.mask|A.layers.mask;let at=X.parent,Ut=v.cameras;ot(v,at);for(let Ht=0;Ht<Ut.length;Ht++)ot(Ut[Ht],at);Ut.length===2?W(v,b,A):v.projectionMatrix.copy(b.projectionMatrix),dt(X,v,at)};function dt(X,it,yt){yt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=$n*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let K=null;function pt(X,it){if(h=it.getViewerPose(c||a),m=it,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let at=!1;yt.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let Ht=0;Ht<yt.length;Ht++){let Ft=yt[Ht],jt=null;if(f!==null)jt=f.getViewport(Ft);else{let lt=d.getViewSubImage(u,Ft);jt=lt.viewport,Ht===0&&(t.setRenderTargetTextures(E,lt.colorTexture,u.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(E))}let tt=_[Ht];tt===void 0&&(tt=new Pe,tt.layers.enable(Ht),tt.viewport=new re,_[Ht]=tt),tt.matrix.fromArray(Ft.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ft.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(jt.x,jt.y,jt.width,jt.height),Ht===0&&(v.matrix.copy(tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(tt)}let Ut=n.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Ht=d.getDepthInformation(yt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,n.renderState)}}for(let yt=0;yt<M.length;yt++){let at=y[yt],Ut=M[yt];at!==null&&Ut!==void 0&&Ut.update(at,it,c||a)}K&&K(X,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}let Ot=new Zh;Ot.setAnimationLoop(pt),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},en=new di,ng=new ae;function sg(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,$h(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,E,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ue&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ue&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),M=E.envMap,y=E.envMapRotation;M&&(g.envMap.value=M,en.copy(y),en.x*=-1,en.y*=-1,en.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(en.y*=-1,en.z*=-1),g.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(en)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function rg(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){let y=M.program;i.uniformBlockBinding(E,y)}function c(E,M){let y=n[E.id];y===void 0&&(m(E),y=h(E),n[E.id]=y,E.addEventListener("dispose",g));let I=M.program;i.updateUBOMapping(E,I);let T=t.render.frame;r[E.id]!==T&&(u(E),r[E.id]=T)}function h(E){let M=d();E.__bindingPointIndex=M;let y=s.createBuffer(),I=E.__size,T=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,I,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let M=n[E.id],y=E.uniforms,I=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,b=y.length;T<b;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,v=A.length;_<v;_++){let P=A[_];if(f(P,T,_,I)===!0){let z=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],k=0;for(let q=0;q<O.length;q++){let G=O[q],j=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,z+k,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,M,y,I){let T=E.value,b=M+"_"+y;if(I[b]===void 0)return typeof T=="number"||typeof T=="boolean"?I[b]=T:I[b]=T.clone(),!0;{let A=I[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return I[b]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(E){let M=E.uniforms,y=0,I=16;for(let b=0,A=M.length;b<A;b++){let _=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,P=_.length;v<P;v++){let z=_[v],O=Array.isArray(z.value)?z.value:[z.value];for(let k=0,q=O.length;k<q;k++){let G=O[k],j=x(G),W=y%I,ot=W%j.boundary,dt=W+ot;y+=ot,dt!==0&&I-dt<j.storage&&(y+=I-dt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=j.storage}}}let T=y%I;return T>0&&(y+=I-T),E.__size=y,E.__cache={},this}function x(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){let M=E.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function p(){for(let E in n)s.deleteBuffer(n[E]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}var kr=class{constructor(t={}){let{canvas:e=cd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this.toneMapping=Vi,this.toneMappingExposure=1;let y=this,I=!1,T=0,b=0,A=null,_=-1,v=null,P=new re,z=new re,O=null,k=new Dt(0),q=0,G=e.width,j=e.height,W=1,ot=null,dt=null,K=new re(0,0,G,j),pt=new re(0,0,G,j),Ot=!1,X=new Cs,it=!1,yt=!1,at=new ae,Ut=new ae,Ht=new C,Ft=new re,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function lt(){return A===null?W:1}let L=i;function It(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){let N="webgl2";if(L=It(N,w),L===null)throw It(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let st,Et,ut,Bt,Mt,R,S,F,$,et,Z,At,mt,St,Zt,rt,bt,zt,kt,wt,Jt,Yt,le,U;function gt(){st=new Mm(L),st.init(),Yt=new j0(L,st),Et=new mm(L,st,t,Yt),ut=new K0(L,st),Et.reverseDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),Bt=new bm(L),Mt=new z0,R=new Q0(L,st,ut,Mt,Et,Yt,Bt),S=new xm(y),F=new ym(y),$=new Pd(L),le=new fm(L,$),et=new Sm(L,$,Bt,le),Z=new Tm(L,et,$,Bt),kt=new wm(L,Et,R),rt=new gm(Mt),At=new B0(y,S,F,st,Et,le,rt),mt=new sg(y,Mt),St=new F0,Zt=new X0(st),zt=new dm(y,S,F,ut,Z,f,l),bt=new $0(y,Z,Et),U=new rg(L,Bt,Et,ut),wt=new pm(L,st,Bt),Jt=new Em(L,st,Bt),Bt.programs=At.programs,y.capabilities=Et,y.extensions=st,y.properties=Mt,y.renderLists=St,y.shadowMap=bt,y.state=ut,y.info=Bt}gt();let Y=new dl(y,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(G,j,!1))},this.getSize=function(w){return w.set(G,j)},this.setSize=function(w,N,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,j=N,e.width=Math.floor(w*W),e.height=Math.floor(N*W),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(G*W,j*W).floor()},this.setDrawingBufferSize=function(w,N,H){G=w,j=N,W=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(K)},this.setViewport=function(w,N,H,V){w.isVector4?K.set(w.x,w.y,w.z,w.w):K.set(w,N,H,V),ut.viewport(P.copy(K).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(pt)},this.setScissor=function(w,N,H,V){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,N,H,V),ut.scissor(z.copy(pt).multiplyScalar(W).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(w){ut.setScissorTest(Ot=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(w=!0,N=!0,H=!0){let V=0;if(w){let B=!1;if(A!==null){let ct=A.texture.format;B=ct===Kl||ct===Zl||ct===$l}if(B){let ct=A.texture.type,_t=ct===Ci||ct===cn||ct===As||ct===Yn||ct===Xl||ct===Yl,Rt=zt.getClearColor(),Ct=zt.getClearAlpha(),Vt=Rt.r,Wt=Rt.g,Pt=Rt.b;_t?(m[0]=Vt,m[1]=Wt,m[2]=Pt,m[3]=Ct,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Vt,x[1]=Wt,x[2]=Pt,x[3]=Ct,L.clearBufferiv(L.COLOR,0,x))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT),H&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),St.dispose(),Zt.dispose(),Mt.dispose(),S.dispose(),F.dispose(),Z.dispose(),le.dispose(),U.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",lc),Y.removeEventListener("sessionend",cc),Zi.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Bt.autoReset,N=bt.enabled,H=bt.autoUpdate,V=bt.needsUpdate,B=bt.type;gt(),Bt.autoReset=w,bt.enabled=N,bt.autoUpdate=H,bt.needsUpdate=V,bt.type=B}function xt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gt(w){let N=w.target;N.removeEventListener("dispose",Gt),ve(N)}function ve(w){Ie(w),Mt.remove(w)}function Ie(w){let N=Mt.get(w).programs;N!==void 0&&(N.forEach(function(H){At.releaseProgram(H)}),w.isShaderMaterial&&At.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,V,B,ct){N===null&&(N=jt);let _t=B.isMesh&&B.matrixWorld.determinant()<0,Rt=hu(w,N,H,V,B);ut.setMaterial(V,_t);let Ct=H.index,Vt=1;if(V.wireframe===!0){if(Ct=et.getWireframeAttribute(H),Ct===void 0)return;Vt=2}let Wt=H.drawRange,Pt=H.attributes.position,te=Wt.start*Vt,ce=(Wt.start+Wt.count)*Vt;ct!==null&&(te=Math.max(te,ct.start*Vt),ce=Math.min(ce,(ct.start+ct.count)*Vt)),Ct!==null?(te=Math.max(te,0),ce=Math.min(ce,Ct.count)):Pt!=null&&(te=Math.max(te,0),ce=Math.min(ce,Pt.count));let he=ce-te;if(he<0||he===1/0)return;le.setup(B,V,Rt,H,Ct);let Fe,ee=wt;if(Ct!==null&&(Fe=$.get(Ct),ee=Jt,ee.setIndex(Fe)),B.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*lt()),ee.setMode(L.LINES)):ee.setMode(L.TRIANGLES);else if(B.isLine){let Lt=V.linewidth;Lt===void 0&&(Lt=1),ut.setLineWidth(Lt*lt()),B.isLineSegments?ee.setMode(L.LINES):B.isLineLoop?ee.setMode(L.LINE_LOOP):ee.setMode(L.LINE_STRIP)}else B.isPoints?ee.setMode(L.POINTS):B.isSprite&&ee.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ee.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ee.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Lt=B._multiDrawStarts,vi=B._multiDrawCounts,ie=B._multiDrawCount,Je=Ct?$.get(Ct).bytesPerElement:1,yn=Mt.get(V).currentProgram.getUniforms();for(let He=0;He<ie;He++)yn.setValue(L,"_gl_DrawID",He),ee.render(Lt[He]/Je,vi[He])}else if(B.isInstancedMesh)ee.renderInstances(te,he,B.count);else if(H.isInstancedBufferGeometry){let Lt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,vi=Math.min(H.instanceCount,Lt);ee.renderInstances(te,he,vi)}else ee.render(te,he)};function se(w,N,H){w.transparent===!0&&w.side===ye&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,qs(w,N,H),w.side=Gi,w.needsUpdate=!0,qs(w,N,H),w.side=ye):qs(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),p=Zt.get(H),p.init(N),M.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==H&&w.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let V=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){let Rt=ct[_t];se(Rt,H,B),V.add(Rt)}else se(ct,H,B),V.add(ct)}),M.pop(),p=null,V},this.compileAsync=function(w,N,H=null){let V=this.compile(w,N,H);return new Promise(B=>{function ct(){if(V.forEach(function(_t){Mt.get(_t).currentProgram.isReady()&&V.delete(_t)}),V.size===0){B(w);return}setTimeout(ct,10)}st.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ke=null;function _i(w){Ke&&Ke(w)}function lc(){Zi.stop()}function cc(){Zi.start()}let Zi=new Zh;Zi.setAnimationLoop(_i),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Ke=w,Y.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},Y.addEventListener("sessionstart",lc),Y.addEventListener("sessionend",cc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,N,A),p=Zt.get(w,M.length),p.init(N),M.push(p),Ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Ut),yt=this.localClippingEnabled,it=rt.init(this.clippingPlanes,yt),g=St.get(w,E.length),g.init(),E.push(g),Y.enabled===!0&&Y.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&Pa(ct,N,-1/0,y.sortObjects)}Pa(w,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ot,dt),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&zt.addToRenderList(g,w),this.info.render.frame++,it===!0&&rt.beginShadows();let H=p.state.shadowsArray;bt.render(H,w,N),it===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,B=g.transmissive;if(p.setupLights(),N.isArrayCamera){let ct=N.cameras;if(B.length>0)for(let _t=0,Rt=ct.length;_t<Rt;_t++){let Ct=ct[_t];uc(V,B,w,Ct)}tt&&zt.render(w);for(let _t=0,Rt=ct.length;_t<Rt;_t++){let Ct=ct[_t];hc(g,w,Ct,Ct.viewport)}}else B.length>0&&uc(V,B,w,N),tt&&zt.render(w),hc(g,w,N);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,N),le.resetDefaultState(),_=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],it===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Pa(w,N,H,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){V&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ut);let _t=Z.update(w),Rt=w.material;Rt.visible&&g.push(w,_t,Rt,H,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let _t=Z.update(w),Rt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ft.copy(_t.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){let Ct=_t.groups;for(let Vt=0,Wt=Ct.length;Vt<Wt;Vt++){let Pt=Ct[Vt],te=Rt[Pt.materialIndex];te&&te.visible&&g.push(w,_t,te,H,Ft.z,Pt)}}else Rt.visible&&g.push(w,_t,Rt,H,Ft.z,null)}}let ct=w.children;for(let _t=0,Rt=ct.length;_t<Rt;_t++)Pa(ct[_t],N,H,V)}function hc(w,N,H,V){let B=w.opaque,ct=w.transmissive,_t=w.transparent;p.setupLightsView(H),it===!0&&rt.setGlobalState(y.clippingPlanes,H),V&&ut.viewport(P.copy(V)),B.length>0&&Ys(B,N,H),ct.length>0&&Ys(ct,N,H),_t.length>0&&Ys(_t,N,H),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function uc(w,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Oe(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?si:Ci,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let ct=p.state.transmissionRenderTarget[V.id],_t=V.viewport||P;ct.setSize(_t.z,_t.w);let Rt=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(k),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),tt&&zt.render(H);let Ct=y.toneMapping;y.toneMapping=Vi;let Vt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),it===!0&&rt.setGlobalState(y.clippingPlanes,V),Ys(w,H,V),R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct),st.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Pt=0,te=N.length;Pt<te;Pt++){let ce=N[Pt],he=ce.object,Fe=ce.geometry,ee=ce.material,Lt=ce.group;if(ee.side===ye&&he.layers.test(V.layers)){let vi=ee.side;ee.side=Ue,ee.needsUpdate=!0,dc(he,H,V,Fe,ee,Lt),ee.side=vi,ee.needsUpdate=!0,Wt=!0}}Wt===!0&&(R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct))}y.setRenderTarget(Rt),y.setClearColor(k,q),Vt!==void 0&&(V.viewport=Vt),y.toneMapping=Ct}function Ys(w,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ct=w.length;B<ct;B++){let _t=w[B],Rt=_t.object,Ct=_t.geometry,Vt=V===null?_t.material:V,Wt=_t.group;Rt.layers.test(H.layers)&&dc(Rt,N,H,Ct,Vt,Wt)}}function dc(w,N,H,V,B,ct){w.onBeforeRender(y,N,H,V,B,ct),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(y,N,H,V,w,ct),B.transparent===!0&&B.side===ye&&B.forceSinglePass===!1?(B.side=Ue,B.needsUpdate=!0,y.renderBufferDirect(H,N,V,B,w,ct),B.side=Gi,B.needsUpdate=!0,y.renderBufferDirect(H,N,V,B,w,ct),B.side=ye):y.renderBufferDirect(H,N,V,B,w,ct),w.onAfterRender(y,N,H,V,B,ct)}function qs(w,N,H){N.isScene!==!0&&(N=jt);let V=Mt.get(w),B=p.state.lights,ct=p.state.shadowsArray,_t=B.state.version,Rt=At.getParameters(w,B.state,ct,N,H),Ct=At.getProgramCacheKey(Rt),Vt=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?F:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",Gt),Vt=new Map,V.programs=Vt);let Wt=Vt.get(Ct);if(Wt!==void 0){if(V.currentProgram===Wt&&V.lightsStateVersion===_t)return pc(w,Rt),Wt}else Rt.uniforms=At.getUniforms(w),w.onBeforeCompile(Rt,y),Wt=At.acquireProgram(Rt,Ct),Vt.set(Ct,Wt),V.uniforms=Rt.uniforms;let Pt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),pc(w,Rt),V.needsLights=du(w),V.lightsStateVersion=_t,V.needsLights&&(Pt.ambientLightColor.value=B.state.ambient,Pt.lightProbe.value=B.state.probe,Pt.directionalLights.value=B.state.directional,Pt.directionalLightShadows.value=B.state.directionalShadow,Pt.spotLights.value=B.state.spot,Pt.spotLightShadows.value=B.state.spotShadow,Pt.rectAreaLights.value=B.state.rectArea,Pt.ltc_1.value=B.state.rectAreaLTC1,Pt.ltc_2.value=B.state.rectAreaLTC2,Pt.pointLights.value=B.state.point,Pt.pointLightShadows.value=B.state.pointShadow,Pt.hemisphereLights.value=B.state.hemi,Pt.directionalShadowMap.value=B.state.directionalShadowMap,Pt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pt.spotShadowMap.value=B.state.spotShadowMap,Pt.spotLightMatrix.value=B.state.spotLightMatrix,Pt.spotLightMap.value=B.state.spotLightMap,Pt.pointShadowMap.value=B.state.pointShadowMap,Pt.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Wt,V.uniformsList=null,Wt}function fc(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Hn.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function pc(w,N){let H=Mt.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function hu(w,N,H,V,B){N.isScene!==!0&&(N=jt),R.resetTextureUnits();let ct=N.fog,_t=V.isMeshStandardMaterial?N.environment:null,Rt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:is,Ct=(V.isMeshStandardMaterial?F:S).get(V.envMap||_t),Vt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Wt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!H.morphAttributes.position,te=!!H.morphAttributes.normal,ce=!!H.morphAttributes.color,he=Vi;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(he=y.toneMapping);let Fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=Fe!==void 0?Fe.length:0,Lt=Mt.get(V),vi=p.state.lights;if(it===!0&&(yt===!0||w!==v)){let qe=w===v&&V.id===_;rt.setState(V,w,qe)}let ie=!1;V.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==vi.state.version||Lt.outputColorSpace!==Rt||B.isBatchedMesh&&Lt.batching===!1||!B.isBatchedMesh&&Lt.batching===!0||B.isBatchedMesh&&Lt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Lt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Lt.instancing===!1||!B.isInstancedMesh&&Lt.instancing===!0||B.isSkinnedMesh&&Lt.skinning===!1||!B.isSkinnedMesh&&Lt.skinning===!0||B.isInstancedMesh&&Lt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Lt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Lt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Lt.instancingMorph===!1&&B.morphTexture!==null||Lt.envMap!==Ct||V.fog===!0&&Lt.fog!==ct||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Vt||Lt.vertexTangents!==Wt||Lt.morphTargets!==Pt||Lt.morphNormals!==te||Lt.morphColors!==ce||Lt.toneMapping!==he||Lt.morphTargetsCount!==ee)&&(ie=!0):(ie=!0,Lt.__version=V.version);let Je=Lt.currentProgram;ie===!0&&(Je=qs(V,N,B));let yn=!1,He=!1,cs=!1,ue=Je.getUniforms(),ai=Lt.uniforms;if(ut.useProgram(Je.program)&&(yn=!0,He=!0,cs=!0),V.id!==_&&(_=V.id,He=!0),yn||v!==w){ut.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),ud(at),dd(at),ue.setValue(L,"projectionMatrix",at)):ue.setValue(L,"projectionMatrix",w.projectionMatrix),ue.setValue(L,"viewMatrix",w.matrixWorldInverse);let Di=ue.map.cameraPosition;Di!==void 0&&Di.setValue(L,Ht.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&ue.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ue.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,He=!0,cs=!0)}if(B.isSkinnedMesh){ue.setOptional(L,B,"bindMatrix"),ue.setOptional(L,B,"bindMatrixInverse");let qe=B.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),ue.setValue(L,"boneTexture",qe.boneTexture,R))}B.isBatchedMesh&&(ue.setOptional(L,B,"batchingTexture"),ue.setValue(L,"batchingTexture",B._matricesTexture,R),ue.setOptional(L,B,"batchingIdTexture"),ue.setValue(L,"batchingIdTexture",B._indirectTexture,R),ue.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&ue.setValue(L,"batchingColorTexture",B._colorsTexture,R));let hs=H.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&kt.update(B,H,Je),(He||Lt.receiveShadow!==B.receiveShadow)&&(Lt.receiveShadow=B.receiveShadow,ue.setValue(L,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ai.envMap.value=Ct,ai.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(ai.envMapIntensity.value=N.environmentIntensity),He&&(ue.setValue(L,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&uu(ai,cs),ct&&V.fog===!0&&mt.refreshFogUniforms(ai,ct),mt.refreshMaterialUniforms(ai,V,W,j,p.state.transmissionRenderTarget[w.id]),Hn.upload(L,fc(Lt),ai,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Hn.upload(L,fc(Lt),ai,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ue.setValue(L,"center",B.center),ue.setValue(L,"modelViewMatrix",B.modelViewMatrix),ue.setValue(L,"normalMatrix",B.normalMatrix),ue.setValue(L,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let qe=V.uniformsGroups;for(let Di=0,Ui=qe.length;Di<Ui;Di++){let mc=qe[Di];U.update(mc,Je),U.bind(mc,Je)}}return Je}function uu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function du(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,N,H){Mt.get(w.texture).__webglTexture=N,Mt.get(w.depthTexture).__webglTexture=H;let V=Mt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let H=Mt.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){A=w,T=N,b=H;let V=!0,B=null,ct=!1,_t=!1;if(w){let Ct=Mt.get(w);if(Ct.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(Ct.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Ct.__hasExternalTextures)R.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pt=w.depthTexture;if(Ct.__boundDepthTexture!==Pt){if(Pt!==null&&Mt.has(Pt)&&(w.width!==Pt.image.width||w.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);let Wt=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?B=Wt[N][H]:B=Wt[N],ct=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?B=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[H]:B=Wt,P.copy(w.viewport),z.copy(w.scissor),O=w.scissorTest}else P.copy(K).multiplyScalar(W).floor(),z.copy(pt).multiplyScalar(W).floor(),O=Ot;if(ut.bindFramebuffer(L.FRAMEBUFFER,B)&&V&&ut.drawBuffers(w,B),ut.viewport(P),ut.scissor(z),ut.setScissorTest(O),ct){let Ct=Mt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ct.__webglTexture,H)}else if(_t){let Ct=Mt.get(w.texture),Vt=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,H||0,Vt)}_=-1},this.readRenderTargetPixels=function(w,N,H,V,B,ct,_t){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){ut.bindFramebuffer(L.FRAMEBUFFER,Rt);try{let Ct=w.texture,Vt=Ct.format,Wt=Ct.type;if(!Et.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&H>=0&&H<=w.height-B&&L.readPixels(N,H,V,B,Yt.convert(Vt),Yt.convert(Wt),ct)}finally{let Ct=A!==null?Mt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,V,B,ct,_t){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){let Ct=w.texture,Vt=Ct.format,Wt=Ct.type;if(!Et.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&H>=0&&H<=w.height-B){ut.bindFramebuffer(L.FRAMEBUFFER,Rt);let Pt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Pt),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(N,H,V,B,Yt.convert(Vt),Yt.convert(Wt),0);let te=A!==null?Mt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,te);let ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hd(L,ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Pt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(Pt),L.deleteSync(ce),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,H=0){w.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),B=Math.floor(w.image.width*V),ct=Math.floor(w.image.height*V),_t=N!==null?N.x:0,Rt=N!==null?N.y:0;R.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,_t,Rt,B,ct),ut.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,V=null,B=0){w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],B=arguments[3]||0,H=null);let ct,_t,Rt,Ct,Vt,Wt,Pt,te,ce,he=w.isCompressedTexture?w.mipmaps[B]:w.image;H!==null?(ct=H.max.x-H.min.x,_t=H.max.y-H.min.y,Rt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,Vt=H.min.y,Wt=H.isBox3?H.min.z:0):(ct=he.width,_t=he.height,Rt=he.depth||1,Ct=0,Vt=0,Wt=0),V!==null?(Pt=V.x,te=V.y,ce=V.z):(Pt=0,te=0,ce=0);let Fe=Yt.convert(N.format),ee=Yt.convert(N.type),Lt;N.isData3DTexture?(R.setTexture3D(N,0),Lt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Lt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Lt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let vi=L.getParameter(L.UNPACK_ROW_LENGTH),ie=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Je=L.getParameter(L.UNPACK_SKIP_PIXELS),yn=L.getParameter(L.UNPACK_SKIP_ROWS),He=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,he.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let cs=w.isDataArrayTexture||w.isData3DTexture,ue=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ai=Mt.get(w),hs=Mt.get(N),qe=Mt.get(ai.__renderTarget),Di=Mt.get(hs.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,qe.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<Rt;Ui++)cs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,B,Wt+Ui),w.isDepthTexture?(ue&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(N).__webglTexture,B,ce+Ui),L.blitFramebuffer(Ct,Vt,ct,_t,Pt,te,ct,_t,L.DEPTH_BUFFER_BIT,L.NEAREST)):ue?L.copyTexSubImage3D(Lt,B,Pt,te,ce+Ui,Ct,Vt,ct,_t):L.copyTexSubImage2D(Lt,B,Pt,te,ce+Ui,Ct,Vt,ct,_t);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ue?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Lt,B,Pt,te,ce,ct,_t,Rt,Fe,ee,he.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,B,Pt,te,ce,ct,_t,Rt,Fe,he.data):L.texSubImage3D(Lt,B,Pt,te,ce,ct,_t,Rt,Fe,ee,he):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Pt,te,ct,_t,Fe,ee,he.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Pt,te,he.width,he.height,Fe,he.data):L.texSubImage2D(L.TEXTURE_2D,B,Pt,te,ct,_t,Fe,ee,he);L.pixelStorei(L.UNPACK_ROW_LENGTH,vi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Je),L.pixelStorei(L.UNPACK_SKIP_ROWS,yn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,He),B===0&&N.generateMipmaps&&L.generateMipmap(Lt),ut.unbindTexture()},this.copyTextureToTexture3D=function(w,N,H=null,V=null,B=0){return w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],B=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,H,V,B)},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,ut.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}},Hr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fl=class extends ke{constructor(t=null,e=1,i=1,n,r,a,o,l,c=We,h=We,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Re{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nn=new ae,gh=new ae,mr=[],xh=new Pi,ag=new ae,ms=new D,gs=new Ii,hn=class extends D{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nn),xh.copy(t.boundingBox).applyMatrix4(Nn),this.boundingBox.union(xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nn),gs.copy(t.boundingSphere).applyMatrix4(Nn),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),t.ray.intersectsSphere(gs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Nn),gh.multiplyMatrices(i,Nn),ms.matrixWorld=gh,ms.raycast(t,mr);for(let a=0,o=mr.length;a<o;a++){let l=mr[a];l.instanceId=r,l.object=this,e.push(l)}mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new fl(new Float32Array(n*this.count),n,this.count,ql,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var un=class extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gr=new C,Wr=new C,_h=new ae,xs=new Rs,gr=new Ii,ro=new C,vh=new C,Is=class extends ge{constructor(t=new de,e=new un){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Gr.fromBufferAttribute(e,n-1),Wr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Gr.distanceTo(Wr);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(n),gr.radius+=r,t.ray.intersectsSphere(gr)===!1)return;_h.copy(n).invert(),xs.copy(t.ray).applyMatrix4(_h);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),E=h.getX(x+1),M=xr(this,t,xs,l,p,E);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=xr(this,t,xs,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=xr(this,t,xs,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=xr(this,t,xs,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xr(s,t,e,i,n,r){let a=s.geometry.attributes.position;if(Gr.fromBufferAttribute(a,n),Wr.fromBufferAttribute(a,r),e.distanceSqToSegment(Gr,Wr,ro,vh)>i)return;ro.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ro);if(!(l<t.near||l>t.far))return{distance:l,point:vh.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var yh=new C,Mh=new C,Xr=class extends Is{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)yh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+yh.distanceTo(Mh);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qn=class extends Li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sh=new ae,pl=new Rs,_r=new Ii,vr=new C,Ls=class extends ge{constructor(t=new de,e=new Qn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(n),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;Sh.copy(n).invert(),pl.copy(t.ray).applyMatrix4(Sh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,x=f;m<x;m++){let g=c.getX(m);vr.fromBufferAttribute(d,g),Eh(vr,g,l,n,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,x=f;m<x;m++)vr.fromBufferAttribute(d,m),Eh(vr,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eh(s,t,e,i,n,r,a){let o=pl.distanceSqToPoint(s);if(o<e){let l=new C;pl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fi=class extends ke{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new nt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new C,n=[],r=[],a=[],o=new C,l=new ae;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ae(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Ae(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ds=class extends Ze{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ml=class extends Ds{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jl(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var yr=new C,ao=new jl,oo=new jl,lo=new jl,gl=class extends Ze{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(yr.subVectors(n[0],n[1]).add(n[0]),c=yr);let d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(yr.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ao.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),oo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),lo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),oo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),lo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ao.calc(l),oo.calc(l),lo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bh(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function og(s,t){let e=1-s;return e*e*t}function lg(s,t){return 2*(1-s)*s*t}function cg(s,t){return s*s*t}function bs(s,t,e,i){return og(s,t)+lg(s,e)+cg(s,i)}function hg(s,t){let e=1-s;return e*e*e*t}function ug(s,t){let e=1-s;return 3*e*e*s*t}function dg(s,t){return 3*(1-s)*s*s*t}function fg(s,t){return s*s*s*t}function ws(s,t,e,i,n){return hg(s,t)+ug(s,e)+dg(s,i)+fg(s,n)}var Yr=class extends Ze{constructor(t=new nt,e=new nt,i=new nt,n=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ws(t,n.x,r.x,a.x,o.x),ws(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends Ze{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ws(t,n.x,r.x,a.x,o.x),ws(t,n.y,r.y,a.y,o.y),ws(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Ze{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Ze{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Ze{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(bs(t,n.x,r.x,a.x),bs(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Ze{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(bs(t,n.x,r.x,a.x),bs(t,n.y,r.y,a.y),bs(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(bh(o,l.x,c.x,h.x,d.x),bh(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new nt().fromArray(n))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:gl,CubicBezierCurve:Yr,CubicBezierCurve3:xl,EllipseCurve:Ds,LineCurve:qr,LineCurve3:_l,QuadraticBezierCurve:$r,QuadraticBezierCurve3:vl,SplineCurve:Zr}),Ml=class extends Ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new yl[n.type]().fromJSON(n))}return this}},Kr=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qr(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new $r(this.currentPoint.clone(),new nt(t,e),new nt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Yr(this.currentPoint.clone(),new nt(t,e),new nt(i,n),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Zr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Ds(t,e,i,n,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Us=class s extends de{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class s extends de{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=i/2,p=0;E(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function E(){let y=new C,I=new C,T=0,b=(e-t)/i;for(let A=0;A<=r;A++){let _=[],v=A/r,P=v*(e-t)+t;for(let z=0;z<=n;z++){let O=z/n,k=O*l+o,q=Math.sin(k),G=Math.cos(k);I.x=P*q,I.y=-v*i+g,I.z=P*G,d.push(I.x,I.y,I.z),y.set(q,b,G).normalize(),u.push(y.x,y.y,y.z),f.push(O,1-v),_.push(m++)}x.push(_)}for(let A=0;A<n;A++)for(let _=0;_<r;_++){let v=x[_][A],P=x[_+1][A],z=x[_+1][A+1],O=x[_][A+1];(t>0||_!==0)&&(h.push(v,P,O),T+=3),(e>0||_!==r-1)&&(h.push(P,z,O),T+=3)}c.addGroup(p,T,0),p+=T}function M(y){let I=m,T=new nt,b=new C,A=0,_=y===!0?t:e,v=y===!0?1:-1;for(let z=1;z<=n;z++)d.push(0,g*v,0),u.push(0,v,0),f.push(.5,.5),m++;let P=m;for(let z=0;z<=n;z++){let k=z/n*l+o,q=Math.cos(k),G=Math.sin(k);b.x=_*G,b.y=g*v,b.z=_*q,d.push(b.x,b.y,b.z),u.push(0,v,0),T.x=q*.5+.5,T.y=G*.5*v+.5,f.push(T.x,T.y),m++}for(let z=0;z<n;z++){let O=I+z,k=P+z;y===!0?h.push(k,k+1,O):h.push(k+1,k,O),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ce=class s extends _e{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jr=class s extends de{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let M=new C,y=new C,I=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],I),l(M,y,I,E)}function l(E,M,y,I){let T=I+1,b=[];for(let A=0;A<=T;A++){b[A]=[];let _=E.clone().lerp(y,A/T),v=M.clone().lerp(y,A/T),P=T-A;for(let z=0;z<=P;z++)z===0&&A===T?b[A][z]=_:b[A][z]=_.clone().lerp(v,z/P)}for(let A=0;A<T;A++)for(let _=0;_<2*(T-A)-1;_++){let v=Math.floor(_/2);_%2===0?(u(b[A][v+1]),u(b[A+1][v]),u(b[A][v])):(u(b[A][v+1]),u(b[A+1][v+1]),u(b[A+1][v]))}}function c(E){let M=new C;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(E),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let E=new C;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let y=g(E)/2/Math.PI+.5,I=p(E)/Math.PI+.5;a.push(y,1-I)}m(),d()}function d(){for(let E=0;E<a.length;E+=6){let M=a[E+0],y=a[E+2],I=a[E+4],T=Math.max(M,y,I),b=Math.min(M,y,I);T>.9&&b<.1&&(M<.2&&(a[E+0]+=1),y<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function f(E,M){let y=E*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let E=new C,M=new C,y=new C,I=new C,T=new nt,b=new nt,A=new nt;for(let _=0,v=0;_<r.length;_+=9,v+=6){E.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),T.set(a[v+0],a[v+1]),b.set(a[v+2],a[v+3]),A.set(a[v+4],a[v+5]),I.copy(E).add(M).add(y).divideScalar(3);let P=g(I);x(T,v+0,E,P),x(b,v+2,M,P),x(A,v+4,y,P)}}function x(E,M,y,I){I<0&&E.x===1&&(a[M]=E.x-1),y.x===0&&y.z===0&&(a[M]=I/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Ns=class s extends Jr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Yi=class extends Kr{constructor(t){super(t),this.uuid=xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Kr().fromJSON(n))}return this}},pg={triangulate:function(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=tu(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(i&&(r=vg(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<n;m+=e)d=s[m],u=s[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Bs(r,a,e,o,l,f,0),a}};function tu(s,t,e,i,n){let r,a;if(n===Pg(s,t,e,i)>0)for(r=t;r<e;r+=i)a=wh(r,s[r],s[r+1],a);else for(r=e-i;r>=t;r-=i)a=wh(r,s[r],s[r+1],a);return a&&oa(a,a.next)&&(Os(a),a=a.next),a}function dn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(oa(e,e.next)||me(e.prev,e,e.next)===0)){if(Os(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Bs(s,t,e,i,n,r,a){if(!s)return;!a&&r&&bg(s,i,n,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?gg(s,i,n,r):mg(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Os(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=xg(dn(s),t,e),Bs(s,t,e,i,n,r,2)):a===2&&_g(s,t,e,i,n,r):Bs(dn(s),t,e,i,n,r,1);break}}}function mg(s){let t=s.prev,e=s,i=s.next;if(me(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=n<r?n<a?n:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=n>r?n>a?n:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&On(n,o,r,l,a,c,m.x,m.y)&&me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gg(s,t,e,i){let n=s.prev,r=s,a=s.next;if(me(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=Sl(f,m,t,e,i),E=Sl(x,g,t,e,i),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=p&&y&&y.z<=E;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==n&&M!==a&&On(o,h,l,d,c,u,M.x,M.y)&&me(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==n&&y!==a&&On(o,h,l,d,c,u,y.x,y.y)&&me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==n&&M!==a&&On(o,h,l,d,c,u,M.x,M.y)&&me(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==n&&y!==a&&On(o,h,l,d,c,u,y.x,y.y)&&me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xg(s,t,e){let i=s;do{let n=i.prev,r=i.next.next;!oa(n,r)&&eu(n,i,i.next,r)&&zs(n,r)&&zs(r,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Os(i),Os(i.next),i=s=r),i=i.next}while(i!==s);return dn(i)}function _g(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ag(a,o)){let l=iu(a,o);a=dn(a,a.next),l=dn(l,l.next),Bs(a,t,e,i,n,r,0),Bs(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function vg(s,t,e,i){let n=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=tu(s,o,l,i,!1),c===c.next&&(c.steiner=!0),n.push(Tg(c));for(n.sort(yg),r=0;r<n.length;r++)e=Mg(n[r],e);return e}function yg(s,t){return s.x-t.x}function Mg(s,t){let e=Sg(s,t);if(!e)return t;let i=iu(e,s);return dn(i,i.next),dn(e,e.next)}function Sg(s,t){let e=t,i=-1/0,n,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,n=e.x<e.next.x?e:e.next,u===r))return n}e=e.next}while(e!==t);if(!n)return null;let o=n,l=n.x,c=n.y,h=1/0,d;e=n;do r>=e.x&&e.x>=l&&r!==e.x&&On(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),zs(e,s)&&(d<h||d===h&&(e.x>n.x||e.x===n.x&&Eg(n,e)))&&(n=e,h=d)),e=e.next;while(e!==o);return n}function Eg(s,t){return me(s.prev,s,t.prev)<0&&me(t.next,s,s.next)<0}function bg(s,t,e,i){let n=s;do n.z===0&&(n.z=Sl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,wg(n)}function wg(s){let t,e,i,n,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;e=i}r.nextZ=null,c*=2}while(a>1);return s}function Sl(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Tg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function On(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Ag(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Rg(s,t)&&(zs(s,t)&&zs(t,s)&&Cg(s,t)&&(me(s.prev,s,t.prev)||me(s,t.prev,t))||oa(s,t)&&me(s.prev,s,s.next)>0&&me(t.prev,t,t.next)>0)}function me(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function oa(s,t){return s.x===t.x&&s.y===t.y}function eu(s,t,e,i){let n=Sr(me(s,t,e)),r=Sr(me(s,t,i)),a=Sr(me(e,i,s)),o=Sr(me(e,i,t));return!!(n!==r&&a!==o||n===0&&Mr(s,e,t)||r===0&&Mr(s,i,t)||a===0&&Mr(e,s,i)||o===0&&Mr(e,t,i))}function Mr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Sr(s){return s>0?1:s<0?-1:0}function Rg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&eu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function zs(s,t){return me(s.prev,s,s.next)<0?me(s,t,s.next)>=0&&me(s,s.prev,t)>=0:me(s,t,s.prev)<0||me(s,s.next,t)<0}function Cg(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function iu(s,t){let e=new El(s.i,s.x,s.y),i=new El(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wh(s,t,e,i){let n=new El(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Os(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function El(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Pg(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Ts=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Th(t),Ah(i,t);let a=t.length;e.forEach(Th);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Ah(i,e[l]);let o=pg.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Th(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ah(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var fn=class s extends de{constructor(t=new Yi([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(n,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Ig,M,y=!1,I,T,b,A;p&&(M=p.getSpacedPoints(h),y=!0,u=!1,I=p.computeFrenetFrames(h,!1),T=new C,b=new C,A=new C),u||(g=0,f=0,m=0,x=0);let _=o.extractPoints(c),v=_.shape,P=_.holes;if(!Ts.isClockWise(v)){v=v.reverse();for(let tt=0,lt=P.length;tt<lt;tt++){let L=P[tt];Ts.isClockWise(L)&&(P[tt]=L.reverse())}}let O=Ts.triangulateShape(v,P),k=v;for(let tt=0,lt=P.length;tt<lt;tt++){let L=P[tt];v=v.concat(L)}function q(tt,lt,L){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(lt,L)}let G=v.length,j=O.length;function W(tt,lt,L){let It,st,Et,ut=tt.x-lt.x,Bt=tt.y-lt.y,Mt=L.x-tt.x,R=L.y-tt.y,S=ut*ut+Bt*Bt,F=ut*R-Bt*Mt;if(Math.abs(F)>Number.EPSILON){let $=Math.sqrt(S),et=Math.sqrt(Mt*Mt+R*R),Z=lt.x-Bt/$,At=lt.y+ut/$,mt=L.x-R/et,St=L.y+Mt/et,Zt=((mt-Z)*R-(St-At)*Mt)/(ut*R-Bt*Mt);It=Z+ut*Zt-tt.x,st=At+Bt*Zt-tt.y;let rt=It*It+st*st;if(rt<=2)return new nt(It,st);Et=Math.sqrt(rt/2)}else{let $=!1;ut>Number.EPSILON?Mt>Number.EPSILON&&($=!0):ut<-Number.EPSILON?Mt<-Number.EPSILON&&($=!0):Math.sign(Bt)===Math.sign(R)&&($=!0),$?(It=-Bt,st=ut,Et=Math.sqrt(S)):(It=ut,st=Bt,Et=Math.sqrt(S/2))}return new nt(It/Et,st/Et)}let ot=[];for(let tt=0,lt=k.length,L=lt-1,It=tt+1;tt<lt;tt++,L++,It++)L===lt&&(L=0),It===lt&&(It=0),ot[tt]=W(k[tt],k[L],k[It]);let dt=[],K,pt=ot.concat();for(let tt=0,lt=P.length;tt<lt;tt++){let L=P[tt];K=[];for(let It=0,st=L.length,Et=st-1,ut=It+1;It<st;It++,Et++,ut++)Et===st&&(Et=0),ut===st&&(ut=0),K[It]=W(L[It],L[Et],L[ut]);dt.push(K),pt=pt.concat(K)}for(let tt=0;tt<g;tt++){let lt=tt/g,L=f*Math.cos(lt*Math.PI/2),It=m*Math.sin(lt*Math.PI/2)+x;for(let st=0,Et=k.length;st<Et;st++){let ut=q(k[st],ot[st],It);at(ut.x,ut.y,-L)}for(let st=0,Et=P.length;st<Et;st++){let ut=P[st];K=dt[st];for(let Bt=0,Mt=ut.length;Bt<Mt;Bt++){let R=q(ut[Bt],K[Bt],It);at(R.x,R.y,-L)}}}let Ot=m+x;for(let tt=0;tt<G;tt++){let lt=u?q(v[tt],pt[tt],Ot):v[tt];y?(b.copy(I.normals[0]).multiplyScalar(lt.x),T.copy(I.binormals[0]).multiplyScalar(lt.y),A.copy(M[0]).add(b).add(T),at(A.x,A.y,A.z)):at(lt.x,lt.y,0)}for(let tt=1;tt<=h;tt++)for(let lt=0;lt<G;lt++){let L=u?q(v[lt],pt[lt],Ot):v[lt];y?(b.copy(I.normals[tt]).multiplyScalar(L.x),T.copy(I.binormals[tt]).multiplyScalar(L.y),A.copy(M[tt]).add(b).add(T),at(A.x,A.y,A.z)):at(L.x,L.y,d/h*tt)}for(let tt=g-1;tt>=0;tt--){let lt=tt/g,L=f*Math.cos(lt*Math.PI/2),It=m*Math.sin(lt*Math.PI/2)+x;for(let st=0,Et=k.length;st<Et;st++){let ut=q(k[st],ot[st],It);at(ut.x,ut.y,d+L)}for(let st=0,Et=P.length;st<Et;st++){let ut=P[st];K=dt[st];for(let Bt=0,Mt=ut.length;Bt<Mt;Bt++){let R=q(ut[Bt],K[Bt],It);y?at(R.x,R.y+M[h-1].y,M[h-1].x+L):at(R.x,R.y,d+L)}}}X(),it();function X(){let tt=n.length/3;if(u){let lt=0,L=G*lt;for(let It=0;It<j;It++){let st=O[It];Ut(st[2]+L,st[1]+L,st[0]+L)}lt=h+g*2,L=G*lt;for(let It=0;It<j;It++){let st=O[It];Ut(st[0]+L,st[1]+L,st[2]+L)}}else{for(let lt=0;lt<j;lt++){let L=O[lt];Ut(L[2],L[1],L[0])}for(let lt=0;lt<j;lt++){let L=O[lt];Ut(L[0]+G*h,L[1]+G*h,L[2]+G*h)}}i.addGroup(tt,n.length/3-tt,0)}function it(){let tt=n.length/3,lt=0;yt(k,lt),lt+=k.length;for(let L=0,It=P.length;L<It;L++){let st=P[L];yt(st,lt),lt+=st.length}i.addGroup(tt,n.length/3-tt,1)}function yt(tt,lt){let L=tt.length;for(;--L>=0;){let It=L,st=L-1;st<0&&(st=tt.length-1);for(let Et=0,ut=h+g*2;Et<ut;Et++){let Bt=G*Et,Mt=G*(Et+1),R=lt+It+Bt,S=lt+st+Bt,F=lt+st+Mt,$=lt+It+Mt;Ht(R,S,F,$)}}}function at(tt,lt,L){l.push(tt),l.push(lt),l.push(L)}function Ut(tt,lt,L){Ft(tt),Ft(lt),Ft(L);let It=n.length/3,st=E.generateTopUV(i,n,It-3,It-2,It-1);jt(st[0]),jt(st[1]),jt(st[2])}function Ht(tt,lt,L,It){Ft(tt),Ft(lt),Ft(It),Ft(lt),Ft(L),Ft(It);let st=n.length/3,Et=E.generateSideWallUV(i,n,st-6,st-3,st-2,st-1);jt(Et[0]),jt(Et[1]),jt(Et[3]),jt(Et[1]),jt(Et[2]),jt(Et[3])}function Ft(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function jt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Lg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new yl[n.type]().fromJSON(n)),new s(i,t.options)}},Ig={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[n*3],f=t[n*3+1],m=t[n*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-d),new nt(u,1-m),new nt(x,1-p)]:[new nt(o,1-l),new nt(h,1-d),new nt(f,1-m),new nt(g,1-p)]}};function Lg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class s extends Jr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},pn=class s extends de{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new C,m=new nt;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<n;x++){let g=x*(i+1);for(let p=0;p<i;p++){let E=p+g,M=E,y=E+i+1,I=E+i+2,T=E+1;o.push(M,y,T),o.push(y,I,T)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var pi=class s extends de{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new C,u=new C,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let E=[],M=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;d.x=-t*Math.cos(n+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(n+T*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+y,1-M),E.push(c++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){let M=h[p][E+1],y=h[p][E],I=h[p+1][E],T=h[p+1][E+1];(p!==0||a>0)&&f.push(M,y,T),(p!==i-1||l<Math.PI)&&f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jn=class s extends de{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new C,d=new C,u=new C;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){let x=m/n*r,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){let x=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,E=(n+1)*f+m;a.push(x,g,E),a.push(g,p,E)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jr=class extends xe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ht=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fs=class extends ht{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Er(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Dg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ts=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends ts{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case yc:r=t,o=2*e-i;break;case Mc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,l=2*i-e;break;case Mc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,E=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+E*a[c+I]+M*a[l+I]+y*a[d+I];return r}},wl=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Tl=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Dg(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Ko;var mn=class extends ii{constructor(t,e,i){super(t,e,i)}};mn.prototype.ValueTypeName="bool";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=Cr;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends ii{};Al.prototype.ValueTypeName="color";var Rl=class extends ii{};Rl.prototype.ValueTypeName="number";var Cl=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends ii{InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends ii{constructor(t,e,i){super(t,e,i)}};gn.prototype.ValueTypeName="string";gn.prototype.ValueBufferType=Array;gn.prototype.DefaultInterpolation=Cr;gn.prototype.InterpolantFactoryMethodLinear=void 0;gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends ii{};Pl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Ug=new Il,Ll=class{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var es=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ea=class extends es{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},co=new ae,Rh=new C,Ch=new C,ks=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dl=class extends ks{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=$n*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ia=class extends es{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ph=new ae,_s=new C,ho=new C,Ul=class extends ks{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),i.position.copy(_s),ho.copy(i.position),ho.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ho),i.updateMatrixWorld(),n.makeTranslation(-_s.x,-_s.y,-_s.z),Ph.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph)}},ni=class extends es{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ul}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Nl=class extends ks{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Nl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var na=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ih();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ih(){return performance.now()}var tc="\\[\\]\\.:\\/",Ng=new RegExp("["+tc+"]","g"),ec="[^"+tc+"]",Bg="[^"+tc.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",ec),Og=/(WCOD+)?/.source.replace("WCOD",Bg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),Hg=new RegExp("^"+zg+Og+Fg+kg+"$"),Vg=["material","materials","bones","map"],Bl=class{constructor(t,e,i){let n=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(t){let e=Hg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Bl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ye=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gg=new Kn(-1,1,1,-1,0,1),ic=class extends de{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},Wg=new ic,qi=class{constructor(t){this._mesh=new D(Wg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ss=class extends Ye{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mi.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new qi(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Gs=class extends Ye{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},ca=class extends Ye{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ha=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new Oe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:si}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ss(la),this.copyPass.material.blending=ui,this.clock=new na}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Gs!==void 0&&(a instanceof Gs?i=!0:a instanceof ca&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ua=class extends Ye{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var nu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var rs=class s extends Ye{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Oe(r,a,{type:si}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Oe(r,a,{type:si});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Oe(r,a,{type:si});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=nu;this.highPassUniforms=mi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=la;this.copyUniforms=mi.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Xe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};rs.BlurDirectionX=new nt(1,0);rs.BlurDirectionY=new nt(0,1);var su={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var da=class extends Ye{constructor(){super();let t=su;this.uniforms=mi.clone(t.uniforms),this.material=new jr({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Xg={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.3},uChromatic:{value:5e-4},uDamageFlash:{value:0},uDesaturate:{value:0},uSpeedLines:{value:0},uRainTint:{value:0},uBulletTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uChromatic;
    uniform float uDamageFlash;
    uniform float uDesaturate;
    uniform float uSpeedLines;
    uniform float uRainTint;
    uniform float uBulletTime;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);
      vec2 offset = centered * dist * uChromatic * 14.0;

      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);

      // Filmic split-tone (warm sunset highlights, cool cinema shadows)
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 warm = vec3(0.024, 0.008, -0.016) * smoothstep(0.42, 1.0, luma);
      vec3 cool = vec3(-0.012, 0.003, 0.022) * (1.0 - smoothstep(0.0, 0.42, luma));
      col += warm + cool;

      // Subtle rain atmospheric cyan-slate grade
      if (uRainTint > 0.01) {
        col = mix(col, col * vec3(0.86, 0.94, 1.06), uRainTint * 0.45);
      }

      // Subtle bullet-time amber-blue contrast tint (Weapon Wheel)
      if (uBulletTime > 0.01) {
        col = mix(col, vec3(luma) * vec3(0.88, 0.96, 1.12), uBulletTime * 0.42);
      }

      // Desaturation (Wasted / Busted)
      col = mix(col, vec3(luma), uDesaturate);

      // High-speed / Nitro radial streaks along outer viewport ring
      if (uSpeedLines > 0.02) {
        float ang = atan(centered.y, centered.x);
        float streak = sin(ang * 42.0 + floor(uTime * 28.0) * 1.7);
        streak = smoothstep(0.76, 1.0, streak);
        float edgeMask = smoothstep(0.32, 0.72, dist);
        col += vec3(0.72, 0.94, 1.0) * streak * edgeMask * uSpeedLines * 0.22;
      }

      // Soft optical vignette
      float vig = smoothstep(1.0, 0.24, dist * (1.0 + uVignette));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Subtle organic 35mm film grain
      float grain = (hash(vUv * 820.0 + fract(uTime) * 113.0) - 0.5) * 0.018;
      col += grain;

      // Red edge damage vignette
      if (uDamageFlash > 0.01) {
        float edge = smoothstep(0.20, 0.70, dist);
        col = mix(col, vec3(0.92, 0.07, 0.14), edge * uDamageFlash * 0.78);
      }

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `},fa=class{constructor(t){this.canvas=t,this.isMobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||window.innerWidth<820,this.quality=this.isMobile?"high":"ultra",this.scene=new Ps,this.camera=new Pe(60,window.innerWidth/window.innerHeight,.25,2400),this.renderer=new kr({canvas:t,antialias:!this.isMobile,powerPreference:"high-performance",stencil:!1}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.isMobile?1.5:2)),this.renderer.toneMapping=Vs,this.renderer.toneMappingExposure=1.06,this.renderer.outputColorSpace=Ee,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ol,this.pmrem=new Jn(this.renderer),this.pmrem.compileEquirectangularShader(),this._envRT=null,this.composer=new ha(this.renderer),this.renderPass=new ua(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloomPass=new rs(new nt(window.innerWidth,window.innerHeight),.52,.45,.82),this.composer.addPass(this.bloomPass),this.postPass=new ss(Xg),this.composer.addPass(this.postPass),this.outputPass=new da,this.composer.addPass(this.outputPass),this.timeScale=1,this.targetTimeScale=1,this.elapsed=0,this.fps=60,this._fpsAccum=0,this._fpsFrames=0,this._shake=0,this._damageFlash=0,this._nitroChroma=0,this._speedLines=0,this._camRoll=0,this._targetCamRoll=0,this._rainTint=0,this._bulletTime=0,this._useComposer=!0,this.applyQuality(this.quality),window.addEventListener("resize",()=>this.onResize())}refreshEnvironmentFromSky(t){try{let e=new Ps,i=t.clone();i.material=t.material.clone();for(let n of Object.keys(t.material.uniforms)){let r=t.material.uniforms[n].value;i.material.uniforms[n].value=r&&r.clone?r.clone():r}e.add(i),this._envRT&&this._envRT.dispose(),this._envRT=this.pmrem.fromScene(e,.04),this.scene.environment=this._envRT.texture,i.material.dispose()}catch(e){console.warn("PMREM fallback:",e)}}applyQuality(t){this.quality=t,t==="ultra"?(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this._useComposer=!0,this.bloomPass.enabled=!0):t==="high"?(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.shadowMap.enabled=!0,this._useComposer=!0,this.bloomPass.enabled=!0):(this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!1,this._useComposer=!1,this.bloomPass.enabled=!1),this.onResize()}addShake(t){this._shake=Math.min(1.5,this._shake+t)}triggerDamageFlash(t=.85){this._damageFlash=Math.min(1,Math.max(this._damageFlash,t))}setNitroEffect(t){this._nitroChroma=t,this._speedLines=Me.clamp((t-.12)*1.15,0,1)}setCameraRoll(t){this._targetCamRoll=Me.clamp(t,-.075,.075)}setRainTint(t){this._rainTint=t}setDesaturate(t){this.postPass.uniforms.uDesaturate.value=t}onResize(){let t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e),this.bloomPass.resolution.set(t,e)}stepEffects(t){this.elapsed+=t,this.timeScale+=(this.targetTimeScale-this.timeScale)*Math.min(1,t*12),this._shake=Math.max(0,this._shake-t*2.8),this._damageFlash=Math.max(0,this._damageFlash-t*1.9),this._bulletTime+=((this.targetTimeScale<.8?1:0)-this._bulletTime)*Math.min(1,t*10),this._camRoll+=(this._targetCamRoll-this._camRoll)*Math.min(1,t*7);let e=this.postPass.uniforms;e.uTime.value=this.elapsed,e.uDamageFlash.value=this._damageFlash,e.uChromatic.value=45e-5+this._nitroChroma*.0022+this._shake*.0018,e.uSpeedLines.value+=(this._speedLines-e.uSpeedLines.value)*Math.min(1,t*8),e.uRainTint.value+=(this._rainTint-e.uRainTint.value)*Math.min(1,t*4),e.uBulletTime.value=this._bulletTime,this._fpsAccum+=t,this._fpsFrames++,this._fpsAccum>=.5&&(this.fps=Math.round(this._fpsFrames/this._fpsAccum),this._fpsAccum=0,this._fpsFrames=0)}applyCameraShake(){if(Math.abs(this._camRoll)>5e-4&&this.camera.rotateZ(this._camRoll),this._shake>.005){let t=this._shake*.2;this.camera.position.x+=(Math.random()-.5)*t,this.camera.position.y+=(Math.random()-.5)*t,this.camera.position.z+=(Math.random()-.5)*t}}render(){this._useComposer?this.composer.render():this.renderer.render(this.scene,this.camera)}};var pa=class{constructor(){this.cache=new Map}_makeCanvas(t,e){let i=document.createElement("canvas");return i.width=t,i.height=e,[i,i.getContext("2d")]}_toTex(t,e=1,i=1,n=!0){let r=new fi(t);return r.wrapS=Xn,r.wrapT=Xn,r.repeat.set(e,i),r.anisotropy=8,r.colorSpace=n?Ee:li,r.needsUpdate=!0,r}createRoadMaterial({laneType:t="double",repeatX:e=1,repeatY:i=1}={}){let n=`road_${t}_${e}_${i}`;if(this.cache.has(n))return this.cache.get(n);let[r,a]=this._makeCanvas(512,512),[o,l]=this._makeCanvas(512,512);a.fillStyle="#1e2128",a.fillRect(0,0,512,512),l.fillStyle="#8b8b8b",l.fillRect(0,0,512,512);for(let h=0;h<18e3;h++){let d=Math.random()*512,u=Math.random()*512,f=22+Math.floor(Math.random()*26);a.fillStyle=`rgb(${f},${f+2},${f+5})`,a.fillRect(d,u,2,2)}a.strokeStyle="rgba(10, 11, 14, 0.55)",a.lineWidth=1.5;for(let h=0;h<6;h++){a.beginPath();let d=60+Math.random()*392,u=Math.random()*512;a.moveTo(d,u);for(let f=0;f<5;f++)d+=(Math.random()-.5)*44,u+=Math.random()*52,a.lineTo(d,u);a.stroke()}for(let[h,d]of[[86,204],[308,426]]){let u=l.createLinearGradient(h,0,d,0);u.addColorStop(0,"rgba(140,140,140,0)"),u.addColorStop(.5,"rgba(38,38,38,0.82)"),u.addColorStop(1,"rgba(140,140,140,0)"),l.fillStyle=u,l.fillRect(h,0,d-h,512)}for(let h=0;h<10;h++){let d=56+Math.random()*400,u=Math.random()*512,f=18+Math.random()*52,m=l.createRadialGradient(d,u,2,d,u,f);m.addColorStop(0,"rgba(14,14,14,0.9)"),m.addColorStop(1,"rgba(14,14,14,0)"),l.fillStyle=m,l.beginPath(),l.arc(d,u,f,0,Math.PI*2),l.fill()}if(a.fillStyle="#3c4049",a.fillRect(0,0,14,512),a.fillRect(498,0,14,512),a.fillStyle="rgba(240, 242, 248, 0.86)",a.fillRect(26,0,9,512),a.fillRect(477,0,9,512),t==="double")a.fillStyle="rgba(250, 198, 76, 0.92)",a.fillRect(246,0,7,512),a.fillRect(259,0,7,512);else if(t==="dashed"){a.fillStyle="rgba(240, 242, 248, 0.9)";for(let h=16;h<512;h+=96)a.fillRect(251,h,10,52)}let c=new ht({map:this._toTex(r,e,i,!0),roughnessMap:this._toTex(o,e,i,!1),roughness:.68,metalness:.14});return this.cache.set(n,c),c}createIntersectionMaterial(){let t="intersection_pad";if(this.cache.has(t))return this.cache.get(t);let[e,i]=this._makeCanvas(512,512);i.fillStyle="#1f222a",i.fillRect(0,0,512,512);for(let r=0;r<1e4;r++){let a=23+Math.floor(Math.random()*24);i.fillStyle=`rgb(${a},${a+2},${a+5})`,i.fillRect(Math.random()*512,Math.random()*512,2,2)}i.fillStyle="rgba(238, 240, 245, 0.85)";for(let r=54;r<458;r+=44)i.fillRect(r,16,22,54),i.fillRect(r,442,22,54),i.fillRect(16,r,54,22),i.fillRect(442,r,54,22);let n=new ht({map:this._toTex(e,1,1,!0),roughness:.65,metalness:.14});return this.cache.set(t,n),n}createCobbleMaterial(t=8,e=8){let i=`cobble_${t}_${e}`;if(this.cache.has(i))return this.cache.get(i);let[n,r]=this._makeCanvas(256,256);r.fillStyle="#3b3733",r.fillRect(0,0,256,256);let a=16,o=12,l=256/a,c=256/o;for(let d=0;d<a;d++){let u=d%2*(c*.5);for(let f=-1;f<=o;f++){let m=86+Math.floor(Math.random()*44),x=Math.floor(Math.random()*18);r.fillStyle=`rgb(${m+x},${m+Math.floor(x*.65)},${m-5})`,r.fillRect(f*c+u+1.5,d*l+1.5,c-3,l-3)}}let h=new ht({map:this._toTex(n,t,e,!0),roughness:.76,metalness:.08});return this.cache.set(i,h),h}createTerrainMaterial(t=56,e=56){let i=`terrain_${t}_${e}`;if(this.cache.has(i))return this.cache.get(i);let[n,r]=this._makeCanvas(512,512);r.fillStyle="#2d4627",r.fillRect(0,0,512,512);for(let o=0;o<650;o++){let l=Math.random()*512,c=Math.random()*512,h=10+Math.random()*38,d=r.createRadialGradient(l,c,1,l,c,h),u=o%4===0?"rgba(84,114,48,0.22)":o%4===1?"rgba(34,54,28,0.25)":"rgba(64,90,42,0.20)";d.addColorStop(0,u),d.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=d,r.beginPath(),r.arc(l,c,h,0,Math.PI*2),r.fill()}for(let o=0;o<11e3;o++){let l=Math.random()*512,c=Math.random()*512;r.fillStyle=Math.random()>.45?"rgba(92,130,54,0.34)":"rgba(26,42,20,0.38)",r.fillRect(l,c,2,4)}let a=new ht({map:this._toTex(n,t,e,!0),roughness:.94,metalness:.02});return this.cache.set(i,a),a}createSandMaterial(t=4,e=4){let i=`sand_${t}_${e}`;if(this.cache.has(i))return this.cache.get(i);let[n,r]=this._makeCanvas(256,256);r.fillStyle="#c8b087",r.fillRect(0,0,256,256);for(let o=0;o<6e3;o++){let l=165+Math.floor(Math.random()*55);r.fillStyle=`rgb(${l},${l-20},${l-54})`,r.fillRect(Math.random()*256,Math.random()*256,2,2)}let a=new ht({map:this._toTex(n,t,e,!0),roughness:.92,metalness:.02});return this.cache.set(i,a),a}createWoodDeckMaterial(t=4,e=2){let i=`wood_${t}_${e}`;if(this.cache.has(i))return this.cache.get(i);let[n,r]=this._makeCanvas(256,256);r.fillStyle="#6f4c30",r.fillRect(0,0,256,256);for(let o=0;o<256;o+=32){let l=o/32%2===0?14:-10;r.fillStyle=`rgb(${124+l},${88+l},${58+l})`,r.fillRect(0,o+2,256,28),r.fillStyle="rgba(28,16,8,0.45)",r.fillRect(0,o,256,2);for(let c=0;c<18;c++)r.fillStyle="rgba(40,24,12,0.16)",r.fillRect(Math.random()*256,o+3+Math.random()*26,26+Math.random()*44,1)}let a=new ht({map:this._toTex(n,t,e,!0),roughness:.82,metalness:.04});return this.cache.set(i,a),a}createBuildingMaterial({style:t="czech",baseColor:e="#d9bfa3",accentColor:i="#8d7b6b",floors:n=4,cols:r=5}={}){let a=`bldg2_${t}_${e}_${n}_${r}`;if(this.cache.has(a))return this.cache.get(a);let[o,l]=this._makeCanvas(512,512),[c,h]=this._makeCanvas(512,512);l.fillStyle=e,l.fillRect(0,0,512,512),h.fillStyle="#000000",h.fillRect(0,0,512,512);let d=l.createLinearGradient(0,0,0,512);d.addColorStop(0,"rgba(255,255,255,0.10)"),d.addColorStop(.75,"rgba(0,0,0,0.04)"),d.addColorStop(1,"rgba(0,0,0,0.34)"),l.fillStyle=d,l.fillRect(0,0,512,512);for(let E=0;E<4e3;E++)l.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.05)",l.fillRect(Math.random()*512,Math.random()*512,3,3);let u=t==="panel"?446:418;l.fillStyle=i,l.fillRect(0,u,512,512-u),l.fillStyle=t==="glass"?"#0f1622":"rgba(248,242,232,0.45)",l.fillRect(0,0,512,12),l.fillStyle="rgba(0,0,0,0.22)",l.fillRect(0,12,512,5);let f=(u-16)/n,m=512/r;for(let E=0;E<n;E++){let M=16+E*f;l.fillStyle=t==="glass"?"rgba(10,16,24,0.65)":"rgba(255,255,255,0.20)",l.fillRect(0,M,512,t==="glass"?5:3),l.fillStyle="rgba(0,0,0,0.16)",l.fillRect(0,M+3,512,2);for(let y=0;y<r;y++){t==="panel"&&y>0&&(l.fillStyle="rgba(0,0,0,0.12)",l.fillRect(y*m-1,M,2,f));let I=t==="glass"?.08:.19,T=t==="glass"?.12:.2,b=y*m+m*I,A=M+f*T,_=m*(1-I*2),v=f*(1-T*1.75);t!=="glass"&&(l.fillStyle="rgba(0,0,0,0.28)",l.fillRect(b-3,A-3,_+6,v+6),l.fillStyle="#ece6dc",l.fillRect(b-5,A+v+1,_+10,6));let P=Math.random()<(t==="glass"?.58:.42),z=l.createLinearGradient(b,A,b,A+v);if(t==="glass"?(z.addColorStop(0,P?"#54738e":"#355678"),z.addColorStop(.55,P?"#2d455e":"#1b3148"),z.addColorStop(1,"#111d2c")):(z.addColorStop(0,P?"#514438":"#253242"),z.addColorStop(1,P?"#2e2721":"#121922")),l.fillStyle=z,l.fillRect(b,A,_,v),P){let O=Math.random(),k="#ffbd70";O>.84?k="#68ebff":O>.66?k="#ffe8b0":O<.09&&(k="#ff72b8");let q=Math.random()<.45?v*.42:0;h.fillStyle=k,h.fillRect(b+2,A+2+q,_-4,v-4-q),q>0&&(h.fillStyle="rgba(255,210,150,0.28)",h.fillRect(b+2,A+2,_-4,q))}l.fillStyle=t==="glass"?"#121924":"#ded8ce",l.fillRect(b+_*.5-1.5,A,3,v),l.fillRect(b,A+v*.44,_,2.5),t==="panel"&&y%2===0&&E<n-1&&E>0&&(l.fillStyle="rgba(225,232,240,0.42)",l.fillRect(b-4,A+v-10,_+8,12),l.fillStyle="rgba(40,50,62,0.5)",l.fillRect(b-4,A+v-10,_+8,2.5))}}let x=Math.max(2,Math.floor(r*.72)),g=512/x;for(let E=0;E<x;E++){let M=E*g+16,y=u+14,I=512-u-22;l.fillStyle="#151c26",l.fillRect(M,y,g-32,I),Math.random()<.72&&(h.fillStyle=Math.random()>.35?"#ffd28a":"#5af2ff",h.fillRect(M+4,y+4,g-40,I-8))}let p=new ht({map:this._toTex(o,1,1,!0),emissiveMap:this._toTex(c,1,1,!0),emissive:new Dt("#ffffff"),emissiveIntensity:.75,roughness:t==="glass"?.18:.76,metalness:t==="glass"?.72:.08});return p.userData.isBuildingWindowMat=!0,this.cache.set(a,p),p}createBuildingMaterialSet(t,e,i,n={}){let r=n.style||"czech",a=n.baseColor||"#d9bfa3",o=n.accentColor||"#8d7b6b",l=Math.max(2,Math.min(12,Math.round(e/3.8))),c=Math.max(2,Math.min(10,Math.round(t/4.4))),h=Math.max(2,Math.min(10,Math.round(i/4.4))),d=this.createBuildingMaterial({style:r,baseColor:a,accentColor:o,floors:l,cols:h}),u=this.createBuildingMaterial({style:r,baseColor:a,accentColor:o,floors:l,cols:c}),f=this.createConcreteMaterial(Math.max(1,Math.round(t/10)),Math.max(1,Math.round(i/10)));return[d,d,f,f,u,u]}createRoofMaterial(t="#9b422b"){let e=`roof_${t}`;if(this.cache.has(e))return this.cache.get(e);let[i,n]=this._makeCanvas(256,256);n.fillStyle=t,n.fillRect(0,0,256,256);for(let a=0;a<256;a+=16){n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(0,a,256,3);for(let o=0;o<256;o+=24){let l=a/16%2*12;n.fillStyle=Math.random()>.48?"rgba(255,215,190,0.08)":"rgba(0,0,0,0.10)",n.fillRect(o+l,a+3,22,12)}}let r=new ht({map:this._toTex(i,3,2,!0),roughness:.84,metalness:.05});return this.cache.set(e,r),r}createNeonSignTexture(t,e="",i="#ff4fd8",n="#38f6ff"){let[r,a]=this._makeCanvas(640,192);a.fillStyle="#090b12",a.fillRect(0,0,640,192);let o=a.createLinearGradient(0,0,640,192);o.addColorStop(0,"rgba(255,255,255,0.05)"),o.addColorStop(1,"rgba(0,0,0,0.2)"),a.fillStyle=o,a.fillRect(0,0,640,192),a.strokeStyle=n,a.lineWidth=5,a.shadowColor=n,a.shadowBlur=18,a.strokeRect(12,12,616,168),a.font='900 58px "Barlow Condensed", "Inter", system-ui, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle=i,a.shadowColor=i,a.shadowBlur=22,a.fillText(t,320,e?76:98),e&&(a.font='700 24px "Space Grotesk", "Inter", system-ui, sans-serif',a.fillStyle=n,a.shadowColor=n,a.shadowBlur=12,a.fillText(e,320,138));let l=new fi(r);return l.colorSpace=Ee,l.anisotropy=4,l}createConcreteMaterial(t=4,e=2){let i=`concrete_${t}_${e}`;if(this.cache.has(i))return this.cache.get(i);let[n,r]=this._makeCanvas(256,256);r.fillStyle="#757a82",r.fillRect(0,0,256,256);for(let o=0;o<4200;o++){let l=98+Math.floor(Math.random()*44);r.fillStyle=`rgb(${l},${l+2},${l+4})`,r.fillRect(Math.random()*256,Math.random()*256,3,2)}r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(0,124,256,4),r.fillRect(126,0,3,256);let a=new ht({map:this._toTex(n,t,e,!0),roughness:.86,metalness:.08});return this.cache.set(i,a),a}createShadowBlobMaterial(t=.42){let e=`blob_${t}`;if(this.cache.has(e))return this.cache.get(e);let[i,n]=this._makeCanvas(128,128),r=n.createRadialGradient(64,64,8,64,64,62);r.addColorStop(0,`rgba(0,0,0,${t})`),r.addColorStop(.55,`rgba(0,0,0,${t*.48})`),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,128,128);let a=new fi(i),o=new Nt({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});return this.cache.set(e,o),o}};var Ws=class s extends D{constructor(){let t=s.SkyShader,e=new xe({name:t.name,uniforms:mi.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ue,depthWrite:!1});super(new J(1,1,1),e),this.isSky=!0}};Ws.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var gi={golden:{id:"golden",label:"Zlat\xE1 hodina",sub:"Vice Sunset",clock:"19:42",elevation:6.2,azimuth:238,turbidity:8.2,rayleigh:3.2,mieCoefficient:.0085,mieDirectionalG:.87,sunColor:16749650,sunIntensity:3.5,hemiSky:16748200,hemiGround:2498616,hemiIntensity:1.05,fogColor:14253430,fogDensity:.00135,exposure:1.06,bloomStrength:.5,nightFactor:.72,waterDeep:1451324,waterShallow:3892866,waterSunColor:16755294},night:{id:"night",label:"Neonov\xE1 noc",sub:"Praha Midnight",clock:"23:18",elevation:-4.5,azimuth:210,turbidity:2.2,rayleigh:.45,mieCoefficient:.003,mieDirectionalG:.76,sunColor:8826367,sunIntensity:1.15,hemiSky:2900598,hemiGround:921628,hemiIntensity:.88,fogColor:1054251,fogDensity:.00185,exposure:1.14,bloomStrength:.82,nightFactor:1,waterDeep:528674,waterShallow:1518924,waterSunColor:8173823},day:{id:"day",label:"Letn\xED poledne",sub:"Praha Noon",clock:"13:30",elevation:46,azimuth:172,turbidity:2.8,rayleigh:1.45,mieCoefficient:.0038,mieDirectionalG:.8,sunColor:16774104,sunIntensity:3.1,hemiSky:9489663,hemiGround:3951157,hemiIntensity:1.12,fogColor:11194602,fogDensity:8e-4,exposure:.96,bloomStrength:.24,nightFactor:.06,waterDeep:1197160,waterShallow:2919592,waterSunColor:16774876},dawn:{id:"dawn",label:"Rann\xED mlha",sub:"Soutok Dawn",clock:"06:15",elevation:4.8,azimuth:78,turbidity:9.2,rayleigh:2.7,mieCoefficient:.011,mieDirectionalG:.88,sunColor:16758410,sunIntensity:2.45,hemiSky:10336484,hemiGround:2961212,hemiIntensity:.98,fogColor:13149356,fogDensity:.00205,exposure:1.02,bloomStrength:.44,nightFactor:.4,waterDeep:1650242,waterShallow:4550272,waterSunColor:16763033}},ma=class{constructor(t){this.engine=t,this.scene=t.scene,this.currentPresetId="golden",this.weather="clear",this.nightFactor=.72,this.sunDir=new C(0,.2,-1).normalize(),this.streetLights=[],this.streetGlowMeshes=[],this.waterMaterials=[],this.buildingMaterials=[],this.roadMaterials=[],this._lightningTimer=7+Math.random()*10,this._lightningFlash=0,this.sky=new Ws,this.sky.scale.setScalar(4500),this.scene.add(this.sky),this.sunLight=new Hs(16749650,3.5),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=520;let e=155;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-45e-5,this.sunLight.shadow.normalBias=.045,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new ea(16748200,2498616,1.05),this.scene.add(this.hemiLight),this.rimLight=new Hs(5231359,.62),this.rimLight.position.set(140,65,160),this.scene.add(this.rimLight),this.scene.fog=new Hr(14253430,.00135),this._createStars(),this._createClouds(),this._createRain(),this._createAmbientMotes(),this._createBirds(),this.applyPreset("golden",!0)}_createStars(){let e=new Float32Array(3300);for(let n=0;n<1100;n++){let r=Math.random()*Math.PI*2,a=Math.acos(.14+Math.random()*.86),o=1480;e[n*3]=o*Math.sin(a)*Math.cos(r),e[n*3+1]=o*Math.cos(a),e[n*3+2]=o*Math.sin(a)*Math.sin(r)}let i=new de;i.setAttribute("position",new Re(e,3)),this.starMat=new Qn({color:14937855,size:3.6,transparent:!0,opacity:.25,fog:!1,depthWrite:!1}),this.stars=new Ls(i,this.starMat),this.scene.add(this.stars)}_createClouds(){let t=document.createElement("canvas");t.width=512,t.height=192;let e=t.getContext("2d"),i=[[256,118,92],[176,124,68],[336,124,72],[112,134,48],[404,134,48],[218,84,58],[294,88,56],[256,70,50]];for(let[a,o,l]of i){let c=e.createRadialGradient(a,o,6,a,o,l);c.addColorStop(0,"rgba(255,255,255,0.52)"),c.addColorStop(.55,"rgba(255,232,226,0.24)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.beginPath(),e.arc(a,o,l,0,Math.PI*2),e.fill()}let n=new fi(t);this.cloudMat=new Nt({map:n,transparent:!0,opacity:.56,depthWrite:!1,fog:!1,side:ye,color:16762037}),this.cloudGroup=new $t;let r=new oe(240,96);for(let a=0;a<28;a++){let o=new D(r,this.cloudMat),l=a/28*Math.PI*2+(Math.random()-.5)*.22,c=420+Math.random()*520;o.position.set(Math.cos(l)*c,135+Math.random()*90,Math.sin(l)*c),o.lookAt(0,o.position.y*.85,0),o.scale.set(.9+Math.random()*1.15,.75+Math.random()*.65,1),this.cloudGroup.add(o)}this.scene.add(this.cloudGroup)}_createRain(){this._rainCount=1100;let t=new Float32Array(this._rainCount*6);this._rainDrops=[];for(let i=0;i<this._rainCount;i++)this._rainDrops.push({x:(Math.random()-.5)*90,y:Math.random()*44,z:(Math.random()-.5)*90,spd:34+Math.random()*14,len:1.4+Math.random()*1.2});let e=new de;e.setAttribute("position",new Re(t,3)),this.rainMat=new un({color:11195647,transparent:!0,opacity:.36,depthWrite:!1,blending:Xe}),this.rainLines=new Xr(e,this.rainMat),this.rainLines.visible=!1,this.rainLines.frustumCulled=!1,this.scene.add(this.rainLines)}_createAmbientMotes(){let e=new Float32Array(480);for(let n=0;n<160;n++)e[n*3]=(Math.random()-.5)*70,e[n*3+1]=.8+Math.random()*9,e[n*3+2]=(Math.random()-.5)*70;let i=new de;i.setAttribute("position",new Re(e,3)),this.moteMat=new Qn({color:16769704,size:.24,transparent:!0,opacity:.55,depthWrite:!1,blending:Xe}),this.motes=new Ls(i,this.moteMat),this.scene.add(this.motes)}_createBirds(){this.birds=[];let t=new Nt({color:1777192,side:ye}),e=new de;e.setAttribute("position",new Re(new Float32Array([0,0,.25,.9,.15,-.2,0,0,-.35]),3));for(let i=0;i<12;i++){let n=new $t,r=new D(e,t),a=new D(e,t);a.scale.x=-1,n.add(r,a),this.scene.add(n),this.birds.push({group:n,l:r,r:a,cx:75+i%3*35-35,cz:-10+Math.floor(i/3)*45-50,radius:26+Math.random()*28,y:34+Math.random()*22,ang:i/12*Math.PI*2,spd:.22+Math.random()*.14,phase:Math.random()*Math.PI*2})}}registerWaterMaterial(t){this.waterMaterials.push(t),this._syncWater(gi[this.currentPresetId])}registerBuildingMaterial(t){t&&!this.buildingMaterials.includes(t)&&(this.buildingMaterials.push(t),t.emissiveIntensity=.08+this.nightFactor*1.18)}registerRoadMaterial(t){t&&!this.roadMaterials.includes(t)&&(this.roadMaterials.push(t),this._syncRoadWetness())}registerStreetLamp(t,e=null){t&&this.streetGlowMeshes.push(t),e&&this.streetLights.push(e)}cyclePreset(){let t=Object.keys(gi),e=(t.indexOf(this.currentPresetId)+1)%t.length;return this.applyPreset(t[e]),gi[t[e]]}toggleWeather(){return this.setWeather(this.weather==="clear"?"rain":"clear"),this.weather}setWeather(t){this.weather=t==="rain"?"rain":"clear";let e=this.weather==="rain";this.rainLines.visible=e,this.engine.setRainTint(e?1:0),this.applyPreset(this.currentPresetId,!0),this._syncRoadWetness()}_syncRoadWetness(){let t=this.weather==="rain";for(let e of this.roadMaterials)e.roughness=t?.24:.68,e.metalness=t?.42:.14,e.envMapIntensity=t?1.6:.9}applyPreset(t,e=!1){let i=gi[t]||gi.golden;this.currentPresetId=i.id;let n=this.weather==="rain";this.nightFactor=n?Math.min(1,i.nightFactor+.22):i.nightFactor;let r=this.sky.material.uniforms;r.turbidity.value=n?i.turbidity+4:i.turbidity,r.rayleigh.value=n?i.rayleigh*.65:i.rayleigh,r.mieCoefficient.value=i.mieCoefficient,r.mieDirectionalG.value=i.mieDirectionalG;let a=Me.degToRad(90-Math.max(i.elevation,-10)),o=Me.degToRad(i.azimuth);this.sunDir.setFromSphericalCoords(1,a,o).normalize(),r.sunPosition.value.copy(this.sunDir);let l=this.sunDir.clone();i.elevation<2&&l.set(-.45,.72,-.52).normalize(),this._lightOffset=l.multiplyScalar(220),this.sunLight.color.setHex(i.sunColor),this.sunLight.intensity=n?i.sunIntensity*.65:i.sunIntensity,this._baseSunIntensity=this.sunLight.intensity,this.hemiLight.color.setHex(n?6058646:i.hemiSky),this.hemiLight.groundColor.setHex(i.hemiGround),this.hemiLight.intensity=i.hemiIntensity;let c=n&&i.id==="day"?6452102:i.fogColor;this.scene.fog.color.setHex(c),this.scene.fog.density=n?i.fogDensity*1.42:i.fogDensity,this.engine.renderer.toneMappingExposure=i.exposure,this.engine.bloomPass&&(this.engine.bloomPass.strength=this.engine.quality==="performance"?0:n?Math.min(.95,i.bloomStrength+.16):i.bloomStrength),this.starMat.opacity=n?0:i.id==="night"?.92:i.id==="golden"?.25:i.id==="dawn"?.18:0,this.cloudMat.color.setHex(n?3885150:i.id==="golden"?16758694:i.id==="night"?1977426:i.id==="dawn"?16765120:16777215),this.cloudMat.opacity=n?.78:i.id==="night"?.26:.54,this.moteMat.opacity=n?0:i.id==="golden"?.6:i.id==="night"?.45:.25,this.moteMat.color.setHex(i.id==="night"?7203071:16770218);for(let h of this.buildingMaterials)h.emissiveIntensity=.06+this.nightFactor*1.25;for(let h of this.streetGlowMeshes)h.material&&(h.material.emissiveIntensity=.25+this.nightFactor*2.6);for(let h of this.streetLights)h.intensity=this.nightFactor*88;this._syncWater(i),this._syncRoadWetness(),e||this.engine.refreshEnvironmentFromSky(this.sky)}_syncWater(t){let e=this.weather==="rain";for(let i of this.waterMaterials)i.uniforms&&(i.uniforms.uSunDir.value.copy(this.sunDir),i.uniforms.uDeepColor.value.setHex(t.waterDeep),i.uniforms.uShallowColor.value.setHex(t.waterShallow),i.uniforms.uSunColor.value.setHex(t.waterSunColor),i.uniforms.uFogColor.value.setHex(this.scene.fog.color.getHex()),i.uniforms.uFogDensity.value=this.scene.fog.density,i.uniforms.uRain&&(i.uniforms.uRain.value=e?1:0))}update(t,e){if(e&&this._lightOffset){let n=Math.round(e.x/4)*4,r=Math.round(e.z/4)*4;if(this.sunLight.target.position.set(n,0,r),this.sunLight.position.set(n+this._lightOffset.x,Math.max(48,this._lightOffset.y),r+this._lightOffset.z),this.sunLight.target.updateMatrixWorld(),this.motes.position.set(Math.round(e.x/20)*20,0,Math.round(e.z/20)*20),this.motes.rotation.y+=t*.04,this.weather==="rain"){let a=this.rainLines.geometry.attributes.position,o=a.array,l=e.x,c=e.y,h=e.z;for(let d=0;d<this._rainCount;d++){let u=this._rainDrops[d];u.y-=u.spd*t,u.x-=4.5*t,u.y<-2&&(u.y=38+Math.random()*6,u.x=(Math.random()-.5)*90,u.z=(Math.random()-.5)*90);let f=d*6;o[f]=l+u.x,o[f+1]=c+u.y,o[f+2]=h+u.z,o[f+3]=l+u.x-.16,o[f+4]=c+u.y-u.len,o[f+5]=h+u.z}a.needsUpdate=!0,this._lightningTimer-=t,this._lightningTimer<=0&&(this._lightningFlash=1,this._lightningTimer=9+Math.random()*14)}}this._lightningFlash>0&&(this._lightningFlash=Math.max(0,this._lightningFlash-t*4.5),this.sunLight.intensity=(this._baseSunIntensity||2)+this._lightningFlash*5.2),this.cloudGroup&&(this.cloudGroup.rotation.y+=t*.0035);let i=this.engine.elapsed;for(let n of this.birds){n.ang+=n.spd*t;let r=n.cx+Math.cos(n.ang)*n.radius,a=n.cz+Math.sin(n.ang)*n.radius,o=n.y+Math.sin(i*.7+n.phase)*2.5;n.group.position.set(r,o,a),n.group.rotation.y=-n.ang;let l=Math.sin(i*6.5+n.phase)*.45;n.l.rotation.z=l,n.r.rotation.z=-l}}};var ga=class{constructor(t){this.scene=t,this.particles=[],this.tracers=[],this.skids=[],this._boxGeo=new J(1,1,1),this._sphereGeo=new pi(.5,6,6),this._skidGeo=new oe(.32,1),this._skidGeo.rotateX(-Math.PI/2),this._skidMat=new Nt({color:723984,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}spawn({pos:t,vel:e,color:i=16777215,size:n=.35,endSize:r=1.2,life:a=.6,gravity:o=0,additive:l=!1,sphere:c=!0,opacity:h=.86}){if(this.particles.length>=280){let f=this.particles.shift();this.scene.remove(f.mesh),f.mesh.material.dispose()}let d=new Nt({color:i,transparent:!0,opacity:h,blending:l?Xe:Hi,depthWrite:!1}),u=new D(c?this._sphereGeo:this._boxGeo,d);u.position.copy(t),u.scale.setScalar(n),this.scene.add(u),this.particles.push({mesh:u,vel:e.clone(),size:n,endSize:r,life:a,maxLife:a,gravity:o,baseOpacity:h})}addSkidMark(t,e,i=1.2){if(this.skids.length>160){let r=this.skids.shift();this.scene.remove(r)}let n=new D(this._skidGeo,this._skidMat);n.position.set(t.x,t.y+.145,t.z),n.rotation.y=e,n.scale.set(1,1,i),this.scene.add(n),this.skids.push(n)}emitDriftSmoke(t){this.spawn({pos:t.clone().add(new C((Math.random()-.5)*.4,.18,(Math.random()-.5)*.4)),vel:new C((Math.random()-.5)*1.6,1.1+Math.random()*.9,(Math.random()-.5)*1.6),color:14936304,size:.34,endSize:1.85,life:.72,gravity:.45,opacity:.58})}emitEngineSmoke(t,e=!1){this.spawn({pos:t.clone().add(new C((Math.random()-.5)*.45,0,(Math.random()-.5)*.45)),vel:new C((Math.random()-.5)*.8,2.2+Math.random()*1.4,(Math.random()-.5)*.8),color:e?Math.random()>.4?16739106:16764736:4541012,size:e?.32:.4,endSize:e?.95:1.7,life:e?.35:.9,gravity:.8,additive:e,opacity:e?.92:.55})}emitWake(t,e){this.spawn({pos:t.clone().add(new C((Math.random()-.5)*1.4,.12,(Math.random()-.5)*1.4)),vel:e.clone().multiplyScalar(2.4+Math.random()*2.2).add(new C(0,.65,0)),color:14677759,size:.55,endSize:2.35,life:.75,gravity:-.6,opacity:.62})}emitNitroFlame(t,e){let i=e.clone().multiplyScalar(9+Math.random()*6);i.x+=(Math.random()-.5)*1.2,i.y+=(Math.random()-.5)*.8,i.z+=(Math.random()-.5)*1.2,this.spawn({pos:t,vel:i,color:Math.random()>.35?3073791:16731019,size:.3,endSize:.04,life:.18,additive:!0})}emitShell(t,e){this.spawn({pos:t.clone(),vel:e.clone().multiplyScalar(2.5+Math.random()*1.5).add(new C(0,3.2,0)),color:16765286,size:.07,endSize:.07,life:.45,gravity:-16,sphere:!1,opacity:.95})}emitSparks(t,e=10,i=16762967){for(let n=0;n<e;n++)this.spawn({pos:t.clone(),vel:new C((Math.random()-.5)*11,2.2+Math.random()*6.5,(Math.random()-.5)*11),color:i,size:.13,endSize:.02,life:.25+Math.random()*.22,gravity:-17,additive:!0,sphere:!1})}emitExplosion(t){for(let e=0;e<28;e++){let i=Math.random()*Math.PI*2,n=2.5+Math.random()*13,r=e%3;this.spawn({pos:t.clone().add(new C(0,.55,0)),vel:new C(Math.cos(i)*n,3.5+Math.random()*9.5,Math.sin(i)*n),color:r===0?16729370:r===1?16760371:2500654,size:r===2?.85:.65,endSize:r===2?3.4:2.6,life:.65+Math.random()*.55,gravity:r===2?1.5:-5,additive:r!==2})}}spawnTracer(t,e,i=16769674){let n=new de().setFromPoints([t,e]),r=new un({color:i,transparent:!0,opacity:.95,blending:Xe}),a=new Is(n,r);this.scene.add(a),this.tracers.push({line:a,life:.085,maxLife:.085})}update(t){for(let e=this.particles.length-1;e>=0;e--){let i=this.particles[e];if(i.life-=t,i.life<=0){this.scene.remove(i.mesh),i.mesh.material.dispose(),this.particles.splice(e,1);continue}let n=1-i.life/i.maxLife;i.vel.y+=i.gravity*t,i.mesh.position.addScaledVector(i.vel,t),i.mesh.scale.setScalar(Me.lerp(i.size,i.endSize,n)),i.mesh.material.opacity=(1-n)*i.baseOpacity}for(let e=this.tracers.length-1;e>=0;e--){let i=this.tracers[e];i.life-=t,i.life<=0?(this.scene.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose(),this.tracers.splice(e,1)):i.line.material.opacity=i.life/i.maxLife}}};var as=[{id:"off",name:"Ticho",freq:"\u2014",genre:"Bez r\xE1dia",color:"#7a8499"},{id:"synth",name:"Soutok Vice FM",freq:"91.6",genre:"Outrun Synthwave",color:"#ff4b8b"},{id:"phonk",name:"Praha Bass",freq:"98.4",genre:"Drift Phonk",color:"#2ee6d6"},{id:"chill",name:"Vltava Sunset",freq:"104.2",genre:"Lo-Fi Chill",color:"#ff9e44"},{id:"police",name:"Policie Scanner",freq:"158.0",genre:"Dispatch Live",color:"#4d88ff"}],xa=class{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.initialized=!1,this.stationIndex=1,this.radioPlaying=!1,this._radioStep=0,this._radioTimer=0,this._lastGear=1}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.52,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,e*2,e);let i=this.noiseBuf.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=340,this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc1.frequency.value=52,this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=104,this.turboOsc=this.ctx.createOscillator(),this.turboOsc.type="sine",this.turboOsc.frequency.value=800,this.turboGain=this.ctx.createGain(),this.turboGain.gain.value=0,this.engineOsc1.connect(this.engineFilter),this.engineOsc2.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.turboOsc.connect(this.turboGain),this.turboGain.connect(this.master),this.engineOsc1.start(),this.engineOsc2.start(),this.turboOsc.start(),this.screechSrc=this.ctx.createBufferSource(),this.screechSrc.buffer=this.noiseBuf,this.screechSrc.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1480,this.screechFilter.Q.value=8.5,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,this.screechSrc.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.master),this.screechSrc.start(),this.rainSrc=this.ctx.createBufferSource(),this.rainSrc.buffer=this.noiseBuf,this.rainSrc.loop=!0,this.rainFilter=this.ctx.createBiquadFilter(),this.rainFilter.type="bandpass",this.rainFilter.frequency.value=1200,this.rainFilter.Q.value=.65,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,this.rainSrc.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.master),this.rainSrc.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=660,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.master),this.sirenOsc.start(),this.radioGain=this.ctx.createGain(),this.radioGain.gain.value=.22,this.radioGain.connect(this.master),this.initialized=!0}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.52)}getStation(){return as[this.stationIndex]}nextStation(t=1){return this.stationIndex=(this.stationIndex+t+as.length)%as.length,this.playUIClick(),this.getStation()}setStationById(t){let e=as.findIndex(i=>i.id===t);return e>=0&&(this.stationIndex=e),this.getStation()}updateContinuous(t,{inVehicle:e,isBoat:i,speedKmh:n,rpm01:r,gear:a,drifting:o,nitro:l,policeProximity01:c,raining:h}){if(!this.initialized||this.muted)return;let d=this.ctx.currentTime;if(this.rainGain.gain.setTargetAtTime(h?.085:0,d,.35),e){a&&a>this._lastGear&&!i&&n>30&&this._playShiftPop(),this._lastGear=a||1;let f=i?38+r*64:44+r*122+(l?36:0);this.engineOsc1.frequency.setTargetAtTime(f,d,.045),this.engineOsc2.frequency.setTargetAtTime(f*(i?1.5:2.01),d,.045),this.engineFilter.frequency.setTargetAtTime(220+r*960+(l?850:0),d,.055),this.engineGain.gain.setTargetAtTime(.075+r*.1+(l?.05:0),d,.075);let m=!i&&(l||r>.72)?l?.024:.008:0;this.turboOsc.frequency.setTargetAtTime(900+r*2100+(l?800:0),d,.08),this.turboGain.gain.setTargetAtTime(m,d,.08)}else this.engineGain.gain.setTargetAtTime(0,d,.12),this.turboGain.gain.setTargetAtTime(0,d,.1);let u=e&&!i&&o&&n>25?Math.min(.13,n/145*.13):0;if(this.screechGain.gain.setTargetAtTime(u,d,.06),c>.02){let f=Math.floor(d*2.4)%2===0?660:880;this.sirenOsc.frequency.setTargetAtTime(f,d,.02),this.sirenGain.gain.setTargetAtTime(c*.105,d,.1)}else this.sirenGain.gain.setTargetAtTime(0,d,.15);if(this.radioPlaying=e&&this.getStation().id!=="off",this.radioPlaying){let f=this.getStation(),m=f.id==="phonk"?.15:f.id==="synth"?.18:f.id==="chill"?.28:1.4;this._radioTimer+=t,this._radioTimer>=m&&(this._radioTimer-=m,this._triggerRadioStep(f.id,this._radioStep++))}}_playShiftPop(){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;let i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=340;let n=this.ctx.createGain();n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.08),e.connect(i),i.connect(n),n.connect(this.master),e.start(t),e.stop(t+.09)}_triggerRadioStep(t,e){if(!(!this.ctx||this.muted))if(t==="synth"){let i=[55,55,65.41,65.41,73.42,73.42,61.74,65.41],n=[220,261.63,329.63,440,392,329.63,261.63,293.66],r=i[Math.floor(e/4)%i.length];this._note(r,"sawtooth",.14,.17,460),this._note(n[e%n.length],"triangle",.085,.12,1850),e%4===0&&this._kick(.24),e%4===2&&this._hat(.045)}else if(t==="phonk"){let i=[587.3,0,587.3,698.5,587.3,0,523.3,440],n=i[e%i.length];n>0&&this._note(n,"square",.065,.09,1450),(e%4===0||e%8===6)&&this._kick(.32),e%2===1&&this._hat(.055)}else if(t==="chill"){let i=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];if(e%4===0){let n=i[Math.floor(e/4)%i.length];for(let r of n)this._note(r,"sine",.055,.92,1200)}e%4===0&&this._kick(.14),e%4===2&&this._hat(.03)}else t==="police"&&e%3===0&&(this._note(1240,"sine",.05,.08,2200),setTimeout(()=>this._note(980,"sine",.04,.08,2200),90))}_note(t,e,i,n,r){let a=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.type=e,o.frequency.value=t,l.type="lowpass",l.frequency.value=r,c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(l),l.connect(c),c.connect(this.radioGain),o.start(a),o.stop(a+n+.02)}_kick(t){let e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.frequency.setValueAtTime(132,e),i.frequency.exponentialRampToValueAtTime(38,e+.12),n.gain.setValueAtTime(t,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),i.connect(n),n.connect(this.radioGain),i.start(e),i.stop(e+.17)}_hat(t){let e=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6e3;let r=this.ctx.createGain();r.gain.setValueAtTime(t,e),r.gain.exponentialRampToValueAtTime(.001,e+.045),i.connect(n),n.connect(r),r.connect(this.radioGain),i.start(e),i.stop(e+.05)}playGunshot(t){if(!this.initialized||this.muted)return;let e=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=t==="shotgun"?920:t==="smg"?1950:1450;let r=this.ctx.createGain(),a=t==="shotgun"?.36:t==="smg"?.12:.19;r.gain.setValueAtTime(t==="shotgun"?.65:.42,e),r.gain.exponentialRampToValueAtTime(.001,e+a),i.connect(n),n.connect(r),r.connect(this.master),i.start(e),i.stop(e+a+.02);let o=this.ctx.createOscillator(),l=this.ctx.createGain();o.frequency.setValueAtTime(t==="shotgun"?115:185,e),o.frequency.exponentialRampToValueAtTime(34,e+.09),l.gain.setValueAtTime(.42,e),l.gain.exponentialRampToValueAtTime(.001,e+.1),o.connect(l),l.connect(this.master),o.start(e),o.stop(e+.11)}playReload(){if(!this.initialized||this.muted)return;let t=this.ctx.currentTime;[420,740].forEach((e,i)=>{let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="square",n.frequency.value=e,r.gain.setValueAtTime(.06,t+i*.18),r.gain.exponentialRampToValueAtTime(.001,t+i*.18+.06),n.connect(r),r.connect(this.master),n.start(t+i*.18),n.stop(t+i*.18+.07)})}playKillChime(){if(!this.initialized||this.muted)return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(520,t),e.frequency.exponentialRampToValueAtTime(940,t+.09),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.18),e.connect(i),i.connect(this.master),e.start(t),e.stop(t+.19)}playCrash(t=.7){if(!this.initialized||this.muted)return;let e=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=500;let r=this.ctx.createGain();r.gain.setValueAtTime(Math.min(.55,t*.5),e),r.gain.exponentialRampToValueAtTime(.001,e+.3),i.connect(n),n.connect(r),r.connect(this.master),i.start(e),i.stop(e+.32)}playHorn(){if(!this.initialized||this.muted)return;let t=this.ctx.currentTime;for(let e of[392,494]){let i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sawtooth",i.frequency.value=e,n.gain.setValueAtTime(.1,t),n.gain.exponentialRampToValueAtTime(.001,t+.32),i.connect(n),n.connect(this.master),i.start(t),i.stop(t+.34)}}playUIClick(){if(!this.initialized||this.muted)return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(640,t),e.frequency.exponentialRampToValueAtTime(980,t+.05),i.gain.setValueAtTime(.11,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),e.connect(i),i.connect(this.master),e.start(t),e.stop(t+.07)}playMissionPassed(){if(!this.initialized||this.muted)return;[392,493.88,587.33,783.99].forEach((e,i)=>{setTimeout(()=>{if(!this.ctx||this.muted)return;let n=this.ctx.currentTime,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.value=e,a.gain.setValueAtTime(.18,n),a.gain.exponentialRampToValueAtTime(.001,n+.52),r.connect(a),a.connect(this.master),r.start(n),r.stop(n+.54)},i*115)})}playCashChime(){!this.initialized||this.muted||[880,1318.5].forEach((t,e)=>{setTimeout(()=>{if(!this.ctx||this.muted)return;let i=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sine",n.frequency.value=t,r.gain.setValueAtTime(.13,i),r.gain.exponentialRampToValueAtTime(.001,i+.22),n.connect(r),r.connect(this.master),n.start(i),n.stop(i+.24)},e*75)})}};var Tt={vltava:{xMin:63,xMax:127,zMin:-420,zMax:420},berounka:{xMin:-420,xMax:95,zMin:69,zMax:121},biotop:{x:-55,z:205,radiusX:34,radiusZ:22},waterY:-1.15},os=[{id:"lahovicky",name:"Lahovick\xFD most",axis:"x",xMin:44,xMax:146,zCenter:-80,width:18,deckY:3.4,rampLen:26},{id:"zbraslavsky",name:"Zbraslavsk\xFD most",axis:"x",xMin:44,xMax:146,zCenter:195,width:16,deckY:3,rampLen:24},{id:"berounka",name:"Most p\u0159es Berounku",axis:"z",zMin:50,zMax:140,xCenter:-120,width:16,deckY:2.8,rampLen:22}],_a=[{x1:-320,z1:-180,x2:46,z2:-180,width:14,type:"dashed"},{x1:-320,z1:-80,x2:18,z2:-80,width:16,type:"double"},{x1:172,z1:-80,x2:325,z2:-80,width:16,type:"double"},{x1:-320,z1:20,x2:46,z2:20,width:14,type:"dashed"},{x1:-240,z1:-290,x2:-240,z2:46,width:14,type:"dashed"},{x1:-120,z1:-290,x2:-120,z2:28,width:16,type:"double"},{x1:-120,z1:162,x2:-120,z2:310,width:16,type:"double"},{x1:12,z1:-290,x2:12,z2:46,width:14,type:"dashed"},{x1:-290,z1:195,x2:20,z2:195,width:15,type:"double"},{x1:170,z1:195,x2:325,z2:195,width:15,type:"double"},{x1:-240,z1:145,x2:-240,z2:310,width:12,type:"dashed"},{x1:175,z1:-290,x2:175,z2:310,width:16,type:"double"},{x1:285,z1:-250,x2:285,z2:285,width:14,type:"dashed"},{x1:148,z1:60,x2:310,z2:60,width:14,type:"dashed"}],ru=[{x:-240,z:-180,size:17},{x:-120,z:-180,size:19},{x:12,z:-180,size:17},{x:-240,z:-80,size:19},{x:-120,z:-80,size:20},{x:12,z:-80,size:19},{x:-240,z:20,size:17},{x:-120,z:20,size:19},{x:12,z:20,size:17},{x:-240,z:195,size:18},{x:-120,z:195,size:19},{x:175,z:-80,size:20},{x:175,z:60,size:19},{x:175,z:195,size:20},{x:285,z:-80,size:18},{x:285,z:60,size:17},{x:285,z:195,size:18}],xi=[{id:"nadrazi",name:"N\xE1dra\u017E\xED Praha-Radot\xEDn",district:"RADOT\xCDN \u2022 N\xC1DRA\u017D\xCD",x:-145,z:-135,icon:"\u{1F689}",color:"#2ee6d6"},{id:"namesti",name:"N\xE1m\u011Bst\xED Osvoboditel\u016F",district:"RADOT\xCDN \u2022 CENTRUM",x:-55,z:-32,icon:"\u26F2",color:"#ffae42"},{id:"lakovna",name:"Lakovna & Auto-D\xEDlna",district:"RADOT\xCDN \u2022 LAKOVNA",x:-182,z:-35,icon:"\u{1F3A8}",color:"#ff4b8b",isPayNSpray:!0},{id:"zbrane",name:"Zbran\u011B u Alberta",district:"RADOT\xCDN \u2022 OBCHOD",x:-55,z:-215,icon:"\u{1F52B}",color:"#ff4757",isWeaponShop:!0},{id:"sidliste",name:"S\xEDdli\u0161t\u011B Radot\xEDn",district:"RADOT\xCDN \u2022 S\xCDDLI\u0160T\u011A",x:-280,z:-135,icon:"\u{1F3E2}",color:"#a29bfe"},{id:"biotop",name:"Biotop Radot\xEDn",district:"BIOTOP RADOT\xCDN",x:-55,z:205,icon:"\u{1F3CA}",color:"#2ee6d6"},{id:"klapice",name:"Les Klapice & Star\xFD Lom",district:"LES KLAPICE",x:-215,z:255,icon:"\u{1F417}",color:"#7bed9f"},{id:"marina",name:"Marina Soutok (Renda)",district:"SOUTOK \u2022 MARINA",x:150,z:60,icon:"\u2693",color:"#ff6ba3"},{id:"zamek",name:"Z\xE1mek Zbraslav",district:"ZBRASLAV \u2022 Z\xC1MEK",x:235,z:140,icon:"\u{1F3F0}",color:"#ffd166"},{id:"lahovice",name:"Lahovick\xFD most",district:"SOUTOK \u2022 LAHOVICK\xDD MOST",x:95,z:-80,icon:"\u{1F309}",color:"#ffa94d"}],nc=[{id:"stunt1",name:"Skok p\u0159es Lahovice",x:30,z:-56,rotY:Math.PI/2,length:14,width:7,height:3.4},{id:"stunt2",name:"Berounka Air",x:-84,z:54,rotY:0,length:13,width:7,height:3.3},{id:"stunt3",name:"Marina Boost",x:158,z:-20,rotY:Math.PI,length:14,width:7,height:3.2},{id:"stunt4",name:"Klapice Quarry Launch",x:-165,z:230,rotY:-Math.PI/4,length:13,width:7,height:3.6}],sc=[{id:"pkg1",x:-145,z:-158,hint:"Za n\xE1dra\u017E\xEDm Radot\xEDn"},{id:"pkg2",x:-55,z:-32,hint:"U ka\u0161ny na N\xE1m\u011Bst\xED Osvoboditel\u016F"},{id:"pkg3",x:-295,z:-135,hint:"Mezi panel\xE1ky S\xEDdli\u0161t\u011B Radot\xEDn"},{id:"pkg4",x:-18,z:45,hint:"Na b\u0159ehu Soutoku (Radot\xEDn)"},{id:"pkg5",x:-55,z:242,hint:"U mola Biotopu Radot\xEDn"},{id:"pkg6",x:-268,z:278,hint:"V lomu Lesa Klapice"},{id:"pkg7",x:142,z:60,hint:"Na molu Mariny Soutok"},{id:"pkg8",x:235,z:105,hint:"Z\xE1meck\xFD park Zbraslav"},{id:"pkg9",x:255,z:-160,hint:"Severn\xED bulv\xE1r Zbraslav"},{id:"pkg10",x:95,z:-80,hint:"St\u0159ed Lahovick\xE9ho mostu"}],$i=[{x:-120,z:-180},{x:12,z:-180},{x:12,z:-80},{x:175,z:-80},{x:175,z:195},{x:-120,z:195},{x:-120,z:-80}];function fe(s,t){for(let e of os)if(e.axis==="x"){if(Math.abs(t-e.zCenter)<=e.width*.54&&s>=e.xMin-e.rampLen&&s<=e.xMax+e.rampLen){if(s>=e.xMin&&s<=e.xMax)return e.deckY;let i=s<e.xMin?Math.max(0,(s-(e.xMin-e.rampLen))/e.rampLen):Math.max(0,(e.xMax+e.rampLen-s)/e.rampLen);return e.deckY*(i*i*(3-2*i))}}else if(Math.abs(s-e.xCenter)<=e.width*.54&&t>=e.zMin-e.rampLen&&t<=e.zMax+e.rampLen){if(t>=e.zMin&&t<=e.zMax)return e.deckY;let i=t<e.zMin?Math.max(0,(t-(e.zMin-e.rampLen))/e.rampLen):Math.max(0,(e.zMax+e.rampLen-t)/e.rampLen);return e.deckY*(i*i*(3-2*i))}for(let e of nc){let i=s-e.x,n=t-e.z,r=Math.cos(e.rotY),a=Math.sin(e.rotY),o=i*r-n*a,l=i*a+n*r;if(Math.abs(o)<=e.width*.5&&Math.abs(l)<=e.length*.5)return(l+e.length*.5)/e.length*e.height}if(Ne(s,t))return Tt.waterY;if(s<-160&&t>155){let e=Math.min(1,(-160-s)/140),i=Math.min(1,(t-155)/140);return Math.sin(e*Math.PI*.5)*Math.sin(i*Math.PI*.5)*4.5}return 0}function au(s,t){for(let e of os)if(e.axis==="x"){if(Math.abs(t-e.zCenter)<=e.width*.56&&s>=e.xMin-e.rampLen&&s<=e.xMax+e.rampLen)return!0}else if(Math.abs(s-e.xCenter)<=e.width*.56&&t>=e.zMin-e.rampLen&&t<=e.zMax+e.rampLen)return!0;return!1}function Ne(s,t){if(au(s,t))return!1;if(s>Tt.vltava.xMin&&s<Tt.vltava.xMax||s<=Tt.vltava.xMin+8&&t>Tt.berounka.zMin&&t<Tt.berounka.zMax)return!0;let e=(s-Tt.biotop.x)/Tt.biotop.radiusX,i=(t-Tt.biotop.z)/Tt.biotop.radiusZ;return e*e+i*i<.85}function ou(s,t,e=3.2){let i=s>Tt.vltava.xMin+e&&s<Tt.vltava.xMax-e&&t>-320&&t<320,n=s<=Tt.vltava.xMin+12&&s>-320&&t>Tt.berounka.zMin+e&&t<Tt.berounka.zMax-e;return i||n}function lu(s,t){return au(s,t)?Math.abs(t+80)<26?"SOUTOK \u2022 LAHOVICK\xDD MOST":Math.abs(t-195)<26?"SOUTOK \u2022 ZBRASLAVSK\xDD MOST":"RADOT\xCDN \u2022 MOST P\u0158ES BEROUNKU":s>125?t>90?"ZBRASLAV \u2022 Z\xC1MEK":t>15?"SOUTOK \u2022 MARINA":"ZBRASLAV \u2022 BULV\xC1R":t>120?s>-120?"BIOTOP RADOT\xCDN":"LES KLAPICE & LOM":s<-215?"S\xCDDLI\u0160T\u011A RADOT\xCDN":t<-105&&s<-100?"N\xC1DRA\u017D\xCD RADOT\xCDN":s>-100&&t>-75?"N\xC1M\u011AST\xCD OSVOBODITEL\u016E":"RADOT\xCDN \u2022 CENTRUM"}function va({isBiotop:s=!1,flowDir:t=[0,1]}={}){return new xe({uniforms:{uTime:{value:0},uSunDir:{value:new C(-.6,.25,-.75).normalize()},uDeepColor:{value:new Dt(s?743528:1451324)},uShallowColor:{value:new Dt(s?2416331:3892866)},uSunColor:{value:new Dt(16755294)},uFogColor:{value:new Dt(14253430)},uFogDensity:{value:.00135},uIsBiotop:{value:s?1:0},uFlowDir:{value:new nt(t[0],t[1])},uRain:{value:0}},vertexShader:`
      uniform float uTime;
      uniform float uIsBiotop;
      uniform vec2 uFlowDir;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float drift = uTime * 1.15;
        vec2 fp = worldPos.xz - uFlowDir * drift;
        float amp = mix(0.11, 0.055, uIsBiotop);
        float w1 = sin(fp.x * 0.16 + uTime * 1.5) * amp;
        float w2 = cos(fp.y * 0.20 - uTime * 1.25) * amp * 0.85;
        float w3 = sin((fp.x + fp.y) * 0.34 + uTime * 2.1) * amp * 0.35;
        worldPos.y += w1 + w2 + w3;
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uIsBiotop;
      uniform vec2 uFlowDir;
      uniform float uRain;

      varying vec3 vWorldPos;
      varying vec2 vUv;

      float wave(vec2 p, float t) {
        return sin(p.x * 0.36 + t * 1.7 + sin(p.y * 0.23 - t * 0.8)) * 0.5
             + cos(p.y * 0.44 - t * 1.4 + cos(p.x * 0.21 + t * 0.7)) * 0.5;
      }

      void main() {
        vec2 p = vWorldPos.xz - uFlowDir * uTime * 1.85;
        vec2 p2 = vWorldPos.xz * 1.65 - uFlowDir * uTime * 1.2;

        float n1 = wave(p, uTime);
        float n2 = wave(p2, uTime * 1.4);
        float n3 = sin((p.x - p.y) * 0.78 + uTime * 2.7) * 0.28;

        // Rain concentric micro-ripples across surface
        float rainRing = 0.0;
        if (uRain > 0.05) {
          vec2 cell = floor(vWorldPos.xz * 0.75);
          vec2 f = fract(vWorldPos.xz * 0.75) - 0.5;
          float seed = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
          float phase = fract(uTime * 1.6 + seed);
          float d = length(f);
          rainRing = smoothstep(0.06, 0.0, abs(d - phase * 0.48)) * (1.0 - phase) * uRain;
        }

        vec3 normal = normalize(vec3((n1 + n2 * 0.45 + n3) * 0.14 + rainRing * 0.25, 1.0, (n2 - n3 * 0.9) * 0.14));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // Fresnel sky-to-depth gradient
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.6);
        fresnel = clamp(fresnel * 0.92 + 0.06, 0.0, 1.0);

        vec3 baseCol = mix(uDeepColor, uShallowColor, fresnel * 0.8 + 0.14);

        // Biotop Radot\xEDn crystal-clear turquoise caustics
        if (uIsBiotop > 0.5) {
          float caustic = pow(max(0.0, sin(p.x * 0.95 + n1) * cos(p.y * 0.95 + n2)), 3.0);
          float rim = smoothstep(0.32, 0.5, length(vUv - 0.5));
          baseCol = mix(vec3(0.05, 0.46, 0.56), vec3(0.20, 0.92, 0.82), fresnel * 0.55 + rim * 0.35);
          baseCol += vec3(0.35, 1.0, 0.92) * caustic * 0.26;
        }

        // Subtle sky-mirror warm glow opposite sun
        vec3 reflDir = reflect(-viewDir, normal);
        float skyGlow = pow(max(0.0, reflDir.y), 0.8);
        baseCol = mix(baseCol, uFogColor * 0.88, fresnel * skyGlow * 0.34);

        // Iconic golden-hour sun specular sparkle trail
        vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(normal, halfVec), 0.0), 140.0);
        float broadSpec = pow(max(dot(normal, halfVec), 0.0), 20.0) * 0.25;

        // Animated crest foam & rain sparkle
        float foam = smoothstep(0.72, 1.05, abs(n1 * n2) + abs(n3) * 0.7);
        vec3 col = baseCol
                 + uSunColor * (spec * 1.9 + broadSpec)
                 + vec3(0.78, 0.92, 0.98) * (foam * 0.09 + rainRing * 0.32);

        // Match Three.js FogExp2 exactly
        float dist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, mix(0.95, 0.88, uIsBiotop));
      }
    `,transparent:!0})}var ya=class{constructor(t,e,i){this.scene=t,this.textures=e,this.atmosphere=i,this.colliders=[],this.waterMats=[],this.animatedProps=[],this.trees=[],this._buildTerrain(),this._buildWater(),this._buildRoadsAndBridges(),this._buildRailwayViaduct(),this._buildLandmarks(),this._buildCityBlocks(),this._buildStreetFurniture(),this._buildForestAndFoliage(),this._buildStreetLamps(),this._buildStuntRamps(),this._buildWorldPerimeter()}addCollider(t,e,i,n,r=20,a="",o=-2,l=!0){this.colliders.push({minX:t-i*.5,maxX:t+i*.5,minZ:e-n*.5,maxZ:e+n*.5,minY:o,maxY:r,solidForBullets:l,label:a})}resolveCircleCollision(t,e){let i=!1,n=0,r=0;for(let o=0;o<this.colliders.length;o++){let l=this.colliders[o];if(t.y>l.maxY||t.y+1.5<l.minY)continue;let c=Math.max(l.minX,Math.min(t.x,l.maxX)),h=Math.max(l.minZ,Math.min(t.z,l.maxZ)),d=t.x-c,u=t.z-h,f=d*d+u*u;if(f<e*e){let m=Math.sqrt(f)||1e-4,x=e-m,g=d/m,p=u/m;t.x+=g*x,t.z+=p*x,n+=g,r+=p,i=!0}}let a=352;return t.x<-a&&(t.x=-a,i=!0,n=1),t.x>a&&(t.x=a,i=!0,n=-1),t.z<-a&&(t.z=-a,i=!0,r=1),t.z>a&&(t.z=a,i=!0,r=-1),{hit:i,nx:n,nz:r}}isBlocked(t,e,i=1.8){for(let n=0;n<this.colliders.length;n++){let r=this.colliders[n];if(!(r.minY>2.5)&&t>=r.minX-i&&t<=r.maxX+i&&e>=r.minZ-i&&e<=r.maxZ+i)return!0}return!1}raycastWorld(t,e,i){let n=i,r=!1;for(let a=0;a<this.colliders.length;a++){let o=this.colliders[a];if(!o.solidForBullets)continue;let l=0,c=n;if(Math.abs(e.x)<1e-6){if(t.x<o.minX||t.x>o.maxX)continue}else{let h=1/e.x,d=(o.minX-t.x)*h,u=(o.maxX-t.x)*h;if(d>u&&([d,u]=[u,d]),l=Math.max(l,d),c=Math.min(c,u),l>c)continue}if(Math.abs(e.y)<1e-6){if(t.y<o.minY||t.y>o.maxY)continue}else{let h=1/e.y,d=(o.minY-t.y)*h,u=(o.maxY-t.y)*h;if(d>u&&([d,u]=[u,d]),l=Math.max(l,d),c=Math.min(c,u),l>c)continue}if(Math.abs(e.z)<1e-6){if(t.z<o.minZ||t.z>o.maxZ)continue}else{let h=1/e.z,d=(o.minZ-t.z)*h,u=(o.maxZ-t.z)*h;if(d>u&&([d,u]=[u,d]),l=Math.max(l,d),c=Math.min(c,u),l>c)continue}l>0&&l<n&&(n=l,r=!0)}return{hit:r,t:n,point:r?t.clone().addScaledVector(e,n):null}}_buildTerrain(){let i=new oe(940,940,148,148);i.rotateX(-Math.PI/2);let n=i.attributes.position;for(let m=0;m<n.count;m++){let x=n.getX(m),g=n.getZ(m),p=0,E=Math.abs(x-95);if(E<36){let T=Math.max(0,1-E/36);p=Math.min(p,-3.6*(T*T))}if(x<100){let T=Math.abs(g-95);if(T<30){let b=Math.max(0,1-T/30);p=Math.min(p,-3.3*(b*b))}}let M=(x-Tt.biotop.x)/(Tt.biotop.radiusX+4),y=(g-Tt.biotop.z)/(Tt.biotop.radiusZ+4),I=Math.sqrt(M*M+y*y);if(I<1&&(p=Math.min(p,-2.5*(1-I*I))),x<-160&&g>155&&p>=0){let T=Math.min(1,(-160-x)/140),b=Math.min(1,(g-155)/140);p+=Math.sin(T*Math.PI*.5)*Math.sin(b*Math.PI*.5)*4.5}n.setY(m,p)}i.computeVertexNormals();let r=new D(i,this.textures.createTerrainMaterial(56,56));r.receiveShadow=!0,this.scene.add(r);let a=this.textures.createConcreteMaterial(18,1),o=new ht({color:10133672,roughness:.72}),l=(m,x,g,p)=>{let E=new D(new J(g,2.3,p),a);E.position.set(m,-1.08,x),E.receiveShadow=!0,this.scene.add(E);let M=new D(new J(g+.35,.16,p+.35),o);M.position.set(m,.04,x),M.receiveShadow=!0,this.scene.add(M)};l(61.5,-172,3,476),l(61.5,268,3,290),l(128.5,0,3,840),l(-160,67.5,445,3),l(-160,122.5,445,3);let c=new ht({color:5593702,roughness:.88,metalness:.04}),h=(m,x,g,p)=>{let E=new D(new J(g,.08,p),c);E.position.set(m,.04,x),E.receiveShadow=!0,this.scene.add(E)};h(-135,-120,365,330),h(236,10,186,565);let d=this.textures.createCobbleMaterial(3,40),u=new D(new oe(14,560),d);u.rotation.x=-Math.PI/2,u.position.set(137,.09,10),u.receiveShadow=!0,this.scene.add(u);let f=new D(new oe(12,300),this.textures.createCobbleMaterial(3,22));f.rotation.x=-Math.PI/2,f.position.set(54,.09,-110),f.receiveShadow=!0,this.scene.add(f)}_buildWater(){let t=va({isBiotop:!1,flowDir:[0,-1]});this.waterMats.push(t),this.atmosphere.registerWaterMaterial(t);let e=new oe(74,920,26,100);e.rotateX(-Math.PI/2);let i=new D(e,t);i.position.set(95,Tt.waterY,0),this.scene.add(i);let n=va({isBiotop:!1,flowDir:[1,0]});this.waterMats.push(n),this.atmosphere.registerWaterMaterial(n);let r=new oe(520,62,64,18);r.rotateX(-Math.PI/2);let a=new D(r,n);a.position.set(-165,Tt.waterY+.015,95),this.scene.add(a);let o=va({isBiotop:!0,flowDir:[.3,.2]});this.waterMats.push(o),this.atmosphere.registerWaterMaterial(o);let l=new Us(1,44);l.rotateX(-Math.PI/2);let c=new D(l,o);c.scale.set(Tt.biotop.radiusX,1,Tt.biotop.radiusZ),c.position.set(Tt.biotop.x,Tt.waterY+.28,Tt.biotop.z),this.scene.add(c)}_buildRoadsAndBridges(){for(let o of _a){let l=o.x2-o.x1,c=o.z2-o.z1,h=Math.hypot(l,c),d=Math.abs(l)>Math.abs(c),u=Math.max(1,Math.round(h/18)),f=this.textures.createRoadMaterial({laneType:o.type,repeatX:1,repeatY:u});this.atmosphere.registerRoadMaterial(f);let m=new oe(o.width,h);m.rotateX(-Math.PI/2),d&&m.rotateY(Math.PI/2);let x=new D(m,f);x.position.set((o.x1+o.x2)*.5,.11,(o.z1+o.z2)*.5),x.receiveShadow=!0,this.scene.add(x)}let t=this.textures.createIntersectionMaterial();this.atmosphere.registerRoadMaterial(t);for(let o of ru){let l=new oe(o.size,o.size);l.rotateX(-Math.PI/2);let c=new D(l,t);c.position.set(o.x,.128,o.z),c.receiveShadow=!0,this.scene.add(c)}let e=this.textures.createConcreteMaterial(6,2),i=new ht({color:15134198,metalness:.62,roughness:.25}),n=new ht({color:2897477,metalness:.72,roughness:.36}),r=new ht({color:16765066,emissive:16751164,emissiveIntensity:2}),a=new ht({color:10418687,emissive:3073750,emissiveIntensity:2});this.atmosphere.registerStreetLamp({material:r}),this.atmosphere.registerStreetLamp({material:a});for(let o of os){let l=o.axis==="x"?o.xMax-o.xMin:o.zMax-o.zMin,c=l+o.rampLen*2,h=40,d=this.textures.createRoadMaterial({laneType:"double",repeatX:1,repeatY:Math.round(c/16)});this.atmosphere.registerRoadMaterial(d);let u=new oe(o.width,c,2,h);u.rotateX(-Math.PI/2),o.axis==="x"&&u.rotateY(Math.PI/2);let f=u.attributes.position,m=o.axis==="x"?(o.xMin+o.xMax)*.5:(o.zMin+o.zMax)*.5,x=o.axis==="x"?o.xMin:o.zMin,g=o.axis==="x"?o.xMax:o.zMax;for(let I=0;I<f.count;I++){let T=(o.axis==="x"?f.getX(I):f.getZ(I))+m,b=o.deckY;if(T<x){let A=Math.max(0,(T-(x-o.rampLen))/o.rampLen);b=o.deckY*(A*A*(3-2*A))}else if(T>g){let A=Math.max(0,(g+o.rampLen-T)/o.rampLen);b=o.deckY*(A*A*(3-2*A))}f.setY(I,b+.13)}u.computeVertexNormals();let p=new D(u,d);p.position.set(o.axis==="x"?m:o.xCenter,0,o.axis==="x"?o.zCenter:m),p.receiveShadow=!0,this.scene.add(p);let E=o.axis==="x"?new J(l+4,1.15,o.width+2.4):new J(o.width+2.4,1.15,l+4),M=new D(E,e);M.position.set(o.axis==="x"?m:o.xCenter,o.deckY-.52,o.axis==="x"?o.zCenter:m),M.castShadow=!0,M.receiveShadow=!0,this.scene.add(M);let y=o.id==="zbraslavsky"?a:r;for(let I of[-1,1]){let T=o.axis==="x"?m:o.xCenter+I*(o.width*.5+.65),b=o.axis==="x"?o.zCenter+I*(o.width*.5+.65):m,A=o.axis==="x"?new J(l+2,1.05,.7):new J(.7,1.05,l+2),_=new D(A,e);_.position.set(T,o.deckY+.55,b),this.scene.add(_),this.addCollider(T,b,o.axis==="x"?l+14:1,o.axis==="x"?1:l+14,o.deckY+2.5,`Z\xE1bradl\xED ${o.name}`,o.deckY-1,!1);let v=o.axis==="x"?new J(l,.16,.22):new J(.22,.16,l),P=new D(v,y);P.position.set(T,o.deckY+1.12,b),this.scene.add(P)}for(let I of[-.34,0,.34]){let T=new D(new _e(1.5,2,o.deckY+4.2,12),e);T.position.set(o.axis==="x"?m+I*l:o.xCenter,(o.deckY-4.2)*.5,o.axis==="x"?o.zCenter:m+I*l),T.castShadow=!0,this.scene.add(T)}if(o.id==="lahovicky"){for(let I of[-1,1]){let T=o.zCenter+I*(o.width*.54),b=new jn(40,.72,10,36,Math.PI),A=new D(b,i);A.position.set(m,o.deckY+.1,T),A.scale.set(1.16,.55,1),A.castShadow=!0,this.scene.add(A);for(let _=-7;_<=7;_++){let v=_/8,P=m+v*44,z=Math.sqrt(Math.max(0,1-v*v))*22;if(z<2)continue;let O=new D(new _e(.08,.08,z,5),i);O.position.set(P,o.deckY+z*.5,T),this.scene.add(O)}}for(let I of[-18,0,18]){let T=new D(new J(.9,.65,o.width+1.8),i),b=Math.sqrt(Math.max(0,1-(I/46)**2))*21.5;T.position.set(m+I,o.deckY+b,o.zCenter),this.scene.add(T)}}else if(o.id==="zbraslavsky")for(let I of[-22,22])for(let T of[-1,1]){let b=new D(new J(1.6,22,1.3),i);b.position.set(m+I,o.deckY+10.5,o.zCenter+T*(o.width*.56)),b.castShadow=!0,this.scene.add(b);let A=new D(new J(1.8,.6,1.5),a);A.position.set(m+I,o.deckY+21.8,o.zCenter+T*(o.width*.56)),this.scene.add(A);for(let _=-3;_<=3;_++){if(_===0)continue;let v=new C(m+I,o.deckY+19.5-Math.abs(_)*1.4,o.zCenter+T*(o.width*.56)),P=new C(m+I+_*7.5,o.deckY+.8,o.zCenter+T*(o.width*.56)),z=v.distanceTo(P),O=new D(new _e(.06,.06,z,4),i);O.position.copy(v).lerp(P,.5),O.quaternion.setFromUnitVectors(new C(0,1,0),P.clone().sub(v).normalize()),this.scene.add(O)}}else if(o.id==="berounka"){for(let I of[-1,1]){let T=o.xCenter+I*(o.width*.55),b=new D(new J(.75,.75,l),n);b.position.set(T,o.deckY+7.2,m),this.scene.add(b);for(let A=o.zMin+4;A<=o.zMax-4;A+=10){let _=new D(new J(.55,7.2,.55),n);_.position.set(T,o.deckY+3.6,A),this.scene.add(_);let v=new D(new J(.32,9.5,.32),n);v.position.set(T,o.deckY+3.6,A+4.5),v.rotation.x=Math.PI*.25*(Math.round(A)%20===0?1:-1),this.scene.add(v)}}for(let I=o.zMin+8;I<=o.zMax-8;I+=18){let T=new D(new J(o.width+1.8,.6,.6),n);T.position.set(o.xCenter,o.deckY+7.2,I),this.scene.add(T)}}}}_buildRailwayViaduct(){let i=this.textures.createConcreteMaterial(12,1),n=new ht({color:3686738,metalness:.7,roughness:.35}),r=new D(new J(740,1.3,6.2),i);r.position.set(0,8.4-.65,-262),r.castShadow=!0,r.receiveShadow=!0,this.scene.add(r);for(let u of[-1.2,1.2]){let f=new D(new J(740,.16,.2),n);f.position.set(0,8.4+.08,-262+u),this.scene.add(f)}for(let u=-320;u<=320;u+=48){if(Math.abs(u-95)<34||Math.abs(u+240)<12||Math.abs(u+120)<12||Math.abs(u-12)<12||Math.abs(u-175)<12||Math.abs(u-285)<12)continue;let f=new D(new J(2.2,8.4,4.6),i);f.position.set(u,8.4*.5-.6,-262),f.castShadow=!0,this.scene.add(f),this.addCollider(u,-262,2.4,4.8,8.4,"Pil\xED\u0159 viaduktu")}let a=new $t,o=new ht({color:15857146,metalness:.35,roughness:.28}),l=new ht({color:743608,metalness:.4,roughness:.3}),c=new Nt({color:16768655}),h=new Nt({color:15661311}),d=new Nt({color:16722760});for(let u=-1;u<=1;u++){let f=new $t,m=new D(new J(16,3.2,3.1),o);m.position.y=2;let x=new D(new J(16.05,.85,3.15),l);x.position.y=1;let g=new D(new J(15.6,.45,2.7),n);g.position.y=3.72,f.add(m,x,g);for(let p of[-1,1])for(let E=-6;E<=6;E+=2.4){let M=new D(new oe(1.5,1.1),c);M.position.set(E,2.35,p*1.56),p<0&&(M.rotation.y=Math.PI),f.add(M)}if(u===1){let p=new D(new J(.16,.4,2.2),h);p.position.set(8.05,1.6,0),f.add(p)}if(u===-1){let p=new D(new J(.16,.3,2.2),d);p.position.set(-8.05,1.6,0),f.add(p)}f.position.x=u*17.2,a.add(f)}a.position.set(-160,8.4,-262),this.scene.add(a),this.animatedProps.push(u=>{let m=(u*28+180)%760-380;a.position.x=m})}_addNeonSign(t,e,i,n,r,a,o="#ff4b8b",l="#2ee6d6",c=11,h=3.2){let d=this.textures.createNeonSignTexture(t,e,o,l),u=new Nt({map:d,side:ye}),f=new D(new oe(c,h),u);return f.position.set(i,n,r),f.rotation.y=a,this.scene.add(f),f}_createGableRoof(t,e,i,n){let r=t>=e,a=r?e:t,o=r?t:e,l=new Yi;l.moveTo(-a*.54,0),l.lineTo(a*.54,0),l.lineTo(0,i),l.closePath();let c=new fn(l,{depth:o+.8,bevelEnabled:!1});c.translate(0,0,-(o+.8)*.5),r&&c.rotateY(Math.PI/2);let h=new D(c,n);return h.castShadow=!0,h.receiveShadow=!0,h}_buildBuilding(t,e,i,n,r,a={}){let o=a.style||"czech",l=this.textures.createBuildingMaterialSet(i,n,r,{style:o,baseColor:a.baseColor||"#d9bfa3",accentColor:a.accentColor||"#7d6c5d"});for(let h of l)h.userData?.isBuildingWindowMat&&this.atmosphere.registerBuildingMaterial(h);let c=new D(new J(i,n,r),l);if(c.position.set(t,n*.5,e),c.castShadow=!0,c.receiveShadow=!0,this.scene.add(c),o==="czech"&&!a.flatRoof){let h=this.textures.createRoofMaterial(a.roofColor||"#9b422b"),d=this._createGableRoof(i,r,a.roofH||3.6,h);d.position.set(t,n,e),this.scene.add(d);let u=new D(new J(1.1,2.2,1.1),new ht({color:8207403,roughness:.9}));u.position.set(t+i*.22,n+(a.roofH||3.6)*.65,e+r*.14),this.scene.add(u)}else{let h=new ht({color:2501429,roughness:.68,metalness:.3}),d=new D(new J(i+.55,.72,r+.55),h);d.position.set(t,n+.36,e),this.scene.add(d);let u=new D(new J(Math.min(4,i*.25),1.4,Math.min(3.5,r*.25)),h);if(u.position.set(t-i*.18,n+1.4,e+r*.15),this.scene.add(u),n>=16&&a.neonTrim){let f=new D(new J(i+.75,.26,r+.75),new Nt({color:a.neonTrim}));f.position.set(t,n+.74,e),this.scene.add(f)}}if(a.awning){let h=new D(new J(i*.62,.18,1.8),new ht({color:a.awning,roughness:.6}));h.position.set(t,3.6,e+r*.5+.75),h.rotation.x=.22,this.scene.add(h)}return this.addCollider(t,e,i,r,n+4,a.label||"building"),c}_buildLandmarks(){let t=new D(new oe(54,44),this.textures.createCobbleMaterial(10,8));t.rotation.x=-Math.PI/2,t.position.set(-158,.13,-135),t.receiveShadow=!0,this.scene.add(t),this._buildBuilding(-176,-135,22,11,36,{style:"czech",baseColor:"#e2c9a1",accentColor:"#6f5f4f",roofColor:"#8d3b28",roofH:3.9,label:"N\xE1dra\u017E\xED Radot\xEDn"});let e=new D(new J(9,.45,32),new ht({color:1713206,metalness:.72,roughness:.25}));e.position.set(-161,5.2,-135),e.castShadow=!0,this.scene.add(e),this._addNeonSign("N\xC1DRA\u017D\xCD RADOT\xCDN","PRAHA 16 \u2022 SOUTOK HUB",-156.4,7.2,-135,Math.PI/2,"#2ee6d6","#ff9e44",13,3.6);let i=new D(new oe(48,44),this.textures.createCobbleMaterial(10,10));i.rotation.x=-Math.PI/2,i.position.set(-55,.14,-32),i.receiveShadow=!0,this.scene.add(i);let n=new D(new _e(5.2,5.9,1.15,24),this.textures.createConcreteMaterial(3,1));n.position.set(-55,.58,-32),n.castShadow=!0,this.scene.add(n),this.addCollider(-55,-32,10.4,10.4,3,"Ka\u0161na");let r=new D(new _e(4.6,4.6,.3,24),new Nt({color:3073750}));r.position.set(-55,1.08,-32),this.scene.add(r);let a=new D(new Ce(.95,4.6,12),new Nt({color:10811647,transparent:!0,opacity:.72}));a.position.set(-55,3.3,-32),this.scene.add(a),this.animatedProps.push(K=>{a.scale.y=.88+Math.sin(K*5.2)*.16,a.rotation.y=K*1.4});let o=-182,l=-35,c=new ht({color:2370104,roughness:.5,metalness:.45}),h=new D(new J(17,.95,18),c);h.position.set(o,6.4,l),h.castShadow=!0,this.scene.add(h);let d=new D(new J(1.2,6.4,18),c);d.position.set(o-7.9,3.2,l),this.scene.add(d),this.addCollider(o-7.9,l,1.6,18,7,"Lakovna");for(let K of[-1,1]){let pt=new D(new J(17,6.4,1.2),c);pt.position.set(o,3.2,l+K*8.4),this.scene.add(pt),this.addCollider(o,l+K*8.4,17,1.6,7,"Lakovna")}let u=new D(new J(.4,.35,17.6),new Nt({color:16731019}));u.position.set(o+8.4,6,l),this.scene.add(u);let f=new ni(16731019,48,22,1.5);f.position.set(o,5.2,l),this.scene.add(f),this._addNeonSign("LAKOVNA","PAY & SPRAY \u2022 SMA\u017DE \u2605",o+8.6,7.8,l,Math.PI/2,"#ff4b8b","#2ee6d6",12,3.2);let m=new D(new pn(2.6,3.5,32),new Nt({color:16731019,side:ye}));m.rotation.x=-Math.PI/2,m.position.set(o+1.2,.18,l),this.scene.add(m),this.animatedProps.push(K=>{m.scale.setScalar(.92+Math.sin(K*3.8)*.08)}),this._buildBuilding(-55,-230,26,9.8,16,{style:"glass",baseColor:"#242b3a",accentColor:"#161b26",flatRoof:!0,neonTrim:16729943,label:"Zbran\u011B u Alberta"}),this._addNeonSign("ZBRAN\u011A U ALBERTA","CZ-75 \u2022 SCORPION \u2022 12G",-55,8.2,-221.6,0,"#ff4757","#ffd166",13,3.4);let x=new D(new pn(1.8,2.5,24),new Nt({color:16729943,side:ye}));x.rotation.x=-Math.PI/2,x.position.set(-55,.18,-215),this.scene.add(x);let g=new D(new Us(1,44),this.textures.createSandMaterial(6,5));g.rotation.x=-Math.PI/2,g.scale.set(Tt.biotop.radiusX+8.5,Tt.biotop.radiusZ+7.5,1),g.position.set(Tt.biotop.x,.05,Tt.biotop.z),g.receiveShadow=!0,this.scene.add(g);let p=this.textures.createWoodDeckMaterial(6,2),E=new D(new J(30,.44,14),p);E.position.set(-55,.18,179),E.receiveShadow=!0,this.scene.add(E),this._addNeonSign("BIOTOP RADOT\xCDN","BEACH CLUB & LAGOON",-55,4.5,171.5,0,"#2ee6d6","#ff9e44",11,2.9);let M=new D(new J(2.6,3.2,2.6),new ht({color:15331060}));M.position.set(-76,1.8,180),M.castShadow=!0,this.scene.add(M);let y=new D(new Ce(2.4,1.4,4),new ht({color:15221074}));y.position.set(-76,4.1,180),y.rotation.y=Math.PI/4,this.scene.add(y),this.addCollider(-76,180,2.8,2.8,5,"V\u011B\u017E plav\u010D\xEDka");let I=[16731019,3073750,16752196,8121759];for(let K=0;K<6;K++){let pt=-69+K*6.2,Ot=178+K%2*3,X=new D(new _e(.08,.08,3.1,6),new ht({color:15856113}));X.position.set(pt,1.55,Ot),this.scene.add(X);let it=new D(new Ce(2.15,.9,8),new ht({color:I[K%I.length],roughness:.6}));it.position.set(pt,3.15,Ot),it.castShadow=!0,this.scene.add(it)}let T=new D(new J(26,.5,9),p);T.position.set(134,.18,60),T.receiveShadow=!0,this.scene.add(T);let b=new D(new J(6,.48,38),p);b.position.set(126,.15,60),b.receiveShadow=!0,this.scene.add(b),this._addNeonSign("MARINA SOUTOK","REND\u016EV P\u0158\xCDSTAV \u2022 VLTAVA",148,5.9,52,-Math.PI/2,"#ff6ba3","#2ee6d6",11,2.9);let A=new D(new _e(1.1,1.7,11,12),new ht({color:15791352}));A.position.set(126,5.5,42),A.castShadow=!0,this.scene.add(A);let _=new D(new _e(1.4,1.2,1.8,12),new Nt({color:16758861}));_.position.set(126,11.4,42),this.scene.add(_);let v=new ni(16758861,40,42,1.4);v.position.set(126,11.4,42),this.scene.add(v),this.addCollider(126,42,3.2,3.2,12,"Maj\xE1k");let P=[16054267,16731019,3073750];for(let K=0;K<3;K++){let pt=new $t,Ot=new D(new J(2.6,.9,7),new ht({color:P[K],roughness:.22,metalness:.35})),X=new D(new J(2.2,.22,5.8),p);X.position.set(0,.5,0);let it=new D(new J(1.9,.9,2.7),new ht({color:1450034,roughness:.14,metalness:.8}));it.position.set(0,.95,-.5),pt.add(Ot,X,it),pt.position.set(119.5,Tt.waterY+.28,46+K*14),this.scene.add(pt);let yt=K*1.9;this.animatedProps.push(at=>{pt.position.y=Tt.waterY+.3+Math.sin(at*2.1+yt)*.14,pt.rotation.z=Math.sin(at*1.6+yt)*.04})}let z=new $t,O=new D(new J(5.2,1.4,16),new ht({color:16054011,roughness:.28})),k=new D(new J(4.4,2,10.5),new ht({color:1845304,roughness:.2,metalness:.55}));k.position.y=1.6;let q=new D(new J(4.6,.28,11.2),new ht({color:16757575}));q.position.y=2.72;let G=new D(new J(4.5,.65,8.8),new Nt({color:16769692}));G.position.y=1.75,z.add(O,k,q,G),z.position.set(82,Tt.waterY+.45,-140),this.scene.add(z),this.animatedProps.push(K=>{z.position.z=Math.sin(K*.065)*210,z.rotation.y=Math.cos(K*.065)>=0?0:Math.PI,z.position.y=Tt.waterY+.42+Math.sin(K*2.4)*.1});let j=new D(new oe(58,36),this.textures.createCobbleMaterial(10,6));j.rotation.x=-Math.PI/2,j.position.set(235,.12,152),j.receiveShadow=!0,this.scene.add(j),this._buildBuilding(235,128,46,13.5,20,{style:"czech",baseColor:"#f2dfb8",accentColor:"#c9a66b",roofColor:"#993d29",roofH:4.4,label:"Z\xE1mek Zbraslav"});for(let K of[-1,1])this._buildBuilding(235+K*18,146,12,10.5,18,{style:"czech",baseColor:"#efdbaf",accentColor:"#c9a66b",roofColor:"#993d29",roofH:3.1,label:"K\u0159\xEDdlo z\xE1mku"});let W=new D(new J(8.2,26,8.2),this.textures.createBuildingMaterialSet(8.2,26,8.2,{style:"czech",baseColor:"#f5e4c2",accentColor:"#c9a66b"}));W.position.set(235,13,128),W.castShadow=!0,this.scene.add(W);let ot=new D(new pi(4.4,18,14),new ht({color:2914406,metalness:.58,roughness:.28}));ot.position.set(235,26.8,128),this.scene.add(ot);let dt=new D(new Ce(.45,7,8),new ht({color:16765286,metalness:.85,roughness:.2}));dt.position.set(235,34,128),this.scene.add(dt),this._addNeonSign("ZBRASLAV","Z\xC1MEK & N\xC1M\u011AST\xCD",235,11.2,138.6,0,"#ffd166","#ff6ba3",10,2.8)}_buildCityBlocks(){let t=["#e2c6a2","#d7a58e","#c9d6cf","#e4d2a8","#d1a8b6","#dac7b0"],e=["#b8c2cf","#cad2c5","#d6ccc2","#a8b6c9","#cfc2b8"],i=[16731019,3073750,16752196,10656766],n=[12597547,1482885,2719929,13849600];[{x:-285,z:-220,w:32,h:28,d:18,style:"panel",neon:0},{x:-285,z:-135,w:32,h:34,d:22,style:"panel",neon:1},{x:-285,z:-30,w:34,h:26,d:20,style:"panel",neon:2},{x:-185,z:-224,w:28,h:24,d:18,style:"panel",neon:3},{x:-185,z:-2,w:22,h:12,d:14,style:"czech",awning:0},{x:-185,z:-108,w:20,h:14,d:16,style:"czech",awning:1},{x:-55,z:-130,w:24,h:15,d:20,style:"czech",awning:2},{x:-15,z:-130,w:20,h:20,d:18,style:"glass",neon:1},{x:-92,z:-30,w:16,h:13,d:18,style:"czech",awning:3},{x:-18,z:-30,w:16,h:16,d:18,style:"czech",awning:0},{x:-90,z:-125,w:18,h:14,d:18,style:"czech"},{x:-16,z:-226,w:22,h:18,d:18,style:"glass",neon:0},{x:40,z:-135,w:18,h:23,d:24,style:"glass",neon:2},{x:40,z:-22,w:18,h:15,d:22,style:"czech",awning:1},{x:225,z:-216,w:26,h:38,d:22,style:"glass",neon:0},{x:225,z:-145,w:28,h:46,d:24,style:"glass",neon:1},{x:225,z:-25,w:24,h:32,d:22,style:"glass",neon:2},{x:225,z:22,w:22,h:20,d:18,style:"czech",awning:2},{x:225,z:245,w:28,h:16,d:20,style:"czech"},{x:325,z:-155,w:24,h:28,d:24,style:"panel",neon:3},{x:325,z:-35,w:24,h:22,d:22,style:"czech"},{x:325,z:120,w:24,h:18,d:22,style:"czech"},{x:325,z:235,w:26,h:15,d:20,style:"czech"}].forEach((a,o)=>{let l=a.style==="glass"?"#1e3248":a.style==="panel"?e[o%e.length]:t[o%t.length];this._buildBuilding(a.x,a.z,a.w,a.h,a.d,{style:a.style,baseColor:l,accentColor:a.style==="glass"?"#121c29":"#7b6c5e",flatRoof:a.style!=="czech",neonTrim:a.neon!==void 0?i[a.neon]:null,awning:a.awning!==void 0?n[a.awning]:null})}),this._addNeonSign("SOUTOK VI","PRAHA \u2022 RADOT\xCDN \u2022 ZBRASLAV",210.6,36,-145,-Math.PI/2,"#ff4b8b","#2ee6d6",20,5.6)}_buildStreetFurniture(){let t=new ht({color:8147763,roughness:.8}),e=new ht({color:1975344,metalness:.7,roughness:.35}),i=[[-66,-32,Math.PI/2],[-44,-32,-Math.PI/2],[-55,-43,0],[-55,-21,Math.PI],[140,20,-Math.PI/2],[140,-10,-Math.PI/2],[140,95,-Math.PI/2]];for(let[n,r,a]of i){let o=new $t,l=new D(new J(2.2,.14,.65),t);l.position.y=.5;let c=new D(new J(2.2,.55,.12),t);c.position.set(0,.85,-.28);for(let h of[-.9,.9]){let d=new D(new J(.12,.52,.56),e);d.position.set(h,.26,0),o.add(d)}o.add(l,c),o.position.set(n,.12,r),o.rotation.y=a,this.scene.add(o)}for(let[n,r,a]of[[-67,-42,16752196],[-43,-42,16731019],[-67,-22,3073750]]){let o=new D(new _e(.07,.07,2.8,6),e);o.position.set(n,1.4,r),this.scene.add(o);let l=new D(new Ce(1.9,.75,8),new ht({color:a}));l.position.set(n,2.85,r),l.castShadow=!0,this.scene.add(l)}}_buildForestAndFoliage(){let t=new _e(.26,.42,4,6),e=new ht({color:5389353,roughness:.92}),i=new Ce(2.6,6.4,7),n=new ht({color:2380333,roughness:.86}),r=new Ns(2.4,1),a=new ht({color:3894837,roughness:.82}),o=[],l=[];for(let b=0;b<95;b++){let A=-332+Math.random()*195,_=140+Math.random()*185;Math.abs(A+240)<12||Math.abs(_-195)<14||(b%3===0?l.push([A,_,.85+Math.random()*.55]):o.push([A,_,.85+Math.random()*.65]))}for(let b=0;b<65;b++){let A=b%3,_,v;A===0?(_=46+Math.random()*7,v=-250+Math.random()*290):A===1?(_=144+Math.random()*14,v=-250+Math.random()*520):(_=-290+Math.random()*320,v=132+Math.random()*14),!Ne(_,v)&&(Math.abs(v+80)<22||Math.abs(v-195)<22||Math.abs(_+120)<18||Math.abs(_-148)<18&&Math.abs(v-60)<22||l.push([_,v,.72+Math.random()*.45]))}let c=o.length+l.length,h=new hn(t,e,c),d=new hn(i,n,o.length),u=new hn(i,n,o.length),f=new hn(r,a,l.length);h.castShadow=d.castShadow=f.castShadow=!0;let m=new ge,x=(b,A)=>{if(b<-160&&A>155){let _=Math.min(1,(-160-b)/140),v=Math.min(1,(A-155)/140);return Math.sin(_*Math.PI*.5)*Math.sin(v*Math.PI*.5)*4.5}return 0},g=0;o.forEach(([b,A,_],v)=>{let P=x(b,A);m.position.set(b,P+2*_,A),m.scale.setScalar(_),m.rotation.y=Math.random()*Math.PI*2,m.updateMatrix(),h.setMatrixAt(g++,m.matrix),m.position.set(b,P+5*_,A),m.scale.set(_,_*.9,_),m.updateMatrix(),d.setMatrixAt(v,m.matrix),m.position.set(b,P+7.6*_,A),m.scale.set(_*.72,_*.78,_*.72),m.updateMatrix(),u.setMatrixAt(v,m.matrix),this.trees.push({x:b,z:A})}),l.forEach(([b,A,_],v)=>{let P=x(b,A);m.position.set(b,P+2*_,A),m.scale.setScalar(_),m.rotation.y=Math.random()*Math.PI*2,m.updateMatrix(),h.setMatrixAt(g++,m.matrix),m.position.set(b,P+5.4*_,A),m.scale.set(_*1.15,_*.95,_*1.15),m.updateMatrix(),f.setMatrixAt(v,m.matrix),this.trees.push({x:b,z:A})}),this.scene.add(h,d,u,f);let p=new ht({color:6775902,roughness:.92}),E=new Ns(6,0);for(let b=0;b<12;b++){let A=-305+b%4*26+b%2*5,_=268+Math.floor(b/4)*20,v=new D(E,p),P=.75+b%3*.35;v.scale.set(P*1.4,P,P*1.2),v.position.set(A,P*2.5,_),v.rotation.set(b*.4,b*.9,.2),v.castShadow=!0,this.scene.add(v),this.addCollider(A,_,P*10,P*10,12,"Star\xFD Lom")}let M=-238,y=256,I=new D(new Ce(.65,1.4,7),new Nt({color:16743202}));I.position.set(M,2.5,y),this.scene.add(I);let T=new ni(16743202,42,24,1.6);T.position.set(M,3.2,y),this.scene.add(T),this.animatedProps.push(b=>{I.scale.set(.9+Math.sin(b*14)*.14,.85+Math.cos(b*11)*.2,.9+Math.sin(b*9)*.12),T.intensity=34+Math.sin(b*12)*12})}_buildStreetLamps(){let t=new ht({color:1909552,metalness:.75,roughness:.32}),e=new ht({color:16771266,emissive:16757596,emissiveIntensity:2});this.atmosphere.registerStreetLamp({material:e});let i=[[-260,-70,Math.PI/2],[-200,-70,Math.PI/2],[-140,-70,Math.PI/2],[-80,-70,Math.PI/2],[-20,-70,Math.PI/2],[28,-70,Math.PI/2],[158,-70,Math.PI/2],[210,-70,Math.PI/2],[270,-70,Math.PI/2],[-110,-230,Math.PI],[-110,-170,Math.PI],[-110,-110,Math.PI],[-110,-20,Math.PI],[-110,32,Math.PI],[-110,165,Math.PI],[-110,240,Math.PI],[164,-220,0],[164,-150,0],[164,-10,0],[164,50,0],[164,120,0],[164,240,0],[-72,-48,0],[-38,-48,Math.PI],[-72,-16,0],[-38,-16,Math.PI]],n=new _e(.11,.17,7.6,6),r=new J(1.5,.22,.34),a=new J(1,.14,.28);i.forEach(([o,l,c],h)=>{let d=new $t,u=new D(n,t);u.position.y=3.8;let f=new D(r,t);f.position.set(.65,7.55,0);let m=new D(a,e);if(m.position.set(.85,7.4,0),d.add(u,f,m),d.position.set(o,0,l),d.rotation.y=c,this.scene.add(d),h%3===0){let x=new ni(16757852,68,42,1.75);x.position.set(o,7.1,l),this.scene.add(x),this.atmosphere.registerStreetLamp(null,x)}})}_buildStuntRamps(){let t=new ht({color:2370360,roughness:.56,metalness:.42}),e=new Nt({color:3073750}),i=new Nt({color:16752196});for(let n of nc){let r=new $t,a=new Yi;a.moveTo(-n.length*.5,0),a.lineTo(n.length*.5,0),a.lineTo(n.length*.5,n.height),a.closePath();let o=new fn(a,{depth:n.width,bevelEnabled:!1});o.translate(0,0,-n.width*.5),o.rotateY(-Math.PI/2);let l=new D(o,t);l.castShadow=!0,l.receiveShadow=!0,r.add(l);let c=Math.hypot(n.length,n.height),h=Math.atan2(n.height,n.length);for(let u of[-1,1]){let f=new D(new J(.24,.24,c),e);f.position.set(u*(n.width*.48),n.height*.5+.14,0),f.rotation.x=-h,r.add(f)}let d=new D(new J(n.width*.9,.16,.5),i);d.position.set(0,n.height+.08,n.length*.48),r.add(d),r.position.set(n.x,0,n.z),r.rotation.y=n.rotY,this.scene.add(r)}}_buildWorldPerimeter(){let t=new ht({color:2371885,roughness:.96});for(let a=0;a<28;a++){let o=a/28*Math.PI*2,l=540+a%3*65,c=44+a%5*24,h=135+a%4*35,d=new D(new Ce(h,c,8),t);d.position.set(Math.cos(o)*l,c*.34-6,Math.sin(o)*l),this.scene.add(d)}let e=new $t,i=new ht({color:14279404,roughness:.4,metalness:.5});for(let[a,o]of[[0,0],[-4,3],[4,3]]){let l=new D(new _e(1.1,1.8,128,8),i);l.position.set(a,64,o),e.add(l)}for(let a of[58,84,108]){let o=new D(new J(16,5.2,10),i);o.position.set(0,a,1),e.add(o)}let n=new D(new pi(1.6,8,8),new Nt({color:16722760}));n.position.set(0,142,0),e.add(n);let r=new D(new _e(.2,.7,26,6),i);r.position.set(0,130,0),e.add(r),e.position.set(345,0,-455),this.scene.add(e),this.animatedProps.push(a=>{n.visible=Math.sin(a*3.2)>-.2})}update(t,e){for(let i of this.waterMats)i.uniforms.uTime.value=e;for(let i of this.animatedProps)i(e,t)}};var Ma={vltava_gt:{id:"vltava_gt",name:"Vltava GT",category:"Hypercar",color:16723578,underglow:3073750,maxSpeed:68,accel:36,brake:45,turnRate:2.45,grip:7.8,driftGrip:2,length:4.65,width:2.1,height:1.15,spoiler:!0,profile:"super"},rado_rs:{id:"rado_rs",name:"Rado RS Sportback",category:"Czech Sport",color:53682,underglow:null,maxSpeed:56,accel:29,brake:40,turnRate:2.5,grip:8.4,driftGrip:2.4,length:4.6,width:1.94,height:1.38,spoiler:!1,profile:"sedan"},zbraslav_v8:{id:"zbraslav_v8",name:"Zbraslav V8 Drift",category:"Muscle Coupe",color:16747563,underglow:16752196,maxSpeed:61,accel:33,brake:38,turnRate:2.58,grip:6.1,driftGrip:1.65,length:4.75,width:2.05,height:1.32,spoiler:!0,profile:"muscle"},radotin_110r:{id:"radotin_110r",name:"Radot\xEDn 110R",category:"Retro Klasik",color:16041008,underglow:null,maxSpeed:52,accel:26,brake:36,turnRate:2.65,grip:7.1,driftGrip:1.9,length:4.25,width:1.82,height:1.32,spoiler:!0,profile:"coupe"},klapice_4x4:{id:"klapice_4x4",name:"Klapice 4x4",category:"Off-Road SUV",color:3893648,underglow:null,maxSpeed:48,accel:25,brake:35,turnRate:2.2,grip:8.8,driftGrip:3,length:4.85,width:2.12,height:1.78,spoiler:!1,suv:!0,profile:"suv"},policie:{id:"policie",name:"Policie \u010CR Interceptor",category:"Z\xE1sahov\xE9",color:14936304,underglow:null,maxSpeed:62,accel:34,brake:44,turnRate:2.6,grip:9,driftGrip:2.5,length:4.68,width:1.98,height:1.42,police:!0,profile:"sedan"},vltava_arrow:{id:"vltava_arrow",name:"Vltava Arrow \u010Clun",category:"Speedboat",color:16054524,underglow:3073750,maxSpeed:38,accel:20,brake:18,turnRate:1.85,grip:2.6,driftGrip:1.6,length:6.4,width:2.45,height:1.35,isBoat:!0,profile:"boat"}},cu=[16723578,53682,3073750,16747563,10656766,16041008,15791352,15221074];function qg(s,t){let e=t*.5,i=new Yi;return s==="super"?(i.moveTo(-e,.32),i.lineTo(-e+.08,.92),i.lineTo(-e+.95,1.02),i.lineTo(-.75,1.24),i.lineTo(.45,1.22),i.lineTo(1.25,.88),i.lineTo(e-.12,.72),i.lineTo(e,.36),i.closePath()):s==="muscle"?(i.moveTo(-e,.34),i.lineTo(-e+.05,.96),i.lineTo(-1.15,1.06),i.lineTo(-.65,1.38),i.lineTo(.55,1.38),i.lineTo(1.25,.98),i.lineTo(e-.06,.88),i.lineTo(e,.38),i.closePath()):s==="suv"?(i.moveTo(-e,.42),i.lineTo(-e+.05,1.18),i.lineTo(-e+.28,1.78),i.lineTo(.95,1.78),i.lineTo(1.42,1.18),i.lineTo(e-.06,1.08),i.lineTo(e,.46),i.closePath()):s==="coupe"?(i.moveTo(-e,.34),i.lineTo(-e+.1,.86),i.lineTo(-1.1,.96),i.lineTo(-.48,1.32),i.lineTo(.5,1.32),i.lineTo(1.12,.92),i.lineTo(e-.1,.76),i.lineTo(e,.34),i.closePath()):(i.moveTo(-e,.34),i.lineTo(-e+.08,.95),i.lineTo(-1.25,1.02),i.lineTo(-.72,1.44),i.lineTo(.65,1.44),i.lineTo(1.28,.98),i.lineTo(e-.08,.84),i.lineTo(e,.36),i.closePath()),i}var Sa=class{constructor(t,e,i,n,r){this.scene=t,this.world=e,this.particles=i,this.audio=n,this.textures=r,this.vehicles=[],this._wheelGeo=new _e(.38,.38,.3,18),this._wheelGeo.rotateZ(Math.PI/2),this._tireMat=new ht({color:1382173,roughness:.84}),this._rimMat=new ht({color:14279148,metalness:.92,roughness:.16}),this._trimMat=new ht({color:1316897,metalness:.55,roughness:.38}),this._glassMat=new Fs({color:923686,roughness:.06,metalness:.25,clearcoat:1,transparent:!0,opacity:.86}),this._beamGeo=new Ce(2.6,12,12,1,!0),this._beamGeo.rotateX(Math.PI/2),this._beamMat=new Nt({color:16773324,transparent:!0,opacity:.085,blending:Xe,depthWrite:!1,side:ye}),this._shadowMat=r?r.createShadowBlobMaterial(.46):null,this.driftScore=0,this.driftTimer=0,this.onDriftBanked=null,this._spawnInitialParkedFleet()}_spawnInitialParkedFleet(){this.spawnVehicle("vltava_gt",-132,-135,Math.PI*.5,{color:16723578,isHero:!0}),this.spawnVehicle("rado_rs",-132,-148,Math.PI*.5,{color:53682,isHero:!0}),this.spawnVehicle("radotin_110r",-46,-54,-Math.PI*.5,{color:16041008}),this.spawnVehicle("zbraslav_v8",-68,-50,0,{color:16747563}),this.spawnVehicle("klapice_4x4",-105,182,Math.PI*.25,{color:3893648}),this.spawnVehicle("vltava_gt",162,74,Math.PI,{color:3073750}),this.spawnVehicle("rado_rs",210,178,-Math.PI*.5,{color:10656766}),this.spawnVehicle("policie",-40,-90,Math.PI*.5,{isParkedPolice:!0}),this.spawnVehicle("vltava_arrow",112,60,Math.PI,{color:16054524})}_makePlateTexture(t="1AB 4206"){let e=document.createElement("canvas");e.width=128,e.height=32;let i=e.getContext("2d");i.fillStyle="#f4f6f9",i.fillRect(0,0,128,32),i.fillStyle="#1246a6",i.fillRect(0,0,18,32),i.fillStyle="#111",i.font="bold 18px monospace",i.textAlign="center",i.textBaseline="middle",i.fillText(t,72,17);let n=new fi(e);return n.colorSpace=Ee,n}_buildBoatMesh(t,e,i,n){let r=new D(new J(t.width*.92,.9,t.length*.78),e);r.position.set(0,.2,-.35),r.castShadow=!0,n.add(r);let a=new D(new Ce(t.width*.58,2.5,4),e);a.rotation.x=Math.PI/2,a.rotation.z=Math.PI/4,a.scale.set(1,1,.52),a.position.set(0,.22,t.length*.36),n.add(a);let o=new D(new J(t.width*.96,.22,t.length*.75),new ht({color:16731019,roughness:.25}));o.position.set(0,.32,-.3),n.add(o);let l=new D(new J(t.width*.74,.14,t.length*.62),new ht({color:9133368,roughness:.75}));l.position.set(0,.68,-.2),n.add(l);let c=new D(new J(t.width*.72,.55,1.35),this._glassMat);c.position.set(0,.96,.45),c.rotation.x=-.32,n.add(c);let h=new D(new J(.65,.95,.75),this._trimMat);h.position.set(0,.4,-t.length*.48),n.add(h);let d=new D(new pi(.09,6,6),new Nt({color:16722760}));d.position.set(-t.width*.45,.72,1.2);let u=new D(new pi(.09,6,6),new Nt({color:2289271}));u.position.set(t.width*.45,.72,1.2),n.add(d,u)}spawnVehicle(t,e,i,n=0,r={}){let a=Ma[t]||Ma.rado_rs,o=r.color??a.color,l=new $t,c=new $t;l.add(c);let h=new Fs({color:o,metalness:a.police||a.isBoat?.38:.74,roughness:a.isBoat?.16:.2,clearcoat:1,clearcoatRoughness:.06}),d=new Nt({color:16720435}),u=null,f=null,m=null,x=null,g=[];if(a.isBoat)this._buildBoatMesh(a,h,l,c);else{let I=qg(a.profile||"sedan",a.length),T=new fn(I,{depth:a.width-.24,bevelEnabled:!0,bevelThickness:.12,bevelSize:.09,bevelSegments:2});T.translate(0,0,-(a.width-.24)*.5),T.rotateY(-Math.PI/2);let b=new D(T,h);b.castShadow=!0,b.receiveShadow=!0,c.add(b);let A=a.suv?a.length*.58:a.profile==="super"?a.length*.44:a.length*.48,_=a.suv?.5:.36,v=a.suv?1.44:a.profile==="super"?1:1.18,P=a.profile==="super"?.08:-.05,z=new D(new J(a.width*.88,_,A),this._glassMat);z.position.set(0,v,P),c.add(z);for(let K of[-1,1]){let pt=new D(new J(.24,.12,.18),h);pt.position.set(K*(a.width*.54),v-.16,A*.36),c.add(pt)}let O=new D(new J(a.width*.9,.1,.26),this._trimMat);O.position.set(0,.36,a.length*.5+.02);let k=new D(new J(a.width*.64,.22,.12),this._trimMat);k.position.set(0,.56,a.length*.5+.04),c.add(O,k);let q=new _e(.065,.065,.24,8);q.rotateX(Math.PI/2);for(let K of[-.45,.45]){let pt=new D(q,this._rimMat);pt.position.set(K,.36,-a.length*.5-.06),c.add(pt)}let G=new D(new oe(.56,.15),new Nt({map:this._makePlateTexture(a.police?"POLICIE":"1AB 4206")}));if(G.position.set(0,.54,-a.length*.5-.09),G.rotation.y=Math.PI,c.add(G),a.spoiler){let K=a.profile==="super"?1.12:1.18,pt=new D(new J(a.width*.94,.07,.34),this._trimMat);pt.position.set(0,K,-a.length*.44),c.add(pt);for(let Ot of[-.62,.62]){let X=new D(new J(.07,.28,.18),this._trimMat);X.position.set(Ot,K-.15,-a.length*.44),c.add(X)}}if(a.underglow){let K=new D(new oe(a.width*.85,a.length*.72),new Nt({color:a.underglow,transparent:!0,opacity:.42,blending:Xe,depthWrite:!1,side:ye}));K.rotation.x=-Math.PI/2,K.position.y=.08,l.add(K)}if(a.police){let K=new D(new J(a.width+.05,.22,a.length*.88),new ht({color:741316,roughness:.32}));K.position.set(0,.74,0);let pt=new D(new J(a.width+.06,.09,a.length*.89),new Nt({color:16770560}));pt.position.set(0,.57,0),c.add(K,pt);let Ot=1.54,X=new D(new J(1.18,.12,.34),this._trimMat);X.position.set(0,Ot,.05),f=new D(new J(.52,.17,.3),new Nt({color:2396415})),f.position.set(-.3,Ot+.11,.05),u=new D(new J(.52,.17,.3),new Nt({color:16720452})),u.position.set(.3,Ot+.11,.05),m=new ni(2396415,0,34,1.6),m.position.set(0,2.5,0),c.add(X,f,u,m)}let j=new Nt({color:16186623});for(let K of[-1,1]){let pt=new D(new J(.46,.14,.12),j);pt.position.set(K*(a.width*.34),.72,a.length*.5+.03),c.add(pt)}let W=new D(new J(a.width*.86,.12,.12),d);W.position.set(0,.76,-a.length*.5-.03),c.add(W),x=new D(this._beamGeo,this._beamMat),x.position.set(0,.58,a.length*.5+6),x.visible=!1,c.add(x);let ot=a.width*.49,dt=a.length*.32;for(let[K,pt,Ot,X]of[[-ot,.38,dt,!0],[ot,.38,dt,!0],[-ot,.38,-dt,!1],[ot,.38,-dt,!1]]){let it=new $t;it.position.set(K,pt,Ot);let yt=new D(this._wheelGeo,this._tireMat),at=new D(new _e(.24,.24,.32,10),this._rimMat);at.rotation.z=Math.PI/2,yt.add(at),it.add(yt),l.add(it),g.push({pivot:it,mesh:yt,isFront:X})}if(this._shadowMat){let K=new D(new oe(a.width*1.28,a.length*1.18),this._shadowMat);K.rotation.x=-Math.PI/2,K.position.y=.04,l.add(K)}}let p=new ia(16773590,0,74,Math.PI*.28,.55,1.35);p.position.set(0,.95,a.length*.48);let E=new ge;E.position.set(0,-1.2,a.length*.5+26),c.add(p,E),p.target=E;let M=a.isBoat?Tt.waterY+.16:Math.max(0,fe(e,i));l.position.set(e,M,i),l.rotation.y=n,this.scene.add(l);let y={id:`veh_${Math.random().toString(36).slice(2,8)}`,typeId:a.id,spec:a,root:l,chassis:c,bodyMat:h,tailMat:d,headBeam:p,beamCone:x,sirenRed:u,sirenBlue:f,sirenLight:m,wheels:g,vel:new C,speed:0,steer:0,vy:0,grounded:!0,airTime:0,airStartPos:new C,nitro:100,usingNitro:!1,drifting:!1,hp:100,sirenOn:!!r.sirenOn,isTraffic:!!r.isTraffic,isPoliceAI:!!r.isPoliceAI,driver:null,trafficIdx:r.trafficIdx||0,_skidTimer:0};return this.vehicles.push(y),y}removeVehicle(t){this.scene.remove(t.root);let e=this.vehicles.indexOf(t);e>=0&&this.vehicles.splice(e,1)}findNearestVehicle(t,e=6.5){let i=null,n=e;for(let r of this.vehicles){let a=r.root.position.distanceTo(t),o=r.spec.isBoat?Math.max(e,10.5):e;a<o&&a<n+(r.spec.isBoat?4:0)&&(n=a,i=r)}return i}resprayVehicle(t,e=null){let i=e??cu[Math.floor(Math.random()*cu.length)];t.bodyMat.color.setHex(i),t.hp=100,t.nitro=100,this.particles.emitSparks(t.root.position.clone().add(new C(0,1.2,0)),22,3073750)}updatePlayerVehicle(t,e,i,n,r){let a=t.spec,o=new C(Math.sin(t.root.rotation.y),0,Math.cos(t.root.rotation.y)),l=new C(Math.cos(t.root.rotation.y),0,-Math.sin(t.root.rotation.y)),c=t.vel.dot(o),h=t.vel.dot(l),d=(i.forward?1:0)-(i.backward?1:0),u=(i.left?1:0)-(i.right?1:0),f=!a.isBoat&&!!i.handbrake,m=!!i.nitro&&d>0&&t.nitro>4;t.usingNitro=m,t.nitro=m?Math.max(0,t.nitro-e*26):Math.min(100,t.nitro+e*10);let x=a.maxSpeed*(m?1.32:1);if(t.grounded){if(d>0){let k=a.accel*(m?1.75:1)*(1-Math.max(0,c/x)*.72);t.vel.addScaledVector(o,k*e)}else d<0?c>2?t.vel.addScaledVector(o,-a.brake*e):(t.vel.addScaledVector(o,-a.accel*.55*e),t.vel.dot(o)<-18&&t.vel.addScaledVector(o,-18-t.vel.dot(o))):t.vel.multiplyScalar(Math.max(0,1-e*(a.isBoat?1.4:.92)));let b=u*.52;t.steer+=(b-t.steer)*Math.min(1,e*12);let A=a.isBoat?Math.min(1,Math.abs(c)/4.5+.25):Math.min(1,Math.abs(c)/7.5),_=c>=-.5?1:-1,v=f?1.36:1;t.root.rotation.y+=u*a.turnRate*v*A*_*e;let P=f?a.driftGrip:a.grip,z=h*Math.max(0,1-P*e),O=t.vel.dot(o)*(f?Math.max(0,1-e*1.05):1);t.vel.copy(o).multiplyScalar(O).addScaledVector(l,z),t.drifting=!a.isBoat&&(f&&Math.abs(c)>8||Math.abs(h)>6)}if(a.isBoat){let b=t.root.position.x+t.vel.x*e,A=t.root.position.z+t.vel.z*e;ou(b,A,2.8)?(t.root.position.x=b,t.root.position.z=A):(t.vel.multiplyScalar(-.25),this.audio.playCrash(.25)),t.speed=t.vel.length();let _=performance.now()*.0028;t.root.position.y=Tt.waterY+.22+Math.sin(_*1.4)*.14,t.chassis.rotation.x=Me.clamp(-d*.08-t.speed/a.maxSpeed*.07,-.15,.08),t.chassis.rotation.z=Me.clamp(-u*.12*(t.speed/24),-.16,.16),t.speed>4&&Math.random()<.72&&this.particles.emitWake(t.root.position.clone().addScaledVector(o,-a.length*.48),o.clone().negate()),t.headBeam.intensity=n>.3?110:0,i.hornJustPressed&&this.audio.playHorn();return}t.root.position.x+=t.vel.x*e,t.root.position.z+=t.vel.z*e;let g=this.world.resolveCircleCollision(t.root.position,a.width*.62);if(g.hit){let b=Math.abs(t.vel.x*g.nx+t.vel.z*g.nz);b>6.5&&(this.audio.playCrash(Math.min(1,b/26)),this.particles.emitSparks(t.root.position.clone().add(new C(0,.8,0)),10),t.hp=Math.max(8,t.hp-b*.42));let A=t.vel.x*g.nx+t.vel.z*g.nz;A<0&&(t.vel.x-=g.nx*A*1.35,t.vel.z-=g.nz*A*1.35,t.vel.multiplyScalar(.76))}let p=fe(t.root.position.x,t.root.position.z),E=t.grounded,M=t.root.position.y;if(t.grounded&&p<M-.5&&Math.abs(c)>15&&(t.grounded=!1,t.vy=Math.min(14.5,Math.abs(c)*.25),t.airTime=0,t.airStartPos.copy(t.root.position)),t.grounded)p>t.root.position.y+.05?t.root.position.y=Math.min(p,t.root.position.y+18*e):t.root.position.y+=(p-t.root.position.y)*Math.min(1,e*18),E&&M-p>1.1&&Math.abs(c)>12&&(t.grounded=!1,t.vy=Math.min(12,Math.abs(c)*.23),t.airTime=0,t.airStartPos.copy(t.root.position));else if(t.vy-=26*e,t.root.position.y+=t.vy*e,t.airTime+=e,t.root.position.y<=p){if(t.root.position.y=p,t.grounded=!0,t.vy=0,t.airTime>.68&&r){let b=Math.round(t.root.position.distanceTo(t.airStartPos));b>=15&&r(b,t.airTime)}t.airTime=0}if(Ne(t.root.position.x,t.root.position.z)&&t.root.position.y<=Tt.waterY+.35&&(this.particles.emitSparks(t.root.position.clone(),12,3073750),t.vel.multiplyScalar(.2),t.root.position.x>60&&t.root.position.x<130?t.root.position.x=t.root.position.x<95?54:138:t.root.position.z=t.root.position.z<95?60:132,t.root.position.y=.5),t.speed=t.vel.length(),t.drifting&&t.grounded&&t.speed>10)this.driftScore+=Math.round(t.speed*e*14),this.driftTimer=1.6;else if(this.driftTimer>0)if(this.driftTimer-=e,this.driftTimer<=0&&this.driftScore>=200){let b=Math.min(2e3,Math.round(this.driftScore*.4));this.onDriftBanked?.(this.driftScore,b),this.driftScore=0}else this.driftTimer<=0&&(this.driftScore=0);let y=Me.clamp(-u*(c/38)*.095,-.1,.1),I=Me.clamp((d>0?-.045:d<0&&c>3?.065:0)+(m?-.04:0),-.09,.08);t.chassis.rotation.z+=(y-t.chassis.rotation.z)*Math.min(1,e*9),t.chassis.rotation.x+=(I-t.chassis.rotation.x)*Math.min(1,e*9);let T=n>.25;if(t.headBeam.intensity=T?110+n*140:0,t.beamCone&&(t.beamCone.visible=T),t.tailMat.color.setHex(d<0||f?16731230:11145506),t.drifting&&t.grounded){let b=t.root.position.clone().addScaledVector(o,-a.length*.36),A=b.clone().addScaledVector(l,a.width*.44),_=b.clone().addScaledVector(l,-a.width*.44);Math.random()<.72&&(this.particles.emitDriftSmoke(A),this.particles.emitDriftSmoke(_)),t._skidTimer-=e,t._skidTimer<=0&&(t._skidTimer=.045,this.particles.addSkidMark(A,t.root.rotation.y,1.35),this.particles.addSkidMark(_,t.root.rotation.y,1.35))}if(m){let b=t.root.position.clone().addScaledVector(o,-a.length*.54).add(new C(0,.42,0));this.particles.emitNitroFlame(b,o.clone().negate())}if(t.hp<40&&Math.random()<.32){let b=t.root.position.clone().addScaledVector(o,a.length*.34).add(new C(0,.9,0));this.particles.emitEngineSmoke(b,t.hp<22)}i.hornJustPressed&&(this.audio.playHorn(),t.spec.police&&(t.sirenOn=!t.sirenOn)),this._animateWheels(t,c,e)}_animateWheels(t,e,i){for(let n of t.wheels)n.mesh.rotation.x+=e/.38*i,n.isFront&&(n.pivot.rotation.y=t.steer)}updateAll(t,e,i){let n=Math.floor(e*9)%2===0;for(let r of this.vehicles)r!==i&&(r.headBeam.intensity=0,r.beamCone&&(r.beamCone.visible=!1)),r.spec.police&&(r.sirenOn?(r.sirenBlue.material.color.setHex(n?2924799:400179),r.sirenRed.material.color.setHex(n?3343888:16720452),r.sirenLight.color.setHex(n?2924799:16720452),r.sirenLight.intensity=95):(r.sirenBlue.material.color.setHex(1131656),r.sirenRed.material.color.setHex(7803170),r.sirenLight.intensity=0)),r.spec.isBoat&&r!==i&&(r.root.position.y=Tt.waterY+.25+Math.sin(e*2.2+r.root.position.z)*.12);if(i&&!i.spec.isBoat){let r=i.root.position;for(let a of this.vehicles){if(a===i||a.spec.isBoat)continue;let o=r.x-a.root.position.x,l=r.z-a.root.position.z,c=o*o+l*l,h=3.2;if(c<h*h&&c>.001){let d=Math.sqrt(c),u=o/d,f=l/d,m=(h-d)*.55;r.x+=u*m,r.z+=f*m,a.root.position.x-=u*m,a.root.position.z-=f*m,i.speed>9&&(this.audio.playCrash(Math.min(1,i.speed/34)),this.particles.emitSparks(r.clone().add(new C(-u,.9,-f)),8),i.vel.multiplyScalar(.84))}}}}};var rc={marek:{id:"marek",name:"Marek",role:"Radot\xEDn Street Driver",spawn:{x:-142,z:-135},jacketColor:1712690,shirtColor:3073750,pantsColor:2370102,skinColor:15121562,hairColor:2825492},klara:{id:"klara",name:"Kl\xE1ra",role:"Zbraslav Sharpshooter",spawn:{x:162,z:62},jacketColor:14234229,shirtColor:1316640,pantsColor:1909038,skinColor:15780267,hairColor:5648669,hasPonytail:!0}},Ea=class{constructor(t,e,i,n,r,a){this.scene=t,this.camera=e,this.world=i,this.vehicleSystem=n,this.engine=r,this.textures=a,this.activeId="marek",this.characters={};for(let o of Object.keys(rc))this.characters[o]=this._createCharacter(rc[o]);this.hp=100,this.armor=50,this.stamina=100,this.cash=2500,this.vehicle=null,this.aiming=!1,this.dead=!1,this.busted=!1,this.camYaw=Math.PI*.5,this.camPitch=.22,this.camCurrentPos=new C(-152,5,-135),this.camLookAt=new C(-142,1.5,-135),this.switching=null,this.vy=0,this.grounded=!0,this.walkPhase=0,this.breathPhase=0}_createCharacter(t){let e=new $t,i=new ht({color:t.skinColor,roughness:.62}),n=new ht({color:t.jacketColor,roughness:.48,metalness:.18}),r=new ht({color:t.shirtColor,roughness:.46}),a=new ht({color:t.pantsColor,roughness:.78}),o=new ht({color:t.hairColor,roughness:.68}),l=new ht({color:15922424,roughness:.45}),c=new $t,h=new D(new J(.52,.64,.28),n);h.position.y=1.15,h.castShadow=!0,c.add(h);let d=new D(new J(.2,.56,.3),r);d.position.y=1.14,c.add(d);let u=new D(new J(.54,.08,.3),new ht({color:1053465}));u.position.y=.84,c.add(u);let f=new D(new J(.31,.33,.31),i);f.position.y=1.67,f.castShadow=!0,c.add(f);let m=new D(new J(.34,.16,.35),o);if(m.position.set(0,1.83,-.02),c.add(m),t.hasPonytail){let j=new D(new J(.14,.28,.14),o);j.position.set(0,1.64,-.2),j.rotation.x=.25,c.add(j)}let x=new D(new J(.29,.075,.08),new ht({color:592916,metalness:.92,roughness:.08}));x.position.set(0,1.7,.15),c.add(x),e.add(c);let g=(j,W,ot,dt,K,pt)=>{let Ot=new $t;Ot.position.y=K;let X=new D(new J(j,W,ot),dt);return X.position.y=pt,X.castShadow=!0,Ot.add(X),Ot},p=g(.15,.58,.17,n,1.42,-.27);p.position.x=-.35;let E=g(.15,.58,.17,n,1.42,-.27);E.position.x=.35;let M=new $t;M.position.set(0,-.5,.22);let y=new ht({color:1777706,metalness:.85,roughness:.24}),I=new ht({color:7226407,roughness:.72}),T=new D(new J(.07,.12,.34),y),b=new $t;b.add(new D(new J(.09,.14,.52),y));let A=new D(new J(.06,.18,.08),y);A.position.set(0,-.14,.08);let _=new D(new J(.04,.04,.08),new Nt({color:16726876}));_.position.set(0,.09,.02),b.add(A,_);let v=new $t;v.add(new D(new J(.08,.11,.78),y));let P=new D(new J(.1,.1,.24),I);P.position.set(0,-.04,.12),v.add(P),M.add(T,b,v),M.visible=!1,E.add(M);let z=g(.19,.78,.21,a,.82,-.39);z.position.x=-.135;let O=g(.19,.78,.21,a,.82,-.39);O.position.x=.135;let k=new D(new J(.2,.12,.29),l);k.position.set(0,-.76,.04),z.add(k);let q=new D(new J(.2,.12,.29),l);if(q.position.set(0,-.76,.04),O.add(q),e.add(p,E,z,O),this.textures){let j=new D(new oe(1.15,1.15),this.textures.createShadowBlobMaterial(.4));j.rotation.x=-Math.PI/2,j.position.y=.03,e.add(j)}let G=fe(t.spawn.x,t.spawn.z);return e.position.set(t.spawn.x,Math.max(0,G),t.spawn.z),this.scene.add(e),{spec:t,group:e,torsoGroup:c,leftArm:p,rightArm:E,leftLeg:z,rightLeg:O,gunGroup:M,pistol:T,smg:b,shotgun:v,position:e.position,yaw:0}}get activeChar(){return this.characters[this.activeId]}get position(){return this.vehicle?this.vehicle.root.position:this.activeChar.position}snapCameraToActive(){let t=this.activeChar;this.camYaw=this.activeId==="klara"?Math.PI*.5:-Math.PI*.5,this.camPitch=.22,this.camCurrentPos.set(t.position.x+Math.sin(this.camYaw)*5.8,t.position.y+3.2,t.position.z+Math.cos(this.camYaw)*5.8),this.camLookAt.copy(t.position).add(new C(0,1.45,0)),this.camera.position.copy(this.camCurrentPos),this.camera.lookAt(this.camLookAt)}setWeaponVisual(t){for(let e of Object.keys(this.characters)){let i=this.characters[e];i.gunGroup.visible=t!=="fists",i.pistol.visible=t==="cz75",i.smg.visible=t==="smg",i.shotgun.visible=t==="shotgun"}}switchProtagonist(){if(this.switching||this.dead||this.busted)return null;this.vehicle&&this.exitVehicle();let t=this.activeId==="marek"?"klara":"marek";return this.switching={nextId:t,t:0,duration:1.45,fromPos:this.activeChar.position.clone(),toPos:this.characters[t].position.clone()},rc[t]}tryToggleVehicle(){if(this.dead||this.busted||this.switching)return!1;if(this.vehicle)return this.exitVehicle(),!0;let t=this.vehicleSystem.findNearestVehicle(this.activeChar.position,6.2);return t?(this.enterVehicle(t),!0):!1}enterVehicle(t){this.vehicle=t,t.driver="player",t.isTraffic=!1,t.isPoliceAI=!1,this.activeChar.group.visible=!1,this.aiming=!1,this.camYaw=t.root.rotation.y+Math.PI}exitVehicle(){if(!this.vehicle)return;let t=this.vehicle,e;if(t.spec.isBoat){let i=t.root.position;i.x>95?e=new C(132,.25,Me.clamp(i.z,-240,240)):i.x>58?e=new C(54,.25,Me.clamp(i.z,-240,240)):e=new C(i.x,.25,i.z<95?62:128)}else{let i=new C(Math.cos(t.root.rotation.y),0,-Math.sin(t.root.rotation.y));e=t.root.position.clone().addScaledVector(i,-2.35),e.y=Math.max(0,fe(e.x,e.z))}this.activeChar.position.copy(e),this.activeChar.group.visible=!0,t.driver=null,t.vel.multiplyScalar(.3),t.headBeam.intensity=0,t.beamCone&&(t.beamCone.visible=!1),this.vehicle=null,this.engine.setCameraRoll(0)}teleportTo(t,e){this.vehicle&&!this.vehicle.spec.isBoat?(this.vehicle.root.position.set(t,Math.max(0,fe(t,e))+.3,e),this.vehicle.vel.set(0,0,0)):(this.vehicle?.spec.isBoat&&this.exitVehicle(),this.activeChar.position.set(t,Math.max(0,fe(t,e)),e))}damage(t){if(!(this.dead||this.busted)){if(this.engine.triggerDamageFlash(.85),this.engine.addShake(.42),this.armor>0){let e=Math.min(this.armor,t*.7);this.armor-=e,t-=e}this.hp=Math.max(0,this.hp-t),this.hp<=0&&(this.dead=!0,this.engine.setDesaturate(.86))}}respawn(t=500){this.dead=!1,this.busted=!1,this.hp=100,this.armor=50,this.stamina=100,this.cash=Math.max(0,this.cash-t),this.engine.setDesaturate(0),this.vehicle&&this.exitVehicle();let e=this.activeChar.spec.spawn;this.activeChar.position.set(e.x,Math.max(0,fe(e.x,e.z)),e.z),this.snapCameraToActive()}getMuzzleWorldPos(){let t=this.activeChar,e=new C(0,-.48,.5);return t.rightArm.localToWorld(e),e}update(t,e,i,n,r){if(this.switching){this.switching.t+=e/this.switching.duration;let a=Math.min(1,this.switching.t),o=a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2,l=this.switching.fromPos.clone().lerp(this.switching.toPos,o),c=Math.sin(a*Math.PI)*145+6;this.camera.position.set(l.x,c,l.z+18),this.camera.lookAt(l.x,2,l.z),a>=.5&&this.activeId!==this.switching.nextId&&(this.activeId=this.switching.nextId),a>=1&&(this.switching=null,this.camCurrentPos.copy(this.camera.position));return}if(this.camYaw-=i.lookDeltaX*.0032,this.camPitch=Me.clamp(this.camPitch+i.lookDeltaY*.0026,-.18,.95),i.lookDeltaX=0,i.lookDeltaY=0,this.dead||this.busted){this.camYaw+=e*.35;let a=this.position;this.camera.position.set(a.x+Math.sin(this.camYaw)*9,a.y+4.5,a.z+Math.cos(this.camYaw)*9),this.camera.lookAt(a.x,a.y+1,a.z);return}this.vehicle?(this.vehicleSystem.updatePlayerVehicle(this.vehicle,t,i,n,r),this.activeChar.position.copy(this.vehicle.root.position),this._updateVehicleCamera(t,i)):(this._updateOnFoot(t,i),this._updateFootCamera(t))}_updateOnFoot(t,e){let i=this.activeChar;this.aiming=!!e.aim,this.breathPhase+=t*2.2,i.torsoGroup.position.y=Math.sin(this.breathPhase)*.018;let n=(e.forward?1:0)-(e.backward?1:0),r=(e.right?1:0)-(e.left?1:0),a=new C(-Math.sin(this.camYaw),0,-Math.cos(this.camYaw)).normalize(),o=new C(Math.cos(this.camYaw),0,-Math.sin(this.camYaw)).normalize(),l=new C().addScaledVector(a,n).addScaledVector(o,r),c=l.lengthSq()>.01;c&&l.normalize();let h=c&&e.sprint&&!this.aiming&&this.stamina>2;h?this.stamina=Math.max(0,this.stamina-t*16):this.stamina=Math.min(100,this.stamina+t*22);let d=this.aiming?4.5:h?11.4:6.5;if(c&&(i.position.addScaledVector(l,d*t),!this.aiming)){let m=Math.atan2(l.x,l.z)-i.yaw;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;i.yaw+=m*Math.min(1,t*13)}this.aiming&&(i.yaw=Math.atan2(a.x,a.z)),i.group.rotation.y=i.yaw,this.world.resolveCircleCollision(i.position,.55);let u=fe(i.position.x,i.position.z);if(e.jump&&this.grounded&&(this.vy=8.6,this.grounded=!1),this.grounded?i.position.y+=(u-i.position.y)*Math.min(1,t*18):(this.vy-=22*t,i.position.y+=this.vy*t,i.position.y<=u&&(i.position.y=u,this.vy=0,this.grounded=!0)),Ne(i.position.x,i.position.z)&&i.position.y<Tt.waterY+.12&&(i.position.y=Tt.waterY+.12),c&&this.grounded){this.walkPhase+=t*(h?14:9.8);let f=h?.74:.48;i.leftLeg.rotation.x=Math.sin(this.walkPhase)*f,i.rightLeg.rotation.x=-Math.sin(this.walkPhase)*f,i.leftArm.rotation.x=-Math.sin(this.walkPhase)*f*.7,i.rightArm.rotation.x=this.aiming||i.gunGroup.visible?-Math.PI*.48:Math.sin(this.walkPhase)*f*.7}else i.leftLeg.rotation.x*=Math.max(0,1-t*10),i.rightLeg.rotation.x*=Math.max(0,1-t*10),i.leftArm.rotation.x*=Math.max(0,1-t*10),i.rightArm.rotation.x=Me.lerp(i.rightArm.rotation.x,this.aiming||i.gunGroup.visible?-Math.PI*.46:0,Math.min(1,t*12))}_updateFootCamera(t){let e=this.activeChar,i=this.aiming?2.75:5.4,n=this.aiming?.85:.45,r=this.aiming?1.72:2.3,a=new C(Math.cos(this.camYaw),0,-Math.sin(this.camYaw)),o=new C(e.position.x+Math.sin(this.camYaw)*i*Math.cos(this.camPitch),e.position.y+r+Math.sin(this.camPitch)*i,e.position.z+Math.cos(this.camYaw)*i*Math.cos(this.camPitch)).addScaledVector(a,n);o.y=Math.max(fe(o.x,o.z)+.65,o.y),this.camCurrentPos.lerp(o,Math.min(1,t*14)),this.camera.position.copy(this.camCurrentPos);let l=e.position.clone().add(new C(0,this.aiming?1.55:1.45,0)).addScaledVector(a,this.aiming?.58:.25);this.camLookAt.lerp(l,Math.min(1,t*18)),this.camera.lookAt(this.camLookAt);let c=this.aiming?45:60;this.camera.fov+=(c-this.camera.fov)*Math.min(1,t*11),this.camera.updateProjectionMatrix(),this.engine.setNitroEffect(0),this.engine.setCameraRoll(0)}_updateVehicleCamera(t,e){let i=this.vehicle;if(i.speed>3&&!e.mouseLooking){let u=i.root.rotation.y+Math.PI-this.camYaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;this.camYaw+=u*Math.min(1,t*2.9)}let n=Math.min(1,i.speed/56),r=i.spec.isBoat?11.2:8.5+n*2,a=Me.clamp(this.camPitch,.14,.65),o=new C(i.root.position.x+Math.sin(this.camYaw)*r*Math.cos(a),i.root.position.y+(i.spec.isBoat?3.2:2.5)+Math.sin(a)*r,i.root.position.z+Math.cos(this.camYaw)*r*Math.cos(a));o.y=Math.max(fe(o.x,o.z)+1.1,o.y),this.camCurrentPos.lerp(o,Math.min(1,t*10)),this.camera.position.copy(this.camCurrentPos);let l=i.root.position.clone().add(new C(0,1.35,0));this.camLookAt.lerp(l,Math.min(1,t*14)),this.camera.lookAt(this.camLookAt);let c=i.steer*n*(i.drifting?.085:.045);this.engine.setCameraRoll(c);let h=60+n*14+(i.usingNitro?10:0);this.camera.fov+=(h-this.camera.fov)*Math.min(1,t*8),this.camera.updateProjectionMatrix(),this.engine.setNitroEffect(i.usingNitro?1:n*.35)}};var $g=[{id:"fists",name:"P\u011Bsti",short:"MELEE",icon:"\u270A",damage:25,fireRate:.42,range:3.5,magSize:0,reserve:0,spread:0,pellets:1,auto:!1,price:0,unlocked:!0,dmgStat:35,rofStat:60,rngStat:12},{id:"cz75",name:"CZ-75 Compact",short:"9MM",icon:"\u{1F52B}",damage:34,fireRate:.24,range:75,magSize:15,reserve:90,spread:.017,pellets:1,auto:!1,price:0,unlocked:!0,dmgStat:55,rofStat:62,rngStat:72},{id:"smg",name:"Scorpion EVO 3",short:"SMG",icon:"\u{1F4A5}",damage:22,fireRate:.09,range:85,magSize:30,reserve:150,spread:.036,pellets:1,auto:!0,price:1800,unlocked:!0,dmgStat:48,rofStat:96,rngStat:80},{id:"shotgun",name:"Tactical 12G",short:"12G",icon:"\u{1F525}",damage:20,fireRate:.72,range:44,magSize:8,reserve:32,spread:.082,pellets:6,auto:!1,price:2500,unlocked:!1,dmgStat:98,rofStat:30,rngStat:42}],ba=class{constructor(t,e,i,n,r,a){this.scene=t,this.camera=e,this.player=i,this.particles=n,this.audio=r,this.engine=a,this.arsenal=$g.map(o=>({...o,mag:o.magSize,reserveAmmo:o.reserve})),this.currentIndex=1,this.cooldown=0,this.reloading=0,this.reloadDuration=1.15,this.hitmarkerTimer=0,this.recoilKick=0,this.spreadBloom=0,this.muzzleLight=new ni(16758861,0,18,1.8),this.scene.add(this.muzzleLight),this._muzzleTimer=0,this._syncModel()}get current(){return this.arsenal[this.currentIndex]}get reloadProgress(){return this.reloading>0?Math.max(0,Math.min(1,1-this.reloading/this.reloadDuration)):0}select(t){t<0||t>=this.arsenal.length||this.arsenal[t].unlocked&&(this.currentIndex=t,this.reloading=0,this._syncModel(),this.audio.playUIClick())}unlockAndRefill(t){let e=this.arsenal.find(i=>i.id===t);return e?(e.unlocked=!0,e.mag=e.magSize,e.reserveAmmo=Math.max(e.reserveAmmo,e.reserve),!0):!1}refillAllAmmo(){for(let t of this.arsenal)t.unlocked&&t.magSize>0&&(t.mag=t.magSize,t.reserveAmmo=Math.max(t.reserveAmmo,t.reserve))}_syncModel(){this.player.setWeaponVisual(this.current.id)}startReload(){let t=this.current;this.reloading>0||t.magSize===0||t.mag>=t.magSize||t.reserveAmmo<=0||(this.reloading=this.reloadDuration,this.audio.playReload?.())}update(t,e,i,n){if(this.cooldown=Math.max(0,this.cooldown-t),this.hitmarkerTimer=Math.max(0,this.hitmarkerTimer-t),this.recoilKick=Math.max(0,this.recoilKick-t*5.2),this.spreadBloom=Math.max(0,this.spreadBloom-t*3.5),this._muzzleTimer>0&&(this._muzzleTimer-=t,this._muzzleTimer<=0&&(this.muzzleLight.intensity=0)),this.reloading>0){if(this.reloading-=t,this.reloading<=0){let o=this.current,l=o.magSize-o.mag,c=Math.min(l,o.reserveAmmo);o.mag+=c,o.reserveAmmo-=c}return}if(e.reloadJustPressed&&this.startReload(),this.player.vehicle||this.player.dead||this.player.busted||this.player.switching)return;let r=this.current;if(!(!(r.auto?e.fire:e.fireJustPressed)||this.cooldown>0)){if(r.magSize>0&&r.mag<=0){this.startReload();return}this._fireWeapon(r,i,n)}}_fireWeapon(t,e,i){this.cooldown=t.fireRate,t.magSize>0&&(t.mag--,t.mag===0&&t.reserveAmmo>0&&this.startReload());let n=new C;this.camera.getWorldDirection(n),this.player.activeChar.yaw=Math.atan2(n.x,n.z);let r=this.camera.position.clone().addScaledVector(n,1.5),a=this.player.getMuzzleWorldPos();if(t.id==="fists"){this.audio.playUIClick(),this.player.activeChar.rightArm.rotation.x=-1.9,e.applyMeleeHit(this.player.position,n,t.range,t.damage)&&(this.hitmarkerTimer=.22);return}this.recoilKick=t.id==="shotgun"?1:t.id==="smg"?.35:.55,this.spreadBloom=Math.min(1,this.spreadBloom+(t.id==="smg"?.22:.38)),this.player.camPitch=Math.min(.95,this.player.camPitch+(t.id==="shotgun"?.025:.006));let o=new C(Math.cos(this.player.camYaw),0,-Math.sin(this.player.camYaw));this.particles.emitShell(a,o),this.audio.playGunshot(t.id),this.engine.addShake(t.id==="shotgun"?.58:t.id==="smg"?.14:.24),this.muzzleLight.position.copy(a),this.muzzleLight.intensity=78,this._muzzleTimer=.055,this.particles.emitSparks(a,t.id==="shotgun"?10:5,16765286);let l=!1,c=!1;for(let h=0;h<t.pellets;h++){let d=n.clone(),u=(this.player.aiming?t.spread*.42:t.spread)*(1+this.spreadBloom*.5);d.x+=(Math.random()-.5)*u,d.y+=(Math.random()-.5)*u,d.z+=(Math.random()-.5)*u,d.normalize();let f=e.raycastShot(r,d,t.range,t.damage),m=f.hitPoint||r.clone().addScaledVector(d,t.range);this.particles.spawnTracer(a,m,t.id==="shotgun"?16752196:16771222),f.hit&&(l=!0,f.killed&&(c=!0),this.particles.emitSparks(m,6,f.hitEntity?16729943:16765286))}l&&(this.hitmarkerTimer=.22),c&&this.audio.playKillChime?.(),e.scarePedestriansNear(this.player.position,44),i&&i("gunfire",this.player.position)}};var wa=class{constructor(t,e,i,n,r){this.scene=t,this.world=e,this.vehicleSystem=i,this.particles=n,this.audio=r,this.pedestrians=[],this.boars=[],this.policeCars=[],this.trafficCars=[],this.wantedLevel=0,this.wantedCooldown=0,this.arrestProgress=0,this.policeProximity01=0,this._policeSpawnTimer=0,this._elapsed=0,this._spawnAmbientTraffic(),this._spawnPedestrians(),this._spawnWildBoars()}_spawnAmbientTraffic(){let t=["rado_rs","zbraslav_v8","radotin_110r","klapice_4x4","vltava_gt"],e=[3718648,16007006,16041008,3462041,10656766,15265268,16486972];for(let i=0;i<$i.length;i++){let n=$i[i],r=$i[(i+1)%$i.length],a=Math.atan2(r.x-n.x,r.z-n.z),o=this.vehicleSystem.spawnVehicle(t[i%t.length],n.x,n.z,a,{color:e[i%e.length],isTraffic:!0,trafficIdx:(i+1)%$i.length});o.driver="traffic",this.trafficCars.push(o)}}_spawnPedestrians(){let t=[[-145,-125],[-135,-145],[-60,-38],[-48,-26],[-70,-25],[-55,-195],[-155,-48],[-55,174],[-42,178],[154,58],[165,70],[225,160],[240,175],[185,-50],[185,25],[-105,-60],[-65,178],[140,12],[140,-18],[-200,-125]],e=[3900150,15485081,1096065,16096779,9133302,14753096,6583435,1357990],i=new ht({color:15121564,roughness:.7}),n=new ht({color:2042167,roughness:.8}),r=new ht({color:3810842,roughness:.75});t.forEach(([a,o],l)=>{let c=new $t,h=new D(new J(.45,.62,.25),new ht({color:e[l%e.length],roughness:.65}));h.position.y=1.1,h.castShadow=!0;let d=new D(new J(.28,.29,.28),i);d.position.y=1.62;let u=new D(new J(.3,.12,.3),r);u.position.y=1.78;let f=(E,M,y,I,T,b,A)=>{let _=new $t;_.position.set(T,b,0);let v=new D(new J(E,M,y),I);return v.position.y=A,_.add(v),_},m=f(.16,.74,.18,n,-.11,.78,-.37),x=f(.16,.74,.18,n,.11,.78,-.37),g=f(.13,.52,.15,h.material,-.3,1.38,-.25),p=f(.13,.52,.15,h.material,.3,1.38,-.25);c.add(h,d,u,m,x,g,p),c.position.set(a,Math.max(0,fe(a,o)),o),this.scene.add(c),this.pedestrians.push({group:c,leftLeg:m,rightLeg:x,leftArm:g,rightArm:p,homeX:a,homeZ:o,dir:Math.random()*Math.PI*2,phase:Math.random()*Math.PI*2,changeTimer:2+Math.random()*4,panicTimer:0,hp:40,alive:!0,respawnTimer:0})})}_spawnWildBoars(){let t=[[-195,220,!1],[-225,240,!1],[-205,255,!0],[-165,205,!1],[-85,225,!1],[-78,228,!0],[-245,265,!1],[-185,275,!1],[-30,232,!1]];for(let[e,i,n]of t)this.spawnBoar(e,i,n)}spawnBoar(t,e,i=!1,n=!1){let r=new $t,a=i?.56:1.08,o=new ht({color:i?8411706:3877666,roughness:.9}),l=new D(new J(.76,.62,1.36),o);l.position.y=.54,l.castShadow=!0;let c=new D(new J(.24,.16,1),new ht({color:2497044}));c.position.set(0,.88,.1);let h=new D(new J(.42,.36,.48),new ht({color:5059624,roughness:.85}));h.position.set(0,.5,.82);let d=new D(new J(.28,.2,.1),new ht({color:11566187}));d.position.set(0,.48,1.08),r.add(l,c,h,d);for(let m of[-1,1]){let x=new D(new J(.14,.18,.12),o);x.position.set(m*.28,.88,.54),r.add(x)}if(!i){let m=new ht({color:16183522});for(let x of[-1,1]){let g=new D(new Ce(.05,.26,5),m);g.position.set(x*.18,.46,.99),g.rotation.x=.65,r.add(g)}}let u=[];for(let m of[-.24,.24])for(let x of[-.42,.42]){let g=new $t;g.position.set(m,.36,x);let p=new D(new J(.14,.36,.14),o);p.position.y=-.18,g.add(p),r.add(g),u.push(g)}r.scale.setScalar(a),r.position.set(t,Math.max(0,fe(t,e)),e),this.scene.add(r);let f={id:`boar_${Math.random().toString(36).slice(2,7)}`,group:r,legs:u,isPiglet:i,aggressive:n,hp:i?35:80,alive:!0,dir:Math.random()*Math.PI*2,timer:1+Math.random()*3,phase:Math.random()*Math.PI*2,attackCd:0,isMissionBoar:!1};return this.boars.push(f),f}addWanted(t,e=""){let i=this.wantedLevel;this.wantedLevel=Math.min(5,Math.max(this.wantedLevel,t)),this.wantedCooldown=20+this.wantedLevel*4,this.wantedLevel>i&&this.onWantedChanged&&this.onWantedChanged(this.wantedLevel,e)}clearWanted(){this.wantedLevel=0,this.wantedCooldown=0,this.arrestProgress=0;for(let t of this.policeCars)t.sirenOn=!1,t.isPoliceAI=!1,this.vehicleSystem.removeVehicle(t);this.policeCars=[]}scarePedestriansNear(t,e){for(let i of this.pedestrians)i.alive&&i.group.position.distanceTo(t)<e&&(i.panicTimer=8,i.dir=Math.atan2(i.group.position.x-t.x,i.group.position.z-t.z))}applyMeleeHit(t,e,i,n){let r=!1;for(let a of this.boars){if(!a.alive)continue;let o=a.group.position.clone().sub(t);o.length()<=i&&o.normalize().dot(e)>.35&&(this._damageBoar(a,n),r=!0)}return r}raycastShot(t,e,i,n){let r=this.world.raycastWorld(t,e,i),a=r.hit?r.t:i,o=null,l=null;for(let c of this.boars){if(!c.alive)continue;let h=c.group.position.clone().add(new C(0,.55,0)),d=this._raySphere(t,e,h,1.15);d!==null&&d<a&&(a=d,o=c,l="boar")}for(let c of this.pedestrians){if(!c.alive)continue;let h=c.group.position.clone().add(new C(0,1,0)),d=this._raySphere(t,e,h,.72);d!==null&&d<a&&(a=d,o=c,l="ped")}for(let c of this.vehicleSystem.vehicles){if(c.driver==="player")continue;let h=c.root.position.clone().add(new C(0,1,0)),d=this._raySphere(t,e,h,2.2);d!==null&&d<a&&(a=d,o=c,l="vehicle")}if(o){let c=t.clone().addScaledVector(e,a),h=!1;if(l==="boar")h=this._damageBoar(o,n);else if(l==="ped")o.hp-=n,o.panicTimer=10,this.particles.emitSparks(c,6,16729943),o.hp<=0&&(o.alive=!1,o.respawnTimer=18,o.group.visible=!1,this.addWanted(Math.max(1,this.wantedLevel),"Incident v ulic\xEDch!"),h=!0);else if(l==="vehicle"&&(o.hp-=n*.65,o.spec.police&&this.addWanted(Math.max(2,this.wantedLevel+1),"\xDAtok na Policii \u010CR!"),o.hp<=0)){if(this.particles.emitExplosion(o.root.position),this.audio.playCrash(1),o.isPoliceAI){let d=this.policeCars.indexOf(o);d>=0&&this.policeCars.splice(d,1)}this.vehicleSystem.removeVehicle(o),h=!0}return{hit:!0,hitEntity:!0,killed:h,hitPoint:c}}if(r.hit)return{hit:!0,hitEntity:!1,killed:!1,hitPoint:r.point};if(e.y<-.02){let c=-t.y/e.y;if(c>0&&c<i)return{hit:!0,hitEntity:!1,killed:!1,hitPoint:t.clone().addScaledVector(e,c)}}return{hit:!1,hitEntity:!1,killed:!1,hitPoint:null}}_damageBoar(t,e){return t.hp-=e,t.aggressive=!0,this.particles.emitSparks(t.group.position.clone().add(new C(0,.5,0)),8,16731501),t.hp<=0?(t.alive=!1,this.scene.remove(t.group),this.onBoarKilled&&this.onBoarKilled(t),!0):!1}_raySphere(t,e,i,n){let r=t.clone().sub(i),a=r.dot(e),o=r.dot(r)-n*n,l=a*a-o;if(l<0)return null;let c=-a-Math.sqrt(l);return c>0?c:null}update(t,e){this._elapsed+=t;let i=e.position;for(let n of this.trafficCars){if(n.driver!=="traffic")continue;let r=$i[n.trafficIdx],a=r.x-n.root.position.x,o=r.z-n.root.position.z;Math.hypot(a,o)<10&&(n.trafficIdx=(n.trafficIdx+1)%$i.length);let h=n.root.position.distanceTo(i)<13?0:15;n.speed+=(h-n.speed)*Math.min(1,t*4);let u=Math.atan2(a,o)-n.root.rotation.y;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;n.root.rotation.y+=u*Math.min(1,t*4.5),n.root.position.x+=Math.sin(n.root.rotation.y)*n.speed*t,n.root.position.z+=Math.cos(n.root.rotation.y)*n.speed*t,this.world.resolveCircleCollision(n.root.position,1.3),n.root.position.y=Math.max(0,fe(n.root.position.x,n.root.position.z));for(let f of n.wheels)f.mesh.rotation.x+=n.speed/.38*t}for(let n of this.pedestrians){if(!n.alive){n.respawnTimer-=t,n.respawnTimer<=0&&(n.alive=!0,n.hp=40,n.group.position.set(n.homeX,Math.max(0,fe(n.homeX,n.homeZ)),n.homeZ),n.group.visible=!0);continue}if(n.changeTimer-=t,n.panicTimer>0&&(n.panicTimer-=t),n.changeTimer<=0&&n.panicTimer<=0){n.changeTimer=2.5+Math.random()*4;let c=n.homeX-n.group.position.x,h=n.homeZ-n.group.position.z;Math.hypot(c,h)>28?n.dir=Math.atan2(c,h):n.dir+=(Math.random()-.5)*1.8}let r=n.panicTimer>0?7.4:1.95,a=n.group.position.x+Math.sin(n.dir)*r*t,o=n.group.position.z+Math.cos(n.dir)*r*t;Ne(a,o)?n.dir+=Math.PI:(n.group.position.x=a,n.group.position.z=o,this.world.resolveCircleCollision(n.group.position,.5),n.group.position.y=Math.max(0,fe(n.group.position.x,n.group.position.z))),n.group.rotation.y=n.dir,n.phase+=t*(n.panicTimer>0?12:5.2);let l=n.panicTimer>0?.72:.36;n.leftLeg.rotation.x=Math.sin(n.phase)*l,n.rightLeg.rotation.x=-Math.sin(n.phase)*l,n.leftArm.rotation.x=-Math.sin(n.phase)*l,n.rightArm.rotation.x=n.panicTimer>0?-2.2:Math.sin(n.phase)*l}for(let n of this.boars){if(!n.alive)continue;n.attackCd=Math.max(0,n.attackCd-t);let r=n.group.position.distanceTo(i),a=!1;if(!n.isPiglet&&(n.aggressive||!e.vehicle&&r<11)){a=!0;let o=i.x-n.group.position.x,l=i.z-n.group.position.z;n.dir=Math.atan2(o,l);let c=8.6,h=n.group.position.x+Math.sin(n.dir)*c*t,d=n.group.position.z+Math.cos(n.dir)*c*t;Ne(h,d)||(n.group.position.x=h,n.group.position.z=d,this.world.resolveCircleCollision(n.group.position,.7),n.group.position.y=Math.max(0,fe(n.group.position.x,n.group.position.z))),!e.vehicle&&r<1.9&&n.attackCd<=0&&(e.damage(14),n.attackCd=1.25),e.vehicle&&!e.vehicle.spec.isBoat&&e.vehicle.speed>11&&r<2.6&&this._damageBoar(n,100)}else{n.timer-=t,n.timer<=0&&(n.timer=2+Math.random()*3.5,n.dir+=(Math.random()-.5)*2.2);let o=n.group.position.x+Math.sin(n.dir)*2.2*t,l=n.group.position.z+Math.cos(n.dir)*2.2*t;Ne(o,l)?n.dir+=Math.PI:(n.group.position.x=o,n.group.position.z=l,this.world.resolveCircleCollision(n.group.position,.65),n.group.position.y=Math.max(0,fe(n.group.position.x,n.group.position.z)))}n.group.rotation.y=n.dir,n.phase+=t*(a?15:5),n.legs.forEach((o,l)=>{o.rotation.x=Math.sin(n.phase+(l%2===0?0:Math.PI))*(a?.6:.25)})}this._updatePolice(t,e)}_updatePolice(t,e){let i=e.position,n=999;if(this.wantedLevel>0&&!e.dead&&!e.busted){let r=Math.min(4,this.wantedLevel);this._policeSpawnTimer-=t,this.policeCars.length<r&&this._policeSpawnTimer<=0&&(this._spawnPoliceInterceptorNear(i),this._policeSpawnTimer=5.5);let a=!1;for(let l of this.policeCars){if(l.driver==="player")continue;l.sirenOn=!0;let c=i.x-l.root.position.x,h=i.z-l.root.position.z,d=Math.hypot(c,h);d<n&&(n=d),d<76&&(a=!0);let u=Math.atan2(c,h),f=8.5,m=l.root.position.x+Math.sin(l.root.rotation.y)*f,x=l.root.position.z+Math.cos(l.root.rotation.y)*f;if(this.world.isBlocked(m,x,2.2)||Ne(m,x)){let I=l.root.rotation.y+.85,T=l.root.rotation.y-.85,b=l.root.position.x+Math.sin(I)*f,A=l.root.position.z+Math.cos(I)*f,_=l.root.position.x+Math.sin(T)*f,v=l.root.position.z+Math.cos(T)*f,P=!this.world.isBlocked(b,A,2)&&!Ne(b,A),z=!this.world.isBlocked(_,v,2)&&!Ne(_,v);u=P?I:z?T:l.root.rotation.y+1.8}let g=u-l.root.rotation.y;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;l.root.rotation.y+=g*Math.min(1,t*4.8);let p=24+this.wantedLevel*4.8,E=d<7.5?6:p;l.speed+=(E-l.speed)*Math.min(1,t*3.5);let M=l.root.position.x+Math.sin(l.root.rotation.y)*l.speed*t,y=l.root.position.z+Math.cos(l.root.rotation.y)*l.speed*t;Ne(M,y)?l.root.rotation.y+=1.5*t:(l.root.position.x=M,l.root.position.z=y,this.world.resolveCircleCollision(l.root.position,1.45),l.root.position.y=Math.max(0,fe(l.root.position.x,l.root.position.z)));for(let I of l.wheels)I.mesh.rotation.x+=l.speed/.38*t}a?this.wantedCooldown=Math.max(this.wantedCooldown,14):(this.wantedCooldown-=t,this.wantedCooldown<=0&&(this.clearWanted(),this.onWantedEvaded&&this.onWantedEvaded()));let o=e.vehicle?e.vehicle.speed:0;n<9.5&&o<4.5&&!e.vehicle?.spec.isBoat?(this.arrestProgress=Math.min(100,this.arrestProgress+t*36),this.arrestProgress>=100&&(e.busted=!0,this.arrestProgress=0,this.onBusted&&this.onBusted())):this.arrestProgress=Math.max(0,this.arrestProgress-t*28)}else this.arrestProgress=0;this.policeProximity01=this.wantedLevel>0&&n<98?Math.max(0,1-n/98):0}_spawnPoliceInterceptorNear(t){for(let e=0;e<14;e++){let i=Math.random()*Math.PI*2,n=60+Math.random()*32,r=Me.clamp(t.x+Math.cos(i)*n,-310,310),a=Me.clamp(t.z+Math.sin(i)*n,-310,310);if(!Ne(r,a)&&!this.world.isBlocked(r,a,2.5)){let o=Math.atan2(t.x-r,t.z-a),l=this.vehicleSystem.spawnVehicle("policie",r,a,o,{sirenOn:!0,isPoliceAI:!0});l.driver="police",this.policeCars.push(l);return}}}};var ls=[{id:"zasilka",title:"Z\xE1silka pro Rendu",giver:"Renda (Marina Soutok)",reward:5e3,icon:"\u{1F4E6}",desc:"Vyzvedni zakopan\xFD bal\xEDk ve Star\xE9m lomu v Klapic\xEDch, set\u0159es Policii \u010CR a doru\u010D ho Rendovi do Mariny."},{id:"race",title:"Soutok Midnight Run",giver:"Radot\xEDn Street Club",reward:4500,icon:"\u{1F3C1}",desc:"No\u010Dn\xED street z\xE1vod na 8 neonov\xFDch bran p\u0159es Lahovick\xFD a Zbraslavsk\xFD most pod 95 sekund!"},{id:"boat_run",title:"Vltavsk\xE1 pa\u0161era\u010Dka",giver:"P\u0159\xEDstavn\xED dispe\u010Dink",reward:5500,icon:"\u{1F6A4}",desc:"Nasedni do rychl\xE9ho \u010Dlunu Vltava Arrow u Mariny a prolet\xED 6 vodn\xEDch b\xF3j\xED po Vltav\u011B a Berounce!"},{id:"taxi",title:"No\u010Dn\xED tax\xEDk Radot\xEDn",giver:"Dispe\u010Dink Praha 16",reward:3200,icon:"\u{1F695}",desc:"Odvez 3 z\xE1kazn\xEDky nap\u0159\xED\u010D Radot\xEDnem, Biotopem a Zbraslav\xED ne\u017E vypr\u0161\xED \u010Das."},{id:"boars",title:"Divo\u010D\xE1ci u Biotopu",giver:"Spr\xE1va Biotopu",reward:3600,icon:"\u{1F417}",desc:"Zne\u0161kodni 4 agresivn\xED divok\xE1 prasata, kter\xE1 vtrhla k Biotopu Radot\xEDn!"},{id:"escape",title:"\xDAnik ze Zbraslavi",giver:"Nezn\xE1m\xFD kontakt",reward:6500,icon:"\u{1F6A8}",desc:"M\xE1\u0161 3 hv\u011Bzdy Policie \u010CR v z\xE1dech! Proklouzni z n\xE1dvo\u0159\xED Z\xE1mku Zbraslav a\u017E do Lakovny v Radot\xEDn\u011B."}],_n=[{x:-120,z:-80},{x:20,z:-80},{x:175,z:-80},{x:175,z:60},{x:175,z:195},{x:25,z:195},{x:-120,z:195},{x:-120,z:-135}],vn=[{x:96,z:10},{x:96,z:-60},{x:96,z:-165},{x:96,z:-20},{x:92,z:95},{x:-15,z:95}],Xs=[{name:"N\xE1m\u011Bst\xED Osvoboditel\u016F",x:-55,z:-60},{name:"Marina Soutok",x:158,z:60},{name:"Biotop Radot\xEDn",x:-55,z:185},{name:"Z\xE1mek Zbraslav",x:210,z:185},{name:"N\xE1dra\u017E\xED Praha-Radot\xEDn",x:-135,z:-135},{name:"S\xEDdli\u0161t\u011B Radot\xEDn",x:-240,z:-135}],Ta=class{constructor(t,e,i,n,r,a,o){this.scene=t,this.player=e,this.vehicleSystem=i,this.weaponSystem=n,this.aiSystem=r,this.audio=a,this.cb=o||{},this.activeMission=null,this.completedIds=new Set,this.foundPackages=new Set,this.customWaypoint=null,this.stuntCount=0,this._lakovnaCooldown=0,this._shopCooldown=0,this._createTargetBeacon(),this._createGPSArrow(),this._createHiddenPackages(),this.aiSystem.onBoarKilled=l=>{this.activeMission&&this.activeMission.id==="boars"&&l.isMissionBoar?(this.activeMission.killed++,this.activeMission.killed>=this.activeMission.total?this._completeMission():(this.activeMission.objectiveText=`Zne\u0161kodni divo\u010D\xE1ky u Biotopu (${this.activeMission.killed}/${this.activeMission.total})`,this.cb.toast?.(`\u{1F417} Divo\u010D\xE1k zne\u0161kodn\u011Bn! (${this.activeMission.killed}/${this.activeMission.total})`))):(this.player.cash+=250,this.audio.playCashChime(),this.cb.toast?.("\u{1F417} Lov divo\u010D\xE1ka: +250 K\u010D"))}}_createTargetBeacon(){this.beacon=new $t;let t=new D(new pn(2.8,4,36),new Nt({color:16765286,side:ye,transparent:!0,opacity:.92}));t.rotation.x=-Math.PI/2,t.position.y=.28;let e=new D(new jn(4.2,.24,8,36),new Nt({color:16765286,transparent:!0,opacity:.85}));e.position.y=3.8;let i=new D(new _e(1.4,3,74,20,1,!0),new Nt({color:16765286,transparent:!0,opacity:.18,side:ye,depthWrite:!1}));i.position.y=37,this.beaconRing=t,this.beaconTorus=e,this.beaconPillar=i,this.beacon.add(t,e,i),this.beacon.visible=!1,this.scene.add(this.beacon)}_createGPSArrow(){this.gpsArrow=new $t;let t=new D(new Ce(.42,1.15,6),new Nt({color:16765286,transparent:!0,opacity:.92}));t.rotation.x=Math.PI/2,this.gpsArrow.add(t),this.gpsArrow.visible=!1,this.scene.add(this.gpsArrow)}_createHiddenPackages(){this.packageMeshes=[];let t=new Qr(.75,0),e=new ht({color:3073750,emissive:3073750,emissiveIntensity:2,metalness:.5,roughness:.18});for(let i of sc){let n=new D(t,e);n.position.set(i.x,Math.max(0,fe(i.x,i.z))+1.15,i.z),this.scene.add(n),this.packageMeshes.push({pkg:i,mesh:n})}}setWaypoint(t,e,i="GPS C\xEDl"){this.customWaypoint={x:t,z:e,label:i},this.activeMission||this._showBeacon(t,e,3073750,!1),this.cb.toast?.(`\u{1F4CD} GPS nastaveno: ${i}`)}getActiveGPS(){return this.activeMission&&this.activeMission.targetPos?{...this.activeMission.targetPos,color:this.activeMission.color||"#ffd166"}:this.customWaypoint?{x:this.customWaypoint.x,z:this.customWaypoint.z,color:"#2ee6d6"}:null}startMission(t){let e=ls.find(i=>i.id===t);if(e){if(this.audio.playUIClick(),t==="zasilka"){let i={x:-245,z:268};this.activeMission={id:t,def:e,stage:0,timer:145,targetPos:i,color:"#ff9e44",objectiveText:"Vyzvedni z\xE1silku ve Star\xE9m lomu (Les Klapice)"},this._showBeacon(i.x,i.z,16752196,!1),this.cb.toast?.("\u{1F4E6} Renda: \u201EBal\xEDk je ve Star\xE9m lomu. Bacha na poldy!\u201C")}else if(t==="race"){if(!this.player.vehicle||this.player.vehicle.spec.isBoat){let i=this.player.position;this.player.vehicle&&this.player.exitVehicle();let n=this.vehicleSystem.spawnVehicle("vltava_gt",i.x+3.5,i.z,0,{color:16723578});this.player.enterVehicle(n)}this.activeMission={id:t,def:e,stage:0,timer:95,targetPos:_n[0],color:"#ff4b8b",objectiveText:`Br\xE1na 1 / ${_n.length} \u2022 Soutok Midnight Run`},this._showBeacon(_n[0].x,_n[0].z,16731019,!0),this.cb.toast?.("\u{1F3C1} SOUTOK MIDNIGHT RUN START!")}else if(t==="boat_run"){let i=this.vehicleSystem.vehicles.find(n=>n.spec.isBoat);i?(i.root.position.set(104,Tt.waterY+.25,60),i.root.rotation.y=Math.PI,i.vel.set(0,0,0)):i=this.vehicleSystem.spawnVehicle("vltava_arrow",104,60,Math.PI),this.player.vehicle&&this.player.exitVehicle(),this.player.enterVehicle(i),this.activeMission={id:t,def:e,stage:0,timer:85,targetPos:vn[0],color:"#2ee6d6",isWaterMission:!0,objectiveText:`B\xF3je 1 / ${vn.length} \u2022 Vltavsk\xE1 pa\u0161era\u010Dka`},this._showBeacon(vn[0].x,vn[0].z,3073750,!0,!0),this.cb.toast?.("\u{1F6A4} Pln\xFD plyn po Vltav\u011B! Prole\u0165 v\u0161emi b\xF3jemi!")}else if(t==="taxi"){let i=Xs[0];this.activeMission={id:t,def:e,stage:0,hasPassenger:!1,timer:55,targetPos:i,color:"#f4c430",objectiveText:`Vyzvedni z\xE1kazn\xEDka: ${i.name} (1/3)`},this._showBeacon(i.x,i.z,16041008,!1),this.cb.toast?.("\u{1F695} Taxi sm\u011Bna zah\xE1jena! Doje\u010F pro z\xE1kazn\xEDka.")}else if(t==="boars"){let i=[[-75,192],[-35,190],[-62,232],[-38,226]];for(let[n,r]of i){let a=this.aiSystem.spawnBoar(n,r,!1,!0);a.isMissionBoar=!0}this.activeMission={id:t,def:e,killed:0,total:i.length,timer:120,targetPos:{x:-55,z:205},color:"#7bed9f",objectiveText:`Zne\u0161kodni divo\u010D\xE1ky u Biotopu (0/${i.length})`},this._showBeacon(-55,205,8121759,!1),this.cb.toast?.("\u{1F417} POPLACH: Divo\u010D\xE1ci u Biotopu Radot\xEDn!")}else if(t==="escape"){this.player.vehicle&&this.player.exitVehicle();let i=this.vehicleSystem.spawnVehicle("zbraslav_v8",218,174,-Math.PI*.5,{color:16747563});this.player.enterVehicle(i),this.aiSystem.addWanted(3,"Z\xE1tah u Z\xE1mku Zbraslav!");let n={x:-182,z:-35};this.activeMission={id:t,def:e,timer:110,targetPos:n,color:"#ff4757",objectiveText:"Prolom z\xE1tah & doje\u010F do Lakovny v Radot\xEDn\u011B!"},this._showBeacon(n.x,n.z,16729943,!1),this.cb.toast?.("\u{1F6A8} 3\u2605 Policie \u010CR! Val do Lakovny v Radot\xEDn\u011B!")}}}cancelMission(t="Mise zru\u0161ena"){this.activeMission&&(this.activeMission=null,this.beacon.visible=!1,this.gpsArrow.visible=!1,this.cb.toast?.(`\u2716 ${t}`))}_showBeacon(t,e,i,n=!1,r=!1){let a=r?Tt.waterY+.15:Math.max(0,fe(t,e));this.beacon.position.set(t,a,e),this.beaconRing.material.color.setHex(i),this.beaconTorus.material.color.setHex(i),this.beaconTorus.visible=n,this.beaconPillar.material.color.setHex(i),this.beacon.visible=!0}_completeMission(){let t=this.activeMission;t&&(this.player.cash+=t.def.reward,this.completedIds.add(t.id),this.activeMission=null,this.beacon.visible=!1,this.gpsArrow.visible=!1,this.audio.playMissionPassed(),this.cb.onMissionPassed?.(t.def.title,t.def.reward))}handleStuntJump(t,e){this.stuntCount++;let i=Math.min(2500,Math.round(t*38));this.player.cash+=i,this.audio.playCashChime(),this.cb.toast?.(`\u{1F680} STUNT SKOK! ${t} m (${e.toFixed(1)}s) \u2022 +${i.toLocaleString("cs-CZ")} K\u010D`)}buyWeaponShopItem(t){if(t==="armor"){if(this.player.cash<800)return this.cb.toast?.("Nedostatek pen\u011Bz (800 K\u010D)");this.player.cash-=800,this.player.armor=100,this.player.hp=100,this.audio.playCashChime(),this.cb.toast?.("\u{1F6E1} Vesta + HP dopln\u011Bny na 100%!");return}if(t==="ammo"){if(this.player.cash<500)return this.cb.toast?.("Nedostatek pen\u011Bz (500 K\u010D)");this.player.cash-=500,this.weaponSystem.refillAllAmmo(),this.audio.playCashChime(),this.cb.toast?.("\u{1F52B} Ve\u0161ker\xE1 munice dopln\u011Bna!");return}let e=this.weaponSystem.arsenal.find(i=>i.id===t);if(e){if(e.unlocked){this.weaponSystem.refillAllAmmo(),this.audio.playCashChime(),this.cb.toast?.(`\u{1F52B} ${e.name}: munice dopln\u011Bna.`);return}if(this.player.cash<e.price)return this.cb.toast?.(`Nedostatek pen\u011Bz (${e.price} K\u010D)`);this.player.cash-=e.price,this.weaponSystem.unlockAndRefill(t),this.weaponSystem.select(this.weaponSystem.arsenal.indexOf(e)),this.audio.playCashChime(),this.cb.toast?.(`\u{1F525} Zakoupeno: ${e.name}!`)}}update(t,e){let i=this.player.position;this._lakovnaCooldown=Math.max(0,this._lakovnaCooldown-t),this._shopCooldown=Math.max(0,this._shopCooldown-t),this.beacon.visible&&(this.beaconRing.scale.setScalar(.92+Math.sin(e*4.5)*.1),this.beaconTorus.visible&&(this.beaconTorus.rotation.y=e*1.4,this.beaconTorus.position.y=3.8+Math.sin(e*2.8)*.35));let n=this.getActiveGPS();if(n&&!this.player.dead&&!this.player.busted){this.gpsArrow.visible=!0,this.gpsArrow.position.set(i.x,i.y+(this.player.vehicle?3.25:2.95)+Math.sin(e*4)*.12,i.z);let c=Math.atan2(n.x-i.x,n.z-i.z);this.gpsArrow.rotation.y=c,this.gpsArrow.children[0].material.color.set(n.color||"#ffd166")}else this.gpsArrow.visible=!1;for(let c of this.packageMeshes){if(this.foundPackages.has(c.pkg.id)){c.mesh.visible=!1;continue}c.mesh.rotation.y=e*2.2,c.mesh.position.y=Math.max(0,fe(c.pkg.x,c.pkg.z))+1.15+Math.sin(e*3)*.25,i.distanceTo(c.mesh.position)<3.4&&(this.foundPackages.add(c.pkg.id),c.mesh.visible=!1,this.player.cash+=1e3,this.audio.playCashChime(),this.cb.toast?.(`\u{1F48E} Bal\xED\u010Dek ${this.foundPackages.size}/${sc.length}! (${c.pkg.hint}) +1 000 K\u010D`))}let r=xi.find(c=>c.isPayNSpray);if(r&&this.player.vehicle&&!this.player.vehicle.spec.isBoat&&this._lakovnaCooldown<=0&&Math.hypot(i.x-r.x,i.z-r.z)<7.2){this._lakovnaCooldown=5.5;let h=400;if((this.player.cash>=h||this.aiSystem.wantedLevel>0||this.activeMission?.id==="escape")&&(this.player.cash=Math.max(0,this.player.cash-h),this.vehicleSystem.resprayVehicle(this.player.vehicle),this.aiSystem.clearWanted(),this.audio.playCashChime(),this.cb.toast?.("\u{1F3A8} LAKOVNA: Nov\xFD lak, oprava & hledanost \u2605 smaz\xE1na!"),this.activeMission?.id==="escape")){this._completeMission();return}}let a=xi.find(c=>c.isWeaponShop);a&&!this.player.vehicle&&this._shopCooldown<=0&&Math.hypot(i.x-a.x,i.z-a.z)<4.5&&(this._shopCooldown=8,this.cb.onOpenWeaponShop?.()),this.customWaypoint&&!this.activeMission&&Math.hypot(i.x-this.customWaypoint.x,i.z-this.customWaypoint.z)<8&&(this.cb.toast?.(`\u{1F4CD} Dosa\u017Een c\xEDl: ${this.customWaypoint.label}`),this.customWaypoint=null,this.beacon.visible=!1);let o=this.activeMission;if(!o)return;if(o.timer!==void 0&&(o.timer-=t,o.timer<=0)){this.cancelMission("\u010Cas vypr\u0161el! Mise nespln\u011Bna.");return}let l=Math.hypot(i.x-o.targetPos.x,i.z-o.targetPos.z);if(o.id==="zasilka")if(o.stage===0&&l<7.8){o.stage=1;let c={x:150,z:60};o.targetPos=c,o.objectiveText="Doru\u010D z\xE1silku Rendovi do Mariny Soutok!",this._showBeacon(c.x,c.z,16731019,!1),this.aiSystem.addWanted(2,"Policie zachytila sign\xE1l z\xE1silky!"),this.audio.playCashChime(),this.cb.toast?.("\u{1F6A8} Bal\xEDk nalo\u017Een! Val do Mariny Soutok!")}else o.stage===1&&l<9&&(this.aiSystem.clearWanted(),this._completeMission());else if(o.id==="race")l<11.5&&(this.audio.playCashChime(),o.stage++,o.stage>=_n.length?this._completeMission():(o.targetPos=_n[o.stage],o.objectiveText=`Br\xE1na ${o.stage+1} / ${_n.length} \u2022 Soutok Midnight Run`,this._showBeacon(o.targetPos.x,o.targetPos.z,16731019,!0)));else if(o.id==="boat_run")l<13.5&&(this.audio.playCashChime(),o.stage++,o.stage>=vn.length?this._completeMission():(o.targetPos=vn[o.stage],o.objectiveText=`B\xF3je ${o.stage+1} / ${vn.length} \u2022 Vltavsk\xE1 pa\u0161era\u010Dka`,this._showBeacon(o.targetPos.x,o.targetPos.z,3073750,!0,!0)));else if(o.id==="taxi"){if(l<9.5&&this.player.vehicle&&!this.player.vehicle.spec.isBoat)if(this.audio.playCashChime(),o.hasPassenger)if(o.hasPassenger=!1,o.stage++,this.player.cash+=750,o.stage>=3)this._completeMission();else{let c=Xs[o.stage*2%Xs.length];o.targetPos=c,o.timer=55,o.objectiveText=`Vyzvedni z\xE1kazn\xEDka: ${c.name} (${o.stage+1}/3)`,this._showBeacon(c.x,c.z,16041008,!1),this.cb.toast?.(`\u{1F4B5} J\xEDzdn\xE9 +750 K\u010D! Dal\u0161\xED: ${c.name}`)}else{o.hasPassenger=!0;let c=Xs[(o.stage*2+1)%Xs.length];o.targetPos=c,o.timer=55,o.objectiveText=`Odvez z\xE1kazn\xEDka: ${c.name} (${o.stage+1}/3)`,this._showBeacon(c.x,c.z,3073750,!1),this.cb.toast?.(`\u{1F695} C\xEDl: ${c.name}`)}}else o.id==="escape"&&l<8.5&&(this.aiSystem.clearWanted(),this._completeMission())}};var Aa=class{constructor(t,e={}){this.canvas=t,this.cb=e,this.keys=new Set,this.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,this.enabled=!1,this.uiBlocked=!1,this.state={forward:!1,backward:!1,left:!1,right:!1,sprint:!1,nitro:!1,jump:!1,handbrake:!1,aim:!1,fire:!1,fireJustPressed:!1,reloadJustPressed:!1,hornJustPressed:!1,wheelHeld:!1,lookDeltaX:0,lookDeltaY:0,mouseLooking:!1},this._touchStick={active:!1,id:null,startX:0,startY:0,dx:0,dy:0},this._touchLook={active:!1,id:null,lastX:0,lastY:0},this._touchBtns={fire:!1,aim:!1,jump:!1,sprint:!1,gas:!1,brake:!1,drift:!1,nitro:!1},this._bindKeyboard(),this._bindMouse(),this._bindTouch()}setEnabled(t){this.enabled=t,t||this.resetTransient()}setUIBlocked(t){this.uiBlocked=t,t&&document.pointerLockElement===this.canvas&&document.exitPointerLock?.()}resetTransient(){this.state.fireJustPressed=!1,this.state.reloadJustPressed=!1,this.state.hornJustPressed=!1}_bindKeyboard(){window.addEventListener("keydown",t=>{if(!this.enabled)return;let e=t.code;if(e==="KeyP"){t.preventDefault(),this.cb.onTogglePhone?.();return}if(e==="KeyM"){t.preventDefault(),this.cb.onToggleMap?.();return}if(e==="Escape"&&this.uiBlocked){this.cb.onCloseOverlays?.();return}this.uiBlocked||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e)&&t.preventDefault(),this.keys.has(e)||((e==="KeyF"||e==="KeyE")&&this.cb.onToggleVehicle?.(),e==="KeyR"&&(this.state.reloadJustPressed=!0),e==="KeyH"&&(this.state.hornJustPressed=!0),e==="KeyN"&&this.cb.onNextRadio?.(),e==="KeyT"&&this.cb.onCycleTime?.(),e==="KeyV"&&this.cb.onToggleWeather?.(),e==="Tab"&&this.cb.onSwitchChar?.(),e==="Digit1"&&this.cb.onSelectWeapon?.(0),e==="Digit2"&&this.cb.onSelectWeapon?.(1),e==="Digit3"&&this.cb.onSelectWeapon?.(2),e==="Digit4"&&this.cb.onSelectWeapon?.(3),e==="KeyQ"&&document.pointerLockElement===this.canvas&&document.exitPointerLock?.()),this.keys.add(e))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.state.fire=!1,this.state.aim=!1})}_bindMouse(){let t=!1,e=0,i=0;this.canvas.addEventListener("mousedown",n=>{if(!(!this.enabled||this.uiBlocked||this.keys.has("KeyQ")))if(this.cb.onUserInteract?.(),n.button===0){if(!this.isTouch&&document.pointerLockElement!==this.canvas)try{this.canvas.requestPointerLock?.()}catch{}this.state.fire=!0,this.state.fireJustPressed=!0,t=!0,e=n.clientX,i=n.clientY}else n.button===2&&(this.state.aim=!0)}),window.addEventListener("mouseup",n=>{n.button===0?(this.state.fire=!1,t=!1):n.button===2&&(this.state.aim=!1)}),this.canvas.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("mousemove",n=>{!this.enabled||this.uiBlocked||(document.pointerLockElement===this.canvas?(this.state.lookDeltaX+=n.movementX,this.state.lookDeltaY+=n.movementY,this.state.mouseLooking=!0):t?(this.state.lookDeltaX+=(n.clientX-e)*1.4,this.state.lookDeltaY+=(n.clientY-i)*1.4,e=n.clientX,i=n.clientY,this.state.mouseLooking=!0):this.state.mouseLooking=!1)})}_bindTouch(){this.canvas.addEventListener("touchstart",e=>{if(!(!this.enabled||this.uiBlocked)){this.cb.onUserInteract?.();for(let i of e.changedTouches)i.clientX>window.innerWidth*.35&&!this._touchLook.active&&(this._touchLook.active=!0,this._touchLook.id=i.identifier,this._touchLook.lastX=i.clientX,this._touchLook.lastY=i.clientY)}},{passive:!0}),this.canvas.addEventListener("touchmove",e=>{if(this._touchLook.active)for(let i of e.changedTouches)i.identifier===this._touchLook.id&&(this.state.lookDeltaX+=(i.clientX-this._touchLook.lastX)*1.9,this.state.lookDeltaY+=(i.clientY-this._touchLook.lastY)*1.6,this._touchLook.lastX=i.clientX,this._touchLook.lastY=i.clientY,this.state.mouseLooking=!0)},{passive:!0});let t=e=>{for(let i of e.changedTouches)i.identifier===this._touchLook.id&&(this._touchLook.active=!1,this.state.mouseLooking=!1)};this.canvas.addEventListener("touchend",t,{passive:!0}),this.canvas.addEventListener("touchcancel",t,{passive:!0})}bindTouchUI(t,e,i){if(t&&e){t.addEventListener("touchstart",a=>{a.preventDefault(),this.cb.onUserInteract?.();let o=a.changedTouches[0],l=t.getBoundingClientRect();this._touchStick.active=!0,this._touchStick.id=o.identifier,this._touchStick.startX=l.left+l.width*.5,this._touchStick.startY=l.top+l.height*.5,this._updateStick(o.clientX,o.clientY,e)},{passive:!1}),t.addEventListener("touchmove",a=>{a.preventDefault();for(let o of a.changedTouches)o.identifier===this._touchStick.id&&this._updateStick(o.clientX,o.clientY,e)},{passive:!1});let r=a=>{for(let o of a.changedTouches)o.identifier===this._touchStick.id&&(this._touchStick.active=!1,this._touchStick.dx=0,this._touchStick.dy=0,e.style.transform="translate(0px, 0px)")};t.addEventListener("touchend",r,{passive:!0}),t.addEventListener("touchcancel",r,{passive:!0})}let n=(r,a,o=null)=>{if(!r)return;r.addEventListener("touchstart",c=>{c.preventDefault(),this.cb.onUserInteract?.(),this._touchBtns[a]=!0,o&&o()},{passive:!1});let l=()=>{this._touchBtns[a]=!1};r.addEventListener("touchend",l,{passive:!0}),r.addEventListener("touchcancel",l,{passive:!0})};n(i.fire,"fire",()=>{this.state.fireJustPressed=!0}),n(i.aim,"aim"),n(i.jump,"jump"),n(i.sprint,"sprint"),n(i.gas,"gas"),n(i.brake,"brake"),n(i.drift,"drift"),n(i.nitro,"nitro")}_updateStick(t,e,i){let r=t-this._touchStick.startX,a=e-this._touchStick.startY,o=Math.hypot(r,a);o>40&&(r=r/o*40,a=a/o*40),this._touchStick.dx=r/40,this._touchStick.dy=a/40,i.style.transform=`translate(${r}px, ${a}px)`}sample(t){let e=this.keys,i=this.state,n=this._touchBtns,r=this._touchStick;return this.uiBlocked||!this.enabled?(i.forward=i.backward=i.left=i.right=i.sprint=i.nitro=i.jump=i.handbrake=i.fire=i.aim=i.wheelHeld=!1,i):(i.forward=e.has("KeyW")||e.has("ArrowUp")||r.dy<-.25||t&&n.gas,i.backward=e.has("KeyS")||e.has("ArrowDown")||r.dy>.25||t&&n.brake,i.left=e.has("KeyA")||e.has("ArrowLeft")||r.dx<-.25,i.right=e.has("KeyD")||e.has("ArrowRight")||r.dx>.25,i.sprint=e.has("ShiftLeft")||e.has("ShiftRight")||n.sprint,i.nitro=e.has("ShiftLeft")||e.has("ShiftRight")||n.nitro,i.jump=e.has("Space")||n.jump,i.handbrake=e.has("Space")||n.drift,i.wheelHeld=e.has("KeyQ"),this.isTouch&&(i.fire=n.fire,i.aim=n.aim),i)}};var Ra=class{constructor(){this.$=t=>document.getElementById(t),this.radarCanvas=this.$("radar-canvas"),this.radarCtx=this.radarCanvas?this.radarCanvas.getContext("2d"):null,this.fullMapCanvas=this.$("full-map-canvas"),this.fullMapCtx=this.fullMapCanvas?this.fullMapCanvas.getContext("2d"):null,this.mapOpen=!1,this._lastDistrict="",this._districtTimer=0,this._toastTimer=0,this._bannerTimer=0,this._radioTimer=0,this._wheelOpen=!1}toast(t,e=4.2){let i=this.$("hud-toast");i&&(i.textContent=t,i.classList.add("show"),this._toastTimer=e)}showRadioToast(t){let e=this.$("radio-toast");e&&(e.innerHTML=`<span class="rt-dot" style="background:${t.color}"></span><b>${t.name}</b> <span class="rt-sub">${t.freq} \u2022 ${t.genre}</span>`,e.classList.add("show"),this._radioTimer=3.2)}showMissionPassed(t,e){let i=this.$("cinematic-banner");i&&(i.className="cinematic-banner passed show",i.innerHTML=`<div class="cb-tag">MISE SPLN\u011ANA</div><div class="cb-title">${t}</div><div class="cb-sub">+ ${e.toLocaleString("cs-CZ")} K\u010D</div>`,this._bannerTimer=4.2)}showStatusScreen(t,e){let i=this.$("status-screen");if(!i)return;i.className=`status-screen show ${t}`,i.innerHTML=t==="wasted"?'<div class="ss-word">ZEM\u0158EL JSI</div><div class="ss-sub">Nemocnice Radot\xEDn \u2022 O\u0161et\u0159en\xED -500 K\u010D</div><button class="btn-primary" id="ss-respawn">POKRA\u010COVAT</button>':'<div class="ss-word">ZAT\u010CEN</div><div class="ss-sub">Policie \u010CR Praha-z\xE1pad \u2022 Kauce -600 K\u010D</div><button class="btn-primary" id="ss-respawn">PROPUSTIT NA KAUCI</button>';let n=document.getElementById("ss-respawn");n&&(n.onclick=()=>{i.classList.remove("show"),e?.()})}setMapOpen(t,e){this.mapOpen=t,this.$("map-overlay")?.classList.toggle("show",t),e?.setUIBlocked(t)}updateWeaponWheel(t,e){let i=this.$("weapon-wheel"),n=this.$("ww-ring"),r=this.$("ww-center");if(!(!i||!n||!r)&&t!==this._wheelOpen&&(this._wheelOpen=t,i.classList.toggle("show",t),t)){let a=[[170,26],[306,170],[170,314],[34,170]];n.innerHTML=e.arsenal.map((l,c)=>{let[h,d]=a[c];return`<button class="ww-slot ${c===e.currentIndex?"active":""} ${l.unlocked?"":"locked"}" style="left:${h}px;top:${d}px" data-idx="${c}">
              <span class="ww-ico">${l.icon}</span>
              <span class="ww-name">${l.name}</span>
              <span class="ww-ammo">${l.unlocked?l.magSize?`${l.mag}/${l.reserveAmmo}`:"\u221E":`${l.price} K\u010D`}</span>
            </button>`}).join("");let o=e.current;r.innerHTML=`
          <div class="ww-c-title">${o.name}</div>
          <div class="ww-stat">DMG <i><b style="width:${o.dmgStat}%"></b></i></div>
          <div class="ww-stat">ROF <i><b style="width:${o.rofStat}%"></b></i></div>
          <div class="ww-stat">DOS <i><b style="width:${o.rngStat}%"></b></i></div>
        `,n.querySelectorAll(".ww-slot").forEach(l=>{l.onclick=()=>{e.select(Number(l.dataset.idx)),this._wheelOpen=!1,this.updateWeaponWheel(!0,e)}})}}update(t,{player:e,vehicleSystem:i,weaponSystem:n,aiSystem:r,missionSystem:a,audio:o,engine:l,atmosphere:c,isTouch:h}){this._toastTimer>0&&(this._toastTimer-=t,this._toastTimer<=0&&this.$("hud-toast")?.classList.remove("show")),this._bannerTimer>0&&(this._bannerTimer-=t,this._bannerTimer<=0&&this.$("cinematic-banner")?.classList.remove("show")),this._radioTimer>0&&(this._radioTimer-=t,this._radioTimer<=0&&this.$("radio-toast")?.classList.remove("show"));let d=this.$("hud-cash");d&&(d.textContent=`${Math.floor(e.cash).toLocaleString("cs-CZ")} K\u010D`);let u=this.$("hud-char");u&&(u.textContent=e.activeChar.spec.name.toUpperCase());let f=this.$("hud-env");if(f){let _=gi[c.currentPresetId]?.clock||"19:42";f.textContent=`${_} \u2022 ${c.weather==="rain"?"D\xC9\u0160\u0164":"JASNO"}`}let m=this.$("hud-fps");m&&(m.textContent=`${l.fps} FPS`);let x=this.$("hud-stars");if(x){let _=r.wantedLevel;x.classList.toggle("chased",_>0),x.innerHTML=[1,2,3,4,5].map(v=>`<span class="star ${v<=_?"lit":""}">\u2605</span>`).join("")}let g=n.current,p=this.$("hud-weapon");p&&(p.innerHTML=`<span>${g.icon}</span><span>${g.name}</span><span class="w-ammo">${n.reloading>0?"P\u0158EB\xCDJ\xCDM...":g.magSize>0?`${g.mag}/${g.reserveAmmo}`:"MELEE"}</span>`);let E=this.$("hud-drift");if(E){let _=i.driftScore;E.classList.toggle("show",_>=80),_>=80&&(E.textContent=`DRIFT  +${_.toLocaleString("cs-CZ")}`)}this.$("bar-hp")&&(this.$("bar-hp").style.width=`${Math.max(0,Math.min(100,e.hp))}%`),this.$("bar-armor")&&(this.$("bar-armor").style.width=`${Math.max(0,Math.min(100,e.armor))}%`),this.$("bar-stamina")&&(this.$("bar-stamina").style.width=`${Math.max(0,Math.min(100,e.stamina))}%`);let M=this.$("arrest-warn");if(M){M.classList.toggle("show",r.arrestProgress>2);let _=this.$("arrest-fill");_&&(_.style.width=`${r.arrestProgress}%`)}let y=this.$("hud-mission");if(y){let _=a.activeMission;if(_){let v=Math.round(Math.hypot(e.position.x-_.targetPos.x,e.position.z-_.targetPos.z)),P=_.timer!==void 0?` \u2022 ${Math.ceil(_.timer)}s`:"";y.innerHTML=`<span class="m-dot" style="background:${_.color}"></span><span>${_.objectiveText}</span><span class="m-meta">${v} m${P}</span>`,y.classList.add("show")}else y.classList.remove("show")}let I=lu(e.position.x,e.position.z);if(I!==this._lastDistrict){this._lastDistrict=I;let _=this.$("district-banner");_&&(_.textContent=I,_.classList.add("show"),this._districtTimer=3)}this._districtTimer>0&&(this._districtTimer-=t,this._districtTimer<=0&&this.$("district-banner")?.classList.remove("show"));let T=this.$("crosshair");if(T){let _=!e.vehicle&&g.id!=="fists"&&!e.dead&&!e.busted;T.classList.toggle("show",_),T.classList.toggle("aim",e.aiming),T.classList.toggle("hit",n.hitmarkerTimer>0),T.classList.toggle("reloading",n.reloading>0);let v=this.$("ch-reload-arc");v&&n.reloading>0&&(v.style.strokeDashoffset=String(94.2*(1-n.reloadProgress)))}let b=this.$("hud-speedo");if(b){let _=e.vehicle;if(b.classList.toggle("show",!!_),_){let v=Math.round(_.speed*3.6),P=_.spec.isBoat?"W":v<28?1:v<62?2:v<105?3:v<148?4:_.speed>55?6:5;this.$("sp-kmh").textContent=String(v).padStart(3,"0"),this.$("sp-unit").textContent=_.spec.isBoat?"UZL\u016E / KM":"KM/H",this.$("sp-gear").textContent=_.spec.isBoat?"BOAT":`G${P}`,this.$("sp-name").textContent=_.spec.name,this.$("sp-nitro-fill").style.width=`${_.nitro}%`,this.$("sp-radio").textContent=`\u{1F4FB} ${o.getStation().name}`;let z=this.$("sp-arc-fill");if(z){let O=Math.min(1,v/(_.spec.maxSpeed*3.6*1.15));z.style.strokeDashoffset=String(151*(1-O)),z.style.stroke=_.usingNitro?"#2ee6d6":v>180?"#ff4b8b":"#ff9e44"}}}let A=this.$("interact-prompt");if(A)if(e.vehicle)A.classList.remove("show");else{let _=e.vehicleSystem.findNearestVehicle(e.position,6.2);_?(A.textContent=`[F] Nastoupit \u2014 ${_.spec.name}`,A.classList.add("show")):A.classList.remove("show")}h&&(this.$("touch-foot")?.classList.toggle("hidden",!!e.vehicle),this.$("touch-car")?.classList.toggle("hidden",!e.vehicle)),this._renderRadar(e,r,a),this.mapOpen&&this._renderFullMap(e,r,a)}_drawMapGeometry(t,e,i){t.fillStyle="#184b6e";let[n,r]=e(Tt.vltava.xMin,Tt.vltava.zMin);t.fillRect(n,r,(Tt.vltava.xMax-Tt.vltava.xMin)*i,(Tt.vltava.zMax-Tt.vltava.zMin)*i);let[a,o]=e(Tt.berounka.xMin,Tt.berounka.zMin);t.fillRect(a,o,(Tt.berounka.xMax-Tt.berounka.xMin)*i,(Tt.berounka.zMax-Tt.berounka.zMin)*i);let[l,c]=e(Tt.biotop.x,Tt.biotop.z);t.fillStyle="#20bfb0",t.beginPath(),t.ellipse(l,c,Tt.biotop.radiusX*i,Tt.biotop.radiusZ*i,0,0,Math.PI*2),t.fill(),t.strokeStyle="#3b4558",t.lineCap="round";for(let h of _a){let[d,u]=e(h.x1,h.z1),[f,m]=e(h.x2,h.z2);t.lineWidth=Math.max(3.5,h.width*i*.85),t.beginPath(),t.moveTo(d,u),t.lineTo(f,m),t.stroke()}t.strokeStyle="#a8b4c9";for(let h of os){if(t.lineWidth=Math.max(5,h.width*i*.9),t.beginPath(),h.axis==="x"){let[d,u]=e(h.xMin,h.zCenter),[f,m]=e(h.xMax,h.zCenter);t.moveTo(d,u),t.lineTo(f,m)}else{let[d,u]=e(h.xCenter,h.zMin),[f,m]=e(h.xCenter,h.zMax);t.moveTo(d,u),t.lineTo(f,m)}t.stroke()}}_renderRadar(t,e,i){let n=this.radarCtx;if(!n)return;let r=this.radarCanvas.width,a=this.radarCanvas.height,o=r*.5,l=a*.5,c=.45;n.clearRect(0,0,r,a),n.fillStyle="#121822",n.fillRect(0,0,r,a);let h=t.position.x,d=t.position.z,u=t.camYaw;n.save(),n.translate(o,l),n.rotate(u);let f=(g,p)=>[(g-h)*c,(p-d)*c];this._drawMapGeometry(n,f,c);let m=i.getActiveGPS();if(m){let[g,p]=f(m.x,m.z);n.strokeStyle=m.color||"#ffd166",n.lineWidth=2.5,n.setLineDash([5,4]),n.beginPath(),n.moveTo(0,0),n.lineTo(g,p),n.stroke(),n.setLineDash([]),n.fillStyle=m.color||"#ffd166",n.beginPath(),n.arc(g,p,5,0,Math.PI*2),n.fill()}for(let g of xi){let[p,E]=f(g.x,g.z);n.fillStyle=g.color,n.beginPath(),n.arc(p,E,g.isPayNSpray||g.isWeaponShop?4.2:2.8,0,Math.PI*2),n.fill()}n.fillStyle="#c88d55";for(let g of e.boars){if(!g.alive)continue;let[p,E]=f(g.group.position.x,g.group.position.z);n.beginPath(),n.arc(p,E,g.isMissionBoar?4:2.2,0,Math.PI*2),n.fill()}let x=Math.floor(performance.now()/160)%2===0;for(let g of e.policeCars){let[p,E]=f(g.root.position.x,g.root.position.z);n.fillStyle=x?"#ff2a55":"#2ea0ff",n.beginPath(),n.arc(p,E,5,0,Math.PI*2),n.fill()}n.restore(),n.fillStyle="#fff",n.strokeStyle="#070a10",n.lineWidth=1.6,n.beginPath(),n.moveTo(o,l-7),n.lineTo(o+5.5,l+5.5),n.lineTo(o,l+2.5),n.lineTo(o-5.5,l+5.5),n.closePath(),n.fill(),n.stroke(),this.$("radar-wrap")?.classList.toggle("wanted",e.wantedLevel>0)}_renderFullMap(t,e,i){let n=this.fullMapCtx,r=this.fullMapCanvas;if(!n||!r)return;let a=r.width,o=r.height,l=.92,c=(m,x)=>[a*.5+m*l,o*.5+x*l*.72];n.fillStyle="#0d131d",n.fillRect(0,0,a,o),this._drawMapGeometry(n,c,l*.85),n.font='700 11px "Space Grotesk", sans-serif';for(let m of xi){let[x,g]=c(m.x,m.z);n.fillStyle=m.color,n.beginPath(),n.arc(x,g,6,0,Math.PI*2),n.fill(),n.fillStyle="#eef2fa",n.fillText(m.name,x+9,g+4)}let h=i.getActiveGPS();if(h){let[m,x]=c(h.x,h.z);n.strokeStyle=h.color||"#ffd166",n.lineWidth=2.5,n.beginPath(),n.arc(m,x,10,0,Math.PI*2),n.stroke()}let[d,u]=c(t.position.x,t.position.z);n.fillStyle="#ffffff",n.strokeStyle="#ff4b8b",n.lineWidth=2.5,n.beginPath(),n.arc(d,u,7,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#c88d55";for(let m of e.boars){if(!m.alive)continue;let[x,g]=c(m.group.position.x,m.group.position.z);n.beginPath(),n.arc(x,g,3.2,0,Math.PI*2),n.fill()}let f=Math.floor(performance.now()/160)%2===0;for(let m of e.policeCars){let[x,g]=c(m.root.position.x,m.root.position.z);n.fillStyle=f?"#ff2a55":"#2ea0ff",n.beginPath(),n.arc(x,g,5.5,0,Math.PI*2),n.fill()}}mapClickToWorld(t,e){let i=this.fullMapCanvas;if(!i)return null;let n=i.getBoundingClientRect(),r=(t-n.left)/n.width*i.width,a=(e-n.top)/n.height*i.height,o=.92;return{x:(r-i.width*.5)/o,z:(a-i.height*.5)/(o*.72)}}};var Ca=class{constructor(t){this.deps=t,this.open=!1,this.activeTab="missions",this.el=document.getElementById("phone-os"),this.bodyEl=document.getElementById("phone-body"),this.tabsEl=document.getElementById("phone-tabs"),this._bindTabs()}_bindTabs(){if(!this.tabsEl)return;this.tabsEl.querySelectorAll("[data-tab]").forEach(e=>{e.onclick=()=>{this.activeTab=e.dataset.tab,this.deps.audio.playUIClick(),this.render()}});let t=document.getElementById("phone-close");t&&(t.onclick=()=>this.setOpen(!1))}toggle(t=null){t&&(this.activeTab=t),this.setOpen(!this.open)}openTab(t){this.activeTab=t,this.setOpen(!0)}setOpen(t){this.open=t,this.el?.classList.toggle("show",t),this.deps.input.setUIBlocked(t),t&&this.render()}render(){if(!this.bodyEl)return;let{player:t,missionSystem:e,weaponSystem:i,vehicleSystem:n,audio:r,atmosphere:a,engine:o,hud:l,onResetSave:c}=this.deps;this.tabsEl?.querySelectorAll("[data-tab]").forEach(d=>{d.classList.toggle("active",d.dataset.tab===this.activeTab)});let h=document.getElementById("phone-clock");if(h&&(h.textContent=`${gi[a.currentPresetId]?.clock||"19:42"} ${a.weather==="rain"?"\u{1F327}":"\u2600"}`),this.activeTab==="missions"){let d=e.activeMission;this.bodyEl.innerHTML=`
        <div class="ph-sec-title">ZAK\xC1ZKY (${e.completedIds.size}/${ls.length})</div>
        ${d?`<div class="ph-card active-mis">
                <div class="ph-c-top"><b>${d.def.icon} ${d.def.title}</b><span class="ph-badge">AKTIVN\xCD</span></div>
                <p>${d.objectiveText}</p>
                <button class="ph-btn danger" id="ph-cancel-mis">Zru\u0161it misi</button>
              </div>`:""}
        ${ls.map(u=>{let f=e.completedIds.has(u.id);return`<div class="ph-card">
            <div class="ph-c-top"><b>${u.icon} ${u.title}</b><span class="ph-money">${u.reward.toLocaleString("cs-CZ")} K\u010D</span></div>
            <div class="ph-sub">${u.giver}${f?" \u2022 \u2713 Spln\u011Bno":""}</div>
            <p>${u.desc}</p>
            <button class="ph-btn primary" data-start-mis="${u.id}">${f?"Hr\xE1t znovu":"P\u0159ijmout zak\xE1zku"}</button>
          </div>`}).join("")}
      `,document.getElementById("ph-cancel-mis")?.addEventListener("click",()=>{e.cancelMission(),this.render()}),this.bodyEl.querySelectorAll("[data-start-mis]").forEach(u=>{u.onclick=()=>{e.startMission(u.dataset.startMis),this.setOpen(!1)}})}else if(this.activeTab==="map")this.bodyEl.innerHTML=`
        <div class="ph-sec-title">SOUTOK GPS & FAST TRAVEL</div>
        <div class="ph-sub">Bal\xED\u010Dky: ${e.foundPackages.size}/10 \u2022 Stunt skoky: ${e.stuntCount}</div>
        ${xi.map(d=>`<div class="ph-row">
            <div><b>${d.icon} ${d.name}</b><div class="ph-sub">${d.district}</div></div>
            <div class="ph-row-acts">
              <button class="ph-btn mini" data-gps="${d.id}">GPS</button>
              <button class="ph-btn mini primary" data-tp="${d.id}">Jet</button>
            </div>
          </div>`).join("")}
      `,this.bodyEl.querySelectorAll("[data-gps]").forEach(d=>{d.onclick=()=>{let u=xi.find(f=>f.id===d.dataset.gps);u&&e.setWaypoint(u.x,u.z,u.name),this.setOpen(!1)}}),this.bodyEl.querySelectorAll("[data-tp]").forEach(d=>{d.onclick=()=>{let u=xi.find(f=>f.id===d.dataset.tp);u&&(t.teleportTo(u.x,u.z+6),l.toast(`Rychl\xFD p\u0159esun: ${u.name}`)),this.setOpen(!1)}});else if(this.activeTab==="garage"){let d=["vltava_gt","rado_rs","zbraslav_v8","radotin_110r","klapice_4x4","policie","vltava_arrow"];this.bodyEl.innerHTML=`
        <div class="ph-sec-title">GAR\xC1\u017D & P\u0158\xCDSTAV</div>
        <div class="ph-sub">P\u0159istaven\xED vozu (nebo \u010Dlunu p\u0159\xEDmo na Vltavu!)</div>
        ${d.map(u=>{let f=Ma[u];return`<div class="ph-row">
              <div><b>${f.isBoat?"\u{1F6A4}":"\u{1F697}"} ${f.name}</b><div class="ph-sub">${f.category} \u2022 ${Math.round(f.maxSpeed*3.6)} km/h</div></div>
              <button class="ph-btn mini primary" data-spawn-car="${u}">P\u0159ivolat</button>
            </div>`}).join("")}
      `,this.bodyEl.querySelectorAll("[data-spawn-car]").forEach(u=>{u.onclick=()=>{let f=u.dataset.spawnCar;t.vehicle&&t.exitVehicle();let m=f==="vltava_arrow"?n.spawnVehicle(f,108,60,Math.PI):n.spawnVehicle(f,t.position.x+4.5,t.position.z+2,t.activeChar.yaw);t.enterVehicle(m),l.toast(`P\u0159istaveno: ${m.spec.name}`),this.setOpen(!1)}})}else if(this.activeTab==="shop"){let d=i.arsenal.find(u=>u.id==="shotgun");this.bodyEl.innerHTML=`
        <div class="ph-sec-title">ZBRAN\u011A U ALBERTA</div>
        <div class="ph-sub">Z\u016Fstatek: ${Math.floor(t.cash).toLocaleString("cs-CZ")} K\u010D</div>
        <div class="ph-row">
          <div>
            <b>\u{1F525} Tactical 12G Brokovnice</b>
            <div class="ph-sub">${d?.unlocked?"\u2713 VLASTN\u011ANO \u2022 dopln\xED munici":"2 500 K\u010D"}</div>
          </div>
          <button class="ph-btn mini ${d?.unlocked?"":"primary"}" data-buy="shotgun">
            ${d?.unlocked?"Doplnit":"Koupit"}
          </button>
        </div>
        <div class="ph-row">
          <div><b>\u{1F6E1} Nepr\u016Fst\u0159eln\xE1 vesta + HP</b><div class="ph-sub">800 K\u010D \u2022 Pln\xE9 zdrav\xED i \u0161t\xEDt</div></div>
          <button class="ph-btn mini primary" data-buy="armor">Koupit</button>
        </div>
        <div class="ph-row">
          <div><b>\u{1F52B} Doplnit munici v\u0161ech zbran\xED</b><div class="ph-sub">500 K\u010D</div></div>
          <button class="ph-btn mini" data-buy="ammo">Koupit</button>
        </div>
      `,this.bodyEl.querySelectorAll("[data-buy]").forEach(u=>{u.onclick=()=>{e.buyWeaponShopItem(u.dataset.buy),this.render()}})}else if(this.activeTab==="settings"){let d=r.getStation().id;this.bodyEl.innerHTML=`
        <div class="ph-sec-title">DU\xC1LN\xCD PROTAGONIST\xC9</div>
        <div class="ph-card">
          <div class="ph-c-top"><b>${t.activeChar.spec.name}</b><span class="ph-sub">${t.activeChar.spec.role}</span></div>
          <button class="ph-btn primary" id="ph-switch-char">P\u0159epnout na ${t.activeId==="marek"?"Kl\xE1ru (Zbraslav)":"Marka (Radot\xEDn)"}</button>
        </div>

        <div class="ph-sec-title">DENN\xCD DOBA & PO\u010CAS\xCD</div>
        <div class="ph-grid">
          ${Object.values(gi).map(u=>`<button class="ph-btn ${a.currentPresetId===u.id?"primary":""}" data-time="${u.id}">${u.label}</button>`).join("")}
        </div>
        <div class="ph-grid">
          <button class="ph-btn ${a.weather==="clear"?"primary":""}" data-weather="clear">\u2600 Jasno</button>
          <button class="ph-btn ${a.weather==="rain"?"primary":""}" data-weather="rain">\u{1F327} Neon d\xE9\u0161\u0165</button>
        </div>

        <div class="ph-sec-title">AUTOR\xC1DIO LIVE</div>
        <div class="ph-grid">
          ${as.map(u=>`<button class="ph-btn ${d===u.id?"primary":""}" data-radio="${u.id}">${u.name}</button>`).join("")}
        </div>

        <div class="ph-sec-title">GRAFIKA & AUDIO</div>
        <div class="ph-grid">
          <button class="ph-btn ${o.quality==="ultra"?"primary":""}" data-q="ultra">ULTRA</button>
          <button class="ph-btn ${o.quality==="high"?"primary":""}" data-q="high">HIGH</button>
          <button class="ph-btn ${o.quality==="performance"?"primary":""}" data-q="performance">FAST</button>
          <button class="ph-btn" id="ph-mute">${r.muted?"\u{1F507} Zvuk VYP":"\u{1F50A} Zvuk ZAP"}</button>
        </div>

        <button class="ph-btn danger" id="ph-reset-save" style="margin-top:6px">Smazat ulo\u017Eenou hru</button>
      `,document.getElementById("ph-switch-char")?.addEventListener("click",()=>{this.setOpen(!1);let u=t.switchProtagonist();u&&l.toast(`P\u0159ep\xEDn\xE1m na: ${u.name}`)}),this.bodyEl.querySelectorAll("[data-time]").forEach(u=>{u.onclick=()=>{a.applyPreset(u.dataset.time),this.render()}}),this.bodyEl.querySelectorAll("[data-weather]").forEach(u=>{u.onclick=()=>{a.setWeather(u.dataset.weather),this.render()}}),this.bodyEl.querySelectorAll("[data-radio]").forEach(u=>{u.onclick=()=>{l.showRadioToast(r.setStationById(u.dataset.radio)),this.render()}}),this.bodyEl.querySelectorAll("[data-q]").forEach(u=>{u.onclick=()=>{o.applyQuality(u.dataset.q),this.render()}}),document.getElementById("ph-mute")?.addEventListener("click",()=>{r.setMuted(!r.muted),this.render()}),document.getElementById("ph-reset-save")?.addEventListener("click",()=>{c?.(),this.setOpen(!1)})}}};var ac="soutok_vi_save_v2",oc=class{constructor(){this.canvas=document.getElementById("game-canvas"),this.started=!1,this.elapsed=0,this._saveTimer=0,this.engine=new fa(this.canvas),this.textures=new pa,this.atmosphere=new ma(this.engine),this.particles=new ga(this.engine.scene),this.audio=new xa,this.world=new ya(this.engine.scene,this.textures,this.atmosphere),this.engine.refreshEnvironmentFromSky(this.atmosphere.sky),this.vehicleSystem=new Sa(this.engine.scene,this.world,this.particles,this.audio,this.textures),this.player=new Ea(this.engine.scene,this.engine.camera,this.world,this.vehicleSystem,this.engine,this.textures),this.weaponSystem=new ba(this.engine.scene,this.engine.camera,this.player,this.particles,this.audio,this.engine),this.aiSystem=new wa(this.engine.scene,this.world,this.vehicleSystem,this.particles,this.audio),this.hud=new Ra,this.vehicleSystem.onDriftBanked=(t,e)=>{this.player.cash+=e,this.audio.playCashChime(),this.hud.toast(`DRIFT ${t.toLocaleString("cs-CZ")} bod\u016F \u2022 +${e.toLocaleString("cs-CZ")} K\u010D`)},this.missionSystem=new Ta(this.engine.scene,this.player,this.vehicleSystem,this.weaponSystem,this.aiSystem,this.audio,{toast:t=>this.hud.toast(t),onMissionPassed:(t,e)=>{this.hud.showMissionPassed(t,e),this._saveProgress()},onOpenWeaponShop:()=>{this.phone.openTab("shop"),this.hud.toast("V\xEDtej v Zbran\u011B u Alberta!")}}),this.aiSystem.onWantedChanged=(t,e)=>{this.hud.toast(`POLICIE \u010CR (${"\u2605".repeat(t)})${e?" \u2014 "+e:""}`)},this.aiSystem.onWantedEvaded=()=>{this.hud.toast("Policie \u010CR t\u011B ztratila z dohledu!")},this.aiSystem.onBusted=()=>{this.engine.setDesaturate(.82),this.hud.showStatusScreen("busted",()=>{this.aiSystem.clearWanted(),this.player.respawn(600),this.missionSystem.cancelMission("Mise p\u0159eru\u0161ena zat\u010Den\xEDm.")})},this.input=new Aa(this.canvas,{onUserInteract:()=>this.audio.unlock(),onToggleVehicle:()=>{this.player.tryToggleVehicle()&&(this.audio.playUIClick(),this.player.vehicle&&(this.hud.showRadioToast(this.audio.getStation()),this.player.vehicle.spec.police&&this.aiSystem.addWanted(2,"Kr\xE1de\u017E vozu Policie \u010CR!"),this.player.vehicle.spec.isBoat&&this.hud.toast("Pluje\u0161 po Vltav\u011B! [F] pro v\xFDstup na b\u0159eh.")))},onTogglePhone:()=>{this.started&&(this.audio.unlock(),this.hud.mapOpen&&this.hud.setMapOpen(!1,this.input),this.phone.toggle())},onToggleMap:()=>{this.started&&(this.audio.unlock(),this.phone.open&&this.phone.setOpen(!1),this.hud.setMapOpen(!this.hud.mapOpen,this.input))},onCloseOverlays:()=>{this.phone.open&&this.phone.setOpen(!1),this.hud.mapOpen&&this.hud.setMapOpen(!1,this.input)},onNextRadio:()=>{this.player.vehicle&&this.hud.showRadioToast(this.audio.nextStation(1))},onCycleTime:()=>{let t=this.atmosphere.cyclePreset();this.hud.toast(`Atmosf\xE9ra: ${t.label} (${t.clock})`),this._saveProgress()},onToggleWeather:()=>{let t=this.atmosphere.toggleWeather();this.hud.toast(t==="rain"?"Neonov\xFD d\xE9\u0161\u0165 zapnut!":"Po\u010Das\xED: Jasno"),this._saveProgress()},onSwitchChar:()=>{let t=this.player.switchProtagonist();t&&(this.audio.playUIClick(),this.hud.toast(`P\u0159ep\xEDn\xE1m na: ${t.name} (${t.role})`))},onSelectWeapon:t=>this.weaponSystem.select(t)}),this.phone=new Ca({player:this.player,missionSystem:this.missionSystem,weaponSystem:this.weaponSystem,vehicleSystem:this.vehicleSystem,audio:this.audio,atmosphere:this.atmosphere,engine:this.engine,hud:this.hud,input:this.input,onResetSave:()=>{localStorage.removeItem(ac),localStorage.removeItem("soutok_vi_save_v1"),this.player.cash=2500,this.missionSystem.completedIds.clear(),this.missionSystem.foundPackages.clear(),this.missionSystem.stuntCount=0,this.hud.toast("Ulo\u017Een\xE1 hra byla resetov\xE1na.")}}),this._loadProgress(),this._bindDOM(),this._lastTime=performance.now(),requestAnimationFrame(t=>this._loop(t))}_loadProgress(){try{let t=localStorage.getItem(ac)||localStorage.getItem("soutok_vi_save_v1");if(!t)return;let e=JSON.parse(t);typeof e.cash=="number"&&(this.player.cash=e.cash),Array.isArray(e.completed)&&e.completed.forEach(n=>this.missionSystem.completedIds.add(n)),Array.isArray(e.packages)&&e.packages.forEach(n=>this.missionSystem.foundPackages.add(n)),typeof e.stunts=="number"&&(this.missionSystem.stuntCount=e.stunts),Array.isArray(e.weapons)&&e.weapons.forEach(n=>this.weaponSystem.unlockAndRefill(n)),e.timePreset&&this.atmosphere.applyPreset(e.timePreset),e.weather&&this.atmosphere.setWeather(e.weather),e.quality&&this.engine.applyQuality(e.quality),e.radioId&&this.audio.setStationById(e.radioId);let i=document.getElementById("title-save-badge");i&&(i.textContent=`${Math.floor(this.player.cash).toLocaleString("cs-CZ")} K\u010D \u2022 MISE ${this.missionSystem.completedIds.size}/${ls.length} \u2022 ${this.missionSystem.foundPackages.size}/10`)}catch{}}_saveProgress(){try{let t={cash:Math.floor(this.player.cash),completed:[...this.missionSystem.completedIds],packages:[...this.missionSystem.foundPackages],stunts:this.missionSystem.stuntCount,weapons:this.weaponSystem.arsenal.filter(e=>e.unlocked).map(e=>e.id),timePreset:this.atmosphere.currentPresetId,weather:this.atmosphere.weather,quality:this.engine.quality,radioId:this.audio.getStation().id};localStorage.setItem(ac,JSON.stringify(t))}catch{}}_bindDOM(){let t=document.getElementById("btn-play"),e=document.getElementById("title-screen"),i=document.getElementById("hud-root");document.querySelectorAll("[data-title-q]").forEach(r=>{r.classList.toggle("active",r.dataset.titleQ===this.engine.quality),r.onclick=()=>{this.engine.applyQuality(r.dataset.titleQ),document.querySelectorAll("[data-title-q]").forEach(a=>a.classList.toggle("active",a.dataset.titleQ===this.engine.quality))}}),document.querySelectorAll("[data-title-char]").forEach(r=>{r.onclick=()=>{this.player.activeId=r.dataset.titleChar,document.querySelectorAll("[data-title-char]").forEach(a=>a.classList.toggle("active",a.dataset.titleChar===this.player.activeId))}}),t?.addEventListener("click",()=>{this.audio.unlock(),this.audio.playMissionPassed(),this.started=!0,this.player.snapCameraToActive(),e?.classList.add("hidden"),i?.classList.add("active"),this.input.setEnabled(!0),this.hud.toast("V\xEDtej v SOUTOK VI! [F] Auto/\u010Clun \u2022 [M] Mapa \u2022 [P] iSoutok \u2022 [V] D\xE9\u0161\u0165",5.5)}),document.getElementById("hud-btn-phone")?.addEventListener("click",()=>{this.audio.unlock(),this.phone.toggle()}),document.getElementById("hud-btn-map")?.addEventListener("click",()=>{this.audio.unlock(),this.phone.open&&this.phone.setOpen(!1),this.hud.setMapOpen(!this.hud.mapOpen,this.input)}),document.getElementById("radar-wrap")?.addEventListener("click",()=>{this.started&&(this.audio.unlock(),this.phone.open&&this.phone.setOpen(!1),this.hud.setMapOpen(!0,this.input))}),document.getElementById("map-close")?.addEventListener("click",()=>this.hud.setMapOpen(!1,this.input)),document.getElementById("full-map-canvas")?.addEventListener("click",r=>{let a=this.hud.mapClickToWorld(r.clientX,r.clientY);a&&(this.missionSystem.setWaypoint(a.x,a.z,"Vlastn\xED bod"),this.hud.setMapOpen(!1,this.input))}),document.getElementById("hud-btn-time")?.addEventListener("click",()=>{this.audio.unlock();let r=this.atmosphere.cyclePreset();this.hud.toast(`Atmosf\xE9ra: ${r.label} (${r.clock})`)}),document.getElementById("hud-btn-weather")?.addEventListener("click",()=>{this.audio.unlock();let r=this.atmosphere.toggleWeather();this.hud.toast(r==="rain"?"Neonov\xFD d\xE9\u0161\u0165 zapnut!":"Po\u010Das\xED: Jasno")}),document.getElementById("hud-btn-switch")?.addEventListener("click",()=>{this.audio.unlock();let r=this.player.switchProtagonist();r&&this.hud.toast(`P\u0159ep\xEDn\xE1m na: ${r.name}`)});let n=document.getElementById("touch-controls");if(this.input.isTouch&&n){n.classList.add("enabled"),this.input.bindTouchUI(document.getElementById("touch-stick"),document.getElementById("touch-knob"),{fire:document.getElementById("tb-fire"),aim:document.getElementById("tb-aim"),jump:document.getElementById("tb-jump"),sprint:document.getElementById("tb-sprint"),gas:document.getElementById("tb-gas"),brake:document.getElementById("tb-brake"),drift:document.getElementById("tb-drift"),nitro:document.getElementById("tb-nitro")});let r=(a,o)=>{let l=document.getElementById(a);l&&l.addEventListener("touchstart",c=>{c.preventDefault(),this.audio.unlock(),o()},{passive:!1})};r("tb-car-enter",()=>this.input.cb.onToggleVehicle()),r("tb-car-exit",()=>this.input.cb.onToggleVehicle()),r("tb-radio",()=>this.input.cb.onNextRadio()),r("tb-weapon",()=>{let a=(this.weaponSystem.currentIndex+1)%this.weaponSystem.arsenal.length;this.weaponSystem.select(this.weaponSystem.arsenal[a].unlocked?a:0)})}}_loop(t){requestAnimationFrame(d=>this._loop(d));let e=Math.min(.05,(t-this._lastTime)/1e3);this._lastTime=t,this.engine.stepEffects(e);let i=e*this.engine.timeScale;if(this.elapsed+=i,!this.started){let d=this.elapsed*.1,u=148+Math.cos(d)*145,f=-35+Math.sin(d)*145;this.engine.camera.position.set(u,44+Math.sin(d*1.4)*11,f),this.engine.camera.lookAt(55,6,-45),this.world.update(i,this.elapsed),this.atmosphere.update(i,this.engine.camera.position),this.aiSystem.update(i,this.player),this.vehicleSystem.updateAll(i,this.elapsed,null),this.engine.render();return}let n=this.input.sample(!!this.player.vehicle),r=n.wheelHeld&&!this.player.vehicle&&!this.phone.open&&!this.hud.mapOpen&&!this.player.dead&&!this.player.busted;this.engine.targetTimeScale=r?.22:1,this.hud.updateWeaponWheel(r,this.weaponSystem);let a=this.player.dead;this.player.update(i,e,n,this.atmosphere.nightFactor,(d,u)=>{this.missionSystem.handleStuntJump(d,u)}),!a&&this.player.dead&&this.hud.showStatusScreen("wasted",()=>{this.aiSystem.clearWanted(),this.player.respawn(500),this.missionSystem.cancelMission("Mise ne\xFAsp\u011B\u0161n\xE1.")}),this.weaponSystem.update(i,n,this.aiSystem,(d,u)=>{d==="gunfire"&&u.z<145&&Math.random()<.28&&this.aiSystem.addWanted(1,"St\u0159elba ve m\u011Bst\u011B!")}),this.aiSystem.update(i,this.player),this.vehicleSystem.updateAll(i,this.elapsed,this.player.vehicle),this.missionSystem.update(i,this.elapsed),this.world.update(i,this.elapsed),this.particles.update(i),this.atmosphere.update(i,this.player.position);let o=this.player.vehicle,l=o?o.speed*3.6:0,c=o?l<28?1:l<62?2:l<105?3:l<148?4:l<192?5:6:1,h=o?l%48/48*.65+Math.min(1,l/180)*.35:0;this.audio.updateContinuous(e,{inVehicle:!!o,isBoat:o?!!o.spec.isBoat:!1,speedKmh:l,rpm01:h,gear:c,drifting:o?o.drifting:!1,nitro:o?o.usingNitro:!1,policeProximity01:this.aiSystem.policeProximity01,raining:this.atmosphere.weather==="rain"}),this.hud.update(e,{player:this.player,vehicleSystem:this.vehicleSystem,weaponSystem:this.weaponSystem,aiSystem:this.aiSystem,missionSystem:this.missionSystem,audio:this.audio,engine:this.engine,atmosphere:this.atmosphere,isTouch:this.input.isTouch}),this.input.resetTransient(),this.engine.applyCameraShake(),this.engine.render(),this._saveTimer+=e,this._saveTimer>10&&(this._saveTimer=0,this._saveProgress())}};window.addEventListener("DOMContentLoaded",()=>{window.SOUTOK_VI=new oc});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=soutok-vi.bundle.js.map
