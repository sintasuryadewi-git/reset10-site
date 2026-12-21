(()=>{var fc=0,Ba=1,dc=2;var zo=1,pc=2,Je=3,xn=0,ye=1,Ze=2,mn=0,ni=1,Oa=2,za=3,Va=4,mc=5,Cn=100,gc=101,xc=102,vc=103,yc=104,Mc=200,Ac=201,Sc=202,Ec=203,rr=204,ar=205,bc=206,wc=207,Tc=208,Rc=209,Cc=210,Ic=211,Pc=212,Lc=213,Uc=214,or=0,cr=1,lr=2,ai=3,hr=4,ur=5,fr=6,dr=7,Vo=0,Dc=1,Nc=2,gn=0,Fc=1,_c=2,Bc=3,Oc=4,zc=5,Vc=6,Hc=7;var Ho=300,oi=301,ci=302,pr=303,mr=304,ws=306,gr=1e3,Ln=1001,xr=1002,Ne=1003,kc=1004;var Fi=1005;var ze=1006,Is=1007;var Un=1008;var nn=1009,ko=1010,Go=1011,Ti=1012,Ma=1013,Dn=1014,Ke=1015,Li=1016,Aa=1017,Sa=1018,li=1020,Wo=35902,Xo=1021,Yo=1022,De=1023,qo=1024,Jo=1025,ii=1026,hi=1027,Qo=1028,Ea=1029,Zo=1030,ba=1031;var wa=1033,is=33776,ss=33777,rs=33778,as=33779,vr=35840,yr=35841,Mr=35842,Ar=35843,Sr=36196,Er=37492,br=37496,wr=37808,Tr=37809,Rr=37810,Cr=37811,Ir=37812,Pr=37813,Lr=37814,Ur=37815,Dr=37816,Nr=37817,Fr=37818,_r=37819,Br=37820,Or=37821,os=36492,zr=36494,Vr=36495,Ko=36283,Hr=36284,kr=36285,Gr=36286;var cs=2300,Wr=2301,Ps=2302,Ha=2400,ka=2401,Ga=2402;var Gc=3200,Wc=3201;var Xc=0,Yc=1,pn="",de="srgb",pi="srgb-linear",Ts="linear",Xt="srgb";var Hn=7680;var Wa=519,qc=512,Jc=513,Qc=514,jo=515,Zc=516,Kc=517,jc=518,$c=519,Xa=35044;var Ya="300 es",je=2e3,ls=2001,vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},he=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ls=Math.PI/180,Xr=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(he[i&255]+he[i>>8&255]+he[i>>16&255]+he[i>>24&255]+"-"+he[t&255]+he[t>>8&255]+"-"+he[t>>16&15|64]+he[t>>24&255]+"-"+he[e&63|128]+he[e>>8&255]+"-"+he[e>>16&255]+he[e>>24&255]+he[n&255]+he[n>>8&255]+he[n>>16&255]+he[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function tl(i,t){return(i%t+t)%t}function Us(i,t,e){return(1-e)*i+e*t}function vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],m=n[5],x=n[8],M=s[0],p=s[3],h=s[6],w=s[1],b=s[4],A=s[7],O=s[2],C=s[5],T=s[8];return r[0]=a*M+o*w+c*O,r[3]=a*p+o*b+c*C,r[6]=a*h+o*A+c*T,r[1]=l*M+u*w+d*O,r[4]=l*p+u*b+d*C,r[7]=l*h+u*A+d*T,r[2]=f*M+m*w+x*O,r[5]=f*p+m*b+x*C,r[8]=f*h+m*A+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,m=l*r-a*c,x=e*d+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=d*M,t[1]=(s*l-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(u*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ds.makeScale(t,e)),this}rotate(t){return this.premultiply(Ds.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ds.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ds=new It;function $o(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ri(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function el(){let i=Ri("canvas");return i.style.display="block",i}var qa={};function Ei(i){i in qa||(qa[i]=!0,console.warn(i))}function nl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function il(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sl(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var zt={enabled:!0,workingColorSpace:pi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Xt&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Xt&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pn?Ts:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ja=[.64,.33,.3,.6,.15,.06],Qa=[.2126,.7152,.0722],Za=[.3127,.329],Ka=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ja=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zt.define({[pi]:{primaries:Ja,whitePoint:Za,transfer:Ts,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:Qa,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:Ja,whitePoint:Za,transfer:Xt,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:Qa,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var kn,Yr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{kn===void 0&&(kn=Ri("canvas")),kn.width=t.width,kn.height=t.height;let n=kn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=kn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ri("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(tn(e[n]/255)*255):e[n]=tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rl=0,hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rl++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ns(s[a].image)):r.push(Ns(s[a]))}else r=Ns(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ns(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var al=0,Me=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=ze,a=Un,o=De,c=nn,l=i.DEFAULT_ANISOTROPY,u=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=Ui(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ho)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Ho;Me.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],m=c[5],x=c[9],M=c[2],p=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,A=(m+1)/2,O=(h+1)/2,C=(u+f)/4,T=(d+M)/4,D=(x+p)/4;return b>A&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=T/n):A>O?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=C/s,r=D/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=T/r,s=D/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-x)*(p-x)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-x)/w,this.y=(d-M)/w,this.z=(f-u)/w,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qr=class extends vn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Me(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new hs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},us=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],x=r[a+2],M=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=x,t[e+3]=M;return}if(d!==M||c!==f||l!==m||u!==x){let p=1-o,h=c*f+l*m+u*x+d*M,w=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){let O=Math.sqrt(b),C=Math.atan2(O,h*w);p=Math.sin(p*C)/O,o=Math.sin(o*C)/O}let A=o*w;if(c=c*p+f*A,l=l*p+m*A,u=u*p+x*A,d=d*p+M*A,p===1-o){let O=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=O,l*=O,u*=O,d*=O}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+u*d+c*m-l*f,t[e+1]=c*x+u*f+l*d-o*m,t[e+2]=l*x+u*m+o*f-c*d,t[e+3]=u*x-o*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),f=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"YXZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"ZXY":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"ZYX":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"YZX":this._x=f*u*d+l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d-f*m*x;break;case"XZY":this._x=f*u*d-l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($a.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($a.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fs.copy(this).projectOnVector(t),this.sub(Fs)}reflect(t){return this.sub(Fs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fs=new V,$a=new yn,Nn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pe):Pe.fromBufferAttribute(r,a),Pe.applyMatrix4(t.matrixWorld),this.expandByPoint(Pe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_i.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_i.copy(n.boundingBox)),_i.applyMatrix4(t.matrixWorld),this.union(_i)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pe),Pe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yi),Bi.subVectors(this.max,yi),Gn.subVectors(t.a,yi),Wn.subVectors(t.b,yi),Xn.subVectors(t.c,yi),cn.subVectors(Wn,Gn),ln.subVectors(Xn,Wn),An.subVectors(Gn,Xn);let e=[0,-cn.z,cn.y,0,-ln.z,ln.y,0,-An.z,An.y,cn.z,0,-cn.x,ln.z,0,-ln.x,An.z,0,-An.x,-cn.y,cn.x,0,-ln.y,ln.x,0,-An.y,An.x,0];return!_s(e,Gn,Wn,Xn,Bi)||(e=[1,0,0,0,1,0,0,0,1],!_s(e,Gn,Wn,Xn,Bi))?!1:(Oi.crossVectors(cn,ln),e=[Oi.x,Oi.y,Oi.z],_s(e,Gn,Wn,Xn,Bi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ge[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ge[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ge[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ge[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ge[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ge[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ge[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ge[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ge),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ge=[new V,new V,new V,new V,new V,new V,new V,new V],Pe=new V,_i=new Nn,Gn=new V,Wn=new V,Xn=new V,cn=new V,ln=new V,An=new V,yi=new V,Bi=new V,Oi=new V,Sn=new V;function _s(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Sn.fromArray(i,r);let o=s.x*Math.abs(Sn.x)+s.y*Math.abs(Sn.y)+s.z*Math.abs(Sn.z),c=t.dot(Sn),l=e.dot(Sn),u=n.dot(Sn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var ol=new Nn,Mi=new V,Bs=new V,Ci=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ol.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mi.subVectors(t,this.center);let e=Mi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mi.copy(t.center).add(Bs)),this.expandByPoint(Mi.copy(t.center).sub(Bs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},We=new V,Os=new V,zi=new V,hn=new V,zs=new V,Vi=new V,Vs=new V,Qr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,We)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=We.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(We.copy(this.origin).addScaledVector(this.direction,e),We.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Os.copy(t).add(e).multiplyScalar(.5),zi.copy(e).sub(t).normalize(),hn.copy(this.origin).sub(Os);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zi),o=hn.dot(this.direction),c=-hn.dot(zi),l=hn.lengthSq(),u=Math.abs(1-a*a),d,f,m,x;if(u>0)if(d=a*c-o,f=a*o-c,x=r*u,d>=0)if(f>=-x)if(f<=x){let M=1/u;d*=M,f*=M,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Os).addScaledVector(zi,f),m}intersectSphere(t,e){We.subVectors(t.center,this.origin);let n=We.dot(this.direction),s=We.dot(We)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,We)!==null}intersectTriangle(t,e,n,s,r){zs.subVectors(e,t),Vi.subVectors(n,t),Vs.crossVectors(zs,Vi);let a=this.direction.dot(Vs),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hn.subVectors(this.origin,t);let c=o*this.direction.dot(Vi.crossVectors(hn,Vi));if(c<0)return null;let l=o*this.direction.dot(zs.cross(hn));if(l<0||c+l>a)return null;let u=-o*hn.dot(Vs);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,c,l,u,d,f,m,x,M,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,f,m,x,M,p)}set(t,e,n,s,r,a,o,c,l,u,d,f,m,x,M,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=x,h[11]=M,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Yn.setFromMatrixColumn(t,0).length(),r=1/Yn.setFromMatrixColumn(t,1).length(),a=1/Yn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,m=a*d,x=o*u,M=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+x*l,e[5]=f-M*l,e[9]=-o*c,e[2]=M-f*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,m=c*d,x=l*u,M=l*d;e[0]=f+M*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-x,e[6]=M+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,m=c*d,x=l*u,M=l*d;e[0]=f-M*o,e[4]=-a*d,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*u,e[9]=M-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,m=a*d,x=o*u,M=o*d;e[0]=c*u,e[4]=x*l-m,e[8]=f*l+M,e[1]=c*d,e[5]=M*l+f,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*l,x=o*c,M=o*l;e[0]=c*u,e[4]=M-f*d,e[8]=x*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*d+x,e[10]=f-M*d}else if(t.order==="XZY"){let f=a*c,m=a*l,x=o*c,M=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+M,e[5]=a*u,e[9]=m*d-x,e[2]=x*d-m,e[6]=o*u,e[10]=M*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cl,t,ll)}lookAt(t,e,n){let s=this.elements;return Se.subVectors(t,e),Se.lengthSq()===0&&(Se.z=1),Se.normalize(),un.crossVectors(n,Se),un.lengthSq()===0&&(Math.abs(n.z)===1?Se.x+=1e-4:Se.z+=1e-4,Se.normalize(),un.crossVectors(n,Se)),un.normalize(),Hi.crossVectors(Se,un),s[0]=un.x,s[4]=Hi.x,s[8]=Se.x,s[1]=un.y,s[5]=Hi.y,s[9]=Se.y,s[2]=un.z,s[6]=Hi.z,s[10]=Se.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],m=n[13],x=n[2],M=n[6],p=n[10],h=n[14],w=n[3],b=n[7],A=n[11],O=n[15],C=s[0],T=s[4],D=s[8],S=s[12],y=s[1],R=s[5],z=s[9],N=s[13],W=s[2],q=s[6],G=s[10],K=s[14],H=s[3],nt=s[7],lt=s[11],yt=s[15];return r[0]=a*C+o*y+c*W+l*H,r[4]=a*T+o*R+c*q+l*nt,r[8]=a*D+o*z+c*G+l*lt,r[12]=a*S+o*N+c*K+l*yt,r[1]=u*C+d*y+f*W+m*H,r[5]=u*T+d*R+f*q+m*nt,r[9]=u*D+d*z+f*G+m*lt,r[13]=u*S+d*N+f*K+m*yt,r[2]=x*C+M*y+p*W+h*H,r[6]=x*T+M*R+p*q+h*nt,r[10]=x*D+M*z+p*G+h*lt,r[14]=x*S+M*N+p*K+h*yt,r[3]=w*C+b*y+A*W+O*H,r[7]=w*T+b*R+A*q+O*nt,r[11]=w*D+b*z+A*G+O*lt,r[15]=w*S+b*N+A*K+O*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],m=t[14],x=t[3],M=t[7],p=t[11],h=t[15];return x*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*m-n*c*m)+M*(+e*c*m-e*l*f+r*a*f-s*a*m+s*l*u-r*c*u)+p*(+e*l*d-e*o*m-r*a*d+n*a*m+r*o*u-n*l*u)+h*(-s*o*u-e*c*d+e*o*f+s*a*d-n*a*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],m=t[11],x=t[12],M=t[13],p=t[14],h=t[15],w=d*p*l-M*f*l+M*c*m-o*p*m-d*c*h+o*f*h,b=x*f*l-u*p*l-x*c*m+a*p*m+u*c*h-a*f*h,A=u*M*l-x*d*l+x*o*m-a*M*m-u*o*h+a*d*h,O=x*d*c-u*M*c-x*o*f+a*M*f+u*o*p-a*d*p,C=e*w+n*b+s*A+r*O;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return t[0]=w*T,t[1]=(M*f*r-d*p*r-M*s*m+n*p*m+d*s*h-n*f*h)*T,t[2]=(o*p*r-M*c*r+M*s*l-n*p*l-o*s*h+n*c*h)*T,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*m-n*c*m)*T,t[4]=b*T,t[5]=(u*p*r-x*f*r+x*s*m-e*p*m-u*s*h+e*f*h)*T,t[6]=(x*c*r-a*p*r-x*s*l+e*p*l+a*s*h-e*c*h)*T,t[7]=(a*f*r-u*c*r+u*s*l-e*f*l-a*s*m+e*c*m)*T,t[8]=A*T,t[9]=(x*d*r-u*M*r-x*n*m+e*M*m+u*n*h-e*d*h)*T,t[10]=(a*M*r-x*o*r+x*n*l-e*M*l-a*n*h+e*o*h)*T,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*m-e*o*m)*T,t[12]=O*T,t[13]=(u*M*s-x*d*s+x*n*f-e*M*f-u*n*p+e*d*p)*T,t[14]=(x*o*s-a*M*s-x*n*c+e*M*c+a*n*p-e*o*p)*T,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,f=r*l,m=r*u,x=r*d,M=a*u,p=a*d,h=o*d,w=c*l,b=c*u,A=c*d,O=n.x,C=n.y,T=n.z;return s[0]=(1-(M+h))*O,s[1]=(m+A)*O,s[2]=(x-b)*O,s[3]=0,s[4]=(m-A)*C,s[5]=(1-(f+h))*C,s[6]=(p+w)*C,s[7]=0,s[8]=(x+b)*T,s[9]=(p-w)*T,s[10]=(1-(f+M))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Yn.set(s[0],s[1],s[2]).length(),a=Yn.set(s[4],s[5],s[6]).length(),o=Yn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Le.copy(this);let l=1/r,u=1/a,d=1/o;return Le.elements[0]*=l,Le.elements[1]*=l,Le.elements[2]*=l,Le.elements[4]*=u,Le.elements[5]*=u,Le.elements[6]*=u,Le.elements[8]*=d,Le.elements[9]*=d,Le.elements[10]*=d,e.setFromRotationMatrix(Le),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=je){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(o===je)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ls)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=je){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(a-r),f=(e+t)*l,m=(n+s)*u,x,M;if(o===je)x=(a+r)*d,M=-2*d;else if(o===ls)x=r*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yn=new V,Le=new re,cl=new V(0,0,0),ll=new V(1,1,1),un=new V,Hi=new V,Se=new V,to=new re,eo=new yn,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return to.makeRotationFromQuaternion(t),this.setFromRotationMatrix(to,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eo.setFromEuler(this),this.setFromQuaternion(eo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hl=0,no=new V,qn=new yn,Xe=new re,ki=new V,Ai=new V,ul=new V,fl=new yn,io=new V(1,0,0),so=new V(0,1,0),ro=new V(0,0,1),ao={type:"added"},dl={type:"removed"},Jn={type:"childadded",child:null},Hs={type:"childremoved",child:null},Fe=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new rn,n=new yn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new It}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.multiply(qn),this}rotateOnWorldAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.premultiply(qn),this}rotateX(t){return this.rotateOnAxis(io,t)}rotateY(t){return this.rotateOnAxis(so,t)}rotateZ(t){return this.rotateOnAxis(ro,t)}translateOnAxis(t,e){return no.copy(t).applyQuaternion(this.quaternion),this.position.add(no.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(io,t)}translateY(t){return this.translateOnAxis(so,t)}translateZ(t){return this.translateOnAxis(ro,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ki.copy(t):ki.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xe.lookAt(Ai,ki,this.up):Xe.lookAt(ki,Ai,this.up),this.quaternion.setFromRotationMatrix(Xe),s&&(Xe.extractRotation(s.matrixWorld),qn.setFromRotationMatrix(Xe),this.quaternion.premultiply(qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ao),Jn.child=t,this.dispatchEvent(Jn),Jn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dl),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ao),Jn.child=t,this.dispatchEvent(Jn),Jn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,t,ul),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,fl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new V(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ue=new V,Ye=new V,ks=new V,qe=new V,Qn=new V,Zn=new V,oo=new V,Gs=new V,Ws=new V,Xs=new V,Ys=new ie,qs=new ie,Js=new ie,In=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ue.subVectors(t,e),s.cross(Ue);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ue.subVectors(s,e),Ye.subVectors(n,e),ks.subVectors(t,e);let a=Ue.dot(Ue),o=Ue.dot(Ye),c=Ue.dot(ks),l=Ye.dot(Ye),u=Ye.dot(ks),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*u)*f,x=(a*u-o*c)*f;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qe)===null?!1:qe.x>=0&&qe.y>=0&&qe.x+qe.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,qe)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qe.x),c.addScaledVector(a,qe.y),c.addScaledVector(o,qe.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ys.setScalar(0),qs.setScalar(0),Js.setScalar(0),Ys.fromBufferAttribute(t,e),qs.fromBufferAttribute(t,n),Js.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ys,r.x),a.addScaledVector(qs,r.y),a.addScaledVector(Js,r.z),a}static isFrontFacing(t,e,n,s){return Ue.subVectors(n,e),Ye.subVectors(t,e),Ue.cross(Ye).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ue.subVectors(this.c,this.b),Ye.subVectors(this.a,this.b),Ue.cross(Ye).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qn.subVectors(s,n),Zn.subVectors(r,n),Gs.subVectors(t,n);let c=Qn.dot(Gs),l=Zn.dot(Gs);if(c<=0&&l<=0)return e.copy(n);Ws.subVectors(t,s);let u=Qn.dot(Ws),d=Zn.dot(Ws);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Qn,a);Xs.subVectors(t,r);let m=Qn.dot(Xs),x=Zn.dot(Xs);if(x>=0&&m<=x)return e.copy(r);let M=m*l-c*x;if(M<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(Zn,o);let p=u*x-m*d;if(p<=0&&d-u>=0&&m-x>=0)return oo.subVectors(r,s),o=(d-u)/(d-u+(m-x)),e.copy(s).addScaledVector(oo,o);let h=1/(p+M+f);return a=M*h,o=f*h,e.copy(n).addScaledVector(Qn,a).addScaledVector(Zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function Qs(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=zt.workingColorSpace){if(t=tl(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Qs(a,r,t+1/3),this.g=Qs(a,r,t),this.b=Qs(a,r,t-1/3)}return zt.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return zt.fromWorkingColorSpace(ue.copy(this),t),Math.round(xe(ue.r*255,0,255))*65536+Math.round(xe(ue.g*255,0,255))*256+Math.round(xe(ue.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=zt.workingColorSpace){zt.fromWorkingColorSpace(ue.copy(this),e);let n=ue.r,s=ue.g,r=ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=zt.workingColorSpace){return zt.fromWorkingColorSpace(ue.copy(this),e),t.r=ue.r,t.g=ue.g,t.b=ue.b,t}getStyle(t=de){zt.fromWorkingColorSpace(ue.copy(this),t);let e=ue.r,n=ue.g,s=ue.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Gi);let n=Us(fn.h,Gi.h,e),s=Us(fn.s,Gi.s,e),r=Us(fn.l,Gi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ue=new Gt;Gt.NAMES=tc;var pl=0,ui=class extends vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pl++}),this.uuid=Ui(),this.name="",this.blending=ni,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rr,this.blendDst=ar,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rr&&(n.blendSrc=this.blendSrc),this.blendDst!==ar&&(n.blendDst=this.blendDst),this.blendEquation!==Cn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fn=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var se=new V,Wi=new qt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.applyMatrix3(t),this.setXY(e,Wi.x,Wi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyMatrix3(t),this.setXYZ(e,se.x,se.y,se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyMatrix4(t),this.setXYZ(e,se.x,se.y,se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyNormalMatrix(t),this.setXYZ(e,se.x,se.y,se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.transformDirection(t),this.setXYZ(e,se.x,se.y,se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xa&&(t.usage=this.usage),t}};var ds=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ps=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var en=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},ml=0,Te=new re,Zs=new Fe,Kn=new V,Ee=new Nn,Si=new Nn,ce=new V,_n=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ml++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($o(t)?ps:ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Te.makeRotationFromQuaternion(t),this.applyMatrix4(Te),this}rotateX(t){return Te.makeRotationX(t),this.applyMatrix4(Te),this}rotateY(t){return Te.makeRotationY(t),this.applyMatrix4(Te),this}rotateZ(t){return Te.makeRotationZ(t),this.applyMatrix4(Te),this}translate(t,e,n){return Te.makeTranslation(t,e,n),this.applyMatrix4(Te),this}scale(t,e,n){return Te.makeScale(t,e,n),this.applyMatrix4(Te),this}lookAt(t){return Zs.lookAt(t),Zs.updateMatrix(),this.applyMatrix4(Zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ee.setFromBufferAttribute(r),this.morphTargetsRelative?(ce.addVectors(this.boundingBox.min,Ee.min),this.boundingBox.expandByPoint(ce),ce.addVectors(this.boundingBox.max,Ee.max),this.boundingBox.expandByPoint(ce)):(this.boundingBox.expandByPoint(Ee.min),this.boundingBox.expandByPoint(Ee.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ee.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Si.setFromBufferAttribute(o),this.morphTargetsRelative?(ce.addVectors(Ee.min,Si.min),Ee.expandByPoint(ce),ce.addVectors(Ee.max,Si.max),Ee.expandByPoint(ce)):(Ee.expandByPoint(Si.min),Ee.expandByPoint(Si.max))}Ee.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ce.fromBufferAttribute(o,l),c&&(Kn.fromBufferAttribute(t,l),ce.add(Kn)),s=Math.max(s,n.distanceToSquared(ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new V,c[D]=new V;let l=new V,u=new V,d=new V,f=new qt,m=new qt,x=new qt,M=new V,p=new V;function h(D,S,y){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,S),x.fromBufferAttribute(r,y),u.sub(l),d.sub(l),m.sub(f),x.sub(f);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(R),o[D].add(M),o[S].add(M),o[y].add(M),c[D].add(p),c[S].add(p),c[y].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,S=w.length;D<S;++D){let y=w[D],R=y.start,z=y.count;for(let N=R,W=R+z;N<W;N+=3)h(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new V,A=new V,O=new V,C=new V;function T(D){O.fromBufferAttribute(s,D),C.copy(O);let S=o[D];b.copy(S),b.sub(O.multiplyScalar(O.dot(S))).normalize(),A.crossVectors(C,S);let R=A.dot(c[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,R)}for(let D=0,S=w.length;D<S;++D){let y=w[D],R=y.start,z=y.count;for(let N=R,W=R+z;N<W;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,u=new V,d=new V;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),M=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ce.fromBufferAttribute(t,e),ce.normalize(),t.setXYZ(e,ce.x,ce.y,ce.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),m=0,x=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*u;for(let h=0;h<u;h++)f[x++]=l[m++]}return new Re(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},co=new re,En=new Qr,Xi=new Ci,lo=new V,Yi=new V,qi=new V,Ji=new V,Ks=new V,Qi=new V,ho=new V,Zi=new V,ve=class extends Fe{constructor(t=new _n,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qi.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Ks.fromBufferAttribute(d,t),a?Qi.addScaledVector(Ks,u):Qi.addScaledVector(Ks.sub(e),u))}e.add(Qi)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xi.copy(n.boundingSphere),Xi.applyMatrix4(r),En.copy(t.ray).recast(t.near),!(Xi.containsPoint(En.origin)===!1&&(En.intersectSphere(Xi,lo)===null||En.origin.distanceToSquared(lo)>(t.far-t.near)**2))&&(co.copy(r).invert(),En.copy(t.ray).applyMatrix4(co),!(n.boundingBox!==null&&En.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){let p=f[x],h=a[p.materialIndex],w=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let A=w,O=b;A<O;A+=3){let C=o.getX(A),T=o.getX(A+1),D=o.getX(A+2);s=Ki(this,h,t,n,l,u,d,C,T,D),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=x,h=M;p<h;p+=3){let w=o.getX(p),b=o.getX(p+1),A=o.getX(p+2);s=Ki(this,a,t,n,l,u,d,w,b,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){let p=f[x],h=a[p.materialIndex],w=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=w,O=b;A<O;A+=3){let C=A,T=A+1,D=A+2;s=Ki(this,h,t,n,l,u,d,C,T,D),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let p=x,h=M;p<h;p+=3){let w=p,b=p+1,A=p+2;s=Ki(this,a,t,n,l,u,d,w,b,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function gl(i,t,e,n,s,r,a,o){let c;if(t.side===ye?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===xn,o),c===null)return null;Zi.copy(o),Zi.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zi);return l<e.near||l>e.far?null:{distance:l,point:Zi.clone(),object:i}}function Ki(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Yi),i.getVertexPosition(c,qi),i.getVertexPosition(l,Ji);let u=gl(i,t,e,n,Yi,qi,Ji,ho);if(u){let d=new V;In.getBarycoord(ho,Yi,qi,Ji,d),s&&(u.uv=In.getInterpolatedAttribute(s,o,c,l,d,new qt)),r&&(u.uv1=In.getInterpolatedAttribute(r,o,c,l,d,new qt)),a&&(u.normal=In.getInterpolatedAttribute(a,o,c,l,d,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new V,materialIndex:0};In.getNormal(Yi,qi,Ji,f.normal),u.face=f,u.barycoord=d}return u}var Ii=class i extends _n{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(d,2));function x(M,p,h,w,b,A,O,C,T,D,S){let y=A/T,R=O/D,z=A/2,N=O/2,W=C/2,q=T+1,G=D+1,K=0,H=0,nt=new V;for(let lt=0;lt<G;lt++){let yt=lt*R-N;for(let Ut=0;Ut<q;Ut++){let Yt=Ut*y-z;nt[M]=Yt*w,nt[p]=yt*b,nt[h]=W,l.push(nt.x,nt.y,nt.z),nt[M]=0,nt[p]=0,nt[h]=C>0?1:-1,u.push(nt.x,nt.y,nt.z),d.push(Ut/T),d.push(1-lt/D),K+=1}}for(let lt=0;lt<D;lt++)for(let yt=0;yt<T;yt++){let Ut=f+yt+q*lt,Yt=f+yt+q*(lt+1),Y=f+(yt+1)+q*(lt+1),tt=f+(yt+1)+q*lt;c.push(Ut,Yt,tt),c.push(Yt,Y,tt),H+=6}o.addGroup(m,H,S),m+=H,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fe(i){let t={};for(let e=0;e<i.length;e++){let n=fi(i[e]);for(let s in n)t[s]=n[s]}return t}function xl(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ec(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var vl={clone:fi,merge:fe},yl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ml=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yl,this.fragmentShader=Ml,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fi(t.uniforms),this.uniformsGroups=xl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ms=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=je}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dn=new V,uo=new qt,fo=new qt,pe=class extends ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dn.x,dn.y).multiplyScalar(-t/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dn.x,dn.y).multiplyScalar(-t/dn.z)}getViewSize(t,e){return this.getViewBounds(t,uo,fo),e.subVectors(fo,uo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jn=-90,$n=1,Zr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pe(jn,$n,t,e);s.layers=this.layers,this.add(s);let r=new pe(jn,$n,t,e);r.layers=this.layers,this.add(r);let a=new pe(jn,$n,t,e);a.layers=this.layers,this.add(a);let o=new pe(jn,$n,t,e);o.layers=this.layers,this.add(o);let c=new pe(jn,$n,t,e);c.layers=this.layers,this.add(c);let l=new pe(jn,$n,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},gs=class extends Me{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:oi,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kr=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ye,blending:mn});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=ze),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},js=new V,Al=new V,Sl=new It,Qe=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=js.subVectors(n,e).cross(Al.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(js),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sl.getNormalMatrix(t),s=this.coplanarPoint(js).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bn=new Ci,ji=new V,xs=class{constructor(t=new Qe,e=new Qe,n=new Qe,s=new Qe,r=new Qe,a=new Qe){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=je){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],m=s[8],x=s[9],M=s[10],p=s[11],h=s[12],w=s[13],b=s[14],A=s[15];if(n[0].setComponents(c-r,f-l,p-m,A-h).normalize(),n[1].setComponents(c+r,f+l,p+m,A+h).normalize(),n[2].setComponents(c+a,f+u,p+x,A+w).normalize(),n[3].setComponents(c-a,f-u,p-x,A-w).normalize(),n[4].setComponents(c-o,f-d,p-M,A-b).normalize(),e===je)n[5].setComponents(c+o,f+d,p+M,A+b).normalize();else if(e===ls)n[5].setComponents(o,d,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bn)}intersectsSprite(t){return bn.center.set(0,0,0),bn.radius=.7071067811865476,bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(bn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ji.x=s.normal.x>0?t.max.x:t.min.x,ji.y=s.normal.y>0?t.max.y:t.min.y,ji.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ji)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function El(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<d.length;m++){let x=d[f],M=d[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++f,d[f]=M)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let M=d[m];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bn=class i extends _n{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=e/c,m=[],x=[],M=[],p=[];for(let h=0;h<u;h++){let w=h*f-a;for(let b=0;b<l;b++){let A=b*d-r;x.push(A,-w,0),M.push(0,0,1),p.push(b/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<o;w++){let b=w+l*h,A=w+l*(h+1),O=w+1+l*(h+1),C=w+1+l*h;m.push(b,A,C),m.push(A,O,C)}this.setIndex(m),this.setAttribute("position",new en(x,3)),this.setAttribute("normal",new en(M,3)),this.setAttribute("uv",new en(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wl=`#ifdef USE_ALPHAHASH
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
#endif`,Tl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Il=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pl=`#ifdef USE_AOMAP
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
#endif`,Ll=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ul=`#ifdef USE_BATCHING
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
#endif`,Dl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_l=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bl=`#ifdef USE_IRIDESCENCE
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
#endif`,Ol=`#ifdef USE_BUMPMAP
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
#endif`,zl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ql=`#define PI 3.141592653589793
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
} // validated`,Jl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ql=`vec3 transformedNormal = objectNormal;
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
#endif`,Zl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$l=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,th="gl_FragColor = linearToOutputTexel( gl_FragColor );",eh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nh=`#ifdef USE_ENVMAP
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
#endif`,ih=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sh=`#ifdef USE_ENVMAP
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
#endif`,rh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ah=`#ifdef USE_ENVMAP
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
#endif`,oh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ch=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uh=`#ifdef USE_GRADIENTMAP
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
}`,fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mh=`uniform bool receiveShadow;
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
#endif`,gh=`#ifdef USE_ENVMAP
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
#endif`,xh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ah=`PhysicalMaterial material;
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
#endif`,Sh=`struct PhysicalMaterial {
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
}`,Eh=`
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
#endif`,bh=`#if defined( RE_IndirectDiffuse )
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
#endif`,wh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Th=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ch=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ih=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ph=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dh=`#if defined( USE_POINTS_UV )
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
#endif`,Nh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_h=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Oh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zh=`#ifdef USE_MORPHTARGETS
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
#endif`,Vh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yh=`#ifdef USE_NORMALMAP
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
#endif`,qh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$h=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,su=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cu=`float getShadowMask() {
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
}`,lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,uu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fu=`#ifdef USE_SKINNING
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
#endif`,du=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#ifdef USE_TRANSMISSION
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
#endif`,yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Su=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bu=`uniform sampler2D t2D;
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iu=`#include <common>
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
}`,Pu=`#if DEPTH_PACKING == 3200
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
}`,Lu=`#define DISTANCE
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
}`,Uu=`#define DISTANCE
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fu=`uniform float scale;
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
}`,_u=`uniform vec3 diffuse;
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
}`,Bu=`#include <common>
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
}`,Ou=`uniform vec3 diffuse;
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
}`,zu=`#define LAMBERT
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
}`,Vu=`#define LAMBERT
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
}`,Hu=`#define MATCAP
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
}`,ku=`#define MATCAP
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
}`,Gu=`#define NORMAL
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
}`,Wu=`#define NORMAL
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
}`,Xu=`#define PHONG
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
}`,Yu=`#define PHONG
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
}`,qu=`#define STANDARD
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
}`,Ju=`#define STANDARD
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
}`,Qu=`#define TOON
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
}`,Zu=`#define TOON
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
}`,Ku=`uniform float size;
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
}`,ju=`uniform vec3 diffuse;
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
}`,$u=`#include <common>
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
}`,tf=`uniform vec3 color;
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
}`,ef=`uniform float rotation;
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
}`,nf=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:bl,alphahash_pars_fragment:wl,alphamap_fragment:Tl,alphamap_pars_fragment:Rl,alphatest_fragment:Cl,alphatest_pars_fragment:Il,aomap_fragment:Pl,aomap_pars_fragment:Ll,batching_pars_vertex:Ul,batching_vertex:Dl,begin_vertex:Nl,beginnormal_vertex:Fl,bsdfs:_l,iridescence_fragment:Bl,bumpmap_pars_fragment:Ol,clipping_planes_fragment:zl,clipping_planes_pars_fragment:Vl,clipping_planes_pars_vertex:Hl,clipping_planes_vertex:kl,color_fragment:Gl,color_pars_fragment:Wl,color_pars_vertex:Xl,color_vertex:Yl,common:ql,cube_uv_reflection_fragment:Jl,defaultnormal_vertex:Ql,displacementmap_pars_vertex:Zl,displacementmap_vertex:Kl,emissivemap_fragment:jl,emissivemap_pars_fragment:$l,colorspace_fragment:th,colorspace_pars_fragment:eh,envmap_fragment:nh,envmap_common_pars_fragment:ih,envmap_pars_fragment:sh,envmap_pars_vertex:rh,envmap_physical_pars_fragment:gh,envmap_vertex:ah,fog_vertex:oh,fog_pars_vertex:ch,fog_fragment:lh,fog_pars_fragment:hh,gradientmap_pars_fragment:uh,lightmap_pars_fragment:fh,lights_lambert_fragment:dh,lights_lambert_pars_fragment:ph,lights_pars_begin:mh,lights_toon_fragment:xh,lights_toon_pars_fragment:vh,lights_phong_fragment:yh,lights_phong_pars_fragment:Mh,lights_physical_fragment:Ah,lights_physical_pars_fragment:Sh,lights_fragment_begin:Eh,lights_fragment_maps:bh,lights_fragment_end:wh,logdepthbuf_fragment:Th,logdepthbuf_pars_fragment:Rh,logdepthbuf_pars_vertex:Ch,logdepthbuf_vertex:Ih,map_fragment:Ph,map_pars_fragment:Lh,map_particle_fragment:Uh,map_particle_pars_fragment:Dh,metalnessmap_fragment:Nh,metalnessmap_pars_fragment:Fh,morphinstance_vertex:_h,morphcolor_vertex:Bh,morphnormal_vertex:Oh,morphtarget_pars_vertex:zh,morphtarget_vertex:Vh,normal_fragment_begin:Hh,normal_fragment_maps:kh,normal_pars_fragment:Gh,normal_pars_vertex:Wh,normal_vertex:Xh,normalmap_pars_fragment:Yh,clearcoat_normal_fragment_begin:qh,clearcoat_normal_fragment_maps:Jh,clearcoat_pars_fragment:Qh,iridescence_pars_fragment:Zh,opaque_fragment:Kh,packing:jh,premultiplied_alpha_fragment:$h,project_vertex:tu,dithering_fragment:eu,dithering_pars_fragment:nu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:su,shadowmap_pars_fragment:ru,shadowmap_pars_vertex:au,shadowmap_vertex:ou,shadowmask_pars_fragment:cu,skinbase_vertex:lu,skinning_pars_vertex:hu,skinning_vertex:uu,skinnormal_vertex:fu,specularmap_fragment:du,specularmap_pars_fragment:pu,tonemapping_fragment:mu,tonemapping_pars_fragment:gu,transmission_fragment:xu,transmission_pars_fragment:vu,uv_pars_fragment:yu,uv_pars_vertex:Mu,uv_vertex:Au,worldpos_vertex:Su,background_vert:Eu,background_frag:bu,backgroundCube_vert:wu,backgroundCube_frag:Tu,cube_vert:Ru,cube_frag:Cu,depth_vert:Iu,depth_frag:Pu,distanceRGBA_vert:Lu,distanceRGBA_frag:Uu,equirect_vert:Du,equirect_frag:Nu,linedashed_vert:Fu,linedashed_frag:_u,meshbasic_vert:Bu,meshbasic_frag:Ou,meshlambert_vert:zu,meshlambert_frag:Vu,meshmatcap_vert:Hu,meshmatcap_frag:ku,meshnormal_vert:Gu,meshnormal_frag:Wu,meshphong_vert:Xu,meshphong_frag:Yu,meshphysical_vert:qu,meshphysical_frag:Ju,meshtoon_vert:Qu,meshtoon_frag:Zu,points_vert:Ku,points_frag:ju,shadow_vert:$u,shadow_frag:tf,sprite_vert:ef,sprite_frag:nf},et={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Oe={basic:{uniforms:fe([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:fe([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:fe([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:fe([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:fe([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:fe([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:fe([et.points,et.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:fe([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:fe([et.common,et.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:fe([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:fe([et.sprite,et.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:fe([et.common,et.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:fe([et.lights,et.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Oe.physical={uniforms:fe([Oe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var $i={r:0,b:0,g:0},wn=new rn,sf=new re;function rf(i,t,e,n,s,r,a){let o=new Gt(0),c=r===!0?0:1,l,u,d=null,f=0,m=null;function x(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function M(w){let b=!1,A=x(w);A===null?h(o,c):A&&A.isColor&&(h(A,1),b=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,b){let A=x(b);A&&(A.isCubeTexture||A.mapping===ws)?(u===void 0&&(u=new ve(new Ii(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:fi(Oe.backgroundCube.uniforms),vertexShader:Oe.backgroundCube.vertexShader,fragmentShader:Oe.backgroundCube.fragmentShader,side:ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),wn.copy(b.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sf.makeRotationFromEuler(wn)),u.material.toneMapped=zt.getTransfer(A.colorSpace)!==Xt,(d!==A||f!==A.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,f=A.version,m=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ve(new Bn(2,2),new Ve({name:"BackgroundMaterial",uniforms:fi(Oe.background.uniforms),vertexShader:Oe.background.vertexShader,fragmentShader:Oe.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=zt.getTransfer(A.colorSpace)!==Xt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,f=A.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,b){w.getRGB($i,ec(i)),n.buffers.color.setClear($i.r,$i.g,$i.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),c=b,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(o,c)},render:M,addToRenderList:p}}function af(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,R,z,N,W){let q=!1,G=d(N,z,R);r!==G&&(r=G,l(r.object)),q=m(y,N,z,W),q&&x(y,N,z,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,A(y,R,z,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,R,z){let N=z.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let q=W[R.id];q===void 0&&(q={},W[R.id]=q);let G=q[N];return G===void 0&&(G=f(c()),q[N]=G),G}function f(y){let R=[],z=[],N=[];for(let W=0;W<e;W++)R[W]=0,z[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:N,object:y,attributes:{},index:null}}function m(y,R,z,N){let W=r.attributes,q=R.attributes,G=0,K=z.getAttributes();for(let H in K)if(K[H].location>=0){let lt=W[H],yt=q[H];if(yt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function x(y,R,z,N){let W={},q=R.attributes,G=0,K=z.getAttributes();for(let H in K)if(K[H].location>=0){let lt=q[H];lt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),W[H]=yt,G++}r.attributes=W,r.attributesNum=G,r.index=N}function M(){let y=r.newAttributes;for(let R=0,z=y.length;R<z;R++)y[R]=0}function p(y){h(y,0)}function h(y,R){let z=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;z[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),W[y]!==R&&(i.vertexAttribDivisor(y,R),W[y]=R)}function w(){let y=r.newAttributes,R=r.enabledAttributes;for(let z=0,N=R.length;z<N;z++)R[z]!==y[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function b(y,R,z,N,W,q,G){G===!0?i.vertexAttribIPointer(y,R,z,W,q):i.vertexAttribPointer(y,R,z,N,W,q)}function A(y,R,z,N){M();let W=N.attributes,q=z.getAttributes(),G=R.defaultAttributeValues;for(let K in q){let H=q[K];if(H.location>=0){let nt=W[K];if(nt===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let lt=nt.normalized,yt=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;let Yt=Ut.buffer,Y=Ut.type,tt=Ut.bytesPerElement,gt=Y===i.INT||Y===i.UNSIGNED_INT||nt.gpuType===Ma;if(nt.isInterleavedBufferAttribute){let st=nt.data,Et=st.stride,Tt=nt.offset;if(st.isInstancedInterleavedBuffer){for(let Dt=0;Dt<H.locationSize;Dt++)h(H.location+Dt,st.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Dt=0;Dt<H.locationSize;Dt++)p(H.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Dt=0;Dt<H.locationSize;Dt++)b(H.location+Dt,yt/H.locationSize,Y,lt,Et*tt,(Tt+yt/H.locationSize*Dt)*tt,gt)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)h(H.location+st,nt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<H.locationSize;st++)p(H.location+st);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let st=0;st<H.locationSize;st++)b(H.location+st,yt/H.locationSize,Y,lt,yt*tt,yt/H.locationSize*st*tt,gt)}}else if(G!==void 0){let lt=G[K];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(H.location,lt);break;case 3:i.vertexAttrib3fv(H.location,lt);break;case 4:i.vertexAttrib4fv(H.location,lt);break;default:i.vertexAttrib1fv(H.location,lt)}}}}w()}function O(){D();for(let y in n){let R=n[y];for(let z in R){let N=R[z];for(let W in N)u(N[W].object),delete N[W];delete R[z]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let z in R){let N=R[z];for(let W in N)u(N[W].object),delete N[W];delete R[z]}delete n[y.id]}function T(y){for(let R in n){let z=n[R];if(z[y.id]===void 0)continue;let N=z[y.id];for(let W in N)u(N[W].object),delete N[W];delete z[y.id]}}function D(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:p,disableUnusedAttributes:w}}function of(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x];e.update(m,n,1)}function c(l,u,d,f){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)a(l[x],u[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let x=0;for(let M=0;M<d;M++)x+=u[M]*f[M];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==De&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let D=T===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ke&&!D)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:A,vertexTextures:O,maxSamples:C}}function lf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qe,o=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){let x=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let w=r?0:n,b=w*4,A=h.clippingState||null;c.value=A,A=u(x,f,b,m);for(let O=0;O!==b;++O)A[O]=e[O];h.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,m,x){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=c.value,x!==!0||p===null){let h=m+M*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let b=0,A=m;b!==M;++b,A+=4)a.copy(d[b]).applyMatrix4(w,o),a.normal.toArray(p,A),p[A+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}function hf(i){let t=new WeakMap;function e(a,o){return o===pr?a.mapping=oi:o===mr&&(a.mapping=ci),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pr||o===mr)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Kr(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jr=class extends ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ei=4,po=[.125,.215,.35,.446,.526,.582],Pn=20,$s=new jr,mo=new Gt,tr=null,er=0,nr=0,ir=!1,Rn=(1+Math.sqrt(5))/2,ti=1/Rn,go=[new V(-Rn,ti,0),new V(Rn,ti,0),new V(-ti,0,Rn),new V(ti,0,Rn),new V(0,Rn,-ti),new V(0,Rn,ti),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],vs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){tr=this._renderer.getRenderTarget(),er=this._renderer.getActiveCubeFace(),nr=this._renderer.getActiveMipmapLevel(),ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tr,er,nr),this._renderer.xr.enabled=ir,t.scissorTest=!1,ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===oi||t.mapping===ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tr=this._renderer.getRenderTarget(),er=this._renderer.getActiveCubeFace(),nr=this._renderer.getActiveMipmapLevel(),ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:Li,format:De,colorSpace:pi,depthBuffer:!1},s=xo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xo(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uf(r)),this._blurMaterial=ff(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,$s)}_sceneToCubeUV(t,e,n,s){let o=new pe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(mo),u.toneMapping=gn,u.autoClear=!1;let m=new Fn({name:"PMREM.Background",side:ye,depthWrite:!1,depthTest:!1}),x=new ve(new Ii,m),M=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,M=!0):(m.color.copy(mo),M=!0);for(let h=0;h<6;h++){let w=h%3;w===0?(o.up.set(0,c[h],0),o.lookAt(l[h],0,0)):w===1?(o.up.set(0,0,c[h]),o.lookAt(0,l[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,l[h]));let b=this._cubeSize;ts(s,w*b,h>2?b:0,b,b),u.setRenderTarget(s),M&&u.render(x,o),u.render(t,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===oi||t.mapping===ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vo());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;ts(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,$s)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=go[(s-r-1)%go.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ve(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Pn-1),M=r/x,p=isFinite(r)?1+Math.floor(u*M):Pn;p>Pn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pn}`);let h=[],w=0;for(let T=0;T<Pn;++T){let D=T/M,S=Math.exp(-D*D/2);h.push(S),T===0?w+=S:T<p&&(w+=2*S)}for(let T=0;T<h.length;T++)h[T]=h[T]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-n;let A=this._sizeLods[s],O=3*A*(s>b-ei?s-b+ei:0),C=4*(this._cubeSize-A);ts(e,O,C,3*A,2*A),c.setRenderTarget(e),c.render(d,$s)}};function uf(i){let t=[],e=[],n=[],s=i,r=i-ei+1+po.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ei?c=po[a-i+ei-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,M=3,p=2,h=1,w=new Float32Array(M*x*m),b=new Float32Array(p*x*m),A=new Float32Array(h*x*m);for(let C=0;C<m;C++){let T=C%3*2/3-1,D=C>2?0:-1,S=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];w.set(S,M*x*C),b.set(f,p*x*C);let y=[C,C,C,C,C,C];A.set(y,h*x*C)}let O=new _n;O.setAttribute("position",new Re(w,M)),O.setAttribute("uv",new Re(b,p)),O.setAttribute("faceIndex",new Re(A,h)),t.push(O),s>ei&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xo(i,t,e){let n=new sn(i,t,e);return n.texture.mapping=ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ts(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ff(i,t,e){let n=new Float32Array(Pn),s=new V(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function vo(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function yo(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function Ta(){return`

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
	`}function df(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===pr||c===mr,u=c===oi||c===ci;if(l||u){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new vs(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new vs(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ei("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mf(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let M=f.morphAttributes[x];for(let p=0,h=M.length;p<h;p++)t.remove(M[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let x in m){let M=m[x];for(let p=0,h=M.length;p<h;p++)t.update(M[p],i.ARRAY_BUFFER)}}function l(d){let f=[],m=d.index,x=d.attributes.position,M=0;if(m!==null){let w=m.array;M=m.version;for(let b=0,A=w.length;b<A;b+=3){let O=w[b+0],C=w[b+1],T=w[b+2];f.push(O,C,C,T,T,O)}}else if(x!==void 0){let w=x.array;M=x.version;for(let b=0,A=w.length/3-1;b<A;b+=3){let O=b+0,C=b+1,T=b+2;f.push(O,C,C,T,T,O)}}else return;let p=new($o(f)?ps:ds)(f,1);p.version=M;let h=r.get(d);h&&t.remove(h),r.set(d,p)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function gf(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function l(f,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,f*a,x),e.update(m,n,x))}function u(f,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,x);let p=0;for(let h=0;h<x;h++)p+=m[h];e.update(p,n,1)}function d(f,m,x,M){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)l(f[h]/a,m[h],M[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,M,0,x);let h=0;for(let w=0;w<x;w++)h+=m[w]*M[w];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function xf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vf(i,t,e){let n=new WeakMap,s=new ie;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;m===!0&&(b=1),x===!0&&(b=2),M===!0&&(b=3);let A=o.attributes.position.count*b,O=1;A>t.maxTextureSize&&(O=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*O*4*d),T=new us(C,A,O,d);T.type=Ke,T.needsUpdate=!0;let D=b*4;for(let y=0;y<d;y++){let R=p[y],z=h[y],N=w[y],W=A*O*4*y;for(let q=0;q<R.count;q++){let G=q*D;m===!0&&(s.fromBufferAttribute(R,q),C[W+G+0]=s.x,C[W+G+1]=s.y,C[W+G+2]=s.z,C[W+G+3]=0),x===!0&&(s.fromBufferAttribute(z,q),C[W+G+4]=s.x,C[W+G+5]=s.y,C[W+G+6]=s.z,C[W+G+7]=0),M===!0&&(s.fromBufferAttribute(N,q),C[W+G+8]=s.x,C[W+G+9]=s.y,C[W+G+10]=s.z,C[W+G+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new qt(A,O)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yf(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ys=class extends Me{constructor(t,e,n,s,r,a,o,c,l,u=ii){if(u!==ii&&u!==hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ii&&(n=Dn),n===void 0&&u===hi&&(n=li),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ne,this.minFilter=c!==void 0?c:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ic=new Me,Mo=new ys(1,1),sc=new us,rc=new Jr,ac=new gs,Ao=[],So=[],Eo=new Float32Array(16),bo=new Float32Array(9),wo=new Float32Array(4);function mi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ao[s];if(r===void 0&&(r=new Float32Array(s),Ao[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rs(i,t){let e=So[t];e===void 0&&(e=new Int32Array(t),So[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Af(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2fv(this.addr,t),oe(e,t)}}function Sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ae(e,t))return;i.uniform3fv(this.addr,t),oe(e,t)}}function Ef(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4fv(this.addr,t),oe(e,t)}}function bf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;wo.set(n),i.uniformMatrix2fv(this.addr,!1,wo),oe(e,n)}}function wf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;bo.set(n),i.uniformMatrix3fv(this.addr,!1,bo),oe(e,n)}}function Tf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;Eo.set(n),i.uniformMatrix4fv(this.addr,!1,Eo),oe(e,n)}}function Rf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2iv(this.addr,t),oe(e,t)}}function If(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3iv(this.addr,t),oe(e,t)}}function Pf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4iv(this.addr,t),oe(e,t)}}function Lf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Uf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2uiv(this.addr,t),oe(e,t)}}function Df(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3uiv(this.addr,t),oe(e,t)}}function Nf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4uiv(this.addr,t),oe(e,t)}}function Ff(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mo.compareFunction=jo,r=Mo):r=ic,e.setTexture2D(t||r,s)}function _f(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rc,s)}function Bf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ac,s)}function Of(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sc,s)}function zf(i){switch(i){case 5126:return Mf;case 35664:return Af;case 35665:return Sf;case 35666:return Ef;case 35674:return bf;case 35675:return wf;case 35676:return Tf;case 5124:case 35670:return Rf;case 35667:case 35671:return Cf;case 35668:case 35672:return If;case 35669:case 35673:return Pf;case 5125:return Lf;case 36294:return Uf;case 36295:return Df;case 36296:return Nf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ff;case 35679:case 36299:case 36307:return _f;case 35680:case 36300:case 36308:case 36293:return Bf;case 36289:case 36303:case 36311:case 36292:return Of}}function Vf(i,t){i.uniform1fv(this.addr,t)}function Hf(i,t){let e=mi(t,this.size,2);i.uniform2fv(this.addr,e)}function kf(i,t){let e=mi(t,this.size,3);i.uniform3fv(this.addr,e)}function Gf(i,t){let e=mi(t,this.size,4);i.uniform4fv(this.addr,e)}function Wf(i,t){let e=mi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xf(i,t){let e=mi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yf(i,t){let e=mi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qf(i,t){i.uniform1iv(this.addr,t)}function Jf(i,t){i.uniform2iv(this.addr,t)}function Qf(i,t){i.uniform3iv(this.addr,t)}function Zf(i,t){i.uniform4iv(this.addr,t)}function Kf(i,t){i.uniform1uiv(this.addr,t)}function jf(i,t){i.uniform2uiv(this.addr,t)}function $f(i,t){i.uniform3uiv(this.addr,t)}function td(i,t){i.uniform4uiv(this.addr,t)}function ed(i,t,e){let n=this.cache,s=t.length,r=Rs(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ic,r[a])}function nd(i,t,e){let n=this.cache,s=t.length,r=Rs(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rc,r[a])}function id(i,t,e){let n=this.cache,s=t.length,r=Rs(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ac,r[a])}function sd(i,t,e){let n=this.cache,s=t.length,r=Rs(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sc,r[a])}function rd(i){switch(i){case 5126:return Vf;case 35664:return Hf;case 35665:return kf;case 35666:return Gf;case 35674:return Wf;case 35675:return Xf;case 35676:return Yf;case 5124:case 35670:return qf;case 35667:case 35671:return Jf;case 35668:case 35672:return Qf;case 35669:case 35673:return Zf;case 5125:return Kf;case 36294:return jf;case 36295:return $f;case 36296:return td;case 35678:case 36198:case 36298:case 36306:case 35682:return ed;case 35679:case 36299:case 36307:return nd;case 35680:case 36300:case 36308:case 36293:return id;case 36289:case 36303:case 36311:case 36292:return sd}}var $r=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zf(e.type)}},ta=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rd(e.type)}},ea=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},sr=/(\w+)(\])?(\[|\.)?/g;function To(i,t){i.seq.push(t),i.map[t.id]=t}function ad(i,t,e){let n=i.name,s=n.length;for(sr.lastIndex=0;;){let r=sr.exec(n),a=sr.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){To(e,l===void 0?new $r(o,i,t):new ta(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ea(o),To(e,d)),e=d}}}var ri=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ad(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ro(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var od=37297,cd=0;function ld(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Co=new It;function hd(i){zt._getMatrix(Co,zt.workingColorSpace,i);let t=`mat3( ${Co.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case Xt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Io(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ld(i.getShaderSource(t),a)}else return s}function ud(i,t){let e=hd(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fd(i,t){let e;switch(t){case Fc:e="Linear";break;case _c:e="Reinhard";break;case Bc:e="Cineon";break;case Oc:e="ACESFilmic";break;case Vc:e="AgX";break;case Hc:e="Neutral";break;case zc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var es=new V;function dd(){zt.getLuminanceCoefficients(es);let i=es.x.toFixed(4),t=es.y.toFixed(4),e=es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pd(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bi).join(`
`)}function md(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gd(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bi(i){return i!==""}function Po(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lo(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xd=/^[ \t]*#include +<([\w\d./]+)>/gm;function na(i){return i.replace(xd,yd)}var vd=new Map;function yd(i,t){let e=Lt[t];if(e===void 0){let n=vd.get(t);if(n!==void 0)e=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return na(e)}var Md=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uo(i){return i.replace(Md,Ad)}function Ad(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Do(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sd(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Je&&(t="SHADOWMAP_TYPE_VSM"),t}function Ed(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case oi:case ci:t="ENVMAP_TYPE_CUBE";break;case ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bd(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ci&&(t="ENVMAP_MODE_REFRACTION"),t}function wd(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vo:t="ENVMAP_BLENDING_MULTIPLY";break;case Dc:t="ENVMAP_BLENDING_MIX";break;case Nc:t="ENVMAP_BLENDING_ADD";break}return t}function Td(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rd(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Sd(e),l=Ed(e),u=bd(e),d=wd(e),f=Td(e),m=pd(e),x=md(r),M=s.createProgram(),p,h,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bi).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bi).join(`
`),h.length>0&&(h+=`
`)):(p=[Do(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bi).join(`
`),h=[Do(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?Lt.tonemapping_pars_fragment:"",e.toneMapping!==gn?fd("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,ud("linearToOutputTexel",e.outputColorSpace),dd(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bi).join(`
`)),a=na(a),a=Po(a,e),a=Lo(a,e),o=na(o),o=Po(o,e),o=Lo(o,e),a=Uo(a),o=Uo(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let b=w+p+a,A=w+h+o,O=Ro(s,s.VERTEX_SHADER,b),C=Ro(s,s.FRAGMENT_SHADER,A);s.attachShader(M,O),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function T(R){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(M).trim(),N=s.getShaderInfoLog(O).trim(),W=s.getShaderInfoLog(C).trim(),q=!0,G=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,O,C);else{let K=Io(s,O,"vertex"),H=Io(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+K+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||W==="")&&(G=!1);G&&(R.diagnostics={runnable:q,programLog:z,vertexShader:{log:N,prefix:p},fragmentShader:{log:W,prefix:h}})}s.deleteShader(O),s.deleteShader(C),D=new ri(s,M),S=gd(s,M)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,od)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cd++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=C,this}var Cd=0,ia=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sa(t),e.set(t,n)),n}},sa=class{constructor(t){this.id=Cd++,this.code=t,this.usedTimes=0}};function Id(i,t,e,n,s,r,a){let o=new fs,c=new ia,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,y,R,z,N){let W=z.fog,q=N.geometry,G=S.isMeshStandardMaterial?z.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),H=K&&K.mapping===ws?K.image.height:null,nt=x[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=lt!==void 0?lt.length:0,Ut=0;q.morphAttributes.position!==void 0&&(Ut=1),q.morphAttributes.normal!==void 0&&(Ut=2),q.morphAttributes.color!==void 0&&(Ut=3);let Yt,Y,tt,gt;if(nt){let Wt=Oe[nt];Yt=Wt.vertexShader,Y=Wt.fragmentShader}else Yt=S.vertexShader,Y=S.fragmentShader,c.update(S),tt=c.getVertexShaderID(S),gt=c.getFragmentShaderID(S);let st=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Dt=N.isBatchedMesh===!0,te=!!S.map,Bt=!!S.matcap,ne=!!K,U=!!S.aoMap,be=!!S.lightMap,Nt=!!S.bumpMap,Ft=!!S.normalMap,At=!!S.displacementMap,Zt=!!S.emissiveMap,Mt=!!S.metalnessMap,E=!!S.roughnessMap,g=S.anisotropy>0,F=S.clearcoat>0,J=S.dispersion>0,Z=S.iridescence>0,X=S.sheen>0,xt=S.transmission>0,rt=g&&!!S.anisotropyMap,ht=F&&!!S.clearcoatMap,Ot=F&&!!S.clearcoatNormalMap,j=F&&!!S.clearcoatRoughnessMap,ut=Z&&!!S.iridescenceMap,St=Z&&!!S.iridescenceThicknessMap,bt=X&&!!S.sheenColorMap,ft=X&&!!S.sheenRoughnessMap,_t=!!S.specularMap,Pt=!!S.specularColorMap,Jt=!!S.specularIntensityMap,I=xt&&!!S.transmissionMap,it=xt&&!!S.thicknessMap,k=!!S.gradientMap,Q=!!S.alphaMap,ct=S.alphaTest>0,at=!!S.alphaHash,Rt=!!S.extensions,ee=gn;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ee=i.toneMapping);let le={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:Y,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Dt,batchingColor:Dt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:pi,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:Bt,envMap:ne,envMapMode:ne&&K.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:be,bumpMap:Nt,normalMap:Ft,displacementMap:f&&At,emissiveMap:Zt,normalMapObjectSpace:Ft&&S.normalMapType===Yc,normalMapTangentSpace:Ft&&S.normalMapType===Xc,metalnessMap:Mt,roughnessMap:E,anisotropy:g,anisotropyMap:rt,clearcoat:F,clearcoatMap:ht,clearcoatNormalMap:Ot,clearcoatRoughnessMap:j,dispersion:J,iridescence:Z,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:X,sheenColorMap:bt,sheenRoughnessMap:ft,specularMap:_t,specularColorMap:Pt,specularIntensityMap:Jt,transmission:xt,transmissionMap:I,thicknessMap:it,gradientMap:k,opaque:S.transparent===!1&&S.blending===ni&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:ct,alphaHash:at,combine:S.combine,mapUv:te&&M(S.map.channel),aoMapUv:U&&M(S.aoMap.channel),lightMapUv:be&&M(S.lightMap.channel),bumpMapUv:Nt&&M(S.bumpMap.channel),normalMapUv:Ft&&M(S.normalMap.channel),displacementMapUv:At&&M(S.displacementMap.channel),emissiveMapUv:Zt&&M(S.emissiveMap.channel),metalnessMapUv:Mt&&M(S.metalnessMap.channel),roughnessMapUv:E&&M(S.roughnessMap.channel),anisotropyMapUv:rt&&M(S.anisotropyMap.channel),clearcoatMapUv:ht&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:St&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&M(S.sheenRoughnessMap.channel),specularMapUv:_t&&M(S.specularMap.channel),specularColorMapUv:Pt&&M(S.specularColorMap.channel),specularIntensityMapUv:Jt&&M(S.specularIntensityMap.channel),transmissionMapUv:I&&M(S.transmissionMap.channel),thicknessMapUv:it&&M(S.thicknessMap.channel),alphaMapUv:Q&&M(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ft||g),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(te||Q),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Et,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&zt.getTransfer(S.map.colorSpace)===Xt,decodeVideoTextureEmissive:Zt&&S.emissiveMap.isVideoTexture===!0&&zt.getTransfer(S.emissiveMap.colorSpace)===Xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ze,flipSided:S.side===ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function h(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(y,S),b(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function A(S){let y=x[S.type],R;if(y){let z=Oe[y];R=vl.clone(z.uniforms)}else R=S.uniforms;return R}function O(S,y){let R;for(let z=0,N=u.length;z<N;z++){let W=u[z];if(W.cacheKey===y){R=W,++R.usedTimes;break}}return R===void 0&&(R=new Rd(i,y,S,r),u.push(R)),R}function C(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:A,acquireProgram:O,releaseProgram:C,releaseShaderCache:T,programs:u,dispose:D}}function Pd(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ld(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function No(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fo(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,m,x,M,p){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:x,renderOrder:d.renderOrder,z:M,group:p},i[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=x,h.renderOrder=d.renderOrder,h.z=M,h.group=p),t++,h}function o(d,f,m,x,M,p){let h=a(d,f,m,x,M,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function c(d,f,m,x,M,p){let h=a(d,f,m,x,M,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function l(d,f){e.length>1&&e.sort(d||Ld),n.length>1&&n.sort(f||No),s.length>1&&s.sort(f||No)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Ud(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fo,i.set(n,[a])):s>=r.length?(a=new Fo,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dd(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Gt};break;case"SpotLight":e={position:new V,direction:new V,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Nd(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fd=0;function _d(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bd(i){let t=new Dd,e=Nd(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new re,a=new re;function o(l){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,x=0,M=0,p=0,h=0,w=0,b=0,A=0,O=0,C=0,T=0;l.sort(_d);for(let S=0,y=l.length;S<y;S++){let R=l[S],z=R.color,N=R.intensity,W=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=z.r*N,d+=z.g*N,f+=z.b*N;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],N);T++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,H=e.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=G,m++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(z).multiplyScalar(N),G.distance=W,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[M]=G;let K=R.shadow;if(R.map&&(n.spotLightMap[O]=R.map,O++,K.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[M]=K.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[M]=H,n.spotShadowMap[M]=q,A++}M++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(z).multiplyScalar(N),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=G,p++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let K=R.shadow,H=e.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=R.shadow.matrix,b++}n.point[x]=G,x++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(N),G.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[h]=G,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==m||D.pointLength!==x||D.spotLength!==M||D.rectAreaLength!==p||D.hemiLength!==h||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==A||D.numSpotMaps!==O||D.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=p,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=A+O-C,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,D.directionalLength=m,D.pointLength=x,D.spotLength=M,D.rectAreaLength=p,D.hemiLength=h,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=A,D.numSpotMaps=O,D.numLightProbes=T,n.version=Fd++)}function c(l,u){let d=0,f=0,m=0,x=0,M=0,p=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let b=l[h];if(b.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(b.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=n.hemi[M];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),M++}}}return{setup:o,setupView:c,state:n}}function _o(i){let t=new Bd(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Od(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _o(i),t.set(s,[o])):r>=a.length?(o=new _o(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ra=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vd=`uniform sampler2D shadow_pass;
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
}`;function Hd(i,t,e){let n=new xs,s=new qt,r=new qt,a=new ie,o=new ra({depthPacking:Wc}),c=new aa,l={},u=e.maxTextureSize,d={[xn]:ye,[ye]:xn,[Ze]:Ze},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:zd,fragmentShader:Vd}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new _n;x.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ve(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let h=this.type;this.render=function(C,T,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(mn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=h!==Je&&this.type===Je,W=h===Je&&this.type!==Je;for(let q=0,G=C.length;q<G;q++){let K=C[q],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let nt=H.getFrameExtents();if(s.multiply(nt),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y)),H.map===null||N===!0||W===!0){let yt=this.type!==Je?{minFilter:Ne,magFilter:Ne}:{};H.map!==null&&H.map.dispose(),H.map=new sn(s.x,s.y,yt),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let lt=H.getViewportCount();for(let yt=0;yt<lt;yt++){let Ut=H.getViewport(yt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),z.viewport(a),H.updateMatrices(K,yt),n=H.getFrustum(),A(T,D,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Je&&w(H,D),H.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(S,y,R)};function w(C,T){let D=t.update(M);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new sn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,D,f,M,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,D,m,M,null)}function b(C,T,D,S){let y=null,R=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let z=y.uuid,N=T.uuid,W=l[z];W===void 0&&(W={},l[z]=W);let q=W[N];q===void 0&&(q=y.clone(),W[N]=q,T.addEventListener("dispose",O)),y=q}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Je?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=i.properties.get(y);z.light=D}return y}function A(C,T,D,S,y){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Je)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let N=t.update(C),W=C.material;if(Array.isArray(W)){let q=N.groups;for(let G=0,K=q.length;G<K;G++){let H=q[G],nt=W[H.materialIndex];if(nt&&nt.visible){let lt=b(C,nt,S,y);C.onBeforeShadow(i,C,T,D,N,lt,H),i.renderBufferDirect(D,null,N,lt,C,H),C.onAfterShadow(i,C,T,D,N,lt,H)}}}else if(W.visible){let q=b(C,W,S,y);C.onBeforeShadow(i,C,T,D,N,q,null),i.renderBufferDirect(D,null,N,q,C,null),C.onAfterShadow(i,C,T,D,N,q,null)}}let z=C.children;for(let N=0,W=z.length;N<W;N++)A(z[N],T,D,S,y)}function O(C){C.target.removeEventListener("dispose",O);for(let D in l){let S=l[D],y=C.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var kd={[or]:cr,[lr]:fr,[hr]:dr,[ai]:ur,[cr]:or,[fr]:lr,[dr]:hr,[ur]:ai};function Gd(i,t){function e(){let I=!1,it=new ie,k=null,Q=new ie(0,0,0,0);return{setMask:function(ct){k!==ct&&!I&&(i.colorMask(ct,ct,ct,ct),k=ct)},setLocked:function(ct){I=ct},setClear:function(ct,at,Rt,ee,le){le===!0&&(ct*=ee,at*=ee,Rt*=ee),it.set(ct,at,Rt,ee),Q.equals(it)===!1&&(i.clearColor(ct,at,Rt,ee),Q.copy(it))},reset:function(){I=!1,k=null,Q.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,k=null,Q=null,ct=null;return{setReversed:function(at){if(it!==at){let Rt=t.get("EXT_clip_control");it?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let ee=ct;ct=null,this.setClear(ee)}it=at},getReversed:function(){return it},setTest:function(at){at?st(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(at){k!==at&&!I&&(i.depthMask(at),k=at)},setFunc:function(at){if(it&&(at=kd[at]),Q!==at){switch(at){case or:i.depthFunc(i.NEVER);break;case cr:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case ai:i.depthFunc(i.LEQUAL);break;case hr:i.depthFunc(i.EQUAL);break;case ur:i.depthFunc(i.GEQUAL);break;case fr:i.depthFunc(i.GREATER);break;case dr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=at}},setLocked:function(at){I=at},setClear:function(at){ct!==at&&(it&&(at=1-at),i.clearDepth(at),ct=at)},reset:function(){I=!1,k=null,Q=null,ct=null,it=!1}}}function s(){let I=!1,it=null,k=null,Q=null,ct=null,at=null,Rt=null,ee=null,le=null;return{setTest:function(Wt){I||(Wt?st(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Wt){it!==Wt&&!I&&(i.stencilMask(Wt),it=Wt)},setFunc:function(Wt,Ce,He){(k!==Wt||Q!==Ce||ct!==He)&&(i.stencilFunc(Wt,Ce,He),k=Wt,Q=Ce,ct=He)},setOp:function(Wt,Ce,He){(at!==Wt||Rt!==Ce||ee!==He)&&(i.stencilOp(Wt,Ce,He),at=Wt,Rt=Ce,ee=He)},setLocked:function(Wt){I=Wt},setClear:function(Wt){le!==Wt&&(i.clearStencil(Wt),le=Wt)},reset:function(){I=!1,it=null,k=null,Q=null,ct=null,at=null,Rt=null,ee=null,le=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,m=[],x=null,M=!1,p=null,h=null,w=null,b=null,A=null,O=null,C=null,T=new Gt(0,0,0),D=0,S=!1,y=null,R=null,z=null,N=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=K>=2);let nt=null,lt={},yt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Yt=new ie().fromArray(yt),Y=new ie().fromArray(Ut);function tt(I,it,k,Q){let ct=new Uint8Array(4),at=i.createTexture();i.bindTexture(I,at),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<k;Rt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(it+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return at}let gt={};gt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(ai),Nt(!1),Ft(Ba),st(i.CULL_FACE),U(mn);function st(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Et(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Tt(I,it){return d[I]!==it?(i.bindFramebuffer(I,it),d[I]=it,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Dt(I,it){let k=m,Q=!1;if(I){k=f.get(it),k===void 0&&(k=[],f.set(it,k));let ct=I.textures;if(k.length!==ct.length||k[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Rt=ct.length;at<Rt;at++)k[at]=i.COLOR_ATTACHMENT0+at;k.length=ct.length,Q=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Q=!0);Q&&i.drawBuffers(k)}function te(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let Bt={[Cn]:i.FUNC_ADD,[gc]:i.FUNC_SUBTRACT,[xc]:i.FUNC_REVERSE_SUBTRACT};Bt[vc]=i.MIN,Bt[yc]=i.MAX;let ne={[Mc]:i.ZERO,[Ac]:i.ONE,[Sc]:i.SRC_COLOR,[rr]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Tc]:i.DST_COLOR,[bc]:i.DST_ALPHA,[Ec]:i.ONE_MINUS_SRC_COLOR,[ar]:i.ONE_MINUS_SRC_ALPHA,[Rc]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Ic]:i.CONSTANT_COLOR,[Pc]:i.ONE_MINUS_CONSTANT_COLOR,[Lc]:i.CONSTANT_ALPHA,[Uc]:i.ONE_MINUS_CONSTANT_ALPHA};function U(I,it,k,Q,ct,at,Rt,ee,le,Wt){if(I===mn){M===!0&&(Et(i.BLEND),M=!1);return}if(M===!1&&(st(i.BLEND),M=!0),I!==mc){if(I!==p||Wt!==S){if((h!==Cn||A!==Cn)&&(i.blendEquation(i.FUNC_ADD),h=Cn,A=Cn),Wt)switch(I){case ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oa:i.blendFunc(i.ONE,i.ONE);break;case za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Va:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Va:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,b=null,O=null,C=null,T.set(0,0,0),D=0,p=I,S=Wt}return}ct=ct||it,at=at||k,Rt=Rt||Q,(it!==h||ct!==A)&&(i.blendEquationSeparate(Bt[it],Bt[ct]),h=it,A=ct),(k!==w||Q!==b||at!==O||Rt!==C)&&(i.blendFuncSeparate(ne[k],ne[Q],ne[at],ne[Rt]),w=k,b=Q,O=at,C=Rt),(ee.equals(T)===!1||le!==D)&&(i.blendColor(ee.r,ee.g,ee.b,le),T.copy(ee),D=le),p=I,S=!1}function be(I,it){I.side===Ze?Et(i.CULL_FACE):st(i.CULL_FACE);let k=I.side===ye;it&&(k=!k),Nt(k),I.blending===ni&&I.transparent===!1?U(mn):U(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Q=I.stencilWrite;o.setTest(Q),Q&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Zt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function Ft(I){I!==fc?(st(i.CULL_FACE),I!==R&&(I===Ba?i.cullFace(i.BACK):I===dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),R=I}function At(I){I!==z&&(G&&i.lineWidth(I),z=I)}function Zt(I,it,k){I?(st(i.POLYGON_OFFSET_FILL),(N!==it||W!==k)&&(i.polygonOffset(it,k),N=it,W=k)):Et(i.POLYGON_OFFSET_FILL)}function Mt(I){I?st(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+q-1),nt!==I&&(i.activeTexture(I),nt=I)}function g(I,it,k){k===void 0&&(nt===null?k=i.TEXTURE0+q-1:k=nt);let Q=lt[k];Q===void 0&&(Q={type:void 0,texture:void 0},lt[k]=Q),(Q.type!==I||Q.texture!==it)&&(nt!==k&&(i.activeTexture(k),nt=k),i.bindTexture(I,it||gt[I]),Q.type=I,Q.texture=it)}function F(){let I=lt[nt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(I){Yt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Yt.copy(I))}function ft(I){Y.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function _t(I,it){let k=l.get(it);k===void 0&&(k=new WeakMap,l.set(it,k));let Q=k.get(I);Q===void 0&&(Q=i.getUniformBlockIndex(it,I.name),k.set(I,Q))}function Pt(I,it){let Q=l.get(it).get(I);c.get(it)!==Q&&(i.uniformBlockBinding(it,Q,I.__bindingPointIndex),c.set(it,Q))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,lt={},d={},f=new WeakMap,m=[],x=null,M=!1,p=null,h=null,w=null,b=null,A=null,O=null,C=null,T=new Gt(0,0,0),D=0,S=!1,y=null,R=null,z=null,N=null,W=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Et,bindFramebuffer:Tt,drawBuffers:Dt,useProgram:te,setBlending:U,setMaterial:be,setFlipSided:Nt,setCullFace:Ft,setLineWidth:At,setPolygonOffset:Zt,setScissorTest:Mt,activeTexture:E,bindTexture:g,unbindTexture:F,compressedTexImage2D:J,compressedTexImage3D:Z,texImage2D:ut,texImage3D:St,updateUBOMapping:_t,uniformBlockBinding:Pt,texStorage2D:Ot,texStorage3D:j,texSubImage2D:X,texSubImage3D:xt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:bt,viewport:ft,reset:Jt}}function Bo(i,t,e,n){let s=Wd(n);switch(e){case Xo:return i*t;case qo:return i*t;case Jo:return i*t*2;case Qo:return i*t/s.components*s.byteLength;case Ea:return i*t/s.components*s.byteLength;case Zo:return i*t*2/s.components*s.byteLength;case ba:return i*t*2/s.components*s.byteLength;case Yo:return i*t*3/s.components*s.byteLength;case De:return i*t*4/s.components*s.byteLength;case wa:return i*t*4/s.components*s.byteLength;case is:case ss:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rs:case as:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yr:case Ar:return Math.max(i,16)*Math.max(t,8)/4;case vr:case Mr:return Math.max(i,8)*Math.max(t,8)/2;case Sr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _r:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Br:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Or:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case os:case zr:case Vr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ko:case Hr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case Gr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wd(i){switch(i){case nn:case ko:return{byteLength:1,components:1};case Ti:case Go:case Li:return{byteLength:2,components:1};case Aa:case Sa:return{byteLength:2,components:4};case Dn:case Ma:case Ke:return{byteLength:4,components:1};case Wo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xd(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,g){return m?new OffscreenCanvas(E,g):Ri("canvas")}function M(E,g,F){let J=1,Z=Mt(E);if((Z.width>F||Z.height>F)&&(J=F/Math.max(Z.width,Z.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor(J*Z.width),xt=Math.floor(J*Z.height);d===void 0&&(d=x(X,xt));let rt=g?x(X,xt):d;return rt.width=X,rt.height=xt,rt.getContext("2d").drawImage(E,0,0,X,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+xt+")."),rt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function p(E){return E.generateMipmaps}function h(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,g,F,J,Z=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=g;if(g===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),g===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),g===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),g===i.RGBA){let xt=Z?Ts:zt.getTransfer(J);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=xt===Xt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function A(E,g){let F;return E?g===null||g===Dn||g===li?F=i.DEPTH24_STENCIL8:g===Ke?F=i.DEPTH32F_STENCIL8:g===Ti&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Dn||g===li?F=i.DEPTH_COMPONENT24:g===Ke?F=i.DEPTH_COMPONENT32F:g===Ti&&(F=i.DEPTH_COMPONENT16),F}function O(E,g){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ne&&E.minFilter!==ze?Math.log2(Math.max(g.width,g.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?g.mipmaps.length:1}function C(E){let g=E.target;g.removeEventListener("dispose",C),D(g),g.isVideoTexture&&u.delete(g)}function T(E){let g=E.target;g.removeEventListener("dispose",T),y(g)}function D(E){let g=n.get(E);if(g.__webglInit===void 0)return;let F=E.source,J=f.get(F);if(J){let Z=J[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(E),Object.keys(J).length===0&&f.delete(F)}n.remove(E)}function S(E){let g=n.get(E);i.deleteTexture(g.__webglTexture);let F=E.source,J=f.get(F);delete J[g.__cacheKey],a.memory.textures--}function y(E){let g=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(g.__webglFramebuffer[J]))for(let Z=0;Z<g.__webglFramebuffer[J].length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[J][Z]);else i.deleteFramebuffer(g.__webglFramebuffer[J]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[J])}else{if(Array.isArray(g.__webglFramebuffer))for(let J=0;J<g.__webglFramebuffer.length;J++)i.deleteFramebuffer(g.__webglFramebuffer[J]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let J=0;J<g.__webglColorRenderbuffer.length;J++)g.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[J]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=E.textures;for(let J=0,Z=F.length;J<Z;J++){let X=n.get(F[J]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[J])}n.remove(E)}let R=0;function z(){R=0}function N(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function W(E){let g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function q(E,g){let F=n.get(E);if(E.isVideoTexture&&At(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,E,g);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function G(E,g){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Y(F,E,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function K(E,g){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Y(F,E,g);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function H(E,g){let F=n.get(E);if(E.version>0&&F.__version!==E.version){tt(F,E,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let nt={[gr]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},lt={[Ne]:i.NEAREST,[kc]:i.NEAREST_MIPMAP_NEAREST,[Fi]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[Is]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},yt={[qc]:i.NEVER,[$c]:i.ALWAYS,[Jc]:i.LESS,[jo]:i.LEQUAL,[Qc]:i.EQUAL,[jc]:i.GEQUAL,[Zc]:i.GREATER,[Kc]:i.NOTEQUAL};function Ut(E,g){if(g.type===Ke&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===ze||g.magFilter===Is||g.magFilter===Fi||g.magFilter===Un||g.minFilter===ze||g.minFilter===Is||g.minFilter===Fi||g.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,nt[g.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,nt[g.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,nt[g.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,lt[g.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,lt[g.minFilter]),g.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,yt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ne||g.minFilter!==Fi&&g.minFilter!==Un||g.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Yt(E,g){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,g.addEventListener("dispose",C));let J=g.source,Z=f.get(J);Z===void 0&&(Z={},f.set(J,Z));let X=W(g);if(X!==E.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[X].usedTimes++;let xt=Z[E.__cacheKey];xt!==void 0&&(Z[E.__cacheKey].usedTimes--,xt.usedTimes===0&&S(g)),E.__cacheKey=X,E.__webglTexture=Z[X].texture}return F}function Y(E,g,F){let J=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(J=i.TEXTURE_3D);let Z=Yt(E,g),X=g.source;e.bindTexture(J,E.__webglTexture,i.TEXTURE0+F);let xt=n.get(X);if(X.version!==xt.__version||Z===!0){e.activeTexture(i.TEXTURE0+F);let rt=zt.getPrimaries(zt.workingColorSpace),ht=g.colorSpace===pn?null:zt.getPrimaries(g.colorSpace),Ot=g.colorSpace===pn||rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let j=M(g.image,!1,s.maxTextureSize);j=Zt(g,j);let ut=r.convert(g.format,g.colorSpace),St=r.convert(g.type),bt=b(g.internalFormat,ut,St,g.colorSpace,g.isVideoTexture);Ut(J,g);let ft,_t=g.mipmaps,Pt=g.isVideoTexture!==!0,Jt=xt.__version===void 0||Z===!0,I=X.dataReady,it=O(g,j);if(g.isDepthTexture)bt=A(g.format===hi,g.type),Jt&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,bt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,bt,j.width,j.height,0,ut,St,null));else if(g.isDataTexture)if(_t.length>0){Pt&&Jt&&e.texStorage2D(i.TEXTURE_2D,it,bt,_t[0].width,_t[0].height);for(let k=0,Q=_t.length;k<Q;k++)ft=_t[k],Pt?I&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ft.width,ft.height,ut,St,ft.data):e.texImage2D(i.TEXTURE_2D,k,bt,ft.width,ft.height,0,ut,St,ft.data);g.generateMipmaps=!1}else Pt?(Jt&&e.texStorage2D(i.TEXTURE_2D,it,bt,j.width,j.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,ut,St,j.data)):e.texImage2D(i.TEXTURE_2D,0,bt,j.width,j.height,0,ut,St,j.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Pt&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,bt,_t[0].width,_t[0].height,j.depth);for(let k=0,Q=_t.length;k<Q;k++)if(ft=_t[k],g.format!==De)if(ut!==null)if(Pt){if(I)if(g.layerUpdates.size>0){let ct=Bo(ft.width,ft.height,g.format,g.type);for(let at of g.layerUpdates){let Rt=ft.data.subarray(at*ct/ft.data.BYTES_PER_ELEMENT,(at+1)*ct/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,at,ft.width,ft.height,1,ut,Rt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,j.depth,ut,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,bt,ft.width,ft.height,j.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,j.depth,ut,St,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,bt,ft.width,ft.height,j.depth,0,ut,St,ft.data)}else{Pt&&Jt&&e.texStorage2D(i.TEXTURE_2D,it,bt,_t[0].width,_t[0].height);for(let k=0,Q=_t.length;k<Q;k++)ft=_t[k],g.format!==De?ut!==null?Pt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,ft.width,ft.height,ut,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,k,bt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?I&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ft.width,ft.height,ut,St,ft.data):e.texImage2D(i.TEXTURE_2D,k,bt,ft.width,ft.height,0,ut,St,ft.data)}else if(g.isDataArrayTexture)if(Pt){if(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,bt,j.width,j.height,j.depth),I)if(g.layerUpdates.size>0){let k=Bo(j.width,j.height,g.format,g.type);for(let Q of g.layerUpdates){let ct=j.data.subarray(Q*k/j.data.BYTES_PER_ELEMENT,(Q+1)*k/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,j.width,j.height,1,ut,St,ct)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ut,St,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,j.width,j.height,j.depth,0,ut,St,j.data);else if(g.isData3DTexture)Pt?(Jt&&e.texStorage3D(i.TEXTURE_3D,it,bt,j.width,j.height,j.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ut,St,j.data)):e.texImage3D(i.TEXTURE_3D,0,bt,j.width,j.height,j.depth,0,ut,St,j.data);else if(g.isFramebufferTexture){if(Jt)if(Pt)e.texStorage2D(i.TEXTURE_2D,it,bt,j.width,j.height);else{let k=j.width,Q=j.height;for(let ct=0;ct<it;ct++)e.texImage2D(i.TEXTURE_2D,ct,bt,k,Q,0,ut,St,null),k>>=1,Q>>=1}}else if(_t.length>0){if(Pt&&Jt){let k=Mt(_t[0]);e.texStorage2D(i.TEXTURE_2D,it,bt,k.width,k.height)}for(let k=0,Q=_t.length;k<Q;k++)ft=_t[k],Pt?I&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ut,St,ft):e.texImage2D(i.TEXTURE_2D,k,bt,ut,St,ft);g.generateMipmaps=!1}else if(Pt){if(Jt){let k=Mt(j);e.texStorage2D(i.TEXTURE_2D,it,bt,k.width,k.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,St,j)}else e.texImage2D(i.TEXTURE_2D,0,bt,ut,St,j);p(g)&&h(J),xt.__version=X.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function tt(E,g,F){if(g.image.length!==6)return;let J=Yt(E,g),Z=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let X=n.get(Z);if(Z.version!==X.__version||J===!0){e.activeTexture(i.TEXTURE0+F);let xt=zt.getPrimaries(zt.workingColorSpace),rt=g.colorSpace===pn?null:zt.getPrimaries(g.colorSpace),ht=g.colorSpace===pn||xt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ot=g.isCompressedTexture||g.image[0].isCompressedTexture,j=g.image[0]&&g.image[0].isDataTexture,ut=[];for(let Q=0;Q<6;Q++)!Ot&&!j?ut[Q]=M(g.image[Q],!0,s.maxCubemapSize):ut[Q]=j?g.image[Q].image:g.image[Q],ut[Q]=Zt(g,ut[Q]);let St=ut[0],bt=r.convert(g.format,g.colorSpace),ft=r.convert(g.type),_t=b(g.internalFormat,bt,ft,g.colorSpace),Pt=g.isVideoTexture!==!0,Jt=X.__version===void 0||J===!0,I=Z.dataReady,it=O(g,St);Ut(i.TEXTURE_CUBE_MAP,g);let k;if(Ot){Pt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,_t,St.width,St.height);for(let Q=0;Q<6;Q++){k=ut[Q].mipmaps;for(let ct=0;ct<k.length;ct++){let at=k[ct];g.format!==De?bt!==null?Pt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,0,0,at.width,at.height,bt,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,_t,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,0,0,at.width,at.height,bt,ft,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,_t,at.width,at.height,0,bt,ft,at.data)}}}else{if(k=g.mipmaps,Pt&&Jt){k.length>0&&it++;let Q=Mt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,_t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(j){Pt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ut[Q].width,ut[Q].height,bt,ft,ut[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_t,ut[Q].width,ut[Q].height,0,bt,ft,ut[Q].data);for(let ct=0;ct<k.length;ct++){let Rt=k[ct].image[Q].image;Pt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,0,0,Rt.width,Rt.height,bt,ft,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,_t,Rt.width,Rt.height,0,bt,ft,Rt.data)}}else{Pt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt,ft,ut[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_t,bt,ft,ut[Q]);for(let ct=0;ct<k.length;ct++){let at=k[ct];Pt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,0,0,bt,ft,at.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,_t,bt,ft,at.image[Q])}}}p(g)&&h(i.TEXTURE_CUBE_MAP),X.__version=Z.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function gt(E,g,F,J,Z,X){let xt=r.convert(F.format,F.colorSpace),rt=r.convert(F.type),ht=b(F.internalFormat,xt,rt,F.colorSpace),Ot=n.get(g),j=n.get(F);if(j.__renderTarget=g,!Ot.__hasExternalTextures){let ut=Math.max(1,g.width>>X),St=Math.max(1,g.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,ht,ut,St,g.depth,0,xt,rt,null):e.texImage2D(Z,X,ht,ut,St,0,xt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Ft(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Z,j.__webglTexture,0,Nt(g)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Z,j.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(E,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),g.depthBuffer){let J=g.depthTexture,Z=J&&J.isDepthTexture?J.type:null,X=A(g.stencilBuffer,Z),xt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Nt(g);Ft(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,X,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,X,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,X,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,E)}else{let J=g.textures;for(let Z=0;Z<J.length;Z++){let X=J[Z],xt=r.convert(X.format,X.colorSpace),rt=r.convert(X.type),ht=b(X.internalFormat,xt,rt,X.colorSpace),Ot=Nt(g);F&&Ft(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ht,g.width,g.height):Ft(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,ht,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ht,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(E,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(g.depthTexture);J.__renderTarget=g,(!J.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),q(g.depthTexture,0);let Z=J.__webglTexture,X=Nt(g);if(g.depthTexture.format===ii)Ft(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(g.depthTexture.format===hi)Ft(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Tt(E){let g=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),J){let Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,J.removeEventListener("dispose",Z)};J.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=J}if(E.depthTexture&&!g.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Et(g.__webglFramebuffer,E)}else if(F){g.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[J]),g.__webglDepthbuffer[J]===void 0)g.__webglDepthbuffer[J]=i.createRenderbuffer(),st(g.__webglDepthbuffer[J],E,!1);else{let Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),st(g.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(E,g,F){let J=n.get(E);g!==void 0&&gt(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Tt(E)}function te(E){let g=E.texture,F=n.get(E),J=n.get(g);E.addEventListener("dispose",T);let Z=E.textures,X=E.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=g.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[rt]=[];for(let ht=0;ht<g.mipmaps.length;ht++)F.__webglFramebuffer[rt][ht]=i.createFramebuffer()}else F.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let rt=0;rt<g.mipmaps.length;rt++)F.__webglFramebuffer[rt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(xt)for(let rt=0,ht=Z.length;rt<ht;rt++){let Ot=n.get(Z[rt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ft(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){let ht=Z[rt];F.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[rt]);let Ot=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),ut=b(ht.internalFormat,Ot,j,ht.colorSpace,E.isXRRenderTarget===!0),St=Nt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,F.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),st(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,g);for(let rt=0;rt<6;rt++)if(g.mipmaps&&g.mipmaps.length>0)for(let ht=0;ht<g.mipmaps.length;ht++)gt(F.__webglFramebuffer[rt][ht],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else gt(F.__webglFramebuffer[rt],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);p(g)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let rt=0,ht=Z.length;rt<ht;rt++){let Ot=Z[rt],j=n.get(Ot);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),Ut(i.TEXTURE_2D,Ot),gt(F.__webglFramebuffer,E,Ot,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),p(Ot)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(rt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,J.__webglTexture),Ut(rt,g),g.mipmaps&&g.mipmaps.length>0)for(let ht=0;ht<g.mipmaps.length;ht++)gt(F.__webglFramebuffer[ht],E,g,i.COLOR_ATTACHMENT0,rt,ht);else gt(F.__webglFramebuffer,E,g,i.COLOR_ATTACHMENT0,rt,0);p(g)&&h(rt),e.unbindTexture()}E.depthBuffer&&Tt(E)}function Bt(E){let g=E.textures;for(let F=0,J=g.length;F<J;F++){let Z=g[F];if(p(Z)){let X=w(E),xt=n.get(Z).__webglTexture;e.bindTexture(X,xt),h(X),e.unbindTexture()}}}let ne=[],U=[];function be(E){if(E.samples>0){if(Ft(E)===!1){let g=E.textures,F=E.width,J=E.height,Z=i.COLOR_BUFFER_BIT,X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(E),rt=g.length>1;if(rt)for(let ht=0;ht<g.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ht=0;ht<g.length;ht++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let Ot=n.get(g[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,F,J,0,0,F,J,Z,i.NEAREST),c===!0&&(ne.length=0,U.length=0,ne.push(i.COLOR_ATTACHMENT0+ht),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ne.push(X),U.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<g.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let Ot=n.get(g[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let g=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Nt(E){return Math.min(s.maxSamples,E.samples)}function Ft(E){let g=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function At(E){let g=a.render.frame;u.get(E)!==g&&(u.set(E,g),E.update())}function Zt(E,g){let F=E.colorSpace,J=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==pi&&F!==pn&&(zt.getTransfer(F)===Xt?(J!==De||Z!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),g}function Mt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Dt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Ft}function Yd(i,t){function e(n,s=pn){let r,a=zt.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ko)return i.BYTE;if(n===Go)return i.SHORT;if(n===Ti)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===Xo)return i.ALPHA;if(n===Yo)return i.RGB;if(n===De)return i.RGBA;if(n===qo)return i.LUMINANCE;if(n===Jo)return i.LUMINANCE_ALPHA;if(n===ii)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===Zo)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===is||n===ss||n===rs||n===as)if(a===Xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===as)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ss)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===as)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vr||n===yr||n===Mr||n===Ar)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ar)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sr||n===Er||n===br)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sr||n===Er)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===br)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wr||n===Tr||n===Rr||n===Cr||n===Ir||n===Pr||n===Lr||n===Ur||n===Dr||n===Nr||n===Fr||n===_r||n===Br||n===Or)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ir)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ur)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_r)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Br)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Or)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===os||n===zr||n===Vr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===os)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===Hr||n===kr||n===Gr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===os)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var oa=class extends pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$e=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),h=this._getHandJoint(l,M);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qd=`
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

}`,ca=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Me,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:Jd,fragmentShader:Qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},la=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,m=null,x=null,M=new ca,p=e.getContextAttributes(),h=null,w=null,b=[],A=[],O=new qt,C=null,T=new pe;T.viewport=new ie;let D=new pe;D.viewport=new ie;let S=[T,D],y=new oa,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=b[Y];return tt===void 0&&(tt=new wi,b[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=b[Y];return tt===void 0&&(tt=new wi,b[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=b[Y];return tt===void 0&&(tt=new wi,b[Y]=tt),tt.getHandSpace()};function N(Y){let tt=A.indexOf(Y.inputSource);if(tt===-1)return;let gt=b[tt];gt!==void 0&&(gt.update(Y.inputSource,Y.frame,l||a),gt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<b.length;Y++){let tt=A[Y];tt!==null&&(A[Y]=null,b[Y].disconnect(tt))}R=null,z=null,M.reset(),t.setRenderTarget(h),m=null,f=null,d=null,s=null,w=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new sn(m.framebufferWidth,m.framebufferHeight,{format:De,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,gt=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?hi:ii,gt=p.stencil?li:Dn);let Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new sn(f.textureWidth,f.textureHeight,{format:De,type:nn,depthTexture:new ys(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function q(Y){for(let tt=0;tt<Y.removed.length;tt++){let gt=Y.removed[tt],st=A.indexOf(gt);st>=0&&(A[st]=null,b[st].disconnect(gt))}for(let tt=0;tt<Y.added.length;tt++){let gt=Y.added[tt],st=A.indexOf(gt);if(st===-1){for(let Tt=0;Tt<b.length;Tt++)if(Tt>=A.length){A.push(gt),st=Tt;break}else if(A[Tt]===null){A[Tt]=gt,st=Tt;break}if(st===-1)break}let Et=b[st];Et&&Et.connect(gt)}}let G=new V,K=new V;function H(Y,tt,gt){G.setFromMatrixPosition(tt.matrixWorld),K.setFromMatrixPosition(gt.matrixWorld);let st=G.distanceTo(K),Et=tt.projectionMatrix.elements,Tt=gt.projectionMatrix.elements,Dt=Et[14]/(Et[10]-1),te=Et[14]/(Et[10]+1),Bt=(Et[9]+1)/Et[5],ne=(Et[9]-1)/Et[5],U=(Et[8]-1)/Et[0],be=(Tt[8]+1)/Tt[0],Nt=Dt*U,Ft=Dt*be,At=st/(-U+be),Zt=At*-U;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Zt),Y.translateZ(At),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Mt=Dt+At,E=te+At,g=Nt-Zt,F=Ft+(st-Zt),J=Bt*te/E*Mt,Z=ne*te/E*Mt;Y.projectionMatrix.makePerspective(g,F,J,Z,Mt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function nt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,gt=Y.far;M.texture!==null&&(M.depthNear>0&&(tt=M.depthNear),M.depthFar>0&&(gt=M.depthFar)),y.near=D.near=T.near=tt,y.far=D.far=T.far=gt,(R!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,z=y.far),T.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,y.layers.mask=T.layers.mask|D.layers.mask;let st=Y.parent,Et=y.cameras;nt(y,st);for(let Tt=0;Tt<Et.length;Tt++)nt(Et[Tt],st);Et.length===2?H(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),lt(Y,y,st)};function lt(Y,tt,gt){gt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(gt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let yt=null;function Ut(Y,tt){if(u=tt.getViewerPose(l||a),x=tt,u!==null){let gt=u.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let st=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Tt=0;Tt<gt.length;Tt++){let Dt=gt[Tt],te=null;if(m!==null)te=m.getViewport(Dt);else{let ne=d.getViewSubImage(f,Dt);te=ne.viewport,Tt===0&&(t.setRenderTargetTextures(w,ne.colorTexture,f.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(w))}let Bt=S[Tt];Bt===void 0&&(Bt=new pe,Bt.layers.enable(Tt),Bt.viewport=new ie,S[Tt]=Bt),Bt.matrix.fromArray(Dt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Dt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(te.x,te.y,te.width,te.height),Tt===0&&(y.matrix.copy(Bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Bt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Tt=d.getDepthInformation(gt[0]);Tt&&Tt.isValid&&Tt.texture&&M.init(t,Tt,s.renderState)}}for(let gt=0;gt<b.length;gt++){let st=A[gt],Et=b[gt];st!==null&&Et!==void 0&&Et.update(st,tt,l||a)}yt&&yt(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),x=null}let Yt=new nc;Yt.setAnimationLoop(Ut),this.setAnimationLoop=function(Y){yt=Y},this.dispose=function(){}}},Tn=new rn,Zd=new re;function Kd(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,ec(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,w,b,A){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,A)):h.isMeshMatcapMaterial?(r(p,h),x(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),M(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,w,b):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===ye&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===ye&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let w=t.get(h),b=w.envMap,A=w.envMapRotation;b&&(p.envMap.value=b,Tn.copy(A),Tn.x*=-1,Tn.y*=-1,Tn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Tn.y*=-1,Tn.z*=-1),p.envMapRotation.value.setFromMatrix4(Zd.makeRotationFromEuler(Tn)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,w,b){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=b*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ye&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,h){h.matcap&&(p.matcap.value=h.matcap)}function M(p,h){let w=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jd(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let A=b.program;n.uniformBlockBinding(w,A)}function l(w,b){let A=s[w.id];A===void 0&&(x(w),A=u(w),s[w.id]=A,w.addEventListener("dispose",p));let O=b.program;n.updateUBOMapping(w,O);let C=t.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function u(w){let b=d();w.__bindingPointIndex=b;let A=i.createBuffer(),O=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,O,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,A),A}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],A=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,T=A.length;C<T;C++){let D=Array.isArray(A[C])?A[C]:[A[C]];for(let S=0,y=D.length;S<y;S++){let R=D[S];if(m(R,C,S,O)===!0){let z=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],W=0;for(let q=0;q<N.length;q++){let G=N[q],K=M(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,z+W,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,W),W+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,b,A,O){let C=w.value,T=b+"_"+A;if(O[T]===void 0)return typeof C=="number"||typeof C=="boolean"?O[T]=C:O[T]=C.clone(),!0;{let D=O[T];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return O[T]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function x(w){let b=w.uniforms,A=0,O=16;for(let T=0,D=b.length;T<D;T++){let S=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,R=S.length;y<R;y++){let z=S[y],N=Array.isArray(z.value)?z.value:[z.value];for(let W=0,q=N.length;W<q;W++){let G=N[W],K=M(G),H=A%O,nt=H%K.boundary,lt=H+nt;A+=nt,lt!==0&&O-lt<K.storage&&(A+=O-lt),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=A,A+=K.storage}}}let C=A%O;return C>0&&(A+=O-C),w.__size=A,w.__cache={},this}function M(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function p(w){let b=w.target;b.removeEventListener("dispose",p);let A=a.indexOf(b.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Ms=class{constructor(t={}){let{canvas:e=el(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),M=new Int32Array(4),p=null,h=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=gn,this.toneMappingExposure=1;let A=this,O=!1,C=0,T=0,D=null,S=-1,y=null,R=new ie,z=new ie,N=null,W=new Gt(0),q=0,G=e.width,K=e.height,H=1,nt=null,lt=null,yt=new ie(0,0,G,K),Ut=new ie(0,0,G,K),Yt=!1,Y=new xs,tt=!1,gt=!1,st=new re,Et=new re,Tt=new V,Dt=new ie,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function ne(){return D===null?H:1}let U=n;function be(v,P){return e.getContext(v,P)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",at,!1),U===null){let P="webgl2";if(U=be(P,v),U===null)throw be(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Nt,Ft,At,Zt,Mt,E,g,F,J,Z,X,xt,rt,ht,Ot,j,ut,St,bt,ft,_t,Pt,Jt,I;function it(){Nt=new pf(U),Nt.init(),Pt=new Yd(U,Nt),Ft=new cf(U,Nt,t,Pt),At=new Gd(U,Nt),Ft.reverseDepthBuffer&&f&&At.buffers.depth.setReversed(!0),Zt=new xf(U),Mt=new Pd,E=new Xd(U,Nt,At,Mt,Ft,Pt,Zt),g=new hf(A),F=new df(A),J=new El(U),Jt=new af(U,J),Z=new mf(U,J,Zt,Jt),X=new yf(U,Z,J,Zt),bt=new vf(U,Ft,E),j=new lf(Mt),xt=new Id(A,g,F,Nt,Ft,Jt,j),rt=new Kd(A,Mt),ht=new Ud,Ot=new Od(Nt),St=new rf(A,g,F,At,X,m,c),ut=new Hd(A,X,Ft),I=new jd(U,Zt,Ft,At),ft=new of(U,Nt,Zt),_t=new gf(U,Nt,Zt),Zt.programs=xt.programs,A.capabilities=Ft,A.extensions=Nt,A.properties=Mt,A.renderLists=ht,A.shadowMap=ut,A.state=At,A.info=Zt}it();let k=new la(A,U);this.xr=k,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=Nt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Nt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v!==void 0&&(H=v,this.setSize(G,K,!1))},this.getSize=function(v){return v.set(G,K)},this.setSize=function(v,P,_=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=v,K=P,e.width=Math.floor(v*H),e.height=Math.floor(P*H),_===!0&&(e.style.width=v+"px",e.style.height=P+"px"),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(G*H,K*H).floor()},this.setDrawingBufferSize=function(v,P,_){G=v,K=P,H=_,e.width=Math.floor(v*_),e.height=Math.floor(P*_),this.setViewport(0,0,v,P)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,P,_,B){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,P,_,B),At.viewport(R.copy(yt).multiplyScalar(H).round())},this.getScissor=function(v){return v.copy(Ut)},this.setScissor=function(v,P,_,B){v.isVector4?Ut.set(v.x,v.y,v.z,v.w):Ut.set(v,P,_,B),At.scissor(z.copy(Ut).multiplyScalar(H).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(v){At.setScissorTest(Yt=v)},this.setOpaqueSort=function(v){nt=v},this.setTransparentSort=function(v){lt=v},this.getClearColor=function(v){return v.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(v=!0,P=!0,_=!0){let B=0;if(v){let L=!1;if(D!==null){let $=D.texture.format;L=$===wa||$===ba||$===Ea}if(L){let $=D.texture.type,ot=$===nn||$===Dn||$===Ti||$===li||$===Aa||$===Sa,dt=St.getClearColor(),pt=St.getClearAlpha(),wt=dt.r,Ct=dt.g,mt=dt.b;ot?(x[0]=wt,x[1]=Ct,x[2]=mt,x[3]=pt,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=wt,M[1]=Ct,M[2]=mt,M[3]=pt,U.clearBufferiv(U.COLOR,0,M))}else B|=U.COLOR_BUFFER_BIT}P&&(B|=U.DEPTH_BUFFER_BIT),_&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Ot.dispose(),Mt.dispose(),g.dispose(),F.dispose(),X.dispose(),Jt.dispose(),I.dispose(),xt.dispose(),k.dispose(),k.removeEventListener("sessionstart",Ia),k.removeEventListener("sessionend",Pa),Mn.stop()};function Q(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let v=Zt.autoReset,P=ut.enabled,_=ut.autoUpdate,B=ut.needsUpdate,L=ut.type;it(),Zt.autoReset=v,ut.enabled=P,ut.autoUpdate=_,ut.needsUpdate=B,ut.type=L}function at(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Rt(v){let P=v.target;P.removeEventListener("dispose",Rt),ee(P)}function ee(v){le(v),Mt.remove(v)}function le(v){let P=Mt.get(v).programs;P!==void 0&&(P.forEach(function(_){xt.releaseProgram(_)}),v.isShaderMaterial&&xt.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,_,B,L,$){P===null&&(P=te);let ot=L.isMesh&&L.matrixWorld.determinant()<0,dt=lc(v,P,_,B,L);At.setMaterial(B,ot);let pt=_.index,wt=1;if(B.wireframe===!0){if(pt=Z.getWireframeAttribute(_),pt===void 0)return;wt=2}let Ct=_.drawRange,mt=_.attributes.position,Vt=Ct.start*wt,Qt=(Ct.start+Ct.count)*wt;$!==null&&(Vt=Math.max(Vt,$.start*wt),Qt=Math.min(Qt,($.start+$.count)*wt)),pt!==null?(Vt=Math.max(Vt,0),Qt=Math.min(Qt,pt.count)):mt!=null&&(Vt=Math.max(Vt,0),Qt=Math.min(Qt,mt.count));let Kt=Qt-Vt;if(Kt<0||Kt===1/0)return;Jt.setup(L,B,dt,_,pt);let me,Ht=ft;if(pt!==null&&(me=J.get(pt),Ht=_t,Ht.setIndex(me)),L.isMesh)B.wireframe===!0?(At.setLineWidth(B.wireframeLinewidth*ne()),Ht.setMode(U.LINES)):Ht.setMode(U.TRIANGLES);else if(L.isLine){let vt=B.linewidth;vt===void 0&&(vt=1),At.setLineWidth(vt*ne()),L.isLineSegments?Ht.setMode(U.LINES):L.isLineLoop?Ht.setMode(U.LINE_LOOP):Ht.setMode(U.LINE_STRIP)}else L.isPoints?Ht.setMode(U.POINTS):L.isSprite&&Ht.setMode(U.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Ht.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let vt=L._multiDrawStarts,ke=L._multiDrawCounts,kt=L._multiDrawCount,Ie=pt?J.get(pt).bytesPerElement:1,Vn=Mt.get(B).currentProgram.getUniforms();for(let Ae=0;Ae<kt;Ae++)Vn.setValue(U,"_gl_DrawID",Ae),Ht.render(vt[Ae]/Ie,ke[Ae])}else if(L.isInstancedMesh)Ht.renderInstances(Vt,Kt,L.count);else if(_.isInstancedBufferGeometry){let vt=_._maxInstanceCount!==void 0?_._maxInstanceCount:1/0,ke=Math.min(_.instanceCount,vt);Ht.renderInstances(Vt,Kt,ke)}else Ht.render(Vt,Kt)};function Wt(v,P,_){v.transparent===!0&&v.side===Ze&&v.forceSinglePass===!1?(v.side=ye,v.needsUpdate=!0,Ni(v,P,_),v.side=xn,v.needsUpdate=!0,Ni(v,P,_),v.side=Ze):Ni(v,P,_)}this.compile=function(v,P,_=null){_===null&&(_=v),h=Ot.get(_),h.init(P),b.push(h),_.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(h.pushLight(L),L.castShadow&&h.pushShadow(L))}),v!==_&&v.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(h.pushLight(L),L.castShadow&&h.pushShadow(L))}),h.setupLights();let B=new Set;return v.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let $=L.material;if($)if(Array.isArray($))for(let ot=0;ot<$.length;ot++){let dt=$[ot];Wt(dt,_,L),B.add(dt)}else Wt($,_,L),B.add($)}),b.pop(),h=null,B},this.compileAsync=function(v,P,_=null){let B=this.compile(v,P,_);return new Promise(L=>{function $(){if(B.forEach(function(ot){Mt.get(ot).currentProgram.isReady()&&B.delete(ot)}),B.size===0){L(v);return}setTimeout($,10)}Nt.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Ce=null;function He(v){Ce&&Ce(v)}function Ia(){Mn.stop()}function Pa(){Mn.start()}let Mn=new nc;Mn.setAnimationLoop(He),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(v){Ce=v,k.setAnimationLoop(v),v===null?Mn.stop():Mn.start()},k.addEventListener("sessionstart",Ia),k.addEventListener("sessionend",Pa),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(P),P=k.getCamera()),v.isScene===!0&&v.onBeforeRender(A,v,P,D),h=Ot.get(v,b.length),h.init(P),b.push(h),Et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Y.setFromProjectionMatrix(Et),gt=this.localClippingEnabled,tt=j.init(this.clippingPlanes,gt),p=ht.get(v,w.length),p.init(),w.push(p),k.enabled===!0&&k.isPresenting===!0){let $=A.xr.getDepthSensingMesh();$!==null&&Cs($,P,-1/0,A.sortObjects)}Cs(v,P,0,A.sortObjects),p.finish(),A.sortObjects===!0&&p.sort(nt,lt),Bt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Bt&&St.addToRenderList(p,v),this.info.render.frame++,tt===!0&&j.beginShadows();let _=h.state.shadowsArray;ut.render(_,v,P),tt===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=p.opaque,L=p.transmissive;if(h.setupLights(),P.isArrayCamera){let $=P.cameras;if(L.length>0)for(let ot=0,dt=$.length;ot<dt;ot++){let pt=$[ot];Ua(B,L,v,pt)}Bt&&St.render(v);for(let ot=0,dt=$.length;ot<dt;ot++){let pt=$[ot];La(p,v,pt,pt.viewport)}}else L.length>0&&Ua(B,L,v,P),Bt&&St.render(v),La(p,v,P);D!==null&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(A,v,P),Jt.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(h=b[b.length-1],tt===!0&&j.setGlobalState(A.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Cs(v,P,_,B){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)_=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Y.intersectsSprite(v)){B&&Dt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Et);let ot=X.update(v),dt=v.material;dt.visible&&p.push(v,ot,dt,_,Dt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Y.intersectsObject(v))){let ot=X.update(v),dt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Dt.copy(v.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Dt.copy(ot.boundingSphere.center)),Dt.applyMatrix4(v.matrixWorld).applyMatrix4(Et)),Array.isArray(dt)){let pt=ot.groups;for(let wt=0,Ct=pt.length;wt<Ct;wt++){let mt=pt[wt],Vt=dt[mt.materialIndex];Vt&&Vt.visible&&p.push(v,ot,Vt,_,Dt.z,mt)}}else dt.visible&&p.push(v,ot,dt,_,Dt.z,null)}}let $=v.children;for(let ot=0,dt=$.length;ot<dt;ot++)Cs($[ot],P,_,B)}function La(v,P,_,B){let L=v.opaque,$=v.transmissive,ot=v.transparent;h.setupLightsView(_),tt===!0&&j.setGlobalState(A.clippingPlanes,_),B&&At.viewport(R.copy(B)),L.length>0&&Di(L,P,_),$.length>0&&Di($,P,_),ot.length>0&&Di(ot,P,_),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ua(v,P,_,B){if((_.isScene===!0?_.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[B.id]===void 0&&(h.state.transmissionRenderTarget[B.id]=new sn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Li:nn,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let $=h.state.transmissionRenderTarget[B.id],ot=B.viewport||R;$.setSize(ot.z,ot.w);let dt=A.getRenderTarget();A.setRenderTarget($),A.getClearColor(W),q=A.getClearAlpha(),q<1&&A.setClearColor(16777215,.5),A.clear(),Bt&&St.render(_);let pt=A.toneMapping;A.toneMapping=gn;let wt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),h.setupLightsView(B),tt===!0&&j.setGlobalState(A.clippingPlanes,B),Di(v,_,B),E.updateMultisampleRenderTarget($),E.updateRenderTargetMipmap($),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let mt=0,Vt=P.length;mt<Vt;mt++){let Qt=P[mt],Kt=Qt.object,me=Qt.geometry,Ht=Qt.material,vt=Qt.group;if(Ht.side===Ze&&Kt.layers.test(B.layers)){let ke=Ht.side;Ht.side=ye,Ht.needsUpdate=!0,Da(Kt,_,B,me,Ht,vt),Ht.side=ke,Ht.needsUpdate=!0,Ct=!0}}Ct===!0&&(E.updateMultisampleRenderTarget($),E.updateRenderTargetMipmap($))}A.setRenderTarget(dt),A.setClearColor(W,q),wt!==void 0&&(B.viewport=wt),A.toneMapping=pt}function Di(v,P,_){let B=P.isScene===!0?P.overrideMaterial:null;for(let L=0,$=v.length;L<$;L++){let ot=v[L],dt=ot.object,pt=ot.geometry,wt=B===null?ot.material:B,Ct=ot.group;dt.layers.test(_.layers)&&Da(dt,P,_,pt,wt,Ct)}}function Da(v,P,_,B,L,$){v.onBeforeRender(A,P,_,B,L,$),v.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),L.onBeforeRender(A,P,_,B,v,$),L.transparent===!0&&L.side===Ze&&L.forceSinglePass===!1?(L.side=ye,L.needsUpdate=!0,A.renderBufferDirect(_,P,B,L,v,$),L.side=xn,L.needsUpdate=!0,A.renderBufferDirect(_,P,B,L,v,$),L.side=Ze):A.renderBufferDirect(_,P,B,L,v,$),v.onAfterRender(A,P,_,B,L,$)}function Ni(v,P,_){P.isScene!==!0&&(P=te);let B=Mt.get(v),L=h.state.lights,$=h.state.shadowsArray,ot=L.state.version,dt=xt.getParameters(v,L.state,$,P,_),pt=xt.getProgramCacheKey(dt),wt=B.programs;B.environment=v.isMeshStandardMaterial?P.environment:null,B.fog=P.fog,B.envMap=(v.isMeshStandardMaterial?F:g).get(v.envMap||B.environment),B.envMapRotation=B.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,wt===void 0&&(v.addEventListener("dispose",Rt),wt=new Map,B.programs=wt);let Ct=wt.get(pt);if(Ct!==void 0){if(B.currentProgram===Ct&&B.lightsStateVersion===ot)return Fa(v,dt),Ct}else dt.uniforms=xt.getUniforms(v),v.onBeforeCompile(dt,A),Ct=xt.acquireProgram(dt,pt),wt.set(pt,Ct),B.uniforms=dt.uniforms;let mt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(mt.clippingPlanes=j.uniform),Fa(v,dt),B.needsLights=uc(v),B.lightsStateVersion=ot,B.needsLights&&(mt.ambientLightColor.value=L.state.ambient,mt.lightProbe.value=L.state.probe,mt.directionalLights.value=L.state.directional,mt.directionalLightShadows.value=L.state.directionalShadow,mt.spotLights.value=L.state.spot,mt.spotLightShadows.value=L.state.spotShadow,mt.rectAreaLights.value=L.state.rectArea,mt.ltc_1.value=L.state.rectAreaLTC1,mt.ltc_2.value=L.state.rectAreaLTC2,mt.pointLights.value=L.state.point,mt.pointLightShadows.value=L.state.pointShadow,mt.hemisphereLights.value=L.state.hemi,mt.directionalShadowMap.value=L.state.directionalShadowMap,mt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,mt.spotShadowMap.value=L.state.spotShadowMap,mt.spotLightMatrix.value=L.state.spotLightMatrix,mt.spotLightMap.value=L.state.spotLightMap,mt.pointShadowMap.value=L.state.pointShadowMap,mt.pointShadowMatrix.value=L.state.pointShadowMatrix),B.currentProgram=Ct,B.uniformsList=null,Ct}function Na(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=ri.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Fa(v,P){let _=Mt.get(v);_.outputColorSpace=P.outputColorSpace,_.batching=P.batching,_.batchingColor=P.batchingColor,_.instancing=P.instancing,_.instancingColor=P.instancingColor,_.instancingMorph=P.instancingMorph,_.skinning=P.skinning,_.morphTargets=P.morphTargets,_.morphNormals=P.morphNormals,_.morphColors=P.morphColors,_.morphTargetsCount=P.morphTargetsCount,_.numClippingPlanes=P.numClippingPlanes,_.numIntersection=P.numClipIntersection,_.vertexAlphas=P.vertexAlphas,_.vertexTangents=P.vertexTangents,_.toneMapping=P.toneMapping}function lc(v,P,_,B,L){P.isScene!==!0&&(P=te),E.resetTextureUnits();let $=P.fog,ot=B.isMeshStandardMaterial?P.environment:null,dt=D===null?A.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:pi,pt=(B.isMeshStandardMaterial?F:g).get(B.envMap||ot),wt=B.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,Ct=!!_.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),mt=!!_.morphAttributes.position,Vt=!!_.morphAttributes.normal,Qt=!!_.morphAttributes.color,Kt=gn;B.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Kt=A.toneMapping);let me=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,Ht=me!==void 0?me.length:0,vt=Mt.get(B),ke=h.state.lights;if(tt===!0&&(gt===!0||v!==y)){let we=v===y&&B.id===S;j.setState(B,v,we)}let kt=!1;B.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==ke.state.version||vt.outputColorSpace!==dt||L.isBatchedMesh&&vt.batching===!1||!L.isBatchedMesh&&vt.batching===!0||L.isBatchedMesh&&vt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&vt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&vt.instancing===!1||!L.isInstancedMesh&&vt.instancing===!0||L.isSkinnedMesh&&vt.skinning===!1||!L.isSkinnedMesh&&vt.skinning===!0||L.isInstancedMesh&&vt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&vt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&vt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&vt.instancingMorph===!1&&L.morphTexture!==null||vt.envMap!==pt||B.fog===!0&&vt.fog!==$||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==j.numPlanes||vt.numIntersection!==j.numIntersection)||vt.vertexAlphas!==wt||vt.vertexTangents!==Ct||vt.morphTargets!==mt||vt.morphNormals!==Vt||vt.morphColors!==Qt||vt.toneMapping!==Kt||vt.morphTargetsCount!==Ht)&&(kt=!0):(kt=!0,vt.__version=B.version);let Ie=vt.currentProgram;kt===!0&&(Ie=Ni(B,P,L));let Vn=!1,Ae=!1,gi=!1,jt=Ie.getUniforms(),Be=vt.uniforms;if(At.useProgram(Ie.program)&&(Vn=!0,Ae=!0,gi=!0),B.id!==S&&(S=B.id,Ae=!0),Vn||y!==v){At.buffers.depth.getReversed()?(st.copy(v.projectionMatrix),il(st),sl(st),jt.setValue(U,"projectionMatrix",st)):jt.setValue(U,"projectionMatrix",v.projectionMatrix),jt.setValue(U,"viewMatrix",v.matrixWorldInverse);let an=jt.map.cameraPosition;an!==void 0&&an.setValue(U,Tt.setFromMatrixPosition(v.matrixWorld)),Ft.logarithmicDepthBuffer&&jt.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&jt.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,Ae=!0,gi=!0)}if(L.isSkinnedMesh){jt.setOptional(U,L,"bindMatrix"),jt.setOptional(U,L,"bindMatrixInverse");let we=L.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),jt.setValue(U,"boneTexture",we.boneTexture,E))}L.isBatchedMesh&&(jt.setOptional(U,L,"batchingTexture"),jt.setValue(U,"batchingTexture",L._matricesTexture,E),jt.setOptional(U,L,"batchingIdTexture"),jt.setValue(U,"batchingIdTexture",L._indirectTexture,E),jt.setOptional(U,L,"batchingColorTexture"),L._colorsTexture!==null&&jt.setValue(U,"batchingColorTexture",L._colorsTexture,E));let xi=_.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&bt.update(L,_,Ie),(Ae||vt.receiveShadow!==L.receiveShadow)&&(vt.receiveShadow=L.receiveShadow,jt.setValue(U,"receiveShadow",L.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Be.envMap.value=pt,Be.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&P.environment!==null&&(Be.envMapIntensity.value=P.environmentIntensity),Ae&&(jt.setValue(U,"toneMappingExposure",A.toneMappingExposure),vt.needsLights&&hc(Be,gi),$&&B.fog===!0&&rt.refreshFogUniforms(Be,$),rt.refreshMaterialUniforms(Be,B,H,K,h.state.transmissionRenderTarget[v.id]),ri.upload(U,Na(vt),Be,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ri.upload(U,Na(vt),Be,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&jt.setValue(U,"center",L.center),jt.setValue(U,"modelViewMatrix",L.modelViewMatrix),jt.setValue(U,"normalMatrix",L.normalMatrix),jt.setValue(U,"modelMatrix",L.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let we=B.uniformsGroups;for(let an=0,on=we.length;an<on;an++){let _a=we[an];I.update(_a,Ie),I.bind(_a,Ie)}}return Ie}function hc(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function uc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,P,_){Mt.get(v.texture).__webglTexture=P,Mt.get(v.depthTexture).__webglTexture=_;let B=Mt.get(v);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=_===void 0,B.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,P){let _=Mt.get(v);_.__webglFramebuffer=P,_.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,_=0){D=v,C=P,T=_;let B=!0,L=null,$=!1,ot=!1;if(v){let pt=Mt.get(v);if(pt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(U.FRAMEBUFFER,null),B=!1;else if(pt.__webglFramebuffer===void 0)E.setupRenderTarget(v);else if(pt.__hasExternalTextures)E.rebindTextures(v,Mt.get(v.texture).__webglTexture,Mt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let mt=v.depthTexture;if(pt.__boundDepthTexture!==mt){if(mt!==null&&Mt.has(mt)&&(v.width!==mt.image.width||v.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(v)}}let wt=v.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ot=!0);let Ct=Mt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?L=Ct[P][_]:L=Ct[P],$=!0):v.samples>0&&E.useMultisampledRTT(v)===!1?L=Mt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?L=Ct[_]:L=Ct,R.copy(v.viewport),z.copy(v.scissor),N=v.scissorTest}else R.copy(yt).multiplyScalar(H).floor(),z.copy(Ut).multiplyScalar(H).floor(),N=Yt;if(At.bindFramebuffer(U.FRAMEBUFFER,L)&&B&&At.drawBuffers(v,L),At.viewport(R),At.scissor(z),At.setScissorTest(N),$){let pt=Mt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,pt.__webglTexture,_)}else if(ot){let pt=Mt.get(v.texture),wt=P||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.__webglTexture,_||0,wt)}S=-1},this.readRenderTargetPixels=function(v,P,_,B,L,$,ot){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){At.bindFramebuffer(U.FRAMEBUFFER,dt);try{let pt=v.texture,wt=pt.format,Ct=pt.type;if(!Ft.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-B&&_>=0&&_<=v.height-L&&U.readPixels(P,_,B,L,Pt.convert(wt),Pt.convert(Ct),$)}finally{let pt=D!==null?Mt.get(D).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(v,P,_,B,L,$,ot){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){let pt=v.texture,wt=pt.format,Ct=pt.type;if(!Ft.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=v.width-B&&_>=0&&_<=v.height-L){At.bindFramebuffer(U.FRAMEBUFFER,dt);let mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.bufferData(U.PIXEL_PACK_BUFFER,$.byteLength,U.STREAM_READ),U.readPixels(P,_,B,L,Pt.convert(wt),Pt.convert(Ct),0);let Vt=D!==null?Mt.get(D).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,Vt);let Qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nl(U,Qt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,$),U.deleteBuffer(mt),U.deleteSync(Qt),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,P=null,_=0){v.isTexture!==!0&&(Ei("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,v=arguments[1]);let B=Math.pow(2,-_),L=Math.floor(v.image.width*B),$=Math.floor(v.image.height*B),ot=P!==null?P.x:0,dt=P!==null?P.y:0;E.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,_,0,0,ot,dt,L,$),At.unbindTexture()},this.copyTextureToTexture=function(v,P,_=null,B=null,L=0){v.isTexture!==!0&&(Ei("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,v=arguments[1],P=arguments[2],L=arguments[3]||0,_=null);let $,ot,dt,pt,wt,Ct,mt,Vt,Qt,Kt=v.isCompressedTexture?v.mipmaps[L]:v.image;_!==null?($=_.max.x-_.min.x,ot=_.max.y-_.min.y,dt=_.isBox3?_.max.z-_.min.z:1,pt=_.min.x,wt=_.min.y,Ct=_.isBox3?_.min.z:0):($=Kt.width,ot=Kt.height,dt=Kt.depth||1,pt=0,wt=0,Ct=0),B!==null?(mt=B.x,Vt=B.y,Qt=B.z):(mt=0,Vt=0,Qt=0);let me=Pt.convert(P.format),Ht=Pt.convert(P.type),vt;P.isData3DTexture?(E.setTexture3D(P,0),vt=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(E.setTexture2DArray(P,0),vt=U.TEXTURE_2D_ARRAY):(E.setTexture2D(P,0),vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let ke=U.getParameter(U.UNPACK_ROW_LENGTH),kt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ie=U.getParameter(U.UNPACK_SKIP_PIXELS),Vn=U.getParameter(U.UNPACK_SKIP_ROWS),Ae=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Kt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,pt),U.pixelStorei(U.UNPACK_SKIP_ROWS,wt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);let gi=v.isDataArrayTexture||v.isData3DTexture,jt=P.isDataArrayTexture||P.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let Be=Mt.get(v),xi=Mt.get(P),we=Mt.get(Be.__renderTarget),an=Mt.get(xi.__renderTarget);At.bindFramebuffer(U.READ_FRAMEBUFFER,we.__webglFramebuffer),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let on=0;on<dt;on++)gi&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(v).__webglTexture,L,Ct+on),v.isDepthTexture?(jt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(P).__webglTexture,L,Qt+on),U.blitFramebuffer(pt,wt,$,ot,mt,Vt,$,ot,U.DEPTH_BUFFER_BIT,U.NEAREST)):jt?U.copyTexSubImage3D(vt,L,mt,Vt,Qt+on,pt,wt,$,ot):U.copyTexSubImage2D(vt,L,mt,Vt,Qt+on,pt,wt,$,ot);At.bindFramebuffer(U.READ_FRAMEBUFFER,null),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else jt?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(vt,L,mt,Vt,Qt,$,ot,dt,me,Ht,Kt.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(vt,L,mt,Vt,Qt,$,ot,dt,me,Kt.data):U.texSubImage3D(vt,L,mt,Vt,Qt,$,ot,dt,me,Ht,Kt):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,L,mt,Vt,$,ot,me,Ht,Kt.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,L,mt,Vt,Kt.width,Kt.height,me,Kt.data):U.texSubImage2D(U.TEXTURE_2D,L,mt,Vt,$,ot,me,Ht,Kt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ke),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ie),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ae),L===0&&P.generateMipmaps&&U.generateMipmap(vt),At.unbindTexture()},this.copyTextureToTexture3D=function(v,P,_=null,B=null,L=0){return v.isTexture!==!0&&(Ei("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_=arguments[0]||null,B=arguments[1]||null,v=arguments[2],P=arguments[3],L=arguments[4]||0),Ei('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,P,_,B,L)},this.initRenderTarget=function(v){Mt.get(v).__webglFramebuffer===void 0&&E.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?E.setTextureCube(v,0):v.isData3DTexture?E.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?E.setTexture2DArray(v,0):E.setTexture2D(v,0),At.unbindTexture()},this.resetState=function(){C=0,T=0,D=null,At.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=zt._getUnpackColorSpace()}};var As=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ss=class extends Me{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};function ns(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ha=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ha,endingEnd:Ha}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ka:r=t,o=2*e-n;break;case Ga:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ka:a=t,c=2*n-e;break;case Ga:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),M=x*x,p=M*x,h=-f*p+2*f*M-f*x,w=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*x+1,b=(-1-m)*p+(1.5+m)*M+.5*x,A=m*p-m*M;for(let O=0;O!==o;++O)r[O]=h*a[u+O]+w*a[l+O]+b*a[c+O]+A*a[d+O];return r}},ua=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},fa=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_e=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(e,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cs:e=this.InterpolantFactoryMethodDiscrete;break;case Wr:e=this.InterpolantFactoryMethodLinear;break;case Ps:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Ps}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&$d(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ps,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,m=d+n;for(let x=0;x!==n;++x){let M=e[d+x];if(M!==e[f+x]||M!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_e.prototype.TimeBufferType=Float32Array;_e.prototype.ValueBufferType=Float32Array;_e.prototype.DefaultInterpolation=Wr;var On=class extends _e{constructor(t,e,n){super(t,e,n)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=cs;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends _e{};da.prototype.ValueTypeName="color";var pa=class extends _e{};pa.prototype.ValueTypeName="number";var ma=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)yn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Es=class extends _e{InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends _e{constructor(t,e,n){super(t,e,n)}};zn.prototype.ValueTypeName="string";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=cs;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends _e{};ga.prototype.ValueTypeName="vector";var Oo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}},tp=new xa,Pi=class{constructor(t){this.manager=t!==void 0?t:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends Pi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Oo.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Ri("img");function c(){u(),Oo.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var bs=class extends Pi{constructor(t){super(t)}load(t,e,n,s){let r=new Me,a=new va(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ra="\\[\\]\\.:\\/",ep=new RegExp("["+Ra+"]","g"),Ca="[^"+Ra+"]",np="[^"+Ra.replace("\\.","")+"]",ip=/((?:WC+[\/:])*)/.source.replace("WC",Ca),sp=/(WCOD+)?/.source.replace("WCOD",np),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ca),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ca),op=new RegExp("^"+ip+sp+rp+ap+"$"),cp=["material","materials","bones","map"],ya=class{constructor(t,e,n){let s=n||$t.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$t=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(t){let e=op.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=ya;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function oc(i,t={}){let e=t.tex,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=[{src:e.nanas,r:2.35,a:0,y:.75,s:1},{src:e.stroberi,r:2.1,a:.8,y:-.55,s:.8},{src:e.mentimun,r:2.5,a:1.7,y:.25,s:.95},{src:e.kurma,r:2.05,a:2.55,y:-.8,s:.72},{src:e.mint,r:2.4,a:3.35,y:.95,s:.68},{src:e.naga,r:2.25,a:4.2,y:-.2,s:.92},{src:e.melon,r:2.45,a:5.05,y:.55,s:.88},{src:e.pisang,r:2.15,a:5.75,y:-.95,s:.85}],r=new Ms({alpha:!0,antialias:!0});r.setPixelRatio(Math.min(devicePixelRatio,2)),r.outputColorSpace=de,i.appendChild(r.domElement);let a=new As,o=new pe(42,1,.1,100);o.position.set(0,0,6.4);let c=new bs,l=z=>new Promise((N,W)=>c.load(z,q=>{q.colorSpace=de,q.anisotropy=r.capabilities.getMaxAnisotropy(),N(q)},void 0,W)),u=(z,N)=>{let W=z.image.width/z.image.height;return new ve(new Bn(N*W,N),new Fn({map:z,transparent:!0,depthWrite:!1}))},d=new $e,f=new $e;f.add(d),a.add(f);let m=null,x=[],M=(async()=>{let z=document.createElement("canvas");z.width=z.height=256;let N=z.getContext("2d"),W=N.createRadialGradient(128,128,4,128,128,124);W.addColorStop(0,"rgba(90,60,40,.38)"),W.addColorStop(1,"rgba(90,60,40,0)"),N.fillStyle=W,N.fillRect(0,0,256,256);let q=new Ss(z),G=new ve(new Bn(3.4,3.4),new Fn({map:q,transparent:!0,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.position.y=-1.95,f.add(G);let K=await l(e.glass);m=u(K,3.5),m.position.set(0,0,0),f.add(m);for(let H of s)try{let nt=await l(H.src),lt=u(nt,1*H.s);lt.userData=H,d.add(lt),x.push(lt)}catch{}})();function p(){let z=i.clientWidth,N=i.clientHeight;!z||!N||(r.setSize(z,N,!1),o.aspect=z/N,o.position.z=z<620?8.2:6.4,o.updateProjectionMatrix())}let h=0,w=0,b=0,A=0,O=0,C=performance.now(),T=!0,D=0;addEventListener("pointermove",z=>{b=(z.clientX/innerWidth-.5)*2,A=(z.clientY/innerHeight-.5)*2},{passive:!0}),new IntersectionObserver(z=>{T=z[0].isIntersecting,T&&R()},{threshold:.01}).observe(i);function y(z){let N=(z-C)/1e3;h+=(b-h)*.05,w+=(A-w)*.05;let W=n?.6:N*.16+O*2.2;d.rotation.y=W,f.rotation.x=-.12+w*.1,f.rotation.y=h*.18;for(let q of x){let G=q.userData,K=G.a+W;q.position.set(Math.cos(K)*G.r,G.y+(n?0:Math.sin(N*.7+G.a)*.12),Math.sin(K)*G.r),q.rotation.y=-d.rotation.y-f.rotation.y,q.rotation.z=Math.sin(N*.5+G.a)*.06,q.material.opacity=.55+.45*((Math.sin(K)+1)/2)}m&&(m.position.y=n?0:Math.sin(N*.55)*.07,m.rotation.y=-f.rotation.y),o.lookAt(0,0,0),r.render(a,o)}function R(){cancelAnimationFrame(D);let z=N=>{y(N),T&&!n&&(D=requestAnimationFrame(z))};D=requestAnimationFrame(z)}return addEventListener("resize",p),M.then(()=>(p(),i.classList.add("on"),n?y(performance.now()):R(),{setScroll:z=>{O=z,n&&y(performance.now())}}))}var cc={glass:"data:image/webp;base64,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",nanas:"data:image/webp;base64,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",stroberi:"data:image/webp;base64,UklGRop9AABXRUJQVlA4WAoAAAAQAAAAVwEAewEAQUxQSOgkAAAB8Ibt/yKn/f89X6+ZtbgQBUKQ4A4VAiW0SKE4RestUsFaWqxUkXopbwp1wym84d3iEqzFinuDSxJIiCebrMzM63ljbXZ3Xjs5jvediJgA+P9J0UBqp2jPd3rFkNoo8njurc/amnwRzAKp9RHGVaL9wtx2Jq8MQ5ZO6hYj1PKELZYQ0X7hwxaiF8Ijv+bd/P3pOFKrU2cnQ9fq7CEJ1APQpFdvyve+fViszWmTg+5Z8e7hkR4ADGPuoHz+mejaGzKs1AOikvtOAvEA0XMrkeVPj661MX0leYFY8n0G8UDq7WbI7k021taknUTvnX+keQD6YhUiu9ZLqKXpXOADWj+sS9xBi9OIqGyuWztDepT4ghVrmxF3pndrEPHuE7RWRnjD6RM616e5g2Y7FERpXVKtTOQy5htWzra4M33gRMSCPqQ2puE/qObV3tSN8LwVEeVvLLUZBlGtLrmqyGvi3ECzs4iIf9erxYh5ZZRRHdLznipY0Je6MS5wIGLpCFp7UW9X/thwVYQ3atRR1sS7oW/UIKL8TVjthWFazc0ZGQYVxFkOdTB/IHUhQ4oRkW2pU3tBhhaxqsOvpdOAkX6NcoGMs4iIl1rXWhCx0zVErN4/PJH6YJznVAkvtnSTdtzleodaC2P/D8sQEZV7q7pbiFdh30pqFQ8iLil7mRpEFEktAa33Xyu6l6593lbwRnzboZbjPdGlyXFExEutvSJ1+s+a9Xg4IbUBSd+VoJeO/UMs3sy0q8X+iAAA4+Ryl4MNvGrw7X2H4860od3TwyjVe23+Ra/l65MSPNEXK9TCU00AjN3OMURk2SneWD6rRERWWnT74Bcvjkgmuo4+U+wdYsXXjak7kpmrWvVz1Pz8vwoiorw4zAONNA0oRM+yo/KPRy16zvyz7AtWb+skuIH0o6oVdSU9rzB0rX6JuhGSh898cAPzAhGlf1826zjLGuYTSjs6EjcxfzC1CjtG/iyj2xsdAQDEsP4bCgoOW9FHdruPoOPWqoDygU6Ci+E9WbUHRxagW2VtFAA0mrcoj6GabHcj/VZnjxoo7WhPAIA+W61W8TPbFXcFowUAw8QqB0NflerSnIuX744XdVvGNVTV+UsyAEDHPLWky1Z06/wphhjDM48y9FUu+P3FIS0bt541zaTb0i+og5WfRQJA3HamkpdXHqP1Plh3TkYflcJl/WMpAQBzNNFtUX8wdTB/jBFA/NDpp8rXoxp9XcEY+nhvxfPxFHS/ZaWiEjv9kFCnyUsV/rH/lvzgbhv6bJ0bLUAtoDjHphJKfzSfefKk5Bfl4MO99knoKyv9OhlqBckz5Wph1e7rCkO/Vn3y0RUJfc6flkp0nilZcIEOl1ULQFZhR5+li8+bQO83+q4TcUnexoJGRblwRZYZdDfxqfmZZfUJAFg+k7RCub9+WDwF3U3bxvtSf59tzWORFMgT97VAunP71A9PxBDQ4Yahab7E/c6cN74e2tCQ8IcSfKXLhndvEUVBl5P6Mb5knEJEqfSf8XWfLQu+3Kc6tmrVskWiSHWY2Kop8aHFRXRlpbvXVgUfK7x58+bN61vefK5TNKWU6CmxV4cWVB1EJqNmKjUV/347fuyLHYw6yvD+B00jfWh2zoPWKg6H/dycDFE3kUGHpr8Y412dDUybXFnN/tExlOojqLurPP/NKK8Mbzq0C1HJ+2bcmEYmXSTOtmHRnChvjDM0DVFx1pz5qC4QSvQOybqJWPRhI+rJ8pWsbYjIil9s0mvcoIZGfQPR862I1vW9M6KIG9ovV/NQ+fdUQU3xodcbCroGkv/nRJSLLv/SJ4kCAQj73K55Hmuyu1FdQzofZIiIUt6Kx5Ie7dwgouN+mRMo7aiva8D4RjFDVzkvOzfv5KqJ75fxAmtmGnUNxI8963RBZIioVJco3GA7k/QNGLvtdLjh75X2Ogdok/fO2RiPygcSnQPE0vGLv+8wDg3SPQAkKu2F64w7FUN1EACYBu8pljnj+CRSTxALVQvERk8dYnzB2y8Z9UR6ohpEMCe16jFh8i6FM+ziQ1Q/QMsJcT4Yktt1fHLy4n03C+0OBXkrrUrVEW2OvF9fJG5IfItmkY9vuXK9qMbJkM+lY8UgICZTSEK651v/mtmvnWu//9269v7nNuQ525kUcMbUYV9PM4cikLhRYfb7N13vyYhVFYxrWPi0EFi0/szdRTWfm0IS+kQuhpIsuz4JJEPmhiqGRcNISAKWudZQAmuWtjAEjjDyvIyIV9tCiNp4vSOUwOojL8STQIn6TUFEvNImVKEtNjlDCWSFH8cESPi4fAxtgDTfYGchBOK9kTQghBdzWagDtNWSLTdZCKEsjwgE0uo4Q3dtQxcg4YlTbsuyooZcUsMh/LdlIIR95ET3d3uTwCCCOTKhVbt2rRMjDYQbABAx4Kuvf8iRfJFLNo87xKOS3sR/pPMl9Fj9Cg0EGp/5yucbdl27ffvG7t/f6W3mCAgWS2SvPyqYC0NEZq+6sWJ05xkFXOoVAKZ37J6kxWa/EWNKvxXXrU7GEBGZYjv2MOGIK0l4dvOdivKLq/4+dfjHlwe0iYheXIk8PtsE/N/wAPPENsX6K3bUF0dKFfT2/vRY4K6Y1G3I4PbRdRvUixAJiZp6H3lsX2QJgIHF6OW1jv4RGs4rcDL02vFVNPCYEAIew6fmI4/Z8XbEf8J7Dm9sc4w+GE1eRQ7aU4m+Xn6IcMlb0ucucln+KRL8TmKWK97guZZekcbvThQ9kYyFdxn66vg0HDhvmmjjE9uX4r/oDwvQa9tsszdR31X8bPRg6PjfGvQ9/zHCuciXLzE+4ZG6/uuYg96z4629iHq9VFkb5s4w8LgTfWfZycD5fneQ1/+k+Y0MLPUBK1+iHgzP30U838CNsf8lBVV0vmPgnGW+jVv5TxC/DSrzRVqX4I50OakgFvehAGB44rSCapb3JXwzvlSE3L7b03/9S3zB8qcFN2n/lRBR+tgCIA48z1DVK62B780OI79LRlB/QZtLPrGtqS6R71cjIrLDTYF2u6CgqsoPFr5FzK7imLw80m8Jm5gvWDSUAgj9r6Lbsmdp3bUKqisvEHhGot8oQI7XvCX6zfSB3SfpxziAZv8o7uRlSTMrUGXHLMqzyNkFjGcVo4jfSLNNDl8wfygxzbChx4LvrzK18nsCz02vWJHnzrmC34A8fNkn6SdL2iHmCSWGKisbEtUi9dIIB8LfrOKa/JnoP0jdz3zBWy2z8jEAKyeIakXOWxKldSQ54fF/GddqptAAML9d45N9/DhrIJzOAHVJysw7Z1tonWHstydl5HppfwjElid8wvN/yQHg/NKiCo3suqwS83oQjbMscTLku/VVIRBMM+0+MYb+Vy51J74RU+rw725IiNbXBK37RkHOsy2xgUCan2G+BOTt4RbwUazTZtD7OwslRETb65q3WOYdHktSTWxQ30LcgfBSSRDkdADvhXpv7MmtkNG99onjraEIoQmpBoul68ef9glzB3XXOAKverLoDYkf+UcFQy+1D9pfDzkMCW2y+q39c9ZXb7yxueba7IaRIgEA2mafEnAVo6knEtbluwIZveZAk4u8Y9nxXhFT0zezc4tLZCYrkqQgVh/fMOORBBFA6H+VBdrVDuDRnPmfmxL6WDmOalzY5FLeWaeJXtCEQR8crmLoPVNqbm96taUBLDNKAkxZE+chYuIlB/qc241oXPoRxjnHunTwbOq6ttDJUE1WdWpCA3Pi3PLAKhoquDM/fYeh77c6g8Y3Po2cP9qKeIp8NkdG9auOft6v6ZfWQGJ7k8Bt5HM3GKp4PEPnKAvN4J42nHeLoT+ZI3fLispAqnpDdKEN591mqOamWK1rcoZz1U9Td7TD1hr0O5MxgOVNDQCoJSJrew2qyjZEa5ww4DbnbOMEdxnbnKit1/sIYOq28IdrMqorf2jSNvrQMZlzyidGN2ELrIqiaAlbXweE/uccEqpd+STVNuN7EvLu2zA3zXf8snDhT6dKHEwrMHeEocNeBdU/mw7aTrrf5R0eSHYT0ybSZIpoOnDu4XJZI+Rvu213ovrSUrPGQdJRxjm2I9GNR2Jq8tQvxdqABeed6Md7jxONI51ykfOFI0TvaGRMwqN/M23wr7IlGTRenGTnnLIqGrymHX/evP1yDWq/dYqodeYljHc/mLyLX+tELrLjrcBHUdCc+I28wyN1vCGRL95FPpa/bPSBZHUiWpOwhXdsf7wXtPXC24wP8rYU8DFi6XNUa8z/UThnnSZ6EjrtcSInb/ahPkRNOdONaI3wQg3flL+agcfIwXsl5KTtqyjwmqTMyL/aGjS36WmFa1VjDR7qzL0lIyfZoVbEGxLeZWUZO5imPcLQwzU8u9eduKFJn1UhL1neSAHcihRofM8fL8sof2rWHjC2WGznWElvF0OTsb+WITdzX4sAAErF9M4RpOPa2xIiFvclGgSk3RWe9SEAMc8crJSRl/KVCRFibKvMcROfWtQxvtVKByKitD4ONDnyZ4lf5zIAEj8uZshN267H4lpN3nit0OaoqDiw44IDXXOyiDbRF6q4Jf8cBrELSpGjd14Z8+2pKgXdMoZurfMiQJvFGTZu5fYlZHAh8lQurpDRZ2l9Cmi0canMraOpYJjn5Iqq8oHORKuEcZeqOCV9HQ4NjjLeFY4SQLMT2y608al8GBFGVCDn5dWJoOVtzzAesZMdaPttMuekAx2pplnm2XlU+rSpxVYH8t269WEKmk5GlnOIHUqJWeJEvlsXpVHQ+IzNCn/kJaYut5DvVUtTCGg97X6Vcad4lGVSFdfkvC9TCWi/+FQed443fiKHcYyVbe0bBVxM3cE4oyxrsl5GTkuV1ru7xzYQgI9NTiNn2e6lVchhplhLby/pP6prHQF4mX6EcQadduSu7ezhQ6sm9M2MIZQAPy0f2HjD49yJnZrEiYQAX0mzfUz3yIV/LR3ZJIxyBsRBlxWHQ98gMqn0+DcT2kdQroBp0PrPl1TpHFfZmvPt2AcTKEeARoc1P8L0DyIq1Xnr+rY28QMATE/eZHoIEaWCM5PjCUfAMPqEUx8hYtmSdkntW4URL0QL0TAwdNoq6SV0nN13I+ezltSDpd94o5YBbbfbqZcQGWLNn73bJ5kFIbzBW6enCpoGpP1Wp25ylUty/1o8e/by41XnOoHG03Ybq/QUIjLJ4ZTROidMK0hC54axRqIC0PpfWXWIJPnBrXNzGmil4ZkLJze//WiS6BtAqyOy7nBuWH5P8YtzezuiGaTOlHNOW97OSY1F30zdfrwt6wz7vLrD9lQx1Zh1XUcKGmrqssGJrOrQyHjqC5CoPkeZvmBnHjKkT/j9qp2pwGwFB2elUNBU0vKEgsgKl2cafAEQh99kugLlVVEgRHd+/69SiSnME7OVFvz1zqP1jKC14tAcRETH+bExPoH5lWJ9gedaAAAxNRrx+ZZv/nu8oKz0ysWS3O3T+/VIMxPQYPOUYnQtfj/WJ2h/TWdUTxHBlRiiTZEpmY892rxxj05xAmh27Mc1Llj8XoxPDfYxfaGsi3bjkRAAAsFqbP3wQxlxbsMEohY0/sPhgsUzo3wxPHtfX+DhdO+Cu+6mgsLze7Kzs7N3fz+9X9f2CeFUDdLlihu8PZT6ADGfFSu6onK6UTNMr1ciMreyvejulexvRmdEUZ8g7aA7+WezL1DnuY0HD54oZ3qB7U/VDGh9Eb1nUtnptSOTBF/Cv5TcsEOtRV9AjEtOTp90RdYJWDpa0ArS0RdXVvLH6ETqHel+h7mgc3834otbc69su05g62M1I/Ok4huiXLRxULhXED75MnNB5/fRqoDQ8j/3mC7AK+21AoyjK9RAVO583CQuWvAEpqnVbvBWb3WARD13QdYFZWOoVpBH76qDaDu4efWASOKB9Mhz51wsqgNgGHhPF0jfhmsFNDmjFjIm31z8UJg7aHrBHTuSphYkb1L0ANsRpxXCK9WquUrX5zczuMk47w7tL4lqCU/e0QPKumjNmCn5BbH66NQMEQDSDnlg34apBVGfWHVA9euiVpC+JX5CVnloWDhA2FeKO/w9VjWS8u6Zwlx7iHevB9EKSM5mfkJkt+fUAZJV5OHvBqoBmJpndfu2nIV0d7uCZorzZb8hFr9thuTTzN2tHkQ9AEISJ1+QawfoVHsAsJtDjKbVijvbHINPJDyx/cMNzATcmrr/pdQKwMO3AwDZyQ7GZR6UX8J8MWUu3nPt7pH30ogbEPrcYKHb1Q4aErtCDgC0fVbHk7TI7INp1HknQ2RVS+sQNxD2Sl7otjdRQ4RnSwMB88dvZu6qXqBe0PB6XWZfZ+i2ePGgTrECAEDY+LyQbU9CcIkW4g00OBwQrKAK3ec9RjyYk4Z+czDPxtCjVHZzxbP1BQAI/9AWql1pH1wZMxsQb0wf2APB27NNwa0x493N9ySGPsqlu8fEEoCmK8vk0Cw/M7hSd/7aWPQC2p5jgcTWxbkI6W8drWaoJiv8pYsIJOnZJTedodjppsEVu7U6+7kY4sk81xZI8ttGAJIwYquVodrSP2PCAITIPovussCz2Tmn/BARXGHfykrhL13NHkj7syyACjIJ0Jar78voR3a9vwAANOqVi3Kg2Zb8KfNNni0EldB8tYwoXZiaTNyAeUpF4Cj/iwBDtz+d6F/lQFNwNfU4IgfY5S6rFb453wyqsCG7axARWdnqXmFuoN5OJWBKx1HjoPNO9LP9QAc3IGRudASU9GOzvxnfcrNIMLU+o6B7+fYH9akL7X8rUNiOtIgnLzH0d95AC3EDNOtOQF3v2eEm8pzdXRAJwdw1D720rs40AgBEzK0OkOLn49+7wdDvjo0vPFBHcIGYJTUBZJ8b+3IV18omR0Mw07FV3qDz/NhoAkAa71ICQl7WbE4ZwwCUK25seqGZEQBI/Y/vsoC52S58hcK1v+tDUAvT7F4hFv6SaQKg3XNYINwYNrcEA5VVnZmYnpCQEBn9zAkpQJRtceG/M57Z5hi1BaVzL4UDmF7NZ/5jZ74twQBm5f/s3bvnpzEp3dZXB0bhszRqI8/Y6dagMcjuvJdKIHJivv9QsmOAM8bkosWp6QvusQCwfxFrGXsbOV460RRMlKiCaP2+lQDhb1X4L0irZpgiJl2S/Hczi3Q6x3h2JA2CWOz5eKz4phpo29tFgNQl97UJTzQHS9byAsVP0tIY+kIlclz+LjyYwr7PWzNqtaQGykdHhpG4KcXaVD3FADRm2GGHX5S/mhA6vppn+Y+SYBKm2JUKO6rLbo0LI20uaZNy6MlOUURsv8ruB1bwAgX6YiXH2JZYCGaSVYjqs9svZfxUo00ol1z7rj0lzbfY1WJ5u16NBYCutzgmvS8GFTQ4ztRDzP+rBrVbOtBJoBm/lstMDeX8k7EiAECnaxy7348EV8Ry2R/IUMvlrQ2BpI5dvu+G7JNyaZARXOM+reKXvCUVglsYXeQXjS8eQQHEqMReq+7JXin3N/Y1gmvU++XIa1azP1MIMmh8lF+OBSZwJbEDlv19p0xiTHEq0u11QxIouM04i7xmp6e3pBDsYYsUbrFTD1AXABqV2mXEoj371s1fuaRfHAWPscsUXtlmmCH46TOV3EIpu7PgxpVa6iREG6PCKXgpjHdwih1uRTQAkjYp3EJpV3viSVXLc1V8ks+PEkAL6ZA7/EL7jwn+IE+clHmkVG7LMoM2Ri6y8wsrpxj90acA+Stf/OrpVAoaSTocY/zCYw9SP2Td4Y9y5FEzBe00jMnnmHNXJ0G1xF+d3JGOZIkQ/MQgEOIGwheU8wulg2MSiDriayXIWVa25iEBgpyGJzR/Ys6EnlnpsZGiQCD5+2p+ISv6uQ1RpcFZxpvC6SkEgpWI1BCemPbI5J8OnC+yW4sKDm9bPX9670bhjf9TwbiF6FibrAYdbkW+Sv/OjIOgFTOnjHj7hwP/3LMp6J4xJjuKji0a0HbefY5hxUSDCpavGF8cG7qbIHij11aXOWRUkUn3dv5WxDP2VxMVTO/KXFGOdqAQxIb5dlSdycj18mepb+SRAn4ozrKdWQIEMxlRoh7vayapADHZjBPy1T/nP5cmQHC3uRSq2N8RVah7Abko3d/YPc4oQLDHrWUhStVsgwqN7/BAyv8+K4mABooTbSHK3ceJb6RHqfY58pb3jyWgiaTDjRDF/n2Cb5b5stY5L370SCwFrYxaLocmWPVpok/ph1DjnRs7mAloJx1dFqJg6WsGX+JWMG1TjmcS0NT62UqIomyM84G2361ZilNhzvLs3gbQVnF8aYiUtN6B2izfW//Bqj/nvtBAAK1N26iEJvKPYT40y0FNdlxbMTDBEBVrFEB7afcbLCRhOxJ9aH5Zi+yHZnWOpKDZprdLQhK81U3rWPmZta0NBLS8zkJbSFIzU/Au/RjTmutTmqZS0Pimy8tYCKKst3hnml6mMWxNNGg/SXw9h4Ue7EQD76D+eqYtyoqI4KIkIADMQ89JIQfaZpu9M06XNGZlcIk9GgQIGDL/rGShBq6N8i7sG6YtbG9dtYhgNBDit/jlLwsBArTRlGNWFmIcauKd+Ey1tuCJZurQ5Kzn58/s36NxlOCfTldWRgYKgKHJhDXXaiTG3DHZyXhnXZjkFTS+oTHFTxM1SLs/C6skR1nRuXWzO4t+oM9U7KgTOABCTNdpS3f+nVtQUFBwY+/Pn56ROYcVn9XxKnIr0xZ5XZwa8d860D2zn3imXRhRK2G9ktMmkACIGB6f+mBmZmaXDomRDRbV8A7L54R7I3xg0xaset3km/hiAXqplF/8uLGgTvhbJXjnwcDylsQ+/nsF8v96f+oFtP1H0RY8lBlLfCBtTzFvENG+v5dBDXH4XcQbHYPE1O7rXBlDQOmXMG8Mowo0xnlxnsUrYmr4nRN9VY4/JvhGWuxTEPelBAVNf/e8HUPD8+neQPJKq7YguzmuridT/X5fHKlC35Xjj4k+pa6yI7KN0cFg6r3DiqHi3Qe9IvU/LtcWZKULUygAEEurOYeKJFRVOdLBl6jZVkR0zjYEAWl5UMGQsXwA8QYgfXONtiBWLksFMLb/7KQNVXd8Fu5d5Bv3EBHvdSeBZ8pcbcXQ8VZL8F5o9qlVY7B0pLH526cdDP2Y3496QerNKWCIyPYnQaALsc+flzB0VHYn+gDml8u0Rt4+eX8N+ldZGeuJNPq1El2lxZZAixr9612GoSO7MEjwwTzqGtMalKwK+vv2w8QdSV9Wg25LhtOAIgld+l+UMZQsHmUE783PXmXI4aoJohtD9//Z0C072AgCOvnLWzdkDClLBlPvTCOvM+SxvCLaJWzoMRndV08zBFTEggoMNeVvw72ifXMYcpntTwKgqdPzFPR4uT0EMh1yB0NOdiDNq4ZbZeTUgSQS/uiGSvTsXBgeUOGr5RDkUGNvhNfKkVf7k9Pm5sjomZ1oRwKq8RUMPR3TTV6QZscYt7YP3Whl6OX9FwwQ0C1yQxDnDIMXYfOcyO3SOzJ6K61JgsBOylZCD7Y80hPtcgFDRGlPOxpgkRtUsF2v5t3WRHfE9OBOZ4jg3NmBQmCTzrfQVyV/0eALnMMjTd3QpjNPOzE0lHZ2ohDgwisOX2p2jIzJyuddxSQRAEjGFivD0NC5pyOFQA//hnmllB6bVZcKk2t4xw43AICw+Q4MDR1XF7WmEPCG6ZIHe1HFhfUvNDUDCK9aeYfWCSKQR65gSCjfWNI9gkDgk95lbtjd93sMbxktgGvXXO6x38LB9L6Db7JTQSZVX12SGUEgKBtecrEdfDqMEPCYtEnh3qoICP9Z4ZZSlpd7c8Wc3y9kLxjfIYJAkEZsVBBtv7U2gLeW/8jc+zUcwn/h16Xxj3R7qI4Y0yrVSCF4hbdqkP2dQcDruO2MdxXPCpDyJ+PWjaVffjHpgUSRQHB3usgqJxvA+/jdyHl2LA3E14qR20yR5eprW5/vnmIIqrBPbBdaQYiBF9NJ8wuMX+6VyvzdrzWgQQQt9p1oGHLcbBr+gRNDQGbdNyyaBI84cMsDviTv596tZt1zMDRUcj9JE4IGjG3r+SA8U8i/tvPs3GLX8hRvEGs2jU8lweJ76m6Fe7nDTyK3pe+f2V7FvEFWuaGbqA2kbxFy33bEyi8snNVhxnXmDaJ0uLugCcJbTv4hQ57fnx7Xf4/kFcr/ZImaMEsOATh//Qlzx11Or1A5MjhcC6Y59J5yso/xwRPeoXJrgiH4SM9ivYfKmX7hI68zr5BdyhKDDhodZXoPlXMTEp867vQKlYM9w0iwGV7IZ3oP2b2xlgc3VHuF8uUF7UyeSHBAxOANFXoP2ZFmNOWzQuYNojPnswdiKAFibtWKBAfQ+itlvYf2ZXVJ/EsnnF4h2nOWDO7doufMzVnBAoY5Dt2HFTPCwNDhP9cl5g2io7wop7B8WQwEKx1wW/+xyz0pkPDMr7blyt641mxoRYIGon5UdB/KG1IBgFjqPLmpxClJzIPz6mfNKQQvfbJU/2HlDAu4ComDp0ydsffOnTu3j27eNL+zhUAwpx6tBWAXOxMXAEKp2LDzAw90To+JNhMIbstSSf+h/dNId5pKOpxk+g/vPytoD5i/lGoBlD8bEe0xvO+sBcCa5eka9F6tANq+jdAccVK1rmMe8Eo7ojWk8/mqm5Jus++6ztw5VzQkGgOmAe/1y5b1WsVLT11jbrDmt1StAWoWel3Ta86Po56+rrjBipcErQGAhLWyTmPZqeZ+u51u2N56GvTgDdTred1A6PBbHkNEvJupQc1PMb1W/QoFGjur0qVqvKA9pjdLmE5TvjcDQJ3PyhGRbU3QHkh684rdyfQYnkoHAEheWImItzKJ9oD54VenH5T1WPEjLiTpFxnRNtekQUCo+OiBah1WNYIAAJDuuYhsR6wWAYCh+Q81+kt+X3SB2M0M2e44jQLS6N0biu6a644+XYIsW7MAwoYclHQa1N2usGNp2gVC5u5KnTXfg+ljCe901DCg9V65xfQU25jozjDHwQ6maBlA2OvlegqLxxvc0MGlbFectkF6NtNT7EC6G9KzSFoapnHiyFtMR2FhlqfSkVTjwPLS8WqnU9JL5SOIm15FOe1A841Nn5s48aM7ij6S3hNcxNdKv4rQPgBKafjw1feYHnK+7SZh7Y5WhAeuQuzL5xUddL8fcem6pDsFfhqH3tM/8qYUcI2NocDThFWy3pGODBDc8JY+dFxGRKXCJuuVK10MwGfa9b9Xb+SsHfXcvKOlih5hf0YBr4Xk9h3bxgnU3PT5NWdtTHfY3hK45a0Q2XLO3za9UfI4hIbGjBWyzijuGSIAzbyuIDJJqXUCY7+1/17b8tYvOeVKLRMIsa3aJosxbcauPlvNdMDdR0IHz2JU2+kXWMhnW58aegCAoc8pKcSzL06jIQkYevyWc/Nmbo0Sst3qAqEqjWnZrl2XaX/edrCQTP4xKmRxL8R0/mBfZShWNoSGOADEnD7vLgu9bj0EoXDUyKNFlSXO0OpI3ZAIDI37PjX4s9PlcujEspNCIwBCSVjLF7eVKqGS9LklVHIrJD2xMqfQpoRA7MojJKQCoPGt+0/ZWi4zFeQKOXRgtpypZgi9idDgxV+yb913KN4o9jurpt4IHe6/93A4hObEFJvx0Iuf/nU111pTU1FRcPzj59tHNj0bMkg/R0IoT6ilQbus8a+++vzzTzQNowQevB4y5D1OQjq3hLoScE07GiqwI2mgL1P2stCAWT+N1Bnt/sWQsHLvJ42JvjC9VxMKsFtT65oI6EpxwDUWCpRPsYDeTPlTwVDwTFPQm6TvfQwFlVUxukN80xYS2GYadIdxoRwKsHPtSa2UfOMpE+hOw0cS3+Tiantl9pNm0J90aAnXKjcMeX7cmIYC6NGmZzim5E6rSwkhoE/TjnGLle56KQx0LL+q9g2rI0Ltk3x1ZjMB9G2TU1xSjj5uAZ1rmlXJpVuDBNC7LU4y7jAm3Z0VBXpXmFaDfFWqT61fu3BQOOhewyKFK0ruqnEZEWEmAvo37FeuFK4fHi+AThZnOzhyb3IsBd1MhlTwo+aLaNDRwjQ7FxgiVq9sQPQUHWvVPla687szOdun1iWgqzPzNI5Zc/73Wr3IZq2SjaCzUw9rm3R2codYA+hyy3eKZjF7+f4vHhZBr1u+1ShWeW3Ph89mWAjo9uanmQYxZ8m+qa2SjBT0fL8y1F77gQ8G1zWA3u9frj3sQDsTAf2vMUxxVOdv6ylAbWDPIs1gtpsX/lj+4Us9UwSoFUw/rhFy8d8fdmkeH2GiBGoJTTPKNMB5beN7WXVEqGVMWWwPOsemR+JNBGodSeuLwcQQ5YqNrSnUSpoWScEilZ5a98+xb0amEqidJP3yg0KpPP/T0y1jGzeJEKDWsv5BFnjWg9+MzgijUMtpnlUeaKz0k4YWCrWgKV9VB5AsMcel1+sQqB2NX1gRGMxxb/9H7/w4qY0Rak3rr1cCwHFj88f90szGcBFqUcXht5ifmHz/h64JJgK1rqYR2TetsmrMWbxtQc9oqJ011O/68oYyRQWl8sblvz8fWd9MoPZWSHn6iOwdq75xbtmz7ZrWNROo5aX9T1fkFlTLTqtDURz3Nk1t3TCCQq2w5cFnHu3/2ndfjv9s5crPByYboRaZEEJNRmo0m40E/o8VVlA4IHxYAADQHAGdASpYAXwBPnkylUakoyIhLzeqmJAPCWZu/GgzAaYRQVgbZD7TE+bH9H+YPs+cd9ift/79+2v8V74u5nt3y/upvOt/0fV1+sfYI/Ybpq+Zf9zfV7/9H7he+z+5eoR/ff+B1sXoU+Xn7OP92/83ppdfJwIv9Z8+Xg5+Y+1f0b8jXyT+A9GzGv2haqHgXnW/t++35uah2MHZAAI/WfKd/M84Ptx7AXmN32v5b/u+wL/Vf9h6wf/H5Kv2n/mewd0rf3v///u7NgriffUsJOAFkSt5Xh3uY3NvNSnbzWQIXDL894zvpjcVODsSVOFTORsGFojcX4ZZrQdInP4/ep/ltqzZoacKk/ExwKgTmwCfB/3oOLWybgdQyh4A97Vg0Vq0QagQrO7cURpuUyPFprqnuViLZX6WHnsk7hjntKdpe3vtjh427OvaODVxK+VSCC1qVE+vTMeIfxl9hHnjhBKXHMXU1TBHLmwJAi4KYLSCpdhOonlnaWc7Ko4xlpJT6Glsj/nl3A052sWfeWGZFlfGX0xugbgCDna10CotqTAxtpTMQfR//dkL8AUXSXE4mZdroDZWZH7ubj4oVmmoQi7SNbzbzbOl0DyK7hN+AyTuoeKcRKaPW54wXbN+hKdEzW5HteEhIe3w7C/3CH2bNXzu0JLcTKnMulNKudASSpCXwX6zZZhJ6w/W+4DXvcLTw8uqCvW5plt76eRlaNV9Rshy5ZWNoH1Lf9e9JdZhgMNkUKQ7ctXMZT+4QFjlb3mhS2uInx3HNobMo37vN/VPsrxWvdjpRtrbVnJwoEBesMq9xyX+fmCGssHlVvjL6LocFsK96JVP9LTzxVeYfcrjO4xW602JVIHeN9LeMYuj9IvxGvF0H107VZWE5j7xIVdbf/1sJN2w5T2gnmonFlekaFnqsVLFa8hmok9154Hsc04kAAGOXfxsqynHU6/BbNMqOUk+B090MnapuAFL04XxhyBuLhfWT+sZT2pUsXXSYHjEVFj47AlMD3mcqy+esB7bgk24D3X/qPvGCl2DF7vEnFIz7HGjrpxj9gsP3j62Tx6qfe1oyiitF+yM7cqlMy3mzbVYC9TzsXHBiUs0yHDI9rp+FTYO31RaTJaKonNGF2kvG3Apfdh5IoDyFShM4Z6k2z9b2HRP1VVmKmDh+ESOwR5t266pYIlEg1NI1mSOncm4gAy11UelHMGC2m+XkaY3lf7+ZCKNXzhfy2yCoeYuAKh4vR7bROZIXDqOjUaqCWkJjoh9AKqMSje5WVAUgvnP/BMjyCw7Sxv3+zZEsi7vyvJ/dwGbug6b2qlLgAfmPktFZA74Mf75XMhChwe7derJ/Oot41/6u+tMWIHkXbtcyuMU/jrhxfq1+TJyyzGxXPVbKbDNnT6sp3x/2PjcG/7lt4xtEo2DqyIkCu4m6jakUKURJE1DDS5uU7LYHQ2bZmrnPgb55d1Q4TgeOrToNgbx5GCQAR7bkk6rxi7oAjDeqCguRBMj28FPbY1HChfmc9v6VMDQm7wz1fcCVCQGhMr5PcN7GmJqBQYfGLxlZxwoCdVL/+0jz/zF3/SNfjas9sjCLbpmA6vYEnRqH50xbfrvEcFjAY7B8QvAKVphro42n1cyhXoDr/W8/f2JG0o05nxPVBNYwgmNqoNyQ2DAClVgZu4v5gJS6w427AFSbmmFIVcT6V3SuD39bil3U6qsDmEZqRdIJq4krumNr28Bfxlk/cDWIzO3c16KMxEkkIP6ZewEJHCo5rzHRVeVG7Ahm+9Dqr6z0BBjOs9+dVt0VQAkrZAQ+TyRdNJY49Lnf+PqGU27BYftO/1tHX9L3RMAcRXxtKlJUxP/rLC69xQ7for61kX3HyIYv+9OuRScH7rahDxJTVgYkzBs+cPl9joscVBkR/jL/SbwO93IInuVQi3yahrc51Pu7GqpBCqn2ak3k48+rSKz1G/xb0aTMleWjHHTEb135TJmNtowbkyjesvsqOBDRn7H8b5QVM2lIB88JFb7E1RWjJV1VsjyC5W+2q3tB8cN+Xeg520bPVdI1tpv+qvgZKEQAhuXVGFExZMsIloNbixDmndJrEzilSacPhz7A/ArxH1QojLjDyMbbLDe15z/TJqJ46EprUcoeNi/GzEOPHbVBPdhsFQmDgapbwGCRc4YyZqXEFNjQdbd1U/Q4auV/ig2qVXh+UxnAw9da1d1bzo1xgZ5Pd8kvSFCARqPwvQ2ytUpqxjz3/xneELVgzkNGOuuF1YzP1DAWA164Egc2BaRuauMFtwrdjqAKywuo1OdbYhH/VP140J1KR1FdPikl5rXoiQ6XymgjU0gkFDHqkEddv2hmn9GDnz5RP3lsR959xwHlSTOrAHHz/76TXcTUnfs8DMnpvgWLZNO22hpKjenHy2aEy7jhVw6F0VLG5H8WVchX2ZREszYaNSVV2yAutTZ4aQAXIqyVv1O67e1LdusQeGct4n3Am9qcZC2cJcjkRPwOtfXlOwAf9YJwKGQKvk/FLILYe1GNo5Lnu/Zs9nziVbAWpGEDCMGxWS9jn+UV+pOdqM7UBJ5fF3hc2MYYkxUzHIXX2lpOcO7U8sKycLGLW048c+jHp3WamlHh9Qwdd6RbttwiE8aSyBmJy3BkHfjV2ayhB56T5QKVKNIFTUf0W9OxAf91+p4lHpj7ErhWhX2TAYG/X5ujiaKdQhgDANGzpdW/mtfo9A94iG0Ut7VuOTIfAOO1w/MmTDpDvTRC3aFsVnPxegzOSeVwbhHgQ7VKjmQXTC6GPFskGJ7HS7/U6E1S2HNUTXdqOSJgrXTwbKWeUvh9Thyj6cwCHZGOMraBDXiBfSBGF6QZBQLyGG2/QzQN+APr5VHwbiup08KFZM8Y0AvXr4KdVoK02yFV5Nua3kfOEG7XlAv6ZBWfKS5UgQWVntj8WgHyg1ebRk8OLL5tsHMETOK6nTwoYPYWBcnFOT7jIaRpkR2VdygaA4QZ16C+rAGnw+a3nMH1Lu97qw/hubmhbvYePFGKEptZpelf0sljwUG7er4O4N//nbLnbEvS2R3oFA72vEAAP79W5vVff7xWySYIts9xqjzsxDZPCtNV71IZEFEftbTPaI34KoO14c2R1HYisOemCl3ZcfhdNGf/lRfo8W0Ji9Zv+suGnrjvxrrf7AJDVMz8r+kUMP++nIqtirfIv4OexSrXW0Qw29kfDWRc6rmF1lLtBVGSq5u7xzbPp2xSSerSL3ZUsFwHYUVL82DfS3BQUtoDuEQeIB1tyECyPqxmHLYxQa8j3+VfEMx8x+WFLB5kV4ZJrY6FapEtHoXH04+5fm6pV6FPnKVYBF6PwKP0vnaU4YKJsARroCMSXoYqF4bgWz07WXLzipt40fG3efRFwAOjBdN/C3CBUFDcddcYHlll80qBbzIpN7P+Kmk5kG19ZOzYLNHrEebPoG58nqKR+NLpv/pPse/o3+P9GOu2gClYCSANmp+VUkGdelnaS5LjCA2s/GLpfLktGCc3R3IOaxvIpXwxI8HIsasP4K14fs7sm0iUZhg68/dQpYIx1uDjyu8a/RlYtF8DGsB+niiRNgdNuSuwtUUXTrpeblgQLg3KkTda815Qh5SPhQEYEmSh9YLve3rKSr2O/PvJJzSPOPw3V47+ugIRL7unD//NRwb9XmQ6RpQyJLqshUlwuoHYiuFye63Xouz8lCGGQOKu9DHoG2OPvm5mrkJ4r1HwwJVXG7mEnaUh/gudHxGplfdwe72AAqovac/4tfdfn24MMlldgHbv9UfdoAWDOaRk11REn6lG8z1T47DOJBpw7Onks4BBB0xHq4JRXvvqQFKDixKIBUkq91nsask+efJ/6oIKXXdpE7Eos3HMwOvMJVslqw22j24I2beOvf7DcCOy1BWB6ukYDxJ79/Hb8ABP3wRN279LDf0yUz5dWgtEbGIH5cMsX5/dlfok6c8CQfBjsHA2Z9825uTGCxI1W+Qq8YGjG9BBI/yfzTvHRHlGgqYElUqr8X5VRpsPDZGagrJiB6e95OI0y1ZcmHK1AZm9syily8RZrRKkCjJzzOzXFOiYJLuHjdlJffe3FeR7saj4/IhJ1hwuJNe8c5AZdkm9mQJBITRj65VpyllzQY9KxdQvjHDRlwJxXUxckJg540lnjuhadjZUN8x/2ORLpItbhr7M6bpljHQKT3kb4zvI6B5Vd0OT0xmYxUZUNldTPVY5a4bn7rdNzS9yPGnrLjeBRai7ir/SiyEa2b1z/Kly3lnCQXqMWnJR9LFR25cRWwhX+5wG/kLvJY/gpqnkzxZycN788/scA5lPk+PuEV5ye/k8UiQ4g/SZQlc1PUrCqM39Nq5mfgkSlTDx5Le/PZaWpcc8gv4+QyaOnXmc8lara7Of8XpADakJnAMpIStVLQw3aI8MvdAPJH3+wTA5xFlKmq2vdWYEMAAAA8k/+ef0bpQ9FW2yvvn94BrNU9V494UNm2ZSWZEixaZAO4ua+Xl56+IQoycABfiMzJX78N0oAvDR/UMzfbI5tmfR/SHvdk6mH7cfnCK8vM14bpzkWsb7uwzZE86J+Zt0Ie2E6u1+BSRzSG2zOGeSHvBLkxj99nHEU8ZdTtcYo/+UiZsty5IVIyyLXMgaPqRK0/AXB3mH5xu0S/GpaSIU4UFYVeieyaHGEeYVuq+tsAJhVUEnA0lLYxx9+qBHoYd/k51EujeEAtvm2wBItImdbjzVzePn24jacuYTImVScm/5bnSGgZ35Jx7KdzztGHKWcm19MM7ZXxTdAB+inQpD+gkp3KuhldOo+MKbHPOiZN4SKv2ZbLQUTWl/q9hsmhWwqXZRBfZDtUSsCJpCCNLPCeWJuKRPDu8q4f238V7W9LhKhlZ/u5L1XE5ehdkCBN4+bo5tVXFppdGfjzCtnlHEusu2ulm3fT8t5/9RQv8ttvySwqnTsnEMyPs36AqbbxCPIE3cgnEZjePsNo589lbvuSk3nMCdMnBtY5lapY914YZLh3UcsdKdX3+dk7jen63EQ4Rgcvduui+kBir7UZCi/dMIeBfjJJF76caN/cc5659oluTGNUyGYeUePNeoL0xPJYjBRgamYjxYcApMPPbc6RYw7VYt8/XZw6SDnhenOEY8CxJN/sYrk10EAi8M+UZfcWUu5XcTq7a31Y538Iv4B7bCc51NpiDaXaUlhqX+/WBiUQnXDLjDuhwtFgRs9fKwZfEcY2TYUbng6FxYdKxXZdtcq7uHTBe+L867e6zPC606KHK51bn50SxXKjVgM3NVkDX4nnnnk9If21FINzT30MgB0EiaAJfUndyvn4AUwOrNO+JJ4i96UR8M4pJf0Ea4G1NHfyD/DASFYYAO0TrroKu30A3z442hyGF1PzP8ngmu4pbPgETDOTinaaK61AyzHc7xBTehPLF4oDdpLbwJta651ikNC8SBqbqXGsIIL01785ws7iQD1h9qajYNBAuRaoG2JoBbgqDWweZAGM341cciOF8lM+Wp7VF34G4GkfxHTvXDFTHZyyFkPjiCctCx3uT9qgbQluiBt3MUx/xVfnZ8u3a5nalBS3d9o16EcKLHW1UBsPx0pymyNhNzTeg/gpKrvXcrIUOzsoeSu0fwaRjQCGAvIDM9+70vmWdvU+nf/ZAxsmYOyo7vjXeUKRIoylc/pGFbjR9K9fhkSE0eLSMYYkodCqh2mlndncNRmreJyOGtXf2BhGawsKZtkC1cLiaFWQTLNVqy3fQFDUnY+f9Zu2JjtQJgQI6b1i4KfCMYZ7mxCxP+Aq9w5BJZ6gtNc0p8vQNIUzesA2I8pR3AhWRw0LmocKwc3ojBVTMunt4aUlmFzjo0QFMIo/YW3juZZWrVl/unBosay+F9SxwSB+Q9F7amEvAZBBUzXVPBmTeZkkBD69+PzcNHQJug6z6Cl5WiOQKC6rYx6XP+ecOpwgvh0uG8SZJzp2FZeWK6iiDegBv+tfJRmb8wDNHhRPFt4G5T/UVtIQFW9P+IerMEptS5uwOjVkZMlRJCOM9tbMjusf3zsRg/YeQPmUtfuWkdFdG89rE8IrBY/plX8+rV1wqWxuhzi9KmFdZMQ/VekdA/NjQoUx/ji4D6DgiQC1udMHbG42vUrGHbKez6Xq4ZLCHSZ1mDuX3neUA1rCt/CjQShTW9A6fzbzjeMbAHtn+1l2QAx0Hdvo+z7UqfPwG/GNBDtHrwz+5r9cl/Ai3Va9UkX4KMUn97aNAT83G4gNMGSOrpgc0tqB6oipo2rsHwC25ackY+ctnmp1b1b6UpVadvacop2ei0kccFXdu+GRfbq/GXhZ/AZ9Vtz4nIsFvhp2LeTDs0y78TgQsqdGDTRkntGKs99mneyWfFeNdARcPv2TUMhVNeJOXPedj0v/fE65eGhhbwrdaxYAn59To8nS20Tj4F9a/SpuwPkUvT6WLqfBdqTgA5qN07zHjY9HbJxzC0tmxs493XUtOZfJ4RofzmoPWHI5At9InmIK21/rOw47sHPiaQ91wBWtGoAvhUBO+26uKMSVD1E5wi8pLp6VW3FzHomvvxiDFeXdRuvuftklfUU/mjt6ae4PZlDQRZYZEbU/Es4f/gZ/o4zjsemi47iKuHmWYgPzj9PhKV7eMol48au6NiHQ0pGfK3bfWDRhBXl72XCTaER2GuTnnLY0Vr4rUHfEV6GRjq5m8QbjY92PHb56mYRxGOS5YokEsDmkjnA+k0IVBKsLOqtwawMfxVDOObvj6RlAKIDyTv44Er7drrqVs4qg8pKFcloGkjy01IYHPf5U8JRrMzJ1IP2kX0wPKxyhR+Yep3VVPqzgMItrYILYRbKhI+VTXj/GRHu+ZzH/FAxwAc/+5BRt+3+N6a3ClarhkR3mAaifT9FSyKS1gBPDj4A772LInY58Vd9KVVrFv/K0szj1aKlggFTxqgHeTQvVoOrfpgOfXS/NDUXvUOtn/HP4R3Ja/P5haww/0pUKDZrcIGqZ8Nf03dHNcEhLn3iCc0fI2DVaMoPfwt7nro5kQ1QMiYDJBY4F8jCNb7zduf91B2QTFfs69HTUyVT0Lth9cj31/RWQL4HUFF0/vZ6G3n913xLLquAc6tOWI8hkTmnvu1NW5uVCKYMd9thqR+/bxSAaGgRy2qtGh5Ztk81PY0Iisx0QrR/LHocCvTsqTy8md/Uv9DV020i8klqc+1lhrZNY8OONOchQJsXLdg4KSjMuxeWDLSzYjUZ02NLhMCbcyaNmLU+zHM7GoS1DlWqb3yAaIP2yiAVnaWIa23drWJyJZCEAyvxL6fY6aViDI6IuwimQ6MiCOQ3XeiqbrwJAJMCwmZN0bvjs15Hd9i71FrTyhDyi0YJljU7YybxQqhSYBDi22ge0bK4pcaMOj7QuBp4IUmVPPLxV1wwzwRtXtuHvDVpR81KtSAMqEb0tHMT7hfx/4WwtTwzU7UY3oAFUcuJH81lZJ9NUkny+5jfyualAy+2oVCR+/PHqbWYTFCQLtayVU+ITu7Kah+LlWIGJACK5y7C53Xy1M5P6738lLZhv94fJM2HOzionI4wRnVC4UAS881ablVoMVKYBSaBjTdUvOp4x2CisYicZpnW4p/SbDX0+mnpt95Hen1C2AZlB3aVGAI0VwfcV3X0zxya9ywd9Rxy7/6bGLbGlPrZvv3LQGU+mwFI23gS4vHY9T1hf2i6MvQXMm0m61AIrqr1A5mEbjxprsVS4XAcQaW67gL3rd5Fwb3BIABDeEsHvP/MF7xEXEw0Oe9W0/K7KpBU/LebgNGaO1t4p6ycy2kPtTldmjMuJsLQHAeKIv1Q+ZmdRqzzUR3V+0zRj76C1+KyxqIDz77IE7ApE9PXElsExBkgI8zGv1pcJG3SGU6OpiR2v+SSbFiCtdnZlFuYbACGnUYfi1uEpIWCjuGpNRV6NCnisWFxaxZTGj30sgsGAEaV+C/SxaQYVEcX2cMhGyntH3US7ZgnlKJHZiG1mofFdV3o1i4v1mUsQeeCH4z7GxckAeOLnk5WMow6lKVyBpobYVVkufo8offrF4rwoVqcwHr3hs871yZOqzOdb9/6Ob6QnxqubxqKUldrb8wLUFWxIcORENmV1eGS7kfICZGcrBd9iF398B01AK6D+yftR1SJq24L++y7xW4tGIEV773BE0UjykfL/IJWvFeR9f/EvHNmeupnA2OqtBWkPAGIIBLUNwQj9E5OPCoE9E5f09dFBlj8KvgbUuTiNSSoor3/pCDjrkcc/R6LNARXfcco8kOJFvLGXYVDFpMxyIWc3yMPoIiCL//IO/RL6TPu5rbpv2t+QRWnFY4gJYdYsR/aAC290Lg44YAFYyqF6R48EPOMYgH27OY5sN4gHcPQP4QSb7Wm9OcbiLXiy3YK+MrXZWh1nrqDgNr2UlUJUj8dTfu8uP7XCMRcQlSjng+GY/AeNRB3eenPXPzkK3cj+U+GAaDiz243KwLP3W8w434rO1JJ+AxVneynwwxrzu7CH1bQvPIk1Uxcg2LTVG0jKQu5DHyUXTDv6Q/ezUT6ZMMdS1afjrAGvumKTrSYZPebuMcpjBVZhE5ETnlsrqx/lPMctLLCG5KVNo1dP50bCrlV0wQ3rxHA8Uqt0aPWY1q4PEHOrG4QjW9NcRMCXiMcE/cyD8i8Bx29LaGzU1IOAf+MQ3teQcv33mhtpUXZuz8sfH0fGLpP2Sc+85bXjaNFx62z0RcC4lDi7q9o61wTZMxSg1Riadt2ibqn5y2uwdjCOwiaCfy9WhGoR5NQismilYz7GD6SfXNAMYIEdrA+HDrRLJl+4Wp9/Q65xve+FrhNEYFNUKvFm/F1/IIW7wujmResNi1Avl3GXiAs0p1KC+aC32Gr1TczgMscSRClXscpLDh7CYF3nnPOTlz9ZDCq2/yrnuOuD4Fr+hOAIkVtDY38jP5XLstt/bsBMXRrO1xAp5n5ni8KIgFNZcS7xhLxtuT6tKkBhp4hv8qknA48swxCp0ZdsDxYnOnW7Gu8UR547SfgMp/kuu4cE8yzqw5qAxg+VeI7ouEWkQPFl7T4XDdZiPTvitTvkg+xE7Kkk1dltLKwBIFtIkjA1gD2XAlfFdWGmjjEcaCvwE4coIr4UI35BQwUTQnfRdk3BQfMallTenZwml6OfjJNlyGExZLRMgFVGzoQ2XPQaK/qVWJYdbKo0MhfIM/wFy9sU9yM8tlCqOEg5AhM8IL3AZBHroWzC29lDWn6j9x05H+x5tKHjiP63+CyCTN0BcouF6W/usblyc3FwH14IbUQotjvGGQqshwCJDez5K41mM/WQVpkun0r9MSxsnCdsFdVWW62RvqYfN+a53kqz5vv7wujwNeCSQZGUHqhDyzQ8K6GiKp0Kk5UcKQCPNuDoI51fTAZcD+CzkCu2KPmcY3MOIUqo3vK61RqLnvSspgk+YUmDIYYhB9N+rlfB8XqVPJnI52U+DI9J4arPfTnoA7wvfKgApmGu5LbFrBS7XkEtCiP0TwGV+xW5QgLogEOlTJbEhefYAzudfDqf/sbJoQLJfKMMkaIQftUFEzsylUkGWA40JBAdC1Ghq/9FNdiDpJPR65J2s60nakvUKl3yy8/XjCD+F2f6DrrPDQVq1hMSS8hyi7+6RAK2tqjQImaPX9LBBFVatw5nC3hKalJeNtnVL7C/cW85mmCQuYW2kW7tv3oULs97GOVK0BujYyJFYSv2udclXHa6p7p5CrDMZxsHUdhsxbV702e6NEOGyhLsynk+tSQagU/Y6TzZ2GevxmWOFoEaZqhnAKIM6hVflT+gZmQoZt+Uy6mC0LE2m4BE6QXVHpcp4gL3YRfPP6ZTAot1h3Mrhg1r8CBslKFFweBBV9GnKnFXZAwsoPaslnTIVnipkILkTaicyvwgANMQ2LxYeipDm6WJ1VbbDzE0rHIsTsBrG1oTQZugVIm+utVSAAyhRMaYZqZ188bJJ5fEq6o1tDpAfjNrtvkqdTD5dB9lwIzDwcBdCIMPhjA3uagPM9WerBpVSapa34R2n765HnDfmlaV11u9HVluRBHjQkozOXlXQOVp6WbJxyPyhwdX85Gxb+o8BEl1fZhMNWltnyP1BYi9+AyE8KXBRkB0WNPPXzraGCN4q6EUckLRTF5OvT7TRgxnYV7Mdp5TAhjRVOM3LX3P0OvQc6Q7XYv7Pf4fPkxW4dYzF4CNvwSaJ8JsolGu8EwNnLe4kAKBvsVPFpomL12zuklsG8GDqvC88/dOMnvVDWxmSpsXaNjqRXxrLNpKp1bK2oK0yfqWGSfjOejjw3ZAo59hppgDAfY+Mh7k4/N9ToBPQ/BT7/h6WK4YeTlpnsPY906tOaL8BXNQKWwgoyCPZtvZS/gdzStzRvpc/2dCWkzAn2vLSuAmVw+L0agr/6evduSHh02i9pvsVuhtCoh0XsnmlUxEZ/tInm7eZvuAtwpeVYF/UX8y1nSzOCCjyaPXUbd5c9I75I6ZjQZg3mr0W3HLsbt4GIN8gvplIvvIo5d92JF9Xf7PNa6rk7MyHvDKhsj9nfhfief9nt1lVQh/zK7/nTjGxi7uuNyTxkR8zx/4lP/8WxV0hISBEIAIhHxl4ttNc/ZrUVpR4gMSdhC6WVnAO8+Td96n4b7NPZtuCjuEkxPvcAMiP7GNRpiMhwFqCa/GWnYMV5mDMjX3o1wa4cqDeNzGgcSHAiONh0ShSTJYVdT2yOF9DXKnmV54AlvAoieQUoV8QG1t1uQBZngjUlnhkMNhP4B5ZBm/XFUy8uMoPSl5xBsePwbDxzO4dQfuUIV+WVluhdNIE7YuwiDpYQSGXhyzqyvJ4dskTFl0I7tIRl8F/XuradfzLPFDzkkwB34xGxD4rTBBxt+DJg092qy1x1DkktHr4AaMRmTUtTwLHW+BHONCZaqfyIS8rRHidXSjrRBU7xVfeLO/F0BWdQowAusnnAAAVufYZV70+g/ymPd/sCMOUIFrztyH6rqF69LcGGL3blu+D6/cc/1v1lirqB84SngEGowJpKvmxuOqHw0fWwAEpU6wNVG7gDK8+k4fAuVNBBY/KUXnL62ZpaVvHDTyAcnEpu6EeaOLEFDuXkpqeSz2wu+4QaY13dvQQLEIpdHwevX+3Nw0GR2i/HQ3Ld9tcGS3oNWMDMWBuEOci3H3B7uZyhYPLS23b2eAP5uw121kUcn77sV0NZgikCvI+5NCbuAGj6jL+A2TKrCf5HA/JgioeDWX8O83oc2OXEH9GFMUCWOM0BnSzUNInRnNk1noURMMU0MA4HPImtiX+uo/780zxupIYQ/tbBtnFtlIMxscoTExuvWMOfGmB5AzYKxBA08POzx9+Rr7JAOk9JrC6KdOLZnMe4kqfFgRnmyywsVsvc4CRbugUv+pXMFAog+pCdNvSMgSMiSmQDV3NHFxVbA66isgJRvHMclYMt7gHMHRSUKHxeqZMSbFZutYs2u38Z4hgwfO03Kvxw4ue0hzEmw3Z+VMhefCej0myqA7+AIx3rc32meaDJe204pdVJXMwu3hN7ZIjrYxWzeDc/mDV4OywQFjB3gf6lRwteNjSWnhTzSywV2iV5fqrBTqjQjuifUIhHhU7umzC1gX9I6pggqGhckb2Av7ALZKMI1yiYxVE1EgyjT6x85rp+ebVEnAnySCp/6KaVu0V3TTnpxbyOSmR/jSnbMaHH4wsaZgiifYC1lfGKC8HZ6gx7YjsJAhSandKFkIWO9w312eUdUGZshlupYyFvzxnz4QmyTCqHgVuBe9ekm65vPClCh+b6V1szJG4QO3OGuVCHSQ8T2YLWiibZFkHc9Fa4kxYsS4yOR6pBW0NYT3ueiY071H6rGvO755BF20mO7Lac0av6jdR7Kw8s6fLv4YX0OqEOZlArXqB6/UtxHe4d6kMGy2WfLd2jlqAdKgjG1qq7QGDLGItcNZqEbvG0f5g/v9D/+wsf81nZvC3QF1a6pbF7kNce1v3d1OR6XoT5ZsgTAZrRcqi49I3HFsHumuFpuF3eaTTbmG9C7qsjMY59zeRiD4netCqlSCyzMFZV46B//9mB9LijptLUKWb/IUg6reudJPP3/i26pLfMr4RTDV2exfzMmsSVcGO+c+Cnxo8vgkNW5sLIe+rnfMeg4+E9rF+0fOiO7QvKxILGzGyo7L+somCaD6x1/w7bUEtyHCtlnpe4eYgaHYnVPWrh+e+ty4zLaZ1FrvR/PLFUvqsf2B6z0WZT+TcHVxDWkQ6s2P3Hq4XgJFE1I1TnMR4XJamdqgedT2bX+IqeOydKtIXXM1lNuXnW0hft5nIc19zyP6Lo3jwvXzmrXciBP2xSvgnvKzaTk+b9NQ4TSNNc6r7giERIqq0+k7cRW2u1GiJkkWVKQfmuCosNOGTerS1eJskdvH9Qopm7pVRczgV4YJ2Q/RnIACt4WbeoEAkh0AzCvkulTXgmasmh2c1Lp/mhD79y4RhyoW74Qg79/669DFoXOq9tf5KV+x9mVlI/bLlyyM0gnX/bAFD2ROKm6gj1u5HU8xFl4B3L0YdK1q7kt4NVIGT0nZQMpUSSuWAfqxUyNtpCCPICd8r4dXepKBPyAo6eH5OtlZX4pG3iqV84lAXibt130jQmAPdjMNFCNJ4tfpGzS6qOieHts0bken1/vNj55qLVJOr8PD1vJiY7C1B7fxzzRyqyGMufFU/PaZe1LUgRmVCebNnkKWcXm5Ch2YTW1Ja3D+ureVyrpiY3vTI9REZMp+hILzKKg8kun4sPF/dZcCiDUvyYzpFkwwASmVulyERhe1W5ZUhKt6xBca/RR2T7aXxmyYJs7IV1af9kyhCmx+0F88f4vkjjqsk+GKYLZ8FXTvK/vWGko90Ohaj4bvOauycAkbtGMhVfpRJtfH8Tw57QmYMbUoV8vCwYliBUNCo0UMJsVMQxFhAZhJ2JYhDo1fNythnXwkm4630vBQT2hGZvEKyergkb4kuQ+zEFkXWZ5ga4mn0j/kovg3MtAPpY5Ku1EVWOGWpJYjq+sH9CICDoqva9qPWIzTcwNZ45a2nN+szO41i9/6Mb7QRmknGgY2iEfCLiHhOLQ9jIG26BGRslEqN4ffXhmL42L/w/3gbATgeKZDrndyjkmMXvVk74tKgtW3dU70XL9JSzl7xkIdlUKb/N/NHVXTFgmqIYS09Ie45ZSz4cdMRay6x8S+EekAgJchF2pe6zlIW0F/uLXyDm2c9Lr6x1wUX2kZDLK7YszrevZfcH535rEUAqJQbXbgl5/BPEnKTgxaB1ElwvA6q4DwBzkNkXhROG5e+83vvi/GFO9FodhvQ88HwBmFwD7JzK2VDw5bD3FiUJ0E60ds4FrgIwOjv5cWteNWNQIZ+MYD4rNrTcNKQn7h2T+yz13WFp2XF+cvIvV3iJRfDLWBEWWE5DU8+kIoqEHIN4BPJnJbOlJzcUVAVAPz/41CNNPsp2kGm7ea/cQJQeGa3yEZSNkjDYBbVtqTY4B4/X5l5/achY82slOhThzs/To8fwXvHwAfayPGGL9KrhtzokfQDpNDo/3Zz9904JQ6iGUl1jIG4hIPMQLjXnEf0JuFXq1v82sqS0DFvIfl/Ap8AKiD/6sBtPMkK5Qdn8q74JqJX45+ipjetEDXoXrr3jlAXB1VykY2TFo32vroZRdsqcRNmi2NutFroVOquRbpUpE83KDbVkRyozU4k912CyX7yS+pB1skQcMKqV5/A5Cva5PwZRU3H3H3f8cogGGRj1iG8bQpkosYuAbSIERk3JKATYQy9dG/8ohzDIwFjG/461vIjoTgJRC5ANAhU7vQpyAHR+4G1YOuZyamIUVViUPJM/rkzoYFWKE0vqV4vhacylv29VxaqrEN864mmb85c3KV7uKM70Vr3Mj7xg96n91xv1LHacYfO+l/W5HuoxeJ391IIw0e1fS/htcxoJ21CG5n/9HEY374wjtC6O40JrVRzQ9JUQRNAIQk0fOxJoHNbkY0GTfexzKWLDtbFqwJZ4WMVrAt9HWSz3NaDroW7sv8AZ4YLfw/NigQgOfpKY8yKVtB1XGJHf4CP5dA0+NHzGr923jgkO2Lg+Co0FSywyUaZ0rrvfTwRui1mdzL2uhg4vibE+IOT7HQCGf96EMp7Bdt1uqwzYmyQoMZjMrOjimr1dl8Ui3EvBHdknOJqHaeqPQVE19bD7py7K8QWDLvOKkBDD8g6RJRWX1qW7BFJ6vZ0t9a9TP5B1Tc5/uqPO4qxzaQyUSY4vqGMkgN31VsbsxfypzGjEhtRIJT6XTSwkhU0C7tf7GJfEJMZgALco2Ctb1MXP8UijOjV/rHOZsirZ8Kh6OrKcBSffkFV6Ukq8cHSgkq7eR9VZ8uEzEPtnc5FzBBBltO29r7A1KPKR6Au/L3TJ21Iplaze7gaIm9pqE3DUIhuJPL1xrVWoImJ+0rfgFqLIhJgyxP6lbUM5snlRCsXkmEVIbdxhjgkV2oQ3z5sTHIu8yaZ81mnUk36Ea/Uh2mUt9+Y4qtdYsMv/fQJtxWFNNkYP17LW4a9pUKcNLLTrWl/3dqMxd76TJgVtLWME+ObQN4KwXHS6AppoTqNJMxsNj8ngadoXugjrpE/sXugOamd09J5sEWi88ZVyuUp4fCZvyy3uVE4pDNc0NFX+GlY80HMvcrFHe7fcZm7mylxowAM4dYWiRgastIt3W3jC3S8jp2znsRvKDCPFEshBuFOzDD8hhkKWDt7wkKm24GnqFo2dvhTJs/xN62O3syX1DuTna9YKaU308lA3hAQdq+IPZ1mfByqnxjb9QypeH+By0bG+ZFGy/9NZqrmoergYmTW6FuY/1ck0p4BH+LeRTVzH/A8Sl5nuvM21V9fiXKKHDZoRKK+ZDKRoWYcGLe05WbWf/+J/tbLjA5uix6VWe887/svYP1WoPgjDnR+yn718k+wHhISmxhLC6sO2ZitpGvJp1Zn1Two3IqIp8ztpULUfp2rt1rmjB68OLIk6ffRxjNbUqsmMKsm8XmeSQqh5Qux6JSWtPSlCej512To2Q4fOT34Md7E4pyYVlQqKjMc4+DHC0CuvmQ73vkU6qnCGItSl/1w3evr480goe5UkhYNzwvZUisqZvy/MOhHEZEdLgphqsu/jSueRGyvZKrxBopFyu1yC1NwTrIx8/dCjLbcR6GYk7SWWcouAVXgWQ6b/2Ye+emuHgYGFFFvvPV56p/CU69Qex6QNSV6KYRy9Ihkp2iIJoXN8ilv2HnMfH8jVhcuYwtrRPhOgS+mjvCN6aJ4p3dW0myOsr4Mt05/Bo5HTMwcQaWCVUxSRyTXxBEj4v2/PxqTM4S08X2vuWVQ6GpaffwbR+vkKBQckjpH62siWaytWnFkPIsc7pug7ui4bwq98P2MzrBTmAWCC8uK91BM0czfqjU+s/2TlfIFrNAhGVLroy4WVuM/yaSzoNVgMQfIlNmR6JcyxXQiZYUPow1aVk9jElcuLw7HrORWpqMntxFH1RnWBjrELLvrM8vNVQR4p+sJWrhLVmBHpWdWnSSHZRue+d249at6fdX0oFHFc96dgl0UwLWTJ583eyojH8y2b5ImpypGRJeNZf1yePZGNRom6endl6Jykg8QhDXZuuqTh0KJ8E2c8Jd4U06dkUHX9Qgovq6KV8OJSdzy8Bd0HZ+K4CE9HmodTkcUmJuirifHTxKceILpT0AXbbjorjWA1i7gp7x/TNeRTIGmucbP1aKGFgZXtd/MzYsq2pbyc4f6sdFZJELkF3mZww4n4EVdrRqyo+O4LbxBh9NDmuwT/y/5IiUt9r6WAgOKf3Pu5PCC+yvKyl7Rkvevjr1aLZmmgU13WM6s9tHHRshQc5sb0XHHIv7KvAsmOBF25OMB09a1mwp3/4oyWki2B4hnPrqMNmQCNuiTOvdJSLQFct8MaYs3ztneahJlUBAqSjOnvf6ChwhMWCrgAgAD+lljynhvm1xfTV+yLOQj6qOs3cQAwpDyZyQDfkMaTvNI10hD+kUxuENVtGdOO/5BQYp+AM7iV3u5fAtu29iYL48Pi1m/1kcNjNrcqBtMTVz+sxaYh0ZVzDFnBg8FSseeOKfW5dsX3HPquzY88VFYxs6Csekwf27zbm9tUhf3637WjkJki02EmBoLe6kDo+QLKWR62qohFiNaxfR/L1kNE2pP4kZiDGRMWEBZ0QMvvKySs6XEIUhwf1bxbnI8jKvozjkfWCg0jEc0gWRvh8kbyS33Ky3ZKM4Fj2XOI8MIG4ZdzGaQnJjFhbNtC5WQtLhpD1QyQmfhzvSmMWG/Eohns2w59PKIUy4oZ80Zn67XS761RzJdajlbwv0q6UwKbX9k4OOJLTOQ1MF7a+9aujI3n7zHLtI0ZbXfH22ue3/2cgkFgPONLl54s1OC/RnEbKgy9w8+dVwYwpInno2kL/oyJHdNu8paUZUP1qw4TBKSYnA/sahHdJcRSct+Dhr6HpC/IcCRZkNN6TYbN6L+lJ4ysrpk7gxQXF42xCgeJrDEKGgHJqbYUWAVyoc67U6qtJYOw8UwT5CROzNtb66lxZbhGzcnRl64gaLvmGmS4v70g74t8DW1anwEkXbHTXOIwh2oUHtJOvrNaNzjJmiOVX+/lV0OlgZA3nXFfV71aJ2xsMFYd7XJUi10YvdEVDQOsDRn2ClsGh80x1lDGopX7GbJ8VDgq9YI+BEsHo6B2bn9vHzE8Zykc2+XxerJ+H/VoSvEop807iaCeUlHDmSv3wfDyOUvfcAbN2zIQnWc4S1P5z5vmBDNLnSzV6+qafolhCKMHeI8+BUS63z3pwqBrCRpL/m3w8fcSSaBW2Rv5QGG7T7Bu/CA6xCiIRvrJyebYcLVvnpZVOuScMnShPUA5VpstwEOyvfdaI/63bw8qJzaOd8yFwmYvk1nPpQXgigakJ5XUB+3ZB1WrGhRmR79yLlf7PHUWEndPJZ7+LQOZTekx98+6GJtj4+qFrZOeQSsvWdBcovbnQ72aDGOGZ6SuWScJE9BWVo56jQEQ4uguXFhbuSogO1LY1F1bPGDc8PvxWT6T7mqbv9S6PQRnlNZGkB6b3ixC8JOkAbpJasnFqqpcgh4n21RtlkYP8dJ5xCuD6W6r5uHAYAi3tAKoHoleF73eKzaxYfRB5lUIa1z/o4yNwS9f8gvSn5N+9QqSvNaERH6tr0j3hr+MPTzwEUv4EdbkaTVK9kf3lEUCovLRzfE7DRwX5rGlolo/Qo4l4eeFHs962cznWr9n1JQkRAjfDIMZ9VTwRAtPvCbGFbvF0AgjObpb4FznhY2JmerzxoEOfUbuMSLTzjQ0+wQ7p5fyGK3ZAHQJp9MbUck15KCGXZSDoMfPqRwL/bNo8e1FPA6nUmHEybbSF7FuJd5uA4SKXJI0FDH0BxBJVoSFLJtNsnd47bNDB4g4ONzXwq/pKuW1r812C0ROZPiFap2D/1rz6C9JqwQVGPTGe3KZH6fzdPJylS2DeBfnkmcJh4KUYEKUvdMRV2i2ppJOrjEc8TQy+U9UBlIsXANqTVrbDpRTHRVs9QAC9Aa22uveQDWCkuwvOu2vh841xHAasq8MyYJzBKgHDh09n84VJZ/400c9B7978ejcSFKz4iqej/1G95aXyWq/7ltbDBMqJm1jN6SUySgU6XV4vGyujVZ2sIVz9nu+ND3SJePfiYyEu++oSjOJ3hNVUy6e26afNY4FLaGmA+hNdYRnQSxVj2n9CX3zKnIjHQ92jrs1LByO98G067KndDpssDtrXvHEcMNkO+OzOftoGAgW9D77xwOV0mFS5rXZILK2VKXxEwIXb+0q3GsZ7TH42Iu7vddjF61Q/gBvfmKzYFKCarBBl3vvKLB9eSdMThCaXt12pWDuouba2WZLLhVgAmX1rz9b1US+ihu19ehUe0YfpsTiewXFiL5jAhyUj4bSALYTRQhjlEh3LhJh8hmEMcs1NiCqC9+VV6aQ1z7vvKFUV/G5EeiUJL//uwZ+gLoakb/ugf6is0Q79NHQkOtSUTmtaAVsmt5OBgzfJ7S8SWdfr8MgXQf22PALJdGsybtjV/tUu9ymmZ1nls1XPF0MuaK0oGtfTLTJ7J4SzH//iV4mTiAOrScjCEK/9lzKTX/qD3fmdZ5OuoIV2EWqNcQQf/qk7MAAAjcHl5MwFN9Q1LW1tub+wCrwFCMZGCyCk/jLnk9nBb87z1RGNr+t4c/1u+jx2NHCWA0XrVsZBl2V2FKEh247Zx5zbfALb76Ifosw4zVhdtfEjQUH/ijPZ7z4/BVhGCXvnsBpbOBFzVAgqKCMtHgtkyraxt4EY8ZTdnpc/VK1SpdtCYqbQpuWOOJvfNEGuau/h/YFjrPdJB5Vjemb8LR4+jSp85Inhe/VO/puH4pF+/5VnJUhNgW9UHaE3OOHxchF1JQkI00Y7fsDoQl90BCmW5DIO6Co/RMrOctZav8P9O97pLKoEGRisZbHh3HEOdEkEs9tksPma38W95f7eWJSEMqHDMghMzj3ukMWzEzT9k2htrtDGWmkucctWsWrffUR1rJtoN8QCrNq1BoVJ7STZgrl2P5YxGU/FFSx62x6Rq6P7V2mXRwmVJfAMNEdmMmEHTEIAiQaGSyQ3WuclXkcF/pyzD4IOpwbxFY/C/YMuDVjHjeiB6arfH8S8U7Qne4H0EurzbLz/5mYum3cs5ytQaiSBwHZZ2sRBoBtMIXjFpqgb6daffc7pZ6HfnflmYVjqll/PJXW0nfQFc25u8ThKD4qjbqFhRMXFQsuMjsha5l6pn7uDjBJeC2UVukfwtb58jhybB+Q1mQLcmYe99SdspjhBsnlj7lIdWzlZdkI2iR6RXPLMoXpFRzRTeSU2DofNLdfxmZsOvTXlDuL/L9q2qF7QAsAIwRI2dCeH5RLsmXxdlV6vtYzclSzU5b+nhDYAdA7WeR4BMiB+ySIvkKe3ClZkidIpniUG9iMC0uxl+JyAM35jkCK6GYS0o6leJXK1DjUkVwpZYWdmuXtKjN3J1mdaSA1Aqm6tvq1NVKlNcjqVLLjgWTYtDyVj6o87muFG31bZWQYNkkeZD+WSxK59XlPvxpQUaXWbj5LxFX2QM/8k0rVs4DJ3LDnGMBLqOcaC3wlzWXZx36NXapUv4qWAkZq/Ed58I4FpxyLF2ZI6OXnOwzutAQXL5a4X+twIVYX/0Xrg0PKmK//yAbyjfwDzBTFmny5mtdEnVtjWKXVX38Vc+n/SKVmwHpKgGGSggYlBvFcPaVmRun8dEOpMoRCDpQ4uZtzdwkFueKtx4bHswqpGiOStZwluNAYhL2GW8TN4ny0zCPF2L7mmuKxgVrzPEvFHk0XKg4dWvYOSqaHxtCFiDRVApIl9Gxm0jB+Reoebxc6M0mN600s0SQIC9S1rGvJ1s8PSz0Evv62y8t/nizKNqS/tSFw0kwJ9y0PaUGav4XjEK1CkQGMvh231nHEkZ0LsVLVzrYPLpuHrDg6uZEN6NEQuOzIJ13Dte0Sd+x5HMrBSbabfDdx9sDdC34GI6OFRSiLmvgPln0EpPdEZ/akcAeDNNVL4cTr0xKm74EKWngZr+S1kbPHQeP1MFHM2Lc5X69Vye8Z69MVe3i/qcjq2fcCoxW0vVwUingutNAo2TvHyeQH2EHxGLemeH+b+Ym5XWMEdWqvANKsIFJ6E3pvKVxR6LwFwGL9wK14mm0zs6S8pdFIZ3BOqus2rlDtO+pQGQHFoOnrY8WKTDyYH/lyikx+MlyaBArKKBpUIl676J90L98v8kPdtyKVO7iWu9097/XlsKxPCyUfDGPRTeTMTJ/qFR5iTDbwFewChXbFBoFdbt2511O2vQ6MGwpKf382k83oeYDdMV15nZCxrSJEDX7prQv/OeJTK8eMPABjoYBkcMVeN7TvT0++2QigBRjILx3uu4IPsXcuIohbUyNHfNisPDeNdvZLOdtLGLlG10iR85KbIq5Qf4tH9RX/zDhDxTJp3EYxOdWHwGxBwQI9ryihWgL7OCSKiPV3hoihkwU6mIs72tKd5miszZle++s1pIi1n0ofJaKSKiFXmChs/VKQTSwrkKCBQ9OtZhktdg8HRVmYntC82ZLAjulI2WsJNQFmey8U1pzP/rQ2rd2P7sJp+BSx5V4Mui66q7M4ttIczx520n9VKJVu1/r77oNoWMahDNYLnbWRJZz6RbawGSGu6nrzfjjckBD2w8ZurcrASq6lclUpfm356udMKF5wwVnjElG8BvspxheA2VkeazGg+q7lEZ+CrvuAaTV0MRUc38GeegynwjJ0pFK+K59rf+rQ6HVaN2JshwTRkRcmCXDmZlMdEyzRHh9MDn0XefbUPLWcEsiLBWNpoyte9O/XFN0TeEqR6iaAutfCk2+ukr7xtJfQ95X3x3jRw+sekYdAPnW2jdHGGemMWX7R/LpTGE+affJdeoYhPA5vMwnJrUPlR6+s1aoIwVg03zgrp49AMZ1dMy4gAy27i4UYADCIFmhhQcORYbVzLtN1j3Z745IZZJIQJREWU6+/29RV9DFdxeSYGgaCwDmDg0fQsBAoOvjSuaDYJ6jMKYxiyHe1uYZxRYBBhLcLNRVBI9Lzdx4Ut0bqKRghT3Itpo37BliFZ0Dghcp1ToMoMVbvHRGQnTP1uy60L3cKua2lDCAHIvnmXHQyD8G3aZlQXUv7RvPt+SqkjlCrYDe9D3bjSsaIQBqmDmi2tn19jn/FZ1lzGEzo4k3Ez1JWuDlldL1Jo+7ZBkpgQSrgx3j5kqZPj/eOlaARWgQE9nRPmcEeCOg5cxQ5loZufrkL7d+bSgnZs63by7Bictei/QwH055m+ejsikugIud1kCofpM62vM//BU1anrfbljLpKfc+JH2jHfBN2Ye6jn0JYw38vW53YcM+UwYUrOTjJX4sYsyQYsVy5I3R/wZEqhlLKlHOJFT8Kf5HwLmnalIczFSXCRwnsejCwLcnhhBpKyu40fdn8V7MD39rso7cAEh+i7INbTxmXusTtKUgvaGAnVBF+MyqeMe+7kvXkA+FGkulGFr1QDiWVZjCG6E18x5FOL3Szrh/2xpkHCq0+bRkuxtVa1DAIbTQ9DkhtbmznVSge3GvoC+YoHLOEkPG2g59ggKG7r2Iam1E0Egi75xMFjfo2uqil6XwwLs6hkSZGLyOgfjHP0EOraPB1aakVuwKZ8QB6MQautvPywdcQj4EQBWQ+B+Uk1EUhxMNA/sBIrXG+vTD1EF6ncgXTQMaZagyNjRjyup2ezBBOwaFCme5eHMerz7ifreKyYEbC25w3REFCKkwZ2FCUSOWkL+hzzMSCFUxwnPmwL+FrMClbK8hPjjvm1DP/6SxNdLy8vYpPq2btZkKndZZbdVCFcsI/W5eMfX/IqBCJvxqO8QO3aK/n+PsUyneUmW2Stk2J3M1VKy8V45xxx6huUaGvwlAo4ED9DfoiBXmYN5nwSJQR4v6cJ363xIu/ZBZABYMQ6KutxpqHB1VhxtNx+IHyZFVOkZMZ6r9mSI8ru4O8Ghme4+eAH+a8uqyP4Xf2v2Csli55dPtw0pS/S8wvfbipgMhQ0fQDsx4g/TJllIf+k2y/mu11z1mNjR8KQSGOZDALETQe9L01+FidMg82NglyYlSUJ//5mSTJnw+p0++7TEK7yrXXWWWeo2vnYxthX8DyW+kDGfFD4OpGsdM1VEzM0YFvx7HPBFZTXmqH3Rd8ekJR3ac0lvjcUUDDfrkqEccrVwF2YHYB4xCpvxe5Cr8OTZCXPcN0p8ASig1wfkIJ8YHzR542sYR4FePlVwIIrEC47fwLkhdRNCBKddM1KVGsUkh0dXhvJesKmupdddyg2yUhTmhvT1x7R9AVBW/wGSp9SiMfHeQJwhnwK5k3/BU/rOg99y6jplof3ANIDRWI4IfYE403WqQZBOp3VtyysYFzzE0+GEQwM1PooRxXXOAMh7qxYbFdgWo7Mfdo4RhzV67+vdZeMcMMmw8IZu1l+9J6TNgyyNjjLinqtJLEwy1Ml3TknB8SeOR7B4TIyYTLcEeJeSdTiv6H65jOh19PkbVHnBosSf52ziK8DEVa6q+W0VtvFTMXqCHgksjbBx7YPg7po8FkMczQXloR9uD7YOsBGJ2OHb7LgLjsdLYwWz5P7G9wq3GGrqIzs65OSFpmypBbox54rVT/49FPzwR0+q3WY1g9WsJnm7Ck8GpAJ9tR908BVoIK4Saq1HYmhIYxI6KmK36vYd037EplaIxPSq9qkLKiLHwqeLINWxBFhYWI/6tT1B7nQBKJ1tbHqlaVN4OTXwff/dThxwIJbcn9s2nyLQ1h+iCyXJsyQlq8hEGngDwaZEU8a68WahRPCvK28XvMTHY+kPT+iQwmgMrE/JhYP6vef39rwLdzw0D64PCXwUPMCOZOdRvG7SWmBLCeNR2uvA3hBF3FfL8vmfefsX+KsaKzdk98/wnzOFUSAn1veB0Br/XKaM2dIxgWToWtoEg6zBURUFrVLOMtAbK0bD+x/RPgZGRgc4p/Tetsd5bGG41NTpy74jqeSjZQxgg9Bk2HdKv8LE/OBdaUEWxpSbmWilkGjghJtZoEL5nZ4eFW2SyvDVC0cm4xUmeWDGh6tM1NKNGKaPpJdrTlCGo0XCIA4i/cvpMEW7bLpAw/rH/QL2SwF0vsWKzQbKERB72EG+/hRXoKKroY47e1IxFZfnZ8TH4myy1wyft6+y7grPZlC47Uqyfr5DQyqxv8XyKpCPJXPfMwGj9M1U6CG469Vhpek0lEvEJn3aPGoHWfsywjuwSY+J7Cb8UU/EHYuTFaFEkmfZ5gcVdN0dF8dFfa97fAOV5gjkUxntduKmo+WD3/GL3+i837XC6+uCcbg/c13Yp4pTNE9am8EPDkgd+vyOQd243UDP7JJN9OBSUmdOe+TDZOtSqzJR0Ov2AdWnV6RJKr03VmVaIca9e2lNe1GTDkAm8cGrmcTWRa5KVX+hGCm3nXLwvR8YLJvtI6DeYwBw0BHKHm/CVgbMlI6zs1W2cpcry0fipwr9eNldffG5HLabdIG2thkkEe02o4OTMsW10/OIh2SwbgT/EddBbbgjtcwiUuxirjLbWxABX0u84miBCNqDx1FCzLyk1DnPdhJHxh0RoYobxUVzf/C2oXChiUvNR9+8lRFIzoV3h7qs5HibH0lVWplcHDxrvc9DnoG9WXCMdosMtfZVtfZ1m3KbHI4VsdRMGQO2o0nowIImN1QyJiwcavlHDCCzaz/ByJmpG3NyPrJmdC9gi42Pl1LKfgx8ALSDStJ8X5QPcTHWA5fqVdyuxFQ5BSYQU4MU4ey/VBqnXlQ4GW+UF7tOhykXQJKIO/EgN4u8uNX1iSXDYicP0h/5d6kIfZEJVvH7O2ejvh9jE6YllBWFJowyjKSuvoqERs4WazQYUgX1c8R9p8abO/2/r5Alpja2nFo5Q0KlsTe1v4Y6QbPeoGeZ1PW024MxemXCfYsxVM1rZLjI8cQsXJMYEO9M//o1Elo1hCCjr+AIkkqGhBIkKkX42GEYAFIqx0Ug0CiMPVqviSSGAJdOVbX794EJvPs8py3r7a+SZp0s5QVW6Rr85hdvlTTGr6gigNxdEz2KJ/hbn7lBy1kFqRuH8S63YczUJF4nRG4O7Ry5juzKZyCc4QlvFC/CbV9eWsRTMQUvCDkgsPQZoC6rLiTfFhNMDwMua50oFB3qT3pZdE9Mr0vAOt8wj6AjK7Lne3/CSHhN4CJXBeesIgSWFJgsKiTXoAy/IPyyTtzjZoHihMwZDCEEd9akvyHnPYxh2U3ak9IVe/Kpr2wtdg9cYbGkeNJRY0cK7nWChvBPDX4sXM59w7RcGahncTYG9jLPIawBDSdL7bSmmL7J/ytQwI94ES3k6i2/6m2GtBkE+KmMINKGWrjh7ukX98cVFNC9Qmoc+jYz/m1rOyJIgWqpucMeVxdZyKbwWKkwp+AUVtV0spBlYI2IJPepa9fHIZu/2SXOU/PhBXrc1aBAQK5VEoOtOPNZfLoZIlpfKRcFCztpOC4olPJtYCxUZUtVe1f9lz+GaEMW1MklRsABqWmeyMsGckSut4b5bLyUnSltIO38sXtOFYqSnpwNe2OMJFLVynj+kd3uhmQsM7t73miMyybinDu+YjP+FLeS2WXf/Kjfh0dpx1bQjHPxiUlDcS4vFtLgLRNF5RU+dtDmsBHEEaDTkSQs0o358+rhR8+DYEm4zRNAwDCHp2xAf9mDOgoW6VCZP2MGNRU4lwaSqUAnuRz0Ic+LYtbc5OSdxLa4VnDYhDDoDWsPcHR4Q7byMKv9j4aNVm5KFYkUpFfL5upm9RE0dT5r953297y6vTarUTL+fPP6dz/ujQZhbQSVNWZ2OV7ftFNJYu9gIExyVHPOs0SC7nDgul+4OIhH1+ZSulKTgCxuKeWrGKzCYe5AaApt9zwTXgpI/mLsMs4oNQMkWLGEz/7OcXoWq/BE/6rvjz9c1I9oTQ+VgJIeEDzOfi8SEyGWPL4sh1aI3MxvFeyQqBSJsKrsFUfaJXzCJJkT2FIW3eKO7ZhFQnT4OtcWesBmPAU/ZkMh26G7YoNU7ilCQG2VVE189E/cC+Q08md6g/OIkEej5fabeCOda54jTDnWK4jOyk/otMUUhW+33HZEccrGQRsrRokqQvSAUWim4unjyt8T3TrNEdjvqKzh8EmBU9Y6DpHL90ljXpIkXmwZT336O4EhynJQvu7dOQTtXuZop8C1R1qqqpz1eaGL4/S8nbtSQEBfTsLjlytSg9Sw489zKBfIAFprmIlcKmak4ds6SDvf3csSJ9uMpJmGWQeCSXzZkNxaqkPp+eZN3HUixT2b93jI8jnO+1aCNOv2Bb4+qsFsUvqhjhksSIUnJ7AOadtg0k03sYtM7YSaa4JcOvlTF+hgOm0NNQ8S6Qch51cC7fQMYREpwDZrZf6vkECPNaRYRk0AuckoBnCUdYQ9GjOSfhz4/4BJXsUm2leCU07nXqQouSzGc8FABsY5p+hX5Zy010DcfHtdNJrRevMB1j9APAD+m91+OzWRuP4ErIpB3x5ktX859uVv7hUC5pkl+0uLTDp8Qv7XVGbhMl0WwZ8nk7TvMiQGak2RlWXA5APmMzb222DuVpoH5YTvpVjc3nLizoE4z7wngZkUCUXWA3PSN1MaD5CkaoevgUzTERUmddEWtdNddtkV8I46ykxvpptFUzrXgMPApWsk8MKodzd8uj+5j0uOgXv5fEjxe4MnYIb4MZIhgdQRKZN2uskZJP6FnWWBZ6MQs1gAUrAJSN20vZC4c0qrU9Ctxy8EbyeGdQf7TYiLMSld73mxet4xvHRmCSQjTmHaLbKHMW+b51bF1qTuumnHVmdlBFETTPgUXHh3b/5PhVzq6vatWLzNFPZJLVQfq/aZq7Ra6Pv9lpQ/h5ZwkBMqvzKA0leSZqGiQ1jQmq+ZiqgUFtn/KasOERXxuHnQu93JkNCpKRt9AVpCKvSMxRzIIZWdIQ8Jx8kjNzVWd+85rPAHitNxCZwUAAiN9MmWqZNesFfzT2fs9sypOYnEUWJCgj96Tv6KM4qM3s3xs/kL96tq95xd1nhMhTSfFP2k0PeIMo5mds2gw/uSgMGlrTFH/EFD5aTwmNRf5o4r7SUo25KuSSNym5IkPzEbKkhMXUd7zHjtgE7AQ4vuQT40JkyGU8o2QCDfz5IQFaHLCoCELftZQFvLcSGKN2oconM668aYDk796o0K00gYcVbpmG/EQGsbPhHd1bHe3QrO8sfBhong1LmBKHlo+npJZYTrOQDy0GXARotG4LX7RyHFqmYqo/AnW4OsQ9LWapZf92RlPIFg8yVjd3o2wJdL69ISkoHQIQgQbN8xLEmlyv38soc5RvvJl5SvnFNK+wYzuqhI+FRGn1QJNGmm8WUJLyqFzBxihTanpkJV7kKp3UaegJ1rbf5jTt7Qxc3yYS4KdzJXF8otn8hyPGeMe13FanbSd0N9UczIM0rVl7IyQ1X/Rit3fCEGKU3jwouJXX8ws78z6VLkJe2dDKnA5YHpbcAjd7dD1W9C8Y3ni64q5mFsSnt3LU9+K6ErGBlHIfl47Kq5Z/pfT8T97E9kH+FTdubyZbnEhkYPWPt/jwNijebE5luv9r3wvNuZhcOQ+ta7BNdVAzbzwLRkZtGap0WdDI9eTDkzYG7wPTxgl4+T3CRbmAVn4LQWVx0roYVtC+L92ahTO7yr/Ro50TvgS1qZhFB2arjBYiCUqIy3rqD1428/9C4SKKDLkpuKWoLdF3sq4E9EkWA71xtNxfFX7D+x81bxLLzeUY+6FfLKqCKIz7kSEFqNrbNfx120T6nFeR9IWLESNVq2vkzJkCcLp/WVnkuCNvRpgsfL77l1oES/Ji9Ry+BiW5yLep0rRCcT7AAfDRZKsio7twqzs5I4r+bGy/9tYYVribO5iFrY24bTa0pnqBOnU9r7qRWNIh8vB/5ZJpptaq8S47vz9YXkWhweeGRoapAyE/n8sVSD3P+qkrvKPW7iMuwy2icPGfJG1J8tQ9/7z1TzX4ha6SiqgQSONHOx+YdFPL7SzrXNf7JeK4QROBhVeQUS01Vftd6fs7FmN2LD2V8ehIFWLv5pBze9UsMZzDq6tXIwufm6iPvLFepVWFGS0Wtdu0ngGreaILY8jmjlMdrTluw7jKczNVk5Vm9TfhZJ7dP16pSbHlQpVvmp0oUVBRX+B/mvAVlKVRBaAarePh5FFxvRg4Ovw8ebHUH/ijMEukmcJly7C0/YKHPBH6LdL3B3sDXAMh5fA3Fp4eYArAwAinoPm7enu6K2dQHdJSLP4TweQb5WeZU+PL3OeJI0kL9n+uba8vcPg3cHD3NHUED7wDP/f/SBHvBYAe6bHK3/j1+Qo7qEbsTyJEfU7iRuDOqum8ZgBc6MtoE/zwhASUusNICq1rI+qifkYKvFCyFMkDSwdEeJ1toVBmlTGQVD1BQHU0NES/sDJ1ryMQpAo6dfOp3XjO7XPk/QKyd3VYEiA7mGUg3UaGehR6CZ+P2usi30NagcTqjJO+Drln0hQ8ufVcRBzRFTywGlofempyuB6zr4SOthR/3RSWA9pQbyaQAyipJbVvXcUA2SJDv2A+2jlXnyKT+aYBTUoRIobAHu61+FJj2hSWGVorVujayGc1CVqqhTZElOwekfD+svLfvhPAYhX65fvF6fj2Rfjxd0D1YUefe34FKhYxz4YXobhSagX3Oh6YoJy7DeFFaKARFHIDG9z6QBwiIpoFnreRouRjrkdE3xOnac/nt5LIqVkOqgyoQxm5oopCgWhtiGNWnhxNKHN+AM5CAOJ8Bpz8MVz4XzVGi0tObnFuZ2gyK7FxzXd6+mhLNVk6oR2iwynyM8bLGLd/HwmU25sONrGw4LlMF3Zw3XbtbZtz05xDyBvIS83ibc8Bb4MTV4EIMsxO0ygqKpNcjSuZBH0/t/eaJr3nqyFXgu7CMcZGjT1SpwfvJOd5YjLNAQMgZElnfoeiJpND9jpHesXpSQUspQoeO32oNs3ESKc3KH7PkqLqi67fzh7hy0y5TJXNu7DVsAvbxvDRFm7/8wuc/v8h5+gMaOdJM/w2ObZtUILuJH4/K5YZ35kXzrSe8rfJNUlivIT+I1p4AWC0mBC9G4WgkERnK3eOQun+irz+kq/HuQnJTvp6JGDKyqfnKtlm48fiEXRrlCaiVdI/lj3DgLURzpH6Pr7GLNilnn3kwWyUaB9yWEI2gkLy3SIgKoKpN6SnulQ7SGvyP7SSACmgh+J6q6nM4Ra3MbToV9/KBPI7YsufLrIw4mylcypYTHFFmRw3LELtDksOJjjINj5inED/eqsPhMmURJZaRkGVkqitBAPSVpzmrCZp2zcOc1FBir/HqaKIYO0JWDa3Q0BvY0YBD9R2yv48oLmlYld4AA8Nm52CqvO2UxX4BfkwXxQEouu5IiSFi9yBAUNMUVINJ8sH3flf+8+poiJj7xCVaoNottrascL60tv/lzLl11fAUa0DgDf36I6bmTsDneTwqK5KxTXfIub2tfp13Uz/PA3d0GHM4cLNXIzerNYbXBpfLG2KCrYQ8bJtRk/HdyNrFjpje6/S36vUAwNrCJO33NahvfgHJjnFtyW+fjWGSLSTatZc2tECJj8v5BRaQRoyrFxiJAKOR3YwIGEMnoHxwxglIjEpAZ4s56zjON8OXIIZrQunj+qUHoDo6VLmkd6GPAjl1+fylTRiB05YYRXpsTHvopjwouivdDZTTGVp0MAzZ1kka4X3QUqHRAH3vh3meogjBZ70YCXw9nalOGubYCdH5lY2cQ4jYEj9UWag7nazill+lPNJ1t+Te+wqydqB1h0zDeOqVmfhfRBGCBS6ko+JZAC5k5Y6yTGM5Sai8eilCHnGMIvoDfViF8nEaIMpQNxLkTM6hi8XlN9todiJGUe+ftuTyi2/h/Vw09ntlou6z7fUXz1vOwSZ3Uv6FSF5xFel55jG/wlFHCqpktfAFgcfm/vRexT+t2Z3aUs6n05jyzz3dcWmogHtPR60RlYSaAl3/BHI4hTxM6PBgXHER/YoHxeoGjqq52MOsuvbuRKtP/vKbIS1AG4qKjPpbQCFnlW3xCr7g8NK+RU97Cz3eHKR/LIw33X5k4i4/PYEvqV6tXlHXyEbNUMbSv8A8jv9INMlOGvURz/cJdtxs7sdwQETAZ2an2JP8H1n8kikvwZLu6772TgTrW2ITXlXEwSMrP0A/Ak3v2svWI21hytz7QKrq8w5kA5tfSyu0kMnv2j7Mx6/TRZwAwbQ3GuhOFHhM7yqJK2pB4JDNI4c9s5/+AlI7dCQCUOvaxhy6pC9K1/iphBBUVj6oHScQvYEMUw12XWgZBhaG2F3jHR3gwEotbMbgMbiwIHRMppZPgAW1MO6LwpDJjxdQIzHjx+lrTcO3yieO2lnKjK6HkLBgelQbvMy8llLIiBcUN99ycmNP008OYEQnw71ZWLSkF1Canpr19HApWlqM0d4QNdJowwNy1EeVxYxK5l5Nvbgm2z1L2IbnBolVbejcvlG846CDPdTxVd+h8LQcxbRDnY+LzOiXvAgq90BKu0fjDwL+KNvOf/nVRS0IEN45gQ443Z1Pp9BPvQ09kFqocb7K8nOk1NGt8pfh56VRJR+SD40pcO8Fkh1CsKfV6DngMYVtI/ycgaNOdeYLFTI4pvxTTX/A4cal0O2fbU0Apfk+ou4Ae5zGVCk4kKvDvX6rUiWHLQRC4Cm3BBAboKGbjxZ0JShee6BG/jLtADYAd7UtLcrBqigrEzmAjrSg6Hsrh/ETQ9H+GP95ZJjXaAAOgq99EBx0SPpZHkyVJykUtu6OUpwoRGVOjKMboM52CVREMXYrxRXGYKdczyU9K82zZ8dIrM8eftgejWmA8IsYFyN6EJ38poiwqClwhWdRuB5It3X3yFBAAAAeLKQk7xK2m2qKDnzVvKolxU3VHyBD422JbY/SkhdQUmeVU7Wdq2nwX4sWw46aSwH0OY8K2gPZ98ttZ9bQOWGCIgVu7ve+B92KqTE9uAgM41lWfZlPCohF4aYmX6ZWkOQtEAHtQoPXa9W6fJ/Bh3XEyrwXX2/lRAvRRrXrOo9N9NIFnffMpMg+EsaI9jxWzX1pz2t25KJNXf1qsPOO+ZyjEKblkOQhegVqiE28L4zaqDckwGzK1rjv4IMlSXZUhbrzMUFOWWPSRC/qvQkvbMXHLoL1thvp7sdbIDdrLNwKXvhhxNGvczBCqC1lPD3VLn6CY5/nyz4llkxP9wajtwvGePQmrYp1x7tKqMSZigM4O1Ery5XkXfMDPOLQWWQuPso3KHyuS4GFEMrQdWuYKwCeZFG8VX391qOO06v/c/vUGagSVJKoJM4+nlgk2eGzpOpbBabzFJcS9osjtrADyxCvV+6Uvmn/Il8ALycRbEWHk2XUd7HNf8QQHqwP2BS9kQu2OAeDp9SkZJ6a9GbzWqnobsZmfDf8E0zus0MrXic4NDDkL8IQmJII4fFNdYk1qvcVEUJZLh8aAAAAAAAQ4uEpudKiF1ZSobXuRX5AlxnrIzN1YwkR7bj0OuAEg4eRyeLc5waIFA8yW/g+S+tkTzSgC9IF1P9ZrFsFjNPiD2U9e+vcZSEvoZhBcW2LHV9zg6jFIMp6EkuqwXIQIsv25qjTXslEJnE5n6MjMvAZWrruHMoT5sXogAn2hwWgB3xVvj2O3vm39xC38tVaP7xvpnMOpqVJWIu7AP+78Xlz0YcmG5CXNeU3W7rEF75Nt/kA/BxQlaO1NpvJijPnwgA1RLT9Mo11OwUn7gFdXcP+9wRETzVgAAw4AAAAAAA==",mentimun:"data:image/webp;base64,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",kurma:"data:image/webp;base64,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",mint:"data:image/webp;base64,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",naga:"data:image/webp;base64,UklGRkhxAABXRUJQVlA4WAoAAAAQAAAASAEAewEAQUxQSN4YAAABsIb/vyqn0f9cmZnMZOIQwQka3Cs4LYUghVLBoUUqbKl3sdrWi9SgUAosVhZpoYbUFWhxQoDgJHhCPOP3nP8LZu69k0zOnOfZNxExAfB/ooQoVltwlRBBQxRHWssuD06Yu2p10P++PuG+NimOGCsRK0pykzunLdmec7q00kNDeiuLj33x6TuzGooTOaZu79k7T15xU4bGmVZ54A5BQqxNxn2y85KXocne/S/2sIkRpfkLf93UGJru+m83CwERqjSbc8TL0Hyt4PU0AiJUThu9s4qh+Vrhl6OcBERozOCvblI0P3Bhw4N1ZRChUsacAoqma0V7F/RwSiBELXesL0HTA+c3js60ExCjCf/KDaDJtPLAotvjJRCkJH1uIUNzWdk301vGEBClJHN1CZrs3f9cAxnEKWm1yYvmBs6+28wCApU02+RBc6u29XeCSCVN13vRVHZtfgMJhGqD95beNIWdn+wEwdr5iba/UhO0I5NjQLTGJyYt8RljR3tZQLiSBnOL0DDLn2QB8ZrwXjkaZgXTYkC0EiJNvo7Gy+fFgmAlJC1WfsFlzLcsA0RrrD1OUcbcMHbpTiJJgkWSSMqUHGqs8qUOE8cmE6ECYH+5kKGJ5SfLbixIEiixMQD19zI0u/AJq/Agsqpak+vWTW6VLFnuuobmH+9EakBMComWiJrcrt/UV15967vfflnXRcoYudgfBu8b9uonDZ9li4qkuMwRb2w/eaPS7/cz11d/j5db/VKK4cztTKpd+vaPoyElbdiagyUBhkHZ3nYTm9mevolh9c5Wq1vivKtTpahHafzo91c11Fn1nDXJMewMCw/bVbeaJc4tunAHiXJI/LTfKxjqZXtbyJas/RTDfLl3tSIprxRhXluIbpXW7xYx1O95PiN74qxSDLf3RbkaKe1WlmG0QzKm/+FCo5ULt126dpOFjX7urD7K4N89GO0oA7ZVMjTMvBSrZV47Ul0sQ44zRMTTHaMY9e4cDWtu5VSlmqjDj1C89eb9JGpR7zlAsQZraxKqh3rPMYpBq6ZI0YqSfZhijT7RoVqQTv8wjHbkfkco1uzKx+TqUO9zH0Y9KWsp1nC2K7kaxL5UilGPZWYh1vhrd0ths4wvRp0lD5GohGQdYDVPW5saLtJxD9NzpjNEpc6PfRgBS2fYwpSxwYd689pGJfLgfIyELKe3FJbYOWWo+2R0kr5ViwgY+KkVCYM8OB/1/94oGpEn38QI6V2aEYYW31N9bJ0zGmn2D40UWP6SwzTHm5Wony5xRCHW57wYOS9OUE0ifQrQoG+6HIU024sRlB3vIZmTsVEzUjlKij7Ux0siCfqXJ5qiTrqJRgvaQvSZtpNFFCzIlkwgvQ4yQ8cbRSF9L2Fk1XZkmNBwawCNsq2x0YcyxxNhsGyCbMgx142GtRXW6CP5JxZp2E/1jcjDL6LxqulS9NEuHyPuzRGSgaY7NRMKekHUKU9yRZ7A8nh99lddaJztbhh9JKxjkQdPdtYl9S9AE7VP7dFH6yMYgd2zZB2k6eeaGe4ZctShPFYcidiuRB3xS1xo5o2hhNMIMc+60B+J8GybULbHi9DUvxoDn6ud77KZ90FkKhtEgkl9jjJT2GexPEasWXOOLXaYZt/AIlL5kBCZuyia6psqc1jsnfP2VZ4cQExzbIxMrilyEPtrlWhu8d2Eu+TmL5/2sNLHYsD0+nsjk/aR/RZpQD6ay35MAc6WMybs8yAGVieD2UTKOoeR+XAbACDNd1KT3LNlviJ1HvqqkCLipYHENFvc7ZcjVOkoCSB1eRWafLEPcLW99/qbFBFRW5EAZktxMaNLI1RgQQw4ni1Bk9n2NJ5SW79yPoBBi4ZLZkndl7xyiEYo9mc9x4xrzKzAuzaOin3wjyoMzn5oAGbX2+T3MIzUlwYNO4OmF98rcZPa9qNChiFLJihm2WdVYATXcvOpeXsbASeTumP/9GBouqUOmCwPyGORLKz+BTZOkluuKGSo89poySS5y58a1tJX+hA+sg7a60O9/uWJYKraZMY+irU0/SoFuDjh0aMUdefeJplB0qf+XMawtq6YLvMQafzBDYa6XfNsYKLcZVMJw9r7nyzgYNJsvRf1azsagGFiTRvwm4a1uDbfzkMpy9xo8PJQyQiJ7z1n19kA1uYlwyT+IQ1eKUaDnvcTQL+Snr3+ipdhra59Wwf4N2VZJRpku9sQPcTSaOquKxrW9heGSPwT+2wRGr00VgGd1nZzfi5jWOvT9QnAvUqfHS4j7tccEJLE9n4r18uQA4vGyNwjZfWeds0A292OhLD3fOOcF7mQfZ0B/NNi5H7NwOUxKgS1tn/9vBc5sfxBmXuSG3f9h6L+qlftcCtJnZnjRV5kv9UB3lWmbdjiQ/3azqZwq9z44zKG/PBnKu8o/Q77A2jwwmAZAOTUR36qQp6smKBwTtMfNTTqetUBQNImbiplyJVsZwO+kR+vQKP0h0YAcre1JRryZslkhWdI0z+YoQvZsuIcs9eP/El/bskz8sAjhjxvJmQ99dElhjzqftXKMZD2jaHcLoP+cgWQU0/3lPhFyr6OBn1v999DkVu1D2P5JWmdZsS9/M8Acuyh9twiZV9Bo8yjIc9WPC7zivVtvyHepZsTeKXRL4yzsKA34ZS7CpG3ffMsfCJNr+Iu9mMqn9iWaNyF5zrxSd2/GH+5pitc0u408jdd7uARcncxh7Fd6VwypJTD8HhrHol5zctjZ7vxSOJGymNlYwmH1N3OeKzyYR5pexx53PuKwiFZx7iMrrdyyB35fLaBRwYViyJpapUoiv1EE0TW8RdRDCkPXERBVOcrymuf84bUMw853Tdf5YzMnwK8VjWF8IV8XznyesUkvrBk/0a57WJP4Mo2+zTk9oPNuYI8UIrczjYkcIQU1+0njd+8z6v8YOnce9Buxm9Fg0mYiGSxJzVr0SIzwW63SsZIRCHNhsY5VlB+y2kG4SSW9AET/rP66+OnTuV+sWb1ovEd68aoRI/aMTWSyHar1OcscnvgA4d5xN7q/rd+u+72M4aIyBjTqs7/tOblMc3lENJtP/QlkUPtmQHxSwP8VjSUmEXiOr1xoNjHUDcLeArP5Z377k4SxN5369UBkYP0WFxPGpiP3E631wGTY25fd8GH+mnZwQ2vTuzXosXg93rdIjd/85J28+7Ioc58XK2/LcBvFc8o5iiZ83IDqD9QsHlKiziLRAAkmwwAzuHfuxBdM5SIYXm2u+W5cuR2trc1mOoc+XMFQ93s+rpByQroJXVevEgRMfCmJWKQzn0HHEN+dz1pMUNq+9ENhvrLvh/iJKC/5aYKvJVuSYwYEPfRmQC/sf2ZYKLSYZcH9bPC1xorYDBhkQeDsr/SI0fmXwz5/dp0xQTrqN8DqJ+enJIIRhNmFWHIM50jhn2eF/ndPT8OjNvGnWOonx4ZbgGjifOKMPTNAZGC9DqJ/E5/yyLGrA+cZqif5d1rAaMxzxVihFGbOCH+0wC/afvvkMGwdfwZhgaLplvU+PpOR+vhPTLscQ0z7DbL7adQb/FAUvOUvutbQvtc5HZtz10yGI558BxDg+4PW/V6Yf3u1cv3l5z/ddn6fb8u+2j2Np8u1+NyjVOHff+2U36sgtvYgf4KGE6aeoqhUd+P2/M9FClFREYpMqp5A6hbe0OpaXGjz+S2B9vbLm4rn6iAUZKysIShccYwzNqbJsk2lVST5Jfz/StjQZp8k9e07Q3AqNTwzXKsidqbClFlY6Tr28/dmSJXB2VqIZZMlCB1B+W1wtGSEan91nKskXRVWvMX71MNQaO3jl/cNq6eEjbS+iijuxrLLd6pQE7XNqeBwZj+PwSwhpZ9/7drT1vJEMQMP6aV/flIPSlMttleljdE7bSxEnn9ykDZQMK03ADWWMbQu6EZMQSWEXmM3dxyhzUspOthdvlB1TFhxiVeY9uTQLelzYJihjXb+0V31RBYHytCDJx4rg4JQ/ynPveCeEi4c1oxr3lmyXpI8tR9Hqzx/gNDHYag7jqKyEqWtZZMI/3z6bctCUht/ma8VpgNOpVOS4sZRkB69tlYQ/K4KkRE39a2xKy4lYHiQRIQZUol8vqhzBDEmjHlkA8j5NUHVSPQ4sQt6PsuSzJH6nuJ7U0HpXuX7yiv0Q3xQZT0Qf/5rphhpKS/NTdkX6Xdgv6N9cxJWBrQVtqg+W+7y5HXtcU2ACmx67Pbr/soRtDKGbIRMqIoCJa/mmgGGXgRqx6V1Gc8DLnd9aglLmvy1/lehpGVbo0zAi2OBsPCRyQTYlf4saAX2BZT5Hfv4skrjpRTjLwHUg05V2nB6O9NjMlDLyOe7QC2pYzj0F2hYUQ+aEye6Q6G3tk2IzHNtlPEM+0hfSfXRey9dQyRoTdC4KH2BpwP/68ckf3ZSBpaiOKRrogxBK2OhHK/ZNVle2jcjwyR/Vo/bnFAQLj+JRlL2MhCsH2ZulIfyj6PiGx73eaHUECWTyDG1BcCIbB4FNFjTXnNc8umuOwbIkLbnGBMetAVKvCxTQextTzGgiTM8ogILByhGIKs/FC4v76OtBeW+TBI2kYqJOjPLYihpJ9YqGu9SAgy8poHg2y98xSKSddbTkO2/2qhXBOkEJZFAQxe8IdfUOClUbIRaaY7VGB+TAjbahqCMRSV9O+OxAAZfiMU25QUIu4LFkJk+j5JNAAdz4bCw82Dkd4FKEJPdzXSLk9Hbqtglhc9QqTqCdlA6k5mTOp5WYjQTQkGnJ9TY44xJUIEj7UwYJntC3WkRbD4WV4xUpxN9EnTPSHYlynBYpdTMeJ7WTGLrnQEa7OPiRG2Ncks7f2YIMrzlShIr/QlJrkfloPYVlNR4ptn0aU+7w1xox8JtkaY0I1JumJX0xCHG4FowbwuulK+YcHoOrt4qZoh6Wl7AoO7npTFC93s1EHuuRriXHcIbl0SECZ4oqkO+XlPMPpFUghpepU4KR8phXJspMHKHlVCkAdKxIn2tiVUw6Ms2OEsCN0uV5ywTYkhSL9iDEoXx+pIWU+FCeZ1DGF9ORCs6kFJhzy2QpyUPyQFq/cjBj/RBPQ2/IMJk8B8WxAy+EqwwAqrLuXhQmHCdqYGSVjuD1Y6keiCpKU+UYKHmt4ijb+BwQ+1Av2kR44wudTnlrTvaTBtmdMA2J9xiZKyEQAgjy7F4OXjZSOQsiUgSFxPygANdrAQh5uDYdIvT5DQXUmgTi7C4GyN0xjEvucTI5iTIfc5QEN4ZyomkG65TIzktR6wn2LIi13AzJjnXWKkav0+DUNqWxJMgUa7mRBBjWHo0gmSOcqLbjGi+1AWmEvGlIsW7bM4UeSaJJt1X7Foud6fmARtjggW+mUymB2/loqVkrGSabbX/UJF29YATJdGlooUdqiXZB5krA8IFLrcAWEk46oECtuYGA7pMZdAwf1NwkHGVAoUujElLCPLBErxSDkMUlL7U+KE7UyEMMr12v9JhQldoYYD1J7PVYmTz8JDEkaXiJMV4QHSfWmFKGE74sMDav9CUaKtjglPTM8P/aKkaDQJT6M/3ChKc1pAeJNWuQOnS8TI4cwwkRabip/dyEQQSL3OPfVWQIw0DRfpeGLGqAoRwr6pGy7rq2VPtDkrQugnMeGyPHNtasNcIbIkbKTZUx1SdzMB4n/TGg5CAIBYFdunmgCpHCuFgbRoQwCAtBnyqV+AeP5tDcewhyQAsL5+qQwFKPujUThGPKYCQJ1tDIXojaHhuH+pEwCS3i0XI/5FMTIxS566NgEASJezYoSdemVSzzu6pChmqLP2tAAA6b5SMYLMV3bl8rmvp9QjxpLXXRpEAJwf+AVJcFa+radqKDPH/bwCcvYZFKzavnsUQ7l0ayLptF8TLajtv40YwqsD01cFULwGljoMNPwHtV0fF6GIPdnaQOIXDKmGQrbqEUVf44MobOnWVH1Nj4obzM3S53zdJW4KhxFdUodz4qbyYUmXfWqJuPHPt+ggscoEt7iha2w65A7OZ3xiyDFv4i4mhEi3C8VeFDirdECT4wwFrvsFRYfyZCETOOXjiA6oOzNf4Jy/E3Q73/ELG/ZrQ32kw0lho31s1wcx872ipmKcbIB0z2GCJrcFGLU9fEPMaCvthiBxsVvIFI6SjEHjHQEBQ79KARPlO3a6xUvFk4oZIGcurxIuf7UAk9NfL2Bixf24xSwSN/UyEyn0z0Zgfsz0i0ygFIySwgCOR/KZMPEtjIOw2me7RQk71JWEB9rsZYKkcoYFwqxOLBAjga/qQdjj3nSLEPpPHyl8kPYdEx+sYLgC1VB+1Sc82NWZDqiWA68Kj4rZsVA9mx4SHe5P60M1bbBHcJStbkiqi2O+X2hceTqNQDUlHZZ6BQa79i8nVFtlgQsF5rVnYqEafayJC3ZlhhOqsTSjQliwa0/HQrVufVhUsJMznFC9Y5dqYoJdvs8G1Vwafp4KiWvPOqDaO7J/uOoTD1efioMaKNXvt84jGqpmOaFmkla7mVjwrM+AmqpOucxEgvZLFqkx4Jx0wCcOWE5/BWqw2vGt4+UBjQmB4sdUqNm21iPmvvW7WwC4V6RAjSey2mKtL+rzrM0kNQ8ASPezTIvu3BuaEoiMzsW/LT9Fozd66d0mBCIkSW/mzM6l0Zr/wMg4ApHUNmw/jcpYxefdFYiw8sAL0Zj34Iv1CERa0mE/jbpY4Yr2MRB5LS3vP0CjLO3gA4kEIjFRR16LruiBu1WI1EkrPKGo5il3syjn/GAVIjZpvPyKL1BRWlpycsV7T2Q/ud8X1bjfjYEITlLueuntsUOGZHd2WhRi6fzpdS0Eo5TqotRfdvHADcZz2tfNIbITi0UihEBQkjzif+fKfZqnNO/3pR+s+PtQ6APrPnhz1O1NnrjBcexYfznCGSZxHe+du/Cp7JZ1rIotNT10mkNRCEDdTYzfiqepUNsSYrGpBExWZvi5zbu6DnCl9IiP19juLMIXZHApr12fpgJn1vud8lnx3ATgTWmmm8sKX4wD7iTDi3jMszAJOLR1Lof5vmxOeCThS8Zd9LfWBPhRkkPZFvp5i+UMUYEfpe4DpRDSxHLOoseyVeBI++IPlRDQ+Qxf0SNDVODJ+K3/tYVK28FVLPdeC3BlsyMH00JZZgU4iuYMVoAvOxfkdyYhpIlefqJHh1mAL8kDZb73E0KQO25wEztxrwU4U5rhxevj1WCQ9APjJHo0WwEeoT82CqG84uUj7ei9VuASLB4tBSPTqrjI801vFTiF/lAvxIhCHip8J5MAr2DFozFBIPMXyj3s2kvJBPiFnR+jBJGHXucdmnNfLPBpMKS/NA4iDb/JOZ59wy3AK08Ewcq5tlvUmW6+KfmgowV4lQwsDIIFE2wAYH+hkmfopVkJwLEdC4KxQ3dKAO0PM47RckfHAc+2ORMMAz+1l8i4MuRX/7cDLMC1ydtZMNS+76pMq+KX8s0tJeBb6zu+EOjf0fUpF7don2dKEFSSeUUaWxIKAwdyKLew4y/2GpDVuHGTO6c+ZucU6JSnAxlDfmXugqsnDh8+nF/ybgyvpGxjOrjYv6sN4RVlchVXVW5tKwG3NjvOUdqF15pKwK/Wt7285D+3NtsBXNsph/EQ85yc3y1WAr6NmVPBP7R097weDgLc23BTgHN8l7aMbGQhwMGk01HKMdR9alHvFAk4WR17mVsCV7c9c7uDAD/HzytiXOI9Pb93ikKAq5Nm5FH+CJxZeIeDAHdbR+4O8AY71NdBgMeV1uuvU77QVjqA00mdcX+4GE+UPSLzGoDa9LEvr/j5Iacd8Lyc0m/hvhLKB4G3HVwHQOyZjxxnPMDyOhHOAwDryFzGASVPWSAKtAw7RWs9bXMaRIXq+Ou1nXY8W4oOIOtELVe66g4rRIlN/6nVAhdeSyUQLcZ+5K+9WNGqvk4CUSPpfJjVUvTm9oeSCUSTlmnFtRIt+WZchgxRZtI7FbUOdR1fNT5dgeiz4WZ/sEBZJasFmOfiV8+2cUgQjUptt7soDZQd/+y+R/8ORLhAef43z99ZRyUQpZLmT81f8J+RWU5JbbeHRSqm+ctO/vHeyB7JCoFoVlYUhQAAqCtpJGKeC//8+tGrI1vXsRCImtUVEUgr2fNyz4YZdosEUXXk0SqOfZKdrkIUriz0RxLmzl31cBunBFE5GXw5UjCt6sz2f7ePlyFqT93gC2gRQHMd/GhSVoIC0bzUbsnKH/2U1STqLfx72XPt7DJE+8QZf/v7S3cePXrOX/2Y5i8/s/uzf9/TOEYBMSipluT69bv9QqsLo5RqVWUXD36z+M1RbdNsMohGeWQeCxMLVJ7LP5ubu2flsmUfPzqqV2aq3SqBkLROvM7CECj4c/mbo9p0bl2/fqpNVVWJgMiMn3qSmebZ0re+3SIBAUFqe+iIzxxWtLSlBGJVbfXSITcz5t15fxwIVxLTYc6Pl91UHzvSUQYRSyzpff+1Kfeay0dZiF/qgLCV4xr3GT13xa6cM2Uujfq+TBI3AEAka2xGy26jZ362emFPReiEJLLVZiHwf5xWUDggRFgAALAaAZ0BKkkBfAE+eTKURiSjIiEwWDqokA8JZm78fJeBxAwQDMALOfvb952MojfZf4n8avd84964vZv2v/L/7n2h92/Y3mL9L+c//f/s/7tf1P7Bf67fsz/lfbl9a3mU/dD9vPd8/6P7h+9D+/+ob/Yf+B//+xT9BT91/Tv9nX+3/9z95fa/6+jgMv735/vEn9n4K+Vn61++ejZir7NtTjwnztf4vff9CdQvGPsoQE90x+r5w/vXqA+Yf/n8NH8/6gf9X/1/rD/8fkt/afUP6Vn75ezn+3zg4JL7MNlsC1RxiKfzPfOOO78tEbdt4BhuRsgcgyl3zzzR2PmS+y+lJqzptS9jP8r0y3Ft1vdJm20WD6qBKCU0hc+rtbmy76tl0V1FfphQ2WhuAVmvmr+cN1vopX8BI6+Ir51NCTF/taZoMW5li440VaQGjIiiIvTNoCtPHW97gyaq5bZhQ2Xv55anb0fnjqU2yX6SUiy55X9IwPNYhde/C633HH1CqTgNs5/he6/zRAGeh8yRirmdQTvavtmFDaALro/tWj1yK+M8wYW4U9btNYZFoWRO728L+SU88jHU5/+a90dd9QREmuIOvflH8coue7PqILH7y3SNudRnPU2Wt4YfGAAbQJ6iOzRtf1m8LJY9MHjchoT/HpCq/ng8uwzp1xPH2ysz5RhxgpWX1b/VI/fbd8OeZeoqNMcUo3GHciThXc6duTP03A6RrcZMsfMl9b+O1uFG1ZK8lmf5xNeSWDQiGHPL2HzmsLR2531nUPMZD66hEkj+ol3FqYSagbxd6efy3mFiP6yjhnaeA7hrcldsdXKS2RoSLRjexFXHIdWmpXBy6TgNjCmk5z34ULHJcq0dqpp7/+ZqxjwNyDPGsv7e2K0d3mvy1vIIJjuEmJg0EVdQvyqY2NcoymorqpcVOSr9ECdt0OwI1sFRrm0LTjE8zOTU0irhkue9LPZlAc1ODpR+jbgbKX4RYKvCRqzPkHS9JtzfM34MK8vfi5Ovtel6KXaDNefQ8ADVJJguMLt+tbiwhNJiR4hsRavRGeb97QipkHwZafXahT+TJF/akHXT/6YiF9lCFM3zyENnXmaRcKCdIVWabvVfr04BRrdkrblr8FVYBnivvHdyEVPBUMvD+bTg6SapjMoU+LtpPYCx5+YovR74Vz1Wl8hgR5l/V3Jrbv7rJ+5Mss9tySttMXB/6YgSf2oRSCTGtVFs6wFOnDIHDvxJT6BnbZO8JXYn2Y3h3WfqDMSVShhJcrmzaoyKQqtxUkLeAsKJ4DZ9PZewZC6lsVxxmU3EznwD0ho941ctNRPzrxDnY6avc6zwlgJm3m+e//oYOud+Gs1t3fnhiJ+tT4GmoedrKeerjK4zM5QZh9xoEBUVeOBiyZGZg9TqVQMXwtip5iv17hiBIv9GFzM7aeWr8CmVQMzufKRxLuolJn3297o1CeXIGyPGk4d9tWnZlg/2KhNUxmjgs4HKdvPwUzGLxvzfLr813f49SAZWQ8/1nZCL0RgDC8LY+nCZxIBffWnNSILCQMyJ7EuhI70aut8NPeoMIWtCSYpRGItFVpwJi7z0oFKSGNKXp4X6yIsys9ck5BdnqVW7SukUgWVyMXNAy+FMzEWqdnTrdxFP271JgAW2BbFKp51jhJTHJwFxPu1ECpwEGVUISlz/JhgTyMKykhGKbbwkCh/2vx9H14V3zyEr0RdnDlAL/GXUfIidURsAfLiAWkNU9TvgHOj6yzl0+KeRMjLNDzWNzLLQUzc5Wss/NDB4hF49PNb2iptj2D1VgAGOV2zjP+0k4SC2b1hV5ySjWMuxDD4uXpsdnlcKv3b/4wyyejslH+K8uwVlTKKRH/rhwoqQUK//69APL/nRUi+EBcntB127rFlX/yqhvmNKNg57l5hxhESIvHyIurApBdpSfn/EnIq63ibqffbJ/4zovjWYpzNZcl+BeQQ5Rzd9v0GASCuHlu0XgJzP8G3lxlDCdadb51p2rHrsKYrm1bm3BOq/894+yWwn4eCtPPWg+2g0W4bukAupgtB+0r0Z3iJw5CPWXH4O4598cANh9f37k3VxWKA0Gsw+cWAao3hVRn8mtHchYqWtW15e3SUyEyjyI9DRhKb9EmK4K0D7bXnkEyGMke5lBGKGualgfi69rynun0v8dPcFbo0GqvehAHfLN2zjv8Lx2/+y8RuwHNe5EPVVHc+5xzZ2XQ4Fd215oP00T3LPfbEdh3pGTv/WlzHi4V918AMBKMQhGgdKGD/WRGXlyjDMPhW2EsDOTIMfz08LdPlHqieHFQCiTTpUd6Y9XXeA5Xrrnhz4IPX3iJ0/jjMQ/109AW2L0HPIxL1mNfMrlcvwV5+uqy/unf/IvHR8nyi9gMgzzcYcKnaSAziPgyKjMX+6m10p8XHBk/wUfSDaSF3F5e0a/6DddGMzEQlHDeEQR0//sn+XKnWu41TrWYqkwA4CFypf8lN7O+tKAzlqx9y3mB2Qf4JzGVZszNJ+/rM8ayxn2aude+ICBfi6FP+Pn6l+IDF6pdKsl0CiW4KsPxiOGPF3CmhwxLKEwRwrgVwMXJMScPPqUtEQL1EnN68Te2Z+UGrAttQmykUWOPQMH8l+Jygwo3IDeR/7OllNi/F0Fi+1X6T5V1p3QN0KiEiUEdqnuxfp3VCYyFBJIJO3blpDk1zsvuWqqmaDNkYomC0oegvA8V4D1s/C1ifbYhplInlwMrUWtm6Hv48oonF1eO8zsam3oTzzZ+wlHRMwOIyiejr+52/g5Pe8AqIIfEn2u7hGP1EpGHz8fXFf/N2Iq4e5+RA71DHMtXn6+lSmLnhqzy/4GuQxPAHFoqq/AC+mcwjaJvTAaN4/Gdwu9qjZ6X/6Zk6bcdUqnNAVvlSg1EEkdm0GgcLCx8yNUyDD74n4yoibo2ciRh+W674M7eRS03gL4rwyje68LaE1RE5vTYBv8cTuWhy1oouW79f/KNIJoIYQ5O4XY7HzJrYGw92um4Mr5KZrV23RN8G7SCoZ7/x67BNNNMkBmMAAAP70drILxCOcFysgAAArEWt43+qImVLZvAmjonKqLu1UWuPUmxBH9B2i+uavxRqvy9mOHmsT5CeiHCTdmK3dihZMpijzJjw1pJgWXX74f3aLCo667zoPtZZ9lknKFJpCyEHPMzjldTCi93KXpSfqGH9Je/kDWZ/7432ibPqkVbZwl269Y3eO9iFV3QWUF81yWLI2YnwYGdOtw5f9nSd3+HLuMgsf5AlKD4drzpXJ5etsusukSL3Z3qde/5bXRMEEPyrjbFQOSXXJN8cAXwVObXrnM9kbt3d/lZTBnVLFji1XBGxAAABBxE/vKqDj2Y6mn433m8WN8aebwJPDEZL7JHw39aPmlQ1XyC1GTC+3vnSu2lVOS80AMaOrHnezuLMIdfY77qqa6Qs3XN5V+oXnSWkmwVLSbOZnqSfCsizG17pHbZ323vbpeSaaggTeCDOA41XrTTD7pkBV+0hJd5IlIAYZM1mizPmJQQ13/xuEenvYxx1MaSxwAC/LAb8xJ4dLrDhAwlwKw/VIfIl1cHBHJb34R/iLUn9X34CZS1NPaIEAAEeX78McMBLa+0c8HGbQum93etrWB87M3Lw0VQTEsZSsIDjq6/YTHrGxjie3NUfq73Yyr8CzAleieJAocYFoAYNXsFObd/nukucuNUnqGf2miFfxowZ0Jmor5rUJXa5I0Izk2KhQHnaiUryateDY0gzVlnffkLmzENYmpB/PsnOkol54eRW7BQGjAvZ0bCJ/whTbr5otvur8RN401iy9JRgL0ZdBCrGfWBKHEAzcKKDRvQk5AGyjN8XPteahGagxsr4/Cg2s2S9eyNcbEaCM7Tv2UPUQIp89XUupAFjMo4abI1Ntspj/wEo6z6ROnOJCGSxBvmaeuMtDw3W8ng57OjfAVLubiAAr0AeKlpxD9TlvxWVu23HkB6vqjWcA7HsBXJXUTkiPUwUfUCjn0ulqV6oFb3mh7IRrqCIyZtQFOREhiF0skvYzrRJZEFpOMXZky13KdcZLM10eZZ1RfGMc/26izJ2iNpv9fq6ZH51HUstu0OZ6e/TuX6kTATwk/3HqqKvZQK7gFgQy3hiDibL0FuXA4bSUWFVlete7Jmm1ASGO3IzuVvk1ARJAhXKEQ/XQmeXYpuSf4m3XIN/UhR+SzKuNj15jKHNYDFCfVemRnv8v4TT5UB8NDyR1bkLsG+VLGM7JerU/ne26iarVrwyR3ygvXb3+51+FyM4iv/jsZzJ9z+TY06NVh+0HDoqY6R/fjR4kuKLB/zOkKr9T/FTJToTWok4JNhGReb9eS8aYeAaSEPNEmsusiO4nQURt2l2Ux7DjWFwoz523f4ijs10oQm3PcatGobCOnXGIFb3ZCoyxtSAeyP90GWir/3JlODgDACTHjKjlw9DluaYVlK0arzw/NaSni6I/nRXgNVLcU4gIADCVRgRzhyJ2iByqI3HBw010/2q3U7wQ+jFg9R42y5MWOd15EA1K0d25RKWncGz8gEzSZ8E+734u4xY3Zn9N5Hzj022C1pwo63nKATQGqVQyTMnWnqL3n4PKhwqD0TksKDmnBs+8f3lX1PZmv5IAbl/ntn+bKCEjDXiqVed+4gAidx+YqbZs4JjO2yjhqvZejpcz7YPbDOhgRLAV7Gak+wxXCaI2BgDoqwJ1sBmtKcPgoCNNcBrsVEkmPkYUtcXSUPPoCXequG1GeIZdqi3SKkBl+TRXMEotnogxiVQAABOyF+KwAfeFZO0YEVZj9PbTK26A1FttDi89/0JhjkTywM/mA39X0/FZ5GKb3G51NwjVmhec/lfxrzyUyz+vVsualwx8a2apEIrjbledS/L7xlt6Yt5gyrmbXLsT17OELraVLp9YIUUMaqNTWFM+8KJSUCUtuP7DsO8BHL3ME0BWR+FYWH9oQegWf1Xj6OIYFlSLqUBEh07aIpd7EOXKatWIdb8y2wPYT4OR+6+fSwRoGQGOTcYP24w6fSFF9E/dJl8HY54e4f+OgDII1c6LL6J4KtbV4SmAwV2EshMw9nURN7cC1iAhWbAnwr0W42ndAfoB8napPVIgnLBX8VJJsQausV0UjxShEs6OBghEl6vvM4Fg9t4n+cleoYeaACT38IUAYDOD7u75KboXW0tHcJ7zxOlclFU7wyXexJtZrHlcMi8k3f7yqeujOBV2dbnVBdwpQj5iD63MhKHLWGVzghGe55WbTIqyDoBNuFAADgvjU9a/JlQu++hMgtUgCcOYjvyvI2OvH3yJz/OBbhuRwVq6CS6yoW1Yboosmb0B9j+IdciXRzMRKLL1bREuKQ9fWU6qEffPG9+e6WkxSQ7t8T6akAaDuBPN5SCsc8TEOMnVM+RkJZ245CJbzRaE4mRGQVgu0u12DB/iUTq0fU+o+NoITLCn89IJYS08//JKNurqejsDzLhFdtwamtvqRNxHXWCpHNAIbr/Y5pIIZjv5fAvUPFVYeeeiPof6aq4oAKC+/ipW8M7Qfd18s0d+j9D2/XoxgTGGLJPC9+x2CCfAOPHGj6w67wEXFUSSlt0FOTrQDqUIwybLI0QH3kLuQd6HxqOr7VX5MVm89M/2iVmRz0mAKtQ19T3s8PniOv8kkpgwSp/FCFg9O6DrQthJfRW7AqNJ9D/n11iR5wUu+tvOImtRy5AzpITtNFS4bRVy0I9kJaajY7gK00XHT1j7HR91jKI6pQynSKgHJD7FY4n8GPNpVPQLXb21RgIdA7BTUkSt4qVMiYf8GpN2lBKx1dA/lwigIDV9bCaRDvwWCKuwYALsQHzYyZTNbFgFvmhfbYLocRIXCwOJoVA05waj4N9eN7nNc0nDFeFjLj2YftjuRyERNKOJ850UkklWbZ/89YKmJ9FGbD+G69dujDp16nMYjDGoeJxtfXeJ4nEQgW7GjmrIVibSIKtzRHytTA+p5HjHR3yAMs86EOHM+J4aeMWR7xrcxbGxwAqvoaDX7QoXT03y8ZlkSEs+dmBXyFATxMpJD7dxPCpwm+C1rCZBF/cShuTSkDQR/bWq5WTHW9Z1TbY03g86dyKz4dfOIFkdMlEe0OCb/pY2CCaqfgqKZN74AOeYEBJNd68RTk0ZlAi8akiwBHcoQZDNqlp28IfYAJ9zlrrySKnCCYFCqaZYvaoFB1GwUOHShEZ+K9RuoTh45etqD/c40hUrhUcTBBC3HUrRvL7LGi+AprDkUctmdYEoN0D4WuodKEKZRriU2iBpqHqHijpVEDsr62s4Dh8UlQvcKUA9X2YqYSQ1PJkexKHpqYS6UyyuQNfQ7Ojy0i8DMe5//ApYRqRtVQDNXDaVRce2VgT9/27xGEEMnuaoqU9S5lrgCOpmYpgRBikfK3gD8rbQEzK4X85QEFAr1g9i2jgEdYheoVE+QQAXbgfcCNsRlEap7DrTIJ0MvJ6zctgC/968JGfpDPkSKMmmLuox2sUQ9A2HaVRV/KPi+0Ol0RDwH2X2dGPR/xS82X/BGPj4x5x8YDScpVKbD6HbrNw8iWVlot2neaMCJBZevhBTH/maV8kMD6WkGvibQ6Q2Z4jP51GMmaS3N0UKPBqspgt4xeK5gzibvohFbtMP7Pwd0Ba8jaKjDeaIk9wxmsCoeArhKPS6ogux8/Y5XhtbIdesRi1Ttwk6Kc5RdK+tIHeN6MHU+lIG8gZXfKYnkY+1VBcVksnwRsuzh1DHfnKB3StWAYKEra9TCQftg6RxCil2tsKbqWuK5Ow2yg1iONlPtdu69zMSQTZaRoRQyfBidVT3APTs2bePQ7TF37PtPXqyrMle+0OxIyNaAVJPWBVCh94fTc0rGOdAUTkePUVIVnM7aOXGmUq+FVz1Fr6mKduXgtiYA1LCwpGALzPZMEVIoUcys7siuDIEWkgFz0+ZsUJmTgr6aBV+gn5R0V+dp3dwk+23RLZCcuspmYzP3TTCmmChC9Ntw4Dpnc92hpsVKqwT34d3CcH5OY6zaoEucgCzIX+NnsO3M0sZiWLLVpfZJ4HgpJmkXVYjHDkZwUERMIoVpyEuDdCCKjMMcZ+C82T8y8s2b8C2HexKdJMubiEi2TKRbe7OCcCaK3UW8ukca9HDlDbXdaBqkRWdHZ+p4Z8hfHQ0kUd7bDPtCuNR1nemzv7c+CsXde9nHee+vZbmLfZYDeF8WHHPHiItSpkWud9Qy8rm5mKa/gfp4AeS9d1NWvNzXCCuyzhdJdrSumJbM5DN6FTgaCornLx7eEo7ZefzEE+i29RyQ6TzJX9/kxbFFk19sgrbPknmf01oOxmJBTs45vOTgI5Zud93DDgaL1o991Mi5acrS2eCJK/FOwg3ks2N7LTrtxRq7vI8HnFRqpZAOlJ2EyICPRzsCZkJYx1KFmw5Z9NRU5CvGF/NSW1/PNqAiQ1L6CnB+RT7oh6CD2ZTpyfRkMGMnVk9BMsPUVXiWKSLMY3ej4qKTAJCU8Yd0izwbXpJm+4YiFnpwHeypCV/wn/EdYkp56+2Qz9eQQmS5I5scZtjSzDD6bboPkBM9u5hrxpe35MISP9afHcGPs3nAwnvP9LNvtP4w+zl4AnwAyxqDxaw2mGeKehxnnzQlfFGPxKwaYQ9eZSgJzUbUGrRVrGOfHqUTrGZRJLh+vrAJgwsuooir9+eDg9lwG9K3fqfmoZFbx3QTaBWAqDkCke28eSUePEH72QL/tKUPdrngWRDTN2lQRr7LSnfI+94BpHB5T3LvwT0Nqa2dHuG9TSQ0fJk22yeIn6V0MzSkD3FkCvNkK6pFm4nHfwl1bgm5Au9osrfJorpOrgY8yeHdupCN14wSLDVGQCEb0iDnRJ3FUPhBoeMnkOuBVyDeiTro6tvmI4EFQb+W7GeTGeFx0hVgcs1IopquqgFVcLkFX907cRs3ZT3cwGLG8kwoaZiS5YreoeD3VKECBseAHfqZaZTfkAUPcNcUlAjT4Bp2ngasnAlyJ+D7A1oHS3sbdYktdZZCmUCmZWAxNsQ1CzN+HZM3be/5DXmfzyCy2oSgqHtsvKcxU4DB/KnAhLYh6A2ydOkPNfpL35svGhIdwRTAukVHcvkuzkZYeq7CU8BLbETPqyIBgmRLgmTGp7i9twE+4FFgab2z8BrGYK36yEkrCJcC6GCOnr46Wdzj5iEsV4CgyV/oHox1LfRnVZxjW7tna7UWAeCPrGsuTTEs9hhWCRAGBopq7qdcDzNBdRrkzCoSDK0nN/8UEQnLQzqUN1SZrXxXVDfiX2gxMwvEN+fca5mglbPhGo99hnMtGr/rdkQW6cG593EY41VFfKHoF2pKlOebzjWrtjgGh+ehldkK7jOTAlnpHcLS151Us4Z69PBkgLMQzy96IAEymrVlHyg5A63o1We+4ytI7Jqy6LCEBMEHUqUnmbaT75WrwS2PbyNDwkUI3D9Vfww0IxRj0KJQas/nE0ks1C5p2XKEcEN0K4iq59WAhFg8/EKVq+o5rmfRLlYJ762/sj0XsrRlVB3AkruXYDsrwk1GFMoCpDuT+MH7O1BNQppF9+a5UZ2x1yYwc4Y3nU89aFJX/97vR0pBuadF47P1+AykTq7UyYRsBQP6usHuU57daOUve21kfKAPr8iiAz+aZhJrpgN4Huogr13PWZwCOdGpyWMf0M+EMtMr/yEgMpVvm+XVP0gdPO8fFiUVGo7Ybi15rzJFYpDMie0Sg1ceAXAAOSwOOKuOqjEwOwlDjIiIeBBgm0k651eKtyVLDgPGw9ikI7G0x9tl//FK4QbnKqUwPpTOEptj/ZxD66GPDg/2yHfc5wFgHaYKivz5Z9onGTXETL4OwH0CGtT9q5AMeLgkvwu8X/m35G7ZXS9SpR9IhbvYGy4L6Ws4WepbBLJ0fuZYVctiNackIhJJ/9l7+zyKUoW/zMloaDC4MpxWxVjWrvwFKQWAz+nfSzeVK8obMgBwoR8VWQ6uPW28iYY0Heqa15jOKxeC7R7fmQ/MYwG3+bn4xCYPijurfKuJKCx8eLox73zF7xFNGzzPek+Qhr0MPNM5B8HcuTs5vHjWJmLxFeJwIp+laLfbSRPysTO2GrkBgfoE9MZvYHykRqcgM0GH3g/49gRqzuFBzqVAEG/QN++ML+grTR3P2QFgiiKs+0lvJWTDUyg4zNKbK76ICum0WRvfTQHCAK/3qCSuKH9qI3xfjS68oHFvrdI/a+IiCxpLMO63tJF8cAScI7v4QSOpMsDFfKbR78rj1CyMCzrQpu1y3S6qd8simkrF8A4/VHeWSt2TUnYJub5XP52/EpWs7O63oGC/tY79YfFF2JM732swyDe2FBDblmDCXGhePsKOfTDcwX4HHveercGNmMSMEH958+dw/d6VYpCJgDPAxPCYiPZhxZNxEV/eFVAerws+l1n27p7ookZYgBgA2PmRvvdgLnFXwEFZrovboGbEYiLC8mN4YT4VNr5lqu1G99D3cAhXH5UWs7urqQ0IgRQdiH1d898Asy5sqQ1aQvkwf7qigFXtrYO25OLdUjiANFHfNi42o2gZ4eYI99ZEvAMyxyKzsdsV3AmS45lqPV1JXiMnPpZ7XgvjzWEjBoKfOb8rcYW1VIaMApSuU3SHQxPu2f7MM+mDRd+maubsPMzf2pOrt03gnUAhhQyj5MIDPaAX109Okc5V8B0RY+L7wfa1J9/ZcqBCsqLi1r3rCY+1BgC/nwsS75VcOnZqWBg1Axm7vmTT7jkyFKxL+TB8klScVwOlWYljl2aAobU93zwIaDnG64Kw+7OuTQzVIanagX0pCLFDcGJNakLHCxZ/JflmyXpnb64yxZSqOulEPqb0z77lgr7OC65P6nugL86e0LzOVmxhh6fHe6plSFUUc7uusN6CBm5+yu9YyQ4fKG4uic3ScK5xumdsml44tYbZ2N4sdebkHPPdq2K6Pn3zLYTSdRZNYFTOEiCiRsunQ1ZIjG+zocqKxqKDr157F+fVEh00JXEJI427JGrsdbBBLJc5LEWnogYypN1U3576zgDyLvbZcYVRgVjtqdNWxce+2hiVbvpQ6kDKysDlunuPRAFrNH/n223OAX6sObx2sBIyopVKR82llwWEd9aCuMpzc+5s4KFHsAVjwdJm+4ye1VGcWjYxS8enK3yfbF7SlECj75UimfjtLNqh8EfQjAHAXWYf7s+i8fX+Nnbdh6GVHztSAJL0wPNn6NbDbyTj5/ahQ29FZ/msdqdgOwW91CDsMYMoeCqPBLWxk19sEtyNi67iyD6c9eUyKyD232EWAH7KYNg4/hHzuMmG8EV0q4hlpR2oUTcttpPCoXpvKiqlYIz/mlmUS3qjS6eEGJPUXnbMhZ3Xgbcm+Aj7UxY6j+xC34+vWoSQJDa0F2DiZDNRPKpXAUkNGAb6hXvuKcNC5n3y1wNAugygsqP/3R5FC4Rl/rolLiwJxaPWL/1vbPNskkG+7Bo78tV31TARTF08R8nDY9M1kr9LAY6TIyGauTQPi1W77Di1qjU5z9kVwkzzuDQUFwwidi+BNAsUqcrx7+wOSbf0IkwxLCe92E/2NZigxxea2PuSyqaZ28nRaSsW2aYgjYzIKc8Z7bMdIH3H0n5DosvpdROcCkjapXJVUZW2a+6vNorLNM3Hrsmk2v6Jhp9EWz8Nq8DBMd/MTu6TBjGYzlxvQn4eLXxF7HR+96vkaIKJ2LS38ElLkh992jtYNBaP4+41XL0B5eulKD7xg9oRQdCvcWRW3JyGxP1DfIZYZKzRZpl9c/2pUuN2QkH7KdYkgZ0KjdMNeu/tEi6qvgRU5TEzwfFzu377xLpUEh92N5XH25O2if5QbeoW+a+MN+9f79d1JRePCiWIVl6Nc8+2tB8UgIJfacL9kfGmXUSAHeX4wrw41OiYa8ZyBeDh6TfASKrl35r8Znd/LcUQKjNsJjV2aTRbZfKWGE/wzKuIrE/NJguTWcnY3tJwt0zM7Is5HfJ0Eqrtp37tjJGnjglZ8V5Mqb3vD/cgzCUtXGhGYAcFxTagZUjunZptMwXlYCBdzKRVOnDPQTExvMCNbGR+3ormnxSKKqyQMzjoE7o8D2c7TIrYHpoAzUnjXyTyTmODBNSd80Zw39RmL89PgwFEHnkGxjas8L5NeV3QA5PWDFbSjB/VVTcm8SB2wM2FylYEThhRoZv7qtU6cnFjrwIpvIH1UlQRLqbfW2qGnIIKmfC3kqVOhJJm4+LePG/ARleB1TDYjVjDnJwe2Tuywb3sNqqZSi5Nsmz5YeimuP9ZAhzpRDgplYxRvknu6wQCRxEdPFZXqmcL1WxMJQB5j8yNA3W6ugv98M65bj2qn2wZKZwsMdMDCsRGPxtto48wyIq0FK4f3yz8Xn7tCvmCa62X94QJDTzlX45etCxByj1DIekfqMIoXmu0XMwz0aOrvHgtswNkzDt39G11K+ifqoFL2KNxtZcLBjfvsvMzRyr5AF8sfhnzXQCtTU3AZyLVXqAHrftM/8Ymb9dtxPMjHRk8uX8TvNiVg1uEmzpHkVEyyNsD7bgzrosuZpcWyP4IGlNVIWoIW7a5VltALXET2AJmMCHQD0/t7TRpHC3zr5D0jP+8tppFLtsRiminRf6BMrmMOd6sYcfj9c5MajubJPjJWU+7GUdLpZ+iGtEwJbSCLGs49xubpV7u89CzDxtz9qeQ6OcvXiHu+4WmdSmv1pF/NgFznxe7cdN3rktLwDtbh0aO+m5d951GH6zrBeYn0nsWZLVJR37cg2RV4x+sZYVziOL0QTFcNyLVUxDcGH53i9QnVXMeDDC/5MFPVOPKhh4lx9vjdkX8CV1+IydyNT8Ak791u4GSpnHYg7nb3PogVt8oT+vbFA3rHVvDy4pqlLZQ5o7/60ONSue0NmfLJ2/QcbFHUYRjfhOA3DQo0YSS3lb0BrsZpWnGUsqoDyP+6Xb06IneknC/E+Rs0zH/mFjKzl7QEgi4E2LOpwG94p7snZBwOD9FTL9AGFWcOHwleTYmsRl67+Q+DgZOsfFA14do/+h1P6d4BQueVJMSNRCEbvBAN96/GbyeNJZiqqA7YrPqx4fADYI/BZWR+7uJn31R6ZLsSn7p0dfaLFnc0wNSftE0pNZDAUjv4HweOoi4s1x3JPGiDC5S0uCFUnrX+Qg03mcd750+GD6v33ekZXIZheWh0e1YxhQxXrIVVwrJwhLy4SyastpvTv5Qvp7FXo7+gV/KDT7gjiN0MlgRvcPU2C6U8IlowTTpilIaOVPGIZUQmj2YP6yWWKR6WlLUQ3WECWxQtovj6BVuLUFHAL7pjCje2tr57oRTVd8MV4dGEtIKlp0ITWnEnt7TwhdWP0J7FgpDBSVWh4nQ3btAuCriGE8aGoOnHE3uZpkG+Nu4PK0vyotn2pq/TXITxRc/6SMnk+KpqIWGE+Qg4u0N8VZ//fqrI8A9p3U7GhV3zIpLQxXQ8iFabxDKNW+vIIM/enIDV+e2Ss5jjnm9a/giUc5mcFZZCpuvPbGbWVeOBEL3um9HSIKX0KS265pNjFWCdECzKmAb/1A22caxhTvqPQKjMjQ9Xrv/lKhR497wvT02RdWTAldAzfynKXXQ7OfP9pgPk35EHapVYZGIVA9RKdwEBCAqfGBTS0LfGU93C3ys9t+nIZnxSXH0nOuyJ2tH0MijyGBfyS1ExrO2Snz4XR/WtpNC6SeiWAZwM2ECW/6E9jzRGx+EfDCY2gblcS+J34cOi1JaJTdRz0TCSim33ZwFju2G/aP3aX/FQ59gb8QRVo6qeC5dgD/SZ6O3d7lSox84hupiiFOrNUzIJ06vKWUAvtsYBAvVJ6G1J/YkYZM2Ovt2K5fogSoreegQ27dEOPhKh78KfQz/xreyeThWzhTuyXj/voSsTsyoN9Aaa3mULKFjaSvxxuhCsEqxCgYrgmM5NTUaWo59YbS/jmfVtTpU30g02TCb80J3MxvhZ87C0rDhGbEKo6Ti929CrrpkcMdZbFnb1VWHbCZqXs6NOSKWC2s3bxGeG1xODxz5sTYTjFwzAwCv9D5Z+RMMwpRW2YMJHqG8NNfS2N1sqKFubSzb+e8q/ajFJ64IqzeRI2Uq7h6RPvpv+mjmRYa8i48mZfOXm/tSABXRg106f6QJtAv+S9Wb4wU3bEYNYKWyc69xM+NeAIuHQyH0X4YTkAL/iGxJ5YF+anrRTjGXT+PD1wmvmLR5uIJ+7K3wYwFuOG+7RdsyHYAtTy1vbk7S4N7xT8egqXQHDYJbERjPoxtWSsKrzslXhslBa717W3VlBbFPzLcNtpDI8piGJ10WQ8B9x7FXfS8Ap6BQZTJZI8ppHNbgvxlXhAvkA0WpSQdRvDyS7lUi+N5roX0jIgn1PP+XDIAjQzbHPvGI0zxBNVvFP8iU4C15FJ4+uRPUEdkFD5+HmfwT3riTWBsGwGRLLfgml5A9r0N5oVScvPoVGqwQExj9zbTAI4jHID6O7bIZwZQOL1lvxzIsVauiQrBe9cJ9IwTytlPTCw2cL9oLZS8AUcDdn+EH/rSVxhfFJdqw4VbkykzM3AamK700Ec6R0XVLeZNi96xBoMoIGHiW9ddl8XJ1kPcL6Smjdtj2nEIY0HgWPnjRSrfLWaKkUQBPzixIfm7lVYx2eSS3PQmJ80wiLuoHaz4JocQvZBGsbKuNwVvd164c2a8e96ctvJEpKZ73wuA4RhWiaTlyQ63EcPnbNJDfDdUcGikwp0uPGG00eWVp9dINky+GLCWnvCqVKl4Rqt5lO0EM42qq/smq1tBc4tH13TKhkrczr/UAp7svdzAcVWGcFCx7jMTMA+qTLpa49w/99o4Gbpor8tm01AJBYcbjvndFN6XvQB2jT8doBc/XGAnfoCx+xW0QUr3Kau90E0yOrOqR8x7nRmG2jCaqa5kENuxzt3z4oJ/6lArXud2RqnGKDyXYludtNSQRtXMuzlruVeWg6c9SpdYp3wjbiD3qGbJCiaiGXRM+LhG4Kx/qGT6vCVd7mUHTXPu2/+WiNqtBK/DyTaiYRoeYMWUgxPcYnn9xfL4Rzz0z2O1QbIDTBNPZ/q2VHa2RY0Tc9nckDkW/kHA6sQe7T1DuVqfE9SMMhlqvyC9ZZtm7A40RiV5iJapnY/4yDrWh0Linip7d213CXVrZpt0bxsc9EjZ1bhi3Z0VOJ9B6miwUOupYhFlBm2P1q09v62OzJiiPxq44U8rw5K1fwpLyGjR1Wo8kFd9HIzYr8QsK9Q39QpQKd8BxwPM/X1GE3sKGjtvDEVSvuuLvsWFTO06PBzJ0NzLwqd5uK4r60mfDGeB4/0ZwDYtGzafH58WRIcQZdZc8sErln9PxWMZ0IHlEcMoPTYy0GfaACjTJMv5u8Ib8iX7UDWkSogeVt3cXtEvKaic0CT8Wy+DugQN5aDxVutOxqOLJABlnwJfvw/JlbqGherYCwqCbifm5q9DzgVEoBcjAboB6VScA2VzbqqtT15OLDAMQ07lrqsh2bHEodHxwe6AfsCzu2opIsEQdFFAjo3R2yhk4QhO5XpNC1Q/AguwRv2EMpjL0V8Le/AU6Sj8cCMmph2KTETOgfCazoxDi6zLhtuA7xc+KqqlG+C4sbMZkoznHDew5gvL0hLWKGaqD9GToscL5k5QhycCJwOm5aOxFc0wWE5KC6bFbjDoX2WXJmO4sb7iZyiblY4CbxqPsaXGs5oVaz552OVvBZagvi2zRnDE0g6noWHoQezzd30OTljERy2o2zeEVpZKOP+yzFUqfBKfTsuQDGyojkMPXhZN6WZrm/q34iq6+BySRKuPM1qEUK96+XlHez/qjKlDdWSGKIRL9AA1ABgJGQAWrzNN7UTywoAFkcufab92aonlgRAOFmnKChCoLoc8hBMTesnugKtIvxN1azMuGuufXEN4yIUisG9BqlN266HtnliU2PaofbO6PquIkoSFHmC1pq1P7Pi8dJujq/GaGp6r88Ed3xpPiCqowq8flP7HSInqlKNvoTjCP5bL01A37V865Hxf5BL183WIS/WQaT0mS2IA6ZkErgxwFWqPwXNsLF49wkwD2l01QIrgJGX7L4pA89ddM6Fq202UBhfq5IdtHi1C4BNoNG3tgzNxJdghkfKL9Cqxjt+SYuQsv0iDlSEfl9n/2FhUOfzt4jE96z6iDTqXLlwQR+4JwmxZGLs3Nr+sybm9tinEbOIMwT2enaFAQVB8v42LBnD277/JyjBaSOzexdZvOGXdx0DiPFa7BOWYChpa4cVk3cdw8d3GOx0v4E2K/Vm9rBG2DJavgYtXPIuCz/4+14HyWDxEuF+/VI05Dt/VK6diwbAub+nDgBPy+OH5WkMdKztxlWKrfzPmUT4ApJe01mYb+aj6qNr8eqke0fP1ABW01fz0Y7I8EsqID+64SLK6/C1pi/y7UGvh/wJyRIqD7G/NVxDeiGW/Em11LC8YarRCRkU48KkW9EKmzeg2o6ddPTSpD8hvm8AhFHbjAS+8cTPEDj1P2DtVbyxQYhzJ9LYQ3GAI6WNxyHIj+zNDOkZiglNC0BSwd2O7E8uIqm+yewEBddY370cmrLn3afsBVcxsxfJkQM8eQ8idPd/ix5au2y/O0juixC9fQ2iluSpOuk8PSIRHODZ8SNQzuT252cYnJPfxePYeuLJlYYS1hvQVDCwQgB1J4Qagk/k/+syoMux0qoFfv3vESmswndQOACk8KptmoSqjnHnkwp+Fe8YwKI/bDtBZJBFNmfgqD2xO2gSgR/D4FowoDrblggMEuwKI4TNl/xds1jGe0DjXvgwSSaBYzK13VHgJsMtr5jBYh5NU2L5ob9P7BGPhw1VytQzLzyJx7Qtwx5j2uT8ERFpA4RYqi/3F7ZQlGTzVCAuXEGKJ8SzVUAR85lvAdeIi5DUSfVY9TNweOE7NqHu0f1ZUpu/YO2p1qb9zrkgTUvP8aRXCbbjLm87TxdmFV9mPfNliZZV18WTaQaohanHZgQIVgsHQmGMNZ3SRs+2GvMWsPYPUvtaHB4TH0A9xThn/KoWAcgxT12cIWxeXdwsgtDVEJeW1dcKn6Dk0m6NVjFwDZTqswK5Qqax3AwrsTJpVQo+uVqnurBNeNb8gmG/NIg0tSL9GUHbpRW2w7rxSqgXzfcGnQ2vItI5RmRF0rSp32euUmSTvdl3BHomP6j6RZmcYyoLC0F8Y3SchucM2HbMmW9/giHnUa5WPspNPp8axDzvhxzFbA1DFrM4H6xkp7LcvlOSO+TukPv0DDm7CHTyA4v2zyzw+/7mGGiLtfL/xP5C780K9sjp0ve88XSY4KzfC10Qk9wfUEBLwpmWA1WMTkl+YGTJqkUT7TTZRBEK1ZMNVUAQJsGQtOWhRMoWwzhcHC9xduiRNnQgBR8+/5HRXa9ik8ohuSuD1J/9dU+l48CiU1DU8z69srPtfbLlI9uwP1CKtt78JVEGJF5EZH1IqYechFeyU4VWzgtr2gZYXYGGlbWjqzojwb0TyP/F7KqEWvXkpJHPEM4bv09SxfVCZouqkErlBVHW1b9TEXip8hkAyxeIEig2TLG2QHLwjFFmKXcNaY86ixa1zEI7kWp5NZYM7CF9Tob2T717EyxnINFwZGpVo51XgzdsDdpFv5F4zeqITuQIVJdIsZZ4Ykym93jvsw820of7ioyZFbHt+/gv+FQtdpnVD6VQFGV5b1eODlV9+5VPuy4vPr4cupNeoxJrq3okY7bSK3M+4lHNNzZ688Atg81Xswl7PhtOII5Mw89ZnS+gRpfhEzoV6KgtjgqgJofb/n39SadRKhU5F7q0BPtD5VyQ/hJHR0jUrUTbGCyCzJs4xdx5JgRMLNgFwjCEJ6IMn/SH9fCaAn2CH/5aKGfLXJy0GFnsw82XB3XOUyY6oEedPaLEIvjQqqIFKnFb403vsDGmJxjYYOgM9w9s3Pztrtdr5eayV1xFfvf3lTQFG2eMfbVF5c6qwWjz99R1wSyxyGZggknvdvbVEL9ZufKbNHQYbLRbyD0hAnq8sA0hWE5bXWilUKKgaLtishhixmJhCotXwl37R2oyPP2FqMbu5m/jhsMJKAN6G2Rg3M0irOWVhRB/K0ZMx9NSioak9aMteftJmGvkFhe9RDIYfl44tAf8x8cttpVQix+CChQStSHdqzS+kRLclWkfOOBriJ69ZSEtC7t4eFF+kmwZ+M+skck9dC2Y9HfE98GSYYO9uA52Vl20c95Oa+n89k1F/UatjQnbpt9MkMmNqrNwI9jJ/1+XDQ9Ai0Y7Bccn3N/WSnh2f1UF37kjh8KCIhT2qQWwsY5PYZPuc9df3v4gYLs8r8K4Of15c/PUhfNoOkNUXGjD4fZgdZEIscUYlEfGwk1qI6wO6HMfuQSegT4jkthxtK1Cp2SYgg60i4kg1mxacXXUVleAejzM8SdlzfqZcC9N7JBSqo7NK3MQ0c5PuaO4tYnH8IlTEeWlcGE9c5SoX+hehTOGltyQFKrUlhXEQ2h4A12C2pH0LHBeiecpeJ9mSPHugv//Yk5/ffjDCjomXDulbo4L6+uYLcd2Ge6cI1xl61C4v/dRSPnfSpkU3fBN4MFNoE7CBhgNForqF6ZD9IwWVI/cdwWWya/+OTjJF/Z3cd44Dt4EBNOPd0YXzxURMDS+yeLGkbr5HbNIsME7nqdriQeR7zDeDIDXITRmKueQ/myW/w5/d7ujZoNy02iHbCU/tTgQhtkLfNxb9YpQCDRkGSZl3ZMF1DPeyIBNXMolIThpWpI4E12tS0UDoSLf0pQFsNYTfTkeAIC38mlozokYg4tQ6nGl+fjFg9tmREundIRjp2rINJhNkMMr0PcgpXO7xl/DVI2rn8R2pHEI9T2S+WVB6+7dAZ2l3AOXwdwsToC8AMsqSTAsHTuDZXTlfxVu1C6bdCdrqF/l7T80MQ+q9vojjfafl2MYCxhwTn8wEbV5/SaQhM1NifCJ8/af5ZAoCU8uT8mzW/z8Qv5G/kCy612SJJpXdwOV0ZOpOT3Bx0c7QkWEyjE6bzPMtfXJRoLEdXs4KcD0BaaUI1jMb5S5DKiftRFPkInSvF8qausdhkJZJP+w/qpzh81L9SpZEBUNWxZ+o9SI09f5xdK3D56D5sH61zBQ0KEa+eZlF06mAhrThk02tcjRjrs41xbyL+tALxMY67lg196oK04vx96nzGquiRhHVjfSv7YiIj7udd9QsRlUi16++ytpUAwrJ63cXubiG2vUanN+Hn0zCA6gPTOOrPvI19pWU5Zf/wKcm8zrgQcxaEYnrb8zDKON0f5CVu44jh86t5LKZ4ljQ23Ku6dJ/5Cvt+4VusiiaY/cv/ds1AHmYHzSiI6BPUAz1RASBNhbFdZb9pefT8A6r58kWersHN7n8H7NbNoCaNqSoS0WJWF1clgwp0ZhBXuVL4Lp/QvUC9td7P4vLm9VfHi3UpGnh10qv1Yp0N07aoFEJRiCM5e6e1N/nw5fPRE9COQlHqkXP8dENKB2SXvQn4Bb0NqCr2GIRHgt7H4QfH8/HDFMo6re33PYpPkjvYFPX9gbShgtAKAF2C2cEEh6PWE9btufqYwGSZ44cSsFDcDj3f1L5QLQX2u6BBUEjcj1ZTjquHZekVEN4Ti7Xwjv7HeVwDUzEo8Wg+0JJpfJBiSMVjIBVgBIaU/fJgjjkvLNhYW/V9s4YiQbh4NCqugAv0D/juVjBt19XBIQSSBjzjH4WqPvmSGown82WaDVSDXDLJFEl5+F0YLrJ3wRMBCXpw5OT6U/Gp2AzBKiIq2T2S+PbQhkkpdoX0C0VICOWg/AyABbIY0IsLyhGtN2bCtNbLw9VcsT/5rIP513JnS9PzlJY83hBE5u30+J+yu+G9vronf813wV5yLm1gofXlwn0sBv846XpwTFkr8wm6YgetbtEmAlI6pd5ZKe1/T79HX4VACZ23ubVrnrKMrWNRHguqd3kO7SubqIT8kRChxMSW4nmgftpnr9DXyps+3WVqzKc7f15bCC3UWXnu8LL60RGAal7OeEWGorIEAJ5Hew7wIIZOqelOOuCrq5pLyTZ23loPJe9o4mYGTx4lfZfv/iLPGO6gPFcxa07SvkdccBVDSli9T/F/lUL+57QZGCSxOEsgYAM2zhhxD0oelsS0I4UlBo7sh4oVcvX+9VPPCxAdvHZS/W2HrwuNwQcXNelX/tr3GSrsEvBOKDENdtazh8eCJJZSC3yw197Cyl3sp1tFIfmf8Xb2MNfkRibDTuRImFpGBy8xENM4CE/nXk5qnbDGPV0i4yp3Nh2dFvgza4/ewEmlHBgfwxo4gIIveF+s2ycRcHyCeKSxRYZ4S7E1u3xA6LKhFrN3DPBZKREfdboTZS8Jgin/4Cw46pMZqzu4QmCmhdPnVYjIIe5zIiwZQOyLP2n8KZP6mdDqFs/tfYw6GY5ydzXsYkXZ+Iat/hcWxth/jHTk3L5cNX+HV+GhlbKoyiyPbeDXKORBY2LJ9tL+1vsLYa/kp4Ighr/FK7AejgiTZ2OD9QyURqxdAo3/+W3bTBdnpzBeqF8acu2QyyNejSZHq+fyAVdDMQEw8YE8oNO/8z15K89GLlqq18wvCa7hkqcUNIiilCk0WkuHjZRbgyE3c0ylHQPqr1RxaHxwwEbtIhW5hub7cL5ghGVFuy8qiMhQrHlIktvLN2pMnsw5R95nYeZJMCeOeGtJ5Ym/iY8XF6qftBqDdsA/UcNI8qzz3nRaoQPx9DAB/7kuSO5pys1S/JTqpifD04oetQG56IN2FdfK9A8uG1NhYkp7gZZdHyNaTde6SgzCz8FIftBISh8vMFt+nhMt/FR6fnorAeyR+CI5XDT5uFF3WgsQHbgVLi8Gj8WGnrnKX17Pbyz07TLUQkDPCrq/Q1vilxa7g2gujIh40u2JiMxvMQWSdbXZQ3+rEJsLzM4y6T1CP7WvJbj7LVGzT2Nl8mFFtMCUDYaAZqu8iCipfuofVqbzpGfAihpLaYxZir6lw2W53cM2nmQGWWiroJZjnu8Ljn95A362GysUJ+t5aZwVEMTd8KQOzrzcb9CUYbaYuOvOs8un/rr4QTR0vj3ul7tEMCSJD76Hmbew+ON0T3lZwj/vVQZQiLPjhTyIpqHEvpaboIi+SKIKWlqlsYYUFgF4h9GvGwKeyGz+BK3PV4qECPob2XOUq6fyHrjSd5sp42MGYb5VxCy+tDt4BFXNqizRLQ6lHqn+iqQwhClR+Z15qO0Jc1F49N0xVcotr3eGVsSS4duA1UB5xFAIq8CDi0OlywD2xatW/cGoaOHCWcvqZjOiYpnqX/ai+q9+pykIXaeiXaqcnTYj9XBp8Z+E3k8YIFBaIXyeLHkTTcC2zURAmWJGS6u5N7h4vc4FtdC0DwhBJNRLCqvgzJE5g8Mi6R3wBY7KEyLGXEaAGATp0OENuYjcrPyYKYx9ezkjq1VYD9qiPkIE1eW2qhjkVk/nM4O4Bq4nVYOwWVrRbiphaK66ujdZ8NKiPR9Sjf3CPmSGwK65I8vKO1ceLksaC2xTzkx0ATD12XXM03Cuuo12/kXsazSHxLVPJw27Rlu7t/xxigzfhEGeyz7h+zoIhEEX/e19c3/kI3TkJ66BkL5sAZcj8JbXSIhYEdij101f3lwUCKUa1NP7nrjQteGIGkeotL/aX3qQayvqPZ5T+OJJeTqmJZf5gKNHftaSt8DksqxRo7VosQC5RGa3OXqV+oaEMIsCAdPi0FNY9KHy52BIc3PYAHjjp6h586p0ShPJpb8qRXr7YWh0pfAtx/nHAQlPN4b+Mr9kvLidttNKQXojI5soyEzR8iCEBuQij+A6QOTAOFf8M6lZthXJ/h4jnOrl/tJ4gYjvjFy2xvpeRuIp8qI1fleogkNefj5ZctnRYwSec2QrC3BVQgdCqWSSsiRCPqJHhg3OuluoYCxc2UPlgPhn9KCKPHLZfqH5gLEX51bYMU7JNjhPRfwOwMpiHzTfaJzXmGzK4YG/pzCXQ9CSpx5sYxhqvB62WD4RF1UvhkUnHwXBtL9MHHq10l0IKqP3iAYVnKwJx8iJjrp6huDIJxqm372HYBYZ6AE2KQlU0vF8WH5XPFEbP4ygwTOiQs1Gt+CDoe/KjTntjHrig+ETgBUg4TSKlLd+ceb2wSvECVTGYMN0vCVlOUcxglDZbTDcbmtY24Om7fNJsH1JGWSk1DUCG6rbGSrG7u7zUcHViklSUeidVRgABaeoQiGOxwSL5lNKhmrWs3pLF+Z+iNBtL6G9VspgwoXrhGHxg4gV2+HA2YFArpNrYmkLz+GP/LdLKNgCvzfR64vBc0XAPzw0LeTP3l2m3+vuZanTBumljXIWmkdSxnSGSBGtnd3pcgrfn3vOgfDFv7bBlDJQNiGg8+NXIV0HFZ2ptXBn1ZcH0E8AJ0+gwam27fS6sOw23lHENX08wAGa0At3/NiWVI7gdNtEBfJD43r4TgSY0v7OvPHN1OBnOlMkLpzDT1ptzk9ALbvXaHz0jS+zi0v50NMT+8GG+8Z0yMUl447pZzMa2w/ISJwYmXCYwGvsBDddU7n72g6ZoSCSqI3t5YjecSNX0/ZQA9rPijXhUGBGgz9LuYXlVfBfUpImhPfVcAMVNoat/+HIi8CK9Jqog8cRxDX2uwGhBMRKNorQL2oHMO6mm/wIL1oZSwEn9AAjpOPyjDuK3si4qrz+fGoudUlPiArklj8kvpb329zBHKdxTyiZPMeVHcnHVPG4dtlEjzfWtoOL/GGgyymcNNnlHU8l1RbE0eaQg/Hd3xZ0O4Bpp19YAf3ttcOl8EKrAbcahE9IrFD3/J10OUy2rf/Q07mOT/14EEqASFMfM+0+G9up2FEkOkkHRczmeAfpsErCTy2wbamK9q1DUYspeHF9a6jcueDX/E5fb0kT1NXFE3oXwm03VSUonHB6Bsu96LYUShsWqMOovXZZY4GsEsJ07olteobqZkDvfhQquytweXlqnDzEk3kRryLgGHCifDaw7e1UNDR38ERRRGMyCM0j0cMVCc3NQgSovxtWa2olKhUq/T0zS8Y/niKFgqCW9StIrFbvDNZPoXHc68C1PeLPebCL64+x68AOF4tlvmWSpU2qMGWIGZTw3dNr7dyMxH6TGjnJhPHrPQOdftfPUwrcyVSi7BYYCQNHvsHdipTOGO7qAZfMYhUelM6v6RyCwgKZLFjmwI/T/XyaXNVfthy3UuLn//0FzhNG3382hfk3RnHk3uHRyDpmLim3KJ9zIHkl/il4B/nKji7nfrZSfZI6LnZhVw1zol7+nQdyP5X2KfegeA7DCX9sbRo0o4ExC7cl53mz+t/tb55EKIqMLx1mgNB7hblS+T183fPS4El4OI3S8wQsM/ygku2O3bhfIkGn4M4F4hh6iOsm6fconRdMoxshy6f7vJ2VoZvTgs+Z7fjQWZCh+7fSvp1b4STU7pzPFoJYxg2OHncjCEN4Kg+xPLd/yYDPplVXhNAQWkz3tf3czKqNNyrh1t1pNvgR6jhaioKSaNy00XqOe37DizzJc2G8gRVZGkzARihehumq4Mwb9tXhGTA35teef9BeNsEL7j2WDbZD3v6xrhB5ADr8MHBFOMI/zPSWzbQQyLpaZBAQpvvE2QH+QBkPpqqbI0xxf1nk8HfIRBzjo95p+ZiRGD3pioNZlCR2uLCHRmwkSWcciGaSy6y8YDvgu0q+Q2B1q8SrMAzft936ntVYRC799O3pnruVy18V+e2/1OCqPQ5hna7AwU8iZcrKPO/86KELvDLVnyTQPFiCUclEdhRzwx+0JRFsHBzHpA4wptZsVDjXSlcpp2A9MZumFgQi+uNCLqb5MtgvQKLM9l/tQY/tD7xPPZ4yEwMzKalNkv5l6Wa9QEm+9VWDKLPJ+zQt+6SNFGnWd51cMhXDysrnXQaEsO7Oo6ismsBzTDEsPmMRxfZhO+kWi04AMIlvlR7VO0Wyd0p+1GkvYVJeCvmkhyzGmSM6gr2c7R7OOdSQ9c24WGB1zUmI1opWQwrAkMMj/xrAEXHRphXxyJ5O+kCmgt8a5uVgJ51MHTHUyctyAqpUYCCBWBQxJV+12OI1NSEDmGHsZVdHPF5IEksqhY74N2nm1aM30LslY1Y1Qp4CB3J7ONsuTT0qJF4lrTjePHAzfYCm4GqxaUl+/zD1A3lk9+Zy5ce9vBh3SEUSKy9PUOraYfOHVvuVwhvGStBw68RKd1v8SpxK6q+LYkfzk7Tqb/4EPDqEUXSagFgiT3VlNm6d7LTSgjaO9d/fNocK4WMqKfNjI9Bj+p1G8JVQm0NP69DXLfag2Km3cQEr+gWBJWMbokd37Nu3Kg/AK9f+yaurHi0T9YNyQNrel3cZTjJLEAx3o9H5xOuH/nCMkrvsUY3BsnWWMwcbSJpEHhijvohAwcWkTRvotzzMCKRjWrsI6OvSSNjYeU+SDlodajWoc7DSIskxabshkYSxbTZ4GARcOFlBfp1enpN4B6mDg5lpIATJoSPjyFSGGYCAqvTACgUvqsZJXT1wecEQ6FUlF7CmI0hsqHU++1hkByNnXudP/SbBcmqrJrw34zwiojrwIHLK/4OuXcdjhQITFMWw4YEMUHxLHgIHuRKNIQ33hwR7GGxKcPZfd40EbrhYH7lWagqBz0B1pbjgFZBeuy6wVBfEL/L7wRnRcVjxSAcEUEtkLP31RDa11xFnSXn8s+QFNDbkpmogGsBMB5X6pCQ5ClUKiuhYwYC35ZrNbYD28Q5oLseRDJDLTsKxe5NvR18stgqyUgdg1wU1Uay8VMDPF0189PNY40GW5cL+m4VtoY0KCI3VWuZmHOvLntAqr+nvGSx2v2PbsghDf2YN0Zwfy3inFhK8/ZBbVxvN+HRzrwJIzK716zmo6o+hyUF4pvSK3UwgpFiIQsebBZgWfs3C3e820qRCvvPuFnfnye4mc0tAy6eYS/pwAjOuf42qCgSXvq758ziWKX6QYyiqDeWtNKLNh4N+OMzc4Ad+deT7xNU0n6fjtRMKuwbtT7qsykuWToLHijnyCBXRACg/UfQcpALcgIbEpc+tAZy1qOyZSeEld0CC2f5detbkDIhyew7jaFird6nLOyxizrYuffPhejbDE+saO5aiLJEGmIhJsA/uQI9wt2sON+DppZlWzOJvhUaeFakgvHwm1agYnjkmwYvzYLWBybIsnu/3pGyRYnkago+JC9aYNqWo2IT3+6GVfY8s6erqLXDhHDqUe0DpCWL4vJKdUnRzdsPCYfApeGxFIyUNdx1oRzJqkY6RzFv1Di6ZhJzKq0N4CdFgPAJGP2AHzO1EnIISuHiYdtvE2svi4PZnLB2r/QLS0cwkQMels03r9IZxzMirAiu48689ZkcSQ4cwIyOKDgUyEob70ILESLpisNVwvKWspuho/tXeumEgFDGRpvAnkOuEpCuvTTrkByIqkizQm2Mn0WKLicg78B7yLV6nZBjqLtUXGy58sCSU98DsSILkCUeXX3uEnlT/Xaije3f8bhIFVLVxUp3x/eXekRcJPE2oKp/UTN2px7Vk4LRhUHYmOBvdO7MBVRTbc3C9BJmhg+656rzEGRJO/ELnUsV/wvRBpfRklgHE45SRxXuyQv4Ft/Dbo5rJ6Ve5OsOtR8++aRp7edIgcQJQ6MBMX5AtovVljW1Z6kdyar5nz0u0QtCqBqbQXeqzJ7kB6NgSZeejJBNv+bHssqCZ/ifkpqx4Xjh7ChkXp0rMwNHJdm+NcQaMxk25J3352uf9CLV8eRZBA4eIL45FUbYQtE6Otr4agkgSYqTFWMVZC3YmLYL4c5UVsEJMyKNW/uE4ZlSLYCiKa/SAdDbwDZdbtFc/tCtmT89Ht9RnoBXJ8oeHdI1AZWOfyN8lxAAoMFpMLG9TJz7oxNnkpdkfYFxjF/z45+cXS7TRJ7EDxnF2POBk1OZMobky2zSlQTRu3tu6u+EV5n21ltDz5VQyV84EskuZM7tnVXpgbSOjBdQhNE5SgBdNWKy23uDME9WV2XCYOOs9cwl51jwh4qzWZBswRTPESzgEQUTNsYF06IYczuO4eyx9MEkDIB27BnA+0cQ7sJMCfzu6prEFxDAFJc5C2GYVsTzL7ybHdkJgvoGXD/cCbDaOyBeN8dAA6Vd1YXTD65kvf0fmnm//1h/zYD6vQCfSQfvetFtZPDidxUYnH4iENiUu65hQC4+xTFEB8LCcgRhOrtasYHoHa09k2H3qgLmEwlZG/Yr6FqjvsErtc9tzAPAbYLSp7KY78EoCuqyVSzBLwpt0616osGv4n4h1Twf3fTQsRYqkjyr7qwPXZ8HQmEXCXHXblpRYr6Vgn2kZVWRB7H1p3YuPGUb+yf/u5Ctugh+gcch55sqUavHOCbQth8KgXxy7z6ytbBU331vk+ItcvvhZYpbgS+3S1biXZM3VhBYvd7QmDfwrKK/VF0cR0jyt7rHr83cWY5/Uy37CRi0CmNqr0owKIYCXKnRtuhrHLaDxOlDSO9f566XSFndpKhoE9SnjLjGHi7nHj/MxvWxHooVVeRiGvxqFhHs84b/YERRhnEOXAcaEHDxKH/+T7/pfadayn/tXzs+g9wWynS2EyRbQfT7Az85qNkozDFW99Fr2q+45XJQY8k7r5bKqnM1qiWs+18refTLblQia27UJinskFMN3cNAJ2C8iIGnmV0u8oc8J+85k0Jw/vfUSrCO+4GsuzWu12xivi8t6AjvknoZFpipd8UvHnicUZCG9IZ7d4ZSmhf4IldcNzajl69pzNnbAIbebsVL1H59Mbf0MH6mvIaTXslXtnBTm23QZ2kaMdhG4Aotb+DdgRnvnHjc5z2/bP43z0KHZuVMkrOlbYrUUPPtAD/MYeWauuvzRPUnN6+9zFja1VliFKgUTczmMLpEHGmKMjt7T8SkwHOkYk8K02j57eALVUBD8F0uiPByZB4o6LXfdoOX9TyNf1Mpji+67Ay4P76sUZLHOnyRKjGYpbIdvMHOXmuDA4DM7UJc8SwfuBJaNEKDw7OWbEF6JiGDqKlawhfConGii2F3t6VmnZWFm4IgwSX7fbf/9xK9PUfBvB5CIPmWlaGftNlKE90xChXiX6D5ilGsKeJqXyncH6fcS6aHbXdZQdJ9PhETHFYV9wQULgmgUls7IpcF6oWj5n8e3cfsUtemtIYRW0ilwgQ3dKeqgJmx4GyNGR2DD+/EAh3pvaSsQt0OHBeCMiUR1toLYwYEYu2Ybqsmxiy/mWQiP2n/kSuR4lYAOnQZg0rx0f+i46aihNwoo/LBPfHNiZmvFDZWMCr9aO4BWGLIuuCKMpibuUp+SWOImm0ZyOBwwqvqzRK+fxb55bViPxJQVvCYrqAwZCNArAEmRGm3jtmmopo5I3anAk8t2hymeBueIXGbVynJ+uURrnY7KbtD/UX+28A5dOZp8zCh6fsJ/lZNCkRiTF1HUE0TzzwnHk1+hDSgtzwpAKxS/bUkVVoUpgItd2V405iWhP5gYiADGKr6XPWJQfrez/DIA84H/uZvuCtMBHyVHXoB0WsIGSFYF8m8kuYVlGM00SPAG+rN02V6FvNqP1E4+MUgI7f8LxxFRVDz1UomnziStG3zy+byadwByZ7xUbypkFLF+rWTmZ5oh93Y23n6OJC73jcnU/6RLAdDRD5jAGRkzxWiTGUSpxweax+eiklM3KryKU5f9lCi0fruqp4l9xZUyBPej8GB3zFHp8A6rD+PQlDKCv2b6ci5O9dyNUQy4BCTbRV0iKLTLjltvO3uy7wgZvbWfGQOtaYMJ7Qjayc91bgnMibYErnYlwtZPznbVyTBRAgRrAyr4cUzhzMi7GvyOSVVw9mbyj0Or5RnZ7/MDZkLfyRFqsP/q3iyPJVm2r/hRVi1SHNpT87phzojMBeon1SybBcdNl+/Z0sv1gn3G1cS25LshkB385I39BEoa79niXKl/H6PeDl2awgR1rXgxw8mE2DPY0YiMwehTCHRUnwsolWIXLb217uYYoOX6RTByUBVfh88rgeuto1ShmP32jwSJH6tggnUltIfdYdx6VgkalbKZX82kowkkT1bfDOz8gucoBXKr06pv5IdqgVw5FcppBD8KKRQP9WSGqSUtK8ZpVgmgGrTIP52aWNHy451aceo7JpvjzInqYSzCZwCUhoPqhKKqTwaU66vLu+kBwy++e+vGgB71vkcEaWOBueWOwSpVVZd3j8Huxn0eoaKmsHmzZNjNEcVIfAF6Qs/b1uxJ4NyPrFXIIrYmm/fHjqoiqh544s4M9x7IOpm/OyrR7mqpL/Nnw8DFn8Z5tG5B/uD1uyMZCTI1CJy9XsbCF7Bz9+vJvxTfN4Q1bgCCaMrXxz+xiSFfqQV6tfYlwCvecLlR5URD6mxAezg6OX5n3E7oR3enyDakCTi+d+repMkkx1blSomdYstNSmgVyGQ+naey6YjQtDLwSjugIXWk3dBICVWFJ44YSoRwM+JNsDZzb/DkoU8gog4UHPw0HO+me3SRfXiMuykAssf5iNe2OxeMVo3aTIIIQczBht1kjG9F5QwI+SgMXx2O+07C0mHGTXDUk/41AAAN0ABjw3ATv9O0oVtyrInt6UXtQVsi/2+D10qglkC5UL30h+scYfssLTO1SbA0Jq2v2XJ6pq4yYtPAAHhlma3ZnmX2GhtPdtglj4DqnApIggwcrBpEowLkhklrJQ/YNC7ld4KmX/90HkSy5OQaxTqYGCYrH9c/Y0yi5zsANMXK3DduehXRGHDG2lZ1K6yw2yWYg5113fqkeNOwOxNE9C1dlCFTh0Z2G4gmC3rG7xwfGhzxhx5CkF/MsR4hlyejJGtn2o4AwMb4b7YMF1SyTmeM0GsoOz1pbX1nMQX3xZzcPs6+d7G3qxb1BpuKhwvwQ1PVE8mtwpO2P2Wcji/H5fSVlgIBF0sucfVOb6OUW5EBrJmK9wU5jv0KeW1K/ljx8ngojv77AwEyz0ofdlX+6rrWhVplrV0/EbFRtzSkyNk6gZIyohVPzAV8fSwdoY5Mpqomks9EIWDoaLGQegM24VpP4bIJfBNKJET/x7582oWBvLt6MEuNEnF81fZP7SHA+krdxFaty/v/LBHCoyQKTrJDm3PRGTBzxZZmFB1BqtTSC5EEEfWi6gjnWDI1P6rvsqm7CkXHwgb6NqhUNWXVTqd6eCXJC131OeYPzn7Ao3zsVS3RG4TWccKtFJErgWlwkHy+X65ipisND4T6dD2eLHw33ErlClRx+Ns3gP+QIajbvcbM8FDjB6hpisWXdEJtBwGoneqqY11m9wiozi7GNX15vP4A/GqGv+3KtOq1+itx6lF4aHlPS9eZ0OQhFxx2L4ZOa5AmUZznuIhAzDh3g9Nyvj+PH1vL3d+LFmwTx4AxHGP5v77ihtB8hgS4mE8BirDwMeTi5WcdqM8JgMUvligA/9n6AUkS4IMapzQahvd41t8ua66wMItRHhRoFHsnNUAH4c0Fs4ELtv99pOQ398EqScGE/kH16d/NHL+2MdACN1oqaxLZ7TrAzjG9ibzoQ9AgFd940IXVId2xRLyaIHb31y49VliGpNsDHKNqzNMf+gOH0Ja1BAIzoHEoQDmaZ5uoEYTgOjESlqpIGFLkDJ8JFD28DJQCIYlWe31DRMKL5g1NuYYrj86jFZfOX+I+0TE0s9vjilt3doLwuAEy/fwregQYEtETkd+EGjqWJ/xbtwnJQsH9lRZDXuSeufpzBMiQ74WA4ZYyGC72EjAtHGscprZM+ZXPqxbhQvPoClfO42CCLjK994l6DMQqMOn2hiIKD//2hjVVRvzBjoK42Que7x/h8g9dEvbpwlw+s1fwz0yOIct8oMSoR2Vp0EtmZ5iLRU6YkDdBl1q9paVFOQ6s3Si8HCYyPdBbZsuC03AmDUt4EITuK1vv8OcIHwvuY+1znwMpBAMhOGYGdx1wtANJbpUR0JouoQtcKwdzTS9bVCiPV94h1HzgBJtR9QYx0p0Gy1MePaFZ4NQIx3hoe4xYd8uHPl8ofqdprf6nAqaJbzSQcG4n29S2NkobOASA35nOUMEg5O0ZaREmKdC8+tC87jDOTYoKT0pkK/o0jPyZ6lemg5DnZL8TEH1kJAc2viEFZbzB8Eioi/yMRnIBK+5WDRSOBl0t+Q0sAkUx6WT6tSgRdX6re8jURSeObHM9HNRmlsRpct/Fbbf8MUTkBVXWykAd3yx+hvkN21Qa6AAHjgA0VdUmYV8ZUG3ig1M8AkippBoF0epuUlK0xcO6rqkSY0fM0PfQbrh0JMK6uJ/FZPUyqtbcbyt+dfQgcTSFqc5hLUPq9QJvgCHWLV9TlFwvPzZk/o9OIiV+R4zJfcF5FPE8+99ANdVnHiPdoLjIQXQoh9v1J9LywALTbbY7uYAiZXAAFNAj1t/y+Kp7SnTnEiG091Z5TJM62zpdqlZ4Ya/s2YNT4w5gtfNnLtWi8TIRFB2HaP6IVtrGKuwz6D6BqdfghLJdKfX9cuXztQvaqqjvKZ+boy4TnohDmxkwcjd7NA7IVWaGGhXKfeeUPshOMrSW6be3EHBf18EnMbIrm5b1AlgiHQvPSftYawQYOJ8nHB8navn4BzKmY6cxkH+SrCXUI+ABbvvO66lPm+4sE7PPPYoU+JwwyALRCNiP1SxgVSNwnXNFt4WfcDrzuwLx5eeNE409IGcHDUUOJBmpcuIStnDM9DsFq92/ehSZwcZ/XSVwYBXj/ROsWo6ycpDe3iQsKey2LkiqMMPxDvZJi3sBKMbV1EVaHRrwf8A6tRhz0dUOFW4LykCj+LB94QdOMSOs2Jvxv9pGorpv3nocwTzi3AJnywngtu6Sp2QgTdqA+PCTKCsWC37vH7itkgUNKItBCtjbO/QSFt175jpMcD6Yu7qdRy4QeA054cI5lNPOwvR/+VlewtoBF1c8F0Caa88jts2vFRc2ooAHt+pyESYcVuTKMj4TOeSK/dXGsP//UoCyBh+w/9EoUvY2+kAMyGJoncnGBpZMUnd/U4xCzeEql2cQwsGRQ68PyetIcn3MGsRZFIndwcq8cJKYBkdYHYBx1rFVzbkIQbr1cPl7wsInXb79+lH7Z8cO9iQpZoh3ZrvsAaI+uftqBQTD0kYluXvc5erUz+NuXkqI3mvgTv1osTfr17e12/a+vXvHYc+RQui9jFQjpRoseT71jOb7RYzL/kaSYA73jQdtj8eVjLtFCbcADIcNpcNVX7tHHUIRE5qCdp+Wqh9hAxO1iDJcysGl+aYBSgAAA==",melon:"data:image/webp;base64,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",pisang:"data:image/webp;base64,UklGRqw9AABXRUJQVlA4WAoAAAAQAAAAJwEAewEAQUxQSP4eAAAB8Mb/v2op/f+91tqnz3T3DDB0g4A0Ki0hotJpdwco7zd8pMPuJu0W8C0iytAl3TEMPV1nTu29XhcYztlnrR1z+36vRMQEwP8vKZEGD8lqscVmNL3vzu5ZGcnxWTm2hgrHiGcfmru8YHdFReHWLb+t/t+f96bQhgh7o0cP1NUGZKxfURgr/rqfgzY40MF/VzMMWzkw51ZbQ0PK6gCqyXwHH0gnDQrS+DJUmZU9Z21IoPnrFLXwykSpAUHqvMKDale/2jremmRrGCDxredWoHrL/1zzwvrnExsCEnvlt2m2oFQ1DCgBj1L8mL0BIG1wLLG0LGCq1ct2tG4AIBSsI9dUY4Rr58eaPwDI2SpjxEtfjDd/ROpfjBxemxFl9mL63LNe5gHP9SbmzjHtVHEAuax7RDJzktTjOENOld9STVzS3Xe+7UVuT7Y1bZZGb16+Wov8VjwRZdKiJm+uQ65Z0TjJlFmmnFWQc3mV25Tl7GTIO/sn1SyRBGcIpE8x8n+mtWnKT7mBRZIe8vHHNqWYJSCkPuetOdFvyvwp30ebphuSnk+nTziL/PuX2E1X30XzzygC1M2wmCx7+tRCH4p4aQAxV6Tbd2cZCnmmE5hpEp82qhIFPdLWTNHMSZ3n+ARRvk40UbTTh09NOM4E8T1rNU+k3UbvgXMKClpxNzVP0gMeZCjsibZgnkmvrQoKyzakmSaa07zT50GBfow3SyT183+P1aK4yhdus2Rt/kUARS6ebDFLIPUvESnwcQKYZdJokUek2qcsZimqxXIPinysOzFLaZ9UoMjKF3FgkqNvPoxCex6zmiTSe6tfKLarMZhk65MeFFp+12aKiENK+0YRq3gsMUMk5YVRL5ai2HuagBlOXFRcWMrEUv7IMEPOJ4tR+JoHbSaI9DnCxLtyCzFBdEI5Cs/WZ4AJtj5QKd7lUZIJsvTZpYi3JQ3Mr3PYVhmFVz6PMj0kPvfnIIrvf1kyMVIsBQB798SFAQ0oGkBMjDXHAgCWhKy1injFy+LBzBKot1shCu+bnUBMTf2O4ZfEK+wCJpi02xQUTvkxwQw5XqpD4S9Ptpgg0nInE459nwpml0jOTq/VofBVky1mh7YeP3NfNYp/sjWY3awfKusYiu9/Ldr0dD6DWqgc7EPMjjSlQhOKxtrB5JJWa2UtUD5NALMb9YkftbBuHDU9zY6gJl7pRcyO5Z5yTQgsjwGzG/ulogXsYC9iepwvVmlB8K0oMLvEdtN+pgHFI6nZSWw/dWMdih9YkQYm1/7IoWIFNbBsHDU77vuvoRbWfpwOJpckZK5nGlD3SR4xPFIUEQtI6t9acPpmAoaVWN15yQAQndepEQUAYqWUCEFvLUINPNgSjKvtjtfWD6FA7M1+/TwZgKRMnzY2SwBLcuZHAQ0IfBBjPIgEADTGldB2bbB8Uq+bBr7xj7/s6bz2/ReX161tltwsy8ZZ9po/q1F8drgjMRyk5U05bTv0e2vBR9trUDl5/NSFAENW/PeeC9VY+9yt3xzYMDUt1sIR6XuRoQZ65rnAYNKEJh+9/u6xE+cD/iDDkBkiYnDbfhnZtd+WT0uWeKFRj3tQA9lfrYhxkCwZMa42Y78/WFNVi+ozvJ4pZT892swpER7seSsVLfA9YQUjaImVAEj7ez6Y/X97K2TkVKkuWDyufzaJGM3t8p0mXOlGDEHKyCiS3mTiBV+dlyHHLFBZ/F5KxDJXHqtEDfT/nAqGUHKTxE82H1BQwNI52XHWyLRccgE1UF7XgRgDd1rjp8sZQyHL//5+YhKNREyz7UwDrgyXwAiS2HG/7ChFcZXir3tJ6pG8uTUoPvsjE3TeGk8BwN2t+0aG6jLGBaL/82TVSPz8atTAusesOkda3uUAAEvMgEMYLmOIqFzeeITxgdemRVGiCu3w6hWmBYVdiM6BM5oAANAR10JiQU/V+m0y1m7r12i5zAkrfndSoiq25ypl1EB5bQroPXXUE/VSbQis4u/3Hp3e7fGLNe90tKWtZ5wg+na2VIW0/vifoAZcGi3pnr1rPgWwTC1k9fjqPKc3zspxSdTR6Ne3m9og409+sHpxIlEBovLn+sTzv5cEuk96zYwCcL4RQESsu/L+Iw92zu5oBQBwDWkRJUGjzRxh1ftdo0h4JHsDE+9YJ2IARq5JBNq5oKakjlW+NSJVkoBYyXUQ38cNlnsrkGf/4dkpYZG0l6+g8MonLtB/eu/yBEhdvfeZIe/8+t90CgBACNRL7BQcsy4FeUJWPtMRhrXXZ5VMvNoZkgGAnDFuaLH01vgWHdJccD1JTarvepIy+jDjCYMfR4Vm6b4zgOIrvzYBI9j4ibZJ9jhJclO4ocMeCsQ8VYJcF42VQoqZvCmIGuidaTMCMROPbepFQH3bA1eQ6+BbWSSkDgcU1MJjXYkBIDm9Vq5Jgggmf6PwpXzqhpDjZ1dqgX+JG4wgtbXuZ1MjLgoAaGyzmZeQ78AsW0ik6cxrWlAygBgCACAQPrXlJjli2yTd9t/VZYjI/IybspEkpLjVdUwDAt9ngf5L1utUpIkth7RJyh8W505s87WMWPRBIS9sd2MIOer1q1pw/hZqABwxasSkUZCiou2EWgCsTxQFSi9vav+RzEnNy/bQ7G2+k8Vj+5uD/ttcRAWSmkogROmmd1+7s++k7IU+PtiGZqQeSq8jXZdfQ+HlytejDIDVCWoSCJU0bh3roiTx9r1exkVghh2uJ/ntJABrm4V1KHxgw3OdiW5ZnTdS3RLjdkrWpKYusHbNpwCkcYvRL+5VeKgbQ+uBpB5OIL22VVcFhKt80iWBbtvcAECIaoRY+q54d9mkW77eMdEu2SwSEKDE0vxjHw8VQ0h9QAFcCzxH71+viCZ/6QJ9p61S1JKyBk9eHwgEivfVnR3R6PYpd3VoPqx9ErE0G7P+RF3kTjSBUKVbT63LXS6Lxn5w612jeBUI0CjXsM+veRSs99L7Oy5Wl+88VHHxvTtvzU9Lb/1FMFK+N90hQf6e97sfRtEDn7l0DgiEH98nv8ewnn/68cYswBCRMURP8YVtP7407ls5UiV3kNBa/DjmRY9oypY+VNcSnRA2tbimH9+8/JZVflSbKd5yH0b6YEsIPa1TzlomWtk4K+g5SbWHQ1o9MGPZgWsLb5l6AUVmv2fS0OxdH7yCop9sCXpOaK47nKhFFXUB5eQz31xQhJLf7zEgOgTJlv9nCRPuUL6eSQnWJq6QCIXUj2oQUa6VUWy29fv93ULIGTy5FIWXV8boGVgIgZBTm8Wk330ONVEOVE2nNyBDtu2Rxbs8QtK1UGlqHERNGPX638eD2oAYfMdxA8vzHobiH2gCxtDW9b7cvOfPHq1D7VS+joaYdApAWhQoKL6yKlbH4nKkG5GW3ywZt6EKNZUdaE0ajYkDSFjqQw2sfVjSL9cLHyTcCOJeulCsoLYqu7oRKckFpN1fTAsK+xHdooNPLHPUQwAcY44qqKai+GsuHz54/eFrNQGFcSX/lEHgevcyWQOUNQmg1yR1zbH+5DqpZXKjuwoUVDFw5Kvl86cMbdX8+tYjpi5dteWCR+EHy+f2yMyjAKnrmQbIbzj1iuS9fHqGGwCAZN3d7+sSP4bNgsrOntEuOyVQP6F2d3bPB74u9DFe0Hvmj/eSXYldjqIGeh6w6FXcrBfnZREAIGmdbv7Wh+HXbXx9w2grhE+kxJ7zC64FOUF2bHq0s9vcfQENONKG6BQd/k5WAgUAoFndvvJi2Oziay2iG9lBXeJsNHpNscJH7UsOgKhWtx0TL/ieE3Q68ZNxEtTrGLbNj2Er+++MJRBJmjBidQnjwfdJMgCQpvuYcBVjiU5J/fdNp/XYph1UMGzlwDArRJqmPLTFywGWjZHAknFvDYrODncEfaZNn3+0MVwff99JBcNmB0bYgENbm2WlLHLyfLvtltV7FOHk96N1qvEXI63kuuhXihmGrRwabAMuSczDB+TILYzpd1RmKHzwDZc+2R55LRkAgMRMLGIYNjs00gq8Om77xRcpPL14k4wa6JunU0kvticAQJrMLVIw/NInnMCv1LpAiRTzK6iFZcOpPrkzKQCQVj96UcWSmbHAszRwr1xP9b8lijpaub89iQAh2pWUSgCANP3ShyqWzUkEvm3D9jNkrGZBj4e3BbVLXuoEVQkhRIrq0CU3imqT86neBKgtenEdqlg9JwF4tw4+Ubbxf5/1Xzjrc692VY8lKhBrxpB77rnnmVXHz//7xfSe2SnJFqI1eV80BbDGDzrFVPB/kwf8O+5/OCuv88derw+1u6QPhCs5kjs8s+5aVVV1nYKIcs25zb/+cF/3JrFEUzp9ngEA2T/JGL6yrQ0VAGw2kvdGBWr6uU5hkMQJS34+6mEYMmNK9bk9b+USDbEM7isBxL1SiypWPGwBIQmN+0zRtoLU0KTOn5bLDNWtXX6ri2gFbTMxHiDqqSuoIvuzCYiZMvSZE6jtB5qGIiX23+hH9YOnZraJkogmpD7bkgAZdIKpwE7faRUgJpomzrpQw7SNbc2+EUka/93ZIEaS1e7/6Nmudg2gk2Y7geatk1HF0kdswDtxZM79z9R3S1HrvXPsN5Bu+rycYcQV/6FXciXhXC8OkkirFV5UMbgqDbhPnfltZW2lHzW/sCepjzb/zY9cspqfbiKipc9OAcvEa6jmxdspd2TkFRn1kP2VBvU6e/9Yi7z6VjS3iWUfOs5KWhXIagQ/TQDuY74Ioj78nggANKnjjBMy8uvb9WA8EYj0fSyFZH3gRRXZse6UO3rLBdRH5ad4kNKHfHS0miHP7OKSLCKO/Y4WJPl9D6pZ8ZgNuM/7SdYJ/2x76vhNZUHk3ruym1WYuHQKTbajmvLaPODe8VIl6sWcdp9cU1BE//YRdkFIx84k+cmLqlwaZuGOtN3P9EI5usuLgir7OhIxrM1jst6pYmqwzWnAuytjqRcNsP+LRkQIS1T0ompU1T/XwZvz6Z/L0RB7PskjIgA02cbUKexDOKO3nZHRINd+nENFsDxaharWzosGzpNWKWiY69b0svBGnDT1/nOqsO0tCWek11k00P5dQ62cOXOk2O4HVKl5wQGcO+d5jRQqP2XwRbJTwP5CrSoHWgPveduYocKSmfFcgdNKux1iavgXuHgjtxejsWbnBlCuAPJ/DKKahTcT3qQXAgYL5a1dCFf2Z2tQTfnLBOCdPuszWhj4NIvwlPkXU6VimsQdGVNpuLD6nWSOSJ9zqOrmfODetShgvLBsgoUf20K/KvJ8J3dS/9NowNnmbhIXhABkbmGqlA+ivJEWf8hGDAM/5hIOaJscEjW2FNVkO9KBd9tzHjTmtW+lk8i5nmtle/KgoopvqY03qfM/ikHDqiXJkUt/JcW1RkFVz/QGvknGhE1B1O26M4U1Hk9QEQbLH42O3FhHs71MFeWrFM6SPiqVUbe9n3brOXnag29/tetUWYAJwc4+aolUSjupzXlU1XOfhbPM7Yp+sT2tCaFUcsXmdxj7/gGvIgCyHW1pZCx3dSBqFXYnnOXvXLvkql7VPmuDGxNns3vfO+1l3KG8vh2JBMn7rKftwVpV2OYs4JuOWt+p0Q6mT2xXSwhdiun36m4P4w3r/s8eCemedVltC5gq3hftnLnf/Cru5pOoz7Uv2MMAII6Wj2+qZZyxfzIjAVnT4h6pRVXPdyec5e/8Jmm2T5/Y9lagpqXZ83s8fOG1gSQS1BHzmawK+y0J+Cb9L3zcejPTJ89zDlWA2NssOK9wFXjVHgmA1gdR1boXrJxJow6PHlqK+nyiNVEHgMSM+r2SccQ25UbEPbtGnXO9CGfud39t9JhHn1hBCqhPs545rvCDlQ/aVLNaIWsLU4X9kw2cux7pm/Obok+B1+0RAOIc9befH2VHO9VcTml8Gaoqv+XmzdHZ0fYg6vO14SQSAFLLD8sYL+id51ALIGmFok7ds1beLJlpy6r1ie1qAhEmyS+dVHhhhzoQlQgddRFVZfvbEt6A3l6C+iwvj4sUgGv0YcYJ+t+MVscaTzv8q07pQzbgXpri0anAPHvkwDbsiMwJHutDVSG2xq03MTW876UC987UZbJOVd9n4QBsozb7OfEtdqoCMY90/16Vfe0Id6T36FVMp0oGEh7A2vYHHx9sSyNV3L37NN6ohvdlO3DvWFhwFnW6qAcfQFr94OcCKyZTNaI6um4uxPDZgdbAO40ZeUZherU9EzilN+1QuFBWxKgBRBpfpkJwsZ0328AvzjDU7YIUXsA24pjCA164jaoBCV/JKviepry12SujjnME1jsPKTwElzjVoEPOoYolwwhvrfYxHWMbkvgBx5giHtimDDXy/qeocao98G77b1DH5EU2jsA1s4wDvHy3JTxy2zVU0fNJAnfS87o2x8ITJC+u5UD5KSU866MeFcoWNCXcWWbp2kIbV9DkZ3/k8HxvElbur0p45bNjCXAf+y3TMbY2gS/afr0SOe8MS1gDr2HY8tfZIGDCH6jnBSl8gTSkMHLsf2lhdT0T3uUBVITkjUYK3HMqIoaVTzjD6XMhLGVdCojY8ZSubcvgDTJWBCLGDg2loZHh5WF5HreIQMdW6Nq5boQ32mmnEimsWmIPTXqkJqzqe4gIlpcDulbSnzuwTLwcKba2Iw2N9DwV1vl+Qlhn6dwA/iBhaU2kDoy2hga3XQ2nZlk8iOh+W9a1qokSfyT/dyUyKG/JDI3cVRlG4LN0EDJrM9O1wFw7fyANKIwQVoyWQrLM8IVx9GYqhGX0FdT14DKnAOBa7I2Q8nVqSHTgaRZS8HUHCOl6M6hv7I90EaD9FiUyWPxQNAkB3A9cCeniYCJG9s+KvuGpbkLYJl6JECt8vS0JAeLe9ITAtmaDkJZHqlDnax+nIkD8e/7IINY9LoVCmm5lIfyTIUbeZqZ38qdOIUj7HUqEgs+GBM5FfuGy9qLu78kUAqz3lUfqJUtIdGRJKOlipO/Sv6v9iBCQ+4cSGbYqLiTSo+gGim95vFHzv2IXQ7r9QmSw8G5rKJDzJ0PEYNXRb5Z0lYya8nWiGBD/gT8yyi/JIVnG7akMVn0zqUO8g4CYGbv1D491FoR0OswigucGklDA1mTSvAk5FIQl3c8bgKpJVAxwzPFEJvgfKSQAi4OCwLan6wxA8C2XIKTTrsjIc8IRm/bYqBgAtidfELBNrY7MQquGpPwSQCNYMVUSBNJ+CUaC/ZagHdId5WgIla/iRCFDz0cC9zbWkNGVxgBPdSSCQMInwUj8m68d0PiEQfA8ZBGFDiiKRMUkSTuyjhoEZVW8KBD/hRyBwFyb6cDjXYSh/YsiIH8eaz5qZ1hFgdi3fOqxLVna0eSkUWB/pQlDbi1SD0900gxy82WjgBWjqCiQ/pui3p4mmgFNTxkG5d0YYaz3VajGfk3WDMf0asOAx7sQUSB1dVCt4GKHVpCe+5lxqH3BJgwZclG1+TatoBOr0TgqG9KFgcTlQc2bVmMgsHQMFYYOLtI6x7KAkVC+iRMG4lcqGpe6jhkJPNudCCNNrda4TqfRUAbfdAsDWRsVdd50awS5s8xY4N7mRBjLQ1WqsJ0tNQI6njIYNc/YhYHcjYoaWDWFakTqL4qxYFuaimN9zqNKcLFNIxxLAsYCK8ZRYUiXw6oE5muF9KjHYCg/JAkDMR8qapzqSzWCTqoxGFg8ShKGDi5WY1sWmBV5TZIwEPdNMDz2e6pmTDYceLo3EYaMuBBeYKFDK6wzvYbD/2miMJC8Ug6rcpykFe7PFMOBVwcRYeiwq2GVj6Qa4cj9zoAElkUJA/ErA+H4/2PTBmn4j1fQgB7tSoShfY+HI38cow3Rn8poRP0fJAsDrjm1YWBBpjbYn6k2JHj5TioMabaJhbFVIyDrZ9mQyN/GCwPWKSWhsd9SNII+6DEkWDpcEgbiPvKH5J1h0wgyudqYKGtSxCH9zrBQzvYmGgFtdzFDgpdGScJA9OPH5RuwqvnRoJWNdqKQTPvk9Y3EAUffLy96AwoiXn0pAzSz5XEh5IPXmNZhzaNWcYCmDHpp0XenvbWrUkE7WxwVomrSXI/msYImAgEQqz2+68tPNaEakrKWiXC+a9cTmoc1s6JEup7YrKCl7uWKCDvSk75lmsdODqCCaa37CxGUL6IsE6o0D+Xv0gyFY2lAAO+zEmQUMM3D0ocsRoL0LxLgfC8C1tl12se2NScGAtLXMe7YX+kA0Olf7UPv4mgj4f6Iv+AbLgCIfjuofXhyEDUQrg/5q5ouAQAddEkHgj9nGol3Fe4Ot4Xr475RtA89L7qNg+URH2/Kith6pPsrdYAd7UEMA+lTzFvpRKkeyN/NtA/9b8YaBsjcx5nv82So3/XfGh3Aiw+7DYNzpcIV23czuQHJ38R0gBWOkIyC9T2ZJ3ZoqBVubJ/h1QFUfs4zCvQZD0+VD9sgRNJ2F9MBrHjOZhBg4CWOlD9zIWTrLK8esH2diEFI+0bmp+IBS2hw0yGmAxj8KNkgSKOL+TneAcJ0z/fqAV4bJxkDSP6ZcbMxOxxy02FdkH/OMgjSoxW8sBUx4YBzrl8PsHp+lDGA7LfqOMHNeWGRzsd1Ac/2psbA9So3R1qFBc55dbogf59uDGKWy7wU5IVHWv2j6AGWjLMYgthVCidseXR4YH24SheU35saAtt//bx8FqUC5G1Q9AA9r9iNABl2VSTL3Vd1gR3tQQ0AJL9cxMmHbjUgfk1QDzC4OtMIgHtmLRfBV+yq0OEXdAFLJklGAHLXy1zMUgeSPw/qgvJbuiGQxl7gQXndpQ7tcoTpAVY8YTcCEPeOzIFviqQO2J6o0AW2tx0xAqTPJQ7KbiUqQZNNTA/Qu8hlBMD1Zl3E2OYUUNt6b5ku4L4OxAiQHmcjVvW0RTXI+FLWhbo3o40ANN4RscPtQH066LwuYFEfYgTcS+sixDZmRQBcr9bqgvxWlBEgzb/2R8Y/zxkJaPq7rAe4tzUxAECb/RiMSNVdNCKW4Rd0oWaGwwgAueNqRMpvJxGBuHf9esB2NzMEkLm6jqnH9jSDyJKOuxQdwMqxxBDQRjOOKqrJb9ojBNYpV/UguMhmCACcIw4oKilHhtJIQeJ7Ph1gfyQZBLCNOqeOb/Oddog46bhL0T4809EogGuRVwWleHEzCTi0DCtk2ud5xGIUSLu9LKxgwYNJBLiMXuDRPvl9t1EA12JfOOxgFytwSpqtY5qHW7MNA+l3PpzKx6zArWXIJaZ5l/oTowBpa1kojPl+yAWOXbMrNM8302YYrI+UsfpYzYEffnyjDeUJsr8Kap3yVYJhgISHNhbJiKjsf7J5XJyLANe090GmcXiik3EAR/bgP7xy7bbBDgL826eXal3lWGIcAGiz51+b0EgCIePf82mc/L7DSACxOSUQlLTdoGgb7sowFEJbhp/SuMt9iEkA+9Nl2uabYTcLkLqsVtOUNQmmgeT/HNAyPNrZNADt8JesZdUPSaYBpBGnmIbJnzrNAzgmndMwtifXREDUrGrtwvKR1ESQtHeqtSu4zGUiADKWBzQLdzQxFbTzpqBmFY+iZgJot41BrQq8E20qQOq6IahReKoPMRUgdftH1ij/225zAdKAE0yb8FwPYi7Ade9Zpk3BD5JNBrjH7AhqEl4ZYzEZIHXbGNQk5e8OxGSAdPPGoBZh4KNUYjJA6v6nR4uwYn6y2QDaaFmNFmH10jSzAST9nWKmQVixIMlsACTed4ZpEFYuakTNBrgm7g5oEFb/0k4yG2DtsSmoQRhcd5vDbIDU5ftqDUL51Iwci8kAmvNGCdMeZNW/3hVLzAWQ1IdPy9qDKBe90zuamAoAR/8/6jQIMVj4QV83MRUgtVl6WdEgxMCJV/tGUzMBJHbCZp8WIfOdfWdUqmQiACwtl11UNAgR5bJfJ6QTEwEkYcJmjyYhKtc+zTETAJacl08FNQmx7nmnFO80DwBRQ1dfVTSJHXhm0qdjXMQ8AE0cX1DLNAiZpzp4dP6QdPMAYGn0SEEV057rWfDSVGoiAKz5j264ImsRYnBtC2omgNgyR3152sM0CP1fpJoKAKCxnZ7435Wg9iirk8wGALFljXr/aI2sMeV3SOYDAKi709SVx6sULTndFMwqjW99//KDtYpWKOsSTAsAWGNveuanIh/TBO/LFjMDAFJc50e/P+Vh4pWOISYHgFiTuv+n4JKXiRVc0wjMMLFn9/zPfi8TqfoeyRRdb2/zSkG5Is7p1mCeiT136k8XgqIczjVRAGBJGfhJUVCMIyYLgMTc8tHZgAhF3YnJAqAJAz67qPBXe6/FdAGQ2Ds21DG+Apf3tCcmDMDSfPaxIE+Vq4b1toFJd/X/oZaf6tcyKAHTTtJfKZQ5CXyeCuY+dvTfPj6K7pBMHlhaflrKeNiQCqafJD99Somcd6Hb/AG4hu0KRMq7sQVpCABb16+8kVB8R+a1k6BhkDR6/QpTK3j645ntHdBgSBJfvKZS9ZqhMXYCDYnRT15jKgRO/18KgYbG2BfOKmHJO/rHQQNk9LBd/jCCfwy2QYOk1O7dK0ooyvYOFBooSeLkffKN2MmxVmi4tPb5qri6yssQsfZpJzRk0vQRU6fM+vNwnefvltDASSXJkd7u2WfaWhs66rdYCPw/t1ZQOCCIHgAA0KIAnQEqKAF8AT55OJhJJKMiJCYQ+zCQDwlN34EawB0XkAf2bvT+pOaDN6suf4w/thX+T51Nx/1X459qXfJHL9p/sfPb/0vW75hf7G9N3zUebX6cP6b6hf87/5/XIeh55eftJ/ux6Rmn1zFm6OO3HXcqZ3+6v9s/6tLh7bik6BS42eW/9/O3+2770ua/n89KVwrHrLAnN0lcKG8Gj6LwuZ3sq9m5fQo0ufSS/h+U2FUrVirtYfquy23woH7lkv0acd0EnSi9AhKV5QG2AlTpw7jm7VgyVTR92MR9KyWOlEw2D4419F8y8fFOl4Jp7wvU4mYQSuA2FdjCcRK1PCdSKKu/QcWz65TWVOo1a9q5fEAi6qa1E4XOqS+JdTzvDQNytPuUiHICjcmMsLBhjBVvOwmqxrJkh2IAPcutplWlmnzooBtUT2aHrLyTcF5whw3DJ88NovRvy/WK1TpRiG+XaC1DGzdqHI88QCyeyMGZjhP3mBK9tw6Wry/b6tXBFBefXY3SDK/r0Gui4ImrsADLpnQ97/Sn/6fdaM77ADCjBJhOPABOTqnWMGGZgI2152mIJeV8SrL9/yzMJ8wuGaGZOOm85lYa0bSeUsrndRPeE3Ulxez0juhwxG+0MrCL4aFPsLicLe720nOqW7FT1BNuNeVZiGCACagLIASmD+jA9VcrkFbUMoVJgXlB1VXH9iwf+pM5mEyVltGwyPM7vIyGkGi1kGJNDj3lOq4fZiUBENOvrOnpAG3IEdRxoiUsGtZl3fluxMt90PGlhY4PTMcGsUJHn4lg0AUTy1bzt/R1DU+3TEzdv82FI4q4mptnOis87+UOkA2NtWIA9wzepwNYYMyhhBdMOcAuCKwKOuHlQflRYg9xFQ71k4r0qvakl6QUljQeWabxboI7kaoLjPr1yoC5iQ1I/tNieEhfb0y273uMNqbGiA+WLe2dSZSNGs4o6XdI/h4rvOswApwF8LmFEXNXSVrxcj40C/er67IiLKvhKJzp+1oobZ4Z6rueexTaK8TLu4IxFMSU2QLVBzc2yNrGiAN1qdXbiZn/+Nb3buASjJODEa05Mw8ib7+4snv5t/tt2ROHI3Gu0tJTwJEiJ1EydInJZFoHsQA+vcDPKYXKQs7HxE+P3TpxrLH1YA+CJZkKI9ZfEnX23VgNoAi8YFH2SLigbroslPEzNVDA5GWBtfJfUmi8kftFQLBMJhZLhNc72qkHIMsAmXXEwOfD8pcGbmt4vFiTYQX0lflvILUn80j4K3x+MvW1q9SfwA46t6Qtmfjbopp+8vf6amiD/TRIeIT1jbRUtV9JqHb3vus23eZBzNLTgWBvNaRlOlrlMwnxPqiR7/PcgtAhSisHC6t8zX9HuNyv5ePR1VsndcsDGYLo1tU2qiWclT0AEXTTJ5QVPdLjVliAqCl6y53EESTkx0ST6EObXlvnydRElhw7vTtvpEftMwzOTORkBN6XhdqaL66moSanObPCLlbChbHZ2W9bPSaP2RUp3lZde9CYSrF/t0/gyCnbfV0G3EUCjVT3HV12QTQ8/IvvqT2xcUaefMIv04fhG0qte1dPobyS2U4+W2Gl34VjdVrNCq1+Kqnq2kr0NX3NscDl5eKFGvrZFNoBUcw1X4wEgOo496yrxbFuChxaQd2a6utgIsA0VJC532rfMvLxQoufaFEiuGOfQNTl/iXNkqnAoPzbQ7prEJa6ckv5daX5X0XzLy8UpVKbXXUC6T0pJiNe3cCYAP76Tv52pWNr28oQb8hCx2YSkn+waT2bF1FdeN0Nj7Ij5l6J6wWv4RZ6icTC3+PM3DxD7jru5GA6LOKS2Iawbq5VyrrU4vK8t1f6D3hsPhII5BBeqSG8NKzVIPts3ly7pfMUD/AQfIL5TFrCzrielAEfCIjLoAAAAIgAYqQGgnKQnKXNOjjV2g1xtJKqdCcNeklu6iNgZtsYZhpMYm+vsD/BoteVfKCQ7iNCJeBVmCHOmtQHc9fWUsfj66cWkVZN73jr4LAAX5O0PIdDqc7YN1/4KwFKu3xb/yv7d7d5ICO8oJ+fqOUbJ2Tszz27Hiif3xEwGlMv7CHHTU+EutQPXN+lkdZrjD96ik8CvjR0iyjMMaw1oZNxQH2yD1MsDUwc8VJxXGx0/klqCI8uOwc3/ZSQqiWArHCanvQl3usi4x+XtyCgz2f9uwwJO/lLOpcVpCPI1Fr0mfZ80aR9ucDX8a0796hFXbPFXEKSwt9P3X0mFSSMHYywX9Epyu2TMvPGqNj0LJHbapurB6JWrOjKUnluchFPy9JloVQObgznj7YVTtH9CGYM0GZGCz2wukFyhKUD/kHiQKCkhlqqNQ8QmK46B+X09SxDgmI/AOp90Qag+1dUxvDJj5g82vPU1rVzJIttWtaOIA5HOEdTVLZUBMQ1wasRMzZVwjIW5OeOOf+mCytcy6CIVL6oAAEgvt/3RwdJLtbpSvel3HJGTMQljacXrrwaKoKNRRI6mivYJcPtDr7GQq1nCGQZ+PVSv8l1oWR36LggsrGj2aduSFoVqMXBYUSsGTLU60YPjCKumkAlUtLC9E6IcyQmszgU23vE9kqKLVp4NmKnTuXPkJNkfpCcogq/5JV1I8HXWffBfHFcpxhd/HLjlKDS59V0mzMMzN5yYtUUd2+3Ly9un8LgFsWeQbGU2zJEkU10TnhyJbctqkuqIZjX3EjLSyCQeTEuYo69NvgyqdHEvVaS7QfaSo9eiCa4v124Im8LGlS4qj4TeU2Tcq3tM25EXg6ijr2TLRbmNBVl8mjg6BthmQz7PXdLkyic/yMUmMF4x53/yP1Lxs5pYgEolGMHAC+aG7YIObpNmWKT9FxKpGKMcizbn08zjQbmlwRUF+4XrI5Z9pLk9MrdEhUxJvqKakop3MYWK3Y//IKcNIs/VJY6G8HM+DaYsRSrKiayzOPsTA4BdqlTEYV/JetBpCYEVClxBbOs5oRurn/Dv4JalDeW5KuRSXnjEYxz7efd5Gg7tkWG4nH1QVMX1HB6genZUydJcAwhewb8TYnOUfUENnxSLDRRxvzUo/XZOmaeaBQpWB/desDpxCvSEg2SGt33CyWGcRtSZSeM9tRHxosLwbwc6gLhwFhjg+7BvDdi1pSZZqT9cr7sO7O8CCpo7KezT3Zm1YY1LsJaCmt4EixVHHeyKW9jwEApMMyDbO/Ge0mn3VOhWc3/Jbt+jf99BObcKoOfgzIGWpbGXV7AEAy+uR8rKmDERvBSaeztdkeB7ECQMAtOm9aD+oX8Lp8uoM0oSKpTiH+cHl7E4IspFKQohir/GCXk0k2SSAXCGezWbU0aT0Hbxf+Unm7IVHRzndgAM2CiEz5pNWwPlIZIA2Qx4dFvi+j2Belf9LrrB8ZEPu2FeMJrYZFWlQE8U2HR7eBX8SdZC8FYkBtMEkUeS9iAwypRpo3OHdQRWx9M9/nzoKQxTdyTtWLW7nyf2nPW+SkMWTBZ8BpuqfytvLpnJiCIvXM12DizRcDdZvlIk985zfPyZ2L9DiTk75dyxGKyWNWnzShvUR/RBGQzneYd76HQq6/R86+4y8kCOjYVDERGeDB9HnGE0OiWeYdLYDB0bHq/XPy9yzgl3rGmkrXyIG2YE6Ss2Zd5xRtIZJeiOP+fEV0v+n5Ier0/agCRbS6QdzM5MPnUkwtRZVyBgfzoDDsn0YR0VnFqKyuvPvEIGO8VIAImWiongs4QFFkpz66IAQnAW4PRMSOvVeLofuRAS/+KTMKb5rXyEOAgzPDgiCIVkHxqH//WJbphRh1OBYDRpKfMHofeAN62byofeAZ3gNk3KkmVlzFLXUBItN3ioMG0IsyZP3obRQws4xXsjV/b9Gv2F48XBqW0ZsENatEiWuq1BBcis1H0DwO+jnDlJS+M9p1byE4OEG3CdkrwMnIlJYOUMBiPPTei/jHaDoD3xRP7mdNfEEAB5Q3xHWxIjMGotJj+B3qo4Q4u2WqFcPienFkn+51chgsW8G1bFc7Rh74ncpBUyy7LARpi0DZ3Yt48bD6DCoEWgXV05CdZsIm6k5WW/euh9bowxl9Wjp29SN7ZO6jXBo2Wm7YtSaXxs1Jkq7dMi164cWKui0yj8Ew6vXGl8OlkfogLSnIJyvp0tSprY1uNBMvsfkusZ/4bdAegg7LsSGsweASE7AhMfFXEtNSyBmtqOzrT71JIL0sJosrn4uabe2nHenw12BJAUrE1Bj5G7OGapCqOljNtdEfuejED2Q43y4TOyMS07ocoxiojjPClRJ/K8aXJyclbdHOGHOxs+BquI+gmcbfzkg2MvpDj1jiffdbB84Dm5xdSddJ9UtHXskaHlasRmkbCKMTsgUBCNvpHOe2yBwy2sgF9HhE/x33FC1tX89i/NKE1rnmbbNAWFbRgdRfh8se4/UKpCKEYd9OTykHKcBArIvmsvyocgKbv5srdCGlXhcxg3kh9tUSnTUP3I0d85p1QlndTVnwaKs85G36X8NYw/10XcycLlSE6JGpWZjMKBGHYpD9/VsbiccCYU2UgdaVKRoETOADlwkZK2NO3ABbXzV8PcPA4hO8Gh1lpf+Cb7PeHQMMPdI6VqkFTvEq4bjApJW/zDqQDUWJo2MYqEH73iV2V3A/WHvu++9LlDqfqCc2fheHSMHQJu+s/KK1NCIIXsIF6IWe0879Jm1jSWIn6NsjiSRjjOYzGd8I1cELhSjKW+Lp7SpL2HAishkc15KDVcH3C7u34rNgkf1JQMPQ81eS6bCZBqvUurXgtoxfkaPcXXytqi3QLpQzvZHk4A7/ErOHR4KbUk5x1jpw9tKE0L+GAaslCOwqddaYiyfo8lGzY2K+77F6hjRVvgKd2zSIXgbU6cvA4I4ydItCTryHyiK06QCK3yIIooMlxZC50vPHPYZDaHOzfrVu9EgLxqSOlx516bbymG8/OHSIvrt/EKfov4DMoJPzaR2DVCv4Vt9RXXBDKMPkcqd4yDwaud+kYiS6F58dPXeJ393cmhDK6WxX4C54htGTNa4CU68uYvVTVo1oRMgC87vXFfkOCIeo03DE731GQ32H8y2ZW4LqAGzYEN0M5JLOjpxGT9uNKUduIRq642fNWk1HpLtuyKhhb4qvDBVd7Bkn7m7QbemMzww1YcvrtQmxWscaVuPXScSfan+4jiSZOihp4+APnnC4do8L+VMZWN+2u7JybCwHwQxCMsa43uVBhfuQKBQp/HZANINtc/4xG3e2SMTgiBE1WGbuHga4HRnzP1k1PkKb4jOotJMJrMJGcAMcwdktGmS10be+vg+M6ec4I1wiZ1+blczUqBaoTSY1VcVLRlEes5ALzT4zZWQj2QkUe65+BYH98cNlj+Bl5dtYH0UM4rMVoj1A/HDb5JmMEpFD38UwrzKiepqfI4OTAvHCsUeBwqyfvVFG2qbMO5geGM10gUdqB+hLYu+bEG/ymwXmfsDNAn2fw3yNnq0cIgKgv+UF9JmId7/oLCYb78dfxkKI5YWzcpzDdDLcJax4sla5dIkxeVWqm/S6mLB8ajY1CaxzNrX8ezLOGkg5muHL/v9PiqFksFT6f4LwzCV1lFRK0WUNUpDO3PSBTp2etnrY4Za2WSk2WUxi8NXa46Qvun96bIkJQygBC2ncPL2pG8BivvuiokYnv0hWX/JgARq21Txgo74Yvec+13h8/DX1YOU3FRgRB78KtzhU8ORBi8HHPJDvJW3D9QgrgsZrrPgJIelp/biflrrEKIkiEjrjKmfyZrZcRYMtFOMJiRXtKwey1Eh5MfW0bi0XA/F35YKUS5Ux8v+FS4bKYYlQYJ5JGQTHPfHqLiOTFH2/AGQ8qye8+3C5KZM1qyKnBNJpNXfr+Mtg74V+uI88U4EhuGAQq7DJiMx2w9pLPzqlkbYlSNwrp0qnkg/X2mmCowuYHpaUHZrLXjwYLPjfpDpue2Rl2Wnx+Akqzl+eg6f2xoXUszBRb948GdLrtCBNg+gU1nEUxVD6FgQUlq8/ZzhZhmg/q4vgaEphrqypIzb7cTA6OkVtk/hOfPUReVOefsQuja/pb555fnCVQnm4asnNdk/LiX4WiDLww3rIbG56CBblywi1598UCkAYchgN58GKRU4mS0Q4zMdIYvIOcqT6YVhNLPHzuQNtW7/MXCcquqnCQo2CqVIfg9DQ0na7UnCdUI/+j0mvjsbvyjdafQIQZO4MiKZvKCUr1CCoCY3rStZkvKTzb1Wl392wLmqFF2CW/YUXhUdVPipWpgQaTR6wDLtmg5ch86iciO1jirOcUPHkeSZ12xu5S9jRInzhJIXe4PcYoZmK7Vcn1bvV0S6Jv7F3QunHEI6YuqZTX0mnSg52GzD9NVvOPK6ieusUseE8TtONUN6yuz5ET75ZOtJvZ5YvdNa1fV0klnlr6CeZfqEPjgKV1W9jtPvEHn2qFGGK6l4MHlq2ODqGK5fmf4Alm7Q5FVQ5twTdo7FGyZkI1eWapxGs9jzQVYnGcBurkyUZB6I6m/IXlzbGtWv/VJ5SH1uphZSCpoXbdc3b9cAI14IxI/bs9id3AcaRVP25H9H5EU98UmS69o/R/gmUI0lxsr6bcoEQBYOrfaLfPFgD6qn7EZ83P2AYXX8Rt9jF1wj4FKOgvM3mZ4xv6QV3ZHGvl8eZ0ML6QT3i3GlRYslJ030nsf/hZr4fGxhBK03j8cXa1f93cwLYqjMkQJIpks/m6TAIVWToI62Z2mjob7/ToQH7WHYluZsUHU8e3ySIfBBj+YUGmj5JYd+5nYR49D+S/3vLL5bm5liob9nntACGnioxCnK7gj4N9uyX3W9zaE/PqqaW4nhvcquschlwL9SX1mz0L7YfgaJcShdk9cg5WShEvrBPQLMwohbeVTZ99ViqQavK2KV6fKCsmg/osqH3LVu0NWx1vFlb3kpPPB3SIQKe5r+EwC3NPzvlVGj3syfdh/k86fIbURB8Asx0ewCG1yDbSo7ES+64l2ufvrTaUFLD82OyjIl3onC2vJh+EvdZSWIB0bjBBjjhckzN+JW2PPMEDUHjO7AunULz37P5RHpzd7daLFQK27zceyTjkvvZZ08Gm56nyr+wn7z3/LT6Z2w7+OQMcX3cuDr+3NjXl26lGkRrXhAOLGI6yGB5HHKoYfmuyA6J+K1X/nn1+39neSgbhZZ0d4lQapIj5NpzASVPrsMubHdgyKgAJdQmZ8mSvzXGLB+x6+CTAb0bGClN+2iTBNO8jnUrHwF8P5eeobGewcl8TRAuqEDEOqe7l9cd1BmHG3/puyc9dBTFXC58guyPO0p7qWUBqtM4dpZO35SSSc+0Zz+OuqzE1jOtxH+ON6wbjPEOZwCZw6Tc6sQW1cP2x+81cdujCRRLPieYplCB8K1IzKtQ20qIc6g0tjeGbmXro1qtf6FeUFZSlWv67Tcx5EAqM0Z6WCpxageQ8YXoDCcYzXJBgSmslCi4VXhg9SZikDfzWfMNw88EEiF4Obqs8Xjit+5t7efdi7S9BVVVJAPMD5NtYoR76pBuwBKR/Muwh5Py/p/sx1l0Hg7mTFcxBFWrSlYb8AgwK+MWHF31fPMs/kv5c42LutMK2lnoR2D2BHQMI+R3afelJhzfmGZ28Lh11KdS0h+miAtNPr5wvDhylSA5tNEiT55foqdM4rUkBIPrVgg+EVWxfNjP4kwO+++dzZ0N9tKtITZMN1RF+l4zj5PdCNGp/AKW9tyuqkwyNxgw9vL1aZe4pQJUKgo3kJSeUeqtoXXOo2C8uVIBRgk32uKqiirFB9kkNtamsEIlZDKlvjvO6f03CCYrRKZFw1/Lgud7jepKglwrIj2bVOPU3/XNljV47ks5Oc5N0BnG/SfXMTZGgVieFA8SW9CtppxH3SodbitnGVIl8S+oZwFG2jC8yZjLm80G7riMVfJzYA3bhAnNNhtNKaZOWvnjMqPOnoawJuGQe/eRfWbv3BzrUUGS1qkZOTZ6yCp2vN14x9Jg7kg+TtwXfWSoWIW/dy7lfm4dpSPrdA4tc+N2+QrcB+5588DAEIGSbhjMgRXd26PWoAJVINsiiypPuLTrcmdeD0Vw84y3dgOPsraKSC2IBzTNLrJ0lSfJPoVRVBpuqlUl4rsjOtS6ulBZHU7sOCluUMW44n6p2iNBfQmNq5g57eigTjUChNl0VAH7AZ/4e1W2kah8C1UYZV6+eam8LkCsrxbx0qCnZezCL2KYRzVzSnvvZVViod/4uSGwJQzSfvO5v/hgg+0x9tWtPGbMwztPshClT02OkYTsXY+h9W7gxPmDCXTj2mwGTfSsGfL78XdthdfRIaoFYnzTRwEVIAkGqqrjljY4pfWK3Tq4nlu8jruxliNQ8xhB5uV58xXevisOgkwH9Ys+v5uYe6byDzfts8d5y2FpQLiH8lW3IsLFS+W/jb3Tgmh6xl9CNqamfYAUBO9xXsUX5TNJ4ieggJ91rVbT/D9M8l5u/hrRNnVLdpPf6jAf7IyyoLQVq3MF/05bWYzYHrOH2mj8DAuqkhX0WI34PtSxausTlPjaCZ1+5dU2Izf49W3xBoracn+BtesZ/IX9rxwkL4zxn4wd5FqX2PWqCdk3U5VdKlvyj6t0XgD9yTzqbnpo1c39QWjIYlDssM32anv4ckG+Mp0Ls3XlP8mU4p5nwuQ3/8P73ix1vB9wuv9bjwEFQyNeZfpEIo2mom2CRKZnJD6ngX/WxmqPQIJhGohq5rJ3GSl1gY3yM0SpTls9BkUTWRlqgSE2oMREgdfNdveYOf5CelDJCLIek8mn8Pj2gx3+Xd7imH8G6C+Vii59bpuKmxWtoGjLjgJQnZov2pV/Cs+Jkln9MFqGRJ++csHGp+oZ/XayfbM8rzi42n5EjjZbyMudjeJCC7jPpep1gqfraWFgrgyK/Q/mVgSfZ2bDr/8fsxstPHVVGBdpKVoAQfyyOx4FAn1/GN2r5oAw0f40F9H4ouHjB1ayAQE0MjkbBts3i+3SQF3rrhA2nNpCZ0Re4dKabao6KKVXrS5uQoPUSd6QRfwG9/tVBTyOyIYfmYVN2O4su+a8lBldlyfVfUdqOPw6wf0CI7l+3zV5gy9ZGyn6QXOrMSYAZ3JIqcibZ40XLGf9ArCfEMmTz4i+Pofft/RAQY/mfe/5iRlocfcNiZK9L1chZsO1D6YysxHazF4tQBNyjD/RI3qrrAFjZEHmQ9CBkIBdJnl1dbhgJeJ5WNdBsmNKtMfS3JqTedi/sywkzCpQzgWYCDGo2dL5PWyzyfbBeTb2uK0ovV2jgd/je2kWb+ZYCNX58Ln1nOWF5P371tfKVkDXEqqEMJGvnKEQa3YOlbwn0WFirdQOmrQeKV42ivcmm5fwU4unKDC7d1whc2arEwQ4kQVhuNz/jz4fQcXAHbkj8u+Bqm0G9wAAADU+vhSdYtODeQlWlEJKW9rU9QVZVHm833iTAWjYp634Bzo+xhs10bPoQkbZfaavXLpAss66BJSDR6Wh6UPVe2T4P1TqY1CghXfhquu+/50twuPIz8c0mvEjiXVFeLUBlCE8Q6rYL2wMEnxpFibNa/Eko5/ThNV+kEq1K4ueZ7CqcWtB+FwmPPkj6/llbF/gjV7820dAAABzFIFcJLyzCNG35vQ7p8uu1J+r71/lmp+q9IiVwujHV1f70DHRdRXGvxhBOZ2kZUNC5L7c4y6xsW2hclrYA0swmMtmNZlv2PXS1GNBZfrmGlSTKnT1Paq9ky/n/dU5TzKyXUerFrOj38TqCjkuoNV2X6qWaHhWPb2mGHGC9CJJNFoUDPSkCgDzo4fvK22rU7i9OYpON8J8SmnRguZrDgdVg7TdTstwuTXPmyfefLkMPirnWMkHr3/I9+rCGRalmNtboRhUsc6dpxk5+rpdo6RtYpe5ZUemDa56EqY/Tj5J3Bn8aXGYO5mmUYW8CcwL4valEm83iq8+Vx9+OBzw0NDQ0NDQ0M2RpE7PK5tQOCBK7uDq21C6gUHgpHtA82rG8nt5MAa2Ny8X1vO6EuM47HjTFw/XG4vYbg0Vo1Kzms2MILb8Yw4sBG0SRXpC2v4zQs3co3p4ukJfuNNexIQjBWQJ7L1lqyacB2iL9ZJjIOCjv8yRWF3R5QLvQbdXgsgY2/mg0aHzloeJ/kk/e1RimHo6d93lnRzevVNt6jL3OCTf8phypejUDsDqYh1Gckx4GAa8mNejK8E0BBK58VYCKC3gUs/aCYZQgPlUqWLa9Nw7qOTznfUE4aTIXtzYaMYimULiT5hZumE3PpiLtKv4nsilauBdSeNq0d/RErvQdZSUlJSY5lOYveDg4JuZe2SsZFEpLuJR9m7+umcBPI9tGlZ4T5tMiEQCEyfN2moeHApCuyhEfAAeQLC/Gt4/nQDrw/sSkGzEHkojPvAQlkK6SxGdl0YBP5POxPP8o48jmmd4tqAOFW8GY5YFOkpkEEr+SFUzJX1MTrBIAAA=="};window.HERO3D={initHero3D:i=>oc(i,{tex:cc})};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
